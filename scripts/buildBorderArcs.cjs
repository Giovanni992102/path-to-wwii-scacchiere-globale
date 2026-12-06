const fs = require('fs');
const path = require('path');

const t0 = Date.now();
const unifiedPath = path.join(__dirname, '..', 'public', 'data', 'world_historical_1938_unified.json');
const outPath = path.join(__dirname, '..', 'public', 'data', 'state_border_arcs.json');

const raw = JSON.parse(fs.readFileSync(unifiedPath, 'utf8'));
const EXCLUDED_OVERLAID_IDS = new Set([
  'HB_LIBYA',
  'HB_FRAG_Denmark',
  'HB_FRAG_Norway',
  'CARPATHIAN_RUTHENIA_FEATURE',
  'HIST_XX_ANDORRA',
  'HB_ALGERIA',
  'HB_TUNISIA',
  'HB_MOROCCO',
  'HB_ADEN',
  'HB_YEMEN',
  'HIST_XX_SAUDI_ARABIA_NORTHERN_BORDERS_AL_JAWF',
  'HIST_XX_EMIRATE_OF_BIN_SHAL_AN',
  'HIST_XX_HEJAZ',
  'HIST_XX_HAIL',
]);

const all = raw.features.filter((f) => {
  const p = f.properties || {};
  return !(
    EXCLUDED_OVERLAID_IDS.has(String(f.id || '')) ||
    (p.NAME === 'Oman (British Raj)' && p.SUBJECTO === 'United Kingdom') ||
    (p.NAME === 'India' && p.SUBJECTO === 'India' && p.PARTOF === 'India') ||
    (p.NAME === 'Qatar' && p.SUBJECTO === 'Qatar') ||
    (p.NAME === 'Trucial Oman' && p.SUBJECTO === 'Trucial Oman')
  );
});

const getFid = (f, idx) => String(f.id || f.properties?.id || f.properties?.NUTS_ID || `F_${idx}`);
const fids = all.map(getFid);

// Bounding box, segment count, and 0.25-deg Y-band edge index per feature for O(1) point-in-polygon
const BAND_RES = 4; // 0.25 deg bands
const featSegCounts = new Int32Array(all.length);
const bboxes = all.map((f, fi) => {
  let minX = 999, minY = 999, maxX = -999, maxY = -999;
  let segs = 0;
  const g = f.geometry;
  if (!g) return [0, 0, -1, -1];
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    for (const ring of poly) {
      segs += Math.max(0, ring.length - 1);
      for (const pt of ring) {
        if (pt[0] < minX) minX = pt[0];
        if (pt[0] > maxX) maxX = pt[0];
        if (pt[1] < minY) minY = pt[1];
        if (pt[1] > maxY) maxY = pt[1];
      }
    }
  }
  featSegCounts[fi] = segs;
  return [minX, minY, maxX, maxY];
});

// Lazy Y-band ray-casting index built only for features actually queried by pointInFeature
const bandCache = new Array(all.length).fill(null);
function buildBandsForFeature(fi) {
  const bands = new Map(); // bandIdx -> flat array [xi, yi, xj, yj, ...]
  const g = all[fi].geometry;
  if (!g) {
    bandCache[fi] = bands;
    return bands;
  }
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    for (let rIdx = 0; rIdx < poly.length; rIdx++) {
      const ring = poly[rIdx];
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const xi = ring[i][0], yi = ring[i][1];
        const xj = ring[j][0], yj = ring[j][1];
        if (yi === yj) continue;
        const yLo = yi < yj ? yi : yj;
        const yHi = yi < yj ? yj : yi;
        const b0 = Math.floor(yLo * BAND_RES);
        const b1 = Math.floor(yHi * BAND_RES);
        for (let b = b0; b <= b1; b++) {
          let arr = bands.get(b);
          if (!arr) {
            arr = [];
            bands.set(b, arr);
          }
          arr.push(xi, yi, xj, yj);
        }
      }
    }
  }
  bandCache[fi] = bands;
  return bands;
}

