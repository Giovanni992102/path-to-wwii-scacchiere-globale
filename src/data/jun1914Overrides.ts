/**
 * Override Geopolitici e ADM1 — Scenario Baseline Pre-Bellico 28 Giugno 1914 (Vigilia di Sarajevo)
 * (STEP_GIU_1914 = 114, nuova prima tappa cronologica assoluta, 115 fasi totali).
 *
 * Architettura anti-leak:
 * - applyJun1914Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - ZERO fronti WWI, ZERO occupazioni belliche in Belgio, Lussemburgo, Francia NE, Polonia, Galizia, Serbia o Albania.
 * - Triplice Alleanza (Asse): GER, AHE, ITA.
 * - Triplice Intesa + Alleanza Anglo-Giapponese (Alleati): UK (+Dominions/Raj), FRA, RUS_EMP, JAP, EGY (de facto UK).
 * - Neutrali: TUR (100% integro incl. IQBA, Van, Gallipoli, Hejaz!), BEL, LUX, SER, MNE, ROM (Carlo I vivo!), BUL, GRE,
 *   ALB (100% unificata sotto Guglielmo di Wied!), POR, SPR, USA, MEX (Huerta + co-flag USA a Veracruz), BRA, BEIYANG, SIA, ecc.
 * - Impero Coloniale Tedesco 100% INTEGRO: Qingdao (via qingdaoTimeline.ts), 14 PG* Nuova Guinea Tedesca, Nauru, Samoa,
 *   10 Micronesia, Togo, Kamerun (Douala/Yaoundé/Garoua), SWA (Windhoek), AOT (Tanganica/Ruanda/Burundi).
 * - Libia Italiana: Fezzan (6 prov.) ANCORA ITALIANO (Asse)! Solo 4 province interne cirenaiche = SENUSSI.
 * - Egitto: Chedivato (EGY_1882 a 1 mezzaluna/1 stella, co-flag UK) con INTERO Sinai = EGY.
 * - Cipro: amministrazione UK con sovranità ottomana de iure (co-flag TUR).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_GIU_1914 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

// Frontiera tedesca pre-bellica (Alsazia-Lorena + Corridoio/Danzica/Memel/Saar/Nordslesvig/Eupen/Hlučín/Alta Slesia/Posnania)
const GER_FRONTIER_JUN1914_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33', // Alsazia-Lorena (incl. Thann / Dannemarie pre-ago 1914!)
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Dipartimenti francesi nord-orientali e tutti gli split WWI occidentali francesi = 100% FRA al 28 giu 1914!
const FRA_PEACETIME_JUN1914_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

// Tutta la Polonia del Congresso = 100% Impero Russo al 28 giu 1914!
const RUS_EMP_POLAND_JUN1914_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Galizia austriaca + Bucovina (100% AHE al 28 giu 1914! Valutate PRIMA di RUS_EMP!)
const AHE_GALICIA_BUKOVINA_JUN1914_FIDS = new Set([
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

// Confine austro-italiano pre-bellico (AHE 100% intatto!)
const AHE_ITALY_BORDER_JUN1914_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania unificata (12 prefetture = 100% Principato d'Albania, Principe Guglielmo di Wied)
const ALB_UNIFIED_JUN1914_FIDS = new Set([
  'AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022',
  'AL031', 'AL032', 'AL033', 'AL034', 'AL035',
]);

const ROM_NEUTRAL_JUN1914_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
  'BG325', 'BG332',
]);

const BUL_THRACE_JUN1914_FIDS = new Set(['EL511', 'EL512', 'EL513']);

const BUKHARA_EMIR_JUN1914_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_JUN1914_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_JUN1914_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

// Impero Ottomano 100% integro e NEUTRALE (include IQBA Basra/Qurna, Van TRB21, Gallipoli TR222, Palestina, Siria, Libano, Giordania, Yemen)
// NOTA: il Sinai (EGSIN*, EGJS*) resta EGY (Chedivato d'Egitto, de facto UK)!
const OTTOMAN_MID_EAST_JUN1914_TUR_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'TRB21', 'TR222',
  'IQBA', // Basra & Qurna ancora pienamente ottomane!
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'IQMA', 'IQDQ', 'IQMU', 'IQWA',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Libia Italiana al 28 giu 1914: 18 province ITA (incl. Fezzan!) vs SOLO 4 province deserto cirenaico interno = SENUSSI
const LIBYA_ITA_JUN1914 = new Set([
  'LYTB', 'LYMB', 'LYNQ', 'LYMI', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYBA', 'LYDR', 'LYBU',
  'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU', // Fezzan ancora presidiato dall'Italia!
]);
const LIBYA_SENUSSI_JUN1914 = new Set(['LYKF', 'LYWA', 'LYJA', 'LYMJ']);

// 14 province della Nuova Guinea Tedesca (Kaiser-Wilhelmsland + Arcipelago di Bismarck + Bougainville)
const GERMAN_NEW_GUINEA_JUN1914_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);

// 8 province del Territorio di Papua (Australia)
const AUS_PAPUA_JUN1914_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const BEIYANG_JUN1914_FIDS = new Set([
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

const POR_COLONIES_JUN1914 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyJun1914Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. EUROPA OCCIDENTALE (PACE GENERALE — BELGIO, LUSSEMBURGO & FRANCIA 100% LIBERI!) ──
  if (fid === 'BE336') {
    const note = '28 Giugno 1914: Eupen-Malmedy (Impero Tedesco, Provincia del Reno · pre-Versailles 1920).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    const note = '28 Giugno 1914: Regno del Belgio integralmente neutrale e libero (neutralità permanente 1839 · Re Alberto I).';
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Neutralità Permanente 1839 (Re Alberto I)', note, historicalContext: note };
  }
  if (fid === 'LU000') {
    const note = '28 Giugno 1914: Granducato di Lussemburgo neutrale e intatto (Granduchessa Maria Adelaide).';
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale', note, historicalContext: note };
  }
  if (FRA_PEACETIME_JUN1914_FIDS.has(fid)) {
    const note = '28 Giugno 1914: Terza Repubblica Francese — frontiera pre-bellica intatta (Pres. Poincaré · PM René Viviani · Jean Jaurès vivo!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Confine Pre-Bellico (1914)', note, historicalContext: note };
  }
  if (GER_FRONTIER_JUN1914_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? "28 Giugno 1914: Reichsland Elsaß-Lothringen (Impero Tedesco, Strasburgo/Metz · pre-1918)."
      : '28 Giugno 1914: Impero Tedesco — Triplice Alleanza (Kaiser Guglielmo II · Bethmann Hollweg · Capo S.M. Helmuth von Moltke il Giovane!).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Moltke il Giovane (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = "28 Giugno 1914: Kristiania, capitale del Regno di Norvegia (non ancora ribattezzata Oslo fino al 1° gennaio 1925!).";
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1° Gen 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Neutrale)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = "28 Giugno 1914: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato delle Svalbard solo nel 1920, in vigore 1925).";
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (100% INTEGRO — VALUTATO PRIMA DI RUS_EMP PER GALIZIA & BUCOVINA!) ──
  if (
    AHE_ITALY_BORDER_JUN1914_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_JUN1914_FIDS.has(fid) ||
    isAheGaliciaKresy(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const overrideName =
      fid === 'PL822' ? 'Przemyśl (Galizia Austro-Ungarica — Pace)' :
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (AHE)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (AHE)' :
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale / Val di Ledro / Ala / Avio (AHE)' :
      fid === 'ITH43' ? 'Gorizia & Gradisca / Monfalcone (AHE)' :
      fid === 'ITH44' ? 'Trieste / Triest (AHE)' :
      fid === 'HR036' ? 'Istria / Pola (AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — AHE)' :
      fid === 'RO215' || fid === 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' ? 'Bucovina / Czernowitz (AHE)' :
      res.name;
    const note =
      fid === 'BA_SARAJEVO' || fid === 'YUG_HIST_BOSNIA'
        ? "28 Giugno 1914 (mattina — vigilia dell'attentato!): Condominio Austro-Ungarico di Bosnia ed Erzegovina; Arciduca Francesco Ferdinando in visita a Sarajevo."
        : "28 Giugno 1914: Impero Austro-Ungarico — Triplice Alleanza (Francesco Giuseppe I · Erede Arciduca Francesco Ferdinando vivo! · Est. Berchtold · Conrad).";
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Triplice Alleanza (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. BALCANI (TUTTI NEUTRALI — ALBANIA 100% UNIFICATA SOTTO WIED!) ──
  if (fid === 'ME000') {
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Regno del Montenegro — Re Nicola I (Neutrale · MNE_1910)' };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK')) {
    const note = '28 Giugno 1914: Regno di Serbia in tempo di pace (post-1913 · Re Pietro I / Reggente Alessandro dal 24 giu · PM Nikola Pašić).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Vigilia di Sarajevo (SER_1882)', note, historicalContext: note };
  }
  if (ROM_NEUTRAL_JUN1914_FIDS.has(fid)) {
    const note = '28 Giugno 1914: Regno di Romania nei confini del 1913 (Re Carlo I ancora vivo fino al 10 ott 1914! · PM Ion I. C. Brătianu).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I Vivo (Neutrale · Confini 1913)', note, historicalContext: note };
  }
  if (BUL_THRACE_JUN1914_FIDS.has(fid) || (fid.startsWith('BG') && res.o === 'BUL')) {
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Neutrale (Confini 1913 · Zar Ferdinando I)' };
  }
  if (ALB_UNIFIED_JUN1914_FIDS.has(fid)) {
    const note = "28 Giugno 1914: Principato d'Albania unificato (ZERO occupazioni italiane a Valona o greche nell'Epiro del Nord!) — Principe Guglielmo di Wied ancora regnante a Durazzo (fino al 3 set 1914).";
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania — Principe Guglielmo di Wied (ALB_1914)", note, historicalContext: note };
  }
  if (fid.startsWith('EL') && fid !== 'EL421' && !BUL_THRACE_JUN1914_FIDS.has(fid)) {
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Costantino I / PM Venizelos (Neutrale · GRE_1863)' };
  }
  if (fid === 'VAT_HIST') {
    const note = '28 Giugno 1914: Palazzi Vaticani — Papa Pio X ancora vivo (fino al 20 ago 1914 · Questione Romana aperta).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X Vivo! · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Papa Pio X Vivo)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_JUN1914.has(fid)) {
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese — Neutrale (Manuel de Arriaga)' };
  }

  // ── 4. PROTETTORATI RUSSI IN ASIA CENTRALE ──
  if (BUKHARA_EMIR_JUN1914_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_JUN1914_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }

  // ── 5. IMPERO RUSSO (100% INTEGRO: POLONIA DEL CONGRESSO, BALTICI, FINLANDIA, BESSARABIA, KARS, TUVA!) ──
  if (
    RUS_EMP_POLAND_JUN1914_FIDS.has(fid) ||
    fid === 'SOV_ADM1_RUS_55_TUVA' ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_JUN1914_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isTuva = fid === 'SOV_ADM1_RUS_55_TUVA';
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const note = isTuva
      ? "28 Giugno 1914: Territorio dell'Urjanchaj (Tuva) — Protettorato dell'Impero Russo dal 17 aprile 1914."
      : '28 Giugno 1914: Impero Russo — Triplice Intesa (Zar Nicola II · PM Goremykin · Est. Sazonov · capitale SAN PIETROBURGO · tricolore RUS_EMP_1896 senza cantone giallo!).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isTuva
        ? "Tuva / Urjanchaj (Protettorato Impero Russo — Apr 1914)"
        : isSpb
          ? 'San Pietroburgo (Capitale Impero Russo — Pre-Pietrogrado 31 Ago 1914)'
          : res.name,
      adminEntity: 'Impero Russo — San Pietroburgo (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA NEUTRALE ──
  if (fid.startsWith('IRN_')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Neutrale · Sfere R/UK)' };
  }

  // ── 7. IMPERO OTTOMANO (100% INTEGRO & NEUTRALE!) & CIPRO (UK + CO-FLAG TUR) ──
  if (fid.startsWith('CY_')) {
    const note = "28 Giugno 1914: Cipro sotto amministrazione britannica ma ANCORA formalmente sotto sovranità ottomana de iure (fino all'annessione del 5 nov 1914 · co-flag TUR).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)', note, historicalContext: note };
  }
  if (OTTOMAN_MID_EAST_JUN1914_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const note = fid === 'IQBA'
      ? '28 Giugno 1914: Basra e Qurna pienamente ottomane (Impero Ottomano neutrale · pre-guerra!).'
      : '28 Giugno 1914: Impero Ottomano — Neutrale (Sultano Mehmed V · Gran Visir Said Halim Pascià · pre-alleanza 2 ago 1914!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Neutrale (Mehmed V / Said Halim Pascià)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Sceiccato del Qatar (Pre-Trattato UK 3 Nov 1916)' };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_GIU_1914, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Neutrale (Mehmed V / Said Halim Pascià)' };
  }

  // ── 8. IMPERO COLONIALE TEDESCO INTEGRO AL 100% (AFRICA & PACIFICO!) ──
  if (fid === 'HIST_XX_TOGO') {
    const note = '28 Giugno 1914: Togoland (Protettorato tedesco di Lomé — integro fino ad agosto 1914).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = '28 Giugno 1914: Kamerun tedesco (incl. Neukamerun 1911, Douala, Yaoundé e Garoua) integro al 100%.';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun & Neukamerun (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "28 Giugno 1914: Walvis Bay — exclave portuale della Provincia del Capo (Unione Sudafricana · PM Louis Botha · SAF_1910), incuneata sulla costa dell'Africa del Sud-Ovest Tedesca.";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay (SAF_1910)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "28 Giugno 1914: Africa del Sud-Ovest Tedesca (Windhoek, Lüderitzbucht, Swakopmund) integra al 100% — nessuna occupazione sudafricana!";
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek — Integra)', adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)', note, historicalContext: note };
  }
  if (
    fid === 'TZ_WWI_SE_LETTOW' ||
    fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
    fid === 'HIST_XX_RWANDA_BELGIUM' ||
    fid === 'HIST_XX_BURUNDI'
  ) {
    const note = '28 Giugno 1914: Africa Orientale Tedesca (Dar es Salaam, Tabora, Ruanda, Burundi) integra al 100%.';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)', note, historicalContext: note };
  }
  if (GERMAN_NEW_GUINEA_JUN1914_FIDS.has(fid)) {
    const note = '28 Giugno 1914: Nuova Guinea Tedesca (Kaiser-Wilhelmsland, Rabaul/Arcipelago Bismarck, Bougainville) — integra fino a set 1914.';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Rabaul · GER_1871)', note, historicalContext: note };
  }
  if (AUS_PAPUA_JUN1914_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: 'Commonwealth dell’Australia — Territorio di Papua (PM Joseph Cook)' };
  }
  if (fid === 'NR_NAURU') {
    const note = '28 Giugno 1914: Nauru amministrata dalla Nuova Guinea Tedesca (occupata da AUS solo a nov 1914).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_SAMOA') {
    const note = '28 Giugno 1914: Samoa Tedesche (Apia — occupate da NZL solo il 29–30 ago 1914).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    const note = '28 Giugno 1914: Micronesia Tedesca (Marianne, Caroline, Marshall e Palau — occupate dal Giappone solo a set–ott 1914).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)', note, historicalContext: note };
  }

  // ── 9. EGITTO (CHEDIVATO EGY_1882, INTERO SINAI = EGY!) & LIBIA (FEZZAN ANCORA ITALIANO!) ──
  if (fid.startsWith('EG')) {
    const isSinai = fid.startsWith('EGSIN') || fid.startsWith('EGJS');
    const note = isSinai
      ? "28 Giugno 1914: Penisola del Sinai nel Chedivato d'Egitto (de iure ottomano, controllato de facto dal Regno Unito · bandiera EGY_1882 a 1 mezzaluna/1 stella · nessuna invasione ottomana fino al feb 1915!)."
      : "28 Giugno 1914: Chedivato d'Egitto (Chedivè Abbas II Hilmi · Console Gen. UK Lord Kitchener · bandiera khediviale EGY_1882 a 1 mezzaluna e 1 stella · sovranità ottomana de iure fino al 18 dic 1914!).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (EGY_1882 · Co-flag UK)", note, historicalContext: note };
  }
  if (LIBYA_ITA_JUN1914.has(fid)) {
    const isFezzan = fid === 'LYSB' || fid === 'LYMQ' || fid === 'LYGT' || fid === 'LYWS' || fid === 'LYWD' || fid === 'LYJU';
    const note = isFezzan
      ? "28 Giugno 1914: Fezzan (Murzuk, Sebha, Ghat) ANCORA presidiato dal Regno d'Italia (sarà evacuato solo nell'autunno–inverno 1914!)."
      : "28 Giugno 1914: Libia Italiana (Tripolitania, Cirenaica costiera e Fezzan · Italia membro della Triplice Alleanza!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Libia Italiana — Triplice Alleanza (Fezzan ancora ITA)", note, historicalContext: note };
  }
  if (LIBYA_SENUSSI_JUN1914.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', adminEntity: 'Ordine Senussita — Entroterra Profondo Cirenaico (Kufra / Jaghbub)' };
  }

  // ── 10. AMERICHE, ASIA & RESTO DEL MONDO (VERACRUZ USA, HUERTA, PANAMA PRE-APERTURA, CINA 5 COLORI!) ──
  if (fid === 'MX_VER') {
    const note = "28 Giugno 1914: Porto di Veracruz occupato militarmente dagli Stati Uniti (21 apr – 23 nov 1914) durante la Rivoluzione Messicana contro Victoriano Huerta (co-flag USA).";
    return { ...res, o: 'MEX', fac: 'Neutrale', name: 'Veracruz (Occupazione Militare USA · Apr–Nov 1914)', adminEntity: 'Stati Uniti Messicani — Veracruz Occupata USA (Co-flag USA)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi (Dannebrog)' };
  }
  if (fid === 'HIST_XX_SIERRA_LEONE') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "28 Giugno 1914: Stati Uniti d'America neutrali (Pres. Woodrow Wilson · Seg. Stato W. J. Bryan · Canale di Panama non ancora aperto · Veracruz occupata · 48★).";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America (Neutrale · Wilson / Bryan · 48★)", note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') {
    const note = '28 Giugno 1914: Repubblica di Panama — il Canale di Panama NON è ancora aperto ufficialmente (aprirà il 15 agosto 1914).';
    return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Canale Pre-Apertura · 15 Ago 1914)', note, historicalContext: note };
  }
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Pienamente Sovrana)' };
  if (fid === 'HIST_XX_MONGOLIA') return { ...res, o: 'MON', fac: 'Neutrale', adminEntity: 'Bogd Khanato di Mongolia (Pre-Kjachta 1915 · MON_1911)' };
  if (BEIYANG_JUN1914_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '28 Giugno 1914: Shandong nella Repubblica di Cina (5 colori BEIYANG_1912); la baia di Kiautschou/Qingdao è concessione tedesca integra (nessuna occupazione giapponese!).'
      : '28 Giugno 1914: Repubblica di Cina neutrale (Pres. Yuan Shikai · 5 colori BEIYANG_1912).';
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Pres. (5 Colori BEIYANG_1912)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Neutrale · 5 Colori)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Neutrale · Elefante Bianco SIA_1916)' };
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Pres. Hermes da Fonseca · Neutrale)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Neutrale)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Neutrale)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Re Alfonso XIII · Neutrale)' };
  if (res.o === 'MEX') {
    const note = '28 Giugno 1914: Stati Uniti Messicani — Pres. Victoriano Huerta ancora in carica (fino al 15 lug) dopo la battaglia di Zacatecas (23 giu); Veracruz occupata USA (MEX_1893).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Victoriano Huerta (MEX_1893)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Triplice Alleanza (Moltke il Giovane · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Irlanda (Crisi dell'Home Rule 1914)" };
  }
  if (fid === 'ES_RIF') return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco' };
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (PM Edward Morris · NFLD_1904)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Isole Italiane dell'Egeo (Triplice Alleanza · Co-flag TUR)" };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana (Triplice Alleanza)' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea (Triplice Alleanza)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Lij Iyasu · Neutrale)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "28 Giugno 1914: Regno d'Italia nella Triplice Alleanza (Re Vittorio Emanuele III · PM Salandra · Est. Antonino di San Giuliano · Papa Pio X vivo!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Salandra / San Giuliano)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
