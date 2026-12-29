/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1922 (Step 99, nuova prima tappa cronologica assoluta, 100 fasi).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1922Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1922 } from './historySteps';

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

// TUTTE le 44 province cinesi sotto Governo Beiyang (Li Yuanhong / Zhili), Fengtian (Manciuria) e Chen Jiongming (Canton — Sun Yat-sen a Shanghai!)
const BEIYANG_FIDS_1922 = new Set([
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

// Repubblica Sovietica Popolare di Bukhara (BPSR — 8 province fino alla delimitazione dell'ott 1924)
const BUKHARA_1922_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION',
  'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION',
  'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION',
  'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Repubblica Sovietica Popolare di Khorezm (KhPSR — NON ancora KhSSR ott 1923!)
const KHOREZM_1922_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

const LIBYA_FREE_SENUSSI_1922 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Regioni dello Stato Libero d'Irlanda (26 contee, entrato in vigore il 6 dic 1922)
const IRE_FREE_STATE_PREFIXES = ['IE04', 'IE05', 'IE06'];

export function applyDec1922Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. STATO LIBERO DI FIUME (Corpus Separatum + corridoio Preluca–Cantrida, ~28 km²!) ──
  if (fid === 'IT_FIUME') {
    const note =
      "31 Dicembre 1922: lo Stato libero di Fiume (Rapallo 12 nov 1920, ~28 km²: Corpus Separatum + corridoio costiero Preluca–Cantrida) usa il tricolore cremisi-giallo-blu (FIUME_1920; stemma aquila bicipite nera su scudo cremisi). Dopo il colpo di Stato fascista del 3 marzo 1922 che depose Riccardo Zanella (in esilio), il governo provvisorio è retto da Attilio Depoli (pre-Governatorato militare italiano di Gaetano Giardino del 17 set 1923!).";
    return {
      ...res,
      o: 'FIUME',
      fac: 'Neutrale',
      name: 'Stato Libero di Fiume (Gov. Provv. Attilio Depoli)',
      adminEntity: "Stato libero di Fiume / Slobodna Država Rijeka — Gov. Provv. Attilio Depoli (Post-Golpe Mar 1922 · Pre-Giardino Set 1923)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IT_CARNARO_LIBURNIA') {
    const note =
      "31 Dicembre 1922 (anti-anacronismo critico): Abbazia (Opatija), Volosco, Laurana, Mattuglie, Clana, Rupa e le isole di Cherso, Lussino, Unie e Sansego NON fecero mai parte dello Stato libero di Fiume! Assegnate al Regno d'Italia col Trattato di Rapallo (12 nov 1920) nella Provincia dell'Istria (Pola) fino al R.D.L. 22 feb 1924 n. 213.";
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: "Liburnia, Clana, Cherso e Lussino (Provincia dell'Istria — ITA)",
      adminEntity: "Regno d'Italia — Provincia dell'Istria / Pola (Trattato di Rapallo 1920 · Pre-Carnaro Feb 1924)",
      note,
      historicalContext: note,
    };
  }

  // ── 2. CITTÀ DEL VATICANO (Questione Romana aperta — Pre-1929!) ──
  if (fid === 'VAT_HIST') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)',
      adminEntity: "Regno d'Italia (Pre-Patti Lateranensi 1929 — Stato del Vaticano inesistente)",
    };
  }

  // ── 3. TERRITORIO DI MEMEL / KLAIPĖDA (Mandato SdN / Alto Commissario Francese Petisné — Pre-Rivolta Gen 1923!) ──
  if (fid === 'MEMEL_HIST_TERRITORY') {
    const note =
      "31 Dicembre 1922: il Territorio di Memel (Klaipėda) è ancora separato dalla Lituania sotto amministrazione della Società delle Nazioni e della Conferenza degli Ambasciatori, retto dall'Alto Commissario francese Gabriel Jean Petisné (bandiera MEMEL_1920). La rivolta e l'annessione lituana scatteranno solo nel gennaio 1923!";
    return {
      ...res,
      o: 'MEMEL',
      fac: 'Alleati',
      name: 'Territorio di Memel / Klaipėda (Mandato SdN · FRA)',
      adminEntity: 'Territorio di Memel / Klaipėda — Alto Commissario Francese Gabriel Jean Petisné (1920 – Gen 1923 · MEMEL_1920)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. ASIA CENTRALE: BUKHARA (BPSR) & KHOREZM (KhPSR — non ancora KhSSR!) ──
  if (BUKHARA_1922_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1922: Repubblica Sovietica Popolare di Bukhara (BPSR, presidente Fayzulla Khodzhayev), entità alleata esterna all'URSS neonata (30 dic 1922) fino alla delimitazione nazionale dell'ottobre 1924.";
    return {
      ...res,
      o: 'BUKHARA',
      fac: 'Comintern',
      adminEntity: 'Repubblica Sovietica Popolare di Bukhara (BPSR · BUKHARA_1921)',
      note,
      historicalContext: note,
    };
  }
  if (KHOREZM_1922_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1922: Repubblica Sovietica Popolare di Khorezm (KhPSR, NON ancora elevata a RSS KhSSR fino all'ottobre 1923!), entità separata dall'URSS fino alla delimitazione nazionale dell'ottobre 1924.";
    return {
      ...res,
      o: 'KHOREZM',
      fac: 'Comintern',
      adminEntity: 'Repubblica Sovietica Popolare di Khorezm (KhPSR · Pre-KhSSR Ott 1923)',
      note,
      historicalContext: note,
    };
  }

  // ── 5. PENISOLA ARABICA: HEJAZ INTATTO, ASIR INDIPENDENTE, NEJD (UQAYR 2 DIC 1922 & AL-JAWF LUG 1922) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1922, res);
  }

  // ── 6. OLTRE GIUBA / JUBALAND (ANCORA KENYA BRITANNICO!) ──
  if (fid === 'SO_OLTREGIUBA') {
    const note =
      "31 Dicembre 1922 (Jubaland / Oltre Giuba): territorio ad ovest del fiume Giuba pienamente parte della Colonia e Protettorato del Kenya (Regno Unito). Trattato di cessione all'Italia solo nel luglio 1924 (consegna fisica giu 1925).";
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Oltre Giuba / Jubaland (Colonia del Kenya — UK)',
      adminEntity: 'Regno Unito — Colonia e Protettorato del Kenya (Jubaland · Pre-Trattato Lug 1924)',
      note,
      historicalContext: note,
    };
  }

  // ── 7. CINA 1922: TUTTE LE 44 PROV. BEIYANG / WARLORDS (Chen Jiongming a Canton! Sun Yat-sen a Shanghai!) ──
  if (BEIYANG_FIDS_1922.has(fid)) {
    const isCanton = fid === 'CHN_GUANGDONG' || fid === 'CHN_HAINAN';
    const isShandong = fid === 'CHN_SHANDONG';
    const note = isCanton
      ? "31 Dicembre 1922: Canton / Guangdong controllata dal generale Chen Jiongming (dopo la cacciata di Sun Yat-sen del giugno 1922; Sun si trova esule a Shanghai e rientrerà a Canton solo nel febbraio 1923!)."
      : isShandong
        ? "31 Dicembre 1922: il 10 dicembre 1922 il Giappone ha restituito formalmente Qingdao (Kiautschou) e i diritti sullo Shandong alla Repubblica di Cina (Trattato di Washington)."
        : '31 Dicembre 1922: Repubblica di Cina — Governo Beiyang / Cricca Zhili (Pres. Li Yuanhong, post-1ª Guerra Zhili–Fengtian apr–giu 1922; Zhang Zuolin in Manciuria). Bandiera a cinque colori BEIYANG_1912.';
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: isCanton
        ? 'Cina — Guangdong (Chen Jiongming · Sun Yat-sen Esule a Shanghai · Pre-Feb 1923)'
        : isShandong
          ? 'Repubblica di Cina — Shandong (Qingdao Restituita dal Giappone il 10 Dic 1922)'
          : 'Repubblica di Cina — Governo Beiyang / Cricca Zhili (Pres. Li Yuanhong · BEIYANG_1912)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG' || fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }

  // ── 8. SAKHALIN SETTENTRIONALE (ANCORA OCCUPATA DAL GIAPPONE!) & FER ASSORBITA (15 NOV 1922) ──
  if (fid === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
    const note =
      "31 Dicembre 1922: metà settentrionale dell'isola di Sakhalin ancora occupata militarmente dall'Impero del Giappone (anche dopo l'evacuazione di Vladivostok dell'ottobre 1922; ritiro solo nel maggio 1925).";
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      name: 'Sakhalin Settentrionale (Occupazione Giapponese)',
      adminEntity: 'Impero del Giappone — Occupazione Militare di Sakhalin Nord (Pre-Mag 1925)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. SAAR (Mandato SdN), LETICIA (PRU), TERRANOVA (Dominion UK), RIF ──
  if (fid.startsWith('DEC0')) {
    return { ...res, o: 'SAAR', fac: 'Neutrale', adminEntity: 'Territorio del Bacino della Saar (Mandato SdN · SAAR_1920)' };
  }
  if (fid === 'COL_LETICIA') {
    return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana (Pre-Salomón–Lozano)' };
  }
  if (fid === 'CA_NL') {
    return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Interno ancora Conteso)' };
  }
  if (fid === 'ES_RIF') {
    return {
      ...res,
      o: 'RIF',
      fac: 'Neutrale',
      name: 'Repubblica del Rif (Abd el-Krim)',
      adminEntity: 'Repubblica Confederata del Rif (Post-Annual 1921 · RIF_1921)',
    };
  }

  // ── 10. GERMANIA (WEIMAR): RUHR ANCORA LIBERA! (SOLO DEA11 Düsseldorf & DEA12 Duisburg occupate mar 1921!) ──
  if ((fid === 'DEA11' || fid === 'DEA12') && res.o === 'GER') {
    const note =
      '31 Dicembre 1922: Düsseldorf (DEA11) e Duisburg (DEA12) sono occupate da truppe francesi e belghe dal marzo 1921 (sanzioni di Londra), mentre il resto del bacino della Ruhr (Essen, Bochum, Dortmund) è ANCORA LIBERO fino all’11 gennaio 1923!';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — Düsseldorf/Duisburg Occupate (Mar 1921 · Ruhr ANCORA LIBERA!)',
      note,
      historicalContext: note,
    };
  }
  if ((fid.startsWith('DEA1') || fid.startsWith('DEA5')) && res.o === 'GER') {
    const note =
      '31 Dicembre 1922 (guardrail anti-1923): il bacino della Ruhr (Essen, Bochum, Dortmund, Hagen, Oberhausen) è ANCORA SOTTO PIENO CONTROLLO TEDESCO — l’occupazione franco-belga scatterà solo l’11 gennaio 1923!';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — Bacino della Ruhr LIBERO (Pre-Occupazione 11 Gen 1923!)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 1ª Zona Renana Occupata da Regno Unito/Belgio (Colonia)' };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata da Francia/Belgio' };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata dal Regno Unito (BAOR)' };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 3ª Zona Renana Occupata da Francia (Magonza/Palatinato)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar (Canc. Cuno · Rapallo 16 Apr · FUORI SdN · NO Ruhr/Rentenmark/Putsch 1923!)' };
  }

  // ── 11. TURCHIA POST-SULTANATO (1° NOV 1922) & COSTANTINOPOLI / STRETTI ANCORA OCCUPATI! ──
  if (fid === 'TR100' && res.o === 'TUR') {
    const note =
      "31 Dicembre 1922: Costantinopoli (İstanbul) è ancora formalmente sotto occupazione alleata (UK/FRA/ITA, fino a ott 1923) mentre il Sultanato è stato abolito dalla GNA di Ankara il 1° novembre 1922 (fuga di Mehmed VI il 17 nov; Califfato di Abdülmecid II conservato).";
    return { ...res, o: 'TUR', fac: 'Neutrale', name: 'Costantinopoli (Occupazione Alleata · Califfato)', adminEntity: 'GNA di Ankara / Califfato — Costantinopoli Occupata dagli Alleati (fino a Ott 1923)', note, historicalContext: note };
  }
  if (fid === 'TR222' && res.o === 'TUR') {
    const note =
      '31 Dicembre 1922: Zona degli Stretti / Dardanelli (Çanakkale) presidiata dalle forze alleate dopo la Crisi di Çanakkale (set 1922) e l’Armistizio di Mudanya (11 ott 1922).';
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'GNA di Ankara — Zona degli Stretti / Dardanelli Occupata dagli Alleati (Mudanya Ott 1922)', note, historicalContext: note };
  }
  if ((fid === 'TR211' || fid === 'TR212' || fid === 'TR213' || fid === 'TR310') && res.o === 'TUR') {
    const isIzmir = fid === 'TR310';
    const note = isIzmir
      ? '31 Dicembre 1922: Smirne (İzmir) recuperata dalle forze nazionaliste turche il 9 settembre 1922 (fine della Guerra Greco-Turca).'
      : "31 Dicembre 1922: Tracia Orientale restituita all'amministrazione turca (GNA di Ankara) ai sensi dell'Armistizio di Mudanya (11 ott 1922).";
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: isIzmir ? 'Turchia (GNA Ankara) — Smirne Recuperata (9 Set 1922)' : 'Turchia (GNA Ankara) — Tracia Orientale (Armistizio di Mudanya 11 Ott 1922)', note, historicalContext: note };
  }
  if (fid.startsWith('TR') && res.o === 'TUR') {
    return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Turchia — Grande Assemblea Nazionale di Ankara (Fine Sultanato 1° Nov · NO Repubblica / NO Losanna 1923!)' };
  }

  // ── 12. IRLANDA: STATO LIBERO (6 DIC 1922, 26 contee) & IRLANDA DEL NORD (opt-out 7 DIC) ──
  if (IRE_FREE_STATE_PREFIXES.some((p) => fid.startsWith(p))) {
    const note =
      "31 Dicembre 1922: lo Stato Libero d'Irlanda è entrato in vigore il 6 dicembre 1922 (tricolore verde-bianco-arancione); la Guerra Civile Irlandese tra pro-trattato e anti-trattato IRA è in corso (fine mag 1923). FUORI dalla Società delle Nazioni fino al 10 set 1923!";
    return { ...res, o: 'IRE', fac: 'Alleati', adminEntity: "Stato Libero d'Irlanda (6 Dic 1922 · Guerra Civile in Corso · FUORI SdN!)", note, historicalContext: note };
  }
  if (fid.startsWith('UKN')) {
    const note =
      "31 Dicembre 1922: Irlanda del Nord (6 contee dell'Ulster) ha esercitato l'opt-out dallo Stato Libero d'Irlanda il 7 dicembre 1922 restando parte del Regno Unito.";
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno Unito — Irlanda del Nord (Opt-out 7 Dic 1922 · Pre-Bandiera NI 1924)", note, historicalContext: note };
  }

  // ── 13. URSS NEONATA (30 DIC 1922): 4 SSR, NO BANDIERA FEDERALE, LENIN VIVO, FER ASSORBITA (15 NOV) ──
  if (res.o === 'SOV') {
    if (fid === 'SOV_ADM1_BLR_100_GOMEL' || fid === 'SOV_ADM1_BLR_101_VITEBSK' || fid === 'SOV_ADM1_BLR_102_MOGILEV') {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: "URSS (30 Dic 1922) — RSFS Russa (Pre-1° Allargamento RSS Bielorussa Mar 1924 · RUS_SFSR_1918)" };
    }
    if (fid === 'SOV_ADM1_BLR_103_MINSK' || fid === 'SOV_BYAHOML_BSSR') {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSS Bielorussa (4 SSR Costituenti · Perimetro Ridotto Minsk)' };
    }
    if (fid === 'SOV_MASSR_310_TRANSNISTRIA') {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSS Ucraina / Podolia-Odessa (Pre-RSSA Moldava Ott 1924)' };
    }
    if (fid.startsWith('SOV_ADM1_UZB_') || fid.startsWith('SOV_ADM1_TKM_') || fid.startsWith('SOV_ADM1_TJK_') || fid.startsWith('SOV_ADM1_KGZ_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSFS Russa / RSSA del Turkestan (Pre-Delimitazione Ott 1924)' };
    }
    if (fid.startsWith('SOV_ADM1_KAZ_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSFS Russa / RSSA Kirghisa (Kazakistan)' };
    }
    if (fid.startsWith('SOV_ADM1_UKR_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSS Ucraina (4 SSR Costituenti · Charkov · UKR_SSR_1919)' };
    }
    if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSFS Transcaucasica (13 Dic 1922 · 4 SSR Costituenti · TSFSR_1922)' };
    }
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS (30 Dic 1922) — RSFS Russa (NO Bandiera Federale · Lenin Vivo · Pietrogrado · FER Assorbita 15 Nov)' };
  }

  // ── 14. DODECANESO (ITA), MOSUL (Contesa), RHODESIA MERIDIONALE (BSAC), NEPAL ──
  if (fid === 'EL421') {
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Isole Italiane dell’Egeo (Occupazione Militare — Cessione de jure Ago 1924)' };
  }
  if (fid === 'IQNI') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno d'Iraq — Vilayet di Mosul (Mandato UK · Conteso dalla Turchia)" };
  }
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Rhodesia Meridionale (BSAC · Referendum 27 Ott 1922 Contro Unione SAF · Pre-Self-Gov Ott 1923)' };
  }
  if (fid === 'HIST_XX_NEPAL') {
    return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Pre-Trattato Anglo-Nepalese 21 Dic 1923)' };
  }

  // ── 15. AFRICA / MEDIO ORIENTE: SOMALIA, LIBIA (VOLPI 1922), ETIOPIA, EGITTO, YEMEN, PERSIA, AFG, SPAGNA ──
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    return { ...res, o: 'ITA', adminEntity: 'Somalia Italiana (ad est del fiume Giuba · Oltre Giuba ancora Kenya UK)' };
  }
  if (fid === 'LYMI') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      adminEntity: "Libia Italiana — Tripolitania (Riconquista Costiera Volpi 1922: Azizia, Misurata Marina, Nalut, Gharyan)",
    };
  }
  if (LIBYA_FREE_SENUSSI_1922.has(fid)) {
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Resistenza Senussita)',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Reggenza Zewditu / Ras Tafari · FUORI SdN fino a Set 1923!)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen (YEM_1923)' };
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', adminEntity: "Regno d'Egitto (Indip. Nominale 28 Feb 1922 · 4 Punti Riservati · Bandiera Rossa EGY_1914 · Giarabub Egitto)" };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') return { ...res, o: 'IRN', adminEntity: 'Persia Qajar (Ahmad Shah · Reza Khan Min. Guerra)' };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (AFG_1921)" };
  if (fid === 'HR_HIST_PRIMORJE' && res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: 'Regno SCS (Sušak — Confine pre-Trattato di Roma 1924)' };
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: "Regno dei Serbi, Croati e Sloveni (33 Oblast')" };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali (Alfonso XIII · NO Primo de Rivera!)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Governo Liberale · Alfonso XIII · SPR_1785 — NO Primo de Rivera 1923!)' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (Ahmet Zogu PM Dic 1922 · ALB_1920)" };
  if (fid.startsWith('IT') && res.o === 'ITA') return { ...res, o: 'ITA', adminEntity: "Regno d'Italia (Marcia su Roma 28–31 Ott 1922 · Mussolini PM — NO MVSN/Acerbo/Corfù!)" };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia (Re Giorgio II · Rivoluzione 11 Set / Processo dei Sei · GRE_1863)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Capitale ancora Kristiania · Pre-Svalbard 1925)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Piano Hughes–Peynado · Marines USA ancora Presenti · FUORI SdN!)' };
  if (res.o === 'MEX') return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Pres. Álvaro Obregón — NO Rivolta de la Huerta Dic 1923!)' };

  return res;
}
