/**
 * Database Geocartografico Storico Unificato (WWII 1936-1940)
 *
 * Unifica e consolida in un'unica sorgente canonica ad altissima definizione:
 * - 1.481 province europee NUTS-3 ad alta risoluzione (Eurostat)
 * - 22 enclavi storiche e frontiere speciali (Danzica, Memel, Zara, Fiume, Canale di Panama, ecc.)
 * - 129 distretti storici dei Kresy Wschodnie (Polonia Orientale 1921-1939)
 * - 256 repubbliche, krai e oblast dell'Unione Sovietica pre-1939 e post-1939
 * - 36 province e cricche dei signori della guerra cinesi (Kuomintang, PCC, Manciukuò, ecc.)
 * - 42 distretti storici cecoslovacchi (Sudetenland, Boemia-Moravia, Slovacchia, Felvidék, Zaolzie)
 * - 22 province e territori sahariani della Libia Italiana (Quarta Sponda, Fezzan, Cufra, Marmarica)
 * - 27 governatorati e mudiriyat del Regno d'Egitto (Il Cairo, Alessandria, Canale di Suez, Matruh, Sinai, Alto Egitto)
 * - 192 entità sovrane, dominion e colonie globali del 1938 (Madrepatrie, Rif spagnolo, Tangeri)
 *
 * Totale: 2.208 entità geocartografiche interamente raccordate con 0 buchi neri e 0 sovrapposizioni.
 */

import { METRO_FRAG, resolveGreenland, resolveSvalbard, resolveJanMayen, resolveEcuadorOriente, resolveEcuador, resolvePeru, resolveReunion, resolvePostumiaRapallo, resolveKoperZoneB, resolveBuieZoneB } from './georesolver';
import {
  PRECISION_HISTORICAL_FEATURES,
  DANZIG_FREE_CITY_FEATURE,
  MEMEL_TERRITORY_FEATURE,
  ZARA_ENCLAVE_FEATURE,
  FIUME_CARNARO_FEATURE,
  resolveCarnaroLiburnia,
  PANAMA_CANAL_ZONE_FEATURE,
  TURKEY_MOUNT_ARARAT_FEATURE,
  FRENCH_GUIANA_FEATURE,
  CROATIAN_LITTORAL_FEATURE,
  ZADAR_DALMATIA_FEATURE,
  SAN_MARINO_FEATURE,
  VATICAN_CITY_FEATURE,
  GIBRALTAR_COLONY_FEATURE,
  ANDORRA_FEATURE,
  LIECHTENSTEIN_FEATURE,
  MONACO_FEATURE,
  FAROE_ISLANDS_FEATURE,
  POLISH_CORRIDOR_GDYNIA_FEATURE,
  KOSOVO_METOHIJA_FEATURE,
  KONIGSBERG_OSTPREUSSEN_FEATURE,
  LITHUANIA_PALANGA_FEATURE,
} from './historicalBorders';
import { CZECHOSLOVAKIA_REGIONAL_FEATURES } from './czechoslovakiaRegions';
import { BOSNIA_REGIONAL_FEATURES } from './bosniaRegions';
import { carveGuangzhouwanFromGuangdong } from './guangzhouwanTimeline';

export interface UnifiedGeoDatabaseMetadata {
  title: string;
  version: string;
  description: string;
  generatedAt: string;
  totalFeatures: number;
  provCount: number;
  hbCount: number;
}

export interface UnifiedGeoDatabaseResult {
  provFeatures: any[];
  hbFeatures: any[];
  allFeatures: any[];
  metadata: UnifiedGeoDatabaseMetadata;
}

// Registro centralizzato dei resolver storici temporali (funzioni __resolve)
const RESOLVER_REGISTRY: Record<string, (s: number) => any> = {};

// 1. Enclavi di precisione
const precisionFeatures = [
  DANZIG_FREE_CITY_FEATURE,
  MEMEL_TERRITORY_FEATURE,
  ZARA_ENCLAVE_FEATURE,
  FIUME_CARNARO_FEATURE,
  resolveCarnaroLiburnia,
  PANAMA_CANAL_ZONE_FEATURE,
  TURKEY_MOUNT_ARARAT_FEATURE,
  FRENCH_GUIANA_FEATURE,
  CROATIAN_LITTORAL_FEATURE,
  ZADAR_DALMATIA_FEATURE,
  SAN_MARINO_FEATURE,
  VATICAN_CITY_FEATURE,
  GIBRALTAR_COLONY_FEATURE,
  ANDORRA_FEATURE,
  LIECHTENSTEIN_FEATURE,
  MONACO_FEATURE,
  FAROE_ISLANDS_FEATURE,
  POLISH_CORRIDOR_GDYNIA_FEATURE,
  KOSOVO_METOHIJA_FEATURE,
  KONIGSBERG_OSTPREUSSEN_FEATURE,
  LITHUANIA_PALANGA_FEATURE,
  ...PRECISION_HISTORICAL_FEATURES,
];