function pointInFeature(x, y, fi) {
  const b = bboxes[fi];
  if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) return false;
  const bands = bandCache[fi] || buildBandsForFeature(fi);
  const arr = bands.get(Math.floor(y * BAND_RES));
  if (!arr) return false;
  let inside = false;
  for (let i = 0; i < arr.length; i += 4) {
    const xi = arr[i], yi = arr[i + 1], xj = arr[i + 2], yj = arr[i + 3];
    if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

// Pass 1: exact vertex-pair registry
const vertId = new Map();
let nextV = 1;
const q = (v) => Math.round(v * 10000);
function getVid(lon, lat) {
  const k = q(lon + 180) * 2000000 + q(lat + 90);
  let id = vertId.get(k);
  if (id === undefined) {
    id = nextV++;
    vertId.set(k, id);
  }
  return id;
}

const MULTI_SENTINEL = -2000000000;
const edgeOwner = new Map();
const multiEdges = new Map(); // `${lo}_${hi}` -> number[] of touching fi

for (let fi = 0; fi < all.length; fi++) {
  const g = all[fi].geometry;
  if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    for (const ring of poly) {
      for (let i = 0; i < ring.length - 1; i++) {
        const a = getVid(ring[i][0], ring[i][1]);
        const b = getVid(ring[i + 1][0], ring[i + 1][1]);
        if (a === b) continue;
        const lo = a < b ? a : b;
        const hi = a < b ? b : a;
        let sub = edgeOwner.get(lo);
        if (!sub) {
          sub = new Map();
          sub.set(hi, fi);
          edgeOwner.set(lo, sub);
        } else {
          const prev = sub.get(hi);
          if (prev === undefined) {
            sub.set(hi, fi);
          } else if (prev === MULTI_SENTINEL) {
            const mk = `${lo}_${hi}`;
            const arr = multiEdges.get(mk);
            if (!arr.includes(fi)) arr.push(fi);
          } else if (prev >= 0 && prev !== fi) {
            const pA = prev < fi ? prev : fi;
            const pB = prev < fi ? fi : prev;
            sub.set(hi, -(pA * 10000 + pB + 1));
          } else if (prev < 0) {
            const code = -prev - 1;
            const pA = Math.floor(code / 10000);
            const pB = code % 10000;
            if (fi !== pA && fi !== pB) {
              sub.set(hi, MULTI_SENTINEL);
              multiEdges.set(`${lo}_${hi}`, [pA, pB, fi]);
            }
          }
        }
      }
    }
  }
}

const pairSegs = new Map();
function addSeg(fa, fb, p0, p1) {
  if (fa === fb) return;
  const lo = fa < fb ? fa : fb;
  const hi = fa < fb ? fb : fa;
  const code = lo * 10000 + hi;
  let arr = pairSegs.get(code);
  if (!arr) {
    arr = [];
    pairSegs.set(code, arr);
  }
  arr.push([
    [Math.round(p0[0] * 10000) / 10000, Math.round(p0[1] * 10000) / 10000],
    [Math.round(p1[0] * 10000) / 10000, Math.round(p1[1] * 10000) / 10000],
  ]);
}

const coastSegs = [];
const qCoord = (v) => Math.round(v * 10000) / 10000;
function addCoastSeg(p0, p1) {
  const x0 = qCoord(p0[0]), y0 = qCoord(p0[1]);
  const x1 = qCoord(p1[0]), y1 = qCoord(p1[1]);
  if (x0 === x1 && y0 === y1) return;
  coastSegs.push([
    [x0, y0],
    [x1, y1],
  ]);
}

