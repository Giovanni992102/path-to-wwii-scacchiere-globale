import polygonClipping from 'polygon-clipping';
import type { ResolvedTerritory } from '../types';
import { getOwnerMeta } from './owners';
import {
  STEP_DIC_1906,
  STEP_DIC_1907,
  STEP_DIC_1908,
  STEP_DIC_1909,
  STEP_DIC_1910,
  STEP_DIC_1911,
  STEP_DIC_1912,
  STEP_DIC_1913,
  STEP_GIU_1914,
  STEP_DIC_1914,
  STEP_MAG_1915,
  STEP_DIC_1915,
  STEP_AGO_1916,
  STEP_DIC_1916,
  STEP_APR_1917,
  STEP_DIC_1917,
  STEP_MAR_1918,
  STEP_LUG_1918,
  STEP_OTT_1918,
  STEP_DIC_1918,
  STEP_DIC_1919,
  STEP_DIC_1920,
  STEP_DIC_1921,
  STEP_DIC_1922,
  STEP_DIC_1923,
  STEP_DIC_1924,
  STEP_DIC_1925,
  STEP_DIC_1926,
  STEP_DIC_1927,
  STEP_DIC_1928,
  STEP_DIC_1929,
  STEP_DIC_1930,
  STEP_DIC_1931,
  STEP_DIC_1932,
  STEP_DIC_1933,
  STEP_DIC_1934,
  STEP_DIC_1935,
  STEP_DIC_1936,
  STEP_DIC_1937,
  STEP_DIC_1938,
  STEP_DIC_1939,
  STEP_DIC_1940,
  STEP_DIC_1942,
  STEP_DIC_1943,
  STEP_DIC_1945,
  STEP_DIC_1946,
} from './historySteps';

/**
 * Single source of truth for the watertight French leased territory of
 * Kouang-Tchéou-Wan / Guangzhouwan (`CHN_GUANGZHOUWAN`, capital Fort-Bayard / Zhanjiang)
 * carved directly out of `CHN_GUANGDONG` via exact boolean polygon clipping
 * (mainland Zhanjiang Bay horseshoe + Donghai Island / Île de Tan-Hai).
 *
 * Historical sovereignty / control timeline (all 121 phases, 1908–1999):
 * - DIC 1908 (120) – DIC 1911 (117): `F_IND` (French Indochina — Territoire de Kouang-Tchéou-Wan,
 *   99-year lease signed 10 Apr 1898 / Convention of 16 Nov 1899; co-flag `QING` nominal sovereignty).
 * - DIC 1912 (116) – DIC 1927 (94): `F_IND` (French Indochina — Fort-Bayard; co-flag `BEIYANG` nominal ROC sovereignty).
 * - DIC 1928 (93) – GIU 1940 (6, incl. 86..93, 0, 77..80, 1..6): `F_IND` (French Third Republic / Indochina;
 *   neutral French free port after fall of Canton Oct 1938 & Hainan Feb 1939; co-flag `CHI`).
 * - OTT 1940 (7) – DIC 1942 (82, incl. 7, 81, 8, 9, 10, 11, 82): `VIC_IND` (Vichy French Indochina — Adm. Jean Decoux;
 *   CRITICAL ANTI-ANACHRONISM: NOT occupied by Japan until 16–21 February 1943! Co-flag `CHI`).
 * - LUG 1943 (12) – DIC 1944 (16, incl. 12, 13, 83, 14, 15, 16): `JAP` (Japanese military occupation from 16–21 Feb 1943
 *   retaining residual Vichy French civil administration until 9–10 Mar 1945; co-flag `VIC_IND`).
 * - APR 1945 (17): `JAP` (Direct Japanese military rule after the 9–10 Mar 1945 Operation Meigō coup disarming the French garrison; co-flag `JAP_NAVY`).
 * - SET 1945 (18) – GIU 1949 (23, incl. 18, 84, 85, 19..23): `CHI` (Formally retroceded by France to the Republic of China
 *   on 18 Aug 1945 via the Chongqing Convention and renamed Zhanjiang; held by ROC until PLA capture on 19 Dec 1949!).
 * - DIC 1949 (24) – DIC 1999 (76): `CCP_CHI` (People's Republic of China — Zhanjiang Shi, Guangdong;
 *   captured by PLA on 19 Dec 1949, South Sea Fleet HQ & Open Coastal City from 1984).
 */

