/**
 * Partizione topologica watertight di Manciukuò (14 province storiche 1934–1945),
 * Mengjiang (Chahar + Suiyuan centrale + Kalgan/Chanan + Datong/Jinbei) e
 * Mongolia Interna Occidentale (Alxa/Ejin/Hetao — sempre Repubblica di Cina).
 *
 * Geometrie costruite con Shapely a partire dai reali confini distrettuali ADM2
 * cinesi (geoBoundaries CHN ADM2) clippati in modo watertight al perimetro
 * dell'unione delle 8 province originali (scarto d'area ~1e-12, overlap ~2e-15).
 */

import { ResolvedTerritory } from '../types';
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

export const MAN_MEJ_SPLIT_PARENTS: Record<string, string> = {
  // 9 nuove province del Manciukuò (completano la mappa canonica a 14 province)
  CHN_MAN_HEIHO: 'CHN_HEILONGJIANG',
  CHN_MAN_LUNGKIANG: 'CHN_HEILONGJIANG',
  CHN_MAN_SZANKIANG: 'CHN_HEILONGJIANG',
  CHN_MAN_HSINGAN_EAST: 'CHN_MANCHUKUO_XINGAN_NORTH',
  CHN_MAN_HSINGAN_WEST: 'CHN_MANCHUKUO_XINGAN_SOUTH',
  CHN_MAN_CHIENTAO: 'CHN_JILIN',
  CHN_MAN_ANTUNG: 'CHN_LIAONING',
  CHN_MAN_CHINCHOW: 'CHN_LIAONING',
  CHN_MAN_JEHOL: 'CHN_MANCHUKUO_XINGAN_SOUTH',
  // 3 nuove entità sovrane per i confini esatti del Mengjiang (1936–1945)
  CHN_MEJ_CHAHAR_SOUTH: 'CHN_HEBEI',
  CHN_MEJ_SHANXI_NORTH: 'CHN_SHANXI',
  CHN_INNER_MONGOLIA_WEST: 'CHN_INNER_MONGOLIA',
  // Consiglio Autonomo Anticomunista dell'Hebei Orientale (25 Nov 1935 – 1° Feb 1938)
  CHN_EAST_HEBEI: 'CHN_HEBEI',
};

const MAN_NEW_PROVINCE_META: Record<
  string,
  {
    name: string;
    adminEntity: string;
    note: string;
    post1945Label: string;
    post1955Label?: string;
    dec1946Owner?: 'CHI' | 'CCP_CHI';
    dec1946Note?: string;
  }
> = {
  CHN_MAN_HEIHO: {
    name: 'Damanzhoudiguo — Heiho Sheng (Heihe / Amur)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Heiho (Capitale Heihe)',
    note: 'Provincia settentrionale del Manciukuò lungo il fiume Amur di fronte a Blagoveščensk (URSS); zona frontaliera altamente militarizzata dall’Armata del Kwantung (1934–1945).',
    post1945Label: 'Heilongjiang Settentrionale (Heihe / Da Hinggan Ling)',
  },
  CHN_MAN_LUNGKIANG: {
    name: 'Damanzhoudiguo — Lungkiang Sheng (Qiqihar)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Lungkiang (Capitale Qiqihar / Tsitsihar)',
    note: 'Storica provincia occidentale lungo il fiume Nen con capitale Qiqihar (Tsitsihar), snodo ferroviario strategico verso il Grande Khingan e il fiume Amur.',
    post1945Label: 'Heilongjiang Occidentale / Qiqihar (Longjiang)',
  },
  CHN_MAN_SZANKIANG: {
    name: 'Damanzhoudiguo — Szankiang Sheng (Jiamusi / Sanjiang)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Szankiang (Capitale Jiamusi)',
    note: 'Provincia nord-orientale (“Tre Fiumi”: Amur, Songhua e Ussuri) con capoluogo Jiamusi, frontiera fluviale diretta con il Krai di Chabarovsk sovietico.',
    post1945Label: 'Heilongjiang Orientale (Jiamusi / Sanjiang)',
  },
  CHN_MAN_HSINGAN_EAST: {
    name: "Damanzhoudiguo — Dongxing'an Sheng (East Hsingan · Zalantun)",
    adminEntity: "Impero del Grande Manciukuò — Provincia dell'Hsingan Orientale (Zalantun)",
    note: "Una delle quattro province mongole autonome dell'Hsingan istituite dal Manciukuò sul versante orientale dei monti Grande Khingan (capoluogo Zalantun / Buteha).",
    post1945Label: 'Hulunbuir Orientale / Zalantun (Nei Mongol)',
  },
  CHN_MAN_HSINGAN_WEST: {
    name: "Damanzhoudiguo — Xixing'an Sheng (West Hsingan · Linxi / Bairin)",
    adminEntity: "Impero del Grande Manciukuò — Provincia dell'Hsingan Occidentale (Linxi / Kailu)",
    note: "Provincia mongola occidentale del Manciukuò tra il fiume Xar Moron e i monti Grande Khingan (Bairin, Linxi, Hexigten, Ar Horqin), affacciata direttamente sul Mengjiang.",
    post1945Label: 'Chifeng Settentrionale / Linxi & Bairin (Nei Mongol)',
  },
  CHN_MAN_CHIENTAO: {
    name: 'Damanzhoudiguo — Chientao Sheng (Jiandao · Yanji)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Chientao (Capitale Yanji)',
    note: 'Provincia di confine lungo il fiume Tumen a contatto diretto con la Corea giapponese (Chōsen) e il Primorje sovietico, a forte presenza etnica coreana (oggi Yanbian).',
    post1945Label: 'Yanbian / Jiandao (Jilin Orientale · Yanji)',
    dec1946Owner: 'CCP_CHI',
    dec1946Note: "31 Dicembre 1946: la prefettura di Yanbian (ex Chientao) è una delle principali basi consolidate dal PCC (Lin Biao) nella Manciuria orientale.",
  },
  CHN_MAN_ANTUNG: {
    name: 'Damanzhoudiguo — Antung Sheng (Dandong / Yalu)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Antung (Capitale Antung / Dandong)',
    note: 'Provincia sud-orientale lungo il fiume Yalu di fronte alla Corea giapponese; comprende Dandong, Kuandian, Fengcheng e il corridoio alpino di Tonghua (dal 1937 in parte Tunghua Sheng).',
    post1945Label: 'Liaoning Sud-Orientale / Dandong & Tonghua',
    dec1946Owner: 'CHI',
    dec1946Note: "31 Dicembre 1946: dopo l'offensiva autunnale del KMT nel Liaodong orientale, Dandong (Andong) e gran parte dell'area costiera dello Yalu passano sotto controllo nazionalista.",
  },
  CHN_MAN_CHINCHOW: {
    name: 'Damanzhoudiguo — Chinchow Sheng (Jinzhou / Liaoxi)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Chinchow (Capitale Jinzhou)',
    note: 'Corridoio strategico di Liaoxi lungo il Golfo di Bohai (Jinzhou, Chaoyang, Fuxin, Suizhong), collegato alla Cina settentrionale attraverso il passo costiero della Grande Muraglia a Shanhaiguan.',
    post1945Label: 'Liaoxi / Jinzhou & Fuxin (Liaoning Occidentale)',
    dec1946Owner: 'CHI',
    dec1946Note: "31 Dicembre 1946: il corridoio ferroviario di Liaoxi (Jinzhou–Shanhaiguan) è il principale asse logistico del Kuomintang verso la Manciuria meridionale.",
  },
  CHN_MAN_JEHOL: {
    name: 'Damanzhoudiguo — Rehe Sheng / Jehol (Chengde & Chifeng)',
    adminEntity: 'Impero del Grande Manciukuò — Provincia di Jehol (Capitale Chengde)',
    note: 'Storica provincia montuosa di Rehe (Jehol) a nord della Grande Muraglia (Chengde, Pingquan, Fengning, Weichang, Chifeng), conquistata dall’Armata del Kwantung nel febbraio–marzo 1933 e annessa al Manciukuò (1933–1945).',
    post1945Label: 'Rehe / Chengde & Chifeng (Hebei Nord / Nei Mongol)',
    post1955Label: 'Chengde & Chifeng (Hebei Nord / Nei Mongol)',
    dec1946Owner: 'CHI',
    dec1946Note: "31 Dicembre 1946: dopo la riconquista nazionalista di Chengde (agosto 1946), la parte meridionale del Rehe/Jehol è controllata dal Kuomintang.",
  },
};

