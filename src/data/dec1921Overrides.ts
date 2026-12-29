/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1921 (Step 100, nuova prima tappa cronologica assoluta, 101 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1921Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1921 } from './historySteps';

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

// Governo militare KMT di Sun Yat-sen a Canton (apr–mag 1921)
const KMT_1921_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi sotto Governo Beiyang / warlords (incl. Shandong/Qingdao con co-flag JAP)
const BEIYANG_FIDS_1921 = new Set([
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

// 14 province turche occupate dalla Grecia al 31 dic 1921 (Tracia Orientale + Anatolia occidentale fino alla linea Afyon–Kütahya–Eskişehir!)
const GREEK_OCCUPIED_ANATOLIA_1921 = new Set([
  'TR211', 'TR212', 'TR213', // Tracia Orientale (Tekirdağ, Edirne, Kırklareli)
  'TR221', // Balıkesir
  'TR310', // İzmir / Smirne
  'TR321', // Aydın
  'TR331', 'TR332', 'TR333', 'TR334', // Manisa, Afyonkarahisar, Kütahya, Uşak
  'TR411', 'TR412', 'TR413', // Bursa, Eskişehir, Bilecik
  'TR425', // Yalova
]);

// Cilicia in evacuazione francese (Accordo di Ankara 20 ott 1921)
const CILICIA_EVAC_1921 = new Set(['TR621', 'TR622', 'TR633']);

// Repubblica dell'Estremo Oriente (FER — Čita)
const FER_1921_FIDS = new Set([
  'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI',
  'SOV_ADM1_RUS_30_BURYATIA',
  'SOV_ADM1_RUS_37_AMUR_OBLAST',
  'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST',
]);

// Governo Provvisorio dell'Amur (Fratelli Merkulov — golpe mag 1921, Khabarovsk presa ~22 dic 1921!)
const PRIAMURYE_1921_FIDS = new Set([
  'SOV_ADM1_RUS_78_PRIMORSKY_KRAI',
  'SOV_ADM1_RUS_74_KHABAROVSK_KRAI',
]);

// Alta Slesia Orientale decisa alla Polonia il 20 ott 1921, MA consegna fisica solo giu 1922!
const UPPER_SILESIA_PRE_HANDOVER_1921 = new Set(['PL227', 'PL22A', 'PL22C']);

// Repubblica della Lituania Centrale (Wilno/Vilnius, annessa POL solo mar–apr 1922!)
const CENTRAL_LITHUANIA_1921 = new Set(['LT011', 'LT_SVENCIONYS_WILNO']);

const BUKHARA_1921_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION',
  'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION',
  'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION',
  'SOV_ADM1_TJK_169_DUSHANBE',
]);

const KHOREZM_1921_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

const LIBYA_FREE_SENUSSI_1921 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const IRE_TREATY_PENDING_PREFIXES = ['IE04', 'IE05', 'IE06'];

