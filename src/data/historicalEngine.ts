import { HISTORICAL_CITIES, getCityOwner } from '../components/TacticalMap';
import * as d3 from 'd3';
import { ResolvedTerritory, StatsStep } from '../types';
import { resolveFeature, resolveHB, applyStep68Overrides, applyStep69Overrides, applyStep70Overrides, applyStep71Overrides, applyStep72Overrides, applyStep73Overrides, applyStep74Overrides, applyStep75Overrides, applyStep76Overrides } from './georesolver';
import { isFrenchPacificProvince } from './frenchPacificProvinces';
import { getOwnerMeta } from './owners';
import { getExtendedToponym } from './historicalToponyms';
import { STEPS, STEP_DIC_1906, STEP_DIC_1907, STEP_DIC_1908, STEP_DIC_1909, STEP_DIC_1910, STEP_DIC_1911, STEP_DIC_1912, STEP_DIC_1913, STEP_GIU_1914, STEP_DIC_1914, STEP_MAG_1915, STEP_DIC_1915, STEP_AGO_1916, STEP_DIC_1916, STEP_APR_1917, STEP_DIC_1917, STEP_MAR_1918, STEP_LUG_1918, STEP_OTT_1918, STEP_DIC_1918, STEP_DIC_1919, STEP_DIC_1920, STEP_DIC_1921, STEP_DIC_1922, STEP_DIC_1923, STEP_DIC_1924, STEP_DIC_1925, STEP_DIC_1926, STEP_DIC_1927, STEP_DIC_1928, STEP_DIC_1929, STEP_DIC_1930, STEP_DIC_1931, STEP_DIC_1932, STEP_DIC_1933, STEP_DIC_1934, STEP_DIC_1935, STEP_DIC_1936, STEP_DIC_1937, STEP_DIC_1938, STEP_DIC_1939, STEP_DIC_1940, STEP_DIC_1942, STEP_DIC_1943, STEP_DIC_1945, STEP_DIC_1946 } from './historySteps';
import { applyDec1906Overrides } from './dec1906Overrides';
import { applyDec1907Overrides } from './dec1907Overrides';
import { applyDec1908Overrides } from './dec1908Overrides';
import { applyDec1909Overrides } from './dec1909Overrides';
import { applyDec1910Overrides } from './dec1910Overrides';
import { applyDec1911Overrides } from './dec1911Overrides';
import { applyDec1912Overrides } from './dec1912Overrides';
import { applyDec1913Overrides } from './dec1913Overrides';
import { applyJun1914Overrides } from './jun1914Overrides';
import { applyDec1914Overrides } from './dec1914Overrides';
import { applyMay1915Overrides } from './may1915Overrides';
import { applyDec1915Overrides } from './dec1915Overrides';
import { applyAgo1916Overrides } from './ago1916Overrides';
import { applyDic1916Overrides } from './dec1916Overrides';
import { applyApr1917Overrides } from './apr1917Overrides';
import { applyDec1917Overrides } from './dec1917Overrides';
import { applyMar1918Overrides } from './mar1918Overrides';
import { applyJul1918Overrides } from './jul1918Overrides';
import { applyOct1918Overrides } from './oct1918Overrides';
import { applyDec1918Overrides } from './dec1918Overrides';
import { applyDec1919Overrides } from './dec1919Overrides';
import { applyDec1920Overrides } from './dec1920Overrides';
import { applyDec1921Overrides } from './dec1921Overrides';
import { applyDec1922Overrides } from './dec1922Overrides';
import { applyDec1923Overrides } from './dec1923Overrides';
import { applyDec1924Overrides } from './dec1924Overrides';
import { applyDec1925Overrides } from './dec1925Overrides';
import { applyDec1926Overrides } from './dec1926Overrides';
import { applyDec1927Overrides } from './dec1927Overrides';
import { applyDec1928Overrides } from './dec1928Overrides';
import { applyDec1929Overrides } from './dec1929Overrides';
import { applyDec1930Overrides } from './dec1930Overrides';
import { applyDec1931Overrides } from './dec1931Overrides';
import { applyDec1932Overrides } from './dec1932Overrides';
import { isSaudiProvinceId, resolveSaudiProvince, refineIraqNajdNeutralZoneTimeline } from './saudiProvinces';
import { applyDec1933Overrides } from './dec1933Overrides';
import { applyDec1934Overrides } from './dec1934Overrides';
import { applyDec1935Overrides } from './dec1935Overrides';
import { applyDec1936Overrides, cleanJan1936Truth } from './dec1936Overrides';
import { applyDec1937Overrides } from './dec1937Overrides';
import { applyDec1938Overrides } from './dec1938Overrides';
import { applyDec1939Overrides } from './dec1939Overrides';
import { applyDec1940Overrides } from './dec1940Overrides';
import { applyDec1942Overrides } from './dec1942Overrides';
import { applyDec1943Overrides } from './dec1943Overrides';
import { applyDec1945Overrides } from './dec1945Overrides';
import { applyDec1946Overrides } from './dec1946Overrides';
import { buildFeaturePopulationContext } from './historicalPopulation';
import { refineCroatiaSplitTimeline } from './croatiaSplitTimeline';
import { SPLIT_1992_PARENTS, refineSplit1992Timeline } from './splits1992Timeline';
import { SPLIT_1993_PARENTS, refineSplit1993Timeline } from './splits1993Timeline';
import { SPLIT_1994_PARENTS, refineSplit1994Timeline } from './splits1994Timeline';
import { SPLIT_1995_PARENTS, refineSplit1995Timeline } from './splits1995Timeline';
import { SPLIT_1996_PARENTS, refineSplit1996Timeline } from './splits1996Timeline';
import { SPLIT_1997_PARENTS, refineSplit1997Timeline } from './splits1997Timeline';
import { SPLIT_1998_PARENTS, refineSplit1998Timeline } from './splits1998Timeline';
import { SPLIT_1999_PARENTS, refineSplit1999Timeline } from './splits1999Timeline';
import { resolveWesternSaharaRasdSplit, refineWesternSaharaParentLabels } from './westernSaharaTimeline';
import { FR_DEMARC_SPLIT_PARENTS, refineFranceDemarcationSplit } from './franceDemarcationSplits';
import { MAN_MEJ_SPLIT_PARENTS, refineManMejSplitTimeline } from './manchukuoMengjiangSplits';
import { refineOltreGiubaTimeline } from './oltreGiubaTimeline';
import { refineQingdaoTimeline } from './qingdaoTimeline';
import { refineGuangzhouwanTimeline } from './guangzhouwanTimeline';
import {
  SAF_PRE_UNION_SPLIT_PARENTS,
  SAF_PRE_UNION_STEPS,
  refineSafPostUnionProvince,
} from './southAfricaPreUnion';

/**
 * HISTORICAL CARTOGRAPHY BACKEND ENGINE
 * 
 * Pipeline automatizzata di elaborazione, normalizzazione geospaziale,
 * applicazione dei trattati storici (1936-1940), sanificazione topologica
 * ed eliminazione rigorosa di buchi neri e anomalie di sbordamento oceanico.
 */

// Heuristic lookup table for ISO / Country codes fallback to guarantee zero unassigned territories
export const ISO_COUNTRY_FALLBACKS: Record<string, { o: string; n: string }> = {
  GER: { o: 'GER', n: 'Reich Tedesco' },
  DEU: { o: 'GER', n: 'Reich Tedesco' },
  ITA: { o: 'ITA', n: 'Regno d\'Italia' },
  FRA: { o: 'FRA', n: 'Repubblica Francese' },
  GBR: { o: 'UK', n: 'Regno Unito' },
  POL: { o: 'POL', n: 'Polonia' },
  CZE: { o: 'CZE', n: 'Cecoslovacchia' },
  HUN: { o: 'HUN', n: 'Ungheria' },
  ROM: { o: 'ROM', n: 'Romania' },
  BUL: { o: 'BUL', n: 'Bulgaria' },
  GRE: { o: 'GRE', n: 'Grecia' },
  ALB: { o: 'ALB', n: 'Albania' },
  TUR: { o: 'TUR', n: 'Turchia' },
  SOV: { o: 'SOV', n: 'Unione Sovietica' },
  FIN: { o: 'FIN', n: 'Finlandia' },
  SWE: { o: 'SWE', n: 'Svezia' },
  NOR: { o: 'NOR', n: 'Norvegia' },
  DEN: { o: 'DEN', n: 'Danimarca' },
  HOL: { o: 'HOL', n: 'Paesi Bassi' },
  BEL: { o: 'BEL', n: 'Belgio' },
  LUX: { o: 'LUX', n: 'Lussemburgo' },
  IRE: { o: 'IRE', n: 'Irlanda' },
  ICE: { o: 'ICE', n: 'Islanda' },
  EST: { o: 'EST', n: 'Estonia' },
  LAT: { o: 'LAT', n: 'Lettonia' },
  LIT: { o: 'LIT', n: 'Lituania' },
  SWI: { o: 'SWI', n: 'Svizzera' },
  AUS: { o: 'AUS', n: 'Austria' },
  POR: { o: 'POR', n: 'Portogallo' },
  ESP: { o: 'SPR', n: 'Repubblica Spagnola' },
  SMR: { o: 'SMR', n: 'Serenissima Repubblica di San Marino' },
  VAT: { o: 'VAT', n: 'Stato della Città del Vaticano' },
  GIB: { o: 'GIB', n: 'Gibilterra' },
  LIE: { o: 'LIE', n: 'Principato del Liechtenstein' },
  IT: { o: 'ITA', n: 'Regno d\'Italia' },
  DE: { o: 'GER', n: 'Reich Tedesco' },
  FR: { o: 'FRA', n: 'Repubblica Francese' },
  GB: { o: 'UK', n: 'Regno Unito' },
  UK: { o: 'UK', n: 'Regno Unito' },
  ES: { o: 'SPR', n: 'Repubblica Spagnola' },
  PT: { o: 'POR', n: 'Portogallo' },
  CH: { o: 'SWI', n: 'Svizzera' },
  AT: { o: 'AUS', n: 'Austria' },
  PL: { o: 'POL', n: 'Polonia' },
  CS: { o: 'CZE', n: 'Cecoslovacchia' },
  CZ: { o: 'CZE', n: 'Cecoslovacchia' },
  SK: { o: 'CZE', n: 'Cecoslovacchia' },
  HU: { o: 'HUN', n: 'Ungheria' },
  RO: { o: 'ROM', n: 'Romania' },
  BG: { o: 'BUL', n: 'Bulgaria' },
  GR: { o: 'GRE', n: 'Grecia' },
  EL: { o: 'GRE', n: 'Grecia' },
  AL: { o: 'ALB', n: 'Albania' },
  YU: { o: 'YUG', n: 'Regno di Jugoslavia' },
  YUG: { o: 'YUG', n: 'Regno di Jugoslavia' },
  HR: { o: 'YUG', n: 'Jugoslavia (Croazia)' },
  SI: { o: 'YUG', n: 'Jugoslavia (Slovenia)' },
  BA: { o: 'YUG', n: 'Jugoslavia (Bosnia)' },
  ME: { o: 'YUG', n: 'Jugoslavia (Montenegro)' },
  RS: { o: 'YUG', n: 'Jugoslavia (Serbia)' },
  MK: { o: 'YUG', n: 'Jugoslavia (Macedonia)' },
  TR: { o: 'TUR', n: 'Turchia' },
  RU: { o: 'SOV', n: 'Unione Sovietica' },
  SU: { o: 'SOV', n: 'Unione Sovietica' },
  UA: { o: 'SOV', n: 'Unione Sovietica' },
  BY: { o: 'SOV', n: 'Unione Sovietica' },
  MD: { o: 'ROM', n: 'Romania (Bessarabia)' },
  FI: { o: 'FIN', n: 'Finlandia' },
  SE: { o: 'SWE', n: 'Svezia' },
  NO: { o: 'NOR', n: 'Norvegia' },
  DK: { o: 'DEN', n: 'Danimarca' },
  NL: { o: 'HOL', n: 'Paesi Bassi' },
  BE: { o: 'BEL', n: 'Belgio' },
  LU: { o: 'LUX', n: 'Lussemburgo' },
  IE: { o: 'IRE', n: 'Irlanda' },
  IS: { o: 'ICE', n: 'Islanda' },
  EE: { o: 'EST', n: 'Estonia' },
  LV: { o: 'LAT', n: 'Lettonia' },
  LT: { o: 'LIT', n: 'Lituania' },
  US: { o: 'USA', n: 'Stati Uniti d\'America' },
  USA: { o: 'USA', n: 'Stati Uniti d\'America' },
  CA: { o: 'CAN', n: 'Dominion del Canada' },
  CAN: { o: 'CAN', n: 'Dominion del Canada' },
  AU: { o: 'AST', n: 'Australia' },
  NZ: { o: 'NZL', n: 'Nuova Zelanda' },
  ZA: { o: 'SAF', n: 'Unione Sudafricana' },
  IN: { o: 'RAJ', n: 'Raj Britannico' },
  CN: { o: 'CHI', n: 'Repubblica di Cina' },
  JP: { o: 'JAP', n: 'Impero del Giappone' },
  BR: { o: 'BRA', n: 'Brasile' },
  AR: { o: 'ARG', n: 'Argentina' },
  CL: { o: 'CHL', n: 'Cile' },
  PE: { o: 'PRU', n: 'Perù' },
  CO: { o: 'COL', n: 'Colombia' },
  VE: { o: 'VEN', n: 'Venezuela' },
  MX: { o: 'MEX', n: 'Messico' },
  DZ: { o: 'F_NAF', n: 'Algeria Francese' },
  MA: { o: 'F_NAF', n: 'Marocco Francese' },
  TN: { o: 'F_NAF', n: 'Tunisia Francese' },
  EG: { o: 'EGY', n: 'Regno d\'Egitto' },
  LY: { o: 'ITA', n: 'Libia Italiana' },
  ET: { o: 'ETH', n: 'Impero d\'Etiopia' },
  SO: { o: 'ITA', n: 'Somalia Italiana' },
  IQ: { o: 'IRQ', n: 'Regno dell\'Iraq' },
  SA: { o: 'SAU', n: 'Arabia Saudita' },
  IR: { o: 'IRN', n: 'Impero dell\'Iran' },
  SY: { o: 'F_SYR', n: 'Mandato di Siria' },
  LB: { o: 'F_SYR', n: 'Grande Libano' },
  IL: { o: 'UK', n: 'Mandato di Palestina' },
  JO: { o: 'UK', n: 'Transgiordania' },
  AD: { o: 'AND', n: 'Principato d\'Andorra' },
  AND: { o: 'AND', n: 'Principato d\'Andorra' },
};

/**
 * 1. SANIFICAZIONE TOPOLOGICA E CONTROLLO SFERICO (Anti-Sbordamento Oceani)
 * Assicura che l'orientamento dei vertici (winding order) sia conforme e che
 * nessun poligono superi l'emisfero terrestre invertendo accidentalmente la terraferma col mare.
 */
function polyNeedsReverseWinding(polyCoords: any[][]): boolean {
  const ext = polyCoords?.[0];
  if (!ext || ext.length < 3) return false;
  if (polyCoords.length === 1) {
    let area2 = 0;
    let minLon = 180;
    let maxLon = -180;
    const n = ext.length;
    for (let i = 0; i < n; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % n];
      const x1 = p1[0];
      const x2 = p2[0];
      if (x1 < minLon) minLon = x1;
      if (x1 > maxLon) maxLon = x1;
      area2 += x1 * p2[1] - x2 * p1[1];
    }
    if (maxLon - minLon < 140 && Math.abs(area2) >= 1e-10) {
      return area2 > 0;
    }
  }
  return d3.geoArea({ type: 'Polygon', coordinates: polyCoords } as any) > 2 * Math.PI;
}

export function sanitizeTopology(feature: any): void {
  if (!feature || !feature.geometry) return;
  const geom = feature.geometry;

  try {
    if (geom.type === 'Polygon') {
      if (polyNeedsReverseWinding(geom.coordinates)) {
        geom.coordinates = geom.coordinates.map((ring: any[]) => [...ring].reverse());
      }
    } else if (geom.type === 'MultiPolygon') {
      geom.coordinates = geom.coordinates.map((poly: any[]) =>
        polyNeedsReverseWinding(poly) ? poly.map((ring: any[]) => [...ring].reverse()) : poly
      );
    }
  } catch (err) {
    // ignore
  }
}

/**
 * 2. MOTORE DI GUARIGIONE BUCHI NERI (Anti-Black Hole Heuristic Solver)
 * Interviene nel caso in cui una feature non trovi corrispondenza diretta nel georesolver
 * assegnandole il legittimo proprietario storico in base a coordinate, codici NUTS o affinità geopolitica.
 */
export function healOrphanTerritory(feature: any, step: number): ResolvedTerritory {
  const props = feature.properties || {};
  const nutsId = String(props.NUTS_ID || props.id || '').toUpperCase();
  const cntrCode = String(props.CNTR_CODE || props.CNTR_ID || props.country_code || '').toUpperCase();
  const name = String(props.NAME || props.NUTS_NAME || props.NAME_ENGL || props.NAME_LATN || '').trim();

  // Heuristic A: Prefix NUTS ID
  if (nutsId.length >= 2) {
    const prefix = nutsId.substring(0, 2);
    if (ISO_COUNTRY_FALLBACKS[prefix]) {
      const fb = ISO_COUNTRY_FALLBACKS[prefix];
      return {
        o: fb.o,
        name: name || fb.n,
        historicalContext: `${fb.n} (Riconciliazione Topologica NUTS ${prefix})`,
        fac: getOwnerMeta(fb.o).f,
      };
    }
  }

  // Heuristic B: ISO Country Code
  if (cntrCode && ISO_COUNTRY_FALLBACKS[cntrCode]) {
    const fb = ISO_COUNTRY_FALLBACKS[cntrCode];
    return {
      o: fb.o,
      name: name || fb.n,
      historicalContext: `${fb.n} (Riconciliazione ISO ${cntrCode})`,
      fac: getOwnerMeta(fb.o).f,
    };
  }

  // Heuristic C: Centroid spatial matching
  let cent = feature.__cent;
  if (!cent && feature.geometry) {
    try {
      cent = d3.geoCentroid(feature);
    } catch (e) {
      cent = [0, 0];
    }
  }

  if (cent && (cent[0] !== 0 || cent[1] !== 0)) {
    const [lon, lat] = cent;
    // Area Penisola Balcanica / Jugoslavia
    if (lon >= 13.5 && lon <= 23.0 && lat >= 40.5 && lat <= 46.8) {
      return { o: 'YUG', name: name || 'Jugoslavija', historicalContext: 'Kraljevina Jugoslavija', fac: 'Neutrale' };
    }
    // Penisola Iberica
    if (lon >= -10.0 && lon <= 3.5 && lat >= 35.8 && lat <= 44.0) {
      const isSpain = lon >= -9.0;
      return isSpain
        ? {
            o: step >= 3 ? 'SPA' : 'SPR',
            name: name || 'España',
            historicalContext: step >= 3 ? 'Estado Español (Franquista)' : 'Segunda República Española',
            fac: step >= 3 ? 'Neutrale' : 'Alleati',
          }
        : { o: 'POR', name: name || 'Portugal', historicalContext: 'República Portuguesa (Estado Novo)', fac: 'Neutrale' };
    }
    // Scandinavia
    if (lat >= 55.0 && lat <= 71.0) {
      if (lon >= 4.0 && lon <= 13.0) return { o: 'NOR', name: name || 'Norge', historicalContext: 'Kongeriket Norge', fac: 'Neutrale' };
      if (lon >= 11.0 && lon <= 24.0) return { o: 'SWE', name: name || 'Sverige', historicalContext: 'Konungariket Sverige', fac: 'Neutrale' };
      if (lon >= 20.0 && lon <= 32.0) return { o: 'FIN', name: name || 'Suomi', historicalContext: 'Suomen tasavalta', fac: 'Neutrale' };
    }
    // Europa Centro-Orientale / URSS
    if (lon >= 28.0 && lat >= 45.0 && lat <= 68.0) {
      return { o: 'SOV', name: name || 'SSSR', historicalContext: 'SSSR (Sojuz Sovetskih Socialističeskih Respublik)', fac: 'Comintern' };
    }
  }

  // Ultima ratio: Neutrale con toponimo originale
  return {
    o: 'NEU',
    name: name || 'Territorio Neutrale',
    historicalContext: 'Territorio sovrano non allineato',
    fac: 'Neutrale',
  };
}