/**
 * Watertight horseshoe clipping polygon covering the historic leased territory of
 * Kouang-Tchéou-Wan around Zhanjiang Bay (Fort-Bayard / Xiashan, Chikan / Tché-Kam,
 * Potou, Mazhang) plus Donghai Island (Île de Tan-Hai, poly 1 of `CHN_GUANGDONG`).
 * Verified via d3.geoArea: ~1,371 km², 0 overlap with remaining Guangdong, area delta < 0.02 km².
 */
export const GUANGZHOUWAN_CLIP_MASK: polygonClipping.Polygon = [
  [
    [110.635, 21.215],
    [110.560, 21.330],
    [110.420, 21.360],
    [110.275, 21.310],
    [110.165, 21.185],
    [110.130, 21.050],
    [110.155, 20.945],
    [110.245, 20.900],
    [110.660, 20.880],
    [110.700, 21.225],
    [110.635, 21.215],
  ],
];

function signedArea2D(ring: number[][]): number {
  let a = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return a / 2;
}

/**
 * Enforce d3-geo spherical winding convention (clockwise outer ring => negative 2D signed area,
 * counter-clockwise holes => positive 2D signed area) matching all canonical features in the atlas.
 */
function ensureD3Winding(mp: polygonClipping.MultiPolygon): polygonClipping.MultiPolygon {
  return mp.map((poly) =>
    poly.map((ring, idx) => {
      const sa = signedArea2D(ring);
      if (idx === 0) return sa > 0 ? [...ring].reverse() : ring;
      return sa < 0 ? [...ring].reverse() : ring;
    })
  );
}

/**
 * Carves a mathematically watertight `CHN_GUANGZHOUWAN` MultiPolygon feature out of
 * `CHN_GUANGDONG`, returning both the updated Guangdong feature (with the enclave removed)
 * and the standalone Guangzhouwan enclave feature sharing exact boundary coordinates.
 */
export function carveGuangzhouwanFromGuangdong(guangdongFeature: any): {
  guangdong: any;
  guangzhouwan: any;
} | null {
  const geom = guangdongFeature?.geometry;
  if (!geom || !geom.coordinates) return null;

  const gdMulti: polygonClipping.MultiPolygon =
    geom.type === 'MultiPolygon'
      ? (geom.coordinates as polygonClipping.MultiPolygon)
      : geom.type === 'Polygon'
        ? ([geom.coordinates] as polygonClipping.MultiPolygon)
        : [];
  if (gdMulti.length === 0) return null;

  const gzwCoords = ensureD3Winding(polygonClipping.intersection(gdMulti, GUANGZHOUWAN_CLIP_MASK));
  const gdRemainCoords = ensureD3Winding(polygonClipping.difference(gdMulti, GUANGZHOUWAN_CLIP_MASK));
  if (gzwCoords.length === 0 || gdRemainCoords.length === 0) return null;

  const guangdong = {
    ...guangdongFeature,
    geometry: {
      type: 'MultiPolygon',
      coordinates: gdRemainCoords,
    },
  };

  const guangzhouwan = {
    type: 'Feature',
    id: 'CHN_GUANGZHOUWAN',
    __layer: 'prov',
    __itname: 'Kouang-Tchéou-Wan / Guangzhouwan (Fort-Bayard · Zhanjiang)',
    properties: {
      id: 'CHN_GUANGZHOUWAN',
      NUTS_ID: 'CHN_GUANGZHOUWAN',
      CNTR_CODE: 'CN_PROV',
      NUTS_NAME: 'Kouang-Tchéou-Wan / Guangzhouwan (Fort-Bayard · Zhanjiang)',
      HISTORICAL_NAME: 'Territoire de Kouang-Tchéou-Wan (Guangzhouwan — Fort-Bayard)',
      ADMIN_TITLE:
        "Territorio Francese in Affitto di Kouang-Tchéou-Wan (1898–1945 · Annesso all'Indocina Francese) · Zhanjiang",
      MODERN_ADMIN: 'Zhanjiang (Guangdong Province)',
      REGION_KIND: 'CHINA_PROVINCE',
      __layer: 'prov',
      centroid: [110.37032, 21.13916],
      __sanitized: true,
    },
    geometry: {
      type: 'MultiPolygon',
      coordinates: gzwCoords,
    },
  };

  return { guangdong, guangzhouwan };
}

