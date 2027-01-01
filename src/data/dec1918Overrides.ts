/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1918 (Step 103, nuova prima tappa cronologica assoluta, 104 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1918Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Fine della WWI (Salonicco/Mudros/Villa Giusti/Compiègne), crollo dei 4 Imperi, ZERO Conferenza di Parigi,
 *   ZERO trattati di pace firmati o vigenti, Società delle Nazioni inattiva (0 membri).
 * - Vincoli anti-1919: GER_1871 nero-bianco-rosso (NO Weimar!), CZE_1918 bianco-rosso (NO triangolo blu!),
 *   NO D'Annunzio a Fiume, NO sbarco greco a Smirne, NO BLR_SSR, NO Dáil Éireann, NO AFSR formale,
 *   Medina ancora guarnigione ottomana assediata (SA03 co-flag TUR), AFG_1901 (NO Rawalpindi!), MON_1911 (NO Cina!).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1918 } from './historySteps';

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

// Territori tedeschi pre-Versailles (Corridoio, Danzica, Memel, Saar, Nordslesvig, Eupen-Malmedy, Hlučínsko, Alta Slesia)
const PRE_VERSAILLES_GER_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
]);

// Insurrezione della Grande Polonia / Posnania (scoppiata il 27 dicembre 1918 -> ancora GER con co-flag POL!)
const POSNANIA_UPRISING_1918_FIDS = new Set([
  'PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW',
]);

// Ungheria (Károlyi) conserva Bratislava, Burgenland, Rutenia, Felvidék meridionale e Crișana/Maramureș al 31 dic 1918!
const HUNGARY_PRE_1919_FIDS = new Set([
  'CZE_SLO_BRATISLAVA',
  'CARPATHIAN_RUTHENIA_FEATURE',
  'CZE_RUTHENIA_NORTH',
  'CZE_RUTHENIA_SOUTH',
  'CZE_FEL_CSALLOKOZ',
  'CZE_FEL_NOVE_ZAMKY',
  'CZE_FEL_LUCENEC',
  'AT111', 'AT112', 'AT113',
  'RO111', 'RO114', 'RO115', 'RO116', 'RO421', // Crișana, Maramureș & Arad (a ovest degli Apuseni — fino ad apr 1919!)
]);

// Banato orientale occupato dall'esercito serbo / Regno SCS (nov 1918 – ago 1919)
const YUG_EASTERN_BANAT_1918_FIDS = new Set(['RO424', 'RO422']);

// Galizia orientale rurale controllata dalla ZUNR (44 powiats — esclusi i 4 powiats polacchi del corridoio di Lwów: 125..128)
const ZUNR_GALICIA_1918_FIDS = new Set([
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
  'PL_KRESY_UKR_129_RADEKHIV', 'PL_KRESY_UKR_130_KAMIANKA_BUZKA', 'PL_KRESY_UKR_131_ZHOVKVA', 'PL_KRESY_UKR_132_SOKAL',
]);

// 4 powiats del corridoio polacco di Lwów (tenuti da POL dal 22 nov 1918)
const POLISH_LWOW_CORRIDOR_1918_FIDS = new Set([
  'PL_KRESY_UKR_125_MOSTYSKA',
  'PL_KRESY_UKR_126_HORODOK',
  'PL_KRESY_UKR_127_PUSTOMYTY',
  'PL_KRESY_UKR_128_YAVORIV',
]);

// Avanzata bolscevica di fine 1918 in Estonia (Narva, Tartu), Lettonia (Latgale) e Bielorussia (Minsk — NO BLR_SSR fino al 1° gen 1919!)
const SOV_BALTIC_BLR_1918_FIDS = new Set([
  'EE00A', 'EE008',
  'LV005',
  'SOV_ADM1_BLR_103_MINSK', 'SOV_BYAHOML_BSSR',
]);

