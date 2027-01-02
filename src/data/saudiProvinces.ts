/**
 * Metadati geostorici e risoluzione temporale delle 13 province ADM1 saudite (SA01..SA14)
 * integrate in modo watertight da sa.json al posto del singolo poligono HIST_XX_SAUDI_ARABIA.
 *
 * Timeline chiave:
 * - DIC 1931 (step 90): Regno del Hejaz e del Nejd e sue Dipendenze (pre-unificazione 23 set 1932);
 *   Asir/Jizan (SA09/SA14) sotto amministrazione diretta saudita dal nov 1930; Najran (SA10) oasi autonoma (Yam / Da'i Makrami, pre-apr 1932).
 * - DIC 1907–1915 (steps 121..111): Al-Bahah (SA11) ottomana (TUR · Monti Sarawat / Vilayet del Hejaz).
 * - AGO 1916–DIC 1918 (steps 110..103): Al-Bahah (SA11) sotto Sceriffato / Regno del Hejaz (HEJAZ · pre-Turabah mag 1919).
 * - DIC 1907–1931 (steps 121..90): Najran (SA10) autonoma (NEU · Tribù Yam / Da'i ismailita Makrami · conquista saudita apr 1932).
 * - DIC 1932 (step 89): Regno dell'Arabia Saudita (23 set 1932); rivolta al-Idrisi in Asir/Jizan domata;
 *   Najran (SA10) riconquistata da Khalid ibn Lu'ayy (apr 1932).
 * - DIC 1933 (step 88): Najran (SA10) occupata dalle forze yemenite dell'Imam Yahya (nov 1933) -> o: 'YEM' (co-flag SAU).
 * - DIC 1934 (step 87): Trattato di Ta'if (20 mag 1934) assegna definitivamente Najran, Jizan e 'Asir all'Arabia Saudita.
 * - 1935–1999 (steps 0..86): Tutte le 13 province appartengono al Regno dell'Arabia Saudita (o: 'SAU').
 */

import { ResolvedTerritory } from '../types';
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
} from './historySteps';

export const SAUDI_PROVINCE_IDS = new Set([
  'SA01', 'SA02', 'SA03', 'SA04', 'SA05', 'SA06',
  'SA07', 'SA08', 'SA09', 'SA10', 'SA11', 'SA12', 'SA14',
]);

/** Step pre-1921 (1907–1920): la Zona Neutrale Iraq–Nejd NON esiste; la fascia desertica ricade in HAIL (Jabal Shammar / Bassora ottomana). */
export const IRAQ_NAJD_NZ_HAIL_STEPS = new Set([
  STEP_DIC_1906, STEP_DIC_1907, STEP_DIC_1908, STEP_DIC_1909, STEP_DIC_1910, STEP_DIC_1911,
  STEP_DIC_1912, STEP_DIC_1913, STEP_GIU_1914, STEP_DIC_1914, STEP_MAG_1915,
  STEP_DIC_1915, STEP_AGO_1916, STEP_DIC_1916, STEP_APR_1917, STEP_DIC_1917,
  STEP_MAR_1918, STEP_LUG_1918, STEP_OTT_1918, STEP_DIC_1918, STEP_DIC_1919,
  STEP_DIC_1920,
]);

/** Step post-spartizione (1981–1999: trattato Iraq–Arabia Saudita 26 dic 1981, ratificato 1983). */
export function isIraqNajdNeutralZoneActive(step: number): boolean {
  if (IRAQ_NAJD_NZ_HAIL_STEPS.has(step) || step === STEP_DIC_1921) return false;
  if (step >= 58 && step <= 76) return false;
  return true;
}

/**
 * Risolve geostoricamente il poligono HB_IRAQ_NAJD_NEUTRAL_ZONE su TUTTE le 122 fasi (1907–1999):
 * - 1907–1920: Emirato del Jabal Shammar (HAIL · confine con Bassora ottomana · NO Uqayr 1922!)
 * - 1921:      Sultanato del Nejd (SAU · dopo caduta Ha'il 2 nov 1921 · NO Uqayr 1922!)
 * - 1922–1980: Condominio Zona Neutrale Iraq–Nejd/Arabia Saudita (Protocollo di Uqayr 2 dic 1922 · co-flag IRQ)
 * - 1981–1999: Ex Zona Neutrale spartita (Trattato 26 dic 1981 · sovranità saudita/irachena definita)
 */
export function refineIraqNajdNeutralZoneTimeline(
  step: number,
  base: ResolvedTerritory
): ResolvedTerritory {
  if (IRAQ_NAJD_NZ_HAIL_STEPS.has(step)) {
    const note =
      'Pre-1922 (anti-anacronismo critico!): la Zona Neutrale Iraq–Nejd e il Protocollo di Uqayr (2 dic 1922) NON esistono ancora. Questa fascia desertica tra il Vilayet ottomano di Bassora / Iraq e Ha’il ricade nella sfera dell’Emirato del Jabal Shammar (dinastia Al Rashid).';
    return {
      ...base,
      o: 'HAIL',
      fac: 'Neutrale',
      name: 'Frontiera Desertica Bassora–Jabal Shammar (Pre-Uqayr 1922)',
      adminEntity: 'Emirato del Jabal Shammar — Frontiera Settentrionale (Pre-Uqayr 1922)',
      note,
      historicalContext: note,
    };
  }
  if (step === STEP_DIC_1921) {
    const note =
      '31 Dicembre 1921 (anti-anacronismo): dopo la caduta di Ha’il (2 nov 1921), il Sultanato del Nejd confina con il Regno dell’Iraq britannico, MA il Protocollo di Uqayr e la Zona Neutrale verranno istituiti solo il 2 dicembre 1922.';
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: 'Confine Conteso Nejd–Iraq (Pre-Protocollo di Uqayr 2 Dic 1922)',
      adminEntity: 'Sultanato del Nejd — Fascia Confinaria con l’Iraq (Pre-Uqayr 1922)',
      note,
      historicalContext: note,
    };
  }
  if (step >= 58 && step <= 76) {
    const sauFac = getOwnerMeta('SAU', step).f;
    const note =
      '26 Dicembre 1981 (ratifica 1983): la storica Zona Neutrale saudita-irachena (istituita dal Protocollo di Uqayr del 1922) viene formalmente spartita tra il Regno dell’Arabia Saudita e la Repubblica dell’Iraq.';
    return {
      ...base,
      o: 'SAU',
      fac: sauFac,
      name: 'Ex Zona Neutrale Iraq–Arabia Saudita (Spartita Dic 1981)',
      adminEntity: "Regno dell'Arabia Saudita — Ex Zona Neutrale (Trattato 26 Dic 1981)",
      note,
      historicalContext: note,
    };
  }
  const sauFac = getOwnerMeta('SAU', step).f;
  const note =
    'Protocollo di Uqayr (2 dicembre 1922): al-Mintaqah al-Muhayadah — Zona Neutrale gestita in condominio tra Nejd/Arabia Saudita e Iraq (co-flag IRQ) fino alla spartizione del 26 dicembre 1981.';
  return {
    ...base,
    o: 'SAU',
    fac: sauFac,
    name: 'Zona Neutrale Iraq–Nejd / Arabia Saudita (Protocollo di Uqayr, 1922)',
    adminEntity: 'Condominio Tribale Iraq–Arabia Saudita (Protocollo di Uqayr 1922 · Co-flag IRQ)',
    note,
    historicalContext: note,
  };
}

function resolveNajranAutonomous(base: ResolvedTerritory, dtLabel: string): ResolvedTerritory {
  const note = `${dtLabel} (anti-anacronismo!): l'oasi di Najran (SA10) NON appartiene al Nejd di Ibn Saud — è un'oasi autonoma governata dalla confederazione tribale Yam e dal Da'i ismailita Makrami tra Hejaz, Asir e Yemen (conquista saudita solo nell'aprile 1932; Trattato di Ta'if 20 mag 1934!).`;
  return {
    ...base,
    o: 'NEU',
    fac: 'Neutrale',
    name: 'Oasi di Najran (Tribù Yam / Autonoma — Pre-1932!)',
    adminEntity: "Oasi Autonoma di Najran — Confederazione Yam / Da'i Makrami (Pre-1932)",
    note,
    historicalContext: note,
  };
}