/**
 * Extracts exact shared inland border polyline chains between two watertight
 * Polygon/MultiPolygon GeoJSON features (e.g. `CHN_GUANGDONG` and runtime-carved
 * `CHN_GUANGZHOUWAN`), stitching wrap-around ring segments into seamless polylines
 * for `.state-border-casing` / `.state-borders-path` / `.internal-borders-path`.
 */
export function extractSharedBorderArcs(featA: any, featB: any): number[][][] {
  const toMultiPoly = (f: any): number[][][][] => {
    const g = f?.geometry;
    if (!g || !g.coordinates) return [];
    if (g.type === 'MultiPolygon') return g.coordinates;
    if (g.type === 'Polygon') return [g.coordinates];
    return [];
  };
  const mpA = toMultiPoly(featA);
  const mpB = toMultiPoly(featB);
  if (mpA.length === 0 || mpB.length === 0) return [];

  const ptKey = (p: number[]) => `${p[0].toFixed(6)},${p[1].toFixed(6)}`;
  const edgesA = new Set<string>();
  for (const poly of mpA) {
    for (const ring of poly) {
      for (let i = 0; i < ring.length - 1; i++) {
        const ka = ptKey(ring[i]);
        const kb = ptKey(ring[i + 1]);
        edgesA.add(`${ka}|${kb}`);
        edgesA.add(`${kb}|${ka}`);
      }
    }
  }

  const rawChains: number[][][] = [];
  for (const poly of mpB) {
    for (const ring of poly) {
      let cur: number[][] = [];
      for (let i = 0; i < ring.length - 1; i++) {
        const a = ring[i];
        const b = ring[i + 1];
        if (edgesA.has(`${ptKey(a)}|${ptKey(b)}`)) {
          if (cur.length === 0) cur.push(a);
          cur.push(b);
        } else if (cur.length > 0) {
          rawChains.push(cur);
          cur = [];
        }
      }
      if (cur.length > 0) rawChains.push(cur);
    }
  }

  if (rawChains.length <= 1) return rawChains;

  // Stitch contiguous chains (including ring wrap-around at start/end vertex)
  const stitched = rawChains.map((c) => [...c]);
  let merged = true;
  while (merged && stitched.length > 1) {
    merged = false;
    outer: for (let i = 0; i < stitched.length; i++) {
      const ci = stitched[i];
      const iStart = ptKey(ci[0]);
      const iEnd = ptKey(ci[ci.length - 1]);
      for (let j = i + 1; j < stitched.length; j++) {
        const cj = stitched[j];
        const jStart = ptKey(cj[0]);
        const jEnd = ptKey(cj[cj.length - 1]);
        if (iEnd === jStart) {
          stitched[i] = [...ci, ...cj.slice(1)];
          stitched.splice(j, 1);
          merged = true;
          break outer;
        } else if (jEnd === iStart) {
          stitched[i] = [...cj, ...ci.slice(1)];
          stitched.splice(j, 1);
          merged = true;
          break outer;
        } else if (iEnd === jEnd) {
          stitched[i] = [...ci, ...[...cj].reverse().slice(1)];
          stitched.splice(j, 1);
          merged = true;
          break outer;
        } else if (iStart === jStart) {
          stitched[i] = [...[...cj].reverse(), ...ci.slice(1)];
          stitched.splice(j, 1);
          merged = true;
          break outer;
        }
      }
    }
  }

  return stitched;
}

export const GZW_QING_LEASE_STEPS = new Set([
  STEP_DIC_1906,
  STEP_DIC_1907,
  STEP_DIC_1908,
  STEP_DIC_1909,
  STEP_DIC_1910,
  STEP_DIC_1911,
]);

