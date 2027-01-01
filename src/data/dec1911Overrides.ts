/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1911
 * (STEP_DIC_1911 = 117, nuova prima tappa cronologica assoluta, 118 fasi totali).
 *
 * Architettura anti-leak:
 * - applyDec1911Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Punti critici rispetto al 31 Dic 1912 (STEP_DIC_1912 = 116):
 *   1. Rivoluzione Xinhai in Cina (Wuchang, 10 ott 1911):
 *      - QING (Puyi ancora formalmente sul trono fino al 12 feb 1912, PM Yuan Shikai, drago giallo QING_1889):
 *        Pechino, Tianjin, Hebei, East Hebei, Henan, Shandong, Gansu, Ningxia, Qinghai, Mongolia Interna,
 *        Manciuria, Xinjiang, Tibet (guarnigioni Qing in ammutinamento; 13° Dalai Lama ancora esule a Darjeeling!).
 *      - XINHAI (17 province centro-meridionali in secessione, Sun Yat-sen eletto 29 dic ma NON insediato fino al 1° gen 1912!):
 *        Hubei, Hunan, Jiangxi, Jiangsu, Shanghai, Zhejiang, Anhui, Fujian, Guangdong, Hainan, Guangxi,
 *        Sichuan, Chongqing, Yunnan, Guizhou, Shaanxi, Shanxi.
 *   2. Mongolia Esterna: indipendenza proclamata il 29 dic 1911 (Bogd Khan · Khovd ancora Qing · NO Urga nov 1912!).
 *   3. Guerra Italo-Turca (29 set 1911, decreto unilaterale annessione 5 nov):
 *      - SOLO 5 teste di ponte costiere ITA (LYTB Tripoli, LYMB Homs, LYBA Bengasi, LYDR Derna, LYBU Tobruk) con co-flag TUR!
 *      - Altre 17 province LY* (incl. Misurata, Zuara, Zawiya, intero Fezzan & Cirenaica interna) = TUR!
 *      - Dodecaneso (EL421) = ANCORA TUR (occupazione italiana apr–mag 1912!).
 *   4. Europa Ottomana 100% intatta (pre-Lega / pre-Prima Guerra Balcanica):
 *      - TUTTA Albania, Kosovo, Macedonia del Vardar, Pirin/Rodopi (BG413, BG424, BG425), Tracia, Macedonia Greca,
 *        Epiro, Isole Egee Or. (Lesbo, Lemno, Samo, Chio), Agio Oros e Dodecaneso = TUR!
 *      - CRETE (EL431..EL434) = CRETE_1898 (alta sovranità nominale ottomana -> co-flag TUR).
 *   5. Marocco: Sultano Abd al-Hafid sovrano de jure (MAR_1666) con occupazione militare FRA (MA02/03/04/06) e SPR (ES_RIF);
 *      NO Trattato di Fès (30 mar 1912)! Neukamerun: convenzione 4 nov 1911 firmata, consegna fisica nel 1912!
 *   6. Persia: Crisi di Shuster (co-flag RUS_EMP su nord Persia: EAZ/WAZ/ARD/GIL/QAZ).
 *   7. USA: 46 Stati (USA_46!) — US_NM & US_AZ ancora Territori! Nicaragua libero (NO Marines 1912!).
 *   8. India Britannica: Bengala ancora diviso & capitale Calcutta fino ad aprile 1912!
 *   9. Portogallo: Costituzione Repubblicana ago 1911 & bandiera verde-rossa (30 giu 1911).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1911 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1911_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1911_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1911_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1911_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1911_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Europa Ottomana 100% Intatta al 31 Dicembre 1911 (PRE-Guerre Balcaniche!)