precisionFeatures.forEach((f) => {
  if (f && f.__resolve) {
    if (f.id) RESOLVER_REGISTRY[f.id] = f.__resolve;
    if (f.properties?.id) RESOLVER_REGISTRY[f.properties.id] = f.__resolve;
    if (f.properties?.NAME) RESOLVER_REGISTRY[f.properties.NAME] = f.__resolve;
    if (
      f.properties?.CNTR_ID &&
      !['DE', 'GER', 'TR', 'TUR', 'PL', 'POL', 'IT', 'ITA', 'FR', 'FRA', 'LT', 'LIT', 'LTU', 'LV', 'LVA', 'EE', 'EST', 'CZ', 'CZE', 'SK', 'SLO', 'HU', 'HUN', 'RO', 'ROM', 'SU', 'SOV'].includes(
        f.properties.CNTR_ID
      )
    ) {
      RESOLVER_REGISTRY[f.properties.CNTR_ID] = f.__resolve;
    }
    if (
      f.properties?.CNTR_CODE &&
      f.properties.CNTR_CODE.length > 2 &&
      !['DE', 'GER', 'TR', 'TUR', 'PL', 'POL', 'IT', 'ITA', 'FR', 'FRA', 'LT', 'LIT', 'LTU', 'LVA', 'EST', 'CZE', 'SLO', 'HUN', 'ROM', 'SOV'].includes(
        f.properties.CNTR_CODE
      )
    ) {
      RESOLVER_REGISTRY[f.properties.CNTR_CODE] = f.__resolve;
    }
  }
});

// 1b. Sub-entità scisse watertight con resolver dedicato
RESOLVER_REGISTRY['IT_CARNARO_LIBURNIA'] = resolveCarnaroLiburnia;

// 2. Distretti cecoslovacchi
CZECHOSLOVAKIA_REGIONAL_FEATURES.forEach((f) => {
  if (f && f.__resolve) {
    const id = f.id || f.properties?.id;
    if (id) RESOLVER_REGISTRY[id] = f.__resolve;
  }
});

// 2b. Entità storiche della Bosnia ed Erzegovina
BOSNIA_REGIONAL_FEATURES.forEach((f) => {
  if (f && f.__resolve) {
    if (f.id) RESOLVER_REGISTRY[f.id] = f.__resolve;
    if (f.properties?.id) RESOLVER_REGISTRY[f.properties.id] = f.__resolve;
    if (f.properties?.NAME) RESOLVER_REGISTRY[f.properties.NAME] = f.__resolve;
    if (f.properties?.NUTS_ID) RESOLVER_REGISTRY[f.properties.NUTS_ID] = f.__resolve;
    if (f.properties?.__resolverId) RESOLVER_REGISTRY[f.properties.__resolverId] = f.__resolve;
  }
});

// 3. Frammenti extraeuropei degli imperi coloniali (METRO_FRAG)
Object.entries(METRO_FRAG).forEach(([nm, resolver]) => {
  RESOLVER_REGISTRY['METRO_FRAG_' + nm] = resolver;
});

// 4. Risolutore dedicato Groenlandia
RESOLVER_REGISTRY['GL_GREENLAND'] = (s) => resolveGreenland(s);
RESOLVER_REGISTRY['GL_EIRIK_RAUDES_LAND'] = (s) => resolveGreenland(s);
RESOLVER_REGISTRY['GL_SE_GREENLAND'] = (s) => resolveGreenland(s);
RESOLVER_REGISTRY['Greenland'] = (s) => resolveGreenland(s);
RESOLVER_REGISTRY['Grønland'] = (s) => resolveGreenland(s);
RESOLVER_REGISTRY['Groenlandia'] = (s) => resolveGreenland(s);

// 5. Risolutore dedicato Svalbard e Jan Mayen
RESOLVER_REGISTRY['NO0B2'] = (s) => resolveSvalbard(s);
RESOLVER_REGISTRY['Svalbard'] = (s) => resolveSvalbard(s);
RESOLVER_REGISTRY['Spitsbergen'] = (s) => resolveSvalbard(s);
RESOLVER_REGISTRY['NO0B1'] = (s) => resolveJanMayen(s);
RESOLVER_REGISTRY['Jan Mayen'] = (s) => resolveJanMayen(s);