function resolveAlBahahOttoman(base: ResolvedTerritory, dtLabel: string): ResolvedTerritory {
  const note = `${dtLabel} (anti-anacronismo!): Al-Bahah / Bilad Ghamid e Zahran (monti Sarawat, tra La Mecca/Ta'if e l'Asir) ricade nella sfera ottomana del Vilayet dell'Hejaz — NON appartiene al Nejd di Ibn Saud (bay'ah a Ibn Saud solo nel 1919–1920 dopo Turabah!).`;
  return {
    ...base,
    o: 'TUR',
    fac: 'Neutrale',
    name: 'Al Bahah / Bilad Ghamid e Zahran (Vilayet Ottomano dell’Hejaz — Pre-1916!)',
    adminEntity: 'Impero Ottomano — Monti Sarawat / Vilayet del Hejaz',
    note,
    historicalContext: note,
  };
}

function resolveAlBahahHejaz(base: ResolvedTerritory, dtLabel: string): ResolvedTerritory {
  const note = `${dtLabel}: Al-Bahah / Bilad Ghamid e Zahran (monti Sarawat) sotto influenza dello Sceriffato / Regno Hascemita del Hejaz fino alla battaglia di Turabah (mag 1919; bay'ah a Ibn Saud nel 1919–1920).`;
  return {
    ...base,
    o: 'HEJAZ',
    fac: 'Neutrale',
    name: 'Al Bahah / Bilad Ghamid e Zahran (Regno del Hejaz — Pre-Turabah 1919)',
    adminEntity: 'Regno Hascemita del Hejaz — Monti Sarawat (Pre-Bay’ah 1919–20)',
    note,
    historicalContext: note,
  };
}

export interface SaudiProvinceMeta {
  name: string;
  hist1931Name: string;
  hist1931Admin: string;
  hist1931Note: string;
  region1932Name: string;
  modernNote: string;
  popWeightFactor: number;
}

export const SAUDI_PROVINCE_META: Record<string, SaudiProvinceMeta> = {
  SA01: {
    name: 'Ar Riyad (Nejd)',
    hist1931Name: 'Sultanato / Regione del Nejd — Ar Riyad',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Capitale del Nejd (Re Abdulaziz Ibn Saud)',
    hist1931Note: '31 Dicembre 1931: cuore politico del Regno del Hejaz e del Nejd (la denominazione «Arabia Saudita» entrerà in vigore solo il 23 settembre 1932).',
    region1932Name: 'Ar Riyad (Provincia del Nejd)',
    modernNote: 'Capitale politica del Regno dell’Arabia Saudita (Nejd centrale).',
    popWeightFactor: 1.9,
  },
  SA02: {
    name: 'Makkah / La Mecca (Hejaz)',
    hist1931Name: 'Vicereame del Hejaz — La Mecca / Gedda',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Vicereame del Hejaz (Principe Faysal)',
    hist1931Note: '31 Dicembre 1931: cuore religioso e diplomatico del Regno duale del Hejaz e del Nejd (Gedda ospita le legazioni straniere; Viceré Principe Faysal).',
    region1932Name: 'Makkah / La Mecca (Hejaz)',
    modernNote: 'Principale provincia dell’Hejaz occidentale (La Mecca, Gedda, Ta’if).',
    popWeightFactor: 2.8,
  },
  SA03: {
    name: 'Al Madinah / Medina (Hejaz)',
    hist1931Name: 'Vicereame del Hejaz — Al Madinah / Yanbu',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Vicereame del Hejaz',
    hist1931Note: '31 Dicembre 1931: parte del Vicereame del Hejaz sotto amministrazione congiunta saudita (seconda città santa dell’Islam).',
    region1932Name: 'Al Madinah / Medina (Hejaz)',
    modernNote: 'Provincia storica dell’Hejaz settentrionale (Medina, porto di Yanbu).',
    popWeightFactor: 1.0,
  },
  SA04: {
    name: 'Ash Sharqiyah (Al-Hasa)',
    hist1931Name: 'Al-Hasa / Provincia Orientale (Hofuf · Qatif)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Governatorato di Al-Hasa (Ibn Jiluwi)',
    hist1931Note: '31 Dicembre 1931: fascia costiera del Golfo Persico sotto il governatore saudita Abdullah ibn Jiluwi (concessione petrolifera CASOC solo dal maggio 1933).',
    region1932Name: 'Ash Sharqiyah (Al-Hasa)',
    modernNote: 'Provincia Orientale (Al-Hasa / Dhahran / Dammam), polo petrolifero del Regno.',
    popWeightFactor: 1.1,
  },
  SA05: {
    name: 'Al Qassim (Nejd Centrale)',
    hist1931Name: 'Al Qassim (Buraydah · Unaizah — Nejd)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Regione del Nejd',
    hist1931Note: '31 Dicembre 1931: roccaforte agricola e commerciale del Nejd centrale (Buraydah, Unaizah).',
    region1932Name: 'Al Qassim (Nejd)',
    modernNote: 'Provincia interna del Nejd centrale.',
    popWeightFactor: 1.1,
  },
  SA06: {
    name: "Ha'il (Jabal Shammar)",
    hist1931Name: "Ha'il (ex-Emirato del Jabal Shammar)",
    hist1931Admin: 'Regno del Hejaz e del Nejd — Governatorato di Ha’il (Nejd Settentrionale)',
    hist1931Note: '31 Dicembre 1931: territorio dell’ex-Emirato dei Rashidi (annesso dal Nejd nel 1921), stabilizzato dopo la rivolta degli Ikhwan (1929–1930).',
    region1932Name: "Ha'il (Jabal Shammar)",
    modernNote: 'Provincia settentrionale interna (Jabal Shammar).',
    popWeightFactor: 0.45,
  },
  SA07: {
    name: 'Tabuk (Hejaz Settentrionale)',
    hist1931Name: 'Tabuk / Alto Hejaz (ex-Ferrovia dell’Hejaz)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Frontiera Nord-Occidentale (con Transgiordania)',
    hist1931Note: '31 Dicembre 1931: frontiera settentrionale dell’Hejaz affacciata sul Golfo di Aqaba e sulla Transgiordania britannica.',
    region1932Name: 'Tabuk (Hejaz Settentrionale)',
    modernNote: 'Provincia nord-occidentale sul Mar Rosso e sul Golfo di Aqaba.',
    popWeightFactor: 0.4,
  },
  SA08: {
    name: 'Al Hudud ash Shamaliyah (Frontiere Nord)',
    hist1931Name: 'Frontiere Settentrionali (Arar · Confine Iraq/Neutral Zone)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Settore Settentrionale del Nejd',
    hist1931Note: '31 Dicembre 1931: fascia desertica settentrionale adiacente al Mandato britannico dell’Iraq e alla Zona Neutrale Saudita–Irachena.',
    region1932Name: 'Al Hudud ash Shamaliyah',
    modernNote: 'Provincia delle Frontiere Settentrionali (confine Iraq–Giordania).',
    popWeightFactor: 0.25,
  },
  SA09: {
    name: "Jizan (Tihamat 'Asir)",
    hist1931Name: "Jizan / Tihamat 'Asir (ex-Emirato Idriside)",
    hist1931Admin: "Regno del Hejaz e del Nejd — Dipendenza dell'Asir (Amm. Diretta Nov 1930)",
    hist1931Note: "31 Dicembre 1931: fascia costiera dell'ex-Emirato idriside dell'Asir, passata sotto amministrazione diretta saudita nel novembre 1930 e contesa dallo Yemen.",
    region1932Name: "Jizan (Tihamat 'Asir)",
    modernNote: "Provincia costiera meridionale sul Mar Rosso (ceduta definitivamente al Regno col Trattato di Ta'if, 1934).",
    popWeightFactor: 2.2,
  },
  SA10: {
    name: 'Najran',
    hist1931Name: 'Oasi di Najran (Fascia di Frontiera Contesa)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Zona di Frontiera Contesa con lo Yemen',
    hist1931Note: "31 Dicembre 1931: oasi strategica al confine non demarcato tra Hejaz-Nejd e Yemen mutawakkilita (primi scontri invernali 1931–1932; occupazione yemenita nel nov 1933).",
    region1932Name: 'Najran',
    modernNote: "Oasi meridionale lungo il confine yemenita (definita dal Trattato di Ta'if, 20 mag 1934).",
    popWeightFactor: 0.35,
  },
  SA11: {
    name: 'Al Bahah (Sarawat)',
    hist1931Name: 'Al Bahah (Hejaz Meridionale / Monti Sarawat)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Vicereame del Hejaz',
    hist1931Note: '31 Dicembre 1931: regione montuosa dei Sarawat tra La Mecca e l’Asir, sotto autorità saudita.',
    region1932Name: 'Al Bahah',
    modernNote: 'Provincia montuosa sud-occidentale sui monti Sarawat.',
    popWeightFactor: 1.6,
  },
  SA12: {
    name: 'Al Jawf (Wadi Sirhan)',
    hist1931Name: 'Al Jawf / Wadi Sirhan (Confine Transgiordania)',
    hist1931Admin: 'Regno del Hejaz e del Nejd — Governatorato di Al Jawf',
    hist1931Note: '31 Dicembre 1931: corridoio strategico del Wadi Sirhan tra l’Hejaz-Nejd e la Transgiordania (confine fissato dagli Accordi di Hadda del 1925).',
    region1932Name: 'Al Jawf',
    modernNote: 'Provincia nord-occidentale del Wadi Sirhan e di Sakaka.',
    popWeightFactor: 0.3,
  },
  SA14: {
    name: "'Asir (Abha)",
    hist1931Name: "'Asir / Abha (Altopiano ex-Idriside)",
    hist1931Admin: "Regno del Hejaz e del Nejd — Dipendenza dell'Asir (Abha)",
    hist1931Note: "31 Dicembre 1931: altopiano meridionale dell'Asir incorporato de facto tra le dipendenze del Regno del Hejaz e del Nejd (trattati 1926/1930).",
    region1932Name: "'Asir (Abha)",
    modernNote: "Provincia montuosa meridionale dell'Asir (Abha).",
    popWeightFactor: 1.5,
  },
};

