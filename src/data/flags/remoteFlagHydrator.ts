/**
 * On-demand Flag Asset Hydrator
 *
 * Keeps the local TypeScript workspace lean and fast to compile while preserving
 * 100% pixel-identical authentic historical flags by hydrating oversized (>25 KB)
 * base64 flag assets directly from the canonical GitHub repository with HTTP/2 gzip
 * and browser caching.
 */

// Pinned to immutable asset commit SHA so pushing this lean codebase to `main` never invalidates raw flag hydration.
const REMOTE_REPO_RAW_BASE =
  'https://raw.githubusercontent.com/Giovanni992102/path-to-wwii-scacchiere-globale/1c94b6cccdbb6231274251fa95c2f09d9d0d546c';

interface RemoteFlagEntry {
  id: string;
  repoPath: string;
  key: string;
}

function encodeBase64Ascii(input: string): string {
  if (typeof btoa === 'function') {
    return btoa(input);
  }
  const Buf = (globalThis as any).Buffer;
  if (Buf) {
    return Buf.from(input, 'utf8').toString('base64');
  }
  return '';
}

// Fixed 66-byte ASCII prefix (divisible by 3 -> exact base64 prefix with zero padding bleed)
const EXACT_66_HEAD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><title>#';
const PLACEHOLDER_DATA_PREFIX = `data:image/svg+xml;base64,${encodeBase64Ascii(EXACT_66_HEAD)}`;
const PLACEHOLDER_MATCH_RE = new RegExp(
  PLACEHOLDER_DATA_PREFIX.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[A-Za-z0-9+/=]+',
  'g'
);

const PLACEHOLDER_TO_ENTRY = new Map<string, RemoteFlagEntry>();
const HYDRATED_CACHE = new Map<string, string>();
const INFLIGHT_PACKS = new Map<string, Promise<void>>();
const HYDRATED_PACKS = new Set<string>();

let hydrationVersion = 0;
const listeners = new Set<() => void>();

function notifyHydration(): void {
  hydrationVersion += 1;
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore listener errors
    }
  });
}

