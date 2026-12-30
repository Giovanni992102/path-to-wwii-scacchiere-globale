/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1916 (Step 109, nuova prima tappa cronologica assoluta, 110 fasi).
 *
 * Architettura anti-leak:
 * - applyDic1916Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Impero Russo ancora zarista (RUS_EMP, Nicola II / PM Aleksandr Trepov / Assassinio di Rasputin 29–30 dic N.S.).
 *   NO Rivoluzione di Febbraio, NO RUS_PROV, NO SOV/RSFSR!
 * - Fronte Occidentale pre-Alberich / pre-Linea Hindenburg: FRE12_WWI_EAST (Bapaume/Vimy), FRE23_WWI_EAST (Péronne/Ham/Roye),
 *   FRE22_WWI_NE (Noyon/Chauny) restano ancora GER (co-flag FRA)!
 * - Fronte Italiano: linea statica sull'Isonzo con Gorizia (presa ago 1916), Friuli, Belluno, Treviso e Venezia 100% ITA.
 * - Romania: cadute Craiova (21 nov), Bucarest (6 dic), Tulcea/Dobrugia (22 dic -> BUL) e Râmnicu Sărat (27 dic),
 *   ma Brăila (RO221) resta ancora difesa da romeni e russi (cadrà il 5 gen 1917!).
 * - Scisma Nazionale Greco aperto: GRE_ND (Salonicco/Macedonia/Creta/Egeo, Alleati) vs GRE (Atene, Neutrale bloccata dall'8 dic).
 * - Repubblica Autonoma Albanese di Korçë (10 dic 1916): AL034 = FRA (co-flag KORCE_1916).
 * - Medio Oriente: SOLO Bassora/Amarah/Nasiriyah/Samawah (IQBA/IQMA/IQDQ/IQMU) UK; Kut (IQWA), Baghdad (IQBG), Samarra,
 *   Tikrit, Ramadi, Mosul, TUTTA Palestina (Gaza/Rafah/Gerusalemme), Aqaba e Al-Wajh/Tabuk (SA07) restano TUR!
 *   XIII Corpo ottomano presidia Kermanshah e Hamadan in Persia occidentale (IRN_KMS, IRN_KMS_WEST, IRN_HAM -> TUR, co-flag IRN)!
 * - Africa Orientale: Lettow-Vorbeck nel sud-est AOT (TZ_WWI_SE_LETTOW GER) vs centro-nord UK (co-flag GER).
 * - Americhe e neutrali globali: USA, CUB, PAN, BRA, BOL, GTM, MEX, BEIYANG, SIA (elefante bianco SIA_1916), LBR TUTTI Neutrali!
 * - Indie Occidentali Danesi (HIST_XX_UNITED_STATES_VIRGIN_ISLANDS) ancora DEN fino al 31 mar 1917!
 * - Repubblica Dominicana (DOM) Neutrale sotto Governo Militare USA (29 nov 1916, co-flag USA).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1916 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

// Belgio libero nel saliente dell'Yser (Ypres, Diksmuide, Veurne)
const BEL_YSER_ONLY_DIC1916 = new Set(['BE252', 'BE253', 'BE258']);

// Territori tedeschi di frontiera pre-Versailles + Posnania (set completo a 25 ID)
const GER_FRONTIER_DIC1916_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Francia NE occupata (Nord/Lille/Cambrai, Aisne/Laon/St-Quentin, Ardennes) + Lussemburgo
const GER_WEST_OCC_DIC1916_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', // Nord (Lille / Douai / Cambrai / Valenciennes)
  'FRE21', // Aisne (Saint-Quentin / Laon)
  'FRF21', // Ardennes (Sedan / Mézières)
  'LU000',
]);

