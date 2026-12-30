/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1917 (Step 107, nuova prima tappa cronologica assoluta, 108 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1917Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Russia Sovietica (Sovnarkom Lenin/Trockij, 7 nov N.S.): capitale PIETROGRADO, calendario giuliano, Ceka (20 dic),
 *   drappo rosso semplice SOV_1917 (NO RKKA, NO Mosca, NO sigla РСФСР, NO scioglimento Assemblea Costituente!).
 * - Armistizio di Brest-Litovsk (15 dic — SOLO armistizio, NON trattato del 3 mar 1918!):
 *   GER occupa isole estoni (EE004_WWI_ISLANDS, Operazione Albion), Riga (3 set), Lituania (Taryba 11 dic),
 *   Polonia del Congresso e Bielorussia/Volinia occidentale (fino a Pinsk/Baranoviči — NO Minsk!);
 *   AHE occupa Galizia (Tarnopol/Lwów) e Bucovina;
 *   Estonia continentale, Latgale, Minsk, Ucraina e Crimea NON sono ancora occupate dai tedeschi (Faustschlag: 18 feb 1918!).
 * - Finlandia 100% unita (6 dic / riconosciuta Sovnarkom 31 dic, FIN_1917 — ZERO Guerra Civile / FIN_RED!).
 * - Autonomie: UNR (Kiev, III Univ. 20 nov, NO co-flag GER/AHE) vs Sovietica di Charkov (24–25 dic SOV);
 *   Repubblica Democratica Moldava (15 dic, NO truppe ROM); Repubblica Popolare di Crimea (26 dic);
 *   Autonomia di Alash (Orenburg, 13 dic); Autonomia di Kokand (~10 dic) vs Soviet di Tashkent;
 *   Armata dei Volontari / Cosacchi del Don (Novočerkassk, Kaledin / Alekseev / Kornilov).
 * - Commissariato Transcaucasico (Tbilisi 28 nov, Armistizio di Erzincan 18 dic): tiene ancora Trebisonda, Erzurum,
 *   Erzincan, Van, Batum, Kars e Ardahan!
 * - Fronte Occidentale pre-Michael (Passchendaele, La Malmaison, Cambrai): Bapaume, Péronne, Albert, Noyon e Montdidier ALLEATE!
 * - Fronte Italiano post-Caporetto (24 ott): linea sul Piave–Grappa–Asiago–Stelvio (Orlando PM, Diaz comandante supremo).
 * - Medio Oriente: Gerusalemme (9–11 dic), Giaffa, Gaza, Beersheba UK (NO Gerico!); Aqaba presa (HEJAZ), Medina assediata (SA03+TUR);
 *   Ramadi e Tikrit UK (Mosul/Kirkuk/Hīt ancora TUR).
 * - Africa Orientale: Lettow-Vorbeck oltre il Rovuma (25 nov 1917) -> Tanzania UK, Ruanda/Burundi BEL, Mozambico POR.
 * - Nuovi belligeranti 1917 (Alleati): Grecia (giu), Siam (22 lug, Trairanga 28 set), Liberia (4 ago), Cina Beiyang (14 ago), Brasile (26 ott).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1917 } from './historySteps';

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

// Belgio libero nel saliente dell'Yser (Passchendaele / Messines / Ypres / Diksmuide / Veurne)
const BEL_YSER_ONLY_DIC1917 = new Set(['BE252', 'BE253', 'BE258']);

// Territori tedeschi di frontiera pre-Versailles + Posnania
const GER_FRONTIER_DIC1917_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Francia NE occupata (Nord/Lille/Cambrai, Aisne/Laon/St-Quentin, Ardennes) + Lussemburgo
const GER_WEST_OCC_DIC1917_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', // Nord (Lille / Douai / Cambrai / Valenciennes)
  'FRE21', // Aisne (Saint-Quentin / Laon)
  'FRF21', // Ardennes (Sedan / Mézières)
  'LU000',
]);

