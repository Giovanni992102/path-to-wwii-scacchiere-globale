/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1914 (Step 113, nuova prima tappa cronologica assoluta, 114 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1914Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Italia, Bulgaria, Romania, Grecia, Portogallo, USA, Spagna, Cina (5 colori), Siam, Brasile, Haiti e DOM TUTTI Neutrali!
 * - Fronte Occidentale: Marna (5–12 set), Corsa al Mare, Anversa (9–10 ott), 1ª Ypres (NO gas cloro 1915!) — Belgio salvo Yser/Ypres & NE FRA GER.
 * - Fronte Orientale:
 *   - GER: frontiera + Polonia occidentale (Łódź 6 dic, Kalisz, Częstochowa, Płock, Kielce).
 *   - RUS_EMP: Liepāja (LV003 ancora RUS!), Varsavia, Lublino, Lituania, Curlandia, Galizia orientale & Lwów (3 set),
 *     Bucovina (RO215, Chernivtsi) & Galizia centro-occidentale (Tarnów, Gorlice, Krosno, Rzeszów, Tarnobrzeg)!
 *   - AHE: cintura di Cracovia (Limanowa–Łapanów) + FORTEZZA DI PRZEMYŚL (PL822) circondata ma ANCORA asburgica fino al 22 mar 1915!
 * - Balcani: Serbia (Kolubara / Belgrado 15 dic!) & Montenegro 100% LIBERI! Albania frammentata (Valona/Saseno ITA neutrale, Epiro Nord GRE neutrale).
 * - Impero Ottomano: Sarıkamış in corso (22 dic+); Van (TRB21) ANCORA TUR! Gallipoli (TR222) NO co-flag UK!
 *   Cipro annessa UK (5 nov, pre-Colonia 1925); SOLO Basra/Qurna (IQBA) UK — Amara/Kut/Baghdad TUR!
 * - Africa: Togoland caduto (26–27 ago); Douala UK vs Yaoundé & Garoua GER; SWA (Windhoek) ANCORA GER (co-flag SAF per Lüderitzbucht!);
 *   intera AOT (Tanga 3–5 nov) GER! Egitto Protettorato UK (18 dic, Hussein Kamel 19 dic, EGMT EGY);
 *   Libia: evacuazione Fezzan (SENUSSI 10 prov.) vs costa e Tripolitania sett. (ITA neutrale, pre-Qasr Bu Hadi!).
 * - Asia/Pacifico: Qingdao (7 nov) & Micronesia JAP; Samoa NZL; Nauru/Nuova Guinea AUS/UK; SPR Neutrale (0 Comintern leak!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1914 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const BEL_YSER_ONLY_DIC1914 = new Set(['BE252', 'BE253', 'BE258']);

const GER_FRONTIER_DIC1914_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const GER_WEST_OCC_DIC1914_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', 'FRE21', 'FRF21',
  'LU000',
]);

// Polonia occidentale occupata da GER dopo Łódź (6 dic 1914, linea Bzura–Rawka).
// ESCLUDE Liepāja (LV003, cade solo 7 mag 1915!), Varsavia (PL911..913), Lublino (PL81*), Lituania (LT*), Mitau (LV009)!
const GER_EAST_DIC1914_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
]);

// Cintura di Cracovia (arresto russo a Limanowa–Łapanów dic 1914) + FORTEZZA ASSEDIATA DI PRZEMYŚL (PL822, cade 22 mar 1915!)
const AHE_GALICIA_HELD_DIC1914_FIDS = new Set([
  'PL213', 'PL214', 'PL219', 'PL21A', 'PL225',
  'PL822', // Przemyśl assediata ma ANCORA austro-ungarica!
]);

// Galizia centro-occidentale & Bucovina occupate da RUS_EMP al 31 dic 1914 (pre-Gorlice–Tarnów 2 mag 1915!)
const RUS_EMP_GALICIA_WEST_DIC1914_FIDS = new Set([
  'PL217', 'PL218', // Tarnów / Gorlice-Nowy Sącz
  'PL821', 'PL823', 'PL824', // Krosno / Rzeszów / Tarnobrzeg
  'RO215', 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', // Bucovina
]);