const TUR_BALKANS_INTACT_DIC1911_FIDS = new Set([
  // Intera Albania (rivolta malissora 1911 domata, NO indipendenza fino al 28 nov 1912!)
  'AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022',
  'AL031', 'AL032', 'AL033', 'AL034', 'AL035',
  // Kosovo & intera Macedonia del Vardar
  'YUG_HIST_KOSOVO',
  'MK001', 'MK002', 'MK003', 'MK004', 'MK005', 'MK006', 'MK007', 'MK008',
  // Macedonia del Pirin & Rodopi Meridionali (Bulgaria pre-1912!)
  'BG413', 'BG424', 'BG425',
  // Tracia, Macedonia Greca, Epiro (Giannina+Thesprotia), Isole Egee Or. & Dodecaneso!
  'TR100', 'TR211', 'TR212', 'TR213', 'TR222',
  'EL511', 'EL512', 'EL513', 'EL514', 'EL515',
  'EL521', 'EL522', 'EL523', 'EL524', 'EL525', 'EL526', 'EL527',
  'EL531', 'EL532', 'EL533',
  'EL542', 'EL543',
  'EL411', 'EL412', 'EL413',
  'EL421', // Dodecaneso ANCORA OTTOMANO (occupazione ITA apr–mag 1912!)
]);

const CRETE_STATE_DIC1911_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

// Romania pre-1913 (SENZA Dobrugia Meridionale BG325/BG332!)
const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Guerra Italo-Turca (31 Dic 1911): 5 sole teste di ponte costiere ITA vs 17 province TUR!
const LIBYA_ITA_DIC1911 = new Set([
  'LYTB', // Tripoli (con Ain Zara)
  'LYMB', // Homs
  'LYBA', // Bengasi
  'LYDR', // Derna
  'LYBU', // Tobruk
]);

const LIBYA_TUR_DIC1911 = new Set([
  'LYMI', 'LYNQ', 'LYZA', // Misurata, Zuara, Zawiya — NON ancora occupate nel 1911!
  'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD', // Intero Fezzan ottomano/senussita
  'LYKF', 'LYWA', 'LYJA', 'LYMJ', // Cirenaica interna (co-flag SENUSSI)
]);