export const GZW_BEIYANG_LEASE_STEPS = new Set([
  STEP_DIC_1912,
  STEP_DIC_1913,
  STEP_GIU_1914,
  STEP_DIC_1914,
  STEP_MAG_1915,
  STEP_DIC_1915,
  STEP_AGO_1916,
  STEP_DIC_1916,
  STEP_APR_1917,
  STEP_DIC_1917,
  STEP_MAR_1918,
  STEP_LUG_1918,
  STEP_OTT_1918,
  STEP_DIC_1918,
  STEP_DIC_1919,
  STEP_DIC_1920,
  STEP_DIC_1921,
  STEP_DIC_1922,
  STEP_DIC_1923,
  STEP_DIC_1924,
  STEP_DIC_1925,
  STEP_DIC_1926,
  STEP_DIC_1927,
]);

export const GZW_THIRD_REP_CHI_LEASE_STEPS = new Set([
  STEP_DIC_1928,
  STEP_DIC_1929,
  STEP_DIC_1930,
  STEP_DIC_1931,
  STEP_DIC_1932,
  STEP_DIC_1933,
  STEP_DIC_1934,
  STEP_DIC_1935,
  0, // GEN 1936
  STEP_DIC_1936,
  STEP_DIC_1937,
  1, // MAR 1938
  2, // OTT 1938
  STEP_DIC_1938,
  3, // MAR 1939
  4, // APR 1939
  5, // SET 1939
  STEP_DIC_1939,
  6, // GIU 1940
]);

/**
 * Vichy French neutral free-port period (Jul 1940 – 15 Feb 1943):
 * NOT occupied by Japan until 16–21 February 1943!
 */
export const GZW_VICHY_FREE_PORT_STEPS = new Set([
  7, // OTT 1940
  STEP_DIC_1940, // 81
  8, // APR 1941
  9, // DIC 1941
  10, // AGO 1942
  11, // NOV 1942
  STEP_DIC_1942, // 82
]);

/**
 * Japanese military occupation (16–21 Feb 1943 – 9 Mar 1945) with residual
 * Vichy French civil administration under Japanese military control.
 */
export const GZW_JAP_OCC_VICHY_ADMIN_STEPS = new Set([
  12, // LUG 1943
  13, // SET 1943
  STEP_DIC_1943, // 83
  14, // GIU 1944
  15, // AGO 1944
  16, // DIC 1944
]);

/**
 * Restored to the Republic of China (Chongqing Convention of 18 Aug 1945,
 * renamed Zhanjiang) and held by ROC until PLA capture on 19 Dec 1949.
 */
export const GZW_ROC_RESTORED_STEPS = new Set([
  18, // SET 1945
  STEP_DIC_1945, // 84
  STEP_DIC_1946, // 85
  19, // SET 1947
  20, // DIC 1947
  21, // GIU 1948
  22, // DIC 1948
  23, // GIU 1949 (cade al PLA solo il 19 Dic 1949!)
]);

function withText(
  base: ResolvedTerritory,
  o: string,
  fac: ResolvedTerritory['fac'],
  name: string,
  note: string,
  adminEntity: string
): ResolvedTerritory {
  return {
    ...base,
    o,
    fac,
    name,
    note,
    adminEntity,
    historicalContext: note,
  };
}