/**
 * 3. RISOLUZIONE INTEGRATA DELLA VERITÀ STORICA
 * Combina georesolver, precisione geometrica e toponomastica dinamica con zero tolleranza per i buchi neri.
 */
function applyEarlyEraSanitation(
  fidUpper: string,
  step: number,
  res: ResolvedTerritory
): ResolvedTerritory {
  let out = res;
  // 1909–1921 (steps 100..119): il Giappone è potenza Alleata / Alleanza Anglo-Giapponese / membro fondatore SdN
  if (step >= 100 && step <= 119 && out.o === 'JAP' && out.fac !== 'Alleati') {
    out = { ...out, fac: 'Alleati' };
  }
  // CHN_SHANDONG pre-settembre 1930 (steps 92..119): rimuove anacronismo "Han Fuju" (governatore solo 1930–1937!)
  if (fidUpper === 'CHN_SHANDONG' && step >= 92 && step <= 119) {
    const cleanName =
      step >= 100 ? 'Shandong Sheng (Jinan · Ferrovia Jiaoji Contesa)' :
      step >= 97  ? 'Shandong Sheng (Jinan — Rep. di Cina Beiyang)' :
      step >= 94  ? 'Shandong Sheng (Jinan — Zhang Zongchang / Beiyang)' :
      step === 93 ? 'Shandong Sheng (Jinan — Spedizione del Nord / Crisi 1928)' :
                    'Shandong Sheng (Jinan — Repubblica di Cina KMT)';
    const curName = String(out.name || '');
    const curAdmin = String(out.adminEntity || '');
    const curNote = String(out.note || '');
    if (curName.includes('Han Fuju') || curAdmin.includes('Han Fuju') || curNote.includes('Han Fuju')) {
      out = {
        ...out,
        name: curName.includes('Han Fuju') ? cleanName : out.name,
        adminEntity: curAdmin.includes('Han Fuju') ? cleanName : out.adminEntity,
        note: curNote.includes('Han Fuju')
          ? 'Provincia dello Shandong (Repubblica di Cina · amministrazione provinciale pre-1930).'
          : out.note,
        historicalContext: curNote.includes('Han Fuju')
          ? 'Provincia dello Shandong (Repubblica di Cina · amministrazione provinciale pre-1930).'
          : out.historicalContext,
      };
    }
  }
  return out;
}

