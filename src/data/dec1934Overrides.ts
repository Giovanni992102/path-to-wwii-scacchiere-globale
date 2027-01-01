/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1934 (Step 87, prima tappa cronologica assoluta).
 *
 * Architettura anti-leak:
 * - applyDec1934Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1934.
 * - ZERO regole post-1934 (1935–1999) possono mai scattare su step === 87.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1934 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const RHINELAND_PREFIXES = ['DEA', 'DEB', 'DE71', 'DE72'];

const SPANISH_COLONIES = new Set([
  'ES_RIF', 'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

const MANCHUKUO_FIDS = new Set([
  'CHN_MANCHUKUO_XINGAN_NORTH', 'CHN_MAN_HSINGAN_EAST', 'CHN_MAN_HSINGAN_WEST',
  'CHN_MANCHUKUO_XINGAN_SOUTH', 'CHN_MAN_HEIHO', 'CHN_MAN_LUNGKIANG',
  'CHN_MAN_SZANKIANG', 'CHN_HEILONGJIANG', 'CHN_JILIN', 'CHN_MAN_CHIENTAO',
  'CHN_LIAONING', 'CHN_MAN_ANTUNG', 'CHN_MAN_CHINCHOW', 'CHN_MAN_JEHOL',
]);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1934Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. EUROPA: SAAR MANDATO SdN, RENANIA SMIL., AUSTRIA, SPAGNA, GRECIA 2ª REP., URSS ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1934: il Territorio del Bacino della Saar resta amministrato dalla Società delle Nazioni (Commissione di Governo · Geoffrey Knox) con tricolore orizzontale blu–bianco–nero. Anti-anacronismo: plebiscito il 13 gennaio 1935 e rientro nel Reich tedesco solo il 1° marzo 1935.';
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · Pre-Plebiscito 13 Gen 1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar (Geoffrey Knox)',
      note,
      historicalContext: note,
    };
  }
  if (RHINELAND_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1934 (anti-anacronismo): la Renania resta Zona Smilitarizzata (Versailles/Locarno; rimilitarizzazione il 7 marzo 1936). Doppia bandiera co-ufficiale del Reich (imperiale nero–bianco–rosso + svastica).`,
    };
  }
  if (fid.startsWith('AT')) {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Stato Federale d'Austria (Ständestaat 1° Mag 1934 · Canc. Kurt Schuschnigg)",
      note: "1° Maggio 1934: dopo i Februarkämpfe (12–16 feb) viene promulgata la Costituzione corporativa austrofascista. Il 25 luglio fallisce il Putsch nazista ma Dollfuss viene assassinato; subentra Schuschnigg mentre l'Italia mobilita truppe al Brennero (Protocolli di Roma, 17 mar 1934).",
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Patto Balcanico 9 Feb 1934 · Bandiera Senza Corona)',
      note: '31 Dicembre 1934 (anti-anacronismo): la Grecia è ancora una Repubblica (bandiera priva di corona reale; restaurazione monarchica di Re Giorgio II solo il 25 novembre 1935). Firmataria del Patto Balcanico (9 feb 1934).',
    };
  }
  if (fid === 'ES120') {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (Bienio Negro — Repressione Rivoluzione delle Asturie, Ott 1934)',
      note: "Ottobre 1934: l'ingresso della destra (CEDA) nel governo innesca lo sciopero insurrezionale nelle Asturie, represso duramente dall'esercito (tra i comandanti il gen. Francisco Franco). Tricolore repubblicano invariato.",
    };
  }
  if (fid.startsWith('ES51')) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (Catalogna — Repressione Moto del 6 Ott 1934)',
      note: "6 Ottobre 1934: fallita proclamazione dello Stato Catalano a Barcellona durante la crisi delle Asturie; autonomia sospesa dal governo di Madrid. Anti-anacronismo: nessuna guerra civile fino al luglio 1936.",
    };
  }
  if (fid.startsWith('ES') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (Bienio Negro · Pres. Alcalá-Zamora / P.M. Lerroux)',
      note: '31 Dicembre 1934 (anti-anacronismo): Spagna e colonie integralmente sotto la Seconda Repubblica (tricolore rosso–giallo–viola; nessuna Guerra Civile fino al luglio 1936).',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    const note =
      "7 Maggio 1934: istituita nell'Estremo Oriente sovietico l'Oblast' Autonoma Ebraica con capoluogo Birobidžan (interno RSFSR).";
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Oblast' Autonoma Ebraica (Birobidžan — Istituita 7 Maggio 1934)",
      adminEntity: "URSS — RSFS Russa / Oblast' Autonoma Ebraica (7 Mag 1934)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_UKR_98_KYIV' || fid === 'SOV_ADM1_UKR_82_KYIV_OBLAST' || fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Trasferita da Charkov a Kiev, 24 Giu 1934)',
      note: "24 Giugno 1934: la capitale della Repubblica Socialista Sovietica Ucraina viene ufficialmente trasferita da Charkov a Kiev. L'URSS entra nella SdN il 18 settembre 1934 (assetto a 7 SSR).",
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (Assetto a 7 SSR · Ingresso SdN 18 Set 1934)',
      note: '31 Dicembre 1934 (anti-anacronismo): Armenia, Azerbaigian e Georgia formano ancora la RSFS Transcaucasica unificata (scioglimento solo il 5 dicembre 1936).',
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid.startsWith('SOV_ADM1_KGZ_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Interna alla RSFS Russa (Assetto a 7 SSR · Pre-Dic 1936)',
      note: '31 Dicembre 1934 (anti-anacronismo): Kazakistan e Kirghizistan restano ancora Repubbliche Autonome (RSSA) interne alla RSFSR.',
    };
  }
  if (fid === 'TR100' || fid === 'TR222' || fid.startsWith('TR21')) {
    return {
      ...res,
      o: 'TUR',
      note: '31 Dicembre 1934: Turchia firmataria del Patto Balcanico (9 feb 1934). Gli Stretti restano regolati dal regime smilitarizzato di Losanna (Montreux solo nel lug 1936).',
    };
  }

  // ── 2. CORNO D'AFRICA, LIBIA & MEDIO ORIENTE (WALWAL, TA'IF, PERSIA) ──
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const isWalwal = fid === 'ETSO' || fid === 'ETSO_SOUTH_IT' || fid === 'ETOR_EAST_OGADEN';
    const note = isWalwal
      ? "5 Dicembre 1934 (Incidente di Walwal / Ual-Ual): scontro armato ai pozzi contesi dell'Ogaden tra presidio italiano della Somalia Italiana e scorta etiope. Scoppia una grave crisi diplomatica, ma al 31 dicembre 1934 NON vi è ancora invasione né guerra aperta (l'offensiva italiana inizia il 3 ottobre 1935)."
      : "31 Dicembre 1934: l'Impero d'Etiopia (Haile Selassie I, capitale Addis Abeba) controlla integralmente il proprio territorio sovrano. Nessuna invasione italiana ancora in corso (3 ottobre 1935).";
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      name:
        fid === 'ETTI_NORTH_IT'
          ? 'Tigrai Settentrionale (Adwa / Adigrat / Aksum / Makallé — Impero d’Etiopia)'
          : fid === 'ETSO_SOUTH_IT'
          ? 'Basso Ogaden — Zona di Crisi di Walwal (5 Dic 1934 · Impero d’Etiopia)'
          : res.name,
      adminEntity: "Impero d'Etiopia — Sovranità Imperiale (Haile Selassie I · Addis Abeba)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return {
      ...res,
      o: 'AUSSA',
      note: "31 Dicembre 1934: il Sultanato dell’Aussa conserva autonomia locale nella Dancalia (incorporato nell'AOI solo nel giugno 1936).",
    };
  }
  if (fid.startsWith('LY')) {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania e Cirenaica Italiane (R.D.L. n. 2012 del 3 Dic 1934 · In Vigore 1° Gen 1935)',
      note: "3 Dicembre 1934: emanato il R.D.L. n. 2012 che unifica Tripolitania e Cirenaica (più Fezzan) nella colonia della Libia Italiana. Anti-anacronismo: il decreto entra formalmente in vigore il 1° gennaio 1935 (il giorno successivo); nessun Patto Laval–Mussolini né cessione di Aouzou.",
    };
  }
  if (fid === 'TD_AOUZOU' || fid.startsWith('AEF_') || fid.startsWith('TD_')) {
    return {
      ...res,
      o: 'F_AEF',
      note: '31 Dicembre 1934: il Ciad e la Striscia di Aouzou restano pienamente francesi (nessun accordo Laval–Mussolini fino al 7 gen 1935, poi mai ratificato).',
    };
  }
  if (fid === 'HIST_XX_FRENCH_SOMALILAND') {
    return {
      ...res,
      o: 'F_COL',
      note: '31 Dicembre 1934: la Somalia Francese (Gibuti) conserva integralmente Doumeira.',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi — Ridenominazione in Iran il 21 Mar 1935)',
      note: '31 Dicembre 1934 (anti-anacronismo): lo Stato conserva ancora il nome internazionale «Persia» fino al Nowruz del 21 marzo 1935 (bandiera verde–bianco–rosso con Leone e Sole dorati).',
    };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1934, res);
  }
  if (fid === 'HIST_XX_SAUDI_ARABIA' || fid === 'HIST_XX_SAUDI_ARABIA_NORTHERN_BORDERS_AL_JAWF') {
    return {
      ...res,
      o: 'SAU',
      adminEntity: "Regno dell'Arabia Saudita (Trattato di Ta'if, 20 Mag 1934 — Asir, Jizan & Najran)",
      note: "20 Maggio 1934: il Trattato di Ta'if chiude la guerra saudita-yemenita; Ibn Saud evacua Al-Hudayda ma consolida l'amministrazione saudita sulle regioni contese di Asir, Jizan e Najran (regime ventennale rinnovabile).",
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: "Regno Mutawakkilita dello Yemen (Imam Yahya — Trattato di Ta'if 20 Mag 1934)",
      note: fid === 'YEHU'
        ? "20 Maggio 1934: in base al Trattato di Ta'if le truppe saudite evacuano il porto di Al-Hudayda restituendolo all'Imam Yahya."
        : "31 Dicembre 1934: dopo il Trattato di Ta'if (20 mag), lo Yemen conserva la Tihama meridionale e gli altipiani di Sana'a.",
    };
  }

  // ── 3. ASIA: CINA (FUJIAN, RUIJIN, GUIZHOU, XINJIANG, HEBEI), MANCIUKUÒ, RAJ, FILIPPINE ──
  if (fid === 'CHN_EAST_HEBEI') {
    const note =
      "31 Dicembre 1934 (anti-anacronismo): l'Hebei Orientale fa ancora parte della Repubblica di Cina entro la zona smilitarizzata della Tregua di Tanggu (maggio 1933). Il Consiglio Autonomo Anticomunista dell'Hebei Orientale nascerà solo il 25 novembre 1935.";
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Hebei Orientale — Zona Smilitarizzata di Tanggu (ROC · Pre-Consiglio Nov 1935)',
      adminEntity: 'Repubblica di Cina — Zona Smilitarizzata di Tanggu (Maggio 1933)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_GUIZHOU') {
    const note =
      "31 Dicembre 1934 (Lunga Marcia): dopo aver evacuato lo Jiangxi nell'ottobre 1934 e perso Ruijin (10 nov), l'Armata Rossa del PCC ha attraversato il fiume Xiang ed è penetrata nel Guizhou orientale e settentrionale avanzando verso il fiume Wu e Zunyi. Anti-anacronismo: la Conferenza di Zunyi avviene solo a metà gennaio 1935 e l'arrivo nello Shaanxi nell'ottobre 1935.";
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Guizhou Orientale/Settentrionale — Lunga Marcia verso Zunyi (31 Dic 1934)',
      adminEntity: 'Repubblica Sovietica Cinese in Marcia (PCC — Pre-Conferenza di Zunyi Gen 1935)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_JIANGXI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Jiangxi (Riconquista KMT di Ruijin, 10 Nov 1934)',
      adminEntity: 'Repubblica di Cina — Quinta Campagna di Accerchiamento (KMT)',
      note: "10 Novembre 1934: la capitale sovietica di Ruijin cade al KMT dopo l'evacuazione comunista dell'ottobre 1934 (avvio della Lunga Marcia).",
    };
  }
  if (fid === 'CHN_FUJIAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Fujian (Reintegrato da Nanchino — Crollo Gov. Popolare, Gen 1934)',
      adminEntity: 'Repubblica di Cina — Fujian (Riconquista KMT Gen 1934)',
      note: 'Gennaio 1934: le truppe nazionaliste abbattono il breve Governo Popolare separatista del Fujian (Fuzhou e Zhangzhou), rimuovendo la bandiera rosso–blu con stella gialla e ripristinando il vessillo KMT.',
    };
  }
  if (fid === 'CHN_SHAANXI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Shaanxi (Repubblica di Cina — Pre-Arrivo Lunga Marcia Ott 1935)',
      adminEntity: 'Repubblica di Cina — Provincia dello Shaanxi',
      note: "31 Dicembre 1934 (anti-anacronismo): la Prima Armata del PCC è ancora nel Guizhou; arriverà nello Shaanxi settentrionale (Wuqi/Wayaobao) solo nell'ottobre 1935.",
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      name: fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR' ? 'Xinjiang Meridionale / Kashgar (Post-Crollo 1ª Rep. ETR, Feb 1934)' : 'Xinjiang — Sheng Shicai (Supporto Sovietico, 1934)',
      adminEntity: 'Provincia Autonoma del Xinjiang (Gov. Sheng Shicai · Supporto URSS)',
      note: "Febbraio 1934: la 36ª Divisione Hui (Ma Zhongying) abbatte la breve Prima Repubblica del Turkestan Orientale a Kashgar (nata nel nov 1933). Con intervento militare e aereo segreto dell'URSS, Sheng Shicai consolida quasi tutto lo Xinjiang entro l'estate 1934 (residui Hui presso Hotan).",
    };
  }
  if (
    fid === 'CHN_INNER_MONGOLIA' || fid === 'CHN_INNER_MONGOLIA_WEST' ||
    fid === 'CHN_MEJ_CHAHAR_SOUTH' || fid === 'CHN_MEJ_SHANXI_NORTH' ||
    fid === 'CHN_BEIJING' || fid === 'CHN_HEBEI' || fid === 'CHN_TIANJIN'
  ) {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: '31 Dicembre 1934 (anti-anacronismo): nessun Consiglio Autonomo dell’Hebei Orientale (nov 1935) né Mengjiang (1936–1937); vige ancora la Tregua di Tanggu (mag 1933).',
    };
  }
  if (MANCHUKUO_FIDS.has(fid)) {
    return {
      ...res,
      o: 'MAN',
      note: `${res.note ? res.note + ' ' : ''}1° Marzo 1934: Puyi è incoronato Imperatore con nome d'era Kangde (Impero del Grande Manciukuò, non riconosciuto dalla SdN). Anti-anacronismo: la vendita sovietica della Ferrovia Orientale Cinese (CER) avverrà solo il 23 marzo 1935.`,
    };
  }
  if (fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano (Pre-Government of India Act Ago 1935)',
      note: '31 Dicembre 1934 (anti-anacronismo): Sind, Orissa, Birmania e Aden fanno ancora integralmente parte del British Raj (Government of India Act firmato solo il 2 agosto 1935).',
    };
  }
  if (fid.startsWith('PH')) {
    const note =
      '24 Marzo 1934: il presidente USA F.D. Roosevelt firma il Tydings–McDuffie Act che prepara la transizione decennale verso l’indipendenza filippina (1946). Anti-anacronismo: al 31 dicembre 1934 le Filippine restano territorio dipendente USA (il Commonwealth entra in vigore il 15 novembre 1935).';
    return {
      ...res,
      o: 'USA',
      fac: 'Neutrale',
      adminEntity: 'Isole Filippine — Governo Insulare USA (Tydings–McDuffie Act 24 Mar 1934)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. AMERICHE: TERRANOVA, HAITI, CUBA, LETICIA, CHACO BOREAL ATTIVO ──
  if (fid === 'CA_NL') {
    const note =
      '16 Febbraio 1934: in seguito al dissesto finanziario della Grande Depressione, viene sospeso il governo parlamentare responsabile del Dominion di Terranova e subentra una Commission of Government nominata direttamente da Londra (fino all’ingresso nel Canada nel 1949).';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Dominion di Terranova — Commission of Government (16 Feb 1934)',
      adminEntity: 'Regno Unito — Commission of Government (Terranova & Labrador)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti — Fine Occupazione Militare USA (15 Ago 1934)',
      note: '15 Agosto 1934: gli Stati Uniti completano il ritiro delle truppe d’occupazione (presenti dal 1915); resta solo una supervisione fiscale residua sulle dogane fino al 1941.',
    };
  }
  if (fid === 'HIST_XX_COLOMBIA' || fid === 'COL_LETICIA') {
    return {
      ...res,
      o: 'COL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Colombia — Restituzione di Leticia (19 Giu 1934)',
      note: '19 Giugno 1934: in attuazione del Protocollo di Rio de Janeiro (24 maggio 1934), cessa il mandato temporaneo della SdN e il Trapezio di Leticia torna definitivamente alla sovranità colombiana.',
    };
  }
  if (fid.startsWith('CU')) {
    return {
      ...res,
      o: 'CUB',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cuba — Abrogazione Emendamento Platt (29 Mag 1934)',
      note: "29 Maggio 1934: nuovo trattato USA–Cuba che abroga l'Emendamento Platt (1903), pur confermando l'affitto a tempo indeterminato della base navale statunitense di Guantánamo Bay.",
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay — Offensiva Attiva nel Chaco Boreal (Dic 1934)',
      note: 'Novembre–Dicembre 1934: il Paraguay conquista Ballivián, El Carmen e Yrendagüé/Picuiba spingendosi verso le pendici andine e Villa Montes. Anti-anacronismo: conflitto pienamente attivo (cessate il fuoco solo il 12–14 giugno 1935).',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia — Corralito de Villamontes (27 Nov 1934 · Guerra Attiva)',
      note: '27 Novembre 1934: durante la ritirata nel Chaco, i vertici militari depongono Daniel Salamanca (Corralito de Villamontes); subentra José Luis Tejada Sorzano. La guerra contro il Paraguay resta pienamente attiva.',
    };
  }

  return res;
}
