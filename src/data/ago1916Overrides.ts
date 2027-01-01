/**
 * Override Geopolitici e ADM1 — Scenario 31 Agosto 1916 (Step 110, nuova prima tappa cronologica assoluta, 111 fasi).
 *
 * Architettura anti-leak:
 * - applyAgo1916Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Impero Russo ancora zarista (RUS_EMP, Nicola II / PM Boris Stürmer / Rasputin vivo!).
 *   Offensiva Brusilov al massimo slancio (Galizia orientale, Bucovina, Volinia est).
 * - Fronte Occidentale: Verdun al culmine tedesco (Douaumont/Vaux GER) e Somme in corso (pre-carri armati 15 set,
 *   pre-Alberich / pre-Linea Hindenburg).
 * - Fronte Italiano: Gorizia presa (8–9 ago 1916); guerra Italia–Germania (28 ago 1916); saliente parziale AHE ad Asiago.
 * - Romania appena entrata in guerra (27 ago 1916): Brașov (29 ago, RO122) e Covasna (RO123) occupate da ROM (co-flag AHE);
 *   Valacchia, Oltenia, Dobrugia e Cadrilater (BG325/BG332) TUTTI ancora ROM! (Bulgaria dichiara guerra solo il 1° set!).
 * - Polonia del Congresso: occupazione militare pura GER (Varsavia) / AHE (Lublino) — NO Regno di Polonia (Atto del 5 Nov futuro!),
 *   NO co-flag POL!
 * - Balcani & Grecia: NESSUN governo formale di Venizelos (GRE_ND solo ott!) — tutta la Grecia libera è GRE Neutrale
 *   (Re Costantino I; insurrezione di Salonicco appena avviata il 30 ago). Bulgaria occupa Florina (EL533), Serres (EL526),
 *   Drama (EL514) e detiene ancora Monastir (MK005), mentre Kavala/Thasos (EL515) è ANCORA GRE (cade ~12 set!).
 *   Gjirokastër (AL033) e Korçë (AL034) ancora sotto occupazione militare GRE (NO KORCE_1916 fino al 10 dic!).
 * - Medio Oriente: Sinai nord-occ. (EGSIN) EGY post-Romani (3–5 ago), ma El Arish (EGSIN_EAST, cade 21 dic!), Rafah, Gaza,
 *   Gerusalemme, Aqaba, Kut-al-Amara (IQWA, 29 apr), Baghdad, Kermanshah e Hamadan (10 ago) TUTTI ancora ottomani (TUR)!
 *   Hejaz: Rivolta Araba di Sceriffo Hussein bin Ali (non ancora Re!) con Ta'if e Medina assediate.
 *   Qatar: pre-trattato anglo-qatariota del 3 novembre 1916 (nessun co-flag QAT_PRE1936/QAT_1936).
 * - Africa: INTERA Africa Orientale Tedesca (Dar es Salaam & Tabora incluse!) ANCORA GER! Ruanda e Burundi BEL;
 *   Kamerun capitolato a feb 1916 (partizione provvisoria FRA/UK). Etiopia ancora sotto Lij Iyasu (deposto 27 set).
 * - Americhe & Asia: USA, CUB, PAN, BRA, BOL, GTM, MEX (MEX_1893 pre-decreto 20 set!), DOM (NO Gov. Mil. USA fino 29 nov!),
 *   BEIYANG (Li Yuanhong / Duan Qirui, 5 strisce), XIN, SIA (SIA_1916), LBR TUTTI Neutrali! USVI ancora DEN!
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_AGO_1916 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

// Belgio libero nel saliente dell'Yser (Ypres, Diksmuide, Veurne)
const BEL_YSER_ONLY_AGO1916 = new Set(['BE252', 'BE253', 'BE258']);

// Territori tedeschi di frontiera pre-Versailles + Posnania
const GER_FRONTIER_AGO1916_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Francia NE occupata + Lussemburgo
const GER_WEST_OCC_AGO1916_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', // Nord (Lille / Douai / Cambrai / Valenciennes)
  'FRE21', // Aisne (Saint-Quentin / Laon)
  'FRF21', // Ardennes (Sedan / Mézières)
  'LU000',
]);

// Polonia del Congresso — occupazione militare pura GER (NO Regno di Polonia pre-5 Nov 1916!)
const GER_CONGRESS_POLAND_AGO1916_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Bielorussia occidentale occupata da GER (ID verificati PL_KRESY_BLR_30..33!)
const GER_BLR_WEST_AGO1916_FIDS = new Set([
  'PL_KRESY_BLR_1_GRODNO', 'PL_KRESY_BLR_2_BREST', 'PL_KRESY_BLR_3_ASTRAVYETS',
  'PL_KRESY_BLR_5_ASHMYANY', 'PL_KRESY_BLR_6_VORANAVA', 'PL_KRESY_BLR_7_IWYE',
  'PL_KRESY_BLR_8_KARELICHY', 'PL_KRESY_BLR_9_NOVOGRUDOK', 'PL_KRESY_BLR_10_LIDA',
  'PL_KRESY_BLR_11_DZYATLAVA', 'PL_KRESY_BLR_12_SLONIM', 'PL_KRESY_BLR_13_ZEL_VA',
  'PL_KRESY_BLR_14_SVISLACH', 'PL_KRESY_BLR_15_VAWKAVYSK', 'PL_KRESY_BLR_16_BYERASTAVITSA',
  'PL_KRESY_BLR_17_MASTY', 'PL_KRESY_BLR_18_SHCHUCHYN', 'PL_KRESY_BLR_21_PINSK',
  'PL_KRESY_BLR_23_BARANOVICHY', 'PL_KRESY_BLR_24_BYAROZA', 'PL_KRESY_BLR_25_DRAHICHYN',
  'PL_KRESY_BLR_26_IVANAVA', 'PL_KRESY_BLR_27_IVATSEVICHY', 'PL_KRESY_BLR_28_KAMENETS',
  'PL_KRESY_BLR_29_KOBRYN', 'PL_KRESY_BLR_30_LYAKHAVICHY', 'PL_KRESY_BLR_31_MALARYTA',
  'PL_KRESY_BLR_32_PRUZHANY', 'PL_KRESY_BLR_33_ZHABINKA',
]);

// Volinia occidentale occupata da GER (Kovel / Volodymyr / Liuboml — est dello Stokhid resta RUS_EMP!)
const GER_VOLHYNIA_WEST_AGO1916_FIDS = new Set([
  'PL_KRESY_UKR_91_HOROKHIV', 'PL_KRESY_UKR_92_IVANYCHI', 'PL_KRESY_UKR_93_LOKACHI',
  'PL_KRESY_UKR_95_VOLODYMYR', 'PL_KRESY_UKR_96_TURIISK', 'PL_KRESY_UKR_97_KOVEL',
  'PL_KRESY_UKR_98_LIUBOML', 'PL_KRESY_UKR_99_STARA_VYZHIVKA', 'PL_KRESY_UKR_100_SHATSK',
  'PL_KRESY_UKR_101_KAMIN_KASHYRSKYI', 'PL_KRESY_UKR_102_RATNE',
]);

// Lettonia occidentale occupata GER (SOLO Curlandia & Semigallia — Riga LV006/Pierīga LV007 restano RUS_EMP!)
const GER_LATVIA_WEST_AGO1916_FIDS = new Set(['LV003', 'LV009']);

// Polonia asburgica (Governatorato Militare di Lublino / Kielce — NO co-flag POL pre-5 Nov 1916!)
const AHE_POLAND_LUBLIN_AGO1916_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia occidentale/centrale rimasta asburgica al 31 ago 1916
const AHE_GALICIA_WEST_AGO1916_FIDS = new Set([
  'PL213', 'PL214', 'PL217', 'PL218', 'PL219', 'PL21A',
  'PL821', 'PL822', 'PL823', 'PL824', 'PL225',
  'PL_KRESY_UKR_84_BEREZHANY',
  'PL_KRESY_UKR_107_BOHORODCHANY', 'PL_KRESY_UKR_108_ROZHNIATIV', 'PL_KRESY_UKR_109_DOLYNA',
  'PL_KRESY_UKR_110_KALUSH', 'PL_KRESY_UKR_111_HALYCH', 'PL_KRESY_UKR_112_ROHATYN',
  'PL_KRESY_UKR_114_BUSK', 'PL_KRESY_UKR_115_ZOLOCHIV', 'PL_KRESY_UKR_116_PEREMYSHLIANY',
  'PL_KRESY_UKR_117_ZHYDACHIV', 'PL_KRESY_UKR_118_STRYI', 'PL_KRESY_UKR_119_SKOLE',
  'PL_KRESY_UKR_120_TURKA', 'PL_KRESY_UKR_121_MYKOLAIV', 'PL_KRESY_UKR_122_DROHOBYCH',
  'PL_KRESY_UKR_123_STARYI_SAMBIR', 'PL_KRESY_UKR_124_SAMBIR', 'PL_KRESY_UKR_125_MOSTYSKA',
  'PL_KRESY_UKR_126_HORODOK', 'PL_KRESY_UKR_127_PUSTOMYTY', 'PL_KRESY_UKR_128_YAVORIV',
  'PL_KRESY_UKR_129_RADEKHIV', 'PL_KRESY_UKR_130_KAMIANKA_BUZKA', 'PL_KRESY_UKR_131_ZHOVKVA',
  'PL_KRESY_UKR_132_SOKAL',
]);

// Galizia Orientale (Linea Brusilov 1916 / Tarnopol) + Bucovina occupate dall'Impero Russo!
const RUS_EMP_EAST_GALICIA_BUKOVINA_AGO1916_FIDS = new Set([
  'RO215', // Suceava / Bucovina meridionale
  'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', // Cernăuți / Bucovina settentrionale
  'PL_KRESY_UKR_50_VERKHOVYNA', 'PL_KRESY_UKR_51_KOSIV', 'PL_KRESY_UKR_52_SNIATYN', 'PL_KRESY_UKR_53_HORODENKA',
  'PL_KRESY_UKR_70_BORSCHIV', 'PL_KRESY_UKR_71_CHORTKIV', 'PL_KRESY_UKR_72_ZALISHCHYKY', 'PL_KRESY_UKR_73_HUSIATYN',
  'PL_KRESY_UKR_74_PIDVOLOCHYSK', 'PL_KRESY_UKR_78_ZBARAZH', 'PL_KRESY_UKR_79_ZBORIV', 'PL_KRESY_UKR_80_TERNOPIL',
  'PL_KRESY_UKR_81_TEREBOVLIA', 'PL_KRESY_UKR_82_KOZOVA', 'PL_KRESY_UKR_83_BUCHACH', 'PL_KRESY_UKR_85_PIDHAITSI',
  'PL_KRESY_UKR_86_MONASTYRYSKA', 'PL_KRESY_UKR_103_TLUMACH', 'PL_KRESY_UKR_104_KOLOMYIA',
  'PL_KRESY_UKR_105_NADVIRNA', 'PL_KRESY_UKR_106_TYSMENYTSIA', 'PL_KRESY_UKR_113_BRODY',
]);

// Fronte italiano sull'Isonzo: Gorizia (ITH43, presa 8–9 ago), Friuli, Belluno, Treviso, Venezia = ITA!
const AHE_ITALY_BORDER_AGO1916_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania occupata al 31 ago 1916: nord/centro AHE, Valona/Fier ITA, Gjirokastër/Korçë ancora GRE!
const ALB_AHE_AGO1916_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_AGO1916_FIDS = new Set(['AL032', 'AL035']);
const ALB_GRE_OCC_AGO1916_FIDS = new Set(['AL033', 'AL034']);

// Avanzata romena in Transilvania (27–31 ago 1916: Brașov presa il 29 ago, Covasna) -> ROM (co-flag AHE!)
const ROM_TRANSYLVANIA_ADV_AGO1916_FIDS = new Set(['RO122', 'RO123']);

// Romania intatta: Moldavia, Valacchia, Oltenia, Dobrugia & Cadrilater (Bulgaria entra solo il 1° set 1916!)
const ROM_CORE_AGO1916_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
  'BG325', 'BG332', // Cadrilater (Silistra & Dobrich — ancora ROM!)
]);

// Bulgaria: Tracia occ. + avanzate ago 1916 in Macedonia greca (Florina ~17 ago, Serres, Drama — NO Kavala EL515!)
const BUL_GRE_OCC_AGO1916_FIDS = new Set(['EL533', 'EL526', 'EL514']);
const BUL_EXTRA_AGO1916_FIDS = new Set([
  'EL511', 'EL512', 'EL513',
  'EL533', 'EL526', 'EL514',
]);

// Emirato di Bukhara (protettorato Impero Russo)
const BUKHARA_EMIR_AGO1916_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Khanato di Khiva (protettorato Impero Russo)
const KHIVA_AGO1916_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Anatolia orientale occupata dall'Impero Russo (co-flag TUR)
const RUS_EMP_ANATOLIA_AGO1916_FIDS = new Set([
  'TR901', 'TR904', 'TR905', 'TR906',
  'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24',
  'TRB21', 'TRB22', 'TRB23',
]);

// Persia occidentale occupata dal XIII Corpo ottomano (Kermanshah lug, Hamadan 10 ago 1916, co-flag IRN!)
const TUR_PERSIA_OCC_AGO1916_FIDS = new Set(['IRN_KMS', 'IRN_KMS_WEST', 'IRN_HAM']);

// Medio Oriente ottomano: Sinai est (El Arish! cade 21 dic), Palestina, Transgiordania (Aqaba!), Siria, Libano,
// Alessandretta, Kut (IQWA!), Baghdad (IQBG!), Samarra, Tikrit, Ramadi, Mosul, Kirkuk, Yemen N. -> TUR
const OTTOMAN_MID_EAST_AGO1916_TUR_FIDS = new Set([
  'EGSIN_EAST', 'EGJS_EAST',
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQWA', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// SOLO Bassora, Amarah, Nasiriyah e Samawah in mano britannica al 31 ago 1916
const IRAQ_UK_AGO1916_FIDS = new Set(['IQBA', 'IQMA', 'IQDQ', 'IQMU']);

// Cina intera sotto Governo Beiyang (Li Yuanhong / Duan Qirui — Neutrale, 5 colori ripristinati!)
const BEIYANG_AGO1916_FIDS = new Set([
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

const LIBYA_FREE_SENUSSI_AGO1916 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

export function applyAgo1916Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (VERDUN AL CULMINE GER, SOMME IN CORSO PRE-CARRI ARMATI, PRE-ALBERICH) ──
  if (fid === 'FRE12_WWI_EAST' || fid === 'FRE23_WWI_EAST' || fid === 'FRE22_WWI_NE') {
    const nameMap: Record<string, string> = {
      FRE12_WWI_EAST: 'Pas-de-Calais Est — Bapaume / Vimy (GER)',
      FRE23_WWI_EAST: 'Somme Est — Péronne / Ham / Roye (GER)',
      FRE22_WWI_NE: 'Oise Nord-Est — Noyon / Chauny (GER)',
    };
    const note =
      fid === 'FRE12_WWI_EAST'
        ? '31 Agosto 1916: Bapaume e il Crinale di Vimy restano saldamente tedeschi (battaglia della Somme in corso, carri armati solo il 15 set!).'
        : fid === 'FRE23_WWI_EAST'
          ? '31 Agosto 1916: offensiva della Somme in corso; Péronne, Ham e Roye ancora tedesche (co-flag FRA).'
          : '31 Agosto 1916: Noyon e Chauny nel saliente tedesco (co-flag FRA).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: nameMap[fid] || res.name,
      adminEntity: 'Impero Tedesco — Francia Occupata (OHL Hindenburg–Ludendorff · Co-flag FRA)',
      note,
      historicalContext: note,
    };
  }
  if (
    fid === 'FR_HIST_POCHE_DUNKERQUE' ||
    fid === 'FRE11_WWI_WEST' ||
    fid === 'FRE21_WWI_SOUTH' ||
    fid === 'FRF12_WWI_WEST'
  ) {
    const nameMap: Record<string, string> = {
      FR_HIST_POCHE_DUNKERQUE: 'Dunkerque / Littoral des Flandres (Alleati)',
      FRE11_WWI_WEST: 'Nord — Flandre Française (Hazebrouck / Bailleul)',
      FRE21_WWI_SOUTH: 'Aisne Sud — Soissons / Chemin des Dames (FRA)',
      FRF12_WWI_WEST: 'Alta Alsazia Ovest (Thann / Dannemarie — FRA)',
    };
    const note =
      fid === 'FRE21_WWI_SOUTH'
        ? '31 Agosto 1916: Soissons francese; comando ancora affidato al Gen. Joseph Joffre (NO Nivelle fino a dicembre 1916!).'
        : fid === 'FRF12_WWI_WEST'
          ? '31 Agosto 1916: Thann, Saint-Amarin e Dannemarie tenute dalla Francia dall’agosto 1914.'
          : '31 Agosto 1916: Dunkerque, Hazebrouck e Bailleul saldamente alleate.';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: nameMap[fid] || res.name,
      adminEntity: 'Terza Repubblica Francese — Settore Alleato (Briand / Joffre · 31 Ago 1916)',
      note,
      historicalContext: note,
    };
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
      ? '31 Agosto 1916: Fiandre occidentali orientali (Bruges, Ostenda, Roeselare) occupate dall’Impero Tedesco.'
      : fid === 'FRF32_WWI_NE'
        ? '31 Agosto 1916: Verdun al culmine tedesco (Forti Douaumont e Vaux ancora in mano GER!) e saliente di Saint-Mihiel.'
        : fid === 'FRF31_WWI_NORTH'
          ? '31 Agosto 1916: bacino minerario di Briey–Longwy occupato dall’Impero Tedesco.'
          : '31 Agosto 1916: settore nord delle Argonne occupato dall’Impero Tedesco.';
    const nameMap: Record<string, string> = {
      FRF23_WWI_NORTH: 'Marne Nord — Argonne (Occupazione GER)',
      FRF32_WWI_NE: 'Meuse Est — Verdun / Saliente di Saint-Mihiel (GER)',
      FRF31_WWI_NORTH: 'Meurthe-et-Moselle Nord — Briey / Longwy (GER)',
      BE252_WWI_EAST: 'Fiandre Occidentali — Kortrijk / Menen Est (GER)',
      BE253_WWI_EAST: 'Fiandre Occidentali — Ypres Est / Roeselare (GER)',
    };
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: nameMap[fid] || res.name,
      adminEntity: isBel
        ? 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)'
        : 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)',
      note,
      historicalContext: note,
    };
  }
  if (BEL_YSER_ONLY_AGO1916.has(fid)) {
    const note = '31 Agosto 1916: saliente alleato dell’Yser (Ypres, Diksmuide, Veurne).';
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Fronte dell’Yser', note, historicalContext: note };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_AGO1916_FIDS.has(fid) || GER_FRONTIER_AGO1916_FIDS.has(fid)) {
    const note =
      fid === 'FRE11' ? '31 Agosto 1916: Lille, Douai e Cambrai occupate dall’Impero Tedesco.' :
      fid === 'FRE21' ? '31 Agosto 1916: Saint-Quentin e Laon occupate dall’Impero Tedesco.' :
      fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33' ? '31 Agosto 1916: Reichsland Elsaß-Lothringen (Impero Tedesco).' :
      fid === 'LU000' ? '31 Agosto 1916: Granducato del Lussemburgo sotto occupazione tedesca.' :
      res.note;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)'
          : 'Impero Tedesco — OHL Hindenburg–Ludendorff (29 Ago 1916 · GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    const note = '31 Agosto 1916: l’Islanda è ancora territorio autonomo del Regno di Danimarca (pre-Atto d’Unione 1° dic 1918!).';
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)', note, historicalContext: note };
  }

  // ── 2. FRONTE ORIENTALE OCCUPATO DA GER (NO REGNO DI POLONIA PRE-5 NOV 1916!) ──
  if (
    GER_LATVIA_WEST_AGO1916_FIDS.has(fid) ||
    fid.startsWith('LT') ||
    GER_CONGRESS_POLAND_AGO1916_FIDS.has(fid) ||
    GER_BLR_WEST_AGO1916_FIDS.has(fid) ||
    GER_VOLHYNIA_WEST_AGO1916_FIDS.has(fid)
  ) {
    const isCongPol = GER_CONGRESS_POLAND_AGO1916_FIDS.has(fid);
    const note =
      GER_LATVIA_WEST_AGO1916_FIDS.has(fid)
        ? '31 Agosto 1916: Curlandia e Semigallia occupate dall’Impero Tedesco — Riga resta saldamente russa!'
        : fid.startsWith('LT')
          ? '31 Agosto 1916: Ober Ost tedesco in Lituania.'
          : GER_BLR_WEST_AGO1916_FIDS.has(fid)
            ? '31 Agosto 1916: Bielorussia occidentale (Grodno, Brest, Baranoviči, Pinsk, Pruzhany) occupata da GER (Ober Ost) — Minsk resta russa!'
            : GER_VOLHYNIA_WEST_AGO1916_FIDS.has(fid)
              ? '31 Agosto 1916: Volinia occidentale (Kovel, Volodymyr) occupata dall’Impero Tedesco.'
              : '31 Agosto 1916 (anti-anacronismo): Governatorato Generale di Varsavia — occupazione militare tedesca PURA! NON esiste ancora il Regno di Polonia (Atto del 5 Novembre 1916 futuro!).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: isCongPol
        ? 'Impero Tedesco — Governatorato Generale di Varsavia (NO Regno di Polonia!)'
        : 'Impero Tedesco — Ober Ost (Fronte Orientale Ago 1916)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. GALIZIA ORIENTALE (BRUSILOV) & BUCOVINA ANCORA RUS_EMP! ──
  if (RUS_EMP_EAST_GALICIA_BUKOVINA_AGO1916_FIDS.has(fid)) {
    const note = '31 Agosto 1916: apice dell’Offensiva Brusilov! Galizia orientale (Brody, Tarnopol, Stanislau, Kolomyia, Čortkiv) e Bucovina (Cernăuți, Suceava) occupate dall’Impero Russo (co-flag AHE).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      adminEntity: 'Impero Russo — Galizia Orientale / Bucovina (Offensiva Brusilov · Co-flag AHE)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. ROMANIA (ENTRATA IN GUERRA 27 AGO 1916 · BRAȘOV & COVASNA ROM · VALACCHIA/DOBRUGIA/CADRILATER INTATTI!) ──
  if (ROM_TRANSYLVANIA_ADV_AGO1916_FIDS.has(fid)) {
    const note = fid === 'RO122'
      ? '31 Agosto 1916: Brașov occupata dall’esercito romeno il 29 agosto 1916 durante l’avanzata iniziale in Transilvania (co-flag AHE)!'
      : '31 Agosto 1916: Covasna / Sfântu Gheorghe occupata dall’esercito romeno nell’avanzata di fine agosto in Transilvania (co-flag AHE)!';
    return {
      ...res,
      o: 'ROM',
      fac: 'Alleati',
      name: fid === 'RO122' ? 'Brașov (Occupata da ROM 29 Ago 1916 — Transilvania)' : 'Covasna (Avanzata ROM in Transilvania — Ago 1916)',
      adminEntity: 'Regno di Romania — Avanzata in Transilvania (Co-flag AHE)',
      note,
      historicalContext: note,
    };
  }
  if (ROM_CORE_AGO1916_FIDS.has(fid)) {
    const isCadrilater = fid === 'BG325' || fid === 'BG332';
    const note = isCadrilater
      ? '31 Agosto 1916 (anti-anacronismo): il Cadrilater (Silistra e Dobrich) e tutta la Dobrugia sono ANCORA pienamente romeni! La Bulgaria dichiara guerra alla Romania solo il 1° settembre 1916!'
      : '31 Agosto 1916: Regno di Romania entrato in guerra il 27 agosto accanto all’Intesa — capitale Bucarest, Valacchia, Oltenia, Moldavia e Dobrugia tutte pienamente romene!';
    return {
      ...res,
      o: 'ROM',
      fac: 'Alleati',
      adminEntity: isCadrilater
        ? 'Regno di Romania — Dobrugia Meridionale / Cadrilater (Pre-1 Set 1916!)'
        : 'Regno di Romania — Re Ferdinando I / PM Brătianu (Capitale Bucarest · Alleati)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. IMPERO AUSTRO-UNGARICO (FRANCESCO GIUSEPPE I ANCORA VIVO! · NO POLONIA 5 NOV!) ──
  if (
    AHE_ITALY_BORDER_AGO1916_FIDS.has(fid) ||
    AHE_GALICIA_WEST_AGO1916_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_AGO1916_FIDS.has(fid) ||
    ALB_AHE_AGO1916_FIDS.has(fid) ||
    fid.startsWith('AT') ||
    fid.startsWith('HU') ||
    fid.startsWith('CZE_') ||
    fid === 'CARPATHIAN_RUTHENIA_FEATURE' ||
    fid.startsWith('SI') ||
    fid.startsWith('HR') ||
    fid.startsWith('BA_') ||
    fid === 'YUG_HIST_BOSNIA' ||
    fid.startsWith('RO11') ||
    fid.startsWith('RO12') ||
    fid.startsWith('RO42') ||
    fid.startsWith('RS12') ||
    fid === 'RS110' ||
    fid.startsWith('RS21') ||
    fid === 'ME000'
  ) {
    const isLublin = AHE_POLAND_LUBLIN_AGO1916_FIDS.has(fid);
    const note =
      AHE_ITALY_BORDER_AGO1916_FIDS.has(fid)
        ? '31 Agosto 1916: Trento, Bolzano, Trieste, Istria e Fiume sono austro-ungarici — Gorizia (presa 8–9 ago 1916) è italiana!'
        : AHE_GALICIA_WEST_AGO1916_FIDS.has(fid)
          ? '31 Agosto 1916: Galizia occidentale/centrale (Cracovia, Lwów, Przemyśl) ancora austro-ungarica; Tarnopol, Brody, Stanislau e Bucovina sono russe (Brusilov).'
          : ALB_AHE_AGO1916_FIDS.has(fid)
            ? '31 Agosto 1916: Albania centro-settentrionale sotto occupazione militare austro-ungarica (co-flag ALB).'
            : isLublin
              ? '31 Agosto 1916 (anti-anacronismo): Governatorato Militare austro-ungarico di Lublino / Kielce — occupazione pura, NO Regno di Polonia fino al 5 nov 1916!'
              : fid === 'ME000'
                ? '31 Agosto 1916: Regno del Montenegro capitolato nel gennaio 1916 — occupazione militare austro-ungarica (co-flag MNE_1910).'
                : '31 Agosto 1916: Impero Austro-Ungarico — Imperatore Francesco Giuseppe I ancora vivo (muore il 21 nov!), PM Karl von Stürgkh, Min. Est. István Burián.';
    const overrideName =
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (Impero Austro-Ungarico)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (Impero Austro-Ungarico)' :
      fid === 'ITH44' ? 'Trieste / Triest (Litorale Austriaco — AHE)' :
      fid === 'HR036' ? 'Istria / Pola (Litorale Austriaco — AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — Regno d’Ungheria / AHE)' :
      fid === 'ME000' ? 'Montenegro / Crna Gora (Occupazione AHE — Gen 1916)' :
      res.name;
    return {
      ...res,
      o: 'AHE',
      fac: 'Asse',
      name: overrideName,
      adminEntity: isLublin
        ? 'Impero Austro-Ungarico — Gov. Militare di Lublino (NO Regno di Polonia!)'
        : fid === 'ME000'
          ? 'Impero Austro-Ungarico — Montenegro Occupato (Co-flag MNE_1910)'
          : 'Impero Austro-Ungarico — Francesco Giuseppe I / Stürgkh / Burián (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. BULGARIA (FLORINA/SERRES/DRAMA BUL · MONASTIR BUL! · KAVALA EL515 ANCORA GRE!) ──
  if (
    BUL_EXTRA_AGO1916_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    fid.startsWith('MK') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const isEastMac = BUL_GRE_OCC_AGO1916_FIDS.has(fid);
    const isMonastir = fid === 'MK005';
    const note = isMonastir
      ? '31 Agosto 1916 (anti-anacronismo): Bitola / Monastir è ANCORA occupata dalla Bulgaria (liberata dai serbi e dall’Intesa solo il 19 novembre 1916!).'
      : isEastMac
        ? fid === 'EL533'
          ? '31 Agosto 1916: Florina occupata dall’offensiva bulgara di metà agosto (~17 ago 1916 · co-flag GRE).'
          : '31 Agosto 1916: Macedonia greca orientale (Serres/Drama) occupata dalla Bulgaria ad agosto 1916 (co-flag GRE) — Kavala (EL515) resta ancora greca!'
        : '31 Agosto 1916: Regno di Bulgaria (Zar Ferdinando I · PM Vasil Radoslavov · la Bulgaria dichiara guerra alla Romania solo il 1° set 1916!).';
    return {
      ...res,
      o: 'BUL',
      fac: 'Asse',
      name: isMonastir ? 'Bitola / Monastir (Occupazione BUL — Pre-19 Nov 1916!)' : res.name,
      adminEntity: isEastMac
        ? 'Regno di Bulgaria — Macedonia Greca Occupata (Co-flag GRE)'
        : 'Regno di Bulgaria (Ferdinando I / Radoslavov · Asse)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. GRECIA UNIFICATA & NEUTRALE (NO GRE_ND! KAVALA EL515 & ALBANIA SUD AL033/AL034 ANCORA GRE!) ──
  if (ALB_GRE_OCC_AGO1916_FIDS.has(fid)) {
    const note = fid === 'AL034'
      ? '31 Agosto 1916 (anti-anacronismo): Korçë / Coriza è ancora sotto occupazione militare greca (Epiro del Nord) — la Repubblica Autonoma francese nasce solo il 10 dic 1916 (NO KORCE_1916!).'
      : '31 Agosto 1916: Gjirokastër / Argirocastro ancora sotto occupazione militare greca (passa all’Italia in autunno 1916 · co-flag ALB).';
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      name: fid === 'AL034' ? 'Korçë / Coriza (Occupazione Militare GRE — Pre-10 Dic 1916!)' : 'Gjirokastër (Occupazione Militare GRE — Epiro del Nord)',
      adminEntity: 'Regno di Grecia — Epiro del Nord Occupato (Co-flag ALB)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL421' && !BUL_EXTRA_AGO1916_FIDS.has(fid)) {
    const note = fid === 'EL515'
      ? '31 Agosto 1916 (anti-anacronismo): Kavala e Thasos restano ANCORA in mano greca (il IV Corpo d’armata si arrende a tedeschi e bulgari solo il ~12 settembre 1916!).'
      : fid === 'EL522'
        ? '31 Agosto 1916: Salonicco ospita l’Armata d’Oriente dell’Intesa e il 30 ago scatta la sollevazione della Difesa Nazionale — ma il governo formale di Venizelos (GRE_ND) nasce solo il 9 ott 1916!'
        : '31 Agosto 1916 (anti-anacronismo): Regno di Grecia ancora formalmente unificato e NEUTRALE sotto Re Costantino I (bandiera reale GRE_1863 con corona — NO GRE_ND fino a ott 1916!).';
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      name: fid === 'EL515' ? 'Kavala / Thasos (Ancora GRE — Pre-12 Set 1916!)' : res.name,
      adminEntity: 'Regno di Grecia — Re Costantino I (Neutrale · NO GRE_ND!)',
      note,
      historicalContext: note,
    };
  }
  if (ALB_ITA_AGO1916_FIDS.has(fid)) {
    const note = '31 Agosto 1916: Valona (Vlorë) e Fier sotto presidio militare italiano (co-flag ALB).';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Presidio Militare di Valona (Co-flag ALB)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: "Regno d'Italia (Questione Romana Aperta)" };
  }

  // ── 8. PROTETTORATI DELL'IMPERO RUSSO IN ASIA CENTRALE (INTATTI) ──
  if (BUKHARA_EMIR_AGO1916_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Protettorato Impero Russo · Alim Khan · Co-flag RUS_EMP)' };
  }
  if (KHIVA_AGO1916_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Protettorato Impero Russo · Corasmia · Co-flag RUS_EMP)' };
  }

  // ── 9. IMPERO RUSSO ZARISTA (NICOLA II · PM STÜRMER · RASPUTIN VIVO · CAUCASO & ANATOLIA EST!) ──
  if (
    fid.startsWith('FI') ||
    fid.startsWith('FIN_HIST_') ||
    fid.startsWith('EE') ||
    fid === 'LV005' ||
    fid === 'LV006' ||
    fid === 'LV007' ||
    fid === 'LV008' ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') ||
    fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' ||
    fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') ||
    fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_ANATOLIA_AGO1916_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isAnat = RUS_EMP_ANATOLIA_AGO1916_FIDS.has(fid);
    const note =
      fid.startsWith('FI') || fid.startsWith('FIN_HIST_')
        ? '31 Agosto 1916: Granducato di Finlandia parte integrante dell’Impero Russo.'
        : fid === 'LV006' || fid === 'LV007'
          ? '31 Agosto 1916: Riga resta saldamente in mano all’Impero Russo.'
          : isAnat
            ? '31 Agosto 1916: Trebisonda (18 apr), Erzurum (16 feb), Erzincan (25 lug), Van, Muș e Bitlis occupate dall’esercito imperiale russo (co-flag TUR).'
            : '31 Agosto 1916: Impero Russo zarista (Zar Nicola II · PM & Min. Est. Boris Stürmer · Rasputin vivo · rivolta in Asia Centrale contro la coscrizione).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      adminEntity: isAnat
        ? 'Impero Russo — Anatolia Orientale Occupata (Co-flag TUR)'
        : fid.startsWith('FI') || fid.startsWith('FIN_HIST_')
          ? 'Granducato di Finlandia — Impero Russo (RUS_EMP_1914)'
          : 'Impero Russo — Zar Nicola II / PM Stürmer (RUS_EMP_1914)',
      note,
      historicalContext: note,
    };
  }

  // ── 10. PERSIA OCCIDENTALE OCCUPATA DAGLI OTTOMANI (KERMANSHAH & HAMADAN!) ──
  if (TUR_PERSIA_OCC_AGO1916_FIDS.has(fid)) {
    const note = fid === 'IRN_HAM'
      ? '31 Agosto 1916: Hamadan presa dal XIII Corpo ottomano il 10 agosto 1916 (co-flag IRN)!'
      : '31 Agosto 1916: Kermanshah occupata dal XIII Corpo ottomano dal luglio 1916 (co-flag IRN)!';
    return {
      ...res,
      o: 'TUR',
      fac: 'Asse',
      adminEntity: 'Impero Ottomano — Persia Occidentale Occupata (Kermanshah / Hamadan · Co-flag IRN)',
      note,
      historicalContext: note,
    };
  }

  // ── 11. IMPERO OTTOMANO (EL ARISH!, PALESTINA, AQABA, KUT, BAGHDAD, YEMEN N.) & BASSORA UK ──
  if (
    OTTOMAN_MID_EAST_AGO1916_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const overrideName =
      fid === 'EGSIN_EAST' ? 'Sinai Nord-Est — El Arish (Ancora TUR — Pre-21 Dic 1916!)' :
      fid === 'EGJS_EAST' ? 'Sinai Orientale — Taba / Confine Ottomano (TUR)' :
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Impero Ottomano)' :
      fid === 'IQWA' ? 'Wasit / Kut-al-Amara (Impero Ottomano — Arresa 29 Apr 1916!)' :
      fid === 'IQBG' ? 'Baghdad (Vilayet di Baghdad — Impero Ottomano)' :
      fid === 'IQSD_WWI_SOUTH' ? 'Samarra (Impero Ottomano)' :
      fid === 'IQSD' ? 'Tikrit / Baiji (Impero Ottomano)' :
      fid === 'IQAN' ? 'Ramadi / Hīt / Al-Anbar (Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQKI' ? 'Kirkuk (Vilayet di Mosul — Impero Ottomano)' :
      res.name;
    const note =
      fid === 'EGSIN_EAST' || fid === 'EGJS_EAST'
        ? '31 Agosto 1916 (anti-anacronismo): dopo la battaglia di Romani (3–5 ago), il Sinai est (El Arish!) resta ANCORA ottomano (cade solo il 21 dicembre 1916!).'
        : fid === 'IQWA'
          ? '31 Agosto 1916: Kut-al-Amara è saldamente ottomana dopo la resa britannica di Townshend del 29 aprile 1916!'
          : fid.startsWith('PAL_')
            ? '31 Agosto 1916: intera Palestina (Gaza, Rafah, Beersheba, Gerusalemme) ancora ottomana.'
            : fid === 'HB_TRANSJORDAN'
              ? '31 Agosto 1916: Aqaba e la Transgiordania ancora ottomane.'
              : '31 Agosto 1916: Impero Ottomano (Sultano Mehmed V · Gran Visir Said Halim Pascià).';
    return { ...res, o: 'TUR', fac: 'Asse', name: overrideName, adminEntity: 'Impero Ottomano — Sultano Mehmed V / Said Halim Pascià', note, historicalContext: note };
  }
  if (IRAQ_UK_AGO1916_FIDS.has(fid)) {
    const overrideName = String(res.name || '').replace(/Regno dell['’]Iraq/gi, 'Mesopotamia');
    const note = '31 Agosto 1916: i britannici tengono SOLO la bassa Mesopotamia (Bassora, Amarah, Nasiriyah, Samawah · co-flag TUR). Kut e Baghdad sono ottomane!';
    return { ...res, o: 'UK', fac: 'Alleati', name: overrideName, adminEntity: 'Impero Britannico — Bassa Mesopotamia / Bassora (Co-flag TUR)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    const note = '31 Agosto 1916 (anti-anacronismo): sfera d’influenza britannica dopo il ritiro ottomano (ago 1915), ma il Trattato Anglo-Qatariota di Protettorato NON è ancora firmato (3 nov 1916 · nessun co-flag QAT_PRE1936/QAT_1936!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Sceiccato del Qatar (Pre-Trattato UK 3 Nov 1916)', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_AGO_1916, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Sultano Mehmed V / Said Halim Pascià' };
  }

  // ── 12. AFRICA (AOT 100% TEDESCA!, KAMERUN CADUTO FRA/UK, RUANDA/BURUNDI BEL, LIJ IYASU!) ──
  if (fid === 'TZ_WWI_SE_LETTOW' || fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF') {
    const note = '31 Agosto 1916 (anti-anacronismo): l’INTERA Africa Orientale Tedesca è ancora sotto controllo tedesco! Dar es Salaam (cade 3–4 set) e Tabora (cade 19 set) non sono ancora state prese dall’Intesa!';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: fid === 'TZ_WWI_SE_LETTOW'
        ? 'Africa Orientale Tedesca Sud-Est (Rufiji / Mahenge — GER)'
        : 'Africa Orientale Tedesca — Dar es Salaam / Tabora (Ancora GER!)',
      adminEntity: 'Africa Orientale Tedesca — Impero Tedesco (Pre-Set 1916 · GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    const note = '31 Agosto 1916: Ruanda e Burundi conquistati dalla Force Publique belga tra maggio e giugno 1916 (ex AOT · co-flag GER).';
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Belgio — Ruanda-Urundi Occupato (Mag–Giu 1916 · Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'AEF_CM') {
    const note = '31 Agosto 1916: Kamerun capitolato a febbraio 1916 (Mora); partizione provvisoria anglo-francese di marzo 1916 — settore francese (co-flag GER).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Francia — Kamerun Occupato (Partizione Mar 1916 · Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = '31 Agosto 1916: Kamerun capitolato a febbraio 1916 (Mora); settore britannico della partizione provvisoria (co-flag GER).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Camerun Occupato (Partizione Mar 1916 · Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_MOZAMBIQUE_PORTUGAL') {
    return { ...res, o: 'POR', fac: 'Alleati', adminEntity: 'Africa Orientale Portoghese (In Guerra con GER dal 9 Mar 1916)' };
  }

  // ── 13. AMERICHE & CARAIBI (USA/CUB/PAN/BRA/BOL/GTM NEUTRALI, USVI DEN, DOM NO GOV. MIL. USA!) ──
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    const note = '31 Agosto 1916 (anti-anacronismo): trattato di cessione firmato il 4 agosto 1916 ma NON ancora ratificato né trasferito — sovranità danese fino al 31 mar 1917!';
    return { ...res, o: 'DEN', fac: 'Neutrale', name: 'Indie Occidentali Danesi (Trattato 4 Ago · Pre-31 Mar 1917)', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi (Dannebrog)', note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = '31 Agosto 1916: Stati Uniti ancora pienamente NEUTRALI (Pres. Woodrow Wilson pre-rielezione nov 1916 · Spedizione Pershing in Chihuahua · 48★).';
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Stati Uniti d’America (Neutrale · Wilson · 48★)', note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') {
    return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale pre-7 Apr 1917)' };
  }
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') {
    return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Neutrale pre-7 Apr 1917)' };
  }
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    const note = '31 Agosto 1916 (anti-anacronismo): Marines USA sbarcati a maggio, ma governo presieduto da Francisco Henríquez y Carvajal — NO Governo Militare diretto USA fino al 29 nov 1916!';
    return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Pres. Henríquez y Carvajal · Pre-Gov. Mil. USA)', note, historicalContext: note };
  }

  // ── 14. CINA BEIYANG (NEUTRALE!), SIAM (SIA_1916), LIBERIA, BRASILE, MESSICO (MEX_1893!), ETIOPIA (LIJ IYASU!) ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (BEIYANG_AGO1916_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '31 Agosto 1916: Repubblica di Cina neutrale (Qingdao/Shandong occupati dal Giappone).'
      : '31 Agosto 1916: Repubblica di Cina — Governo Beiyang (Li Yuanhong / Duan Qirui) dopo la morte di Yuan Shikai (6 giu); bandiera a 5 strisce ripristinata!';
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang (Neutrale · 5 Colori)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Agosto 1916: Regno del Siam neutrale con bandiera rossa all’elefante bianco (SIA_1916).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Neutrale · Elefante Bianco SIA_1916)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Neutrale)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Neutrale)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Neutrale)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Re Alfonso XIII · Neutrale nella WWI)' };
  if (res.o === 'MEX') {
    const note = '31 Agosto 1916 (anti-anacronismo): bandiera messicana 1893–1916 (MEX_1893, pre-decreto Carranza del 20 settembre 1916!); spedizione Pershing nel nord.';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (MEX_1893 · Pre-20 Set 1916)', note, historicalContext: note };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Kermanshah/Hamadan Occupati TUR)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · OHL Hindenburg–Ludendorff · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Casa Sassonia-Coburgo-Gotha · PM Asquith · Post-Pasqua 1916)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    const note = fid === 'EGSIN'
      ? '31 Agosto 1916: Sinai nord-occidentale presidiato dopo la battaglia di Romani (3–5 ago 1916); El Arish (EGSIN_EAST) resta ancora ottomana!'
      : '31 Agosto 1916: Sultanato d’Egitto — Protettorato britannico sotto Sultano Hussein Kamel.';
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Sultano Hussein Kamel (EGY_1914)", note, historicalContext: note };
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
  if (LIBYA_FREE_SENUSSI_AGO1916.has(fid)) {
    const note = '31 Agosto 1916: entroterra cirenaico e Fezzan controllati dall’Ordine Senussita (pre-Accordo di Acroma apr 1917).';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Senussia)' : 'Fezzan Libero (Senussia)', note, historicalContext: note };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note = '31 Agosto 1916 (anti-anacronismo): Impero d’Etiopia ancora sotto Lij Iyasu (deposto il 27 set 1916 · battaglia di Sagale 27 ott — NO Zewditu/Ras Tafari!).';
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Lij Iyasu · Pre-27 Set 1916)", note, historicalContext: note };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaName =
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale (Val di Ledro / Ala / Avio — ITA)' :
      fid === 'ITH32_WWI_NORTH' ? 'Altopiano di Asiago (ITA — Saliente Marginale AHE a Nord)' :
      fid === 'ITH33' ? 'Belluno / Cadore (ITA)' :
      fid === 'ITH34_WWI_EAST' ? 'Treviso — Sinistra Piave (ITA)' :
      fid === 'ITH35_WWI_EAST' ? 'Venezia — Sinistra Piave (ITA)' :
      fid === 'ITH41' ? 'Pordenone / Friuli Occidentale (ITA)' :
      fid === 'ITH42' ? 'Udine / Friuli (ITA)' :
      fid === 'ITH43' ? 'Gorizia (Conquistata 8–9 Ago 1916 — Sesta Battaglia dell’Isonzo)' :
      res.name;
    const itaNote =
      fid === 'ITH43'
        ? '31 Agosto 1916: Gorizia appena conquistata dall’Italia (8–9 ago 1916, Sesta Battaglia dell’Isonzo); guerra dichiarata alla Germania il 28 ago!'
        : fid === 'ITH32_WWI_NORTH'
          ? '31 Agosto 1916: Altopiano di Asiago difeso dall’Italia con residuo saliente austriaco sul margine settentrionale dopo la Strafexpedition (mag–giu 1916).'
          : fid === 'ITH42' || fid === 'ITH41' || fid === 'ITH33' || fid === 'ITH34_WWI_EAST' || fid === 'ITH35_WWI_EAST'
            ? '31 Agosto 1916: linea dell’Isonzo — PM Paolo Boselli, Gen. Luigi Cadorna; guerra alla Germania dal 28 ago 1916.'
            : res.note;
    return { ...res, o: 'ITA', fac: 'Alleati', name: itaName, adminEntity: "Regno d'Italia (Fronte dell'Isonzo · Boselli / Cadorna)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