export function applyDec1921Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. STATO LIBERO DI FIUME (Presidente Riccardo Zanella, ott 1921 — NO golpe fascista!) ──
  if (fid === 'IT_FIUME') {
    const note =
      "31 Dicembre 1921: Stato libero di Fiume (Rapallo 12 nov 1920, ~28 km²), retto dal presidente eletto Riccardo Zanella (ottobre 1921) con il tricolore cremisi-giallo-blu (FIUME_1920). Il colpo di Stato fascista avverrà solo il 3 marzo 1922!";
    return {
      ...res,
      o: 'FIUME',
      fac: 'Neutrale',
      name: 'Stato Libero di Fiume (Pres. Riccardo Zanella)',
      adminEntity: 'Stato libero di Fiume / Slobodna Država Rijeka — Pres. Eletto Riccardo Zanella (Ott 1921)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IT_CARNARO_LIBURNIA') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Neutrale',
      name: "Liburnia, Clana, Cherso e Lussino (Provincia dell'Istria — ITA)",
      adminEntity: "Regno d'Italia — Provincia dell'Istria / Pola (Rapallo 1920 · Gov. Bonomi)",
    };
  }
  if (fid === 'VAT_HIST') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Neutrale',
      name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)',
      adminEntity: "Regno d'Italia (Pre-Patti Lateranensi 1929)",
    };
  }

  // ── 2. LITUANIA CENTRALE (Wilno/Vilnius) & MEMEL (Mandato SdN / FRA) ──
  if (CENTRAL_LITHUANIA_1921.has(fid)) {
    const note =
      "31 Dicembre 1921: Repubblica della Lituania Centrale (Wilno/Vilnius, Gen. Lucjan Żeligowski), Stato cuscinetto filo-polacco ancora separato formalmente dalla Polonia (annessione solo mar–apr 1922!).";
    return {
      ...res,
      o: 'LIT_CEN',
      fac: 'Neutrale',
      name: fid === 'LT011' ? 'Wilno / Vilnius (Repubblica della Lituania Centrale)' : 'Święciany Est (Lituania Centrale)',
      adminEntity: 'Repubblica della Lituania Centrale (LIT_CEN_1920 · Pre-Annessione Polonia 1922)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'MEMEL_HIST_TERRITORY') {
    return {
      ...res,
      o: 'MEMEL',
      fac: 'Alleati',
      name: 'Territorio di Memel / Klaipėda (Mandato SdN · FRA)',
      adminEntity: 'Territorio di Memel / Klaipėda — Alto Commissario Francese Gabriel Jean Petisné (MEMEL_1920)',
    };
  }

  // ── 3. SPAZIO EX ZARISTA: NO URSS! NO TSFSR! ──
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    const note = '31 Dicembre 1921: Repubblica Popolare di Tannu Tuva proclamata il 14 agosto 1921 (TUV_1921).';
    return { ...res, o: 'TUV', fac: 'Comintern', name: 'Tannu Tuva (Repubblica Popolare)', adminEntity: 'Repubblica Popolare di Tannu Tuva (14 Ago 1921 · TUV_1921)', note, historicalContext: note };
  }
  if (fid === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
    return { ...res, o: 'JAP', fac: 'Alleati', name: 'Sakhalin Settentrionale (Occupazione Giapponese)', adminEntity: 'Impero del Giappone — Occupazione di Sakhalin Nord (Pre-Mag 1925)' };
  }
  if (FER_1921_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1921: Repubblica dell'Estremo Oriente (FER, capitale Čita), Stato cuscinetto filo-sovietico separato dalla RSFS Russa fino al 15 novembre 1922.";
    return { ...res, o: 'FER', fac: 'Comintern', adminEntity: "Repubblica dell'Estremo Oriente — FER (Čita · FER_1920)", note, historicalContext: note };
  }
  if (PRIAMURYE_1921_FIDS.has(fid)) {
    const isKhab = fid === 'SOV_ADM1_RUS_74_KHABAROVSK_KRAI';
    const note = isKhab
      ? "31 Dicembre 1921: Chabarovsk occupata intorno al 22 dicembre 1921 dalle truppe bianche del Governo Provvisorio dell'Amur (ripresa dalla FER nel feb 1922)."
      : "31 Dicembre 1921: Governo Provvisorio bianco dell'Amur (fratelli Merkulov, golpe mag 1921) a Vladivostok con appoggio militare giapponese.";
    return { ...res, o: 'PRIAMURYE', fac: 'Neutrale', adminEntity: "Governo Provvisorio dell'Amur (Merkulov · Appoggio JAP)", note, historicalContext: note };
  }
  if (BUKHARA_1921_FIDS.has(fid)) {
    return { ...res, o: 'BUKHARA', fac: 'Comintern', adminEntity: 'Repubblica Sovietica Popolare di Bukhara (BPSR · BUKHARA_1921)' };
  }
  if (KHOREZM_1921_FIDS.has(fid)) {
    return { ...res, o: 'KHOREZM', fac: 'Comintern', adminEntity: 'Repubblica Sovietica Popolare di Khorezm (KhPSR · Pre-KhSSR Ott 1923)' };
  }
  if (
    res.o === 'SOV' &&
    fid !== 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' &&
    fid !== 'SOV_ADM1_UKR_99_SEVASTOPOL' &&
    (fid.startsWith('SOV_ADM1_UKR_') || fid === 'SOV_MASSR_310_TRANSNISTRIA')
  ) {
    return { ...res, o: 'UKR_SSR', fac: 'Comintern', adminEntity: 'RSS Ucraina (Separata Pre-URSS · Capitale Charkov · UKR_SSR_1919)' };
  }
  if (fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' || fid === 'SOV_ADM1_UKR_99_SEVASTOPOL') {
    const note = "31 Dicembre 1921: RSSA di Crimea istituita il 18 ottobre 1921 all'interno della RSFS Russa (passerà all'Ucraina solo nel 1954).";
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'RSFS Russa — RSSA di Crimea (18 Ott 1921 · RUS_SFSR_1918)', note, historicalContext: note };
  }
  if (fid === 'SOV_ADM1_BLR_103_MINSK' || fid === 'SOV_BYAHOML_BSSR') {
    return { ...res, o: 'BLR_SSR', fac: 'Comintern', adminEntity: 'RSS Bielorussa (Separata Pre-URSS · Perimetro Ridotto Minsk · BLR_SSR_1919)' };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    const note =
      fid === 'SOV_ADM1_GEO_111_ADJARA'
        ? "31 Dicembre 1921: Agiaria / Batumi autonoma nella RSS di Georgia (Trattati di Mosca 16 mar & Kars 13 ott 1921)."
        : fid.startsWith('SOV_ADM1_GEO_105_ABKHAZIA')
          ? "31 Dicembre 1921: RSS d'Abcasia legata con trattato di unione alla RSS di Georgia (16 dic 1921)."
          : "31 Dicembre 1921: RSS di Georgia (sovietizzata il 25 feb 1921 — ancora separata, NO RSFS Transcaucasica fino al 1922!).";
    return { ...res, o: 'GEO_SSR', fac: 'Comintern', adminEntity: 'RSS di Georgia (25 Feb 1921 · Pre-TSFSR · GEO_SSR_1921)', note, historicalContext: note };
  }
  if (fid.startsWith('SOV_ADM1_ARM_')) {
    return { ...res, o: 'ARM_SSR', fac: 'Comintern', adminEntity: "RSS d'Armenia (Pre-TSFSR · Trattato di Kars 13 Ott 1921 · ARM_SSR_1920)" };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    const note =
      fid === 'SOV_ADM1_AZE_128_NAKHCHIVAN_AUTONOMOUS_REPUBLIC'
        ? "31 Dicembre 1921: Nakhchivan confermato enclave autonoma sotto la RSS d'Azerbaigian dal Trattato di Kars (13 ott 1921)."
        : "31 Dicembre 1921: RSS d'Azerbaigian (Pre-TSFSR · AZE_SSR_1921).";
    return { ...res, o: 'AZE_SSR', fac: 'Comintern', adminEntity: "RSS d'Azerbaigian (Pre-TSFSR · AZE_SSR_1921)", note, historicalContext: note };
  }
  if (res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa (NO URSS! · NEP Mar 1921 · Carestia Volga · RSSA Crimea 18 Ott · Carelia Est · RUS_SFSR_1918)',
    };
  }

  // ── 4. PENISOLA ARABICA: CONQUISTA HA'IL (2 NOV 1921), HEJAZ & ASIR INTATTI, NO UQAYR! ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1921, res);
  }

  // ── 5. CINA 1921: CANTON KMT (2) vs BEIYANG (42, Qingdao/Shandong occupata JAP!) ──
  if (KMT_1921_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1921: Governo Militare KMT di Canton istituito da Sun Yat-sen (apr–mag 1921; crisi con Chen Jiongming solo nel giu 1922).";
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Governo Militare KMT di Canton (Sun Yat-sen · Apr–Mag 1921)', note, historicalContext: note };
  }
  if (BEIYANG_FIDS_1921.has(fid)) {
    const isShandong = fid === 'CHN_SHANDONG';
    const note = isShandong
      ? "31 Dicembre 1921: Qingdao (Kiautschou) e la concessione sullo Shandong restano ANCORA sotto occupazione giapponese (restituzione alla Cina solo il 10 dic 1922!)."
      : undefined;
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: isShandong
        ? 'Cina — Shandong (Qingdao Ancora Occupata dal Giappone fino a Dic 1922!)'
        : 'Repubblica di Cina — Governo Beiyang (Zhili / Fengtian · BEIYANG_1912)',
      ...(note ? { note, historicalContext: note } : {}),
    };
  }
  if (fid === 'CHN_XINJIANG' || fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }

  // ── 6. ALTA SLESIA (DECISA 20 OTT, CONSEGNA GIU 1922!), RUHR LIBERA & RENANIA ──
  if (UPPER_SILESIA_PRE_HANDOVER_1921.has(fid)) {
    const note =
      "31 Dicembre 1921: la spartizione dell'Alta Slesia è stata decisa dalla Conferenza degli Ambasciatori il 20 ottobre 1921, ma la consegna territoriale fisica alla Polonia avverrà solo nel GIUGNO 1922 (Commissione Interalleata).";
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Alta Slesia — Commissione Interalleata (Pre-Consegna Polonia Giu 1922)', note, historicalContext: note };
  }
  if ((fid === 'DEA11' || fid === 'DEA12') && res.o === 'GER') {
    const note =
      "31 Dicembre 1921: Düsseldorf, Duisburg e Ruhrort occupate da Francia e Belgio l'8 marzo 1921 (sanzioni sulle riparazioni); Ruhr interna (Essen, Bochum, Dortmund) ANCORA LIBERA!";
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — Düsseldorf/Duisburg Occupate (8 Mar 1921 · Ruhr LIBERA!)', note, historicalContext: note };
  }
  if ((fid.startsWith('DEA1') || fid.startsWith('DEA5')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — Bacino della Ruhr LIBERO (Pre-1923!)' };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 1ª Zona Renana Occupata UK/BEL (Colonia)' };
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
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar (Canc. Wirth · NO Rapallo / NO Rathenau 1922!)' };
  }

  // ── 7. BURGENLAND / SOPRON (DIC 1921) & ISOLE ÅLAND (FIN) ──
  if (fid === 'AT111' || fid === 'AT112' || fid === 'AT113') {
    return { ...res, o: 'AUS', fac: 'Neutrale', adminEntity: "Prima Repubblica d'Austria — Burgenland (Acquisito Nov–Dic 1921 · Senza Sopron)" };
  }
  if (fid === 'HU221') {
    return { ...res, o: 'HUN', fac: 'Neutrale', adminEntity: "Regno d'Ungheria — Sopron / Ödenburg (Plebiscito 14–16 Dic 1921 · Ungheria FUORI SdN!)" };
  }
  if (fid === 'FI200') {
    return { ...res, o: 'FIN', fac: 'Neutrale', adminEntity: 'Repubblica di Finlandia — Isole Åland (Assegnate dalla SdN Giu/Ott 1921 · Autonomia Svedofona)' };
  }

  // ── 8. FRONTE GRECO-TURCO (AFYON–KÜTAHYA–ESKİŞEHİR), COSTANTINOPOLI & CILICIA! ──
  if (GREEK_OCCUPIED_ANATOLIA_1921.has(fid)) {
    const isThrace = fid === 'TR211' || fid === 'TR212' || fid === 'TR213';
    const note = isThrace
      ? "31 Dicembre 1921: Tracia Orientale (Edirne, Tekirdağ, Kırklareli) ANCORA sotto controllo del Regno di Grecia (restituita alla Turchia solo con l'Armistizio di Mudanya dell'ott 1922!)."
      : "31 Dicembre 1921: Anatolia occidentale (incl. Smirne/İzmir) e linea del fronte Afyon–Kütahya–Eskişehir ANCORA occupate dall'esercito greco dopo la battaglia del Sakarya!";
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: isThrace
        ? 'Regno di Grecia — Tracia Orientale (Pre-Mudanya Ott 1922 · GRE_1863)'
        : 'Regno di Grecia — Occupazione Anatolia Occ. / Fronte Afyon–Eskişehir (Post-Sakarya · GRE_1863)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TR100' && res.o === 'TUR') {
    const note =
      "31 Dicembre 1921: Costantinopoli (İstanbul) occupata dagli Alleati; il Sultano Mehmed VI è ANCORA sul trono (Sultanato abolito solo il 1° nov 1922!).";
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Costantinopoli (Occupazione Alleata · Sultano Mehmed VI)', adminEntity: 'Impero Ottomano (Sultano Mehmed VI) — Occupazione Alleata', note, historicalContext: note };
  }
  if (fid === 'TR222' && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Zona degli Stretti / Dardanelli — Occupazione Alleata (UK / FRA)' };
  }
  if (CILICIA_EVAC_1921.has(fid)) {
    const note =
      "31 Dicembre 1921: la Francia sta ultimando l'evacuazione militare della Cilicia (Adana, Mersin, Tarsus) in esecuzione dell'Accordo di Ankara (20 ott 1921; completata ai primi di gen 1922).";
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'GNA di Ankara — Cilicia (Evacuazione Francese in Corso · Accordo Ankara 20 Ott 1921)', note, historicalContext: note };
  }
  if (fid === 'TRA22' || fid === 'TRA24' || fid === 'TR905') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'GNA di Ankara — Kars / Ardahan / Artvin (Trattati di Mosca & Kars 1921)' };
  }
  if (fid === 'TR631') {
    return { ...res, o: 'F_SYR', fac: 'Alleati', adminEntity: 'Mandato Francese di Siria — Sangiaccato Speciale di Alessandretta / Hatay (Accordo Ankara 20 Ott 1921)' };
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'GNA di Ankara (Fronte Afyon–Eskişehir · Impero Ottomano / Sultanato ancora Esistente!)' };
  }

  // ── 9. IRLANDA (TRATTATO 6 DIC 1921 NON ANCORA RATIFICATO!) & IRLANDA DEL NORD ──
  if (IRE_TREATY_PENDING_PREFIXES.some((p) => fid.startsWith(p))) {
    const note =
      "31 Dicembre 1921 (anti-anacronismo critico): il Trattato Anglo-Irlandese è stato FIRMATO il 6 dicembre 1921 ma NON ancora ratificato dal Dáil (7 gen 1922) — lo Stato Libero d'Irlanda entrerà in vigore solo il 6 dicembre 1922!";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Irlanda Meridionale (Trattato 6 Dic 1921 Pre-Ratifica · Tregua Lug 1921)', note, historicalContext: note };
  }
  if (fid.startsWith('UKN')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Irlanda del Nord (Istituita 3 Mag 1921 · Government of Ireland Act)" };
  }

  // ── 10. EGITTO (ANCORA PROTETTORATO BRITANNICO!), OLTRE GIUBA, RIF, LIBIA, ALTRI ──
  if (fid.startsWith('EG') && res.o === 'EGY') {
    const note =
      "31 Dicembre 1921 (anti-anacronismo critico): l'Egitto è ANCORA un Protettorato britannico (dichiarazione unilaterale d'indipendenza solo il 28 feb 1922!). Bandiera rossa EGY_1914.";
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato Britannico (Pre-28 Feb 1922 · EGY_1914)", note, historicalContext: note };
  }
  if (fid === 'SO_OLTREGIUBA') {
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Oltre Giuba / Jubaland (Colonia del Kenya — UK)', adminEntity: 'Regno Unito — Colonia e Protettorato del Kenya (Jubaland)' };
  }
  if (fid === 'ES_RIF') {
    const note = "31 Dicembre 1921: dopo la vittoria di Annual (22 lug 1921), Abd el-Krim proclama il 18 set 1921 la Repubblica Confederata delle Tribù del Rif (RIF_1921).";
    return { ...res, o: 'RIF', fac: 'Neutrale', name: 'Repubblica del Rif (Abd el-Krim · 18 Set 1921)', adminEntity: 'Repubblica Confederata del Rif (RIF_1921)', note, historicalContext: note };
  }
  if (fid.startsWith('DEC0')) return { ...res, o: 'SAAR', fac: 'Neutrale', adminEntity: 'Territorio del Bacino della Saar (Mandato SdN · SAAR_1920)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana (Pre-Salomón–Lozano 1922)' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid === 'IQNI') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno d'Iraq — Vilayet di Mosul (Mandato UK · Re Faysal I 23 Ago 1921)" };
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (LIBYA_FREE_SENUSSI_1921.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Senussia)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN fino a Set 1923)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen (YEM_1923)' };
  if (fid.startsWith('IRN_') && res.o === 'IRN') return { ...res, o: 'IRN', adminEntity: 'Persia Qajar (Colpo Reza Khan Feb 1921 · Crollo RSS di Gilan Autunno 1921)' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Trattato Russo-Afghano 28 Feb · AFG_1921)" };
  if (res.o === 'ITA') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Regno d'Italia (Gov. Ivanoe Bonomi · PNF Nov 1921 — NO Marcia su Roma!)" };
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (P.M. Aristide Briand — NO Poincaré!)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Antonio Maura · Disastro Annual 22 Lug 1921)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: 'Regno SCS (Costituzione Vidovdan 28 Giu · Re Alessandro I 16 Ago 1921)' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (Confini 1913 Confermati 9 Nov 1921 · ALB_1920)" };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia (Re Costantino I · GRE_1863)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Capitale Kristiania)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA · FUORI SdN)' };

  return res;
}
