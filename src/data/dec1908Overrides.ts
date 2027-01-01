/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1908
 * (STEP_DIC_1908 = 120, nuova prima tappa cronologica assoluta, 121 fasi totali —
 * Rivoluzione dei Giovani Turchi con Abdul Hamid II ancora Sultano, doppia crisi
 * balcanica non riconosciuta di Bosnia-Erzegovina e Bulgaria, annessione del Congo Belga,
 * ascesa di Puyi con Yuan Shikai ancora in carica, 4 sultanati malesi ancora del Siam,
 * Cuba ancora sotto governo provvisorio USA, Persia in Piccola Tirannia senza russi a Tabriz,
 * regicidio di Lisbona, colpo di Gómez in Venezuela e terremoto di Messina e Reggio Calabria).
 *
 * Architettura anti-leak:
 * - applyDec1908Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Differenze ADM1 e geopolitiche critiche rispetto al 31 Dicembre 1909 (STEP_DIC_1909 = 119):
 *   1. SIAM vs MALAYA BRITANNICA (PRE-TRATTATO DI BANGKOK, 10 MARZO 1909!):
 *      - Kedah (MY02), Perlis (MY09), Kelantan (MY03) e Terengganu (MY11) appartengono ANCORA
 *        al Regno del Siam (SIA · Re Chulalongkorn / Rama V · Elefante Bianco SIA_1855)!
 *   2. CUBA (SECONDA OCCUPAZIONE MILITARE USA — FINE 28 GENNAIO 1909!):
 *      - Cuba (CUB) è ANCORA sotto Governo Provvisorio degli Stati Uniti (Gov. Charles Edward Magoon ·
 *        co-flag USA_46 fino al 28 gennaio 1909!).
 *   3. DOPPIA CRISI BALCANICA D'OTTOBRE 1908 (NON ANCORA RICONOSCIUTA!):
 *      - Bosnia-Erzegovina (BA_*, YUG_HIST_BOSNIA): annessa de facto all'Austria-Ungheria il 5–6 ott 1908
 *        (co-flag BIH_1908 rosso-gialla · NESSUN protocollo austro-ottomano fino al 26 feb 1909 né serbo fino al 31 mar 1909!).
 *      - Sangiaccato di Novi Pazar: sgomberato dalle guarnigioni AHE in ottobre -> pieno controllo ottomano (TUR)!
 *      - Bulgaria (BUL): Regno/Zarato proclamato unilateralmente il 5 ott 1908 (Zar Ferdinando I · Malinov ·
 *        NESSUN riconoscimento internazionale fino all'aprile 1909!).
 *      - Stato Cretese (CRETE): voto di Enosis (6–7 ott 1908) rifiutato da Atene (PM Theotokis);
 *        presidi militari internazionali ANCORA PRESENTI (sgombero solo luglio 1909!).
 *   4. IMPERO OTTOMANO (RIVOLUZIONE DEI GIOVANI TURCHI · ABDUL HAMID II ANCORA SUL TRONO!):
 *      - Costituzione 1876 ripristinata (23–24 lug 1908), Parlamento inaugurato (17 dic 1908),
 *        Ferrovia dell'Hejaz aperta fino a Medina (1° set 1908), Gran Visir Mehmed Kâmil Pascià;
 *        Abdul Hamid II sarà deposto solo il 27 aprile 1909!
 *   5. CONGO BELGA (15 NOVEMBRE 1908) & RE LEOPOLDO II ANCORA VIVO:
 *      - Estinzione dello Stato Libero del Congo (15 nov 1908) -> Colonia del Congo Belga (BEL · co-flag CONGO_BEL ·
 *        Re Leopoldo II ANCORA VIVO fino al 17 dicembre 1909!).
 *   6. PERSIA (PICCOLA TIRANNIA · NESSUNA OCCUPAZIONE RUSSA DI TABRIZ · MASJED SOLEYMAN!):
 *      - Mohammad Ali Shah Qajar bombarda il Majlis (23 giu 1908 · deposto solo 16 lug 1909!);
 *        costituzionalisti assediati a Tabriz SENZA truppe russe (entreranno solo ad aprile 1909!);
 *        scoperta petrolifera a Masjed Soleyman (26 mag 1908 · NESSUNA APOC fino al 14 apr 1909!).
 *   7. IMPERO QING (ASCESA DI PUYI · YUAN SHIKAI ANCORA IN CARICA · DALAI LAMA IN VIAGGIO!):
 *      - Morti Guangxu (14 nov) e Cixi (15 nov); Puyi intronizzato il 2 dic 1908 (Reggente Principe Chun / Zaifeng);
 *        Yuan Shikai ANCORA IN CARICA a Pechino (rimosso il 2 gen 1909!); 13° Dalai Lama ripartito da Pechino
 *        verso Lhasa (rientro solo 25 dic 1909!).
 *   8. CONGO FRANCESE & SULTANATO DI WADAI ANCORA INDIPENDENTE:
 *      - Congo Francese pre-AEF (gen 1910); Sultanato di Wadai / Abéché ANCORA INDIPENDENTE (cade solo giu 1909!).
 *   9. IMPERO DI COREA (ITŌ HIROBUMI ANCORA VIVO!), PORTOGALLO (REGICIDIO 1° FEB · MANUEL II · POR_1830!),
 *      SUDAFRICA (4 COLONIE UK · CONVENZIONE NAZIONALE OTT 1908 · NO SOUTH AFRICA ACT 1909!),
 *      USA 46★ (4 LUG 1908 · THEODORE ROOSEVELT ANCORA PRESIDENTE! · ROOT–TAKAHIRA 30 NOV),
 *      ITALIA (GIOLITTI / TITTONI · TERREMOTO MESSINA-REGGIO 28 DIC 1908), GERMANIA (BÜLOW · DAILY TELEGRAPH),
 *      FRANCIA (CLEMENCEAU), SPAGNA (MAURA), GRECIA (THEOTOKIS), AUSTRALIA (FISHER · SEAT OF GOVERNMENT ACT),
 *      BRASILE (AFONSO PENA VIVO), NICARAGUA (ZELAYA), VENEZUELA (GOLPE GÓMEZ 19 DIC 1908).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1908 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

// 4 Sultanati Malesi Settentrionali ANCORA sotto alta sovranità del SIAM al 31 Dic 1908
// (Trattato Anglo-Siamese di Bangkok firmato solo il 10 marzo 1909!)
export const SIAM_MALAY_PRE1909_FIDS = new Set(['MY02', 'MY09', 'MY03', 'MY11']);

const SIAM_MALAY_LABELS: Record<string, string> = {
  MY02: 'Sultanato di Kedah (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY09: 'Regno di Perlis (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY03: 'Sultanato di Kelantan (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY11: 'Sultanato di Terengganu (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
};

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1908_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1908_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1908_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1908_FIDS = new Set([
  'PL213', 'PL214', 'PL217', 'PL218', 'PL219', 'PL21A', 'PL225',
  'PL821', 'PL822', 'PL823', 'PL824',
  'RO215', 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST',
]);

function isAheGaliciaKresy(fid: string): boolean {
  if (!fid.startsWith('PL_KRESY_UKR_')) return false;
  const m = fid.match(/^PL_KRESY_UKR_(\d+)_/);
  if (!m) return false;
  const n = Number(m[1]);
  return (n >= 50 && n <= 53) || (n >= 70 && n <= 74) || (n >= 78 && n <= 86) || (n >= 103 && n <= 132);
}

const AHE_ITALY_BORDER_DIC1908_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Europa Ottomana 100% Intatta al 31 Dicembre 1908 (incluso Sangiaccato di Novi Pazar sgomberato da AHE!)
const TUR_BALKANS_INTACT_DIC1908_FIDS = new Set([
  'AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022',
  'AL031', 'AL032', 'AL033', 'AL034', 'AL035',
  'YUG_HIST_KOSOVO',
  'MK001', 'MK002', 'MK003', 'MK004', 'MK005', 'MK006', 'MK007', 'MK008',
  'BG413', 'BG424', 'BG425',
  'TR100', 'TR211', 'TR212', 'TR213', 'TR222',
  'EL511', 'EL512', 'EL513', 'EL514', 'EL515',
  'EL521', 'EL522', 'EL523', 'EL524', 'EL525', 'EL526', 'EL527',
  'EL531', 'EL532', 'EL533',
  'EL542', 'EL543',
  'EL411', 'EL412', 'EL413',
  'EL421', // Dodecaneso ANCORA OTTOMANO (occupazione ITA solo apr–mag 1912!)
]);

const CRETE_STATE_DIC1908_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Libia 100% OTTOMANA al 31 Dicembre 1908 (TUTTE le 22 province LY*)
const LIBYA_ALL_TUR_DIC1908 = new Set([
  'LYTB', 'LYMB', 'LYBA', 'LYDR', 'LYBU',
  'LYMI', 'LYNQ', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD',
  'LYKF', 'LYWA', 'LYJA', 'LYMJ',
]);

const BUKHARA_EMIR_DIC1908_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1908_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_DIC1908_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1908_TUR_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631', 'TRB21',
  'IQBA', 'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'IQMA', 'IQDQ', 'IQMU', 'IQWA',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Impero Qing 100% INTATTO al 31 Dicembre 1908 (Puyi / Principe Chun · Yuan Shikai ANCORA in carica!)
const QING_ALL_DIC1908_FIDS = new Set([
  'CHN_BEIJING', 'CHN_TIANJIN', 'CHN_HEBEI', 'CHN_EAST_HEBEI',
  'CHN_HENAN', 'CHN_SHANDONG', 'CHN_GANSU', 'CHN_NINGXIA', 'CHN_QINGHAI',
  'CHN_INNER_MONGOLIA', 'CHN_INNER_MONGOLIA_WEST', 'CHN_MEJ_CHAHAR_SOUTH', 'CHN_MEJ_SHANXI_NORTH',
  'CHN_LIAONING', 'CHN_JILIN', 'CHN_HEILONGJIANG',
  'CHN_MANCHUKUO_XINGAN_NORTH', 'CHN_MANCHUKUO_XINGAN_SOUTH',
  'CHN_MAN_HEIHO', 'CHN_MAN_LUNGKIANG', 'CHN_MAN_SZANKIANG',
  'CHN_MAN_HSINGAN_EAST', 'CHN_MAN_HSINGAN_WEST',
  'CHN_MAN_CHIENTAO', 'CHN_MAN_ANTUNG', 'CHN_MAN_CHINCHOW', 'CHN_MAN_JEHOL',
  'CHN_XINJIANG', 'CHN_XINJIANG_ETR', 'CHN_XINJIANG_KASHGAR',
  'CHN_TIBET',
  'CHN_HUBEI', 'CHN_HUNAN', 'CHN_JIANGXI',
  'CHN_JIANGSU', 'CHN_SHANGHAI', 'CHN_ZHEJIANG', 'CHN_ANHUI', 'CHN_FUJIAN',
  'CHN_GUANGDONG', 'CHN_HAINAN', 'CHN_GUANGXI',
  'CHN_SICHUAN', 'CHN_CHONGQING', 'CHN_YUNNAN', 'CHN_GUIZHOU',
  'CHN_SHAANXI', 'CHN_SHANXI',
  'HIST_XX_MONGOLIA',
  'SOV_ADM1_RUS_55_TUVA',
]);

const GERMAN_NEW_GUINEA_DIC1908_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1908_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const POR_COLONIES_DIC1908 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

const CONGO_FRA_DIC1908_FIDS = new Set(['AEF_GA', 'AEF_CG', 'AEF_CF', 'AEF_TD']);

/**
 * Province ADM1 del Ciad orientale ancora indipendenti sotto il Sultanato del Wadai (Mamlakat Waddaï · Abéché)
 * al 31 dicembre 1908 (la capitale Abéché cadrà alle colonne francesi solo il 2 giugno 1909).
 */
export const WADAI_SULTANATE_1908_FIDS = new Set(['TD_OD', 'TD_WF', 'TD_SI', 'TD_SA', 'TD_BA']);
const WADAI_PROVINCE_LABELS: Record<string, string> = {
  TD_OD: 'Ouaddaï / Abéché (Capitale del Sultanato del Wadai — Indipendente)',
  TD_WF: 'Wadi Fira / Biltine (Sultanato del Wadai — Indipendente)',
  TD_SI: 'Dar Sila / Goz Beïda (Vassallo del Sultanato del Wadai — Indipendente)',
  TD_SA: 'Salamat / Dar Runga (Sultanato del Wadai — Indipendente)',
  TD_BA: 'Batha / Ati (Fronte Occidentale del Sultanato del Wadai — Guerra 1908)',
};

export function applyDec1908Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 0. SIAM — 4 SULTANATI MALESI SETTENTRIONALI ANCORA SIAMESI (PRE-TRATTATO DI BANGKOK 10 MAR 1909!) ──
  if (SIAM_MALAY_PRE1909_FIDS.has(fid)) {
    const label = SIAM_MALAY_LABELS[fid] || 'Sultanato Malese Settentrionale (Siam — Pre-Mar 1909!)';
    const note = `31 Dicembre 1908 (anti-anacronismo critico!): ${label} — Kedah, Perlis, Kelantan e Terengganu restano sotto alta sovranità del Regno del Siam (Re Chulalongkorn / Rama V · SIA_1855) fino al Trattato Anglo-Siamese di Bangkok del 10 marzo 1909!`;
    return {
      ...res,
      o: 'SIA',
      fac: 'Neutrale',
      name: label,
      adminEntity: 'Regno del Siam — Stati Malesi Tributari Settentrionali (Pre-Trattato di Bangkok 10 Mar 1909 · SIA_1855)',
      note,
      historicalContext: note,
    };
  }

  // ── 1. EUROPA OCCIDENTALE & NORDICA (CRISI DAILY TELEGRAPH, REGICIDIO LISBONA, LEOPOLDO II VIVO) ──
  if (fid === 'BE336') {
    const note = '31 Dicembre 1908: Eupen-Malmedy (Impero Tedesco, Provincia del Reno · Canc. Bernhard von Bülow · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (Bernhard von Bülow · GER_1871)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_BELGIAN_CONGO' || fid.startsWith('CD_')) {
    const note = '31 Dicembre 1908 (svolta coloniale!): Colonia del Congo Belga — annessa allo Stato belga il 15 novembre 1908 dopo l’estinzione dello Stato Libero del Congo (dominio personale di Re Leopoldo II dal 1885). Re Leopoldo II regna ancora sul Belgio (morirà solo il 17 dicembre 1909 · Co-flag CONGO_BEL).';
    return {
      ...res,
      o: 'BEL',
      fac: 'Neutrale',
      name: 'Congo Belga (Annesso dal 15 Novembre 1908 — Fine Stato Libero del Congo)',
      adminEntity: 'Regno del Belgio — Colonia del Congo Belga (15 Nov 1908 · Re Leopoldo II · Co-flag CONGO_BEL)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('BE')) {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Regno del Belgio — Re Leopoldo II ANCORA SUL TRONO (morirà solo il 17 dic 1909 · PM Frans Schollaert); annessione parlamentare del Congo Belga il 15 novembre 1908.';
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Re Leopoldo II / F. Schollaert (Annessione Congo 15 Nov 1908)', note, historicalContext: note };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale (Granduca Guglielmo IV)' };
  }
  if (FRA_PEACETIME_DIC1908_FIDS.has(fid)) {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Terza Repubblica Francese — Pres. Armand Fallières · PM Georges Clemenceau (Aristide Briand solo 24 luglio 1909!); Dichiarazioni sul Mare del Nord (23 apr 1908).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Georges Clemenceau', note, historicalContext: note };
  }
  if (GER_FRONTIER_DIC1908_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? '31 Dicembre 1908: Reichsland Elsaß-Lothringen (Impero Tedesco · Guglielmo II / Canc. Bernhard von Bülow · caso Daily Telegraph ott–nov 1908).'
      : '31 Dicembre 1908 (anti-anacronismo!): Impero Tedesco — Guglielmo II · Canc. Bernhard von Bülow (indebolito dal caso Daily Telegraph ott–nov 1908 · Bethmann Hollweg solo lug 1909! · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bernhard von Bülow (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Re Federico VIII · Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1908: Kristiania, capitale del Regno di Norvegia (pre-Oslo 1925 · Re Haakon VII / PM Gunnar Knudsen).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Re Haakon VII / Gunnar Knudsen)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = '31 Dicembre 1908: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (ANNESSIONE BOSNIA 5–6 OTT 1908 NON RICONOSCIUTA · GIUBILEO DIAMANTE!) ──
  if (
    AHE_ITALY_BORDER_DIC1908_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1908_FIDS.has(fid) ||
    isAheGaliciaKresy(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const overrideName =
      fid === 'ITH20_WWI_SW'
        ? 'Trentino Meridionale / Val di Ledro / Ala / Avio (AHE)'
        : fid === 'YUG_HIST_BOSNIA'
          ? 'Bosnia-Erzegovina (Annessione AHE 5–6 Ott 1908 — Crisi Bosniaca · Non Riconosciuta!)'
          : res.name;
    const isBosnia = fid.startsWith('BA_') || fid === 'YUG_HIST_BOSNIA';
    const note = isBosnia
      ? '31 Dicembre 1908 (CRISI BOSNIACA — anti-anacronismo critico!): Bosnia-Erzegovina annessa de facto all’Impero Austro-Ungarico il 5–6 ottobre 1908 (dopo l’incontro di Buchlau del 15–16 set), con sgombero AHE dal Sangiaccato di Novi Pazar. L’annessione NON è ancora riconosciuta: boicottaggio ottomano, proteste di Serbia, Montenegro e Russia (protocollo austro-ottomano solo 26 feb 1909 · accettazione serba solo 31 mar 1909! · Co-flag BIH_1908).'
      : '31 Dicembre 1908: Impero Austro-Ungarico — Giubileo di Diamante (60° anno di regno di Francesco Giuseppe I) · Est. Alois Lexa von Aehrenthal · PM Austria Richard von Bienerth (da nov 1908) / PM Ungheria Sándor Wekerle · Crisi Bosniaca aperta (AHE_1869).';
    return {
      ...res,
      o: 'AHE',
      fac: 'Asse',
      name: overrideName,
      adminEntity: isBosnia
        ? 'Impero Austro-Ungarico — Condominio di Bosnia-Erzegovina (Annessione 5–6 Ott 1908 Non Riconosciuta · Co-flag BIH_1908)'
        : 'Impero Austro-Ungarico — Francesco Giuseppe I / Aehrenthal / Bienerth / Wekerle (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. BALCANI & EUROPA OTTOMANA (GIOVANI TURCHI · ABDUL HAMID II ANCORA SULTANO · BULGARIA NON RICONOSCIUTA!) ──
  if (TUR_BALKANS_INTACT_DIC1908_FIDS.has(fid)) {
    const isDodec = fid === 'EL421';
    const isKosovoSanjak = fid === 'YUG_HIST_KOSOVO';
    const isAlb = fid.startsWith('AL');
    const note = isDodec
      ? '31 Dicembre 1908: Dodecaneso (Rodi, Coo, Lero...) integralmente parte dell’Impero Ottomano (Sultano Abdul Hamid II · Gran Visir Mehmed Kâmil Pascià).'
      : isKosovoSanjak
        ? '31 Dicembre 1908: Kosovo e Sangiaccato di Novi Pazar sotto pieno controllo diretto dell’Impero Ottomano dopo lo sgombero delle guarnigioni austro-ungariche dal Sangiaccato nell’ottobre 1908 (Sultano Abdul Hamid II · Costituzione 1876 ripristinata).'
        : isAlb
          ? '31 Dicembre 1908: vilayet albanesi integralmente parte dell’Impero Ottomano (Seconda Era Costituzionale dopo la Rivoluzione dei Giovani Turchi del lug 1908 · Congresso di Monastir nov 1908).'
          : '31 Dicembre 1908 (anti-anacronismo critico!): Europa ottomana 100% intatta — Rivoluzione dei Giovani Turchi / CUP (Costituzione del 1876 ripristinata il 23–24 lug, Parlamento aperto il 17 dic), MA Abdul Hamid II è ANCORA Sultano sul trono (deposto solo il 27 aprile 1909!) · Gran Visir Mehmed Kâmil Pascià.';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: isDodec ? 'Dodecaneso / Rodi (Impero Ottomano — Pre-1912!)' : res.name,
      adminEntity: 'Impero Ottomano — Sultano Abdul Hamid II / Mehmed Kâmil Pascià (II Era Costituzionale)',
      note,
      historicalContext: note,
    };
  }
  if (CRETE_STATE_DIC1908_FIDS.has(fid)) {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Stato Cretese autonomo — l’Assemblea ha proclamato unilateralmente l’Enosis (~6–7 ott 1908), ma Atene (PM Georgios Theotokis) l’ha rifiutata; i presidi militari internazionali sono ANCORA PRESENTI sull’isola (sgombero solo luglio 1909! · CRETE_1898 · Co-flag TUR).';
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Voto Enosis Rifiutato · Presidi Internazionali Presenti (CRETE_1898 · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    const note = '31 Dicembre 1908 (anti-anacronismo critico!): Principato del Montenegro (Knjaževina Crna Gora · Principe Nicola I Petrović-Njegoš · Bandiera di Stato MNE_1905 con aquila bicipite e monogramma H.I. · mobilitazione diplomatica contro la Crisi Bosniaca — NON ancora Regno fino al 28 agosto 1910!).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Principato del Montenegro — Principe Nicola I (MNE_1905 · Crisi Bosniaca · Pre-Regno 1910!)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22')) {
    const note = '31 Dicembre 1908 (Crisi Bosniaca!): Regno di Serbia — Re Pietro I · protesta accesa contro l’annessione austro-ungarica della Bosnia (accettazione forzata solo il 31 marzo 1909! · confini pre-1912).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Re Pietro I (Crisi Bosniaca · Pre-Accettazione Mar 1909!)', note, historicalContext: note };
  }
  if (fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && !fid.startsWith('BG413') && !fid.startsWith('BG424') && !fid.startsWith('BG425') && res.o === 'BUL')) {
    const note = (fid === 'BG325' || fid === 'BG332')
      ? '31 Dicembre 1908: Dobrugia Meridionale parte del Regno/Zarato di Bulgaria (indipendenza proclamata il 5 ott 1908 a Veliko Tarnovo · non ancora riconosciuta internazionalmente fino ad apr 1909!).'
      : '31 Dicembre 1908 (anti-anacronismo critico!): Regno/Zarato di Bulgaria — indipendenza piena proclamata unilateralmente a Veliko Tarnovo il 5 ottobre 1908 N.S. da Zar Ferdinando I (PM Aleksandar Malinov), ma NON ANCORA RICONOSCIUTA dall’Impero Ottomano e dalle Grandi Potenze (riconoscimento solo nell’aprile 1909!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Zar Ferdinando I / A. Malinov (Indipendenza 5 Ott 1908 Non Ancora Riconosciuta!)', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1908: Regno di Romania — Re Carlo I (transizione di fine dicembre dal PM Dimitrie Sturdza a Ion I. C. Brătianu · confini pre-1913 senza Dobrugia Meridionale).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I / D. Sturdza → I. I. C. Brătianu', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && !TUR_BALKANS_INTACT_DIC1908_FIDS.has(fid) && !CRETE_STATE_DIC1908_FIDS.has(fid)) {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Regno di Grecia — Re Giorgio I · PM Georgios Theotokis (rifiuta il voto cretese di Enosis d’ottobre per evitare la guerra con l’Impero Ottomano · NESSUN Colpo di Goudi fino al 28 agosto 1909! · GRE_1863).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / Georgios Theotokis (Pre-Goudi 1909 · GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1908: Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana · PM italiano Giovanni Giolitti).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Giovanni Giolitti / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1908.has(fid)) {
    const note = '31 Dicembre 1908 (Regicidio di Lisbona & anti-anacronismo!): Regno del Portogallo MONARCHIA COSTITUZIONALE — dopo il regicidio del 1° febbraio 1908 (assassinio di Re Carlo I e del principe ereditario Luís Filipe), regna il giovane Re Manuel II · bandiera reale bicolore blu-bianca POR_1830 (Repubblica solo il 5 ottobre 1910!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Regno del Portogallo — Re Manuel II (Post-Regicidio 1° Feb 1908 · POR_1830!)', note, historicalContext: note };
  }

  // ── 4. IMPERO QING 100% INTATTO (ASCESA PUYI 2 DIC · YUAN SHIKAI ANCORA IN CARICA · DALAI LAMA IN VIAGGIO!) ──
  if (QING_ALL_DIC1908_FIDS.has(fid)) {
    const isTibet = fid === 'CHN_TIBET';
    const isMongolia = fid === 'HIST_XX_MONGOLIA';
    const isTuva = fid === 'SOV_ADM1_RUS_55_TUVA';
    const note = isTibet
      ? '31 Dicembre 1908 (anti-anacronismo!): Tibet sotto alta sovranità Qing — il 13° Dalai Lama, ricevuto a Pechino nell’autunno 1908 da Guangxu e Cixi, è in viaggio di ritorno verso Lhasa (rientrerà a Lhasa solo il 25 dicembre 1909! · QING_1889).'
      : isMongolia
        ? '31 Dicembre 1908: Mongolia Esterna (Urga) pienamente parte dell’Impero Qing (indipendenza del Bogd Khan solo il 29 dic 1911!).'
        : isTuva
          ? '31 Dicembre 1908: Urjanchaj / Tuva pienamente sotto sovranità dell’Impero Qing (NO protettorato russo fino al 1914!).'
          : '31 Dicembre 1908 (anti-anacronismo critico!): Impero Qing 100% intatto — dopo le morti di Guangxu (14 nov) e Cixi (15 nov), il 2 dicembre è intronizzato l’imperatore bambino Puyi sotto la reggenza di Zaifeng (Principe Chun). Yuan Shikai è ANCORA IN CARICA a Pechino (verrà rimosso solo il 2 gennaio 1909! · schema costituzionale Qinding Xianfa Dagang ago 1908 · QING_1889).';
    return {
      ...res,
      o: 'QING',
      fac: 'Neutrale',
      name: isMongolia
        ? 'Mongolia Esterna / Urga (Impero Qing — Pre-1911!)'
        : isTuva
          ? 'Urjanchaj / Tuva (Impero Qing — Pre-1911!)'
          : isTibet
            ? 'Tibet / Lhasa (Sovranità Qing · XIII Dalai Lama in Viaggio da Pechino)'
            : res.name,
      adminEntity: isTibet
        ? 'Impero Qing — Tibet (XIII Dalai Lama in Rientro da Pechino · QING_1889)'
        : 'Impero Qing — Puyi / Reggente Principe Chun (Yuan Shikai Ancora in Carica · QING_1889)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. PROTETTORATI RUSSI IN ASIA CENTRALE & IMPERO RUSSO (STOLYPIN, IZVOLSKIJ, BUCHLAU, STRETTA FINLANDESE!) ──
  if (BUKHARA_EMIR_DIC1908_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1908_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Muhammad Rahim Khan II · Co-flag RUS_EMP)" };
  }
  if (
    RUS_EMP_POLAND_DIC1908_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1908_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const isFin = fid.startsWith('FI') || fid.startsWith('FIN_HIST_');
    const note = isFin
      ? '31 Dicembre 1908: Granducato di Finlandia (Impero Russo · Dieta sciolta da Stolypin nella stretta russificatrice del 1908).'
      : '31 Dicembre 1908: Impero Russo — Zar Nicola II · PM Pëtr Stolypin · Est. Aleksandr Izvolskij (incontro di Buchlau 15–16 set e scontro diplomatico sulla Crisi Bosniaca · NESSUN Accordo di Racconigi fino a ott 1909! · San Pietroburgo · RUS_EMP_1896).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1908)' : res.name,
      adminEntity: 'Impero Russo — Nicola II / Pëtr Stolypin / A. Izvolskij (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA (PICCOLA TIRANNIA · TABRIZ ASSEDIATA SENZA RUSSI! · PETROLIO MASJED SOLEYMAN SENZA APOC!) ──
  if (fid.startsWith('IRN_')) {
    const isTabriz = fid === 'IRN_EAZ' || fid === 'IRN_WAZ';
    const isKhuzestan = fid === 'IRN_KHZ';
    const note = isTabriz
      ? '31 Dicembre 1908 (anti-anacronismo critico!): Tabriz / Azerbaigian Persiano — roccaforte dei costituzionalisti (Sattar Khan e Bagher Khan) assediata dalle forze realiste di Mohammad Ali Shah durante la Piccola Tirannia. NESSUNA occupazione militare russa di Tabriz ancora in atto (le truppe russe entreranno solo nell’aprile 1909!).'
      : isKhuzestan
        ? '31 Dicembre 1908 (anti-anacronismo!): Khuzestan (Masjed Soleyman) — il 26 maggio 1908 è stato scoperto un grande giacimento petrolifero commerciale (concessione D’Arcy), ma la Anglo-Persian Oil Company NON è ancora stata fondata (costituzione solo il 14 aprile 1909!).'
        : '31 Dicembre 1908 (anti-anacronismo critico!): Impero di Persia — Guerra Civile Costituzionale / Piccola Tirannia (Estebdad-e Saghir): il 23 giugno 1908 lo scià Mohammad Ali Qajar ha bombardato e sciolto il Primo Majlis a Teheran. Mohammad Ali Shah è ANCORA SUL TRONO (deposto solo il 16 luglio 1909! · IRN_1907).';
    return {
      ...res,
      o: 'IRN',
      fac: 'Neutrale',
      adminEntity: isTabriz
        ? 'Persia Qajar — Tabriz Costituzionalista Assediata (Sattar Khan · NO Truppe Russe fino ad Apr 1909!)'
        : isKhuzestan
          ? 'Impero di Persia — Khuzestan / Masjed Soleyman (Petrolio Mag 1908 · Pre-APOC Apr 1909)'
          : 'Impero di Persia — Mohammad Ali Shah Qajar (Piccola Tirannia · Pre-Deposizione Lug 1909!)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. IMPERO OTTOMANO (MEDIO ORIENTE, FERROVIA HEJAZ MEDINA, AL-HASA, YEMEN), CIPRO & ARABIA ──
  if (fid.startsWith('CY_')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)' };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Doha / Qatar (Pre-Convenzione 1913 · Co-flag UK)' };
  }
  if (OTTOMAN_MID_EAST_DIC1908_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isYem = fid === 'HB_YEMEN' || fid.startsWith('YE');
    const note = isYem
      ? '31 Dicembre 1908: Vilayet ottomano dello Yemen in tensione con l’Imam Yahya (Sultano Abdul Hamid II · Trattato di Daan solo ott 1911!).'
      : '31 Dicembre 1908: Impero Ottomano — Sultano Abdul Hamid II ANCORA SUL TRONO (Seconda Era Costituzionale · Gran Visir Mehmed Kâmil Pascià · Ferrovia dell’Hejaz inaugurata fino a Medina il 1° set 1908!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isYem ? 'Impero Ottomano — Vilayet dello Yemen (Abdul Hamid II)' : 'Impero Ottomano — Abdul Hamid II / Mehmed Kâmil Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1908, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Sultano Abdul Hamid II / Mehmed Kâmil Pascià' };
  }

  // ── 8. MAROCCO (VITTORIA ABD AL-HAFID AGO 1908 · CHAOUIA/OUJDA FRA · NO GUERRA MELILLA 1909!) ──
  if (fid === 'TANGER' || fid === 'ES_RIF' || fid === 'HB_MOROCCO' || /^MA\d+$/.test(fid)) {
    const isFra = fid === 'MA02' || fid === 'MA06';
    const isSpr = fid === 'ES_RIF';
    const note = isFra
      ? '31 Dicembre 1908: Sultanato del Marocco (nuovo Sultano Abd al-Hafid dopo la sconfitta di Abd al-Aziz presso Marrakech nell’agosto 1908 · MAR_1666) con presidio militare francese nella Chaouia (Casablanca) e ad Oujda (co-flag FRA).'
      : isSpr
        ? '31 Dicembre 1908 (anti-anacronismo!): Sultanato del Marocco — la Spagna è ANCORA limitata ai presidi storici costieri (Ceuta, Melilla); NESSUNA campagna espansiva spagnola nel Rif fino alla Guerra di Melilla del luglio 1909! (MAR_1666).'
        : '31 Dicembre 1908: Sultanato Alawide del Marocco — Abd al-Hafid emerge come sultano indipendente de facto a Fès e Marrakech dopo la sconfitta di Abd al-Aziz (ago 1908 · MAR_1666 senza stella verde).';
    return {
      ...res,
      o: 'MAR',
      fac: 'Neutrale',
      adminEntity: isFra
        ? 'Sultanato del Marocco — Abd al-Hafid · Presidio FRA Chaouia/Oujda (Co-flag FRA)'
        : isSpr
          ? 'Sultanato del Marocco — Abd al-Hafid (Presidi Storici SPR Ceuta/Melilla · Pre-Campagna Rif 1909!)'
          : 'Sultanato del Marocco — Abd al-Hafid (MAR_1666)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. SULTANATO DEL WADAI INDIPENDENTE (TD_OD/WF/SI/SA/BA) & CONGO FRANCESE PRE-AEF (TD_* RESTANTI + AEF_*), SUDAFRICA PRE-UNIONE (UK!), COLONIE TEDESCHE ──
  if (WADAI_SULTANATE_1908_FIDS.has(fid)) {
    const wLabel = WADAI_PROVINCE_LABELS[fid] || 'Sultanato del Wadai (Indipendente — Abéché)';
    const note = `31 Dicembre 1908 (anti-anacronismo critico!): ${wLabel} — il Sultanato del Wadai (Kolak Dud Murra, capitale Abéché) resta uno Stato sovrano indipendente del Sahel centrale al 31 dicembre 1908 dopo le battaglie di Dokotchi (29 mag) e Djohamé (16 giu); la capitale Abéché cadrà alle colonne francesi solo il 2 giugno 1909!`;
    return {
      ...res,
      o: 'WADAI',
      fac: 'Neutrale',
      name: wLabel,
      adminEntity: 'Sultanato del Wadai — Kolak Dud Murra (Capitale Abéché · Indipendente fino al 2 Giu 1909!)',
      note,
      historicalContext: note,
    };
  }
  if (CONGO_FRA_DIC1908_FIDS.has(fid) || fid.startsWith('TD_')) {
    const isChad = fid === 'AEF_TD' || fid.startsWith('TD_');
    const note = isChad
      ? '31 Dicembre 1908 (anti-anacronismo critico!): Congo Francese — Territorio Militare del Ciad occidentale (Fort-Lamy), a ovest del Sultanato indipendente del Wadai (Abéché · TD_OD/WF/SI/SA/BA ancora WADAI fino al 2 giugno 1909 · NESSUNA AEF fino al 15 gennaio 1910!).'
      : '31 Dicembre 1908 (anti-anacronismo!): Congo Francese (Gabon, Medio Congo, Ubangi-Sciari, Ciad occ. · Brazzaville) — NON ancora trasformato in Africa Equatoriale Francese (decreto 15 gennaio 1910 · NESSUN Neukamerun!).';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity: isChad
        ? 'Congo Francese — Territoire Militaire du Tchad (Fort-Lamy · Pre-AEF 15 Gen 1910!)'
        : 'Congo Francese — Pre-AEF (Decreto AEF solo 15 Gen 1910 · Brazzaville)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1908: Walvis Bay — exclave portuale della Colonia del Capo (Impero Britannico UK · Convenzione Nazionale sudafricana riunita da ott 1908 · NESSUN South Africa Act fino al set 1909!).";
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Walvis Bay (Exclave Portuale — Colonia del Capo / Impero Britannico)',
      adminEntity: 'Impero Britannico — Colonia del Capo / Walvis Bay (Pre-South Africa Act 1909!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SAF' || fid === 'HIST_XX_SOUTH_AFRICA' || (res.o === 'SAF' && fid !== 'SAF_SWA')) {
    const note = '31 Dicembre 1908 (anti-anacronismo critico!): Sudafrica Britannico — 4 colonie britanniche autogovernate separate (Colonia del Capo, Natal, Transvaal e Orange River Colony · Re Edoardo VII); la Convenzione Nazionale si è riunita dall’ottobre 1908 ma NESSUN South Africa Act è stato ancora approvato (set 1909) né esiste l’Unione Sudafricana (mag 1910)!';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Sudafrica Britannico (4 Colonie Separate: Capo, Natal, Transvaal & Orange — Pre-1909!)',
      adminEntity: 'Impero Britannico — 4 Colonie Sudafricane Separate (Convenzione Nazionale Ott 1908)',
      note,
      historicalContext: note,
    };
  }
  if (NGA_NORTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Protettorato della Nigeria Settentrionale (UK · NGA_NORTH_1900)' };
  }
  if (NGA_SOUTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (UK · NGA_SOUTH_1900)' };
  }
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = '31 Dicembre 1908: Kamerun tedesco nei confini originali pre-1911 (NESSUN Neukamerun · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Senza Neukamerun · GER_1871)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1908: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · Windhoek · Gov. Bruno von Schuckmann) — colonia integra dell'Impero Tedesco (GER_1871); solo Walvis Bay appartiene alla Colonia del Capo britannica.";
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Africa del Sud-Ovest Tedesca (Windhoek — Integra)',
      adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (Gov. B. von Schuckmann · GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1908_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Herbertshöhe · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1908_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (PM Andrew Fisher · Melbourne)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882) & LIBIA 100% OTTOMANA ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1908: Chedivato d'Egitto — sovranità nominale ottomana de iure / occupazione britannica de facto (Chedivè Abbas II Hilmi · Console Gen. UK Sir Eldon Gorst · EGY_1882 · Co-flag UK).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (Sir Eldon Gorst · EGY_1882)", note, historicalContext: note };
  }
  if (LIBYA_ALL_TUR_DIC1908.has(fid)) {
    const isIntCyr = fid === 'LYKF' || fid === 'LYWA' || fid === 'LYJA' || fid === 'LYMJ';
    const note = '31 Dicembre 1908: Libia (Vilayet di Tripolitania, Sangiaccato di Bengasi e Fezzan) interamente parte dell’Impero Ottomano (Sultano Abdul Hamid II · pre-1911).';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: isIntCyr
        ? 'Impero Ottomano — Cirenaica Interna (Influenza Senussita · Co-flag SENUSSI)'
        : 'Impero Ottomano — Vilayet di Tripolitania & Bengasi (Abdul Hamid II)',
      note,
      historicalContext: note,
    };
  }

  // ── 11. IMPERO DI COREA (ITŌ HIROBUMI VIVO!), GIAPPONE (ROOT–TAKAHIRA), INDIA (PRE-MORLEY-MINTO) & AUSTRALIA (FISHER!) ──
  if (feature?.properties?.REGION_KIND === 'KOREA_PROVINCE' || fid.startsWith('KR') || fid.startsWith('KP')) {
    const note = '31 Dicembre 1908 (anti-anacronismo critico!): Impero di Corea (Daehan Jeguk · capitale Hanseong / Seul · Imperatore Sunjong · bandiera Taegeukgi imperiale KOR_1897) sotto Protettorato Giapponese — Residente Generale Itō Hirobumi ANCORA VIVO E IN CARICA (sarà assassinato a Harbin solo il 26 ottobre 1909 · annessione Chōsen solo ago 1910! · Co-flag JAP_RES_KOR).';
    return {
      ...res,
      o: 'KOR_EMP',
      fac: 'Alleati',
      adminEntity: 'Impero di Corea (Daehan Jeguk · Protettorato JAP · Residente Gen. Itō Hirobumi · KOR_1897)',
      note,
      historicalContext: note,
    };
  }
  if (res.o === 'JAP') {
    const note = '31 Dicembre 1908: Impero del Giappone — Imperatore Meiji · PM Katsura Tarō (dal 14 lug 1908 dopo Saionji) · Accordo Root–Takahira con gli USA (30 nov 1908) · Protettorato su Corea (Itō Hirobumi vivo).';
    return { ...res, o: 'JAP', fac: 'Alleati', adminEntity: 'Impero del Giappone — Meiji / Katsura Tarō (Accordo Root–Takahira 30 Nov)', note, historicalContext: note };
  }
  if (res.o === 'RAJ') {
    const note = '31 Dicembre 1908 (anti-anacronismo!): India Britannica — Viceré Lord Minto · NESSUNA Riforma Morley–Minto ancora approvata (Indian Councils Act solo maggio 1909!); Bengala diviso (1905) e capitale Calcutta.';
    return { ...res, o: 'RAJ', fac: 'Alleati', adminEntity: 'Impero Indiano (British Raj · Lord Minto · Pre-Morley-Minto Mag 1909 · Calcutta)', note, historicalContext: note };
  }
  if (res.o === 'AST') {
    const note = "31 Dicembre 1908 (anti-anacronismo!): Commonwealth dell'Australia — PM laburista Andrew Fisher (succeduto a Deakin nel nov 1908); Seat of Government Act 1908 (dic 1908) sceglie Yass–Canberra ma l'area resta nel NSW fino al 1° gen 1911; capitale provvisoria Melbourne.";
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — PM Andrew Fisher (Seat of Government Act Dic 1908 · Melbourne)", note, historicalContext: note };
  }
  if (res.o === 'CAN') {
    const note = '31 Dicembre 1908: Dominion del Canada — PM liberale Sir Wilfrid Laurier (CAN_1868 · tricentenario di Québec lug 1908).';
    return { ...res, o: 'CAN', fac: 'Alleati', adminEntity: 'Dominion del Canada — PM Sir Wilfrid Laurier (CAN_1868)', note, historicalContext: note };
  }

  // ── 12. AMERICHE (USA 46★ ROOSEVELT ANCORA PRES., CUBA GOV. PROVV. USA, GÓMEZ VEN, PENA BRA, ZELAYA NIC!) ──
  if (fid === 'US_NM' || fid === 'US_AZ') {
    const label = fid === 'US_NM'
      ? 'Territorio del Nuovo Messico (USA 46★ · Pre-Stato 1912!)'
      : "Territorio dell'Arizona (USA 46★ · Pre-Stato 1912!)";
    const note = `31 Dicembre 1908: ${label} — bandiera USA a 46 stelle (adottata 4 lug 1908 dopo l'Oklahoma) · Theodore Roosevelt ancora Presidente in carica (Taft eletto 3 nov, giurerà solo il 4 marzo 1909!).`;
    return { ...res, o: 'USA', fac: 'Neutrale', name: label, adminEntity: "Stati Uniti d'America — Territorio (46★ · Pres. Theodore Roosevelt)", note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1908 (anti-anacronismo critico!): Stati Uniti — bandiera a 46 stelle adottata il 4 luglio 1908 (Oklahoma · USA_46) · Theodore Roosevelt ANCORA PRESIDENTE IN CARICA (William Howard Taft ha vinto le elezioni il 3 novembre ma giurerà solo il 4 marzo 1909!) · Accordo Root–Takahira (30 nov 1908) · Seconda Occupazione Provvisoria di Cuba.";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. Theodore Roosevelt (46★ · Taft Eletto, Giura 4 Mar 1909!)", note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') {
    const note = '31 Dicembre 1908 (anti-anacronismo critico!): Repubblica di Cuba ANCORA SOTTO GOVERNO PROVVISORIO MILITARE DEGLI STATI UNITI (Seconda Occupazione USA dal set 1906 · Governatore Charles Edward Magoon · co-flag USA_46 · cessazione e passaggio a José Miguel Gómez solo il 28 gennaio 1909!).';
    return {
      ...res,
      o: 'CUB',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cuba — Governo Provvisorio Militare USA (Gov. C. E. Magoon · Co-flag USA · Fine 28 Gen 1909!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'MX_VER' || res.o === 'MEX') {
    const note = '31 Dicembre 1908: Messico — Porfirio Díaz al potere in piena pace (intervista Creelman del marzo 1908 che apre le attese elettorali per il 1910 · ZERO Rivoluzione · MEX_1893).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Porfirio Díaz (Intervista Creelman 1908 · MEX_1893)', note, historicalContext: note };
  }
  if (res.o === 'NIC' || fid === 'HIST_XX_NICARAGUA') {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Repubblica del Nicaragua — Pres. liberale José Santos Zelaya ANCORA SALDAMENTE AL POTERE (Nota Knox e dimissioni solo nel dicembre 1909! · NO occupazione USA).';
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua — Pres. José Santos Zelaya (Pre-Nota Knox Dic 1909!)', note, historicalContext: note };
  }
  if (res.o === 'VEN' || fid.startsWith('VE')) {
    const note = '31 Dicembre 1908 (svolta storica!): Stati Uniti del Venezuela — colpo di Stato del 19 dicembre 1908: approfittando del viaggio medico in Europa di Cipriano Castro, il vicepresidente Juan Vicente Gómez assume il potere a Caracas inaugurando il suo lungo regime (VEN_1905).';
    return { ...res, o: 'VEN', fac: 'Neutrale', adminEntity: 'Stati Uniti del Venezuela — Golpe Juan Vicente Gómez (19 Dic 1908 · VEN_1905)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (José Domingo de Obaldía dal 1° Ott 1908 · Canale in Costruzione)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (François C. Antoine Simon dal 17 Dic 1908 · Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Ramón Cáceres · Pienamente Sovrana)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1908 (anti-anacronismo critico!): Regno del Siam — Re Chulalongkorn (Rama V) regnante (SIA_1855); i 4 sultanati malesi settentrionali (Kedah, Perlis, Kelantan e Terengganu) sono ANCORA sotto alta sovranità siamese fino al Trattato di Bangkok del 10 marzo 1909!';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam — Re Chulalongkorn / Rama V (Inclusi 4 Sultanati Malesi · SIA_1855)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Arthur Barclay · Neutrale)' };
  if (res.o === 'BRA') {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Stati Uniti del Brasile — Pres. Afonso Pena ANCORA VIVO E IN CARICA (morirà solo il 14 giugno 1909 · NESSUN trattato confinario 1909 ancora firmato!).';
    return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile — Pres. Afonso Pena (Vivo fino al 14 Giu 1909!)', note, historicalContext: note };
  }
  if (res.o === 'ARG') {
    const note = '31 Dicembre 1908: Repubblica Argentina — Pres. José Figueroa Alcorta.';
    return { ...res, o: 'ARG', fac: 'Neutrale', adminEntity: 'Repubblica Argentina — Pres. José Figueroa Alcorta', note, historicalContext: note };
  }
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Ismael Montes · Pre-Villazón Ago 1909)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Manuel Estrada Cabrera)' };
  if (res.o === 'SPR') {
    const note = '31 Dicembre 1908 (anti-anacronismo!): Regno di Spagna — Re Alfonso XIII · PM conservatore Antonio Maura (NESSUNA Semana Trágica di Barcellona né campagna del Rif fino al luglio 1909! · SPR_1785).';
    return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Alfonso XIII / Antonio Maura (Pre-1909 · SPR_1785)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bernhard von Bülow (GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    const note = '31 Dicembre 1908: Regno Unito — Re Edoardo VII (Sassonia-Coburgo-Gotha) · PM H. H. Asquith (dall’apr 1908 dopo Campbell-Bannerman) · Canc. Scacchiere David Lloyd George · Est. Sir Edward Grey.';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Re Edoardo VII / H. H. Asquith)', note, historicalContext: note };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle Attivo)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana de facto' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Robert Bond · Pre-Morris Mar 1909 · NFLD_1904)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Impero Britannico)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Re Prithvi Bir Bikram Shah · PM Chandra Shumsher)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    const note = '31 Dicembre 1908: Somalia Italiana (Benadir) — Convenzione Italo-Etiopica di Confine del 16 maggio 1908 (demarcazione sul terreno incerta · Governo Giovanni Giolitti).';
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana / Benadir (Convenzione Confine 16 Mag 1908 · Giolitti)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea (Governo Giovanni Giolitti)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note = "31 Dicembre 1908: Impero d'Etiopia — Convenzione Italo-Etiopica di confine (16 mag 1908); Menelik II colpito da ictus e sempre più infermo (nessuna proclamazione definitiva di Lij Iyasu ancora eseguita).";
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia — Menelik II (Convenzione Confine 16 Mag 1908)", note, historicalContext: note };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const isStrait = fid === 'ITG13' || fid === 'ITF65';
    const itaNote = isStrait
      ? "31 Dicembre 1908: Stretto di Messina (Messina e Reggio Calabria) — tre giorni dopo il devastante terremoto e maremoto del 28 dicembre 1908 (decine di migliaia di vittime; soccorsi internazionali e mobilitazione del Governo Giolitti)."
      : "31 Dicembre 1908 (anti-anacronismo!): Regno d'Italia — Re Vittorio Emanuele III · PM Giovanni Giolitti · Est. Tommaso Tittoni (Sidney Sonnino solo dic 1909! · NESSUN Accordo di Racconigi fino a ott 1909!) · Convenzione Italo-Etiopica (16 mag) & Terremoto di Messina e Reggio Calabria (28 dic 1908).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: isStrait ? "Regno d'Italia — Stretto di Messina (Terremoto 28 Dic 1908 · Giolitti)" : "Regno d'Italia — Triplice Alleanza (Giovanni Giolitti / T. Tittoni)", note: itaNote, historicalContext: itaNote };
  }
  if (res.o === 'FRA') {
    const fraNote = '31 Dicembre 1908 (anti-anacronismo!): Terza Repubblica Francese — Pres. Armand Fallières · PM Georges Clemenceau (Aristide Briand solo lug 1909!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Georges Clemenceau', note: fraNote, historicalContext: fraNote };
  }
  if (res.o === 'UK') {
    const ukNote = "31 Dicembre 1908: Impero Britannico — Re Edoardo VII (Sassonia-Coburgo-Gotha) · PM H. H. Asquith (dal apr 1908 dopo Campbell-Bannerman) · Lloyd George / Sir Edward Grey · 4 Colonie Sudafricane Separate (Pre-South Africa Act 1909!).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Re Edoardo VII / H. H. Asquith', note: ukNote, historicalContext: ukNote };
  }
  return res;
}
