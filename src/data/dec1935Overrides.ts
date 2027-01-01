/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1935 (Step 86, prima tappa cronologica assoluta).
 *
 * Architettura anti-leak:
 * - applyDec1935Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1935.
 * - ZERO regole post-1935 (1936–1999) possono mai scattare su step === 86.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETSO', 'ETHA', 'ETAA', 'ETAM', 'ETOR', 'ETBG', 'ETSN', 'ETGA', 'ETAF',
]);

const RHINELAND_PREFIXES = ['DEA', 'DEB', 'DE71', 'DE72', 'DEC'];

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

export function applyDec1935Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. CORNO D'AFRICA — GUERRA D'ETIOPIA (3 Ott – 31 Dic 1935) ──
  if (fid === 'ETTI_NORTH_IT') {
    const note =
      '31 Dicembre 1935 (Fronte Nord · Pietro Badoglio): dopo l’invasione italiana del 3 ottobre, l’Italia occupa Adwa e Adigrat (5–6 ott), Aksum (15 ott) e Makallé (8 nov). A metà dicembre la controffensiva etiope di Natale (passo Dembeguina) arresta l’avanzata nel Tembien/Shire. Anti-anacronismo: nessuna 1ª Battaglia del Tembien (gen 1936), caduta di Addis Abeba (5 mag 1936) né AOI (1° giu 1936).';
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Tigrai Settentrionale (Adwa / Adigrat / Aksum / Makallé — Occupazione Italiana)',
      adminEntity: "Regno d'Italia — Corpo di Spedizione dell'Africa Orientale (Gen. Pietro Badoglio)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'ETSO_SOUTH_IT') {
    const note =
      "31 Dicembre 1935 (Fronte Sud · Rodolfo Graziani): avanzata italiana nelle fasce desertiche dell’Ogaden meridionale con la presa di Gorrahai (inizio novembre 1935) e ricognizioni verso Gabredarre. Harar, Jijiga e Neghelli restano ancora saldamente etiopi (Neghelli cade solo il 20 gennaio 1936).";
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Basso Ogaden (Gorrahai — Avanzata Italiana)',
      adminEntity: "Regno d'Italia — Fronte Somalo (Gen. Rodolfo Graziani)",
      note,
      historicalContext: note,
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1935: l’Impero d’Etiopia (Haile Selassie I, capitale Addis Abeba) conserva circa l’85–90% del proprio territorio e respinge reparti italiani nella controffensiva di Natale nel Tembien e nello Shire. Anti-anacronismo: Addis Abeba non cade prima del 5 maggio 1936 e non esiste ancora l’AOI.";
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia — Sovranità Imperiale (Haile Selassie I · Addis Abeba)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return {
      ...res,
      o: 'AUSSA',
      note: "31 Dicembre 1935: il Sultanato dell’Aussa conserva autonomia locale nella Dancalia (incorporato nell’AOI solo nel giugno 1936).",
    };
  }

  // Libia Italiana unificata (1934/35), Aouzou & Doumeira restano alla Francia (Patto Laval–Mussolini 7 gen 1935 mai ratificato!)
  if (fid.startsWith('LY')) {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Colonia della Libia Italiana (Unificata nel 1934/1935 · Gov. Italo Balbo)',
      note: '31 Dicembre 1935: la Libia è unificata come singola colonia. L’Accordo franco-italiano Laval–Mussolini del 7 gennaio 1935 non è mai stato ratificato: nessuna cessione territoriale della Striscia di Aouzou dal Ciad.',
    };
  }
  if (fid === 'TD_AOUZOU' || fid.startsWith('AEF_') || fid.startsWith('TD_')) {
    return {
      ...res,
      o: 'F_AEF',
      note: '31 Dicembre 1935: il Ciad e la Striscia di Aouzou restano pienamente amministrati dall’Africa Equatoriale Francese (l’Accordo Laval–Mussolini del 7 gen 1935 non venne mai ratificato).',
    };
  }
  if (fid === 'HIST_XX_FRENCH_SOMALILAND') {
    return {
      ...res,
      o: 'F_COL',
      note: '31 Dicembre 1935: la Somalia Francese (Gibuti) conserva integralmente Doumeira; il Patto Laval–Mussolini del 7 gennaio 1935 non è stato ratificato.',
    };
  }

  // ── 2. EUROPA E MEDIO ORIENTE ──
  if (fid.startsWith('DEC0')) {
    const note =
      '1° Marzo 1935: dopo il plebiscito supervisionato dalla SdN del 13 gennaio 1935 (~90,7% favorevoli), cessa il mandato quindicennale del 1920 e il Saarland rientra formalmente nel Reich tedesco (bandiera unica con svastica 3:5 dal 15 set 1935).';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Saarland — Reintegrata nel Reich Tedesco (1° Mar 1935)',
      adminEntity: 'Reich Tedesco — Saarland (Fine Mandato SdN 1° Mar 1935)',
      note,
      historicalContext: note,
    };
  }
  if (RHINELAND_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1935 (anti-anacronismo): la Renania resta Zona Smilitarizzata ai sensi dei Trattati di Versailles e Locarno (rimilitarizzazione solo il 7 marzo 1936).`,
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (Assetto a 7 SSR · Pre-Costituzione 5 Dic 1936)',
      note: '31 Dicembre 1935 (anti-anacronismo): Armenia, Azerbaigian e Georgia formano ancora la RSFS Transcaucasica unificata nell’URSS a 7 repubbliche (scioglimento solo il 5 dicembre 1936).',
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid.startsWith('SOV_ADM1_KGZ_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Interna alla RSFS Russa (Assetto a 7 SSR · Pre-Dic 1936)',
      note: '31 Dicembre 1935 (anti-anacronismo): Kazakistan e Kirghizistan restano ancora Repubbliche Autonome (RSSA) interne alla RSFSR; promozione a SSR solo il 5 dicembre 1936.',
    };
  }
  if (fid === 'TR100' || fid === 'TR222' || fid.startsWith('TR21')) {
    return {
      ...res,
      o: 'TUR',
      note: '31 Dicembre 1935 (anti-anacronismo): gli Stretti Turchi restano regolati dal regime smilitarizzato di Losanna (Convenzione di Montreux solo il 20 luglio 1936).',
    };
  }
  if (fid.startsWith('ES') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (Bienio Negro · Manuel Portela Valladares)',
      note: '31 Dicembre 1935 (anti-anacronismo): la Spagna e le sue colonie restano integralmente sotto la Seconda Repubblica (tricolore rosso–giallo–viola; elezioni nel feb 1936, Guerra Civile solo nel lug 1936).',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: "Impero dell'Iran (ex Persia — Ridenominazione Ufficiale 21 Marzo 1935)",
      note: '21 Marzo 1935 (Nowruz): su richiesta ufficiale dello Scià Reza Pahlavi il nome internazionale dello Stato passa da Persia a Iran (bandiera invariata verde–bianco–rosso con Leone e Sole).',
    };
  }
  if (fid.startsWith('EG')) {
    return {
      ...res,
      o: 'EGY',
      adminEntity: "Regno d'Egitto (Re Fu'ad I — Costituzione 1923 Ripristinata 12 Dic 1935)",
      note: "31 Dicembre 1935: dopo proteste studentesche antibritanniche viene ripristinata la Costituzione del 1923 (12 dic). Anti-anacronismo: Re Fu'ad I è ancora vivo (muore il 28 apr 1936) e il Trattato Anglo-Egiziano è firmato solo il 26 ago 1936.",
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Regno di Grecia (Restaurato il 25 Nov 1935 · Re Giorgio II)',
      note: '25 Novembre 1935: dopo il golpe di Kondylis (10 ott) e il plebiscito del 3 novembre, Re Giorgio II rientra ad Atene restaurando la monarchia (corona reale sulla bandiera di Stato; regime Metaxas solo il 4 agosto 1936).',
    };
  }

  // ── 3. ASIA (Hebei Orientale, Hebei–Chahar, Lunga Marcia, CER, India Act 1935, Filippine) ──
  if (fid === 'CHN_EAST_HEBEI') {
    const note =
      "25 Novembre 1935: nasce a Tongzhou il Consiglio Autonomo Anticomunista dell'Hebei Orientale (Yin Rugeng), esteso su ~22 contee demilitarizzate fino a Shanhaiguan sotto tutela militare giapponese (bandiera a Cinque Colori 1912–1928).";
    return {
      ...res,
      o: 'EAST_HEBEI',
      fac: 'Fantoccio',
      name: 'Hebei Orientale (Jìdōng — Tongzhou / Tangshan / Shanhaiguan)',
      adminEntity: "Consiglio Autonomo Anticomunista dell'Hebei Orientale (Yin Rugeng · 25 Nov 1935)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_BEIJING' || fid === 'CHN_HEBEI' || fid === 'CHN_TIANJIN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Consiglio Politico Hebei–Chahar (Song Zheyuan · 18 Dic 1935)',
      note: 'Dopo gli accordi He–Umezu e Chin–Doihara (giugno 1935), Nanchino istituisce il 18 dicembre 1935 il Consiglio Politico Hebei–Chahar a Beiping per contenere l’espansione giapponese.',
    };
  }
  if (fid === 'CHN_INNER_MONGOLIA') {
    const note =
      '31 Dicembre 1935 (anti-anacronismo): il Suiyuan e le leghe mongole interne (Consiglio di Pailingmiao, Principe Demchugdongrub) restano nominalmente sotto la Repubblica di Cina; il Governo Militare Mongolo / Mengjiang non viene costituito prima del maggio 1936 – 1937.';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Suiyuan & Leghe Mongole (Pailingmiao / Hohhot — ROC)',
      adminEntity: 'Repubblica di Cina — Suiyuan & Consiglio Autonomo Mongolo di Pailingmiao',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_SHAANXI') {
    const note =
      "Ottobre–Novembre 1935: dopo la Conferenza di Zunyi (gen 1935, ascesa di Mao Zedong), la Prima Armata del PCC conclude la Lunga Marcia raggiungendo Wuqi (Shaanxi settentrionale, ott 1935) e fissando a Wayaobao la sede provvisoria del soviet (nov 1935). Anti-anacronismo: Bao'an e Yan'an non sono ancora la capitale comunista; nessun Incidente di Xi'an (dic 1936).";
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Shaanxi Settentrionale — Wuqi & Wayaobao (Fine Lunga Marcia, Ott–Nov 1935)',
      adminEntity: 'Repubblica Sovietica Cinese — Sede Provvisoria di Wayaobao (Mao Zedong)',
      note,
      historicalContext: note,
    };
  }
  if (MANCHUKUO_FIDS.has(fid)) {
    return {
      ...res,
      o: 'MAN',
      note: `${res.note ? res.note + ' ' : ''}23 Marzo 1935: l'URSS vende la propria quota della Ferrovia Orientale Cinese (CER) al Manciukuò, riducendo temporaneamente le tensioni di confine.`,
    };
  }
  if (fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano — Government of India Act 1935 (2 Ago 1935 · Non Ancora Operativo)',
      note: '2 Agosto 1935: il Government of India Act 1935 riceve il regio assenso ma non è ancora operativo al 31 dicembre (separazioni Sind/Orissa il 1° apr 1936; Birmania e Aden solo il 1° apr 1937).',
    };
  }
  if (fid.startsWith('PH')) {
    return {
      ...res,
      o: 'PHL',
      fac: 'Alleati',
      adminEntity: 'Commonwealth delle Filippine (Inaugurato 15 Nov 1935 · Pres. Manuel L. Quezon · Sovranità USA)',
      note: '15 Novembre 1935: in attuazione del Tydings–McDuffie Act (1934) nasce il Commonwealth delle Filippine (transizione decennale verso il 1946). Bandiera nazionale filippina affiancata dalla bandiera USA (48 stelle).',
    };
  }

  // ── 4. AMERICHE (Cessate il Fuoco Guerra del Chaco 14 Giu 1935) ──
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay — Occupazione del Chaco Boreal (Cessate il Fuoco 14 Giu 1935)',
      note: '12–14 Giugno 1935: cessate il fuoco di Buenos Aires nella Guerra del Chaco. Il Paraguay controlla gran parte del Chaco Boreal fino alla fascia pedemontana andina e al fiume Parapití presso Villa Montes (pace definitiva solo nel 1938).',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia — Linea di Armistizio del Chaco (14 Giu 1935)',
      note: '12–14 Giugno 1935: sospensione delle ostilità col Paraguay; la Bolivia conserva i rilievi andini occidentali e l’accesso al corso superiore del fiume Paraguay in attesa della pace definitiva (1938).',
    };
  }

  return res;
}
