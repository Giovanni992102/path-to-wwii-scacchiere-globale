/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1915 (Step 111, nuova prima tappa cronologica assoluta, 112 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1915Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Fronte Occidentale: trincee statiche post-autunno 1915 (Champagne/Artois/Loos) — NO Verdun (Douaumont/Vaux FRA), NO Somme!
 * - Fronte Italiano: post-4ª Battaglia dell'Isonzo — Gorizia (ITH43) ancora AHE! Italia in guerra con AHE, TUR (21 ago), BUL (19 ott),
 *   ma ANCORA IN PACE con la Germania (fino al 28 ago 1916!).
 * - Fronte Orientale (post-Grande Ritirata russa, pre-Brusilov): Varsavia/Lublino/Lituania/Curlandia/Brest-Litovsk/Przemyśl/Lwów/Bucovina/Lutsk/Brody
 *   persi dalla Russia (NO Regno di Polonia pre-5 nov 1916!). RUS_EMP (Nicola II alla Stavka a Mogilëv, PM Goremykin) tiene Riga, Estonia, Minsk
 *   e la sottile fascia di Tarnopol/Strypa!
 * - Balcani: Bulgaria (14 ott, Didymoteicho 6 set) e AHE occupano interamente la Serbia (inclusa Monastir MK005); Montenegro (ME000) ANCORA INDIPENDENTE (`MNE`);
 *   Albania frammentata (Essad Pascià / ALB Neutrale, Valona/Fier ITA, Gjirokastër/Korçë GRE — NO AHE!);
 *   Grecia interamente neutrale unificata (Florina/Serres/Drama/Kavala/Salonicco tutte GRE — NO GRE_ND!); Romania e Portogallo neutrali!
 * - Impero Ottomano: Gallipoli evacuata a Suvla/Anzac (19–20 dic) ma Capo Helles (TR222) ANCORA occupata da UK/FRA (co-flag UK)!
 *   Kut-al-Amara (IQWA) assediata dal 7 dic (ancora UK, co-flag TUR); Erzurum/Trebisonda/Erzincan/Muş/Bitlis ancora TUR (solo Kars/Ardahan/Iğdır/Van RUS_EMP);
 *   Persia neutrale (NO occupazione ottomana di Kermanshah/Hamadan); intero Sinai e intero Hejaz (NO Rivolta Araba!) ancora TUR!
 * - Africa: Africa del Sud-Ovest (SAF_SWA) arresa a SAF (9 lug, Khorab, co-flag GER); Kamerun (AEF_CM) ancora GER (Yaoundé cade 1° gen 1916!);
 *   intera AOT (Dar es Salaam, Tabora, Ruanda, Burundi) ancora GER; Senussi occupano Sollum (EGMT) e l'entroterra libico (Italia sulle enclavi costiere).
 * - Cina: Impero di Cina (Yuan Shikai, 12 dic 1915, EMP_CHINA_1915) e rivolta dello Yunnan (25 dic, co-flag BEIYANG_1912);
 *   Haiti occupata USA (28 lug, co-flag USA); DOM sovrana; MEX_1893; SPR Neutrale (0 Comintern leak!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1915 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const BEL_YSER_ONLY_DIC1915 = new Set(['BE252', 'BE253', 'BE258']);

const GER_FRONTIER_DIC1915_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

const GER_WEST_OCC_DIC1915_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', 'FRE21', 'FRF21',
  'LU000',
]);

