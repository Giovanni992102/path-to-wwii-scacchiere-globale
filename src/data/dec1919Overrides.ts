/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1919 (Step 102, nuova prima tappa cronologica assoluta, 103 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1919Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 * - Trattati di Parigi (Versailles, Saint-Germain, Neuilly) firmati ma NON ancora vigenti (SdN inattiva, 0 membri).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1919 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const RHINELAND_ZONE2_FRENCH_PREFIXES = ['DEB1', 'DEB2'];

const SPANISH_COLONIES = new Set([
  'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

// Territori tedeschi NON ancora ceduti (Versailles non vigente fino al 10 gen 1920!)
// Wielkopolska (PL414..418, PL617, PL_CHODZIEZ_CZARNKOW) resta POL (Insurrezione della Grande Polonia 1918–1919)
const PRE_VERSAILLES_GER_FIDS = new Set([
  'PL_HIST_CORRIDOR', 'PL_SOLDAU_LUBAWA',
  'PL637', 'PL638', 'PL616', 'PL618', 'PL613',
  'DANZIG', 'MEMEL_HIST_TERRITORY',
  'DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06',
  'DK_NORDSLESVIG', 'BE336', 'CZE_HLUCINSKO',
  'PL227', 'PL22A', 'PL22C', 'PL_TARNOWSKIE_GORY_LUBLINIEC',
]);

// Avanzata polacca verso Est (Guerra polacco-sovietica dic 1919: Wilno e Minsk in mano POL!)
const POLISH_EAST_1919_FIDS = new Set([
  'LT011', 'LT_SVENCIONYS_WILNO',
  'SOV_ADM1_BLR_103_MINSK', 'SOV_BYAHOML_BSSR',
]);

// Governo di Protezione Costituzionale di Canton (bandiera a 5 colori)
const KMT_1919_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi + Mongolia Esterna riannessa dalla Cina Beiyang (nov 1919!)
const BEIYANG_FIDS_1919 = new Set([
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

// Movimento Bianco Russo al 31 dicembre 1919 (Denikin AFSR nel Sud, Miller nel Nord, Kolčak/Semenov in Siberia/Est)
const RUS_WHITE_1919_FIDS = new Set([
  // Sud / AFSR (Denikin — in ripiegamento ma ancora in controllo di Rostov, Tsaritsyn, Odessa, Crimea, Caucaso Nord)
  'SOV_ADM1_RUS_17_ROSTOV_OBLAST',
  'SOV_ADM1_RUS_13_VOLGOGRAD_OBLAST',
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
  // Mar Nero & Crimea (Odessa, Kherson, Nikolaev, Crimea, Sebastopoli)
  'SOV_ADM1_UKR_195_ODESSA_CITY',
  'SOV_ADM1_UKR_194_OVIDIOPOL',
  'SOV_ADM1_UKR_80_KHERSON_OBLAST',
  'SOV_ADM1_UKR_90_MYKOLAIV_OBLAST',
  'SOV_ADM1_UKR_186_MYKOLAIVKA',
  'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA',
  'SOV_ADM1_UKR_99_SEVASTOPOL',
  // Nord / Gen. Miller (Arkhangelsk & intera Penisola di Kola + Petsamo pre-Tartu Ott 1920!)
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
  // Siberia Orientale & Estremo Oriente (Kolčak in rotta dopo Omsk / Semenov / intervento JAP — NO FER, NO Sakhalin JAP!)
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

// Emirato di Bukhara (Emiro Mohammed Alim Khan — monarchia ancora esistente fino al set 1920!)
const BUKHARA_EMIR_1919_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION',
  'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION',
  'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION',
  'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Khanato di Khiva (Junaid Khan — fino al feb 1920!)
const KHIVA_1919_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

// Siria OETA Est (Amministrazione araba dell'Emiro Faysal a Damasco — 12 province)
const SYR_OETA_1919_FIDS = new Set([
  'SYR_DAM', 'SYR_ALP', 'SYR_HMA', 'SYR_HMS', 'SYR_DEZ', 'SYR_DRU',
  'SYR_GHT', 'SYR_GOL', 'SYR_HAU', 'SYR_IDL', 'SYR_JAZ', 'SYR_RAQ',
]);

// Costa siro-libanese OETA Ovest (Francia — 8 LB* + Latakia/Tartus/Alessandretta)
const OETA_WEST_FRA_1919_FIDS = new Set([
  'LBAK', 'LBAS', 'LBBA', 'LBBH', 'LBBI', 'LBJA', 'LBJL', 'LBNA',
  'SYR_LTK', 'SYR_TAR', 'TR631',
]);

// Sbarco greco a Smirne (solo 3 province core al 31 dic 1919: İzmir, Aydın, Manisa)
const GREEK_ANATOLIA_1919_FIDS = new Set(['TR310', 'TR321', 'TR331']);

// Tracia occidentale sotto occupazione interalleata francese (Neuilly non ancora vigente!)
const WESTERN_THRACE_FRA_1919_FIDS = new Set(['EL511', 'EL512', 'EL513']);

const LIBYA_FREE_SENUSSI_1919 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const IRE_WAR_INDEPENDENCE_PREFIXES = ['IE04', 'IE05', 'IE06'];

export function applyDec1919Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. FIUME (Impresa di D'Annunzio, 12 set 1919 — pre-Rapallo 1920!) ──
  if (fid === 'IT_FIUME') {
    const note =
      "31 Dicembre 1919: Gabriele D'Annunzio e i legionari controllano Fiume dal 12 settembre 1919 (pre-Trattato di Rapallo e pre-Stato Libero di Fiume del nov 1920).";
    return {
      ...res,
      o: 'FIUME',
      fac: 'Neutrale',
      name: "Fiume (Impresa di D'Annunzio · Set 1919)",
      adminEntity: "Comando di Fiume d'Italia — Gabriele D'Annunzio (Co-flag ITA)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IT_CARNARO_LIBURNIA') {
    return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Regno d'Italia — Venezia Giulia / Istria (Gov. Nitti)" };
  }
  if (fid === 'VAT_HIST') {
    return { ...res, o: 'ITA', fac: 'Neutrale', name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)', adminEntity: "Regno d'Italia (Pre-Patti Lateranensi 1929)" };
  }

  // ── 2. GERMANIA PRE-VERSAILLES (Trattato firmato 28 giu ma NON vigente fino al 10 gen 1920!) ──
  if (fid === 'DK_NORDSLESVIG') {
    const note =
      '31 Dicembre 1919: Schleswig Settentrionale (Nordslesvig / Zona I: Tønder, Aabenraa, Haderslev, Sønderborg, Christiansfeld, Als e Rømø) ancora parte del Reich Tedesco (Provincia dello Schleswig-Holstein) fino al plebiscito (10 feb) e alla riunificazione del 15 giugno 1920. Confine sul Kongeå (Råhede Sluse–Ribe sud–Kongeå–Jels–Frederikshøj–Hejlsminde).';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      name: 'Sønderjylland / Nordslesvig (Schleswig-Holstein — GER)',
      adminEntity: 'Repubblica di Weimar — Provincia dello Schleswig-Holstein (Nordschleswig · Pre-15 Giu 1920)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'DK032') {
    const note =
      '31 Dicembre 1919: Sydjylland settentrionale a nord del Kongeå (Ribe, Esbjerg, Varde, Kolding, Fredericia, Vejle e isole di Fanø e Mandø) — sempre rimasto Regno di Danimarca anche nel periodo 1864–1920.';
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
  if (PRE_VERSAILLES_GER_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1919 (anti-anacronismo): il Trattato di Versailles è firmato (28 giu) ma NON è ancora entrato in vigore (solo 10 gen 1920) — territorio ancora giuridicamente parte della Repubblica di Weimar.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — Pre-Versailles (Entrata in vigore 10 Gen 1920)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. POLONIA AVANZATA A EST (Wilno / Minsk) & LATGALE BOLSCEVICA ──
  if (POLISH_EAST_1919_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1919: offensiva polacca nella Guerra polacco-sovietica — Wilno/Vilnius e Minsk sono sotto controllo polacco (NO Lituania Centrale fino a ott 1920!).";
    return {
      ...res,
      o: 'POL',
      fac: 'Alleati',
      adminEntity: 'Seconda Repubblica di Polonia — Avanzata Orientale (1919)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'LV005') {
    const note =
      '31 Dicembre 1919: la Latgale (Daugavpils/Rēzekne) resta ancora sotto controllo bolscevico (liberazione polacco-lettone solo gen 1920!).';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa — Latgale Bolscevica (Pre-Offensiva di Gen 1920)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. GUERRA CIVILE RUSSA (RUS_WHITE), BUKHARA (EMIRATO), KHIVA (KHANATO), 3 REP. CAUCASO ──
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Uriankhai / Tuva (Pre-Repubblica Popolare Ago 1921)',
      adminEntity: 'RSFS Russa — Regione di Uriankhai (Pre-Tannu Tuva 1921)',
    };
  }
  if (RUS_WHITE_1919_FIDS.has(fid)) {
    const isEast =
      fid === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI' ||
      fid === 'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI';
    const note = isEast
      ? "31 Dicembre 1919: Siberia Orientale sotto controllo bianco (Semenov/Kolčak) con intervento militare giapponese in corso (NO FER, NO Sakhalin Nord JAP fino al 1920!)."
      : "31 Dicembre 1919: territorio controllato dal Movimento Bianco russo (AFSR di Denikin nel Sud/Crimea/Odessa, Gen. Miller ad Arkhangelsk/Murmansk, Kolčak in ritirata oltre Omsk).";
    return {
      ...res,
      o: 'RUS_WHITE',
      fac: 'Neutrale',
      adminEntity: isEast
        ? 'Russia Bianca — Siberia Orientale (Intervento JAP · 1919)'
        : 'Movimento Bianco Russo (AFSR Denikin / Kolčak / Miller · RUS_WHITE_1919)',
      note,
      historicalContext: note,
    };
  }
  if (BUKHARA_EMIR_1919_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1919: Emirato di Bukhara (Emiro Mohammed Alim Khan) ancora monarchia indipendente (cadrà solo nel settembre 1920!).';
    return {
      ...res,
      o: 'BUKHARA_EMIR',
      fac: 'Neutrale',
      adminEntity: 'Emirato di Bukhara (Monarchia Manghit · BUKHARA_EMIR)',
      note,
      historicalContext: note,
    };
  }
  if (KHIVA_1919_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1919: Khanato di Khiva (Junaid Khan) ancora esistente (deposizione e nascita KhPSR solo il 2 feb 1920!).';
    return {
      ...res,
      o: 'KHIVA',
      fac: 'Neutrale',
      adminEntity: 'Khanato di Khiva (Corasmia · KHIVA_1917)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    const note =
      fid === 'SOV_ADM1_GEO_111_ADJARA'
        ? '31 Dicembre 1919: Batumi (Agiaria) sotto presidio militare britannico prima del ritiro nel luglio 1920.'
        : '31 Dicembre 1919: Repubblica Democratica di Georgia indipendente (Noe Zhordania · GEO_1918).';
    return {
      ...res,
      o: 'GEO_DR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Democratica di Georgia (Indipendente · GEO_1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_')) {
    const note =
      "31 Dicembre 1919: Prima Repubblica d’Armenia indipendente (Erevan · Alexander Khatisian · pre-sovietizzazione dic 1920).";
    return {
      ...res,
      o: 'ARM_DR',
      fac: 'Neutrale',
      adminEntity: 'Prima Repubblica d’Armenia (ARM_DR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    const note =
      "31 Dicembre 1919: Repubblica Democratica d’Azerbaigian indipendente (Baku · Nasib Yusifbeyli · pre-sovietizzazione apr 1920).";
    return {
      ...res,
      o: 'AZE_DR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Democratica d’Azerbaigian (AZE_DR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (res.o === 'SOV' && (fid.startsWith('SOV_ADM1_UKR_') || fid === 'SOV_MASSR_310_TRANSNISTRIA')) {
    return {
      ...res,
      o: 'UKR_SSR',
      fac: 'Comintern',
      adminEntity: 'RSS Ucraina (Guerra Civile — Charkov · Contro Denikin e Machno)',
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

  // ── 5. PERSIA: NO RSS DI GILAN (nasce solo giu 1920!) ──
  if (fid === 'IRN_GIL' || (fid.startsWith('IRN_') && res.o === 'IRN')) {
    return {
      ...res,
      o: 'IRN',
      fac: 'Neutrale',
      adminEntity: 'Impero di Persia (Dinastia Qajar · NO RSS di Gilan fino a Giu 1920!)',
    };
  }

  // ── 6. LEVANTE: SYR_OETA (EMIRO FAYSAL) & OETA OVEST (FRANCIA) — NO REGNO ARABO / NO GRANDE LIBANO! ──
  if (SYR_OETA_1919_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1919 (anti-anacronismo): OETA Est / Amministrazione Araba di Siria sotto l'Emiro Faysal a Damasco (bandiera Rivolta Araba ARAB_REVOLT_1917) — il Regno Arabo di Siria sarà proclamato solo a mar 1920!";
    return {
      ...res,
      o: 'SYR_OETA',
      fac: 'Alleati',
      adminEntity: 'OETA Est — Amministrazione Araba di Siria (Emiro Faysal · ARAB_REVOLT_1917)',
      note,
      historicalContext: note,
    };
  }
  if (OETA_WEST_FRA_1919_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1919 (anti-anacronismo): costa siro-libanese sotto amministrazione militare francese OETA Ovest (il Grande Libano sarà proclamato solo il 1° settembre 1920!).";
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity: 'OETA Ovest — Amministrazione Francese (Pre-Grande Libano Set 1920)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. PENISOLA ARABICA: HEJAZ (ARAB_REVOLT_1917), HA'IL, NEJD, ASIR (SA09 + SA14!) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1919, res);
  }

  // ── 8. ANATOLIA, GRECIA & TRACIA OCCIDENTALE INTERALLEATA ──
  if (WESTERN_THRACE_FRA_1919_FIDS.has(fid)) {
    const note =
      '31 Dicembre 1919: Tracia occidentale ex bulgara sotto amministrazione interalleata guidata dalla Francia (Trattato di Neuilly non ancora vigente!).';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity: 'Tracia Occidentale — Amministrazione Interalleata Francese (1919)',
      note,
      historicalContext: note,
    };
  }
  if (GREEK_ANATOLIA_1919_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1919: zona di occupazione greca di Smirne (İzmir, Aydın, Manisa — sbarco 15 mag 1919; Tracia Or. e Bursa ancora ottomane!).";
    return {
      ...res,
      o: 'GRE',
      fac: 'Alleati',
      adminEntity: 'Regno di Grecia — Zona di Smirne (Sbarco Mag 1919 · GRE_1863)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TR100' && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Costantinopoli (Sultano Mehmed VI · Presenza Alleata)', adminEntity: 'Impero Ottomano (Sultano Mehmed VI) — Occupazione Alleata' };
  }
  if (fid === 'TR222' && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Zona degli Stretti / Dardanelli — Presidio Alleato (UK / FRA)' };
  }
  if (fid === 'TRA22' || fid === 'TRA23') {
    const note =
      fid === 'TRA22'
        ? "31 Dicembre 1919: Kars sotto la Prima Repubblica d’Armenia (ceduta alla Turchia solo con il Trattato di Alessandropoli dic 1920)."
        : "31 Dicembre 1919: Iğdır / Surmalu sotto la Prima Repubblica d’Armenia (ceduta alla Turchia nel 1920–1921).";
    return {
      ...res,
      o: 'ARM_DR',
      fac: 'Neutrale',
      adminEntity: "Prima Repubblica d’Armenia — Kars / Surmalu (ARM_DR_1918)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TRA24' || fid === 'TR905') {
    const note =
      fid === 'TRA24'
        ? "31 Dicembre 1919: Ardahan sotto la Repubblica Democratica di Georgia (ceduta alla Turchia nel 1921)."
        : "31 Dicembre 1919: Artvin sotto la Repubblica Democratica di Georgia (ceduta alla Turchia nel 1921).";
    return {
      ...res,
      o: 'GEO_DR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Democratica di Georgia — Ardahan / Artvin (GEO_1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Impero Ottomano / Movimento Nazionale (Mustafa Kemal ad Ankara 27 Dic — NO TBMM!)' };
  }

  // ── 9. CINA & MONGOLIA ESTERNA (Abolizione Autonomia Nov 1919 -> BEIYANG!) ──
  if (fid === 'HIST_XX_MONGOLIA') {
    const note =
      '31 Dicembre 1919: la Cina Beiyang ha abolito l’autonomia della Mongolia Esterna nel novembre 1919 (Urga occupata dalle truppe di Xu Shuzheng).';
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      name: 'Mongolia Esterna — Urga (Occupazione Cinese Nov 1919)',
      adminEntity: 'Repubblica di Cina (Beiyang) — Mongolia Esterna (Nov 1919)',
      note,
      historicalContext: note,
    };
  }
  if (KMT_1919_FIDS.has(fid)) {
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo di Canton — Protezione Costituzionale (5 Colori)' };
  }
  if (BEIYANG_FIDS_1919.has(fid)) {
    const isShandong = fid === 'CHN_SHANDONG';
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: isShandong
        ? 'Cina — Shandong (Qingdao Occupata dal Giappone · Protesta 4 Maggio)'
        : 'Repubblica di Cina — Governo Beiyang (Xu Shichang)',
    };
  }
  if (fid === 'CHN_XINJIANG' || fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }

  // ── 10. EUROPA CENTRALE: BURGENLAND HUN, RENANIA, IRLANDA, MAROCCO, SOMALIA DERVISH ──
  if (fid === 'AT111' || fid === 'AT112' || fid === 'AT113') {
    const note =
      '31 Dicembre 1919: Saint-Germain non ancora vigente (solo lug 1920) — il Burgenland resta ancora in Ungheria.';
    return { ...res, o: 'HUN', fac: 'Neutrale', adminEntity: 'Ungheria — Burgenland / Ungheria Occidentale (Pre-1921)', note, historicalContext: note };
  }
  if (fid === 'FI200') {
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Isole Åland — Contese tra Finlandia e Svezia (Pre-1921)' };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 1ª Zona Renana Occupata UK/BEL' };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata FRA/BEL' };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata UK (BAOR)' };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 3ª Zona Renana Occupata FRA' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar (Ebert / Bauer · Cost. 11 Ago 1919)' };
  }
  if (IRE_WAR_INDEPENDENCE_PREFIXES.some((p) => fid.startsWith(p)) || fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Irlanda (Dichiarazione Dáil Éireann 21 Gen 1919)" };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato Britannico (Moti Primavera 1919 · EGY_1914)" };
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
      adminEntity: "Regno Unito — Protettorato dell'Africa Orientale Britannica (Pre-Colonia del Kenya Lug 1920!)",
    };
  }
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') {
    const note =
      '31 Dicembre 1919: Somalia Britannica — lo Stato Dervicio (Sayyid Mohammed Abdullah Hassan, fortezza di Taleh) è ancora attivo (campagna aerea RAF solo gen–feb 1920!).';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Somalia Britannica (Stato Dervicio di Taleh Ancora Attivo!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid.startsWith('IQ')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Mesopotamia — Occupazione Militare Britannica (Pre-Mandato 1920)' };
  if (fid === 'HB_TRANSJORDAN' || fid.startsWith('JO')) return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Transgiordania — Amministrazione Britannica (OETA)' };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_1919.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Senussia)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Trattato di Rawalpindi 8 Ago 1919 · AFG_1919)" };
  if (res.o === 'ITA') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Regno d'Italia (Gov. Francesco Saverio Nitti · 1919)" };
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Poincaré / Clemenceau)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Pre-Annual 1921)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: 'Regno dei Serbi, Croati e Sloveni (Pre-Rapallo 1920)' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (ALB_1914 · Valona ITA / Korçë FRA)" };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Alleati', adminEntity: 'Regno di Grecia (Re Alessandro · PM Venizelos · GRE_1863)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Pre-Svalbard 1920)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA)' };

  return res;
}
