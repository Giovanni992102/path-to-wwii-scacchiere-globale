/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1907
 * (STEP_DIC_1907 = 121, nuova prima tappa cronologica assoluta, 122 fasi totali —
 * Convenzione Anglo-Russa che completa la Triplice Intesa, Trattato Franco-Siamese
 * del 23 marzo 1907 su Battambang/Siem Reap/Sisophon, Stato Libero del Congo
 * dominio personale di Re Leopoldo II, Impero Ottomano assolutista pre-Giovani Turchi
 * con Bosnia de iure ottomana occupata AHE, Sangiaccato con guarnigioni AHE e
 * Principato tributario di Bulgaria, Impero Qing con Guangxu e Cixi entrambi vivi,
 * Impero di Corea sotto Sunjong e Itō Hirobumi, monarchia ereditaria del Bhutan,
 * Dominion NZL e NFLD, Portogallo con Re Carlo I vivo, Oklahoma 46° Stato ma
 * bandiera USA ancora a 45 stelle, Cuba sotto Governo Provvisorio USA,
 * Persia senza occupazione russa di Tabriz né petrolio Masjed Soleyman).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1907 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

// 4 Sultanati Malesi Settentrionali ANCORA sotto alta sovranità del SIAM al 31 Dic 1907
// (Trattato Anglo-Siamese di Bangkok firmato solo il 10 marzo 1909!)
export const SIAM_MALAY_PRE1909_1907_FIDS = new Set(['MY02', 'MY09', 'MY03', 'MY11']);
const SIAM_MALAY_LABELS: Record<string, string> = {
  MY02: 'Sultanato di Kedah (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY09: 'Regno di Perlis (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY03: 'Sultanato di Kelantan (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
  MY11: 'Sultanato di Terengganu (Alta Sovranità Siamese — Pre-Trattato di Bangkok 10 Mar 1909!)',
};

// Province cambogiane trasferite dal Siam al Protettorato Francese di Cambogia (Trattato 23 Mar 1907)
const CAMBODIA_1907_CEDED_FIDS = new Set(['KH1', 'KH2', 'KH17', 'KH22', 'KH24']);
const CAMBODIA_1907_LABELS: Record<string, string> = {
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

const GER_FRONTIER_DIC1907_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1907_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1907_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1907_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1907_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Europa Ottomana 100% Intatta al 31 Dicembre 1907 (incluso Sangiaccato di Novi Pazar con guarnigioni AHE!)
const TUR_BALKANS_INTACT_DIC1907_FIDS = new Set([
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

const CRETE_STATE_DIC1907_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Libia 100% OTTOMANA al 31 Dicembre 1907 (TUTTE le 22 province LY*)
const LIBYA_ALL_TUR_DIC1907 = new Set([
  'LYTB', 'LYMB', 'LYBA', 'LYDR', 'LYBU',
  'LYMI', 'LYNQ', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD',
  'LYKF', 'LYWA', 'LYJA', 'LYMJ',
]);

const BUKHARA_EMIR_DIC1907_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1907_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);
const RUS_EMP_CAUCASUS_DIC1907_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1907_TUR_FIDS = new Set([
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

// Impero Qing 100% INTATTO al 31 Dicembre 1907 (Guangxu & Cixi entrambi ancora vivi!)
const QING_ALL_DIC1907_FIDS = new Set([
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

const GERMAN_NEW_GUINEA_DIC1907_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1907_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const POR_COLONIES_DIC1907 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

const CONGO_FRA_DIC1907_FIDS = new Set(['AEF_GA', 'AEF_CG', 'AEF_CF', 'AEF_TD']);

export const WADAI_SULTANATE_1907_FIDS = new Set(['TD_OD', 'TD_WF', 'TD_SI', 'TD_SA', 'TD_BA']);
const WADAI_PROVINCE_LABELS: Record<string, string> = {
  TD_OD: 'Ouaddaï / Abéché (Capitale del Sultanato del Wadai — Indipendente)',
  TD_WF: 'Wadi Fira / Biltine (Sultanato del Wadai — Indipendente)',
  TD_SI: 'Dar Sila / Goz Beïda (Vassallo del Sultanato del Wadai — Indipendente)',
  TD_SA: 'Salamat / Dar Runga (Sultanato del Wadai — Indipendente)',
  TD_BA: 'Batha / Ati (Fronte Occidentale del Sultanato del Wadai — Indipendente)',
};

export function applyDec1907Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res: ResolvedTerritory = { ...base0 };

  // ── 0. INDOCINA FRANCESE (TRATTATO FRANCO-SIAMESE 23 MAR 1907: BATTAMBANG, SIEM REAP, SISOPHON -> F_IND!) & SIAM ──
  if (fid.startsWith('KH')) {
    const cededLabel = CAMBODIA_1907_LABELS[fid];
    const isCeded = CAMBODIA_1907_CEDED_FIDS.has(fid);
    const note = isCeded
      ? `31 Dicembre 1907 (Trattato Franco-Siamese del 23 marzo 1907!): ${cededLabel} — ceduta dal Regno del Siam al Protettorato Francese di Cambogia (Indocina Francese · co-flag CAM_1863); Trat e Dan Sai restituiti al Siam.`
      : '31 Dicembre 1907: Protettorato Francese di Cambogia (Indocina Francese F_IND · ampliato il 23 mar 1907 con Battambang, Siem Reap e Sisophon · co-flag CAM_1863).';
    return {
      ...res,
      o: 'F_IND',
      fac: 'Alleati',
      name: cededLabel || res.name,
      adminEntity: 'Indocina Francese — Protettorato di Cambogia (Trattato 23 Mar 1907 · Co-flag CAM_1863)',
      note,
      historicalContext: note,
    };
  }
  if (SIAM_MALAY_PRE1909_1907_FIDS.has(fid)) {
    const mLabel = SIAM_MALAY_LABELS[fid] || res.name;
    const note = `31 Dicembre 1907 (anti-anacronismo critico!): ${mLabel} — ceduto alla Malesia Britannica solo con il Trattato Anglo-Siamese di Bangkok del 10 marzo 1909! (Re Chulalongkorn / Rama V · SIA_1855).`;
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

  // ── 0b. BHUTAN (MONARCHIA EREDITARIA WANGCHUCK 17 DIC 1907 — PRE-PUNAKHA 1910!) ──
  if (fid === 'HIST_XX_BHUTAN' || res.o === 'BHU') {
    const note = '31 Dicembre 1907: Regno del Bhutan — il 17 dicembre 1907 Ugyen Wangchuck è incoronato 1° Druk Gyalpo ereditario (il formale Trattato di Punakha sul protettorato estero britannico risale solo all’8 gennaio 1910!).';
    return {
      ...res,
      o: 'BHU',
      fac: 'Neutrale',
      name: 'Regno del Bhutan (Monarchia Ereditaria Wangchuck — 17 Dic 1907)',
      adminEntity: 'Regno del Bhutan — Druk Gyalpo Ugyen Wangchuck (Pre-Punakha 1910)',
      note,
      historicalContext: note,
    };
  }

  // ── 0c. STATO LIBERO DEL CONGO (DOMINIO PERSONALE DI LEOPOLDO II — NO CONGO BELGA FINO AL 15 NOV 1908!) ──
  if (fid === 'HIST_XX_BELGIAN_CONGO' || fid.startsWith('CD_')) {
    const note = '31 Dicembre 1907 (anti-anacronismo critico!): Stato Libero del Congo (État Indépendant du Congo · capitale Boma) — dominio personale SOVRANO di Re Leopoldo II (bandiera blu con stella d’oro CONGO_FREE). NON è ancora una colonia del Regno del Belgio (annessione solo il 15 novembre 1908!).';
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
  if (GER_FRONTIER_DIC1907_FIDS.has(fid)) {
    const note = '31 Dicembre 1907: Impero Tedesco — Kaiser Guglielmo II · Cancelliere Bernhard von Bülow (GER_1871 · confini orientali e Alsazia-Lorena integri).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bernhard von Bülow (GER_1871)', note, historicalContext: note };
  }
  if (FRA_PEACETIME_DIC1907_FIDS.has(fid)) {
    const note = '31 Dicembre 1907: Terza Repubblica Francese — Pres. Armand Fallières · PM Georges Clemenceau (rivolta vinicola del Midi nel giu 1907 · accordi franco-giapponese del 10 giu e Trattato Franco-Siamese del 23 mar).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Georges Clemenceau', note, historicalContext: note };
  }
  if (fid === 'BE336') {
    const note = '31 Dicembre 1907: Eupen-Malmedy (Impero Tedesco, Provincia del Reno · Canc. Bernhard von Bülow · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (Bernhard von Bülow · GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    const note = '31 Dicembre 1907: Regno del Belgio — Re Leopoldo II (unione personale con lo Stato Libero del Congo fino al 15 nov 1908!) · PM Jules de Trooz (morto 31 dic 1907).';
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Re Leopoldo II (Unione Personale con Stato Libero del Congo)', note, historicalContext: note };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale (Granduca Guglielmo IV)' };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Re Federico VIII · Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1907: Kristiania, capitale del Regno di Norvegia (pre-Oslo 1925 · Re Haakon VII / PM Jørgen Løvland).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Re Haakon VII / J. Løvland)', note, historicalContext: note };
  }
  if (fid === 'NO0B2' || fid === 'SVALBARD' || fid === 'NO_SJ') {
    const note = '31 Dicembre 1907: Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }
  if (res.o === 'SWE' || fid.startsWith('SE')) {
    const note = '31 Dicembre 1907: Regno di Svezia — Re Gustavo V (asceso al trono l’8 dicembre 1907 dopo la morte di Oscar II · PM Arvid Lindman).';
    return { ...res, o: 'SWE', fac: 'Neutrale', adminEntity: 'Regno di Svezia — Re Gustavo V (dall’8 Dic 1907) / A. Lindman', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (BOSNIA DE IURE OTTOMANA OCCUPATA AHE · PRE-ANNESSIONE OTT 1908!) ──
  if (
    AHE_ITALY_BORDER_DIC1907_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1907_FIDS.has(fid) ||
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
      ? '31 Dicembre 1907 (anti-anacronismo critico!): Bosnia-Erzegovina formalmente ANCORA sotto sovranità nominale dell’Impero Ottomano de iure, ma occupata e amministrata dall’Austria-Ungheria dal Trattato di Berlino del 1878 (bandiera provinciale BIH_1878 · NESSUNA annessione fino al 5–6 ottobre 1908!).'
      : '31 Dicembre 1907: Impero Austro-Ungarico — Francesco Giuseppe I · suffragio universale maschile in Cisleitania (mag 1907) · PM Austria Max Wladimir von Beck / PM Ungheria Sándor Wekerle / Est. Alois Lexa von Aehrenthal (AHE_1869).';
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
  if (TUR_BALKANS_INTACT_DIC1907_FIDS.has(fid)) {
    const isDodec = fid === 'EL421';
    const isKosovoSanjak = fid === 'YUG_HIST_KOSOVO';
    const isAlb = fid.startsWith('AL');
    const note = isDodec
      ? '31 Dicembre 1907: Dodecaneso (Rodi, Coo, Lero...) integralmente parte dell’Impero Ottomano (Sultano Abdul Hamid II · Gran Visir Mehmed Ferid Pascià).'
      : isKosovoSanjak
        ? '31 Dicembre 1907 (anti-anacronismo critico!): Kosovo e Sangiaccato di Novi Pazar sotto amministrazione civile ottomana (TUR) CON guarnigioni militari austro-ungariche (AHE) ancora stanziate nel Sangiaccato (Trattato di Berlino 1878 · evacuate solo nell’ottobre 1908! · Co-flag AHE).'
        : isAlb
          ? '31 Dicembre 1907: vilayet albanesi integralmente parte dell’Impero Ottomano (assolutismo di Abdul Hamid II · Gran Visir Mehmed Ferid Pascià).'
          : '31 Dicembre 1907 (anti-anacronismo critico!): Europa ottomana 100% intatta — regime assolutista di Sultano Abdul Hamid II e Gran Visir Mehmed Ferid Pascià (NESSUNA Rivoluzione dei Giovani Turchi né ripristino Costituzione 1876 fino al luglio 1908!).';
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
  if (CRETE_STATE_DIC1907_FIDS.has(fid)) {
    const note = '31 Dicembre 1907 (anti-anacronismo!): Stato Cretese autonomo sotto alta sovranità nominale ottomana (Alto Commissario Alexandros Zaimis · presidi internazionali presenti · NESSUN voto di Enosis fino all’ottobre 1908! · CRETE_1898 · Co-flag TUR).';
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Alexandros Zaimis (Pre-Enosis Ott 1908 · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    const note = '31 Dicembre 1907: Principato del Montenegro (Knjaževina Crna Gora · Principe Nicola I Petrović-Njegoš · bandiera MNE_1905 — Regno solo il 28 agosto 1910!).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Principato del Montenegro — Principe Nicola I (MNE_1905 · Pre-Regno 1910!)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22')) {
    const note = '31 Dicembre 1907: Regno di Serbia — Re Pietro I · PM Nikola Pašić (Guerra dei Maiali commerciale con l’Austria-Ungheria · confini pre-1912).';
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Re Pietro I / Nikola Pašić', note, historicalContext: note };
  }
  if (fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && !fid.startsWith('BG413') && !fid.startsWith('BG424') && !fid.startsWith('BG425') && res.o === 'BUL')) {
    const note = '31 Dicembre 1907 (anti-anacronismo critico!): Principato di Bulgaria (Principe Ferdinando I · PM Petar Gudev) ancora FORMALMENTE tributario dell’Impero Ottomano (NESSUNA proclamazione d’indipendenza né Regno/Zarato fino al 5 ottobre 1908! · Co-flag TUR).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Principato Tributario di Bulgaria — Principe Ferdinando I / P. Gudev (Co-flag TUR · Pre-Ott 1908!)', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1907: Regno di Romania — Re Carlo I · PM Dimitrie Sturdza (dopo la grande rivolta contadina Răscoala del 1907 · confini pre-1913 senza Dobrugia Meridionale).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I / D. Sturdza (Rivolta Răscoala 1907)', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && !TUR_BALKANS_INTACT_DIC1907_FIDS.has(fid) && !CRETE_STATE_DIC1907_FIDS.has(fid)) {
    const note = '31 Dicembre 1907: Regno di Grecia — Re Giorgio I · PM Georgios Theotokis (GRE_1863 · pre-Goudi 1909).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / Georgios Theotokis (GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1907: Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana · PM italiano Giovanni Giolitti).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Giovanni Giolitti / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1907.has(fid)) {
    const note = '31 Dicembre 1907 (anti-anacronismo critico!): Regno del Portogallo — Re CARLO I ANCORA VIVO E SUL TRONO (regicidio di Lisbona solo il 1° febbraio 1908!) · dittatura parlamentare di João Franco · bandiera monarchica blu-bianca POR_1830 (Repubblica solo nel 1910!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Regno del Portogallo — Re Carlo I Vivo / João Franco (Pre-Regicidio Feb 1908 · POR_1830!)', note, historicalContext: note };
  }

  // ── 4. IMPERO QING 100% INTATTO (GUANGXU & CIXI ENTRAMBI VIVI! · YUAN SHIKAI · NO PUYI!) ──
  if (QING_ALL_DIC1907_FIDS.has(fid)) {
    const isTibet = fid === 'CHN_TIBET';
    const isMongolia = fid === 'HIST_XX_MONGOLIA';
    const isTuva = fid === 'SOV_ADM1_RUS_55_TUVA';
    const note = isTibet
      ? '31 Dicembre 1907: Tibet sotto sovranità Qing confermata dalla Convenzione Anglo-Russa del 31 agosto 1907 (13° Dalai Lama ancora fuori Lhasa · QING_1889).'
      : isMongolia
        ? '31 Dicembre 1907: Mongolia Esterna (Urga) pienamente parte dell’Impero Qing (indipendenza del Bogd Khan solo il 29 dic 1911!).'
        : isTuva
          ? '31 Dicembre 1907: Urjanchaj / Tuva pienamente sotto sovranità dell’Impero Qing (NO protettorato russo fino al 1914!).'
          : '31 Dicembre 1907 (anti-anacronismo critico!): Impero Qing 100% intatto — Imperatore Guangxu e Imperatrice Vedova Cixi ENTRAMBI ANCORA VIVI (moriranno nel novembre 1908 — NESSUN Puyi!) · Yuan Shikai richiamato al Gran Consiglio e agli Esteri (set 1907) · QING_1889.';
    return {
      ...res,
      o: 'QING',
      fac: 'Neutrale',
      name: isMongolia
        ? 'Mongolia Esterna / Urga (Impero Qing — Pre-1911!)'
        : isTuva
          ? 'Urjanchaj / Tuva (Impero Qing — Pre-1911!)'
          : isTibet
            ? 'Tibet / Lhasa (Sovranità Qing · Convenzione Anglo-Russa 31 Ago 1907)'
            : res.name,
      adminEntity: isTibet
        ? 'Impero Qing — Tibet (Convenzione Anglo-Russa 1907 · QING_1889)'
        : 'Impero Qing — Guangxu & Cixi Vivi / Yuan Shikai (QING_1889)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. PROTETTORATI RUSSI IN ASIA CENTRALE & IMPERO RUSSO (CONVENZIONE ANGLO-RUSSA · GOLPE STOLYPIN!) ──
  if (BUKHARA_EMIR_DIC1907_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1907_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Muhammad Rahim Khan II · Co-flag RUS_EMP)" };
  }
  if (
    RUS_EMP_POLAND_DIC1907_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1907_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const isFin = fid.startsWith('FI') || fid.startsWith('FIN_HIST_');
    const note = isFin
      ? '31 Dicembre 1907: Granducato di Finlandia (Impero Russo · prime elezioni parlamentari europee a suffragio universale maschile e femminile nel marzo 1907!).'
      : '31 Dicembre 1907: Impero Russo — Zar Nicola II · PM Pëtr Stolypin (colpo elettorale del 16 giu N.S., scioglimento 2ª Duma e avvio 3ª Duma) · Est. Aleksandr Izvolskij · Convenzione Anglo-Russa (31 ago, completa la Triplice Intesa!) · Accordo russo-giapponese (30 lug) · San Pietroburgo · RUS_EMP_1896.';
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

  // ── 6. PERSIA (CONVENZIONE ANGLO-RUSSA · NO BOMBARDAMENTO MAJLIS! · NO RUSSI A TABRIZ! · NO PETROLIO MASJED SOLEYMAN!) ──
  if (fid.startsWith('IRN_')) {
    const isTabriz = fid === 'IRN_EAZ' || fid === 'IRN_WAZ';
    const isKhuzestan = fid === 'IRN_KHZ';
    const note = isTabriz
      ? '31 Dicembre 1907 (anti-anacronismo critico!): Tabriz / Azerbaigian Persiano — sfera diplomatica russa secondo la Convenzione Anglo-Russa (31 ago 1907), ma NESSUNA occupazione militare russa (solo apr 1909!) e NESSUN assedio della Piccola Tirannia (solo giu 1908!).'
      : isKhuzestan
        ? '31 Dicembre 1907 (anti-anacronismo!): Khuzestan (Masjed Soleyman) — concessione D’Arcy in fase di trivellazione; NESSUNA scoperta petrolifera commerciale fino al 26 maggio 1908 (e NESSUNA APOC fino al 14 apr 1909!).'
        : '31 Dicembre 1907 (anti-anacronismo critico!): Impero di Persia — Mohammad Ali Shah Qajar (asceso il 3 gen 1907) · Legge Fondamentale Supplementare firmata il 7 ottobre 1907 (bandiera IRN_1907) · Convenzione Anglo-Russa (31 ago · 3 sfere diplomatiche) · NESSUN bombardamento del Majlis fino al 23 giugno 1908!';
    return {
      ...res,
      o: 'IRN',
      fac: 'Neutrale',
      adminEntity: isTabriz
        ? 'Impero di Persia — Tabriz (Sfera Diplomatica Russa · NO Truppe Russe fino ad Apr 1909!)'
        : isKhuzestan
          ? 'Impero di Persia — Khuzestan (Pre-Scoperta Petrolifera Mag 1908!)'
          : 'Impero di Persia — Mohammad Ali Shah Qajar (Costituzione 7 Ott 1907 · IRN_1907)',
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
  if (OTTOMAN_MID_EAST_DIC1907_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isYem = fid === 'HB_YEMEN' || fid.startsWith('YE');
    const note = isYem
      ? '31 Dicembre 1907: Vilayet ottomano dello Yemen (Sultano Abdul Hamid II · Gran Visir Mehmed Ferid Pascià · Trattato di Daan solo ott 1911!).'
      : '31 Dicembre 1907: Impero Ottomano — regime assolutista di Sultano Abdul Hamid II (Gran Visir Mehmed Ferid Pascià · Ferrovia dell’Hejaz ancora in costruzione, giungerà a Medina solo il 1° set 1908!).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isYem ? 'Impero Ottomano — Vilayet dello Yemen (Abdul Hamid II)' : 'Impero Ottomano — Abdul Hamid II / Mehmed Ferid Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1907, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Sultano Abdul Hamid II / Mehmed Ferid Pascià' };
  }

  // ── 8. MAROCCO (GUERRA CIVILE ABD AL-AZIZ vs ABD AL-HAFID · OUJDA & CHAOUIA FRA · NO RIF SPR 1909!) ──
  if (fid === 'TANGER' || fid === 'ES_RIF' || fid === 'HB_MOROCCO' || /^MA\d+$/.test(fid)) {
    const isFra = fid === 'MA02' || fid === 'MA06';
    const isSpr = fid === 'ES_RIF';
    const note = isFra
      ? `31 Dicembre 1907: Sultanato del Marocco con occupazione militare francese di ${fid === 'MA02' ? 'Oujda (29 mar 1907)' : 'Casablanca / Chaouia (ago 1907)'} (co-flag FRA · guerra civile dinastica tra Abd al-Aziz e Abd al-Hafid).`
      : isSpr
        ? '31 Dicembre 1907 (anti-anacronismo!): Sultanato del Marocco — la Spagna resta limitata ai presidi storici costieri (Ceuta, Melilla); NESSUNA campagna spagnola nel Rif fino alla Guerra di Melilla del luglio 1909! (MAR_1666).'
        : '31 Dicembre 1907: Sultanato Alawide del Marocco — guerra civile dinastica tra Abd al-Aziz (Fès/Rabat) e Abd al-Hafid (proclamato a Marrakech nell’agosto 1907 · vittoria solo nell’agosto 1908 · MAR_1666).';
    return {
      ...res,
      o: 'MAR',
      fac: 'Neutrale',
      adminEntity: isFra
        ? 'Sultanato del Marocco — Occupazione Militare FRA Oujda/Chaouia (Co-flag FRA)'
        : isSpr
          ? 'Sultanato del Marocco — Presidi Storici SPR Ceuta/Melilla (Pre-Rif 1909!)'
          : 'Sultanato del Marocco — Guerra Civile Abd al-Aziz vs Abd al-Hafid (MAR_1666)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. WADAI INDIPENDENTE, CONGO FRANCESE PRE-AEF, SUDAFRICA 4 COLONIE UK, COLONIE TEDESCHE ──
  if (WADAI_SULTANATE_1907_FIDS.has(fid)) {
    const wLabel = WADAI_PROVINCE_LABELS[fid] || 'Sultanato del Wadai (Indipendente — Abéché)';
    const note = `31 Dicembre 1907: ${wLabel} — il Sultanato del Wadai (Kolak Dud Murra, capitale Abéché) resta pienamente indipendente (cadrà alle colonne francesi solo il 2 giugno 1909!).`;
    return { ...res, o: 'WADAI', fac: 'Neutrale', name: wLabel, adminEntity: 'Sultanato del Wadai — Kolak Dud Murra (Indipendente fino al 2 Giu 1909!)', note, historicalContext: note };
  }
  if (CONGO_FRA_DIC1907_FIDS.has(fid) || fid.startsWith('TD_')) {
    const isChad = fid === 'AEF_TD' || fid.startsWith('TD_');
    const note = isChad
      ? '31 Dicembre 1907: Congo Francese — Territorio Militare del Ciad occidentale (Fort-Lamy · pre-AEF 15 gen 1910 · Wadai ancora indipendente).'
      : '31 Dicembre 1907: Congo Francese (Gabon, Medio Congo, Ubangi-Sciari, Ciad occ. · Brazzaville · decreto AEF solo 15 gen 1910!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Congo Francese — Pre-AEF (Brazzaville)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = '31 Dicembre 1907: Walvis Bay — exclave portuale della Colonia del Capo (Impero Britannico UK · pre-Unione 1910!).';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Colonia del Capo / Impero Britannico)', adminEntity: 'Impero Britannico — Colonia del Capo / Walvis Bay', note, historicalContext: note };
  }
  if (fid === 'SAF' || fid === 'HIST_XX_SOUTH_AFRICA' || (res.o === 'SAF' && fid !== 'SAF_SWA')) {
    const note = '31 Dicembre 1907 (anti-anacronismo critico!): Sudafrica Britannico — 4 colonie separate (Capo, Natal, Transvaal e Orange River Colony ottengono governo responsabile nel 1907 · NESSUNA Convenzione Nazionale fino a ott 1908 né Unione fino a mag 1910!).';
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
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (UK · NGA_SOUTH_1900)' };
  }
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Senza Neukamerun · GER_1871)' };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1907: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · Windhoek) — fine ufficiale della guerra Herero/Nama (31 mar 1907); colonia integra dell'Impero Tedesco (GER_1871).";
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek — Fine Guerra Herero/Nama 31 Mar 1907)', adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1907_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Herbertshöhe · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1907_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (PM Alfred Deakin · Melbourne · AST_1903)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882 · SIR ELDON GORST) & LIBIA 100% OTTOMANA ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1907: Chedivato d'Egitto — sovranità nominale ottomana de iure / occupazione britannica de facto (Abbas II Hilmi · Sir Eldon Gorst da mag 1907 dopo Lord Cromer · EGY_1882 · Co-flag UK).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (Sir Eldon Gorst · EGY_1882)", note, historicalContext: note };
  }
  if (LIBYA_ALL_TUR_DIC1907.has(fid)) {
    const isIntCyr = fid === 'LYKF' || fid === 'LYWA' || fid === 'LYJA' || fid === 'LYMJ';
    const note = '31 Dicembre 1907: Libia (Tripolitania, Cirenaica e Fezzan) interamente parte dell’Impero Ottomano (Sultano Abdul Hamid II · pre-1911).';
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
    const note = '31 Dicembre 1907: Impero di Corea (Daehan Jeguk · capitale Hanseong / Seul) — abdicazione forzata di Gojong e ascesa di Sunjong (lug 1907), Trattato nippo-coreano (24 lug), scioglimento dell’esercito (1° ago · guerriglia Uibyeong), Residente Gen. Itō Hirobumi (KOR_1897 + JAP_RES_KOR).';
    return { ...res, o: 'KOR_EMP', fac: 'Alleati', adminEntity: 'Impero di Corea — Sunjong / Residente Gen. Itō Hirobumi (KOR_1897)', note, historicalContext: note };
  }
  if (res.o === 'JAP') {
    const note = '31 Dicembre 1907: Impero del Giappone — Imperatore Meiji · PM Saionji Kinmochi (pre-Katsura lug 1908!) · accordi franco-giapponese (10 giu) e russo-giapponese (30 lug) · NESSUN Accordo Root–Takahira (nov 1908!).';
    return { ...res, o: 'JAP', fac: 'Alleati', adminEntity: 'Impero del Giappone — Meiji / Saionji Kinmochi (Pre-Katsura 1908)', note, historicalContext: note };
  }
  if (res.o === 'RAJ') {
    const note = '31 Dicembre 1907: India Britannica — Viceré Lord Minto · Bengala diviso (1905) · capitale Calcutta · scissione del Congresso Nazionale Indiano a Surat (dic 1907).';
    return { ...res, o: 'RAJ', fac: 'Alleati', adminEntity: 'Impero Indiano (British Raj · Lord Minto · Scissione Surat Dic 1907 · Calcutta)', note, historicalContext: note };
  }
  if (res.o === 'AST') {
    const note = "31 Dicembre 1907 (anti-anacronismo!): Commonwealth dell'Australia — PM Alfred Deakin · bandiera Blue Ensign con stella a 6 punte (AST_1903 · 7ª punta solo 8 dic 1908!) · capitale provvisoria Melbourne (NO Seat of Government Act fino al dic 1908!).";
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — PM Alfred Deakin (AST_1903 · 6 Punte · Melbourne)", note, historicalContext: note };
  }
  if (res.o === 'NZL' || fid.startsWith('NZ')) {
    const note = '31 Dicembre 1907: Dominion della Nuova Zelanda (elevato a Dominion il 26 settembre 1907 · PM Sir Joseph Ward · Re Edoardo VII).';
    return { ...res, o: 'NZL', fac: 'Alleati', adminEntity: 'Dominion della Nuova Zelanda (dal 26 Set 1907 · Sir Joseph Ward)', note, historicalContext: note };
  }
  if (fid === 'CA_NL') {
    const note = '31 Dicembre 1907: Dominion di Terranova (elevato a Dominion il 26 settembre 1907 · PM Sir Robert Bond · NFLD_1904).';
    return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (dal 26 Set 1907 · Robert Bond · NFLD_1904)', note, historicalContext: note };
  }
  if (res.o === 'CAN') {
    return { ...res, o: 'CAN', fac: 'Alleati', adminEntity: 'Dominion del Canada — PM Sir Wilfrid Laurier (CAN_1868)' };
  }

  // ── 12. AMERICHE (USA 45★ OKLAHOMA 46° STATO!, FILIPPINE USA_45, CUBA USA_45, VENEZUELA CASTRO!, NICARAGUA NIC_1896!) ──
  if (fid === 'US_OK') {
    const note = "31 Dicembre 1907: Oklahoma — ammesso come 46° Stato degli Stati Uniti il 16 novembre 1907, MA la bandiera federale resta ANCORA a 45 stelle (USA_45) fino al 4 luglio 1908!";
    return { ...res, o: 'USA', fac: 'Neutrale', name: 'Oklahoma (46° Stato USA dal 16 Nov 1907 — Bandiera 45★ fino al 4 Lug 1908!)', adminEntity: "Stati Uniti d'America — Oklahoma (46° Stato · USA_45)", note, historicalContext: note };
  }
  if (fid === 'US_NM' || fid === 'US_AZ') {
    const label = fid === 'US_NM'
      ? 'Territorio del Nuovo Messico (USA 45★ · Pre-Stato 1912!)'
      : "Territorio dell'Arizona (USA 45★ · Pre-Stato 1912!)";
    const note = `31 Dicembre 1907: ${label} — bandiera USA a 45 stelle (USA_45 fino al 4 lug 1908!) · Pres. Theodore Roosevelt.`;
    return { ...res, o: 'USA', fac: 'Neutrale', name: label, adminEntity: "Stati Uniti d'America — Territorio (45★ · Pres. Theodore Roosevelt)", note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1907 (anti-anacronismo critico!): Stati Uniti — Pres. Theodore Roosevelt · Oklahoma ammesso 46° Stato (16 nov 1907), MA bandiera ufficiale ANCORA a 45 stelle (USA_45 fino al 4 luglio 1908!) · Panico del 1907 (ott) · Grande Flotta Bianca (16 dic).";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. Theodore Roosevelt (45★ · Oklahoma 46° Stato!)", note, historicalContext: note };
  }
  if (fid.startsWith('PH') || res.o === 'PHL') {
    const note = '31 Dicembre 1907: Isole Filippine (Governo Insulare USA) — Flag Act (23 ago 1907) e prima Assemblea Filippina (ott 1907) sotto bandiera USA a 45 stelle (USA_45 fino al 4 lug 1908!).';
    return { ...res, o: 'PHL', fac: 'Neutrale', adminEntity: 'Isole Filippine — Governo Insulare USA (Flag Act 1907 · USA_45)', note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') {
    const note = '31 Dicembre 1907: Repubblica di Cuba sotto Governo Provvisorio Militare degli Stati Uniti (Gov. Charles Edward Magoon · co-flag USA_45 · fino al 28 gen 1909!).';
    return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba — Gov. Provvisorio Militare USA (C. E. Magoon · Co-flag USA_45)', note, historicalContext: note };
  }
  if (res.o === 'MEX' || fid === 'MX_VER') {
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Porfirio Díaz (MEX_1893 · Piena Pace)' };
  }
  if (res.o === 'NIC' || fid === 'HIST_XX_NICARAGUA') {
    const note = '31 Dicembre 1907: Repubblica del Nicaragua — Pres. José Santos Zelaya (bandiera NIC_1896 pre-decreto 4 set 1908!) · Conferenza di Pace Centroamericana (Washington, 20 dic 1907).';
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua — Pres. José Santos Zelaya (NIC_1896)', note, historicalContext: note };
  }
  if (res.o === 'VEN' || fid.startsWith('VE')) {
    const note = '31 Dicembre 1907 (anti-anacronismo critico!): Stati Uniti del Venezuela — Pres. Cipriano Castro ANCORA SALDAMENTE AL POTERE (il golpe di Juan Vicente Gómez avverrà solo il 19 dicembre 1908! · VEN_1905).';
    return { ...res, o: 'VEN', fac: 'Neutrale', adminEntity: 'Stati Uniti del Venezuela — Pres. Cipriano Castro (Pre-Golpe Gómez Dic 1908 · VEN_1905)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Manuel Amador Guerrero · Canale in Costruzione)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pierre Nord Alexis)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Ramón Cáceres)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1907: Regno del Siam — Re Chulalongkorn (Rama V · SIA_1855) · Trattato Franco-Siamese (23 mar 1907: cede Battambang/Siem Reap/Sisophon, recupera Trat e Dan Sai; conserva Kedah, Perlis, Kelantan e Terengganu fino al 10 mar 1909!).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam — Re Chulalongkorn / Rama V (Inclusi 4 Sultanati Malesi · SIA_1855)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Arthur Barclay)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile — Pres. Afonso Pena' };
  if (res.o === 'ARG') return { ...res, o: 'ARG', fac: 'Neutrale', adminEntity: 'Repubblica Argentina — Pres. José Figueroa Alcorta' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Ismael Montes)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Manuel Estrada Cabrera)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Alfonso XIII / Antonio Maura (Dichiarazioni di Cartagena Mag 1907 · SPR_1785)' };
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
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana / Benadir (Governo Giovanni Giolitti)' };
  }
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea (Governo Giovanni Giolitti)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia — Menelik II" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · Convenzione Anglo-Russa 1907 · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1907: Regno d'Italia — Re Vittorio Emanuele III · PM Giovanni Giolitti · Est. Tommaso Tittoni (NO terremoto di Messina fino al 28 dic 1908!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Giovanni Giolitti / T. Tittoni)", note: itaNote, historicalContext: itaNote };
  }
  if (res.o === 'FRA') {
    const fraNote = '31 Dicembre 1907: Terza Repubblica Francese — Pres. Armand Fallières · PM Georges Clemenceau.';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Georges Clemenceau', note: fraNote, historicalContext: fraNote };
  }
  if (res.o === 'UK') {
    const ukNote = "31 Dicembre 1907 (anti-anacronismo!): Impero Britannico — Re Edoardo VII · PM Sir Henry Campbell-Bannerman (ANCORA in carica! Asquith solo apr 1908!) · Est. Sir Edward Grey · Convenzione Anglo-Russa (31 ago) · 4 Colonie Sudafricane Separate.";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Re Edoardo VII / H. Campbell-Bannerman (Pre-Asquith Apr 1908)', note: ukNote, historicalContext: ukNote };
  }
  return res;
}
