/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1920 (Step 101, nuova prima tappa cronologica assoluta, 102 fasi).
 *
 * Architettura anti-leak:
 * - applyDec1920Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1920 } from './historySteps';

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

// Governo di Protezione Costituzionale di Canton (Sun Yat-sen rientrato fine nov 1920 · pre-5 mag 1921 bandiera 5 colori)
const KMT_1920_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi + Mongolia Esterna rioccupata (assedio di Urga di Ungern-Sternberg in corso!)
const BEIYANG_FIDS_1920 = new Set([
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

// 10 province turche occupate dalla Grecia al 31 dic 1920 (Tracia Or. + Smirne/Balıkesir/Bursa/Uşak;
// Afyonkarahisar TR332, Kütahya TR333, Eskişehir TR412, Bilecik TR413 restano ANCORA TUR prima dell'offensiva del 1921!)
const GREEK_OCCUPIED_ANATOLIA_1920 = new Set([
  'TR211', 'TR212', 'TR213', // Tracia Orientale (Tekirdağ, Edirne, Kırklareli)
  'TR221', // Balıkesir
  'TR310', // İzmir / Smirne
  'TR321', // Aydın
  'TR331', 'TR334', // Manisa, Uşak
  'TR411', // Bursa
  'TR425', // Yalova
]);

// Cilicia & Assedio di Antep in corso (Guerra Franco-Turca attiva, pre-Ankara ott 1921!)
const CILICIA_WAR_1920 = new Set(['TR621', 'TR622', 'TR633', 'TRC11']);

// Repubblica dell'Estremo Oriente (FER — Čita + Chabarovsk evacuata dal Giappone in autunno 1920!)
const FER_1920_FIDS = new Set([
  'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI',
  'SOV_ADM1_RUS_30_BURYATIA',
  'SOV_ADM1_RUS_37_AMUR_OBLAST',
  'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST',
  'SOV_ADM1_RUS_74_KHABAROVSK_KRAI',
]);

// Alta Slesia ancora sotto Commissione Interalleata (pre-plebiscito 20 mar 1921!)
const UPPER_SILESIA_INTERALLIED_1920 = new Set(['PL227', 'PL22A', 'PL22C']);

// Repubblica della Lituania Centrale (Wilno/Vilnius, colpo Żeligowski ott 1920)
const CENTRAL_LITHUANIA_1920 = new Set(['LT011', 'LT_SVENCIONYS_WILNO']);

const BUKHARA_1920_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION',
  'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION',
  'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION',
  'SOV_ADM1_TJK_169_DUSHANBE',
]);

const KHOREZM_1920_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

const LIBYA_FREE_SENUSSI_1920 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

const IRE_WAR_INDEPENDENCE_PREFIXES = ['IE04', 'IE05', 'IE06'];

