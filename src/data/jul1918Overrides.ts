/**
 * Override Geopolitici e ADM1 — Scenario 31 Luglio 1918 (Step 105, nuova prima tappa cronologica assoluta, 106 fasi).
 *
 * Architettura anti-leak:
 * - applyJul1918Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Picco estivo degli Imperi Centrali appena frenato sulla Marna (Château-Thierry 21 lug) e sul Piave (Solstizio 15–23 giu).
 * - Trattati vigenti: Brest-Litovsk (3 mar), Bucarest (7 mag), Poti (28 mag), Batum (4 giu).
 * - Scoppio su vasta scala della Guerra Civile Russa: Komuch (Samara/Simbirsk/Ufa/Orenburg), Ekaterinburg (25 lug),
 *   Omsk, Vladivostok (29 giu), Stavropol' (21 lug), Transcaspia (Ašchabad 11–12 lug), Murmansk alleata;
 *   Arkhangelsk (1–2 ago!), Kazan' (6–7 ago!), Perm', Caricyn ed Ekaterinodar (15–17 ago!) RESTANO SOV!
 * - Collasso della Comune di Baku il 31 luglio 1918 (NO Dittatura Centrocaspica 1° ago né Dunsterforce 4 ago!).
 * - Vincoli anti-anacronismo: NO Amiens (8 ago), NO Soissons (2 ago), NO Salonicco/Vardar (15 set),
 *   NO Megiddo/Damasco/Aleppo/Mosul (set–nov), NO Vittorio Veneto/Villa Giusti, NO Compiègne,
 *   ZERO CZE/SHS/YUG/HUN/AUS/POL/LAT/LIT/EST/ICE/ZUNR/YEM/UKR_UNR/SYR_OETA!
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_LUG_1918 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const SPANISH_COLONIES = new Set([
  'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

// Belgio libero SOLO nel saliente dell'Yser (Ypres / Diksmuide / Veurne — Ostenda & Bruges ancora GER!)
const BEL_YSER_ONLY_JUL1918 = new Set(['BE252', 'BE253', 'BE258']);

// Territori tedeschi di frontiera pre-Versailles + Posnania
const GER_FRONTIER_JUL1918_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Francia NE occupata (Nord/Lille, Aisne/Soissons ancora GER!, Ardennes) + Lussemburgo
const GER_WEST_OCC_JUL1918_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33', // Alsazia-Lorena (Impero Tedesco!)
  'FRE11',                   // Nord (Lille / Douai / Cambrai / Valenciennes — occupati GER)
  'FRE21',                   // Aisne (Soissons cade il 2 ago · Laon & Saint-Quentin ancora GER!)
  'FRF21',                   // Ardennes (Sedan / Mézières ancora GER)
  'LU000',                   // Granducato del Lussemburgo (occupato GER)
]);

// Polonia del Congresso (occupazione tedesca, Consiglio di Reggenza — co-flag POL)
const GER_CONGRESS_POLAND_JUL1918_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Polonia asburgica (Governatorato di Lublino / Kielce -> AHE con co-flag POL)
const AHE_POLAND_LUBLIN_JUL1918_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia intera (Cracovia + Galizia Occ. + 48 powiats orientali inclusa Lwów -> 100% AHE!)
const AHE_GALICIA_JUL1918_FIDS = new Set([
  'PL213', 'PL214', 'PL217', 'PL218', 'PL219', 'PL21A',
  'PL821', 'PL822', 'PL823', 'PL824', 'PL225',
  'PL_KRESY_UKR_50_VERKHOVYNA', 'PL_KRESY_UKR_51_KOSIV', 'PL_KRESY_UKR_52_SNIATYN', 'PL_KRESY_UKR_53_HORODENKA',
  'PL_KRESY_UKR_70_BORSCHIV', 'PL_KRESY_UKR_71_CHORTKIV', 'PL_KRESY_UKR_72_ZALISHCHYKY', 'PL_KRESY_UKR_73_HUSIATYN',
  'PL_KRESY_UKR_74_PIDVOLOCHYSK', 'PL_KRESY_UKR_78_ZBARAZH', 'PL_KRESY_UKR_79_ZBORIV', 'PL_KRESY_UKR_80_TERNOPIL',
  'PL_KRESY_UKR_81_TEREBOVLIA', 'PL_KRESY_UKR_82_KOZOVA', 'PL_KRESY_UKR_83_BUCHACH', 'PL_KRESY_UKR_84_BEREZHANY',
  'PL_KRESY_UKR_85_PIDHAITSI', 'PL_KRESY_UKR_86_MONASTYRYSKA',
  'PL_KRESY_UKR_103_TLUMACH', 'PL_KRESY_UKR_104_KOLOMYIA', 'PL_KRESY_UKR_105_NADVIRNA', 'PL_KRESY_UKR_106_TYSMENYTSIA',
  'PL_KRESY_UKR_107_BOHORODCHANY', 'PL_KRESY_UKR_108_ROZHNIATIV', 'PL_KRESY_UKR_109_DOLYNA', 'PL_KRESY_UKR_110_KALUSH',
  'PL_KRESY_UKR_111_HALYCH', 'PL_KRESY_UKR_112_ROHATYN',
  'PL_KRESY_UKR_113_BRODY', 'PL_KRESY_UKR_114_BUSK', 'PL_KRESY_UKR_115_ZOLOCHIV', 'PL_KRESY_UKR_116_PEREMYSHLIANY',
  'PL_KRESY_UKR_117_ZHYDACHIV', 'PL_KRESY_UKR_118_STRYI', 'PL_KRESY_UKR_119_SKOLE', 'PL_KRESY_UKR_120_TURKA',
  'PL_KRESY_UKR_121_MYKOLAIV', 'PL_KRESY_UKR_122_DROHOBYCH', 'PL_KRESY_UKR_123_STARYI_SAMBIR', 'PL_KRESY_UKR_124_SAMBIR',
  'PL_KRESY_UKR_125_MOSTYSKA', 'PL_KRESY_UKR_126_HORODOK', 'PL_KRESY_UKR_127_PUSTOMYTY', 'PL_KRESY_UKR_128_YAVORIV',
  'PL_KRESY_UKR_129_RADEKHIV', 'PL_KRESY_UKR_130_KAMIANKA_BUZKA', 'PL_KRESY_UKR_131_ZHOVKVA', 'PL_KRESY_UKR_132_SOKAL',
]);

// Fronte italiano post-Solstizio (Piave!): Pordenone, Belluno, Udine, Gorizia, Trieste, Trento, Bolzano, Istria ancora AHE!
const AHE_ITALY_FRONT_JUL1918_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH32_WWI_NORTH', 'ITH33', 'ITH34_WWI_EAST', 'ITH35_WWI_EAST', 'ITH41', 'ITH42', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania occupata: nord/centro AHE, sud-ovest ITA, Coriza FRA
const ALB_AHE_JUL1918_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_JUL1918_FIDS = new Set(['AL032', 'AL033', 'AL035']);

// Valacchia & Dobrugia settentrionale (Trattato di Bucarest, 7 mag 1918 — occupazione GER / condominio)
const GER_ROMANIA_OCC_JUL1918_FIDS = new Set(['RO221', 'RO222', 'RO223', 'RO225']);

// Cadrilater (restituito a BUL dal Trattato di Bucarest, 7 mag 1918) + Tracia Occ. + Macedonia greca orientale occupata
const BUL_EXTRA_JUL1918_FIDS = new Set([
  'BG325', 'BG332',
  'EL511', 'EL512', 'EL513', // Tracia Occidentale (BUL dal 1913)
  'EL514', 'EL515', 'EL526', // Macedonia greca orientale occupata BUL (Drama, Kavala/Thasos, Serres)
]);

// Ober Ost Bielorussia (tranne Vitebsk SOV)
const GER_OBER_OST_BLR_JUL1918_FIDS = new Set([
  'SOV_ADM1_BLR_100_GOMEL', 'SOV_ADM1_BLR_102_MOGILEV', 'SOV_ADM1_BLR_103_MINSK', 'SOV_BYAHOML_BSSR',
]);

// Fronte antibolscevico al 31 luglio 1918 (Komuch, Legione Cecoslovacca, Gov. Siberiano, Murmansk, Stavropol', Transcaspia)
// CRITICAL: Arkhangelsk (RUS_26/44), Kazan' (RUS_23), Perm' (RUS_15), Tsaritsyn (RUS_13), Ekaterinodar (RUS_39) RESTANO SOV!
const RUS_WHITE_JUL1918_FIDS = new Set([
  // Murmansk / Kola / Petsamo (sbarco alleato giu–lug 1918 — NON Arkhangelsk fino all'1–2 ago!)
  'SOV_NW_RUS_264_KUOLA_DISTRICT',
  'SOV_NW_RUS_266_________________',
  'SOV_NW_RUS_268_TURJA_DISTRICT',
  'SOV_NW_RUS_273_______________',
  'SOV_NW_RUS_275_OLENEGORSK',
  'SOV_NW_RUS_292_VIDYAYEVO',
  'SOV_NW_RUS_294________________________',
  'SOV_NW_RUS_295___________________________',
  'SOV_NW_RUS_297_MURMANSK',
  'SOV_NW_RUS_299_POLYARNYE_ZORI_URBAN_OKRUG',
  'SOV_NW_RUS_300_ALEXANDROVSK__MURMANSK_OBLAST',
  'SOV_NW_RUS_303________________________',
  'SOV_NW_RUS_305_LUUJ_RVI_DISTRICT',
  'SOV_NW_RUS_308_KANTALAHTI_DISTRICT',
  'SOV_NW_RUS_309_KOVDOR_DISTRICT',
  'FIN_HIST_262_PETSAMO_DISTRICT',
  // Seconda Campagna del Kuban (Denikin): Stavropol' presa il 21 lug (Ekaterinodar cade solo il 15–17 ago!)
  'SOV_ADM1_RUS_54_STAVROPOL_KRAI',
  // Komuch (Samara 8 giu, Orenburg 3 lug, Ufa 4 lug, Simbirsk 22 lug — Kazan' cade solo il 6–7 ago!)
  'SOV_ADM1_RUS_20_SAMARA_OBLAST',
  'SOV_ADM1_RUS_61_ULYANOVSK_OBLAST',
  'SOV_ADM1_RUS_79_BASHKORTOSTAN',
  'SOV_ADM1_RUS_77_ORENBURG_OBLAST',
  // Urali & Siberia (Legione Cecoslovacca / Gov. Provvisorio Siberiano di Omsk 7 giu, Ekaterinburg 25 lug, Vladivostok 29 giu!)
  'SOV_ADM1_RUS_12_SVERDLOVSK_OBLAST',
  'SOV_ADM1_RUS_32_CHELYABINSK_OBLAST',
  'SOV_ADM1_RUS_4_KURGAN_OBLAST',
  'SOV_ADM1_RUS_34_TYUMEN_OBLAST',
  'SOV_ADM1_RUS_6_KHANTY_MANSIYSK_AUTONOMOUS_OKRUG___UGRA',
  'SOV_ADM1_RUS_66_YAMALO_NENETS_AUTONOMOUS_OKRUG',
  'SOV_ADM1_RUS_47_OMSK_OBLAST',
  'SOV_ADM1_RUS_46_NOVOSIBIRSK_OBLAST',
  'SOV_ADM1_RUS_24_TOMSK_OBLAST',
  'SOV_ADM1_RUS_73_KEMEROVO_OBLAST',
  'SOV_ADM1_RUS_1_ALTAI_KRAI',
  'SOV_ADM1_RUS_67_ALTAI_REPUBLIC',
  'SOV_ADM1_RUS_10_KRASNOYARSK_KRAI',
  'SOV_ADM1_RUS_21_KHAKASSIA',
  'SOV_ADM1_RUS_14_IRKUTSK_OBLAST',
  'SOV_ADM1_RUS_30_BURYATIA',
  'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI',
  'SOV_ADM1_RUS_37_AMUR_OBLAST',
  'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST',
  'SOV_ADM1_RUS_74_KHABAROVSK_KRAI',
  'SOV_ADM1_RUS_78_PRIMORSKY_KRAI',
  'SOV_ADM1_RUS_50_SAKHALIN_OBLAST',
  'SOV_ADM1_RUS_71_KAMCHATKA_KRAI',
  'SOV_ADM1_RUS_60_MAGADAN_OBLAST',
  'SOV_ADM1_RUS_75_CHUKOTKA_AUTONOMOUS_OKRUG',
  'SOV_ADM1_RUS_51_SAKHA_REPUBLIC',
  // Governo Provvisorio Transcaspico (Ašchabad, 11–12 lug 1918)
  'SOV_ADM1_TKM_160_BALKAN',
  'SOV_ADM1_TKM_161_AHAI',
  'SOV_ADM1_TKM_164_MARY',
]);

// Emirato di Bukhara (Alim Khan)
const BUKHARA_EMIR_JUL1918_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION',
  'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION',
  'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION',
  'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Khanato di Khiva (Junaid Khan)
const KHIVA_JUL1918_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Palestina centro-meridionale occupata dagli Alleati UK (linea Giaffa–nord di Gerusalemme–Gerico!)
const PALESTINE_UK_JUL1918_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
]);

// Palestina settentrionale, Vilayet di Mosul + Kirkuk, Alessandretta e Yemen del Nord ancora TUR!
const OTTOMAN_MID_EAST_JUL1918_TUR_FIDS = new Set([
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN',
  'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const KMT_JUL1918_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

const BEIYANG_FIDS_JUL1918 = new Set([
  'CHN_GUANGXI',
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

const LIBYA_FREE_SENUSSI_JUL1918 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

export function applyJul1918Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (Kaiserschlacht / Marna + Split watertight Dunkerque/Saint-Mihiel/Briey/Thann!) ──
  if (fid === 'FR_HIST_POCHE_DUNKERQUE' || fid === 'FRE11_WWI_WEST') {
    const note = '31 Luglio 1918: Dunkerque e la Fiandra francese occidentale (Hazebrouck/Bailleul) restano difese dagli Alleati (mai conquistate dai tedeschi nella WWI).';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: fid === 'FR_HIST_POCHE_DUNKERQUE' ? 'Dunkerque / Littoral des Flandres (Alleati)' : 'Nord — Flandre Française (Hazebrouck / Bailleul)',
      adminEntity: 'Terza Repubblica Francese — Settore Alleato delle Fiandre',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'FRF12_WWI_WEST') {
    const note = '31 Luglio 1918: Thann e Dannemarie (Alta Alsazia occidentale) tenute dalla Francia dal 1914 al 1918.';
    return { ...res, o: 'FRA', fac: 'Alleati', name: 'Alta Alsazia Ovest (Thann / Dannemarie — FRA)', adminEntity: 'Terza Repubblica Francese — Alsazia Liberata (1914–1918)', note, historicalContext: note };
  }
  if (
    fid === 'FRE21_WWI_SOUTH' ||
    fid === 'FRE12_WWI_EAST' ||
    fid === 'FRE23_WWI_EAST' ||
    fid === 'FRE22_WWI_NE' ||
    fid === 'FRF23_WWI_NORTH' ||
    fid === 'FRF32_WWI_NE' ||
    fid === 'FRF31_WWI_NORTH' ||
    fid === 'BE252_WWI_EAST' ||
    fid === 'BE253_WWI_EAST'
  ) {
    const note = fid === 'FRE21_WWI_SOUTH'
      ? '31 Luglio 1918: la controffensiva Aisne–Marne ha liberato Château-Thierry (21 lug), ma Soissons resta ancora tedesca fino al 2 agosto!'
      : '31 Luglio 1918: settore occupato dall’Impero Tedesco prima dell’offensiva di Amiens (8 ago) e Saint-Mihiel (set 1918).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name:
        fid === 'FRE21_WWI_SOUTH' ? 'Aisne Sud (Soissons / Château-Thierry — Controff. Marna)' :
        fid === 'FRE12_WWI_EAST' ? 'Pas-de-Calais Est (Lens / Bapaume)' :
        fid === 'FRE23_WWI_EAST' ? 'Somme Est (Péronne / Albert / Montdidier)' :
        fid === 'FRE22_WWI_NE' ? 'Oise Nord-Est (Noyon / Lassigny)' :
        fid === 'FRF23_WWI_NORTH' ? 'Marne Nord (Brimont / Tahure / Massiges)' :
        fid === 'FRF32_WWI_NE' ? 'Meuse NE — Saliente di Saint-Mihiel' :
        fid === 'FRF31_WWI_NORTH' ? 'Meurthe-et-Moselle Nord (Briey / Longwy)' :
        fid === 'BE252_WWI_EAST' ? 'Arr. Diksmuide Est (Yser Tedesco)' :
        fid === 'BE253_WWI_EAST' ? 'Arr. Ieper Est (Passchendaele / Wervik)' :
        res.name,
      adminEntity: 'Impero Tedesco — Fronte Occidentale (31 Lug 1918)',
      note,
      historicalContext: note,
    };
  }
  if (BEL_YSER_ONLY_JUL1918.has(fid)) {
    return {
      ...res,
      o: 'BEL',
      fac: 'Alleati',
      adminEntity: 'Regno del Belgio — Saliente dell’Yser (Re Alberto I · 31 Lug 1918)',
      note: '31 Luglio 1918: unico lembo belga non occupato (Veurne/De Panne, Diksmuide, Ypres). Ostenda e Bruges saranno liberate solo a metà ottobre 1918.',
      historicalContext: '31 Luglio 1918: saliente belga dell’Yser prima dell’offensiva delle Fiandre.',
    };
  }
  if (GER_WEST_OCC_JUL1918_FIDS.has(fid) || (fid.startsWith('BE') && fid !== 'BE336')) {
    const isAlsace = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33';
    const note = isAlsace
      ? '31 Luglio 1918: Alsazia-Lorena ancora parte dell’Impero Tedesco (Kaiser Guglielmo II — GER_1871).'
      : fid === 'FRE21'
        ? '31 Luglio 1918 (anti-anacronismo): la controffensiva Aisne–Marne ha appena liberato Château-Thierry (21 lug), ma Soissons cadrà solo il 2 agosto; Laon e Saint-Quentin restano GER!'
        : fid === 'FRE11'
          ? '31 Luglio 1918: Lille, Douai, Cambrai e Valenciennes ancora occupate dall’Impero Tedesco (NO Amiens fino all’8 ago!).'
          : '31 Luglio 1918: territorio ancora sotto occupazione militare tedesca dopo le Offensive di Primavera (Kaiserschlacht).';
    const overrideName =
      fid === 'FRF11' ? 'Bassa Alsazia / Unterelsaß (Straßburg — Impero Tedesco)' :
      fid === 'FRF12' ? 'Alta Alsazia / Oberelsaß (Colmar / Mülhausen — Impero Tedesco)' :
      fid === 'FRF33' ? 'Lorena Tedesca / Bezirk Lothringen (Metz — Impero Tedesco)' :
      fid === 'FRE11' ? 'Nord Est (Lille / Douai / Cambrai — Occupazione GER)' :
      fid === 'FRE21' ? 'Aisne Nord (Saint-Quentin / Laon — Occupazione GER)' :
      res.name;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: overrideName,
      adminEntity: isAlsace
        ? 'Impero Tedesco — Reichsland Elsaß-Lothringen (GER_1871)'
        : 'Impero Tedesco — Occupazione Militare sul Fronte Occidentale (31 Lug 1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'FRF31') {
    const note = '31 Luglio 1918: Nancy, Toul e Lunéville restano francesi per tutta la WWI (solo il margine settentrionale di Briey–Longwy e il saliente di Saint-Mihiel restavano tedeschi).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Meurthe-et-Moselle (Nancy)', note, historicalContext: note };
  }
  if (fid === 'FRE23') {
    const note = '31 Luglio 1918 (anti-anacronismo): Amiens è difesa dagli Alleati; i tedeschi tengono ancora il saliente di Montdidier/Albert — la Battaglia di Amiens scatterà solo l’8 agosto 1918!';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Amiens (Pre-Battaglia 8 Ago 1918)', note, historicalContext: note };
  }
  if (fid === 'DK_NORDSLESVIG' || GER_FRONTIER_JUL1918_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Canc. Hertling · GER_1871)' };
  }
  if (fid === 'DK032' || fid === 'IS001' || fid === 'IS002') {
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      adminEntity: fid === 'DK032'
        ? 'Regno di Danimarca (A nord del Kongeå · Sempre Danese)'
        : 'Regno di Danimarca — Islanda (Pre-Atto d’Unione 1° Dic 1918!)',
    };
  }

  // ── 2. OBER OST TEDESCO (Estonia, Lettonia, Lituania Mindaugas II, Bielorussia, Polonia Congresso, Crimea, Valacchia/Dobrugia N.) ──
  if (
    fid.startsWith('EE') ||
    fid.startsWith('LV') ||
    fid.startsWith('LT') ||
    fid.startsWith('PL_KRESY_BLR_') ||
    GER_OBER_OST_BLR_JUL1918_FIDS.has(fid) ||
    GER_CONGRESS_POLAND_JUL1918_FIDS.has(fid) ||
    fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' ||
    fid === 'SOV_ADM1_UKR_99_SEVASTOPOL' ||
    GER_ROMANIA_OCC_JUL1918_FIDS.has(fid) ||
    fid.startsWith('RO31') ||
    fid.startsWith('RO32') ||
    fid.startsWith('RO41')
  ) {
    const isNorthernDobruja = fid === 'RO223' || fid === 'RO225';
    const note = fid.startsWith('LT')
      ? '31 Luglio 1918: Lituania sotto occupazione Ober Ost tedesca; l’11 luglio la Taryba ha offerto nominalmente la corona a Guglielmo di Urach (Mindaugas II).'
      : fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' || fid === 'SOV_ADM1_UKR_99_SEVASTOPOL'
        ? '31 Luglio 1918: Crimea e base navale di Sebastopoli occupate dalle truppe tedesche (fine aprile / 1° maggio 1918).'
        : isNorthernDobruja
          ? '31 Luglio 1918: Dobrugia Settentrionale sotto condominio degli Imperi Centrali (Trattato di Bucarest, 7 mag 1918 — guida GER).'
          : '31 Luglio 1918: territorio sotto occupazione tedesca (Brest-Litovsk / Trattato di Bucarest pienamente vigenti).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: GER_CONGRESS_POLAND_JUL1918_FIDS.has(fid)
        ? 'Impero Tedesco — Polonia del Congresso (Consiglio di Reggenza · Co-flag POL)'
        : isNorthernDobruja
          ? 'Condominio degli Imperi Centrali — Dobrugia Settentrionale (Guida GER)'
          : 'Impero Tedesco — Ober Ost / Occupazione Orientale (GER_1871)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. IMPERO AUSTRO-UNGARICO MONOLITICO (ZERO CZE, HUN, SHS, POL, AUS, ZUNR, YUG!) ──
  if (
    AHE_ITALY_FRONT_JUL1918_FIDS.has(fid) ||
    AHE_GALICIA_JUL1918_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_JUL1918_FIDS.has(fid) ||
    ALB_AHE_JUL1918_FIDS.has(fid) ||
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
    fid === 'RO215' ||
    fid === 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' ||
    fid.startsWith('RS12') ||
    fid === 'RS110' ||
    fid.startsWith('RS21') ||
    fid === 'ME000'
  ) {
    const isItFront = AHE_ITALY_FRONT_JUL1918_FIDS.has(fid);
    const note = isItFront
      ? fid === 'ITH32_WWI_NORTH'
        ? '31 Luglio 1918 (post-Battaglia del Solstizio): Altopiano di Asiago Nord (Asiago, Gallio, Enego) ancora sotto occupazione austro-ungarica (co-flag ITA; liberato solo il 1°–2 nov 1918).'
        : fid === 'ITH34_WWI_EAST'
          ? '31 Luglio 1918 (post-Battaglia del Solstizio): fallita l’offensiva imperiale sul Montello, la riva sinistra del Piave (Conegliano, Vittorio Veneto, Oderzo) resta austro-ungarica (co-flag ITA).'
          : fid === 'ITH35_WWI_EAST'
            ? '31 Luglio 1918 (post-Solstizio): San Donà, Caorle e Portogruaro restano austro-ungariche (co-flag ITA); dopo il 2–6 lug 1918 l’Italia ha riconquistato la testa di ponte tra Piave Vecchia e Piave Nuovo fino a Cortellazzo.'
            : '31 Luglio 1918 (post-Battaglia del Solstizio): linea ferma sul Piave — Pordenone, Belluno, Udine, Trento, Bolzano, Trieste, Gorizia, Istria e Fiume restano austro-ungariche (NO Vittorio Veneto!).'
      : ALB_AHE_JUL1918_FIDS.has(fid)
        ? '31 Luglio 1918: Albania centro-settentrionale sotto occupazione militare austro-ungarica (co-flag ALB).'
        : fid === 'RS110' || fid.startsWith('RS21')
          ? '31 Luglio 1918: Serbia settentrionale e occidentale (Belgrado incl.) sotto Governatorato Generale austro-ungarico.'
          : '31 Luglio 1918: Impero Austro-Ungarico — Monarchia Duale ancora intatta (Carlo I / Carlo IV · ZERO Cecoslovacchia, Stato SHS o Regno SCS!).';
    const overrideName =
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (Impero Austro-Ungarico)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (Impero Austro-Ungarico)' :
      fid === 'ITH32_WWI_NORTH' ? 'Altopiano di Asiago Nord (Asiago / Gallio / Enego — Occupazione AHE)' :
      fid === 'ITH33' ? 'Belluno / Cadore (Occupazione Austro-Ungarica)' :
      fid === 'ITH34_WWI_EAST' ? 'Sinistra Piave — Conegliano / Vittorio Veneto / Oderzo (Occupazione AHE)' :
      fid === 'ITH35_WWI_EAST' ? 'Sinistra Piave — San Donà / Jesolo / Caorle / Portogruaro (Occupazione AHE)' :
      fid === 'ITH41' ? 'Pordenone / Oltre Piave (Occupazione Austro-Ungarica)' :
      fid === 'ITH42' ? 'Udine / Friuli (Occupazione Austro-Ungarica)' :
      fid === 'ITH43' ? 'Gorizia e Gradisca (Litorale Austriaco — AHE)' :
      fid === 'ITH44' ? 'Trieste / Triest (Litorale Austriaco — AHE)' :
      fid === 'HR036' ? 'Istria / Pola (Litorale Austriaco — AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — Regno d’Ungheria / AHE)' :
      res.name;
    return {
      ...res,
      o: 'AHE',
      fac: 'Asse',
      name: overrideName,
      adminEntity: AHE_POLAND_LUBLIN_JUL1918_FIDS.has(fid)
        ? 'Impero Austro-Ungarico — Governatorato di Lublino / Kielce (Co-flag POL)'
        : 'Impero Austro-Ungarico — Carlo I (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. BALCANI (Fronte di Salonicco statico — pre-Vardar 15 set!), ALBANIA & ROMANIA ──
  if (fid === 'MK005') {
    const note = '31 Luglio 1918: Bitola / Monastir è l’unico lembo di territorio serbo riconquistato sul Fronte di Salonicco (nov 1916 — l’offensiva del Vardar scatterà solo il 15 set 1918!).';
    return { ...res, o: 'SER', fac: 'Alleati', name: 'Bitola / Monastir (Fronte di Salonicco — Regno di Serbia)', adminEntity: 'Regno di Serbia in Esilio — Monastir / Bitola (SER_1882)', note, historicalContext: note };
  }
  if (
    BUL_EXTRA_JUL1918_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    (fid.startsWith('MK') && fid !== 'MK005') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const isOcc = fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK') || ['EL514', 'EL515', 'EL526'].includes(fid);
    const note = fid === 'BG325' || fid === 'BG332'
      ? '31 Luglio 1918: Cadrilater (Dobrugia Meridionale) restituito alla Bulgaria dal Trattato di Bucarest (7 maggio 1918).'
      : isOcc
        ? '31 Luglio 1918: territorio occupato dalla Bulgaria (Fronte di Salonicco ancora statico — pre-offensiva del Vardar 15 set 1918!).'
        : '31 Luglio 1918: Regno di Bulgaria (Zar Ferdinando I · PM Aleksandar Malinov dal 21 giu 1918).';
    return { ...res, o: 'BUL', fac: 'Asse', adminEntity: 'Regno di Bulgaria (Ferdinando I / Malinov · Asse)', note, historicalContext: note };
  }
  if (ALB_ITA_JUL1918_FIDS.has(fid)) {
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Valona & Settore Meridionale Albanese (Co-flag ALB)' };
  }
  if (fid === 'AL034') {
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Francia — Repubblica di Korçë / Coriza (Co-flag ALB)' };
  }
  if (
    ['RO211', 'RO212', 'RO213', 'RO214', 'RO216', 'RO224', 'RO226'].includes(fid) ||
    fid.startsWith('MD') ||
    fid.startsWith('SOV_ADM1_MDA_')
  ) {
    const note = '31 Luglio 1918: Trattato di Bucarest (7 mag, non ratificato da Re Ferdinando I) — la Romania conserva solo Moldavia (Iași) e Bessarabia unita (27 mar / 9 apr).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Moldavia & Bessarabia (Iași)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: 'Regno d’Italia (Pre-Patti Lateranensi 1929)' };
  }

  // ── 5. UCRAINA (Etmanato di Skoropadskyi, 29 apr 1918) ──
  if (
    (fid.startsWith('SOV_ADM1_UKR_') && fid !== 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' && fid !== 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' && fid !== 'SOV_ADM1_UKR_99_SEVASTOPOL') ||
    fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_UKR_')
  ) {
    const note = '31 Luglio 1918: Stato Ucraino — Etmanato di Pavlo Skoropadskyi (colpo di Stato 29 apr 1918, protettorato militare tedesco · UKR_HETMAN_1918).';
    return { ...res, o: 'UKR_HETMAN', fac: 'Asse', adminEntity: 'Stato Ucraino — Etmanato di Skoropadskyi (Co-flag GER)', note, historicalContext: note };
  }

  // ── 6. GUERRA CIVILE RUSSA (DON, KOMUCH, LEGIONE CECOSLOVACCA, OMSK, MURMANSK, STAVROPOL', TRANSCASPIA vs. ARKHANGELSK/KAZAN'/EKATERINODAR SOV!) ──
  if (fid === 'SOV_ADM1_RUS_17_ROSTOV_OBLAST') {
    const note = '31 Luglio 1918: Grande Armata del Don (Atamano Pëtr Krasnov dal 18 mag, DON_1918) — Rostov occupata dai tedeschi l’8 maggio 1918 (co-flag GER).';
    return { ...res, o: 'DON_REP', fac: 'Neutrale', adminEntity: 'Repubblica del Don — Krasnov (Rostov GER 8 Mag · Co-flag GER)', note, historicalContext: note };
  }
  if (RUS_WHITE_JUL1918_FIDS.has(fid)) {
    const isMurmansk = fid.startsWith('SOV_NW_RUS_') || fid === 'FIN_HIST_262_PETSAMO_DISTRICT';
    const isTranscaspia = fid === 'SOV_ADM1_TKM_160_BALKAN' || fid === 'SOV_ADM1_TKM_161_AHAI' || fid === 'SOV_ADM1_TKM_164_MARY';
    const isKomuch = ['SOV_ADM1_RUS_20_SAMARA_OBLAST', 'SOV_ADM1_RUS_61_ULYANOVSK_OBLAST', 'SOV_ADM1_RUS_79_BASHKORTOSTAN', 'SOV_ADM1_RUS_77_ORENBURG_OBLAST'].includes(fid);
    const note = isMurmansk
      ? '31 Luglio 1918: Murmansk e Kola accolgono contingenti alleati (UK/FRA/USA giu–lug 1918; Arkhangelsk resta ancora bolscevica fino all’1–2 ago!).'
      : isTranscaspia
        ? '31 Luglio 1918: Governo Provvisorio Transcaspico antibolscevico ad Ašchabad (costituito l’11–12 luglio 1918).'
        : isKomuch
          ? '31 Luglio 1918: Komuch (Samara 8 giu, Orenburg 3 lug, Ufa 4 lug, Simbirsk 22 lug) — Kazan’ resta ancora bolscevica fino al 6–7 agosto!'
          : fid === 'SOV_ADM1_RUS_12_SVERDLOVSK_OBLAST'
            ? '31 Luglio 1918: Ekaterinburg presa dalla Legione Cecoslovacca e dai Bianchi il 25 luglio, una settimana dopo l’esecuzione dei Romanov (16–17 lug).'
            : fid === 'SOV_ADM1_RUS_54_STAVROPOL_KRAI'
              ? '31 Luglio 1918: Seconda Campagna del Kuban (Denikin) — Stavropol’ presa il 21 lug (Ekaterinodar resta ancora rossa fino al 15–17 ago!).'
              : fid === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI'
                ? '31 Luglio 1918: Legione Cecoslovacca a Vladivostok dal 29 giu (NO sbarco massiccio JAP/USA fino ad agosto 1918!).'
                : '31 Luglio 1918: Governo Provvisorio Siberiano (Omsk, 7 giu) / Legione Cecoslovacca (NO Direttorio Ufa fino al 23 set né Kolčak fino al 18 nov!).';
    return {
      ...res,
      o: 'RUS_WHITE',
      fac: 'Neutrale',
      adminEntity: isMurmansk
        ? 'Murmansk / Kola — Sbarco Alleato (Co-flag UK · Pre-Arkhangelsk)'
        : isTranscaspia
          ? 'Governo Provvisorio Transcaspico — Ašchabad (11–12 Lug 1918)'
          : isKomuch
            ? 'Komuch — Comitato Assemblea Costituente (Samara / Simbirsk / Ufa)'
            : 'Governo Provvisorio Siberiano / Legione Cecoslovacca (Pre-Kolčak)',
      note,
      historicalContext: note,
    };
  }
  if (
    fid === 'SOV_ADM1_RUS_26_ARKHANGELSK_OBLAST' ||
    fid === 'SOV_ADM1_RUS_44_NENETS_AUTONOMOUS_OKRUG' ||
    fid === 'SOV_ADM1_RUS_23_TATARSTAN' ||
    fid === 'SOV_ADM1_RUS_15_PERM_KRAI' ||
    fid === 'SOV_ADM1_RUS_13_VOLGOGRAD_OBLAST' ||
    fid === 'SOV_ADM1_RUS_39_KRASNODAR_KRAI' ||
    fid === 'SOV_ADM1_BLR_101_VITEBSK' ||
    fid === 'SOV_ADM1_RUS_55_TUVA'
  ) {
    const note =
      fid === 'SOV_ADM1_RUS_26_ARKHANGELSK_OBLAST' || fid === 'SOV_ADM1_RUS_44_NENETS_AUTONOMOUS_OKRUG'
        ? '31 Luglio 1918 (anti-anacronismo): Arkhangelsk è ANCORA bolscevica — il golpe e lo sbarco alleato avverranno domani-dopodomani (1–2 agosto 1918)!'
        : fid === 'SOV_ADM1_RUS_23_TATARSTAN'
          ? '31 Luglio 1918 (anti-anacronismo): Kazan’ è ancora in mano all’Armata Rossa (cadrà ai bianchi e cecoslovacchi il 6–7 agosto 1918!).'
          : fid === 'SOV_ADM1_RUS_39_KRASNODAR_KRAI'
            ? '31 Luglio 1918 (anti-anacronismo): Ekaterinodar (Kuban’) è ancora rossa — Denikin la conquisterà solo il 15–17 agosto 1918!'
            : '31 Luglio 1918: RSFS Russa — 1ª Costituzione (10 lug), rivolta SR stroncata (6–7 lug), NO Terrore Rosso formale fino a settembre!';
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'RSFS Russa — Armata Rossa (RUS_SFSR_1918)', note, historicalContext: note };
  }

  // ── 7. CAUCASO (Trattati di Poti 28 Mag & Batum 4 Giu · Collasso Comune di Baku 31 Lug!) & ASIA CENTRALE ──
  if (BUKHARA_EMIR_JUL1918_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Monarchia Manghit · Alim Khan)' };
  }
  if (KHIVA_JUL1918_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Corasmia · Junaid Khan)' };
  }
  if (
    fid === 'SOV_ADM1_GEO_111_ADJARA' ||
    fid === 'SOV_ADM1_AZE_128_NAKHCHIVAN_AUTONOMOUS_REPUBLIC' ||
    fid === 'TRA22' || fid === 'TRA23' || fid === 'TRA24' || fid === 'TR905'
  ) {
    const note = '31 Luglio 1918: Batum, Kars, Ardahan e Nakhchivan sotto occupazione militare ottomana (Trattato di Batum, 4 giugno 1918).';
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Caucaso (Trattato di Batum, 4 Giu 1918)', note, historicalContext: note };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    return { ...res, o: 'GEO_DR', fac: 'Neutrale', adminEntity: 'Repubblica Democratica di Georgia (26 Mag · Trattato di Poti GER)' };
  }
  if (fid.startsWith('SOV_ADM1_ARM_')) {
    return { ...res, o: 'ARM_DR', fac: 'Neutrale', adminEntity: 'Prima Repubblica d’Armenia (28 Mag · Trattato di Batum)' };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    const note = '31 Luglio 1918: Repubblica Democratica d’Azerbaigian (capitale provvisoria Ganja, 1ª bandiera ROSSA AZE_1918_JUN). Proprio oggi cade/si dimette la Comune di Baku bolscevica — NO Dittatura Centrocaspica (1° ago) né britannici (4 ago)!';
    return { ...res, o: 'AZE_DR', fac: 'Neutrale', adminEntity: 'Repubblica Democratica d’Azerbaigian — Ganja (AZE_1918_JUN + Co-flag TUR)', note, historicalContext: note };
  }
  if (res.o === 'SOV') {
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'RSFS Russa — 1ª Costituzione (10 Lug · RUS_SFSR_1918)' };
  }

  // ── 8. IMPERO OTTOMANO, MEDIO ORIENTE (PRE-MEGIDDO! ZERO SYR_OETA!) & ARABIA ──
  if (
    OTTOMAN_MID_EAST_JUL1918_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const note = '31 Luglio 1918 (anti-anacronismo): Battaglia di Megiddo solo a settembre! Siria, Libano, Transgiordania, Palestina sett., Alessandretta, Vilayet di Mosul e Kirkuk sono TUTTI ancora ottomani (Sultano Mehmed VI / Talat Pascià).';
    const overrideName =
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Impero Ottomano)' :
      fid === 'HB_TRANSJORDAN' ? 'Transgiordania / Amman (Vilayet di Siria — Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQKI' ? 'Kirkuk (Vilayet di Mosul — Impero Ottomano)' :
      res.name;
    return { ...res, o: 'TUR', fac: 'Asse', name: overrideName, adminEntity: 'Impero Ottomano — Pre-Megiddo (Mehmed VI / Talat)', note, historicalContext: note };
  }
  if (PALESTINE_UK_JUL1918_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Linea Giaffa–Gerusalemme–Gerico (31 Lug 1918)' };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_LUG_1918, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Sultano Mehmed VI (4 Lug · Talat Gran Visir)' };
  }

  // ── 9. MONGOLIA (MON_1911), CINA & PERSIA ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (KMT_JUL1918_FIDS.has(fid)) {
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo di Canton — Protezione Costituzionale (5 Colori)' };
  }
  if (BEIYANG_FIDS_JUL1918.has(fid)) {
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: fid === 'CHN_SHANDONG'
        ? 'Cina — Shandong (Qingdao Occupata dal Giappone)'
        : 'Repubblica di Cina — Governo Beiyang (Feng Guozhang / Duan Qirui)',
    };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (fid === 'IRN_GIL' || (fid.startsWith('IRN_') && res.o === 'IRN')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Dinastia Qajar · Ahmad Shah)' };
  }

  // ── 10. RESTO DEL MONDO (Lettow-Vorbeck in Mozambico, 5 belligeranti centroamericane, Irlanda unita, AFG_1901) ──
  if (fid === 'FI200') {
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Isole Åland — Contese tra Finlandia e Svezia' };
  }
  if (fid.startsWith('FI') && res.o === 'FIN') {
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Finlandia — Vittoria Bianca / Reggente Svinhufvud (FIN_1918)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Canc. Hertling · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Pre-Dáil Éireann 21 Gen 1919)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato Britannico (EGY_1914)" };
  }
  if (fid === 'ES_RIF') {
    return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco' };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Protettorato dell'Africa Orientale Britannica (Pre-Kenya 1920)" };
  }
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo)' };
  }
  if (fid === 'HIST_XX_MOZAMBIQUE' || fid === 'HIST_XX_TANZANIA') {
    const note = fid === 'HIST_XX_MOZAMBIQUE'
      ? '31 Luglio 1918: la colonna tedesca del Gen. Paul von Lettow-Vorbeck conduce una tenace guerriglia all’interno del Mozambico portoghese (rientro nell’Africa Orientale Tedesca a settembre; resa 25 nov!).'
      : '31 Luglio 1918: Africa Orientale Tedesca occupata dall’Intesa mentre Lettow-Vorbeck opera ancora in Mozambico.';
    return { ...res, o: res.o, fac: res.fac, note, historicalContext: note };
  }
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid.startsWith('IQ')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Mesopotamia — Occupazione Militare Britannica (Basra / Baghdad / Samarra)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_JUL1918.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Senussia)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Emiro Habibullah Khan · AFG_1901)" };
  }
  if (res.o === 'ITA') {
    const itaName =
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale (Val di Ledro / Ala / Avio — ITA)' :
      fid === 'ITH32' ? 'Vicenza / Bassano / Asiago Sud (ITA)' :
      fid === 'ITH34' ? 'Treviso — Destra Piave (Montello / Nervesa — Post-Solstizio)' :
      fid === 'ITH35' ? 'Venezia — Destra Piave / Laguna / Chioggia (ITA)' :
      res.name;
    const itaNote =
      fid === 'ITH20_WWI_SW'
        ? '31 Luglio 1918: lembo sud-occidentale del Trentino (Val di Ledro / Bezzecca, Ala, Avio) saldamente in mano italiana; Trento, Riva del Garda e Rovereto restano austro-ungariche (NO Saint-Germain 1919!).'
        : fid === 'ITH32'
          ? '31 Luglio 1918: Vicenza, Schio, Bassano e versante sud dell’Altopiano sotto controllo italiano dopo la difesa del giugno 1918; Asiago Nord resta austro-ungarico.'
          : fid === 'ITH34'
            ? '31 Luglio 1918: Destra Piave trevigiana (Grappa, Montello, Nervesa, Treviso) consolidata dopo la vittoria difensiva del Solstizio (15–23 giu 1918).'
            : fid === 'ITH35'
              ? '31 Luglio 1918: Venezia, Mestre, Lido, Cavallino e Chioggia italiane; riconquistato il saliente del Basso Piave tra Piave Vecchia e Piave Nuovo (2–6 lug 1918), mentre la sinistra Piave resta austro-ungarica.'
              : res.note;
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      name: itaName,
      adminEntity: "Regno d'Italia (Linea del Piave · Post-Solstizio · Gov. Orlando)",
      note: itaNote,
      historicalContext: itaNote,
    };
  }
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Controffensiva Aisne–Marne · 31 Lug 1918)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Neutrale nella WWI)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Alleati', adminEntity: 'Regno di Grecia (Re Alessandro · PM Venizelos · Macedonia Or. BUL)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Pre-Svalbard 1920)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA)' };
  if (res.o === 'GTM' || res.o === 'NIC' || res.o === 'CRI' || res.o === 'HAI' || res.o === 'HND') {
    return { ...res, o: res.o, fac: 'Alleati' };
  }

  return res;
}