export function isSaudiProvinceId(fid: string): boolean {
  return SAUDI_PROVINCE_IDS.has(fid.toUpperCase().trim());
}

export function resolveSaudiProvince(feature: any, step: number, base: ResolvedTerritory): ResolvedTerritory {
  const p = feature?.properties || {};
  const fid = String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
  const meta = SAUDI_PROVINCE_META[fid];
  if (!meta) return base;

  if (step === STEP_DIC_1906) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1906');
    if (fid === 'SA11') return resolveAlBahahOttoman(base, '31 Dicembre 1906');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1906: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente dopo la morte in battaglia di Abd al-Aziz ibn Rashid a Rawdat Muhanna (~12 apr 1906).";
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07' || fid === 'SA04' || fid === 'SA09' || fid === 'SA14') {
      const isAlHasa = fid === 'SA04';
      const isAsir = fid === 'SA09' || fid === 'SA14';
      const note = isAlHasa
        ? "31 Dicembre 1906 (anti-anacronismo critico!): Al-Hasa (Hofuf, Qatif) è ANCORA controllata dall’Impero Ottomano (Ibn Saud la conquisterà solo nel maggio 1913!)."
        : isAsir
        ? "31 Dicembre 1906 (anti-anacronismo critico!): 'Asir / Jizan (SA09/SA14) è ANCORA sotto controllo dell’Impero Ottomano (pre-rivolta idrisita del 1908!)."
        : "31 Dicembre 1906 (anti-anacronismo!): intero Hejaz (Mecca, Gedda, Medina, Ta’if, Aqaba) pienamente ottomano — Ferrovia del Hejaz ancora in costruzione (giungerà a Medina solo il 1° set 1908!).";
      return {
        ...base,
        o: 'TUR',
        fac: 'Neutrale',
        name: isAlHasa
          ? 'Al-Hasa / Hofuf & Qatif (Sangiaccato Ottomano — Pre-Mag 1913!)'
          : isAsir
          ? `${meta.hist1931Name} — Sangiaccato Ottomano dell’Asir (Pre-Idrisiti 1908!)`
          : `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`,
        adminEntity: isAlHasa
          ? 'Impero Ottomano — Sangiaccato di Al-Hasa / Nejd'
          : isAsir
          ? "Impero Ottomano — Sangiaccato dell'Asir (Abdul Hamid II)"
          : 'Impero Ottomano — Vilayet del Hejaz (Pre-Ferrovia Medina Set 1908!)',
        note,
        historicalContext: note,
      };
    }
    const note =
      fid === 'SA05'
        ? "31 Dicembre 1906 (Rawdat Muhanna, ~12 Apr 1906): Ibn Saud sconfigge e uccide Abd al-Aziz ibn Rashid consolidando il controllo saudita su Al-Qassim (Buraydah · Unaizah)!"
        : "31 Dicembre 1906: Emirato del Nejd (Ibn Saud, capitale Riad · Al-Qassim consolidato dopo Rawdat Muhanna Apr 1906 · SENZA Al-Hasa fino al maggio 1913!).";
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd`, adminEntity: 'Emirato del Nejd (Ibn Saud · Bandiera 1902–1921)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1907) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1907');
    if (fid === 'SA11') return resolveAlBahahOttoman(base, '31 Dicembre 1907');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note = "31 Dicembre 1907: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente.";
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07' || fid === 'SA04' || fid === 'SA09' || fid === 'SA14') {
      const isAlHasa = fid === 'SA04';
      const isAsir = fid === 'SA09' || fid === 'SA14';
      const note = isAlHasa
        ? "31 Dicembre 1907 (anti-anacronismo critico!): Al-Hasa (Hofuf, Qatif) è ANCORA controllata dall’Impero Ottomano (Ibn Saud la conquisterà solo nel maggio 1913!)."
        : isAsir
        ? "31 Dicembre 1907 (anti-anacronismo critico!): 'Asir / Jizan (SA09/SA14) è ANCORA sotto controllo dell’Impero Ottomano (pre-rivolta idrisita del 1908 e consolidamento dell'Emirato nel 1909!)."
        : "31 Dicembre 1907 (anti-anacronismo!): intero Hejaz (Mecca, Gedda, Medina, Ta’if, Aqaba) pienamente ottomano — la Ferrovia del Hejaz NON è ancora giunta a Medina (inaugurazione solo 1° settembre 1908!).";
      return {
        ...base,
        o: 'TUR',
        fac: 'Neutrale',
        name: isAlHasa
          ? 'Al-Hasa / Hofuf & Qatif (Sangiaccato Ottomano — Pre-Mag 1913!)'
          : isAsir
          ? `${meta.hist1931Name} — Sangiaccato Ottomano dell’Asir (Pre-Idrisiti 1908!)`
          : `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`,
        adminEntity: isAlHasa
          ? 'Impero Ottomano — Sangiaccato di Al-Hasa / Nejd'
          : isAsir
          ? "Impero Ottomano — Sangiaccato dell'Asir (Abdul Hamid II)"
          : 'Impero Ottomano — Vilayet del Hejaz (Pre-Ferrovia Medina Set 1908!)',
        note,
        historicalContext: note,
      };
    }
    const note = "31 Dicembre 1907: Emirato del Nejd (Ibn Saud, capitale Riad · Ar Riyad e Al-Qassim conquistato nel 1906 · SENZA Al-Hasa fino al maggio 1913!).";
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd`, adminEntity: 'Emirato del Nejd (Ibn Saud · Bandiera 1902–1921)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1908 || step === STEP_DIC_1909 || step === STEP_DIC_1910 || step === STEP_DIC_1911 || step === STEP_DIC_1912) {
    const dtLabel = step === STEP_DIC_1908 ? '31 Dicembre 1908' : step === STEP_DIC_1909 ? '31 Dicembre 1909' : step === STEP_DIC_1910 ? '31 Dicembre 1910' : step === STEP_DIC_1911 ? '31 Dicembre 1911' : '31 Dicembre 1912';
    if (fid === 'SA10') return resolveNajranAutonomous(base, dtLabel);
    if (fid === 'SA11') return resolveAlBahahOttoman(base, dtLabel);
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        `${dtLabel}: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente.`;
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07' || fid === 'SA04') {
      const isAlHasa = fid === 'SA04';
      const note = isAlHasa
        ? `${dtLabel} (anti-anacronismo critico!): Al-Hasa (Hofuf, Qatif) è ANCORA controllata dall’Impero Ottomano (Ibn Saud la conquisterà solo nel maggio 1913!).`
        : step === STEP_DIC_1908
        ? `${dtLabel}: intero Hejaz (Mecca, Gedda, Medina, Ta’if, Aqaba) pienamente ottomano; il 1° settembre 1908 è stata inaugurata la Ferrovia del Hejaz da Damasco a Medina.`
        : `${dtLabel}: intero Hejaz (Mecca, Gedda, Medina, Ta’if, Aqaba) pienamente ottomano.`;
      return {
        ...base,
        o: 'TUR',
        fac: 'Neutrale',
        name: isAlHasa ? 'Al-Hasa / Hofuf & Qatif (Sangiaccato Ottomano — Pre-Mag 1913!)' : `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`,
        adminEntity: isAlHasa ? 'Impero Ottomano — Sangiaccato di Al-Hasa / Nejd' : 'Impero Ottomano — Vilayet del Hejaz',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        `${dtLabel}: Emirato Idriside dell'Asir (ASIR_1909).`;
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato dell'Asir`, adminEntity: "Emirato dell'Asir (Neutrale)", note, historicalContext: note };
    }
    const note =
      `${dtLabel}: Emirato del Nejd (Ibn Saud, capitale Riad · SENZA Al-Hasa fino al maggio 1913!).`;
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd`, adminEntity: 'Emirato del Nejd (Ibn Saud · NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1913) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1913');
    if (fid === 'SA11') return resolveAlBahahOttoman(base, '31 Dicembre 1913');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1913: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente.";
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        '31 Dicembre 1913: intero Hejaz (Mecca, Gedda, Medina, Ta’if, Aqaba) pienamente ottomano e neutrale.';
      return { ...base, o: 'TUR', fac: 'Neutrale', name: `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`, adminEntity: 'Impero Ottomano — Vilayet del Hejaz', note, historicalContext: note };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        "31 Dicembre 1913: Emirato Idriside dell'Asir (ASIR_1909).";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato dell'Asir`, adminEntity: "Emirato dell'Asir (Neutrale)", note, historicalContext: note };
    }
    const isAlHasa = fid === 'SA04';
    const note = isAlHasa
      ? "31 Dicembre 1913: Al-Hasa (Hofuf, Qatif) conquistata da Abdulaziz Ibn Saud nel maggio 1913 — rimosso il controllo diretto ottomano! (accordo wali solo mag 1914)."
      : '31 Dicembre 1913: Emirato del Nejd e Hasa (Ibn Saud · NEJD_1913 · conquista di Al-Hasa mag 1913!).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: isAlHasa ? 'Al-Hasa / Hofuf & Qatif (Conquista Ibn Saud Mag 1913!)' : `${meta.hist1931Name} — Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_GIU_1914) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '28 Giugno 1914');
    if (fid === 'SA11') return resolveAlBahahOttoman(base, '28 Giugno 1914');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "28 Giugno 1914: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente e neutrale.";
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        '28 Giugno 1914: intero Hejaz (Mecca, Gedda, Medina, Yanbu, Ta’if, Al-Wajh, Tabuk) pienamente ottomano e NEUTRALE (Impero Ottomano ancora in pace!).';
      return { ...base, o: 'TUR', fac: 'Neutrale', name: `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`, adminEntity: 'Impero Ottomano — Vilayet del Hejaz (Neutrale)', note, historicalContext: note };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        "28 Giugno 1914: Emirato Idriside dell'Asir (ASIR_1909 · pre-Trattato Anglo-Idrisita 30 apr 1915).";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato dell'Asir`, adminEntity: "Emirato dell'Asir (Neutrale)", note, historicalContext: note };
    }
    const note =
      '28 Giugno 1914: Emirato del Nejd e Hasa (Ibn Saud · NEJD_1913 · pre-Trattato di Darīn 26 dic 1915).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1914) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1914');
    if (fid === 'SA11') return { ...resolveAlBahahOttoman(base, '31 Dicembre 1914'), fac: 'Asse' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1914: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente.";
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        '31 Dicembre 1914 (anti-anacronismo): intero Hejaz (Mecca, Gedda, Medina, Yanbu, Ta’if, Al-Wajh, Tabuk) pienamente ottomano! NO Rivolta Araba!';
      return { ...base, o: 'TUR', fac: 'Asse', name: `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`, adminEntity: 'Impero Ottomano — Vilayet del Hejaz', note, historicalContext: note };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        "31 Dicembre 1914: Emirato Idriside dell'Asir (Pre-Trattato Anglo-Idrisita 30 apr 1915! · ASIR_1909).";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato dell'Asir`, adminEntity: "Emirato dell'Asir (Pre-Patto UK Apr 1915)", note, historicalContext: note };
    }
    const note =
      '31 Dicembre 1914: Emirato del Nejd e Hasa (Ibn Saud · Pre-Trattato di Darīn 26 dic 1915!).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_MAG_1915) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Maggio 1915');
    if (fid === 'SA11') return { ...resolveAlBahahOttoman(base, '31 Maggio 1915'), fac: 'Asse' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Maggio 1915: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente.";
      return { ...base, o: 'HAIL', fac: 'Neutrale', name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`, adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)', note, historicalContext: note };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        '31 Maggio 1915 (anti-anacronismo): intero Hejaz (Mecca, Gedda, Medina, Yanbu, Ta’if, Al-Wajh, Tabuk) ANCORA ottomano! NO corrispondenza Husayn–McMahon (lug 1915), NO Rivolta Araba!';
      return { ...base, o: 'TUR', fac: 'Asse', name: `${meta.hist1931Name} — Vilayet Ottomano del Hejaz`, adminEntity: 'Impero Ottomano — Vilayet del Hejaz', note, historicalContext: note };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Maggio 1915: Emirato Idrisita dell'Asir — Trattato di amicizia anti-ottomano firmato con il Regno Unito il 30 aprile 1915!";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Trattato UK 30 Apr 1915)", note, historicalContext: note };
    }
    const note = '31 Maggio 1915: Emirato del Nejd e Hasa (Ibn Saud — pre-Trattato di Darīn 26 dic 1915! · NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1915) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1915');
    if (fid === 'SA11') return { ...resolveAlBahahOttoman(base, '31 Dicembre 1915'), fac: 'Asse' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1915: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) indipendente e filo-ottomano.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        '31 Dicembre 1915 (anti-anacronismo): l’intero Hejaz (La Mecca, Gedda, Medina, Yanbu, Ta’if, Al-Wajh, Tabuk) è ANCORA ottomano! Corrispondenza Husayn–McMahon in corso — NO Rivolta Araba fino al 10 giugno 1916!';
      return {
        ...base,
        o: 'TUR',
        fac: 'Asse',
        name: `${meta.hist1931Name} — Vilayet Ottomano del Hejaz (Pre-Rivolta 1916!)`,
        adminEntity: 'Impero Ottomano — Vilayet del Hejaz (NO HEJAZ_1916!)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Dicembre 1915: Emirato Idrisita dell'Asir (patto anti-ottomano con il Regno Unito dall'aprile 1915).";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Dic 1915)", note, historicalContext: note };
    }
    const note = '31 Dicembre 1915: Emirato del Nejd e Hasa (Ibn Saud) — Trattato di Darīn firmato con il Regno Unito il 26 dicembre 1915 (NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa (Darīn 26 Dic)`, adminEntity: 'Emirato del Nejd e Hasa (Trattato di Darīn · NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_AGO_1916) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Agosto 1916');
    if (fid === 'SA11') return { ...resolveAlBahahHejaz(base, '31 Agosto 1916'), fac: 'Alleati' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Agosto 1916: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA07') {
      const note =
        '31 Agosto 1916 (anti-anacronismo): Tabuk e Al-Wajh (Wejh) sono ANCORA ottomane (Al-Wajh cadrà solo a fine gennaio 1917!).';
      return {
        ...base,
        o: 'TUR',
        fac: 'Asse',
        name: 'Tabuk / Al-Wajh (Impero Ottomano — Pre-Gen 1917!)',
        adminEntity: 'Impero Ottomano — Vilayet del Hejaz Nord (Al-Wajh)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Agosto 1916: Yanbu è in mano alla Rivolta Araba (HEJAZ_1916), mentre la guarnigione ottomana di Fakhri Pasha resiste assediata a Medina (co-flag TUR!).'
        : '31 Agosto 1916: Rivolta Araba (dal 10 giu 1916) — Sceriffo Hussein bin Ali controlla La Mecca e Gedda (NON ancora proclamato Re del Hejaz!), Ta’if ancora assediata fino al 21–22 set 1916! Bandiera rossa HEJAZ_1916.';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Alleati',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Rivolta Araba (Ta’if Assediata)`,
        adminEntity: isMedina
          ? 'Sceriffato del Hejaz — Assedio di Medina (HEJAZ_1916 · Co-flag TUR)'
          : 'Sceriffato del Hejaz — Sceriffo Hussein bin Ali (HEJAZ_1916)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Agosto 1916: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Ago 1916)", note, historicalContext: note };
    }
    const note = '31 Agosto 1916: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1916) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1916');
    if (fid === 'SA11') return { ...resolveAlBahahHejaz(base, '31 Dicembre 1916'), fac: 'Alleati' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1916: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA07') {
      const note =
        '31 Dicembre 1916 (anti-anacronismo): Tabuk e Al-Wajh (Wejh) sono ANCORA ottomane (Al-Wajh cadrà alla Rivolta Araba solo a fine gennaio 1917!).';
      return {
        ...base,
        o: 'TUR',
        fac: 'Asse',
        name: 'Tabuk / Al-Wajh (Impero Ottomano — Pre-Gen 1917!)',
        adminEntity: 'Impero Ottomano — Vilayet del Hejaz Nord (Al-Wajh)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Dicembre 1916: Yanbu è in mano al Regno del Hejaz (bandiera rossa HEJAZ_1916), mentre la guarnigione ottomana di Fakhri Pasha resiste assediata a Medina (co-flag TUR!).'
        : '31 Dicembre 1916: Regno Hascemita del Hejaz (Re Hussein bin Ali — Mecca, Gedda e Ta’if · bandiera rossa provvisoria HEJAZ_1916 pre-quadricolore!).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Alleati',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (HEJAZ_1916 · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (Bandiera Rossa HEJAZ_1916)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Dicembre 1916: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Dic 1916)", note, historicalContext: note };
    }
    const note = '31 Dicembre 1916: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_APR_1917) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '30 Aprile 1917');
    if (fid === 'SA11') return { ...resolveAlBahahHejaz(base, '30 Aprile 1917'), fac: 'Alleati' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "30 Aprile 1917: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '30 Aprile 1917: la guarnigione ottomana di Fakhri Pasha resiste ancora assediata a Medina (resa solo il 10 gen 1919 — co-flag TUR!).'
        : '30 Aprile 1917: Regno Hascemita del Hejaz (Re Hussein bin Ali — Mecca, Gedda, Yanbu e Wejh presa a fine gen 1917 · Aqaba ancora ottomana fino al 6 lug 1917!).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Alleati',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (Guarnigione Ottomana Fakhri Pasha · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · NO Aqaba!)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "30 Aprile 1917: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Apr 1917)", note, historicalContext: note };
    }
    const note = '30 Aprile 1917: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1917) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1917');
    if (fid === 'SA11') return { ...resolveAlBahahHejaz(base, '31 Dicembre 1917'), fac: 'Alleati' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1917: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Dicembre 1917: la guarnigione ottomana di Fakhri Pasha resiste ancora assediata a Medina (resa solo il 10 gen 1919 — co-flag TUR!).'
        : '31 Dicembre 1917: Regno Hascemita del Hejaz (Re Hussein bin Ali, presa di Aqaba il 6 lug 1917, bandiera della Rivolta Araba ARAB_REVOLT_1917 nero–verde–bianco).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Alleati',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (Guarnigione Ottomana Fakhri Pasha · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · Dic 1917)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Dicembre 1917: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Dic 1917)", note, historicalContext: note };
    }
    const note = '31 Dicembre 1917: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_MAR_1918) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Marzo 1918');
    if (fid === 'SA11') return { ...resolveAlBahahHejaz(base, '31 Marzo 1918'), fac: 'Alleati' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Marzo 1918: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Marzo 1918: la guarnigione ottomana di Fakhri Pasha resiste ancora assediata a Medina (si arrenderà solo il 10 gennaio 1919 — co-flag TUR!).'
        : '31 Marzo 1918: Regno Hascemita del Hejaz (Re Hussein bin Ali, bandiera della Rivolta Araba ARAB_REVOLT_1917).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Alleati',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (Guarnigione Ottomana Fakhri Pasha · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · Mar 1918)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Marzo 1918: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Mar 1918)", note, historicalContext: note };
    }
    const note = '31 Marzo 1918: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_LUG_1918) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Luglio 1918');
    if (fid === 'SA11') return { ...resolveAlBahahHejaz(base, '31 Luglio 1918'), fac: 'Alleati' };
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Luglio 1918: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Luglio 1918: la guarnigione ottomana di Fakhri Pasha resiste ancora assediata a Medina (si arrenderà solo il 10 gennaio 1919 — co-flag TUR!).'
        : '31 Luglio 1918: Regno Hascemita del Hejaz (Re Hussein bin Ali, bandiera della Rivolta Araba ARAB_REVOLT_1917).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Alleati',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (Guarnigione Ottomana Fakhri Pasha · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · Lug 1918)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Luglio 1918: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Lug 1918)", note, historicalContext: note };
    }
    const note = '31 Luglio 1918: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_OTT_1918) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Ottobre 1918');
    if (fid === 'SA11') return resolveAlBahahHejaz(base, '31 Ottobre 1918');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Ottobre 1918: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Ottobre 1918: la guarnigione ottomana di Fakhri Pasha resiste ancora assediata a Medina (si arrenderà solo il 10 gennaio 1919 — co-flag TUR!).'
        : '31 Ottobre 1918: Regno Hascemita del Hejaz (Re Hussein bin Ali, bandiera della Rivolta Araba ARAB_REVOLT_1917).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Neutrale',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (Guarnigione Ottomana Fakhri Pasha · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · Ott 1918)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Ottobre 1918: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Ott 1918)", note, historicalContext: note };
    }
    const note = '31 Ottobre 1918: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return { ...base, o: 'SAU', fac: 'Neutrale', name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`, adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)', note, historicalContext: note };
  }

  if (step === STEP_DIC_1918) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1918');
    if (fid === 'SA11') return resolveAlBahahHejaz(base, '31 Dicembre 1918');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1918: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente fino al 2 novembre 1921.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920 · Pre-Nov 1921)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const isMedina = fid === 'SA03';
      const note = isMedina
        ? '31 Dicembre 1918: la guarnigione ottomana di Fakhri Pasha resiste ancora assediata a Medina (si arrenderà solo il 10 gennaio 1919 — co-flag TUR!).'
        : '31 Dicembre 1918: Regno Hascemita del Hejaz (Re Hussein bin Ali, bandiera della Rivolta Araba ARAB_REVOLT_1917).';
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Neutrale',
        name: isMedina ? 'Al Madinah / Medina (Guarnigione Ottomana Assediata!)' : `${meta.hist1931Name} — Regno del Hejaz`,
        adminEntity: isMedina
          ? 'Regno del Hejaz — Assedio di Medina (Guarnigione Ottomana Fakhri Pasha · Co-flag TUR)'
          : 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · 1918)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Dicembre 1918: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (1918)", note, historicalContext: note };
    }
    const note = '31 Dicembre 1918: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).';
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`,
      adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1919) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1919');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1919: Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) pienamente indipendente fino al 2 novembre 1921.";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920 · Pre-Nov 1921)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note = "31 Dicembre 1919: Regno Hascemita del Hejaz (Re Hussein bin Ali, bandiera della Rivolta Araba ARAB_REVOLT_1917).";
      return { ...base, o: 'HEJAZ', fac: 'Neutrale', name: `${meta.hist1931Name} — Regno del Hejaz`, adminEntity: 'Regno Hascemita del Hejaz (ARAB_REVOLT_1917 · 1919)', note, historicalContext: note };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Dicembre 1919: Asir costiero e Alto Asir (Abha) sotto l'Emirato Idrisita dell'Asir (Abha cadrà ai sauditi solo nel 1920!).";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Emirato Idrisita — Pre-Nejd 1920)" : "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Pre-1920)", note, historicalContext: note };
    }
    const note = "31 Dicembre 1919: Emirato del Nejd e Hasa (Ibn Saud — bandiera NEJD_1913).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`,
      adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1920) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1920');
    if (fid === 'SA06' || fid === 'SA08' || fid === 'SA12') {
      const note =
        "31 Dicembre 1920 (anti-anacronismo): Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il) ANCORA indipendente — sarà conquistato da Ibn Saud solo il 2 novembre 1921!";
      return {
        ...base,
        o: 'HAIL',
        fac: 'Neutrale',
        name: fid === 'SA06' ? "Ha’il — Emirato del Jabal Shammar (Al Rashid)" : `${meta.hist1931Name} — Jabal Shammar`,
        adminEntity: 'Emirato del Jabal Shammar (HAIL_1920 · Pre-Nov 1921)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note = "31 Dicembre 1920: Regno Hascemita del Hejaz (Re Hussein bin Ali) pienamente intatto.";
      return { ...base, o: 'HEJAZ', fac: 'Neutrale', name: `${meta.hist1931Name} — Regno del Hejaz`, adminEntity: 'Regno Hascemita del Hejaz (HEJAZ_1917 · Intatto)', note, historicalContext: note };
    }
    if (fid === 'SA09') {
      const note = "31 Dicembre 1920: Emirato idrisita dell'Asir costiero (Jizan / Sabya) indipendente.";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: "Jizan / Sabya — Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir (Costiero)", note, historicalContext: note };
    }
    if (fid === 'SA14') {
      const note = "31 Dicembre 1920: altopiano dell'Alto Asir (Abha) già occupato dalle forze saudite dell'Emirato del Nejd e Hasa nel 1920.";
      return { ...base, o: 'SAU', fac: 'Neutrale', name: "'Asir / Abha (Alto 'Asir — Nejd e Hasa 1920)", adminEntity: 'Emirato del Nejd e Hasa — Alto Asir (Abha · NEJD_1913)', note, historicalContext: note };
    }
    const note = "31 Dicembre 1920: Emirato del Nejd e Hasa (Ibn Saud — pre-Sultanato ago 1921, bandiera NEJD_1913).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: `${meta.hist1931Name} — Emirato del Nejd e Hasa`,
      adminEntity: 'Emirato del Nejd e Hasa (NEJD_1913 · Pre-Sultanato Ago 1921)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1921) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1921');
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note = "31 Dicembre 1921: Regno Hascemita del Hejaz (Re Hussein bin Ali) pienamente intatto (La Mecca, Ta'if, Medina, Gedda, Ma'an e Aqaba).";
      return { ...base, o: 'HEJAZ', fac: 'Neutrale', name: `${meta.hist1931Name} — Regno del Hejaz`, adminEntity: 'Regno Hascemita del Hejaz (HEJAZ_1917 · Intatto)', note, historicalContext: note };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note = "31 Dicembre 1921: Emirato idrisita dell'Asir pienamente indipendente (protettorato saudita solo nel 1926).";
      return { ...base, o: 'ASIR', fac: 'Neutrale', name: fid === 'SA14' ? "'Asir / Abha (Alto 'Asir)" : "Emirato Idrisita dell'Asir", adminEntity: "Emirato Idrisita dell'Asir — Sabya", note, historicalContext: note };
    }
    const isHail = fid === 'SA06';
    const isAlBahah = fid === 'SA11';
    const isAlJawf = fid === 'SA12';
    const note = isHail
      ? "31 Dicembre 1921 (Estinzione Emirato del Jabal Shammar): Ibn Saud ha conquistato Ha'il il 2 novembre 1921 ponendo fine alla dinastia degli Al Rashid; territorio incorporato nel Sultanato del Nejd e sue Dipendenze."
      : isAlBahah
        ? "31 Dicembre 1921 (Al Bahah / Bilad Ghamid e Zahran): tribù Ghamid e Zahran alleate con Ibn Saud (bay'ah 1338 AH / 1919–20) dopo Turabah."
        : isAlJawf
          ? "31 Dicembre 1921: oasi settentrionale di Al-Jawf contesa dopo la caduta di Ha'il (pienamente annessa dal Nejd nel luglio 1922)."
          : "31 Dicembre 1921: Sultanato del Nejd e sue Dipendenze (titolo assunto da Ibn Saud nell'ago 1921 — NESSUNA Zona Neutra / Trattato di Uqayr fino al 2 dic 1922!).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: isHail ? "Ha'il — Ex Emirato del Jabal Shammar (Conquistata 2 Nov 1921)" : `${meta.hist1931Name} — Sultanato del Nejd`,
      adminEntity: isHail ? "Sultanato del Nejd — Ex Jabal Shammar (2 Nov 1921 · NEJD_1921)" : "Sultanato del Nejd e sue Dipendenze (Pre-Uqayr 1922)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1922) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1922');
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        "31 Dicembre 1922: Regno Hascemita del Hejaz (Re Hussein bin Ali) pienamente intatto (La Mecca, Ta'if, Medina, Gedda, Ma'an e Aqaba — nessuna invasione saudita fino a set 1924!).";
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Neutrale',
        name: `${meta.hist1931Name} — Regno del Hejaz (Intatto · Re Hussein bin Ali)`,
        adminEntity: 'Regno Hascemita del Hejaz (HEJAZ_1917 · Intatto)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        fid === 'SA14'
          ? "31 Dicembre 1922: Alto 'Asir / Abha (territorio dell'ex sceiccato al-Ayed, spartito/conteso tra sfera saudita dopo la campagna del 1920–22 e rivendicazioni idrisite dell'Asir fino al Trattato di La Mecca del 21 ott 1926)."
          : "31 Dicembre 1922: l'Emirato idrisita dell'Asir (Sabya / Jizan, Tihamat 'Asir) è pienamente indipendente (protettorato saudita solo il 21 ott 1926).";
      return {
        ...base,
        o: 'ASIR',
        fac: 'Neutrale',
        name: fid === 'SA14' ? "'Asir / Abha (Alto 'Asir — Conteso Idrisiti/Nejd fino al 1926)" : "Emirato Idrisita dell'Asir (Indipendente fino al 21 Ott 1926)",
        adminEntity: fid === 'SA14' ? "Alto 'Asir — Abha (Conteso tra Emirato Idrisita e Sultanato del Nejd)" : "Emirato Idrisita dell'Asir — Sabya",
        note,
        historicalContext: note,
      };
    }
    const isAlBahah = fid === 'SA11';
    const isAlJawf = fid === 'SA12';
    const isUqayr = fid === 'SA04' || fid === 'SA08';
    const note = isAlBahah
      ? "31 Dicembre 1922 (Al Bahah / Bilad Ghamid e Zahran): le tribù Ghamid e Zahran prestarono bay'ah a Ibn Saud già nel 1338 AH (1919–1920) dopo la sconfitta hascemita a Turabah (mag 1919), operando nella sfera del Sultanato del Nejd."
      : isAlJawf
        ? "31 Dicembre 1922 (Al-Jawf / Jauf): conquistata da Ibn Saud nel luglio 1922 (dopo la caduta dell'Emirato di Ha'il nel nov 1921) e incorporata nel Sultanato del Nejd."
        : isUqayr
          ? "31 Dicembre 1922 (Trattato di Uqayr, 2 dic 1922): delimitazione dei confini tra Sultanato del Nejd, Iraq e Kuwait con l'istituzione delle due Zone Neutrali (saudita-irachena e saudita-kuwaitiana)."
          : '31 Dicembre 1922: Sultanato del Nejd e sue Dipendenze (Ibn Saud — nessuna invasione del Hejaz ancora in corso!).';
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: isAlBahah
        ? 'Al Bahah / Bilad Ghamid e Zahran (Sfera Saudita dal 1919–20)'
        : isAlJawf
          ? 'Al-Jawf (Conquistata dal Nejd · Lug 1922)'
          : isUqayr
            ? `${meta.hist1931Name} — Nejd (Trattato di Uqayr 2 Dic 1922)`
            : `${meta.hist1931Name} — Sultanato del Nejd`,
      adminEntity: isAlBahah
        ? 'Sultanato del Nejd — Alleanza Tribale Ghamid & Zahran (Bay’ah 1919–20)'
        : isAlJawf
          ? 'Sultanato del Nejd — Oasi di Al-Jawf (Annessa Lug 1922)'
          : isUqayr
            ? 'Sultanato del Nejd — Frontiera & Zone Neutrali (Trattato di Uqayr 2 Dic 1922)'
            : 'Sultanato del Nejd e sue Dipendenze (NEJD_1921)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1923) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1923');
    if (fid === 'SA02' || fid === 'SA03' || fid === 'SA07') {
      const note =
        "31 Dicembre 1923: Regno Hascemita del Hejaz (Re Hussein bin Ali) pienamente intatto (La Mecca, Ta'if, Medina, Gedda, Ma'an e Aqaba — nessuna invasione saudita fino a set 1924!).";
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Neutrale',
        name: `${meta.hist1931Name} — Regno del Hejaz (Intatto · Re Hussein bin Ali)`,
        adminEntity: 'Regno Hascemita del Hejaz (HEJAZ_1917 · Intatto)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        fid === 'SA14'
          ? "31 Dicembre 1923: Alto 'Asir / Abha (territorio dell'ex sceiccato al-Ayed, spartito/conteso tra sfera saudita dopo la campagna del 1920–22 e rivendicazioni idrisite dell'Asir fino al Trattato di La Mecca del 21 ott 1926)."
          : "31 Dicembre 1923: l'Emirato idrisita dell'Asir (Sabya / Jizan, Tihamat 'Asir) è pienamente indipendente (protettorato saudita solo il 21 ott 1926).";
      return {
        ...base,
        o: 'ASIR',
        fac: 'Neutrale',
        name: fid === 'SA14' ? "'Asir / Abha (Alto 'Asir — Conteso Idrisiti/Nejd fino al 1926)" : "Emirato Idrisita dell'Asir (Indipendente fino al 21 Ott 1926)",
        adminEntity: fid === 'SA14' ? "Alto 'Asir — Abha (Conteso tra Emirato Idrisita e Sultanato del Nejd)" : "Emirato Idrisita dell'Asir — Sabya",
        note,
        historicalContext: note,
      };
    }
    const isAlBahah = fid === 'SA11';
    const note = isAlBahah
      ? "31 Dicembre 1923 (Al Bahah / Bilad Ghamid e Zahran): geograficamente parte dei monti Sarawat / Hejaz meridionale, ma politicamente le tribù Ghamid e Zahran prestarono bay'ah (alleanza/sottomissione) a Ibn Saud già nel 1338 AH (1919–1920) dopo la sconfitta hascemita a Turabah (maggio 1919), operando nella sfera del Sultanato del Nejd prima dell'offensiva del 1924 su Ta'if e La Mecca."
      : '31 Dicembre 1923: Sultanato del Nejd e sue Dipendenze (Ibn Saud — nessuna invasione del Hejaz ancora in corso!).';
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: isAlBahah ? 'Al Bahah / Bilad Ghamid e Zahran (Sfera Saudita dal 1919–20)' : `${meta.hist1931Name} — Sultanato del Nejd`,
      adminEntity: isAlBahah
        ? 'Sultanato del Nejd — Alleanza Tribale Ghamid & Zahran (Bay’ah 1919–20 · Monti Sarawat)'
        : 'Sultanato del Nejd (NEJD_1921)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1924) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1924');
    if (fid === 'SA03' || fid === 'SA07') {
      const note =
        "31 Dicembre 1924: dopo la caduta di Ta'if (5 set) e La Mecca (13 ott), il Regno hascemita del Hejaz (Re Ali bin Hussein) conserva ancora Medina, Yanbu, Tabuk, Gedda, Ma'an e Aqaba (cadranno solo nel 1925!).";
      return {
        ...base,
        o: 'HEJAZ',
        fac: 'Neutrale',
        name: `${meta.hist1931Name} — Regno del Hejaz (Re Ali bin Hussein)`,
        adminEntity: 'Regno Hascemita del Hejaz (HEJAZ_1917 · Resiste a Medina/Gedda)',
        note,
        historicalContext: note,
      };
    }
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        "31 Dicembre 1924: l'Emirato idrisita dell'Asir (Sabya / Jizan) è pienamente indipendente (protettorato saudita solo il 21 ott 1926).";
      return {
        ...base,
        o: 'ASIR',
        fac: 'Neutrale',
        name: "Emirato Idrisita dell'Asir (Indipendente fino al 21 Ott 1926)",
        adminEntity: "Emirato Idrisita dell'Asir — Sabya",
        note,
        historicalContext: note,
      };
    }
    const isMecca = fid === 'SA02';
    const isAlBahah24 = fid === 'SA11';
    const note = isMecca
      ? "5 Settembre / 13 Ottobre 1924: le milizie Ikhwan del Sultanato del Nejd conquistano Ta'if e La Mecca (abdicazione di Sharif Hussein a favore del figlio Ali). Gedda e Medina restano ancora hascemite!"
      : isAlBahah24
      ? "31 Dicembre 1924 (Al Bahah / Bilad Ghamid e Zahran): le tribù dei monti Sarawat (già legate da bay'ah a Ibn Saud dal 1919–20 dopo Turabah) sostengono la campagna del Sultanato del Nejd contro l'Hejaz hascemita."
      : "31 Dicembre 1924: Sultanato del Nejd e sue Dipendenze (Ibn Saud · invasione del Hejaz in corso).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: isMecca
        ? "Makkah / La Mecca & Ta'if (Conquistate dal Nejd · Ott 1924)"
        : isAlBahah24
        ? 'Al Bahah / Bilad Ghamid e Zahran (Sfera Saudita dal 1919–20)'
        : meta.hist1931Name,
      adminEntity: isMecca
        ? 'Sultanato del Nejd — Occupazione de facto di La Mecca e Ta’if (NEJD_1921)'
        : 'Sultanato del Nejd e sue Dipendenze (NEJD_1921)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1925) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1925');
    if (fid === 'SA09' || fid === 'SA14') {
      const note =
        "31 Dicembre 1925 (anti-anacronismo critico): l'Emirato idrisita dell'Asir (Sabya / Jizan) è ANCORA INDIPENDENTE! Diventerà protettorato saudita solo con il Trattato di La Mecca del 21 ottobre 1926.";
      return {
        ...base,
        o: 'ASIR',
        fac: 'Neutrale',
        name: "Emirato Idrisita dell'Asir (Indipendente fino al 21 Ott 1926)",
        adminEntity: "Emirato Idrisita dell'Asir — Sabya (Indipendente)",
        note,
        historicalContext: note,
      };
    }
    const isHejaz = fid === 'SA02' || fid === 'SA03' || fid === 'SA07';
    const note = isHejaz
      ? "Dicembre 1925: dopo Medina (5 dic) e Gedda (17 dic), il Regno hascemita del Hejaz crolla de facto sotto il Sultanato del Nejd (Ibn Saud). La proclamazione formale a Re del Hejaz avverrà solo l'8 gennaio 1926!"
      : "31 Dicembre 1925: Sultanato del Nejd e sue Dipendenze (Ibn Saud; Trattati di Bahra e Hadda 1–2 nov 1925 con UK su Wadi Sirhan, Iraq e Transgiordania).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: isHejaz ? `${meta.hist1931Name} (Conquista de facto Nejd Dic 1925)` : meta.hist1931Name,
      adminEntity: isHejaz
        ? 'Sultanato del Nejd — Hejaz Conquistato de facto (Pre-Proclamazione 8 Gen 1926)'
        : 'Sultanato del Nejd e sue Dipendenze (NEJD_1921 · Pre-1926)',
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1926) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1926');
    const isAsir = fid === 'SA09' || fid === 'SA14';
    const note = isAsir
      ? "21 Ottobre 1926 (Trattato di La Mecca): l'Emirato idriside di 'Asir diviene un protettorato sotto tutela del Regno del Hejaz e Sultanato del Nejd."
      : "8 Gennaio 1926: Ibn Saud è proclamato Re del Hejaz nella Grande Moschea di La Mecca, creando il Regno del Hejaz e Sultanato del Nejd (pre-Re del Nejd 29 gen 1927, pre-Gedda 20 mag 1927, pre-«Arabia Saudita» 1932).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.hist1931Name,
      adminEntity: isAsir
        ? "Regno del Hejaz e Sultanato del Nejd — Protettorato dell'Asir (21 Ott 1926)"
        : "Regno del Hejaz e Sultanato del Nejd e sue Dipendenze (8 Gen 1926)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1927) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1927');
    const isAsir = fid === 'SA09' || fid === 'SA14';
    const note = isAsir
      ? "31 Dicembre 1927: l'Asir resta un PROTETTORATO del Regno del Hejaz e del Nejd (dal 1926; amministrazione diretta solo nel nov 1930)."
      : "29 Gennaio / 20 Maggio 1927 (Trattato di Gedda): Ibn Saud unifica i titoli nel Regno del Hejaz e del Nejd e ottiene dal Regno Unito il pieno riconoscimento formale d'indipendenza (pre-«Arabia Saudita» 1932).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.hist1931Name,
      adminEntity: isAsir
        ? "Regno del Hejaz e del Nejd — Protettorato dell'Asir (1926–1930)"
        : "Regno del Hejaz e del Nejd — Trattato di Gedda (20 Mag 1927)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1928) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1928');
    const isAsir = fid === 'SA09' || fid === 'SA14';
    const note = isAsir
      ? "31 Dicembre 1928 (anti-anacronismo): l'Asir resta un PROTETTORATO del Regno del Hejaz e del Nejd (amministrazione diretta saudita solo dal novembre 1930)."
      : "31 Dicembre 1928: Regno del Hejaz e del Nejd e sue Dipendenze (incursioni tribali Ikhwan ai confini; battaglia di Sabilla nel marzo 1929; «Arabia Saudita» solo dal 23 set 1932).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.hist1931Name,
      adminEntity: isAsir
        ? "Regno del Hejaz e del Nejd — Protettorato dell'Asir (Pre-Amm. Diretta Nov 1930)"
        : "Regno del Hejaz e del Nejd e sue Dipendenze (Pre-Sabilla Mar 1929)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1929) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1929');
    const isAsir = fid === 'SA09' || fid === 'SA14';
    const isSabilla = fid === 'SA01' || fid === 'SA05' || fid === 'SA06';
    const note = isAsir
      ? "31 Dicembre 1929 (anti-anacronismo): l'Asir resta ancora un PROTETTORATO del Regno del Hejaz e del Nejd (l'amministrazione diretta saudita scatterà solo nel novembre 1930!)."
      : isSabilla
      ? "29–30 Marzo 1929 (Battaglia di Sabilla): Ibn Saud sconfigge duramente le milizie ribelli wahhabite degli Ikhwan (ultime sacche verso il Kuwait fino al gen 1930)."
      : "31 Dicembre 1929: Regno del Hejaz e del Nejd e sue Dipendenze (pre-unificazione «Arabia Saudita» 23 set 1932).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.hist1931Name,
      adminEntity: isAsir
        ? "Regno del Hejaz e del Nejd — Protettorato dell'Asir (Pre-Amm. Diretta Nov 1930)"
        : "Regno del Hejaz e del Nejd e sue Dipendenze (Pre-1932)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1930) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1930');
    const isAsir = fid === 'SA09' || fid === 'SA14';
    const isHail = fid === 'SA06';
    const note = isAsir
      ? "31 Dicembre 1930: dipendenza dell'Asir passata sotto amministrazione diretta del Regno del Hejaz e del Nejd nel novembre 1930 (pre-unificazione «Arabia Saudita» 23 set 1932)."
      : isHail
      ? "31 Dicembre 1930: regione di Ha'il (Nejd settentrionale) stabilizzata dopo la sconfitta definitiva della rivolta degli Ikhwan (gennaio 1930)."
      : "31 Dicembre 1930: Regno del Hejaz e del Nejd e sue Dipendenze (Re Abdulaziz Ibn Saud; denominazione «Arabia Saudita» solo dal 23 settembre 1932).";
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.hist1931Name,
      adminEntity: isAsir
        ? "Regno del Hejaz e del Nejd — Dipendenza dell'Asir (Amm. Diretta Nov 1930)"
        : "Regno del Hejaz e del Nejd e sue Dipendenze (Pre-1932)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1931) {
    if (fid === 'SA10') return resolveNajranAutonomous(base, '31 Dicembre 1931');
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.hist1931Name,
      adminEntity: meta.hist1931Admin,
      note: meta.hist1931Note,
      historicalContext: meta.hist1931Note,
    };
  }

  if (step === STEP_DIC_1932) {
    let note = `23 Settembre 1932: Ibn Saud unifica Hejaz e Nejd nel Regno dell'Arabia Saudita (${meta.region1932Name}; bandiera SAU_1932 con banda bianca all'asta).`;
    if (fid === 'SA09' || fid === 'SA14') {
      note = "Novembre–Dicembre 1932: breve rivolta al-Idrisi nell'Asir/Jizan repressa dalle forze saudite; i capi ribelli riparano nello Yemen mutawakkilita dell'Imam Yahya.";
    } else if (fid === 'SA10') {
      note = "Aprile–Dicembre 1932: le forze saudite di Khalid ibn Lu'ayy respingono il distaccamento yemenita dall'oasi di Najran; frontiera ancora non demarcata (nuova occupazione yemenita nel nov 1933).";
    }
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.region1932Name,
      adminEntity: "Regno dell'Arabia Saudita (Unificazione 23 Set 1932 · Ibn Saud)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1933) {
    if (fid === 'SA10') {
      const note =
        "Novembre 1933: le truppe del Regno Mutawakkilita dello Yemen (Imam Yahya) occupano nuovamente l'oasi contesa di Najran, innescando la crisi che sfocerà nella Guerra Saudita–Yemenita (mar–mag 1934).";
      return {
        ...base,
        o: 'YEM',
        fac: 'Neutrale',
        name: 'Najran (Occupazione Yemenita · Nov 1933 — Contesa con Arabia Saudita)',
        adminEntity: 'Regno Mutawakkilita dello Yemen — Occupazione di Najran (Contesa Saudita)',
        note,
        historicalContext: note,
      };
    }
    const note = `31 Dicembre 1933: Regno dell'Arabia Saudita (${meta.region1932Name}; concessione petrolifera CASOC firmata il 29 mag 1933). Tensioni di frontiera a sud su Najran/Asir con lo Yemen.`;
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.region1932Name,
      adminEntity: "Regno dell'Arabia Saudita (Ibn Saud · Pre-Guerra con Yemen 1934)",
      note,
      historicalContext: note,
    };
  }

  if (step === STEP_DIC_1934) {
    const note =
      fid === 'SA09' || fid === 'SA10' || fid === 'SA14'
        ? "20 Maggio 1934 (Trattato di Ta'if): dopo la rapida campagna saudita nella Tihama, lo Yemen riconosce definitivamente la sovranità del Regno dell'Arabia Saudita su 'Asir, Jizan e Najran."
        : `31 Dicembre 1934: Regno dell'Arabia Saudita (${meta.region1932Name}) consolidato dopo il Trattato di Ta'if del 20 maggio 1934.`;
    return {
      ...base,
      o: 'SAU',
      fac: 'Neutrale',
      name: meta.region1932Name,
      adminEntity: "Regno dell'Arabia Saudita (Ibn Saud · Trattato di Ta'if 20 Mag 1934)",
      note,
      historicalContext: note,
    };
  }

  // Steps 1935–1999: sovranità saudita continua con note storiche contestuali
  let name = meta.name;
  let note = meta.modernNote;
  if (fid === 'SA04' && (step === 2 || step === 79 || step === 3 || step === 4 || step === 5)) {
    note = '3 Marzo 1938: scoperta del petrolio al pozzo Dammam n. 7 (Dhahran, Ash Sharqiyah) da parte di CASOC/ARAMCO.';
  } else if (step === 41) {
    name = `${meta.name} — Regno di Re Faysal (Nov 1964)`;
    note = '2 Novembre 1964: ascesa al trono del Regno dell’Arabia Saudita di Re Faysal ibn Abd al-Aziz dopo la deposizione di Re Sa’ud.';
  } else if ((fid === 'SA04' || fid === 'SA08') && step === 67) {
    note = 'Agosto–Dicembre 1990 (Operazione Desert Shield): schieramento della Coalizione internazionale in difesa della frontiera orientale e settentrionale saudita dopo l’invasione irachena del Kuwait.';
  } else if (fid === 'SA04' && step === 68) {
    note = 'Gennaio–Febbraio 1991 (Guerra del Golfo): battaglia di Khafji (29 gen – 1° feb) e base avanzata della Coalizione nella Provincia Orientale.';
  }

  return {
    ...base,
    o: 'SAU',
    name,
    adminEntity: base.adminEntity || "Regno dell'Arabia Saudita",
    note,
  };
}