// Polonia del Congresso (occupazione tedesca — Consiglio di Reggenza, co-flag POL)
const GER_CONGRESS_POLAND_DIC1917_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Bielorussia occidentale occupata da GER al 31 dic 1917 (ovest linea Daugavpils–Baranoviči–Pinsk; ESCLUDE Minsk!)
const GER_BLR_WEST_DIC1917_FIDS = new Set([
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

// Volinia occidentale occupata da GER al 31 dic 1917 (Kovel / Volodymyr / Liuboml — est resta UNR!)
const GER_VOLHYNIA_WEST_DIC1917_FIDS = new Set([
  'PL_KRESY_UKR_91_HOROKHIV', 'PL_KRESY_UKR_92_IVANYCHI', 'PL_KRESY_UKR_93_LOKACHI',
  'PL_KRESY_UKR_95_VOLODYMYR', 'PL_KRESY_UKR_96_TURIISK', 'PL_KRESY_UKR_97_KOVEL',
  'PL_KRESY_UKR_98_LIUBOML', 'PL_KRESY_UKR_99_STARA_VYZHIVKA', 'PL_KRESY_UKR_100_SHATSK',
  'PL_KRESY_UKR_101_KAMIN_KASHYRSKYI', 'PL_KRESY_UKR_102_RATNE',
]);

// Lettonia occidentale occupata GER (Curlandia, Semigallia, Riga 3 set 1917, Pierīga)
const GER_LATVIA_WEST_DIC1917_FIDS = new Set(['LV003', 'LV006', 'LV007', 'LV009']);

// Polonia asburgica (Governatorato di Lublino / Kielce -> AHE con co-flag POL)
const AHE_POLAND_LUBLIN_DIC1917_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia intera (Cracovia + Galizia Occ. + 48 powiats orientali inclusa Lwów & Tarnopol riconquistate lug 1917 -> 100% AHE)
const AHE_GALICIA_DIC1917_FIDS = new Set([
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

// Fronte italiano post-Caporetto (Piave–Grappa–Asiago–Stelvio)
const AHE_ITALY_FRONT_DIC1917_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH32_WWI_NORTH', 'ITH33', 'ITH34_WWI_EAST', 'ITH35_WWI_EAST', 'ITH41', 'ITH42', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania occupata: nord/centro AHE, sud-ovest ITA (protettorato 3 giu 1917), Coriza FRA
const ALB_AHE_DIC1917_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_DIC1917_FIDS = new Set(['AL032', 'AL033', 'AL035']);

// Valacchia & Dobrugia settentrionale occupate (Armistizio di Focșani, 9 dic 1917)
const GER_ROMANIA_OCC_DIC1917_FIDS = new Set(['RO221', 'RO222', 'RO223', 'RO225']);

// Cadrilater + Tracia Occ. + Macedonia greca orientale occupata BUL
const BUL_EXTRA_DIC1917_FIDS = new Set([
  'BG325', 'BG332',
  'EL511', 'EL512', 'EL513',
  'EL514', 'EL515', 'EL526',
]);

// Bessarabia — Repubblica Democratica Moldava autonoma (15 dic 1917 — NO truppe romene!)
const MDA_DR_BESSARABIA_DIC1917_FIDS = new Set([
  'ROM_BES_JUD_HOTIN', 'ROM_BES_JUD_SOROCA', 'ROM_BES_JUD_BALTI',
  'ROM_BES_JUD_ORHEI', 'ROM_BES_JUD_LAPUSNA', 'ROM_BES_JUD_TIGHINA',
  'ROM_BES_JUD_CAHUL', 'ROM_BES_JUD_CETATEA_ALBA', 'ROM_BES_JUD_ISMAIL',
]);

// Repubblica Sovietica Ucraina di Charkov (proclamata 24–25 dic 1917)
const UKR_SOV_DIC1917_FIDS = new Set([
  'SOV_ADM1_UKR_85_KHARKIV_OBLAST',
  'SOV_ADM1_UKR_86_LUHANSK_OBLAST',
  'SOV_ADM1_UKR_87_DONETSK_OBLAST',
]);

// Repubblica Popolare di Crimea (Kurultay tataro, 26 dic 1917)
const CRIMEA_PR_DIC1917_FIDS = new Set([
  'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA',
  'SOV_ADM1_UKR_99_SEVASTOPOL',
]);

// Autonomia di Kokand / Turkestan (~10 dic 1917 — Valle di Fergana)
const KOKAND_DIC1917_FIDS = new Set([
  'SOV_ADM1_UZB_146_ANDIJAN_REGION',
  'SOV_ADM1_UZB_147_NAMANGAN_REGION',
  'SOV_ADM1_UZB_148_FERGANA_REGION',
  'SOV_ADM1_KGZ_170_BATKEN_REGION',
  'SOV_ADM1_KGZ_171_OSH_REGION',
  'SOV_ADM1_KGZ_173_JALAL_ABAD_REGION',
]);

// Emirato di Bukhara (intatto)
const BUKHARA_EMIR_DIC1917_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Khanato di Khiva (intatto)
const KHIVA_DIC1917_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Anatolia orientale ancora presidiata dal Commissariato Transcaucasico (Armistizio di Erzincan, 18 dic 1917!)
const TCDF_ANATOLIA_DIC1917_FIDS = new Set([
  'TR901', 'TR904', 'TR905', 'TR906',
  'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24',
  'TRB21', 'TRB22', 'TRB23',
]);

// Palestina centro-meridionale occupata UK (Beersheba 31 ott, Gaza 7 nov, Giaffa 16 nov, Gerusalemme 9–11 dic — NO Gerico!)
const PALESTINE_UK_DIC1917_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
]);

// Palestina N., Transgiordania, Siria, Libano, Alessandretta, Mosul, Kirkuk, Yemen N. -> TUR
const OTTOMAN_MID_EAST_DIC1917_TUR_FIDS = new Set([
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM', 'HB_TRANSJORDAN', 'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const KMT_DIC1917_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

const BEIYANG_DIC1917_FIDS = new Set([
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

const LIBYA_FREE_SENUSSI_DIC1917 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

export function applyDec1917Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (PRE-MICHAEL: Passchendaele, La Malmaison, Cambrai!) ──
  if (
    fid === 'FR_HIST_POCHE_DUNKERQUE' ||
    fid === 'FRE11_WWI_WEST' ||
    fid === 'FRE12_WWI_EAST' ||
    fid === 'FRE23_WWI_EAST' ||
    fid === 'FRE22_WWI_NE' ||
    fid === 'FRE21_WWI_SOUTH' ||
    fid === 'FRF12_WWI_WEST'
  ) {
    const note =
      fid === 'FRE23_WWI_EAST' || fid === 'FRE22_WWI_NE' || fid === 'FRE12_WWI_EAST'
        ? '31 Dicembre 1917 (anti-anacronismo pre-Michael): Péronne, Bapaume, Albert, Noyon e Montdidier (sgomberate dai tedeschi nel marzo 1917 sulla Linea Hindenburg) restano saldamente in mano alleata! (Operazione Michael scatterà solo il 21 mar 1918.)'
        : fid === 'FRE21_WWI_SOUTH'
          ? '31 Dicembre 1917: Soissons e la cresta dello Chemin des Dames / La Malmaison (ott 1917) restano in mano francese.'
          : fid === 'FRF12_WWI_WEST'
            ? '31 Dicembre 1917: Thann, Saint-Amarin e Dannemarie (Alta Alsazia occidentale) tenute dalla Francia dall’agosto 1914.'
            : '31 Dicembre 1917: Dunkerque, Hazebrouck e Bailleul saldamente alleate.';
    const nameMap: Record<string, string> = {
      FR_HIST_POCHE_DUNKERQUE: 'Dunkerque / Littoral des Flandres (Alleati)',
      FRE11_WWI_WEST: 'Nord — Flandre Française (Hazebrouck / Bailleul)',
      FRE12_WWI_EAST: 'Pas-de-Calais Est — Bapaume / Arras (Alleati)',
      FRE23_WWI_EAST: 'Somme Est — Péronne / Albert / Montdidier (Alleati · Pre-Michael)',
      FRE22_WWI_NE: 'Oise Nord-Est — Noyon / Compiègne (Alleati · Pre-Michael)',
      FRE21_WWI_SOUTH: 'Aisne Sud — Soissons / Chemin des Dames (La Malmaison)',
      FRF12_WWI_WEST: 'Alta Alsazia Ovest (Thann / Dannemarie — FRA)',
    };
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: nameMap[fid] || res.name,
      adminEntity: 'Terza Repubblica Francese — Settore Alleato (31 Dic 1917)',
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
      ? '31 Dicembre 1917: Fiandre occidentali orientali (Bruges, Ostenda, Roeselare) occupate dall’Impero Tedesco dopo Passchendaele.'
      : fid === 'FRF32_WWI_NE'
        ? '31 Dicembre 1917: Saliente di Saint-Mihiel tenuto dall’Impero Tedesco dal settembre 1914.'
        : fid === 'FRF31_WWI_NORTH'
          ? '31 Dicembre 1917: bacino minerario di Briey–Longwy occupato dall’Impero Tedesco dall’agosto 1914.'
          : '31 Dicembre 1917: settore nord delle Argonne occupato dall’Impero Tedesco.';
    const nameMap: Record<string, string> = {
      FRF23_WWI_NORTH: 'Marne Nord — Argonne (Occupazione GER)',
      FRF32_WWI_NE: 'Meuse Est — Saliente di Saint-Mihiel (GER)',
      FRF31_WWI_NORTH: 'Meurthe-et-Moselle Nord — Briey / Longwy (GER)',
      BE252_WWI_EAST: 'Fiandre Occidentali — Kortrijk / Menen Est (GER)',
      BE253_WWI_EAST: 'Fiandre Occidentali — Ypres Est / Roeselare (GER)',
    };
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: nameMap[fid] || res.name,
      adminEntity: isBel ? 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' : 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)',
      note,
      historicalContext: note,
    };
  }
  if (BEL_YSER_ONLY_DIC1917.has(fid)) {
    const note = '31 Dicembre 1917: saliente alleato dell’Yser (Ypres, Messines, Passchendaele, Diksmuide, Veurne) — unico lembo libero del Belgio.';
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Fronte dell’Yser / Passchendaele', note, historicalContext: note };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_DIC1917_FIDS.has(fid) || GER_FRONTIER_DIC1917_FIDS.has(fid)) {
    const note =
      fid === 'FRE11' ? '31 Dicembre 1917: Lille, Douai e Cambrai (battaglia dei carri armati, 20 nov – inizio dic) occupate dall’Impero Tedesco.' :
      fid === 'FRE21' ? '31 Dicembre 1917: Saint-Quentin e Laon occupate dall’Impero Tedesco (Linea Hindenburg).' :
      fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33' ? '31 Dicembre 1917: Reichsland Elsaß-Lothringen (Impero Tedesco).' :
      fid === 'LU000' ? '31 Dicembre 1917: Granducato del Lussemburgo sotto occupazione tedesca.' :
      res.note;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)'
          : 'Impero Tedesco — Reichsland / Frontiere 1917 (GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    const note =
      '31 Dicembre 1917: l’Islanda è ancora territorio autonomo del Regno di Danimarca (sotto il Dannebrog danese; il Regno d’Islanda in unione personale nascerà solo il 1° dicembre 1918 con l’Atto d’Unione!).';
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      adminEntity: 'Regno di Danimarca — Islanda (Pre-Atto d’Unione 1° Dic 1918!)',
      note,
      historicalContext: note,
    };
  }

  // ── 2. FINLANDIA 100% UNITA (6 DIC / RICONOSCIUTA SOVNARKOM 31 DIC · ZERO FIN_RED!) ──
  if (fid === 'FIN_HIST_262_PETSAMO_DISTRICT' || fid === 'FIN_HIST_262_KALASTAJASAARENTO') {
    const note = '31 Dicembre 1917: Petsamo resta ancora territorio russo/sovietico (ceduto alla Finlandia solo col Trattato di Tartu nel 1920).';
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'Russia Sovietica — Settore di Petsamo / Kola', note, historicalContext: note };
  }
  if (fid.startsWith('FI') || fid.startsWith('FIN_HIST_')) {
    const note = '31 Dicembre 1917: Finlandia unita e indipendente (proclamata il 6 dic, riconosciuta dal Sovnarkom proprio il 31 dic 1917; bandiera FIN_1917 rossa col leone d’oro — NO Guerra Civile fino al 27 gen 1918, NO croce blu fino al 29 mag 1918!).';
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Finlandia Indipendente — Senato Svinhufvud (FIN_1917)', note, historicalContext: note };
  }

  // ── 3. FRONTE ORIENTALE — ARMISTIZIO DI BREST-LITOVSK (15 DIC · ZERO FAUSTSCHLAG!) ──
  if (
    fid === 'EE004_WWI_ISLANDS' ||
    GER_LATVIA_WEST_DIC1917_FIDS.has(fid) ||
    fid.startsWith('LT') ||
    GER_CONGRESS_POLAND_DIC1917_FIDS.has(fid) ||
    GER_BLR_WEST_DIC1917_FIDS.has(fid) ||
    GER_VOLHYNIA_WEST_DIC1917_FIDS.has(fid) ||
    GER_ROMANIA_OCC_DIC1917_FIDS.has(fid)
  ) {
    const note =
      fid === 'EE004_WWI_ISLANDS'
        ? '31 Dicembre 1917: isole estoni di Saaremaa (Ösel), Hiiumaa (Dagö) e Muhu (Moon) occupate dall’Impero Tedesco nell’Operazione Albion (ott 1917). L’Estonia continentale resta ancora russa/sovietica!'
        : GER_LATVIA_WEST_DIC1917_FIDS.has(fid)
          ? '31 Dicembre 1917: Curlandia, Semigallia e Riga (presa il 3 set 1917) sotto occupazione tedesca Ober Ost — la Latgale e Daugavpils restano sovietiche!'
          : fid.startsWith('LT')
            ? '31 Dicembre 1917: Ober Ost tedesco in Lituania — l’11 dic 1917 la Taryba firma una dichiarazione d’indipendenza vincolata alla Germania (Atto definitivo solo il 16 feb 1918!).'
            : GER_BLR_WEST_DIC1917_FIDS.has(fid)
              ? '31 Dicembre 1917: Bielorussia occidentale (Grodno, Brest, Slonim, Baranoviči, Pinsk) sotto occupazione tedesca — Minsk resta NON occupata dai tedeschi (Faustschlag 18 feb 1918!).'
              : GER_VOLHYNIA_WEST_DIC1917_FIDS.has(fid)
                ? '31 Dicembre 1917: Volinia occidentale (Kovel, Volodymyr) occupata dall’Impero Tedesco lungo la linea d’armistizio.'
                : GER_ROMANIA_OCC_DIC1917_FIDS.has(fid)
                  ? '31 Dicembre 1917: Valacchia (Bucarest) e Dobrugia settentrionale occupate dagli Imperi Centrali (Armistizio di Focșani 9 dic — NO Buftea 5 mar 1918!).'
                  : '31 Dicembre 1917: Polonia del Congresso sotto occupazione militare tedesca (Consiglio di Reggenza · co-flag POL).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      ...(fid === 'EE004_WWI_ISLANDS'
        ? { name: 'Isole Estoni — Saaremaa (Ösel) / Hiiumaa (Dagö) / Muhu (Operazione Albion)' }
        : {}),
      adminEntity: GER_ROMANIA_OCC_DIC1917_FIDS.has(fid)
        ? 'Impero Tedesco — Valacchia / Dobrugia Occupata (Co-flag ROM)'
        : GER_CONGRESS_POLAND_DIC1917_FIDS.has(fid)
          ? 'Impero Tedesco — Polonia del Congresso (Co-flag POL)'
          : 'Impero Tedesco — Ober Ost (Armistizio Brest-Litovsk 15 Dic)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. IMPERO AUSTRO-UNGARICO MONOLITICO (Caporetto/Piave, Galizia & Bucovina!) ──
  if (
    AHE_ITALY_FRONT_DIC1917_FIDS.has(fid) ||
    AHE_GALICIA_DIC1917_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_DIC1917_FIDS.has(fid) ||
    ALB_AHE_DIC1917_FIDS.has(fid) ||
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
    const isItFront = AHE_ITALY_FRONT_DIC1917_FIDS.has(fid);
    const note = isItFront
      ? fid === 'ITH32_WWI_NORTH'
        ? '31 Dicembre 1917 (post-Caporetto): Altopiano di Asiago Nord (Asiago, Gallio, Enego) occupato dall’Impero Austro-Ungarico (co-flag ITA).'
        : fid === 'ITH34_WWI_EAST'
          ? '31 Dicembre 1917 (post-Caporetto): Sinistra Piave trevigiana (Valdobbiadene, Conegliano, Vittorio Veneto, Oderzo) occupata dall’Impero Austro-Ungarico (co-flag ITA).'
          : fid === 'ITH35_WWI_EAST'
            ? '31 Dicembre 1917 (post-Caporetto): Basso Piave in riva sinistra (San Donà, Caorle, Portogruaro) occupato dall’Impero Austro-Ungarico (co-flag ITA); saliente allagato fino a Caposile.'
            : '31 Dicembre 1917 (post-Caporetto, 24 ott): Friuli, Belluno, Sinistra Piave, Trento, Bolzano, Trieste, Gorizia, Istria e Fiume sotto controllo austro-ungarico.'
      : fid === 'RO215' || fid === 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST'
        ? '31 Dicembre 1917: Bucovina (Cernăuți) riconquistata dagli Imperi Centrali nel luglio 1917 dopo il fallimento dell’offensiva Kerenskij.'
        : AHE_GALICIA_DIC1917_FIDS.has(fid)
          ? '31 Dicembre 1917: Galizia intera (incluse Tarnopol e Lwów) riconquistata dall’Austria-Ungheria nel contrattacco del luglio 1917.'
          : ALB_AHE_DIC1917_FIDS.has(fid)
            ? '31 Dicembre 1917: Albania centro-settentrionale sotto occupazione militare austro-ungarica (co-flag ALB).'
            : '31 Dicembre 1917: Impero Austro-Ungarico integro (Carlo I / Min. Est. Ottokar Czernin · AHE_1869).';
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
      adminEntity: AHE_POLAND_LUBLIN_DIC1917_FIDS.has(fid)
        ? 'Impero Austro-Ungarico — Governatorato di Lublino / Kielce (Co-flag POL)'
        : 'Impero Austro-Ungarico — Carlo I / Czernin (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. ROMANIA (FOCȘANI 9 DIC), BALCANI & MOLDAVIA AUTONOMA (15 DIC — NO TRUPPE ROM!) ──
  if (MDA_DR_BESSARABIA_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917 (anti-anacronismo): lo Sfatul Țării ha proclamato la Repubblica Democratica Moldava AUTONOMA il 15 dic 1917 (nessun ingresso militare romeno fino al gen 1918, indipendenza solo 6 feb 1918, unione solo 9 apr 1918 N.S.!).';
    return {
      ...res,
      o: 'MDA_DR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Democratica Moldava Autonoma — Bessarabia (MDR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (['RO211', 'RO212', 'RO213', 'RO214', 'RO216', 'RO224', 'RO226'].includes(fid)) {
    const note = '31 Dicembre 1917: Armistizio di Focșani (9 dic 1917 — NO Buftea fino al 5 mar 1918!) — il governo romeno (Ferdinando I / Brătianu) controlla la Moldavia da Iași.';
    return { ...res, o: 'ROM', fac: 'Alleati', adminEntity: 'Regno di Romania — Moldavia (Iași · Armistizio di Focșani 9 Dic)', note, historicalContext: note };
  }
  if (fid === 'MK005') {
    const note = '31 Dicembre 1917: Bitola / Monastir è il solo lembo serbo riconquistato sul Fronte di Salonicco.';
    return { ...res, o: 'SER', fac: 'Alleati', name: 'Bitola / Monastir (Fronte di Salonicco — Regno di Serbia)', adminEntity: 'Regno di Serbia in Esilio — Bitola / Monastir (SER_1882)', note, historicalContext: note };
  }
  if (
    BUL_EXTRA_DIC1917_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    (fid.startsWith('MK') && fid !== 'MK005') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const note = '31 Dicembre 1917: Regno di Bulgaria (Zar Ferdinando I · PM Vasil Radoslavov).';
    return { ...res, o: 'BUL', fac: 'Asse', adminEntity: 'Regno di Bulgaria (Ferdinando I / Radoslavov · Asse)', note, historicalContext: note };
  }
  if (ALB_ITA_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917: Protettorato italiano ad Argirocastro / Valona (proclamato il 3 giugno 1917 · co-flag ALB).';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Protettorato di Argirocastro / Valona (3 Giu 1917 · Co-flag ALB)', note, historicalContext: note };
  }
  if (fid === 'AL034') {
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Francia — Repubblica di Korçë / Coriza (Co-flag ALB)' };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: 'Regno d’Italia (Nota di Pace Benedetto XV 1° Ago 1917)' };
  }

  // ── 6. EX IMPERO RUSSO: CRIMEA PR, UNR, CHARKOV SOV, DON BIANCO, ALASH, KOKAND ──
  if (CRIMEA_PR_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917: Repubblica Popolare di Crimea proclamata dal Kurultay tataro il 26 dicembre 1917 (Noman Çelebicihan · bandiera azzurra Kök Bayraq CRIMEA_PR_1917).';
    return { ...res, o: 'CRIMEA_PR', fac: 'Neutrale', adminEntity: 'Repubblica Popolare di Crimea (Kurultay · 26 Dic 1917)', note, historicalContext: note };
  }
  if (UKR_SOV_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917: Repubblica Sovietica Ucraina proclamata dai bolscevichi a Charkov il 24–25 dicembre 1917 in rivalità con la Rada Centrale di Kiev.';
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'Russia Sovietica / Rep. Sovietica Ucraina (Charkov 24–25 Dic · SOV_1917)', note, historicalContext: note };
  }
  if (
    fid.startsWith('SOV_ADM1_UKR_') ||
    fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_UKR_')
  ) {
    const note = '31 Dicembre 1917 (anti-anacronismo): Repubblica Popolare Ucraina (UNR) autonoma e federata alla Russia (Terzo Universale, 20 nov 1917 — NO indipendenza IV Universale fino al 22–25 gen 1918, NO occupazione tedesca fino al 18 feb 1918!).';
    return { ...res, o: 'UKR_UNR', fac: 'Neutrale', adminEntity: 'Repubblica Popolare Ucraina Autonoma — UNR (III Univ. 20 Nov 1917)', note, historicalContext: note };
  }
  if (fid === 'SOV_ADM1_RUS_17_ROSTOV_OBLAST') {
    const note = '31 Dicembre 1917: Regione del Don (Novočerkassk) — l’atamano Kaledin e i generali Alekseev e Kornilov radunano l’embrionale Armata dei Volontari contro i bolscevichi.';
    return { ...res, o: 'RUS_WHITE', fac: 'Neutrale', name: 'Don / Novočerkassk (Kaledin · Armata dei Volontari)', adminEntity: 'Cosacchi del Don & Armata dei Volontari (Alekseev / Kornilov)', note, historicalContext: note };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid === 'SOV_ADM1_RUS_77_ORENBURG_OBLAST') {
    const note = '31 Dicembre 1917: Autonomia di Alash proclamata a Orenburg il 13 dicembre 1917 (Alikhan Bukeikhanov · bandiera ALASH_1917).';
    return { ...res, o: 'ALASH', fac: 'Neutrale', adminEntity: 'Autonomia di Alash (Orenburg · 13 Dic 1917 · ALASH_1917)', note, historicalContext: note };
  }
  if (KOKAND_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917: Autonomia di Kokand / Turkestan proclamata verso il 10 dicembre 1917 nella Valle di Fergana (Mustafa Shokay · KOKAND_1917) di fronte al Soviet di Tashkent.';
    return { ...res, o: 'KOKAND', fac: 'Neutrale', adminEntity: 'Autonomia di Kokand / Turkestan (~10 Dic 1917 · KOKAND_1917)', note, historicalContext: note };
  }
  if (BUKHARA_EMIR_DIC1917_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Monarchia Manghit Intatta · Alim Khan)' };
  }
  if (KHIVA_DIC1917_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Corasmia · Intatto)' };
  }

  // ── 7. COMMISSARIATO TRANSCAUCASICO & ARMISTIZIO DI ERZINCAN (18 DIC · ANATOLIA ORIENTALE ANCORA RUSSA!) ──
  if (
    fid.startsWith('SOV_ADM1_GEO_') ||
    fid.startsWith('SOV_ADM1_ARM_') ||
    fid.startsWith('SOV_ADM1_AZE_') ||
    TCDF_ANATOLIA_DIC1917_FIDS.has(fid)
  ) {
    const isAnat = TCDF_ANATOLIA_DIC1917_FIDS.has(fid);
    const note = isAnat
      ? '31 Dicembre 1917 (Armistizio di Erzincan, 18 dic): Trebisonda, Erzurum, Erzincan, Van, Muş, Bitlis, Batum, Kars e Ardahan restano ancora in mano al Commissariato Transcaucasico / ex esercito russo (controffensiva ottomana solo feb–mar 1918!).'
      : '31 Dicembre 1917: Commissariato Transcaucasico costituito a Tbilisi il 28 nov 1917 (Evgeni Gegečkori) in rifiuto della Rivoluzione d’Ottobre (NO Sejm 23 feb / NO 3 Repubbliche mag 1918!).';
    return {
      ...res,
      o: 'TCDF',
      fac: 'Neutrale',
      adminEntity: isAnat
        ? 'Commissariato Transcaucasico — Fronte d’Erzincan (Co-flag TUR)'
        : 'Commissariato Transcaucasico (Tbilisi 28 Nov 1917 · TCDF_1918)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. RUSSIA SOVIETICA (ESTONIA CONTINENTALE, LATGALE, MINSK, PIETROGRADO CAPITALE, SOV_1917!) ──
  if (
    fid.startsWith('EE') ||
    fid === 'LV005' ||
    fid === 'LV008' ||
    fid.startsWith('SOV_ADM1_') ||
    fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' ||
    fid.startsWith('PL_KRESY_BLR_') ||
    res.o === 'SOV'
  ) {
    const note =
      fid.startsWith('EE')
        ? '31 Dicembre 1917 (anti-anacronismo): l’Estonia continentale (Tallinn, Narva, Tartu, Pärnu) NON è ancora occupata dai tedeschi (Faustschlag 18 feb 1918!). Solo le isole occidentali (Saaremaa/Hiiumaa/Muhu) sono GER.'
        : fid === 'LV005' || fid === 'LV008'
          ? '31 Dicembre 1917: Vidzeme orientale e Latgale (Daugavpils) restano in mano russa/sovietica oltre la linea d’armistizio di Riga.'
          : fid === 'SOV_ADM1_BLR_103_MINSK'
            ? '31 Dicembre 1917 (anti-anacronismo): Minsk NON è ancora occupata dai tedeschi (cadrà solo durante l’Operazione Faustschlag nel febbraio 1918!).'
            : fid === 'SOV_ADM1_RUS_34_TYUMEN_OBLAST'
              ? '31 Dicembre 1917: l’ex zar Nicola II e la famiglia imperiale sono confinati a Tobolsk.'
              : fid.startsWith('SOV_ADM1_UZB_') || fid.startsWith('SOV_ADM1_TJK_') || fid.startsWith('SOV_ADM1_KGZ_')
                ? '31 Dicembre 1917: Soviet di Tashkent in contrapposizione all’Autonomia di Kokand.'
                : '31 Dicembre 1917: Russia Sovietica — Sovnarkom (Lenin / Trockij), capitale PIETROGRADO, calendario giuliano, Ceka (20 dic), drappo rosso semplice SOV_1917 (NO RKKA, NO Mosca, NO sigla РСФСР, NO scioglimento Costituente!).';
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'Russia Sovietica — Sovnarkom (Capitale Pietrogrado · SOV_1917)', note, historicalContext: note };
  }

  // ── 9. IMPERO OTTOMANO, PALESTINA (GERUSALEMME 9–11 DIC), MESOPOTAMIA & ARABIA ──
  if (
    OTTOMAN_MID_EAST_DIC1917_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const overrideName =
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQKI' ? 'Kirkuk (Vilayet di Mosul — Impero Ottomano)' :
      res.name;
    const note = '31 Dicembre 1917: Impero Ottomano (Sultano Mehmed V · Enver–Talat–Djemal); Gerico (feb 1918), Haifa, Damasco, Beirut, Aleppo e Mosul restano ottomane.';
    return { ...res, o: 'TUR', fac: 'Asse', name: overrideName, adminEntity: 'Impero Ottomano — Sultano Mehmed V (Triumvirato)', note, historicalContext: note };
  }
  if (PALESTINE_UK_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917: dopo Beersheba (31 ott), Gaza (7 nov) e Giaffa (16 nov), il gen. Allenby entra a Gerusalemme il 9–11 dicembre 1917. Fronte fermo subito a nord di Giaffa–Gerusalemme (Gerico solo feb 1918!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Gerusalemme / Giaffa / Gaza (Dic 1917)', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1917, res);
  }
  if (fid.startsWith('IQ')) {
    const overrideName =
      fid === 'IQSD' ? 'Tikrit / Baiji (Mesopotamia Britannica — Nov 1917)' :
      fid === 'IQSD_WWI_SOUTH' ? 'Samarra / Salah ad-Din Sud (Mesopotamia Britannica)' :
      fid === 'IQAN' ? 'Ramadi / Al-Anbar (Mesopotamia Britannica — Set 1917)' :
      fid === 'IQBG' ? 'Baghdad (Mesopotamia Britannica)' :
      String(res.name || '').replace(/Regno dell['’]Iraq/gi, 'Mesopotamia');
    const note = '31 Dicembre 1917: Mesopotamia sotto occupazione britannica — oltre a Basra e Baghdad, presi Samarra, Ramadi (set) e Tikrit (nov 1917). Hīt, Mosul e Kirkuk restano ottomane.';
    return { ...res, o: 'UK', fac: 'Alleati', name: overrideName, adminEntity: 'Impero Britannico — Mesopotamia (Ramadi / Tikrit 1917)', note, historicalContext: note };
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Sultano Mehmed V (Armistizio Erzincan 18 Dic)' };
  }

  // ── 10. AFRICA ORIENTALE (LETTOW-VORBECK IN MOZAMBICO 25 NOV 1917!) ──
  if (fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF') {
    const note = '31 Dicembre 1917: dopo l’attraversamento del fiume Rovuma da parte di Paul von Lettow-Vorbeck (25 nov 1917), l’Africa Orientale Tedesca passa sotto occupazione alleata britannica.';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Africa Orientale Tedesca — Occupazione Britannica (Post-25 Nov 1917)', adminEntity: 'Africa Orientale Tedesca — Occupazione Britannica (Post-25 Nov 1917)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    const note = '31 Dicembre 1917: Ruanda–Urundi occupati dalle truppe belghe del Congo.';
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Belgio — Occupazione di Ruanda / Burundi (Ex AOT)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_MOZAMBIQUE_PORTUGAL') {
    const note = '31 Dicembre 1917: il 25 novembre 1917 la colonna tedesca di Paul von Lettow-Vorbeck attraversa il Rovuma ed entra nel Mozambico portoghese.';
    return { ...res, o: 'POR', fac: 'Alleati', adminEntity: 'Africa Orientale Portoghese (Lettow-Vorbeck Attivo dal 25 Nov)', note, historicalContext: note };
  }

  // ── 11. CINA (BEIYANG ALLEATI 14 AGO!), SIAM, LIBERIA, BRASILE & RESTO DEL MONDO ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (KMT_DIC1917_FIDS.has(fid)) {
    const note = '31 Dicembre 1917: movimento costituzionalista rivale guidato da Sun Yat-sen a Canton (settembre 1917).';
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo Costituzionalista — Canton (Sun Yat-sen · 5 Colori)', note, historicalContext: note };
  }
  if (BEIYANG_DIC1917_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '31 Dicembre 1917: Cina Beiyang in guerra contro Germania e Austria-Ungheria dal 14 ago 1917 (Qingdao / Shandong occupati dal Giappone).'
      : '31 Dicembre 1917: Repubblica di Cina — Governo Beiyang (Feng Guozhang Pres. f.f. / Duan Qirui PM) in guerra con Germania e Austria-Ungheria dal 14 agosto 1917!';
    return { ...res, o: 'BEIYANG', fac: 'Alleati', adminEntity: 'Repubblica di Cina — Beiyang (Alleati · 14 Ago 1917 · 5 Colori)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1917: Regno del Siam (Re Rama VI) in guerra a fianco dell’Intesa dal 22 luglio 1917; bandiera Trairanga adottata il 28 settembre 1917.';
    return { ...res, o: 'SIA', fac: 'Alleati', adminEntity: 'Regno del Siam (Alleati 22 Lug · Trairanga 28 Set 1917)', note, historicalContext: note };
  }
  if (res.o === 'LBR') {
    const note = '31 Dicembre 1917: Repubblica di Liberia in guerra contro la Germania dal 4 agosto 1917.';
    return { ...res, o: 'LBR', fac: 'Alleati', adminEntity: 'Repubblica di Liberia (Alleati · 4 Ago 1917)', note, historicalContext: note };
  }
  if (res.o === 'BRA') {
    const note = '31 Dicembre 1917: Stati Uniti del Brasile — unico Stato sudamericano in guerra piena contro la Germania (26 ottobre 1917).';
    return { ...res, o: 'BRA', fac: 'Alleati', adminEntity: 'Stati Uniti del Brasile (Alleati · 26 Ott 1917)', note, historicalContext: note };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Dinastia Qajar · Ahmad Shah)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Canc. Hertling 1° Nov · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Casa di Windsor 17 Lug 1917)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Sultano Fu'ad I (9 Ott 1917 · EGY_1914)" };
  }
  if (fid === 'ES_RIF') return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco' };
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Africa Orientale Britannica (Pre-Kenya 1920)" };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_DIC1917.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Senussia)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaName =
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale (Val di Ledro / Ala / Avio — ITA)' :
      fid === 'ITH32' ? 'Vicenza / Bassano / Asiago Sud (ITA)' :
      fid === 'ITH34' ? 'Treviso — Destra Piave (Montello / Nervesa — ITA)' :
      fid === 'ITH35' ? 'Venezia — Destra Piave / Laguna / Chioggia (ITA)' :
      res.name;
    const itaNote =
      fid === 'ITH20_WWI_SW' ? '31 Dicembre 1917: Val di Ledro / Bezzecca, Ala e Avio presidiate dal Regio Esercito; Trento, Riva e Rovereto restano austro-ungariche.' :
      fid === 'ITH32' ? '31 Dicembre 1917: Vicenza, Schio, Bassano e Pasubio tenute dall’Italia (rinforzi FRA/UK); Asiago Nord è austro-ungarico.' :
      fid === 'ITH34' ? '31 Dicembre 1917: Destra Piave trevigiana (Monte Grappa, Montello, Treviso) salda dopo la ritirata di Caporetto.' :
      fid === 'ITH35' ? '31 Dicembre 1917: Venezia, Mestre, Lido, Cavallino e Chioggia difese sulla Destra Piave; la sinistra Piave è austro-ungarica.' :
      res.note;
    return { ...res, o: 'ITA', fac: 'Alleati', name: itaName, adminEntity: "Regno d'Italia (Linea del Piave · Orlando / Diaz)", note: itaNote, historicalContext: itaNote };
  }
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (PM Clemenceau · 16 Nov 1917)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Neutrale nella WWI)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Alleati', adminEntity: 'Regno di Grecia Riunificato (Alessandro I · Venizelos · Macedonia Or. BUL)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Pre-Svalbard 1920)' };
  if (res.o === 'DOM' || res.o === 'GTM' || res.o === 'NIC' || res.o === 'CRI' || res.o === 'HAI' || res.o === 'HND' || res.o === 'PRU' || res.o === 'URU' || res.o === 'ECU') {
    return { ...res, o: res.o, fac: 'Neutrale' };
  }

  return res;
}