export function applyDec1920Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. STATO LIBERO DI FIUME (Rapallo 12 nov · Natale di Sangue & Patto di Abbazia 31 dic 1920!) ──
  if (fid === 'IT_FIUME') {
    const note =
      "31 Dicembre 1920: dopo il Trattato di Rapallo (12 nov 1920) e il Natale di sangue (24–29 dic), la Reggenza Italiana del Carnaro di D'Annunzio firma oggi il Patto di Abbazia aprendo allo Stato libero di Fiume (FIUME_1920).";
    return {
      ...res,
      o: 'FIUME',
      fac: 'Neutrale',
      name: 'Stato Libero di Fiume (Patto di Abbazia · 31 Dic 1920)',
      adminEntity: 'Stato libero di Fiume / Slobodna Država Rijeka (Rapallo 1920)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IT_CARNARO_LIBURNIA') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Neutrale',
      name: "Liburnia, Clana, Cherso e Lussino (Istria — ITA)",
      adminEntity: "Regno d'Italia — Istria / Rapallo 1920 (Gov. Giolitti)",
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

  // ── 2. LITUANIA CENTRALE (Wilno, ott 1920) & MEMEL (Mandato SdN / FRA) ──
  if (CENTRAL_LITHUANIA_1920.has(fid)) {
    const note =
      "31 Dicembre 1920: Repubblica della Lituania Centrale (Wilno/Vilnius), proclamata nell'ottobre 1920 dal Gen. Lucjan Żeligowski dopo la rottura dell'Accordo di Suwałki.";
    return {
      ...res,
      o: 'LIT_CEN',
      fac: 'Neutrale',
      name: fid === 'LT011' ? 'Wilno / Vilnius (Repubblica della Lituania Centrale)' : 'Święciany Est (Lituania Centrale)',
      adminEntity: 'Repubblica della Lituania Centrale (LIT_CEN_1920 · Ott 1920)',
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

  // ── 3. SPAZIO EX ZARISTA: NO URSS! GEORGIA INDIPENDENTE! NO TUVA! NO PRIAMUR'E BIANCO! ──
  if (fid === 'SOV_ADM1_RUS_55_TUVA') {
    const note =
      "31 Dicembre 1920 (anti-anacronismo): territorio dell'Uriankhai sotto influenza sovietica/partigiani rossi siberiani — la Repubblica Popolare di Tannu Tuva nascerà solo il 14 agosto 1921!";
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Uriankhai / Tuva (Pre-Repubblica Popolare Ago 1921)',
      adminEntity: 'RSFS Russa — Regione di Uriankhai (Pre-Tannu Tuva Ago 1921)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Alleati',
      name: 'Sakhalin Settentrionale (Occupazione Giapponese · Apr 1920)',
      adminEntity: 'Impero del Giappone — Occupazione di Sakhalin Nord (Pre-Mag 1925)',
    };
  }
  if (fid === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI') {
    const note =
      "31 Dicembre 1920: Vladivostok e il Primor'e meridionale restano sotto occupazione militare giapponese (il golpe bianco dei fratelli Merkulov avverrà solo nel maggio 1921!).";
    return {
      ...res,
      o: 'JAP',
      fac: 'Alleati',
      name: "Vladivostok / Primor'e (Occupazione Giapponese · Pre-Merkulov)",
      adminEntity: "Impero del Giappone — Occupazione Militare di Vladivostok / Primor'e (Co-flag FER_1920)",
      note,
      historicalContext: note,
    };
  }
  if (FER_1920_FIDS.has(fid)) {
    const isKhab = fid === 'SOV_ADM1_RUS_74_KHABAROVSK_KRAI';
    const note = isKhab
      ? "31 Dicembre 1920: Chabarovsk evacuata dal Giappone nell'autunno 1920 e passata alla Repubblica dell'Estremo Oriente (FER)."
      : "31 Dicembre 1920: Repubblica dell'Estremo Oriente (FER, 6 apr 1920, capitale Čita), Stato cuscinetto filo-sovietico separato dalla RSFS Russa.";
    return {
      ...res,
      o: 'FER',
      fac: 'Comintern',
      adminEntity: "Repubblica dell'Estremo Oriente — FER (Čita · FER_1920)",
      note,
      historicalContext: note,
    };
  }
  if (BUKHARA_1920_FIDS.has(fid)) {
    return {
      ...res,
      o: 'BUKHARA',
      fac: 'Comintern',
      adminEntity: 'Repubblica Sovietica Popolare di Bukhara (BPSR · 8 Ott 1920)',
    };
  }
  if (KHOREZM_1920_FIDS.has(fid)) {
    return {
      ...res,
      o: 'KHOREZM',
      fac: 'Comintern',
      adminEntity: 'Repubblica Sovietica Popolare di Khorezm (KhPSR · 26 Apr 1920)',
    };
  }
  if (
    res.o === 'SOV' &&
    fid !== 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' &&
    fid !== 'SOV_ADM1_UKR_99_SEVASTOPOL' &&
    (fid.startsWith('SOV_ADM1_UKR_') || fid === 'SOV_MASSR_310_TRANSNISTRIA')
  ) {
    return {
      ...res,
      o: 'UKR_SSR',
      fac: 'Comintern',
      adminEntity: 'RSS Ucraina (Separata Pre-URSS · Capitale Charkov · Guerriglia Machno)',
    };
  }
  if (fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' || fid === 'SOV_ADM1_UKR_99_SEVASTOPOL') {
    const note =
      "31 Dicembre 1920: evacuata l'Armata Bianca del Gen. Wrangel (~13–16 nov 1920) dopo la rottura dell'istmo di Perekop; la Crimea torna integralmente alla RSFS Russa (RSSA di Crimea solo ott 1921).";
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa — Crimea Liberata (Evacuazione Wrangel Nov 1920 · RUS_SFSR_1918)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_BLR_103_MINSK' || fid === 'SOV_BYAHOML_BSSR') {
    return {
      ...res,
      o: 'BLR_SSR',
      fac: 'Comintern',
      adminEntity: 'RSS Bielorussa (Ricostituita Estate 1920 · Perimetro Ridotto Minsk)',
    };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    const note =
      fid === 'SOV_ADM1_GEO_111_ADJARA'
        ? "31 Dicembre 1920: Batumi (Agiaria) consegnata dai britannici alla Repubblica Democratica di Georgia nel luglio 1920 — ancora indipendente!"
        : "31 Dicembre 1920 (anti-anacronismo): Repubblica Democratica di Georgia (Noe Zhordania) ANCORA pienamente indipendente (riconosciuta dal Trattato di Mosca 7 mag 1920; sovietizzata solo il 25 feb 1921!).";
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
      "31 Dicembre 1920: RSS d'Armenia (29 nov – 2 dic 1920); nella notte del 2–3 dic il Trattato di Alessandropoli (Gyumri) cede Kars/Ardahan alla Turchia di Ankara.";
    return {
      ...res,
      o: 'ARM_SSR',
      fac: 'Comintern',
      adminEntity: "RSS d'Armenia (29 Nov–2 Dic 1920 · ARM_SSR_1920)",
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    const note = "31 Dicembre 1920: RSS d'Azerbaigian (proclamata il 28 apr 1920 · bandiera AZE_SSR_1920).";
    return {
      ...res,
      o: 'AZE_SSR',
      fac: 'Comintern',
      adminEntity: "RSS d'Azerbaigian (28 Apr 1920 · AZE_SSR_1920)",
      note,
      historicalContext: note,
    };
  }
  if (res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'RSFS Russa (Comunismo di Guerra · NO URSS / NO NEP! · Tambov · RSSA Kirghisa & Carelia · RUS_SFSR_1918)',
    };
  }

  // ── 4. PENISOLA ARABICA: JABAL SHAMMAR (HA'IL) INTATTA, ABHA (SA14) NEJD, HEJAZ & ASIR! ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1920, res);
  }

  // ── 5. CINA 1920 & MONGOLIA ESTERNA (RIoccupata Cina BEIYANG · Assedio di Urga!) ──
  if (fid === 'HIST_XX_MONGOLIA') {
    const note =
      "31 Dicembre 1920 (anti-anacronismo): Mongolia Esterna ancora formalmente sotto occupazione cinese Beiyang (1919–feb 1921); il barone bianco Roman von Ungern-Sternberg sta assediando Urga (cadrà solo nel feb 1921; rivoluzione mongola solo lug 1921!).";
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      name: 'Mongolia Esterna — Urga (Occupazione Cinese · Assedio Ungern-Sternberg)',
      adminEntity: 'Repubblica di Cina (Beiyang) — Mongolia Esterna (Pre-Feb 1921)',
      note,
      historicalContext: note,
    };
  }
  if (KMT_1920_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1920: Sun Yat-sen rientra a Canton a fine novembre 1920 rilanciando il governo di Protezione Costituzionale (bandiera a cinque colori; adozione Cielo Blu e Sole Bianco solo 5 mag 1921).";
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Governo di Canton — Protezione Costituzionale (Sun Yat-sen · 5 Colori pre-Mag 1921)',
      note,
      historicalContext: note,
    };
  }
  if (BEIYANG_FIDS_1920.has(fid)) {
    const isShandong = fid === 'CHN_SHANDONG';
    const note = isShandong
      ? "31 Dicembre 1920: Qingdao e la concessione sullo Shandong restano sotto occupazione giapponese (restituzione alla Cina solo dic 1922)."
      : undefined;
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: isShandong
        ? 'Cina — Shandong (Qingdao Occupata dal Giappone)'
        : 'Repubblica di Cina — Governo Beiyang (Zhili / Fengtian · Post-Zhili–Anhui Lug 1920)',
      ...(note ? { note, historicalContext: note } : {}),
    };
  }
  if (fid === 'CHN_XINJIANG' || fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }

  // ── 6. ALTA SLESIA (PRE-PLEBISCITO!), RUHR & DÜSSELDORF/DUISBURG LIBERE! ──
  if (UPPER_SILESIA_INTERALLIED_1920.has(fid)) {
    const note =
      "31 Dicembre 1920: Alta Slesia ancora sotto amministrazione della Commissione Interalleata in attesa del plebiscito del 20 marzo 1921 (consegna orientale alla Polonia solo giu 1922).";
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Alta Slesia — Commissione Interalleata (Pre-Plebiscito 20 Mar 1921)', note, historicalContext: note };
  }
  if ((fid.startsWith('DEA1') || fid.startsWith('DEA5')) && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — Düsseldorf, Duisburg & Bacino della Ruhr LIBERI (Pre-8 Mar 1921!)',
    };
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
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar (Canc. Constantin Fehrenbach · Post-Putsch di Kapp)' };
  }

  // ── 7. BURGENLAND ANCORA UNGHERESE (TRIANON NON VIGENTE!) & ISOLE ÅLAND CONTESE ──
  if (fid === 'AT111' || fid === 'AT112' || fid === 'AT113') {
    const note =
      "31 Dicembre 1920 (anti-anacronismo): il Trattato del Trianon è stato firmato il 4 giugno 1920 ma NON è ancora entrato in vigore (solo 26 lug 1921) — il Burgenland resta sotto controllo del Regno d'Ungheria fino all'autunno 1921!";
    return {
      ...res,
      o: 'HUN',
      fac: 'Neutrale',
      adminEntity: "Regno d'Ungheria — Burgenland / Ungheria Occidentale (Pre-Trianon 1921!)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HU221') {
    return { ...res, o: 'HUN', fac: 'Neutrale', adminEntity: "Regno d'Ungheria — Sopron / Ödenburg (Regg. Horthy · Fuori SdN!)" };
  }
  if (fid === 'FI200') {
    const note =
      "31 Dicembre 1920: Isole Åland ancora contese tra Finlandia e Svezia (lodo definitivo della SdN a favore della Finlandia solo nel giugno 1921).";
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      adminEntity: 'Isole Åland — Contese tra Finlandia e Svezia (Pre-Lodo SdN Giu 1921)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. FRONTE GRECO-TURCO (10 PROV. GRE!), COSTANTINOPOLI & CILICIA/ANTEP! ──
  if (GREEK_OCCUPIED_ANATOLIA_1920.has(fid)) {
    const isThrace = fid === 'TR211' || fid === 'TR212' || fid === 'TR213';
    const note = isThrace
      ? "31 Dicembre 1920: Tracia Orientale (Edirne, occupata a luglio 1920) sotto controllo del Regno di Grecia (Re Costantino I rientrato il 19 dic)."
      : "31 Dicembre 1920: Anatolia occidentale (Smirne/İzmir, Balıkesir, Bursa, Manisa, Uşak, Aydın) occupata dall'esercito greco dopo l'offensiva estiva 1920 (Afyon/Kütahya/Eskişehir restano ANCORA TUR!).";
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: isThrace
        ? 'Regno di Grecia — Tracia Orientale (GRE_1863)'
        : 'Regno di Grecia — Anatolia Occidentale (Pre-Offensiva 1921 · GRE_1863)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TR100' && res.o === 'TUR') {
    const note =
      "31 Dicembre 1920: Costantinopoli (İstanbul) occupata formalmente dagli Alleati dal 16 marzo 1920; il Sultano Mehmed VI ha firmato Sèvres (10 ago, mai ratificato).";
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Costantinopoli (Occupazione Alleata 16 Mar 1920 · Sultano Mehmed VI)', adminEntity: 'Impero Ottomano (Sultano Mehmed VI) — Occupazione Alleata', note, historicalContext: note };
  }
  if (fid === 'TR222' && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Zona degli Stretti / Dardanelli — Occupazione Alleata (UK / FRA)' };
  }
  if (CILICIA_WAR_1920.has(fid)) {
    const isAntep = fid === 'TRC11';
    const note = isAntep
      ? "31 Dicembre 1920: Assedio di Antep (Aintab) in pieno corso tra nazionalisti turchi e guarnigione francese (la città cadrà solo nel febbraio 1921!)."
      : "31 Dicembre 1920: Guerra Franco-Turca in corso — la Francia ha già sgomberato Maraş (feb) e Urfa (apr), ma presidia ancora Adana, Mersin e Tarsus (pre-Accordo di Ankara ott 1921).";
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: isAntep
        ? 'Guerra Franco-Turca — Assedio di Antep / Aintab (Cade Feb 1921)'
        : 'Guerra Franco-Turca — Cilicia Contesa (Adana / Mersin / Tarsus · FRA)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'TRA22' || fid === 'TRA24' || fid === 'TR905') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'GNA di Ankara — Kars / Ardahan (Trattato di Alessandropoli 2–3 Dic 1920)' };
  }
  if (fid === 'TR631') {
    return { ...res, o: 'F_SYR', fac: 'Alleati', adminEntity: 'Mandato Francese di Siria — Sangiaccato di Alessandretta / Hatay (Amministrazione Francese 1920)' };
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'GNA di Ankara (Mustafa Kemal, 23 Apr 1920 · Afyon/Kütahya/Eskişehir Ancora TUR!)' };
  }

  // ── 9. PERSIA: RSS DI GILAN (RASHT, GIU 1920 – AUTUNNO 1921!) ──
  if (fid === 'IRN_GIL') {
    const note =
      "31 Dicembre 1920: Repubblica Socialista Sovietica di Gilan proclamata a Rasht nel giugno 1920 da Mirza Kuchik Khan con appoggio sovietico (liquidata solo nell'autunno 1921!).";
    return {
      ...res,
      o: 'GILAN',
      fac: 'Comintern',
      name: 'RSS di Gilan (Rasht — Mirza Kuchik Khan)',
      adminEntity: 'Repubblica Socialista Sovietica di Gilan (GILAN_1920)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', adminEntity: 'Impero di Persia (Dinastia Qajar — NO Golpe Reza Khan fino al 21 Feb 1921!)' };
  }

  // ── 10. IRLANDA (GUERRA D'INDIPENDENZA · NO IRLANDA DEL NORD FINO AL 3 MAG 1921!) ──
  if (IRE_WAR_INDEPENDENCE_PREFIXES.some((p) => fid.startsWith(p))) {
    const note =
      "31 Dicembre 1920: Guerra d'Indipendenza irlandese in corso (il Trattato Anglo-Irlandese sarà firmato solo il 6 dicembre 1921!).";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Irlanda (Guerra d'Indipendenza · Dáil Éireann)", note, historicalContext: note };
  }
  if (fid.startsWith('UKN')) {
    const note =
      "31 Dicembre 1920 (anti-anacronismo): il Government of Ireland Act ha ricevuto l'assenso reale il 23 dicembre 1920 ma entrerà in vigore solo il 3 maggio 1921!";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Regno Unito — Ulster / Irlanda (Pre-Attivazione Irlanda del Nord Mag 1921)', note, historicalContext: note };
  }

  // ── 11. EGITTO, MAROCCO (NO RIF!), SOMALIA (FINE DERVICI!), KENYA, LIBIA, ALTRI ──
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', fac: 'Alleati', adminEntity: "Sultanato d'Egitto — Protettorato Britannico (Pre-1922 · EGY_1914)" };
  }
  if (fid === 'ES_RIF') {
    const note =
      "31 Dicembre 1920 (anti-anacronismo): Protettorato Spagnolo in Marocco — la disfatta di Annual (22 lug 1921) e la Repubblica del Rif (18 set 1921) non sono ancora avvenute!";
    return { ...res, o: 'SPR', fac: 'Neutrale', name: 'Marocco Spagnolo — Rif (Pre-Annual 1921)', adminEntity: 'Regno di Spagna — Protettorato del Marocco (Pre-Rif 1921)', note, historicalContext: note };
  }
  if (fid === 'SO_OLTREGIUBA') {
    return { ...res, o: 'UK', fac: 'Alleati', name: 'Oltre Giuba / Jubaland (Colonia del Kenya — UK)', adminEntity: 'Regno Unito — Colonia del Kenya (Istituita Lug 1920)' };
  }
  if (fid.startsWith('DEC0')) {
    return { ...res, o: 'SAAR', fac: 'Neutrale', adminEntity: 'Territorio del Bacino della Saar (Mandato SdN · 28 Lug 1920 · SAAR_1920)' };
  }
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana (Pre-Salomón–Lozano 1922)' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'EL421') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Isole Italiane dell'Egeo (Occupazione Militare)" };
  if (fid.startsWith('IQ')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Mesopotamia Britannica / Governo Provvisorio Arabo (Pre-Re Faysal Ago 1921!)',
    };
  }
  if (fid === 'HB_TRANSJORDAN' || fid.startsWith('JO')) {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Amministrazione Britannica di Transgiordania (Pre-Emirato Abdullah Apr 1921!)' };
  }
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Pre-1923)' };
  if (fid === 'HIST_XX_NEPAL') return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato 1923)' };
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: 'Somalia Italiana (ad est del fiume Giuba)' };
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Somalia Britannica — Stato Dervicio Definitivamente Estinto (Presa di Taleh, Feb 1920)' };
  }
  if (LIBYA_FREE_SENUSSI_1920.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia · Accordo er-Regima Ott 1920)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Senussia)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (FUORI SdN fino a Set 1923)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (AFG_1919)" };
  if (res.o === 'ITA') return { ...res, o: 'ITA', fac: 'Neutrale', adminEntity: "Regno d'Italia (Gov. Giovanni Giolitti · Biennio Rosso · NO PNF!)" };
  if (res.o === 'FRA') return { ...res, o: 'FRA', fac: 'Alleati', adminEntity: 'Terza Repubblica Francese (Millerand / Leygues · Congresso di Tours Dic 1920)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Pre-Annual 1921)' };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali' };
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: 'Regno SCS (Rapallo 12 Nov · Piccola Intesa 14 Ago 1920)' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (Ritiro Italiano Valona 2 Ago · Ammesso SdN 17 Dic 1920)" };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia (Re Costantino I Rientrato 19 Dic 1920 · GRE_1863)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Kristiania · Trattato Svalbard 9 Feb non vigente)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione USA · FUORI SdN)' };

  return res;
}