// Polonia del Congresso — Governatorato Generale di Varsavia (NO Regno di Polonia pre-5 nov 1916!)
const GER_CONGRESS_POLAND_DIC1915_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Bielorussia occidentale occupata da GER (ID verificati PL_KRESY_BLR_30..33!)
const GER_BLR_WEST_DIC1915_FIDS = new Set([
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

// Volinia occidentale occupata da GER (Kovel / Volodymyr / Liuboml)
const GER_VOLHYNIA_WEST_DIC1915_FIDS = new Set([
  'PL_KRESY_UKR_91_HOROKHIV', 'PL_KRESY_UKR_92_IVANYCHI', 'PL_KRESY_UKR_93_LOKACHI',
  'PL_KRESY_UKR_95_VOLODYMYR', 'PL_KRESY_UKR_96_TURIISK', 'PL_KRESY_UKR_97_KOVEL',
  'PL_KRESY_UKR_98_LIUBOML', 'PL_KRESY_UKR_99_STARA_VYZHIVKA', 'PL_KRESY_UKR_100_SHATSK',
  'PL_KRESY_UKR_101_KAMIN_KASHYRSKYI', 'PL_KRESY_UKR_102_RATNE',
]);

// Curlandia & Semigallia occupate da GER (Riga LV006/Pierīga LV007 restano RUS_EMP!)
const GER_LATVIA_WEST_DIC1915_FIDS = new Set(['LV003', 'LV009']);

// Governatorato Generale di Lublino / Kielce (AHE, NO Regno di Polonia!)
const AHE_POLAND_LUBLIN_DIC1915_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia + Bucovina + Lutsk + Brody riprese dagli Imperi Centrali (post-Grande Ritirata, PRE-Brusilov!)
const AHE_GALICIA_BUKOVINA_DIC1915_FIDS = new Set([
  'RO215', 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', // Bucovina
  'PL213', 'PL214', 'PL217', 'PL218', 'PL219', 'PL21A',
  'PL821', 'PL822', 'PL823', 'PL824', 'PL225',
  'PL_KRESY_UKR_50_VERKHOVYNA', 'PL_KRESY_UKR_51_KOSIV', 'PL_KRESY_UKR_52_SNIATYN', 'PL_KRESY_UKR_53_HORODENKA',
  'PL_KRESY_UKR_83_BUCHACH', 'PL_KRESY_UKR_84_BEREZHANY', 'PL_KRESY_UKR_85_PIDHAITSI', 'PL_KRESY_UKR_86_MONASTYRYSKA',
  'PL_KRESY_UKR_90_LUTSK', 'PL_KRESY_UKR_94_ROZHYSHCHE',
  'PL_KRESY_UKR_103_TLUMACH', 'PL_KRESY_UKR_104_KOLOMYIA', 'PL_KRESY_UKR_105_NADVIRNA', 'PL_KRESY_UKR_106_TYSMENYTSIA',
  'PL_KRESY_UKR_107_BOHORODCHANY', 'PL_KRESY_UKR_108_ROZHNIATIV', 'PL_KRESY_UKR_109_DOLYNA',
  'PL_KRESY_UKR_110_KALUSH', 'PL_KRESY_UKR_111_HALYCH', 'PL_KRESY_UKR_112_ROHATYN', 'PL_KRESY_UKR_113_BRODY',
  'PL_KRESY_UKR_114_BUSK', 'PL_KRESY_UKR_115_ZOLOCHIV', 'PL_KRESY_UKR_116_PEREMYSHLIANY',
  'PL_KRESY_UKR_117_ZHYDACHIV', 'PL_KRESY_UKR_118_STRYI', 'PL_KRESY_UKR_119_SKOLE',
  'PL_KRESY_UKR_120_TURKA', 'PL_KRESY_UKR_121_MYKOLAIV', 'PL_KRESY_UKR_122_DROHOBYCH',
  'PL_KRESY_UKR_123_STARYI_SAMBIR', 'PL_KRESY_UKR_124_SAMBIR', 'PL_KRESY_UKR_125_MOSTYSKA',
  'PL_KRESY_UKR_126_HORODOK', 'PL_KRESY_UKR_127_PUSTOMYTY', 'PL_KRESY_UKR_128_YAVORIV',
  'PL_KRESY_UKR_129_RADEKHIV', 'PL_KRESY_UKR_130_KAMIANKA_BUZKA', 'PL_KRESY_UKR_131_ZHOVKVA',
  'PL_KRESY_UKR_132_SOKAL',
]);

// Sottile striscia galiziana orientale attorno a Tarnopol / Strypa ancora tenuta da RUS_EMP al 31 dic 1915!
const RUS_EMP_TARNOPOL_STRYPA_DIC1915_FIDS = new Set([
  'PL_KRESY_UKR_70_BORSCHIV', 'PL_KRESY_UKR_71_CHORTKIV', 'PL_KRESY_UKR_72_ZALISHCHYKY',
  'PL_KRESY_UKR_73_HUSIATYN', 'PL_KRESY_UKR_74_PIDVOLOCHYSK',
  'PL_KRESY_UKR_78_ZBARAZH', 'PL_KRESY_UKR_79_ZBORIV', 'PL_KRESY_UKR_80_TERNOPIL',
  'PL_KRESY_UKR_81_TEREBOVLIA', 'PL_KRESY_UKR_82_KOZOVA',
]);

// Fronte italiano PRE-GORIZIA: Gorizia (ITH43) ANCORA AHE!
const AHE_ITALY_BORDER_DIC1915_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania frammentata al 31 dic 1915: nord/centro Essad Pascià / ritirata serba (ALB Neutrale), Valona/Fier ITA, Epiro Nord GRE
const ALB_UNOCC_DIC1915_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_DIC1915_FIDS = new Set(['AL032', 'AL035']);
const ALB_GRE_OCC_DIC1915_FIDS = new Set(['AL033', 'AL034']);

// Romania neutrale (confini 1913: include Cadrilater BG325/BG332!)
const ROM_NEUTRAL_DIC1915_FIDS = new Set([
  'RO211', 'RO212', 'RO213', 'RO214', 'RO216',
  'RO221', 'RO222', 'RO223', 'RO224', 'RO225', 'RO226',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
  'BG325', 'BG332',
]);

// Bulgaria: SOLO Tracia occ. (EL511..513, incl. Didymoteicho 6 set) — ferma alla frontiera greca!
const BUL_THRACE_DIC1915_FIDS = new Set(['EL511', 'EL512', 'EL513']);

// Emirato di Bukhara & Khanato di Khiva (protettorati Impero Russo)
const BUKHARA_EMIR_DIC1915_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);
const KHIVA_DIC1915_FIDS = new Set(['SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ']);

// Caucaso russo al 31 dic 1915: Kars, Iğdır, Ardahan (1878) + Van (ripresa ago 1915, co-flag TUR)!
// Erzurum (TRA11), Trebisonda (TR901), Erzincan (TRA12), Muş (TRB22), Bitlis (TRB23) restano OTTOMANI!
const RUS_EMP_CAUCASUS_DIC1915_FIDS = new Set(['TRA22', 'TRA23', 'TRA24', 'TRB21']);

// Medio Oriente ottomano: TUTTO Sinai, Palestina, Transgiordania, Siria, Libano, Alessandretta, Baghdad, Samarra, Mosul, Yemen N., Hejaz -> TUR
const OTTOMAN_MID_EAST_DIC1915_TUR_FIDS = new Set([
  'EGSIN', 'EGSIN_EAST', 'EGJS', 'EGJS_EAST', 'EGJS_WEST_OIL',
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', 'IQSD', 'IQSD_WWI_SOUTH',
  'IQBG', 'IQDI', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Bassa Mesopotamia UK + sacca assediata di Kut-al-Amara (IQWA, dal 7 dic 1915!)
const IRAQ_UK_DIC1915_FIDS = new Set(['IQBA', 'IQMA', 'IQDQ', 'IQMU', 'IQWA']);

// Cina sotto Impero di Cina di Yuan Shikai (proclamato 12 dic 1915, era Hongxian dal 1° gen 1916; Yunnan in rivolta 25 dic!)
const BEIYANG_DIC1915_FIDS = new Set([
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

// Libia italiana post-Qasr Bu Hadi (primavera 1915): enclavi costiere ITA vs interno/Sollum SENUSSI!
const LIBYA_COAST_ITA_DIC1915 = new Set(['LYTB', 'LYMB', 'LYNQ', 'LYBA', 'LYDR', 'LYBU']);
const LIBYA_SENUSSI_DIC1915 = new Set([
  'LYZA', 'LYJI', 'LYJG', 'LYNL', 'LYMI', 'LYSR', 'LYMJ', 'LYJA',
  'LYWA', 'LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU',
]);

// Colonie portoghesi ancora neutrali al 31 dic 1915 (guerra GER solo 9 mar 1916!)
const POR_COLONIES_DIC1915 = new Set([
  'HIST_XX_MOZAMBIQUE_PORTUGAL', 'HIST_XX_ANGOLA', 'HIST_XX_GUINEA_BISSAU',
  'HIST_XX_TIMOR_LESTE', 'HIST_XX_CAPE_VERDE', 'HIST_XX_SAO_TOME_AND_PRINCIPE',
  'HIST_XX_MACAU', 'MACAU',
]);

export function applyDec1915Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (STATICO POST-AUTUNNO 1915 · NO VERDUN, NO SOMME!) ──
  if (fid === 'FRE12_WWI_EAST' || fid === 'FRE23_WWI_EAST' || fid === 'FRE22_WWI_NE') {
    const note = '31 Dicembre 1915 (anti-anacronismo): linea statica post-Champagne/Artois/Loos — NO Verdun (Douaumont e Vaux saldamente francesi!), NO Somme!';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Francia Occupata (OHL Falkenhayn · Co-flag FRA)', note, historicalContext: note };
  }
  if (
    fid === 'FR_HIST_POCHE_DUNKERQUE' ||
    fid === 'FRE11_WWI_WEST' ||
    fid === 'FRE21_WWI_SOUTH' ||
    fid === 'FRF12_WWI_WEST'
  ) {
    const note = '31 Dicembre 1915: settore alleato (PM Aristide Briand dal 29 ott, comando unificato Joffre dic 1915; NO Verdun né Somme!).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Briand / Joffre (31 Dic 1915)', note, historicalContext: note };
  }
  if (
    fid === 'FRF23_WWI_NORTH' ||
    fid === 'FRF32_WWI_NE' ||
    fid === 'FRF31_WWI_NORTH' ||
    fid === 'BE252_WWI_EAST' ||
    fid === 'BE253_WWI_EAST'
  ) {
    const isBel = fid.startsWith('BE');
    const note = fid === 'FRF32_WWI_NE'
      ? '31 Dicembre 1915 (anti-anacronismo): saliente di Saint-Mihiel tedesco — Verdun NON è ancora iniziata (21 feb 1916); Forti Douaumont e Vaux saldamente francesi!'
      : isBel
        ? '31 Dicembre 1915: Belgio occupato dall’Impero Tedesco (solo angolo dell’Yser libero).'
        : '31 Dicembre 1915: Francia nord-orientale occupata dall’Impero Tedesco (OHL Erich von Falkenhayn).';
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
  if (BEL_YSER_ONLY_DIC1915.has(fid)) {
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Fronte dell’Yser' };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_DIC1915_FIDS.has(fid) || GER_FRONTIER_DIC1915_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (Co-flag FRA)'
          : 'Impero Tedesco — Falkenhayn OHL (In Pace con ITA! · GER_1871)',
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-1918)' };
  }

  // ── 2. FRONTE ORIENTALE OCCUPATO DA GER (GRANDE RITIRATA · NO REGNO DI POLONIA!) ──
  if (
    GER_LATVIA_WEST_DIC1915_FIDS.has(fid) ||
    fid.startsWith('LT') ||
    GER_CONGRESS_POLAND_DIC1915_FIDS.has(fid) ||
    GER_BLR_WEST_DIC1915_FIDS.has(fid) ||
    GER_VOLHYNIA_WEST_DIC1915_FIDS.has(fid)
  ) {
    const isCongPol = GER_CONGRESS_POLAND_DIC1915_FIDS.has(fid);
    const note = isCongPol
      ? '31 Dicembre 1915 (Grande Ritirata russa): Varsavia caduta il 5 ago 1915 — Governatorato Generale di Varsavia tedesco. NO Regno di Polonia (Atto del 5 Nov 1916 futuro!).'
      : '31 Dicembre 1915 (Grande Ritirata russa): Ober Ost tedesco (Lituania, Curlandia, Brest-Litovsk, Grodno, Vilnius, Pinsk) — Riga e Minsk restano russe!';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: isCongPol
        ? 'Impero Tedesco — Governatorato Generale di Varsavia (NO Polonia 1916!)'
        : 'Impero Tedesco — Ober Ost (Post-Grande Ritirata Dic 1915)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. STRISCIA GALIZIA ORIENTALE (TARNOPOL / STRYPA) ANCORA RUS_EMP! ──
  if (RUS_EMP_TARNOPOL_STRYPA_DIC1915_FIDS.has(fid)) {
    const note = '31 Dicembre 1915 (post-Grande Ritirata, pre-Brusilov): unica striscia galiziana orientale attorno a Tarnopol / Strypa rimasta all’Impero Russo (co-flag AHE)!';
    return { ...res, o: 'RUS_EMP', fac: 'Alleati', adminEntity: 'Impero Russo — Tarnopol / Strypa (Co-flag AHE)', note, historicalContext: note };
  }

  // ── 4. ROMANIA NEUTRALE (CONFINI 1913) ──
  if (ROM_NEUTRAL_DIC1915_FIDS.has(fid)) {
    const note = '31 Dicembre 1915 (anti-anacronismo): Regno di Romania ancora pienamente NEUTRALE nei confini del 1913 (entra in guerra solo il 27 agosto 1916!).';
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania (Neutrale · Re Ferdinando I / Brătianu)', note, historicalContext: note };
  }

  // ── 5. MONTENEGRO ANCORA INDIPENDENTE (`MNE`!) ──
  if (fid === 'ME000') {
    const note = '31 Dicembre 1915 (anti-anacronismo): Regno del Montenegro ancora INDIPENDENTE e combattente al fianco dell’Intesa (assalto al Lovćen e caduta di Cettigne solo nel gennaio 1916!).';
    return { ...res, o: 'MNE', fac: 'Alleati', name: 'Montenegro / Cettigne (Ancora Indipendente — Pre-Gen 1916!)', adminEntity: 'Regno del Montenegro — Re Nicola I (Alleati · MNE_1910)', note, historicalContext: note };
  }

  // ── 6. IMPERO AUSTRO-UNGARICO (GORIZIA, BUCOVINA, LUTSK, BRODY, SERBIA NORD, LUBLINO!) ──
  if (
    AHE_ITALY_BORDER_DIC1915_FIDS.has(fid) ||
    AHE_GALICIA_BUKOVINA_DIC1915_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_DIC1915_FIDS.has(fid) ||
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
    fid.startsWith('RS21')
  ) {
    const isGorizia = fid === 'ITH43';
    const isLublin = AHE_POLAND_LUBLIN_DIC1915_FIDS.has(fid);
    const isSerb = fid === 'RS110' || fid.startsWith('RS21');
    const overrideName =
      fid === 'ITH43' ? 'Gorizia / Görz (Ancora AHE — Pre-Ago 1916!)' :
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (AHE)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (AHE)' :
      fid === 'ITH44' ? 'Trieste / Triest (AHE)' :
      fid === 'HR036' ? 'Istria / Pola (AHE)' :
      fid === 'IT_FIUME' ? 'Fiume (Corpus Separatum — AHE)' :
      res.name;
    const note = isGorizia
      ? '31 Dicembre 1915 (anti-anacronismo, post-4ª Battaglia dell’Isonzo): Gorizia è ANCORA austro-ungarica (presa dall’Italia solo l’8–9 agosto 1916!).'
      : isLublin
        ? '31 Dicembre 1915: Governatorato Generale austro-ungarico di Lublino / Kielce (NO Regno di Polonia pre-5 nov 1916!).'
        : isSerb
          ? '31 Dicembre 1915: Serbia centro-settentrionale occupata dall’Austria-Ungheria (Belgrado caduta il 9 ott 1915 · co-flag SER).'
          : AHE_GALICIA_BUKOVINA_DIC1915_FIDS.has(fid)
            ? '31 Dicembre 1915 (post-Grande Ritirata, pre-Brusilov): Przemyśl (3 giu), Lwów (22 giu), Bucovina, Lutsk e Brody saldamente austro-ungariche.'
            : '31 Dicembre 1915: Impero Austro-Ungarico (Francesco Giuseppe I / Stürgkh / Burián / Conrad).';
    return {
      ...res,
      o: 'AHE',
      fac: 'Asse',
      name: overrideName,
      adminEntity: isLublin
        ? 'Impero Austro-Ungarico — Gov. Militare di Lublino (NO Polonia 1916!)'
        : 'Impero Austro-Ungarico — Francesco Giuseppe I (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. BULGARIA (SERBIA EST/SUD, KOSOVO, MACEDONIA & DIDYMOTEICHO — FERMA ALLA FRONTIERA GRECA!) ──
  if (
    BUL_THRACE_DIC1915_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    fid.startsWith('MK') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const isSerb = fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK');
    const note = isSerb
      ? '31 Dicembre 1915: Bulgaria entrata in guerra il 14 ott 1915 — Niš (5 nov), Skopje, Pristina e Monastir/Bitola occupate (co-flag SER).'
      : BUL_THRACE_DIC1915_FIDS.has(fid)
        ? '31 Dicembre 1915: Tracia occidentale e corridoio della Maritza / Didymoteicho ceduto dagli ottomani il 6 set 1915.'
        : '31 Dicembre 1915: Regno di Bulgaria (Zar Ferdinando I · PM Vasil Radoslavov — ferma alla frontiera greca!).';
    return {
      ...res,
      o: 'BUL',
      fac: 'Asse',
      adminEntity: isSerb
        ? 'Regno di Bulgaria — Serbia & Macedonia Occupate (Co-flag SER)'
        : 'Regno di Bulgaria (Ferdinando I / Radoslavov · Asse)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. ALBANIA FRAMMENTATA (NO AHE!) & GRECIA UNIFICATA NEUTRALE (TUTTA MACEDONIA GRE!) ──
  if (ALB_UNOCC_DIC1915_FIDS.has(fid)) {
    const note = '31 Dicembre 1915 (anti-anacronismo): Albania priva di autorità centrale (Essad Pascià a Tirana/Durazzo · ritirata invernale serba) — NO occupazione AHE fino a gen–feb 1916!';
    return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: 'Principato d’Albania — Essad Pascià / Ritirata Serba (NO AHE!)', note, historicalContext: note };
  }
  if (ALB_ITA_DIC1915_FIDS.has(fid)) {
    const note = '31 Dicembre 1915: Valona e Fier presidiate dall’Italia (co-flag ALB).';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Presidio Militare di Valona (Co-flag ALB)', note, historicalContext: note };
  }
  if (ALB_GRE_OCC_DIC1915_FIDS.has(fid)) {
    const note = '31 Dicembre 1915: Epiro Settentrionale (Gjirokastër / Korçë) occupato militarmente dalla Grecia (NO Repubblica di Korçë fino al 10 dic 1916 · co-flag ALB).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Epiro del Nord Occupato (Co-flag ALB)', note, historicalContext: note };
  }
  if (fid.startsWith('EL') && fid !== 'EL421' && !BUL_THRACE_DIC1915_FIDS.has(fid)) {
    const note = fid === 'EL522'
      ? '31 Dicembre 1915: gli Alleati presidiano il campo trincerato di Salonicco (sbarco 5 ott) su suolo greco formalmente NEUTRALE (NO GRE_ND fino a ott 1916!).'
      : '31 Dicembre 1915 (anti-anacronismo): Regno di Grecia unito e NEUTRALE (Re Costantino I / PM Skouloudis; Florina, Serres, Drama e Kavala tutte GRE!).';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Costantino I / Skouloudis (Neutrale · GRE_1863)', note, historicalContext: note };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: "Regno d'Italia (Questione Romana Aperta)" };
  }

  // ── 9. PORTOGALLO & COLONIE (ANCORA NEUTRALI PRE-9 MAR 1916!) ──
  if (fid.startsWith('PT') || POR_COLONIES_DIC1915.has(fid)) {
    const note = '31 Dicembre 1915 (anti-anacronismo): Prima Repubblica Portoghese (Pres. Bernardino Machado) e colonie ANCORA NEUTRALI (guerra con la Germania solo il 9 mar 1916!).';
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese (Neutrale · Pre-9 Mar 1916)', note, historicalContext: note };
  }

  // ── 10. PROTETTORATI DELL'IMPERO RUSSO IN ASIA CENTRALE ──
  if (BUKHARA_EMIR_DIC1915_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Protettorato Impero Russo · Co-flag RUS_EMP)' };
  }
  if (KHIVA_DIC1915_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Protettorato Impero Russo · Co-flag RUS_EMP)' };
  }

  // ── 11. IMPERO RUSSO (NICOLA II ALLA STAVKA A MOGILËV · PM GOREMYKIN · KARS/ARDAHAN/IĞDIR/VAN!) ──
  if (
    fid.startsWith('FI') ||
    fid.startsWith('FIN_HIST_') ||
    fid.startsWith('EE') ||
    fid === 'LV005' || fid === 'LV006' || fid === 'LV007' || fid === 'LV008' ||
    fid.startsWith('ROM_BES_JUD_') ||
    fid.startsWith('SOV_ADM1_') ||
    fid.startsWith('SOV_NW_RUS_') ||
    fid === 'SOV_BYAHOML_BSSR' ||
    fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_BLR_') ||
    fid.startsWith('PL_KRESY_UKR_') ||
    RUS_EMP_CAUCASUS_DIC1915_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isVan = fid === 'TRB21';
    const note = isVan
      ? '31 Dicembre 1915: Van occupata dall’Impero Russo (co-flag TUR) — Erzurum, Trebisonda ed Erzincan sono TUTTE ancora ottomane!'
      : '31 Dicembre 1915: Impero Russo zarista (Zar Nicola II alla Stavka a Mogilëv dal 5 set · PM Ivan Goremykin — NO Stürmer fino a feb 1916! · Rasputin vivo).';
    return {
      ...res,
      o: 'RUS_EMP',
      fac: 'Alleati',
      adminEntity: isVan
        ? 'Impero Russo — Van Occupata (Co-flag TUR)'
        : 'Impero Russo — Nicola II / Goremykin (RUS_EMP_1914)',
      note,
      historicalContext: note,
    };
  }

  // ── 12. PERSIA NEUTRALE (NO OCCUPAZIONE OTTOMANA!) ──
  if (fid.startsWith('IRN_')) {
    const note = '31 Dicembre 1915: Impero di Persia neutrale — truppe russe avanzano verso Qazvin, Hamadan e Qom (NO occupazione ottomana!).';
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Neutrale · Sfere R/UK)', note, historicalContext: note };
  }

  // ── 13. IMPERO OTTOMANO (CAPO HELLES CONTESA!, ERZURUM/TREBISONDA/SINAI/HEJAZ TUR!) & KUT ASSEDIATA ──
  if (fid === 'TR222') {
    const note = '31 Dicembre 1915 (anti-anacronismo critico!): Anzac Cove e Suvla Bay evacuati il 19–20 dic, ma CAPO HELLES (punta sud di Gallipoli) è ANCORA occupata da UK e FRA (evacuazione finale 8–9 gen 1916 · co-flag UK)!';
    return { ...res, o: 'TUR', fac: 'Asse', name: 'Çanakkale / Gallipoli (Capo Helles Ancora UK/FRA!)', adminEntity: 'Impero Ottomano — Gallipoli (Capo Helles Co-flag UK)', note, historicalContext: note };
  }
  if (
    OTTOMAN_MID_EAST_DIC1915_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const note = fid.startsWith('EG')
      ? '31 Dicembre 1915: intero Sinai sotto controllo ottomano — fronte britannico sul Canale di Suez (co-flag EGY).'
      : '31 Dicembre 1915: Impero Ottomano (Mehmed V · Said Halim Pascià) — Erzurum, Trebisonda, Baghdad, Gerusalemme e tutto il Hejaz ancora ottomani!';
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Mehmed V / Said Halim Pascià', note, historicalContext: note };
  }
  if (IRAQ_UK_DIC1915_FIDS.has(fid)) {
    const isKut = fid === 'IQWA';
    const note = isKut
      ? '31 Dicembre 1915 (anti-anacronismo): Kut-al-Amara è ASSEDIATA dagli ottomani dal 7 dicembre 1915 dopo Ctesifonte — il corpo anglo-indiano di Townshend si arrende solo il 29 aprile 1916!'
      : '31 Dicembre 1915: bassa Mesopotamia (Basra, Amara, Nasiriyah, Samawah) sotto controllo britannico (co-flag TUR).';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: isKut ? 'Wasit / Kut-al-Amara (Sacca UK Assediata — Dal 7 Dic 1915!)' : res.name,
      adminEntity: isKut
        ? 'Impero Britannico — Kut-al-Amara Assediata (Co-flag TUR)'
        : 'Impero Britannico — Bassa Mesopotamia (Co-flag TUR)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_QATAR' || fid === 'HIST_XX_QATAR_2') {
    const note = '31 Dicembre 1915: sfera UK dopo il ritiro ottomano (ago 1915), ma pre-Trattato Anglo-Qatariota (3 nov 1916 · nessun co-flag QAT!).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Sceiccato del Qatar (Pre-Trattato UK 3 Nov 1916)', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1915, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    const note = ['TRA11', 'TRA12', 'TR901', 'TRB22', 'TRB23'].includes(fid)
      ? '31 Dicembre 1915 (anti-anacronismo): Erzurum (16 feb 1916), Trebisonda (18 apr 1916), Erzincan, Muş e Bitlis sono TUTTE ancora ottomane!'
      : '31 Dicembre 1915: Impero Ottomano (Mehmed V · Said Halim Pascià).';
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Mehmed V / Said Halim Pascià', note, historicalContext: note };
  }

  // ── 14. AFRICA (SWA SAF!, KAMERUN YAOUNDÉ GER!, AOT/RUANDA/BURUNDI GER!, SOLLUM & LIBIA INT. SENUSSI!) ──
  if (fid === 'WALVIS_BAY') {
    const note = "31 Dicembre 1915: Walvis Bay — exclave portuale della Provincia del Capo dell'Unione Sudafricana, scalo strategico atlantico dell'Africa del Sud-Ovest occupata dopo la resa tedesca di Khorab (9 luglio 1915).";
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Walvis Bay (Exclave Portuale — Unione Sudafricana)', adminEntity: 'Unione Sudafricana — Provincia del Capo / Walvis Bay', note, historicalContext: note };
  }
  if (fid === 'SAF_SWA') {
    const note = '31 Dicembre 1915: Africa del Sud-Ovest tedesca arresa il 9 luglio 1915 (Trattato di Khorab) — occupazione militare dell’Unione Sudafricana (co-flag GER)!';
    return { ...res, o: 'SAF', fac: 'Alleati', name: 'Africa del Sud-Ovest (Occupazione SAF — Resa 9 Lug 1915)', adminEntity: 'Unione Sudafricana — SWA Occupata (Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'AEF_CM') {
    const note = '31 Dicembre 1915 (anti-anacronismo): Kamerun ridotto all’ultimo caposaldo di Yaoundé (cade il giorno successivo, 1° gen 1916!) e al forte isolato di Mora (feb 1916)!';
    return { ...res, o: 'GER', fac: 'Asse', name: 'Kamerun — Yaoundé / Mora (Ancora GER — Cade 1° Gen 1916!)', adminEntity: 'Impero Tedesco — Kamerun (Ultima Difesa Pre-1° Gen 1916)', note, historicalContext: note };
  }
  if (fid === 'UK_NORTHERN_CAMEROONS' || fid === 'UK_SOUTHERN_CAMEROONS') {
    const note = '31 Dicembre 1915: settore britannico del Camerun già occupato (co-flag GER).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Impero Britannico — Camerun Occupato (Co-flag GER)', note, historicalContext: note };
  }
  if (
    fid === 'TZ_WWI_SE_LETTOW' ||
    fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
    fid === 'HIST_XX_RWANDA_BELGIUM' ||
    fid === 'HIST_XX_BURUNDI'
  ) {
    const note = '31 Dicembre 1915 (anti-anacronismo): INTERA Africa Orientale Tedesca (Dar es Salaam, Tabora, Kigoma, Ruanda e Burundi!) ancora tedesca (grande offensiva alleata solo dal mar 1916)!';
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Africa Orientale Tedesca — Impero Tedesco (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'EGMT') {
    const note = '31 Dicembre 1915: Matruh / Sollum occupata dalla rivolta dei Senussi filo-ottomani (nov 1915 — ripresa dai britannici solo il 14 mar 1916 · co-flag EGY)!';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: 'Matruh / Sollum (Occupazione Senussita — Nov 1915)', adminEntity: 'Ordine Senussita — Sollum / Deserto Occidentale (Co-flag EGY)', note, historicalContext: note };
  }
  if (LIBYA_COAST_ITA_DIC1915.has(fid)) {
    const note = '31 Dicembre 1915: dopo Qasr Bu Hadi (primavera 1915), il controllo italiano in Libia è ristretto alle sole enclavi costiere!';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Libia Italiana — Enclave Costiera (Post-Qasr Bu Hadi)', note, historicalContext: note };
  }
  if (LIBYA_SENUSSI_DIC1915.has(fid)) {
    const note = '31 Dicembre 1915: entroterra della Tripolitania, Cirenaica e Fezzan sotto controllo senussita e ribelli filo-ottomani!';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', adminEntity: 'Ordine Senussita — Entroterra Libico (Resistenza 1915)', note, historicalContext: note };
  }

  // ── 15. AMERICHE, CINA (IMPERO DI CINA YUAN SHIKAI 12 DIC!), SIERRA LEONE & NEUTRALI GLOBALI ──
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Indie Occidentali Danesi (Dannebrog)' };
  }
  if (fid === 'HIST_XX_SIERRA_LEONE') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia e Protettorato della Sierra Leone (UK · Pre-1916)' };
  }
  if (res.o === 'USA' || fid.startsWith('US')) {
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Stati Uniti d’America (Neutrale · Wilson · 48★)' };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') return { ...res, o: 'CUB', fac: 'Neutrale', adminEntity: 'Repubblica di Cuba (Neutrale)' };
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') return { ...res, o: 'PAN', fac: 'Neutrale', adminEntity: 'Repubblica di Panama (Neutrale)' };
  if (res.o === 'HAI' || fid === 'HIST_XX_HAITI') {
    const note = '31 Dicembre 1915: occupazione militare degli Stati Uniti ad Haiti avviata il 28 luglio 1915 (convenzione ratificata a novembre · co-flag USA).';
    return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti — Occupazione Militare USA (28 Lug 1915 · Co-flag USA)', note, historicalContext: note };
  }
  if (res.o === 'DOM' || fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    const note = '31 Dicembre 1915 (anti-anacronismo): Repubblica Dominicana ancora pienamente sovrana — NO sbarchi Marines USA fino al maggio 1916!';
    return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Sovrana · Pre-Mag 1916)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_MONGOLIA') {
    const note = '31 Dicembre 1915: Trattato di Kjachta (7 giugno 1915) — autonomia della Mongolia Esterna sotto il Bogd Khan e sovranità nominale cinese.';
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Autonomia Kjachta 7 Giu 1915)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)', note, historicalContext: note };
  }
  if (BEIYANG_DIC1915_FIDS.has(fid)) {
    const isYunnan = fid === 'CHN_YUNNAN';
    const note = isYunnan
      ? '31 Dicembre 1915: il 25 dicembre 1915 lo Yunnan (Cai E, Tang Jiyao) avvia la Guerra di Protezione Nazionale contro l’Impero di Cina di Yuan Shikai (co-flag repubblicana a 5 colori BEIYANG_1912)!'
      : fid === 'CHN_SHANDONG'
        ? '31 Dicembre 1915: Impero di Cina (transizione Hongxian · Qingdao/Shandong occupata dal Giappone).'
        : '31 Dicembre 1915: il 12 dicembre 1915 Yuan Shikai accetta il trono proclamando l’Impero di Cina (era Hongxian dal 1° gen 1916 · EMP_CHINA_1915 in transizione con 5 colori).';
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: isYunnan
        ? 'Impero di Cina — Rivolta dello Yunnan (25 Dic 1915 · Co-flag 5 Colori)'
        : 'Impero di Cina — Yuan Shikai (Era Hongxian · EMP_CHINA_1915)',
      note,
      historicalContext: note,
    };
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
    const note = '31 Dicembre 1915: gli USA hanno riconosciuto de facto Venustiano Carranza il 19 ott 1915 (NO spedizione Pershing fino a mar 1916; bandiera MEX_1893).';
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Carranza · MEX_1893)', note, historicalContext: note };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Falkenhayn OHL · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Pre-Rivolta di Pasqua Apr 1916!)' };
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
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Lij Iyasu · Neutrale)" };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Habibullah Khan · AFG_1901)" };
  if (res.o === 'ITA') {
    const itaNote = '31 Dicembre 1915: post-4ª Battaglia dell’Isonzo (PM Antonio Salandra, Gen. Cadorna) — Gorizia ancora AHE; in guerra con AHE, TUR (21 ago) e BUL (19 ott), ma IN PACE CON GER!';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Regno d'Italia (Salandra / Cadorna · In Pace con GER!)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
