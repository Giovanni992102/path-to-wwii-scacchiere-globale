/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1906
 * (STEP_DIC_1906 = 122, nuova prima tappa cronologica assoluta, 123 fasi totali —
 * Atto Generale di Algeciras senza occupazione FRA di Oujda/Casablanca,
 * Primo Majlis & Costituzione in Persia con Mozaffar ad-Din Shah vivo e IRN_1896,
 * Prima Duma & Stolypin in Russia, Battambang/Siem Reap/Sisophon/Oddar Meanchey/Pailin
 * e 4 Sultanati Malesi ancora SIA mentre Trat TH23 è occupata F_IND,
 * Confine Sinai Rafah-Taba 1° ott 1906, Condominio Nuove Ebridi 20 ott 1906,
 * Territorio di Papua ad AST 1° set 1906, Nigeria Meridionale unificata con Lagos 1° mag 1906,
 * Stato Libero del Congo di Leopoldo II, Rawdat Muhanna nel Nejd,
 * Seconda occupazione USA di Cuba, Oklahoma/Indian Territory pre-46° Stato USA 45★,
 * NZL & NFLD ancora Colonie, Gojong vivo in Corea, Bhutan pre-Wangchuck, Re Oscar II vivo).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1906 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

// 4 Sultanati Malesi Settentrionali ANCORA sotto alta sovranità del SIAM al 31 Dic 1907
// (Trattato Anglo-Siamese di Bangkok firmato solo il 10 marzo 1909!)
export const SIAM_MALAY_PRE1909_1906_FIDS = new Set(['MY02', 'MY09', 'MY03', 'MY11']);
const SIAM_MALAY_LABELS: Record<string, string> = {
  MY02: 'Sultanato di Kedah (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY09: 'Regno di Perlis (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY03: 'Sultanato di Kelantan (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY11: 'Sultanato di Terengganu (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
};

// Province cambogiane trasferite dal Siam al Protettorato Francese di Cambogia (Trattato 23 Mar 1907)
const CAMBODIA_1906_PRE_CEDED_FIDS = new Set(['KH1', 'KH2', 'KH17', 'KH22', 'KH24']);
const CAMBODIA_1906_PRE_LABELS: Record<string, string> = {
  KH1: 'Sisophon / Banteay Meanchey (Ceduta dal Siam alla Cambogia Francese — Trattato 23 Mar 1907)',
  KH2: 'Battambang (Ceduta dal Siam alla Cambogia Francese — Trattato 23 Mar 1907)',
  KH17: 'Siem Reap / Angkor (Ceduta dal Siam alla Cambogia Francese — Trattato 23 Mar 1907)',
  KH22: 'Oddar Meanchey (Territorio Interno Cambogiano — Trattato Franco-Siamese 23 Mar 1907)',
  KH24: 'Pailin (Territorio di Battambang — Trattato Franco-Siamese 23 Mar 1907)',
};

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1906_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1906_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1906_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1906_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1906_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Europa Ottomana 100% Intatta al 31 Dicembre 1906 (incluso Sangiaccato di Novi Pazar con guarnigioni AHE!)
const TUR_BALKANS_INTACT_DIC1906_FIDS = new Set([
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

const CRETE_STATE_DIC1906_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Libia 100% OTTOMANA al 31 Dicembre 1906 (TUTTE le 22 province LY*)
const LIBYA_ALL_TUR_DIC1906 = new Set([
  'LYTB', 'LYMB', 'LYBA', 'LYDR', 'LYBU',
  'LYMI', 'LYNQ', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD',
  'LYKF', 'LYWA', 'LYJA', 'LYMJ',
]);

const BUKHARA_EMIR_DIC1906_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1906_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);
const RUS_EMP_CAUCASUS_DIC1906_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1906_TUR_FIDS = new Set([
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

// Impero Qing 100% INTATTO al 31 Dicembre 1906 (Guangxu & Cixi entrambi ancora vivi!)
const QING_ALL_DIC1906_FIDS = new Set([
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

const GERMAN_NEW_GUINEA_DIC1906_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1906_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const POR_COLONIES_DIC1906 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

const CONGO_FRA_DIC1906_FIDS = new Set(['AEF_GA', 'AEF_CG', 'AEF_CF', 'AEF_TD']);

export const WADAI_SULTANATE_1906_FIDS = new Set(['TD_OD', 'TD_WF', 'TD_SI', 'TD_SA', 'TD_BA']);
const WADAI_PROVINCE_LABELS: Record<string, string> = {
  TD_OD: 'Ouaddaï / Abéché (Capitale del Sultanato del Wadai — Indipendente)',
  TD_WF: 'Wadi Fira / Biltine (Sultanato del Wadai — Indipendente)',
  TD_SI: 'Dar Sila / Goz Beïda (Vassallo del Sultanato del Wadai — Indipendente)',
  TD_SA: 'Salamat / Dar Runga (Sultanato del Wadai — Indipendente)',
  TD_BA: 'Batha / Ati (Fronte Occidentale del Sultanato del Wadai — Indipendente)',
};

export function applyDec1906Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res: ResolvedTerritory = { ...base0 };

  // ── 0. SIAM PRE-23 MAR 1907 (BATTAMBANG, SIEM REAP, SISOPHON, ODDAR MEANCHEY, PAILIN ANCORA SIA! · TRAT TH23 OCCUPATA F_IND!) ──
  if (fid === 'TH23') {
    const note =
      '31 Dicembre 1906 (anti-anacronismo critico!): Provincia di Trat — occupata dalla Francia dal 1904 (Indocina Francese F_IND · co-flag SIA); verrà restituita al Siam solo il 23 marzo 1907 in cambio di Battambang, Siem Reap e Sisophon!';
    return {
      ...res,
      o: 'F_IND',
      fac: 'Alleati',
      name: 'Trat (Occupazione Francese 1904–23 Mar 1907 · Co-flag SIA)',
      adminEntity: 'Indocina Francese — Occupazione di Trat (Pre-Restituzione al Siam 23 Mar 1907 · Co-flag SIA)',
      note,
      historicalContext: note,
    };
  }
  if (CAMBODIA_1906_PRE_CEDED_FIDS.has(fid)) {
    const sNames: Record<string, string> = {
      KH1: 'Sisophon / Banteay Meanchey (Regno del Siam — Ceduta alla Cambogia FRA solo 23 Mar 1907!)',
      KH2: 'Battambang (Regno del Siam — Ceduta alla Cambogia FRA solo 23 Mar 1907!)',
      KH17: 'Siem Reap / Angkor (Regno del Siam — Ceduta alla Cambogia FRA solo 23 Mar 1907!)',
      KH22: 'Oddar Meanchey (Regno del Siam — Ceduta alla Cambogia FRA solo 23 Mar 1907!)',
      KH24: 'Pailin (Regno del Siam — Ceduta alla Cambogia FRA solo 23 Mar 1907!)',
    };
    const label = sNames[fid] || res.name;
    const note = `31 Dicembre 1906 (anti-anacronismo critico!): ${label} — ancora pienamente sotto il Regno del Siam (Re Chulalongkorn / Rama V · SIA_1855), ceduta alla Cambogia francese solo con il Trattato del 23 marzo 1907!`;
    return {
      ...res,
      o: 'SIA',
      fac: 'Neutrale',
      name: label,
      adminEntity: 'Regno del Siam — Re Chulalongkorn / Rama V (Pre-Trattato 23 Mar 1907 · SIA_1855)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('KH')) {
    const note =
      '31 Dicembre 1906: Protettorato Francese di Cambogia (Indocina Francese F_IND · pre-Trattato 23 mar 1906: Battambang, Siem Reap e Sisophon ancora al Siam! · co-flag CAM_1863).';
    return {
      ...res,
      o: 'F_IND',
      fac: 'Alleati',
      adminEntity: 'Indocina Francese — Protettorato di Cambogia (Pre-23 Mar 1907 · Co-flag CAM_1863)',
      note,
      historicalContext: note,
    };
  }
  // ── 0a. NUOVE EBRIDI (CONVENZIONE DI LONDRA 20 OTT 1906 — CONDOMINIO ANGLO-FRANCESE!) ──
  if (fid === 'NH_HEBRIDES') {
    const note =
      '31 Dicembre 1906: Nuove Ebridi — Convenzione di Londra del 20 ottobre 1906 che istituisce il Condominio Anglo-Francese (proclamazione locale a Port Vila nel dicembre 1907 · co-flag UK).';
    return {
      ...res,
      o: 'F_COL',
      fac: 'Alleati',
      name: 'Nuove Ebridi (Condominio Anglo-Francese — Convenzione 20 Ott 1906)',
      adminEntity: 'Condominio Anglo-Francese delle Nuove Ebridi (F_COL · Co-flag UK)',
      note,
      historicalContext: note,
    };
  }
  if (SIAM_MALAY_PRE1909_1906_FIDS.has(fid)) {
    const mLabel = SIAM_MALAY_LABELS[fid] || res.name;
    const note = `31 Dicembre 1906 (anti-anacronismo critico!): ${mLabel} — ceduto alla Malesia Britannica solo con il Trattato Anglo-Siamese di Bangkok del 10 marzo 1909! (Re Chulalongkorn / Rama V · SIA_1855).`;
    return {
      ...res,
      o: 'SIA',
      fac: 'Neutrale',
      name: mLabel,
      adminEntity: 'Regno del Siam — Re Chulalongkorn / Rama V (Pre-Trattato di Bangkok Mar 1909 · SIA_1855)',
      note,
      historicalContext: note,
    };
  }

  // ── 0b. BHUTAN (SISTEMA DUALE CHHOE-SID-NYI — PRE-MONARCHIA WANGCHUCK 17 DIC 1907!) ──
  if (fid === 'HIST_XX_BHUTAN' || res.o === 'BHU') {
    const note = '31 Dicembre 1906 (anti-anacronismo!): Bhutan sotto il tradizionale sistema duale Chhoe-sid-nyi (Druk Desi / Je Khenpo) — NESSUNA monarchia ereditaria Wangchuck fino al 17 dicembre 1907 (e Trattato di Punakha solo 8 gen 1910!).';
    return {
      ...res,
      o: 'BHU',
      fac: 'Neutrale',
      name: 'Bhutan (Sistema Duale Tradizionale — Pre-Wangchuck 17 Dic 1907!)',
      adminEntity: 'Bhutan — Sistema Duale Chhoe-sid-nyi (Pre-Monarchia Ereditaria 1907)',
      note,
      historicalContext: note,
    };
  }

  // ── 0c. STATO LIBERO DEL CONGO (DOMINIO PERSONALE DI LEOPOLDO II — NO CONGO BELGA FINO AL 15 NOV 1908!) ──
  if (fid === 'HIST_XX_BELGIAN_CONGO' || fid.startsWith('CD_')) {
    const note = '31 Dicembre 1906 (anti-anacronismo critico!): Stato Libero del Congo (État Indépendant du Congo · capitale Boma) — dominio personale SOVRANO di Re Leopoldo II (bandiera blu con stella d’oro CONGO_FREE). NON è ancora una colonia del Regno del Belgio (annessione solo il 15 novembre 1908!).';
    return {
      ...res,
      o: 'CONGO_FREE',
      fac: 'Neutrale',
      name: fid === 'HIST_XX_BELGIAN_CONGO' ? 'Stato Libero del Congo (Dominio Personale di Leopoldo II — Pre-Nov 1908!)' : res.name,
      adminEntity: 'Stato Libero del Congo — Re Leopoldo II (Capitale Boma · Pre-Annessione 15 Nov 1908!)',
      note,
      historicalContext: note,
    };
  }

  // ── 1. EUROPA OCCIDENTALE, CENTRALE & SVEDESE ──
  if (GER_FRONTIER_DIC1906_FIDS.has(fid)) {
    const note = '31 Dicembre 1906: Impero Tedesco — Kaiser Guglielmo II · Cancelliere Bernhard von Bülow (GER_1871 · confini orientali e Alsazia-Lorena integri).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bernhard von Bülow (GER_1871)', note, historicalContext: note };
  }
  if (FRA_PEACETIME_DIC1906_FIDS.has(fid)) {
    const note = '31 Dicembre 1906: Terza Repubblica Francese — Pres. Armand Fallières · Pres. Armand Fallières (18 feb) · Riabilitazione Dreyfus (12 lug) · PM Georges Clemenceau (25 ott 1906).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Georges Clemenceau', note, historicalContext: note };
  }
  if (fid === 'BE336') {
    const note = '31 Dicembre 1906: Eupen-Malmedy (Impero Tedesco, Provincia del Reno · Canc. Bernhard von Bülow · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (Bernhard von Bülow · GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    const note = '31 Dicembre 1906: Regno del Belgio — Re Leopoldo II (unione personale con lo Stato Libero del Congo fino al 15 nov 1908!) · PM Paul de Smet de Naeyer.';
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Re Leopoldo II (Unione Personale con Stato Libero del Congo)', note, historicalContext: note };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale (Granduca Guglielmo IV)' };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Re Federico VIII · Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1906: Kristiania, capitale del Regno di Norvegia (pre-Oslo 1925 · Re Haakon VII / PM Jørgen Løvland).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Re Haakon VII / J. Løvland)', note, historicalContext: note };
  }
  if (fid === 'NO0B2' || fid === 'SVALBARD' || fid === 'NO_SJ') {
    const note = '31 Dicembre 1906: Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }
  if (res.o === 'SWE' || fid.startsWith('SE')) {
    const note = '31 Dicembre 1906: Regno di Svezia — Re Oscar II ANCORA VIVO (morirà l’8 dicembre 1907 — NO Gustavo V!) · PM Arvid Lindman.';
    return { ...res, o: 'SWE', fac: 'Neutrale', adminEntity: 'Regno di Svezia — Re Oscar II Vivo / A. Lindman', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (BOSNIA DE IURE OTTOMANA OCCUPATA AHE · PRE-ANNESSIONE OTT 1908!) ──
  if (
    AHE_ITALY_BORDER_DIC1906_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1906_FIDS.has(fid) ||
    isAheGaliciaKresy(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const isBosnia = fid.startsWith('BA') || fid === 'YUG_HIST_BOSNIA';
    const overrideName =
      fid === 'ITH20_WWI_SW'
        ? 'Trentino Meridionale / Val di Ledro / Ala / Avio (AHE)'
        : fid === 'YUG_HIST_BOSNIA'
          ? 'Bosnia-Erzegovina (Occupazione AHE 1878 · Sovranità Ottomana de iure — Pre-Annessione Ott 1908!)'
          : res.name;
    const note = isBosnia
      ? '31 Dicembre 1906 (anti-anacronismo critico!): Bosnia-Erzegovina formalmente ANCORA sotto sovranità nominale dell’Impero Ottomano de iure, ma occupata e amministrata dall’Austria-Ungheria dal Trattato di Berlino del 1878 (bandiera provinciale BIH_1878 · NESSUNA annessione fino al 5–6 ottobre 1908!).'
      : '31 Dicembre 1906: Impero Austro-Ungarico — Francesco Giuseppe I · NO suffragio universale maschile Cisleitania (sanzionato solo gen 1907!) · PM Austria Max Wladimir von Beck / PM Ungheria Sándor Wekerle / Est. Alois Lexa von Aehrenthal (24 ott 1906 · AHE_1869).';
    return {
      ...res,
      o: 'AHE',
      fac: 'Asse',
      name: overrideName,
      adminEntity: isBosnia
        ? 'Bosnia-Erzegovina — Occupazione AHE (Sovranità TUR de iure · Co-flag BIH_1878)'
        : 'Impero Austro-Ungarico — Francesco Giuseppe I / Beck / Wekerle / Aehrenthal (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. BALCANI & EUROPA OTTOMANA ASSOLUTISTA (PRE-GIOVANI TURCHI! · SANGIACCATO CON GUARNIGIONI AHE! · BULGARIA TRIBUTARIA!) ──
  if (TUR_BALKANS_INTACT_DIC1906_FIDS.has(fid)) {
    const isDodec = fid === 'EL421';
    const isKosovoSanjak = fid === 'YUG_HIST_KOSOVO';
    const isAlb = fid.startsWith('AL');
    const note = isDodec
      ? '31 Dicembre 1906: Dodecaneso (Rodi, Coo, Lero...) integralmente parte dell’Impero Ottomano (Sultano Abdul Hamid II · Gran Visir Mehmed Ferid Pascià).'
      : isKosovoSanjak
        ? '31 Dicembre 1906 (anti-anacronismo critico!): Kosovo e Sangiaccato di Novi Pazar sotto amministrazione civile ottomana (TUR) CON guarnigioni militari austro-ungariche (AHE) ancora stanziate nel Sangiaccato (Trattato di Berlino 1878 · evacuate solo nell’ottobre 1908! · Co-flag AHE).'
        : isAlb
          ? '31 Dicembre 1906: vilayet albanesi integralmente parte dell’Impero Ottomano (assolutismo di Abdul Hamid II · Gran Visir Mehmed Ferid Pascià).'
          : '31 Dicembre 1906 (anti-anacronismo critico!): Europa ottomana 100% intatta — regime assolutista di Sultano Abdul Hamid II e Gran Visir Mehmed Ferid Pascià (NESSUNA Rivoluzione dei Giovani Turchi né ripristino Costituzione 1876 fino al luglio 1908!).';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: isDodec ? 'Dodecaneso / Rodi (Impero Ottomano — Pre-1912!)' : isKosovoSanjak ? 'Kosovo & Sangiaccato di Novi Pazar (TUR · Guarnigioni AHE!)' : res.name,
      adminEntity: isKosovoSanjak
        ? 'Impero Ottomano — Sangiaccato di Novi Pazar (Guarnigioni Militari AHE · Co-flag AHE)'
        : 'Impero Ottomano — Sultano Abdul Hamid II / Mehmed Ferid Pascià (Assolutismo Pre-1908)',
      note,
      historicalContext: note,
    };
  }
  if (CRETE_STATE_DIC1906_FIDS.has(fid)) {
    const note = '31 Dicembre 1906 (anti-anacronismo!): Stato Cretese autonomo sotto alta sovranità nominale ottomana (Alto Commissario Alexandros Zaimis · presidi internazionali presenti · NESSUN voto di Enosis fino all’ottobre 1908! · CRETE_1898 · Co-flag TUR).';
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Alexandros Zaimis (Pre-Enosis Ott 1908 · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    const note = '31 Dicembre 1906: Principato del Montenegro (Knjaževina Crna Gora · Principe Nicola I Petrović-Njegoš · bandiera MNE_1905 — Regno solo il 28 agosto 1910!).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Principato del Montenegro — Principe Nicola I (MNE_1905 · Pre-Regno 1910!)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22')) {
    const note = '31 Dicembre 1906: Regno di Serbia — Re Pietro I · PM Nikola Pašić (Guerra dei Maiali commerciale con l’Austria-Ungheria · confini pre-1912).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Re Pietro I / Nikola Pašić', note, historicalContext: note };
  }
  if (fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && !fid.startsWith('BG413') && !fid.startsWith('BG424') && !fid.startsWith('BG425') && res.o === 'BUL')) {
    const note = '31 Dicembre 1906 (anti-anacronismo critico!): Principato di Bulgaria (Principe Ferdinando I · PM Dimitar Petkov dal Nov 1906) ancora FORMALMENTE tributario dell’Impero Ottomano (NESSUNA proclamazione d’indipendenza né Regno/Zarato fino al 5 ottobre 1908! · Co-flag TUR).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Principato Tributario di Bulgaria — Principe Ferdinando I / P. Gudev (Co-flag TUR · Pre-Ott 1908!)', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1906: Regno di Romania — Re Carlo I · PM Gheorghe Grigore Cantacuzino (pre-Sturdza e pre-rivolta contadina Răscoala 1907!).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I / G. G. Cantacuzino (Pre-1907)', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && !TUR_BALKANS_INTACT_DIC1906_FIDS.has(fid) && !CRETE_STATE_DIC1906_FIDS.has(fid)) {
    const note = '31 Dicembre 1906: Regno di Grecia — Re Giorgio I · PM Georgios Theotokis (GRE_1863 · pre-Goudi 1909).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / Georgios Theotokis (GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1906: Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana · PM italiano Giovanni Giolitti).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Giovanni Giolitti / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1906.has(fid)) {
    const note = '31 Dicembre 1906 (anti-anacronismo critico!): Regno del Portogallo — Re CARLO I ANCORA VIVO E SUL TRONO (regicidio di Lisbona solo il 1° febbraio 1908!) · PM João Franco (dal 19 mag 1906 · pre-dittatura amministrativa mag 1907!) · bandiera monarchica blu-bianca POR_1830 (Repubblica solo nel 1910!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Regno del Portogallo — Re Carlo I Vivo / João Franco (Pre-Regicidio Feb 1908 · POR_1830!)', note, historicalContext: note };
  }

  // ── 4. IMPERO QING 100% INTATTO (GUANGXU & CIXI ENTRAMBI VIVI! · YUAN SHIKAI · NO PUYI!) ──
  if (QING_ALL_DIC1906_FIDS.has(fid)) {
    const isTibet = fid === 'CHN_TIBET';
    const isMongolia = fid === 'HIST_XX_MONGOLIA';
    const isTuva = fid === 'SOV_ADM1_RUS_55_TUVA';
    const note = isTibet
      ? '31 Dicembre 1906: Tibet sotto sovranità Qing confermata dalla Convenzione Anglo-Cinese sul Tibet del 27 aprile 1906 (13° Dalai Lama ancora fuori Lhasa · QING_1889).'
      : isMongolia
        ? '31 Dicembre 1906: Mongolia Esterna (Urga) pienamente parte dell’Impero Qing (indipendenza del Bogd Khan solo il 29 dic 1911!).'
        : isTuva
          ? '31 Dicembre 1906: Urjanchaj / Tuva pienamente sotto sovranità dell’Impero Qing (NO protettorato russo fino al 1914!).'
          : '31 Dicembre 1906 (anti-anacronismo critico!): Impero Qing 100% intatto — Imperatore Guangxu e Imperatrice Vedova Cixi ENTRAMBI ANCORA VIVI (moriranno nel novembre 1908 — NESSUN Puyi!) · editto preparatorio costituzionale 1° set 1906 · Yuan Shikai Viceré di Zhili · QING_1889.';
    return {
      ...res,
      o: 'QING',
      fac: 'Neutrale',
      name: isMongolia
        ? 'Mongolia Esterna / Urga (Impero Qing — Pre-1911!)'
        : isTuva
          ? 'Urjanchaj / Tuva (Impero Qing — Pre-1911!)'
          : isTibet
            ? 'Tibet / Lhasa (Sovranità Qing · Conv. Anglo-Cinese Tibet 27 Apr 1906)'
            : res.name,
      adminEntity: isTibet
        ? 'Impero Qing — Tibet (Conv. Anglo-Cinese Tibet 27 Apr 1906 · QING_1889)'
        : 'Impero Qing — Guangxu & Cixi Vivi / Yuan Shikai (QING_1889)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. PROTETTORATI RUSSI IN ASIA CENTRALE & IMPERO RUSSO (CONVENZIONE ANGLO-RUSSA · GOLPE STOLYPIN!) ──
  if (BUKHARA_EMIR_DIC1906_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1906_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Muhammad Rahim Khan II · Co-flag RUS_EMP)" };
  }
  if (
    RUS_EMP_POLAND_DIC1906_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1906_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const isFin = fid.startsWith('FI') || fid.startsWith('FIN_HIST_');
    const note = isFin
      ? '31 Dicembre 1906: Granducato di Finlandia (Impero Russo · riforma Eduskunta a suffragio universale attiva dal 1° ott 1906 · NO elezioni fino al marzo 1907!).'
      : '31 Dicembre 1906: Impero Russo — Zar Nicola II · Leggi Fondamentali (6 mag N.S.) · Prima Duma (10 mag – 21 lug N.S.) · PM Pëtr Stolypin (decreto agrario 22 nov N.S. · NO golpe elettorale 2ª Duma 1907!) · Est. Aleksandr Izvolskij (mag) · San Pietroburgo · RUS_EMP_1896.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1907)' : res.name,
      adminEntity: 'Impero Russo — Nicola II / Pëtr Stolypin / A. Izvolskij (Triplice Intesa · RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA (PRIMO MAJLIS & MOZAFFAR AD-DIN SHAH VIVO! · IRN_1896 · NO CONVENZIONE ANGLO-RUSSA AGO 1907!) ──
  if (fid.startsWith('IRN_')) {
    const isTabriz = fid === 'IRN_EAZ' || fid === 'IRN_WAZ';
    const isKhuzestan = fid === 'IRN_KHZ';
    const note = isTabriz
      ? '31 Dicembre 1906 (anti-anacronismo critico!): Tabriz / Azerbaigian Persiano — NESSUNA sfera diplomatica russa (Convenzione Anglo-Russa solo 31 ago 1907!) e NESSUNA occupazione militare russa (apr 1909!).'
      : isKhuzestan
        ? '31 Dicembre 1906 (anti-anacronismo!): Khuzestan (Masjed Soleyman) — concessione D’Arcy in fase esplorativa; NESSUNA scoperta petrolifera commerciale fino al 26 maggio 1908!'
        : '31 Dicembre 1906 (anti-anacronismo critico!): Stato Sublime di Persia — apertura del Primo Majlis (7 ott 1906) e firma delle Leggi Fondamentali (30 dic 1906) da parte dello Scià Mozaffar ad-Din Qajar (ANCORA VIVO fino al 3 gen 1907!). Bandiera bianca Qajar con Leone e Sole (IRN_1896 · NO tricolore ott 1907!). NESSUNA Convenzione Anglo-Russa!';
    return {
      ...res,
      o: 'IRN',
      fac: 'Neutrale',
      adminEntity: isTabriz
        ? 'Persia Qajar — Tabriz (NO Sfera né Truppe Russe Pre-1907!)'
        : isKhuzestan
          ? 'Persia Qajar — Khuzestan (Pre-Petrolio Masjed Soleyman Mag 1908!)'
          : 'Persia Qajar — Mozaffar ad-Din Shah Vivo / Primo Majlis (IRN_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. IMPERO OTTOMANO (MEDIO ORIENTE, AL-HASA, ASIR, YEMEN, HEJAZ PRE-FERROVIA MEDINA!), CIPRO & ARABIA ──
  if (fid.startsWith('CY_')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)' };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Doha / Qatar (Pre-Convenzione 1913 · Co-flag UK)' };
  }
  if (OTTOMAN_MID_EAST_DIC1906_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isYem = fid === 'HB_YEMEN' || fid.startsWith('YE');
    const note = isYem
      ? '31 Dicembre 1906: Vilayet ottomano dello Yemen (Sultano Abdul Hamid II · Gran Visir Mehmed Ferid Pascià · Trattato di Daan solo ott 1911!).'
      : '31 Dicembre 1906: Impero Ottomano — regime assolutista di Sultano Abdul Hamid II (Gran Visir Mehmed Ferid Pascià · Ferrovia dell’Hejaz ancora in costruzione, giungerà a Medina solo il 1° set 1908!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isYem ? 'Impero Ottomano — Vilayet dello Yemen (Abdul Hamid II)' : 'Impero Ottomano — Abdul Hamid II / Mehmed Ferid Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1906, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Sultano Abdul Hamid II / Mehmed Ferid Pascià' };
  }

  // ── 8. MAROCCO (ATTO DI ALGECIRAS 7 APR 1906 — NO OCCUPAZIONE FRA OUJDA/CASABLANCA! · NO RIF SPR 1909!) ──
  if (fid === 'TANGER' || fid === 'ES_RIF' || fid === 'HB_MOROCCO' || /^MA\d+$/.test(fid)) {
    const isOujdaCasa = fid === 'MA02' || fid === 'MA06';
    const note = isOujdaCasa
      ? `31 Dicembre 1906 (anti-anacronismo critico!): ${fid === 'MA02' ? 'Oujda' : 'Casablanca / Chaouia'} — pienamente sotto sovranità del Sultanato del Marocco (Abd al-Aziz · Atto di Algeciras 7 apr 1906)! NESSUNA occupazione militare francese fino al 1907 (Oujda 29 mar / Casablanca ago 1907)!`
      : '31 Dicembre 1906: Sultanato Alawide del Marocco — Sultano Abd al-Aziz confermato dall’Atto Generale di Algeciras (7 apr 1906, polizia franco-spagnola nei soli 8 porti). NESSUNA rivolta di Abd al-Hafid a Marrakech (ago 1907) né Guerra del Rif (1909) · MAR_1666.';
    return {
      ...res,
      o: 'MAR',
      fac: 'Neutrale',
      adminEntity: 'Sultanato del Marocco — Abd al-Aziz (Atto di Algeciras · Pre-Occ. FRA 1907!)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. WADAI INDIPENDENTE, CONGO FRANCESE PRE-AEF, SUDAFRICA 4 COLONIE UK, COLONIE TEDESCHE ──
  if (WADAI_SULTANATE_1906_FIDS.has(fid)) {
    const wLabel = WADAI_PROVINCE_LABELS[fid] || 'Sultanato del Wadai (Indipendente — Abéché)';
    const note = `31 Dicembre 1906: ${wLabel} — il Sultanato del Wadai (Kolak Dud Murra, capitale Abéché) resta pienamente indipendente (cadrà alle colonne francesi solo il 2 giugno 1909!).`;
    return { ...res, o: 'WADAI', fac: 'Neutrale', name: wLabel, adminEntity: 'Sultanato del Wadai — Kolak Dud Murra (Indipendente fino al 2 Giu 1909!)', note, historicalContext: note };
  }
  if (CONGO_FRA_DIC1906_FIDS.has(fid) || fid.startsWith('TD_')) {
    const isChad = fid === 'AEF_TD' || fid.startsWith('TD_');
    const note = isChad
      ? '31 Dicembre 1906: Congo Francese — Territorio Militare del Ciad occidentale (Fort-Lamy · pre-AEF 15 gen 1910 · Wadai ancora indipendente).'
      : '31 Dicembre 1906: Congo Francese (Gabon, Medio Congo, Ubangi-Sciari, Ciad occ. · Brazzaville · decreto AEF solo 15 gen 1910!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Congo Francese — Pre-AEF (Brazzaville)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = '31 Dicembre 1906: Walvis Bay — exclave portuale della Colonia del Capo (Impero Britannico UK · pre-Unione 1910!).';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Colonia del Capo / Impero Britannico)', adminEntity: 'Impero Britannico — Colonia del Capo / Walvis Bay', note, historicalContext: note };
  }
  if (fid === 'SAF' || fid === 'HIST_XX_SOUTH_AFRICA' || (res.o === 'SAF' && fid !== 'SAF_SWA')) {
    const note = '31 Dicembre 1906 (anti-anacronismo critico!): Sudafrica Britannico — 4 colonie separate (Capo, Natal, Transvaal — Letters Patent 6 dic 1906, NO governo Botha fino al 1907! — e Orange · NESSUN autogoverno Orange fino a giu 1907 né Unione fino al 1910!).';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Sudafrica Britannico (4 Colonie Separate: Capo, Natal, Transvaal & Orange — Pre-1908!)',
      adminEntity: 'Impero Britannico — 4 Colonie Sudafricane Separate (Gov. Responsabile Transvaal/Orange 1907)',
      note,
      historicalContext: note,
    };
  }
  if (NGA_NORTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Protettorato della Nigeria Settentrionale (UK · NGA_NORTH_1900)' };
  }
  if (NGA_SOUTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (Unificata con Lagos 1° Mag 1906 · UK · NGA_SOUTH_1900)' };
  }
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Senza Neukamerun · GER_1871)' };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1906: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · Windhoek) — guerra contro Herero e Nama NON ancora dichiarata ufficialmente conclusa (fine solo 31 mar 1907!); colonia dell'Impero Tedesco (GER_1871).";
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek — Fine Guerra Herero/Nama 31 Mar 1907)', adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (Rivolta Maji Maji Ancora Attiva! · GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1906_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Herbertshöhe · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1906_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (Trasferito da UK il 1° Set 1906 · AST_1903)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882 · SIR ELDON GORST) & LIBIA 100% OTTOMANA ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1906: Chedivato d'Egitto — sovranità nominale ottomana de iure / occupazione britannica de facto (Abbas II Hilmi · Lord Cromer · Accordo di Taba 1° ott 1906 fissa il confine del Sinai da Rafah al Golfo di Aqaba · EGY_1882 · Co-flag UK).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Lord Cromer / Confine Sinai Rafah–Taba (EGY_1882)", note, historicalContext: note };
  }
  if (LIBYA_ALL_TUR_DIC1906.has(fid)) {
    const isIntCyr = fid === 'LYKF' || fid === 'LYWA' || fid === 'LYJA' || fid === 'LYMJ';
    const note = '31 Dicembre 1906: Libia (Tripolitania, Cirenaica e Fezzan) interamente parte dell’Impero Ottomano (Sultano Abdul Hamid II · pre-1911).';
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

  // ── 11. IMPERO DI COREA (SUNJONG · ITŌ HIROBUMI), GIAPPONE (SAIONJI!), INDIA (SCISSIONE SURAT), AUSTRALIA (DEAKIN · 6 PUNTE!), NZL & NFLD DOMINION ──
  if (feature?.properties?.REGION_KIND === 'KOREA_PROVINCE' || fid.startsWith('KR') || fid.startsWith('KP')) {
    const note = '31 Dicembre 1906: Impero di Corea (Daehan Jeguk · capitale Hanseong / Seul) — Imperatore Gojong ANCORA sul trono (NO abdicazione fino a lug 1907!) · Residente Gen. Itō Hirobumi insediato a Seul nel marzo 1906 · esercito coreano NON ancora sciolto (ago 1907) · KOR_1897 + JAP_RES_KOR.';
    return { ...res, o: 'KOR_EMP', fac: 'Alleati', adminEntity: 'Impero di Corea — Gojong Vivo / Residente Gen. Itō Hirobumi (Pre-Lug 1907 · KOR_1897)', note, historicalContext: note };
  }
  if (res.o === 'JAP') {
    const note = '31 Dicembre 1906: Impero del Giappone — Imperatore Meiji · PM Saionji Kinmochi (dal 7 gen 1906) · fondazione South Manchuria Railway (nov 1906) · NO accordi franco-/russo-giapponese (1907!).';
    return { ...res, o: 'JAP', fac: 'Alleati', adminEntity: 'Impero del Giappone — Meiji / Saionji Kinmochi (Pre-Katsura 1908)', note, historicalContext: note };
  }
  if (res.o === 'RAJ') {
    const note = '31 Dicembre 1906: India Britannica — Viceré Lord Minto · Bengala diviso (1905) · capitale Calcutta · fondazione della Lega Musulmana Panindiana a Dacca (30 dic 1906!).';
    return { ...res, o: 'RAJ', fac: 'Alleati', adminEntity: 'Impero Indiano (British Raj · Lord Minto · Lega Musulmana Dacca 30 Dic 1906 · Calcutta)', note, historicalContext: note };
  }
  if (res.o === 'AST') {
    const note = "31 Dicembre 1906 (anti-anacronismo!): Commonwealth dell'Australia — PM Alfred Deakin · bandiera Blue Ensign con stella a 6 punte (AST_1903 · 7ª punta solo 8 dic 1908!) · capitale provvisoria Melbourne (NO Seat of Government Act fino al dic 1908!).";
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — PM Alfred Deakin (AST_1903 · 6 Punte · Melbourne)", note, historicalContext: note };
  }
  if (res.o === 'NZL' || fid.startsWith('NZ')) {
    const note = '31 Dicembre 1906: Colonia Autogovernata della Nuova Zelanda (PM Sir Joseph Ward · NON ancora Dominion fino al 26 settembre 1907!).';
    return { ...res, o: 'NZL', fac: 'Alleati', adminEntity: 'Colonia della Nuova Zelanda (Pre-Dominion 26 Set 1907 · Joseph Ward)', note, historicalContext: note };
  }
  if (fid === 'CA_NL') {
    const note = '31 Dicembre 1906: Colonia Autogovernata di Terranova (PM Sir Robert Bond · NON ancora Dominion fino al 26 settembre 1907! · NFLD_1904).';
    return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Colonia di Terranova (Pre-Dominion 26 Set 1907 · Robert Bond · NFLD_1904)', note, historicalContext: note };
  }
  if (res.o === 'CAN') {
    return { ...res, o: 'CAN', fac: 'Alleati', adminEntity: 'Dominion del Canada — PM Sir Wilfrid Laurier (CAN_1868)' };
  }

  // ── 12. AMERICHE (USA 45★ OKLAHOMA 46° STATO!, FILIPPINE USA_45, CUBA USA_45, VENEZUELA CASTRO!, NICARAGUA NIC_1896!) ──
  if (fid === 'US_OK') {
    const note = "31 Dicembre 1906: Oklahoma Territory & Indian Territory — Enabling Act firmato il 16 giugno 1906, ma NON ancora ammesso come 46° Stato (solo 16 novembre 1907!) · Bandiera USA 45★.";
    return { ...res, o: 'USA', fac: 'Neutrale', name: 'Oklahoma & Indian Territory (Ancora Territori USA — Pre-46° Stato 16 Nov 1907!)', adminEntity: "Stati Uniti d'America — Oklahoma (46° Stato · USA_45)", note, historicalContext: note };
  }
  if (fid === 'US_NM' || fid === 'US_AZ') {
    const label = fid === 'US_NM'
      ? 'Territorio del Nuovo Messico (USA 45★ · Pre-Stato 1912!)'
      : "Territorio dell'Arizona (USA 45★ · Pre-Stato 1912!)";
    const note = `31 Dicembre 1906: ${label} — bandiera USA a 45 stelle (USA_45 fino al 4 lug 1908!) · Pres. Theodore Roosevelt.`;
    return { ...res, o: 'USA', fac: 'Neutrale', name: label, adminEntity: "Stati Uniti d'America — Territorio (45★ · Pres. Theodore Roosevelt)", note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1906 (anti-anacronismo critico!): Stati Uniti — Pres. Theodore Roosevelt (Premio Nobel per la Pace 1906) · 45 Stati (Oklahoma/Indian Territory non ancora uniti!) · Terremoto di San Francisco (18 apr) · Bandiera USA_45!";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. Theodore Roosevelt (45 Stati · Bandiera USA_45!)", note, historicalContext: note };
  }
  if (fid.startsWith('PH') || res.o === 'PHL') {
    const note = '31 Dicembre 1906: Isole Filippine (Governo Insulare USA) — Governo Insulare USA pre-Flag Act 1907 sotto bandiera USA a 45 stelle (PHL_1898_USA45 / USA_45).';
    return { ...res, o: 'PHL', fac: 'Neutrale', adminEntity: 'Isole Filippine — Governo Insulare USA (Pre-Flag Act 1907 · USA_45)', note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') {
    const note = '31 Dicembre 1906: Repubblica di Cuba sotto Governo Provvisorio Militare degli Stati Uniti (Gov. Charles Edward Magoon · co-flag USA_45 · fino al 28 gen 1909!).';
    return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba — Gov. Provvisorio Militare USA (C. E. Magoon · Co-flag USA_45)', note, historicalContext: note };
  }
  if (res.o === 'MEX' || fid === 'MX_VER') {
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Porfirio Díaz (MEX_1893 · Piena Pace)' };
  }
  if (res.o === 'NIC' || fid === 'HIST_XX_NICARAGUA') {
    const note = '31 Dicembre 1906: Repubblica del Nicaragua — Pres. José Santos Zelaya (bandiera NIC_1896 pre-decreto 4 set 1908!) · Guerra Centroamericana / Pace USS Marblehead (Lug 1906).';
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua — Pres. José Santos Zelaya (NIC_1896)', note, historicalContext: note };
  }
  if (res.o === 'VEN' || fid.startsWith('VE')) {
    const note = '31 Dicembre 1906 (anti-anacronismo critico!): Stati Uniti del Venezuela — Pres. Cipriano Castro ANCORA SALDAMENTE AL POTERE (il golpe di Juan Vicente Gómez avverrà solo il 19 dicembre 1908! · VEN_1905).';
    return { ...res, o: 'VEN', fac: 'Neutrale', adminEntity: 'Stati Uniti del Venezuela — Pres. Cipriano Castro (Pre-Golpe Gómez Dic 1908 · VEN_1905)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Manuel Amador Guerrero · Canale in Costruzione)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pierre Nord Alexis)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Ramón Cáceres)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1906: Regno del Siam — Re Chulalongkorn (Rama V · SIA_1855) · Pre-Trattato Franco-Siamese 23 mar 1906: conserva ANCORA Battambang, Siem Reap, Sisophon, Oddar Meanchey, Pailin e i 4 sultanati malesi settentrionali! (Trat TH23 occupata dalla Francia!).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam — Re Chulalongkorn / Rama V (Cambogia Int. + 4 Sultanati Malesi · SIA_1855)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Arthur Barclay)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile — Pres. Afonso Pena (dal 15 Nov 1906)' };
  if (res.o === 'ARG') return { ...res, o: 'ARG', fac: 'Neutrale', adminEntity: 'Repubblica Argentina — Pres. José Figueroa Alcorta (dal 12 Mar 1906)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Ismael Montes)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Manuel Estrada Cabrera)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Alfonso XIII / Marqués de la Vega de Armijo (Pre-Maura Gen 1907 · SPR_1785)' };
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bernhard von Bülow (GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Re Edoardo VII / H. Campbell-Bannerman)' };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle Attivo)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana de facto' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Impero Britannico)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Re Prithvi Bir Bikram Shah · PM Chandra Shumsher)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana / Benadir (Governo Giovanni Giolitti III)' };
  }
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea (Governo Giovanni Giolitti III)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia — Menelik II (Accordo Tripartito UK–FRA–ITA 13 Dic 1906)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · Emirato dell'Afghanistan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1906: Regno d'Italia — Re Vittorio Emanuele III · PM Giovanni Giolitti III (dal 29 mag 1906) · Est. Tommaso Tittoni · Traforo del Sempione (mag 1906).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Giovanni Giolitti / T. Tittoni)", note: itaNote, historicalContext: itaNote };
  }
  if (res.o === 'FRA') {
    const fraNote = '31 Dicembre 1906: Terza Repubblica Francese — Pres. Armand Fallières · PM Georges Clemenceau.';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Georges Clemenceau', note: fraNote, historicalContext: fraNote };
  }
  if (res.o === 'UK') {
    const ukNote = "31 Dicembre 1906 (anti-anacronismo!): Impero Britannico — Re Edoardo VII · PM Sir Henry Campbell-Bannerman (valanga liberale gen–feb 1906) · Est. Sir Edward Grey · HMS Dreadnought (feb/dic 1906).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Re Edoardo VII / H. Campbell-Bannerman (Pre-Asquith Apr 1908)', note: ukNote, historicalContext: ukNote };
  }
  return res;
}