const BUKHARA_EMIR_DIC1911_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1911_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_DIC1911_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1911_TUR_FIDS = new Set([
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

// Rivoluzione Xinhai (31 Dicembre 1911): Nord Qing vs 17 province rivoluzionarie centro-meridionali
const QING_DIC1911_FIDS = new Set([
  'CHN_BEIJING', 'CHN_TIANJIN', 'CHN_HEBEI', 'CHN_EAST_HEBEI',
  'CHN_HENAN', 'CHN_SHANDONG', 'CHN_GANSU', 'CHN_NINGXIA', 'CHN_QINGHAI',
  'CHN_INNER_MONGOLIA', 'CHN_INNER_MONGOLIA_WEST', 'CHN_MEJ_CHAHAR_SOUTH', 'CHN_MEJ_SHANXI_NORTH',
  'CHN_LIAONING', 'CHN_JILIN', 'CHN_HEILONGJIANG',
  'CHN_MANCHUKUO_XINGAN_NORTH', 'CHN_MANCHUKUO_XINGAN_SOUTH',
  'CHN_MAN_HEIHO', 'CHN_MAN_LUNGKIANG', 'CHN_MAN_SZANKIANG',
  'CHN_MAN_HSINGAN_EAST', 'CHN_MAN_HSINGAN_WEST',
  'CHN_MAN_CHIENTAO', 'CHN_MAN_ANTUNG', 'CHN_MAN_CHINCHOW', 'CHN_MAN_JEHOL',
  'CHN_XINJIANG', 'CHN_XINJIANG_ETR', 'CHN_XINJIANG_KASHGAR',
  'CHN_TIBET', // Guarnigioni Qing in ammutinamento a Lhasa; 13° Dalai Lama esule a Darjeeling!
]);

const XINHAI_DIC1911_FIDS = new Set([
  'CHN_HUBEI', 'CHN_HUNAN', 'CHN_JIANGXI',
  'CHN_JIANGSU', 'CHN_SHANGHAI', 'CHN_ZHEJIANG', 'CHN_ANHUI', 'CHN_FUJIAN',
  'CHN_GUANGDONG', 'CHN_HAINAN', 'CHN_GUANGXI',
  'CHN_SICHUAN', 'CHN_CHONGQING', 'CHN_YUNNAN', 'CHN_GUIZHOU',
  'CHN_SHAANXI', 'CHN_SHANXI',
]);

const GERMAN_NEW_GUINEA_DIC1911_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1911_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const POR_COLONIES_DIC1911 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyDec1911Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. EUROPA OCCIDENTALE & NORDICA (PACE) ──
  if (fid === 'BE336') {
    const note = '31 Dicembre 1911: Eupen-Malmedy (Impero Tedesco, Provincia del Reno).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Neutralità Permanente 1839 (Re Alberto I)' };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale' };
  }
  if (FRA_PEACETIME_DIC1911_FIDS.has(fid)) {
    const note = '31 Dicembre 1911: Terza Repubblica Francese (Pres. Armand Fallières · PM Joseph Caillaux — pre-Poincaré gen 1912!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Caillaux', note, historicalContext: note };
  }
  if (GER_FRONTIER_DIC1911_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? '31 Dicembre 1911: Reichsland Elsaß-Lothringen — nuova Costituzione e Landtag bicamerale (31 mag 1911).'
      : '31 Dicembre 1911: Impero Tedesco — Triplice Alleanza (Guglielmo II · Bethmann Hollweg · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bethmann Hollweg (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1911: Kristiania, capitale del Regno di Norvegia (Amundsen ha appena raggiunto il Polo Sud, 14 dic 1911!).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Neutrale)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = '31 Dicembre 1911: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (100% INTEGRO — AEHRENTHAL VIVO!) ──
  if (
    AHE_ITALY_BORDER_DIC1911_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1911_FIDS.has(fid) ||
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
    const note = '31 Dicembre 1911: Impero Austro-Ungarico — Francesco Giuseppe I · Est. Alois Lexa von Aehrenthal (vivo fino a feb 1912!) · PM Stürgkh / Khuen-Héderváry.';
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Aehrenthal (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. BALCANI & EUROPA OTTOMANA 100% INTATTA (PRE-GUERRE BALCANICHE!) ──
  if (TUR_BALKANS_INTACT_DIC1911_FIDS.has(fid)) {
    const isDodec = fid === 'EL421';
    const isAlb = fid.startsWith('AL');
    const note = isDodec
      ? '31 Dicembre 1911 (anti-anacronismo critico!): Dodecaneso (Rodi, Coo, Lero...) ANCORA interamente ottomano — occupazione italiana solo apr–mag 1912!'
      : isAlb
        ? '31 Dicembre 1911 (anti-anacronismo!): Albania integralmente parte dell’Impero Ottomano (indipendenza solo 28 nov 1912!).'
        : '31 Dicembre 1911: Europa ottomana 100% intatta — pre-Lega Balcanica e pre-Prima Guerra Balcanica (Mehmed V · Gran Visir Mehmed Said Pascià)!';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: isDodec ? 'Dodecaneso / Rodi (Impero Ottomano — Pre-Mag 1912!)' : res.name,
      adminEntity: 'Impero Ottomano — Europa Ottomana Intatta (Pre-1912)',
      note,
      historicalContext: note,
    };
  }
  if (CRETE_STATE_DIC1911_FIDS.has(fid)) {
    const note = '31 Dicembre 1911: Stato Cretese autonomo sotto alta sovranità nominale dell’Impero Ottomano (bandiera CRETE_1898 · co-flag TUR · pre-Enosis 1913!).';
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Alta Sovranità Ottomana (CRETE_1898 · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Regno del Montenegro — Re Nicola I (Confini Pre-1912)' };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22')) {
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Confini Pre-1912 (Re Pietro I / Pašić)' };
  }
  if (fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && !fid.startsWith('BG413') && !fid.startsWith('BG424') && !fid.startsWith('BG425') && res.o === 'BUL')) {
    const note = (fid === 'BG325' || fid === 'BG332')
      ? '31 Dicembre 1911: Dobrugia Meridionale parte del Regno di Bulgaria (cessione alla Romania solo ago 1913).'
      : '31 Dicembre 1911: Regno di Bulgaria — Zar Ferdinando I / PM Ivan Evstratiev Geshov (Pre-Guerre Balcaniche!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Confini Pre-1912 (Geshov)', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I (Confini Pre-1913)' };
  }
  if (fid.startsWith('EL') && !TUR_BALKANS_INTACT_DIC1911_FIDS.has(fid) && !CRETE_STATE_DIC1911_FIDS.has(fid)) {
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / Venizelos (Confini Pre-1912 · GRE_1863)' };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Giolitti IV / Papa Pio X)" };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1911.has(fid)) {
    const note = '31 Dicembre 1911: Prima Repubblica Portoghese — nuova bandiera verde-rossa codificata (30 giu) & Costituzione (21 ago, Pres. Manuel de Arriaga)!';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese — Manuel de Arriaga (30 Giu / 21 Ago 1911)', note, historicalContext: note };
  }

  // ── 4. TUVA / URJANCHAJ & PROTETTORATI RUSSI ──
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    const note = '31 Dicembre 1911: Urjanchaj (Tuva) — dissoluzione dell’autorità Qing a fine 1911 (co-flag QING · NO protettorato russo fino ad apr 1914!).';
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Urjanchaj / Tuva (Dissoluzione Qing — Pre-Prot. Russo 1914)', adminEntity: 'Urjanchaj / Tuva — Autonomia Locale (Co-flag QING)', note, historicalContext: note };
  }
  if (BUKHARA_EMIR_DIC1911_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1911_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }

  // ── 5. IMPERO RUSSO (SAN PIETROBURGO · STOLYPIN -> KOKOVTSOV!) ──
  if (
    RUS_EMP_POLAND_DIC1911_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1911_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const note = '31 Dicembre 1911: Impero Russo — Zar Nicola II · PM Vladimir Kokovtsov (dopo assassinio Stolypin 18 set 1911) · San Pietroburgo · RUS_EMP_1896.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1911)' : res.name,
      adminEntity: 'Impero Russo — Kokovtsov / San Pietroburgo (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA (CRISI DI SHUSTER & AVANZATA RUSSA NORD) ──
  if (fid.startsWith('IRN_')) {
    const isNorthRus = fid === 'IRN_EAZ' || fid === 'IRN_WAZ' || fid === 'IRN_ARD' || fid === 'IRN_GIL' || fid === 'IRN_QAZ';
    const note = isNorthRus
      ? '31 Dicembre 1911: Persia settentrionale (Tabriz, Rasht, Qazvin) con truppe russe schierate durante la Crisi di Shuster (co-flag RUS_EMP).'
      : '31 Dicembre 1911: Impero di Persia — Crisi di Shuster e scioglimento del II Majlis (~24 dic 1911).';
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: isNorthRus ? 'Persia Qajar — Occupazione Russa Nord (Co-flag RUS_EMP)' : 'Impero di Persia — Reggenza Naser al-Molk', note, historicalContext: note };
  }

  // ── 7. IMPERO OTTOMANO (MEDIO ORIENTE, YEMEN DAAN, AL-HASA), CIPRO & ARABIA ──
  if (fid.startsWith('CY_')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)' };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Doha / Qatar (Pre-Convenzione 1913 · Co-flag UK)' };
  }
  if (OTTOMAN_MID_EAST_DIC1911_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isYem = fid === 'HB_YEMEN' || fid.startsWith('YE');
    const note = isYem
      ? '31 Dicembre 1911: Yemen ottomano — Trattato di Daan (~9 ott 1911): ampia autonomia all’Imam Yahya sotto sovranità ottomana nominale.'
      : '31 Dicembre 1911: Impero Ottomano — Mehmed V / Gran Visir Mehmed Said Pascià.';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isYem ? 'Impero Ottomano — Yemen (Trattato di Daan Ott 1911)' : 'Impero Ottomano — Mehmed Said Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1911, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Mehmed V / Mehmed Said Pascià' };
  }

  // ── 8. MAROCCO (PRE-TRATTATO DI FÈS! · CRISI DI AGADIR · MAR_1666!) ──
  if (fid === 'TANGER' || fid === 'ES_RIF' || fid === 'HB_MOROCCO' || /^MA\d+$/.test(fid)) {
    const isFra = fid === 'MA02' || fid === 'MA03' || fid === 'MA04' || fid === 'MA06';
    const isSpr = fid === 'ES_RIF';
    const note = isFra
      ? '31 Dicembre 1911 (anti-anacronismo!): Marocco ancora formalmente indipendente (Sultano Abd al-Hafid · MAR_1666) ma con occupazione militare francese (Fès mag 1911, Casablanca/Rabat · co-flag FRA · NO Trattato di Fès fino al 30 mar 1912!).'
      : isSpr
        ? '31 Dicembre 1911: Sultanato del Marocco — presenza militare spagnola attorno a Ceuta/Melilla/Larache/Alcazarquivir (giu 1911 · co-flag SPR · NO convenzione definitiva fino al nov 1912!).'
        : '31 Dicembre 1911: Sultanato Alawide del Marocco (Abd al-Hafid · MAR_1666 senza stella verde · NO Trattato di Fès!).';
    return { ...res, o: 'MAR', fac: 'Neutrale', adminEntity: isFra ? 'Sultanato del Marocco — Occupazione FRA (Pre-Fès · Co-flag FRA)' : isSpr ? 'Sultanato del Marocco — Presenza SPR (Co-flag SPR)' : 'Sultanato del Marocco — Abd al-Hafid (MAR_1666)', note, historicalContext: note };
  }

  // ── 9. NIGERIA ANCORA DIVISA & COLONIE TEDESCHE (NEUKAMERUN NON ANCORA ESEGUITO!) ──
  if (NGA_NORTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Protettorato della Nigeria Settentrionale (UK · NGA_NORTH_1900)' };
  }
  if (NGA_SOUTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (UK · NGA_SOUTH_1900)' };
  }
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = '31 Dicembre 1911 (anti-anacronismo!): Kamerun tedesco — convenzione franco-tedesca del 4 nov 1911 firmata, ma esecuzione fisica del Neukamerun solo nel corso del 1912!';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Pre-Consegna Neukamerun 1912 · GER_1871)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1911: Walvis Bay — exclave portuale della Provincia del Capo (Unione Sudafricana · PM Louis Botha · SAF_1910), incuneata sulla costa atlantica dell'Africa del Sud-Ovest Tedesca.";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay (SAF_1910)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1911: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · capitale Windhoek · Gov. Theodor Seitz) — colonia dell'Impero Tedesco (GER_1871); solo l'enclave portuale di Walvis Bay appartiene all'Unione Sudafricana.";
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek — Integra)', adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1911_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Rabaul · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1911_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (Capitale Melbourne)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882) & LIBIA (5 SOLE TESTE DI PONTE ITA vs 17 TUR!) ──
  if (fid.startsWith('EG')) {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (EGY_1882 · Co-flag UK)" };
  }
  if (LIBYA_ITA_DIC1911.has(fid)) {
    const note = '31 Dicembre 1911: testa di ponte costiera occupata dall’Italia (Guerra Italo-Turca, 29 set / Sciara Sciat 23 ott / decreto unilaterale 5 nov NON riconosciuto · co-flag TUR)!';
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Libia — Testa di Ponte Costiera Italiana (Co-flag TUR)', note, historicalContext: note };
  }
  if (LIBYA_TUR_DIC1911.has(fid)) {
    const isIntCyr = fid === 'LYKF' || fid === 'LYWA' || fid === 'LYJA' || fid === 'LYMJ';
    const note = '31 Dicembre 1911 (anti-anacronismo!): Misurata, Zuara, Zawiya, Fezzan e intero entroterra libico ANCORA sotto l’Impero Ottomano e resistenza arabo-senussita!';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isIntCyr ? 'Impero Ottomano — Cirenaica Interna (Co-flag SENUSSI)' : 'Impero Ottomano — Tripolitania / Fezzan (Guerra Italo-Turca)', note, historicalContext: note };
  }

  // ── 11. CINA (RIVOLUZIONE XINHAI: QING vs XINHAI), MONGOLIA & TIBET ──
  if (fid === 'HIST_XX_MONGOLIA') {
    const note = '31 Dicembre 1911: Mongolia Esterna — indipendenza proclamata a Urga il 29 dicembre 1911 (Bogd Khan · Khovd ancora Qing fino ad ago 1912 · NO accordo russo-mongolo 1912!).';
    return { ...res, o: 'MON', fac: 'Neutrale', adminEntity: 'Khanato di Mongolia — Bogd Khan (Proclamazione 29 Dic 1911 · MON_1911)', note, historicalContext: note };
  }
  if (QING_DIC1911_FIDS.has(fid)) {
    const isTibet = fid === 'CHN_TIBET';
    const note = isTibet
      ? '31 Dicembre 1911: Tibet — guarnigioni Qing di Lhasa in ammutinamento dopo Wuchang; il 13° Dalai Lama è ancora in esilio a Darjeeling (India Britannica)!'
      : '31 Dicembre 1911 (anti-anacronismo!): Impero Qing ancora formalmente al potere a Pechino (Imp. Puyi fino al 12 feb 1912 · PM Yuan Shikai · bandiera gialla drago QING_1889)!';
    return { ...res, o: 'QING', fac: 'Neutrale', adminEntity: isTibet ? 'Impero Qing — Tibet (Guarnigioni in Ammutinamento · Dalai Lama Esule)' : 'Impero Qing — Puyi / Yuan Shikai (QING_1889)', note, historicalContext: note };
  }
  if (XINHAI_DIC1911_FIDS.has(fid)) {
    const note = '31 Dicembre 1911 (anti-anacronismo!): provincia rivoluzionaria Xinhai in secessione dai Qing (Sun Yat-sen eletto a Nanchino il 29 dic, MA giurerà solo il 1° gen 1912!).';
    return { ...res, o: 'XINHAI', fac: 'Neutrale', adminEntity: 'Province Rivoluzionarie Xinhai (Wuchang / Nanchino · XINHAI_1911)', note, historicalContext: note };
  }

  // ── 12. AMERICHE (USA 46★ — NM/AZ TERRITORI!, MADERO, NO NICARAGUA USA!) & RESTO DEL MONDO ──
  if (fid === 'US_NM' || fid === 'US_AZ') {
    const label = fid === 'US_NM'
      ? 'Territorio del Nuovo Messico (Pre-Stato 6 Gen 1912!)'
      : "Territorio dell'Arizona (Pre-Stato 14 Feb 1912!)";
    const note = `31 Dicembre 1911 (anti-anacronismo!): ${label} — USA ancora a 46 Stati (bandiera USA_46)!`;
    return { ...res, o: 'USA', fac: 'Neutrale', name: label, adminEntity: "Stati Uniti d'America — Territorio (46★)", note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1911: Stati Uniti — 46 Stati / 46★ (USA_46 · NM/AZ ancora Territori!) · Pres. William Howard Taft.";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. William Howard Taft (46★)", note, historicalContext: note };
  }
  if (fid === 'MX_VER') {
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Francisco I. Madero' };
  }
  if (res.o === 'MEX') {
    const note = '31 Dicembre 1911: Messico — caduta di Porfirio Díaz (25 mag); Francisco I. Madero Presidente (6 nov); Piano di Ayala di Zapata (fine nov).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Francisco I. Madero (MEX_1893)', note, historicalContext: note };
  }
  if (res.o === 'NIC' || fid === 'HIST_XX_NICARAGUA') {
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua (NO Occupazione USA fino ad Ago 1912!)' };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Canale in Costruzione)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Pienamente Sovrana)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (SIA_1855 Elefante Bianco)' };
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Hermes da Fonseca)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII / José Canalejas)' };
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Triplice Alleanza (GER_1871)' };
  if (fid.startsWith('IE') || fid.startsWith('UKN')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Parliament Act 1911)' };
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana de facto' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Edward Morris · NFLD_1904)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Menelik II Malato · Erede Lij Iyasu)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1911: Regno d'Italia — Giovanni Giolitti IV (30 mar 1911) · Guerra Italo-Turca (29 set 1911).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Giolitti IV / San Giuliano)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