// Polonia del Congresso (Atto del 5 Novembre 1916 — occupazione tedesca, co-flag POL)
const GER_CONGRESS_POLAND_DIC1916_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Bielorussia occidentale occupata da GER (ovest linea Daugavpils–Baranoviči–Pinsk; ESCLUDE Minsk!)
const GER_BLR_WEST_DIC1916_FIDS = new Set([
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
const GER_VOLHYNIA_WEST_DIC1916_FIDS = new Set([
  'PL_KRESY_UKR_91_HOROKHIV', 'PL_KRESY_UKR_92_IVANYCHI', 'PL_KRESY_UKR_93_LOKACHI',
  'PL_KRESY_UKR_95_VOLODYMYR', 'PL_KRESY_UKR_96_TURIISK', 'PL_KRESY_UKR_97_KOVEL',
  'PL_KRESY_UKR_98_LIUBOML', 'PL_KRESY_UKR_99_STARA_VYZHIVKA', 'PL_KRESY_UKR_100_SHATSK',
  'PL_KRESY_UKR_101_KAMIN_KASHYRSKYI', 'PL_KRESY_UKR_102_RATNE',
]);

// Lettonia occidentale occupata GER (SOLO Curlandia & Semigallia — Riga LV006/Pierīga LV007 restano RUS_EMP!)
const GER_LATVIA_WEST_DIC1916_FIDS = new Set(['LV003', 'LV009']);

// Polonia asburgica (Governatorato di Lublino / Kielce -> AHE con co-flag POL)
const AHE_POLAND_LUBLIN_DIC1916_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia occidentale/centrale rimasta asburgica al 31 dic 1916 (ESCLUDE i 22 powiats orientali di Brusilov/Tarnopol!)
const AHE_GALICIA_WEST_DIC1916_FIDS = new Set([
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

// Galizia Orientale (22 powiats Linea Brusilov 1916 / Tarnopol) + Bucovina ancora saldamente RUS_EMP al 31 dic 1916!
const RUS_EMP_EAST_GALICIA_BUKOVINA_FIDS = new Set([
  'RO215', // Suceava / Bucovina meridionale
  'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', // Cernăuți / Bucovina settentrionale
  'PL_KRESY_UKR_50_VERKHOVYNA', 'PL_KRESY_UKR_51_KOSIV', 'PL_KRESY_UKR_52_SNIATYN', 'PL_KRESY_UKR_53_HORODENKA',
  'PL_KRESY_UKR_70_BORSCHIV', 'PL_KRESY_UKR_71_CHORTKIV', 'PL_KRESY_UKR_72_ZALISHCHYKY', 'PL_KRESY_UKR_73_HUSIATYN',
  'PL_KRESY_UKR_74_PIDVOLOCHYSK', 'PL_KRESY_UKR_78_ZBARAZH', 'PL_KRESY_UKR_79_ZBORIV', 'PL_KRESY_UKR_80_TERNOPIL',
  'PL_KRESY_UKR_81_TEREBOVLIA', 'PL_KRESY_UKR_82_KOZOVA', 'PL_KRESY_UKR_83_BUCHACH', 'PL_KRESY_UKR_85_PIDHAITSI',
  'PL_KRESY_UKR_86_MONASTYRYSKA', 'PL_KRESY_UKR_103_TLUMACH', 'PL_KRESY_UKR_104_KOLOMYIA',
  'PL_KRESY_UKR_105_NADVIRNA', 'PL_KRESY_UKR_106_TYSMENYTSIA', 'PL_KRESY_UKR_113_BRODY',
]);

// Fronte italiano sull'Isonzo: Gorizia (ITH43), Friuli, Belluno, Treviso, Venezia = ITA!
const AHE_ITALY_BORDER_DIC1916_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania occupata: nord/centro AHE, sud-ovest ITA (presidio Valona), Korçë FRA (Rep. Autonoma 10 dic 1916)
const ALB_AHE_DIC1916_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_DIC1916_FIDS = new Set(['AL032', 'AL033', 'AL035']);

// Valacchia & Oltenia occupate da GER (ESCLUDE Brăila RO221 ancora ROM e Dobrugia RO223/RO225 occupata BUL!)
const GER_ROMANIA_OCC_DIC1916_FIDS = new Set([
  'RO222', // Buzău / Râmnicu Sărat (27 dic 1916)
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322', // Bucarest (6 dic 1916)
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415', // Craiova (21 nov 1916)
]);

// Romania libera: Moldavia + Brăila (RO221 ancora difesa il 31 dic 1916 — cade il 5 gen 1917!)
const ROM_FREE_DIC1916_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216', 'RO221', 'RO224', 'RO226',
]);

// Bulgaria: Cadrilater + Dobrugia (RO223 Constanța, RO225 Tulcea 22 dic!) + Tracia occ. + Macedonia greca or.
const BUL_DOBRUJA_DIC1916_FIDS = new Set(['RO223', 'RO225']);
const BUL_EXTRA_DIC1916_FIDS = new Set([
  'BG325', 'BG332',
  'EL511', 'EL512', 'EL513',
  'EL514', 'EL515', 'EL526',
]);

// Scisma Nazionale Greco — Governo Provvisorio di Difesa Nazionale (Venizelos, Salonicco · Alleati)
const GRE_ND_SALONICA_DIC1916_FIDS = new Set([
  'EL521', 'EL522', 'EL523', 'EL524', 'EL525', 'EL527', 'EL_AGIO_OROS',
  'EL531', 'EL532', 'EL533',
  'EL431', 'EL432', 'EL433', 'EL434',
  'EL411', 'EL412', 'EL413', 'EL422',
]);

// Scisma Nazionale Greco — Regno di Grecia (Re Costantino I, Atene · Neutrale sotto blocco alleato dall'8 dic!)
const GRE_ATHENS_ROYALIST_DIC1916_FIDS = new Set([
  'EL301', 'EL302', 'EL303', 'EL304', 'EL305', 'EL306', 'EL307',
  'EL541', 'EL542', 'EL543',
  'EL611', 'EL612', 'EL613',
  'EL621', 'EL622', 'EL623', 'EL624',
  'EL631', 'EL632', 'EL633',
  'EL641', 'EL642', 'EL643', 'EL644', 'EL645',
  'EL651', 'EL652', 'EL653',
]);

// Emirato di Bukhara (protettorato Impero Russo)
const BUKHARA_EMIR_DIC1916_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Khanato di Khiva (protettorato Impero Russo)
const KHIVA_DIC1916_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Anatolia orientale occupata dall'Impero Russo (co-flag TUR)
const RUS_EMP_ANATOLIA_DIC1916_FIDS = new Set([
  'TR901', 'TR904', 'TR905', 'TR906',
  'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24',
  'TRB21', 'TRB22', 'TRB23',
]);

// Persia occidentale occupata dal XIII Corpo ottomano (estate 1916 – inizio 1917, co-flag IRN!)
const TUR_PERSIA_OCC_DIC1916_FIDS = new Set(['IRN_KMS', 'IRN_KMS_WEST', 'IRN_HAM']);

// Medio Oriente ottomano: TUTTA Palestina (inclusa Gaza/Rafah!), Transgiordania (Aqaba!), Siria, Libano,
// Alessandretta, Kut (IQWA!), Baghdad (IQBG!), Samarra (IQSD_WWI_SOUTH!), Tikrit, Ramadi, Mosul, Kirkuk, Yemen N. -> TUR
const OTTOMAN_MID_EAST_DIC1916_TUR_FIDS = new Set([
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

// SOLO Bassora, Amarah, Nasiriyah e Samawah in mano britannica al 31 dic 1916 (pre-Kut feb 1917 / pre-Baghdad mar 1917!)
const IRAQ_UK_DIC1916_FIDS = new Set(['IQBA', 'IQMA', 'IQDQ', 'IQMU']);

// Cina intera sotto Governo Beiyang (Li Yuanhong / Duan Qirui — Neutrale, NO rottura diplomatica fino al 14 mar 1917!)
const BEIYANG_DIC1916_FIDS = new Set([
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

const LIBYA_FREE_SENUSSI_DIC1916 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

export function applyDic1916Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (PRE-ALBERICH / PRE-LINEA HINDENBURG: BAPAUME, PÉRONNE, NOYON ANCORA TEDESCHE!) ──
  if (
    fid === 'FRE12_WWI_EAST' ||
    fid === 'FRE23_WWI_EAST' ||
    fid === 'FRE22_WWI_NE'
  ) {
    const nameMap: Record<string, string> = {
      FRE12_WWI_EAST: 'Pas-de-Calais Est — Bapaume / Vimy (Pre-Alberich · GER)',
      FRE23_WWI_EAST: 'Somme Est — Péronne / Ham / Roye (Pre-Alberich · GER)',
      FRE22_WWI_NE: 'Oise Nord-Est — Noyon / Chauny (Pre-Alberich · GER)',
    };
    const note =
      fid === 'FRE12_WWI_EAST'
        ? '31 Dicembre 1916 (anti-anacronismo, pre-Operazione Alberich / pre-Vimy): Bapaume e il Crinale di Vimy sono ancora saldamente tedeschi (ritirata sulla Linea Hindenburg solo mar 1917; Vimy 9–12 apr 1917!).'
        : fid === 'FRE23_WWI_EAST'
          ? '31 Dicembre 1916 (chiusura della Somme 18 nov, pre-Alberich): Péronne, Ham e Roye restano ancora sotto controllo tedesco (co-flag FRA).'
          : '31 Dicembre 1916 (pre-Alberich): Noyon e Chauny restano ancora saldamente nel saliente tedesco (co-flag FRA).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: nameMap[fid] || res.name,
      adminEntity: 'Impero Tedesco — Francia Occupata Pre-Alberich (GER_1871 · Co-flag FRA)',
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
        ? '31 Dicembre 1916: Soissons resta francese; il Gen. Robert Nivelle ha appena sostituito Joffre (12–13 dic 1916).'
        : fid === 'FRF12_WWI_WEST'
          ? '31 Dicembre 1916: Thann, Saint-Amarin e Dannemarie (Alta Alsazia occidentale) tenute dalla Francia dall’agosto 1914.'
          : '31 Dicembre 1916: Dunkerque, Hazebrouck e Bailleul saldamente alleate.';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: nameMap[fid] || res.name,
      adminEntity: 'Terza Repubblica Francese — Settore Alleato (Briand / Nivelle · 31 Dic 1916)',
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
      ? '31 Dicembre 1916: Fiandre occidentali orientali (Bruges, Ostenda, Roeselare) occupate dall’Impero Tedesco.'
      : fid === 'FRF32_WWI_NE'
        ? '31 Dicembre 1916: Saliente di Saint-Mihiel tenuto dall’Impero Tedesco (Verdun chiusa il 18 dic 1916).'
        : fid === 'FRF31_WWI_NORTH'
          ? '31 Dicembre 1916: bacino minerario di Briey–Longwy occupato dall’Impero Tedesco.'
          : '31 Dicembre 1916: settore nord delle Argonne occupato dall’Impero Tedesco.';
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
  if (BEL_YSER_ONLY_DIC1916.has(fid)) {
    const note = '31 Dicembre 1916: saliente alleato dell’Yser (Ypres, Diksmuide, Veurne).';
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Fronte dell’Yser', note, historicalContext: note };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_DIC1916_FIDS.has(fid) || GER_FRONTIER_DIC1916_FIDS.has(fid)) {
    const note =
      fid === 'FRE11' ? '31 Dicembre 1916: Lille, Douai e Cambrai occupate dall’Impero Tedesco.' :
      fid === 'FRE21' ? '31 Dicembre 1916: Saint-Quentin e Laon occupate dall’Impero Tedesco (pre-Alberich).' :
      fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33' ? '31 Dicembre 1916: Reichsland Elsaß-Lothringen (Impero Tedesco).' :
      fid === 'LU000' ? '31 Dicembre 1916: Granducato del Lussemburgo sotto occupazione tedesca.' :
      res.note;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)'
          : 'Impero Tedesco — Bethmann Hollweg (GER_1871 · NO Guerra Sott. Illimitata!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    const note = '31 Dicembre 1916: l’Islanda è ancora territorio autonomo del Regno di Danimarca (pre-Atto d’Unione 1° dic 1918!).';
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)', note, historicalContext: note };
  }

  // ── 2. FRONTE ORIENTALE OCCUPATO DAGLI IMPERI CENTRALI (VALACCHIA/OLTENIA GER, DOBRUGIA BUL!) ──
  if (
    GER_LATVIA_WEST_DIC1916_FIDS.has(fid) ||
    fid.startsWith('LT') ||
    GER_CONGRESS_POLAND_DIC1916_FIDS.has(fid) ||
    GER_BLR_WEST_DIC1916_FIDS.has(fid) ||
    GER_VOLHYNIA_WEST_DIC1916_FIDS.has(fid) ||
    GER_ROMANIA_OCC_DIC1916_FIDS.has(fid)
  ) {
    const note =
      GER_LATVIA_WEST_DIC1916_FIDS.has(fid)
        ? '31 Dicembre 1916: Curlandia e Semigallia occupate dall’Impero Tedesco — Riga e le isole estoni restano saldamente all’Impero Russo!'
        : fid.startsWith('LT')
          ? '31 Dicembre 1916: Ober Ost tedesco in Lituania.'
          : GER_BLR_WEST_DIC1916_FIDS.has(fid)
            ? '31 Dicembre 1916: Bielorussia occidentale (Grodno, Brest, Baranoviči, Pinsk) occupata da GER — Minsk resta russa!'
            : GER_VOLHYNIA_WEST_DIC1916_FIDS.has(fid)
              ? '31 Dicembre 1916: Volinia occidentale (Kovel, Volodymyr) occupata dall’Impero Tedesco.'
              : GER_ROMANIA_OCC_DIC1916_FIDS.has(fid)
                ? '31 Dicembre 1916: Craiova (21 nov), Bucarest (6 dic) e Râmnicu Sărat (27 dic) occupate dagli Imperi Centrali — ma Brăila (RO221) resiste ancora fino al 5 gen 1917!'
                : '31 Dicembre 1916: Polonia del Congresso — Regno di Polonia proclamato dagli Imperi Centrali (Atto del 5 Novembre 1916 · co-flag POL).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: GER_ROMANIA_OCC_DIC1916_FIDS.has(fid)
        ? 'Impero Tedesco — Valacchia / Oltenia Occupate (Pre-Caduta Brăila · Co-flag ROM)'
        : GER_CONGRESS_POLAND_DIC1916_FIDS.has(fid)
          ? 'Impero Tedesco — Regno di Polonia (Atto 5 Nov 1916 · Co-flag POL)'
          : 'Impero Tedesco — Ober Ost (Fronte Orientale Dic 1916)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. GALIZIA ORIENTALE (TARNOPOL) & BUCOVINA ANCORA RUS_EMP! ──
  if (RUS_EMP_EAST_GALICIA_BUKOVINA_FIDS.has(fid)) {
    const note = '31 Dicembre 1916: Galizia orientale (Tarnopol, Brody, Kolomyia, Čortkiv) e Bucovina (Cernăuți, Suceava) occupate dall’Impero Russo dopo l’Offensiva Brusilov del 1916 (co-flag AHE).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      adminEntity: 'Impero Russo — Galizia Orientale / Bucovina Occupate (Co-flag AHE)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. IMPERO AUSTRO-UNGARICO (CARLO I DAL 21 NOV / CZERNIN DAL 22 DIC · GORIZIA È ITA!) ──
  if (
    AHE_ITALY_BORDER_DIC1916_FIDS.has(fid) ||
    AHE_GALICIA_WEST_DIC1916_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_DIC1916_FIDS.has(fid) ||
    ALB_AHE_DIC1916_FIDS.has(fid) ||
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
    const note =
      AHE_ITALY_BORDER_DIC1916_FIDS.has(fid)
        ? '31 Dicembre 1916: Trento, Bolzano, Trieste, Carso orientale, Istria e Fiume sono austro-ungarici — Gorizia (presa ago 1916), Friuli, Belluno, Treviso e Venezia restano italiani!'
        : AHE_GALICIA_WEST_DIC1916_FIDS.has(fid)
          ? '31 Dicembre 1916: Galizia occidentale/centrale (Cracovia, Lwów, Przemyśl, Stryj) controllata dall’Austria-Ungheria; Tarnopol e la Bucovina sono russe!'
          : ALB_AHE_DIC1916_FIDS.has(fid)
            ? '31 Dicembre 1916: Albania centro-settentrionale sotto occupazione militare austro-ungarica (co-flag ALB).'
            : '31 Dicembre 1916: Impero Austro-Ungarico — Imperatore Carlo I (morto Francesco Giuseppe il 21 nov) e Min. Est. Ottokar Czernin (dal 22 dic).';
    const overrideName =
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (Impero Austro-Ungarico)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (Impero Austro-Ungarico)' :
      fid === 'ITH44' ? 'Trieste / Triest (Litorale Austriaco — AHE)' :
      fid === 'HR036' ? 'Istria / Pola (Litorale Austriaco — AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — Regno d’Ungheria / AHE)' :
      res.name;
    return {
      ...res,
      o: 'AHE',
      fac: 'Asse',
      name: overrideName,
      adminEntity: AHE_POLAND_LUBLIN_DIC1916_FIDS.has(fid)
        ? 'Impero Austro-Ungarico — Governatorato di Lublino / Kielce (Co-flag POL)'
        : 'Impero Austro-Ungarico — Carlo I / Czernin (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. ROMANIA (MOLDAVIA + BRĂILA ANCORA ROM!), DOBRUGIA (BUL!), BALCANI, SCISMA GRECO & KORÇË ──
  if (ROM_FREE_DIC1916_FIDS.has(fid)) {
    const isBraila = fid === 'RO221';
    const note = isBraila
      ? '31 Dicembre 1916 (anti-anacronismo): Brăila sul Danubio è ANCORA difesa dalle forze romeno-russe (cadrà solo il 5 gennaio 1917!).'
      : '31 Dicembre 1916: dopo la caduta di Bucarest (6 dic), il Regno di Romania (governo a Iași) difende la Moldavia e Brăila insieme alle armate russe.';
    return {
      ...res,
      o: 'ROM',
      fac: 'Alleati',
      name: isBraila ? 'Brăila (Ancora Difesa da ROM/RUS_EMP — Pre-5 Gen 1917!)' : res.name,
      adminEntity: 'Regno di Romania — Moldavia & Brăila (Iași · Alleati)',
      note,
      historicalContext: note,
    };
  }
  if (BUL_DOBRUJA_DIC1916_FIDS.has(fid)) {
    const note = '31 Dicembre 1916: Dobrugia (Constanța e Tulcea, presa il 22 dic 1916) occupata dal Regno di Bulgaria e dagli Imperi Centrali (co-flag ROM).';
    return {
      ...res,
      o: 'BUL',
      fac: 'Asse',
      adminEntity: 'Regno di Bulgaria — Dobrugia Occupata (Co-flag ROM)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'MK005') {
    const note = '31 Dicembre 1916: Bitola / Monastir liberata dall’esercito serbo e dall’Intesa il 19 novembre 1916!';
    return { ...res, o: 'SER', fac: 'Alleati', name: 'Bitola / Monastir (Liberata 19 Nov 1916 — Regno di Serbia)', adminEntity: 'Regno di Serbia in Esilio — Bitola / Monastir (SER_1882)', note, historicalContext: note };
  }
  if (
    BUL_EXTRA_DIC1916_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    (fid.startsWith('MK') && fid !== 'MK005') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const isEastMac = fid === 'EL514' || fid === 'EL515' || fid === 'EL526';
    const note = isEastMac
      ? '31 Dicembre 1916: Macedonia greca orientale (Drama, Kavala, Serres) occupata dalla Bulgaria (co-flag GRE).'
      : '31 Dicembre 1916: Regno di Bulgaria (Zar Ferdinando I · PM Vasil Radoslavov).';
    return {
      ...res,
      o: 'BUL',
      fac: 'Asse',
      adminEntity: isEastMac
        ? 'Regno di Bulgaria — Macedonia Greca Occupata (Co-flag GRE)'
        : 'Regno di Bulgaria (Ferdinando I / Radoslavov · Asse)',
      note,
      historicalContext: note,
    };
  }
  if (GRE_ND_SALONICA_DIC1916_FIDS.has(fid)) {
    const note = '31 Dicembre 1916 (Scisma Nazionale Greco): Governo Provvisorio di Difesa Nazionale (Eleftherios Venizelos, Salonicco) in guerra con Bulgaria e Germania dal 23–24 nov 1916 — bandiera blu e bianca PRIVA di corona!';
    return { ...res, o: 'GRE_ND', fac: 'Alleati', adminEntity: 'Governo Provvisorio di Difesa Nazionale — Salonicco (Venizelos · Alleati)', note, historicalContext: note };
  }
  if (GRE_ATHENS_ROYALIST_DIC1916_FIDS.has(fid)) {
    const note = '31 Dicembre 1916 (Scisma Nazionale Greco): Regno di Grecia monarchico (Re Costantino I ad Atene) neutrale sotto blocco navale alleato dall’8 dicembre dopo i Noemvriana — bandiera reale CON corona (GRE_1863)!';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Atene (Re Costantino I · Neutrale · Blocco Alleato 8 Dic)', note, historicalContext: note };
  }
  if (ALB_ITA_DIC1916_FIDS.has(fid)) {
    const note = '31 Dicembre 1916: Valona e Albania meridionale sotto presidio militare italiano (co-flag ALB).';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Presidio Militare di Valona (Co-flag ALB)', note, historicalContext: note };
  }
  if (fid === 'AL034') {
    const note = '31 Dicembre 1916: Repubblica Autonoma Albanese di Korçë (Coriza), proclamata il 10 dicembre 1916 sotto protettorato militare francese (co-flag KORCE_1916)!';
    return { ...res, o: 'FRA', fac: 'Alleati', name: 'Korçë / Coriza (Repubblica Autonoma Albanese — 10 Dic 1916)', adminEntity: 'Francia — Repubblica Autonoma Albanese di Korçë (Co-flag KORCE_1916)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: "Regno d'Italia (Questione Romana Aperta)" };
  }

  // ── 6. PROTETTORATI DELL'IMPERO RUSSO IN ASIA CENTRALE (INTATTI) ──
  if (BUKHARA_EMIR_DIC1916_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Protettorato Impero Russo · Alim Khan · Co-flag RUS_EMP)' };
  }
  if (KHIVA_DIC1916_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Protettorato Impero Russo · Corasmia · Co-flag RUS_EMP)' };
  }

  // ── 7. IMPERO RUSSO ZARISTA (NICOLA II · PIETROGRADO · FINLANDIA, RIGA, ESTONIA, MINSK, BESSARABIA, UCRAINA, CAUCASO & ANATOLIA EST!) ──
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
    RUS_EMP_ANATOLIA_DIC1916_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isAnat = RUS_EMP_ANATOLIA_DIC1916_FIDS.has(fid);
    const note =
      fid.startsWith('FI') || fid.startsWith('FIN_HIST_')
        ? '31 Dicembre 1916: Granducato di Finlandia parte integrante dell’Impero Russo (NO indipendenza fino al 6 dic 1917!).'
        : fid === 'LV006' || fid === 'LV007'
          ? '31 Dicembre 1916: Riga resta saldamente in mano all’Impero Russo (cadrà ai tedeschi solo il 3 set 1917!).'
          : fid === 'EE004_WWI_ISLANDS' || fid.startsWith('EE')
            ? '31 Dicembre 1916: intera Estonia (continentale e isole) ancora parte dell’Impero Russo.'
            : fid.startsWith('ROM_BES_JUD_')
              ? '31 Dicembre 1916: Bessarabia governatorato dell’Impero Russo.'
              : isAnat
                ? '31 Dicembre 1916: Trebisonda, Erzurum, Erzincan, Van, Batum, Kars e Ardahan occupate dall’esercito imperiale russo (co-flag TUR).'
                : '31 Dicembre 1916 (anti-anacronismo): Impero Russo ancora zarista (Zar Nicola II · PM Aleksandr Trepov · assassinio di Rasputin nella notte del 29–30 dic N.S.!). NO Rivoluzione di Febbraio, NO bandiera rossa sovietica!';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      adminEntity: isAnat
        ? 'Impero Russo — Anatolia Orientale Occupata (Co-flag TUR)'
        : fid.startsWith('FI') || fid.startsWith('FIN_HIST_')
          ? 'Granducato di Finlandia — Impero Russo (RUS_EMP_1914)'
          : 'Impero Russo — Zar Nicola II / Pietrogrado (RUS_EMP_1914)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. PERSIA OCCIDENTALE OCCUPATA DAGLI OTTOMANI (KERMANSHAH & HAMADAN!) ──
  if (TUR_PERSIA_OCC_DIC1916_FIDS.has(fid)) {
    const note = '31 Dicembre 1916: occupazione ottomana (XIII Corpo) di Kermanshah e Hamadan in Persia occidentale (estate 1916 – feb/mar 1917 · co-flag IRN)!';
    return {
      ...res,
      o: 'TUR',
      fac: 'Asse',
      adminEntity: 'Impero Ottomano — Persia Occidentale Occupata (Kermanshah / Hamadan · Co-flag IRN)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. IMPERO OTTOMANO, MESOPOTAMIA (SOLO BASSORA UK — KUT/BAGHDAD TUR!) & ARABIA ──
  if (
    OTTOMAN_MID_EAST_DIC1916_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const overrideName =
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Impero Ottomano)' :
      fid === 'IQWA' ? 'Wasit / Kut-al-Amara (Impero Ottomano — Pre-Feb 1917!)' :
      fid === 'IQBG' ? 'Baghdad (Vilayet di Baghdad — Impero Ottomano!)' :
      fid === 'IQSD_WWI_SOUTH' ? 'Samarra (Impero Ottomano — Pre-Apr 1917!)' :
      fid === 'IQSD' ? 'Tikrit / Baiji (Impero Ottomano)' :
      fid === 'IQAN' ? 'Ramadi / Hīt / Al-Anbar (Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQKI' ? 'Kirkuk (Vilayet di Mosul — Impero Ottomano)' :
      res.name;
    const note =
      fid === 'IQWA' || fid === 'IQBG' || fid === 'IQSD_WWI_SOUTH'
        ? '31 Dicembre 1916 (anti-anacronismo): Kut-al-Amara (caduta solo 24–25 feb 1917), Baghdad (11 mar 1917) e Samarra (23 apr 1917) sono TUTTE ancora ottomane!'
        : fid.startsWith('PAL_')
          ? '31 Dicembre 1916 (anti-anacronismo): dopo El Arish (21 dic) e Magdhaba (23 dic) nel Sinai, Rafah (9 gen 1917), Gaza, Beersheba e Gerusalemme restano TUTTE ottomane!'
          : fid === 'HB_TRANSJORDAN'
            ? '31 Dicembre 1916: Aqaba e la Transgiordania restano saldamente ottomane (Aqaba cade solo il 6 lug 1917!).'
            : '31 Dicembre 1916: Impero Ottomano (Sultano Mehmed V · Gran Visir Said Halim Pascià — NO Talat Pascià fino al 4 feb 1917!).';
    return { ...res, o: 'TUR', fac: 'Asse', name: overrideName, adminEntity: 'Impero Ottomano — Sultano Mehmed V / Said Halim Pascià', note, historicalContext: note };
  }
  if (IRAQ_UK_DIC1916_FIDS.has(fid)) {
    const overrideName = String(res.name || '').replace(/Regno dell['’]Iraq/gi, 'Mesopotamia');
    const note = '31 Dicembre 1916: i britannici controllano SOLO la bassa Mesopotamia (Bassora, Amarah, Nasiriyah e Samawah · co-flag TUR). Kut e Baghdad restano ottomane!';
    return { ...res, o: 'UK', fac: 'Alleati', name: overrideName, adminEntity: 'Impero Britannico — Bassa Mesopotamia / Bassora (Co-flag TUR)', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1916, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Sultano Mehmed V / Said Halim Pascià' };
  }

  // ── 10. AFRICA ORIENTALE (LETTOW-VORBECK SE AOT GER!) ──
  if (fid === 'TZ_WWI_SE_LETTOW') {
    const note = '31 Dicembre 1916: la colonna tedesca di Paul von Lettow-Vorbeck resiste nel sud-est dell’Africa Orientale Tedesca (Rufiji, Kilwa, Lindi, Mahenge, Songea).';
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa Orientale Tedesca Sud-Est (Rufiji / Kilwa / Lindi / Mahenge — Lettow-Vorbeck)', adminEntity: 'Africa Orientale Tedesca Sud-Est — Lettow-Vorbeck (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF') {
    const note = '31 Dicembre 1916: centro-nord dell’Africa Orientale Tedesca e ferrovia centrale (Dar es Salaam e Tabora prese set 1916) sotto occupazione britannica (co-flag GER).';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Africa Orientale Tedesca — Centro-Nord / Ferrovia Centrale (Occupazione UK)', adminEntity: 'Africa Orientale Tedesca — Occupazione Britannica Centro-Nord (Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Belgio — Occupazione di Ruanda / Burundi (Ex AOT)' };
  }
  if (fid === 'HIST_XX_MOZAMBIQUE_PORTUGAL') {
    const note = '31 Dicembre 1916: Africa Orientale Portoghese intatta.';
    return { ...res, o: 'POR', fac: 'Alleati', adminEntity: 'Africa Orientale Portoghese', note, historicalContext: note };
  }

  // ── 11. AMERICHE & CARAIBI (USA/CUB/PAN/BRA/BOL/GTM NEUTRALI, USVI ANCORA DEN, DOM GOV. MIL. USA!) ──
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    const note = '31 Dicembre 1916 (anti-anacronismo): Indie Occidentali Danesi ancora sotto sovranità della Danimarca (referendum 14 dic, cessione fisica agli USA solo il 31 marzo 1917!).';
    return { ...res, o: 'DEN', fac: 'Neutrale', name: 'Indie Occidentali Danesi (Pre-31 Mar 1917 — DEN)', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi (Dannebrog)', note, historicalContext: note };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    const note = '31 Dicembre 1916 (anti-anacronismo): Stati Uniti ancora pienamente NEUTRALI! Pres. Woodrow Wilson rieletto il 7 nov; Nota di Pace del 18 dic 1916 (guerra solo 6 apr 1917!).';
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Stati Uniti d’America (Neutrale · Wilson · 48★)', note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') {
    return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale pre-7 Apr 1917)' };
  }
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') {
    return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Neutrale pre-7 Apr 1917)' };
  }
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    const note = '31 Dicembre 1916: Governo Militare statunitense nella Repubblica Dominicana instaurato il 29 novembre 1916 (Cap. Harry S. Knapp · co-flag USA).';
    return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana — Governo Militare USA (29 Nov 1916 · Co-flag USA)', note, historicalContext: note };
  }

  // ── 12. CINA BEIYANG (NEUTRALE!), SIAM (ELEFANTE BIANCO!), LIBERIA, BRASILE & RESTO DEL MONDO ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (BEIYANG_DIC1916_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '31 Dicembre 1916: Repubblica di Cina neutrale (Qingdao/Shandong occupati dal Giappone).'
      : '31 Dicembre 1916 (anti-anacronismo): Repubblica di Cina — Governo Beiyang (Li Yuanhong / Duan Qirui) ancora pienamente NEUTRALE (NO rottura dipl. fino al 14 mar 1917!).';
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang (Neutrale · 5 Colori)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '31 Dicembre 1916: Regno del Siam neutrale con bandiera rossa all’elefante bianco (SIA_1916).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Neutrale · Elefante Bianco SIA_1916)', note, historicalContext: note };
  }
  if (res.o === 'LBR') return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale)' };
  if (res.o === 'BRA') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Neutrale)' };
  if (res.o === 'BOL') return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Neutrale)' };
  if (res.o === 'GTM') return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Neutrale)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Re Alfonso XIII · Neutrale nella WWI)' };
  if (res.o === 'MEX') {
    const note = '31 Dicembre 1916: Congresso Costituente di Querétaro in corso (NO Costituzione fino al 5 feb 1917!); spedizione punitiva Pershing ancora nel Messico settentrionale.';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Congresso Querétaro · Pre-Feb 1917)', note, historicalContext: note };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Ovest Occupato TUR · Sfere R/UK)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Bethmann Hollweg · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Casa di Sassonia-Coburgo-Gotha · Post-Pasqua 1916)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    const note = fid === 'EGSIN' || fid === 'EGSIN_EAST'
      ? '31 Dicembre 1916: Sinai settentrionale — i britannici hanno preso El Arish (21 dic) e Magdhaba (23 dic 1916); Rafah e Gaza restano ottomane!'
      : '31 Dicembre 1916: Sultanato d’Egitto — Protettorato britannico sotto Sultano Hussein Kamel.';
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
  if (LIBYA_FREE_SENUSSI_DIC1916.has(fid)) {
    const note = '31 Dicembre 1916: entroterra cirenaico e Fezzan controllati dall’Ordine Senussita (pre-Accordo di Acroma apr 1917).';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Senussia)' : 'Fezzan Libero (Senussia)', note, historicalContext: note };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note = '31 Dicembre 1916: Impero d’Etiopia dopo la battaglia di Sagale (27 ott 1916) — Imperatrice Zewditu e Ras Tafari reggente.';
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Zewditu / Ras Tafari)", note, historicalContext: note };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaName =
      fid === 'ITH20_WWI_SW' ? 'Trentino Meridionale (Val di Ledro / Ala / Avio — ITA)' :
      fid === 'ITH32_WWI_NORTH' ? 'Altopiano di Asiago (ITA)' :
      fid === 'ITH33' ? 'Belluno / Cadore (ITA)' :
      fid === 'ITH34_WWI_EAST' ? 'Treviso — Sinistra Piave (ITA)' :
      fid === 'ITH35_WWI_EAST' ? 'Venezia — Sinistra Piave (ITA)' :
      fid === 'ITH41' ? 'Pordenone / Friuli Occidentale (ITA)' :
      fid === 'ITH42' ? 'Udine / Friuli (ITA)' :
      fid === 'ITH43' ? 'Gorizia (Conquistata Ago 1916 — Fronte dell’Isonzo)' :
      res.name;
    const itaNote =
      fid === 'ITH43' || fid === 'ITH42' || fid === 'ITH41' || fid === 'ITH33' || fid === 'ITH34_WWI_EAST' || fid === 'ITH35_WWI_EAST' || fid === 'ITH32_WWI_NORTH'
        ? '31 Dicembre 1916: linea dell’Isonzo con Gorizia (presa ago 1916), Friuli, Belluno, Treviso e Venezia saldamente italiani (guerra alla Germania dal 28 ago 1916).'
        : res.note;
    return { ...res, o: 'ITA', fac: 'Alleati', name: itaName, adminEntity: "Regno d'Italia (Fronte dell'Isonzo · Boselli / Cadorna)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
