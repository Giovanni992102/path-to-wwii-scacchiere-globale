/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1912
 * (STEP_DIC_1912 = 116, nuova prima tappa cronologica assoluta, 117 fasi totali).
 *
 * Architettura anti-leak:
 * - applyDec1912Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Punti critici rispetto al 31 Dic 1913 (STEP_DIC_1913 = 115):
 *   1. Prima Guerra Balcanica in corso — Armistizio di Çatalca (3 dic 1912) NON firmato dalla Grecia!
 *      - TUR conserva Costantinopoli (TR100), Gallipoli/Bulair (TR222) e 4 fortezze assediate:
 *        Edirne (TR212, cade 26 mar 1913), Giannina (EL543, 6 mar 1913),
 *        Scutari (AL015, 22–23 apr 1913) e sacca interna di Chio (EL413, 3 gen 1913!).
 *      - BUL: Bulgaria + Dobrugia Meridionale (BG325, BG332 ANCORA BUL!) + Tracia occ. (EL511..513)
 *        + Tracia or. occupata (TR211, TR213) + Macedonia or. (EL514 Drama, EL515 Kavala/Taso, EL526 Serres).
 *      - SER: Serbia + Kosovo + Macedonia del Vardar (MK001..MK008) + Albania nord/centrale fino a Durazzo (AL011..014, AL021..022).
 *      - MNE: Sangiaccato occ./Peć/Đakovica (assedia Scutari).
 *      - ALB (ALB_1912, Governo Provvisorio di Valona 28 nov 1912, Ismail Qemali): AL031..035.
 *      - GRE (ancora in guerra): Grecia + Salonicco/Macedonia occ. (EL521..525, EL527, EL531..533, EL541..542)
 *        + Lemno/Lesbo (EL411) + Samo/Icaria (EL412).
 *      - CRETE (CRETE_1898): Stato Cretese formalmente separato (EL431..EL434, Enosis formale 1° dic 1913!).
 *   2. Trattato di Ouchy/Losanna (18 ott 1912): Libia italiana limitata alla fascia costiera (8 prov. ITA vs 14 SENUSSI);
 *      Dodecaneso (EL421) occupato ITA (+ co-flag TUR).
 *   3. Al-Hasa (SA04) = ANCORA OTTOMANA (TUR)! Ibn Saud la conquisterà solo nel maggio 1913!
 *      Qatar (HIST_XX_QATAR / _2) = TUR (co-flag UK, pre-Convenzione 29 lug 1913).
 *   4. Marocco: Trattato di Fès (30 mar 1912, F_NAF + co-flag MAR_1666) & Convenzione di Madrid (27 nov, SPR + MAR_1666);
 *      Tangeri regime diplomatico speciale pre-1923.
 *   5. Neukamerun ceduto dall'AEF alla Germania nel 1912 (Trattato 4 nov 1911).
 *   6. Nigeria ANCORA divisa (NGA_NORTH_1900 vs NGA_SOUTH_1900).
 *   7. Cina: Repubblica di Cina (BEIYANG_1912, 5 colori) post-abdicazione Puyi (12 feb 1912); Mongolia (Urga 3 nov) e Tibet autonomi de facto.
 *   8. Europa pre-WWI: FRF12_WWI_WEST = GER, ITH20_WWI_SW = AHE.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1912 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1912_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1912_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1912_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1912_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1912_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Prima Guerra Balcanica (31 Dic 1912)
const SER_BALKAN1912_OCC_FIDS = new Set([
  'AL011', 'AL012', 'AL013', 'AL014', 'AL021', 'AL022', // Albania nord/centrale fino a Durazzo
]);
const ALB_QEMALI_DIC1912_FIDS = new Set(['AL031', 'AL032', 'AL033', 'AL034', 'AL035']);
const BUL_BALKAN1912_OCC_FIDS = new Set([
  'EL511', 'EL512', 'EL513', // Tracia Occidentale
  'EL514', 'EL515', 'EL526', // Drama, Kavala/Taso, Serres (contese con GRE solo estate 1913!)
  'TR211', 'TR213',          // Tekirdağ & Kırklareli / Lüleburgaz
]);
const GRE_BALKAN1912_OCC_FIDS = new Set([
  'EL521', 'EL522', 'EL523', 'EL524', 'EL525', 'EL527', // Salonicco & Macedonia centrale
  'EL531', 'EL532', 'EL533',                            // Macedonia occidentale
  'EL542',                                              // Thesprotia
  'EL411', 'EL412',                                     // Lesbo/Lemno, Samo/Icaria
]);
const CRETE_STATE_DIC1912_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

