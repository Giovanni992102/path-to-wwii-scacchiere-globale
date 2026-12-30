/**
 * Override Geopolitici e ADM1 — Scenario 31 Marzo 1918 (Step 106, nuova prima tappa cronologica assoluta, 107 fasi).
 *
 * Architettura anti-leak:
 * - applyMar1918Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Trattati vigenti: Brest-Litovsk con UNR (9 feb) e RSFS Russa (3 mar / rat. 15 mar), preliminare di Buftea (5 mar).
 * - Operazione Michael (21–31 mar): saliente di Piccardia (Péronne, Bapaume, Noyon, Albert, Montdidier 27 mar), Amiens minacciata;
 *   NO Operazione Georgette (9 apr) né Blücher-Yorck (27 mag).
 * - Guerra Civile Finlandese aperta: FIN_RED (Helsinki/Turku/Vyborg/Tampere assediata fino al 6 apr) vs FIN (Vaasa/Mannerheim, FIN_1917);
 *   Isole Åland presidiate GER (5 mar, NO sbarco a Hanko fino al 3 apr).
 * - Operazione Faustschlag: GER su Estonia (procl. 24 feb), Lettonia, Lituania (16 feb Vytis), Bielorussia (BNR 25 mar), Polonia Congresso.
 * - UNR (Rada Centrale, NO Etmanato Skoropadskyi fino al 29 apr!): Kiev (1–2 mar) e Odessa (12–13 mar) con GER/AHE;
 *   Charkov, Donbas, Crimea (RSS Tauride 19–21 mar), Rostov, Arkhangelsk, Siberia e Transcaspia RESTANO SOV!
 * - Armata dei Volontari (Kornilov vivo fino al 13 apr!) in marcia nel Kuban (SOV_ADM1_RUS_19_ADYGEA).
 * - Repubblica Democratica Moldava (6 feb N.S.): ancora formalmente indipendente (unione con la Romania solo 9 apr N.S.!).
 * - Sejm Transcaucasico (TCDF): presidia ancora Batum, Kars, Ardahan, Artvin e Iğdır; Trebisonda (24 feb) ed Erzurum (12 mar) cadute agli ottomani;
 *   Giornate di Marzo a Baku (30 mar – 2 apr, co-flag SOV).
 * - Medio Oriente: Gerusalemme/Giaffa/Gerico UK + Prima Incursione in Transgiordania (Amman); Siria/Libano/Transgiordania/Mosul/Yemen N. TUR (Mehmed V vivo!).
 * - Americhe: Guatemala, Nicaragua, Costa Rica, Haiti e Honduras ANCORA NEUTRALI (dichiarazioni di guerra apr–lug 1918!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_MAR_1918 } from './historySteps';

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

// Belgio libero SOLO nel saliente dell'Yser (Ypres / Diksmuide / Veurne)
const BEL_YSER_ONLY_MAR1918 = new Set(['BE252', 'BE253', 'BE258']);

// Territori tedeschi di frontiera pre-Versailles + Posnania
const GER_FRONTIER_MAR1918_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Francia NE occupata (Nord/Lille, Aisne/Laon/Noyon, Ardennes) + Lussemburgo
const GER_WEST_OCC_MAR1918_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33', // Alsazia-Lorena (Impero Tedesco)
  'FRE11',                   // Nord (Lille / Douai / Cambrai / Valenciennes)
  'FRE21',                   // Aisne (Saint-Quentin / Laon / base Operazione Michael)
  'FRF21',                   // Ardennes (Sedan / Mézières)
  'LU000',                   // Granducato del Lussemburgo
]);

// Polonia del Congresso (occupazione tedesca — Consiglio di Reggenza, co-flag POL)
const GER_CONGRESS_POLAND_MAR1918_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Polonia asburgica (Governatorato di Lublino / Kielce -> AHE con co-flag POL)
const AHE_POLAND_LUBLIN_MAR1918_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia intera (Cracovia + Galizia Occ. + 48 powiats orientali inclusa Lwów -> 100% AHE)
const AHE_GALICIA_MAR1918_FIDS = new Set([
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

// Fronte italiano post-Caporetto (Piave — pre-Solstizio 15 giu!)
const AHE_ITALY_FRONT_MAR1918_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH32_WWI_NORTH', 'ITH33', 'ITH34_WWI_EAST', 'ITH35_WWI_EAST', 'ITH41', 'ITH42', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania occupata: nord/centro AHE, sud-ovest ITA, Coriza FRA
const ALB_AHE_MAR1918_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_MAR1918_FIDS = new Set(['AL032', 'AL033', 'AL035']);

// Valacchia & Dobrugia settentrionale (Trattato preliminare di Buftea, 5 mar 1918)
const GER_ROMANIA_OCC_MAR1918_FIDS = new Set(['RO221', 'RO222', 'RO223', 'RO225']);

// Cadrilater + Tracia Occ. + Macedonia greca orientale occupata BUL
const BUL_EXTRA_MAR1918_FIDS = new Set([
  'BG325', 'BG332',
  'EL511', 'EL512', 'EL513',
  'EL514', 'EL515', 'EL526',
]);

// Repubblica Socialista dei Lavoratori di Finlandia (Helsinki, Turku, Vyborg, Tampere assediata)
const FIN_RED_MAR1918_FIDS = new Set([
  'FI1B1', 'FIN_HIST_HANKO', 'FIN_HIST_PORKKALA', 'FIN_HIST_SUURSAARI',
  'FI1C1', 'FI1C2', 'FI1C3', 'FI1C4', 'FI1C5',
  'FI196', 'FI197',
  'FIN_HIST_259_VYBORGSKY_DISTRICT',
]);

// Ober Ost Bielorussia (tranne Vitebsk SOV)
const GER_OBER_OST_BLR_MAR1918_FIDS = new Set([
  'SOV_ADM1_BLR_100_GOMEL', 'SOV_ADM1_BLR_102_MOGILEV', 'SOV_ADM1_BLR_103_MINSK', 'SOV_BYAHOML_BSSR',
]);

// Bessarabia — Repubblica Democratica Moldava (6 feb N.S. · unione alla Romania solo 9 apr N.S.!)
const MDA_DR_BESSARABIA_MAR1918_FIDS = new Set([
  'ROM_BES_JUD_HOTIN',
  'ROM_BES_JUD_SOROCA',
  'ROM_BES_JUD_BALTI',
  'ROM_BES_JUD_ORHEI',
  'ROM_BES_JUD_LAPUSNA',
  'ROM_BES_JUD_TIGHINA',
  'ROM_BES_JUD_CAHUL',
  'ROM_BES_JUD_CETATEA_ALBA',
  'ROM_BES_JUD_ISMAIL',
]);

// Ucraina ancora sovietica al 31 marzo 1918 (Charkov, Donbas, Crimea/RSS Tauride, Ekaterinoslav/Zaporizhia)
const UKR_SOV_MAR1918_FIDS = new Set([
  'SOV_ADM1_UKR_85_KHARKIV_OBLAST',
  'SOV_ADM1_UKR_86_LUHANSK_OBLAST',
  'SOV_ADM1_UKR_87_DONETSK_OBLAST',
  'SOV_ADM1_UKR_88_ZAPORIZHIA_OBLAST',
  'SOV_ADM1_UKR_96_DNIPROPETROVSK_OBLAST',
  'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA',
  'SOV_ADM1_UKR_99_SEVASTOPOL',
]);

// Emirato di Bukhara (Alim Khan — spedizione Kolesov respinta ~25 mar!)
const BUKHARA_EMIR_MAR1918_FIDS = new Set([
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
const KHIVA_MAR1918_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Palestina centro-meridionale occupata UK (Giaffa, Gerusalemme, Gerico — Prima Incursione in Transgiordania in corso!)
const PALESTINE_UK_MAR1918_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
]);

// Palestina N., Transgiordania (Prima Incursione UK su Amman in corso), Siria, Libano, Alessandretta, Mosul, Kirkuk, Yemen N. -> TUR!
const OTTOMAN_MID_EAST_MAR1918_TUR_FIDS = new Set([
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN',
  'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const KMT_MAR1918_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

const BEIYANG_FIDS_MAR1918 = new Set([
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

const LIBYA_FREE_SENUSSI_MAR1918 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

export function applyMar1918Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (Split watertight 31 Mar 1918: Nieuwpoort -> Pfetterhouse / Confine Svizzero!) ──
  if (fid === 'FR_HIST_POCHE_DUNKERQUE' || fid === 'FRE11_WWI_WEST') {
    const note = '31 Marzo 1918: Dunkerque, Hazebrouck e Bailleul restano saldamente alleate per tutta la WWI (l’estremo occidentale del dipartimento del Nord non fu mai occupato dai tedeschi).';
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
  if (fid === 'FRE21_WWI_SOUTH') {
    const note = '31 Marzo 1918 (anti-anacronismo): Soissons e Château-Thierry sono ancora saldamente francesi (Blücher–Yorck scatterà solo il 27 maggio 1918!).';
    return { ...res, o: 'FRA', fac: 'Alleati', name: 'Aisne Sud (Soissons / Château-Thierry — FRA)', adminEntity: 'Terza Repubblica Francese — Aisne Meridionale', note, historicalContext: note };
  }
  if (fid === 'FRF12_WWI_WEST') {
    const note = '31 Marzo 1918: Thann, Saint-Amarin e Dannemarie (Alta Alsazia occidentale) sono tenute dalla Francia dall’agosto 1914 fino al confine svizzero di Pfetterhouse.';
    return { ...res, o: 'FRA', fac: 'Alleati', name: 'Alta Alsazia Ovest (Thann / Dannemarie — FRA)', adminEntity: 'Terza Repubblica Francese — Alsazia Liberata (1914–1918)', note, historicalContext: note };
  }
  if (
    fid === 'FRE12_WWI_EAST' ||
    fid === 'FRE23_WWI_EAST' ||
    fid === 'FRE22_WWI_NE' ||
    fid === 'FRF23_WWI_NORTH' ||
    fid === 'FRF32_WWI_NE' ||
    fid === 'FRF31_WWI_NORTH' ||
    fid === 'BE252_WWI_EAST' ||
    fid === 'BE253_WWI_EAST'
  ) {
    const isBel = fid.startsWith('BE');
    const note =
      fid === 'FRE23_WWI_EAST' ? '31 Marzo 1918 (Operazione Michael): Péronne, Albert, Ham e Montdidier (27 mar) occupate dall’Impero Tedesco (sfondamento di 50–65 km verso Amiens!).' :
      fid === 'FRE22_WWI_NE' ? '31 Marzo 1918 (Operazione Michael): Noyon (25 mar) e Lassigny occupate dall’Impero Tedesco.' :
      fid === 'FRE12_WWI_EAST' ? '31 Marzo 1918: settore Lens–Liévin–Bapaume occupato dall’Impero Tedesco (NO Operazione Georgette fino al 9 apr!).' :
      fid === 'FRF23_WWI_NORTH' ? '31 Marzo 1918: trincee a nord di Reims (Brimont, Moronvilliers, Tahure, Massiges) tenute dai tedeschi.' :
      fid === 'FRF32_WWI_NE' ? '31 Marzo 1918: Saliente di Saint-Mihiel e pianura della Woëvre occupati dall’Impero Tedesco dal settembre 1914 (liberato dagli USA nel set 1918).' :
      fid === 'FRF31_WWI_NORTH' ? '31 Marzo 1918: bacino minerario di Briey–Longwy occupato dall’Impero Tedesco dall’agosto 1914.' :
      '31 Marzo 1918: settore orientale dell’Yser/Passchendaele occupato dall’Impero Tedesco.';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name:
        fid === 'FRE12_WWI_EAST' ? 'Pas-de-Calais Est (Lens / Bapaume)' :
        fid === 'FRE23_WWI_EAST' ? 'Somme Est (Péronne / Albert / Montdidier)' :
        fid === 'FRE22_WWI_NE' ? 'Oise Nord-Est (Noyon / Lassigny)' :
        fid === 'FRF23_WWI_NORTH' ? 'Marne Nord (Brimont / Tahure / Massiges)' :
        fid === 'FRF32_WWI_NE' ? 'Meuse NE — Saliente di Saint-Mihiel' :
        fid === 'FRF31_WWI_NORTH' ? 'Meurthe-et-Moselle Nord (Briey / Longwy)' :
        fid === 'BE252_WWI_EAST' ? 'Arr. Diksmuide Est (Yser Tedesco)' :
        fid === 'BE253_WWI_EAST' ? 'Arr. Ieper Est (Passchendaele / Wervik)' :
        res.name,
      adminEntity: isBel
        ? 'Impero Tedesco — Fiandre Occidentali Occupate (31 Mar 1918)'
        : 'Impero Tedesco — Territorio Francese Occupato (31 Mar 1918)',
      note,
      historicalContext: note,
    };
  }
  if (BEL_YSER_ONLY_MAR1918.has(fid)) {
    return {
      ...res,
      o: 'BEL',
      fac: 'Alleati',
      adminEntity: 'Regno del Belgio — Saliente dell’Yser (Re Alberto I · 31 Mar 1918)',
      note: '31 Marzo 1918: unico lembo belga non occupato (Nieuwpoort, Veurne/De Panne, Diksmuide Ovest, Ypres Ovest). Operazione Georgette nelle Fiandre scatterà solo il 9 aprile!',
      historicalContext: '31 Marzo 1918: saliente belga dell’Yser prima di Operazione Georgette.',
    };
  }
  if (GER_WEST_OCC_MAR1918_FIDS.has(fid) || (fid.startsWith('BE') && fid !== 'BE336')) {
    const isAlsace = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33';
    const note = isAlsace
      ? '31 Marzo 1918: Alsazia-Lorena ancora parte dell’Impero Tedesco (Kaiser Guglielmo II — GER_1871).'
      : fid === 'FRE21'
        ? '31 Marzo 1918: base orientale dell’Operazione Michael (Saint-Quentin, Laon, Noyon appena ripresa — NO Blücher-Yorck verso la Marna fino al 27 maggio!).'
        : '31 Marzo 1918: territorio occupato dall’Impero Tedesco (NO Operazione Georgette sulle Fiandre fino al 9 aprile!).';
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
        : 'Impero Tedesco — Occupazione Militare sul Fronte Occidentale (31 Mar 1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'FRE23') {
    const note = '31 Marzo 1918 (Operazione Michael): sfondamento tedesco di 50–65 km in Piccardia (Péronne, Albert, Montdidier 27 mar) — la linea arresta i tedeschi alle porte di Amiens (Moreuil / Villers-Bretonneux)!';
    return { ...res, o: 'FRA', fac: 'Alleati', name: 'Somme / Amiens (Saliente Operazione Michael — 31 Mar 1918)', adminEntity: 'Terza Repubblica Francese — Settore di Amiens (Coord. Foch 26 Mar)', note, historicalContext: note };
  }
  if (fid === 'FRE22' || fid === 'FRE12' || fid === 'FRF31') {
    const note =
      fid === 'FRE22'
        ? '31 Marzo 1918: settore dell’Oise con Noyon appena riconquistata dai tedeschi durante l’Operazione Michael; Parigi bersagliata dal Paris-Geschütz (23 mar).'
        : fid === 'FRE12'
          ? '31 Marzo 1918: Bapaume ripresa dai tedeschi in Michael; Arras e il Passo di Calais restano alleati (NO Georgette fino al 9 apr!).'
          : '31 Marzo 1918: Nancy, Toul e Lunéville saldamente francesi.';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Clemenceau · Mar. Foch 26 Mar)', note, historicalContext: note };
  }
  if (fid === 'DK_NORDSLESVIG' || GER_FRONTIER_MAR1918_FIDS.has(fid)) {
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

  // ── 2. FINLANDIA (GUERRA CIVILE FINLANDESE APERTA: FIN_RED vs FIN Vaasa + Åland GER!) ──
  if (fid === 'FI200') {
    const note = '31 Marzo 1918: dopo uno sbarco svedese a febbraio, truppe dell’Impero Tedesco occupano le Isole Åland dal 5 marzo (NO sbarco a Hanko fino al 3 aprile 1918!).';
    return { ...res, o: 'GER', fac: 'Asse', name: 'Isole Åland (Presidio Tedesco — 5 Mar 1918)', adminEntity: 'Impero Tedesco — Presidio delle Isole Åland (Co-flag FIN)', note, historicalContext: note };
  }
  if (FIN_RED_MAR1918_FIDS.has(fid)) {
    const note = fid === 'FI197'
      ? '31 Marzo 1918: infuria la decisiva Battaglia di Tampere (la città cadrà ai Bianchi solo il 6 aprile 1918!).'
      : fid === 'FIN_HIST_HANKO'
        ? '31 Marzo 1918 (anti-anacronismo): Hanko è ancora rossa — lo sbarco della Divisione tedesca del Baltico avverrà solo il 3 aprile 1918!'
        : '31 Marzo 1918: Repubblica Socialista dei Lavoratori di Finlandia (Helsinki, Turku, Vyborg — bandiera rossa semplice FIN_RED_1918).';
    return { ...res, o: 'FIN_RED', fac: 'Comintern', adminEntity: 'Repubblica Socialista dei Lavoratori di Finlandia (FIN_RED_1918)', note, historicalContext: note };
  }
  if (fid === 'FIN_HIST_262_PETSAMO_DISTRICT' || fid === 'FIN_HIST_262_KALASTAJASAARENTO') {
    const note = '31 Marzo 1918: Petsamo resta ancora in territorio russo/RSFSR (ceduto alla Finlandia solo col Trattato di Tartu nel 1920) — presenza britannica su Kola/Murmansk.';
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'RSFS Russa — Settore di Petsamo / Kola (Co-flag UK)', note, historicalContext: note };
  }
  if (fid.startsWith('FI') && res.o === 'FIN') {
    const note = '31 Marzo 1918: Senato di Vaasa / Finlandia Bianca (Gen. Mannerheim) — bandiera rossa col leone d’oro FIN_1917 (NO croce nordica blu fino al 29 maggio 1918!).';
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Finlandia — Senato di Vaasa (Mannerheim · FIN_1917)', note, historicalContext: note };
  }

  // ── 3. OPERAZIONE FAUSTSCHLAG / OBER OST TEDESCO (Baltici, Bielorussia BNR, Polonia Congresso, Valacchia) ──
  if (
    fid.startsWith('EE') ||
    fid.startsWith('LV') ||
    fid.startsWith('LT') ||
    fid.startsWith('PL_KRESY_BLR_') ||
    GER_OBER_OST_BLR_MAR1918_FIDS.has(fid) ||
    GER_CONGRESS_POLAND_MAR1918_FIDS.has(fid) ||
    GER_ROMANIA_OCC_MAR1918_FIDS.has(fid) ||
    fid.startsWith('RO31') ||
    fid.startsWith('RO32') ||
    fid.startsWith('RO41')
  ) {
    const note = fid.startsWith('EE')
      ? '31 Marzo 1918: Repubblica d’Estonia proclamata a Tallinn il 24 febbraio e occupata dalle truppe tedesche dal 25 febbraio (Narva 3–4 mar).'
      : fid.startsWith('LT')
        ? '31 Marzo 1918: Lituania proclamata il 16 febbraio sotto occupazione Ober Ost (insegna transitoria Vytis — NO tricolore confermato fino al 25 apr né Mindaugas II fino a lug!).'
        : fid.startsWith('LV')
          ? '31 Marzo 1918: Lettonia (Curlandia, Riga, Vidzeme, Latgale) interamente occupata dalla Germania (NO indipendenza fino al 18 nov 1918!).'
          : fid.startsWith('PL_KRESY_BLR_') || GER_OBER_OST_BLR_MAR1918_FIDS.has(fid)
            ? '31 Marzo 1918: Repubblica Popolare Bielorussa (BNR) proclamata a Minsk il 25 marzo sotto occupazione tedesca (tricolore bianco-rosso-bianco).'
            : fid === 'RO223' || fid === 'RO225'
              ? '31 Marzo 1918: Dobrugia Settentrionale ceduta preliminarmente dal Trattato di Buftea (5 mar — NO Trattato di Bucarest fino al 7 mag!).'
              : '31 Marzo 1918: territorio sotto occupazione tedesca dopo Operazione Faustschlag e Brest-Litovsk (3 mar).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: GER_CONGRESS_POLAND_MAR1918_FIDS.has(fid)
        ? 'Impero Tedesco — Polonia del Congresso (Consiglio di Reggenza · Co-flag POL)'
        : fid.startsWith('EE')
          ? 'Impero Tedesco — Ober Ost / Estonia (Procl. 24 Feb · Co-flag EST)'
          : fid.startsWith('LT')
            ? 'Impero Tedesco — Ober Ost / Lituania (Vytis · Co-flag LIT_VYTIS)'
            : fid.startsWith('PL_KRESY_BLR_') || GER_OBER_OST_BLR_MAR1918_FIDS.has(fid)
              ? 'Impero Tedesco — Ober Ost / Bielorussia (BNR 25 Mar · Co-flag BLR_BNR)'
              : 'Impero Tedesco — Ober Ost / Occupazione Orientale (GER_1871)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. IMPERO AUSTRO-UNGARICO MONOLITICO (Piave pre-Solstizio! ZERO CZE/HUN/SHS/POL/AUS/ZUNR/YUG!) ──
  if (
    AHE_ITALY_FRONT_MAR1918_FIDS.has(fid) ||
    AHE_GALICIA_MAR1918_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_MAR1918_FIDS.has(fid) ||
    ALB_AHE_MAR1918_FIDS.has(fid) ||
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
    const isItFront = AHE_ITALY_FRONT_MAR1918_FIDS.has(fid);
    const note = isItFront
      ? fid === 'ITH32_WWI_NORTH'
        ? '31 Marzo 1918 (post-Caporetto, pre-Solstizio): settore settentrionale dell’Altopiano di Asiago (Asiago, Gallio, Enego) sotto occupazione austro-ungarica (co-flag ITA).'
        : fid === 'ITH34_WWI_EAST'
          ? '31 Marzo 1918 (post-Caporetto, pre-Solstizio): riva sinistra del Piave in provincia di Treviso (Valdobbiadene, Conegliano, Vittorio Veneto, Oderzo) occupata dall’Impero Austro-Ungarico (co-flag ITA).'
          : fid === 'ITH35_WWI_EAST'
            ? '31 Marzo 1918 (post-Caporetto): Basso Piave in riva sinistra (San Donà, Caorle, Portogruaro) occupato dall’Impero Austro-Ungarico (co-flag ITA); striscia allagata di Cavazuccherina/Jesolo tra Piave Vecchia e Piave Nuovo contesa fino alla controffensiva del 2–6 lug 1918.'
            : '31 Marzo 1918 (post-Caporetto, pre-Solstizio 15 giu): linea ferma sul Piave — Pordenone, Belluno, Udine, Trento, Bolzano, Trieste, Gorizia, Istria e Fiume restano austro-ungariche.'
      : ALB_AHE_MAR1918_FIDS.has(fid)
        ? '31 Marzo 1918: Albania centro-settentrionale sotto occupazione militare austro-ungarica (co-flag ALB).'
        : '31 Marzo 1918: Impero Austro-Ungarico integro (Carlo I / Min. Est. Ottokar Czernin · AHE_1869).';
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
      adminEntity: AHE_POLAND_LUBLIN_MAR1918_FIDS.has(fid)
        ? 'Impero Austro-Ungarico — Governatorato di Lublino / Kielce (Co-flag POL)'
        : 'Impero Austro-Ungarico — Carlo I / Czernin (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. BALCANI, MOLDAVIA (RDM 6 FEB N.S. — PRE-UNIONE 9 APR N.S.!) & ROMANIA (BUFTEA 5 MAR) ──
  if (MDA_DR_BESSARABIA_MAR1918_FIDS.has(fid)) {
    const note = '31 Marzo 1918 (anti-anacronismo calendario): lo Sfatul Țării ha proclamato la Repubblica Democratica Moldava indipendente il 6 feb N.S.; il voto di unione alla Romania avverrà il 27 mar O.S. = 9 APRILE 1918 N.S.! Truppe romene già presenti (co-flag ROM).';
    return {
      ...res,
      o: 'MDA_DR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Democratica Moldava — Bessarabia (MDR_1918 · Co-flag ROM)',
      note,
      historicalContext: note,
    };
  }
  if (['RO211', 'RO212', 'RO213', 'RO214', 'RO216', 'RO224', 'RO226'].includes(fid)) {
    const note = '31 Marzo 1918: Trattato preliminare di Buftea (5 mar, NO Bucarest fino al 7 mag!) — la Romania (Re Ferdinando I / Marghiloman a Iași) conserva solo la Moldavia.';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Moldavia (Iași · Buftea 5 Mar)', note, historicalContext: note };
  }
  if (fid === 'MK005') {
    const note = '31 Marzo 1918: Bitola / Monastir è l’unico lembo serbo riconquistato sul Fronte di Salonicco (statico fino al 15 set 1918).';
    return { ...res, o: 'SER', fac: 'Alleati', name: 'Bitola / Monastir (Fronte di Salonicco — Regno di Serbia)', adminEntity: 'Regno di Serbia in Esilio — Monastir / Bitola (SER_1882)', note, historicalContext: note };
  }
  if (
    BUL_EXTRA_MAR1918_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    (fid.startsWith('MK') && fid !== 'MK005') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const note = fid === 'BG325' || fid === 'BG332'
      ? '31 Marzo 1918: Cadrilater (Dobrugia Meridionale) sotto amministrazione bulgara dopo Buftea (5 mar).'
      : '31 Marzo 1918: Regno di Bulgaria (Zar Ferdinando I · PM Vasil Radoslavov — NO Malinov fino a giugno!).';
    return { ...res, o: 'BUL', fac: 'Asse', adminEntity: 'Regno di Bulgaria (Ferdinando I / Radoslavov · Asse)', note, historicalContext: note };
  }
  if (ALB_ITA_MAR1918_FIDS.has(fid)) {
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Valona & Settore Meridionale Albanese (Co-flag ALB)' };
  }
  if (fid === 'AL034') {
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Francia — Repubblica di Korçë / Coriza (Co-flag ALB)' };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: 'Regno d’Italia (Pre-Patti Lateranensi 1929)' };
  }

  // ── 6. UCRAINA (UNR RADA CENTRALE vs. CHARKOV/DONBAS/CRIMEA SOV!) & MARCIA DI GHIACCIO KUBAN ──
  if (UKR_SOV_MAR1918_FIDS.has(fid)) {
    const isCrimea = fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' || fid === 'SOV_ADM1_UKR_99_SEVASTOPOL';
    const note = isCrimea
      ? '31 Marzo 1918 (anti-anacronismo): Crimea ancora sovietica (RSS della Tauride proclamata il 19–21 mar a Simferopol’ — invasione tedesca solo a metà aprile 1918!).'
      : '31 Marzo 1918 (anti-anacronismo): Charkov e il Donbas sono ANCORA in mano sovietica (cadranno agli austro-tedeschi solo ad aprile 1918!).';
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: isCrimea ? 'RSS della Tauride / RSFS Russa (SOV_1917)' : 'RSFS Russa — Charkov / Donbas (SOV_1917)', note, historicalContext: note };
  }
  if (
    fid.startsWith('SOV_ADM1_UKR_') ||
    fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_UKR_')
  ) {
    const isAheZone =
      ['SOV_ADM1_UKR_80_KHERSON_OBLAST', 'SOV_ADM1_UKR_90_MYKOLAIV_OBLAST', 'SOV_ADM1_UKR_92_VINNYTSIA_OBLAST', 'SOV_ADM1_UKR_93_KHMELNYTSKYI_OBLAST', 'SOV_MASSR_310_TRANSNISTRIA'].includes(fid) ||
      /^SOV_ADM1_UKR_(17[89]|18\d|19[0-5])_/.test(fid);
    const note = isAheZone
      ? '31 Marzo 1918: Repubblica Popolare Ucraina (UNR) nella zona d’occupazione austro-ungarica (Odessa 12–13 mar, Nikolaev, Kherson — NO Etmanato fino al 29 apr!).'
      : '31 Marzo 1918: Repubblica Popolare Ucraina (UNR — Rada Centrale, Quarto Universale 22 gen, Brest-Litovsk 9 feb, Kiev 1–2 mar con truppe GER — NO Etmanato!).';
    return {
      ...res,
      o: 'UKR_UNR',
      fac: 'Neutrale',
      adminEntity: isAheZone ? 'Repubblica Popolare Ucraina — UNR (Co-flag AHE)' : 'Repubblica Popolare Ucraina — UNR (Co-flag GER)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_RUS_19_ADYGEA') {
    const note = '31 Marzo 1918: Prima Campagna del Kuban ("Marcia di Ghiaccio") — l’Armata dei Volontari (Gen. Lavr Kornilov vivo fino al 13 apr!, Michail Alekseev) manovra a sud del fiume Kuban verso Ekaterinodar.';
    return {
      ...res,
      o: 'RUS_WHITE',
      fac: 'Neutrale',
      name: 'Kuban Meridionale / Adighezia (Marcia di Ghiaccio — Kornilov)',
      adminEntity: 'Armata dei Volontari — Gen. Lavr Kornilov (31 Mar 1918)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. ASIA CENTRALE (Bukhara & Khiva intatti) & CAUCASO (Sejm Transcaucasico + Giornate di Marzo a Baku!) ──
  if (BUKHARA_EMIR_MAR1918_FIDS.has(fid)) {
    const note = '31 Marzo 1918: Emirato di Bukhara intatto dopo il fallimento della spedizione bolscevica di Kolesov (pace ~25 mar 1918).';
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Monarchia Manghit · Alim Khan)', note, historicalContext: note };
  }
  if (KHIVA_MAR1918_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Corasmia · Junaid Khan)' };
  }
  if (
    fid.startsWith('SOV_ADM1_GEO_') ||
    fid.startsWith('SOV_ADM1_ARM_') ||
    fid.startsWith('SOV_ADM1_AZE_') ||
    fid === 'TRA22' || fid === 'TRA23' || fid === 'TRA24' || fid === 'TR905'
  ) {
    const isBaku = fid === 'SOV_ADM1_AZE_129_CONTIGUOUS_AZERBAIJAN';
    const isKarsBatum = ['SOV_ADM1_GEO_111_ADJARA', 'TRA22', 'TRA23', 'TRA24', 'TR905'].includes(fid);
    const note = isBaku
      ? '31 Marzo 1918: Giornate di Marzo in corso a Baku (30 mar – 2 apr) tra Soviet di Baku/Dashnak e milizie Musavat (NO Comune formale fino al 25 apr né 3 Repubbliche fino a mag!).'
      : isKarsBatum
        ? '31 Marzo 1918 (anti-anacronismo): benché assegnate agli ottomani a Brest-Litovsk, Batum, Kars e Ardahan sono ANCORA presidiate da forze transcaucasiche (cadranno solo ad aprile 1918!).'
        : '31 Marzo 1918: Commissariato / Sejm Transcaucasico riunito a Tbilisi (23 feb — NO Federazione 22 apr né 3 Repubbliche indipendenti 26–28 mag!).';
    return {
      ...res,
      o: 'TCDF',
      fac: 'Neutrale',
      adminEntity: isBaku
        ? 'Sejm Transcaucasico — Baku (Giornate di Marzo · Co-flag SOV)'
        : 'Commissariato / Sejm Transcaucasico (TCDF_1918 · Pre-Mag 1918)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. RSFS RUSSA (Mosca capitale 10–12 Mar, drappo rosso semplice SOV_1917, Murmansk UK, ZERO Komuch/TUV/RSSA Turkestan!) ──
  if (
    fid.startsWith('SOV_ADM1_') ||
    fid.startsWith('SOV_NW_RUS_') ||
    res.o === 'SOV'
  ) {
    const isMurmansk = fid.startsWith('SOV_NW_RUS_');
    const note = isMurmansk
      ? '31 Marzo 1918: primo piccolo contingente di Royal Marines britannici sbarcato a Murmansk il 6 marzo su accordo col Soviet locale (Arkhangelsk resta pienamente SOV fino ad ago!).'
      : fid === 'SOV_ADM1_RUS_17_ROSTOV_OBLAST'
        ? '31 Marzo 1918: Rostov (23–24 feb) e Novočerkassk (25 feb) tornate in mano sovietica (Repubblica Sovietica del Don — NO Krasnov fino a mag!).'
        : fid === 'SOV_ADM1_RUS_39_KRASNODAR_KRAI'
          ? '31 Marzo 1918: Ekaterinodar (Kuban) è ancora bolscevica — l’Armata dei Volontari di Kornilov si avvicina da sud!'
          : fid === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI'
            ? '31 Marzo 1918: unità navali giapponesi e britanniche a Vladivostok, ma NESSUNO sbarco massiccio ancora (prime truppe nipponiche il 4–5 apr!).'
            : fid === 'SOV_ADM1_RUS_34_TYUMEN_OBLAST'
              ? '31 Marzo 1918: l’ex zar Nicola II e i Romanov sono ancora confinati a Tobolsk (NO trasferimento a Ekaterinburg!).'
              : '31 Marzo 1918: RSFS Russa — capitale trasferita a Mosca (10–12 mar), PCR(b), RKKA, Trockij Comm. Guerra (14 mar); drappo rosso semplice SOV_1917 (NO sigla РСФСР fino al 14 apr!).';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: isMurmansk ? 'RSFS Russa — Murmansk / Kola (Royal Marines UK 6 Mar · Co-flag UK)' : 'RSFS Russa — Capitale Mosca (SOV_1917 Rosso Semplice)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. IMPERO OTTOMANO (Mehmed V ancora vivo!, Trebisonda 24 feb & Erzurum 12 mar, Medio Oriente pre-Megiddo) & ARABIA ──
  if (
    OTTOMAN_MID_EAST_MAR1918_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const note = fid === 'HB_TRANSJORDAN'
      ? '31 Marzo 1918: Prima Incursione Britannica in Transgiordania (Amman, 21 mar – 2 apr) in pieno svolgimento — il territorio resta sotto controllo ottomano.'
      : '31 Marzo 1918: Impero Ottomano (Sultano Mehmed V ancora vivo fino al 3 lug! · Enver–Talat–Djemal).';
    const overrideName =
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Impero Ottomano)' :
      fid === 'HB_TRANSJORDAN' ? 'Transgiordania / Amman (Prima Incursione UK · Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQKI' ? 'Kirkuk (Vilayet di Mosul — Impero Ottomano)' :
      res.name;
    return { ...res, o: 'TUR', fac: 'Asse', name: overrideName, adminEntity: 'Impero Ottomano — Sultano Mehmed V (Triumvirato)', note, historicalContext: note };
  }
  if (PALESTINE_UK_MAR1918_FIDS.has(fid)) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Giaffa / Gerusalemme / Gerico (Feb–Mar 1918)' };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_MAR_1918, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    const note =
      fid === 'TR901' ? '31 Marzo 1918: Trebisonda riconquistata dall’esercito ottomano il 24 febbraio 1918.' :
      fid === 'TRA11' ? '31 Marzo 1918: Erzurum riconquistata dall’esercito ottomano il 12 marzo 1918.' :
      fid === 'TRA12' ? '31 Marzo 1918: Erzincan riconquistata dagli ottomani nel febbraio 1918.' :
      res.note;
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Sultano Mehmed V (Ancora Vivo fino al 3 Lug!)', note, historicalContext: note };
  }

  // ── 10. MONGOLIA (MON_1911), CINA, PERSIA & RESTO DEL MONDO (CENTROAMERICA NEUTRALE!) ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (KMT_MAR1918_FIDS.has(fid)) {
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo di Canton — Sun Yat-sen (5 Colori)' };
  }
  if (BEIYANG_FIDS_MAR1918.has(fid)) {
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: fid === 'CHN_SHANDONG'
        ? 'Cina — Shandong (Qingdao Occupata dal Giappone)'
        : 'Repubblica di Cina — Governo Beiyang (Feng Guozhang / Duan Qirui PM 23 Mar)',
    };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (fid === 'IRN_GIL' || (fid.startsWith('IRN_') && res.o === 'IRN')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Dinastia Qajar · Ahmad Shah)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Canc. Hertling · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Pre-Dáil Éireann 21 Gen 1919)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato Britannico (EGY_1914 · Tre Mezzelune)" };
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
      ? '31 Marzo 1918: la colonna tedesca di Paul von Lettow-Vorbeck combatte ancora all’interno del Mozambico portoghese.'
      : '31 Marzo 1918: Africa Orientale Tedesca occupata dall’Intesa mentre Lettow-Vorbeck opera in Mozambico.';
    return { ...res, o: res.o, fac: res.fac, note, historicalContext: note };
  }
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid.startsWith('IQ')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Mesopotamia — Avanzata UK sull’Eufrate (Hīt 9 Mar · Khan al-Baghdadi 26 Mar)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_MAR1918.has(fid)) {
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
      fid === 'ITH34' ? 'Treviso — Destra Piave (Montello / Nervesa — ITA)' :
      fid === 'ITH35' ? 'Venezia — Destra Piave / Laguna / Chioggia (ITA)' :
      res.name;
    const itaNote =
      fid === 'ITH20_WWI_SW'
        ? '31 Marzo 1918: lembo sud-occidentale del Trentino (Val di Ledro / Bezzecca, Ala, Avio) saldamente presidiato dal Regio Esercito dal 1915–1916; Trento, Riva del Garda e Rovereto restano austro-ungariche (NO Saint-Germain 1919!).'
        : fid === 'ITH32'
          ? '31 Marzo 1918: settore meridionale del Vicentino (Vicenza, Schio, Bassano, pendici sud dell’Altopiano e Monte Pasubio) sotto difesa italiana; Asiago, Gallio ed Enego restano in mano austro-ungarica.'
          : fid === 'ITH34'
            ? '31 Marzo 1918: Destra Piave trevigiana (Monte Grappa, Montello, Nervesa, Treviso) tenuta dalla 4ª e 8ª Armata italiana (post-Caporetto, pre-Solstizio 15 giu).'
            : fid === 'ITH35'
              ? '31 Marzo 1918: Venezia, Mestre, Lido, Cavallino–Treporti, Caposile e Chioggia saldamente in mano italiana sulla Destra Piave; la riva sinistra (San Donà, Caorle, Portogruaro) è occupata dall’Impero Austro-Ungarico.'
              : res.note;
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      name: itaName,
      adminEntity: "Regno d'Italia (Linea del Piave Post-Caporetto · Gov. Orlando)",
      note: itaNote,
      historicalContext: itaNote,
    };
  }
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Operazione Michael · 31 Mar 1918)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Neutrale nella WWI)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Alleati', adminEntity: 'Regno di Grecia (Re Alessandro · PM Venizelos · Macedonia Or. BUL)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Pre-Svalbard 1920)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA)' };
  // ANTI-ANACRONISMO: ZERO dichiarazioni di guerra contro la Germania prima di aprile–luglio 1918!
  if (res.o === 'GTM' || res.o === 'NIC' || res.o === 'CRI' || res.o === 'HAI' || res.o === 'HND') {
    return { ...res, o: res.o, fac: 'Neutrale' };
  }

  return res;
}