// Movimento Bianco Russo al 31 dicembre 1918 (Kolčak a Perm'/Urali/Siberia, Denikin nel Kuban'/Caucaso Nord,
// Čajkovskij/UK ad Arkhangelsk e Murmansk, intervento FRA ad Odessa e in Crimea, intervento JAP in Siberia Orientale)
const RUS_WHITE_1918_FIDS = new Set([
  // Kuban' & Caucaso settentrionale (Armata dei Volontari di Denikin — pre-AFSR 8 gen 1919)
  'SOV_ADM1_RUS_39_KRASNODAR_KRAI',
  'SOV_ADM1_RUS_54_STAVROPOL_KRAI',
  'SOV_ADM1_RUS_19_ADYGEA',
  'SOV_ADM1_RUS_72_KARACHAY_CHERKESSIA',
  'SOV_ADM1_RUS_38_KABARDINO_BALKARIA',
  'SOV_ADM1_RUS_35_NORTH_OSSETIA_ALANIA',
  'SOV_ADM1_RUS_5_INGUSHETIA',
  'SOV_ADM1_RUS_31_CHECHNYA',
  'SOV_ADM1_RUS_31_CHECHNYA_SOUTH',
  'SOV_ADM1_RUS_76_DAGESTAN',
  'SOV_ADM1_RUS_70_KALMYKIA',
  // Intervento francese sul Mar Nero (Odessa & Crimea)
  'SOV_ADM1_UKR_195_ODESSA_CITY',
  'SOV_ADM1_UKR_194_OVIDIOPOL',
  'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA',
  'SOV_ADM1_UKR_99_SEVASTOPOL',
  // Nord / Čajkovskij & intervento UK/USA/FRA (Arkhangelsk, Nenec, 15 distretti di Kola + Petsamo)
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
  // Urali (Perm' caduta a Kolčak il 24 dic 1918!) + intera Siberia & Estremo Oriente
  'SOV_ADM1_RUS_15_PERM_KRAI',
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

// Emirato di Bukhara (Emiro Mohammed Alim Khan)
const BUKHARA_EMIR_1918_FIDS = new Set([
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
const KHIVA_1918_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Siria OETA Est (Amministrazione Araba dell'Emiro Faysal a Damasco)
const SYR_OETA_1918_FIDS = new Set([
  'SYR_DAM', 'SYR_ALP', 'SYR_HMA', 'SYR_HMS', 'SYR_DEZ', 'SYR_DRU',
  'SYR_GHT', 'SYR_GOL', 'SYR_HAU', 'SYR_IDL', 'SYR_JAZ', 'SYR_RAQ',
]);

// Costa siro-libanese OETA Ovest (Francia)
const OETA_WEST_FRA_1918_FIDS = new Set([
  'LBAK', 'LBAS', 'LBBA', 'LBBH', 'LBBI', 'LBJA', 'LBJL', 'LBNA',
  'SYR_LTK', 'SYR_TAR', 'TR631',
]);

// Tracia occidentale ancora bulgara (pre-Neuilly nov 1919!)
const WESTERN_THRACE_BUL_1918_FIDS = new Set(['EL511', 'EL512', 'EL513']);

// Governo di Protezione Costituzionale di Canton (bandiera a 5 colori)
const KMT_1918_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi sotto Governo Beiyang / cricche regionali (NO Mongolia Esterna — ancora Bogd Khanato MON_1911!)
const BEIYANG_FIDS_1918 = new Set([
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

const LIBYA_FREE_SENUSSI_1918 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1918Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FIUME, ZARA, DALMAZIA SETTENTRIONALE (HR034) & QUESTIONE ROMANA ──
  if (fid === 'IT_FIUME') {
    const note =
      '31 Dicembre 1918 (anti-anacronismo): Fiume sotto occupazione interalleata italiana/britannica/francese post-Villa Giusti — NESSUNA impresa di D’Annunzio (solo 12 set 1919) né Stato Libero (1920)!';
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      name: 'Fiume (Occupazione Interalleata — Pre-D’Annunzio)',
      adminEntity: 'Regno d’Italia — Presidio Interalleato di Fiume (Co-flag UK)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IT_CARNARO_LIBURNIA' || fid === 'HIST_IT_ZARA_ZARA') {
    return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Regno d’Italia — Occupazione Venezia Giulia / Zara (Villa Giusti)' };
  }
  if (fid === 'HR034') {
    const note =
      '31 Dicembre 1918: Dalmazia settentrionale (Sebenico / Knin) occupata dal Regio Esercito italiano in esecuzione dell’Armistizio di Villa Giusti (Patto di Londra).';
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      name: 'Dalmazia Settentrionale — Sebenico / Knin (Occupazione ITA)',
      adminEntity: 'Regno d’Italia — Governatorato della Dalmazia (Armistizio Villa Giusti)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Alleati', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: 'Regno d’Italia (Pre-Patti Lateranensi 1929)' };
  }

  // ── 2. GERMANIA IMPERIALE / PROVVISORIA (GER_1871 NERO-BIANCO-ROSSO!) & POSNANIA ──
  if (fid === 'DK_NORDSLESVIG') {
    const note =
      '31 Dicembre 1918: Schleswig Settentrionale (Nordslesvig / Zona I: Tønder, Aabenraa, Haderslev, Sønderborg, Als e Rømø) ancora parte della Germania (Schleswig-Holstein) fino al plebiscito del 1920.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      name: 'Sønderjylland / Nordslesvig (Schleswig-Holstein — GER)',
      adminEntity: 'Germania — Provincia dello Schleswig-Holstein (GER_1871 · Pre-1920)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'DK032') {
    const note =
      '31 Dicembre 1918: Sydjylland settentrionale a nord del Kongeå (Ribe, Esbjerg, Varde, Kolding, Fredericia, Vejle, Fanø e Mandø) — sempre rimasto Regno di Danimarca.';
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      name: 'Sydjylland Nord (Ribe, Esbjerg, Kolding & Vejle — DEN)',
      adminEntity: 'Regno di Danimarca (A nord del Kongeå · Sempre Danese 1864–1920)',
      note,
      historicalContext: note,
    };
  }
  if (POSNANIA_UPRISING_1918_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1918: Insurrezione della Grande Polonia (scoppiata il 27 dicembre 1918) — ancora giuridicamente territorio tedesco (GER_1871) conteso dagli insorti polacchi (co-flag POL)!';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Germania — Posnania in Insurrezione (27 Dic 1918 · Co-flag POL)',
      note,
      historicalContext: note,
    };
  }
  if (PRE_VERSAILLES_GER_FIDS.has(fid)) {
    const isSaar = fid === 'DEC01';
    const note = isSaar
      ? '31 Dicembre 1918: bacino della Saar ancora formalmente tedesco (GER_1871), ma occupato dalle truppe francesi da fine novembre 1918 (co-flag FRA; regime SdN solo nel 1920).'
      : '31 Dicembre 1918 (anti-anacronismo): nessuna Conferenza di Pace né Trattato di Versailles — territorio ancora parte della Germania (bandiera nero-bianco-rossa GER_1871).';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: isSaar
        ? 'Germania — Bacino della Saar Occupato dalla Francia (Co-flag FRA · Pre-SdN 1920)'
        : 'Germania — Pre-Conferenza di Parigi (GER_1871)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'PL841') {
    const note =
      '31 Dicembre 1918: Białystok resta ancora presidiata dalla guarnigione tedesca Ober Ost (corridoio di rientro dall’Ucraina — evacuazione solo il 19 febbraio 1919; co-flag POL).';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Germania — Presidio Ober Ost di Białystok (Co-flag POL · Evacuazione 19 Feb 1919)',
      note,
      historicalContext: note,
    };
  }

  // ── 2b. OCCUPAZIONE ITALIANA DEL TIROLO DEL NORD (Innsbruck / Brennero · Villa Giusti Clausola 4, 23 nov 1918 – 1920) ──
  if (fid.startsWith('AT33')) {
    const note =
      '31 Dicembre 1918: sovranità de jure dell’Austria Tedesca (AUS_1918), ma occupazione militare italiana in forza della Clausola 4 dell’Armistizio di Villa Giusti — III Corpo d’Armata a Innsbruck (23 nov 1918), Landeck, Kufstein e Osttirol (co-flag ITA; ritiro graduale nel 1919–1920).';
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: 'Austria Tedesca — Tirolo del Nord / Innsbruck Occupato dall’Italia (Villa Giusti · Co-flag ITA)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. UNGHERIA (KÁROLYI): BRATISLAVA, BURGENLAND, RUTENIA, FELVIDÉK SUD & CRIȘANA/MARAMUREȘ + BANATO ORIENTALE (YUG) ──
  if (YUG_EASTERN_BANAT_1918_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1918: Banato orientale (Timișoara / Caraș-Severin) occupato dall’esercito serbo / Regno SCS dal novembre 1918 (con interposizione francese; assegnato alla Romania solo nell’agosto 1919).';
    return {
      ...res,
      o: 'YUG',
      fac: 'Alleati',
      adminEntity: 'Regno dei Serbi, Croati e Sloveni — Occupazione del Banato (Nov 1918 – Ago 1919)',
      note,
      historicalContext: note,
    };
  }
  if (HUNGARY_PRE_1919_FIDS.has(fid)) {
    const isCrisana = ['RO111', 'RO114', 'RO115', 'RO116', 'RO421'].includes(fid);
    const isFelvidek = ['CZE_FEL_CSALLOKOZ', 'CZE_FEL_NOVE_ZAMKY', 'CZE_FEL_LUCENEC'].includes(fid);
    const note = isCrisana
      ? '31 Dicembre 1918: dopo Alba Iulia (1° dic) e l’ingresso a Cluj (24 dic), l’avanzata romena si arresta sui Monti Apuseni — Crișana, Maramureș e Arad restano sotto controllo ungherese fino all’aprile 1919!'
      : isFelvidek
        ? '31 Dicembre 1918: Felvidék meridionale sul Danubio/Ipeľ (Žitný ostrov, Komárno/Nové Zámky, Lučenec) ancora contestato e in mano ungherese (consolidamento militare cecoslovacco a inizio gennaio 1919!).'
        : '31 Dicembre 1918: Repubblica Popolare d’Ungheria (Mihály Károlyi · HUN_1918) — conserva ancora Bratislava, il Burgenland e la Rutenia Subcarpatica prima delle avanzate del 1919 e del Trattato del Trianon.';
    return {
      ...res,
      o: 'HUN',
      fac: 'Neutrale',
      adminEntity: isCrisana
        ? 'Repubblica Popolare d’Ungheria — Crișana / Maramureș (A Ovest degli Apuseni · Pre-Apr 1919)'
        : isFelvidek
          ? 'Repubblica Popolare d’Ungheria — Felvidék Meridionale (Pre-Gen 1919)'
          : 'Repubblica Popolare d’Ungheria (HUN_1918 · Pre-1919)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. ISLANDA (REGNO SOVRANO IN UNIONE PERSONALE · 1° DIC 1918) ──
  if (fid === 'IS001' || fid === 'IS002') {
    const note =
      '1° Dicembre 1918: entra in vigore l’Atto d’Unione danese-islandese — nasce il Regno d’Islanda sovrano (bandiera ISL_1918) in unione personale con Re Cristiano X di Danimarca.';
    return {
      ...res,
      o: 'ICE',
      fac: 'Neutrale',
      adminEntity: 'Regno d’Islanda (Unione Personale con la Danimarca · ISL_1918)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. GALIZIA ORIENTALE (ZUNR vs CORRIDOIO DI LWÓW POL) & BALTICI/BIELORUSSIA ──
  if (ZUNR_GALICIA_1918_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1918: Repubblica Popolare dell’Ucraina Occidentale (ZUNR, Yevhen Petrushevych · ZUNR_1918), proclamata in Galizia orientale il 1° novembre 1918 e in guerra contro la Polonia.';
    return {
      ...res,
      o: 'ZUNR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Popolare dell’Ucraina Occidentale (ZUNR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (POLISH_LWOW_CORRIDOR_1918_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1918: Lwów e il corridoio ferroviario occidentale verso Przemyśl sono presidiati dalle forze polacche dopo la battaglia di Lwów (22 nov 1918).';
    return {
      ...res,
      o: 'POL',
      fac: 'Alleati',
      adminEntity: 'Seconda Repubblica di Polonia — Corridoio di Lwów (POL_1918)',
      note,
      historicalContext: note,
    };
  }
  if (SOV_BALTIC_BLR_1918_FIDS.has(fid)) {
    const note =
      fid === 'EE00A' || fid === 'EE008'
        ? '31 Dicembre 1918: offensiva bolscevica della fine 1918 in Estonia (Narva e Tartu sotto controllo sovietico; controffensiva estone solo gen 1919!).'
        : fid === 'LV005'
          ? '31 Dicembre 1918: Latgale (Daugavpils / Rēzekne) occupata dall’Armata Rossa (liberazione polacco-lettone solo gen 1920).'
          : '31 Dicembre 1918: Minsk in mano bolscevica / RSFS Russa (la RSS Bielorussa sarà proclamata solo il 1° gennaio 1919!).';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa — Offensiva Occidentale Fine 1918 (NO BLR_SSR fino al 1° Gen 1919!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'LV006') {
    const note =
      '31 Dicembre 1918: Riga è ancora sotto il governo provvisorio lettone (Kārlis Ulmanis — cadrà ai bolscevichi il 3 gennaio 1919!).';
    return {
      ...res,
      o: 'LAT',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Lettonia — Governo Provvisorio (Pre-Caduta Riga 3 Gen 1919)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'LT011' || fid === 'LT_SVENCIONYS_WILNO') {
    const note =
      '31 Dicembre 1918: Vilnius / Wilno ancora sotto controllo lituano (cadrà ai bolscevichi il 5 gennaio 1919!).';
    return {
      ...res,
      o: 'LIT',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Lituania — Vilnius (Pre-5 Gen 1919)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. GUERRA CIVILE RUSSA: DON_REP, RUS_WHITE, UKR_UNR, TSARITSYN SOV ──
  if (fid === 'SOV_ADM1_RUS_17_ROSTOV_OBLAST') {
    const note =
      '31 Dicembre 1918: Grande Armata del Don (Repubblica del Don — Atamano Pëtr Krasnov · DON_1918), entità cosacca distinta dall’Armata dei Volontari di Denikin prima della fusione formale nell’AFSR (8 gennaio 1919).';
    return {
      ...res,
      o: 'DON_REP',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Don — Atamano Pëtr Krasnov (DON_1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_RUS_13_VOLGOGRAD_OBLAST') {
    const note =
      '31 Dicembre 1918: Caricyn (Tsaritsyn) sul Volga resta saldamente difesa dall’Armata Rossa contro l’assedio dell’Armata del Don (cadrà ai Bianchi solo nel giu 1919!).';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa — Difesa di Caricyn / Tsaritsyn (RUS_SFSR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Uriankhai / Tuva (Pre-Repubblica Popolare Ago 1921)',
      adminEntity: 'RSFS Russa — Regione di Uriankhai (Pre-Tannu Tuva 1921)',
    };
  }
  if (RUS_WHITE_1918_FIDS.has(fid)) {
    const isPerm = fid === 'SOV_ADM1_RUS_15_PERM_KRAI';
    const isEast =
      fid === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI' ||
      fid === 'SOV_ADM1_RUS_74_KHABAROVSK_KRAI' ||
      fid === 'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI';
    const note = isPerm
      ? '31 Dicembre 1918: Perm’ è appena caduta alle truppe siberiane dell’Amm. Kolčak (24 dicembre 1918).'
      : isEast
        ? '31 Dicembre 1918: Siberia Orientale sotto controllo bianco e intervento militare giapponese (NO FER, NO Sakhalin Nord JAP fino al 1920!).'
        : '31 Dicembre 1918: territorio controllato dal Movimento Bianco russo o da corpi di spedizione alleati (Kolčak Siberia/Urali, Denikin Kuban’, Čajkovskij/UK Arkhangelsk-Murmansk, FRA Odessa/Crimea).';
    return {
      ...res,
      o: 'RUS_WHITE',
      fac: 'Neutrale',
      adminEntity: isEast
        ? 'Russia Bianca — Siberia Orientale (Intervento JAP · 1918)'
        : 'Movimento Bianco Russo (Kolčak / Denikin / Nord · Pre-AFSR Gen 1919)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. BUKHARA, KHIVA & 3 REPUBBLICHE CAUCASICHE ──
  if (BUKHARA_EMIR_1918_FIDS.has(fid)) {
    return {
      ...res,
      o: 'BUKHARA_EMIR',
      fac: 'Neutrale',
      adminEntity: 'Emirato di Bukhara (Monarchia Manghit · Alim Khan)',
    };
  }
  if (KHIVA_1918_FIDS.has(fid)) {
    return {
      ...res,
      o: 'KHIVA',
      fac: 'Neutrale',
      adminEntity: 'Khanato di Khiva (Corasmia · Junaid Khan)',
    };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'GEO_DR',
      fac: 'Neutrale',
      adminEntity: fid === 'SOV_ADM1_GEO_111_ADJARA'
        ? 'Repubblica Democratica di Georgia — Batumi (Presidio UK · Dic 1918)'
        : 'Repubblica Democratica di Georgia (Noe Zhordania · GEO_1918)',
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_')) {
    return {
      ...res,
      o: 'ARM_DR',
      fac: 'Neutrale',
      adminEntity: 'Prima Repubblica d’Armenia (Hovhannes Kajaznuni · ARM_DR_1918)',
    };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    return {
      ...res,
      o: 'AZE_DR',
      fac: 'Neutrale',
      adminEntity: fid === 'SOV_ADM1_AZE_129_CONTIGUOUS_AZERBAIJAN'
        ? 'Repubblica Democratica d’Azerbaigian — Baku (Presidio UK Gen. Thomson)'
        : 'Repubblica Democratica d’Azerbaigian (Fatali Khan Khoyski · AZE_DR_1918)',
    };
  }
  if (res.o === 'SOV' && (fid.startsWith('SOV_ADM1_UKR_') || fid === 'SOV_MASSR_310_TRANSNISTRIA')) {
    const note =
      '31 Dicembre 1918: Repubblica Popolare Ucraina (UNR — Direttorio Vynnyčenko / Petljura · UKR_UNR_1918), restaurata a Kiev dopo il crollo dell’Etmanato di Skoropadsky.';
    return {
      ...res,
      o: 'UKR_UNR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Popolare Ucraina — UNR (Direttorio · UKR_UNR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa (Guerra Civile · Comunismo di Guerra · RUS_SFSR_1918)',
    };
  }

  // ── 8. PERSIA: NO RSS DI GILAN ──
  if (fid === 'IRN_GIL' || (fid.startsWith('IRN_') && res.o === 'IRN')) {
    return {
      ...res,
      o: 'IRN',
      fac: 'Neutrale',
      adminEntity: 'Impero di Persia (Dinastia Qajar · Ahmad Shah)',
    };
  }

  // ── 9. LEVANTE & PENISOLA ARABICA (MEDINA ANCORA ASSEDIATA SA03 + TUR!) ──
  if (SYR_OETA_1918_FIDS.has(fid)) {
    return {
      ...res,
      o: 'SYR_OETA',
      fac: 'Alleati',
      adminEntity: 'OETA Est — Amministrazione Araba di Siria (Emiro Faysal · ARAB_REVOLT_1917)',
    };
  }
  if (OETA_WEST_FRA_1918_FIDS.has(fid)) {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity: 'OETA Ovest — Amministrazione Francese (Pre-Grande Libano 1920)',
    };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1918, res);
  }

  // ── 10. TRACIA OCCIDENTALE (BUL) & ANATOLIA (NO SBARCO GRECO A SMIRNE!) ──
  if (WESTERN_THRACE_BUL_1918_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1918: Tracia occidentale ancora sotto sovranità del Regno di Bulgaria (Armistizio di Salonicco — Trattato di Neuilly solo nov 1919!).';
    return {
      ...res,
      o: 'BUL',
      fac: 'Neutrale',
      adminEntity: 'Regno di Bulgaria — Tracia Occidentale (Pre-Neuilly 1919)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TR100' && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Costantinopoli (Sultano Mehmed VI · Presidio Alleato)', adminEntity: 'Impero Ottomano (Armistizio di Mudros) — Occupazione Alleata' };
  }
  if (fid === 'TR222' && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Zona degli Stretti / Dardanelli — Presidio Alleato (UK)' };
  }
  if (fid === 'TRA22' || fid === 'TRA23') {
    return { ...res, o: 'ARM_DR', fac: 'Neutrale', adminEntity: 'Prima Repubblica d’Armenia — Kars / Surmalu (ARM_DR_1918)' };
  }
  if (fid === 'TRA24' || fid === 'TR905') {
    return { ...res, o: 'GEO_DR', fac: 'Neutrale', adminEntity: 'Repubblica Democratica di Georgia — Ardahan / Artvin (GEO_1918)' };
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano (Armistizio di Mudros · Pre-Sbarco Greco Mag 1919)' };
  }

  // ── 11. MONGOLIA ESTERNA AUTONOMA (MON_1911!) & CINA ──
  if (fid === 'HIST_XX_MONGOLIA') {
    const note =
      '31 Dicembre 1918: Bogd Khanato di Mongolia Esterna ancora autonomo (MON_1911 — la rioccupazione cinese di Xu Shuzheng avverrà solo nel novembre 1919!).';
    return {
      ...res,
      o: 'MON',
      fac: 'Neutrale',
      name: 'Mongolia Esterna — Urga (Bogd Khanato Autonomo)',
      adminEntity: 'Bogd Khanato di Mongolia (MON_1911 · Pre-Nov 1919)',
      note,
      historicalContext: note,
    };
  }
  if (KMT_1918_FIDS.has(fid)) {
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo di Canton — Protezione Costituzionale (5 Colori)' };
  }
  if (BEIYANG_FIDS_1918.has(fid)) {
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: fid === 'CHN_SHANDONG'
        ? 'Cina — Shandong (Qingdao Occupata dal Giappone · 1914–1922)'
        : 'Repubblica di Cina — Governo Beiyang (Xu Shichang · Pre-4 Maggio 1919)',
    };
  }
  if (fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }

  // ── 12. RESTO DEL MONDO (AFG_1901, IRLANDA UNITA, DERVISH, SENUSSI, ETC.) ──
  if (fid === 'FI200') {
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Isole Åland — Contese tra Finlandia e Svezia (1918–1921)' };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Germania — Zona Renana Occupata UK/BEL (Colonia · GER_1871)' };
  }
  if (fid.startsWith('DEB1') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Germania — Zona Renana Occupata USA (Coblenza · GER_1871)' };
  }
  if ((fid.startsWith('DEB2') || fid.startsWith('DEB3') || fid === 'DE714') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Germania — Zona Renana Occupata FRA (Treviri / Magonza / Wiesbaden)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Germania — Repubblica Provvisoria di Ebert (GER_1871 · NO Weimar!)' };
  }
  if (fid.startsWith('IE') || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda (Pre-Dáil Éireann 21 Gen 1919)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato Britannico (Pre-Moti 1919 · EGY_1914)" };
  }
  if (fid === 'ES_RIF') {
    return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco (Pre-Rif 1921)' };
  }
  if (fid === 'SO_OLTREGIUBA' || fid === 'HIST_XX_KENYA') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: fid === 'SO_OLTREGIUBA' ? 'Oltre Giuba / Jubaland (Protettorato Africa Orientale Britannica)' : res.name,
      adminEntity: "Regno Unito — Protettorato dell'Africa Orientale Britannica (Pre-Colonia del Kenya 1920)",
    };
  }
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') {
    const note =
      '31 Dicembre 1918: Somalia Britannica — lo Stato Dervicio (Sayyid Mohammed Abdullah Hassan, fortezza di Taleh) è ancora attivo fino al 1920.';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid.startsWith('IQ')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Mesopotamia — Occupazione Militare Britannica (Pre-Mandato 1920)' };
  if (fid === 'HB_TRANSJORDAN' || fid.startsWith('JO')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Transgiordania — Amministrazione Britannica (OETA)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_1918.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Senussia)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen' };
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Emiro Habibullah Khan · AFG_1901 · Pre-Rawalpindi Ago 1919)" };
  }
  if (res.o === 'ITA') return { ...res, o: 'ITA', fac: 'Alleati', adminEntity: "Regno d'Italia (Gov. Vittorio Emanuele Orlando · Vittorio Veneto)" };
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Poincaré / Clemenceau · Alsazia-Lorena Ritornata)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Pre-Annual 1921)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Alleati', adminEntity: 'Regno dei Serbi, Croati e Sloveni (Proclamato 1° Dic 1918)' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (ALB_1914 · Valona ITA / Korçë FRA)" };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Alleati', adminEntity: 'Regno di Grecia (Re Alessandro · PM Venizelos · Pre-Smirne 1919)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Pre-Svalbard 1920)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA)' };

  return res;
}