// Polonia del Congresso ancora russa al 31 dic 1914 (Varsavia, Lublino, Radom, Białystok, Suwałki...)
const RUS_EMP_POLAND_DIC1914_FIDS = new Set([
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Galizia asburgica occupata da RUS_EMP (ESCLUDE PL822 Przemyśl ancora AHE! · Include Lwów, Tarnopol, Galizia Est + Bucovina + Tarnów/Rzeszów)
function isRusGaliciaOccupied(fid: string): boolean {
  if (RUS_EMP_GALICIA_WEST_DIC1914_FIDS.has(fid)) return true;
  if (!fid.startsWith('PL_KRESY_UKR_')) return false;
  const m = fid.match(/^PL_KRESY_UKR_(\d+)_/);
  if (!m) return false;
  const n = Number(m[1]);
  return (n >= 50 && n <= 53) || (n >= 70 && n <= 74) || (n >= 78 && n <= 86) || (n >= 103 && n <= 132);
}

// Confine prebellico austro-ungarico (Italia neutrale al 31 dic 1914!)
const AHE_ITALY_BORDER_DIC1914_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH20_WWI_SW', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

const ALB_UNOCC_DIC1914_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_DIC1914_FIDS = new Set(['AL032', 'AL035']);
const ALB_GRE_OCC_DIC1914_FIDS = new Set(['AL033', 'AL034']);

const ROM_NEUTRAL_DIC1914_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
  'BG325', 'BG332',
]);

const BUL_THRACE_DIC1914_FIDS = new Set(['EL511', 'EL512', 'EL513']);

const BUKHARA_EMIR_DIC1914_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1914_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

// Caucaso russo al 31 dic 1914: Kars/Iğdır/Ardahan (Sarıkamış in corso!) — ESCLUDE Van (TRB21, cade solo ~19 mag 1915!)
const RUS_EMP_CAUCASUS_DIC1914_FIDS = new Set(['TRA22', 'TRA23', 'TRA24']);

