/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1932 (Step 89, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak:
 * - applyDec1932Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1932.
 * - ZERO regole post-1932 (1933–1999) possono mai scattare su step === 89.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1932 } from './historySteps';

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

const MANCHUKUO_1932_FIDS = new Set([
  'CHN_MANCHUKUO_XINGAN_NORTH', 'CHN_MAN_HSINGAN_EAST',
  'CHN_MANCHUKUO_XINGAN_SOUTH', 'CHN_MAN_HEIHO', 'CHN_MAN_LUNGKIANG',
  'CHN_MAN_SZANKIANG', 'CHN_HEILONGJIANG', 'CHN_JILIN', 'CHN_MAN_CHIENTAO',
  'CHN_LIAONING', 'CHN_MAN_ANTUNG', 'CHN_MAN_CHINCHOW',
]);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1932Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. EUROPA, ARTICO (GROENLANDIA NORVEGESE), WEIMAR & URSS ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1932: il Territorio del Bacino della Saar è amministrato dalla Società delle Nazioni (Commissione di Governo · Geoffrey Knox) con tricolore blu–bianco–nero.';
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar (Geoffrey Knox)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('DE') && !fid.startsWith('DEC0')) {
    const isRhineland = RHINELAND_PREFIXES.some((p) => fid.startsWith(p));
    const isPrussia = fid.startsWith('DE3') || fid.startsWith('DE4') || fid.startsWith('DE5') || fid.startsWith('DEA') || fid.startsWith('DE8') || fid.startsWith('DEF') || fid.startsWith('DEG');
    const note = isRhineland
      ? '31 Dicembre 1932 (Repubblica di Weimar): Renania smilitarizzata (Versailles/Locarno). Solo tricolore nero–rosso–oro (NO Hitler, NO svastica fino al 1933); Cancelliere Gen. Kurt von Schleicher.'
      : isPrussia
      ? '20 Luglio 1932 (Preußenschlag): il cancelliere Franz von Papen depone il governo prussiano di Otto Braun ponendo la Prussia sotto commissariamento del Reich. Al 31 dic 1932 la Germania è ancora la Repubblica di Weimar (Schleicher dal 3 dic, solo nero–rosso–oro).'
      : '31 Dicembre 1932 (Repubblica di Weimar · anti-anacronismo): Presidente Hindenburg (rieletto 10 apr) e Cancelliere Gen. Kurt von Schleicher (dal 3 dic). Solo tricolore nero–rosso–oro; Hitler NON è ancora Cancelliere (30 gen 1933).';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Pres. Hindenburg · Canc. Kurt von Schleicher · Preußenschlag 20 Lug)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND') {
    const isSe = fid === 'GL_SE_GREENLAND';
    const note = isSe
      ? '12 Luglio 1932: la Norvegia estende la propria occupazione e le stazioni costiere alla Groenlandia sud-orientale (Fridtjof Nansen Land). Al 31 dicembre 1932 la contesa con la Danimarca è pendente davanti alla CPGI (sentenza pro-Danimarca solo il 5 apr 1933).'
      : '27 Giugno 1931 – 31 Dicembre 1932: fascia costiera nord-orientale (Eirik Raudes Land / Myggbukta) occupata dalla Norvegia. La Corte Permanente dell’Aia assegnerà l’intera Groenlandia alla Danimarca solo il 5 aprile 1933.';
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: isSe ? 'Groenlandia Sud-Orientale (Occupazione Norvegese · Lug 1932)' : 'Eirik Raudes Land (Occupazione Norvegese · Contesa CPGI)',
      adminEntity: 'Regno di Norvegia — Amministrazione Polare Contesa (CPGI fino al 5 Apr 1933)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'GL_GREENLAND') {
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      name: 'Groenlandia (Sovranità Danese — Contesa CPGI su Costa E/SE)',
      adminEntity: 'Regno di Danimarca — Grønlands Styrelse',
      note: '31 Dicembre 1932: la Danimarca controlla la Groenlandia occidentale, meridionale e settentrionale; la contesa con la Norvegia su Eirik Raudes Land e la costa SE è pendente davanti alla CPGI (sentenza 5 apr 1933).',
    };
  }
  if (fid.startsWith('AT')) {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Repubblica d'Austria (Canc. Engelbert Dollfuss — Parlamento Ancora Aperto)",
      note: '31 Dicembre 1932 (anti-anacronismo): Parlamento austriaco ancora aperto (sospeso solo il 4 marzo 1933; Ständestaat nel maggio 1934).',
    };
  }
  if (fid.startsWith('PT')) {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese (Salazar P.M. dal 5 Lug 1932 — Pre-Estado Novo Apr 1933)',
      note: '5 Luglio 1932: António de Oliveira Salazar è nominato Primo Ministro. Anti-anacronismo: la Costituzione dell’Estado Novo entrerà in vigore solo l’11 aprile 1933.',
    };
  }
  if (fid.startsWith('ES51')) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola — Generalitat de Catalunya (Statuto 9 Set 1932)',
      note: '9 Settembre 1932: approvato lo Statuto di Autonomia della Catalogna (Generalitat guidata da Francesc Macià) dopo la fallita Sanjurjada (10 ago).',
    };
  }
  if (fid.startsWith('ES') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (Alcalá-Zamora / Azaña · Sanjurjada Repressa 10 Ago 1932)',
      note: '31 Dicembre 1932: tricolore repubblicano rosso–giallo–viola; fallito golpe militare Sanjurjada (10 ago) e Statuto catalano (9 set).',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Bandiera Senza Corona)',
      note: '31 Dicembre 1932: Seconda Repubblica Ellenica con croce bianca in campo azzurro priva di corona reale.',
    };
  }
  if (fid.startsWith('IE')) {
    return {
      ...res,
      o: 'IRE',
      fac: 'Alleati',
      adminEntity: "Stato Libero d'Irlanda (Éamon de Valera dal 9 Mar 1932 · Guerra Economica UK)",
      note: '9 Marzo 1932: Éamon de Valera (Fianna Fáil) guida il governo aprendo la Guerra Economica anglo-irlandese (Éire solo nel dic 1937).',
    };
  }
  if (fid.startsWith('FI')) {
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Finlandia (Patto URSS 21 Gen · Mäntsälä Repressa Feb–Mar 1932)',
      note: '21 Gennaio 1932: patto di non aggressione con l’URSS; tra febbraio e marzo fallisce la rivolta di Mäntsälä (Movimento di Lapua messo fuorilegge).',
    };
  }
  if (fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Holodomor & Passaporti Interni 27 Dic 1932)',
      note: 'Dicembre 1932: chiusura del Primo Piano Quinquennale, aggravamento drammatico dell’Holodomor e reintroduzione dei passaporti interni (27 dic). Capitale RSSU ancora Charkov (Kiev giu 1934).',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Distretto Nazionale di Birobidžan (RSFSR — Pre-Oblast' Autonoma Mag 1934)",
      adminEntity: 'URSS — RSFS Russa (7 SSR · Fuori SdN · OGPU)',
      note: "31 Dicembre 1932: URSS fuori dalla SdN, sicurezza affidata all'OGPU.",
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (7 SSR · Fuori SdN)',
      note: '31 Dicembre 1932: RSFS Transcaucasica unificata; patti URSS di non aggressione con FIN, LAT, EST, POL e FRA.',
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid.startsWith('SOV_ADM1_KGZ_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Interna alla RSFS Russa (Grande Carestia 1932)',
      note: '31 Dicembre 1932: la RSSA Kazaka resta interna alla RSFSR ed è duramente colpita dalla carestia.',
    };
  }

  // ── 2. ASIA: REHE/JEHOL ANCORA CINA!, MANCIUKUÒ (HARBIN), SHANGHAI DMZ, RUIJIN, XINJIANG JIN SHUREN, KHAM, IRAQ, ARABIA SAUDITA, PERSIA ──
  if (fid === 'CHN_MAN_JEHOL' || fid === 'CHN_MAN_HSINGAN_WEST') {
    const note =
      '31 Dicembre 1932 (anti-anacronismo critico): la provincia del Rehe / Jehol è ANCORA sotto controllo della Repubblica di Cina! L’incidente di Shanhaiguan e l’Operazione Nekka giapponese avverranno solo tra gennaio e marzo 1933.';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: fid === 'CHN_MAN_JEHOL' ? 'Rehe / Jehol (Repubblica di Cina — Pre-Op. Nekka 1933)' : 'Chifeng Nord / Hsingan Occ. (Repubblica di Cina — Pre-1933)',
      adminEntity: 'Repubblica di Cina — Provincia di Rehe / Jehol (KMT / Tang Yulin)',
      note,
      historicalContext: note,
    };
  }
  if (MANCHUKUO_1932_FIDS.has(fid)) {
    return {
      ...res,
      o: 'MAN',
      fac: 'Fantoccio',
      adminEntity: 'Stato del Manciukuò (1° Mar 1932 · Puyi Capo Esecutivo · Rapporto Lytton 2 Ott)',
      note: '1° Marzo 1932: nascita dello Stato fantoccio del Manciukuò (Harbin caduta il 5 feb; Protocollo Giappone–Manciukuò 15 set; Rapporto Lytton 2 ott non lo riconosce). Rehe/Jehol resta cinese fino al 1933; Puyi non è ancora Imperatore (mar 1934).',
    };
  }
  if (fid === 'CHN_SHANGHAI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Shanghai (Tregua & Zona Smilitarizzata del 5 Maggio 1932)',
      adminEntity: 'Repubblica di Cina — Zona Smilitarizzata di Shanghai (Accordo 5 Mag 1932)',
      note: '28 Gennaio – 5 Maggio 1932 (Incidente di Shanghai): dopo duri scontri a Zhabei e Wusong, la tregua impone il ritiro giapponese nelle concessioni e crea una zona smilitarizzata cinese.',
    };
  }
  if (fid === 'CHN_JIANGXI') {
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Soviet Cinese del Jiangxi (Ruijin — Pre-4ª Campagna KMT)',
      adminEntity: 'Repubblica Sovietica Cinese (PCC — Capitale Ruijin)',
      note: '31 Dicembre 1932: salda base sovietica del PCC nello Jiangxi meridionale (Ruijin, proclamata nov 1931); il KMT prepara la 4ª Campagna di Accerchiamento.',
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      name: fid === 'CHN_XINJIANG_KASHGAR' ? 'Kashgar / Tarim Occ. (Xinjiang — Gov. Jin Shuren · Pre-1ª ETR Nov 1933)' : 'Xinjiang — Gov. Jin Shuren (Rivolte Kumul / Ma Zhongying)',
      adminEntity: 'Provincia dello Xinjiang (Gov. Jin Shuren — Pre-Sheng Shicai Apr 1933)',
      note: '31 Dicembre 1932 (anti-anacronismo): Xinjiang governato da Jin Shuren tra le rivolte di Hami/Kumul e l’avanzata Hui di Ma Zhongying. Nessun golpe di Sheng Shicai (apr 1933) né 1ª ETR a Kashgar (nov 1933).',
    };
  }
  if (fid === 'CHN_SICHUAN' || fid === 'CHN_QINGHAI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: 'Agosto–Ottobre 1932 (Tregua Sino-Tibetana nello Kham): forze del Sichuan e del Qinghai arrestano i tibetani sul fiume Jinsha (Yushu assicurata al Qinghai).',
    };
  }
  if (fid === 'CHN_TIBET') {
    return {
      ...res,
      o: 'TIB',
      note: '31 Dicembre 1932: tregua sullo spartiacque del fiume Jinsha nello Kham. Il 13° Dalai Lama (Thubten Gyatso) è ancora in vita (m. 17 dic 1933).',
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
      note: '31 Dicembre 1932 (anti-anacronismo): nessuna Repubblica del Fujian (nov 1933), nessuna Tregua di Tanggu (mag 1933), nessun Hebei Orientale (1935) né Mengjiang (1936–37).',
    };
  }
  if (fid.startsWith('IQ')) {
    const note =
      '3 Ottobre 1932: termina il mandato britannico e il Regno dell’Iraq entra nella Società delle Nazioni come Stato sovrano indipendente (Re Faysal I). Il Regno Unito conserva le basi aeree di Habbaniya e Shaiba; a metà anno è repressa la rivolta curda di Barzan.';
    return {
      ...res,
      o: 'IRQ',
      fac: 'Neutrale',
      adminEntity: "Regno d'Iraq — Stato Sovrano Indipendente (SdN 3 Ott 1932 · Re Faysal I)",
      note,
      historicalContext: note,
    };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1932, res);
  }
  if (fid === 'HIST_XX_SAUDI_ARABIA' || fid === 'HIST_XX_SAUDI_ARABIA_NORTHERN_BORDERS_AL_JAWF') {
    const note =
      "23 Settembre 1932: Ibn Saud unifica Hejaz e Nejd nel Regno dell'Arabia Saudita (bandiera SAU_1932 con banda bianca all'asta). Repressa a fine anno una breve rivolta al-Idrisi nell'Asir.";
    return {
      ...res,
      o: 'SAU',
      fac: 'Neutrale',
      adminEntity: "Regno dell'Arabia Saudita (Unificazione 23 Set 1932 · Ibn Saud)",
      note,
      historicalContext: note,
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Imam Yahya)',
      note: '31 Dicembre 1932: la rivolta al-Idrisi in Asir spinge profughi verso lo Yemen aumentando le tensioni con la neonata Arabia Saudita.',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: "Stato Imperiale di Persia (Revoca Concessione D'Arcy 27 Nov 1932)",
      note: "27 Novembre 1932: Reza Pahlavi revoca unilateralmente la concessione petrolifera D'Arcy alla Anglo-Persian Oil Company (deferimento alla SdN).",
    };
  }
  if (fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano (Patto di Poona 24 Set 1932 — Unito)',
      note: '24 Settembre 1932: firma del Patto di Poona tra Gandhi e Ambedkar. Sind, Orissa, Birmania e Aden restano parte integrante del British Raj.',
    };
  }
  if (fid.startsWith('PH')) {
    return {
      ...res,
      o: 'USA',
      fac: 'Neutrale',
      adminEntity: 'Isole Filippine — Governo Insulare USA',
      note: '31 Dicembre 1932: territorio dipendente statunitense (Tydings–McDuffie nel marzo 1934).',
    };
  }

  // ── 3. AFRICA: CIRENAICA PACIFICATA (SEPARATA), TAFILALT (MAROCCO), ETIOPIA 100% ──
  if (fid.startsWith('LY')) {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania e Cirenaica Italiane (Cirenaica Pacificata Gen 1932 · Due Colonie Separate)',
      note: 'Gennaio 1932: il maresciallo Pietro Badoglio dichiara ufficialmente «pacificata» la Cirenaica dopo la fine della resistenza senussita. Restano due colonie italiane formalmente separate fino al dic 1934.',
    };
  }
  if (fid.startsWith('MA') && !SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}Gennaio 1932: completata l’occupazione francese dell’oasi del Tafilalt; resistono solo le ultime sacche berbere sul Jbel Saghro (campagna feb–mar 1933).`,
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia — Sovranità Imperiale (Haile Selassie I)",
      note: "31 Dicembre 1932: l'Impero d'Etiopia è pienamente sovrano al 100%.",
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return { ...res, o: 'AUSSA' };
  }

  // ── 4. AMERICHE: LETICIA (PERÙ DE FACTO), NICARAGUA & HAITI (USA), CHACO NON DICHIARATO, SÃO PAULO, TERRANOVA ──
  if (fid === 'COL_LETICIA') {
    const note =
      '1° Settembre 1932: irregolari e militari peruviani occupano il porto colombiano di Leticia. Al 31 dicembre 1932 il Perù controlla de facto il trapezio (area contestata dalla Colombia; la Commissione SdN subentrerà solo nel giugno 1933).';
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Occupazione De Facto Peruviana · 1° Set 1932)',
      adminEntity: 'Repubblica del Perù — Occupazione De Facto di Leticia (Contesa con Colombia)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_COLOMBIA') {
    return {
      ...res,
      o: 'COL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Colombia (Mobilitazione sul Putumayo per Leticia)',
      note: '31 Dicembre 1932: la Colombia prepara una spedizione fluviale verso Leticia, occupata dal Perù il 1° settembre 1932.',
    };
  }
  if (fid === 'HIST_XX_PERU') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Perù (Sánchez Cerro — Occupazione De Facto di Leticia)',
      note: '31 Dicembre 1932: il Perù occupa de facto il Trapezio di Leticia (Sánchez Cerro vivo fino al 30 apr 1933).',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    const note =
      '31 Dicembre 1932 (anti-anacronismo critico): i Marines statunitensi sono ANCORA presenti sul terreno (evacuazione definitiva solo il 2 gennaio 1933, due giorni dopo). Juan Bautista Sacasa eletto a novembre.';
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua — Occupazione Militare USA Ancora Attiva (Ritiro 2 Gen 1933)',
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
      note: '31 Dicembre 1932: Haiti resta sotto occupazione militare statunitense (termine definitivo 15 agosto 1934).',
    };
  }
  if (fid === 'CA_NL') {
    return {
      ...res,
      o: 'NFLD',
      fac: 'Alleati',
      name: 'Dominion di Terranova',
      adminEntity: 'Dominion di Terranova — Governo Parlamentare Responsabile (F.C. Alderdice)',
      note: '31 Dicembre 1932: Dominion autonomo britannico (Commission of Government solo il 16 feb 1934).',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay (Guerra del Chaco Non Dichiarata — Boquerón 29 Set)',
      note: 'Giugno–Dicembre 1932: dopo l’incidente di Pitiantuta (15 giu), il Paraguay riconquista Boquerón (29 set) avanzando fino a Saavedra e Nanawa. Anti-anacronismo: dichiarazione formale di guerra solo il 10 mag 1933!',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia (Guerra del Chaco Non Dichiarata — Linea Saavedra/Nanawa)',
      note: '31 Dicembre 1932: l’esercito boliviano ferma l’avanzata paraguayana davanti a Saavedra/Kilómetro Siete e Nanawa (nessuna dichiarazione formale di guerra ancora).',
    };
  }
  if (fid === 'HIST_XX_BRAZIL' || fid.startsWith('BR_')) {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (Rivolta São Paulo Domata 2 Ott 1932)',
      note: '9 Luglio – 2 Ottobre 1932: Rivoluzione Costituzionalista di São Paulo contro Getúlio Vargas, domata il 2 ottobre con pieno ripristino del controllo federale.',
    };
  }
  if (fid.startsWith('CU')) {
    return {
      ...res,
      o: 'CUB',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cuba (Regime Gerardo Machado)',
      note: '31 Dicembre 1932: Gerardo Machado ancora al potere (esilio solo il 12 agosto 1933).',
    };
  }

  return res;
}