function is1936Step(step: number): boolean {
  return step === STEP_DIC_1932 || step === STEP_DIC_1933 || step === STEP_DIC_1934 || step === STEP_DIC_1935 || step === 0 || step === STEP_DIC_1936;
}

function isWar1937to1945Step(step: number): boolean {
  return (
    (step >= 1 && step <= 17) ||
    step === STEP_DIC_1937 ||
    step === STEP_DIC_1938 ||
    step === STEP_DIC_1939 ||
    step === STEP_DIC_1940 ||
    step === STEP_DIC_1942 ||
    step === STEP_DIC_1943
  );
}

function isSovietManchuriaStep(step: number): boolean {
  return step === 18 || step === STEP_DIC_1945;
}

export function refineManMejSplitTimeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  // 0zzz. Scenario DIC 1906 (Step 122): TUTTE le split Manciuria/Mongolia Int. = QING (Guangxu & Cixi vivi · Editto costituzionale 1° Set 1906 · Yuan Shikai Viceré Zhili · QING_1889)
  if (step === STEP_DIC_1906) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1906: Impero Qing 100% intatto (Manciuria & Mongolia Interna · Guangxu & Cixi entrambi ancora vivi! · Editto preparatorio costituzionale 1° set 1906 · QING_1889).';
      return { ...parentRes, o: 'QING', fac: 'Neutrale', adminEntity: 'Impero Qing — Guangxu & Cixi Vivi / Yuan Shikai Viceré Zhili (QING_1889)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0zz. Scenario DIC 1907 (Step 121): TUTTE le split Manciuria/Mongolia Int. = QING (Guangxu & Cixi entrambi ancora vivi! · Yuan Shikai richiamato Set 1907 · QING_1889)
  if (step === STEP_DIC_1907) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1907: Impero Qing 100% intatto (Manciuria & Mongolia Interna · Guangxu & Cixi entrambi ancora vivi! · Yuan Shikai richiamato al Gran Consiglio · QING_1889).';
      return { ...parentRes, o: 'QING', fac: 'Neutrale', adminEntity: 'Impero Qing — Guangxu & Cixi Vivi / Yuan Shikai (QING_1889)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0z. Scenario DIC 1908 (Step 120): TUTTE le split Manciuria/Mongolia Int. = QING (Impero Qing intatto · Puyi 2 Dic 1908 / Reggente Principe Chun · Yuan Shikai ANCORA in carica fino al 2 Gen 1909! · QING_1889)
  if (step === STEP_DIC_1908) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1908: Impero Qing 100% intatto (Manciuria & Mongolia Interna · Imp. Puyi asceso 2 dic / Reggente Principe Chun · Yuan Shikai ANCORA in carica fino al 2 gen 1909! · QING_1889).';
      return { ...parentRes, o: 'QING', fac: 'Neutrale', adminEntity: 'Impero Qing — Puyi / Reggente Principe Chun · Yuan Shikai in carica (QING_1889)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0y. Scenario DIC 1909 (Step 119): TUTTE le split Manciuria/Mongolia Int. = QING (Impero Qing intatto · Puyi / Reggente Principe Chun · QING_1889)
  if (step === STEP_DIC_1909) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1909: Impero Qing 100% intatto (Manciuria & Mongolia Interna · Imp. Puyi / Reggente Principe Chun · Yuan Shikai destituito gen 1909 · QING_1889).';
      return { ...parentRes, o: 'QING', fac: 'Neutrale', adminEntity: 'Impero Qing — Puyi / Reggente Principe Chun (QING_1889)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0x. Scenario DIC 1910 (Step 118): TUTTE le split Manciuria/Mongolia Int. = QING (Impero Qing intatto · Puyi / Reggente Principe Chun · QING_1889)
  if (step === STEP_DIC_1910) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1910: Impero Qing 100% intatto (Manciuria & Mongolia Interna · Imp. Puyi / Reggente Principe Chun · Yuan Shikai a riposo · QING_1889).';
      return { ...parentRes, o: 'QING', fac: 'Neutrale', adminEntity: 'Impero Qing — Puyi / Reggente Principe Chun (QING_1889)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0w. Scenario DIC 1911 (Step 117): TUTTE le split Manciuria/Mongolia Int. = QING (Impero Qing, drago giallo QING_1889)
  if (step === STEP_DIC_1911) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1911: Impero Qing (Manciuria & Mongolia Interna fedeli a Pechino · Imp. Puyi / PM Yuan Shikai · QING_1889).';
      return { ...parentRes, o: 'QING', fac: 'Neutrale', adminEntity: 'Impero Qing — Puyi / Yuan Shikai (QING_1889)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0v. Scenario DIC 1912 (Step 116): TUTTE le split = BEIYANG (Repubblica di Cina, 5 colori BEIYANG_1912)
  if (step === STEP_DIC_1912) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1912: Repubblica di Cina neutrale (Yuan Shikai Pres. provvisorio · abdicazione Puyi 12 feb · 5 colori BEIYANG_1912).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Provvisorio (BEIYANG_1912)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0u. Scenario DIC 1913 (Step 115): TUTTE le split = BEIYANG (Repubblica di Cina, 5 colori BEIYANG_1912)
  if (step === STEP_DIC_1913) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1913: Repubblica di Cina neutrale (Pres. Yuan Shikai · 5 colori BEIYANG_1912).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Pres. (BEIYANG_1912)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0t. Scenario GIU 1914 (Step 114): TUTTE le split = BEIYANG (Repubblica di Cina, 5 colori BEIYANG_1912)
  if (step === STEP_GIU_1914) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '28 Giugno 1914: Repubblica di Cina neutrale (Pres. Yuan Shikai · 5 colori BEIYANG_1912).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Pres. (BEIYANG_1912)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0s. Scenario DIC 1914 (Step 113): TUTTE le split = BEIYANG (Repubblica di Cina, 5 colori BEIYANG_1912, NO Ventuno Richieste!)
  if (step === STEP_DIC_1914) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1914: Repubblica di Cina neutrale (Pres. Yuan Shikai · 5 colori BEIYANG_1912 · NO Ventuno Richieste fino al 18 gen 1915!).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Pres. (BEIYANG_1912)', note, historicalContext: note };
    }
    return parentRes;
  }
  // 0r. Scenario MAG 1915 (Step 112): TUTTE le split = BEIYANG (Repubblica di Cina, 5 colori BEIYANG_1912, Ventuno Richieste 25 mag!)
  if (step === STEP_MAG_1915) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Maggio 1915: Repubblica di Cina (Pres. Yuan Shikai · 5 colori BEIYANG_1912 · trattati Ventuno Richieste 25 mag 1915).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Pres. (BEIYANG_1912)', note, historicalContext: note };
    }
  }
  // 0q. Scenario DIC 1915 (Step 111): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (Impero di Cina — Transizione Hongxian!)
  if (step === STEP_DIC_1915) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1915: Yuan Shikai ha proclamato l’Impero di Cina (12 dic 1915, era Hongxian dal 1° gen 1916 · EMP_CHINA_1915); Cina neutrale.';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Impero di Cina — Yuan Shikai (EMP_CHINA_1915)', note, historicalContext: note };
    }
  }
  // 0p. Scenario AGO 1916 (Step 110): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (Neutrale, 5 colori ripristinati!)
  if (step === STEP_AGO_1916) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Agosto 1916: Cina sotto Governo Beiyang (Li Yuanhong Pres. / Duan Qirui PM dopo la morte di Yuan Shikai 6 giu) — bandiera a 5 colori ripristinata, neutrale.';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang (Neutrale · BEIYANG_1912)', note, historicalContext: note };
    }
  }
  // 0o. Scenario DIC 1916 (Step 109): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (Neutrale, NO rottura dipl.!)
  if (step === STEP_DIC_1916) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1916: Cina sotto Governo Beiyang (Li Yuanhong Pres. / Duan Qirui PM) — ancora pienamente neutrale (NO rottura dipl. fino al 14 mar 1917!).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang (Neutrale · BEIYANG_1912)', note, historicalContext: note };
    }
  }
  // 0n. Scenario APR 1917 (Step 108): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (Neutrale, rottura dipl. 14 mar!)
  if (step === STEP_APR_1917) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '30 Aprile 1917: Cina sotto Governo Beiyang (Li Yuanhong Pres. / Duan Qirui PM) — rottura dipl. con GER 14 mar, neutrale fino al 14 ago 1917.';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang (Rottura Dipl. 14 Mar · BEIYANG_1912)', note, historicalContext: note };
    }
  }
  // 0m. Scenario DIC 1917 (Step 107): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (Alleati dal 14 ago 1917!)
  if (step === STEP_DIC_1917) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1917: Cina sotto Governo Beiyang (Feng Guozhang Pres. f.f. / Duan Qirui PM) in guerra contro Germania e Austria-Ungheria dal 14 agosto 1917.';
      return { ...parentRes, o: 'BEIYANG', fac: 'Alleati', adminEntity: 'Repubblica di Cina — Governo Beiyang (Alleati · BEIYANG_1912)', note, historicalContext: note };
    }
  }
  // 0l. Scenario MAR 1918 (Step 106): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_MAR_1918) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Marzo 1918: Cina sotto Governo Beiyang (Feng Guozhang Pres. / Duan Qirui PM dal 23 Mar) e cricche militari regionali.';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0k. Scenario LUG 1918 (Step 105): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_LUG_1918) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Luglio 1918: Cina sotto Governo Beiyang (Feng Guozhang / Duan Qirui) e cricche militari regionali.';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0j. Scenario OTT 1918 (Step 104): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_OTT_1918) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Ottobre 1918: Cina sotto Governo Beiyang / cricche militari regionali (Manciuria Fengtian di Zhang Zuolin).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0i. Scenario DIC 1918 (Step 103): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1918) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1918: Cina sotto Governo Beiyang / cricche militari regionali (Manciuria Fengtian di Zhang Zuolin).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0h. Scenario DIC 1919 (Step 102): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1919) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1919: Cina sotto Governo Beiyang / cricche militari regionali (Manciuria Fengtian di Zhang Zuolin).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0g. Scenario DIC 1920 (Step 101): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1920) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1920: Cina frammentata dopo la Guerra Zhili–Anhui (lug 1920) tra Governo Beiyang (Zhili) e Zhang Zuolin in Manciuria (Fengtian).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0f. Scenario DIC 1921 (Step 100): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1921) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note = '31 Dicembre 1921: Cina frammentata tra Governo Beiyang (Zhili) e Zhang Zuolin in Manciuria (Fengtian). Pre-1ª Guerra Zhili–Fengtian (1922).';
      return { ...parentRes, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang / Fengtian (BEIYANG_1912)', note, historicalContext: note };
    }
  }

  // 0e. Scenario DIC 1922 (Step 99): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1922) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        '31 Dicembre 1922: Cina frammentata dopo la 1ª Guerra Zhili–Fengtian (apr–giu 1922) tra Governo Beiyang / Cricca Zhili (Pres. Li Yuanhong) e Zhang Zuolin in Manciuria (Fengtian). Bandiera a cinque colori BEIYANG_1912.';
      return {
        ...parentRes,
        o: 'BEIYANG',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Governo Beiyang / Warlords (5 Colori BEIYANG_1912)',
        note,
        historicalContext: note,
      };
    }
  }

  // 0d. Scenario DIC 1923 (Step 98): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1923) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        '31 Dicembre 1923: Cina frammentata tra Governo Beiyang / Cricca Zhili (Pres. Cao Kun ott 1923) e Zhang Zuolin in Manciuria (Fengtian). Bandiera a cinque colori BEIYANG_1912.';
      return {
        ...parentRes,
        o: 'BEIYANG',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Governo Beiyang / Warlords (5 Colori BEIYANG_1912)',
        note,
        historicalContext: note,
      };
    }
  }

  // 0c. Scenario DIC 1924 (Step 97): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori)
  if (step === STEP_DIC_1924) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        '31 Dicembre 1924: Cina frammentata tra Beiyang (Duan Qirui), Feng Yuxiang (Guominjun) e Zhang Zuolin (Fengtian · Accordo Mukden 20 set 1924). Bandiera a cinque colori BEIYANG_1912.';
      return {
        ...parentRes,
        o: 'BEIYANG',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Governo Beiyang / Warlords (5 Colori BEIYANG_1912)',
        note,
        historicalContext: note,
      };
    }
  }

  // 0b. Scenario DIC 1925 (Step 96): TUTTE le split Manciuria/Rehe/Hebei/Shanxi/Alxa-Hetao = BEIYANG (5 colori · pre-Spedizione del Nord!)
  if (step === STEP_DIC_1925) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        fidUpper === 'CHN_INNER_MONGOLIA_WEST'
          ? '31 Dicembre 1925: Alxa, Ejin e Suiyuan occidentale sotto il Guominjun di Feng Yuxiang (5 colori BEIYANG_1912; si allineerà al KMT solo nel settembre 1926).'
          : '31 Dicembre 1925: territorio sotto bandiera a cinque colori (Governo Beiyang / Zhang Zuolin / Yan Xishan; ZERO Spedizione del Nord, ZERO Manciukuò).';
      return {
        ...parentRes,
        o: 'BEIYANG',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Governo Beiyang / Warlords (5 Colori BEIYANG_1912)',
        note,
        historicalContext: note,
      };
    }
  }

  // 0a. Scenario DIC 1926 (Step 95): Manciuria/Rehe/Hebei Or./Chahar Sud/Shanxi Nord (Yan Xishan) = BEIYANG (5 colori),
  //     solo CHN_INNER_MONGOLIA_WEST (Guominjun / Feng Yuxiang) = CHI!
  if (step === STEP_DIC_1926) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      if (fidUpper === 'CHN_INNER_MONGOLIA_WEST') {
        const note =
          'Settembre 1926: Alxa, Ejin e Suiyuan occidentale (Hetao) sotto la sfera del Guominjun di Feng Yuxiang, allineato nominalmente al Governo Nazionale KMT.';
        return {
          ...parentRes,
          o: 'CHI',
          fac: 'Neutrale',
          adminEntity: 'Repubblica di Cina — Governo Nazionale KMT (Guominjun · Feng Yuxiang)',
          note,
          historicalContext: note,
        };
      }
      const note =
        fidUpper === 'CHN_MEJ_SHANXI_NORTH'
          ? '31 Dicembre 1926: Shanxi settentrionale retto autonomamente da Yan Xishan sotto bandiera a cinque colori BEIYANG_1912 (si allineerà al KMT solo nel 1927).'
          : '31 Dicembre 1926 (anti-anacronismo critico): territorio del Governo Beiyang di Zhang Zuolin (Pechino) sotto bandiera a cinque colori BEIYANG_1912 (ZERO Manciukuò!).';
      return {
        ...parentRes,
        o: 'BEIYANG',
        fac: 'Neutrale',
        adminEntity:
          fidUpper === 'CHN_MEJ_SHANXI_NORTH'
            ? 'Shanxi — Governatore Yan Xishan (Autonomo · 5 Colori BEIYANG_1912)'
            : 'Repubblica di Cina — Governo Beiyang (Zhang Zuolin · 5 Colori BEIYANG_1912)',
        note,
        historicalContext: note,
      };
    }
  }

  // 0. Scenario DIC 1927 (Step 94): Manciuria/Rehe/Hebei Or./Chahar Sud = BEIYANG (5 colori), Shanxi Nord = CHI (Yan Xishan)!
  if (step === STEP_DIC_1927) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      if (fidUpper === 'CHN_MEJ_SHANXI_NORTH' || fidUpper === 'CHN_INNER_MONGOLIA_WEST') {
        const note = fidUpper === 'CHN_MEJ_SHANXI_NORTH'
          ? '31 Dicembre 1927: Shanxi settentrionale controllato da Yan Xishan, allineato nel 1927 al Governo Nazionale KMT di Nanchino.'
          : '31 Dicembre 1927: Alxa, Ejin e Suiyuan occidentale (Hetao) sotto la sfera di Feng Yuxiang / Ma clan, allineati nel 1927 al Governo Nazionale KMT di Nanchino.';
        return {
          ...parentRes,
          o: 'CHI',
          fac: 'Neutrale',
          adminEntity: fidUpper === 'CHN_MEJ_SHANXI_NORTH'
            ? 'Repubblica di Cina — Governo Nazionale KMT (Yan Xishan · Shanxi)'
            : 'Repubblica di Cina — Governo Nazionale KMT (Feng Yuxiang / Ma · Alxa–Hetao)',
          note,
          historicalContext: note,
        };
      }
      const note =
        '31 Dicembre 1927 (anti-anacronismo critico): territorio del Governo Beiyang di Zhang Zuolin (Pechino) sotto bandiera a cinque colori BEIYANG_1912 (sostituzione della bandiera solo il 29 dic 1928; ZERO Manciukuò!).';
      return {
        ...parentRes,
        o: 'BEIYANG',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Governo Beiyang (Zhang Zuolin · 5 Colori BEIYANG_1912)',
        note,
        historicalContext: note,
      };
    }
  }
  // 0b. Scenario DIC 1928 (Step 93), DIC 1929 (Step 92) & DIC 1930 (Step 91): TUTTA la Manciuria, l'Hebei Orientale e il Mengjiang sono 100% Repubblica di Cina!
  if (step === STEP_DIC_1928) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        '29 Dicembre 1928 (Sostituzione della Bandiera nel Nord-Est): Zhang Xueliang allinea la Manciuria al Governo Nazionale di Nanchino (KMT). Territorio al 100% sotto sovranità della Repubblica di Cina (ZERO Manciukuò, ZERO occupazione JAP sulla terraferma eccetto Kwantung!).';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Adesione del Nord-Est (Zhang Xueliang · 29 Dic 1928)',
        note,
        historicalContext: note,
      };
    }
  }
  if (step === STEP_DIC_1929) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        '22 Dicembre 1929 (Protocollo di Chabarovsk): chiuso il conflitto sino-sovietico sulla Ferrovia Orientale Cinese (CER). Territorio al 100% sotto sovranità della Repubblica di Cina (pre-Mukden 18 set 1931 e pre-Manciukuò 1° mar 1932)!';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Province Nord-Orientali (Protocollo di Chabarovsk 22 Dic 1929)',
        note,
        historicalContext: note,
      };
    }
  }
  if (step === STEP_DIC_1930) {
    if (MAN_MEJ_SPLIT_PARENTS[fidUpper]) {
      const note =
        '31 Dicembre 1930 (anti-anacronismo critico): territorio al 100% sotto sovranità della Repubblica di Cina! Nessun Manciukuò (1° mar 1932), nessuna occupazione giapponese sulla terraferma (Mukden 18 set 1931), nessun Hebei Orientale (1935) e nessun Mengjiang (1936).';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Neutrale',
        adminEntity: 'Repubblica di Cina — Province Settentrionali e Nord-Orientali (Pre-Mukden 1931)',
        note,
        historicalContext: note,
      };
    }
  }

  // 1. 9 nuove province del Manciukuò (1936–1945 -> MAN; Set/Dic 1945 -> SOV; Dic 1946+ -> padre o delta 1946)
  const manMeta = MAN_NEW_PROVINCE_META[fidUpper];
  if (manMeta) {
    if (step === STEP_DIC_1931) {
      if (fidUpper === 'CHN_MAN_LUNGKIANG' || fidUpper === 'CHN_MAN_ANTUNG' || fidUpper === 'CHN_MAN_CHIENTAO') {
        const note =
          '18 Settembre – 31 Dicembre 1931 (Incidente di Mukden / Fiume Nonni): occupazione militare diretta dell’Armata del Kwantung giapponese (Qiqihar 19 nov). Anti-anacronismo critico: lo Stato fantoccio del Manciukuò NON esiste ancora (nascerà solo il 1° mar 1932)!';
        return {
          ...parentRes,
          o: 'JAP',
          fac: 'Asse',
          name:
            fidUpper === 'CHN_MAN_LUNGKIANG'
              ? 'Lungkiang / Qiqihar (Occupazione Giapponese · 19 Nov 1931)'
              : fidUpper === 'CHN_MAN_CHIENTAO'
              ? 'Chientao / Jiandao (Occupazione Giapponese · 1931)'
              : 'Antung / Andong (Occupazione Giapponese · 1931)',
          adminEntity: 'Impero del Giappone — Occupazione Militare della Manciuria (Armata del Kwantung · NO Manciukuò)',
          note,
          historicalContext: note,
        };
      }
      const isJinzhou = fidUpper === 'CHN_MAN_CHINCHOW';
      const isRehe = fidUpper === 'CHN_MAN_JEHOL' || fidUpper === 'CHN_MAN_HSINGAN_WEST';
      const note = isJinzhou
        ? '31 Dicembre 1931 (anti-anacronismo critico): la piazzaforte strategica di Jinzhou è ANCORA presidiata dalla Repubblica di Cina sotto attacco giapponese (cadrà il 3 gennaio 1932, tre giorni dopo!).'
        : isRehe
        ? '31 Dicembre 1931 (anti-anacronismo critico): Rehe / Jehol resta interamente sotto controllo della Repubblica di Cina (invasa solo nel 1933!).'
        : '31 Dicembre 1931: territorio nord-orientale ANCORA sotto sovranità cinese (Harbin cade il 5 feb 1932; nessun Manciukuò fino al 1° mar 1932).';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Neutrale',
        name: isJinzhou
          ? 'Jinzhou / Chinchow (Repubblica di Cina — Cade il 3 Gen 1932!)'
          : isRehe
          ? fidUpper === 'CHN_MAN_JEHOL'
            ? 'Rehe / Jehol (Repubblica di Cina — Pre-Op. Nekka 1933)'
            : 'Chifeng Nord / Hsingan Occ. (Repubblica di Cina — Pre-1933)'
          : `${manMeta.post1945Label} (Repubblica di Cina — Pre-1932)`,
        adminEntity: 'Repubblica di Cina — Presidio Nord-Orientale (Pre-Caduta 1932/1933)',
        note,
        historicalContext: note,
      };
    }
    if (step === STEP_DIC_1932 && (fidUpper === 'CHN_MAN_JEHOL' || fidUpper === 'CHN_MAN_HSINGAN_WEST')) {
      const note =
        '31 Dicembre 1932 (anti-anacronismo critico): Rehe / Jehol resta ancora sotto la Repubblica di Cina prima dell’Operazione Nekka giapponese (gennaio–marzo 1933).';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Neutrale',
        name: fidUpper === 'CHN_MAN_JEHOL' ? 'Rehe / Jehol (Repubblica di Cina — Pre-Op. Nekka 1933)' : 'Chifeng Nord / Hsingan Occ. (Repubblica di Cina — Pre-1933)',
        adminEntity: 'Repubblica di Cina — Provincia di Rehe / Jehol (KMT / Tang Yulin)',
        note,
        historicalContext: note,
      };
    }
    if (is1936Step(step) || isWar1937to1945Step(step)) {
      return {
        ...parentRes,
        o: 'MAN',
        fac: 'Fantoccio',
        name: manMeta.name,
        adminEntity: manMeta.adminEntity,
        note: manMeta.note,
        historicalContext: manMeta.note,
      };
    }
    if (isSovietManchuriaStep(step)) {
      return {
        ...parentRes,
        o: 'SOV',
        fac: 'Comintern',
        name: `${manMeta.post1945Label} (Occupazione Sovietica della Manciuria)`,
        adminEntity: "URSS — Armata Rossa · Comando dell'Estremo Oriente (Tempesta d'Agosto 1945)",
        note: "Agosto–Dicembre 1945: crollo dell'Impero del Manciukuò; la regione è ancora presidiata dall'Armata Rossa sovietica fino all'evacuazione della primavera 1946.",
        historicalContext: "Agosto–Dicembre 1945: amministrazione militare sovietica transitoria post-Manciukuò.",
      };
    }
    if (step === STEP_DIC_1946 && manMeta.dec1946Owner) {
      return {
        ...parentRes,
        o: manMeta.dec1946Owner,
        fac: manMeta.dec1946Owner === 'CCP_CHI' ? 'Comintern' : 'Alleati',
        name: manMeta.post1945Label,
        adminEntity:
          manMeta.dec1946Owner === 'CCP_CHI'
            ? 'Partito Comunista Cinese (PCC — Manciuria Orientale 1946)'
            : 'Repubblica di Cina (KMT — Manciuria Meridionale / Rehe 1946)',
        note: manMeta.dec1946Note || parentRes.note,
        historicalContext: manMeta.dec1946Note || parentRes.note,
      };
    }
    // Correzioni storiche Guerra Civile Cinese 1947–1948 (Campagna Estiva 1947 & Campagna di Liaoshen 1948)
    if (fidUpper === 'CHN_MAN_ANTUNG' && step === 19) {
      const n = 'Giugno 1947 (Offensiva Estiva di Lin Biao): l’Esercito Popolare di Liberazione conquista Andong / Dandong (10 giugno 1947), consolidando la frontiera orientale sul fiume Yalu.';
      return {
        ...parentRes,
        o: 'CCP_CHI',
        fac: 'Comintern',
        name: manMeta.post1945Label,
        adminEntity: 'Esercito Popolare di Liberazione (EPL — Andong Liberata, 10 Giu 1947)',
        note: n,
        historicalContext: n,
      };
    }
    if (fidUpper === 'CHN_MAN_CHINCHOW' && (step === 19 || step === 20 || step === 21)) {
      const n = 'Fino all’ottobre 1948 il corridoio ferroviario di Jinzhou (Chinchow) rimane il caposaldo vitale del Kuomintang in Manciuria meridionale; cadrà all’EPL solo il 14–15 ottobre 1948 nella decisiva Battaglia di Jinzhou (Campagna di Liaoshen).';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: manMeta.post1945Label,
        adminEntity: 'Repubblica di Cina (KMT — Presidio di Jinzhou / Corridoio di Liaoxi)',
        note: n,
        historicalContext: n,
      };
    }
    if (fidUpper === 'CHN_MAN_JEHOL' && (step === 19 || step === 20 || step === 21)) {
      const n = 'Riconquistata dal Kuomintang nell’agosto 1946, Chengde (capoluogo meridionale del Rehe/Jehol) resta sotto controllo nazionalista fino alla caduta finale del 12 novembre 1948 (chiusura della Campagna di Liaoshen).';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: manMeta.post1945Label,
        adminEntity: 'Repubblica di Cina (KMT — Provincia del Rehe / Chengde)',
        note: n,
        historicalContext: n,
      };
    }
    // Abolizione formale della provincia del Rehe (30 luglio 1955 · effettiva dal 1956, step >= 33)
    const label =
      step >= 33 && manMeta.post1955Label
        ? manMeta.post1955Label
        : manMeta.post1945Label;
    const noteOut =
      fidUpper === 'CHN_MAN_JEHOL' && step >= 33
        ? `Provincia storica del Rehe abolita il 30 luglio 1955 e ripartita tra Hebei (Chengde), Liaoning e Regione Autonoma della Mongolia Interna (Chifeng). ${parentRes.note || ''}`.trim()
        : parentRes.note;
    return {
      ...parentRes,
      name: label,
      note: noteOut,
    };
  }

  // 2. South Chahar / Chanan (Kalgan / Zhangjiakou — capitale del Mengjiang 1937–1945!)
  if (fidUpper === 'CHN_MEJ_CHAHAR_SOUTH') {
    if (is1936Step(step)) {
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: 'Chahar Meridionale (Kalgan / Zhangjiakou — Repubblica di Cina)',
        adminEntity: 'Repubblica di Cina — Provincia di Chahar (Song Zheyuan · Pre-Ago 1937)',
        note: 'Nel 1936 Kalgan (Zhangjiakou) e le contee meridionali dello Chahar restano sotto giurisdizione della Repubblica di Cina (Consiglio Politico Hebei–Chahar), prima dell’occupazione giapponese dell’agosto 1937.',
        historicalContext: 'Chahar meridionale ancora sotto la Repubblica di Cina prima del luglio 1937.',
      };
    }
    if (isWar1937to1945Step(step)) {
      const isUnited = step >= 5 && step !== STEP_DIC_1937 && step !== STEP_DIC_1938;
      return {
        ...parentRes,
        o: 'MEJ',
        fac: 'Fantoccio',
        name: isUnited
          ? 'Chahar Meridionale / Chanan (Kalgan — Capitale del Mengjiang)'
          : 'Governo Autonomo del Chahar Meridionale (Chanan · Kalgan)',
        adminEntity: isUnited
          ? 'Mengjiang Lianhe Zizhi Zhengfu — Capitale Kalgan / Zhangjiakou (De Wang)'
          : 'Governo Autonomo del Chahar Meridionale / Comitato Unito del Mengjiang (Kalgan)',
        note: isUnited
          ? 'Dal 1° settembre 1939 Kalgan (Zhangjiakou) è la capitale del Governo Autonomo Unito del Mengjiang (bandiera a 7 strisce), cuore amministrativo e ferroviario dello Chahar meridionale (Chanan).'
          : 'Conquistata dall’esercito giapponese nell’agosto 1937, Kalgan (Zhangjiakou) diviene sede del Governo Autonomo del Chahar Meridionale (set 1937) e del Comitato Unito del Mengjiang (nov 1937).',
        historicalContext: 'Kalgan / Zhangjiakou — capitale storica del Mengjiang (1937–1945).',
      };
    }
    if (isSovietManchuriaStep(step)) {
      return {
        ...parentRes,
        o: 'CCP_CHI',
        fac: 'Comintern',
        name: 'Zhangjiakou / Kalgan (Base Liberata PCC · Ago 1945)',
        adminEntity: 'Partito Comunista Cinese (PCC — 8ª Armata della Strada · Liberazione 23 Ago 1945)',
        note: "Il 23 agosto 1945 l'8ª Armata della Strada (PCC) conquista Zhangjiakou (Kalgan) scacciando i presidi giapponesi e del Mengjiang; sarà uno dei principali centri urbani comunisti fino alla controffensiva KMT dell'ottobre 1946.",
        historicalContext: 'Zhangjiakou liberata dal PCC nell’agosto 1945.',
      };
    }
    if (step === STEP_DIC_1946 || step === 19 || step === 20 || step === 21) {
      const n =
        step === STEP_DIC_1946
          ? "11 Ottobre 1946: le forze nazionaliste di Fu Zuoyi riconquistano Zhangjiakou (Kalgan) strappandola al PCC nella fase acuta della guerra civile cinese."
          : "Zhangjiakou (Kalgan) resta caposaldo chiave delle forze nazionaliste di Fu Zuoyi fino alla Campagna di Pingjin (cadrà all’EPL solo il 24 dicembre 1948).";
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: step === STEP_DIC_1946 ? 'Zhangjiakou / Kalgan (Riconquista KMT · 11 Ott 1946)' : 'Zhangjiakou / Kalgan (Presidio KMT — Fu Zuoyi)',
        adminEntity: 'Repubblica di Cina (KMT — Armata di Fu Zuoyi)',
        note: n,
        historicalContext: n,
      };
    }
    return {
      ...parentRes,
      name:
        step >= 30
          ? 'Zhangjiakou (Hebei Nord-Occidentale)'
          : 'Zhangjiakou / Hebei Nord-Occidentale (ex Chahar Meridionale)',
      note:
        step >= 30
          ? `Ex provincia di Chahar (abolita il 15 novembre 1952 e integrata nello Hebei e nella Mongolia Interna). ${parentRes.note || ''}`.trim()
          : parentRes.note,
    };
  }

  // 3. North Shanxi / Jinbei (Datong & Shuozhou — nord della Grande Muraglia Interna / Passo Yanmen)
  if (fidUpper === 'CHN_MEJ_SHANXI_NORTH') {
    if (is1936Step(step)) {
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: 'Shanxi Settentrionale / Jinbei (Datong — Repubblica di Cina)',
        adminEntity: 'Repubblica di Cina — Provincia dello Shanxi (Yan Xishan)',
        note: 'Nel 1936 Datong, Shuozhou e le contee a nord del passo di Yanmen rientrano pienamente nella provincia cinese dello Shanxi amministrata da Yan Xishan.',
        historicalContext: 'Shanxi settentrionale (Datong) sotto la Repubblica di Cina nel 1936.',
      };
    }
    if (isWar1937to1945Step(step)) {
      const isUnited = step >= 5 && step !== STEP_DIC_1937 && step !== STEP_DIC_1938;
      return {
        ...parentRes,
        o: 'MEJ',
        fac: 'Fantoccio',
        name: isUnited
          ? 'Shanxi Settentrionale / Jinbei (Datong — Mengjiang)'
          : 'Governo Autonomo dello Shanxi Settentrionale (Jinbei · Datong)',
        adminEntity: isUnited
          ? 'Mengjiang Lianhe Zizhi Zhengfu — Distretto di Jinbei / Datong (Nord Passo Yanmen)'
          : 'Governo Autonomo dello Shanxi Settentrionale (Jinbei · 15 Ott 1937)',
        note: 'Dopo la caduta di Datong (13 settembre 1937), le 13 contee settentrionali dello Shanxi a nord del passo di Yanmen costituiscono il Governo Autonomo di Jinbei (15 ott 1937), poi fuso nel Governo Autonomo Unito del Mengjiang (1° set 1939).',
        historicalContext: 'Jinbei / Datong — regione costituente del Mengjiang (1937–1945).',
      };
    }
    if (isSovietManchuriaStep(step) || step === STEP_DIC_1946 || (step >= 19 && step <= 22)) {
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: 'Datong / Shanxi Settentrionale (Presidio KMT)',
        adminEntity: 'Repubblica di Cina — Shanxi Settentrionale (Yan Xishan / Fu Zuoyi)',
        note: "Dopo la resa giapponese dell'agosto 1945, Datong resiste come roccaforte nazionalista isolata nello Shanxi settentrionale fino alla resa pacifica all’EPL il 1° maggio 1949.",
        historicalContext: 'Datong difesa dal KMT fino al 1° maggio 1949.',
      };
    }
    return {
      ...parentRes,
      name: 'Datong & Shuozhou (Shanxi Settentrionale)',
    };
  }

  // 4. Alxa, Ejin & Western Suiyuan / Hetao (MAI conquistato dal Mengjiang né dal Giappone!)
  if (fidUpper === 'CHN_INNER_MONGOLIA_WEST') {
    if (is1936Step(step) || isWar1937to1945Step(step) || isSovietManchuriaStep(step) || step === STEP_DIC_1946 || (step >= 19 && step <= 23)) {
      const isCW = step >= 19 && step <= 23;
      const n = isCW
        ? 'Guerra Civile Cinese (1947–1949): l’area occidentale del Suiyuan (Hetao / Wuyuan / Linhe, Dong Qiwu) e le leghe desertiche di Alxa ed Ejin restano sotto la Repubblica di Cina (KMT) fino alla rivolta pacifica del Suiyuan (19 settembre 1949) e alla Campagna del Ningxia.'
        : 'Anti-anacronismo geografico critico: Alxa, Ejin, l’ansa occidentale di Hetao (Linhe e Wuyuan, roccaforte di Fu Zuoyi) e l’Ordos occidentale NON furono mai conquistati dal Mengjiang né dal Giappone tra il 1936 e il 1945, restando sotto controllo della Repubblica di Cina.';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Alleati',
        name: isCW
          ? 'Alxa, Ejin & Hetao Occidentale (Wuyuan / Linhe — KMT fino a Set 1949)'
          : 'Alxa, Ejin & Hetao Occidentale (Wuyuan / Linhe — Repubblica di Cina)',
        adminEntity: isCW
          ? 'Repubblica di Cina (KMT — Suiyuan Occidentale · Dong Qiwu / Alxa · Cricca Ma)'
          : 'Repubblica di Cina — Suiyuan Occidentale & Leghe di Alxa/Ejin (Fu Zuoyi / Cricca Ma)',
        note: n,
        historicalContext: isCW
          ? 'Alxa, Ejin e Hetao occidentale passano alla RPC solo nel settembre 1949.'
          : 'Mongolia Interna occidentale (Alxa, Ejin, Wuyuan/Hetao) mai controllata dal Mengjiang (1936–1945).',
      };
    }
    return {
      ...parentRes,
      name: 'Nei Mongol Occidentale (Alxa, Ejin & Bayannur)',
    };
  }

  // 5. Hebei Orientale (ROC Zona Smilitarizzata di Tanggu nel 1934 -> Consiglio Autonomo Anticomunista 25 Nov 1935 – 1° Feb 1938 -> poi fuso in CHI_PROV / CHN_HEBEI)
  if (fidUpper === 'CHN_EAST_HEBEI') {
    if (step === STEP_DIC_1931 || step === STEP_DIC_1932 || step === STEP_DIC_1933 || step === STEP_DIC_1934) {
      const note =
        step === STEP_DIC_1931
          ? '31 Dicembre 1931 (anti-anacronismo): parte integrante della Repubblica di Cina (pre-Tanggu mag 1933 e pre-Hebei Orientale nov 1935).'
          : step === STEP_DIC_1932
          ? '31 Dicembre 1932 (anti-anacronismo): ancora parte della Repubblica di Cina (pre-Tregua di Tanggu mag 1933 e pre-Consiglio Hebei Orientale nov 1935).'
          : step === STEP_DIC_1933
          ? '31 Dicembre 1933 (anti-anacronismo): ancora sotto sovranità della Repubblica di Cina nella zona smilitarizzata della Tregua di Tanggu (31 mag 1933); il Consiglio Autonomo Anticomunista nasce il 25 novembre 1935.'
          : '31 Dicembre 1934 (anti-anacronismo): ancora sotto sovranità della Repubblica di Cina nella zona smilitarizzata della Tregua di Tanggu (mag 1933); il Consiglio Autonomo Anticomunista nasce il 25 novembre 1935.';
      return {
        ...parentRes,
        o: 'CHI',
        fac: 'Neutrale',
        name: 'Hebei Orientale — Zona Smilitarizzata di Tanggu (ROC · Pre-Consiglio Nov 1935)',
        adminEntity: 'Repubblica di Cina — Zona Smilitarizzata di Tanggu (Maggio 1933)',
        note,
        historicalContext: note,
      };
    }
    if (step === STEP_DIC_1935 || step === 0 || step === STEP_DIC_1936 || step === STEP_DIC_1937) {
      const note =
        "25 Novembre 1935: istituito a Tongzhou da Yin Rugeng il Consiglio Autonomo Anticomunista dell'Hebei Orientale (~22 contee demilitarizzate fino a Shanhaiguan, bandiera a Cinque Colori), fuso nel Governo Provvisorio di Pechino il 1° febbraio 1938.";
      return {
        ...parentRes,
        o: 'EAST_HEBEI',
        fac: 'Fantoccio',
        name: 'Hebei Orientale (Jìdōng — Tongzhou / Tangshan / Shanhaiguan)',
        adminEntity: "Consiglio Autonomo dell'Hebei Orientale (Yin Rugeng · Protettorato JAP)",
        note,
        historicalContext: note,
      };
    }
    return {
      ...parentRes,
      name: 'Hebei Orientale (Tangshan & Qinhuangdao)',
    };
  }

  return parentRes;
}
