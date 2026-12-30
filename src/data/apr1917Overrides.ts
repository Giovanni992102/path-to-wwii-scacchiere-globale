/**
 * Override Geopolitici e ADM1 — Scenario 30 Aprile 1917 (Step 108, nuova prima tappa cronologica assoluta, 109 fasi).
 *
 * Architettura anti-leak:
 * - applyApr1917Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Rivoluzione di Febbraio (8–16 mar N.S.): fine dei Romanov, doppio potere Governo Provvisorio (L'vov/Miljukov/Kerenskij)
 *   vs Soviet di Pietrogrado; Lenin rientra il 16 apr (Tesi di Aprile 17 apr). NO Repubblica Russa (14 set), NO SOV/RSFSR!
 * - Fronte Orientale pre-Riga/pre-Albion/pre-Tarnopol: Riga, isole estoni, Estonia, Latgale, Minsk, Bessarabia,
 *   Galizia orientale (Tarnopol) e Bucovina (Cernăuți/Suceava) ancora saldamente RUS_PROV!
 * - Granducato di Finlandia autonomo (20 mar, NO indipendenza); Rada Centrale ucraina autonomista (17 mar); Ozakom (22 mar).
 * - Fronte Occidentale: Operazione Alberich / Linea Hindenburg (Péronne/Bapaume/Albert/Noyon/Roye alleate), Arras/Vimy (9–12 apr),
 *   Offensiva Nivelle (16 apr).
 * - Fronte Italiano: linea statica sull'Isonzo (Gorizia, Friuli, Belluno, Treviso, Venezia 100% ITA — pre-10ª Isonzo & pre-Caporetto!).
 * - Scisma Nazionale Greco ancora aperto: GRE_ND (Salonicco/Macedonia/Creta/Egeo, Alleati) vs GRE (Atene, Neutrale sotto blocco).
 * - Medio Oriente: Baghdad (11 mar) & Samarra (IQSD_WWI_SOUTH, 23 apr) UK; Tikrit (IQSD), Ramadi (IQAN), Mosul, TUTTA Palestina
 *   (Gaza/Beersheba/Gerusalemme) e Aqaba (HB_TRANSJORDAN) ancora TUR!
 * - Africa Orientale: Lettow-Vorbeck attivo nel sud-est AOT (TZ_WWI_SE_LETTOW GER) — pre-Rovuma (25 nov 1917)!
 * - Americhe: USA (solo vs GER, 6 apr), Cuba & Panama (7 apr) Alleati; USVI trasferite agli USA (31 mar);
 *   Cina Beiyang (14 mar), Brasile (11 apr), Bolivia (13 apr), Guatemala (27 apr) solo rottura diplomatica (Neutrali!).
 * - Siam neutrale con bandiera rossa all'elefante bianco (SIA_1916 — pre-Trairanga 28 set 1917!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_APR_1917 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

// Belgio libero nel saliente dell'Yser (Ypres, Diksmuide, Veurne)
const BEL_YSER_ONLY_APR1917 = new Set(['BE252', 'BE253', 'BE258']);

// Territori tedeschi di frontiera pre-Versailles + Posnania
const GER_FRONTIER_APR1917_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Francia NE occupata (Nord/Lille/Cambrai, Aisne/Laon/St-Quentin, Ardennes) + Lussemburgo
const GER_WEST_OCC_APR1917_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33',
  'FRE11', // Nord (Lille / Douai / Cambrai / Valenciennes)
  'FRE21', // Aisne (Saint-Quentin / Laon)
  'FRF21', // Ardennes (Sedan / Mézières)
  'LU000',
]);

// Polonia del Congresso (occupazione tedesca — Consiglio Provvisorio di Stato gen 1917, co-flag POL)
const GER_CONGRESS_POLAND_APR1917_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Bielorussia occidentale occupata da GER (ovest linea Daugavpils–Baranoviči–Pinsk; ESCLUDE Minsk!)
const GER_BLR_WEST_APR1917_FIDS = new Set([
  'PL_KRESY_BLR_1_GRODNO', 'PL_KRESY_BLR_2_BREST', 'PL_KRESY_BLR_3_ASTRAVYETS',
  'PL_KRESY_BLR_5_ASHMYANY', 'PL_KRESY_BLR_6_VORANAVA', 'PL_KRESY_BLR_7_IWYE',
  'PL_KRESY_BLR_8_KARELICHY', 'PL_KRESY_BLR_9_NOVOGRUDOK', 'PL_KRESY_BLR_10_LIDA',
  'PL_KRESY_BLR_11_DZYATLAVA', 'PL_KRESY_BLR_12_SLONIM', 'PL_KRESY_BLR_13_ZEL_VA',
  'PL_KRESY_BLR_14_SVISLACH', 'PL_KRESY_BLR_15_VAWKAVYSK', 'PL_KRESY_BLR_16_BYERASTAVITSA',
  'PL_KRESY_BLR_17_MASTY', 'PL_KRESY_BLR_18_SHCHUCHYN', 'PL_KRESY_BLR_21_PINSK',
  'PL_KRESY_BLR_22_LYAKHAVICHY', 'PL_KRESY_BLR_23_BARANOVICHY', 'PL_KRESY_BLR_24_BYAROZA',
  'PL_KRESY_BLR_25_DRAHICHYN', 'PL_KRESY_BLR_26_IVANAVA', 'PL_KRESY_BLR_27_IVATSEVICHY',
  'PL_KRESY_BLR_28_KAMENETS', 'PL_KRESY_BLR_29_KOBRYN', 'PL_KRESY_BLR_30_MALARYTA',
  'PL_KRESY_BLR_31_PRUZHANY', 'PL_KRESY_BLR_32_ZHABINKA',
]);

// Volinia occidentale occupata da GER (Kovel / Volodymyr / Liuboml — est dello Stokhid resta RUS_PROV!)
const GER_VOLHYNIA_WEST_APR1917_FIDS = new Set([
  'PL_KRESY_UKR_91_HOROKHIV', 'PL_KRESY_UKR_92_IVANYCHI', 'PL_KRESY_UKR_93_LOKACHI',
  'PL_KRESY_UKR_95_VOLODYMYR', 'PL_KRESY_UKR_96_TURIISK', 'PL_KRESY_UKR_97_KOVEL',
  'PL_KRESY_UKR_98_LIUBOML', 'PL_KRESY_UKR_99_STARA_VYZHIVKA', 'PL_KRESY_UKR_100_SHATSK',
  'PL_KRESY_UKR_101_KAMIN_KASHYRSKYI', 'PL_KRESY_UKR_102_RATNE',
]);

// Lettonia occidentale occupata GER (SOLO Curlandia & Semigallia — Riga LV006/Pierīga LV007 restano RUS_PROV!)
const GER_LATVIA_WEST_APR1917_FIDS = new Set(['LV003', 'LV009']);

// Polonia asburgica (Governatorato di Lublino / Kielce -> AHE con co-flag POL)
const AHE_POLAND_LUBLIN_APR1917_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Galizia occidentale/centrale rimasta asburgica al 30 apr 1917 (ESCLUDE i 22 powiats orientali di Brusilov/Tarnopol!)
const AHE_GALICIA_WEST_APR1917_FIDS = new Set([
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

// Galizia Orientale (22 powiats Linea Brusilov 1916 / Tarnopol) + Bucovina ancora saldamente RUS_PROV al 30 apr 1917!
const RUS_PROV_EAST_GALICIA_BUKOVINA_FIDS = new Set([
  'RO215', // Suceava / Bucovina meridionale
  'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', // Cernăuți / Bucovina settentrionale
  'PL_KRESY_UKR_50_VERKHOVYNA', 'PL_KRESY_UKR_51_KOSIV', 'PL_KRESY_UKR_52_SNIATYN', 'PL_KRESY_UKR_53_HORODENKA',
  'PL_KRESY_UKR_70_BORSCHIV', 'PL_KRESY_UKR_71_CHORTKIV', 'PL_KRESY_UKR_72_ZALISHCHYKY', 'PL_KRESY_UKR_73_HUSIATYN',
  'PL_KRESY_UKR_74_PIDVOLOCHYSK', 'PL_KRESY_UKR_78_ZBARAZH', 'PL_KRESY_UKR_79_ZBORIV', 'PL_KRESY_UKR_80_TERNOPIL',
  'PL_KRESY_UKR_81_TEREBOVLIA', 'PL_KRESY_UKR_82_KOZOVA', 'PL_KRESY_UKR_83_BUCHACH', 'PL_KRESY_UKR_85_PIDHAITSI',
  'PL_KRESY_UKR_86_MONASTYRYSKA', 'PL_KRESY_UKR_103_TLUMACH', 'PL_KRESY_UKR_104_KOLOMYIA',
  'PL_KRESY_UKR_105_NADVIRNA', 'PL_KRESY_UKR_106_TYSMENYTSIA', 'PL_KRESY_UKR_113_BRODY',
]);

// Fronte italiano pre-10ª Isonzo & pre-Caporetto: Gorizia (ITH43), Friuli, Belluno, Treviso, Venezia = ITA!
const AHE_ITALY_BORDER_APR1917_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'HIST_IT_ZARA_ZARA', 'IT_FIUME',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
]);

// Albania occupata: nord/centro AHE, sud-ovest ITA (presidio Valona — NO protettorato Argirocastro fino al 3 giu!), Coriza FRA
const ALB_AHE_APR1917_FIDS = new Set(['AL011', 'AL012', 'AL013', 'AL014', 'AL015', 'AL021', 'AL022', 'AL031']);
const ALB_ITA_APR1917_FIDS = new Set(['AL032', 'AL033', 'AL035']);

// Valacchia, Oltenia & Dobrugia occupate (Brăila caduta il 5 gen 1917 — fronte fermo sul Siret!)
const GER_ROMANIA_OCC_APR1917_FIDS = new Set([
  'RO221', 'RO222', 'RO223', 'RO225',
  'RO311', 'RO312', 'RO313', 'RO314', 'RO315', 'RO316', 'RO317',
  'RO321', 'RO322',
  'RO411', 'RO412', 'RO413', 'RO414', 'RO415',
]);

// Cadrilater + Tracia Occ. + Macedonia greca orientale occupata BUL (Drama/Kavala/Serres — co-flag GRE)
const BUL_EXTRA_APR1917_FIDS = new Set([
  'BG325', 'BG332',
  'EL511', 'EL512', 'EL513',
  'EL514', 'EL515', 'EL526',
]);

// Scisma Nazionale Greco — Governo Provvisorio di Difesa Nazionale (Venizelos, Salonicco · Alleati)
const GRE_ND_SALONICA_APR1917_FIDS = new Set([
  'EL521', 'EL522', 'EL523', 'EL524', 'EL525', 'EL527', 'EL_AGIO_OROS',
  'EL531', 'EL532', 'EL533',
  'EL431', 'EL432', 'EL433', 'EL434',
  'EL411', 'EL412', 'EL413', 'EL422',
]);

// Scisma Nazionale Greco — Regno di Grecia (Re Costantino I, Atene · Neutrale sotto blocco alleato)
const GRE_ATHENS_ROYALIST_APR1917_FIDS = new Set([
  'EL301', 'EL302', 'EL303', 'EL304', 'EL305', 'EL306', 'EL307',
  'EL541', 'EL542', 'EL543',
  'EL611', 'EL612', 'EL613',
  'EL621', 'EL622', 'EL623', 'EL624',
  'EL631', 'EL632', 'EL633',
  'EL641', 'EL642', 'EL643', 'EL644', 'EL645',
  'EL651', 'EL652', 'EL653',
]);

// Emirato di Bukhara (protettorato russo intatto)
const BUKHARA_EMIR_APR1917_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION', 'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION', 'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION', 'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Khanato di Khiva (protettorato russo intatto)
const KHIVA_APR1917_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION', 'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Anatolia orientale occupata dalle truppe russe (Ozakom — co-flag TUR)
const RUS_PROV_ANATOLIA_APR1917_FIDS = new Set([
  'TR901', 'TR904', 'TR905', 'TR906',
  'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24',
  'TRB21', 'TRB22', 'TRB23',
]);

// Palestina INTERA, Transgiordania (Aqaba!), Siria, Libano, Alessandretta, Ramadi (IQAN), Tikrit (IQSD), Mosul, Kirkuk, Yemen N. -> TUR
const OTTOMAN_MID_EAST_APR1917_TUR_FIDS = new Set([
  'PAL_GAZ', 'PAL_BEER', 'PAL_JRS', 'PAL_LYD', 'PAL_TLV',
  'PAL_GAL', 'PAL_HFA', 'PAL_SAM',
  'HB_TRANSJORDAN', 'TR631',
  'IQNI', 'IQDA', 'IQAR', 'IQSU', 'IQKI',
  'IQAN', // Ramadi / Hīt ancora ottomane (Ramadi solo set 1917!)
  'IQSD', // Tikrit / Baiji ancora ottomane (Tikrit solo nov 1917!)
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Mesopotamia britannica (Kut 24-25 feb, Baghdad 11 mar, Samarra 23 apr 1917!)
const IRAQ_UK_APR1917_FIDS = new Set([
  'IQBG', 'IQSD_WWI_SOUTH', 'IQDI', 'IQBA', 'IQMU', 'IQWA', 'IQMA', 'IQDQ', 'IQQA', 'IQNA', 'IQKA', 'IQBB',
]);

// Cina intera sotto Governo Beiyang (Li Yuanhong / Duan Qirui — rottura dipl. 14 mar, NO guerra, NO Canton!)
const BEIYANG_APR1917_FIDS = new Set([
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

const LIBYA_FREE_SENUSSI_APR1917 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

export function applyApr1917Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (OPERAZIONE ALBERICH / LINEA HINDENBURG, ARRAS/VIMY, OFFENSIVA NIVELLE!) ──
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
      fid === 'FRE12_WWI_EAST'
        ? '30 Aprile 1917: Battaglia di Arras e conquista canadese del Crinale di Vimy (9–12 apr); Bapaume sgomberata dai tedeschi nell’Operazione Alberich (16 mar–5 apr).'
        : fid === 'FRE23_WWI_EAST'
          ? '30 Aprile 1917 (Operazione Alberich / Linea Hindenburg): Péronne, Albert, Ham e Roye appena evacuate dalla ritirata tedesca sulla Siegfriedstellung.'
          : fid === 'FRE22_WWI_NE'
            ? '30 Aprile 1917 (Operazione Alberich): Noyon, Nesle e Chauny tornate sotto controllo alleato dopo il ripiegamento tedesco sulla Linea Hindenburg.'
            : fid === 'FRE21_WWI_SOUTH'
              ? '30 Aprile 1917: Seconda Battaglia dell’Aisne (Offensiva Nivelle, iniziata il 16 apr) lungo lo Chemin des Dames (NO ammutinamenti fino a mag!).'
              : fid === 'FRF12_WWI_WEST'
                ? '30 Aprile 1917: Thann, Saint-Amarin e Dannemarie (Alta Alsazia occidentale) tenute dalla Francia dall’agosto 1914.'
                : '30 Aprile 1917: Dunkerque, Hazebrouck e Bailleul saldamente alleate.';
    const nameMap: Record<string, string> = {
      FR_HIST_POCHE_DUNKERQUE: 'Dunkerque / Littoral des Flandres (Alleati)',
      FRE11_WWI_WEST: 'Nord — Flandre Française (Hazebrouck / Bailleul)',
      FRE12_WWI_EAST: 'Pas-de-Calais Est — Arras / Vimy / Bapaume (Alleati)',
      FRE23_WWI_EAST: 'Somme Est — Péronne / Ham / Roye (Alberich · Alleati)',
      FRE22_WWI_NE: 'Oise Nord-Est — Noyon / Chauny (Alberich · Alleati)',
      FRE21_WWI_SOUTH: 'Aisne Sud — Soissons / Chemin des Dames (Off. Nivelle)',
      FRF12_WWI_WEST: 'Alta Alsazia Ovest (Thann / Dannemarie — FRA)',
    };
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: nameMap[fid] || res.name,
      adminEntity: 'Terza Repubblica Francese — Settore Alleato (Ribot / Nivelle · 30 Apr 1917)',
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
      ? '30 Aprile 1917: Fiandre occidentali orientali (Bruges, Ostenda, Roeselare) occupate dall’Impero Tedesco.'
      : fid === 'FRF32_WWI_NE'
        ? '30 Aprile 1917: Saliente di Saint-Mihiel tenuto dall’Impero Tedesco dal settembre 1914.'
        : fid === 'FRF31_WWI_NORTH'
          ? '30 Aprile 1917: bacino minerario di Briey–Longwy occupato dall’Impero Tedesco dall’agosto 1914.'
          : '30 Aprile 1917: settore nord delle Argonne occupato dall’Impero Tedesco.';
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
  if (BEL_YSER_ONLY_APR1917.has(fid)) {
    const note = '30 Aprile 1917: saliente alleato dell’Yser (Ypres, Diksmuide, Veurne) — pre-Messines (giu) e pre-Passchendaele (lug 1917)!';
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Fronte dell’Yser', note, historicalContext: note };
  }
  if (fid.startsWith('BE') && fid !== 'BE336') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco — Belgio Occupato (GER_1871 · Co-flag BEL)' };
  }
  if (GER_WEST_OCC_APR1917_FIDS.has(fid) || GER_FRONTIER_APR1917_FIDS.has(fid)) {
    const note =
      fid === 'FRE11' ? '30 Aprile 1917: Lille, Douai e Cambrai occupate dall’Impero Tedesco.' :
      fid === 'FRE21' ? '30 Aprile 1917: Saint-Quentin e Laon occupate dall’Impero Tedesco (Linea Hindenburg).' :
      fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33' ? '30 Aprile 1917: Reichsland Elsaß-Lothringen (Impero Tedesco).' :
      fid === 'LU000' ? '30 Aprile 1917: Granducato del Lussemburgo sotto occupazione tedesca.' :
      res.note;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: fid === 'LU000'
        ? 'Impero Tedesco — Lussemburgo Occupato (Co-flag LUX)'
        : fid === 'FRE11' || fid === 'FRE21' || fid === 'FRF21'
          ? 'Impero Tedesco — Francia Occupata (GER_1871 · Co-flag FRA)'
          : 'Impero Tedesco — Bethmann Hollweg (GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    const note = '30 Aprile 1917: l’Islanda è ancora territorio autonomo del Regno di Danimarca (pre-Atto d’Unione 1° dic 1918!).';
    return { ...res, o: 'DEN', fac: 'Neutrale', adminEntity: 'Regno di Danimarca — Islanda (Pre-Atto d’Unione 1° Dic 1918!)', note, historicalContext: note };
  }

  // ── 2. FRONTE ORIENTALE OCCUPATO DAGLI IMPERI CENTRALI (NO RIGA, NO ALBION, NO TARNOPOL, NO BUCOVINA!) ──
  if (
    GER_LATVIA_WEST_APR1917_FIDS.has(fid) ||
    fid.startsWith('LT') ||
    GER_CONGRESS_POLAND_APR1917_FIDS.has(fid) ||
    GER_BLR_WEST_APR1917_FIDS.has(fid) ||
    GER_VOLHYNIA_WEST_APR1917_FIDS.has(fid) ||
    GER_ROMANIA_OCC_APR1917_FIDS.has(fid)
  ) {
    const note =
      GER_LATVIA_WEST_APR1917_FIDS.has(fid)
        ? '30 Aprile 1917 (anti-anacronismo): Curlandia e Semigallia occupate dall’Impero Tedesco — Riga (3 set 1917) e le isole estoni (ott 1917) restano ancora RUSSE!'
        : fid.startsWith('LT')
          ? '30 Aprile 1917: Ober Ost tedesco in Lituania (nessuna Taryba ancora — solo set 1917!).'
          : GER_BLR_WEST_APR1917_FIDS.has(fid)
            ? '30 Aprile 1917: Bielorussia occidentale (Grodno, Brest, Baranoviči, Pinsk) sotto occupazione tedesca — Minsk resta saldamente russa!'
            : GER_VOLHYNIA_WEST_APR1917_FIDS.has(fid)
              ? '30 Aprile 1917: Volinia occidentale (Kovel, Volodymyr) occupata dall’Impero Tedesco lungo lo Stokhid.'
              : GER_ROMANIA_OCC_APR1917_FIDS.has(fid)
                ? '30 Aprile 1917: Valacchia (Bucarest), Oltenia, Dobrugia e Brăila (caduta 5 gen 1917) occupate dagli Imperi Centrali — fronte fermo sul Siret!'
                : '30 Aprile 1917: Polonia del Congresso (Regno di Polonia filo-Imperi Centrali, Consiglio Provvisorio di Stato gen 1917 · co-flag POL).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: GER_ROMANIA_OCC_APR1917_FIDS.has(fid)
        ? 'Impero Tedesco — Valacchia / Oltenia / Dobrugia Occupate (Co-flag ROM)'
        : GER_CONGRESS_POLAND_APR1917_FIDS.has(fid)
          ? 'Impero Tedesco — Polonia del Congresso (Co-flag POL)'
          : 'Impero Tedesco — Ober Ost (Fronte Orientale Apr 1917)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. GALIZIA ORIENTALE (TARNOPOL) & BUCOVINA (CERNĂUȚI / SUCEAVA) ANCORA RUS_PROV! ──
  if (RUS_PROV_EAST_GALICIA_BUKOVINA_FIDS.has(fid)) {
    const note = '30 Aprile 1917 (anti-anacronismo): Galizia orientale (Tarnopol, Brody, Kolomyia, Čortkiv) e Bucovina (Cernăuți, Suceava) restano ancora in mano al Governo Provvisorio Russo dopo l’Offensiva Brusilov del 1916 (riconquistate dagli Imperi Centrali solo a luglio 1917!).';
    return {
      ...res,
      o: 'RUS_PROV',
      fac: 'Alleati',
      adminEntity: 'Russia — Governo Provvisorio (Galizia Or. / Bucovina · Co-flag AHE)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. IMPERO AUSTRO-UNGARICO (PRE-10ª ISONZO & PRE-CAPORETTO: GORIZIA È ITA!) ──
  if (
    AHE_ITALY_BORDER_APR1917_FIDS.has(fid) ||
    AHE_GALICIA_WEST_APR1917_FIDS.has(fid) ||
    AHE_POLAND_LUBLIN_APR1917_FIDS.has(fid) ||
    ALB_AHE_APR1917_FIDS.has(fid) ||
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
      AHE_ITALY_BORDER_APR1917_FIDS.has(fid)
        ? '30 Aprile 1917 (anti-anacronismo): Trento, Bolzano, Trieste, Carso orientale, Istria e Fiume sono austro-ungarici — Gorizia, Friuli (Udine), Belluno e tutto il Veneto restano saldamente italiani!'
        : AHE_GALICIA_WEST_APR1917_FIDS.has(fid)
          ? '30 Aprile 1917: Galizia occidentale/centrale (Cracovia, Lwów, Przemyśl, Stryj) controllata dall’Austria-Ungheria; Tarnopol e la Bucovina sono ancora russe!'
          : ALB_AHE_APR1917_FIDS.has(fid)
            ? '30 Aprile 1917: Albania centro-settentrionale sotto occupazione militare austro-ungarica (co-flag ALB).'
            : '30 Aprile 1917: Impero Austro-Ungarico integro (Carlo I / Min. Est. Ottokar Czernin · AHE_1869).';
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
      adminEntity: AHE_POLAND_LUBLIN_APR1917_FIDS.has(fid)
        ? 'Impero Austro-Ungarico — Governatorato di Lublino / Kielce (Co-flag POL)'
        : 'Impero Austro-Ungarico — Carlo I / Czernin (AHE_1869)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. ROMANIA (LINEA DEL SIRET), BALCANI & SCISMA NAZIONALE GRECO (ATENE vs SALONICCO!) ──
  if (['RO211', 'RO212', 'RO213', 'RO214', 'RO216', 'RO224', 'RO226'].includes(fid)) {
    const note = '30 Aprile 1917: dopo la caduta di Brăila (5 gen 1917), il Regno di Romania (governo a Iași) tiene la Moldavia lungo la linea del fiume Siret (Focșani–Galați). Bessarabia ancora russa!';
    return { ...res, o: 'ROM', fac: 'Alleati', adminEntity: 'Regno di Romania — Moldavia (Iași · Linea del Siret)', note, historicalContext: note };
  }
  if (fid === 'MK005') {
    const note = '30 Aprile 1917: Bitola / Monastir è il solo lembo serbo riconquistato sul Fronte di Salonicco.';
    return { ...res, o: 'SER', fac: 'Alleati', name: 'Bitola / Monastir (Fronte di Salonicco — Regno di Serbia)', adminEntity: 'Regno di Serbia in Esilio — Bitola / Monastir (SER_1882)', note, historicalContext: note };
  }
  if (
    BUL_EXTRA_APR1917_FIDS.has(fid) ||
    fid.startsWith('RS22') ||
    fid === 'YUG_HIST_KOSOVO' ||
    (fid.startsWith('MK') && fid !== 'MK005') ||
    (fid.startsWith('BG') && res.o === 'BUL')
  ) {
    const isEastMac = fid === 'EL514' || fid === 'EL515' || fid === 'EL526';
    const note = isEastMac
      ? '30 Aprile 1917: Macedonia greca orientale (Drama, Kavala, Serres) occupata dalla Bulgaria (co-flag GRE).'
      : '30 Aprile 1917: Regno di Bulgaria (Zar Ferdinando I · PM Vasil Radoslavov).';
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
  if (GRE_ND_SALONICA_APR1917_FIDS.has(fid)) {
    const note = '30 Aprile 1917 (Scisma Nazionale Greco): Governo Provvisorio di Difesa Nazionale (Eleftherios Venizelos, Salonicco) belligerante a fianco dell’Intesa — bandiera blu e bianca PRIVA di corona reale (GRE_ND_1917)!';
    return { ...res, o: 'GRE_ND', fac: 'Alleati', adminEntity: 'Governo Provvisorio di Difesa Nazionale — Salonicco (Venizelos · Alleati)', note, historicalContext: note };
  }
  if (GRE_ATHENS_ROYALIST_APR1917_FIDS.has(fid)) {
    const note = '30 Aprile 1917 (Scisma Nazionale Greco): Regno di Grecia monarchico (Re Costantino I ad Atene) neutrale sotto blocco navale alleato — bandiera reale CON corona (GRE_1863)! (Abdicazione Costantino solo giugno 1917!)';
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia — Atene (Re Costantino I · Neutrale · Blocco Alleato)', note, historicalContext: note };
  }
  if (ALB_ITA_APR1917_FIDS.has(fid)) {
    const note = '30 Aprile 1917: Valona e Albania meridionale sotto presidio militare italiano (NO protettorato di Argirocastro fino al 3 giugno 1917! · co-flag ALB).';
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Presidio Militare di Valona (Pre-3 Giu 1917 · Co-flag ALB)', note, historicalContext: note };
  }
  if (fid === 'AL034') {
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Francia — Repubblica di Korçë / Coriza (Co-flag ALB)' };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: "Regno d'Italia (Pre-Nota Benedetto XV 1° Ago 1917)" };
  }

  // ── 6. PROTETTORATI RUSSI IN ASIA CENTRALE (INTATTI) ──
  if (BUKHARA_EMIR_APR1917_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Protettorato Russo · Alim Khan · Co-flag RUS_PROV)' };
  }
  if (KHIVA_APR1917_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Protettorato Russo · Corasmia · Co-flag RUS_PROV)' };
  }

  // ── 7. GOVERNO PROVVISORIO RUSSO (FINLANDIA, RIGA, ISOLE ESTONI, MINSK, BESSARABIA, UCRAINA, CAUCASO & ANATOLIA EST!) ──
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
    RUS_PROV_ANATOLIA_APR1917_FIDS.has(fid) ||
    res.o === 'SOV'
  ) {
    const isAnat = RUS_PROV_ANATOLIA_APR1917_FIDS.has(fid);
    const note =
      fid.startsWith('FI') || fid.startsWith('FIN_HIST_')
        ? '30 Aprile 1917 (anti-anacronismo): Granducato di Finlandia ancora parte della Russia — il manifesto del 20 marzo 1917 ripristina la Costituzione e l’autonomia (NO indipendenza fino al 6 dic 1917!).'
        : fid === 'LV006' || fid === 'LV007'
          ? '30 Aprile 1917 (anti-anacronismo): Riga resta saldamente in mano russa (cadrà ai tedeschi solo il 3 settembre 1917!).'
          : fid === 'EE004_WWI_ISLANDS' || fid.startsWith('EE')
            ? '30 Aprile 1917 (anti-anacronismo): intera Estonia (continentale e isole di Saaremaa/Hiiumaa) ancora in mano russa (Operazione Albion solo ott 1917!).'
            : fid.startsWith('ROM_BES_JUD_')
              ? '30 Aprile 1917 (anti-anacronismo): Bessarabia ancora governatorato russo (nessuna Repubblica Democratica Moldava fino al 15 dic 1917!).'
              : fid === 'SOV_ADM1_BLR_103_MINSK'
                ? '30 Aprile 1917: Minsk saldamente sotto il Governo Provvisorio Russo.'
                : fid.startsWith('SOV_ADM1_UKR_82') || fid === 'SOV_ADM1_UKR_98_KYIV'
                  ? '30 Aprile 1917: Kiev sede della Rada Centrale Ucraina (17 mar 1917), ancora AUTONOMISTA entro la Russia (NO UNR fino a nov 1917!).'
                  : isAnat
                    ? '30 Aprile 1917: Trebisonda, Erzurum, Erzincan, Van, Batum, Kars e Ardahan ancora occupate dall’esercito russo (Ozakom — co-flag TUR).'
                    : fid.startsWith('SOV_ADM1_GEO_') || fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_')
                      ? '30 Aprile 1917: Transcaucasia sotto il Comitato Speciale Transcaucasico (Ozakom, istituito a Tbilisi il 22 marzo 1917).'
                      : '30 Aprile 1917: Russia — Governo Provvisorio (Principe L’vov / Miljukov / Kerenskij) in doppio potere col Soviet di Pietrogrado; Lenin rientrato il 16 apr (Tesi di Aprile). NO Repubblica Russa fino al 14 set 1917, NO bandiera rossa sovietica!';
    return {
      ...res,
      o: 'RUS_PROV',
      fac: 'Alleati',
      adminEntity: isAnat
        ? 'Russia — Governo Provvisorio / Ozakom (Anatolia Or. · Co-flag TUR)'
        : fid.startsWith('FI') || fid.startsWith('FIN_HIST_')
          ? 'Granducato di Finlandia — Autonomia Ripristinata (20 Mar 1917 · RUS_PROV)'
          : 'Russia — Governo Provvisorio (L’vov / Pietrogrado · RUS_PROV_1917)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. IMPERO OTTOMANO, MESOPOTAMIA (BAGHDAD 11 MAR & SAMARRA 23 APR!) & ARABIA ──
  if (
    OTTOMAN_MID_EAST_APR1917_TUR_FIDS.has(fid) ||
    fid.startsWith('SYR_') ||
    fid.startsWith('LB') ||
    fid.startsWith('JO')
  ) {
    const overrideName =
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQKI' ? 'Kirkuk (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQSD' ? 'Tikrit / Baiji (Salah ad-Din Nord — Impero Ottomano)' :
      fid === 'IQAN' ? 'Ramadi / Hīt / Al-Anbar (Impero Ottomano)' :
      res.name;
    const note =
      fid.startsWith('PAL_')
        ? '30 Aprile 1917 (anti-anacronismo): dopo la presa britannica di Rafa (9 gen), la 1ª (26 mar) e 2ª Battaglia di Gaza (17–19 apr) si arenano — TUTTA la Palestina inclusa Gerusalemme resta ottomana!'
        : fid === 'HB_TRANSJORDAN'
          ? '30 Aprile 1917 (anti-anacronismo): Aqaba è ancora saldamente ottomana (cadrà alla Rivolta Araba solo il 6 luglio 1917!).'
          : fid === 'IQSD'
            ? '30 Aprile 1917: Tikrit resta ancora ottomana (Samarra presa dai britannici il 23 apr; Tikrit solo nov 1917!).'
            : fid === 'IQAN'
              ? '30 Aprile 1917: Ramadi e Hīt restano ancora ottomane (Ramadi solo set 1917!).'
              : '30 Aprile 1917: Impero Ottomano (Sultano Mehmed V · Gran Visir Mehmed Talat Pascià dal 4 feb 1917).';
    return { ...res, o: 'TUR', fac: 'Asse', name: overrideName, adminEntity: 'Impero Ottomano — Sultano Mehmed V / Talat Pascià', note, historicalContext: note };
  }
  if (IRAQ_UK_APR1917_FIDS.has(fid)) {
    const overrideName =
      fid === 'IQBG'
        ? 'Baghdad (Mesopotamia Britannica — 11 Mar 1917)'
        : fid === 'IQSD_WWI_SOUTH'
          ? 'Samarra / Salah ad-Din Sud (Mesopotamia Britannica — 23 Apr 1917)'
          : String(res.name || '').replace(/Regno dell['’]Iraq/gi, 'Mesopotamia');
    const note =
      fid === 'IQBG'
        ? '30 Aprile 1917: il gen. Stanley Maude ha conquistato Kut (24–25 feb) e Baghdad l’11 marzo 1917!'
        : fid === 'IQSD_WWI_SOUTH'
          ? '30 Aprile 1917: Samarra sul Tigri appena conquistata dalle forze britanniche e anglo-indiane il 23 aprile 1917 (Tikrit resta ottomana!).'
          : '30 Aprile 1917: Mesopotamia centro-meridionale sotto controllo britannico (gen. Stanley Maude).';
    return { ...res, o: 'UK', fac: 'Alleati', name: overrideName, adminEntity: 'Impero Britannico — Mesopotamia (Baghdad 11 Mar / Samarra 23 Apr)', note, historicalContext: note };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_APR_1917, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Asse', adminEntity: 'Impero Ottomano — Sultano Mehmed V / Talat Pascià' };
  }

  // ── 9. AFRICA ORIENTALE (LETTOW-VORBECK ANCORA DENTRO L'AOT — PRE-ROVUMA 25 NOV 1917!) ──
  if (fid === 'TZ_WWI_SE_LETTOW') {
    const note = '30 Aprile 1917 (anti-anacronismo): la colonna tedesca di Paul von Lettow-Vorbeck resiste ancora nel sud-est dell’Africa Orientale Tedesca (Rufiji, Kilwa, Lindi, Mahenge, Songea — entrerà in Mozambico solo il 25 nov 1917!).';
    return { ...res, o: 'GER', fac: 'Asse', name: 'Africa Orientale Tedesca Sud-Est (Rufiji / Kilwa / Lindi / Mahenge — Lettow-Vorbeck)', adminEntity: 'Africa Orientale Tedesca Sud-Est — Lettow-Vorbeck (GER_1871)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF') {
    const note = '30 Aprile 1917: centro-nord dell’Africa Orientale Tedesca e ferrovia centrale (Dar es Salaam–Tabora–Kigoma) sotto occupazione britannica (co-flag GER).';
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Africa Orientale Tedesca — Centro-Nord / Ferrovia Centrale (Occupazione UK)', adminEntity: 'Africa Orientale Tedesca — Occupazione Britannica Centro-Nord (Co-flag GER)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_RWANDA_BELGIUM' || fid === 'HIST_XX_BURUNDI') {
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Belgio — Occupazione di Ruanda / Burundi (Ex AOT)' };
  }
  if (fid === 'HIST_XX_MOZAMBIQUE_PORTUGAL') {
    const note = '30 Aprile 1917: Africa Orientale Portoghese intatta — Lettow-Vorbeck varcherà il Rovuma solo il 25 novembre 1917.';
    return { ...res, o: 'POR', fac: 'Alleati', adminEntity: 'Africa Orientale Portoghese (Pre-Rovuma Nov 1917)', note, historicalContext: note };
  }

  // ── 10. AMERICHE (USVI 31 MAR, CUBA/PANAMA 7 APR, ROTTURE DIPL. BRA/BOL/GTM!) ──
  if (fid === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
    const note = '30 Aprile 1917: Isole Vergini Statunitensi (Saint Thomas, Saint John, Saint Croix) appena cedute formalmente dalla Danimarca agli Stati Uniti il 31 marzo 1917 (bandiera USA 48 stelle!).';
    return { ...res, o: 'USA', fac: 'Alleati', name: 'Isole Vergini Statunitensi (31 Mar 1917)', adminEntity: 'Stati Uniti d’America — Isole Vergini (Ex Indie Occ. Danesi · 48★)', note, historicalContext: note };
  }
  if (fid.startsWith('CU') || res.o === 'CUB') {
    const note = '30 Aprile 1917: Repubblica di Cuba in guerra contro l’Impero Tedesco dal 7 aprile 1917 (Pres. Mario García Menocal).';
    return { ...res, o: 'CUB', fac: 'Alleati', adminEntity: 'Repubblica di Cuba (Alleati · 7 Apr 1917)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_PANAMA' || res.o === 'PAN') {
    const note = '30 Aprile 1917: Repubblica di Panama schierata con gli USA contro la Germania dal 7 aprile 1917 per la difesa del Canale.';
    return { ...res, o: 'PAN', fac: 'Alleati', adminEntity: 'Repubblica di Panama (Alleati · 7 Apr 1917)', note, historicalContext: note };
  }

  // ── 11. CINA BEIYANG (ROTTURA 14 MAR), SIAM (ELEFANTE BIANCO!), LIBERIA, BRASILE & RESTO DEL MONDO ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (BEIYANG_APR1917_FIDS.has(fid)) {
    const note = fid === 'CHN_SHANDONG'
      ? '30 Aprile 1917: Repubblica di Cina (rottura dipl. GER 14 mar, ancora neutrale; Qingdao/Shandong occupati dal Giappone).'
      : '30 Aprile 1917: Repubblica di Cina — Governo Beiyang (Pres. Li Yuanhong / PM Duan Qirui; rottura dipl. con GER 14 mar — NO guerra fino al 14 ago, NO governo rivale a Canton!).';
    return { ...res, o: 'BEIYANG', fac: 'Neutrale', adminEntity: 'Repubblica di Cina — Governo Beiyang (Rottura Dipl. 14 Mar · 5 Colori)', note, historicalContext: note };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    const note = '30 Aprile 1917 (anti-anacronismo): Regno del Siam ancora neutrale (guerra solo 22 lug 1917) — usa ancora la bandiera rossa con l’elefante bianco (SIA_1916; Trairanga solo 28 set 1917!).';
    return { ...res, o: 'SIA', fac: 'Neutrale', adminEntity: 'Regno del Siam (Neutrale · Elefante Bianco SIA_1916)', note, historicalContext: note };
  }
  if (res.o === 'LBR') {
    return { ...res, o: 'LBR', fac: 'Neutrale', adminEntity: 'Repubblica di Liberia (Neutrale pre-4 Ago 1917)' };
  }
  if (res.o === 'BRA') {
    return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Stati Uniti del Brasile (Rottura Dipl. 11 Apr — Pre-Guerra 26 Ott 1917)' };
  }
  if (res.o === 'BOL') {
    return { ...res, o: 'BOL', fac: 'Neutrale', adminEntity: 'Repubblica di Bolivia (Rottura Dipl. 13 Apr 1917)' };
  }
  if (res.o === 'GTM') {
    return { ...res, o: 'GTM', fac: 'Neutrale', adminEntity: 'Repubblica del Guatemala (Rottura Dipl. 27 Apr 1917)' };
  }
  if (res.o === 'MEX') {
    return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Costituzione Querétaro 5 Feb · Carranza 1° Mag)' };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Qajar · Presenza Russa N / UK S)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · Bethmann Hollweg · GER_1871)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Casa di Sassonia-Coburgo-Gotha)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Sultano Hussein Kamel (EGY_1914 · NO Fu'ad I!)" };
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
  if (LIBYA_FREE_SENUSSI_APR1917.has(fid)) {
    const note = '30 Aprile 1917: metà aprile 1917 Italia e Regno Unito firmano l’Accordo di Acroma con Idris al-Senussi, riconoscendogli autonomia interna nell’entroterra cirenaico.';
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia · Accordo di Acroma)' : fid === 'LYJU' ? 'Giofra / Zella (Senussia)' : 'Fezzan Libero (Senussia)', note, historicalContext: note };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN)" };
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
        ? '30 Aprile 1917 (anti-anacronismo): linea dell’Isonzo con Gorizia (presa ago 1916), Friuli, Belluno, Treviso e Venezia 100% italiani! (10ª Isonzo solo 12 mag; Caporetto solo 24 ott 1917!)'
        : res.note;
    return { ...res, o: 'ITA', fac: 'Alleati', name: itaName, adminEntity: "Regno d'Italia (Fronte dell'Isonzo · Boselli / Cadorna)", note: itaNote, historicalContext: itaNote };
  }
  return res;
}
