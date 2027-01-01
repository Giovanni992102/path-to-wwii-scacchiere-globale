/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1913 (Chiusura Guerre Balcaniche)
 * (STEP_DIC_1913 = 115, nuova prima tappa cronologica assoluta, 116 fasi totali).
 *
 * Architettura anti-leak:
 * - applyDec1913Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Differenze critiche rispetto al 28 Giu 1914 (STEP_GIU_1914 = 114):
 *   1. Albania frammentata senza Guglielmo di Wied (7 Mar 1914!): Epiro Nord (AL033/AL034) = GRE (+ co-flag ALB),
 *      Scutari (AL015) = occupazione internazionale, Durazzo/Tirana/Dibër = Essad Pascià, Valona = Ismail Qemali (ALB_1912).
 *   2. Creta (EL431..EL434) = GRE (Enosis formale 1° Dic 1913 — estinto Stato Cretese!).
 *   3. Nigeria ANCORA DIVISA: 20 Stati del Nord (NGA_NORTH_1900) vs 17 del Sud (NGA_SOUTH_1900) — unificazione 1° Gen 1914!
 *   4. Libia / Fezzan: Socna (LYJU), Brak (LYWS) e Sebha (LYSB) raggiunte dalla colonna Miani (ITA),
 *      ma Murzuk (LYMQ), Ghat (LYGT) e Uadi el-Agial (LYWD) ancora SENUSSI (+ 4 prov. interne cirenaiche).
 *   5. Urjanchaj / Tuva (SOV_ADM1_RUS_55_TUVA) = MON (+ co-flag BEIYANG) — NON ancora protettorato russo (Apr 1914!).
 *   6. Veracruz (MX_VER) = MEX con co-flag null — NON ancora occupata dagli USA (21 Apr 1914!).
 *   7. Al-Hasa (SA04) = SAU (Ibn Saud, Mag 1913 — gestito in saudiProvinces.ts).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1913 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1913_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1913_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1913_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1913_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1913_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

const ALB_CENTRAL_ESSAD_FIDS = new Set(['AL011', 'AL012', 'AL022']);
const ALB_QEMALI_VLORE_FIDS = new Set(['AL013', 'AL014', 'AL021', 'AL031', 'AL032', 'AL035']);
const ALB_GRE_EPIRUS_FIDS = new Set(['AL033', 'AL034']);

const ROM_POST_BUCHAREST_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
  'BG325', 'BG332', // Dobrugia Meridionale / Cadrilater
]);

const BUL_THRACE_DIC1913_FIDS = new Set(['EL511', 'EL512', 'EL513']);

const BUKHARA_EMIR_DIC1913_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1913_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_DIC1913_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1913_TUR_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'TRB21', 'TR222',
  'IQBA', 'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'IQMA', 'IQDQ', 'IQMU', 'IQWA',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Libia 31 Dic 1913: Colonna Miani ha raggiunto Socna (LYJU), Brak (LYWS) e Sebha (LYSB); Murzuk (LYMQ), Ghat (LYGT) e Uadi el-Agial (LYWD) restano liberi!
const LIBYA_ITA_DIC1913 = new Set([
  'LYTB', 'LYMB', 'LYNQ', 'LYMI', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYBA', 'LYDR', 'LYBU',
  'LYJU', 'LYWS', 'LYSB', // Fezzan settentrionale (colonna Miani fine 1913)
]);
const LIBYA_SENUSSI_DIC1913 = new Set([
  'LYMQ', 'LYGT', 'LYWD', // Fezzan meridionale ANCORA NON occupato al 31 dic 1913!
  'LYKF', 'LYWA', 'LYJA', 'LYMJ', // Cirenaica interna
]);

// Nigeria ancora divisa al 31 dic 1913 (unificata il 1° gen 1914!)
export const NGA_NORTH_1913_FIDS = new Set([
  'NG_AD', 'NG_BA', 'NG_BE', 'NG_BO', 'NG_FC', 'NG_GO', 'NG_JI', 'NG_KD', 'NG_KE', 'NG_KN',
  'NG_KO', 'NG_KT', 'NG_KW', 'NG_NA', 'NG_NI', 'NG_PL', 'NG_SO', 'NG_TA', 'NG_YO', 'NG_ZA',
]);
export const NGA_SOUTH_1913_FIDS = new Set([
  'NG_AB', 'NG_AK', 'NG_AN', 'NG_BY', 'NG_CR', 'NG_DE', 'NG_EB', 'NG_ED', 'NG_EK', 'NG_EN',
  'NG_IM', 'NG_LA', 'NG_OG', 'NG_ON', 'NG_OS', 'NG_OY', 'NG_RI',
]);