// Romania pre-1913 (SENZA Dobrugia Meridionale BG325/BG332 ancora bulgara!)
const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

const BUKHARA_EMIR_DIC1912_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1912_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_DIC1912_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1912_TUR_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'TRB21',
  'IQBA', 'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'IQMA', 'IQDQ', 'IQMU', 'IQWA',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Libia 31 Dic 1912 (Post-Ouchy 18 Ott 1912): SOLO fascia costiera ITA (8 prov.) vs entroterra senussita (14 prov. — NO Gharyan, NO Ghadames, NO Fezzan!)
const LIBYA_ITA_DIC1912 = new Set([
  'LYTB', 'LYMB', 'LYNQ', 'LYMI', 'LYZA', // Tripolitania costiera
  'LYBA', 'LYDR', 'LYBU',                 // Cirenaica costiera (Bengasi, Derna, Tobruk)
]);
const LIBYA_SENUSSI_DIC1912 = new Set([
  'LYJI', 'LYJG', 'LYNL', 'LYSR',         // Interno Tripolitania / Gebel Nefusa / Sirte
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD', // Intero Fezzan libero
  'LYKF', 'LYWA', 'LYJA', 'LYMJ',         // Cirenaica interna
]);

const GERMAN_NEW_GUINEA_DIC1912_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1912_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const BEIYANG_DIC1912_FIDS = new Set([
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

const POR_COLONIES_DIC1912 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyDec1912Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. EUROPA OCCIDENTALE & NORDICA (PACE) ──
  if (fid === 'BE336') {
    const note = '31 Dicembre 1912: Eupen-Malmedy (Impero Tedesco, Provincia del Reno).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Neutralità Permanente 1839 (Re Alberto I)' };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale' };
  }
  if (FRA_PEACETIME_DIC1912_FIDS.has(fid)) {
    const note = '31 Dicembre 1912: Terza Repubblica Francese (Pres. Armand Fallières — pre-Poincaré Feb 1913! · PM Raymond Poincaré dal gen 1912).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Poincaré', note, historicalContext: note };
  }
  if (GER_FRONTIER_DIC1912_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? '31 Dicembre 1912: Reichsland Elsaß-Lothringen (Impero Tedesco — pre-1914).'
      : '31 Dicembre 1912: Impero Tedesco — Triplice Alleanza rinnovata 5 dic 1912 (Guglielmo II · Bethmann Hollweg · SPD 1° partito Reichstag!).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bethmann Hollweg (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1912: Kristiania, capitale del Regno di Norvegia (non ancora Oslo fino al 1° gen 1925).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Neutrale)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = '31 Dicembre 1912: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (100% INTEGRO — PRIMA DI RUS_EMP!) ──
  if (
    AHE_ITALY_BORDER_DIC1912_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1912_FIDS.has(fid) ||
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
    const note = '31 Dicembre 1912: Impero Austro-Ungarico — Francesco Giuseppe I · Est. Leopold Berchtold (feb 1912) · PM Stürgkh (AUT) / László Lukács (HUN).';
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Triplice Alleanza (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. PRIMA GUERRA BALCANICA (ARMISTIZIO DI ÇATALCA 3 DIC — SENZA GRECIA!) ──
  if (fid === 'TR212') {
    const note = '31 Dicembre 1912 (anti-anacronismo critico!): fortezza di Edirne (Adrianopoli) accerchiata dai bulgari e serbi ma ANCORA ottomana sotto assedio (cadrà il 26 marzo 1913!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Edirne / Adrianopoli (Assediata — Ancora TUR fino al 26 Mar 1913!)', adminEntity: 'Impero Ottomano — Fortezza Assediata di Edirne', note, historicalContext: note };
  }
  if (fid === 'EL543') {
    const note = '31 Dicembre 1912 (anti-anacronismo critico!): fortezza di Giannina (Ioannina) assediata dai greci (Grecia fuori dall’Armistizio di Çatalca!) ma ANCORA ottomana (cadrà il 6 marzo 1913!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Giannina / Ioannina (Assediata — Ancora TUR fino al 6 Mar 1913!)', adminEntity: 'Impero Ottomano — Fortezza Assediata di Giannina', note, historicalContext: note };
  }
  if (fid === 'AL015') {
    const note = '31 Dicembre 1912 (anti-anacronismo critico!): fortezza di Scutari (Shkodër) assediata dal Montenegro ma ANCORA ottomana (cadrà il 22–23 aprile 1913!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Scutari / Shkodër (Assediata — Ancora TUR fino al 22–23 Apr 1913!)', adminEntity: 'Impero Ottomano — Fortezza Assediata di Scutari', note, historicalContext: note };
  }
  if (fid === 'EL413') {
    const note = '31 Dicembre 1912 (anti-anacronismo critico!): forze greche sbarcate a Chio a fine novembre, ma la guarnigione ottomana resiste nell’interno fino al 3 gennaio 1913 (co-flag GRE)!';
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Chio / Chios (Sacca Interna TUR — Cade 3 Gen 1913!)', adminEntity: 'Impero Ottomano — Guarnigione Interna di Chio (Co-flag GRE)', note, historicalContext: note };
  }
  if (fid === 'TR100') {
    const note = '31 Dicembre 1912: Costantinopoli e Linea di Çatalca — Impero Ottomano (Mehmed V · Gran Visir Kâmil Pascià · pre-Sublime Porta 23 gen 1913!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Costantinopoli / Linea di Çatalca (TUR — Armistizio 3 Dic 1912)', adminEntity: 'Impero Ottomano — Kâmil Pascià (Costantinopoli)', note, historicalContext: note };
  }
  if (fid === 'TR222') {
    const note = '31 Dicembre 1912: Penisola di Gallipoli / istmo di Bulair difeso dall’Impero Ottomano (Armistizio di Çatalca 3 dic).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Penisola di Gallipoli / Bulair', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    const note = '31 Dicembre 1912: Regno del Montenegro (Re Nicola I · guerra dall’8 ott · occupa Sangiaccato occ./Peć/Đakovica · assedia Scutari!).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Regno del Montenegro — Re Nicola I (Assedio Scutari)', note, historicalContext: note };
  }
  if (SER_BALKAN1912_OCC_FIDS.has(fid)) {
    const note = '31 Dicembre 1912: Albania settentrionale e centrale occupata dal Regno di Serbia fino alla costa adriatica (Durazzo raggiunta a fine nov 1912 · co-flag ALB_1912)!';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Albania Occupata (Durazzo · Co-flag ALB_1912)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK')) {
    const isOcc = fid.startsWith('MK') || fid === 'YUG_HIST_KOSOVO';
    const note = isOcc
      ? '31 Dicembre 1912: Kosovo / Macedonia del Vardar (Skopje, Monastir/Bitola) occupati dalla Serbia nella Prima Guerra Balcanica (Armistizio di Çatalca 3 dic · co-flag TUR).'
      : '31 Dicembre 1912: Regno di Serbia (Re Pietro I · PM Nikola Pašić · Lega Balcanica).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Prima Guerra Balcanica (SER_1882)', note, historicalContext: note };
  }
  if (BUL_BALKAN1912_OCC_FIDS.has(fid) || fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && res.o === 'BUL')) {
    const isDob = fid === 'BG325' || fid === 'BG332';
    const isOcc = BUL_BALKAN1912_OCC_FIDS.has(fid);
    const note = isDob
      ? '31 Dicembre 1912 (anti-anacronismo!): Dobrugia Meridionale (Cadrilater · Silistra, Dobrič) ANCORA parte del Regno di Bulgaria (cessione alla Romania solo ago 1913!).'
      : isOcc
        ? '31 Dicembre 1912: Tracia / Macedonia Orientale (Serres, Drama, Kavala, Dedeağaç, Kırklareli) occupata dalla Bulgaria (Armistizio di Çatalca 3 dic · co-flag TUR).'
        : '31 Dicembre 1912: Regno di Bulgaria — Zar Ferdinando I · PM Ivan Evstratiev Geshov (pre-Radoslavov lug 1913!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Zar Ferdinando I / Geshov', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1912: Regno di Romania nei confini PRE-1913 (NEUTRALE nella Prima Guerra Balcanica · SENZA Dobrugia Meridionale! · Carlo I / Titu Maiorescu).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Carlo I / T. Maiorescu (Confini Pre-1913)', note, historicalContext: note };
  }
  if (ALB_QEMALI_DIC1912_FIDS.has(fid)) {
    const note = "31 Dicembre 1912: Governo Provvisorio d'Albania proclamato a Valona il 28 novembre 1912 da Ismail Qemali (costituito 4 dic · bandiera ALB_1912 senza stemma Wied!).";
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Governo Provvisorio d'Albania — Ismail Qemali / Valona (ALB_1912)", note, historicalContext: note };
  }
  if (CRETE_STATE_DIC1912_FIDS.has(fid)) {
    const note = "31 Dicembre 1912 (anti-anacronismo!): Stato Cretese formalmente ancora separato sotto Alto Commissario greco Stephanos Dragoumis (bandiera CRETE_1898 · co-flag GRE · Enosis formale solo 1° dic 1913!).";
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Alto Commissario Dragoumis (CRETE_1898 · Co-flag GRE)', note, historicalContext: note };
  }
  if (GRE_BALKAN1912_OCC_FIDS.has(fid) || (fid.startsWith('EL') && fid !== 'EL421' && fid !== 'EL543' && fid !== 'EL413' && !BUL_BALKAN1912_OCC_FIDS.has(fid) && !CRETE_STATE_DIC1912_FIDS.has(fid))) {
    const isOcc = GRE_BALKAN1912_OCC_FIDS.has(fid);
    const note = isOcc
      ? '31 Dicembre 1912: territorio ottomano occupato dalla Grecia (Salonicco, Macedonia occ., Lemno, Lesbo, Samo) — la Grecia NON ha firmato l’Armistizio di Çatalca!'
      : '31 Dicembre 1912: Regno di Grecia — Re Giorgio I ANCORA VIVO (fino al 18 mar 1913!) · PM Eleftherios Venizelos · in guerra attiva!';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / Venizelos (In Guerra · GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1912: Palazzi Vaticani — Papa Pio X vivo (Questione Romana aperta).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Giolitti / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1912.has(fid)) {
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese — Neutrale' };
  }

  // ── 4. TUVA / URJANCHAJ & PROTETTORATI RUSSI ──
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    const note = "31 Dicembre 1912: Urjanchaj (Tuva) — autonomia locale tra sfera mongola e cinese (NON ancora protettorato russo fino ad apr 1914!).";
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Urjanchaj / Tuva (Pre-Protettorato Russo Apr 1914!)', adminEntity: 'Urjanchaj / Tuva — Autonomia Locale (Co-flag BEIYANG)', note, historicalContext: note };
  }
  if (BUKHARA_EMIR_DIC1912_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1912_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }

  // ── 5. IMPERO RUSSO (SAN PIETROBURGO · KOKOVTSOV · RUS_EMP_1896!) ──
  if (
    RUS_EMP_POLAND_DIC1912_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1912_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const note = '31 Dicembre 1912: Impero Russo — Zar Nicola II · PM Vladimir Kokovtsov · Est. Sazonov · capitale SAN PIETROBURGO · RUS_EMP_1896.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1912)' : res.name,
      adminEntity: 'Impero Russo — Kokovtsov / San Pietroburgo (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA ──
  if (fid.startsWith('IRN_')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia — Reggenza Naser al-Molk' };
  }

  // ── 7. IMPERO OTTOMANO (AL-HASA & QATAR ANCORA OTTOMANI!), CIPRO & ARABIA ──
  if (fid.startsWith('CY_')) {
    const note = '31 Dicembre 1912: Cipro amministrata dal Regno Unito ma sotto sovranità ottomana de iure (Convenzione 1878 · co-flag TUR).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    const note = '31 Dicembre 1912: Qatar — presenza ottomana a Doha ancora attiva prima della Convenzione Anglo-Ottomana del 29 luglio 1913 (co-flag UK).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Doha / Qatar (Pre-Convenzione 1913 · Co-flag UK)', note, historicalContext: note };
  }
  if (OTTOMAN_MID_EAST_DIC1912_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const note = '31 Dicembre 1912: Impero Ottomano — Mehmed V · Gran Visir Kâmil Pascià (pre-colpo di Stato Sublime Porta 23 gen 1913!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Mehmed V / Kâmil Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1912, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    const note = '31 Dicembre 1912: Impero Ottomano — Mehmed V / Kâmil Pascià.';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Mehmed V / Kâmil Pascià', note, historicalContext: note };
  }

  // ── 8. MAROCCO (TRATTATO DI FÈS & CONVENZIONE DI MADRID — MAR_1666 SENZA STELLA VERDE!) ──
  if (fid === 'TANGER') {
    const note = '31 Dicembre 1912: Tangeri — regime diplomatico speciale internazionale (pre-Statuto del 1923 · TANGER_PRE_1923_DIPLO).';
    return { ...res, o: 'TANGER', fac: 'Neutrale', name: 'Tangeri (Regime Diplomatico Speciale Pre-1923)', adminEntity: 'Tangeri — Regime Diplomatico Internazionale (1912)', note, historicalContext: note };
  }
  if (fid === 'ES_RIF') {
    const note = '31 Dicembre 1912: Protettorato Spagnolo del Marocco delimitato dalla Convenzione di Madrid (27 nov 1912 · bandiera rossa piena alawide MAR_1666, NO stella verde 1915!).';
    return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Convenzione 27 Nov 1912)', adminEntity: 'Regno di Spagna — Protettorato del Marocco (Co-flag MAR_1666)', note, historicalContext: note };
  }
  if (/^MA\d+$/.test(fid)) {
    const note = '31 Dicembre 1912: Protettorato Francese del Marocco (Trattato di Fès, 30 mar 1912 · Sultano Yusef / Res. Gen. Lyautey · bandiera rossa piena alawide MAR_1666, NO stella verde fino al nov 1915!).';
    return { ...res, o: 'F_NAF', fac: 'Alleati', adminEntity: 'Protettorato Francese del Marocco (Trattato di Fès · Co-flag MAR_1666)', note, historicalContext: note };
  }

  // ── 9. NIGERIA ANCORA DIVISA (NORD vs SUD — UNIFICAZIONE 1° GEN 1914!) ──
  if (NGA_NORTH_1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1912: Protettorato della Nigeria Settentrionale separato dalla Nigeria Meridionale (unificazione 1° gen 1914!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Protettorato della Nigeria Settentrionale (UK · NGA_NORTH_1900)', note, historicalContext: note };
  }
  if (NGA_SOUTH_1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1912: Colonia e Protettorato della Nigeria Meridionale separata dalla Nigeria Settentrionale (unificazione 1° gen 1914!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (UK · NGA_SOUTH_1900)', note, historicalContext: note };
  }

  // ── 10. IMPERO COLONIALE TEDESCO 100% INTEGRO (NEUKAMERUN 1912!) ──
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = fid === 'AEF_CM'
      ? "31 Dicembre 1912: Kamerun & Neukamerun — nel 1912 entrano in vigore le cessioni franco-tedesche del 4 nov 1911 (accesso tedesco a Congo e Ubangi; Becco d'Anatra ceduto alla Francia)."
      : '31 Dicembre 1912: Impero Tedesco — Kamerun (GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun & Neukamerun (Trasf. 1912 · GER_1871)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1912: Walvis Bay — exclave portuale della Provincia del Capo (Unione Sudafricana · PM Louis Botha · SAF_1910), incuneata sulla costa atlantica dell'Africa del Sud-Ovest Tedesca.";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay (SAF_1910)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1912: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · capitale Windhoek · Gov. Theodor Seitz) — colonia dell'Impero Tedesco (GER_1871); solo l'enclave portuale di Walvis Bay appartiene all'Unione Sudafricana.";
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek — Integra)', adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1912_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Rabaul · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1912_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (Capitale Melbourne)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 11. EGITTO (EGY_1882) & LIBIA (SOLO FASCIA COSTIERA ITA POST-OUCHY!) ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1912: Chedivato d'Egitto (Abbas II Hilmi · Lord Kitchener · EGY_1882 a 1 mezzaluna/1 stella · sovranità ottomana de iure!).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (EGY_1882 · Co-flag UK)", note, historicalContext: note };
  }
  if (LIBYA_ITA_DIC1912.has(fid)) {
    const note = '31 Dicembre 1912: fascia costiera libica (Tripoli, Homs, Zuara, Misurata, Bengasi, Derna, Tobruk) sotto controllo italiano dopo il Trattato di Ouchy/Losanna (18 ott 1912).';
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Libia Italiana — Fascia Costiera (Post-Ouchy 18 Ott 1912)', note, historicalContext: note };
  }
  if (LIBYA_SENUSSI_DIC1912.has(fid)) {
    const note = '31 Dicembre 1912 (anti-anacronismo!): entroterra libico (Gharyan, Ghadames, Gebel Nefusa, intero Fezzan e Cirenaica interna) NON ancora occupato dall’Italia — resistenza arabo-senussita!';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', adminEntity: 'Resistenza Arabo-Senussita — Entroterra Libico & Fezzan', note, historicalContext: note };
  }

  // ── 12. AMERICHE, ASIA & RESTO DEL MONDO (TAFT · MADERO · BEIYANG 1912 · NO CANBERRA!) ──
  if (fid === 'MX_VER') {
    const note = '31 Dicembre 1912: porto di Veracruz pienamente messicano — NESSUNA occupazione USA fino al 21 aprile 1914!';
    return { ...res, o: 'MEX', fac: 'Neutrale', name: 'Veracruz (Messico — NO Occupazione USA fino ad Apr 1914!)', adminEntity: 'Stati Uniti Messicani — Francisco I. Madero', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = '31 Dicembre 1912: Stati Uniti — 48 Stati (NM 6 gen, AZ 14 feb) & bandiera 48★ (4 lug 1912)! Pres. William Howard Taft ANCORA IN CARICA (Wilson giura 4 mar 1913!).';
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. William Howard Taft (48★)", note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') {
    return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Canale in Costruzione · Pre-Ago 1914)' };
  }
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Pienamente Sovrana)' };
  if (fid === 'HIST_XX_MONGOLIA') {
    const note = '31 Dicembre 1912: Bogd Khanato di Mongolia — Accordo russo-mongolo di Urga (3 nov 1912 · Khovd presa ago 1912 · pre-Dichiarazione Sino-Russa 5 nov 1913!).';
    return { ...res, o: 'MON', fac: 'Neutrale', adminEntity: 'Bogd Khanato di Mongolia — Accordo di Urga (3 Nov 1912)', note, historicalContext: note };
  }
  if (BEIYANG_DIC1912_FIDS.has(fid)) {
    const note = '31 Dicembre 1912: Repubblica di Cina (5 colori BEIYANG_1912 · abdicazione Puyi 12 feb · Pres. provvisorio Yuan Shikai · KMT ago 1912).';
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Provvisorio (BEIYANG_1912)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — 5 Colori)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Elefante Bianco SIA_1916)' };
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Hermes da Fonseca)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII / Conte di Romanones)' };
  if (res.o === 'MEX') {
    const note = '31 Dicembre 1912: Messico — Pres. Francisco I. Madero ANCORA in carica (pre-Decena Trágica feb 1913!).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Francisco I. Madero (MEX_1893)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Triplice Alleanza (GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Crisi Home Rule / Ulster Covenant 28 Set 1912)' };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana de facto' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Edward Morris · NFLD_1904)' };
  if (fid === 'EL421') {
    const note = '31 Dicembre 1912: Dodecaneso (Rodi, Coo, Lero...) occupato militarmente dal Regno d’Italia (apr–mag 1912) e trattenuto dopo Ouchy (co-flag TUR).';
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Isole Italiane dell'Egeo — Occupazione Militare (Co-flag TUR)", note, historicalContext: note };
  }
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Menelik II ancora formalmente vivo · Erede Lij Iyasu)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1912: Regno d'Italia — Giovanni Giolitti (Trattato di Ouchy 18 ott, riforma elettorale giu 1912, Triplice Alleanza rinnovata 5 dic!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Giolitti / San Giuliano)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