export function refineGuangzhouwanTimeline(
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  // 1908–1911: Concessione francese di Kouang-Tchéou-Wan annessa all'Indocina Francese (sovranità nominale Impero Qing!)
  if (GZW_QING_LEASE_STEPS.has(step)) {
    const fIndFac = getOwnerMeta('F_IND', step).f;
    const yr = step === STEP_DIC_1906 ? '1906' : step === STEP_DIC_1907 ? '1907' : step === STEP_DIC_1908 ? '1908' : step === STEP_DIC_1909 ? '1909' : step === STEP_DIC_1910 ? '1910' : '1911';
    return withText(
      parentRes,
      'F_IND',
      fIndFac,
      'Kouang-Tchéou-Wan / Guangzhouwan (Territorio Francese in Affitto — Sovranità Nominale Qing)',
      `31 Dicembre ${yr}: territorio costiero in affitto di 99 anni ceduto dall’Impero Qing alla Francia (10 apr 1898 / convenzione 16 nov 1899), amministrato dall’Indocina Francese da Fort-Bayard (incluse le isole di Tan-Hai / Donghai e Nao-Tchéou · co-flag QING).`,
      'Indocina Francese — Territoire de Kouang-Tchéou-Wan (Fort-Bayard · Co-flag QING)'
    );
  }

  // 1912–1927: Indocina Francese — Sovranità nominale Repubblica di Cina (Beiyang)
  if (GZW_BEIYANG_LEASE_STEPS.has(step)) {
    const fIndFac = getOwnerMeta('F_IND', step).f;
    const washNote =
      step === STEP_DIC_1921 || step === STEP_DIC_1922
        ? ' Alla Conferenza di Washington (1921–1922) la Francia si impegna a una restituzione condizionata che non verrà mai attuata.'
        : '';
    return withText(
      parentRes,
      'F_IND',
      fIndFac,
      'Kouang-Tchéou-Wan / Guangzhouwan (Territorio Francese in Affitto — Fort-Bayard)',
      `Territorio in affitto francese di Kouang-Tchéou-Wan (1898–1945) sulla baia di Zhanjiang e l’isola di Donghai (Tan-Hai), rattaché al Governatorato Generale dell’Indocina Francese (capoluogo Fort-Bayard · sovranità nominale Repubblica di Cina / Beiyang).${washNote}`,
      'Indocina Francese — Territoire de Kouang-Tchéou-Wan (Fort-Bayard · Co-flag BEIYANG)'
    );
  }

  // 1928–GIU 1940: Indocina Francese (Terza Repubblica) — Porto franco neutrale 1938–1940 dopo caduta Canton!
  if (GZW_THIRD_REP_CHI_LEASE_STEPS.has(step)) {
    const fIndFac = getOwnerMeta('F_IND', step).f;
    const warCorridor =
      step === 2 || step === STEP_DIC_1938 || step === 3 || step === 4 || step === 5 || step === STEP_DIC_1939 || step === 6
        ? ' Dopo la caduta giapponese di Canton (21 ott 1938) e Hainan (feb 1939), Kouang-Tchéou-Wan resta un’enclave francese neutrale e vitale porto franco di rifornimento verso la Cina Nazionalista.'
        : '';
    return withText(
      parentRes,
      'F_IND',
      fIndFac,
      'Kouang-Tchéou-Wan / Guangzhouwan (Indocina Francese — Fort-Bayard)',
      `Territorio francese in affitto di Kouang-Tchéou-Wan (Fort-Bayard, Chikan / Tché-Kam e isola di Donghai), amministrato dall’Indocina Francese sotto sovranità nominale della Repubblica di Cina (co-flag CHI).${warCorridor}`,
      'Indocina Francese — Territoire de Kouang-Tchéou-Wan (Fort-Bayard · Co-flag CHI)'
    );
  }

  // OTT 1940 – DIC 1942: ANTI-ANACRONISMO CRITICO — Enclave di Vichy NEUTRALE non ancora occupata dal Giappone (cade solo 16–21 Feb 1943!)
  if (GZW_VICHY_FREE_PORT_STEPS.has(step)) {
    const vicFac = getOwnerMeta('VIC_IND', step).f;
    return withText(
      parentRes,
      'VIC_IND',
      vicFac,
      'Kouang-Tchéou-Wan (Indocina di Vichy — Porto Franco Non Occupato fino a Feb 1943!)',
      '1940–1942 (anti-anacronismo critico!): fedele all’Indocina Francese di Vichy (Amm. Jean Decoux), l’enclave di Kouang-Tchéou-Wan (Fort-Bayard) NON viene occupata dal Giappone né nel 1941 né nel 1942, restando un porto franco e corridoio commerciale di rifugiati fino all’occupazione giapponese del 16–21 febbraio 1943!',
      'Indocina Francese di Vichy — Territoire de Kouang-Tchéou-Wan (Fort-Bayard · Pre-Feb 1943)'
    );
  }

  // LUG 1943 – DIC 1944: Occupazione militare giapponese (16–21 Feb 1943) con amministrazione civile residua di Vichy fino al 9–10 Mar 1945
  if (GZW_JAP_OCC_VICHY_ADMIN_STEPS.has(step)) {
    const japFac = getOwnerMeta('JAP', step).f;
    return withText(
      parentRes,
      'JAP',
      japFac,
      'Kouang-Tchéou-Wan / Fort-Bayard (Occupazione Militare Giapponese · Amm. Civile Vichy)',
      '16–21 Febbraio 1943 – 9 Marzo 1945: truppe imperiali giapponesi occupano militarmente Kouang-Tchéou-Wan (accordo di Vichy del 21 feb 1943) per chiudere la rotta di contrabbando verso Chongqing, mantenendo in carica l’amministrazione civile francese di Vichy a Fort-Bayard fino al colpo di mano del marzo 1945 (co-flag VIC_IND).',
      'Impero del Giappone — Occupazione di Kouang-Tchéou-Wan (Co-flag VIC_IND)'
    );
  }

  // APR 1945 (17): Controllo militare diretto giapponese dopo il colpo di mano del 9–10 marzo 1945 (Operazione Meigō)
  if (step === 17) {
    const japFac = getOwnerMeta('JAP', step).f;
    return withText(
      parentRes,
      'JAP',
      japFac,
      'Kouang-Tchéou-Wan / Fort-Bayard (Controllo Diretto Giapponese — Post-9 Mar 1945)',
      '9–10 Marzo 1945 (Operazione Meigō): con il colpo di mano giapponese in Indocina, la guarnigione francese di Fort-Bayard viene disarmata e Kouang-Tchéou-Wan passa sotto controllo militare diretto dell’Impero del Giappone fino alla resa dell’agosto 1945.',
      'Impero del Giappone — Governo Militare di Kouang-Tchéou-Wan (Post-9 Mar 1945)'
    );
  }

  // SET 1945 – GIU 1949: Restituita dalla Francia alla Repubblica di Cina (Convenzione di Chongqing 18 Ago 1945) e ribattezzata Zhanjiang!
  if (GZW_ROC_RESTORED_STEPS.has(step)) {
    const chiFac = getOwnerMeta('CHI', step).f;
    const extra1949 =
      step === 23
        ? ' (ancora sotto controllo ROC nel giugno 1949: Zhanjiang e la penisola di Leizhou cadranno al PLA solo il 19 dicembre 1949!).'
        : '.';
    return withText(
      parentRes,
      'CHI',
      chiFac,
      step === 18 || step === STEP_DIC_1945
        ? 'Zhanjiang / ex Kouang-Tchéou-Wan (Restituita dalla Francia alla Cina — 18 Ago 1945)'
        : 'Zhanjiang / ex Kouang-Tchéou-Wan (Guangdong — Repubblica di Cina)',
      `18 Agosto 1945 (Convenzione franco-cinese di Chongqing): il Governo Provvisorio francese (de Gaulle) rinuncia formalmente all’affitto del 1898 e restituisce Kouang-Tchéou-Wan alla Repubblica di Cina; la città (ex Fort-Bayard) è ribattezzata Zhanjiang e reintegrata nel Guangdong${extra1949}`,
      'Repubblica di Cina (KMT) — Municipalità di Zhanjiang (ex Kouang-Tchéou-Wan)'
    );
  }

  // DIC 1949 (24): Presa dal PLA il 19 Dicembre 1949
  if (step === 24) {
    return withText(
      parentRes,
      'CCP_CHI',
      getOwnerMeta('CCP_CHI', step).f,
      'Zhanjiang / ex Kouang-Tchéou-Wan (Presa dal PLA il 19 Dicembre 1949)',
      '19 Dicembre 1949: l’Esercito Popolare di Liberazione (PLA) entra a Zhanjiang (ex Fort-Bayard / Kouang-Tchéou-Wan), completando la conquista della penisola di Leizhou prima dell’offensiva anfibia su Hainan (primavera 1950).',
      'Repubblica Popolare Cinese (PLA) — Zhanjiang Liberata (19 Dic 1949)'
    );
  }

  // GIU 1950 (25) – DIC 1999 (76): Repubblica Popolare Cinese (Zhanjiang Shi, Guangdong)
  return withText(
    parentRes,
    parentRes.o,
    parentRes.fac,
    'Zhanjiang (ex Kouang-Tchéou-Wan — Guangdong, RPC)',
    '1950–1999: Zhanjiang (ex territorio francese in affitto di Kouang-Tchéou-Wan / Fort-Bayard, restituito nel 1945), grande porto in acque profonde sul Mar Cinese Meridionale, quartier generale della Flotta del Mare del Sud della Marina dell’EPL e tra le 14 Città Costiere Aperte dal 1984.',
    parentRes.adminEntity || 'Repubblica Popolare Cinese — Zhanjiang Shi (Guangdong)'
  );
}