// Medio Oriente ottomano: TUTTO Sinai, Palestina, Siria, Libano, Hejaz + Van (TRB21!), Amara, Nasiriyah, Kut, Baghdad, Mosul -> TUR!
const OTTOMAN_MID_EAST_DIC1914_TUR_FIDS = new Set([
  'EGSIN', 'EGSIN_EAST', 'EGJS', 'EGJS_EAST', 'EGJS_WEST_OIL',
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'TRB21', // Van ancora ottomana (cade ~19 mag 1915!)
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'IQMA', 'IQDQ', 'IQMU', 'IQWA',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const BEIYANG_DIC1914_FIDS = new Set([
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

// Libia italiana al 31 dic 1914 (PRE-Qasr Bu Hadi 29 apr 1915!):
// Fezzan evacuato + entroterra Cirenaica (10 province) = SENUSSI; costa + Tripolitania sett. (12 province) = ITA Neutrale!
const LIBYA_COAST_ITA_DIC1914 = new Set([
  'LYTB', 'LYMB', 'LYNQ', 'LYMI', 'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR',
  'LYBA', 'LYDR', 'LYBU',
]);
const LIBYA_SENUSSI_DIC1914 = new Set([
  'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU', // Fezzan evacuato fine 1914
  'LYKF', 'LYWA', 'LYJA', 'LYMJ', // Entroterra Cirenaico
]);

const POR_COLONIES_DIC1914 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyDec1914Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (MARNA, CORSA AL MARE, ANVERSA, 1ª YPRES — NO GAS CLORO!) ──
  if (fid === 'FRE12_WWI_EAST' || fid === 'FRE23_WWI_EAST' || fid === 'FRE22_WWI_NE') {
    const note = '31 Dicembre 1914: fronte stabilizzato dopo la Marna e la Corsa al Mare; Bapaume, Péronne, Noyon, Saint-Quentin e Laon occupate dalla Germania.';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Francia Occupata (OHL Falkenhayn · Co-flag FRA)', note, historicalContext: note };
  }
  if (
    fid === 'FR_HIST_POCHE_DUNKERQUE' ||
    fid === 'FRE11_WWI_WEST' ||
    fid === 'FRE21_WWI_SOUTH' ||
    fid === 'FRF12_WWI_WEST'
  ) {
    const note = '31 Dicembre 1914: settore alleato (Union Sacrée, PM René Viviani rientrato da Bordeaux a Parigi a dicembre, Gen. Joseph Joffre).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Viviani / Joffre (31 Dic 1914)', note, historicalContext: note };
  }
  if (
    fid === 'FRF23_WWI_NORTH' ||
    fid === 'FRF32_WWI_NE' ||
    fid === 'FRF31_WWI_NORTH' ||
    fid === 'BE252_WWI_EAST' ||
    fid === 'BE253_WWI_EAST'
  ) {
    const isBel = fid.startsWith('BE');
    const note = isBel
      ? '31 Dicembre 1914: Belgio occupato dopo Anversa (9–10 ott) e la 1ª Battaglia di Ypres (NO gas cloro 1915!); solo Yser/Ypres restano alleati.'
      : '31 Dicembre 1914: Francia nord-orientale occupata dall’Impero Tedesco (Lille, Cambrai, Maubeuge, Sedan, Saint-Mihiel).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: isBel
        ? 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)'
        : 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)',
      note,
      historicalContext: note,
    };
  }
  if (BEL_YSER_ONLY_DIC1914.has(fid)) {
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Saliente di Ypres / Yser (1ª Ypres)' };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_DIC1914_FIDS.has(fid) || GER_FRONTIER_DIC1914_FIDS.has(fid) || GER_EAST_DIC1914_FIDS.has(fid)) {
    const note = GER_EAST_DIC1914_FIDS.has(fid)
      ? '31 Dicembre 1914: Polonia occidentale (Łódź presa il 6 dic, Kalisz, Częstochowa, linea Bzura–Rawka) occupata dalla Germania — Varsavia e Liepāja restano RUS_EMP!'
      : '31 Dicembre 1914: Impero Tedesco — OHL Erich von Falkenhayn (dal 14 set · NO guerra sottomarina feb 1915!).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (2 Ago 1914 · Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (Co-flag FRA)'
          : 'Impero Tedesco — Falkenhayn OHL (GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (CINTURA CRACOVIA + PRZEMYŚL ASSEDIATA! · BERCHTOLD!) ──
  if (
    AHE_ITALY_BORDER_DIC1914_FIDS.has(fid) ||
    AHE_GALICIA_HELD_DIC1914_FIDS.has(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const isPrzemysl = fid === 'PL822';
    const overrideName =
      fid === 'PL822' ? 'Przemyśl (Assediata — Ancora AHE fino al 22 Mar 1915!)' :
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (AHE)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (AHE)' :
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale / Val di Ledro / Ala / Avio (AHE · Italia Neutrale)' :
      fid === 'ITH43' ? 'Gorizia & Monfalcone (AHE · Italia Neutrale)' :
      fid === 'ITH44' ? 'Trieste / Triest (AHE)' :
      fid === 'HR036' ? 'Istria / Pola (AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — AHE)' :
      res.name;
    const note = isPrzemysl
      ? '31 Dicembre 1914 (dettaglio critico!): fortezza di Przemyśl interamente circondata in Galizia occupata dai russi, ma ANCORA tenuta dall’Austria-Ungheria sotto assedio (cadrà il 22 marzo 1915!).'
      : AHE_GALICIA_HELD_DIC1914_FIDS.has(fid)
        ? '31 Dicembre 1914: Galizia occidentale difesa attorno a Cracovia dopo Limanowa–Łapanów (dic 1914).'
        : '31 Dicembre 1914: Impero Austro-Ungarico (Francesco Giuseppe I · Min. Est. Leopold Berchtold ancora in carica fino al 13 gen 1915!).';
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Francesco Giuseppe I / Berchtold (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. SERBIA & MONTENEGRO (100% LIBERI DOPO KOLUBARA & BELGRADO 15 DIC!) ──
  if (fid === 'ME000') {
    const note = '31 Dicembre 1914: Regno del Montenegro integralmente libero (Re Nicola I · guerra dal 5 ago 1914).';
    return { ...res, o: 'MNE', fac: 'Alleati', adminEntity: 'Regno del Montenegro — Re Nicola I (Alleati · MNE_1910)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK')) {
    const note = '31 Dicembre 1914: Regno di Serbia 100% LIBERO dopo le vittorie del Cer (ago) e di Kolubara e la ripresa di Belgrado (15 dic 1914)!';
    return { ...res, o: 'SER', fac: 'Alleati', adminEntity: 'Regno di Serbia — Belgrado Liberata 15 Dic (SER_1882)', note, historicalContext: note };
  }

  // ── 4. BULGARIA, ROMANIA, GRECIA (VENIZELOS!), PORTOGALLO (TUTTI NEUTRALI!) & ALBANIA ──
  if (ROM_NEUTRAL_DIC1914_FIDS.has(fid)) {
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Re Ferdinando I (Neutrale · Confini 1913)' };
  }
  if (BUL_THRACE_DIC1914_FIDS.has(fid) || (fid.startsWith('BG') && res.o === 'BUL')) {
    const note = '31 Dicembre 1914: Regno di Bulgaria neutrale entro i confini del 1913 (NO Didymoteicho, NO guerra fino al 14 ott 1915!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria (Neutrale · Confini 1913)', note, historicalContext: note };
  }
  if (ALB_UNOCC_DIC1914_FIDS.has(fid)) {
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: 'Principato d’Albania — Frammentato Post-Wied (Essad a Durazzo)' };
  }
  if (ALB_ITA_DIC1914_FIDS.has(fid)) {
    return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Regno d’Italia (Neutrale) — Presidio di Valona / Saseno (Ott–Dic 1914 · Co-flag ALB)' };
  }
  if (ALB_GRE_OCC_DIC1914_FIDS.has(fid)) {
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia (Neutrale) — Epiro del Nord Occupato (Co-flag ALB)' };
  }
  if (fid.startsWith('EL') && fid !== 'EL421' && !BUL_THRACE_DIC1914_FIDS.has(fid)) {
    const note = '31 Dicembre 1914: Regno di Grecia unificato e NEUTRALE (PM Eleftherios Venizelos ancora in carica fino a mar 1915 · NO sbarco Salonicco!).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Costantino I / Venizelos (Neutrale · GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Neutrale', name: 'Roma — Borgo / Palazzi Vaticani (Papa Benedetto XV · Questione Romana)', adminEntity: "Regno d'Italia — Neutrale (Questione Romana Aperta)" };
  }
  if (fid.startsWith('PT') || POR_COLONIES_DIC1914.has(fid)) {
    const note = fid === 'HIST_XX_ANGOLA'
      ? '31 Dicembre 1914: Portogallo formalmente neutrale (scontri di frontiera tedeschi a Naulila, dic 1914 · guerra solo 9 mar 1916!).'
      : '31 Dicembre 1914: Prima Repubblica Portoghese neutrale (guerra solo 9 mar 1916!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese (Neutrale · Pre-9 Mar 1916)', note, historicalContext: note };
  }

  // ── 5. PROTETTORATI DELL'IMPERO RUSSO IN ASIA CENTRALE ──
  if (BUKHARA_EMIR_DIC1914_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)' };
  }
  if (KHIVA_DIC1914_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)' };
  }

  // ── 6. IMPERO RUSSO (LIEPĀJA, VARSAVIA, LWÓW, BUCOVINA, TARNÓW — NO VAN, NO PRZEMYŚL!) ──
  if (
    RUS_EMP_POLAND_DIC1914_FIDS.has(fid) ||
    RUS_EMP_GALICIA_WEST_DIC1914_FIDS.has(fid) ||
    fid === 'LV003' || // Liepāja ANCORA RUS al 31 dic 1914!
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1914_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isGal = isRusGaliciaOccupied(fid);
    const isLiepaja = fid === 'LV003';
    const isSari = RUS_EMP_CAUCASUS_DIC1914_FIDS.has(fid);
    const note = isLiepaja
      ? '31 Dicembre 1914 (anti-anacronismo): porto di Liepāja / Libau ANCORA russo (cadrà ai tedeschi solo il 7 maggio 1915!).'
      : isSari
        ? '31 Dicembre 1914: battaglia di Sarıkamış (22 dic+) ancora IN CORSO; Kars, Ardahan e Batum restano russe mentre Van è ancora ottomana!'
        : isGal
          ? '31 Dicembre 1914: Galizia orientale (Lwów 3 set), Bucovina e settore fino a Tarnów occupati dall’Impero Russo (co-flag AHE · Przemyśl resta AHE assediata!).'
          : '31 Dicembre 1914: Impero Russo — Zar Nicola II, capitale Pietrogrado (31 ago), Stavka Baranoviči (Granduca Nikolaj), PM Goremykin.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      adminEntity: isGal
        ? 'Impero Russo — Galizia / Bucovina Occupate (Co-flag AHE)'
        : 'Impero Russo — Granduca Nikolaj / Goremykin (RUS_EMP_1914)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. PERSIA NEUTRALE ──
  if (fid.startsWith('IRN_')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Neutrale · Sfere R/UK)' };
  }

  // ── 8. IMPERO OTTOMANO (NO GALLIPOLI UK, VAN TUR, SOLO BASRA/QURNA UK!) & CIPRO UK (5 NOV) ──
  if (fid.startsWith('CY_')) {
    const note = '31 Dicembre 1914: Cipro formalmente ANNESSA dal Regno Unito il 5 novembre 1914 (NON ancora Colonia della Corona — solo 1925!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Cipro Annessa (5 Nov 1914 · Pre-Colonia 1925)', note, historicalContext: note };
  }
  if (fid === 'TR222') {
    const note = '31 Dicembre 1914 (anti-anacronismo): NESSUNA campagna di Gallipoli (inizia solo nell’aprile 1915!) — Çanakkale pienamente ottomana.';
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Dardanelli (Pre-Gallipoli 1915)', note, historicalContext: note };
  }
  if (OTTOMAN_MID_EAST_DIC1914_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isVan = fid === 'TRB21';
    const note = isVan
      ? '31 Dicembre 1914 (anti-anacronismo): Van è ANCORA ottomana (cadrà ai russi solo attorno al 19 maggio 1915!).'
      : '31 Dicembre 1914: Impero Ottomano (Mehmed V · Said Halim Pascià · Jihad 14 nov · NO Tehcir 1915!).';
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Mehmed V / Said Halim Pascià', note, historicalContext: note };
  }
  if (fid === 'IQBA') {
    const note = '31 Dicembre 1914: Basra (22–23 nov) e Qurna (9 dic) occupate dagli anglo-indiani (IEF D) — Amara, Kut e Baghdad restano ottomane! (co-flag TUR).';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Basra & Qurna (Unica Sacca UK in Mesopotamia · 1914)', adminEntity: 'Impero Britannico — Basra / Qurna (Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Sceiccato del Qatar (Pre-Trattato UK 3 Nov 1916)' };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1914, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Mehmed V / Said Halim Pascià (Jihad 14 Nov)' };
  }

  // ── 9. AFRICA (TOGOLAND CADUTO, DOUALA UK vs YAOUNDÉ/GAROUA GER, SWA ANCORA GER, AOT 100% GER, FEZZAN SENUSSI!) ──
  if (fid === 'HIST_XX_TOGO') {
    const note = '31 Dicembre 1914: Togoland tedesco interamente occupato da Regno Unito e Francia (resa 26–27 agosto 1914).';
    return { ...res, o: 'F_AOF', fac: 'Alleati', adminEntity: 'Togoland — Occupazione Franco-Britannica (26–27 Ago 1914)', note, historicalContext: note };
  }
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1914: Walvis Bay — exclave portuale sudafricana riconquistata dalla Union Defence Force il 25 dicembre 1914 (dopo breve incursione tedesca a settembre) e base d'imbarco per l'offensiva del Gen. Louis Botha verso Swakopmund e Windhoek.";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale SAF — Base Offensiva SWA)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay (Riconquistata 25 Dic 1914)', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = '31 Dicembre 1914 (anti-anacronismo): Africa del Sud-Ovest e Windhoek ANCORA tedesche (Windhoek cade 12 mag 1915, Khorab 9 lug 1915!). Sola Lüderitzbucht occupata da SAF a set 1914 (co-flag SAF).';
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa del Sud-Ovest Tedesca (Windhoek GER · Lüderitzbucht SAF)', adminEntity: 'Impero Tedesco — SWA (Co-flag SAF per Lüderitzbucht)', note, historicalContext: note };
  }
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS') {
    const note = '31 Dicembre 1914: entroterra del Kamerun (Yaoundé, Garoua, Mora) ancora tedesco (Douala caduta 27 set!).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Pre-Caduta Garoua/Yaoundé)', note, historicalContext: note };
  }
  if (fid === 'UK_SOUTHERN_CAMEROONS') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Douala / Costa Kamerun (27 Set 1914 · Co-flag GER)' };
  }
  if (
    fid === 'TZ_WWI_SE_LETTOW' ||
    fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
    fid === 'HIST_XX_RWANDA_BELGIUM' ||
    fid === 'HIST_XX_BURUNDI'
  ) {
    const note = '31 Dicembre 1914: intera Africa Orientale Tedesca (incl. Ruanda/Burundi) saldamente in mano tedesca dopo la vittoria di Tanga (3–5 nov 1914).';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Africa Orientale Tedesca — Interamente GER (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'EGMT') {
    const note = '31 Dicembre 1914: Matruh / Sollum sotto Sultanato d’Egitto (Protettorato UK 18 dic, Hussein Kamel 19 dic · EGY_1914).';
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Sollum / Matruh (EGY_1914)", note, historicalContext: note };
  }
  if (LIBYA_COAST_ITA_DIC1914.has(fid)) {
    const note = '31 Dicembre 1914: costa e Tripolitania settentrionale italiane (Italia NEUTRALE · NO Qasr Bu Hadi fino al 29 apr 1915!).';
    return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Libia Italiana (Italia Neutrale · Pre-Qasr Bu Hadi)', note, historicalContext: note };
  }
  if (LIBYA_SENUSSI_DIC1914.has(fid)) {
    const note = '31 Dicembre 1914: Fezzan (Murzuk, Sebha, Ghat) evacuato dai presidi italiani a fine 1914 ed entroterra cirenaico sotto controllo senussita.';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', adminEntity: 'Ordine Senussita — Fezzan Evacuato & Entroterra Cirenaico', note, historicalContext: note };
  }

  // ── 10. PACIFICO, CINA (5 COLORI, NO 21 RICHIESTE!), AMERICHE & NEUTRALI ──
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN')) {
    return { ...res, o: 'JAP', fac: 'Alleati', adminEntity: 'Impero del Giappone — Micronesia Tedesca Occupata (Set–Ott 1914)' };
  }
  if (fid === 'HIST_XX_SAMOA') {
    return { ...res, o: 'NZL', fac: 'Alleati', adminEntity: 'Nuova Zelanda — Samoa Tedesche Occupate (29–30 Ago 1914)' };
  }
  if (fid === 'NR_NAURU') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico / Australia — Nauru Occupata (Nov 1914)' };
  }
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi (Dannebrog)' };
  }
  if (fid === 'HIST_XX_SIERRA_LEONE') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK · Pre-1916)' };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = '31 Dicembre 1914: Stati Uniti neutrali (4 ago · Canale di Panama aperto 15 ago · Veracruz evacuata 23 nov · 48★).';
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Stati Uniti d’America (Neutrale · Wilson / W. J. Bryan · 48★)', note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Neutrale · Canale Aperto 15 Ago 1914)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') {
    const note = '31 Dicembre 1914: Repubblica di Haiti pienamente sovrana (NO occupazione USA fino al 28 lug 1915!).';
    return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Sovrana · Pre-28 Lug 1915)', note, historicalContext: note };
  }
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Sovrana)' };
  }
  if (fid === 'HIST_XX_MONGOLIA') {
    const note = '31 Dicembre 1914: Mongolia Esterna autonoma de facto sotto il Bogd Khan (Trattato di Kjachta solo il 7 giu 1915!).';
    return { ...res, o: 'MON', fac: 'Neutrale', adminEntity: 'Bogd Khanato di Mongolia (Pre-Kjachta · MON_1911)', note, historicalContext: note };
  }
  if (BEIYANG_DIC1914_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '31 Dicembre 1914: Cina neutrale (5 colori); Qingdao e ferrovia fino a Jinan occupate dal Giappone (7 nov 1914 · NO Ventuno Richieste!).'
      : '31 Dicembre 1914: Repubblica di Cina neutrale (Pres. Yuan Shikai · 5 colori BEIYANG_1912 · NO Ventuno Richieste fino al 18 gen 1915!).';
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Yuan Shikai Pres. (5 Colori BEIYANG_1912)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Neutrale · 5 Colori)' };
  }
  if (res.o === 'SIA' || fid.startsWith('TH')) return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Neutrale · Elefante Bianco SIA_1916)' };
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Neutrale)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Neutrale)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Neutrale)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Re Alfonso XIII · Neutrale nella WWI)' };
  if (res.o === 'MEX') {
    const note = '31 Dicembre 1914: caduta di Huerta (lug), evacuazione USA di Veracruz (23 nov) e guerra civile tra Carranza e Villa/Zapata (MEX_1893).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Guerra Civile · MEX_1893)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Falkenhayn OHL · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Pre-1916)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato UK (Hussein Kamel · EGY_1914)" };
  }
  if (fid === 'ES_RIF') return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco' };
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Africa Orientale Britannica / Jubaland (Pre-Kenya 1920)" };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Isole Italiane dell'Egeo (Italia Neutrale)" };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Somalia Italiana (Italia Neutrale)' };
  if (fid === 'HIST_XX_ERITREA') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Colonia Eritrea (Italia Neutrale)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Lij Iyasu · Neutrale)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = '31 Dicembre 1914: Regno d’Italia NEUTRALE (dichiarazione del 2 ago 1914 · PM Salandra, Est. Sidney Sonnino dal 5 nov · NO Patto di Londra fino al 26 apr 1915!).';
    return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Regno d'Italia — Neutrale (Salandra / Sonnino)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