// 6. Risolutore dedicato Ecuador, Oriente Amazzonico e Perù
RESOLVER_REGISTRY['Ecuador (Oriente)'] = (s) => resolveEcuadorOriente(s);
RESOLVER_REGISTRY['Oriente (Ecuador)'] = (s) => resolveEcuadorOriente(s);
RESOLVER_REGISTRY['Oriente'] = (s) => resolveEcuadorOriente(s);
RESOLVER_REGISTRY['EC_ORI'] = (s) => resolveEcuadorOriente(s);
RESOLVER_REGISTRY['ECU_ORIENTE'] = (s) => resolveEcuadorOriente(s);
RESOLVER_REGISTRY['Ecuador'] = (s) => resolveEcuador(s);
RESOLVER_REGISTRY['Peru'] = (s) => resolvePeru(s);
RESOLVER_REGISTRY['Perú'] = (s) => resolvePeru(s);

// 7. Risolutore dedicato La Réunion (Ralliement 28 nov 1942 alla France Libre)
RESOLVER_REGISTRY['RE_REUNION'] = (s) => resolveReunion(s);
RESOLVER_REGISTRY['FRY40'] = (s) => resolveReunion(s);
RESOLVER_REGISTRY['La Réunion'] = (s) => resolveReunion(s);
RESOLVER_REGISTRY['Reunion'] = (s) => resolveReunion(s);
RESOLVER_REGISTRY['Colonie de La Réunion'] = (s) => resolveReunion(s);
RESOLVER_REGISTRY['La Réunion (Colonie Française)'] = (s) => resolveReunion(s);

// 8. Risolutori dedicati Venezia Giulia & Territorio Libero di Trieste (Postumia Rapallo; Zone B Nord: Capodistria; Zone B Sud: Buie)
RESOLVER_REGISTRY['SI_HIST_POSTUMIA'] = (s) => resolvePostumiaRapallo(s);
RESOLVER_REGISTRY['SI_HIST_KOPER'] = (s) => resolveKoperZoneB(s);
RESOLVER_REGISTRY['HR_HIST_BUIE'] = (s) => resolveBuieZoneB(s);

/**
 * Carica il Database Geocartografico Unificato.
 * In ambiente browser esegue una fetch asincrona con supporto al reporting di avanzamento.
 * In ambiente Node.js legge direttamente dal filesystem.
 */
declare const __APP_BUILD_ID__: string | undefined;

// Pinned to immutable asset commit SHA so pushing this lean workspace to `main` never breaks CDN fallback.
const REMOTE_DATA_BASE =
  'https://raw.githubusercontent.com/Giovanni992102/path-to-wwii-scacchiere-globale/1c94b6cccdbb6231274251fa95c2f09d9d0d546c/public/data';

export async function fetchGeoDataAsset(filename: string, buildTag = ''): Promise<Response> {
  try {
    const localRes = await fetch(`./data/${filename}${buildTag}`, { cache: 'no-store' });
    const ct = (localRes.headers.get('content-type') || '').toLowerCase();
    if (localRes.ok && !ct.includes('text/html')) {
      return localRes;
    }
  } catch {
    // Fallback to remote dataset CDN
  }
  const remoteRes = await fetch(`${REMOTE_DATA_BASE}/${filename}`, { cache: 'default' });
  if (!remoteRes.ok) {
    throw new Error(`Impossibile caricare ${filename}: HTTP ${remoteRes.status}`);
  }
  return remoteRes;
}