const GERMAN_NEW_GUINEA_DIC1913_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1913_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const BEIYANG_DIC1913_FIDS = new Set([
  'CHN_GUANGDONG', 'CHN_HAINAN', 'CHN_GUANGXI',
  'CHN_BEIJING', 'CHN_TIANJIN', 'CHN_HEBEI', 'CHN_EAST_HEBEI', 'CHN_SHANDONG',
  'CHN_INNER_MONGOLIA', 'CHN_INNER_MONGOLIA_WEST', 'CHN_MEJ_CHAHAR_SOUTH',
  'CHN_HENAN', 'CHN_HUBEI', 'CHN_HUNAN', 'CHN_JIANGXI', 'CHN_FUJIAN',
  'CHN_JIANGSU', 'CHN_SHANGHAI', 'CHN_ZHEJIANG', 'CHN_ANHUI',
  'CHN_SHANXI', 'CHN_MEJ_SHANXI_NORTH',
  'CHN_GUIZHOU', 'CHN_YUNNAN', 'CHN_SICHUAN', 'CHN_CHONGQING',
  'CHN_GANSU', 'CHN_SHAANXI', 'CHN_NINGXIA', 'CHN_QINGHAI',
  'CHN_LIAONING', 'CHN_JILIN', 'CHN_HEILONGJIANG',
  'CHN_MANCHUKUO_XINGAN_NORTH', 'CHN_MANCHUKUO_XINGAN_SOUTH',
  'CHN_MAN_HEIHO', 'CHN_MAN_LUNGKIANG', 'CHN_MAN_SZANKIANG',
  'CHN_MAN_HSINGAN_EAST', 'CHN_MAN_HSINGAN_WEST',
  'CHN_MAN_CHIENTAO', 'CHN_MAN_ANTUNG', 'CHN_MAN_CHINCHOW', 'CHN_MAN_JEHOL',
]);

