/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1910
 * (STEP_DIC_1910 = 118, nuova prima tappa cronologica assoluta, 119 fasi totali —
 * ultimo anno completo dell'Impero Qing e culmine della Belle Époque coloniale).
 *
 * Architettura anti-leak:
 * - applyDec1910Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Punti critici rispetto al 31 Dic 1911 (STEP_DIC_1911 = 117):
 *   1. Estinzione e Annessione dell'Impero di Corea al Giappone (22/29 ago 1910):
 *      - Intera penisola coreana = JAP (Chōsen, Gov. gen. Terauchi Masatake; bandiera del Giappone!).
 *   2. Impero Qing 100% INTATTO (ZERO Xinhai! ZERO Mongolia indipendente!):
 *      - TUTTA la Cina propria, Manciuria, Xinjiang, Mongolia Esterna (HIST_XX_MONGOLIA),
 *        Urjanchaj/Tuva (SOV_ADM1_RUS_55_TUVA) e Tibet (CHN_TIBET, spedizione Zhao Erfeng a Lhasa feb 1910!)
 *        sono QING (Puyi imperatore bambino, Principe Chun / Zaifeng reggente, Yuan Shikai ancora a riposo dal 1909 · QING_1889).
 *   3. Impero Ottomano 100% INTATTO (ZERO Guerra Italo-Turca! ZERO Trattato di Daan!):
 *      - TUTTE le 22 province libiche (LY*) = TUR (nessuna testa di ponte italiana!).
 *      - Dodecaneso (EL421), intera Europa Ottomana (Albania, Kosovo, Macedonia, Pirin, Tracia, Epiro, Isole Egee, Agio Oros),
 *        Al-Hasa (SA04), Hejaz, Medio Oriente e Yemen = TUR (Mehmed V · Gran Visir İbrahim Hakkı Pascià).
 *      - CRETE (EL431..EL434) = CRETE_1898 (alta sovranità nominale ottomana -> co-flag TUR).
 *   4. Unione Sudafricana (31 mag 1910): unico Dominion britannico SAF (PM Louis Botha · SAF_1910);
 *      Rhodesie, Bechuanaland, Basutoland e Swaziland restano UK.
 *   5. Africa Equatoriale Francese (AEF, 15 gen 1910): Gabon, Medio Congo, Ubangi-Sciari e Ciad riorganizzati in AEF;
 *      NESSUN Neukamerun ceduto alla Germania (convenzione 4 nov 1911!).
 *   6. Portogallo (Rivoluzione 5 ott 1910): Governo Provvisorio repubblicano di Teófilo Braga;
 *      vessillo verde-rosso issato provvisoriamente il 1° dic 1910 (NO Costituzione / NO Arriaga fino ad ago 1911!).
 *   7. Montenegro elevato a Regno (28 ago 1910 · Re Nicola I).
 *   8. Marocco formalmente indipendente (Abd al-Hafid · MAR_1666 · presidi FRA solo Chaouia MA06 & Oujda MA02;
 *      NO Fès MA03, NO Rabat MA04, NO Agadir, NO Larache!).
 *   9. Messico: scoppio della Rivoluzione Messicana (20 nov 1910), MA Porfirio Díaz è ANCORA Presidente in carica!
 *  10. India Britannica (Calcutta capitale & Bengala diviso · NO Durbar di Delhi!), Australia (NO cessione FCT fino al 1° gen 1911!),
 *      USA 46★ (NM & AZ Territori!), Canada (Wilfrid Laurier!), Russia (Stolypin ANCORA PM & Sazonov Esteri!),
 *      Italia (Luigi Luzzatti PM!), Francia (Aristide Briand PM!), Giappone (Katsura Tarō PM!), UK (Re Giorgio V · NO Parliament Act!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1910 } from './historySteps';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const GER_FRONTIER_DIC1910_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF12_WWI_WEST', 'FRF33',
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const FRA_PEACETIME_DIC1910_FIDS = new Set([
  'FRE11', 'FRE21', 'FRF21',
  'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE',
  'FRF23_WWI_NORTH', 'FRF32_WWI_NE', 'FRF31_WWI_NORTH',
  'FR_HIST_POCHE_DUNKERQUE', 'FRE11_WWI_WEST', 'FRE21_WWI_SOUTH',
]);

const RUS_EMP_POLAND_DIC1910_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

const AHE_GALICIA_BUKOVINA_DIC1910_FIDS = new Set([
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

const AHE_ITALY_BORDER_DIC1910_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Europa Ottomana 100% Intatta al 31 Dicembre 1910 (PRE-Guerre Balcaniche & PRE-Guerra Italo-Turca!)
const TUR_BALKANS_INTACT_DIC1910_FIDS = new Set([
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

const CRETE_STATE_DIC1910_FIDS = new Set(['EL431', 'EL432', 'EL433', 'EL434']);

const ROM_PRE1913_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Libia 100% OTTOMANA al 31 Dicembre 1910 (TUTTE le 22 province LY* — NO Guerra Italo-Turca fino al 29 set 1911!)
const LIBYA_ALL_TUR_DIC1910 = new Set([
  'LYTB', 'LYMB', 'LYBA', 'LYDR', 'LYBU',
  'LYMI', 'LYNQ', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYJU', 'LYWS', 'LYSB', 'LYMQ', 'LYGT', 'LYWD',
  'LYKF', 'LYWA', 'LYJA', 'LYMJ',
]);

const BUKHARA_EMIR_DIC1910_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1910_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_DIC1910_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

const OTTOMAN_MID_EAST_DIC1910_TUR_FIDS = new Set([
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

// Impero Qing 100% INTATTO al 31 Dicembre 1910 (ZERO Xinhai! TUTTE le province + Tibet + Mongolia Esterna + Tuva!)
const QING_ALL_DIC1910_FIDS = new Set([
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

const GERMAN_NEW_GUINEA_DIC1910_FIDS = new Set([
  'PGCPK', 'PGEBR', 'PGEHG', 'PGEPW', 'PGESW', 'PGJWK', 'PGMPL',
  'PGMPM', 'PGMRL', 'PGNIK', 'PGNSB', 'PGSAN', 'PGWBK', 'PGWHM',
]);
const AUS_PAPUA_DIC1910_FIDS = new Set([
  'PGCPM', 'PGGPK', 'PGHLA', 'PGMBA', 'PGNCD', 'PGNPP', 'PGSHM', 'PGWPD',
]);

const POR_COLONIES_DIC1910 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

const AEF_DIC1910_FIDS = new Set(['AEF_GA', 'AEF_CG', 'AEF_CF', 'AEF_TD']);

export function applyDec1910Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. EUROPA OCCIDENTALE & NORDICA (BELLE ÉPOQUE · PACE) ──
  if (fid === 'BE336') {
    const note = '31 Dicembre 1910: Eupen-Malmedy (Impero Tedesco, Provincia del Reno).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Provincia del Reno (GER_1871)', note, historicalContext: note };
  }
  if (fid.startsWith('BE')) {
    return { ...res, o: 'BEL', fac: 'Neutrale', adminEntity: 'Regno del Belgio — Neutralità Permanente 1839 (Re Alberto I)' };
  }
  if (fid === 'LU000') {
    return { ...res, o: 'LUX', fac: 'Neutrale', adminEntity: 'Granducato di Lussemburgo — Neutrale (Granduca Guglielmo IV)' };
  }
  if (FRA_PEACETIME_DIC1910_FIDS.has(fid)) {
    const note = '31 Dicembre 1910: Terza Repubblica Francese (Pres. Armand Fallières · PM Aristide Briand — pre-Caillaux giu 1911!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Aristide Briand', note, historicalContext: note };
  }
  if (GER_FRONTIER_DIC1910_FIDS.has(fid)) {
    const note = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF12_WWI_WEST' || fid === 'FRF33'
      ? '31 Dicembre 1910 (anti-anacronismo!): Reichsland Elsaß-Lothringen — NON ancora dotato della Costituzione e del Landtag bicamerale del 31 maggio 1911!'
      : '31 Dicembre 1910: Impero Tedesco — Triplice Alleanza (Guglielmo II · Bethmann Hollweg · Incontri di Potsdam nov 1910 · GER_1871).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Guglielmo II / Bethmann Hollweg (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Re Federico VIII · Pre-1918)' };
  }
  if (fid === 'NO081') {
    const note = '31 Dicembre 1910: Kristiania, capitale del Regno di Norvegia (pre-Oslo 1925 · Amundsen raggiungerà il Polo Sud solo il 14 dic 1911!).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Kristiania (Capitale Regno di Norvegia — Pre-Oslo 1925)', adminEntity: 'Regno di Norvegia — Kristiania (Neutrale)', note, historicalContext: note };
  }
  if (fid === 'NO0B2') {
    const note = '31 Dicembre 1910: Svalbard / Spitsbergen — terra nullius priva di sovranità internazionale formalizzata (Trattato 1920).';
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Terra Nullius — Pre-Trattato 1920)', adminEntity: 'Svalbard / Spitsbergen (Terra Nullius)', note, historicalContext: note };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (100% INTEGRO — BIENERTH & KHUEN-HÉDERVÁRY!) ──
  if (
    AHE_ITALY_BORDER_DIC1910_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1910_FIDS.has(fid) ||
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
    const note = '31 Dicembre 1910: Impero Austro-Ungarico — Francesco Giuseppe I · Est. Alois Lexa von Aehrenthal · PM Austria Richard von Bienerth / PM Ungheria Károly Khuen-Héderváry.';
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Aehrenthal / Bienerth / Khuen-Héderváry (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. BALCANI & EUROPA OTTOMANA 100% INTATTA (PRE-GUERRE BALCANICHE & PRE-LIBIA 1911!) ──
  if (TUR_BALKANS_INTACT_DIC1910_FIDS.has(fid)) {
    const isDodec = fid === 'EL421';
    const isAlb = fid.startsWith('AL') || fid === 'YUG_HIST_KOSOVO';
    const note = isDodec
      ? '31 Dicembre 1910 (anti-anacronismo critico!): Dodecaneso (Rodi, Coo, Lero...) ANCORA interamente ottomano — nessuna guerra con l’Italia fino al set 1911!'
      : isAlb
        ? '31 Dicembre 1910: vilayet albanesi e Kosovo integralmente parte dell’Impero Ottomano (rivolta albanese del Kosovo 1910 repressa in estate · indipendenza solo nov 1912!).'
        : '31 Dicembre 1910: Europa ottomana 100% intatta — Sultano Mehmed V · Gran Visir İbrahim Hakkı Pascià (da gen 1910)!';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: isDodec ? 'Dodecaneso / Rodi (Impero Ottomano — Pre-1912!)' : res.name,
      adminEntity: 'Impero Ottomano — Europa Ottomana Intatta (İbrahim Hakkı Pascià)',
      note,
      historicalContext: note,
    };
  }
  if (CRETE_STATE_DIC1910_FIDS.has(fid)) {
    const note = '31 Dicembre 1910: Stato Cretese autonomo sotto alta sovranità nominale dell’Impero Ottomano (bandiera CRETE_1898 · co-flag TUR · pre-Enosis 1913!).';
    return { ...res, o: 'CRETE', fac: 'Neutrale', adminEntity: 'Stato Cretese — Alta Sovranità Ottomana (CRETE_1898 · Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'ME000') {
    const note = '31 Dicembre 1910: Regno del Montenegro — elevato da Principato a Regno il 28 agosto 1910 da Re Nicola I Petrović-Njegoš (confini pre-1912 · MNE_1910).';
    return { ...res, o: 'MNE', fac: 'Neutrale', adminEntity: 'Regno del Montenegro — Re Nicola I (Elevato 28 Ago 1910)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22')) {
    return { ...res, o: 'SER', fac: 'Neutrale', adminEntity: 'Regno di Serbia — Confini Pre-1912 (Re Pietro I / Nikola Pašić)' };
  }
  if (fid === 'BG325' || fid === 'BG332' || (fid.startsWith('BG') && !fid.startsWith('BG413') && !fid.startsWith('BG424') && !fid.startsWith('BG425') && res.o === 'BUL')) {
    const note = (fid === 'BG325' || fid === 'BG332')
      ? '31 Dicembre 1910: Dobrugia Meridionale parte del Regno di Bulgaria (cessione alla Romania solo ago 1913).'
      : '31 Dicembre 1910: Regno di Bulgaria — Zar Ferdinando I / PM Aleksandar Malinov (Pre-Guerre Balcaniche!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Zar Ferdinando I / Aleksandar Malinov', note, historicalContext: note };
  }
  if (ROM_PRE1913_FIDS.has(fid)) {
    const note = '31 Dicembre 1910: Regno di Romania — Re Carlo I / PM Ion I. C. Brătianu (confini pre-1913, senza Dobrugia Meridionale).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Carlo I / Ion I. C. Brătianu', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && !TUR_BALKANS_INTACT_DIC1910_FIDS.has(fid) && !CRETE_STATE_DIC1910_FIDS.has(fid)) {
    const note = '31 Dicembre 1910: Regno di Grecia — Re Giorgio I · Eleftherios Venizelos per la prima volta Primo Ministro (18 ott 1910 N.S. · confini pre-1912 · GRE_1863).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Re Giorgio I / Eleftherios Venizelos (GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    const note = '31 Dicembre 1910: Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana · PM italiano Luigi Luzzatti).';
    return { ...res, o: 'ITA', fac: 'Asse', name: 'Roma — Borgo / Palazzi Vaticani (Papa Pio X · Questione Romana)', adminEntity: "Regno d'Italia — Triplice Alleanza (Luigi Luzzatti / Papa Pio X)", note, historicalContext: note };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1910.has(fid)) {
    const note = '31 Dicembre 1910 (anti-anacronismo critico!): Prima Repubblica Portoghese dopo la Rivoluzione del 5 ottobre 1910 (deposizione Re Manuel II) — Governo Provvisorio di Teófilo Braga e bandiera provvisoria verde-rossa issata il 1° dicembre (NO Costituzione né Manuel de Arriaga fino all’agosto 1911!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese — Governo Provvisorio Teófilo Braga (5 Ott 1910)', note, historicalContext: note };
  }

  // ── 4. IMPERO QING 100% INTATTO (CINA PROPRIA + MANCIURIA + XINJIANG + TIBET + MONGOLIA ESTERNA + URJANCHAJ/TUVA!) ──
  if (QING_ALL_DIC1910_FIDS.has(fid)) {
    const isTibet = fid === 'CHN_TIBET';
    const isMongolia = fid === 'HIST_XX_MONGOLIA';
    const isTuva = fid === 'SOV_ADM1_RUS_55_TUVA';
    const note = isTibet
      ? '31 Dicembre 1910: Tibet sotto controllo militare diretto dell’Impero Qing (truppe di Zhao Erfeng entrate a Lhasa nel feb 1910; 13° Dalai Lama fuggito in esilio a Darjeeling · QING_1889).'
      : isMongolia
        ? '31 Dicembre 1910 (anti-anacronismo critico!): Mongolia Esterna (Urga) ANCORA pienamente parte dell’Impero Qing — indipendenza del Bogd Khan solo il 29 dicembre 1911!'
        : isTuva
          ? '31 Dicembre 1910 (anti-anacronismo!): Urjanchaj / Tuva ANCORA pienamente sotto sovranità dell’Impero Qing (fino alla fine del 1911 · NO protettorato russo fino al 1914!).'
          : '31 Dicembre 1910 (anti-anacronismo critico!): Impero Qing 100% intatto (ultimo anno completo della dinastia!) — Imp. bambino Puyi, Principe Chun (Zaifeng) reggente, Yuan Shikai ancora a riposo dal 1909; Assemblea Consultiva inaugurata a ott 1910; ZERO Rivoluzione Xinhai (ott 1911)!';
    return {
      ...res,
      o: 'QING',
      fac: 'Neutrale',
      name: isMongolia
        ? 'Mongolia Esterna / Urga (Impero Qing — Pre-29 Dic 1911!)'
        : isTuva
          ? 'Urjanchaj / Tuva (Impero Qing — Pre-1911!)'
          : isTibet
            ? 'Tibet / Lhasa (Spedizione Militare Qing — Zhao Erfeng 1910)'
            : res.name,
      adminEntity: isTibet
        ? 'Impero Qing — Tibet (Occupazione Militare Qing di Lhasa, Feb 1910 · QING_1889)'
        : 'Impero Qing — Puyi / Reggente Principe Chun (QING_1889)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. PROTETTORATI RUSSI IN ASIA CENTRALE & IMPERO RUSSO (STOLYPIN ANCORA VIVO & PM!) ──
  if (BUKHARA_EMIR_DIC1910_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: "Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (KHIVA_DIC1910_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: "Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)" };
  }
  if (
    RUS_EMP_POLAND_DIC1910_FIDS.has(fid) ||
    fid === 'LV003' ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1910_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isSpb = fid === 'SOV_ADM1_RUS_49_SAINT_PETERSBURG';
    const isFin = fid.startsWith('FI') || fid.startsWith('FIN_HIST_');
    const note = isFin
      ? '31 Dicembre 1910: Granducato di Finlandia (Impero Russo · legge imperiale di russificazione del giugno 1910 · PM Pëtr Stolypin).'
      : '31 Dicembre 1910 (anti-anacronismo critico!): Impero Russo — Zar Nicola II · PM Pëtr Stolypin ANCORA VIVO E IN CARICA (assassinato solo set 1911!) · Est. Sergej Sazonov (autunno 1910) · San Pietroburgo · RUS_EMP_1896.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isSpb ? 'San Pietroburgo (Capitale Impero Russo — 1910)' : res.name,
      adminEntity: 'Impero Russo — Nicola II / Pëtr Stolypin / Sazonov (RUS_EMP_1896)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. PERSIA (REGGENZA NASER AL-MOLK · PRESENZA RUSSA TABRIZ/AZERBAIGIAN · NO CRISI SHUSTER!) ──
  if (fid.startsWith('IRN_')) {
    const isNorthRus = fid === 'IRN_EAZ' || fid === 'IRN_WAZ';
    const note = isNorthRus
      ? '31 Dicembre 1910: Persia nord-occidentale (Tabriz / Azerbaigian) con guarnigioni russe presenti dal 1909 (co-flag RUS_EMP · NO Crisi di Shuster fino a fine 1911!).'
      : '31 Dicembre 1910: Impero di Persia — Ahmad Shah Qajar minorenne sotto reggenza di Abolqasem Naser al-Molk (eletto set 1910 · II Majlis ancora in carica!).';
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: isNorthRus ? 'Persia Qajar — Guarnigioni Russe Tabriz/Azerbaigian (Co-flag RUS_EMP)' : 'Impero di Persia — Reggenza Naser al-Molk', note, historicalContext: note };
  }

  // ── 7. IMPERO OTTOMANO (MEDIO ORIENTE, AL-HASA, YEMEN PRE-DAAN), CIPRO & ARABIA ──
  if (fid.startsWith('CY_')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Cipro (Sovranità Ottomana de iure · Co-flag TUR)' };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Doha / Qatar (Pre-Convenzione 1913 · Co-flag UK)' };
  }
  if (OTTOMAN_MID_EAST_DIC1910_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isYem = fid === 'HB_YEMEN' || fid.startsWith('YE');
    const note = isYem
      ? '31 Dicembre 1910 (anti-anacronismo!): Yemen ottomano in conflitto con l’Imam Yahya — NESSUN Trattato di Daan (firmato solo nell’ottobre 1911!).'
      : '31 Dicembre 1910: Impero Ottomano — Sultano Mehmed V · Gran Visir İbrahim Hakkı Pascià (da gen 1910).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isYem ? 'Impero Ottomano — Vilayet dello Yemen (Pre-Trattato di Daan Ott 1911)' : 'Impero Ottomano — İbrahim Hakkı Pascià', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1910, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Mehmed V / İbrahim Hakkı Pascià' };
  }

  // ── 8. MAROCCO (PRE-FÈS & PRE-AGADIR! · PRESIDI FRA SOLO CHAOUIA/OUJDA · MAR_1666) ──
  if (fid === 'TANGER' || fid === 'ES_RIF' || fid === 'HB_MOROCCO' || /^MA\d+$/.test(fid)) {
    const isFra = fid === 'MA02' || fid === 'MA06'; // SOLO Oujda (MA02) & Chaouia/Casablanca (MA06) — NO Fès (mag 1911), NO Rabat!
    const isSpr = fid === 'ES_RIF';
    const note = isFra
      ? '31 Dicembre 1910: Sultanato del Marocco ancora formalmente indipendente (Abd al-Hafid · MAR_1666) con presidio militare francese temporaneo limitato a Casablanca/Chaouia e Oujda (co-flag FRA · NO occupazione di Fès fino a mag 1911, NO Agadir!).'
      : isSpr
        ? '31 Dicembre 1910: Sultanato del Marocco — presenza spagnola limitata a Ceuta/Melilla e Rif orientale (co-flag SPR · NO occupazione di Larache/Alcazarquivir fino al giu 1911!).'
        : '31 Dicembre 1910: Sultanato Alawide del Marocco formalmente indipendente (Abd al-Hafid · MAR_1666 senza stella verde · NO Fès, NO Agadir!).';
    return { ...res, o: 'MAR', fac: 'Neutrale', adminEntity: isFra ? 'Sultanato del Marocco — Presidio FRA Chaouia/Oujda (Co-flag FRA)' : isSpr ? 'Sultanato del Marocco — Presidio SPR Ceuta/Melilla/Rif Or. (Co-flag SPR)' : 'Sultanato del Marocco — Abd al-Hafid (MAR_1666)', note, historicalContext: note };
  }

  // ── 9. AFRICA EQUATORIALE FRANCESE (AEF 15 GEN 1910), UNIONE SUDAFRICANA (31 MAG 1910), NIGERIA DIVISA & COLONIE TEDESCHE ──
  if (AEF_DIC1910_FIDS.has(fid)) {
    const isChad = fid === 'AEF_TD';
    const note = isChad
      ? '31 Dicembre 1910: Africa Equatoriale Francese (AEF, istituita il 15 gennaio 1910 · capitale Brazzaville) — Territorio del Ciad (combattimenti coloniali nel Wadai / Battaglia di Doroté, nov 1910 · NESSUN Neukamerun ceduto alla Germania!).'
      : '31 Dicembre 1910: Africa Equatoriale Francese (AEF, riorganizzata con decreto del 15 gennaio 1910 dall’ex Congo Francese · capitale Brazzaville · NESSUN Neukamerun ceduto alla Germania!).';
    return { ...res, o: 'F_AEF', fac: 'Alleati', adminEntity: 'Africa Equatoriale Francese (AEF · 15 Gen 1910 · Brazzaville)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1910: Walvis Bay — exclave portuale della Provincia del Capo, confluita il 31 maggio 1910 nella neonata Unione Sudafricana (PM Louis Botha · SAF_1910), incuneata sulla costa dell'Africa del Sud-Ovest Tedesca.";
    return {
      ...res,
      o: 'SAF',
      fac: 'Alleati',
      name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)',
      adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay (SAF_1910)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SAF' || fid === 'HIST_XX_SOUTH_AFRICA' || (res.o === 'SAF' && fid !== 'SAF_SWA')) {
    const note = '31 Dicembre 1910: Unione Sudafricana (Union of South Africa) — fondata il 31 maggio 1910 fondendo Colonia del Capo, Natal, Transvaal e Orange River Colony in un unico Dominion britannico (PM Louis Botha · capitali Pretoria/Città del Capo/Bloemfontein · SAF_1910).';
    return { ...res, o: 'SAF', fac: 'Alleati', adminEntity: 'Unione Sudafricana — Fondata 31 Mag 1910 (PM Louis Botha · SAF_1910)', note, historicalContext: note };
  }
  if (NGA_NORTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Protettorato della Nigeria Settentrionale (UK · NGA_NORTH_1900)' };
  }
  if (NGA_SOUTH_1913_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Nigeria Meridionale (UK · NGA_SOUTH_1900)' };
  }
  if (fid === 'HIST_XX_TOGO') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Togoland (GER_1871)' };
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = '31 Dicembre 1910 (anti-anacronismo!): Kamerun tedesco nei confini originali pre-1911 — NESSUN accordo sul Neukamerun (firmato solo il 4 nov 1911)!';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Senza Neukamerun · GER_1871)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = "31 Dicembre 1910: Africa del Sud-Ovest Tedesca (Deutsch-Südwestafrika · capitale Windhoek · Governatore Theodor Seitz, insediato nel 1910) — colonia dell'Impero Tedesco (Guglielmo II · GER_1871), inclusa la striscia del Caprivi; solo l'enclave costiera di Walvis Bay appartiene all'Unione Sudafricana.";
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Africa del Sud-Ovest Tedesca (Windhoek — Integra)',
      adminEntity: 'Impero Tedesco — Deutsch-Südwestafrika (GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' || fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Ostafrika (GER_1871)' };
  }
  if (GERMAN_NEW_GUINEA_DIC1910_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Neuguinea (Rabaul · GER_1871)' };
  }
  if (AUS_PAPUA_DIC1910_FIDS.has(fid)) {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Territorio di Papua (PM Andrew Fisher · Capitale Melbourne)" };
  }
  if (fid === 'NR_NAURU') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Nauru (GER_1871)' };
  if (fid === 'HIST_XX_SAMOA') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Deutsch-Samoa (GER_1871)' };
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Micronesia / Südsee (GER_1871)' };
  }

  // ── 10. EGITTO (EGY_1882 · GORST!) & LIBIA 100% OTTOMANA (TUTTE LE 22 PROVINCE TUR!) ──
  if (fid.startsWith('EG')) {
    const note = "31 Dicembre 1910: Chedivato d'Egitto — sovranità nominale ottomana de iure / occupazione britannica de facto (Chedivè Abbas II Hilmi · Console Gen. UK Sir Eldon Gorst · EGY_1882 · Co-flag UK).";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Chedivato d'Egitto — Occupazione UK de facto (Sir Eldon Gorst · EGY_1882)", note, historicalContext: note };
  }
  if (LIBYA_ALL_TUR_DIC1910.has(fid)) {
    const isIntCyr = fid === 'LYKF' || fid === 'LYWA' || fid === 'LYJA' || fid === 'LYMJ';
    const note = '31 Dicembre 1910 (anti-anacronismo critico!): Libia (Vilayet di Tripolitania, Sangiaccato di Bengasi e Fezzan) interamente parte dell’Impero Ottomano — NESSUNA Guerra Italo-Turca fino al 29 settembre 1911!';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: isIntCyr
        ? 'Impero Ottomano — Cirenaica Interna (Influenza Senussita · Co-flag SENUSSI)'
        : 'Impero Ottomano — Vilayet di Tripolitania & Bengasi (Pre-Set 1911!)',
      note,
      historicalContext: note,
    };
  }

  // ── 11. COREA (CHŌSEN — ANNESSA AL GIAPPONE 29 AGO 1910!), GIAPPONE, INDIA BRITANNICA & AUSTRALIA ──
  if (feature?.properties?.REGION_KIND === 'KOREA_PROVINCE' || fid.startsWith('KR') || fid.startsWith('KP')) {
    const note = '31 Dicembre 1910: Chōsen (Corea) — l’Impero di Corea è stato ufficialmente estinto e annesso all’Impero del Giappone con il Trattato del 22/29 agosto 1910 (deposto Sunjong · 1° Governatore generale Terauchi Masatake · bandiera del Giappone!).';
    return {
      ...res,
      o: 'JAP',
      fac: 'Alleati',
      adminEntity: 'Impero del Giappone — Chōsen / Corea (Annessa 29 Ago 1910 · Terauchi Masatake)',
      note,
      historicalContext: note,
    };
  }
  if (res.o === 'JAP') {
    const note = '31 Dicembre 1910: Impero del Giappone — Imperatore Meiji · PM Katsura Tarō (pre-Saionji ago 1911!) · Corea appena annessa come Chōsen (29 ago 1910).';
    return { ...res, o: 'JAP', fac: 'Alleati', adminEntity: 'Impero del Giappone — Meiji / Katsura Tarō (Alleanza Anglo-Giapponese)', note, historicalContext: note };
  }
  if (res.o === 'RAJ') {
    const note = '31 Dicembre 1910 (anti-anacronismo!): India Britannica — Viceré Lord Hardinge (da nov 1910); Bengala ANCORA diviso (partizione 1905) e capitale a Calcutta (NO Durbar di Delhi fino al 12 dic 1911!).';
    return { ...res, o: 'RAJ', fac: 'Alleati', adminEntity: 'Impero Indiano (British Raj · Lord Hardinge · Capitale Calcutta · Bengala Diviso)', note, historicalContext: note };
  }
  if (res.o === 'AST') {
    const note = "31 Dicembre 1910 (anti-anacronismo!): Commonwealth dell'Australia — PM laburista Andrew Fisher (da apr 1910), capitale provvisoria Melbourne; l'Australian Federal Capital Territory (Yass–Canberra) NON è ancora stato trasferito dal NSW (cessione effettiva domani, 1° gennaio 1911!).";
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth dell'Australia — Andrew Fisher (Melbourne · Pre-FCT 1° Gen 1911!)", note, historicalContext: note };
  }
  if (res.o === 'CAN') {
    const note = '31 Dicembre 1910 (anti-anacronismo!): Dominion del Canada — PM liberale Sir Wilfrid Laurier ANCORA in carica (Robert Borden vincerà solo nel set 1911! · CAN_1868).';
    return { ...res, o: 'CAN', fac: 'Alleati', adminEntity: 'Dominion del Canada — PM Sir Wilfrid Laurier (CAN_1868)', note, historicalContext: note };
  }

  // ── 12. AMERICHE (USA 46★ — NM/AZ TERRITORI!, PORFIRIO DÍAZ!, ESTRADA NIC!) & RESTO DEL MONDO ──
  if (fid === 'US_NM' || fid === 'US_AZ') {
    const label = fid === 'US_NM'
      ? 'Territorio del Nuovo Messico (Enabling Act 20 Giu 1910 — Pre-Stato 1912!)'
      : "Territorio dell'Arizona (Enabling Act 20 Giu 1910 — Pre-Stato 1912!)";
    const note = `31 Dicembre 1910 (anti-anacronismo!): ${label} — USA ancora a 46 Stati (bandiera USA_46)!`;
    return { ...res, o: 'USA', fac: 'Neutrale', name: label, adminEntity: "Stati Uniti d'America — Territorio (46★)", note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = "31 Dicembre 1910: Stati Uniti — 46 Stati / 46★ (USA_46 · Enabling Act 20 giu 1910 per NM/AZ ancora Territori!) · Pres. William Howard Taft.";
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: "Stati Uniti d'America — Pres. William Howard Taft (46★)", note, historicalContext: note };
  }
  if (fid === 'MX_VER' || res.o === 'MEX') {
    const note = '31 Dicembre 1910 (anti-anacronismo critico!): Messico — scoppiata il 20 novembre la Rivoluzione Messicana (Plan de San Luis Potosí di Madero; rivolte nel Chihuahua di Orozco e Pancho Villa), MA Porfirio Díaz è ANCORA Presidente in carica (si dimetterà solo il 25 maggio 1911!).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani — Porfirio Díaz Ancora Presidente (Rivoluzione 20 Nov 1910 · MEX_1893)', note, historicalContext: note };
  }
  if (res.o === 'NIC' || fid === 'HIST_XX_NICARAGUA') {
    const note = '31 Dicembre 1910: Repubblica del Nicaragua — Gen. Juan José Estrada al potere con i Patti Dawson (ott 1910 · NESSUN presidio stabile di Marines USA fino al 1912!).';
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua — Gen. Juan José Estrada (Pre-Marines 1912!)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi' };
  if (fid === 'HIST_XX_SIERRA_LEONE') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK)' };
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (José Miguel Gómez · Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Canale in Costruzione)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Pienamente Sovrana)' };
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Ramón Cáceres · Pienamente Sovrana)' };
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1910: Regno del Siam — muore Re Chulalongkorn (Rama V, 23 ott), sale al trono Re Vajiravudh (Rama VI · Elefante Bianco SIA_1855).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam — Re Rama VI (dal 23 Ott 1910 · SIA_1855)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Arthur Barclay · Neutrale)' };
  if (res.o === 'BRA') {
    const note = '31 Dicembre 1910: Stati Uniti del Brasile — Pres. Hermes da Fonseca (15 nov), Revolta da Chibata repressa a Rio (nov), rettifica Laguna Mirim con l’Uruguay.';
    return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile — Hermes da Fonseca (15 Nov 1910)', note, historicalContext: note };
  }
  if (res.o === 'ARG') {
    const note = '31 Dicembre 1910: Repubblica Argentina — Pres. Roque Sáenz Peña (insediato il 12 ottobre 1910 · Centenario di Maggio).';
    return { ...res, o: 'ARG', fac: 'Neutrale', adminEntity: 'Repubblica Argentina — Roque Sáenz Peña (12 Ott 1910)', note, historicalContext: note };
  }
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Eliodoro Villazón)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Manuel Estrada Cabrera)' };
  if (res.o === 'SPR') {
    const note = '31 Dicembre 1910: Regno di Spagna — Re Alfonso XIII · PM José Canalejas (da feb 1910 · Ley del Candado a dic 1910).';
    return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Alfonso XIII / José Canalejas (SPR_1785)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Triplice Alleanza (GER_1871)' };
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    const note = "31 Dicembre 1910: Regno Unito — Re Giorgio V (salito al trono il 6 mag 1910 dopo Edoardo VII) · PM H. H. Asquith (People's Budget apr · NO Parliament Act fino ad ago 1911!).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Re Giorgio V / Asquith · Pre-Parliament Act 1911)', note, historicalContext: note };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Africa Orientale Britannica / Jubaland' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio Ribelle)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana de facto' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Edward Morris · NFLD_1904)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Esterna all’Unione Sudafricana)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Re Prithvi Bir Bikram Shah · PM Chandra Shumsher)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Somalia Italiana (Luigi Luzzatti)' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Colonia Eritrea (Luigi Luzzatti)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note = "31 Dicembre 1910: Impero d'Etiopia — Menelik II gravemente malato; reggenza affidata a Ras Tessema Nadew dopo l'emarginazione dell'imperatrice Taytu (mar 1910); erede Lij Iyasu.";
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Menelik II Malato · Regg. Ras Tessema Nadew)", note, historicalContext: note };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = "31 Dicembre 1910 (anti-anacronismo!): Regno d'Italia — Re Vittorio Emanuele III · PM Luigi Luzzatti (dal 31 mar 1910 · Giolitti IV solo 30 mar 1911!) · Esteri Antonino di San Giuliano · Pace (NO Guerra Italo-Turca!).";
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: "Regno d'Italia — Triplice Alleanza (Luigi Luzzatti / San Giuliano)", note: itaNote, historicalContext: itaNote };
  }
  if (res.o === 'FRA') {
    const fraNote = '31 Dicembre 1910: Terza Repubblica Francese — Pres. Armand Fallières · PM Aristide Briand (pre-Caillaux giu 1911!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Fallières / Aristide Briand', note: fraNote, historicalContext: fraNote };
  }
  if (res.o === 'UK') {
    const ukNote = "31 Dicembre 1910: Impero Britannico — Re Giorgio V (salito al trono il 6 mag 1910 dopo Edoardo VII) · PM H. H. Asquith (People's Budget apr · NO Parliament Act ago 1911!).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Re Giorgio V / H. H. Asquith', note: ukNote, historicalContext: ukNote };
  }
  return res;
}