export async function loadUnifiedGeoDatabase(
  onProgress?: (percent: number) => void
): Promise<UnifiedGeoDatabaseResult> {
  let raw: any;

  // Ambiente browser
  if (typeof window !== 'undefined' && typeof fetch === 'function') {
    if (onProgress) onProgress(10);
    const buildTag = typeof __APP_BUILD_ID__ !== 'undefined' ? `?v=${__APP_BUILD_ID__}` : '';
    const res = await fetchGeoDataAsset('world_historical_1938_unified.json', buildTag);
    if (!res.ok) {
      throw new Error(`Impossibile caricare il database unificato: HTTP ${res.status}`);
    }
    if (res.body && typeof res.body.getReader === 'function') {
      const contentLengthHeader = res.headers.get('content-length');
      const isCompressed = Boolean(res.headers.get('content-encoding'));
      const totalBytes = !isCompressed && contentLengthHeader ? Number(contentLengthHeader) : 54570000;
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let receivedBytes = 0;
      let lastPct = 10;
      let lastYield = typeof performance !== 'undefined' ? performance.now() : Date.now();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          receivedBytes += value.byteLength;
          if (onProgress && totalBytes > 0) {
            const dlPct = Math.min(72, 10 + Math.round((receivedBytes / totalBytes) * 62));
            if (dlPct > lastPct) {
              lastPct = dlPct;
              onProgress(dlPct);
            }
          }
          const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
          if (now - lastYield > 32) {
            await new Promise((r) => setTimeout(r, 0));
            lastYield = typeof performance !== 'undefined' ? performance.now() : Date.now();
          }
        }
      }

      if (onProgress) onProgress(75);
      await new Promise((r) => setTimeout(r, 0));

      const merged = new Uint8Array(receivedBytes);
      let offset = 0;
      for (const chunk of chunks) {
        merged.set(chunk, offset);
        offset += chunk.byteLength;
      }
      const jsonText = new TextDecoder('utf-8').decode(merged);
      if (onProgress) onProgress(82);
      raw = JSON.parse(jsonText);
      if (onProgress) onProgress(90);
    } else {
      if (onProgress) onProgress(50);
      raw = await res.json();
      if (onProgress) onProgress(90);
    }
  }
  // Ambiente Node.js (test suites e build scripts)
  else {
    try {
      const nodeFs = await (Function('return import("fs")')() as Promise<any>);
      const nodePath = await (Function('return import("path")')() as Promise<any>);
      const filePath = nodePath.join(process.cwd(), 'public/data/world_historical_1938_unified.json');
      raw = JSON.parse(nodeFs.readFileSync(filePath, 'utf-8'));
    } catch (err: any) {
      throw new Error(`Errore durante il caricamento offline del database unificato: ${err.message}`);
    }
  }

  const features: any[] = raw.features || [];
  const provFeatures: any[] = [];
  const hbFeatures: any[] = [];

  for (let i = 0; i < features.length; i++) {
    const f = features[i];
    const p = f.properties || (f.properties = {});
    // Zero overlap: escludi entità duplicate/ridondanti (Libia unificata, frammenti, duplicati HB nel Golfo Persico e vecchi sottostati sovrapposti all'Arabia Saudita unificata)
    if (
      f?.id === 'HB_LIBYA' ||
      f?.id === 'HB_FRAG_Denmark' ||
      f?.id === 'HB_FRAG_Norway' ||
      f?.id === 'HIST_XX_SAUDI_ARABIA_NORTHERN_BORDERS_AL_JAWF' ||
      f?.id === 'HIST_XX_EMIRATE_OF_BIN_SHAL_AN' ||
      f?.id === 'HIST_XX_HEJAZ' ||
      f?.id === 'HIST_XX_HAIL' ||
      (p.NAME === 'Oman (British Raj)' && p.SUBJECTO === 'United Kingdom') ||
      (p.NAME === 'India' && p.SUBJECTO === 'India' && p.PARTOF === 'India') ||
      (p.NAME === 'Qatar' && p.SUBJECTO === 'Qatar') ||
      (p.NAME === 'Trucial Oman' && p.SUBJECTO === 'Trucial Oman')
    ) {
      continue;
    }

    // Assegna il layer corretto
    const layer = p.__layer || (f.id?.startsWith('HB_') ? 'hb' : 'prov');
    f.__layer = layer;
    p.__layer = layer;

    if (!f.__itname) {
      f.__itname = p.NUTS_NAME || p.NAME_LATN || p.NAME || '';
    }

    // Collega l'eventuale resolver storico temporale (cerca su tutte le chiavi canoniche e legacy)
    const candidateKeys = [p.__resolverId, f.id, p.id, p.NUTS_ID, p.NAME, p.CNTR_ID, p.CNTR_CODE];
    for (const k of candidateKeys) {
      if (k && RESOLVER_REGISTRY[k]) {
        f.__resolve = RESOLVER_REGISTRY[k];
        break;
      }
    }

    if (layer === 'prov') {
      if (f.id === 'CHN_GUANGDONG' && !features.some((x: any) => x?.id === 'CHN_GUANGZHOUWAN')) {
        const carved = carveGuangzhouwanFromGuangdong(f);
        if (carved) {
          provFeatures.push(carved.guangdong, carved.guangzhouwan);
          continue;
        }
      }
      provFeatures.push(f);
    } else {
      hbFeatures.push(f);
    }
  }

  const allFeatures = [...provFeatures, ...hbFeatures];
  if (onProgress) onProgress(100);

  return {
    provFeatures,
    hbFeatures,
    allFeatures,
    metadata: raw.metadata || {
      title: 'Database Geocartografico Unificato',
      version: '2.0.0',
      description: 'Unified Cartography',
      generatedAt: new Date().toISOString(),
      totalFeatures: features.length,
      provCount: provFeatures.length,
      hbCount: hbFeatures.length,
    },
  };
}
