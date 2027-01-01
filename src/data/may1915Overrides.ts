/**
 * Override Geopolitici e ADM1 — Scenario 31 Maggio 1915 (Step 112, nuova prima tappa cronologica assoluta, 113 fasi).
 *
 * Architettura anti-leak:
 * - applyMay1915Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Fronte Occidentale: 2ª Ypres (gas al cloro) & 2ª Artois — Belgio occupato salvo Yser; NE FRA GER.
 * - Fronte Italiano (primi 8 giorni di guerra, 24–31 mag 1915): ITA in guerra con la SOLA Austria-Ungheria
 *   (ANCORA in pace con TUR fino al 21 ago e GER fino al 28 ago 1916!). Gorizia & Monfalcone (ITH43) ancora AHE!
 * - Fronte Orientale (svolta Gorlice–Tarnów 2 mag, PRE-Grande Ritirata!):
 *   - GER: frontiera + Polonia occidentale (Łódź/Kalisz/Konin/Częstochowa/Sosnowiec/Płock/Kielce) + Liepāja (LV003, 7 mag).
 *   - AHE: Galizia occidentale (Kraków/Tarnów/Gorlice/Rzeszów/Krosno) + Bucovina (RO215, Chernivtsi).
 *   - RUS_EMP: ancora Varsavia, Lublino, Vilnius, Kaunas, Mitau (LV009), Brest-Litovsk, Przemyśl (PL822, cade 3 giu!),
 *     Lwów (22 giu!) e tutta la Galizia orientale! (co-flag AHE su Galizia asburgica occupata!).
 * - Balcani: Serbia (SER) & Montenegro (MNE) 100% LIBERI e intatti! BUL/ROM/GRE/POR TUTTI Neutrali!
 * - Impero Ottomano: Gallipoli (TR222) Capo Helles & Anzac Cove (NO Suvla!) co-flag UK; Van (TRB21) RUS_EMP;
 *   SOLO Basra (IQBA) UK — Amara (cade 3 giu!), Nasiriyah, Kut e Baghdad TUTTE ottomane! Sinai & Hejaz interamente TUR!
 * - Africa: Windhoek presa SAF (12 mag · Khorab solo 9 lug · co-flag GER); Garoua (UK_NORTHERN_CAMEROONS), Yaoundé (AEF_CM)
 *   e intera AOT (incl. Ruanda/Burundi) ancora GER! EGMT (Sollum) ancora EGY! Libia: Misurata (LYMI) ancora ITA temporaneamente.
 * - Asia & Americhe: Repubblica di Cina (BEIYANG_1912 5 colori, NO Impero di Cina!) Ventuno Richieste 25 mag;
 *   Mongolia pre-Kjachta; Haiti e DOM pienamente indipendenti; SPR Neutrale (0 Comintern leak!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_MAG_1915 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const BEL_YSER_ONLY_MAG1915 = new Set(['BE252', 'BE253', 'BE258']);

const GER_FRONTIER_MAG1915_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const GER_WEST_OCC_MAG1915_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', 'FRE21', 'FRF21',
  'LU000',
]);

// Polonia occidentale occupata da GER già da fine 1914 + Liepāja (LV003, 7 mag 1915)!
// ESCLUDE Varsavia (PL911..913), Lublino (PL81*), Radom/Siedlce/Białystok/Suwałki, Lituania (LT*), Mitau (LV009)!
const GER_EAST_MAG1915_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL923', 'PL721',
  'LV003', // Liepāja / Kurzeme (7 mag 1915!)
]);

// Galizia occidentale (Gorlice–Tarnów 2 mag 1915) + Bucovina riprese da AHE
// ESCLUDE Przemyśl (PL822, cade solo il 3 giu 1915!) e Lwów / tutta la Galizia orientale!
const AHE_GALICIA_WEST_MAG1915_FIDS = new Set([
  'PL213', 'PL214', 'PL217', 'PL218', 'PL219', 'PL21A', 'PL225',
  'PL821', 'PL823', 'PL824',
  'RO215', 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', // Bucovina
]);

// Polonia del Congresso ancora russa al 31 mag 1915 (Varsavia, Lublino, Radom, Białystok, Suwałki...)
const RUS_EMP_POLAND_MAG1915_FIDS = new Set([
  'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL924', 'PL925', 'PL926',
  'PL841', 'PL842', 'PL843', 'PL811', 'PL812', 'PL814', 'PL815', 'PL722',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Galizia asburgica occupata da RUS_EMP (Przemyśl PL822 + Lwów & tutta la Galizia orientale!) — co-flag AHE
function isRusGaliciaOccupied(fid: string): boolean {
  if (fid === 'PL822') return true;
  if (!fid.startsWith('PL_KRESY_UKR_')) return false;
  const m = fid.match(/^PL_KRESY_UKR_(\d+)_/);
  if (!m) return false;
  const n = Number(m[1]);
  return (n >= 50 && n <= 53) || (n >= 70 && n <= 74) || (n >= 78 && n <= 86) || (n >= 103 && n <= 132);
}

// Fronte italiano primi 8 giorni (24–31 mag): Gorizia & Monfalcone (ITH43) ANCORA AHE!
const AHE_ITALY_BORDER_MAG1915_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

const ALB_UNOCC_MAG1915_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_MAG1915_FIDS = new Set(['AL032', 'AL035']);
const ALB_GRE_OCC_MAG1915_FIDS = new Set(['AL033', 'AL034']);

const ROM_NEUTRAL_MAG1915_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
  'BG325', 'BG332',
]);

const BUL_THRACE_MAG1915_FIDS = new Set(['EL511', 'EL512', 'EL513']);

const BUKHARA_EMIR_MAG1915_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_MAG1915_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

const RUS_EMP_CAUCASUS_MAG1915_FIDS = new Set(['TRA22', 'TRA23', 'TRA24', 'TRB21']);

// Medio Oriente ottomano: TUTTO Sinai, Palestina, Siria, Libano, Hejaz + Amara (IQMA!), Nasiriyah (IQDQ!), Samawah, Kut, Baghdad, Mosul -> TUR!
const OTTOMAN_MID_EAST_MAG1915_TUR_FIDS = new Set([
  'EGSIN', 'EGSIN_EAST', 'EGJS', 'EGJS_EAST', 'EGJS_WEST_OIL',
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'IQMA', 'IQDQ', 'IQMU', 'IQWA', // Amara cade 3 giu 1915!
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const BEIYANG_MAG1915_FIDS = new Set([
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

// Libia italiana post-Qasr Bu Hadi (29 apr 1915): Misurata (LYMI) temporaneamente tenuta fino all'estate 1915!
const LIBYA_COAST_ITA_MAG1915 = new Set(['LYTB', 'LYMB', 'LYNQ', 'LYMI', 'LYBA', 'LYDR', 'LYBU']);
const LIBYA_SENUSSI_MAG1915 = new Set([
  'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYSR', 'LYMJ', 'LYJA',
  'LYWA', 'LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU',
]);

const POR_COLONIES_MAG1915 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyMay1915Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (2ª YPRES GAS CLORO & 2ª ARTOIS) ──
  if (fid === 'FRE12_WWI_EAST' || fid === 'FRE23_WWI_EAST' || fid === 'FRE22_WWI_NE') {
    const note = '31 Maggio 1915: 2ª Battaglia dell’Artois in corso (Carency / Notre-Dame-de-Lorette); alture di Vimy, Bapaume, Péronne e Noyon tedesche.';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Francia Occupata (OHL Falkenhayn · Co-flag FRA)', note, historicalContext: note };
  }
  if (
    fid === 'FR_HIST_POCHE_DUNKERQUE' ||
    fid === 'FRE11_WWI_WEST' ||
    fid === 'FRE21_WWI_SOUTH' ||
    fid === 'FRF12_WWI_WEST'
  ) {
    const note = '31 Maggio 1915: settore alleato (PM René Viviani, Gen. Joseph Joffre · NO Briand fino al 29 ott!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Viviani / Joffre (31 Mag 1915)', note, historicalContext: note };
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
      ? '31 Maggio 1915: appena conclusa la 2ª Battaglia di Ypres (22 apr–25 mag, gas asfissiante al cloro); Belgio occupato salvo angolo Yser/Ypres.'
      : '31 Maggio 1915: Francia nord-orientale occupata dall’Impero Tedesco (in pace con l’Italia!).';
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
  if (BEL_YSER_ONLY_MAG1915.has(fid)) {
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Saliente di Ypres / Yser' };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_MAG1915_FIDS.has(fid) || GER_FRONTIER_MAG1915_FIDS.has(fid) || GER_EAST_MAG1915_FIDS.has(fid)) {
    const note = fid === 'LV003'
      ? '31 Maggio 1915: porto di Liepāja / Libau (Curlandia) preso dai tedeschi il 7 maggio 1915 — Mitau e Riga restano ancora russe!'
      : GER_EAST_MAG1915_FIDS.has(fid)
        ? '31 Maggio 1915: margine occidentale della Polonia russa occupato dalla Germania da fine 1914 (Varsavia e Lublino restano russe!).'
        : res.note;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (Co-flag FRA)'
          : 'Impero Tedesco — Falkenhayn OHL (In Pace con ITA! · GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }

  // ── 2. IMPERO AUSTRO-UNGARICO (GORIZIA/MONFALCONE AHE, GORLICE–TARNÓW, BUCOVINA — NO PRZEMYŚL/LWÓW!) ──
  if (
    AHE_ITALY_BORDER_MAG1915_FIDS.has(fid) ||
    AHE_GALICIA_WEST_MAG1915_FIDS.has(fid) ||
    fid.startsWith('AT') || fid.startsWith('HU') || fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') || fid.startsWith('HR') || fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') || fid.startsWith('RO12') || fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const isGorizia = fid === 'ITH43';
    const isGorlice = AHE_GALICIA_WEST_MAG1915_FIDS.has(fid);
    const overrideName =
      fid === 'ITH43' ? 'Gorizia & Monfalcone (Ancora AHE — Pre-9 Giu 1915!)' :
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (AHE)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (AHE)' :
      fid === 'ITH44' ? 'Trieste / Triest (AHE)' :
      fid === 'HR036' ? 'Istria / Pola (AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — AHE)' :
      res.name;
    const note = isGorizia
      ? '31 Maggio 1915 (anti-anacronismo): Monfalcone (~9 giu 1915) e Gorizia (ago 1916) sono ANCORA austro-ungariche! Nessuna 1ª Battaglia dell’Isonzo fino al 23 giu.'
      : isGorlice
        ? '31 Maggio 1915 (Gorlice–Tarnów 2 mag): avanzata austro-tedesca fino a Tarnów, Gorlice, Rzeszów e Jarosław — Przemyśl (3 giu!) e Lwów (22 giu!) ancora RUS_EMP!'
        : '31 Maggio 1915: Impero Austro-Ungarico (Francesco Giuseppe I / Min. Est. István Burián dal 13 gen).';
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Francesco Giuseppe I / Burián (AHE_1869)', note, historicalContext: note };
  }

  // ── 3. SERBIA & MONTENEGRO (100% LIBERI E INTATTI!) ──
  if (fid === 'ME000') {
    const note = '31 Maggio 1915: Regno del Montenegro integralmente libero e intatto (Re Nicola I · Cettigne).';
    return { ...res, o: 'MNE', fac: 'Alleati', adminEntity: 'Regno del Montenegro — Re Nicola I (Alleati · MNE_1910)', note, historicalContext: note };
  }
  if (fid === 'RS110' || fid.startsWith('RS21') || fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK')) {
    const note = '31 Maggio 1915 (anti-anacronismo): Regno di Serbia 100% LIBERO e intatto dopo aver respinto le invasioni austro-ungariche del 1914 (invasione congiunta solo ott 1915!).';
    return { ...res, o: 'SER', fac: 'Alleati', adminEntity: 'Regno di Serbia — Belgrado / Niš Libere (SER_1882)', note, historicalContext: note };
  }

  // ── 4. BULGARIA, ROMANIA, GRECIA (TUTTE NEUTRALI!) & ALBANIA ──
  if (ROM_NEUTRAL_MAG1915_FIDS.has(fid)) {
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania (Neutrale · Confini 1913)' };
  }
  if (BUL_THRACE_MAG1915_FIDS.has(fid) || (fid.startsWith('BG') && res.o === 'BUL')) {
    const note = '31 Maggio 1915 (anti-anacronismo): Regno di Bulgaria ANCORA NEUTRALE (NO cessione Didymoteicho fino al 6 set, NO guerra fino al 14 ott 1915!).';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria (Neutrale · Pre-14 Ott 1915)', note, historicalContext: note };
  }
  if (ALB_UNOCC_MAG1915_FIDS.has(fid)) {
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: 'Principato d’Albania — Essad Pascià / Insorti' };
  }
  if (ALB_ITA_MAG1915_FIDS.has(fid)) {
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Presidio Militare di Valona (Co-flag ALB)' };
  }
  if (ALB_GRE_OCC_MAG1915_FIDS.has(fid)) {
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Epiro del Nord Occupato (Co-flag ALB)' };
  }
  if (fid.startsWith('EL') && fid !== 'EL421' && !BUL_THRACE_MAG1915_FIDS.has(fid)) {
    const note = '31 Maggio 1915 (anti-anacronismo): Grecia unificata e NEUTRALE (PM Dimitrios Gounaris dopo dimissioni Venizelos a mar · NO sbarco Salonicco fino a ott 1915!).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Costantino I / Gounaris (Neutrale · GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: "Regno d'Italia (Questione Romana Aperta)" };
  }
  if (fid.startsWith('PT') || POR_COLONIES_MAG1915.has(fid)) {
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese (Neutrale · Pre-9 Mar 1916)' };
  }

  // ── 5. PROTETTORATI DELL'IMPERO RUSSO IN ASIA CENTRALE ──
  if (BUKHARA_EMIR_MAG1915_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)' };
  }
  if (KHIVA_MAG1915_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)' };
  }

  // ── 6. IMPERO RUSSO (VARSAVIA, LUBLINO, LITUANIA, PRZEMYŚL, LWÓW, VAN ~19 MAG!) ──
  if (
    RUS_EMP_POLAND_MAG1915_FIDS.has(fid) ||
    fid.startsWith('LT') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' || fid === 'LV009' ||
    fid.startsWith('FI') || fid.startsWith('FIN_HIST_') || fid.startsWith('EE') ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') || fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' || fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') || fid.startsWith('PL_KRESY_UKR_') ||
    fid === 'PL822' ||
    RUS_EMP_CAUCASUS_MAG1915_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isPrzemysl = fid === 'PL822';
    const isVan = fid === 'TRB21';
    const isGal = isRusGaliciaOccupied(fid);
    const note = isPrzemysl
      ? '31 Maggio 1915 (anti-anacronismo critico!): fortezza di Przemyśl presa dai russi il 22 mar e sotto assedio austro-tedesco — ricadrà agli Imperi Centrali solo il 3 giugno 1915!'
      : isVan
        ? '31 Maggio 1915: Van occupata dall’Impero Russo attorno al 19 maggio 1915 (co-flag TUR)!'
        : isGal
          ? '31 Maggio 1915: Galizia orientale e Lwów (caduta solo il 22 giu!) ancora sotto occupazione dell’Impero Russo (co-flag AHE).'
          : RUS_EMP_POLAND_MAG1915_FIDS.has(fid)
            ? '31 Maggio 1915 (anti-anacronismo): Varsavia, Lublino e gran parte della Polonia del Congresso ancora RUS_EMP (Grande Ritirata solo giu–set 1915!).'
            : '31 Maggio 1915: Impero Russo — Zar Nicola II, Granduca Nikolaj Nikolaevič alla Stavka di Baranoviči (NO Nicola II al comando fino a set!), PM Goremykin.';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      name: isPrzemysl ? 'Przemyśl (Assediata — Ancora RUS fino al 3 Giu 1915!)' : res.name,
      adminEntity: isVan
        ? 'Impero Russo — Van Occupata (Co-flag TUR)'
        : isGal
          ? 'Impero Russo — Galizia / Przemyśl Occupate (Co-flag AHE)'
          : 'Impero Russo — Granduca Nikolaj / Goremykin (RUS_EMP_1914)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. PERSIA NEUTRALE ──
  if (fid.startsWith('IRN_')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Neutrale · Sfere R/UK)' };
  }

  // ── 8. IMPERO OTTOMANO (GALLIPOLI HELLES/ANZAC, SOLO BASRA UK, AMARA TUR!) ──
  if (fid === 'TR222') {
    const note = '31 Maggio 1915: sbarchi del 25 apr a Capo Helles e Anzac Cove (NO Suvla Bay fino ad ago 1915! · co-flag UK).';
    return { ...res, o: 'TUR', fac: 'Asse', name: 'Çanakkale / Gallipoli (Capo Helles & Anzac Cove UK/FRA!)', adminEntity: 'Impero Ottomano — Gallipoli (Capo Helles/Anzac Co-flag UK)', note, historicalContext: note };
  }
  if (OTTOMAN_MID_EAST_MAG1915_TUR_FIDS.has(fid) || fid.startsWith('SYR_') || fid.startsWith('LB') || fid.startsWith('JO')) {
    const isAmara = fid === 'IQMA';
    const note = isAmara
      ? '31 Maggio 1915 (anti-anacronismo): Amara sul Tigri è ANCORA ottomana (cadrà ai britannici solo il 3 giugno 1915!) — solo Basra/Qurna/Shaiba sono UK!'
      : '31 Maggio 1915: Impero Ottomano (Mehmed V · Said Halim Pascià · Legge Tehcir 27 mag · in pace con l’Italia fino al 21 ago!).';
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Mehmed V / Said Halim Pascià', note, historicalContext: note };
  }
  if (fid === 'IQBA') {
    const note = '31 Maggio 1915: il Regno Unito controlla SOLO Basra, Qurna e Shaiba (Amara cade il 3 giu · co-flag TUR).';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Basra / Qurna / Shaiba (Unica Sacca UK in Mesopotamia)', adminEntity: 'Impero Britannico — Basra / Qurna (Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Sceiccato del Qatar (Pre-Trattato UK 3 Nov 1916)' };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_MAG_1915, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Mehmed V / Said Halim Pascià (Legge Tehcir 27 Mag)' };
  }

  // ── 9. AFRICA (WINDHOEK SAF, GAROUA/YAOUNDÉ/AOT GER, EGMT EGY, MISURATA ITA!) ──
  if (fid === 'WALVIS_BAY') {
    const note = "31 Maggio 1915: Walvis Bay — principale scalo logistico e navale sudafricano (Provincia del Capo) a supporto della colonna settentrionale del Gen. Louis Botha appena entrata a Windhoek (12 maggio 1915).";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Base Navale Walvis Bay', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = '31 Maggio 1915: Windhoek presa dal Sudafrica il 12 mag 1915 — sacche tedesche resistono nel nord (resa finale Khorab solo il 9 lug 1915! · co-flag GER).';
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Africa del Sud-Ovest — Windhoek (SAF · Khorab 9 Lug!)', adminEntity: 'Unione Sudafricana — SWA (Resa Finale 9 Lug · Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'AEF_CM' || fid === 'UK_NORTHERN_CAMEROONS') {
    const note = fid === 'UK_NORTHERN_CAMEROONS'
      ? '31 Maggio 1915 (anti-anacronismo): Garoua nel Kamerun settentrionale è ANCORA tedesca (cadrà solo il 10 giugno 1915!).'
      : '31 Maggio 1915: entroterra del Kamerun (Yaoundé, Mora) ancora tedesco.';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Kamerun (Pre-Caduta Garoua/Yaoundé)', note, historicalContext: note };
  }
  if (fid === 'UK_SOUTHERN_CAMEROONS') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Fascia Costiera Douala / Camerun (Co-flag GER)' };
  }
  if (
    fid === 'TZ_WWI_SE_LETTOW' ||
    fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
    fid === 'HIST_XX_RWANDA_BELGIUM' ||
    fid === 'HIST_XX_BURUNDI'
  ) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Africa Orientale Tedesca — Interamente GER (GER_1871)' };
  }
  if (fid === 'EGMT') {
    const note = '31 Maggio 1915 (anti-anacronismo): Matruh / Sollum è ANCORA EGY/UK (campagna senussita solo dal nov 1915!).';
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Sollum / Matruh (Pre-Nov 1915 · EGY_1914)", note, historicalContext: note };
  }
  if (LIBYA_COAST_ITA_MAG1915.has(fid)) {
    const note = fid === 'LYMI'
      ? '31 Maggio 1915: dopo Qasr Bu Hadi (29 apr), Misurata è ancora temporaneamente tenuta dall’Italia fino all’estate 1915.'
      : '31 Maggio 1915: enclave costiera italiana in Libia dopo il ripiegamento da Qasr Bu Hadi (29 apr 1915).';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Libia Italiana — Enclave Costiera (Post-Qasr Bu Hadi)', note, historicalContext: note };
  }
  if (LIBYA_SENUSSI_MAG1915.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', adminEntity: 'Ordine Senussita — Entroterra Libico' };
  }

  // ── 10. AMERICHE, CINA (5 COLORI!), MONGOLIA PRE-KJACHTA & NEUTRALI ──
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi (Dannebrog)' };
  }
  if (fid === 'HIST_XX_SIERRA_LEONE') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK · Pre-1916)' };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Stati Uniti d’America (Neutrale · Wilson / W. J. Bryan · 48★)' };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Neutrale)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') {
    const note = '31 Maggio 1915 (anti-anacronismo): Repubblica di Haiti pienamente INDIPENDENTE (NO occupazione USA fino al 28 luglio 1915!).';
    return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti (Indipendente · Pre-28 Lug 1915)', note, historicalContext: note };
  }
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Sovrana)' };
  }
  if (fid === 'HIST_XX_MONGOLIA') {
    const note = '31 Maggio 1915: Mongolia Esterna autonoma de facto — Trattato di Kjachta non ancora firmato (7 giu 1915!).';
    return { ...res, o: 'MON', fac: 'Neutrale', adminEntity: 'Bogd Khanato di Mongolia (Pre-Kjachta · MON_1911)', note, historicalContext: note };
  }
  if (BEIYANG_MAG1915_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '31 Maggio 1915: Repubblica di Cina neutrale — trattati Ventuno Richieste (25 mag) consolidano Qingdao/Shandong al Giappone.'
      : '31 Maggio 1915 (anti-anacronismo): Repubblica di Cina (Pres. Yuan Shikai · 5 colori BEIYANG_1912) — NO Impero di Cina fino al 12 dic 1915! Trattati Ventuno Richieste 25 mag.';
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
    const note = '31 Maggio 1915: guerra civile messicana — Carranza/Obregón prevalgono dopo Celaya (apr), senza ancora riconoscimento USA (19 ott · MEX_1893).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Guerra Civile · MEX_1893)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Falkenhayn OHL · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Pre-1916)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Sultano Hussein Kamel (EGY_1914)" };
  }
  if (fid === 'ES_RIF') return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco' };
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Africa Orientale Britannica / Jubaland (Pre-Kenya 1920)" };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Lij Iyasu · Neutrale)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = '31 Maggio 1915: primi 8 giorni di guerra (24–31 mag) contro la SOLA Austria-Ungheria — ancora in pace con TUR e GER! Cervignano, Cormons, Grado, Caporetto, Ala e Cortina italiane.';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Regno d'Italia (Salandra / Sonnino / Cadorna · Solo vs AHE!)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
