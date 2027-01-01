/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1909
 * (STEP_DIC_1909 = 119, nuova prima tappa cronologica assoluta, 120 fasi totali —
 * apogeo della Belle Époque Edoardiana, Impero di Corea sotto protettorato giapponese,
 * Sudafrica pre-Unione, Regno del Portogallo monarchico & Impero Qing 100% intatto).
 *
 * Architettura anti-leak:
 * - applyDec1909Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Punti critici rispetto al 31 Dic 1910 (STEP_DIC_1910 = 118):
 *   1. Impero di Corea (Daehan Jeguk — KOR_EMP) ANCORA ESISTENTE come protettorato giapponese!
 *      - Intera penisola coreana = KOR_EMP (Taegeukgi imperiale KOR_1897 · co-flag JAP · Imperatore Sunjong ·
 *        Residente Generale Sone Arasuke dopo l'assassinio di Itō Hirobumi a Harbin il 26 ott 1909 ·
 *        annessione giapponese Chōsen solo il 22/29 agosto 1910!).
 *   2. Sudafrica Britannico PRE-UNIONE (ZERO Unione Sudafricana fino al 31 maggio 1910!):
 *      - Capo (inclusa Walvis Bay), Natal, Transvaal e Orange River Colony = UK (4 colonie britanniche separate;
 *        South Africa Act promulgato il 20 set 1909, in vigore solo dal 31 mag 1910!).
 *      - Africa del Sud-Ovest Tedesca (SAF_SWA) = GER (Windhoek · Gov. Bruno von Schuckmann).
 *   3. Regno del Portogallo ANCORA MONARCHIA COSTITUZIONALE (ZERO Repubblica fino al 5 ottobre 1910!):
 *      - Re Manuel II · PM Francisco da Veiga Beirão (22 dic 1909) · bandiera reale blu-bianca POR_1830!
 *   4. Congo Francese PRE-AEF (decreto istitutivo dell'Africa Equatoriale Francese solo il 15 gennaio 1910!):
 *      - Gabon, Medio Congo, Ubangi-Sciari e Ciad (Wadai / Abéché occupata giu 1909) = FRA (Congo Français · NO Neukamerun!).
 *   5. Principato del Montenegro (Knjaževina Crna Gora — Principe Nicola I · elevazione a Regno solo 28 ago 1910!).
 *   6. Impero Qing 100% INTATTO (Puyi imperatore bambino · Reggente Principe Chun / Zaifeng · Yuan Shikai destituito 2 gen 1909 ·
 *      Assemblee Provinciali ott 1909 · 13° Dalai Lama rientrato a Lhasa il 25 dic 1909 mentre Zhao Erfeng avanza nel Kham ·
 *      ZERO Xinhai, Mongolia Esterna & Urjanchaj/Tuva QING!).
 *   7. Impero Ottomano 100% INTATTO (Sultano Mehmed V dopo l'Incidente del 31 Marzo / deposizione Abdülhamid II 27 apr 1909 ·
 *      Gran Visir Hüseyin Hilmi Pascià — İbrahim Hakkı solo 12 gen 1910! · riconoscimento annessione Bosnia feb & indipendenza Bulgaria apr ·
 *      Libia 22 province, Dodecaneso, Balcani, Al-Hasa & Yemen 100% TUR!).
 *   8. Leadership 1909 anti-anacronismo 1910:
 *      - UK: Re Edoardo VII (vivo fino al 6 mag 1910!) · PM H. H. Asquith (People's Budget bocciato dai Lord il 30 nov 1909).
 *      - RAJ: Viceré Lord Minto (Riforme Morley–Minto mag 1909 · Calcutta capitale · Bengala diviso).
 *      - SIA: Re Chulalongkorn / Rama V (vivo fino al 23 ott 1910 · Trattato Anglo-Siamese 10 mar 1909 · SIA_1855).
 *      - ITA: PM Sidney Sonnino (Governo Sonnino II, 11 dic 1909 – 31 mar 1910 · Esteri Francesco Guicciardini · Pace!).
 *      - GER: Guglielmo II · Cancelliere Theobald von Bethmann Hollweg (dal 14 lug 1909 dopo Bülow).
 *      - BEL: Re Alberto I (salito al trono il 23 dic 1909 dopo morte Leopoldo II 17 dic 1909 · Congo Belga dal nov 1908).
 *      - RUS_EMP: Zar Nicola II · PM Pëtr Stolypin · Esteri Aleksandr Izvolskij (Sazonov solo set 1910 · Accordo di Racconigi ott 1909).
 *      - IRN: Ahmad Shah Qajar (incoronato 16 lug 1909 · Reggente Azod ol-Molk · truppe russe a Tabriz/Azerbaigian).
 *      - GRE: Re Giorgio I · PM Kyriakoulis Mavromichalis (Colpo di Goudi 28 ago 1909 · Venizelos solo ott 1910).
 *      - SPR: Re Alfonso XIII · PM Segismundo Moret (21 ott 1909 dopo Semana Trágica & Melilla · Canalejas solo feb 1910).
 *      - AST: PM Alfred Deakin (Governo Fusion giu 1909 · capitale Melbourne · Fisher solo apr 1910).
 *      - MEX: Porfirio Díaz in piena pace (Vertice Taft–Díaz ott 1909 · ZERO Rivoluzione fino al 20 nov 1910!).
 *      - BRA: Pres. Nilo Peçanha (giu 1909 dopo morte Afonso Pena · Hermes da Fonseca solo nov 1910).
 *      - ARG: Pres. José Figueroa Alcorta (Sáenz Peña solo ott 1910).
 *      - NIC: Pres. José Madriz (21 dic 1909 dopo Nota Knox & dimissioni Zelaya · NO Estrada / NO Marines USA!).
 *      - ETH: Menelik II invalido (ott 1909) · Reggenza de facto Imperatrice Taytu Betul (emarginata solo mar 1910!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1909 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1909_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1909_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1909_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1909_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1909_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Europa Ottomana 100% Intatta al 31 Dicembre 1909 (PRE-Guerre Balcaniche & PRE-Guerra Italo-Turca!)
const TUR_BALKANS_INTACT_DIC1909_FIDS = new Set([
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

const CRETE_STATE_DIC1909_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Libia 100% OTTOMANA al 31 Dicembre 1909 (TUTTE le 22 province LY* — NO Guerra Italo-Turca fino al 29 set 1911!)
const LIBYA_ALL_TUR_DIC1909 = new Set([
  'LYTB', 'LYMB', 'LYBA', 'LYDR', 'LYBU',
  'LYMI', 'LYNQ', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD',
  'LYKF', 'LYWA', 'LYJA', 'LYMJ',
]);

const BUKHARA_EMIR_DIC1909_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1909_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_DIC1909_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1909_TUR_FIDS = new Set([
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

// Impero Qing 100% INTATTO al 31 Dicembre 1909 (ZERO Xinhai! TUTTE le province + Tibet + Mongolia Esterna + Tuva!)
const QING_ALL_DIC1909_FIDS = new Set([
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

const GERMAN_NEW_GUINEA_DIC1909_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1909_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const POR_COLONIES_DIC1909 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

const CONGO_FRA_DIC1909_FIDS = new Set(['AEF_GA', 'AEF_CG', 'AEF_CF', 'AEF_TD']);

export function applyDec1909Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. EUROPA OCCIDENTALE & NORDICA (BELLE ÉPOQUE EDOARDIANA · PACE) ──
  if (fid === 'BE336') {
    const note = '31 Dicembre 1909: Eupen-Malmedy (Impero Tedesco, Provincia del Reno · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    const note = '31 Dicembre 1909: Regno del Belgio — Re Alberto I salito al trono il 23 dicembre 1909 dopo la morte di Leopoldo II (17 dic); Congo Belga annesso dal nov 1908.';
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Re Alberto I (Dal 23 Dic 1909 · Neutralità 1839)', note, historicalContext: note };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale (Granduca Guglielmo IV)' };
  }
  if (FRA_PEACETIME_DIC1909_FIDS.has(fid)) {
    const note = '31 Dicembre 1909: Terza Repubblica Francese — Pres. Armand Fallières · PM Aristide Briand (dal 24 lug 1909 dopo Clemenceau).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Aristide Briand', note, historicalContext: note };
  }
  if (GER_FRONTIER_DIC1909_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? '31 Dicembre 1909: Reichsland Elsaß-Lothringen — privo della Costituzione e del Landtag bicamerale (solo 31 maggio 1911).'
      : '31 Dicembre 1909: Impero Tedesco — Triplice Alleanza (Guglielmo II · Canc. Theobald von Bethmann Hollweg dal 14 lug 1909 · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bethmann Hollweg (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Re Federico VIII · Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1909: Kristiania, capitale del Regno di Norvegia (pre-Oslo 1925 · Re Haakon VII / PM Gunnar Knudsen).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Re Haakon VII / Gunnar Knudsen)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = '31 Dicembre 1909: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (100% INTEGRO — ANNESS. BOSNIA RICONOSCIUTA FEB/MAR 1909!) ──
  if (
    AHE_ITALY_BORDER_DIC1909_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1909_FIDS.has(fid) ||
    isAheGaliciaKresy(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const overrideName =
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale / Val di Ledro / Ala / Avio (AHE)' : res.name;
    const isBosnia = fid.startsWith('BA_') || fid === 'YUG_HIST_BOSNIA';
    const note = isBosnia
      ? '31 Dicembre 1909: Bosnia-Erzegovina — annessione austro-ungarica formalmente riconosciuta dall’Impero Ottomano (feb 1909) e dalle grandi potenze / Serbia (mar 1909).'
      : '31 Dicembre 1909: Impero Austro-Ungarico — Francesco Giuseppe I · Est. Alois Lexa von Aehrenthal · PM Austria Richard von Bienerth / PM Ungheria Sándor Wekerle (Khuen-Héderváry solo gen 1910!).';
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Aehrenthal / Bienerth / Wekerle (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. BALCANI & EUROPA OTTOMANA 100% INTATTA (HÜSEYİN HİLMİ PASCIA!) ──
  if (TUR_BALKANS_INTACT_DIC1909_FIDS.has(fid)) {
    const isDodec = fid === 'EL421';
    const isAlb = fid.startsWith('AL') || fid === 'YUG_HIST_KOSOVO';
    const note = isDodec
      ? '31 Dicembre 1909: Dodecaneso (Rodi, Coo, Lero...) interamente parte dell’Impero Ottomano (occupazione ITA solo 1912!).'
      : isAlb
        ? '31 Dicembre 1909: vilayet albanesi e Kosovo integralmente parte dell’Impero Ottomano (tensioni con i Giovani Turchi; rivolta del 1910 non ancora scoppiata!).'
        : '31 Dicembre 1909: Europa ottomana 100% intatta — Sultano Mehmed V (dal 27 apr 1909 dopo deposizione di Abdülhamid II) · Gran Visir Hüseyin Hilmi Pascià (İbrahim Hakkı solo 12 gen 1910!).';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: isDodec ? 'Dodecaneso / Rodi (Impero Ottomano — Pre-1912!)' : res.name,
      adminEntity: 'Impero Ottomano — Mehmed V / Hüseyin Hilmi Pascià',
      note,
      historicalContext: note,
    };
  }
  if (CRETE_STATE_DIC1909_FIDS.has(fid)) {
    const note = '31 Dicembre 1909: Stato Cretese autonomo sotto alta sovranità nominale dell’Impero Ottomano (ritiro contingenti internazionali lug 1909 · CRETE_1898 · co-flag TUR · pre-Enosis 1913!).';
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Alta Sovranità Ottomana (CRETE_1898 · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    const note = '31 Dicembre 1909 (anti-anacronismo critico!): Principato del Montenegro (Knjaževina Crna Gora · Principe Nicola I Petrović-Njegoš · Bandiera di Stato MNE_1905 con aquila bicipite e monogramma H.I. — NON ancora Regno fino al 28 agosto 1910!).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Principato del Montenegro — Principe Nicola I (MNE_1905 · Pre-Regno 28 Ago 1910!)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22')) {
    const note = '31 Dicembre 1909: Regno di Serbia — Re Pietro I / PM Nikola Pašić (accettazione formale annessione Bosnia mar 1909 · confini pre-1912).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Confini Pre-1912 (Re Pietro I / Nikola Pašić)', note, historicalContext: note };
  }
  if (fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && !fid.startsWith('BG413') && !fid.startsWith('BG424') && !fid.startsWith('BG425') && res.o === 'BUL')) {
    const note = (fid === 'BG325' || fid === 'BG332')
      ? '31 Dicembre 1909: Dobrugia Meridionale parte del Regno di Bulgaria (cessione alla Romania solo ago 1913).'
      : '31 Dicembre 1909: Regno di Bulgaria — Zar Ferdinando I / PM Aleksandar Malinov (indipendenza formalmente riconosciuta dall’Impero Ottomano e dalle Potenze nell’aprile 1909!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Zar Ferdinando I / Aleksandar Malinov', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1909: Regno di Romania — Re Carlo I / PM Ion I. C. Brătianu (confini pre-1913, senza Dobrugia Meridionale).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I / Ion I. C. Brătianu', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && !TUR_BALKANS_INTACT_DIC1909_FIDS.has(fid) && !CRETE_STATE_DIC1909_FIDS.has(fid)) {
    const note = '31 Dicembre 1909 (anti-anacronismo!): Regno di Grecia — Re Giorgio I · PM Kyriakoulis Mavromichalis sotto tutela della Lega Militare dopo il Colpo di Goudi (28 ago 1909 · Eleftherios Venizelos diventerà PM solo il 18 ott 1910! · GRE_1863).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / K. Mavromichalis (Post-Goudi · GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1909: Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana · PM italiano Sidney Sonnino).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Sidney Sonnino / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1909.has(fid)) {
    const note = '31 Dicembre 1909 (anti-anacronismo critico!): Regno del Portogallo ANCORA MONARCHIA COSTITUZIONALE — Re Manuel II · PM Francisco da Veiga Beirão (dal 22 dic 1909) · bandiera reale bicolore blu-bianca POR_1830 (Rivoluzione Repubblicana solo il 5 ottobre 1910!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Regno del Portogallo — Re Manuel II / Veiga Beirão (Monarchia · POR_1830!)', note, historicalContext: note };
  }

  // ── 4. IMPERO QING 100% INTATTO (CINA PROPRIA + MANCIURIA + XINJIANG + TIBET + MONGOLIA ESTERNA + URJANCHAJ/TUVA!) ──
  if (QING_ALL_DIC1909_FIDS.has(fid)) {
    const isTibet = fid === 'CHN_TIBET';
    const isMongolia = fid === 'HIST_XX_MONGOLIA';
    const isTuva = fid === 'SOV_ADM1_RUS_55_TUVA';
    const note = isTibet
      ? '31 Dicembre 1909: Tibet sotto alta sovranità Qing — il 13° Dalai Lama è rientrato a Lhasa il 25 dicembre 1909 mentre le colonne di Zhao Erfeng avanzano dal Kham (ingresso militare Qing a Lhasa e fuga a Darjeeling solo nel febbraio 1910! · QING_1889).'
      : isMongolia
        ? '31 Dicembre 1909: Mongolia Esterna (Urga) pienamente parte dell’Impero Qing (indipendenza del Bogd Khan solo il 29 dic 1911!).'
        : isTuva
          ? '31 Dicembre 1909: Urjanchaj / Tuva pienamente sotto sovranità dell’Impero Qing (NO protettorato russo fino al 1914!).'
          : '31 Dicembre 1909: Impero Qing 100% intatto — Imp. bambino Puyi, Principe Chun (Zaifeng) reggente, Yuan Shikai destituito il 2 gennaio 1909; convocate le Assemblee Provinciali (ott 1909 · QING_1889).';
    return {
      ...res,
      o: 'QING',
      fac: 'Neutrale',
      name: isMongolia
        ? 'Mongolia Esterna / Urga (Impero Qing — Pre-1911!)'
        : isTuva
          ? 'Urjanchaj / Tuva (Impero Qing — Pre-1911!)'
          : isTibet
            ? 'Tibet / Lhasa (Sovranità Qing · Rientro XIII Dalai Lama Dic 1909)'
            : res.name,
      adminEntity: isTibet
        ? 'Impero Qing — Tibet (Rientro XIII Dalai Lama Dic 1909 · Pre-Spedizione Feb 1910 · QING_1889)'
        : 'Impero Qing — Puyi / Reggente Principe Chun (QING_1889)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. PROTETTORATI RUSSI IN ASIA CENTRALE & IMPERO RUSSO (STOLYPIN PM & IZVOLSKIJ ESTERI!) ──
  if (BUKHARA_EMIR_DIC1909_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1909_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Muhammad Rahim Khan II · Co-flag RUS_EMP)" };
  }
  if (
    RUS_EMP_POLAND_DIC1909_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1909_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const isFin = fid.startsWith('FI') || fid.startsWith('FIN_HIST_');
    const note = isFin
      ? '31 Dicembre 1909: Granducato di Finlandia (Impero Russo · II periodo di russificazione in avvio · legge imperiale solo giugno 1910).'
      : '31 Dicembre 1909 (anti-anacronismo!): Impero Russo — Zar Nicola II · PM Pëtr Stolypin · Est. Aleksandr Izvolskij (Sergej Sazonov solo set 1910! · Accordo di Racconigi con l’Italia ott 1909 · San Pietroburgo · RUS_EMP_1896).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1909)' : res.name,
      adminEntity: 'Impero Russo — Nicola II / Pëtr Stolypin / A. Izvolskij (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA (TRIONFO COSTITUZIONALISTA LUG 1909 · AHMAD SHAH & REGGENTE AZOD OL-MOLK!) ──
  if (fid.startsWith('IRN_')) {
    const isNorthRus = fid === 'IRN_EAZ' || fid === 'IRN_WAZ';
    const note = isNorthRus
      ? '31 Dicembre 1909: Persia nord-occidentale (Tabriz / Azerbaigian) con guarnigioni russe entrate nell’aprile 1909 durante l’assedio di Tabriz (co-flag RUS_EMP).'
      : '31 Dicembre 1909: Impero di Persia — dopo la conquista costituzionalista di Teheran (lug 1909) e la deposizione di Mohammad Ali Shah, regna Ahmad Shah Qajar (11 anni) sotto la reggenza di Ali Reza Khan Azod ol-Molk (II Majlis aperto nov 1909).';
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: isNorthRus ? 'Persia Qajar — Guarnigioni Russe Tabriz/Azerbaigian (Co-flag RUS_EMP)' : 'Impero di Persia — Ahmad Shah / Regg. Azod ol-Molk', note, historicalContext: note };
  }

  // ── 7. IMPERO OTTOMANO (MEDIO ORIENTE, AL-HASA, YEMEN), CIPRO & ARABIA ──
  if (fid.startsWith('CY_')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)' };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Doha / Qatar (Pre-Convenzione 1913 · Co-flag UK)' };
  }
  if (OTTOMAN_MID_EAST_DIC1909_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isYem = fid === 'HB_YEMEN' || fid.startsWith('YE');
    const note = isYem
      ? '31 Dicembre 1909: Yemen ottomano in tensione cronica con l’Imam Yahya (Trattato di Daan solo ott 1911!).'
      : '31 Dicembre 1909: Impero Ottomano — Sultano Mehmed V · Gran Visir Hüseyin Hilmi Pascià (İbrahim Hakkı solo 12 gen 1910!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isYem ? 'Impero Ottomano — Vilayet dello Yemen' : 'Impero Ottomano — Mehmed V / Hüseyin Hilmi Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1909, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Mehmed V / Hüseyin Hilmi Pascià' };
  }

  // ── 8. MAROCCO (PRE-FÈS & PRE-AGADIR! · GUERRA DI MELILLA 1909 · MAR_1666) ──
  if (fid === 'TANGER' || fid === 'ES_RIF' || fid === 'HB_MOROCCO' || /^MA\d+$/.test(fid)) {
    const isFra = fid === 'MA02' || fid === 'MA06';
    const isSpr = fid === 'ES_RIF';
    const note = isFra
      ? '31 Dicembre 1909: Sultanato del Marocco formalmente indipendente (Abd al-Hafid · MAR_1666 · accordo franco-tedesco feb 1909) con presidio militare francese limitato a Casablanca/Chaouia e Oujda (co-flag FRA).'
      : isSpr
        ? '31 Dicembre 1909: Sultanato del Marocco — dopo la Guerra di Melilla / Barranco del Lobo (lug–nov 1909) la Spagna consolida il controllo attorno a Melilla, Ceuta e Rif orientale (co-flag SPR).'
        : '31 Dicembre 1909: Sultanato Alawide del Marocco formalmente indipendente (Abd al-Hafid · MAR_1666 senza stella verde).';
    return { ...res, o: 'MAR', fac: 'Neutrale', adminEntity: isFra ? 'Sultanato del Marocco — Presidio FRA Chaouia/Oujda (Co-flag FRA)' : isSpr ? 'Sultanato del Marocco — Presidio SPR Ceuta/Melilla/Rif Or. (Co-flag SPR)' : 'Sultanato del Marocco — Abd al-Hafid (MAR_1666)', note, historicalContext: note };
  }

  // ── 9. CONGO FRANCESE (PRE-AEF 15 GEN 1910!), SUDAFRICA BRITANNICO PRE-UNIONE (UK!), NAMIBIA TEDESCA (GER!) & COLONIE ──
  if (CONGO_FRA_DIC1909_FIDS.has(fid) || fid.startsWith('TD_')) {
    const isChad = fid === 'AEF_TD' || fid.startsWith('TD_');
    const note = isChad
      ? '31 Dicembre 1909 (anti-anacronismo!): Congo Francese — Territorio Militare del Ciad (Abéché / Sultanato di Wadai occupati il 2 giu 1909 · la riorganizzazione in Africa Equatoriale Francese AEF avverrà solo il 15 gennaio 1910!).'
      : '31 Dicembre 1909 (anti-anacronismo!): Congo Francese (Gabon, Medio Congo, Ubangi-Sciari, Ciad · Brazzaville) — NON ancora trasformato in Africa Equatoriale Francese (decreto 15 gennaio 1910 · NESSUN Neukamerun!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Congo Francese — Pre-AEF (Decreto AEF solo 15 Gen 1910 · Brazzaville)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1909 (anti-anacronismo critico!): Walvis Bay — exclave portuale della Colonia del Capo (Impero Britannico UK · l'Unione Sudafricana nascerà solo il 31 maggio 1910!), incuneata sulla costa dell'Africa del Sud-Ovest Tedesca.";
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Walvis Bay (Exclave Portuale — Colonia del Capo / Impero Britannico)',
      adminEntity: 'Impero Britannico — Colonia del Capo / Walvis Bay (Pre-Unione 31 Mag 1910!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SAF' || fid === 'HIST_XX_SOUTH_AFRICA' || (res.o === 'SAF' && fid !== 'SAF_SWA')) {
    const note = '31 Dicembre 1909 (anti-anacronismo critico!): Sudafrica Britannico PRE-UNIONE — 4 colonie britanniche autogovernate separate (Colonia del Capo, Natal, Transvaal e Orange River Colony · Re Edoardo VII); il South Africa Act è stato approvato il 20 settembre 1909 ma l’Unione Sudafricana (SAF) entrerà in vigore solo il 31 maggio 1910!';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Sudafrica Britannico (Capo, Natal, Transvaal & Orange — Pre-Unione 31 Mag 1910!)',
      adminEntity: 'Impero Britannico — 4 Colonie Sudafricane Pre-Unione (South Africa Act 1909)',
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
    const note = '31 Dicembre 1909: Kamerun tedesco nei confini originali pre-1911 (NESSUN Neukamerun · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Senza Neukamerun · GER_1871)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1909: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · capitale Windhoek · Governatore Bruno von Schuckmann, 1907–1910) — colonia dell'Impero Tedesco (Guglielmo II · GER_1871), inclusa la striscia del Caprivi; solo l'enclave costiera di Walvis Bay appartiene alla Colonia del Capo britannica.";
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
  if (GERMAN_NEW_GUINEA_DIC1909_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Herbertshöhe / Rabaul · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1909_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (PM Alfred Deakin · Capitale Melbourne)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882 · GORST) & LIBIA 100% OTTOMANA (TUTTE LE 22 PROVINCE TUR!) ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1909: Chedivato d'Egitto — sovranità nominale ottomana de iure / occupazione britannica de facto (Chedivè Abbas II Hilmi · Console Gen. UK Sir Eldon Gorst · EGY_1882 · Co-flag UK).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (Sir Eldon Gorst · EGY_1882)", note, historicalContext: note };
  }
  if (LIBYA_ALL_TUR_DIC1909.has(fid)) {
    const isIntCyr = fid === 'LYKF' || fid === 'LYWA' || fid === 'LYJA' || fid === 'LYMJ';
    const note = '31 Dicembre 1909: Libia (Vilayet di Tripolitania, Sangiaccato di Bengasi e Fezzan) interamente parte dell’Impero Ottomano (NESSUNA Guerra Italo-Turca fino al 29 set 1911!).';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: isIntCyr
        ? 'Impero Ottomano — Cirenaica Interna (Influenza Senussita · Co-flag SENUSSI)'
        : 'Impero Ottomano — Vilayet di Tripolitania & Bengasi (Pre-1911!)',
      note,
      historicalContext: note,
    };
  }

  // ── 11. IMPERO DI COREA (DAEHAN JEGUK — PROTETTORATO GIAPPONESE PRE-ANNESSIONE AGO 1910!), GIAPPONE, INDIA & AUSTRALIA ──
  if (feature?.properties?.REGION_KIND === 'KOREA_PROVINCE' || fid.startsWith('KR') || fid.startsWith('KP')) {
    const note = '31 Dicembre 1909 (anti-anacronismo critico!): Impero di Corea (Daehan Jeguk · capitale Hanseong / Seul · Imperatore Sunjong · bandiera Taegeukgi imperiale KOR_1897) ANCORA ESISTENTE sotto Protettorato Giapponese (Residente Generale Sone Arasuke dopo l’assassinio di Itō Hirobumi a Harbin il 26 ott 1909 · co-flag JAP · l’annessione formale come Chōsen avverrà solo il 22/29 agosto 1910!).';
    return {
      ...res,
      o: 'KOR_EMP',
      fac: 'Alleati',
      adminEntity: 'Impero di Corea (Daehan Jeguk · Protettorato Giapponese · KOR_1897 · Co-flag JAP)',
      note,
      historicalContext: note,
    };
  }
  if (res.o === 'JAP') {
    const note = '31 Dicembre 1909: Impero del Giappone — Imperatore Meiji · PM Katsura Tarō · Protettorato sull’Impero di Corea (assassinio di Itō Hirobumi a Harbin il 26 ott 1909 · annessione Corea solo ago 1910!).';
    return { ...res, o: 'JAP', fac: 'Alleati', adminEntity: 'Impero del Giappone — Meiji / Katsura Tarō (Protettorato su Corea)', note, historicalContext: note };
  }
  if (res.o === 'RAJ') {
    const note = '31 Dicembre 1909 (anti-anacronismo!): India Britannica — Viceré Lord Minto (Riforme Morley–Minto / Indian Councils Act mag 1909 · Lord Hardinge solo nov 1910!); Bengala diviso (1905) e capitale Calcutta.';
    return { ...res, o: 'RAJ', fac: 'Alleati', adminEntity: 'Impero Indiano (British Raj · Lord Minto · Riforme Morley-Minto · Calcutta)', note, historicalContext: note };
  }
  if (res.o === 'AST') {
    const note = "31 Dicembre 1909 (anti-anacronismo!): Commonwealth dell'Australia — PM Alfred Deakin (Governo Fusion dal giu 1909 · Andrew Fisher vincerà solo nell'apr 1910!), capitale provvisoria Melbourne, FCT non ancora trasferito dal NSW.";
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — PM Alfred Deakin (Melbourne · Pre-Fisher 1910!)", note, historicalContext: note };
  }
  if (res.o === 'CAN') {
    const note = '31 Dicembre 1909: Dominion del Canada — PM liberale Sir Wilfrid Laurier (CAN_1868 · istituzione Dept. of External Affairs giu 1909).';
    return { ...res, o: 'CAN', fac: 'Alleati', adminEntity: 'Dominion del Canada — PM Sir Wilfrid Laurier (CAN_1868)', note, historicalContext: note };
  }

  // ── 12. AMERICHE (USA 46★ TAFT, PORFIRIO DÍAZ IN PACE, PEÇANHA, FIGUEROA ALCORTA, MADRIZ) & RESTO DEL MONDO ──
  if (fid === 'US_NM' || fid === 'US_AZ') {
    const label = fid === 'US_NM'
      ? 'Territorio del Nuovo Messico (Pre-Enabling Act Giu 1910 — Pre-Stato 1912!)'
      : "Territorio dell'Arizona (Pre-Enabling Act Giu 1910 — Pre-Stato 1912!)";
    const note = `31 Dicembre 1909: ${label} — USA a 46 Stati (bandiera USA_46 · nessun Enabling Act fino al 20 giugno 1910!).`;
    return { ...res, o: 'USA', fac: 'Neutrale', name: label, adminEntity: "Stati Uniti d'America — Territorio (46★)", note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1909: Stati Uniti — 46 Stati / 46★ (USA_46) · Pres. William Howard Taft (insediato 4 mar 1909 · Tariffa Payne-Aldrich · Diplomazia del Dollaro).";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. William Howard Taft (46★)", note, historicalContext: note };
  }
  if (fid === 'MX_VER' || res.o === 'MEX') {
    const note = '31 Dicembre 1909 (anti-anacronismo critico!): Messico — Porfirio Díaz al culmine del Porfiriato in piena pace interna (vertice storico Taft–Díaz a El Paso / Ciudad Juárez il 16 ott 1909 · NESSUNA Rivoluzione Messicana fino al 20 novembre 1910!).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Porfirio Díaz in Piena Pace (Pre-Rivoluzione Nov 1910 · MEX_1893)', note, historicalContext: note };
  }
  if (res.o === 'NIC' || fid === 'HIST_XX_NICARAGUA') {
    const note = '31 Dicembre 1909 (anti-anacronismo!): Repubblica del Nicaragua — dopo la Nota Knox (1° dic) e le dimissioni di José Santos Zelaya, José Madriz assume la presidenza il 21 dic 1909 mentre prosegue la rivolta di Estrada a Bluefields (NO Patti Dawson 1910 · NO Marines 1912!).';
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua — Pres. José Madriz (21 Dic 1909 · Crisi Nota Knox)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (José Miguel Gómez · Fine Occupazione USA Gen 1909)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (José Domingo de Obaldía · Canale in Costruzione)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (François C. Antoine Simon · Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Ramón Cáceres · Pienamente Sovrana)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1909 (anti-anacronismo critico!): Regno del Siam — Re Chulalongkorn (Rama V) ANCORA VIVO E REGNANTE (morirà solo il 23 ott 1910!); Trattato Anglo-Siamese del 10 marzo 1909 (cessione Kedah, Kelantan, Perlis e Terengganu alla Malesia Britannica · Elefante Bianco SIA_1855).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam — Re Chulalongkorn / Rama V (SIA_1855)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Arthur Barclay · Neutrale)' };
  if (res.o === 'BRA') {
    const note = '31 Dicembre 1909 (anti-anacronismo!): Stati Uniti del Brasile — Pres. Nilo Peçanha (subentrato il 14 giu 1909 dopo la morte di Afonso Pena · Hermes da Fonseca solo nov 1910!); firma trattato Laguna Mirim con l’Uruguay (30 ott 1909).';
    return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile — Pres. Nilo Peçanha (Dal 14 Giu 1909)', note, historicalContext: note };
  }
  if (res.o === 'ARG') {
    const note = '31 Dicembre 1909 (anti-anacronismo!): Repubblica Argentina — Pres. José Figueroa Alcorta (Roque Sáenz Peña si insedierà solo il 12 ott 1910!).';
    return { ...res, o: 'ARG', fac: 'Neutrale', adminEntity: 'Repubblica Argentina — Pres. José Figueroa Alcorta (Pre-Sáenz Peña 1910)', note, historicalContext: note };
  }
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Eliodoro Villazón · dal 12 Ago 1909)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Manuel Estrada Cabrera)' };
  if (res.o === 'SPR') {
    const note = '31 Dicembre 1909 (anti-anacronismo!): Regno di Spagna — Re Alfonso XIII · PM liberale Segismundo Moret (dal 21 ott 1909 dopo Semana Trágica di Barcellona, esecuzione Ferrer e Guerra di Melilla · José Canalejas solo feb 1910! · SPR_1785).';
    return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Alfonso XIII / Segismundo Moret (SPR_1785)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Triplice Alleanza (Bethmann Hollweg · GER_1871)' };
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    const note = "31 Dicembre 1909 (anti-anacronismo critico!): Regno Unito — Re Edoardo VII ANCORA VIVO (morirà il 6 mag 1910!) · PM H. H. Asquith (crisi costituzionale dopo la bocciatura del People's Budget da parte dei Lord il 30 nov 1909).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Re Edoardo VII / Asquith · Crisi People’s Budget)', note, historicalContext: note };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana de facto' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Edward Morris · dal Mar 1909 · NFLD_1904)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Impero Britannico)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Re Prithvi Bir Bikram Shah · PM Chandra Shumsher)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana (Governo Sidney Sonnino II)' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea (Governo Sidney Sonnino II)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note = "31 Dicembre 1909: Impero d'Etiopia — dopo l'ictus di ottobre Menelik II è gravemente invalido e l'Imperatrice Taytu Betul esercita la reggenza di fatto a corte (verrà emarginata solo nel marzo 1910 in favore di Ras Tessema Nadew!).";
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Menelik II Invalido · Regg. de facto Imperatrice Taytu)", note, historicalContext: note };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1909 (anti-anacronismo critico!): Regno d'Italia — Re Vittorio Emanuele III · PM Sidney Sonnino (Governo Sonnino II, 11 dic 1909 – 31 mar 1910 · Luigi Luzzatti solo 31 mar 1910!) · Esteri Francesco Guicciardini · Accordo di Racconigi con la Russia (24 ott 1909) · Pace (NO Guerra Libia!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Sidney Sonnino / F. Guicciardini)", note: itaNote, historicalContext: itaNote };
  }
  if (res.o === 'FRA') {
    const fraNote = '31 Dicembre 1909: Terza Repubblica Francese — Pres. Armand Fallières · PM Aristide Briand (dal 24 lug 1909 dopo Clemenceau).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Aristide Briand', note: fraNote, historicalContext: fraNote };
  }
  if (res.o === 'UK') {
    const ukNote = "31 Dicembre 1909 (anti-anacronismo critico!): Impero Britannico — Re Edoardo VII ANCORA VIVO E REGNANTE (morirà il 6 mag 1910!) · PM H. H. Asquith (crisi People's Budget bocciato dai Lord il 30 nov 1909) · 4 Colonie Sudafricane Pre-Unione.";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Re Edoardo VII / H. H. Asquith', note: ukNote, historicalContext: ukNote };
  }
  return res;
}