// Pass 2: exact shared segments + multi-feature edge disambiguation + fast Y-band normal-probe fallback
let unsnappedResolved = 0;
const EPS_LIST = [0.001, 0.004, 0.015, 0.035];
for (let fi = 0; fi < all.length; fi++) {
  const f = all[fi];
  const g = f.geometry;
  if (!g) continue;

  const b = bboxes[fi];
  const candNeighbors = [];
  for (let fj = 0; fj < all.length; fj++) {
    if (fj === fi) continue;
    const bj = bboxes[fj];
    if (bj[2] >= b[0] - 0.05 && bj[0] <= b[2] + 0.05 && bj[3] >= b[1] - 0.05 && bj[1] <= b[3] + 0.05) {
      candNeighbors.push(fj);
    }
  }

  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    for (const ring of poly) {
      for (let i = 0; i < ring.length - 1; i++) {
        const p0 = ring[i], p1 = ring[i + 1];
        const a = getVid(p0[0], p0[1]);
        const bVid = getVid(p1[0], p1[1]);
        if (a === bVid) continue;
        const lo = a < bVid ? a : bVid;
        const hi = a < bVid ? bVid : a;
        const val = edgeOwner.get(lo).get(hi);

        if (val === MULTI_SENTINEL) {
          const arr = multiEdges.get(`${lo}_${hi}`);
          if (arr && fi === arr[0]) {
            const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
            const len = Math.hypot(dx, dy);
            const mx = (p0[0] + p1[0]) * 0.5, my = (p0[1] + p1[1]) * 0.5;
            let emitted = false;
            if (len > 1e-6) {
              const ux = -dy / len, uy = dx / len;
              for (let ei = 0; ei < EPS_LIST.length && !emitted; ei++) {
                const eps = EPS_LIST[ei];
                const px1 = mx + ux * eps, py1 = my + uy * eps;
                const px2 = mx - ux * eps, py2 = my - uy * eps;
                const s1 = [], s2 = [];
                for (let m = 0; m < arr.length; m++) {
                  const fm = arr[m];
                  const in1 = pointInFeature(px1, py1, fm);
                  const in2 = pointInFeature(px2, py2, fm);
                  if (in1 && !in2) s1.push(fm);
                  else if (in2 && !in1) s2.push(fm);
                }
                if (s1.length > 0 && s2.length > 0) {
                  for (const fa of s1) for (const fb of s2) addSeg(fa, fb, p0, p1);
                  emitted = true;
                }
              }
            }
            if (!emitted) {
              for (let m = 0; m < arr.length; m++) {
                for (let n = m + 1; n < arr.length; n++) addSeg(arr[m], arr[n], p0, p1);
              }
            }
          }
          continue;
        }

        if (val < 0) {
          const code = -val - 1;
          const fa = Math.floor(code / 10000);
          if (fi === fa) {
            const fb = code % 10000;
            addSeg(fa, fb, p0, p1);
          }
          continue;
        }

        if (candNeighbors.length === 0) {
          addCoastSeg(p0, p1);
          continue;
        }
        const sMinX = Math.min(p0[0], p1[0]) - 0.04;
        const sMaxX = Math.max(p0[0], p1[0]) + 0.04;
        const sMinY = Math.min(p0[1], p1[1]) - 0.04;
        const sMaxY = Math.max(p0[1], p1[1]) + 0.04;

        let nearCands = null;
        for (let k = 0; k < candNeighbors.length; k++) {
          const fj = candNeighbors[k];
          const bj = bboxes[fj];
          if (bj[2] >= sMinX && bj[0] <= sMaxX && bj[3] >= sMinY && bj[1] <= sMaxY) {
            if (!nearCands) nearCands = [fj];
            else nearCands.push(fj);
          }
        }
        if (!nearCands) {
          addCoastSeg(p0, p1);
          continue;
        }

        const dx = p1[0] - p0[0];
        const dy = p1[1] - p0[1];
        const len = Math.hypot(dx, dy);
        if (len <= 1e-6) continue;
        const ux = -dy / len;
        const uy = dx / len;

        const subSteps = len > 0.25 ? Math.min(16, Math.ceil(len / 0.15)) : 1;
        let runHit = -1;
        let runStartT = 0;
        const flushRun = (tEnd) => {
          const sp0 = runStartT === 0 ? p0 : [p0[0] + dx * runStartT, p0[1] + dy * runStartT];
          const sp1 = tEnd === 1 ? p1 : [p0[0] + dx * tEnd, p0[1] + dy * tEnd];
          if (runHit < 0) {
            // Guard: an edge whose midpoint lies inside any neighboring land feature,
            // or whose both tight normal sides (< 0.0025 deg) fall on land, is an inland seam/sliver, never ocean coast
            const rmx = (sp0[0] + sp1[0]) * 0.5;
            const rmy = (sp0[1] + sp1[1]) * 0.5;
            for (let k = 0; k < nearCands.length; k++) {
              if (pointInFeature(rmx, rmy, nearCands[k])) return;
            }
            const segDx = sp1[0] - sp0[0];
            const segDy = sp1[1] - sp0[1];
            const segLen = Math.hypot(segDx, segDy);
            if (segLen > 1e-6) {
              const sux = -segDy / segLen;
              const suy = segDx / segLen;
              for (const tightEps of [0.0008, 0.0025]) {
                let pLand = pointInFeature(rmx + sux * tightEps, rmy + suy * tightEps, fi);
                let mLand = pointInFeature(rmx - sux * tightEps, rmy - suy * tightEps, fi);
                for (let k = 0; k < nearCands.length && (!pLand || !mLand); k++) {
                  const fj = nearCands[k];
                  if (!pLand && pointInFeature(rmx + sux * tightEps, rmy + suy * tightEps, fj)) pLand = true;
                  if (!mLand && pointInFeature(rmx - sux * tightEps, rmy - suy * tightEps, fj)) mLand = true;
                }
                if (pLand && mLand) return;
              }
            }
            addCoastSeg(sp0, sp1);
            return;
          }
          const sFi = featSegCounts[fi];
          const sFj = featSegCounts[runHit];
          if (sFi > sFj || (sFi === sFj && fi < runHit)) {
            unsnappedResolved++;
            addSeg(fi, runHit, sp0, sp1);
          }
        };

        for (let si = 0; si < subSteps; si++) {
          const tMid = (si + 0.5) / subSteps;
          const mx = p0[0] + dx * tMid;
          const my = p0[1] + dy * tMid;
          let hitNeighbor = -1;
          for (let ei = 0; ei < EPS_LIST.length && hitNeighbor < 0; ei++) {
            const eps = EPS_LIST[ei];
            const px1 = mx + ux * eps, py1 = my + uy * eps;
            const px2 = mx - ux * eps, py2 = my - uy * eps;
            const in1 = pointInFeature(px1, py1, fi);
            const in2 = pointInFeature(px2, py2, fi);
            if (in1 === in2) continue;
            const ox = in1 ? px2 : px1;
            const oy = in1 ? py2 : py1;
            for (let k = 0; k < nearCands.length; k++) {
              const fj = nearCands[k];
              if (pointInFeature(ox, oy, fj)) {
                hitNeighbor = fj;
                break;
              }
            }
          }
          if (hitNeighbor !== runHit) {
            if (si > 0) flushRun(si / subSteps);
            runHit = hitNeighbor;
            runStartT = si / subSteps;
          }
        }
        flushRun(1);
      }
    }
  }
}