const POR_COLONIES_DIC1913 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyDec1913Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. EUROPA OCCIDENTALE & NORDICA (PACE) ──
  if (fid === 'BE336') {
    const note = '31 Dicembre 1913: Eupen-Malmedy (Impero Tedesco, Provincia del Reno).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Neutralità Permanente 1839 (Re Alberto I)' };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale' };
  }
  if (FRA_PEACETIME_DIC1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1913: Terza Repubblica Francese (Pres. Poincaré · PM Gaston Doumergue — pre-Viviani Giu 1914! · legge dei tre anni).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Poincaré / Doumergue', note, historicalContext: note };
  }
  if (GER_FRONTIER_DIC1913_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? "31 Dicembre 1913: Reichsland Elsaß-Lothringen — crisi politica dell'affare di Zabern al Reichstag!"
      : '31 Dicembre 1913: Impero Tedesco — Triplice Alleanza (Guglielmo II · Bethmann Hollweg · Moltke il Giovane · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Moltke il Giovane (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1913: Kristiania, capitale del Regno di Norvegia (non ancora Oslo fino al 1° gen 1925).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Neutrale)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = '31 Dicembre 1913: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (100% INTEGRO — PRIMA DI RUS_EMP!) ──
  if (
    AHE_ITALY_BORDER_DIC1913_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1913_FIDS.has(fid) ||
    isAheGaliciaKresy(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const note = '31 Dicembre 1913: Impero Austro-Ungarico — Francesco Giuseppe I · PM Stürgkh / István Tisza (da Giu 1913) · Est. Berchtold · Conrad.';
    return { ...res, o: 'AHE', fac: 'Asse', adminEntity: 'Impero Austro-Ungarico — Triplice Alleanza (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. BALCANI POST-GUERRE BALCANICHE & ALBANIA FRAMMENTATA (NO WIED!) ──
  if (fid === 'ME000') {
    const note = '31 Dicembre 1913: Regno del Montenegro post-Bucarest (Sangiaccato occ./Peć/Đakovica · evacuata Scutari mag 1913!).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Regno del Montenegro — Re Nicola I (Post-Bucarest 1913)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK')) {
    const note = '31 Dicembre 1913: Regno di Serbia post-Bucarest (Macedonia del Vardar, Kosovo, Sangiaccato or. · Re Pietro I / Nikola Pašić — NO reggenza Alessandro fino a Giu 1914!).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Post-Bucarest (SER_1882)', note, historicalContext: note };
  }
  if (ROM_POST_BUCHAREST_FIDS.has(fid)) {
    const isDob = fid === 'BG325' || fid === 'BG332';
    const note = isDob
      ? '31 Dicembre 1913: Dobrugia Meridionale (Cadrilater · Silistra, Dobrič) appena ceduta dalla Bulgaria alla Romania (Trattato di Bucarest, 10 Ago 1913!).'
      : '31 Dicembre 1913: Regno di Romania — Re Carlo I · PM Titu Maiorescu ancora in carica (pre-Brătianu Gen 1914!).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Carlo I / T. Maiorescu (Post-Bucarest)', note, historicalContext: note };
  }
  if (BUL_THRACE_DIC1913_FIDS.has(fid) || (fid.startsWith('BG') && res.o === 'BUL')) {
    const isThrace = BUL_THRACE_DIC1913_FIDS.has(fid);
    const note = isThrace
      ? '31 Dicembre 1913: Tracia Occidentale (Dedeağaç) assegnata alla Bulgaria dopo il Trattato di Costantinopoli (29 set) e dissolta la effimera Repubblica di Gümülcine (ago–ott 1913)!'
      : '31 Dicembre 1913: Regno di Bulgaria — Post-Bucarest (Zar Ferdinando I · PM Vasil Radoslavov da Lug 1913).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Post-Bucarest & Costantinopoli', note, historicalContext: note };
  }
  if (ALB_GRE_EPIRUS_FIDS.has(fid)) {
    const note = "31 Dicembre 1913: Epiro Settentrionale (Gjirokastër / Korçë) assegnato all'Albania dal Protocollo di Firenze (17 dic 1913) ma ANCORA occupato militarmente dalla Grecia (co-flag ALB_1912)!";
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: "Regno di Grecia — Epiro Settentrionale Occupato (Post-Firenze 17 Dic · Co-flag ALB)", note, historicalContext: note };
  }
  if (fid === 'AL015') {
    const note = '31 Dicembre 1913: Scutari (Shkodër) evacuata dal Montenegro a maggio 1913 e posta sotto occupazione militare internazionale delle Grandi Potenze.';
    return { ...res, o: 'ALB', fac: 'Neutrale', name: 'Scutari / Shkodër (Occupazione Internazionale Grandi Potenze · 1913)', adminEntity: "Scutari — Presidio Internazionale delle Grandi Potenze (ALB_1912)", note, historicalContext: note };
  }
  if (ALB_CENTRAL_ESSAD_FIDS.has(fid)) {
    const note = "31 Dicembre 1913: Repubblica dell'Albania Centrale (Durazzo / Tirana / Dibër) proclamata da Essad Pascià Toptani (ott 1913) — rivale di Valona (pre-Wied 7 mar 1914!).";
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Repubblica dell'Albania Centrale — Essad Pascià (ALB_1912)", note, historicalContext: note };
  }
  if (ALB_QEMALI_VLORE_FIDS.has(fid)) {
    const note = "31 Dicembre 1913: Governo Provvisorio d'Albania (Ismail Qemali, Valona) con Commissione Internazionale di Controllo — bandiera ALB_1912 SENZA stemma di Guglielmo di Wied (arriva 7 mar 1914!).";
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Governo Provvisorio d'Albania — Ismail Qemali / Valona (ALB_1912)", note, historicalContext: note };
  }
  if (fid.startsWith('EL43')) {
    const note = "31 Dicembre 1913: Enosis formale di Creta col Regno di Grecia celebrata il 1° dicembre 1913 (Trattato di Atene, 14 nov) — estinto lo Stato Cretese!";
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Creta (Enosis 1° Dic 1913 · Estinto Stato Cretese!)', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && fid !== 'EL421' && !BUL_THRACE_DIC1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1913: Regno di Grecia post-Bucarest & Atene (Re Costantino I dal 18 mar 1913 · PM Eleftherios Venizelos · Salonicco, Kavala, Giannina, isole egee de facto).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Costantino I / Venizelos (GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1913: Palazzi Vaticani — Papa Pio X vivo (Questione Romana aperta).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Giolitti / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1913.has(fid)) {
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese — Neutrale' };
  }

  // ── 4. TUVA / URJANCHAJ (NON ANCORA PROTETTORATO RUSSO AL 31 DIC 1913!) & PROTETTORATI RUSSI ──
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    const note = "31 Dicembre 1913 (anti-anacronismo!): l'Urjanchaj (Tuva) NON è ancora protettorato formale dell'Impero Russo (lo diventerà solo il 17 aprile 1914!) — autonomia locale tra sfera mongola e cinese.";
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Urjanchaj / Tuva (Pre-Protettorato Russo Apr 1914!)', adminEntity: 'Urjanchaj / Tuva — Autonomia Locale (Co-flag BEIYANG)', note, historicalContext: note };
  }
  if (BUKHARA_EMIR_DIC1913_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1913_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }

  // ── 5. IMPERO RUSSO (SAN PIETROBURGO · KOKOVTSOV · NO TUVA · RUS_EMP_1896!) ──
  if (
    RUS_EMP_POLAND_DIC1913_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1913_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const note = '31 Dicembre 1913: Impero Russo — Zar Nicola II · PM Vladimir Kokovtsov (pre-Goremykin 1914!) · capitale SAN PIETROBURGO · RUS_EMP_1896 senza cantone giallo.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1913)' : res.name,
      adminEntity: 'Impero Russo — Kokovtsov / San Pietroburgo (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA (REGGENZA) ──
  if (fid.startsWith('IRN_')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia — Reggenza Naser al-Molk (Pre-Incoronazione Lug 1914)' };
  }

  // ── 7. IMPERO OTTOMANO (TRACIA OR./EDIRNE RECUPERATE · AL-HASA PERSA!) & CIPRO ──
  if (fid.startsWith('CY_')) {
    const note = '31 Dicembre 1913: Cipro amministrata dal Regno Unito ma sotto sovranità ottomana de iure (Convenzione 1878 · co-flag TUR).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)', note, historicalContext: note };
  }
  if (OTTOMAN_MID_EAST_DIC1913_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const note = '31 Dicembre 1913: Impero Ottomano — Mehmed V · Sublime Porta (23 gen) / Said Halim Pascià (giu) · Tr. Costantinopoli (29 set).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Said Halim Pascià / CUP', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    const note = '31 Dicembre 1913: Qatar — rinuncia ottomana nella Convenzione Anglo-Ottomana del 29 luglio 1913 (non ancora ratificata).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Sceiccato del Qatar (Transizione Convenzione 29 Lug 1913)', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1913, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    const note = fid === 'TR221' || fid === 'TR222' || fid === 'TR223'
      ? '31 Dicembre 1913: Tracia Orientale ed Edirne (Adrianopoli) recuperate dall’Impero Ottomano (lug–set 1913 · Trattato di Costantinopoli 29 set)!'
      : '31 Dicembre 1913: Impero Ottomano — Mehmed V / Said Halim Pascià.';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Tracia Orientale / Edirne Recuperate', note, historicalContext: note };
  }

  // ── 8. NIGERIA ANCORA DIVISA (NORD vs SUD — UNIFICAZIONE DOMANI 1° GEN 1914!) ──
  if (NGA_NORTH_1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1913 (dettaglio critico!): Protettorato della Nigeria Settentrionale ANCORA separato dalla Nigeria Meridionale (unificazione il 1° gennaio 1914!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Protettorato della Nigeria Settentrionale (UK · NGA_NORTH_1900)', note, historicalContext: note };
  }
  if (NGA_SOUTH_1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1913 (dettaglio critico!): Colonia e Protettorato della Nigeria Meridionale ANCORA separata dalla Nigeria Settentrionale (unificazione il 1° gennaio 1914!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (UK · NGA_SOUTH_1900)', note, historicalContext: note };
  }

  // ── 9. IMPERO COLONIALE TEDESCO 100% INTEGRO (AFRICA & PACIFICO) ──
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun & Neukamerun (GER_1871)' };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1913: Walvis Bay — exclave portuale della Provincia del Capo (Unione Sudafricana · PM Louis Botha · SAF_1910), incuneata sulla costa atlantica dell'Africa del Sud-Ovest Tedesca.";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay (SAF_1910)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1913: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · capitale Windhoek · Gov. Theodor Seitz) — colonia dell'Impero Tedesco (GER_1871); solo l'enclave portuale di Walvis Bay appartiene all'Unione Sudafricana.";
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek — Integra)', adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1913_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Rabaul · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1913_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (Capitale Melbourne)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882) & LIBIA (FEZZAN NORD ITA vs MURZUK/GHAT ANCORA SENUSSI!) ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1913: Chedivato d'Egitto (Abbas II Hilmi · Lord Kitchener · bandiera EGY_1882 a 1 mezzaluna/1 stella · sovranità ottomana de iure!).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (EGY_1882 · Co-flag UK)", note, historicalContext: note };
  }
  if (LIBYA_ITA_DIC1913.has(fid)) {
    const isFezzanN = fid === 'LYJU' || fid === 'LYWS' || fid === 'LYSB';
    const note = isFezzanN
      ? '31 Dicembre 1913: Fezzan settentrionale (Socna, Brak, Sebha) raggiunto dalla colonna del col. Antonio Miani — Murzuk e Ghat cadranno solo nel mar–ago 1914!'
      : '31 Dicembre 1913: Libia Italiana (Tripolitania interna consolidata · Gharyan, Yefren, Tarhuna, Ghadames · PM Giolitti!).';
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Libia Italiana — Tripolitania / Fezzan Sett. (PM Giolitti)', note, historicalContext: note };
  }
  if (LIBYA_SENUSSI_DIC1913.has(fid)) {
    const isFezzanS = fid === 'LYMQ' || fid === 'LYGT' || fid === 'LYWD';
    const note = isFezzanS
      ? '31 Dicembre 1913 (anti-anacronismo!): Murzuk, Ghat e Uadi el-Agial NON ancora occupati dalle truppe italiane (cadranno solo nel mar–ago 1914!).'
      : '31 Dicembre 1913: Ordine Senussita — resistenza attiva nell’entroterra cirenaico.';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', adminEntity: 'Ordine Senussita — Entroterra Cirenaico / Fezzan Merid.', note, historicalContext: note };
  }

  // ── 11. AMERICHE, ASIA & RESTO DEL MONDO (NO VERACRUZ USA! · PANAMA PRE-APERTURA!) ──
  if (fid === 'MX_VER') {
    const note = '31 Dicembre 1913 (anti-anacronismo!): porto di Veracruz pienamente messicano — NESSUNA occupazione USA fino al 21 aprile 1914!';
    return { ...res, o: 'MEX', fac: 'Neutrale', name: 'Veracruz (Messico — NO Occupazione USA fino ad Apr 1914!)', adminEntity: 'Stati Uniti Messicani — Victoriano Huerta', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1913: Stati Uniti (Pres. Woodrow Wilson dal 4 mar · XVI/XVII Emend. · Federal Reserve Act 23 dic · 48★ · NO Veracruz!).";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Woodrow Wilson / W. J. Bryan (48★)", note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') {
    return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Canale Pre-Apertura · 15 Ago 1914)' };
  }
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Pienamente Sovrana)' };
  if (fid === 'HIST_XX_MONGOLIA') return { ...res, o: 'MON', fac: 'Neutrale', adminEntity: 'Bogd Khanato di Mongolia — Dichiarazione Sino-Russa 5 Nov 1913' };
  if (BEIYANG_DIC1913_FIDS.has(fid)) {
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai (5 Colori · Pre-Compatto Mag 1914)' };
  }
  if (fid.startsWith('CHN_XINJIANG')) return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — 5 Colori)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Elefante Bianco SIA_1916)' };
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Hermes da Fonseca)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII / Eduardo Dato)' };
  if (res.o === 'MEX') {
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Victoriano Huerta (Decena Trágica · MEX_1893)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Triplice Alleanza (GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Ulster & Irish Volunteers 1913)' };
  }
  if (fid === 'ES_RIF') return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif', adminEntity: 'Regno di Spagna — Protettorato del Marocco' };
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Edward Morris · NFLD_1904)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Isole Italiane dell'Egeo (Co-flag TUR)" };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Lij Iyasu · Morte Menelik II 12 Dic 1913)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1913: Regno d'Italia — PM Giovanni Giolitti ancora in carica (Patto Gentiloni · pre-Salandra Mar 1914!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Giolitti / San Giuliano)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
