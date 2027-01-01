/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1931 (Step 90, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak:
 * - applyDec1931Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1931.
 * - ZERO regole post-1931 (1932–1999) possono mai scattare su step === 90.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1931 } from './historySteps';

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

// Province mancesi già occupate militarmente dall'Armata del Kwantung al 31 dic 1931 (ZERO Manciukuò!)
const MANCHURIA_JAP_OCCUPIED_1931 = new Set([
  'CHN_LIAONING',               // Mukden/Shenyang (18–19 set 1931)
  'CHN_MAN_ANTUNG',             // Andong / Liaoning SE
  'CHN_JILIN',                  // Changchun (19 set) & Jilin (21 set)
  'CHN_MAN_CHIENTAO',           // Jiandao / Yanbian (frontiera coreana)
  'CHN_MAN_LUNGKIANG',          // Qiqihar (19 nov 1931, fiume Nonni)
  'CHN_MANCHUKUO_XINGAN_SOUTH', // Taonan / Baicheng
]);

// Province mancesi ANCORA in mano alla Repubblica di Cina al 31 dic 1931
const MANCHURIA_CHI_STILL_HELD_1931 = new Set([
  'CHN_MAN_CHINCHOW',           // Jinzhou (cade il 3 gen 1932!)
  'CHN_HEILONGJIANG',           // Harbin (cade il 5 feb 1932!)
  'CHN_MAN_SZANKIANG',          // Jiamusi / Sanjiang (nord-est)
  'CHN_MAN_HEIHO',              // Heihe / Amur
  'CHN_MAN_HSINGAN_EAST',       // Zalantun
  'CHN_MANCHUKUO_XINGAN_NORTH', // Hulunbuir
  'CHN_MAN_JEHOL',              // Rehe / Jehol (1933)
  'CHN_MAN_HSINGAN_WEST',       // Chifeng nord (1933)
]);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1931Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA SAUDITA -> REGNO DEL HEJAZ E DEL NEJD (13 province ADM1 SA01..SA14) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1931, res);
  }

  // ── 1. EUROPA, ARTICO (SOLO EIRIK RAUDES LAND NOR), CIPRO, WEIMAR & URSS ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1931: il Territorio del Bacino della Saar è amministrato dalla Società delle Nazioni (Commissione di Governo · Sir Ernest Wilton) con tricolore blu–bianco–nero.';
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar (Sir Ernest Wilton)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('DE') && !fid.startsWith('DEC0')) {
    const isRhineland = RHINELAND_PREFIXES.some((p) => fid.startsWith(p));
    const isPrussia =
      fid.startsWith('DE3') || fid.startsWith('DE4') || fid.startsWith('DE5') ||
      fid.startsWith('DEA') || fid.startsWith('DE8') || fid.startsWith('DEF') || fid.startsWith('DEG');
    const note = isRhineland
      ? '31 Dicembre 1931 (Repubblica di Weimar): Renania smilitarizzata (Versailles/Locarno). Cancelliere Heinrich Brüning, Presidente Hindenburg, solo tricolore nero–rosso–oro (NO svastica).'
      : isPrussia
      ? '31 Dicembre 1931 (anti-anacronismo): lo Stato Libero di Prussia è ancora guidato dal governo legale di Otto Braun (nessun Preußenschlag fino al 20 lug 1932!). Canc. Heinrich Brüning; solo tricolore nero–rosso–oro.'
      : '31 Dicembre 1931 (Repubblica di Weimar): Presidente Hindenburg e Cancelliere Heinrich Brüning; Fronte di Harzburg formato a ottobre. Solo tricolore nero–rosso–oro (NO Papen, NO Schleicher, NO Hitler).';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Pres. Hindenburg · Canc. Heinrich Brüning · Prussia Otto Braun)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND') {
    const note =
      '27 Giugno / 10 Luglio 1931: la Norvegia proclama l’occupazione di Eirik Raudes Land (Groenlandia nord-orientale, 71°30′–75°40′N, Myggbukta). Contesa con la Danimarca davanti alla CPGI (sentenza 5 apr 1933).';
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: 'Eirik Raudes Land (Occupazione Norvegese · 10 Lug 1931)',
      adminEntity: 'Regno di Norvegia — Amministrazione Polare Contesa (71°30′–75°40′N)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    const isSe = fid === 'GL_SE_GREENLAND';
    const note = isSe
      ? '31 Dicembre 1931 (anti-anacronismo critico): la Groenlandia sud-orientale (Fridtjof Nansen Land) è ANCORA sotto piena sovranità danese! L’estensione norvegese avverrà solo nel luglio 1932.'
      : '31 Dicembre 1931: la Danimarca conserva la sovranità sulla Groenlandia occidentale, meridionale, sud-orientale e settentrionale; la Norvegia occupa soltanto Eirik Raudes Land (NE).';
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      name: isSe
        ? 'Groenlandia Sud-Orientale (Sovranità Danese — Pre-Estensione Norvegese Lug 1932)'
        : 'Groenlandia (Sovranità Danese — Contesa CPGI solo su Eirik Raudes Land NE)',
      adminEntity: 'Regno di Danimarca — Grønlands Styrelse',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('CY_')) {
    const note =
      'Ottobre 1931 (Rivolta d’Ottobre a Cipro): moti greco-ciprioti per l’enosis incendiano la residenza del governatore a Nicosia; il Regno Unito scioglie il Consiglio Legislativo e instaura il governo coloniale diretto (Palmerokratia).';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Colonia di Cipro — Governo Diretto Britannico (Palmerokratia, Ott 1931)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('AT')) {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Repubblica d'Austria (Crollo Creditanstalt Mag · Stop Unione Doganale CPGI 5 Set — Pre-Dollfuss)",
      note: 'Maggio–Settembre 1931: il fallimento del Creditanstalt scatena la crisi bancaria europea; il 5 settembre la CPGI boccia l’Unione Doganale Austro-Tedesca.',
    };
  }
  if (fid.startsWith('PT')) {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese — Ditadura Nacional (Pre-Salazar P.M. Lug 1932)',
      note: '31 Dicembre 1931 (anti-anacronismo): António de Oliveira Salazar è ancora Ministro delle Finanze (diventerà P.M. solo il 5 luglio 1932; Estado Novo nel 1933).',
    };
  }
  if (fid.startsWith('ES51')) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola — Generalitat Provvisoria (NO Statuto Definitivo fino Set 1932)',
      note: 'Aprile–Dicembre 1931: istituita la Generalitat provvisoria (Francesc Macià), ma lo Statuto definitivo di autonomia catalana sarà approvato solo il 9 settembre 1932.',
    };
  }
  if (fid.startsWith('ES') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (14 Apr / Costituzione 9 Dic 1931 · Alcalá-Zamora & Azaña)',
      note: '14 Aprile / 9 Dicembre 1931: proclamazione della Seconda Repubblica e approvazione della Costituzione; nuovo tricolore rosso–giallo–viola con corona murale (27 apr 1931) esteso anche alle colonie.',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (P.M. Eleftherios Venizelos · Bandiera Senza Corona)',
      note: '31 Dicembre 1931: Seconda Repubblica Ellenica con croce bianca in campo azzurro priva di corona reale.',
    };
  }
  if (fid.startsWith('IE')) {
    return {
      ...res,
      o: 'IRE',
      fac: 'Alleati',
      adminEntity: "Stato Libero d'Irlanda (Statuto di Westminster 11 Dic 1931 · W.T. Cosgrave — Pre-de Valera)",
      note: '11 Dicembre 1931: lo Statuto di Westminster rende immediatamente effettiva la piena autonomia legislativa. Anti-anacronismo: governa ancora W.T. Cosgrave (de Valera solo dal 9 mar 1932).',
    };
  }
  if (fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Collettivizzazione & Dekulakizzazione)',
      note: '31 Dicembre 1931: capitale RSSU ancora Charkov (Kiev giu 1934); collettivizzazione forzata e tensioni nelle campagne ucraine e nella steppa kazaka.',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Distretto Nazionale di Birobidžan (RSFSR — Pre-Oblast' Autonoma Mag 1934)",
      adminEntity: 'URSS — RSFS Russa (7 SSR · Fuori SdN · OGPU)',
      note: '31 Dicembre 1931: URSS fuori dalla SdN, sicurezza interna affidata all’OGPU.',
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (7 SSR · Fuori SdN)',
      note: '31 Dicembre 1931: RSFS Transcaucasica unificata (assetto federale pre-1936 a 7 SSR).',
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid.startsWith('SOV_ADM1_KGZ_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Interna alla RSFS Russa (Crisi Alimentare Steppa Kazaka)',
      note: '31 Dicembre 1931: la RSSA Kazaka resta interna alla RSFSR ed è già colpita da una grave crisi alimentare legata alla collettivizzazione forzata.',
    };
  }

  // ── 2. ASIA: MANCIURIA OCCUPATA DAL GIAPPONE (NO MANCIUKUÒ! JINZHOU/HARBIN/REHE CINESI!), RUIJIN 1931, KUMUL/HAMI, KHAM, IRAQ MANDATO UK, PERSIA ──
  if (MANCHURIA_JAP_OCCUPIED_1931.has(fid)) {
    const note =
      '18 Settembre – 31 Dicembre 1931 (Incidente di Mukden): occupazione militare diretta dell’Armata del Kwantung giapponese (Mukden, Changchun, Jilin, Qiqihar). Anti-anacronismo critico: lo Stato fantoccio del Manciukuò NON esiste ancora (nascerà solo il 1° mar 1932)!';
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      adminEntity: 'Impero del Giappone — Occupazione Militare della Manciuria (Armata del Kwantung · NO Manciukuò)',
      note,
      historicalContext: note,
    };
  }
  if (MANCHURIA_CHI_STILL_HELD_1931.has(fid)) {
    const label =
      fid === 'CHN_MAN_CHINCHOW'
        ? 'Jinzhou / Chinchow (Repubblica di Cina — Cade il 3 Gen 1932!)'
        : fid === 'CHN_HEILONGJIANG'
        ? 'Harbin / Heilongjiang Centrale (Repubblica di Cina — Cade il 5 Feb 1932!)'
        : fid === 'CHN_MAN_JEHOL' || fid === 'CHN_MAN_HSINGAN_WEST'
        ? 'Rehe / Jehol (Repubblica di Cina — Pre-Op. Nekka 1933)'
        : 'Manciuria Settentrionale/Orientale (Repubblica di Cina — Pre-1932)';
    const note =
      fid === 'CHN_MAN_CHINCHOW'
        ? '31 Dicembre 1931 (anti-anacronismo critico): la piazzaforte strategica di Jinzhou è ANCORA presidiata dalla Repubblica di Cina sotto attacco giapponese (cadrà il 3 gennaio 1932, tre giorni dopo!).'
        : fid === 'CHN_HEILONGJIANG'
        ? '31 Dicembre 1931 (anti-anacronismo critico): Harbin è ANCORA sotto controllo cinese (cadrà solo il 5 febbraio 1932, oltre un mese dopo!).'
        : '31 Dicembre 1931: territorio nord-orientale ANCORA sotto sovranità cinese (nessun Manciukuò fino al 1° mar 1932; Rehe invasa solo nel 1933).';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: label,
      adminEntity: 'Repubblica di Cina — Presidio Nord-Orientale (Pre-Caduta 1932/1933)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_SHANGHAI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Shanghai (Repubblica di Cina — Pre-Incidente 28 Gen 1932)',
      adminEntity: 'Repubblica di Cina — Municipalità di Shanghai (Pre-Incidente 1932)',
      note: '31 Dicembre 1931 (anti-anacronismo): nessun Incidente di Shanghai ancora scoppiato (avverrà il 28 gennaio 1932).',
    };
  }
  if (fid === 'CHN_JIANGXI') {
    const note =
      '7 Novembre 1931: il I Congresso Nazionale dei Soviet proclama a Ruijin (Jiangxi meridionale) la Repubblica Sovietica Cinese (Presidente Mao Zedong, bandiera rossa con emblema centrale a globo/falce-martello/spighe).';
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Repubblica Sovietica Cinese (Ruijin — I Congresso 7 Nov 1931)',
      adminEntity: 'Repubblica Sovietica Cinese (PCC — Capitale Ruijin · Mao Zedong)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      name: fid === 'CHN_XINJIANG_KASHGAR'
        ? 'Kashgar / Tarim Occ. (Xinjiang — Gov. Jin Shuren · Pre-1ª ETR Nov 1933)'
        : 'Xinjiang — Gov. Jin Shuren (Rivolta di Kumul / Hami 1931)',
      adminEntity: 'Provincia dello Xinjiang (Gov. Jin Shuren — Rivolta Kumul & Ma Zhongying)',
      note: 'Primavera–Dicembre 1931: esplode la rivolta uigura di Kumul (Hami) sostenuta da Ma Zhongying contro Jin Shuren. Anti-anacronismo: nessuna 1ª ETR (nov 1933) né Sheng Shicai (apr 1933).',
    };
  }
  if (fid === 'CHN_SICHUAN' || fid === 'CHN_QINGHAI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: '31 Dicembre 1931: proseguono scontri di confine nello Kham tra forze del Sichuan/Qinghai e truppe tibetane (tregua sul fiume Jinsha solo nel 1932).',
    };
  }
  if (fid === 'CHN_TIBET') {
    return {
      ...res,
      o: 'TIB',
      note: '31 Dicembre 1931: tensioni e scontri di confine nello Kham con Qinghai e Sichuan; 13° Dalai Lama Thubten Gyatso in carica.',
    };
  }
  if (
    fid === 'CHN_FUJIAN' || fid === 'CHN_GUIZHOU' || fid === 'CHN_SHAANXI' ||
    fid === 'CHN_EAST_HEBEI' || fid === 'CHN_HEBEI' || fid === 'CHN_BEIJING' ||
    fid === 'CHN_TIANJIN' || fid === 'CHN_INNER_MONGOLIA' || fid === 'CHN_INNER_MONGOLIA_WEST' ||
    fid === 'CHN_MEJ_CHAHAR_SOUTH' || fid === 'CHN_MEJ_SHANXI_NORTH'
  ) {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: '31 Dicembre 1931: frattura interna KMT Nanchino/Canton e dimissioni temporanee di Chiang Kai-shek (Lin Sen f.f.). Nessun Fujian (1933), Tanggu (1933), Hebei Orientale (1935) né Mengjiang (1936).',
    };
  }
  if (fid.startsWith('IQ')) {
    const note =
      '31 Dicembre 1931 (anti-anacronismo critico): il Regno d’Iraq (Re Faysal I) è ANCORA sotto Mandato britannico della SdN (indipendenza formale e ingresso SdN solo il 3 ottobre 1932!). Repressa la rivolta di Mahmud Barzanji; tensioni curde a Barzan.';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Mandato Britannico dell'Iraq (Re Faysal I · Alto Comm. Sir Francis Humphrys)",
      note,
      historicalContext: note,
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Imam Yahya)',
      note: 'Inverno 1931–1932: attriti e prime incursioni sul confine non demarcato dell’oasi di Najran e dell’Asir con il Regno del Hejaz e del Nejd.',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi — Nome «Persia» fino al 1935)',
      note: '31 Dicembre 1931: lo Stato mantiene la denominazione internazionale «Persia» e la bandiera con Leone e Sole dorati.',
    };
  }
  if (fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') {
    const isBurma = fid.startsWith('MM_');
    return {
      ...res,
      o: 'RAJ',
      adminEntity: isBurma
        ? 'Impero Anglo-Indiano — Provincia di Birmania (Rivolta Saya San 1930–1931)'
        : 'Impero Anglo-Indiano (Patto Gandhi–Irwin 5 Mar 1931 — Unito)',
      note: isBurma
        ? '31 Dicembre 1931: vasta rivolta rurale guidata da Saya San nella Birmania Britannica (ancora parte del British Raj fino al 1° apr 1937).'
        : '5 Marzo 1931: Patto Gandhi–Irwin; fallimento della 2ª Tavola Rotonda a Londra. Sind, Orissa, Birmania e Aden ancora parte integrante del British Raj.',
    };
  }
  if (fid.startsWith('PH')) {
    return {
      ...res,
      o: 'USA',
      fac: 'Neutrale',
      adminEntity: 'Isole Filippine — Governo Insulare USA',
      note: '31 Dicembre 1931: territorio dipendente statunitense (Tydings–McDuffie nel mar 1934).',
    };
  }

  // ── 3. AFRICA: KUFRA (GEN 1931), OMAR AL-MUKHTAR (SET 1931), MAROCCO PRE-TAFILALT, ETIOPIA COSTITUZIONE ──
  if (fid.startsWith('LY')) {
    const isKufra = fid === 'LYKF';
    return {
      ...res,
      o: 'ITA',
      adminEntity: isKufra
        ? 'Cirenaica Italiana — Occupazione di Kufra (19–20 Gen 1931)'
        : 'Tripolitania e Cirenaica Italiane (Due Colonie Separate · Reticolato Confine Egitto 1931)',
      note: isKufra
        ? '19–20 Gennaio 1931: le colonne italiane del generale Graziani conquistano l’oasi di Kufra nel sud-est libico.'
        : 'Settembre 1931: eretto il reticolato confinario con l’Egitto e catturato Omar al-Mukhtar (11 set, giustiziato il 16 set a Soluch). Dichiarazione di pacificazione di Badoglio solo gen 1932; due colonie separate fino al dic 1934.',
    };
  }
  if (fid.startsWith('MA') && !SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1931 (anti-anacronismo): l’oasi del Tafilalt NON è ancora occupata dai francesi (sarà presa nel gennaio 1932). Tangeri resta Zona Internazionale.`,
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia — Prima Costituzione Scritta (16 Lug 1931 · Haile Selassie I)",
      note: "16 Luglio 1931: l'imperatore Haile Selassie I promulga la prima Costituzione scritta della storia etiope. Sovranità piena al 100%.",
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return { ...res, o: 'AUSSA' };
  }

  // ── 4. AMERICHE: LETICIA ANCORA COLOMBIA, NICARAGUA & HAITI (USA), CHACO SENZA GUERRA, PRE-SÃO PAULO ──
  if (fid === 'COL_LETICIA') {
    const note =
      '31 Dicembre 1931 (anti-anacronismo critico): il Trapezio di Leticia è pienamente amministrato dalla Repubblica di Colombia (il colpo di mano peruviano avverrà solo il 1° settembre 1932!).';
    return {
      ...res,
      o: 'COL',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Repubblica di Colombia — Pre-Set 1932)',
      adminEntity: 'Repubblica di Colombia — Intendenza dell’Amazonas (Leticia)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_COLOMBIA') {
    return {
      ...res,
      o: 'COL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Colombia (Piena Sovranità su Leticia)',
      note: '31 Dicembre 1931: rapporti diplomatici stabili con il Perù (Trattato Salomón–Lozano in vigore; crisi di Leticia solo nel set 1932).',
    };
  }
  if (fid === 'HIST_XX_PERU') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Perù (Insediamento Presidente Sánchez Cerro · Dic 1931)',
      note: 'Dicembre 1931: Luis Miguel Sánchez Cerro si insedia come Presidente eletto (nessuna occupazione di Leticia fino al 1° set 1932).',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    const note =
      '31 Dicembre 1931: il Nicaragua resta sotto occupazione militare degli Stati Uniti (Marines attivi contro la guerriglia di Augusto César Sandino nel nord; ritiro USA solo il 2 gen 1933).';
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua — Occupazione Militare USA Attiva (1912–1933)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (1915 – 15 Ago 1934)',
      note: '31 Dicembre 1931: Haiti resta sotto occupazione militare statunitense.',
    };
  }
  if (fid === 'CA_NL') {
    return {
      ...res,
      o: 'NFLD',
      fac: 'Alleati',
      name: 'Dominion di Terranova',
      adminEntity: 'Dominion di Terranova — Governo Responsabile (Sir Richard Squires · No Ratifica Westminster)',
      note: '31 Dicembre 1931: Dominion autonomo britannico (Commission of Government solo il 16 feb 1934).',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay (Nessuna Guerra Aperta nel Chaco — Pre-Giu 1932)',
      note: '31 Dicembre 1931 (anti-anacronismo): solo fortini contrapposti nel Chaco Boreal; nessuna guerra aperta fino a Laguna Pitiantuta (15 giugno 1932).',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia (Nessuna Guerra Aperta nel Chaco — Pre-Giu 1932)',
      note: '31 Dicembre 1931 (anti-anacronismo): solo presidi avanzati nel Chaco Boreal; nessuna guerra aperta fino al giugno 1932.',
    };
  }
  if (fid === 'HIST_XX_BRAZIL' || fid.startsWith('BR_')) {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (Getúlio Vargas — Pre-Rivolta São Paulo 1932)',
      note: '31 Dicembre 1931: governo provvisorio di Getúlio Vargas (Rivoluzione Costituzionalista di São Paulo solo nel luglio 1932).',
    };
  }
  if (fid.startsWith('CU')) {
    return {
      ...res,
      o: 'CUB',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cuba (Regime Gerardo Machado)',
      note: '31 Dicembre 1931: Gerardo Machado ancora al potere (esilio ago 1933).',
    };
  }

  return res;
}