export function subscribeFlagHydration(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getFlagHydrationVersion(): number {
  return hydrationVersion;
}

const REGISTERED_PACKS = new Set<string>();

/**
 * Registers a heavy flag asset for on-demand hydration and returns a unique,
 * valid inline SVG base64 data URI as an instant lightweight placeholder.
 */
export function registerRemoteFlag(repoPath: string, key: string): string {
  REGISTERED_PACKS.add(repoPath);
  const id = `${repoPath}#${key}`;
  const svg = `${EXACT_66_HEAD}${id}</title><rect width="3" height="2" fill="#1b2636"/></svg>`;
  const placeholderUrl = `data:image/svg+xml;base64,${encodeBase64Ascii(svg)}`;
  PLACEHOLDER_TO_ENTRY.set(placeholderUrl, { id, repoPath, key });
  return placeholderUrl;
}

/**
 * Extracts all authentic `data:image/...;base64,...` strings from a remote `.ts` flag module.
 * Uses an O(N) `indexOf('data:image/')` scan (zero regex backtracking on multi-MB base64 strings).
 */
export function extractFlagDataUrlsFromSource(tsSource: string): Map<string, string> {
  const extracted = new Map<string, string>();
  const objPrefixRe = /(['"]?)([A-Za-z0-9_$-]+)\1\s*:\s*\{\s*dataUrl\s*:\s*$/;
  const constPrefixRe = /export\s+(?:const|let)\s+([A-Za-z0-9_]+)(?:\s*:\s*[^=]+)?\s*=\s*$/;

  let pos = 0;
  while (true) {
    const idx = tsSource.indexOf('data:image/', pos);
    if (idx === -1) break;
    const quote = tsSource[idx - 1];
    if (quote !== "'" && quote !== '"' && quote !== '`') {
      pos = idx + 11;
      continue;
    }
    const endIdx = tsSource.indexOf(quote, idx);
    if (endIdx === -1) {
      pos = idx + 11;
      continue;
    }
    const dataUrl = tsSource.slice(idx, endIdx);
    const prefix = tsSource.slice(Math.max(0, idx - 160), idx - 1);

    const objMatch = objPrefixRe.exec(prefix);
    if (objMatch) {
      extracted.set(objMatch[2], dataUrl);
    } else {
      const constMatch = constPrefixRe.exec(prefix);
      if (constMatch) {
        extracted.set(constMatch[1], dataUrl);
      }
    }

    pos = endIdx + 1;
  }

  return extracted;
}

/**
 * Fetches and caches all flags inside a given repository module path once.
 */
export function ensureFlagPackHydrated(repoPath: string): Promise<void> {
  if (HYDRATED_PACKS.has(repoPath)) return Promise.resolve();
  const existing = INFLIGHT_PACKS.get(repoPath);
  if (existing) return existing;

  if (typeof fetch !== 'function') {
    return Promise.resolve();
  }

  const url = `${REMOTE_REPO_RAW_BASE}/${repoPath}`;
  const fetchInit: RequestInit = typeof window !== 'undefined' ? { cache: 'force-cache' } : {};
  const promise = fetch(url, fetchInit)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    })
    .then((tsSource) => {
      const parsed = extractFlagDataUrlsFromSource(tsSource);
      let updated = 0;
      parsed.forEach((dataUrl, key) => {
        const id = `${repoPath}#${key}`;
        if (HYDRATED_CACHE.get(id) !== dataUrl) {
          HYDRATED_CACHE.set(id, dataUrl);
          updated += 1;
        }
      });
      HYDRATED_PACKS.add(repoPath);
      if (updated > 0) {
        notifyHydration();
      }
    })
    .catch(() => {
      // Keep placeholder gracefully if offline
    })
    .finally(() => {
      INFLIGHT_PACKS.delete(repoPath);
    });

  INFLIGHT_PACKS.set(repoPath, promise);
  return promise;
}

/**
 * Hydrates all registered remote flag packs in parallel batches (used by on-demand self-tests).
 */
export async function hydrateAllRemoteFlagPacks(concurrency = 12): Promise<void> {
  const queue = Array.from(REGISTERED_PACKS).filter((p) => !HYDRATED_PACKS.has(p));
  if (queue.length === 0) return;
  let idx = 0;
  const worker = async () => {
    while (idx < queue.length) {
      const next = queue[idx++];
      await ensureFlagPackHydrated(next);
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, () => worker()));
}

/**
 * Replaces any remote-flag placeholder data URIs inside a rendered flag SVG string
 * with the hydrated authentic base64 data URI, triggering on-demand hydration if needed.
 */
export function hydrateFlagSvgOutput(svgHtml: string): string {
  if (!svgHtml || !svgHtml.includes(PLACEHOLDER_DATA_PREFIX)) {
    return svgHtml;
  }

  return svgHtml.replace(PLACEHOLDER_MATCH_RE, (match) => {
    const entry = PLACEHOLDER_TO_ENTRY.get(match);
    if (!entry) return match;
    const hydrated = HYDRATED_CACHE.get(entry.id);
    if (hydrated) return hydrated;
    void ensureFlagPackHydrated(entry.repoPath);
    return match;
  });
}

/**
 * Background pre-warm for the two largest general flag packs after initial map load
 * so hover tooltips render instantaneously without waiting for first hover.
 */
export function prewarmCoreFlagPacks(): void {
  if (typeof window === 'undefined') return;
  const trigger = () => {
    void ensureFlagPackHydrated('src/data/flags/flags1936.ts');
    void ensureFlagPackHydrated('src/data/flags/postwarFlags.ts');
  };
  if (typeof (window as any).requestIdleCallback === 'function') {
    (window as any).requestIdleCallback(trigger, { timeout: 2500 });
  } else {
    setTimeout(trigger, 800);
  }
}
