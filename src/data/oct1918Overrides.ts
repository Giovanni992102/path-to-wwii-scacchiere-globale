/**
 * Override Geopolitici e ADM1 — Scenario 31 Ottobre 1918 (Step 104, nuova prima tappa cronologica assoluta, 105 fasi).
 *
 * Architettura anti-leak:
 * - applyOct1918Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - WWI ancora formalmente in corso sul fronte occidentale e italiano!
 *   Armistizi firmati: Salonicco (BUL, 29 set) e Mudros (TUR, 30 ott).
 *   NON ancora firmati/avvenuti: Villa Giusti (3 nov), Compiègne (11 nov), Repubblica GER (9 nov),
 *   Rep. Austria Tedesca (12 nov), Rep. Pop. Ungheria (16 nov), Lettonia (18 nov),
 *   Regno SCS (1° dic), Islanda (1° dic), Kolčak (18 nov), Lettow-Vorbeck (25 nov),
 *   Posnania (27 dic), Mosul UK (nov), Costantinopoli Alleati (12–13 nov), Baku UK (17 nov).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_OTT_1918 } from './historySteps';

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

// Costa belga appena liberata (Cento Giorni: Ostenda 17 ott, Bruges/Zeebrugge ~19 ott)
const BEL_LIBERATED_COAST_OCT1918 = new Set([
  'BE251', 'BE252', 'BE253', 'BE254', 'BE255', 'BE256', 'BE257', 'BE258',
]);

// Territori tedeschi di frontiera (pre-Versailles + Posnania non ancora insorta!)
const GER_FRONTIER_OCT1918_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Alsazia-Lorena + Ardennes occupate + Lussemburgo (Meurthe-et-Moselle / Nancy FRF31 resta FRA!)
const GER_WEST_OCC_OCT1918_FIDS = new Set([
  'FRF11', 'FRF12', 'FRF33', // Alsazia-Lorena (Impero Tedesco!)
  'FRF21',                   // Ardennes (Sedan/Mézières ancora occupate GER fino al 6–10 nov)
  'LU000',                   // Granducato del Lussemburgo (occupato GER)
]);

// Polonia del Congresso (occupazione tedesca, Consiglio di Reggenza — Piłsudski ancora a Magdeburgo!)
const GER_CONGRESS_POLAND_OCT1918_FIDS = new Set([
  'PL414', 'PL416', 'PL619', 'PL224', 'PL22B',
  'PL711', 'PL712', 'PL713', 'PL714', 'PL715',
  'PL841', 'PL842', 'PL843',
  'PL911', 'PL912', 'PL913',
  'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926',
  'LT_DZUKIJA_PL_DRUSKININKAI',
]);

// Polonia asburgica (Governatorato di Lublino / Kielce -> AHE con co-flag POL)
const AHE_POLAND_LUBLIN_OCT1918_FIDS = new Set([
  'PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722',
]);

// Cracovia & Galizia Occidentale (Commissione di Liquidazione Polacca, 31 ott 1918)
const POL_KRAKOW_OCT1918_FIDS = new Set([
  'PL213', 'PL214', 'PL217', 'PL218', 'PL219', 'PL21A',
]);

// Galizia Centrale & Orientale (48 powiats inclusa Lwów — notte 31 ott / 1° nov scatta ZUNR!)
const AHE_GALICIA_OCT1918_FIDS = new Set([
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

// Impero Austro-Ungarico (Austria, Fronte Italiano, Bucovina, Belgrado, Montenegro)
const AHE_CORE_OCT1918_FIDS = new Set([
  'ITH10', 'ITH20', 'ITH32_WWI_NORTH', 'ITH33', 'ITH42', 'ITH43', 'ITH44',
  'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE',
  'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA',
  'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST', 'RO215', // Bucovina ancora AHE!
  'RS110', // Belgrado (liberata domani 1° nov!)
  'ME000', // Montenegro ancora occupato AHE
]);

// Stato degli Sloveni, Croati e Serbi (Stato SHS — Zagabria, 29 ott 1918)
const SHS_OCT1918_FIDS = new Set([
  'SI031', 'SI032', 'SI033', 'SI034', 'SI035', 'SI036', 'SI037', 'SI038', 'SI041', 'SI042',
  'HIST_IT_ZARA_ZARA', 'IT_FIUME', 'YUG_HIST_BOSNIA',
]);

// Ungheria (Rivoluzione delle Astrie 31 ott 1918 — conserva ancora Slovacchia, Rutenia, Burgenland, Transilvania, Banato, Vojvodina!)
const HUN_OCT1918_EXTRA_FIDS = new Set([
  'AT111', 'AT112', 'AT113',
  'CARPATHIAN_RUTHENIA_FEATURE', 'CZE_RUTHENIA_NORTH', 'CZE_RUTHENIA_SOUTH',
]);

// Valacchia, Oltenia & Dobrugia (occupate GER / Bucarest non ratificato — governo ROM a Iași!)
const GER_ROMANIA_OCC_OCT1918_FIDS = new Set([
  'RO221', 'RO222', 'RO223', 'RO225',
]);

// Cadrilater / Dobrugia Meridionale: restituito alla Bulgaria dal Trattato di Bucarest (7 mag 1918)!
const CADRILATER_BUL_OCT1918_FIDS = new Set(['BG325', 'BG332']);

// Direttorio di Ufa/Omsk (pre-Kolčak 18 nov!) — Perm', Samara, Kazan', Tsaritsyn e Terek RESTANO SOV; Daghestan TUR!
const RUS_WHITE_OCT1918_FIDS = new Set([
  // Kuban' & Stavropol' (Denikin — Ekaterinodar presa ago 1918; Terek ancora SOV e Daghestan ancora Esercito Islamico Ottomano!)
  'SOV_ADM1_RUS_39_KRASNODAR_KRAI',
  'SOV_ADM1_RUS_54_STAVROPOL_KRAI',
  'SOV_ADM1_RUS_19_ADYGEA',
  'SOV_ADM1_RUS_72_KARACHAY_CHERKESSIA',
  'SOV_ADM1_RUS_38_KABARDINO_BALKARIA',
  'SOV_ADM1_RUS_70_KALMYKIA',
  // Nord Russia (sbarco alleato ad Arkhangelsk 2 ago 1918 + Murmansk/Kola/Petsamo)
  'SOV_ADM1_RUS_26_ARKHANGELSK_OBLAST',
  'SOV_ADM1_RUS_44_NENETS_AUTONOMOUS_OKRUG',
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
  // Urali (SENZA Perm' 15!) + Siberia & Estremo Oriente (Direttorio Ufa/Omsk + intervento Alleato)
  'SOV_ADM1_RUS_12_SVERDLOVSK_OBLAST',
  'SOV_ADM1_RUS_32_CHELYABINSK_OBLAST',
  'SOV_ADM1_RUS_4_KURGAN_OBLAST',
  'SOV_ADM1_RUS_34_TYUMEN_OBLAST',
  'SOV_ADM1_RUS_6_KHANTY_MANSIYSK_AUTONOMOUS_OKRUG___UGRA',
  'SOV_ADM1_RUS_66_YAMALO_NENETS_AUTONOMOUS_OKRUG',
  'SOV_ADM1_RUS_79_BASHKORTOSTAN',
  'SOV_ADM1_RUS_77_ORENBURG_OBLAST',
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
]);

// Emirato di Bukhara (Emiro Alim Khan)
const BUKHARA_EMIR_OCT1918_FIDS = new Set([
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
const KHIVA_OCT1918_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Siria OETA Est (Damasco 1 ott, Homs 15 ott, Aleppo 25–26 ott — Emiro Faysal; Alta Mesopotamia/Raqqa/Deir ez-Zor ancora TUR!)
const SYR_OETA_OCT1918_FIDS = new Set([
  'SYR_DAM', 'SYR_ALP', 'SYR_HMA', 'SYR_HMS', 'SYR_DRU',
  'SYR_GHT', 'SYR_GOL', 'SYR_HAU', 'SYR_IDL',
]);

// Costa siro-libanese OETA Ovest (Francia — Beirut 8 ott, Tripoli 13 ott, Latakia 24–25 ott; Alessandretta TR631 ancora TUR fino al 9–10 nov!)
const OETA_WEST_FRA_OCT1918_FIDS = new Set([
  'LBAK', 'LBAS', 'LBBA', 'LBBH', 'LBBI', 'LBJA', 'LBJL', 'LBNA',
  'SYR_LTK', 'SYR_TAR',
]);

// Alta Mesopotamia siriana, Alessandretta (Hatay) & Vilayet di Mosul ancora ottomani al 31 ott 1918 (Kirkuk presa il 25 ott -> UK!)
const OTTOMAN_FRONTIER_OCT1918_TUR_FIDS = new Set([
  'TR631',
  'SYR_JAZ', 'SYR_RAQ', 'SYR_DEZ',
  'IQNI', 'IQDA', 'IQAR', 'IQSU',
]);

const TEREK_SOVIET_OCT1918_FIDS = new Set([
  'SOV_ADM1_RUS_31_CHECHNYA',
  'SOV_ADM1_RUS_31_CHECHNYA_SOUTH',
  'SOV_ADM1_RUS_5_INGUSHETIA',
  'SOV_ADM1_RUS_35_NORTH_OSSETIA_ALANIA',
]);

// Tracia occidentale (ancora BUL dopo Salonicco)
const WESTERN_THRACE_BUL_OCT1918_FIDS = new Set(['EL511', 'EL512', 'EL513']);

// Governo di Canton (5 colori)
const KMT_OCT1918_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi Beiyang
const BEIYANG_FIDS_OCT1918 = new Set([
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

const LIBYA_FREE_SENUSSI_OCT1918 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

// Yemen del Nord ancora ottomano fino al 1° nov 1918!
const NORTH_YEMEN_OCT1918_TUR_FIDS = new Set([
  'HB_YEMEN',
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Ober Ost Bielorussia (tranne Vitebsk SOV)
const GER_OBER_OST_BLR_OCT1918_FIDS = new Set([
  'SOV_ADM1_BLR_100_GOMEL', 'SOV_ADM1_BLR_102_MOGILEV', 'SOV_ADM1_BLR_103_MINSK', 'SOV_BYAHOML_BSSR',
]);

export function applyOct1918Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FRONTE OCCIDENTALE (Cento Giorni: Lille/Ostenda/Bruges/Saint-Mihiel liberate; Briey-Longwy/Bruxelles/Anversa/Alsazia GER!) ──
  if (fid === 'FR_HIST_POCHE_DUNKERQUE' || fid === 'FRE11_WWI_WEST' || fid === 'FRE12_WWI_EAST' || fid === 'FRE23_WWI_EAST' || fid === 'FRE22_WWI_NE' || fid === 'FRE21_WWI_SOUTH' || fid === 'FRF23_WWI_NORTH' || fid === 'FRF32_WWI_NE' || fid === 'FRF12_WWI_WEST') {
    const note = fid === 'FRF32_WWI_NE'
      ? '31 Ottobre 1918: il saliente di Saint-Mihiel è stato liberato dalle forze franco-americane (12–16 settembre 1918).'
      : '31 Ottobre 1918: settore francese libero/liberato durante l’Offensiva dei Cento Giorni.';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name:
        fid === 'FR_HIST_POCHE_DUNKERQUE' ? 'Dunkerque / Littoral des Flandres (Alleati)' :
        fid === 'FRE11_WWI_WEST' ? 'Nord — Flandre Française (Hazebrouck / Bailleul)' :
        fid === 'FRE12_WWI_EAST' ? 'Pas-de-Calais Est (Lens / Bapaume — Liberata)' :
        fid === 'FRE23_WWI_EAST' ? 'Somme Est (Péronne / Albert / Montdidier — Liberata)' :
        fid === 'FRE22_WWI_NE' ? 'Oise Nord-Est (Noyon / Lassigny — Liberata)' :
        fid === 'FRE21_WWI_SOUTH' ? 'Aisne Sud (Soissons / Château-Thierry — Liberata)' :
        fid === 'FRF23_WWI_NORTH' ? 'Marne Nord (Brimont / Tahure / Massiges — Liberata)' :
        fid === 'FRF32_WWI_NE' ? 'Meuse NE — Saint-Mihiel (Liberato Set 1918)' :
        fid === 'FRF12_WWI_WEST' ? 'Alta Alsazia Ovest (Thann / Dannemarie — FRA)' :
        res.name,
      adminEntity: 'Terza Repubblica Francese — Fronte Occidentale (Ott 1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'BE252_WWI_EAST' || fid === 'BE253_WWI_EAST') {
    return {
      ...res,
      o: 'BEL',
      fac: 'Alleati',
      name: fid === 'BE252_WWI_EAST' ? 'Arr. Diksmuide Est (Liberato Ott 1918)' : 'Arr. Ieper Est — Passchendaele (Liberato Ott 1918)',
      adminEntity: 'Regno del Belgio — Fiandre Liberate (Offensiva delle Fiandre, Ott 1918)',
    };
  }
  if (fid === 'FRF31_WWI_NORTH') {
    const note = '31 Ottobre 1918: bacino di Briey–Longwy ancora dietro la linea tedesca fino all’armistizio dell’11 novembre 1918.';
    return { ...res, o: 'GER', fac: 'Asse', name: 'Meurthe-et-Moselle Nord (Briey / Longwy — Occupazione GER)', adminEntity: 'Impero Tedesco — Bacino di Briey–Longwy Occupato (Ott 1918)', note, historicalContext: note };
  }
  if (BEL_LIBERATED_COAST_OCT1918.has(fid)) {
    return { ...res, o: 'BEL', fac: 'Alleati', adminEntity: 'Regno del Belgio — Costa Liberata (Ostenda/Bruges · Ott 1918)' };
  }
  if (GER_WEST_OCC_OCT1918_FIDS.has(fid) || (fid.startsWith('BE') && fid !== 'BE336')) {
    const isAlsace = fid === 'FRF11' || fid === 'FRF12' || fid === 'FRF33';
    const note = isAlsace
      ? '31 Ottobre 1918: Alsazia-Lorena ancora parte dell’Impero Tedesco (Kaiser Guglielmo II — nessun armistizio di Compiègne!).'
      : '31 Ottobre 1918: territorio ancora occupato dall’Impero Tedesco durante l’Offensiva dei Cento Giorni.';
    const overrideName =
      fid === 'FRF11' ? 'Bassa Alsazia / Unterelsaß (Straßburg — Impero Tedesco)' :
      fid === 'FRF12' ? 'Alta Alsazia / Oberelsaß (Colmar / Mülhausen — Impero Tedesco)' :
      fid === 'FRF33' ? 'Lorena Tedesca / Bezirk Lothringen (Metz — Impero Tedesco)' :
      res.name;
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: overrideName,
      adminEntity: isAlsace
        ? 'Impero Tedesco — Reichsland Elsaß-Lothringen (GER_1871)'
        : 'Impero Tedesco — Occupazione Militare sul Fronte Occidentale',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'FRF31') {
    const note = '31 Ottobre 1918: Nancy, Toul e Lunéville sono rimaste francesi per l’intera WWI (il saliente di Saint-Mihiel era già stato liberato a metà set 1918; solo il margine settentrionale minerario di Briey–Longwy restava dietro la linea tedesca).';
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese — Meurthe-et-Moselle (Nancy)', note, historicalContext: note };
  }
  if (fid === 'DK_NORDSLESVIG' || GER_FRONTIER_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · GER_1871 · WWI Ancora in Corso)' };
  }
  if (fid === 'DK032' || fid === 'IS001' || fid === 'IS002') {
    const isIce = fid === 'IS001' || fid === 'IS002';
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      adminEntity: isIce
        ? 'Regno di Danimarca — Islanda (Pre-Atto d’Unione 1° Dic 1918!)'
        : 'Regno di Danimarca (A nord del Kongeå · Sempre Danese)',
    };
  }

  // ── 2. OBER OST TEDESCO (Estonia, Lettonia NON indipendente!, Lituania, Bielorussia, Polonia Congresso, Crimea, Valacchia) ──
  if (
    fid.startsWith('EE') ||
    fid.startsWith('LV') ||
    fid.startsWith('LT') ||
    fid.startsWith('PL_KRESY_BLR_') ||
    GER_OBER_OST_BLR_OCT1918_FIDS.has(fid) ||
    GER_CONGRESS_POLAND_OCT1918_FIDS.has(fid) ||
    fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' ||
    fid === 'SOV_ADM1_UKR_99_SEVASTOPOL' ||
    GER_ROMANIA_OCC_OCT1918_FIDS.has(fid) ||
    fid.startsWith('RO31') ||
    fid.startsWith('RO32') ||
    fid.startsWith('RO41')
  ) {
    const isNorthernDobruja = fid === 'RO223' || fid === 'RO225';
    const note = fid.startsWith('LV')
      ? '31 Ottobre 1918 (anti-anacronismo): Lettonia ancora occupata dall’Impero Tedesco (Ober Ost — NESSUNA Repubblica di Lettonia indipendente fino al 18 novembre 1918!).'
      : isNorthernDobruja
        ? '31 Ottobre 1918: Dobrugia Settentrionale sotto condominio degli Imperi Centrali (Trattato di Bucarest, 7 mag 1918 — GER potenza guida fino a nov 1918).'
        : '31 Ottobre 1918: territorio ancora sotto occupazione militare tedesca (Brest-Litovsk / Bucarest — non ancora annullato fino al 13 nov 1918!).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: GER_CONGRESS_POLAND_OCT1918_FIDS.has(fid)
        ? 'Impero Tedesco — Polonia del Congresso (Consiglio di Reggenza · Co-flag POL)'
        : isNorthernDobruja
          ? 'Condominio degli Imperi Centrali — Dobrugia Settentrionale (Guida GER)'
          : 'Impero Tedesco — Ober Ost / Occupazione Orientale (GER_1871)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. DISSOLUZIONE AUSTRO-UNGARICA: AHE, POL (Cracovia), CZE (Praga), HUN (Astrie), SHS (Zagabria), SER (Niš) ──
  if (POL_KRAKOW_OCT1918_FIDS.has(fid)) {
    const note = '31 Ottobre 1918: Commissione di Liquidazione Polacca assume il controllo di Cracovia e Galizia Occidentale (Piłsudski ancora detenuto a Magdeburgo!).';
    return { ...res, o: 'POL', fac: 'Neutrale', adminEntity: 'Commissione di Liquidazione Polacca — Cracovia (31 Ott 1918)', note, historicalContext: note };
  }
  if (AHE_POLAND_LUBLIN_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'AHE', fac: 'Asse', adminEntity: 'Impero Austro-Ungarico — Governatorato di Lublino / Kielce (Co-flag POL)' };
  }
  if (AHE_GALICIA_OCT1918_FIDS.has(fid)) {
    const note = '31 Ottobre 1918: Galizia Centrale e Orientale (inclusa Lwów) ancora sotto l’Impero Austro-Ungarico — lo scontro polacco-ucraino ZUNR scatta questa stessa notte (31 ott–1° nov)!';
    return { ...res, o: 'AHE', fac: 'Asse', adminEntity: 'Impero Austro-Ungarico — Galizia Orientale (Pre-Notte 31 Ott/1° Nov ZUNR)', note, historicalContext: note };
  }
  if (AHE_CORE_OCT1918_FIDS.has(fid) || (fid.startsWith('AT') && !HUN_OCT1918_EXTRA_FIDS.has(fid))) {
    const isItFront = ['ITH10', 'ITH20', 'ITH32_WWI_NORTH', 'ITH33', 'ITH42', 'ITH43', 'ITH44', 'IT_CARNARO_LIBURNIA', 'HR036', 'HR_HIST_BUIE', 'SI043', 'SI044', 'SI_HIST_KOPER', 'SI_HIST_POSTUMIA'].includes(fid);
    const note = fid === 'ITH33'
      ? '31 Ottobre 1918 (anti-anacronismo): Feltre è raggiunta la sera del 31 ott, ma Belluno e il Cadore saranno liberati tra il 1° e il 3 novembre 1918!'
      : fid === 'ITH32_WWI_NORTH'
        ? '31 Ottobre 1918 (anti-anacronismo): l’Altopiano di Asiago Nord (Asiago, Gallio, Enego) resta ancora sotto controllo austro-ungarico fino al 1°–2 novembre 1918!'
      : isItFront
        ? '31 Ottobre 1918 (anti-anacronismo): Battaglia di Vittorio Veneto in corso (Pordenone liberata il 30 ott), ma Trento, Bolzano, Udine, Trieste, Gorizia e Istria restano ANCORA austro-ungariche (Udine 2 nov, Villa Giusti 3 nov!).'
        : fid === 'RS110'
          ? '31 Ottobre 1918: Belgrado è ancora sotto guarnigione austro-ungarica — sarà liberata dai serbi domani, 1° novembre 1918!'
          : '31 Ottobre 1918: Impero Austro-Ungarico (Carlo I ancora sul trono · Assemblea Austria Tedesca 30 ott · NO Repubblica fino al 12 nov!).';
    const overrideName =
      fid === 'ITH10' ? 'Tirolo Meridionale / Bozen (Impero Austro-Ungarico)' :
      fid === 'ITH20' ? 'Trento / Welschtirol (Impero Austro-Ungarico)' :
      fid === 'ITH32_WWI_NORTH' ? 'Altopiano di Asiago Nord — AHE (Liberato 1–2 Nov)' :
      fid === 'ITH33' ? 'Belluno / Cadore (Occupazione Austro-Ungarica)' :
      fid === 'ITH42' ? 'Udine / Friuli (Occupazione Austro-Ungarica)' :
      fid === 'ITH43' ? 'Gorizia e Gradisca (Litorale Austriaco — AHE)' :
      fid === 'ITH44' ? 'Trieste / Triest (Litorale Austriaco — AHE)' :
      fid === 'HR036' ? 'Istria / Pola (Litorale Austriaco — AHE)' :
      res.name;
    return { ...res, o: 'AHE', fac: 'Asse', name: overrideName, adminEntity: 'Impero Austro-Ungarico — Carlo I (AHE_1869)', note, historicalContext: note };
  }
  if (
    fid.startsWith('CZE_') &&
    !fid.startsWith('CZE_SLO_') &&
    !fid.startsWith('CZE_FEL_') &&
    !fid.startsWith('CZE_RUTHENIA_') &&
    fid !== 'CZE_HLUCINSKO'
  ) {
    if (fid.startsWith('CZE_SUD_')) {
      const isBoehmerwald = fid === 'CZE_SUD_BAYERISCHE_OSTMARK' || fid === 'CZE_SUD_KRUMMAU';
      const isSudeten = fid === 'CZE_SUD_TROPPAU' || fid === 'CZE_SUD_ALTVATER' || fid === 'CZE_SUD_SCHONHENGST';
      const isSuedmaehren = fid === 'CZE_SUD_SUEDMAEHREN';
      const label = isSuedmaehren
        ? 'Deutschsüdmähren — Moravia Meridionale (Vienna · Pre-3 Nov 1918)'
        : isBoehmerwald
          ? 'Böhmerwaldgau — Unito all’Alta Austria (30 Ott 1918)'
          : isSudeten
            ? 'Provincia del Sudetenland — Austria Tedesca (30 Ott 1918)'
            : 'Provincia di Deutschböhmen — Austria Tedesca (29 Ott 1918)';
      const note = isSuedmaehren
        ? '31 Ottobre 1918: Znojmo/Mikulov/Břeclav ancora sotto amministrazione austro-ungarica (adesione formale Deutschsüdmähren il 3 nov; occupata dalla Cecoslovacchia a metà dic 1918).'
        : isBoehmerwald
          ? '30 Ottobre 1918: i distretti tedeschi della Selva Boema meridionale (Böhmerwaldgau) dichiarano l’unione all’Alta Austria / Austria Tedesca (co-flag CZE: occupati da Praga a nov–dic 1918).'
          : isSudeten
            ? '30 Ottobre 1918: i deputati tedeschi proclamano la provincia del Sudetenland fedele all’Austria Tedesca (co-flag CZE: occupata da Praga a dic 1918, Opava 18 dic).'
            : '29 Ottobre 1918: i deputati tedeschi proclamano la provincia di Deutschböhmen fedele all’Austria Tedesca (co-flag CZE: occupata da Praga a nov–dic 1918, Liberec 16 dic).';
      return { ...res, o: 'AHE', fac: 'Asse', adminEntity: `Impero Austro-Ungarico — ${label}`, note, historicalContext: note };
    }
    const note = '28 Ottobre 1918: il Comitato Nazionale Ceco proclama la Repubblica Cecoslovacca a Praga (bicolore boemo CZE_1918 · Masaryk ancora all’estero; i Sudeti tedeschi proclamano Deutschböhmen/Sudetenland il 29–30 ott!).';
    return { ...res, o: 'CZE', fac: 'Alleati', adminEntity: 'Repubblica Cecoslovacca — Comitato Nazionale (CZE_1918)', note, historicalContext: note };
  }
  if (
    HUN_OCT1918_EXTRA_FIDS.has(fid) ||
    fid.startsWith('HU') ||
    fid.startsWith('CZE_SLO_') ||
    fid.startsWith('CZE_FEL_') ||
    fid.startsWith('RO11') ||
    fid.startsWith('RO12') ||
    fid.startsWith('RO42') ||
    fid.startsWith('RS12')
  ) {
    const note = '31 Ottobre 1918: Regno d’Ungheria — Rivoluzione delle Astrie a Budapest (Károlyi PM; corona ancora vigente, NO Repubblica fino al 16 nov; conserva Slovacchia, Rutenia, Transilvania, Banato e Vojvodina!).';
    return { ...res, o: 'HUN', fac: 'Asse', adminEntity: 'Regno d’Ungheria — Rivoluzione delle Astrie (31 Ott 1918)', note, historicalContext: note };
  }
  if (
    SHS_OCT1918_FIDS.has(fid) ||
    fid.startsWith('BA_') ||
    (fid.startsWith('HR') && fid !== 'HR036' && fid !== 'HR_HIST_BUIE')
  ) {
    const note = '29 Ottobre 1918: il Sabor croato a Zagabria proclama lo Stato degli Sloveni, Croati e Serbi (SHS_1918 · inclusa Fiume — NO Regno SCS fino al 1° dic!).';
    const overrideName = fid === 'IT_FIUME' ? 'Fiume / Rijeka (Stato SHS — Distacco da AHE 29 Ott 1918)' : res.name;
    return { ...res, o: 'SHS', fac: 'Neutrale', name: overrideName, adminEntity: 'Stato degli Sloveni, Croati e Serbi (Zagabria · SHS_1918)', note, historicalContext: note };
  }
  if (fid.startsWith('RS21') || fid.startsWith('RS22') || fid === 'YUG_HIST_KOSOVO' || fid.startsWith('MK')) {
    return { ...res, o: 'SER', fac: 'Alleati', adminEntity: 'Regno di Serbia — Niš Liberata (12 Ott · Belgrado Vigilia 1° Nov · SER_1882)' };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: 'Regno d’Italia (Pre-Patti Lateranensi 1929)' };
  }

  // ── 4. ROMANIA (Governo a Iași + Bessarabia unita; Valacchia GER, Transilvania HUN, Bucovina AHE!) ──
  if (
    ['RO211', 'RO212', 'RO213', 'RO214', 'RO216', 'RO224', 'RO226'].includes(fid) ||
    fid.startsWith('MD') ||
    fid.startsWith('SOV_ADM1_MDA_')
  ) {
    return { ...res, o: 'ROM', fac: 'Neutrale', adminEntity: 'Regno di Romania — Moldavia & Bessarabia (Governo a Iași · NO Rientro fino al 10 Nov!)' };
  }

  // ── 5. BULGARIA (Armistizio di Salonicco 29 Set — Zar Boris III, Tracia Occ. + Cadrilater BUL!) ──
  if (CADRILATER_BUL_OCT1918_FIDS.has(fid)) {
    const note = '31 Ottobre 1918: il Cadrilater (Dobrugia Meridionale) è sotto controllo bulgaro in forza del Trattato di Bucarest (7 maggio 1918); la Romania rientrerà in guerra solo il 10 novembre.';
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Cadrilater / Dobrugia Meridionale (Trattato di Bucarest)', note, historicalContext: note };
  }
  if (WESTERN_THRACE_BUL_OCT1918_FIDS.has(fid) || (fid.startsWith('BG') && res.o === 'BUL')) {
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria — Armistizio di Salonicco (Zar Boris III)' };
  }

  // ── 6. UCRAINA (Etmanato filo-tedesco di Pavlo Skoropadskyi, Kiev) ──
  if (
    (fid.startsWith('SOV_ADM1_UKR_') && fid !== 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' && fid !== 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' && fid !== 'SOV_ADM1_UKR_99_SEVASTOPOL') ||
    fid === 'SOV_MASSR_310_TRANSNISTRIA' ||
    fid.startsWith('PL_KRESY_UKR_') // i 35 powiats della Volinia/Polesia (i 48 galiziani sono già usciti sopra -> AHE!)
  ) {
    const note = '31 Ottobre 1918: Stato Ucraino — Etmanato di Pavlo Skoropadskyi sotto protettorato militare tedesco (UKR_HETMAN_1918 — cadrà solo il 14 dic 1918!).';
    return { ...res, o: 'UKR_HETMAN', fac: 'Asse', adminEntity: 'Stato Ucraino — Etmanato di Skoropadskyi (Co-flag GER)', note, historicalContext: note };
  }

  // ── 7. GUERRA CIVILE RUSSA: DON_REP, SOV (INCL. PERM'/SAMARA/KAZAN'/TSARITSYN!), DIRETTORIO UFA/OMSK ──
  if (fid === 'SOV_ADM1_RUS_17_ROSTOV_OBLAST') {
    return { ...res, o: 'DON_REP', fac: 'Neutrale', adminEntity: 'Repubblica del Don — Atamano Pëtr Krasnov (DON_1918)' };
  }
  if (
    fid === 'SOV_ADM1_RUS_15_PERM_KRAI' ||
    fid === 'SOV_ADM1_RUS_13_VOLGOGRAD_OBLAST' ||
    fid === 'SOV_ADM1_RUS_20_SAMARA_OBLAST' ||
    fid === 'SOV_ADM1_RUS_23_TATARSTAN' ||
    fid === 'SOV_ADM1_BLR_101_VITEBSK' ||
    fid === 'SOV_ADM1_RUS_55_TUVA' ||
    TEREK_SOVIET_OCT1918_FIDS.has(fid)
  ) {
    const note = fid === 'SOV_ADM1_RUS_15_PERM_KRAI'
      ? '31 Ottobre 1918: Perm’ è ANCORA in mano all’Armata Rossa (cadrà a Kolčak solo il 24 dic 1918!).'
      : TEREK_SOVIET_OCT1918_FIDS.has(fid)
        ? '31 Ottobre 1918: Repubblica Sovietica del Terek (Groznyj / Vladikavkaz, affiliata alla RSFSR — Denikin conquisterà il Terek solo a gen–feb 1919!).'
        : '31 Ottobre 1918: RSFS Russa (Kazan’ ripresa il 10 set, Samara il 7–8 ott · Terrore Rosso).';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: TEREK_SOVIET_OCT1918_FIDS.has(fid)
        ? 'Repubblica Sovietica del Terek — RSFSR (Pre-Denikin 1919)'
        : 'RSFS Russa — Armata Rossa (RUS_SFSR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (RUS_WHITE_OCT1918_FIDS.has(fid)) {
    const isEast =
      fid === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI' ||
      fid === 'SOV_ADM1_RUS_74_KHABAROVSK_KRAI' ||
      fid === 'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI';
    const note = isEast
      ? '31 Ottobre 1918: Siberia Orientale sotto Direttorio / intervento alleato (JAP/USA/UK/FRA da agosto 1918).'
      : '31 Ottobre 1918: Governo Provvisorio Panrusso — Direttorio di Ufa/Omsk (NO golpe Kolčak fino al 18 nov 1918!), Denikin nel Kuban’ o sbarco alleato ad Arkhangelsk (2 ago).';
    return {
      ...res,
      o: 'RUS_WHITE',
      fac: 'Neutrale',
      adminEntity: isEast
        ? 'Direttorio Ufa/Omsk — Siberia Orientale (Intervento JAP)'
        : 'Direttorio di Ufa/Omsk / Denikin / Nord (Pre-Kolčak 18 Nov!)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. CAUCASO & ASIA CENTRALE (Batum/Kars/Ardahan ancora TUR! Baku AZE_1918_JUN rossa + ottomani!) ──
  if (BUKHARA_EMIR_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA_EMIR', fac: 'Neutrale', adminEntity: 'Emirato di Bukhara (Monarchia Manghit · Alim Khan)' };
  }
  if (KHIVA_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'KHIVA', fac: 'Neutrale', adminEntity: 'Khanato di Khiva (Corasmia · Junaid Khan)' };
  }
  if (
    fid === 'SOV_ADM1_GEO_111_ADJARA' ||
    fid === 'SOV_ADM1_AZE_128_NAKHCHIVAN_AUTONOMOUS_REPUBLIC' ||
    fid === 'SOV_ADM1_RUS_76_DAGESTAN' ||
    fid === 'TRA22' || fid === 'TRA23' || fid === 'TRA24' || fid === 'TR905'
  ) {
    const note = fid === 'SOV_ADM1_AZE_128_NAKHCHIVAN_AUTONOMOUS_REPUBLIC'
      ? '31 Ottobre 1918: Nakhchivan ancora sotto occupazione militare ottomana (a novembre sorgerà la Repubblica dell’Aras, non ancora controllata da Baku).'
      : fid === 'SOV_ADM1_RUS_76_DAGESTAN'
        ? '31 Ottobre 1918: l’Esercito Islamico Ottomano ha preso Derbent (6 ott) a sostegno della Repubblica delle Montagne del Caucaso Settentrionale (Petrovsk-Port cadrà l’8 nov; Denikin arriverà solo nel 1919).'
        : '31 Ottobre 1918: Batum, Kars e Ardahan restano ancora sotto controllo militare ottomano (Trattato di Batum, giu 1918).';
    const overrideName = fid === 'SOV_ADM1_AZE_128_NAKHCHIVAN_AUTONOMOUS_REPUBLIC'
      ? 'Nakhchivan (Occupazione Ottomana — Pre-Rep. Aras)'
      : fid === 'SOV_ADM1_RUS_76_DAGESTAN'
        ? 'Daghestan (Esercito Islamico Ottomano / Rep. delle Montagne)'
        : fid === 'SOV_ADM1_GEO_111_ADJARA'
          ? 'Batum / Agiaria (Occupazione Ottomana — Trattato di Batum)'
          : res.name;
    return { ...res, o: 'TUR', fac: 'Neutrale', name: overrideName, adminEntity: 'Impero Ottomano — Caucaso / Trattato di Batum (Ott 1918)', note, historicalContext: note };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    return { ...res, o: 'GEO_DR', fac: 'Neutrale', adminEntity: 'Repubblica Democratica di Georgia (Presenza Tedesca · Co-flag GER)' };
  }
  if (fid.startsWith('SOV_ADM1_ARM_')) {
    return { ...res, o: 'ARM_DR', fac: 'Neutrale', adminEntity: 'Prima Repubblica d’Armenia (ARM_DR_1918)' };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    const note = '31 Ottobre 1918: Repubblica Democratica d’Azerbaigian (Baku presa il 15 set dall’Esercito Islamico del Caucaso) — 1ª bandiera ROSSA AZE_1918_JUN (NO tricolore fino al 9 nov, NO britannici fino al 17 nov!).';
    return { ...res, o: 'AZE_DR', fac: 'Neutrale', adminEntity: 'Repubblica Democratica d’Azerbaigian — Baku (AZE_1918_JUN + Co-flag TUR)', note, historicalContext: note };
  }
  if (res.o === 'SOV') {
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'RSFS Russa (Terrore Rosso · Brest-Litovsk NON Annullato · RUS_SFSR_1918)' };
  }

  // ── 9. IMPERO OTTOMANO, MEDIO ORIENTE & ARABIA (ALESSANDRETTA, ALTA MESOPOTAMIA, MOSUL & YEMEN ANCORA TUR! TRANSGIORDANIA -> SYR_OETA!) ──
  if (OTTOMAN_FRONTIER_OCT1918_TUR_FIDS.has(fid) || NORTH_YEMEN_OCT1918_TUR_FIDS.has(fid)) {
    const note = fid === 'TR631'
      ? '31 Ottobre 1918 (anti-anacronismo): il Sangiaccato di Alessandretta è ANCORA ottomano — lo sbarco alleato avverrà solo il 9–10 novembre 1918!'
      : fid === 'SYR_JAZ' || fid === 'SYR_RAQ' || fid === 'SYR_DEZ'
        ? '31 Ottobre 1918 (anti-anacronismo): l’Alta Mesopotamia siriana (Giazira, Raqqa, Deir ez-Zor) resta ancora dietro la linea ottomana — gli arabi raggiungeranno Deir ez-Zor solo a dicembre 1918!'
        : fid === 'IQNI' || fid === 'IQDA' || fid === 'IQAR' || fid === 'IQSU'
          ? '31 Ottobre 1918 (anti-anacronismo): il vilayet di Mosul (Mosul, Duhok, Erbil, Sulaymaniyah) è ANCORA in mano ottomana — occupazione britannica solo da novembre–dicembre 1918 (Kirkuk presa il 25 ott -> UK)!'
          : '31 Ottobre 1918: Yemen settentrionale ancora formalmente ottomano (indipendenza piena post-Mudros dal nov 1918).';
    const overrideName =
      fid === 'TR631' ? 'Sangiaccato di Alessandretta (Vilayet di Aleppo — Impero Ottomano)' :
      fid === 'SYR_JAZ' ? 'Giazira / Al-Hasakah (Alta Mesopotamia — Impero Ottomano)' :
      fid === 'SYR_RAQ' ? 'Raqqa / Alto Eufrate (Impero Ottomano)' :
      fid === 'SYR_DEZ' ? 'Deir ez-Zor / Medio Eufrate (Impero Ottomano)' :
      fid === 'IQNI' ? 'Mosul (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQDA' ? 'Duhok (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQAR' ? 'Erbil (Vilayet di Mosul — Impero Ottomano)' :
      fid === 'IQSU' ? 'Sulaymaniyah (Vilayet di Mosul — Impero Ottomano)' :
      res.name;
    return { ...res, o: 'TUR', fac: 'Neutrale', name: overrideName, adminEntity: 'Impero Ottomano (Armistizio di Mudros 30 Ott · Pre-Occupazione Alleata)', note, historicalContext: note };
  }
  if (SYR_OETA_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'SYR_OETA', fac: 'Alleati', adminEntity: 'OETA Est — Damasco (1° Ott), Homs & Aleppo (25–26 Ott · Emiro Faysal)' };
  }
  if (OETA_WEST_FRA_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'OETA Ovest — Litorale Libanese-Siriano (Beirut 8 Ott, Latakia 24–25 Ott · FRA)' };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_OTT_1918, res);
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano — Armistizio di Mudros (30 Ott · Costantinopoli NON Ancora Occupata!)' };
  }

  // ── 10. MONGOLIA (MON_1911), CINA & PERSIA ──
  if (fid === 'HIST_XX_MONGOLIA') {
    return { ...res, o: 'MON', fac: 'Neutrale', name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)', adminEntity: 'Bogd Khanato di Mongolia (MON_1911)' };
  }
  if (KMT_OCT1918_FIDS.has(fid)) {
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo di Canton — Protezione Costituzionale (5 Colori)' };
  }
  if (BEIYANG_FIDS_OCT1918.has(fid)) {
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: fid === 'CHN_SHANDONG'
        ? 'Cina — Shandong (Qingdao Occupata dal Giappone)'
        : 'Repubblica di Cina — Governo Beiyang (Xu Shichang)',
    };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }
  if (fid === 'IRN_GIL' || (fid.startsWith('IRN_') && res.o === 'IRN')) {
    return { ...res, o: 'IRN', fac: 'Neutrale', adminEntity: 'Impero di Persia (Dinastia Qajar · Ahmad Shah)' };
  }

  // ── 11. RESTO DEL MONDO (Lettow-Vorbeck attivo, Irlanda unita, Egitto, Dervish, AFG_1901) ──
  if (fid === 'FI200') {
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Isole Åland — Contese tra Finlandia e Svezia' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Asse', adminEntity: 'Impero Tedesco (Kaiser Guglielmo II · GER_1871 · Ancora in Guerra!)' };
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
  if (fid === 'HIST_XX_TANZANIA' || fid === 'HIST_XX_MOZAMBIQUE' || fid === 'HIST_XX_NORTHERN_RHODESIA') {
    const note = '31 Ottobre 1918: la colonna tedesca del Gen. Paul von Lettow-Vorbeck è ancora attiva e imbattuta nell’Africa Orientale / Mozambico / Rhodesia Settentrionale (resa ad Abercorn solo il 25 novembre 1918!).';
    return { ...res, o: res.o, fac: res.fac, note, historicalContext: note };
  }
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid.startsWith('IQ')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Mesopotamia — Occupazione Militare Britannica (Senza Mosul fino a Nov 1918!)' };
  if (fid === 'HB_TRANSJORDAN' || fid.startsWith('JO')) {
    const note = '31 Ottobre 1918: Transgiordania (Amman presa il 25 set 1918, Salt, Karak, Ma’an) amministrata nell’OETA Est sotto l’Emiro Faysal — passerà sotto mandato britannico diretto solo nel 1920–1921 dopo Maysalun!';
    return { ...res, o: 'SYR_OETA', fac: 'Alleati', name: fid === 'HB_TRANSJORDAN' ? 'Transgiordania — Amman (OETA Est · Emiro Faysal)' : res.name, adminEntity: 'OETA Est — Transgiordania (Amministrazione Araba Faysal · Ott 1918)', note, historicalContext: note };
  }
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_OCT1918.has(fid)) {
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
      fid === 'ITH34_WWI_EAST' ? 'Sinistra Piave — Vittorio Veneto / Conegliano (Liberata 29–30 Ott)' :
      fid === 'ITH35' ? 'Venezia — Destra Piave / Laguna / Chioggia (ITA)' :
      fid === 'ITH35_WWI_EAST' ? 'Sinistra Piave — San Donà / Portogruaro (Liberata 30–31 Ott)' :
      res.name;
    const itaNote =
      fid === 'ITH20_WWI_SW'
        ? '31 Ottobre 1918: Val di Ledro / Bezzecca, Ala e Avio già italiane dal 1915–1916; Trento, Riva e Rovereto saranno raggiunte il 3 novembre 1918 (NO Saint-Germain!).'
        : fid === 'ITH32'
          ? '31 Ottobre 1918: Vicenza, Schio e Bassano base dell’offensiva italiana; l’Altopiano di Asiago Nord resta ancora austro-ungarico fino al 1°–2 novembre.'
          : fid === 'ITH34'
            ? '31 Ottobre 1918: Destra Piave trevigiana (Montello, Treviso) saldamente italiana, ormai retrovia dello sfondamento verso Vittorio Veneto.'
            : fid === 'ITH34_WWI_EAST'
              ? '31 Ottobre 1918: Sinistra Piave trevigiana liberata durante la Battaglia di Vittorio Veneto (Conegliano 29 ott, Vittorio Veneto e Oderzo 30 ott).'
              : fid === 'ITH35'
                ? '31 Ottobre 1918: Venezia, Mestre, Lido, Cavallino e Chioggia retrovia della 3ª Armata italiana durante l’inseguimento verso il Tagliamento.'
                : fid === 'ITH35_WWI_EAST'
                  ? '31 Ottobre 1918: Basso Piave in riva sinistra (San Donà di Piave, Caorle, Portogruaro) liberato tra il 30 e il 31 ottobre 1918.'
                  : res.note;
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      name: itaName,
      adminEntity: "Regno d'Italia (Vittorio Veneto in Corso · Gov. Orlando)",
      note: itaNote,
      historicalContext: itaNote,
    };
  }
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Cento Giorni · Lille Liberata)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Neutrale nella WWI)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (ALB_1914 · Durazzo 14 Ott ITA / Korçë FRA)" };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Alleati', adminEntity: 'Regno di Grecia (Re Alessandro · PM Venizelos · Post-Salonicco)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Pre-Svalbard 1920)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA)' };

  return res;
}