export function resolveHistoricalTruth(feature: any, step: number): ResolvedTerritory {
  if (!feature) {
    return { o: 'NEU', name: 'Territorio Sconosciuto', fac: 'Neutrale' };
  }
  // Pre-resolution watertight delegation for Manchukuo 14-province & Mengjiang/Alxa splits across ALL 91 steps
  const earlyFidUpper = String(feature.id || feature.properties?.id || '').toUpperCase().trim();
  // 13 province ADM1 saudite (SA01..SA14, watertight da sa.json) lungo l'intera timeline 1931–1999 (zero ricorsione)
  if (isSaudiProvinceId(earlyFidUpper)) {
    return resolveSaudiProvince(feature, step, { o: 'SAU', name: earlyFidUpper, fac: 'Neutrale' });
  }
  // Stato Monastico Autonomo del Monte Athos (Agio Oros / Άγιον Όρος — Art. 105 Cost. Greca, 1936–1999)
  // Split watertight dei Fronti Occidentale e del Piave WWI (31 Mar / 31 Lug / 31 Ott 1918): su tutti gli altri 104 step delega 1:1 al dipartimento/provincia padre!
  const WWI_WEST_SPLIT_PARENTS: Record<string, string> = {
    BE252_WWI_EAST: 'BE252',
    BE253_WWI_EAST: 'BE253',
    FRE11_WWI_WEST: 'FRE11',
    FRE12_WWI_EAST: 'FRE12',
    FRE21_WWI_SOUTH: 'FRE21',
    FRE22_WWI_NE: 'FRE22',
    FRE23_WWI_EAST: 'FRE23',
    FRF12_WWI_WEST: 'FRF12',
    FRF23_WWI_NORTH: 'FRF23',
    FRF31_WWI_NORTH: 'FRF31',
    FRF32_WWI_NE: 'FRF32',
    ITH20_WWI_SW: 'ITH20',
    ITH32_WWI_NORTH: 'ITH32',
    ITH34_WWI_EAST: 'ITH34',
    ITH35_WWI_EAST: 'ITH35',
  };
  // Africa Orientale Tedesca SE (Lettow-Vorbeck) & Samarra Sud (23 apr 1917): delegano 1:1 ai parent fuori dagli step attivi!
  if (earlyFidUpper === 'TZ_WWI_SE_LETTOW' && step !== STEP_APR_1917 && step !== STEP_DIC_1916) {
    const parentProps = { ...(feature.properties || {}) };
    delete parentProps.CNTR_CODE;
    delete parentProps.NUTS_ID;
    delete parentProps.NAME_LATN;
    delete parentProps.name;
    parentProps.id = 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF';
    const parentView = {
      ...feature,
      id: 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF',
      properties: parentProps,
    };
    return resolveHistoricalTruth(parentView, step);
  }
  if (earlyFidUpper === 'IQSD_WWI_SOUTH' && step !== STEP_APR_1917) {
    const parentProps = { ...(feature.properties || {}) };
    delete parentProps.name;
    parentProps.id = 'IQSD';
    parentProps.NUTS_ID = 'IQSD';
    parentProps.NAME_LATN = 'Sala ad-Din';
    parentProps.NUTS_NAME = 'Sala ad-Din';
    parentProps.NAME = 'Sala ad-Din';
    const parentView = {
      ...feature,
      id: 'IQSD',
      properties: parentProps,
    };
    return resolveHistoricalTruth(parentView, step);
  }
  // Isole estoni (Operazione Albion, ott 1917): su tutti i 108 step !== DIC 1917 delega 1:1 a EE004!
  if (earlyFidUpper === 'EE004_WWI_ISLANDS' && step !== STEP_DIC_1917) {
    const parentProps = { ...(feature.properties || {}) };
    delete parentProps.name;
    delete parentProps.NAME;
    delete parentProps.HISTORICAL_PARENT;
    delete parentProps.REGION_KIND;
    parentProps.id = 'EE004';
    parentProps.NUTS_ID = 'EE004';
    parentProps.NAME_LATN = 'Lääne-Eesti';
    parentProps.NUTS_NAME = 'Lääne-Eesti';
    const parentView = {
      ...feature,
      id: 'EE004',
      properties: parentProps,
    };
    return resolveHistoricalTruth(parentView, step);
  }
  if (
    WWI_WEST_SPLIT_PARENTS[earlyFidUpper] &&
    step !== STEP_DIC_1906 &&
    step !== STEP_DIC_1907 &&
    step !== STEP_DIC_1908 &&
    step !== STEP_DIC_1909 &&
    step !== STEP_DIC_1910 &&
    step !== STEP_DIC_1911 &&
    step !== STEP_DIC_1912 &&
    step !== STEP_DIC_1913 &&
    step !== STEP_GIU_1914 &&
    step !== STEP_DIC_1914 &&
    step !== STEP_MAG_1915 &&
    step !== STEP_DIC_1915 &&
    step !== STEP_AGO_1916 &&
    step !== STEP_DIC_1916 &&
    step !== STEP_APR_1917 &&
    step !== STEP_DIC_1917 &&
    step !== STEP_MAR_1918 &&
    step !== STEP_LUG_1918 &&
    step !== STEP_OTT_1918
  ) {
    const parentId = WWI_WEST_SPLIT_PARENTS[earlyFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: { ...(feature.properties || {}), id: parentId, NUTS_ID: parentId },
    };
    return resolveHistoricalTruth(parentView, step);
  }
  if (earlyFidUpper === 'HB_IRAQ_NAJD_NEUTRAL_ZONE') {
    const baseSau: ResolvedTerritory = { o: 'SAU', name: 'Neutral Zone', note: '', fac: 'Neutrale' };
    return refineIraqNajdNeutralZoneTimeline(step, baseSau);
  }
  if (earlyFidUpper === 'EL_AGIO_OROS') {
    if (step === STEP_DIC_1906 || step === STEP_DIC_1907 || step === STEP_DIC_1908 || step === STEP_DIC_1909 || step === STEP_DIC_1910 || step === STEP_DIC_1911) {
      const dtLbl = step === STEP_DIC_1906 ? '31 Dicembre 1906' : step === STEP_DIC_1907 ? '31 Dicembre 1907' : step === STEP_DIC_1908 ? '31 Dicembre 1908' : step === STEP_DIC_1909 ? '31 Dicembre 1909' : step === STEP_DIC_1910 ? '31 Dicembre 1910' : '31 Dicembre 1911';
      const note = `${dtLbl}: Agio Oros — Monte Athos ancora formalmente sotto alta sovranità dell’Impero Ottomano (liberazione greca il 2 novembre 1912).`;
      return {
        o: 'TUR',
        fac: 'Neutrale',
        name: 'Agio Oros — Monte Athos (Impero Ottomano · Pre-2 Nov 1912)',
        adminEntity: 'Impero Ottomano — Agio Oros / Monte Athos',
        note,
        historicalContext: note,
      };
    }
    const isAxisOcc = (step >= 8 && step <= 15) || step === STEP_DIC_1942 || step === STEP_DIC_1943;
    const isPost1993Eu = step >= 70 && step <= 76;
    const isEec1981to1992 = step >= 58 && step <= 69;
    const isCivilWar = step === 85 || (step >= 19 && step <= 23) || step === 16;
    if (isAxisOcc) {
      const note = 'Dopo l’invasione della Grecia (aprile 1941), l’Iera Epistasia di Karyes ottiene dal Reich la tutela diretta della Wehrmacht per preservare i venti monasteri sovrani: Agio Oros resta sotto amministrazione militare tedesca fino all’ottobre 1944, separato dalla zona di occupazione bulgara.';
      return {
        o: 'GER',
        fac: 'Asse',
        name: 'Agio Oros — Monte Athos (Protettorato Militare Tedesco)',
        adminEntity: 'Wehrmacht — Befehlsbereich Saloniki-Ägäis / Hiera Koinotita (Karyes)',
        note,
        historicalContext: note,
      };
    }
    const baseGreView = { ...feature, id: 'EL527', properties: { ...(feature.properties || {}), id: 'EL527', NUTS_ID: 'EL527' } };
    const greBase = resolveHistoricalTruth(baseGreView, step);
    const note = isCivilWar
      ? 'Autogoverno monastico della Hiera Koinotita (Karyes) sotto sovranità greca (Art. 105 Cost. greca e Carta del 1926). Durante il ritiro tedesco (ott 1944) e la Guerra Civile Greca (1946–1949) il Monte Athos mantiene rigorosamente la neutralità sacra (avaton), restando estraneo al controllo ELAS/DSE.'
      : isPost1993Eu
      ? 'Stato Monastico Autonomo del Monte Athos (Hiera Koinotita, Karyes · Art. 105 Cost. greca). All’interno dell’Unione Europea (Maastricht 1993) conserva il Protocollo n. 4 sullo statuto speciale e sull’avaton millenario.'
      : isEec1981to1992
      ? 'Stato Monastico Autonomo del Monte Athos (Hiera Koinotita, Karyes · Art. 105 Cost. greca). Dal 1° gennaio 1981 (adesione della Grecia alla CEE) è tutelato dal Protocollo n. 4 sullo statuto speciale e sull’avaton millenario.'
      : 'Stato Monastico Autonomo del Monte Athos (Agion Oros · Carta Costituzionale del 1926, Art. 105 Cost. greca): territorio autonomo sotto sovranità ellenica amministrato dai venti monasteri sovrani riuniti nella Hiera Koinotita di Karyes.';
    return {
      ...greBase,
      o: 'GRE',
      fac: step >= 29 && step <= 76 ? 'Alleati' : greBase.fac === 'Asse' || greBase.fac === 'Comintern' ? 'Alleati' : greBase.fac,
      name: 'Agio Oros — Monte Athos (Stato Monastico Autonomo)',
      adminEntity:
        step >= 50 && step <= 76
          ? 'Repubblica Ellenica — Hiera Koinotita di Karyes (Agion Oros)'
          : 'Regno di Grecia — Hiera Koinotita di Karyes (Agion Oros)',
      note,
      historicalContext: note,
    };
  }
  if (earlyFidUpper === 'SO_OLTREGIUBA' && step !== STEP_DIC_1924 && step !== STEP_DIC_1923 && step !== STEP_DIC_1922 && step !== STEP_DIC_1921 && step !== STEP_DIC_1920 && step !== STEP_DIC_1919 && step !== STEP_DIC_1918 && step !== STEP_OTT_1918 && step !== STEP_LUG_1918 && step !== STEP_MAR_1918 && step !== STEP_DIC_1917 && step !== STEP_APR_1917 && step !== STEP_DIC_1916 && step !== STEP_AGO_1916 && step !== STEP_DIC_1915 && step !== STEP_MAG_1915 && step !== STEP_DIC_1914 && step !== STEP_GIU_1914 && step !== STEP_DIC_1913 && step !== STEP_DIC_1912 && step !== STEP_DIC_1911 && step !== STEP_DIC_1910 && step !== STEP_DIC_1909 && step !== STEP_DIC_1908 && step !== STEP_DIC_1907 && step !== STEP_DIC_1906) {
    const parentView = {
      ...feature,
      id: 'HIST_XX_ITALIAN_SOMALILAND',
      properties: {
        ...(feature.properties || {}),
        id: 'HIST_XX_ITALIAN_SOMALILAND',
        NUTS_ID: 'HIST_XX_ITALIAN_SOMALILAND',
        NAME: 'Italian Somaliland',
        NAME_ENGL: 'Italian Somaliland',
      },
    };
    return refineOltreGiubaTimeline(step, resolveHistoricalTruth(parentView, step));
  }
  if (earlyFidUpper === 'CHN_QINGDAO') {
    const parentView = {
      ...feature,
      id: 'CHN_SHANDONG',
      properties: {
        ...(feature.properties || {}),
        id: 'CHN_SHANDONG',
        NUTS_ID: 'CHN_SHANDONG',
        NAME: 'Shandong',
        NAME_ENGL: 'Shandong',
      },
    };
    return refineQingdaoTimeline(step, resolveHistoricalTruth(parentView, step));
  }
  if (earlyFidUpper === 'CHN_GUANGZHOUWAN') {
    const parentView = {
      ...feature,
      id: 'CHN_GUANGDONG',
      properties: {
        ...(feature.properties || {}),
        id: 'CHN_GUANGDONG',
        NUTS_ID: 'CHN_GUANGDONG',
        NAME: 'Guangdong',
        NAME_ENGL: 'Guangdong',
      },
    };
    return refineGuangzhouwanTimeline(step, resolveHistoricalTruth(parentView, step));
  }
  if (MAN_MEJ_SPLIT_PARENTS[earlyFidUpper]) {
    const parentId = MAN_MEJ_SPLIT_PARENTS[earlyFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineManMejSplitTimeline(earlyFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  if (earlyFidUpper === 'SAF' && !SAF_PRE_UNION_STEPS.has(step) && !feature?.properties?.__safBase) {
    const cleanProps = {
      ...(feature.properties || {}),
      id: 'SAF',
      NAME: 'Union of South Africa',
      CNTR_CODE: 'ZA',
      __safBase: true,
    };
    delete cleanProps.NUTS_ID;
    const baseSaf = resolveHistoricalTruth({ ...feature, __layer: 'hb', properties: cleanProps }, step);
    return refineSafPostUnionProvince('SAF', step, baseSaf);
  }
  if (SAF_PRE_UNION_SPLIT_PARENTS[earlyFidUpper] && !SAF_PRE_UNION_STEPS.has(step)) {
    const parentId = SAF_PRE_UNION_SPLIT_PARENTS[earlyFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      __layer: 'hb',
      properties: {
        id: parentId,
        NAME: 'Union of South Africa',
        ABBREVN: 'S Africa',
        SUBJECTO: 'Union of South Africa',
        PARTOF: 'Union of South Africa',
        shapeISO: 'ZA',
        CNTR_CODE: 'ZA',
        CNTR_ID: 'ZA',
        ISO: 'ZA',
        modernName: 'South Africa',
        __layer: 'hb',
        __sanitized: true,
        __safBase: true,
      },
    };
    return refineSafPostUnionProvince(earlyFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Scenario 31 Dicembre 1906 (Step 122 — Atto di Algeciras, Primo Majlis Persia, Prima Duma Russia, Battambang/Siem Reap/Sisophon ancora SIA, Sinai Rafah-Taba, Nuove Ebridi & Cuba USA · 123 fasi): parte da base 0 + override dic 1906
  if (step === STEP_DIC_1906) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1906Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1907 (Step 121 — Convenzione Anglo-Russa, Trattato Franco-Siamese, Stato Libero del Congo, Ottomani Pre-Giovani Turchi, Qing Guangxu/Cixi & USA 45★ · 122 fasi): parte da base 0 + override dic 1907
  if (step === STEP_DIC_1907) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1907Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1908 (Step 120 — Giovani Turchi, Crisi Bosniaca/Bulgara Non Riconosciuta, Congo Belga, Siam su Kedah/Perlis/Kelantan/Terengganu, Cuba USA & Puyi · 121 fasi): parte da base 0 + override dic 1908
  if (step === STEP_DIC_1908) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1908Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1909 (Step 119 — Impero di Corea Protettorato, Sudafrica Pre-Unione, Portogallo Monarchico & Congo Francese Pre-AEF · 121 fasi): parte da base 0 + override dic 1909
  if (step === STEP_DIC_1909) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1909Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1910 (Step 118 — Anness. Corea, Unione Sudafricana, Rep. Portogallo, AEF & Qing Intatto · 120 fasi): parte da base 0 + override dic 1910
  if (step === STEP_DIC_1910) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1910Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1911 (Step 117 — Rivoluzione Xinhai & Guerra Italo-Turca · 119 fasi): parte da base 0 + override dic 1911
  if (step === STEP_DIC_1911) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1911Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1912 (Step 116 — Prima Guerra Balcanica & Fine Qing · 118 fasi): parte da base 0 + override dic 1912
  if (step === STEP_DIC_1912) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1912Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario 31 Dicembre 1913 (Step 115 — Chiusura Guerre Balcaniche · 117 fasi): parte da base 0 + override dic 1913
  if (step === STEP_DIC_1913) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1913Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario baseline pre-bellico GIU 1914 (Step 114 — 28 Giugno 1914, Vigilia di Sarajevo · 115 fasi): parte da base 0 + override giu 1914
  if (step === STEP_GIU_1914) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyJun1914Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1914 (Step 113 — 115 fasi): parte da base 0 + override dic 1914
  if (step === STEP_DIC_1914) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1914Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato MAG 1915 (Step 112 — nuova prima tappa cronologica assoluta, 113 fasi): parte da base 0 + override mag 1915
  if (step === STEP_MAG_1915) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyMay1915Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1915 (Step 111 — posizionato cronologicamente tra 112 e 110): parte da base 0 + override dic 1915
  if (step === STEP_DIC_1915) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1915Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato AGO 1916 (Step 110 — posizionato cronologicamente tra 111 e 109): parte da base 0 + override ago 1916
  if (step === STEP_AGO_1916) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyAgo1916Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1916 (Step 109 — posizionato cronologicamente tra 110 e 108): parte da base 0 + override dic 1916
  if (step === STEP_DIC_1916) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDic1916Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato APR 1917 (Step 108 — nuova prima tappa cronologica assoluta, 109 fasi): parte da base 0 + override apr 1917
  if (step === STEP_APR_1917) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyApr1917Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1917 (Step 107 — nuova prima tappa cronologica assoluta, 108 fasi): parte da base 0 + override dic 1917
  if (step === STEP_DIC_1917) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1917Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato MAR 1918 (Step 106 — nuova prima tappa cronologica assoluta, 107 fasi): parte da base 0 + override fine inverno 1918
  if (step === STEP_MAR_1918) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyMar1918Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato LUG 1918 (Step 105 — estate 1918, Marna/Piave/Guerra Civile Russa): parte da base 0 + override estate 1918
  if (step === STEP_LUG_1918) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyJul1918Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato OTT 1918 (Step 104 — Salonicco & Mudros, dissoluzione AHE): parte da base 0 + override ott 1918 anti-nov/dic
  if (step === STEP_OTT_1918) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyOct1918Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1918 (Step 103 — nuova prima tappa cronologica assoluta, 104 fasi): parte da base 0 + override 1918 anti-1919
  if (step === STEP_DIC_1918) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1918Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1919 (Step 102 — nuova prima tappa cronologica assoluta, 103 fasi): parte da base 0 + override 1919 anti-1920
  if (step === STEP_DIC_1919) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1919Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1920 (Step 101 — nuova prima tappa cronologica assoluta, 102 fasi): parte da base 0 + override 1920 anti-1921
  if (step === STEP_DIC_1920) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1920Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1921 (Step 100 — nuova prima tappa cronologica assoluta, 101 fasi): parte da base 0 + override 1921 anti-1922
  if (step === STEP_DIC_1921) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1921Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1922 (Step 99): parte da base 0 + override 1922 anti-1923
  if (step === STEP_DIC_1922) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1922Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1923 (Step 98): parte da base 0 + override 1923 anti-1924
  if (step === STEP_DIC_1923) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1923Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1924 (Step 97): parte da base 0 + override 1924 anti-1925
  if (step === STEP_DIC_1924) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1924Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1925 (Step 96 — nuova prima tappa cronologica assoluta): parte da base 0 + override 1925 anti-1926
  if (step === STEP_DIC_1925) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1925Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1926 (Step 95 — nuova prima tappa cronologica assoluta): parte da base 0 + override 1926 anti-1927
  if (step === STEP_DIC_1926) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1926Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }

  // Scenario intercalato DIC 1927 (Step 94 — nuova prima tappa cronologica assoluta): parte da base 0 + override 1927 anti-1928
  if (step === STEP_DIC_1927) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1927Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1928 (Step 93): parte da base 0 + override 1928 anti-1929
  if (step === STEP_DIC_1928) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1928Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1929 (Step 92): parte da base 0 + override 1929 anti-1930
  if (step === STEP_DIC_1929) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1929Overrides(feature, base0);
    const out = over.note && over.note !== base0.note ? { ...over, historicalContext: over.note } : over;
    return applyEarlyEraSanitation(earlyFidUpper, step, out);
  }
  // Scenario intercalato DIC 1930 (Step 91): parte da base 0 + override 1930 anti-1931
  if (step === STEP_DIC_1930) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1930Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1931 (Step 90): parte da base 0 + override 1931 anti-1932
  if (step === STEP_DIC_1931) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1931Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1932 (Step 89): parte da base 0 + override 1932 anti-1933
  if (step === STEP_DIC_1932) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1932Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1933 (Step 88): parte da base 0 + override 1933 anti-1934
  if (step === STEP_DIC_1933) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1933Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1934 (Step 87): parte da base 0 + override 1934 anti-1935
  if (step === STEP_DIC_1934) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1934Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1935 (Step 86): parte da base 0 + override 1935 anti-1936
  if (step === STEP_DIC_1935) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1935Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1936 (Step 77): parte sempre dallo stato puro GEN 1936 (step = 0) + override Feb-Dic 1936
  if (step === STEP_DIC_1936) {
    const base0 = resolveHistoricalTruth(feature, 0);
    const over = applyDec1936Overrides(feature, base0);
    if (over.note && over.note !== base0.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1937 (Step 78): parte sempre da DIC 1936 (step = 77) + override Gen-Dic 1937 (zero leak 1938+)
  if (step === STEP_DIC_1937) {
    const base77 = resolveHistoricalTruth(feature, STEP_DIC_1936);
    const over = applyDec1937Overrides(feature, base77);
    if (over.note && over.note !== base77.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1938 (Step 79): parte sempre da OTT 1938 (step = 2, <= 31 Ott) + override Nov-Dic 1938 (zero leak 1939+)
  if (step === STEP_DIC_1938) {
    const base2 = resolveHistoricalTruth(feature, 2);
    const over = applyDec1938Overrides(feature, base2);
    if (over.note && over.note !== base2.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1939 (Step 80): parte sempre da SET 1939 (step = 5, <= 30 Set) + override Ott-Dic 1939 (zero leak 1940+)
  if (step === STEP_DIC_1939) {
    const base5 = resolveHistoricalTruth(feature, 5);
    const over = applyDec1939Overrides(feature, base5);
    if (over.note && over.note !== base5.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1940 (Step 81): parte sempre da OTT 1940 (step = 7, <= 31 Ott) + override Nov-Dic 1940 (zero leak 1941+)
  if (step === STEP_DIC_1940) {
    const base7 = resolveHistoricalTruth(feature, 7);
    const over = applyDec1940Overrides(feature, base7);
    if (over.note && over.note !== base7.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1942 (Step 82): parte sempre da NOV 1942 (step = 11, <= 30 Nov) + override Dic 1942 (zero leak 1943+)
  if (step === STEP_DIC_1942) {
    const base11 = resolveHistoricalTruth(feature, 11);
    const over = applyDec1942Overrides(feature, base11);
    if (over.note && over.note !== base11.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1943 (Step 83): parte sempre da SET 1943 (step = 13, <= 30 Set) + override Ott-Dic 1943 (zero leak 1944+)
  if (step === STEP_DIC_1943) {
    const base13 = resolveHistoricalTruth(feature, 13);
    const over = applyDec1943Overrides(feature, base13);
    if (over.note && over.note !== base13.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1945 (Step 84): parte sempre da SET 1945 (step = 18, <= 30 Set) + override Ott-Dic 1945 (zero leak 1946+)
  if (step === STEP_DIC_1945) {
    const base18 = resolveHistoricalTruth(feature, 18);
    const over = applyDec1945Overrides(feature, base18);
    if (over.note && over.note !== base18.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Scenario intercalato DIC 1946 (Step 85): parte sempre da SET 1945 (step = 18, <= 30 Set) + override 1946 (zero leak 1947+)
  if (step === STEP_DIC_1946) {
    const base18 = resolveHistoricalTruth(feature, 18);
    const over = applyDec1946Overrides(feature, base18);
    if (over.note && over.note !== base18.note) {
      return { ...over, historicalContext: over.note };
    }
    return over;
  }
  // Pre-1991 delegation + historical refinement for _RSK split sub-polygons across Steps 0..67
  const origFidStr = String(feature.id || feature.properties?.id || '');
  const origFidUpper = origFidStr.toUpperCase().trim();
  // Watertight Ligne de Démarcation (1940–1942) split sub-polygons: delegate outside Jun 1940–Oct 1942 & refine during Armistice
  if (FR_DEMARC_SPLIT_PARENTS[origFidUpper]) {
    const parentId = FR_DEMARC_SPLIT_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineFranceDemarcationSplit(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  if (step < 68 && /^HR[A-Z0-9_]+_RSK$/i.test(origFidStr)) {
    const parentId = origFidStr.replace(/_RSK$/i, '');
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineCroatiaSplitTimeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1999 deterministic delegation + era-accurate labels/notes for 1999 watertight split (CD_EQUATEUR_NORTH_MLC)
  if (step < 76 && SPLIT_1999_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1999_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineSplit1999Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1998 deterministic delegation + era-accurate labels/notes for 1998 watertight splits
  if (SPLIT_1998_PARENTS[origFidUpper] && ((origFidUpper === 'KM_MOHELI' && step < 74) || (origFidUpper !== 'KM_MOHELI' && step < 75))) {
    const parentId = SPLIT_1998_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
        ...(origFidUpper === 'KM_MOHELI'
          ? { NAME: 'Comoros', NAME_ENGL: 'Comoros', CNTR_CODE: 'F_COL' }
          : origFidUpper === 'SO_PUNTLAND'
          ? { NAME: 'Italian Somaliland', NAME_ENGL: 'Italian Somaliland' }
          : {}),
      },
    };
    return refineSplit1998Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1997 deterministic delegation + era-accurate labels/notes for 1997 watertight Comoros island split (Steps 0..73 ownership bit-for-bit identical to KM_COMOROS)
  if (step < 74 && SPLIT_1997_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1997_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
        NAME: 'Comoros',
        NAME_ENGL: 'Comoros',
        CNTR_CODE: 'F_COL',
      },
    };
    return refineSplit1997Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1996 deterministic delegation + era-accurate labels/notes for 1996 watertight Zaire split polygons (Steps 0..72 ownership bit-for-bit identical to parents)
  if (step < 73 && SPLIT_1996_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1996_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineSplit1996Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1995 deterministic delegation + era-accurate labels/notes for 1995 watertight split polygons (Steps 0..71 ownership bit-for-bit identical to parents)
  if (step < 72 && SPLIT_1995_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1995_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineSplit1995Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1994 deterministic delegation + era-accurate labels/notes for 1994 watertight split polygons (Steps 0..70 ownership bit-for-bit identical to parents)
  if (step < 71 && SPLIT_1994_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1994_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineSplit1994Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1993 deterministic delegation + era-accurate labels/notes for 1993 watertight split polygons (Steps 0..69 ownership bit-for-bit identical to parents)
  if (step < 70 && SPLIT_1993_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1993_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineSplit1993Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  // Pre-1992 deterministic delegation + era-accurate labels/notes for 1992 watertight split polygons (Steps 0..68 ownership bit-for-bit identical to parents)
  if (step < 69 && SPLIT_1992_PARENTS[origFidUpper]) {
    const parentId = SPLIT_1992_PARENTS[origFidUpper];
    const parentView = {
      ...feature,
      id: parentId,
      properties: {
        ...(feature.properties || {}),
        id: parentId,
        NUTS_ID: parentId,
      },
    };
    return refineSplit1992Timeline(origFidUpper, step, resolveHistoricalTruth(parentView, step));
  }
  if (origFidUpper === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' || origFidUpper === 'HIST_XX_RIO_DE_ORO_RASD') {
    const wsRes = resolveWesternSaharaRasdSplit(origFidUpper, step);
    if (wsRes) return wsRes;
  }
  let resolved: ResolvedTerritory | null = null;

  // A. Funzione di risoluzione personalizzata (es. enclave di precisione)
  if (feature.__resolve) {
    resolved = feature.__resolve(step);
  }
  // B. Basemap storico HB
  else if (feature.__layer === 'hb') {
    resolved = resolveHB(feature, step);
  }
  // C. NUTS-3 / CNTR
  else {
    resolved = resolveFeature(feature, step);
  }

  // D. Verifica assenza buchi neri: se non risolto o non valido, guarisci automaticamente
  if (!resolved || !resolved.o || resolved.o === 'UNKNOWN' || resolved.o === '') {
    resolved = healOrphanTerritory(feature, step);
  }
  if (step >= 68) {
    resolved = applyStep68Overrides(feature, step, resolved);
  }
  if (step >= 69) {
    resolved = applyStep69Overrides(feature, step, resolved);
  }
  if (step >= 70) {
    resolved = applyStep70Overrides(feature, step, resolved);
  }
  if (step >= 71) {
    resolved = applyStep71Overrides(feature, step, resolved);
  }
  if (step >= 72) {
    resolved = applyStep72Overrides(feature, step, resolved);
  }
  if (step >= 73) {
    resolved = applyStep73Overrides(feature, step, resolved);
  }
  if (step >= 74) {
    resolved = applyStep74Overrides(feature, step, resolved);
  }
  if (step >= 75) {
    resolved = applyStep75Overrides(feature, step, resolved);
  }
  if (step >= 76) {
    resolved = applyStep76Overrides(feature, step, resolved);
  }
  resolved = refineCroatiaSplitTimeline(origFidUpper, step, resolved);
  resolved = refineWesternSaharaParentLabels(origFidUpper, step, resolved);
  resolved = refineFranceDemarcationSplit(origFidUpper, step, resolved);

  // E. Arricchimento toponomastico dinamico rigoroso (lingua dell'occupante/sovrano al tempo t)
  const p = feature.properties || {};
  const rawBaseName =
    p.HISTORICAL_NAME ||
    p.NAME_LATN ||
    p.NUTS_NAME ||
    p.CNTR_NAME ||
    p.NAME_ENGL ||
    p.NAME ||
    p.NAME_LONG ||
    p.ADMIN ||
    p.name ||
    feature.id ||
    resolved.name ||
    '';
  const nid = String(p.NUTS_ID || feature.id || p.CNTR_CODE || p.ISO_A2 || '');
  const cleanId = String(feature.id || p.id || nid || '').toUpperCase().trim();
  let cent = feature.__cent;
  if (!cent && feature.geometry) {
    try {
      cent = d3.geoCentroid(feature);
    } catch {
      cent = [0, 0];
    }
  }

  const isAlreadyGranular =
    Boolean(feature.__resolve) ||
    nid.startsWith('EE') ||
    nid.startsWith('LV') ||
    nid.startsWith('LT') ||
    p.CNTR_CODE === 'EE' ||
    p.CNTR_CODE === 'LV' ||
    p.CNTR_CODE === 'LT' ||
    nid.startsWith('PL_KRESY_') ||
    p.REGION_KIND === 'POLISH_EASTERN_POWIAT' ||
    nid.startsWith('EG') ||
    p.CNTR_CODE === 'EG' ||
    p.REGION_KIND === 'EGYPT_PROVINCE' ||
    p.SOVEREIGN === 'EGY' ||
    nid.startsWith('SYR_') ||
    p.CNTR_CODE === 'SYR' ||
    p.CNTR_CODE === 'SY' ||
    nid.startsWith('LB') ||
    p.CNTR_CODE === 'LEB' ||
    p.CNTR_CODE === 'LB' ||
    p.REGION_KIND === 'SYRIA_MANDATE_PROVINCE' ||
    p.REGION_KIND === 'LEBANON_MANDATE_PROVINCE' ||
    nid === 'TR631' ||
    p.NUTS_ID === 'TR631' ||
    p.ORIG_ID === 'TR631' ||
    p.REGION_KIND === 'HATAY_PROVINCE' ||
    nid === 'HAT' ||
    p.CNTR_CODE === 'HAT' ||
    p.NAME_LATN === 'Hatay' ||
    p.NUTS_NAME === 'Hatay' ||
    nid.startsWith('PAL_') ||
    p.CNTR_CODE === 'PAL' ||
    p.CNTR_CODE === 'PSE' ||
    p.CNTR_CODE === 'ISR' ||
    p.ORIG_ID === 'PSGZZ' ||
    p.ORIG_ID === 'PSWBK' ||
    p.ORIG_ID === 'ILD' ||
    p.ORIG_ID === 'ILZ' ||
    p.ORIG_ID === 'ILHA' ||
    p.ORIG_ID === 'ILM' ||
    p.ORIG_ID === 'ILJM' ||
    p.ORIG_ID === 'ILTA' ||
    p.REGION_KIND === 'PALESTINE_MANDATE_DISTRICT' ||

    nid.startsWith('IRN_') ||

    p.CNTR_CODE === 'IR' ||

    p.SOVEREIGN === 'IRN' ||

    p.REGION_KIND === 'IRAN_PROVINCE' ||
    p.REGION_KIND === 'PHILIPPINES_PROVINCE' ||
    p.REGION_KIND === 'INDONESIA_PROVINCE' ||
    p.REGION_KIND === 'TIMOR_LESTE' ||
    p.REGION_KIND === 'PNG_PROVINCE' ||
    p.REGION_KIND === 'MALAYSIA_STATE' ||
    p.REGION_KIND === 'MALAYSIA_PROVINCE' ||
    p.REGION_KIND === 'MALAYSIA_FEDERAL_TERRITORY' ||
    p.REGION_KIND === 'SINGAPORE_SETTLEMENT' ||
    p.REGION_KIND === 'JAPAN_PREFECTURE' ||
    p.REGION_KIND === 'KOREA_PROVINCE' ||
    p.REGION_KIND === 'RAJ_PROVINCE' ||
    p.REGION_KIND === 'ALGERIA_PROVINCE' ||
    p.REGION_KIND === 'FR_COASTAL_POCKET' ||
    cleanId.startsWith('FR_HIST_POCHE_') ||
    p.REGION_KIND === 'US_MILITARY_BASE' ||
    p.REGION_KIND === 'GERMANY_PROVINCE' ||
    p.REGION_KIND === 'SPAIN_TERRITORY' ||
    p.REGION_KIND === 'CUBA_PROVINCE' ||
    cleanId === 'US_NJ' ||
    (step >= 9 && cleanId === 'US_AK_ALEUTIANS_WEST') ||
    cleanId === 'ES_IFNI' ||
    p.CNTR_CODE === 'ES_IFNI' ||
    cleanId === 'ES_RIF' ||
    p.CNTR_CODE === 'ES_RIF' ||
    cleanId === 'TANGER' ||
    cleanId === 'ES630' ||
    cleanId === 'ES640' ||
    cleanId === 'HIST_XX_SPANISH_SAHARA' ||
    cleanId === 'HIST_XX_RIO_DE_ORO' ||
    cleanId === 'HIST_XX_NEPAL' ||
    p.REGION_KIND === 'ETHIOPIA_PROVINCE' ||
    cleanId.startsWith('HIST_XX_ERITREA_') ||
    p.CNTR_CODE === 'ER' ||
    p.CNTR_CODE === 'ERI' ||
    cleanId === 'HIST_XX_LIBYA_ITALY' ||
    cleanId === 'UK_NORTHERN_CAMEROONS' ||
    cleanId === 'UK_SOUTHERN_CAMEROONS' ||
    cleanId === 'HIST_XX_BIAFRA_CORE' ||
    cleanId === 'HIST_XX_BIAFRA_RIVERS_COAST' ||
    p.REGION_KIND === 'BRITISH_CAMEROONS' ||
    p.CNTR_CODE === 'CM_UK' ||
    cleanId.startsWith('CD_') ||
    p.REGION_KIND === 'CONGO_PROVINCE' ||
    cleanId.startsWith('NG_') ||
    p.REGION_KIND === 'NIGERIA_PROVINCE' ||
    p.CNTR_CODE === 'NG' ||
    cleanId.startsWith('TD_') ||
    p.REGION_KIND === 'CHAD_PROVINCE' ||
    cleanId.startsWith('LK_') ||
    p.REGION_KIND === 'SRI_LANKA_PROVINCE' ||
    p.CNTR_CODE === 'LK' ||
    cleanId === 'HIST_XX_BELGIAN_CONGO' ||
    cleanId === 'FO_FAROE_HIST' ||
    p.CNTR_CODE === 'FO' ||
    cleanId.startsWith('HIST_XX_TRUCIAL_') ||
    cleanId === 'HIST_XX_RAS_AL_KHAIMAH' ||
    cleanId === 'HIST_XX_MUSCAT_AND_OMAN' ||
    cleanId.startsWith('HIST_XX_OMAN_') ||
    cleanId === 'SI_HIST_POSTUMIA' ||
    cleanId === 'SI038' ||
    cleanId === 'HR_HIST_PRIMORJE' ||
    cleanId === 'HR_HIST_ZADAR' ||
    cleanId === 'IT_FIUME' ||
    cleanId === 'IT_CARNARO_LIBURNIA' ||
    cleanId === 'HIST_IT_ZARA_ZARA' ||
    cleanId === 'HIST_IT_ZARA' ||
    cleanId === 'ITH43' ||
    cleanId === 'SI043' ||
    cleanId === 'SI044' ||
    cleanId === 'HR036' ||
    (step >= 12 && (nid.startsWith('LY') || cleanId.startsWith('LY') || p.CNTR_CODE === 'LY' || p.CNTR_CODE === 'LBY')) ||
    (step >= 26 && (nid.startsWith('BE') || cleanId.startsWith('BE') || p.CNTR_CODE === 'BE')) ||
    (step >= 29 &&
      (nid.startsWith('PL') ||
        cleanId.startsWith('PL') ||
        p.CNTR_CODE === 'PL' ||
        nid.startsWith('RO') ||
        cleanId.startsWith('RO') ||
        p.CNTR_CODE === 'RO' ||
        nid.startsWith('EL') ||
        cleanId.startsWith('EL') ||
        p.CNTR_CODE === 'EL' ||
        nid.startsWith('TR') ||
        cleanId.startsWith('TR') ||
        p.CNTR_CODE === 'TR' ||
        cleanId === 'HIST_XX_KENYA' ||
        cleanId === 'HIST_XX_PUERTO_RICO' ||
        cleanId === 'HIST_XX_CUBA' ||
        cleanId === 'HIST_XX_BOLIVIA')) ||
    (step >= 30 &&
      (cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_NORTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_MALAWI' ||
        cleanId === 'HIST_XX_COLOMBIA' ||
        cleanId === 'COL_LETICIA' ||
        cleanId === 'HIST_XX_EGYPT' ||
        cleanId === 'ITH44' ||
        cleanId === 'SI_HIST_POSTUMIA' ||
        cleanId === 'SI_HIST_KOPER' ||
        cleanId === 'HR_HIST_BUIE' ||
        cleanId === 'HB_ALGERIA')) ||
    (step >= 31 &&
      (cleanId === 'HIST_XX_GUATEMALA' ||
        cleanId === 'HIST_XX_BRAZIL' ||
        cleanId === 'IN_PON' ||
        cleanId === 'IN_DNH' ||
        cleanId === 'IN_DNH_DAM' ||
        cleanId === 'IN_GOA' ||
        cleanId === 'VN25_N' ||
        cleanId === 'VN25_S' ||
        cleanId.startsWith('DZ'))) ||
    (step >= 32 &&
      (cleanId === 'HIST_XX_ARGENTINA' ||
        /^AT\d/.test(cleanId) ||
        cleanId.startsWith('CY') ||
        cleanId.startsWith('MA') ||
        cleanId.startsWith('TN'))) ||
    (step >= 33 &&
      (cleanId.startsWith('EG') ||
        cleanId.startsWith('PAL_') ||
        cleanId.startsWith('PS') ||
        cleanId.startsWith('IN_') ||
        cleanId.startsWith('PK_') ||
        cleanId.startsWith('BD_') ||
        cleanId.startsWith('ES') ||
        cleanId === 'TANGER' ||
        cleanId === 'AOF_TG' ||
        cleanId.startsWith('GH') ||
        cleanId.startsWith('DEC') ||
        cleanId.startsWith('DZ') ||
        cleanId.startsWith('SD') ||
        cleanId.startsWith('SS') ||
        cleanId.startsWith('MA') ||
        cleanId.startsWith('TN') ||
        cleanId.startsWith('CHN_') ||
        cleanId.startsWith('HU') ||
        cleanId.startsWith('PL') ||
        cleanId.startsWith('CU') ||
        cleanId === 'VIC_NAF' ||
        cleanId === 'HIST_XX_HUNGARY' ||
        cleanId === 'HIST_XX_POLAND' ||
        cleanId === 'HIST_XX_CUBA' ||
        cleanId === 'HIST_XX_GOLD_COAST' ||
        cleanId === 'HIST_XX_MOROCCO' ||
        cleanId === 'HIST_XX_TUNISIA' ||
        cleanId === 'HIST_XX_EGYPT' ||
        cleanId === 'HIST_XX_ALGERIA' ||
        cleanId === 'HIST_XX_SUDAN' ||
        cleanId.startsWith('HB_') ||
        cleanId.startsWith('SOV_NW_RUS_'))) ||
    (step >= 23 &&
      (cleanId.startsWith('US_') ||
        cleanId === 'HIST_XX_PUERTO_RICO' ||
        cleanId === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' ||
        cleanId === 'HIST_XX_GUAM' ||
        cleanId === 'HIST_XX_AMERICAN_SAMOA' ||
        cleanId === 'HIST_US_PCZ_PANAMA_CANAL_ZONE' ||
        cleanId === 'JP47' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'USA' ||
        p.CNTR_CODE === 'US_PCZ')) ||
    (step >= 34 &&
      (cleanId === 'HIST_XX_CANADA' ||
        cleanId.startsWith('CA') ||
        cleanId === 'HIST_XX_BRUNEI' ||
        cleanId.startsWith('BN'))) ||
    (step >= 35 &&
      (cleanId.startsWith('AOF_') ||
        cleanId.startsWith('AEF_') ||
        cleanId === 'KM_COMOROS' ||
        cleanId === 'KM_ANJOUAN_MOHELI' ||
        cleanId === 'KM_MOHELI' ||
        cleanId === 'SO_PUNTLAND' ||
        cleanId === 'CD_KATANGA_NORTH_RCD' ||
        cleanId === 'CD_EQUATEUR_NORTH_MLC' ||
        cleanId === 'RE_REUNION' ||
        cleanId === 'FRY10' ||
        cleanId === 'FRY20' ||
        cleanId === 'FRY30' ||
        cleanId === 'FRY40' ||
        cleanId === 'FRY50' ||
        cleanId === 'HIST_XX_MADAGASCAR_FRANCE' ||
        cleanId === 'HIST_XX_JAMAICA' ||
        cleanId === 'HIST_XX_TRINIDAD' ||
        cleanId === 'HIST_XX_BARBADOS' ||
        cleanId === 'HIST_XX_ANTIGUA_AND_BARBUDA' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_MONTSERRAT' ||
        cleanId === 'HIST_XX_SAINT_KITTS_AND_NEVIS' ||
        cleanId === 'HIST_XX_SAINT_LUCIA' ||
        cleanId === 'HIST_XX_SAINT_VINCENT_AND_THE_GRENADINES' ||
        cleanId === 'HIST_XX_IRAQ' ||
        cleanId === 'HIST_XX_THAILAND' ||
        cleanId === 'ES_SAHARA_NORTE')) ||
    (step >= 36 &&
      (cleanId === 'US_AK' ||
        cleanId === 'US_AK_ALEUTIANS_WEST' ||
        cleanId === 'US_HAWAII' ||
        cleanId === 'US_GUANTANAMO' ||
        cleanId === 'SG01' ||
        p.CNTR_CODE === 'SG' ||
        cleanId.startsWith('IQ') ||
        p.CNTR_CODE === 'IQ' ||
        cleanId === 'HIST_XX_RUANDA_URUNDI' ||
        cleanId === 'HIST_XX_BELGIAN_CONGO' ||
        cleanId.startsWith('HB_RUANDA') ||
        cleanId.startsWith('HB_CONGO') ||
        p.CNTR_CODE === 'RW' ||
        p.CNTR_CODE === 'BI' ||
        p.CNTR_CODE === 'CD')) ||
    (step >= 37 &&
      (cleanId.startsWith('CD_') ||
        cleanId === 'UK_NORTHERN_CAMEROONS' ||
        cleanId === 'UK_SOUTHERN_CAMEROONS' ||
        cleanId === 'UK_AKROTIRI' ||
        cleanId === 'UK_DHEKELIA' ||
        cleanId.startsWith('AEF_') ||
        cleanId.startsWith('AOF_') ||
        cleanId.startsWith('CY') ||
        cleanId === 'HIST_XX_ITALIAN_SOMALILAND' ||
        cleanId === 'HIST_XX_BRITISH_SOMALILAND' ||
        cleanId === 'HIST_XX_NIGERIA' ||
        cleanId === 'HIST_XX_TOGO' ||
        cleanId === 'HIST_XX_GOLD_COAST' ||
        cleanId === 'HIST_XX_MADAGASCAR_FRANCE' ||
        cleanId === 'HIST_XX_KUWAIT' ||
        cleanId === 'SAF' ||
        cleanId.startsWith('TR') ||
        cleanId.startsWith('KR') ||
        cleanId.startsWith('MY') ||
        cleanId.startsWith('LA') ||
        cleanId.startsWith('VN') ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'KW' ||
        p.CNTR_CODE === 'CM_UK' ||
        p.CNTR_CODE === 'SO' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'TG' ||
        p.CNTR_CODE === 'GH' ||
        p.CNTR_CODE === 'MG' ||
        p.CNTR_CODE === 'CY' ||
        p.CNTR_CODE === 'TR' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'MY' ||
        p.CNTR_CODE === 'LA' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'ML' ||
        p.CNTR_CODE === 'SN' ||
        p.CNTR_CODE === 'NE' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'CI' ||
        p.CNTR_CODE === 'BJ' ||
        p.CNTR_CODE === 'MR' ||
        p.CNTR_CODE === 'TD' ||
        p.CNTR_CODE === 'CF' ||
        p.CNTR_CODE === 'CG' ||
        p.CNTR_CODE === 'GA' ||
        p.CNTR_CODE === 'CM')) ||
    (step >= 38 &&
      (cleanId === 'HIST_XX_SIERRA_LEONE' ||
        cleanId === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
        cleanId === 'HB_KUWAIT' ||
        cleanId === 'HIST_XX_ANGOLA_PORTUGAL' ||
        cleanId === 'HIST_XX_DOMINICAN_REPUBLIC' ||
        cleanId === 'HB_YEMEN' ||
        cleanId === 'IN_GOA' ||
        cleanId === 'IN_DNH_DAM' ||
        cleanId === 'IN_DNH' ||
        cleanId === 'DE300_WEST' ||
        cleanId === 'DE300_EAST' ||
        cleanId === 'DE300' ||
        cleanId === 'SAF' ||
        cleanId === 'TN23' ||
        cleanId === 'DZ16' ||
        cleanId === 'CU04' ||
        cleanId === 'PAL_GAZ' ||
        cleanId.startsWith('SYR_') ||
        cleanId.startsWith('EG') ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'SL' ||
        p.CNTR_CODE === 'TZ' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'TN' ||
        p.CNTR_CODE === 'DZ' ||
        p.CNTR_CODE === 'DO' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'CU')) ||
    (step >= 39 &&
      (cleanId === 'IDPA' ||
        cleanId === 'IDPB' ||
        cleanId === 'CD_KATANGA' ||
        cleanId === 'IN_LAD' ||
        cleanId === 'IN_ARU' ||
        cleanId === 'IN_PON' ||
        cleanId === 'HIST_XX_SAMOA' ||
        cleanId === 'HIST_XX_RWANDA_BELGIUM' ||
        cleanId === 'HIST_XX_BURUNDI' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId.startsWith('HIST_XX_ERITREA_') ||
        cleanId === 'HIST_XX_BRUNEI' ||
        cleanId === 'HIST_XX_ALGERIA' ||
        cleanId === 'HB_ALGERIA' ||
        cleanId === 'HIST_XX_JAMAICA' ||
        cleanId === 'HIST_XX_TRINIDAD' ||
        cleanId === 'HIST_XX_BARBADOS' ||
        cleanId === 'HIST_XX_ANTIGUA_AND_BARBUDA' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_MONTSERRAT' ||
        cleanId === 'HIST_XX_SAINT_KITTS_AND_NEVIS' ||
        cleanId === 'HIST_XX_SAINT_LUCIA' ||
        cleanId === 'HIST_XX_SAINT_VINCENT_AND_THE_GRENADINES' ||
        cleanId.startsWith('MM_'))) ||
    (step >= 40 &&
      (cleanId === 'IDPA' ||
        cleanId === 'IDPB' ||
        cleanId === 'IDKB' ||
        cleanId === 'IDKI' ||
        cleanId === 'IDKU' ||
        cleanId === 'SG01' ||
        cleanId.startsWith('MY') ||
        cleanId === 'HIST_XX_BRUNEI' ||
        cleanId === 'CD_KATANGA' ||
        cleanId === 'CD_LEOPOLDVILLE' ||
        cleanId === 'HIST_XX_KENYA' ||
        cleanId === 'HIST_XX_ZANZIBAR' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_NORTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_MALAWI' ||
        cleanId === 'HIST_XX_GUINEA_BISSAU' ||
        cleanId === 'TN23' ||
        cleanId === 'HIST_XX_NIGERIA' ||
        cleanId === 'IN_NAG' ||
        cleanId === 'HIST_XX_IRAQ' ||
        cleanId === 'HIST_XX_SYRIA' ||
        cleanId.startsWith('SYR_') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('KR') ||
        cleanId === 'AOF_TG' ||
        cleanId === 'AEF_CG' ||
        cleanId === 'HIST_XX_GUATEMALA' ||
        cleanId === 'HIST_XX_ECUADOR' ||
        cleanId === 'HIST_XX_DOMINICAN_REPUBLIC' ||
        cleanId === 'HIST_XX_HONDURAS' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'TN' ||
        p.CNTR_CODE === 'GW' ||
        p.CNTR_CODE === 'KE' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'ZM' ||
        p.CNTR_CODE === 'MW')) ||
    (step >= 41 &&
      (cleanId === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
        cleanId === 'HIST_XX_ZANZIBAR' ||
        cleanId === 'HIST_XX_MALAWI' ||
        cleanId === 'HIST_XX_NORTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'MT001' ||
        cleanId === 'MT002' ||
        cleanId === 'HIST_XX_KENYA' ||
        cleanId === 'HIST_XX_MOZAMBIQUE_PORTUGAL' ||
        cleanId === 'HIST_XX_BRAZIL' ||
        cleanId === 'HIST_XX_BOLIVIA' ||
        isSaudiProvinceId(cleanId) ||
        cleanId === 'HIST_XX_SAUDI_ARABIA' ||
        cleanId === 'HIST_XX_SAUDI_ARABIA_NORTHERN_BORDERS_AL_JAWF' ||
        cleanId === 'HIST_XX_GUYANA' ||
        cleanId === 'HIST_US_PCZ_PANAMA_CANAL_ZONE' ||
        cleanId === 'CHN_XINJIANG' ||
        cleanId === 'CHN_XINJIANG_KASHGAR' ||
        cleanId === 'MY01' ||
        cleanId === 'MY12' ||
        cleanId === 'MY13' ||
        cleanId === 'SG01' ||
        cleanId.startsWith('CD_') ||
        cleanId.startsWith('CY_') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('LA') ||
        p.CNTR_CODE === 'MT' ||
        p.CNTR_CODE === 'TZ' ||
        p.CNTR_CODE === 'MW' ||
        p.CNTR_CODE === 'ZM' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'CY' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'LA' ||
        p.CNTR_CODE === 'MY' ||
        p.CNTR_CODE === 'SG' ||
        p.CNTR_CODE === 'BR' ||
        p.CNTR_CODE === 'BO' ||
        p.CNTR_CODE === 'SA' ||
        p.CNTR_CODE === 'GY' ||
        p.CNTR_CODE === 'KE')) ||
    (step >= 42 &&
      (cleanId === 'HIST_XX_GAMBIA_THE' ||
        cleanId === 'MV_MALDIVE' ||
        cleanId === 'SG01' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'CK_COOK' ||
        cleanId === 'HIST_XX_DOMINICAN_REPUBLIC' ||
        cleanId === 'HIST_XX_BURUNDI' ||
        cleanId === 'AOF_BJ' ||
        cleanId === 'AEF_CF' ||
        cleanId === 'CHN_TIBET' ||
        cleanId === 'IN_JK' ||
        cleanId === 'PK_AJK' ||
        cleanId === 'PK_PUN' ||
        cleanId === 'IN_PUN' ||
        cleanId === 'IN_HAR' ||
        cleanId === 'IN_RAJ' ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('CD_') ||
        cleanId.startsWith('ID_') ||
        cleanId.startsWith('DZ_') ||
        cleanId.startsWith('CA_') ||
        cleanId.startsWith('MY') ||
        p.CNTR_CODE === 'GM' ||
        p.CNTR_CODE === 'MV' ||
        p.CNTR_CODE === 'SG' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'CK' ||
        p.CNTR_CODE === 'DO' ||
        p.CNTR_CODE === 'BI' ||
        p.CNTR_CODE === 'BJ' ||
        p.CNTR_CODE === 'CF' ||
        p.CNTR_CODE === 'DZ' ||
        p.CNTR_CODE === 'ID' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'CD' ||
        p.CNTR_CODE === 'MY' ||
        p.CNTR_CODE === 'CA')) ||
    (step >= 43 &&
      (cleanId === 'HIST_XX_GUYANA' ||
        cleanId === 'HIST_XX_BOTSWANA' ||
        cleanId === 'HIST_XX_LESOTHO' ||
        cleanId === 'HIST_XX_BARBADOS' ||
        cleanId === 'HIST_XX_MALAWI' ||
        cleanId === 'HIST_XX_BURUNDI' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId === 'HIST_XX_NIGERIA' ||
        cleanId === 'HIST_XX_GHANA' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_DOMINICAN_REPUBLIC' ||
        cleanId === 'HIST_XX_ARGENTINA' ||
        cleanId === 'HIST_XX_SYRIA' ||
        cleanId === 'SAF_SWA' ||
        cleanId === 'AOF_BF' ||
        cleanId === 'AEF_CF' ||
        cleanId === 'HB_ADEN' ||
        cleanId === 'IN_PUN' ||
        cleanId === 'IN_HAR' ||
        cleanId === 'IN_CHA' ||
        cleanId === 'IN_HP' ||
        cleanId === 'IN_JK' ||
        cleanId === 'IN_RAJ' ||
        cleanId === 'PK_PUN' ||
        cleanId === 'PK_AJK' ||
        cleanId.startsWith('YE') ||
        cleanId.startsWith('CD_') ||
        cleanId.startsWith('ID') ||
        cleanId.startsWith('MY') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('FR') ||
        p.CNTR_CODE === 'GY' ||
        p.CNTR_CODE === 'BW' ||
        p.CNTR_CODE === 'LS' ||
        p.CNTR_CODE === 'BB' ||
        p.CNTR_CODE === 'MW' ||
        p.CNTR_CODE === 'BI' ||
        p.CNTR_CODE === 'UG' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'GH' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'DO' ||
        p.CNTR_CODE === 'AR' ||
        p.CNTR_CODE === 'NA' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'CF' ||
        p.CNTR_CODE === 'CD' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'MY' ||
        p.CNTR_CODE === 'ID' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'PK')) ||
    (step >= 44 &&
      (cleanId === 'HIST_XX_NIGERIA' ||
        cleanId === 'HIST_XX_BIAFRA_CORE' ||
        cleanId === 'HIST_XX_BURUNDI' ||
        cleanId === 'HIST_XX_ANTIGUA_AND_BARBUDA' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_SAINT_KITTS_AND_NEVIS' ||
        cleanId === 'HIST_XX_SAINT_LUCIA' ||
        cleanId === 'HIST_XX_BOLIVIA' ||
        cleanId === 'HIST_XX_OMAN' ||
        cleanId === 'HB_ADEN' ||
        cleanId === 'SYR_GOL' ||
        cleanId.startsWith('PAL_') ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('YE') ||
        cleanId.startsWith('CY_') ||
        cleanId.startsWith('CD_') ||
        cleanId.startsWith('GR') ||
        cleanId.startsWith('EL') ||
        cleanId.startsWith('FR') ||
        cleanId.startsWith('BE') ||
        cleanId.startsWith('ID') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('CHN_') ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'PS' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'OM' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'BI' ||
        p.CNTR_CODE === 'GR' ||
        p.CNTR_CODE === 'EL' ||
        p.CNTR_CODE === 'CY' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'BE' ||
        p.CNTR_CODE === 'CD' ||
        p.CNTR_CODE === 'ID' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'BO' ||
        p.CNTR_CODE === 'CN')) ||
    (step >= 45 &&
      (cleanId === 'NR_NAURU' ||
        cleanId === 'MU_MAURITIUS' ||
        cleanId === 'MV_MALDIVE' ||
        cleanId === 'HIST_XX_SWAZILAND' ||
        cleanId === 'HIST_XX_EQUATORIAL_GUINEA' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_NIGERIA' ||
        cleanId === 'HIST_XX_BIAFRA_CORE' ||
        cleanId === 'HIST_XX_BIAFRA_RIVERS_COAST' ||
        cleanId === 'HIST_XX_PERU' ||
        cleanId === 'HIST_XX_PANAMA' ||
        cleanId === 'HIST_XX_BRAZIL' ||
        cleanId === 'HIST_XX_IRAQ' ||
        cleanId === 'AOF_ML' ||
        cleanId === 'AEF_CG' ||
        cleanId === 'DZ31' ||
        cleanId === 'JP13' ||
        cleanId === 'JP47' ||
        cleanId === 'HB_YEMEN' ||
        cleanId === 'ES_IFNI' ||
        cleanId.startsWith('CZ') ||
        cleanId.startsWith('SK') ||
        cleanId.startsWith('FR') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('CHN_') ||
        cleanId.startsWith('JO') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('YE') ||
        cleanId.startsWith('US_') ||
        cleanId.startsWith('AL') ||
        p.CNTR_CODE === 'NR' ||
        p.CNTR_CODE === 'MU' ||
        p.CNTR_CODE === 'SZ' ||
        p.CNTR_CODE === 'GQ' ||
        p.CNTR_CODE === 'MV' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'PE' ||
        p.CNTR_CODE === 'PA' ||
        p.CNTR_CODE === 'BR' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'ML' ||
        p.CNTR_CODE === 'CG' ||
        p.CNTR_CODE === 'DZ' ||
        p.CNTR_CODE === 'JP' ||
        p.CNTR_CODE === 'CZ' ||
        p.CNTR_CODE === 'SK' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'JO' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'AL')) ||
    (step >= 46 &&
      (cleanId.startsWith('NG_') ||
        cleanId.startsWith('UKN') ||
        cleanId.startsWith('SUD') ||
        cleanId.startsWith('MY') ||
        cleanId.startsWith('LA') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('SV') ||
        cleanId.startsWith('HN') ||
        cleanId === 'GIB_HIST' ||
        cleanId === 'GIB' ||
        cleanId === 'SOV_ADM1_RUS_78_Primorsky_Krai' ||
        cleanId === 'SOV_ADM1_KAZ_136_East_Kazakhstan_Region' ||
        p.CNTR_CODE === 'LY' ||
        p.CNTR_CODE === 'SD' ||
        p.CNTR_CODE === 'SO' ||
        p.CNTR_CODE === 'GH' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'SV' ||
        p.CNTR_CODE === 'HN' ||
        p.CNTR_CODE === 'GI' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'MY' ||
        p.CNTR_CODE === 'BT')) ||
    (step >= 47 &&
      (cleanId === 'HIST_XX_TONGA' ||
        cleanId === 'HIST_XX_FIJI' ||
        cleanId === 'HIST_XX_MUSCAT_AND_OMAN' ||
        cleanId === 'HIST_XX_OMAN_BRITISH_RAJ' ||
        cleanId.startsWith('HIST_XX_OMAN_') ||
        cleanId === 'HIST_XX_GUYANA' ||
        cleanId === 'HIST_XX_GAMBIA_THE' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_BIAFRA_CORE' ||
        cleanId === 'HIST_XX_BIAFRA_RIVERS_COAST' ||
        cleanId === 'HB_YEMEN' ||
        cleanId === 'HB_ADEN' ||
        cleanId === 'HB_TRANSJORDAN' ||
        cleanId === 'AEF_CG' ||
        cleanId === 'SOV_ADM1_RUS_42_Moscow' ||
        cleanId === 'CA_QC' ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('SYR') ||
        cleanId.startsWith('YE') ||
        cleanId.startsWith('JO') ||
        cleanId.startsWith('PL') ||
        cleanId.startsWith('PK_') ||
        cleanId.startsWith('BD_') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('NG_') ||
        p.CNTR_CODE === 'TO' ||
        p.CNTR_CODE === 'TON' ||
        p.CNTR_CODE === 'FJ' ||
        p.CNTR_CODE === 'FJI' ||
        p.CNTR_CODE === 'OM' ||
        p.CNTR_CODE === 'OMN' ||
        p.CNTR_CODE === 'GY' ||
        p.CNTR_CODE === 'GM' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'CL' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'SYR' ||
        p.CNTR_CODE === 'JO' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'PL' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'BD' ||
        p.CNTR_CODE === 'CA' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'VN')) ||
    (step >= 48 &&
      (cleanId === 'HIST_XX_BAHRAIN' ||
        cleanId === 'HIST_XX_RAS_AL_KHAIMAH' ||
        cleanId === 'HIST_XX_QATAR' ||
        cleanId === 'HIST_XX_QATAR_2' ||
        cleanId === 'HIST_XX_TRUCIAL_OMAN' ||
        cleanId === 'HIST_XX_TRUCIAL_OMAN_2' ||
        cleanId.startsWith('HIST_XX_TRUCIAL_') ||
        cleanId.startsWith('BD_') ||
        cleanId.startsWith('PK_') ||
        cleanId.startsWith('IN_') ||
        cleanId === 'IRN_HRZ' ||
        cleanId === 'IRN_HOR' ||
        cleanId.startsWith('CD_') ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('SY') ||
        cleanId.startsWith('JO') ||
        cleanId.startsWith('SUD_') ||
        cleanId.startsWith('TH') ||
        cleanId.startsWith('LA') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('BO') ||
        cleanId.startsWith('TR') ||
        cleanId.startsWith('UG') ||
        cleanId === 'CHN_TAIWAN' ||
        p.CNTR_CODE === 'BH' ||
        p.CNTR_CODE === 'QA' ||
        p.CNTR_CODE === 'AE' ||
        p.CNTR_CODE === 'TR' ||
        p.CNTR_CODE === 'BO' ||
        p.CNTR_CODE === 'UG' ||
        p.CNTR_CODE === 'TH' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'JO' ||
        p.CNTR_CODE === 'SD' ||
        p.CNTR_CODE === 'SS' ||
        p.CNTR_CODE === 'LA' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'TW' ||
        p.CNTR_CODE === 'CN')) ||
    (step >= 49 &&
      (cleanId === 'JP47' ||
        cleanId === 'VN25_S' ||
        cleanId === 'VN25S' ||
        cleanId === 'HIST_XX_CEYLON' ||
        cleanId === 'SSD' ||
        cleanId === 'SUD' ||
        cleanId === 'AEF_CM' ||
        cleanId === 'AOF_BJ' ||
        cleanId.startsWith('UKN0') ||
        cleanId.startsWith('PH') ||
        cleanId.startsWith('KR') ||
        cleanId.startsWith('KP') ||
        cleanId.startsWith('DE') ||
        cleanId.startsWith('SOV_ADM1_RUS_') ||
        p.CNTR_CODE === 'PH' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'KP' ||
        p.CNTR_CODE === 'DE' ||
        p.CNTR_CODE === 'LK' ||
        p.CNTR_CODE === 'GH' ||
        p.CNTR_CODE === 'EC' ||
        p.CNTR_CODE === 'MG' ||
        p.CNTR_CODE === 'HN' ||
        p.CNTR_CODE === 'BI' ||
        p.CNTR_CODE === 'NI')) ||
    (step >= 51 &&
      (cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_NIUE' ||
        cleanId === 'HIST_XX_GUINEA_BISSAU' ||
        cleanId === 'HIST_XX_GUINEA_BISSAU_PAIGC' ||
        cleanId === 'HIST_XX_MOZAMBIQUE_PORTUGAL' ||
        cleanId === 'HIST_XX_ANGOLA_PORTUGAL' ||
        cleanId === 'HIST_XX_ARGENTINA' ||
        cleanId === 'HIST_XX_MALTA' ||
        cleanId === 'MT001' ||
        cleanId === 'MT002' ||
        cleanId === 'IN_SIK' ||
        cleanId === 'IN_RAJ' ||
        cleanId === 'AOF_NER' ||
        cleanId === 'UK_AKROTIRI' ||
        cleanId === 'UK_DHEKELIA' ||
        cleanId.startsWith('CY_') ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('SYR') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('MM_') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('EL') ||
        cleanId.startsWith('GR') ||
        cleanId.startsWith('PT') ||
        cleanId.startsWith('UKN0') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('KH') ||
        p.CNTR_CODE === 'GD' ||
        p.CNTR_CODE === 'NU' ||
        p.CNTR_CODE === 'GW' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'AR' ||
        p.CNTR_CODE === 'MT' ||
        p.CNTR_CODE === 'NE' ||
        p.CNTR_CODE === 'CY' ||
        p.CNTR_CODE === 'TR' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'MM' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'GR' ||
        p.CNTR_CODE === 'PT' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'US')) ||
    (step >= 52 &&
      (cleanId === 'HIST_XX_MOZAMBIQUE_PORTUGAL' ||
        cleanId === 'CV_CAPEVERDE' ||
        cleanId === 'KM_COMOROS' ||
        cleanId === 'KM_ANJOUAN_MOHELI' ||
        cleanId === 'KM_MOHELI' ||
        cleanId === 'SO_PUNTLAND' ||
        cleanId === 'CD_KATANGA_NORTH_RCD' ||
        cleanId === 'CD_EQUATEUR_NORTH_MLC' ||
        cleanId === 'FRY50' ||
        cleanId === 'ST_SAOTOME' ||
        cleanId === 'HIST_XX_SURINAME' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        cleanId === 'HIST_XX_RIO_DE_ORO' ||
        cleanId === 'SC_SEYCHELLES' ||
        cleanId === 'TLS' ||
        cleanId === 'TLS_COAST_IDN' ||
        cleanId === 'EGJS_WEST_OIL' ||
        cleanId === 'EGJS' ||
        cleanId === 'EGSIN' ||
        cleanId === 'IN_SIK' ||
        cleanId.startsWith('AO') ||
        cleanId.startsWith('PG') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('LA') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('CY_') ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('ES') ||
        cleanId.startsWith('NG_') ||
        cleanId.startsWith('SA') ||
        cleanId.startsWith('TW') ||
        cleanId.startsWith('BD_') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('CN') ||
        cleanId.startsWith('PT') ||
        p.REGION_KIND === 'ANGOLA_PROVINCE' ||
        p.REGION_KIND === 'TIMOR_LESTE' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'CV' ||
        p.CNTR_CODE === 'KM' ||
        p.CNTR_CODE === 'ST' ||
        p.CNTR_CODE === 'PG' ||
        p.CNTR_CODE === 'SR' ||
        p.CNTR_CODE === 'TL' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'LA' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'LEB' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'SA' ||
        p.CNTR_CODE === 'TW' ||
        p.CNTR_CODE === 'BD' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'SC' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'AR')) ||
    (step >= 53 &&
      (cleanId === 'SC_SEYCHELLES' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'HIST_XX_SAHARA_BIR_LEHLOU' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        cleanId === 'HIST_XX_RIO_DE_ORO' ||
        cleanId === 'HIST_XX_TRINIDAD' ||
        cleanId === 'HIST_XX_MOZAMBIQUE_PORTUGAL' ||
        cleanId === 'HIST_XX_FRENCH_SOMALILAND' ||
        cleanId === 'HIST_XX_ARGENTINA' ||
        cleanId === 'AEF_CF' ||
        cleanId === 'SAF' ||
        cleanId === 'TLS' ||
        cleanId === 'TLS_COAST_IDN' ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('AO') ||
        cleanId.startsWith('NG_') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('TH') ||
        cleanId.startsWith('CN') ||
        cleanId.startsWith('AR') ||
        cleanId.startsWith('ES') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('PK') ||
        cleanId.startsWith('LY') ||
        cleanId.startsWith('US') ||
        cleanId.startsWith('ZA') ||
        p.REGION_KIND === 'ANGOLA_PROVINCE' ||
        p.REGION_KIND === 'TIMOR_LESTE' ||
        p.CNTR_CODE === 'SC' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'LEB' ||
        p.CNTR_CODE === 'TH' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'AR' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'LY' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'TT' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'TL' ||
        p.CNTR_CODE === 'CF' ||
        p.CNTR_CODE === 'CAF')) ||
    (step >= 54 &&
      (cleanId === 'HIST_XX_FRENCH_SOMALILAND' ||
        cleanId === 'HIST_XX_ERITREA_ITALY' ||
        cleanId === 'HIST_XX_ERITREA_NAKFA_SAHEL' ||
        cleanId === 'HIST_XX_ERITREA_ASMARA_ENCLAVE' ||
        cleanId === 'HIST_XX_ERITREA_ASSAB_ENCLAVE' ||
        cleanId === 'HIST_XX_ITALIAN_SOMALILAND' ||
        cleanId === 'HIST_XX_BRITISH_SOMALILAND' ||
        cleanId === 'ETOR_EAST_OGADEN' ||
        cleanId === 'SC_SEYCHELLES' ||
        cleanId === 'HIST_US_PCZ_PANAMA_CANAL_ZONE' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_MOZAMBIQUE_PORTUGAL' ||
        cleanId === 'AEF_CF' ||
        cleanId === 'SAF' ||
        cleanId === 'CD_KATANGA' ||
        cleanId === 'TV_ELLICE' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        cleanId === 'KM_COMOROS' ||
        cleanId === 'KM_ANJOUAN_MOHELI' ||
        cleanId === 'KM_MOHELI' ||
        cleanId === 'SO_PUNTLAND' ||
        cleanId === 'CD_KATANGA_NORTH_RCD' ||
        cleanId === 'CD_EQUATEUR_NORTH_MLC' ||
        cleanId === 'HIST_XX_NICARAGUA' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId === 'HIST_XX_RIO_DE_ORO' ||
        cleanId === 'HB_YEMEN' ||
        cleanId === 'HB_ADEN' ||
        cleanId.startsWith('HIST_XX_SOLOMON_ISLANDS') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('IRN_') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('YE') ||
        cleanId.startsWith('GR') ||
        cleanId.startsWith('ES') ||
        cleanId.startsWith('LY') ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('IN') ||
        cleanId.startsWith('PK') ||
        cleanId.startsWith('AF') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('VN') ||
        cleanId.startsWith('US') ||
        cleanId.startsWith('SU') ||
        cleanId.startsWith('SOV_') ||
        cleanId.startsWith('CHN_') ||
        cleanId.startsWith('IL') ||
        cleanId.startsWith('PS') ||
        cleanId.startsWith('VA') ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'ER' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'IRN' ||
        p.CNTR_CODE === 'GR' ||
        p.CNTR_CODE === 'GRE' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'DJ' ||
        p.CNTR_CODE === 'LY' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'SU' ||
        p.CNTR_CODE === 'SC' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'CF' ||
        p.CNTR_CODE === 'CAF' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'PS' ||
        p.CNTR_CODE === 'VA' ||
        p.CNTR_CODE === 'VAT')) ||
    (step >= 56 &&
      (cleanId === 'EGSIN_EAST' ||
        cleanId === 'EGJS_EAST' ||
        cleanId === 'HIST_XX_SAINT_LUCIA' ||
        cleanId === 'HIST_XX_SAINT_VINCENT_AND_THE_GRENADINES' ||
        cleanId === 'HIST_XX_GILBERT_AND_ELICE_ISLANDS' ||
        cleanId === 'KI_GILBERT' ||
        cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_GHANA' ||
        cleanId === 'HIST_XX_EQUATORIAL_GUINEA' ||
        cleanId === 'HIST_XX_PANAMA' ||
        cleanId === 'HIST_XX_EL_SALVADOR' ||
        cleanId.startsWith('KP') ||
        cleanId.startsWith('KR') ||
        cleanId.startsWith('TW') ||
        p.CNTR_CODE === 'LC' ||
        p.CNTR_CODE === 'LCA' ||
        p.CNTR_CODE === 'VC' ||
        p.CNTR_CODE === 'VCT' ||
        p.CNTR_CODE === 'KI' ||
        p.CNTR_CODE === 'KIR' ||
        p.CNTR_CODE === 'GD' ||
        p.CNTR_CODE === 'GRD' ||
        p.CNTR_CODE === 'GH' ||
        p.CNTR_CODE === 'GHA' ||
        p.CNTR_CODE === 'GQ' ||
        p.CNTR_CODE === 'GNQ' ||
        p.CNTR_CODE === 'PA' ||
        p.CNTR_CODE === 'PAN' ||
        p.CNTR_CODE === 'SV' ||
        p.CNTR_CODE === 'SLV' ||
        p.CNTR_CODE === 'SA' ||
        p.CNTR_CODE === 'SAU' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'IRQ' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'KOR' ||
        p.CNTR_CODE === 'KP' ||
        p.CNTR_CODE === 'PRK' ||
        p.CNTR_CODE === 'TW' ||
        p.CNTR_CODE === 'TWN' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'UK')) ||
    (step >= 57 &&
      (cleanId === 'IRN_KHZ_WEST' ||
        cleanId === 'IRN_ILM_WEST' ||
        cleanId === 'IRN_KMS_WEST' ||
        cleanId === 'IRN_KHZ' ||
        cleanId === 'IRN_ILM' ||
        cleanId === 'IRN_KMS' ||
        cleanId === 'NH_HEBRIDES' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_PERU' ||
        cleanId === 'HIST_XX_BOLIVIA' ||
        cleanId === 'HIST_XX_SURINAME' ||
        cleanId === 'HIST_XX_LIBERIA' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId === 'HIST_XX_EL_SALVADOR' ||
        cleanId === 'HIST_XX_GUINEA_BISSAU' ||
        cleanId === 'HIST_XX_GUINEA_BISSAU_PAIGC' ||
        cleanId === 'HIST_XX_RIO_DE_ORO' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'CA_QC' ||
        cleanId === 'AEF_TD' ||
        cleanId === 'AOF_BF' ||
        cleanId === 'PAL_JRS' ||
        cleanId.startsWith('PL') ||
        cleanId.startsWith('TR') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('SYR_') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('KR') ||
        cleanId.startsWith('IRN_') ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'ZWE' ||
        p.CNTR_CODE === 'VU' ||
        p.CNTR_CODE === 'VUT' ||
        p.CNTR_CODE === 'PE' ||
        p.CNTR_CODE === 'PRU' ||
        p.CNTR_CODE === 'BO' ||
        p.CNTR_CODE === 'BOL' ||
        p.CNTR_CODE === 'LR' ||
        p.CNTR_CODE === 'LBR' ||
        p.CNTR_CODE === 'SR' ||
        p.CNTR_CODE === 'SUR' ||
        p.CNTR_CODE === 'UG' ||
        p.CNTR_CODE === 'UGA' ||
        p.CNTR_CODE === 'TD' ||
        p.CNTR_CODE === 'TCD' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'BFA' ||
        p.CNTR_CODE === 'GW' ||
        p.CNTR_CODE === 'GNB' ||
        p.CNTR_CODE === 'CA' ||
        p.CNTR_CODE === 'CAN' ||
        p.CNTR_CODE === 'PL' ||
        p.CNTR_CODE === 'POL' ||
        p.CNTR_CODE === 'TR' ||
        p.CNTR_CODE === 'TUR' ||
        p.CNTR_CODE === 'SY' ||
        p.CNTR_CODE === 'SYR' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'ISR' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'AFG' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'KOR' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'IRN' ||
        p.CNTR_CODE === 'YU' ||
        p.CNTR_CODE === 'YUG')) ||
    (step >= 63 &&
      (cleanId.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN') ||
        cleanId === 'HIST_XX_SAIPAN' ||
        cleanId === 'HIST_XX_NETHERLANDS_ANTILLES' ||
        cleanId === 'HIST_XX_HAITI' ||
        cleanId === 'HIST_XX_LESOTHO' ||
        cleanId === 'HIST_XX_GUATEMALA' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId === 'HIST_XX_MOZAMBIQUE_PORTUGAL' ||
        cleanId === 'HIST_XX_LIBYA' ||
        cleanId === 'HB_ADEN' ||
        cleanId === 'IQBA' ||
        cleanId === 'IRN_ILM_WEST' ||
        cleanId.startsWith('IRN_KHZ_') ||
        cleanId === 'AOF_ML' ||
        cleanId === 'AOF_BF' ||
        cleanId.startsWith('TD_') ||
        cleanId.startsWith('AF_') ||
        cleanId === 'SOV_ADM1_UKR_82_Kyiv_Oblast' ||
        cleanId === 'SOV_ADM1_UKR_98_Kyiv' ||
        cleanId === 'SOV_ADM1_BLR_100_Gomel' ||
        cleanId === 'SOV_ADM1_KAZ_143_Almaty' ||
        cleanId === 'SOV_ADM1_KAZ_141_Almaty_Region' ||
        cleanId === 'EGJS_EAST' ||
        cleanId === 'SAF' ||
        cleanId.startsWith('PH') ||
        cleanId.startsWith('ES_') ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'HIST_XX_SAHARA_BIR_LEHLOU' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        cleanId.startsWith('VN') ||
        p.CNTR_CODE === 'MH' ||
        p.CNTR_CODE === 'MHL' ||
        p.CNTR_CODE === 'FM' ||
        p.CNTR_CODE === 'FSM' ||
        p.CNTR_CODE === 'MP' ||
        p.CNTR_CODE === 'MNP' ||
        p.CNTR_CODE === 'PW' ||
        p.CNTR_CODE === 'PLW' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'PT' ||
        p.CNTR_CODE === 'NL' ||
        p.CNTR_CODE === 'AU' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'YD' ||
        p.CNTR_CODE === 'GT' ||
        p.CNTR_CODE === 'LS' ||
        p.CNTR_CODE === 'UG' ||
        p.CNTR_CODE === 'HT' ||
        p.CNTR_CODE === 'PH' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'SU' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'LY' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'ML' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'TD')) ||
    (step >= 65 &&
      (cleanId.startsWith('IQ') ||
        cleanId.startsWith('IRN_') ||
        cleanId.startsWith('PAL_') ||
        cleanId.startsWith('PS') ||
        cleanId.startsWith('JO') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('SOV_') ||
        cleanId.startsWith('EE') ||
        cleanId.startsWith('LT') ||
        cleanId.startsWith('LV') ||
        cleanId.startsWith('AO') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('ER') ||
        cleanId.startsWith('NA') ||
        cleanId.startsWith('IN_') ||
        cleanId.startsWith('LK_') ||
        cleanId.startsWith('CN') ||
        cleanId.startsWith('KR') ||
        cleanId.startsWith('UKM') ||
        cleanId === 'EGJS_EAST' ||
        cleanId === 'MEMEL_HIST_TERRITORY' ||
        cleanId === 'MEMEL_TERRITORY_FEATURE' ||
        cleanId === 'HIST_XX_ERITREA_NAKFA_SAHEL' ||
        cleanId === 'HIST_XX_ERITREA_ITALY' ||
        cleanId === 'HIST_XX_SOUTH_WEST_AFRICA' ||
        cleanId === 'HIST_XX_NEW_CALEDONIA' ||
        cleanId === 'HIST_XX_MALDIVES' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'PS' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'JO' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'UA' ||
        p.CNTR_CODE === 'BY' ||
        p.CNTR_CODE === 'AZ' ||
        p.CNTR_CODE === 'AM' ||
        p.CNTR_CODE === 'EE' ||
        p.CNTR_CODE === 'LT' ||
        p.CNTR_CODE === 'LV' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'NA' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'ER' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'MM' ||
        p.CNTR_CODE === 'MV' ||
        p.CNTR_CODE === 'HU' ||
        p.CNTR_CODE === 'PL' ||
        p.CNTR_CODE === 'RS' ||
        p.CNTR_CODE === 'XK' ||
        p.CNTR_CODE === 'YU' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'NC' ||
        p.CNTR_CODE === 'PA' ||
        p.CNTR_CODE === 'HT' ||
        p.CNTR_CODE === 'CL' ||
        p.CNTR_CODE === 'MX' ||
        p.CNTR_CODE === 'NI' ||
        p.CNTR_CODE === 'DM' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'JP' ||
        p.CNTR_CODE === 'LK')) ||
    (step >= 66 &&
      (cleanId.startsWith('DE') ||
        cleanId.startsWith('PL') ||
        cleanId.startsWith('HU') ||
        cleanId.startsWith('BG') ||
        cleanId.startsWith('CZ') ||
        cleanId.startsWith('SK') ||
        cleanId.startsWith('RO') ||
        cleanId.startsWith('SI') ||
        cleanId.startsWith('RS') ||
        cleanId.startsWith('XK') ||
        cleanId.startsWith('LR') ||
        cleanId.startsWith('SD') ||
        cleanId.startsWith('PY') ||
        cleanId.startsWith('BR') ||
        cleanId.startsWith('CO') ||
        cleanId.startsWith('SV') ||
        cleanId.startsWith('FM') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('MM_') ||
        cleanId.startsWith('IN_') ||
        cleanId.startsWith('LK_') ||
        cleanId.startsWith('TD_') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('IRN_') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('PAL_') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('SOV_') ||
        cleanId.startsWith('EE') ||
        cleanId.startsWith('LT') ||
        cleanId.startsWith('LV') ||
        cleanId.startsWith('GE') ||
        cleanId.startsWith('MD') ||
        cleanId.startsWith('UZ') ||
        cleanId.startsWith('AO') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('ER') ||
        cleanId.startsWith('NA') ||
        cleanId.startsWith('CN') ||
        cleanId.startsWith('JP') ||
        cleanId.startsWith('US') ||
        cleanId === 'EGJS_EAST' ||
        cleanId === 'EGSIN_EAST' ||
        cleanId === 'MEMEL_HIST_TERRITORY' ||
        cleanId === 'MEMEL_TERRITORY_FEATURE' ||
        cleanId === 'HIST_XX_ERITREA_NAKFA_SAHEL' ||
        cleanId === 'HIST_XX_ERITREA_ITALY' ||
        cleanId === 'HIST_XX_SOUTH_WEST_AFRICA' ||
        cleanId === 'HIST_XX_NEW_CALEDONIA' ||
        cleanId === 'HIST_XX_MALDIVES' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        cleanId === 'HIST_XX_MICRONESIA' ||
        p.CNTR_CODE === 'DE' ||
        p.CNTR_CODE === 'PL' ||
        p.CNTR_CODE === 'HU' ||
        p.CNTR_CODE === 'BG' ||
        p.CNTR_CODE === 'CZ' ||
        p.CNTR_CODE === 'SK' ||
        p.CNTR_CODE === 'RO' ||
        p.CNTR_CODE === 'SI' ||
        p.CNTR_CODE === 'RS' ||
        p.CNTR_CODE === 'XK' ||
        p.CNTR_CODE === 'YU' ||
        p.CNTR_CODE === 'LR' ||
        p.CNTR_CODE === 'SD' ||
        p.CNTR_CODE === 'PY' ||
        p.CNTR_CODE === 'BR' ||
        p.CNTR_CODE === 'CO' ||
        p.CNTR_CODE === 'SV' ||
        p.CNTR_CODE === 'FM' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'MM' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'LK' ||
        p.CNTR_CODE === 'TD' ||
        p.CNTR_CODE === 'LY' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'PS' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'JO' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'UA' ||
        p.CNTR_CODE === 'BY' ||
        p.CNTR_CODE === 'AZ' ||
        p.CNTR_CODE === 'AM' ||
        p.CNTR_CODE === 'GE' ||
        p.CNTR_CODE === 'MD' ||
        p.CNTR_CODE === 'UZ' ||
        p.CNTR_CODE === 'EE' ||
        p.CNTR_CODE === 'LT' ||
        p.CNTR_CODE === 'LV' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'NA' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'ER' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'JP' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'PA' ||
        p.CNTR_CODE === 'CL' ||
        p.CNTR_CODE === 'NI' ||
        p.CNTR_CODE === 'NC' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'MV' ||
        p.CNTR_CODE === 'DM' ||
        p.CNTR_CODE === 'HT' ||
        p.CNTR_CODE === 'MX')) ||
    (step >= 67 &&
      (cleanId.startsWith('DE') ||
        cleanId.startsWith('YE') ||
        cleanId.startsWith('HB_YEMEN') ||
        cleanId.startsWith('HB_ADEN') ||
        cleanId.startsWith('HB_KUWAIT') ||
        cleanId.startsWith('KW') ||
        cleanId.startsWith('NA') ||
        cleanId === 'WALVIS_BAY' ||
        cleanId === 'HIST_XX_SOUTH_WEST_AFRICA' ||
        cleanId.startsWith('ZA') ||
        cleanId.startsWith('ER') ||
        cleanId === 'HIST_XX_ERITREA_ITALY' ||
        cleanId === 'HIST_XX_ERITREA_NAKFA_SAHEL' ||
        cleanId === 'HIST_XX_ERITREA_ASMARA_ENCLAVE' ||
        cleanId === 'HIST_XX_ERITREA_ASSAB_ENCLAVE' ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('SO') ||
        cleanId === 'HIST_XX_ITALIAN_SOMALILAND' ||
        cleanId === 'HIST_XX_BRITISH_SOMALILAND' ||
        cleanId.startsWith('LR') ||
        cleanId === 'HIST_XX_LIBERIA' ||
        cleanId.startsWith('RW') ||
        cleanId === 'HIST_XX_RWANDA_BELGIUM' ||
        cleanId.startsWith('TD') ||
        cleanId.startsWith('BJ') ||
        cleanId.startsWith('MZ') ||
        cleanId.startsWith('HR') ||
        cleanId.startsWith('SI') ||
        cleanId.startsWith('RS') ||
        cleanId.startsWith('XK') ||
        cleanId.startsWith('BA') ||
        cleanId.startsWith('ME') ||
        cleanId.startsWith('MK') ||
        cleanId.startsWith('BG') ||
        cleanId.startsWith('CZ') ||
        cleanId.startsWith('SK') ||
        cleanId.startsWith('HU') ||
        cleanId.startsWith('PL') ||
        cleanId.startsWith('RO') ||
        cleanId.startsWith('EE') ||
        cleanId.startsWith('LV') ||
        cleanId.startsWith('LT') ||
        cleanId.startsWith('MD') ||
        cleanId.startsWith('GE') ||
        cleanId.startsWith('AM') ||
        cleanId.startsWith('AZ') ||
        cleanId.startsWith('KG') ||
        cleanId.startsWith('TJ') ||
        cleanId.startsWith('SOV_') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('SA') ||
        cleanId.startsWith('IRN_') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('LK_') ||
        cleanId.startsWith('IN_') ||
        cleanId.startsWith('PK_') ||
        cleanId.startsWith('MM_') ||
        cleanId === 'PGNSB' ||
        cleanId.startsWith('FM') ||
        cleanId.startsWith('MH') ||
        cleanId.startsWith('MP') ||
        cleanId === 'HIST_XX_DOMINICA' ||
        p.CNTR_CODE === 'DE' ||
        p.CNTR_CODE === 'YE' ||
        p.CNTR_CODE === 'KW' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'SA' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'NA' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'ER' ||
        p.CNTR_CODE === 'SO' ||
        p.CNTR_CODE === 'LR' ||
        p.CNTR_CODE === 'RW' ||
        p.CNTR_CODE === 'TD' ||
        p.CNTR_CODE === 'LY' ||
        p.CNTR_CODE === 'BJ' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'HR' ||
        p.CNTR_CODE === 'SI' ||
        p.CNTR_CODE === 'RS' ||
        p.CNTR_CODE === 'YU' ||
        p.CNTR_CODE === 'BG' ||
        p.CNTR_CODE === 'CZ' ||
        p.CNTR_CODE === 'SK' ||
        p.CNTR_CODE === 'HU' ||
        p.CNTR_CODE === 'PL' ||
        p.CNTR_CODE === 'RO' ||
        p.CNTR_CODE === 'EE' ||
        p.CNTR_CODE === 'LV' ||
        p.CNTR_CODE === 'LT' ||
        p.CNTR_CODE === 'MD' ||
        p.CNTR_CODE === 'GE' ||
        p.CNTR_CODE === 'AM' ||
        p.CNTR_CODE === 'AZ' ||
        p.CNTR_CODE === 'LK' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'NP' ||
        p.CNTR_CODE === 'BD' ||
        p.CNTR_CODE === 'MN' ||
        p.CNTR_CODE === 'MM' ||
        p.CNTR_CODE === 'PG' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'CL' ||
        p.CNTR_CODE === 'BR' ||
        p.CNTR_CODE === 'NI' ||
        p.CNTR_CODE === 'PA' ||
        p.CNTR_CODE === 'HT' ||
        p.CNTR_CODE === 'SR' ||
        p.CNTR_CODE === 'DM' ||
        p.CNTR_CODE === 'FM' ||
        p.CNTR_CODE === 'MH' ||
        p.CNTR_CODE === 'MP')) ||
    (step >= 68 &&
      (cleanId.startsWith('SOV_') ||
        cleanId.startsWith('PL_KRESY_') ||
        cleanId.startsWith('ROM_BES_JUD_') ||
        cleanId.startsWith('FIN_HIST_') ||
        cleanId.startsWith('DE_HIST_') ||
        cleanId.startsWith('CZE_RUTHENIA_') ||
        cleanId.startsWith('LT_') ||
        cleanId.startsWith('EE') ||
        cleanId.startsWith('LV') ||
        cleanId.startsWith('LT') ||
        cleanId.startsWith('SI') ||
        cleanId.startsWith('HR') ||
        cleanId.startsWith('MK') ||
        cleanId.startsWith('BA') ||
        cleanId.startsWith('RS') ||
        cleanId.startsWith('ME') ||
        cleanId.startsWith('XK') ||
        cleanId.startsWith('AL') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('KW') ||
        cleanId.startsWith('HB_KUWAIT') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('HIST_XX_') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('PH') ||
        cleanId.startsWith('AO') ||
        cleanId === 'CARPATHIAN_RUTHENIA_FEATURE' ||
        cleanId === 'MEMEL_HIST_TERRITORY' ||
        cleanId === 'JP_CHISHIMA' ||
        cleanId === 'JP_KARAFUTO' ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'UA' ||
        p.CNTR_CODE === 'BY' ||
        p.CNTR_CODE === 'EE' ||
        p.CNTR_CODE === 'LV' ||
        p.CNTR_CODE === 'LT' ||
        p.CNTR_CODE === 'MD' ||
        p.CNTR_CODE === 'GE' ||
        p.CNTR_CODE === 'AM' ||
        p.CNTR_CODE === 'AZ' ||
        p.CNTR_CODE === 'KZ' ||
        p.CNTR_CODE === 'UZ' ||
        p.CNTR_CODE === 'TM' ||
        p.CNTR_CODE === 'KG' ||
        p.CNTR_CODE === 'TJ' ||
        p.CNTR_CODE === 'SI' ||
        p.CNTR_CODE === 'HR' ||
        p.CNTR_CODE === 'MK' ||
        p.CNTR_CODE === 'BA' ||
        p.CNTR_CODE === 'RS' ||
        p.CNTR_CODE === 'ME' ||
        p.CNTR_CODE === 'AL' ||
        p.CNTR_CODE === 'KW' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'ER' ||
        p.CNTR_CODE === 'SO' ||
        p.CNTR_CODE === 'SL' ||
        p.CNTR_CODE === 'LR' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'ML' ||
        p.CNTR_CODE === 'DZ' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'PH' ||
        p.CNTR_CODE === 'TH' ||
        p.CNTR_CODE === 'HT' ||
        p.CNTR_CODE === 'CO' ||
        p.CNTR_CODE === 'AO')) ||
    (step >= 64 &&
      (cleanId.startsWith('TD_') ||
        cleanId.startsWith('AO') ||
        cleanId.startsWith('ET') ||
        cleanId.startsWith('IN_') ||
        cleanId.startsWith('LK_') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('IRN_') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('PAL_') ||
        cleanId.startsWith('PS') ||
        cleanId.startsWith('SOV_') ||
        cleanId.startsWith('KR') ||
        cleanId.startsWith('CN') ||
        cleanId.startsWith('TN') ||
        cleanId.startsWith('ES_') ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'HIST_XX_SAHARA_BIR_LEHLOU' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        cleanId === 'HIST_XX_FIJI' ||
        cleanId === 'HIST_XX_LESOTHO' ||
        cleanId === 'HIST_XX_TUNISIA' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId === 'HIST_XX_LIBYA' ||
        cleanId === 'HIST_XX_BURKINA_FASO' ||
        cleanId === 'HIST_XX_GUATEMALA' ||
        cleanId === 'HIST_XX_EL_SALVADOR' ||
        cleanId === 'HIST_XX_NICARAGUA' ||
        cleanId === 'EGJS_EAST' ||
        cleanId === 'AOF_BF' ||
        cleanId === 'CHN_TAIWAN' ||
        p.CNTR_CODE === 'TD' ||
        p.CNTR_CODE === 'EH' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'ER' ||
        p.CNTR_CODE === 'UG' ||
        p.CNTR_CODE === 'PS' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'LK' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'FJ' ||
        p.CNTR_CODE === 'LS' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'TN' ||
        p.CNTR_CODE === 'TW' ||
        p.CNTR_CODE === 'CN' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'RS' ||
        p.CNTR_CODE === 'XK' ||
        p.CNTR_CODE === 'YU' ||
        p.CNTR_CODE === 'GT' ||
        p.CNTR_CODE === 'SV' ||
        p.CNTR_CODE === 'NI' ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'UA' ||
        p.CNTR_CODE === 'BY' ||
        p.CNTR_CODE === 'AM' ||
        p.CNTR_CODE === 'AZ' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'PT' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'DE' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'IT' ||
        p.CNTR_CODE === 'PK' ||
        p.CNTR_CODE === 'MM')) ||
    (step >= 62 &&
      (cleanId === 'GL_GREENLAND' ||
        cleanId === 'GG' ||
        cleanId === 'LBJA' ||
        cleanId === 'LBNA' ||
        cleanId === 'LBBA' ||
        cleanId === 'LBJL' ||
        cleanId === 'IQBA' ||
        cleanId === 'AOF_ML' ||
        cleanId === 'AOF_BF' ||
        cleanId === 'HIST_XX_UGANDA' ||
        cleanId === 'SUD' ||
        cleanId === 'SSD' ||
        cleanId === 'HIST_XX_LIBERIA' ||
        cleanId === 'SAF' ||
        cleanId === 'AOCCU' ||
        cleanId === 'KH24' ||
        cleanId === 'KH22' ||
        cleanId === 'HIST_XX_SAINT_VINCENT_AND_THE_GRENADINES' ||
        cleanId === 'ITG17' ||
        cleanId === 'ITI43' ||
        cleanId.startsWith('NG_') ||
        cleanId.startsWith('ES_SAHARA_') ||
        cleanId.startsWith('AF_') ||
        cleanId.startsWith('PH') ||
        cleanId.startsWith('UKN0') ||
        cleanId.startsWith('HIST_XX_OMAN') ||
        cleanId.startsWith('HIST_XX_MUSCAT') ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'HIST_XX_SAHARA_BIR_LEHLOU' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        cleanId.startsWith('HIST_XX_ERITREA_') ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'SU' ||
        p.CNTR_CODE === 'AL' ||
        p.CNTR_CODE === 'IT' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'UK' ||
        p.CNTR_CODE === 'IE' ||
        p.CNTR_CODE === 'DK' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'PT' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'DE' ||
        p.CNTR_CODE === 'BE' ||
        p.CNTR_CODE === 'NL' ||
        p.CNTR_CODE === 'LU' ||
        p.CNTR_CODE === 'NZ' ||
        p.CNTR_CODE === 'AU' ||
        p.CNTR_CODE === 'UY' ||
        p.CNTR_CODE === 'BR' ||
        p.CNTR_CODE === 'CO' ||
        p.CNTR_CODE === 'GT' ||
        p.CNTR_CODE === 'HT' ||
        p.CNTR_CODE === 'SD' ||
        p.CNTR_CODE === 'UG' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'LR' ||
        p.CNTR_CODE === 'ML' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'IL' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'MA' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'VN' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'VC' ||
        p.CNTR_CODE === 'OM' ||
        p.CNTR_CODE === 'PH' ||
        p.CNTR_CODE === 'YD' ||
        p.CNTR_CODE === 'ZA')) ||
    (step >= 61 &&
      (cleanId === 'HIST_XX_BRUNEI' ||
        cleanId === 'CHN_HONGKONG' ||
        cleanId === 'AOF_BF' ||
        cleanId === 'AOF_GN' ||
        cleanId === 'AOCNN' ||
        cleanId === 'IN_PUN' ||
        cleanId === 'IN_MP' ||
        cleanId === 'AF_PAR' ||
        cleanId === 'ETTI' ||
        cleanId === 'ETTI_NORTH_IT' ||
        cleanId === 'ETAM' ||
        cleanId === 'HIST_XX_ERITREA_NAKFA_SAHEL' ||
        cleanId === 'HIST_XX_ERITREA_ASMARA_ENCLAVE' ||
        cleanId === 'HIST_XX_ERITREA_ASSAB_ENCLAVE' ||
        cleanId === 'HIST_XX_MOZAMBIQUE' ||
        cleanId === 'SAF' ||
        cleanId === 'EGJS_EAST' ||
        cleanId === 'EGSIN_EAST' ||
        cleanId === 'EGSIN' ||
        cleanId === 'EGJS' ||
        cleanId === 'GL_GREENLAND' ||
        cleanId === 'GL_EIRIK_RAUDES_LAND' ||
        cleanId === 'GL_SE_GREENLAND' ||
        cleanId.startsWith('CY_') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('TD_') ||
        cleanId.startsWith('ES_SAHARA_') ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'HIST_XX_SAHARA_BIR_LEHLOU' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        p.CNTR_CODE === 'BN' ||
        p.CNTR_CODE === 'BRN' ||
        p.CNTR_CODE === 'HK' ||
        p.CNTR_CODE === 'IN' ||
        p.CNTR_CODE === 'AO' ||
        p.CNTR_CODE === 'KR' ||
        p.CNTR_CODE === 'AU' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'IR' ||
        p.CNTR_CODE === 'AF' ||
        p.CNTR_CODE === 'ET' ||
        p.CNTR_CODE === 'RU' ||
        p.CNTR_CODE === 'SU' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'GN')) ||
    (step >= 60 &&
      (cleanId === 'HIST_XX_SAINT_KITTS_AND_NEVIS' ||
        cleanId === 'HIST_XX_ANGUILLA' ||
        cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_ARGENTINA' ||
        cleanId === 'HIST_XX_MOZAMBIQUE' ||
        cleanId === 'HIST_XX_CEYLON' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_NORTH_RASD' ||
        cleanId === 'HIST_XX_RIO_DE_ORO_RASD' ||
        cleanId === 'HIST_XX_SAHARA_BIR_LEHLOU' ||
        cleanId === 'HIST_XX_SPANISH_SAHARA' ||
        cleanId === 'SSD' ||
        cleanId === 'SUD' ||
        cleanId === 'AOF_BF' ||
        cleanId === 'SAF' ||
        cleanId.startsWith('CY_') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('TD_') ||
        cleanId.startsWith('NG_') ||
        p.CNTR_CODE === 'KN' ||
        p.CNTR_CODE === 'KNA' ||
        p.CNTR_CODE === 'AI' ||
        p.CNTR_CODE === 'GD' ||
        p.CNTR_CODE === 'GRD' ||
        p.CNTR_CODE === 'CY' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'LEB' ||
        p.CNTR_CODE === 'IQ' ||
        p.CNTR_CODE === 'IRQ' ||
        p.CNTR_CODE === 'TD' ||
        p.CNTR_CODE === 'TCD' ||
        p.CNTR_CODE === 'SD' ||
        p.CNTR_CODE === 'SUD' ||
        p.CNTR_CODE === 'SS' ||
        p.CNTR_CODE === 'SSD' ||
        p.CNTR_CODE === 'LK' ||
        p.CNTR_CODE === 'LKA' ||
        p.CNTR_CODE === 'MZ' ||
        p.CNTR_CODE === 'MOZ' ||
        p.CNTR_CODE === 'NG' ||
        p.CNTR_CODE === 'NGA' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'SAF' ||
        p.CNTR_CODE === 'BF' ||
        p.CNTR_CODE === 'AR' ||
        p.CNTR_CODE === 'ARG')) ||
    (step >= 59 &&
      (cleanId === 'GL_GREENLAND' ||
        cleanId === 'HIST_XX_ARGENTINA' ||
        cleanId === 'HIST_XX_SURINAME' ||
        cleanId === 'HIST_XX_KENYA' ||
        cleanId === 'HIST_XX_BANGLADESH' ||
        cleanId === 'HIST_XX_GRENADA' ||
        cleanId === 'HIST_XX_MOZAMBIQUE' ||
        cleanId === 'AOF_BF' ||
        cleanId.startsWith('CA_') ||
        cleanId.startsWith('DE') ||
        cleanId.startsWith('BD_') ||
        cleanId.startsWith('KH') ||
        cleanId.startsWith('CY_') ||
        p.CNTR_CODE === 'CA' ||
        p.CNTR_CODE === 'CAN' ||
        p.CNTR_CODE === 'AR' ||
        p.CNTR_CODE === 'ARG' ||
        p.CNTR_CODE === 'BD' ||
        p.CNTR_CODE === 'BGD' ||
        p.CNTR_CODE === 'KE' ||
        p.CNTR_CODE === 'KEN' ||
        p.CNTR_CODE === 'SR' ||
        p.CNTR_CODE === 'SUR' ||
        p.CNTR_CODE === 'DK' ||
        p.CNTR_CODE === 'DEN' ||
        p.CNTR_CODE === 'KH' ||
        p.CNTR_CODE === 'CAM' ||
        p.CNTR_CODE === 'GD' ||
        p.CNTR_CODE === 'GRD' ||
        p.CNTR_CODE === 'CY' ||
        p.CNTR_CODE === 'ZW' ||
        p.CNTR_CODE === 'ZWE')) ||
    (step >= 58 &&
      (cleanId === 'HIST_XX_BELIZE' ||
        cleanId === 'HIST_XX_ANTIGUA_AND_BARBUDA' ||
        cleanId === 'HIST_XX_DOMINICA' ||
        cleanId === 'FK_FALKLAND' ||
        cleanId === 'SYR_GOL' ||
        cleanId === 'IQBG' ||
        cleanId === 'HIST_EC_ECUADOR' ||
        cleanId === 'HIST_EC_ORI_ECUADOR_ORIENTE' ||
        cleanId === 'EC_ORI' ||
        cleanId === 'HIST_XX_PERU' ||
        cleanId === 'HIST_XX_GOLD_COAST' ||
        cleanId === 'HIST_XX_SOUTH_AFRICA' ||
        cleanId === 'HIST_XX_SOUTHERN_RHODESIA' ||
        cleanId === 'HIST_XX_EL_SALVADOR' ||
        cleanId === 'HIST_XX_NICARAGUA' ||
        cleanId === 'HIST_XX_GUATEMALA' ||
        cleanId === 'AEF_CF' ||
        cleanId === 'AEF_TD' ||
        cleanId === 'JE' ||
        cleanId.startsWith('TD_') ||
        cleanId.startsWith('IRN_') ||
        cleanId.startsWith('IQ') ||
        cleanId.startsWith('EG') ||
        cleanId.startsWith('LB') ||
        cleanId.startsWith('PL') ||
        cleanId.startsWith('ES') ||
        cleanId.startsWith('FR') ||
        cleanId.startsWith('EL') ||
        cleanId.startsWith('GR') ||
        cleanId.startsWith('US_') ||
        cleanId.startsWith('SOV_') ||
        p.CNTR_CODE === 'BZ' ||
        p.CNTR_CODE === 'BLZ' ||
        p.CNTR_CODE === 'AG' ||
        p.CNTR_CODE === 'ATG' ||
        p.CNTR_CODE === 'DM' ||
        p.CNTR_CODE === 'DMA' ||
        p.CNTR_CODE === 'FK' ||
        p.CNTR_CODE === 'ES' ||
        p.CNTR_CODE === 'ESP' ||
        p.CNTR_CODE === 'FR' ||
        p.CNTR_CODE === 'FRA' ||
        p.CNTR_CODE === 'GR' ||
        p.CNTR_CODE === 'GRE' ||
        p.CNTR_CODE === 'EL' ||
        p.CNTR_CODE === 'EG' ||
        p.CNTR_CODE === 'EGY' ||
        p.CNTR_CODE === 'LB' ||
        p.CNTR_CODE === 'LBN' ||
        p.CNTR_CODE === 'GH' ||
        p.CNTR_CODE === 'GHA' ||
        p.CNTR_CODE === 'ZA' ||
        p.CNTR_CODE === 'SAF' ||
        p.CNTR_CODE === 'EC' ||
        p.CNTR_CODE === 'ECU' ||
        p.CNTR_CODE === 'SV' ||
        p.CNTR_CODE === 'SLV' ||
        p.CNTR_CODE === 'NI' ||
        p.CNTR_CODE === 'NIC' ||
        p.CNTR_CODE === 'GT' ||
        p.CNTR_CODE === 'GUA' ||
        p.CNTR_CODE === 'GTM' ||
        p.CNTR_CODE === 'US' ||
        p.CNTR_CODE === 'USA' ||
        p.CNTR_CODE === 'GB' ||
        p.CNTR_CODE === 'UK' ||
        p.CNTR_CODE === 'JE' ||
        p.CNTR_CODE === 'SA' ||
        p.CNTR_CODE === 'SAU' ||
        p.CNTR_CODE === 'BH' ||
        p.CNTR_CODE === 'BHR' ||
        p.CNTR_CODE === 'AE' ||
        p.CNTR_CODE === 'ARE' ||
        p.CNTR_CODE === 'KW' ||
        p.CNTR_CODE === 'KWT' ||
        p.CNTR_CODE === 'OM' ||
        p.CNTR_CODE === 'OMN' ||
        p.CNTR_CODE === 'QA' ||
        p.CNTR_CODE === 'QAT')) ||
    nid.startsWith('SUD_') ||
    cleanId.startsWith('SUD_') ||
    p.REGION_KIND === 'SUDAN_PROVINCE' ||
    nid.startsWith('CZE_') ||
    cleanId.startsWith('CZE_') ||
    p.REGION_KIND === 'CHINA_PROVINCE' ||
    nid.startsWith('CHN_') ||
    cleanId.startsWith('CHN_') ||
    p.CNTR_CODE === 'CN_PROV' ||
    nid.startsWith('ROM_BES_') ||
    cleanId.startsWith('ROM_BES_') ||
    p.CNTR_CODE === 'RO_BUD' ||
    p.CNTR_CODE === 'RO_BES' ||
    p.REGION_KIND === 'BUDJAK_TERRITORY' ||
    p.REGION_KIND === 'BESSARABIA_TERRITORY' ||
    (feature.__layer === 'hb' && step >= 18 && cleanId.includes('SOUTH_SEAS_MANDATE')) ||
    p.REGION_KIND === 'INDOCHINA_PROVINCE' ||
    p.REGION_KIND === 'FRENCH_PACIFIC_TERRITORY' ||
    cleanId === 'PF_POLYNESIA' ||
    cleanId.startsWith('PF_') ||
    cleanId === 'NC_CALEDONIA' ||
    cleanId === 'NH_HEBRIDES' ||
    cleanId === 'WF_WALLIS_FUTUNA' ||
    isFrenchPacificProvince(cleanId, rawBaseName) ||
    nid.startsWith('KH') ||
    nid.startsWith('LA') ||
    nid.startsWith('VN') ||
    p.CNTR_CODE === 'KH' ||
    p.CNTR_CODE === 'LA' ||
    p.CNTR_CODE === 'VN' ||
    nid.startsWith('DE') ||
    p.CNTR_CODE === 'GER' ||
    p.CNTR_CODE === 'DE' ||
    nid.startsWith('FIN_HIST_') ||
    cleanId.startsWith('FIN_HIST_') ||
    nid.startsWith('FI') ||
    cleanId.startsWith('FI') ||
    nid === 'DE_HIST_KONIGSBERG' ||
    nid === 'GER_KONIGSBERG' ||
    cleanId === 'FO_FAROE_HIST' ||
    p.CNTR_CODE === 'FO' ||
    cleanId.startsWith('HIST_XX_TRUCIAL_') ||
    cleanId === 'HIST_XX_RAS_AL_KHAIMAH' ||
    cleanId === 'HIST_XX_MUSCAT_AND_OMAN' ||
    cleanId.startsWith('HIST_XX_OMAN_') ||
    cleanId === 'SI_HIST_POSTUMIA' ||
    cleanId === 'SI038' ||
    cleanId === 'HR_HIST_PRIMORJE' ||
    cleanId === 'HR_HIST_ZADAR' ||
    cleanId === 'IT_FIUME' ||
    cleanId === 'IT_CARNARO_LIBURNIA' ||
    cleanId === 'HIST_IT_ZARA_ZARA' ||
    cleanId === 'HIST_IT_ZARA' ||
    cleanId === 'ITH43' ||
    cleanId === 'SI043' ||
    cleanId === 'SI044' ||
    cleanId === 'HR036' ||
    cleanId === 'HIST_XX_GUINEA_BISSAU' ||
    cleanId === 'HIST_XX_GUINEA_BISSAU_PAIGC' ||
    cleanId === 'HIST_XX_BAHAMAS' ||
    cleanId === 'KM_COMOROS' ||
        cleanId === 'KM_ANJOUAN_MOHELI' ||
    cleanId === 'RE_REUNION' ||
    cleanId === 'FRY10' ||
    cleanId === 'FRY20' ||
    cleanId === 'FRY30' ||
    cleanId === 'FRY40' ||
    cleanId === 'FRY50' ||
    cleanId === 'HIST_XX_MARTINIQUE' ||
    cleanId === 'HIST_XX_GUADELOUPE' ||
    cleanId === 'HIST_XX_SAINT_MARTIN' ||
    cleanId === 'HIST_XX_SAINT_BARTHELEMY' ||
    cleanId === 'HIST_XX_SPANISH_SAHARA' ||
    cleanId === 'HIST_XX_RIO_DE_ORO' ||
    cleanId === 'HIST_US_PCZ_PANAMA_CANAL_ZONE' ||
    cleanId.startsWith('FR_HIST_POCHE_') ||
    Boolean(p.HISTORICAL_NOTE);

  if (rawBaseName && !isAlreadyGranular) {
    const dynToponym = getExtendedToponym(rawBaseName, resolved.o, nid, cent, step);
    if (dynToponym && dynToponym.name && dynToponym.name !== rawBaseName) {
      resolved.name = dynToponym.name;
      if (dynToponym.adminTitle && !resolved.adminEntity) {
        resolved.adminEntity = dynToponym.adminTitle;
      }
      if (dynToponym.note && !resolved.note) {
        resolved.note = dynToponym.note;
        resolved.historicalContext = dynToponym.note;
      }
    }
  } else if (rawBaseName && (!resolved.adminEntity || !resolved.note)) {
    const dynToponym = getExtendedToponym(rawBaseName, resolved.o, nid, cent, step);
    if (dynToponym) {
      if (dynToponym.adminTitle && !resolved.adminEntity) {
        resolved.adminEntity = dynToponym.adminTitle;
      }
      if (dynToponym.note && !resolved.note) {
        resolved.note = dynToponym.note;
        resolved.historicalContext = dynToponym.note;
      }
    }
  }

  // Ensure note and historicalContext are synced
  if (!resolved.note && resolved.historicalContext) {
    resolved.note = resolved.historicalContext;
  }
  if (!resolved.historicalContext && resolved.note) {
    resolved.historicalContext = resolved.note;
  }

  // Clean pre-1999 Batken ADM1 naming (Batken was part of Osh Oblast until 13 Oct 1999; runs after getExtendedToponym!)
  if (origFidUpper === 'SOV_ADM1_KGZ_170_BATKEN_REGION' && step < 76) {
    if (step >= 68) {
      const flagTag = step === 68 ? 'KGZ_SSR_1952' : 'KGZ_1992';
      resolved = {
        ...resolved,
        name: 'Distretto di Batken (Oblast’ di Osh · Pre-Scorporo Ott 1999) — Repubblica del Kirghizistan',
        note: `Area sud-occidentale della regione (Oblast’) di Osh nella Repubblica del Kirghizistan indipendente (bandiera ${flagTag}). La nuova provincia ADM1 di Batken sarà scorporata solo il 13 ottobre 1999 dopo le incursioni IMU.`,
        adminEntity: 'Repubblica del Kirghizistan — Oblast’ di Osh (Pre-Batken Ott 1999)',
        historicalContext: 'Distretto di Batken nell’Oblast’ di Osh prima dello scorporo del 13 ottobre 1999.',
      };
    } else if (step >= 18 && resolved.name && /Regione di Batken/i.test(resolved.name)) {
      resolved = {
        ...resolved,
        name: resolved.name.replace(/Regione di Batken/gi, 'Oblast’ di Osh · Distretto di Batken'),
      };
    }
  }

  // F. Assegnazione fazione coerente
  if (!resolved.fac) {
    resolved.fac = getOwnerMeta(resolved.o, step).f;
  }

  // Sanitizzazione temporale stretta GEN 1936 (esclusivamente fatti <= 31 Gen 1936)
  if (step === 0) {
    const cleaned = cleanJan1936Truth(feature, resolved);
    if (cleaned.note && cleaned.note !== resolved.note) {
      return { ...cleaned, historicalContext: cleaned.note };
    }
    return cleaned;
  }

  return resolved;
}

export interface PipelineResult {
  allFeatures: any[];
  provFeatures: any[];
  hbFeatures: any[];
  cntrFeatures: any[];
  stats: StatsStep[];
  diagnostics: {
    totalFeatures: number;
    blackHolesFixed: number;
    topologiesSanitized: number;
    stepsAnalyzed: number;
  };
}

/**
 * 4. PIPELINE GENERALE DI ELABORAZIONE E VERIFICA BACKEND
 * Esegue su tutti i layer geospaziali la sanitizzazione topologica, il calcolo del baricentro,
 * la risoluzione della verità storica sui 7 step e l'aggregazione statistica.
 */

// Funzione per il calcolo dell'area geodetica sferica in km² (formula di Girard / integrale di linea su ellissoide sferico)
function ringArea(coords: number[][]): number {
  const n = coords.length;
  if (n < 3) return 0.0;
  let area = 0.0;
  const d2r = Math.PI / 180.0;
  for (let i = 0; i < n - 1; i++) {
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const lam1 = p1[0] * d2r;
    const phi1 = p1[1] * d2r;
    const lam2 = p2[0] * d2r;
    const phi2 = p2[1] * d2r;
    area += (lam2 - lam1) * (2.0 + Math.sin(phi1) + Math.sin(phi2));
  }
  area = Math.abs(area) / 2.0;
  if (area > 2 * Math.PI) area = 4 * Math.PI - area;
  return area;
}

export function calculateGeodesicAreaKm2(geom: any): number {
  if (!geom) return 0;
  const gtype = geom.type;
  const coords = geom.coordinates;
  const R = 6371.0;
  let steradians = 0;
  if (gtype === 'Polygon') {
    if (coords && coords.length > 0) {
      const ext = ringArea(coords[0]);
      let holes = 0;
      for (let i = 1; i < coords.length; i++) holes += ringArea(coords[i]);
      steradians = Math.max(0, ext - holes);
    }
  } else if (gtype === 'MultiPolygon') {
    if (coords) {
      for (const poly of coords) {
        if (poly && poly.length > 0) {
          const ext = ringArea(poly[0]);
          let holes = 0;
          for (let i = 1; i < poly.length; i++) holes += ringArea(poly[i]);
          steradians += Math.max(0, ext - holes);
        }
      }
    }
  }
  return steradians * R * R;
}

// Stime demografiche storiche autentiche 1938-1942 (in milioni di abitanti)
export const HISTORICAL_POP_MILLIONS: Record<string, number> = {
  GER: 79.5,
  SOV: 188.0,
  USA: 132.1,
  UK: 47.8,
  JAP: 72.8,
  FRA: 41.9,
  ITA: 44.4,
  CHI: 260.0,
  CHI_WANG: 160.0,
  CCP_CHI: 25.0,
  MAN: 38.0,
  MEN: 5.5,
  KOR: 24.0,
  TWN: 5.8,
  RAJ: 382.0,
  CAN: 11.5,
  AST: 7.0,
  NZL: 1.6,
  SAF: 10.2,
  EGY: 16.5,
  IRQ: 4.2,
  IRN: 14.5,
  PER: 14.5,
  TUR: 17.5,
  BRA: 42.0,
  MEX: 19.8,
  ARG: 14.0,
  SPA: 25.5,
  SPR: 25.5,
  POR: 7.6,
  SWE: 6.3,
  SWI: 4.2,
  IRE: 3.0,
  POL: 35.1,
  FIN: 3.7,
  ROM: 19.9,
  HUN: 9.1,
  BUL: 6.3,
  YUG: 15.4,
  GRE: 7.2,
  ALB: 1.1,
  BEL: 8.4,
  HOL: 8.7,
  DEN: 3.8,
  NOR: 3.0,
  THA: 15.0,
  SIA: 15.0,
  BUR: 16.0,
  PHL: 16.0,
  HOL_IND: 68.5,
  F_INDO: 24.5,
  F_AOF: 15.0,
  VIC_AOF: 15.0,
  F_AEF: 3.5,
  VIC_AEF: 3.5,
  FFL_AEF: 3.5,
  F_NAF: 16.5,
  VIC_NAF: 16.5,
  VIC: 40.0,
  ETH: 14.0,
  AOI: 16.0,
  LIBYA: 0.9,
  BEL_CONGO: 10.5,
  MALAYA: 5.5,
  MON: 0.8,
  TUV: 0.1,
  AFG: 11.0,
  SAU: 3.5,
  YEM: 3.0,
  CHL: 5.0,
  COL: 8.7,
  PERU: 6.9,
  VEN: 3.8,
  BOL: 2.7,
  PRY: 1.0,
  URY: 2.1,
  ECU: 2.4,
  CUB: 4.2,
  DOM: 1.6,
  HAI: 2.7,
  GTM: 2.2,
  HND: 1.1,
  SLV: 1.7,
  NIC: 0.9,
  CRI: 0.6,
  PAN: 0.6,
  OMN: 0.6,
  TIB: 2.5,
  SUD: 6.5,
  KEN: 4.5,
  UGA: 3.8,
  TZA: 5.2,
  NGA: 20.0,
  GHA: 3.7,
  ANG: 3.7,
  MOZ: 5.0,
  MDG: 3.9,
  SMR: 0.01,
  VAT: 0.001,
  AND: 0.005,
  MCO: 0.02,
  LIE: 0.01,
  DANZIG: 0.4,
};

export function processHistoricalCartographyPipeline(
  provs: any[],
  hbs: any[],
  cntrs: any[],
  isHB: boolean
): PipelineResult {
  let blackHolesFixed = 0;
  let topologiesSanitized = 0;

  const all = provs.concat(isHB ? hbs : cntrs);
  const newStats: StatsStep[] = [];
  for (let s = 0; s < STEPS.length; s++) {
    newStats.push({
      own: {},
      fac: {},
      ownArea: {},
      facArea: {},
      ownPop: {},
      facPop: {},
      ownCities: {},
      facCities: {},
    });
  }

  for (const f of all) {
    const p = f.properties || (f.properties = {});

    // 1. Sanificazione Topologica di sicurezza
    sanitizeTopology(f);
    topologiesSanitized++;

    // 2. Baricentro geospaziale (O(1) da metadata precalcolati)
    if (p.centroid && Array.isArray(p.centroid)) {
      f.__cent = p.centroid;
    } else {
      try {
        f.__cent = d3.geoCentroid(f);
        if (isNaN(f.__cent[0]) || isNaN(f.__cent[1])) {
          f.__cent = [0, 0];
        }
      } catch (e) {
        f.__cent = [0, 0];
      }
    }

    // 3. Risoluzione Verità Storica per tutti gli 11 passaggi
    const area = calculateGeodesicAreaKm2(f.geometry);
    f.__areaKm2 = area;
    f.__res = [];
    for (let s = 0; s < STEPS.length; s++) {
      const r = resolveHistoricalTruth(f, s);
      f.__res.push(r);

      if (r) {
        newStats[s].own[r.o] = (newStats[s].own[r.o] || 0) + 1;
        const fac = r.fac || getOwnerMeta(r.o).f;
        newStats[s].fac[fac] = (newStats[s].fac[fac] || 0) + 1;

        newStats[s].ownArea[r.o] = (newStats[s].ownArea[r.o] || 0) + area;
        newStats[s].facArea[fac] = (newStats[s].facArea[fac] || 0) + area;
      } else {
        blackHolesFixed++;
      }
    }
  }

  // Calcolo demografia storica provincia per provincia (dinamica su conquiste, spartizioni e curve 1936-1950)
  const popCtx = buildFeaturePopulationContext(all);
  for (const f of all) {
    for (let s = 0; s < STEPS.length; s++) {
      const r = f.__res[s];
      if (!r) continue;
      const pop = popCtx.getPopAtStep(f, s);
      newStats[s].ownPop[r.o] = (newStats[s].ownPop[r.o] || 0) + pop;
      const fac = r.fac || getOwnerMeta(r.o, s).f;
      newStats[s].facPop[fac] = (newStats[s].facPop[fac] || 0) + pop;
    }
  }

  HISTORICAL_CITIES.forEach((city) => {
    for (let s = 0; s < STEPS.length; s++) {
      const owner = getCityOwner(city, s);
      if (owner) {
        newStats[s].ownCities![owner] = (newStats[s].ownCities![owner] || 0) + 1;
        const fac = getOwnerMeta(owner, s).f;
        newStats[s].facCities![fac] = (newStats[s].facCities![fac] || 0) + 1;
      }
    }
  });

  return {
    allFeatures: all,
    provFeatures: provs,
    hbFeatures: hbs,
    cntrFeatures: cntrs,
    stats: newStats,
    diagnostics: {
      totalFeatures: all.length,
      blackHolesFixed,
      topologiesSanitized,
      stepsAnalyzed: STEPS.length,
    },
  };
}

/**
 * Versione asincrona time-sliced della pipeline cartografica per evitare qualsiasi freeze della UI/radar
 * durante il caricamento iniziale, cedendo il controllo al browser ogni ~12ms.
 */
export async function processHistoricalCartographyPipelineAsync(
  provs: any[],
  hbs: any[],
  cntrs: any[],
  isHB: boolean,
  onProgress?: (percent: number) => void
): Promise<PipelineResult> {
  let blackHolesFixed = 0;
  let topologiesSanitized = 0;

  const all = provs.concat(isHB ? hbs : cntrs);
  const newStats: StatsStep[] = [];
  for (let s = 0; s < STEPS.length; s++) {
    newStats.push({
      own: {},
      fac: {},
      ownArea: {},
      facArea: {},
      ownPop: {},
      facPop: {},
      ownCities: {},
      facCities: {},
    });
  }

  const yieldToMain = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
  let sliceStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const total = all.length || 1;

  for (let i = 0; i < all.length; i++) {
    const f = all[i];
    const p = f.properties || (f.properties = {});

    sanitizeTopology(f);
    topologiesSanitized++;

    if (p.centroid && Array.isArray(p.centroid)) {
      f.__cent = p.centroid;
    } else {
      try {
        f.__cent = d3.geoCentroid(f);
        if (isNaN(f.__cent[0]) || isNaN(f.__cent[1])) {
          f.__cent = [0, 0];
        }
      } catch {
        f.__cent = [0, 0];
      }
    }

    const area = calculateGeodesicAreaKm2(f.geometry);
    f.__areaKm2 = area;
    f.__res = [];
    for (let s = 0; s < STEPS.length; s++) {
      const r = resolveHistoricalTruth(f, s);
      f.__res.push(r);

      if (r) {
        newStats[s].own[r.o] = (newStats[s].own[r.o] || 0) + 1;
        const fac = r.fac || getOwnerMeta(r.o).f;
        newStats[s].fac[fac] = (newStats[s].fac[fac] || 0) + 1;

        newStats[s].ownArea[r.o] = (newStats[s].ownArea[r.o] || 0) + area;
        newStats[s].facArea[fac] = (newStats[s].facArea[fac] || 0) + area;
      } else {
        blackHolesFixed++;
      }
    }

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - sliceStart >= 60) {
      if (onProgress) onProgress(Math.round(((i + 1) / total) * 85));
      await yieldToMain();
      sliceStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
    }
  }

  if (onProgress) onProgress(88);
  await yieldToMain();

  const popCtx = buildFeaturePopulationContext(all);
  sliceStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
  for (let i = 0; i < all.length; i++) {
    const f = all[i];
    for (let s = 0; s < STEPS.length; s++) {
      const r = f.__res[s];
      if (!r) continue;
      const pop = popCtx.getPopAtStep(f, s);
      newStats[s].ownPop[r.o] = (newStats[s].ownPop[r.o] || 0) + pop;
      const fac = r.fac || getOwnerMeta(r.o, s).f;
      newStats[s].facPop[fac] = (newStats[s].facPop[fac] || 0) + pop;
    }
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - sliceStart >= 60) {
      if (onProgress) onProgress(88 + Math.round(((i + 1) / total) * 10));
      await yieldToMain();
      sliceStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
    }
  }

  HISTORICAL_CITIES.forEach((city) => {
    for (let s = 0; s < STEPS.length; s++) {
      const owner = getCityOwner(city, s);
      if (owner) {
        newStats[s].ownCities![owner] = (newStats[s].ownCities![owner] || 0) + 1;
        const fac = getOwnerMeta(owner, s).f;
        newStats[s].facCities![fac] = (newStats[s].facCities![fac] || 0) + 1;
      }
    }
  });

  if (onProgress) onProgress(100);

  return {
    allFeatures: all,
    provFeatures: provs,
    hbFeatures: hbs,
    cntrFeatures: cntrs,
    stats: newStats,
    diagnostics: {
      totalFeatures: all.length,
      blackHolesFixed,
      topologiesSanitized,
      stepsAnalyzed: STEPS.length,
    },
  };
}