function perpDistSq(p, a, b) {
  let x = a[0], y = a[1];
  let dx = b[0] - x, dy = b[1] - y;
  if (dx !== 0 || dy !== 0) {
    const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) { x = b[0]; y = b[1]; }
    else if (t > 0) { x += dx * t; y += dy * t; }
  }
  dx = p[0] - x;
  dy = p[1] - y;
  return dx * dx + dy * dy;
}

function simplifyLineRDP(pts, eps) {
  if (pts.length <= 2) return pts;
  const epsSq = eps * eps;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length > 0) {
    const [s, e] = stack.pop();
    let maxD = 0, idx = -1;
    for (let i = s + 1; i < e; i++) {
      const d = perpDistSq(pts[i], pts[s], pts[e]);
      if (d > maxD) {
        maxD = d;
        idx = i;
      }
    }
    if (maxD > epsSq && idx !== -1) {
      keep[idx] = 1;
      stack.push([s, idx], [idx, e]);
    }
  }
  const out = [];
  for (let i = 0; i < pts.length; i++) if (keep[i]) out.push(pts[i]);
  return out;
}

function chainSegments(segs, simpEps) {
  const pKey = (pt) => `${pt[0]},${pt[1]}`;
  const adj = new Map();
  for (let i = 0; i < segs.length; i++) {
    const k0 = pKey(segs[i][0]);
    const k1 = pKey(segs[i][1]);
    if (!adj.has(k0)) adj.set(k0, []);
    if (!adj.has(k1)) adj.set(k1, []);
    adj.get(k0).push({ idx: i, to: segs[i][1], toKey: k1 });
    adj.get(k1).push({ idx: i, to: segs[i][0], toKey: k0 });
  }
  const used = new Uint8Array(segs.length);
  const lines = [];

  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const line = [segs[i][0], segs[i][1]];

    let curKey = pKey(line[line.length - 1]);
    while (true) {
      const edges = adj.get(curKey) || [];
      const next = edges.find((e) => !used[e.idx]);
      if (!next) break;
      used[next.idx] = 1;
      line.push(next.to);
      curKey = next.toKey;
    }

    curKey = pKey(line[0]);
    while (true) {
      const edges = adj.get(curKey) || [];
      const prev = edges.find((e) => !used[e.idx]);
      if (!prev) break;
      used[prev.idx] = 1;
      line.unshift(prev.to);
      curKey = prev.toKey;
    }

    lines.push(simpEps > 0 ? simplifyLineRDP(line, simpEps) : line);
  }
  return lines;
}

const arcs = [];
let arcVerts = 0;
for (const [code, segs] of pairSegs.entries()) {
  const fa = Math.floor(code / 10000);
  const fb = code % 10000;
  const lines = chainSegments(segs, 0.005);
  for (const ln of lines) arcVerts += ln.length;
  arcs.push({ a: fids[fa], b: fids[fb], l: lines });
}

const coast = chainSegments(coastSegs, 0.006);
let coastVerts = 0;
for (const ln of coast) coastVerts += ln.length;

const payload = { version: 3, arcs, coast };
fs.writeFileSync(outPath, JSON.stringify(payload));
const sizeMB = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
console.log(`Built ${arcs.length} arcs (${arcVerts} verts) + ${coast.length} coast lines (${coastVerts} verts), unsnapped resolved: ${unsnappedResolved} -> ${sizeMB} MB in ${Date.now() - t0}ms`);
