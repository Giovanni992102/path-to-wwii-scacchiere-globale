/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1933 (Step 88, prima tappa cronologica assoluta).
 *
 * Architettura anti-leak:
 * - applyDec1933Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1933.
 * - ZERO regole post-1933 (1934–1999) possono mai scattare su step === 88.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1933 } from './historySteps';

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

export function applyDec1933Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. EUROPA & ARTICO: SAAR SdN, RENANIA SMIL., AUSTRIA, PORTOGALLO, GRECIA, SPAGNA, GROENLANDIA, URSS ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1933: il Territorio del Bacino della Saar resta amministrato dalla Società delle Nazioni (Commissione di Governo · Geoffrey Knox) con tricolore blu–bianco–nero. Anti-anacronismo: plebiscito solo il 13 gennaio 1935.';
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
  if (RHINELAND_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1933 (anti-anacronismo): la Renania resta Zona Smilitarizzata (Versailles/Locarno). Doppia bandiera co-ufficiale tedesca (12 mar 1933); Hindenburg è ancora Presidente del Reich.`,
    };
  }
  if (fid.startsWith('DE') && !fid.startsWith('DEC0')) {
    return {
      ...res,
      o: 'GER',
      adminEntity: 'Reich Tedesco — Stato Monopartitico NSDAP (Pres. Hindenburg / Canc. Hitler · Uscita SdN 14 Ott 1933)',
      note: '31 Dicembre 1933: Germania trasformata in Stato monopartitico (14 lug 1933) e ritirata dalla SdN (14 ott 1933). Doppia bandiera co-ufficiale (imperiale nero–bianco–rosso + svastica). Anti-anacronismo: Hindenburg vivo fino ad agosto 1934 (NO Führer, NO Notte Lunghi Coltelli).',
    };
  }
  if (fid.startsWith('AT')) {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Repubblica d'Austria — Governo per Decreti d'Emergenza (Canc. Engelbert Dollfuss)",
      note: '4 Marzo 1933: Dollfuss sfrutta la paralisi procedurale del Parlamento per governare per decreti (Fronte Patriottico a maggio). Anti-anacronismo: la Guerra Civile Austriaca è nel feb 1934, la Costituzione Ständestaat il 1° mag 1934 e l’assassinio Dollfuss il 25 lug 1934.',
    };
  }
  if (fid.startsWith('PT')) {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese — Estado Novo (Costituzione 11 Apr 1933 · Salazar)',
      note: '11 Aprile 1933: dopo il plebiscito del 19 marzo entra in vigore la nuova Costituzione autoritaria e corporativa dell’Estado Novo guidata da António de Oliveira Salazar.',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Bandiera Senza Corona · Pre-Restaurazione Nov 1935)',
      note: '31 Dicembre 1933 (anti-anacronismo): la Grecia è ancora una Repubblica con bandiera priva di corona reale (restaurazione di Re Giorgio II solo nel novembre 1935).',
    };
  }
  if (fid.startsWith('ES') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Spagnola (Bienio Negro · Elezioni con Voto Femminile 19 Nov 1933)',
      note: '19 Novembre 1933: prime elezioni generali spagnole con suffragio femminile; vittoria del centro-destra (CEDA) e governo Lerroux (Bienio Negro). Anti-anacronismo: nessuna Rivoluzione delle Asturie (ott 1934) né Guerra Civile (lug 1936).',
    };
  }
  if (fid === 'GL_GREENLAND' || fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND') {
    const note =
      '5 Aprile 1933: la Corte Permanente di Giustizia Internazionale dell’Aia respinge le pretese norvegesi su Eirik Raudes Land e riconosce la piena sovranità danese sull’intera Groenlandia (rimosso qualsiasi layer di occupazione norvegese).';
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      name: 'Groenlandia (100% Sovranità Danese — Sentenza CPGI 5 Apr 1933)',
      adminEntity: 'Regno di Danimarca — Grønlands Styrelse (Post-Ritiro Norvegese Apr 1933)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Ancora a Charkov · Picco Holodomor 1933)',
      note: '31 Dicembre 1933 (anti-anacronismo): la capitale della RSS Ucraina resta a Charkov fino al 24 giugno 1934 (trasferimento a Kiev). Anno del picco dell’Holodomor; URSS ancora fuori dalla SdN e con OGPU (pre-NKVD lug 1934).',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Distretto Nazionale di Birobidžan (RSFSR — Pre-Oblast' Autonoma Mag 1934)",
      adminEntity: 'URSS — RSFS Russa (Estremo Oriente · Pre-Oblast’ Autonoma Ebraica 7 Mag 1934)',
      note: "31 Dicembre 1933 (anti-anacronismo): l'Oblast' Autonoma Ebraica sarà istituita solo il 7 maggio 1934.",
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (Assetto a 7 SSR · Fuori dalla SdN)',
      note: '31 Dicembre 1933 (anti-anacronismo): Armenia, Azerbaigian e Georgia formano ancora la RSFS Transcaucasica unificata; URSS fuori dalla SdN fino al 18 settembre 1934.',
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid.startsWith('SOV_ADM1_KGZ_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Interna alla RSFS Russa (7 SSR · Pre-Dic 1936)',
      note: '31 Dicembre 1933 (anti-anacronismo): Kazakistan e Kirghizistan restano RSSA interne alla RSFSR; nel 1933 la RSSA Kazaka è duramente colpita dalla Grande Carestia.',
    };
  }

  // ── 2. ASIA: FUJIAN (FPG), 1ª ETR (KASHGAR), XINJIANG, JIANGXI (CCP_CHI), REHE (MAN), TANGGU, RAJ, FILIPPINE ──
  if (fid === 'CHN_FUJIAN') {
    const note =
      '20–22 Novembre 1933: la 19ª Armata della Strada (Li Jishen, Chen Mingshu) proclama a Fuzhou la Repubblica Popolare del Fujian (bicolore rosso–blu con stella gialla). Attiva al 31 dicembre 1933 (verrà soppressa dal KMT a metà gennaio 1934).';
    return {
      ...res,
      o: 'FPG',
      fac: 'Neutrale',
      name: 'Repubblica Popolare del Fujian (Fuzhou — 20 Nov 1933 · Attiva)',
      adminEntity: 'Governo Rivoluzionario Popolare della Repubblica di Cina (19ª Armata · Fuzhou)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG_KASHGAR') {
    const note =
      '12 Novembre 1933: proclamazione a Kashgar della Prima Repubblica del Turkestan Orientale (Repubblica Islamica · Khoja Niyaz / Sabit Damulla, bandiera Kökbayraq azzurro cielo). Al 31 dicembre 1933 controlla il sud-ovest del bacino del Tarim (crollerà nel febbraio 1934).';
    return {
      ...res,
      o: 'ETR_1933',
      fac: 'Neutrale',
      name: 'Prima Repubblica del Turkestan Orientale (Kashgar / Bacino Occidentale del Tarim)',
      adminEntity: 'Repubblica Islamica del Turkestan Orientale (Sabit Damulla / Khoja Niyaz · Kashgar)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      name: fid === 'CHN_XINJIANG_ETR' ? 'Xinjiang Nord-Occidentale (Ili / Tarbagatay / Altay — Sheng Shicai)' : 'Xinjiang — Ürümqi / Hami (Golpe Sheng Shicai 12 Apr 1933)',
      adminEntity: 'Provincia Autonoma del Xinjiang (Gov. Sheng Shicai vs 36ª Div. Hui Ma Zhongying)',
      note: '12 Aprile 1933: golpe di Sheng Shicai ad Ürümqi che depone Jin Shuren. A fine anno lo Xinjiang resta diviso tra Sheng Shicai (nord/Ürümqi), le truppe Hui di Ma Zhongying e la Prima Repubblica del Turkestan Orientale a Kashgar (sud-ovest Tarim).',
    };
  }
  if (fid === 'CHN_JIANGXI') {
    const note =
      '31 Dicembre 1933: la Repubblica Sovietica Cinese (capitale Ruijin) resiste ancora integralmente alla Quinta Campagna di Accerchiamento nazionalista avviata nell’autunno 1933. Anti-anacronismo: evacuazione di Ruijin e Lunga Marcia inizieranno solo nell’ottobre 1934.';
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Soviet Cinese del Jiangxi (Ruijin — 5ª Campagna di Accerchiamento)',
      adminEntity: 'Repubblica Sovietica Cinese (PCC — Capitale Ruijin)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_EAST_HEBEI') {
    const note =
      '31 Maggio 1933 (Tregua di Tanggu): fascia smilitarizzata istituita nel nord-est dell’Hebei a sud della Grande Muraglia fino a Beiping e Tianjin. Anti-anacronismo: il Consiglio Autonomo dell’Hebei Orientale nascerà solo nel novembre 1935.';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      name: 'Hebei Orientale — Zona Smilitarizzata di Tanggu (31 Mag 1933 · ROC)',
      adminEntity: 'Repubblica di Cina — Zona Smilitarizzata di Tanggu (Tregua 31 Mag 1933)',
      note,
      historicalContext: note,
    };
  }
  if (
    fid === 'CHN_GUIZHOU' || fid === 'CHN_SHAANXI' ||
    fid === 'CHN_INNER_MONGOLIA' || fid === 'CHN_INNER_MONGOLIA_WEST' ||
    fid === 'CHN_MEJ_CHAHAR_SOUTH' || fid === 'CHN_MEJ_SHANXI_NORTH' ||
    fid === 'CHN_BEIJING' || fid === 'CHN_HEBEI' || fid === 'CHN_TIANJIN'
  ) {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: '31 Dicembre 1933 (anti-anacronismo): nessun Consiglio dell’Hebei Orientale (1935), nessun Mengjiang (1936–37) e nessuna Lunga Marcia ancora nel Guizhou o nello Shaanxi (Ruijin è ancora intatta).',
    };
  }
  if (MANCHUKUO_FIDS.has(fid)) {
    const isJehol = fid === 'CHN_MAN_JEHOL';
    return {
      ...res,
      o: 'MAN',
      name: isJehol ? 'Rehe / Jehol (Annesso al Manciukuò — Op. Nekka, Mar 1933)' : res.name,
      adminEntity: 'Stato del Manciukuò (Capo Esecutivo Puyi — Pre-Impero Kangde 1° Mar 1934)',
      note: isJehol
        ? 'Gennaio–Marzo 1933 (Operazione Nekka): dopo la presa di Shanhaiguan, Giappone e Manciukuò occupano Chengde (~4 mar) e annettono il Rehe/Jehol allo Stato del Manciukuò (pre-incoronazione imperiale 1° mar 1934).'
        : '31 Dicembre 1933 (anti-anacronismo): ancora Stato del Manciukuò (Puyi Capo Esecutivo; incoronazione Imperatore Kangde solo il 1° marzo 1934).',
    };
  }
  if (fid === 'CHN_TIBET') {
    return {
      ...res,
      o: 'TIB',
      note: '17 Dicembre 1933: morte a Lhasa del 13° Dalai Lama (Thubten Gyatso); il Tibet conserva indipendenza de facto sotto reggenza.',
    };
  }
  if (fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano (Pre-Government of India Act Ago 1935)',
      note: '31 Dicembre 1933 (anti-anacronismo): Sind, Orissa, Birmania e Aden restano parte integrante del British Raj.',
    };
  }
  if (fid.startsWith('PH')) {
    const note =
      '31 Dicembre 1933 (anti-anacronismo): Isole Filippine sotto sovranità diretta statunitense (Governo Insulare). Il Tydings–McDuffie Act sarà firmato solo il 24 marzo 1934 e il Commonwealth entrerà in vigore il 15 novembre 1935.';
    return {
      ...res,
      o: 'USA',
      fac: 'Neutrale',
      adminEntity: 'Isole Filippine — Governo Insulare USA (Pre-Tydings–McDuffie Mar 1934)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. AFRICA & MEDIO ORIENTE: ETIOPIA 100%, LIBIA SEPARATA, MAROCCO, PALESTINA, IRAQ, ARABIA SAUDITA/YEMEN, PERSIA ──
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1933 (anti-anacronismo): l'Impero d'Etiopia (Haile Selassie I) è pienamente sovrano al 100%. Nessun incidente di Walwal (5 dic 1934) né invasione italiana (3 ott 1935).";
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
      note: "31 Dicembre 1933: il Sultanato dell’Aussa conserva autonomia locale nella Dancalia.",
    };
  }
  if (fid.startsWith('LY')) {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania e Cirenaica Italiane (Due Colonie Separate — Pre-Unificazione R.D.L. Dic 1934)',
      note: '31 Dicembre 1933 (anti-anacronismo): Tripolitania e Cirenaica restano formalmente due colonie separate; Italo Balbo è stato nominato governatore a novembre (insediamento gen 1934) e il decreto di unificazione nella Libia Italiana è del dicembre 1934.',
    };
  }
  if (fid.startsWith('MA') && !SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}Febbraio–Marzo 1933: campagna francese del Jbel Saghro nell’Anti-Atlante; la «pacificazione» del sud del Marocco è quasi completa (ultime sacche ridotte a inizio 1934).`,
    };
  }
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}Ottobre 1933: violente proteste e scontri arabi antibritannici a Gerusalemme, Jaffa, Haifa e Nablus per l’aumento dell’immigrazione ebraica.`,
    };
  }
  if (fid.startsWith('IQ')) {
    return {
      ...res,
      o: 'IRQ',
      adminEntity: "Regno d'Iraq (Re Ghazi I dall'8 Set 1933 · Post-Massacro di Simele Ago 1933)",
      note: 'Agosto–Settembre 1933: massacro di Simele contro la minoranza assira nel nord (Dohuk/Mosul) e successione di Re Ghazi I dopo la morte di Re Faysal I (8 set 1933).',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi — Ridenominazione in Iran il 21 Mar 1935)',
      note: '31 Dicembre 1933 (anti-anacronismo): nome internazionale ancora «Persia» fino al marzo 1935 (bandiera Leone e Sole).',
    };
  }
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1933, res);
  }
  if (fid === 'HIST_XX_SAUDI_ARABIA' || fid === 'HIST_XX_SAUDI_ARABIA_NORTHERN_BORDERS_AL_JAWF') {
    return {
      ...res,
      o: 'SAU',
      adminEntity: "Regno dell'Arabia Saudita (Concessione SOCAL 29 Mag 1933 — Pre-Guerra Yemen/Ta'if 1934)",
      note: '29 Maggio 1933: concessione petrolifera con Standard Oil of California (SOCAL). Tensioni crescenti con lo Yemen su Asir e Najran (anti-anacronismo: nessuna guerra aperta né Trattato di Ta’if fino alla primavera 1934).',
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: "Regno Mutawakkilita dello Yemen (Imam Yahya — Pre-Guerra & Ta'if 1934)",
      note: "31 Dicembre 1933 (anti-anacronismo): tensioni di confine con l'Arabia Saudita ma nessuna guerra aperta fino al marzo 1934.",
    };
  }

  // ── 4. AMERICHE: TERRANOVA (NFLD), NICARAGUA LIBERO, HAITI OCCUPATA, LETICIA SdN, CUBA, CHACO CAMPO VÍA ──
  if (fid === 'CA_NL') {
    const note =
      '21 Dicembre 1933: il Newfoundland Act 1933 ottiene l’assenso regio preparando la sospensione del governo parlamentare. Anti-anacronismo: al 31 dicembre 1933 Terranova resta ancora un Dominion autonomo (la Commission of Government entra in funzione solo il 16 febbraio 1934).';
    return {
      ...res,
      o: 'NFLD',
      fac: 'Alleati',
      name: 'Dominion di Terranova (Pre-Commission of Government 16 Feb 1934)',
      adminEntity: 'Dominion di Terranova — Governo Parlamentare Responsabile (F.C. Alderdice)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    const note =
      '2 Gennaio 1933: fine definitiva dell’occupazione militare statunitense (rimosso il layer USA). Il 2 febbraio Sandino firma la pace con il governo Sacasa (anti-anacronismo: Sandino resta in vita fino al 21 febbraio 1934).';
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua (Sovranità Ripristinata — Ritiro Marines USA 2 Gen 1933)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    const note =
      '31 Dicembre 1933 (anti-anacronismo): la Repubblica di Haiti resta ancora sotto occupazione militare degli Stati Uniti (termine definitivo solo il 15 agosto 1934).';
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (1915 – 15 Ago 1934)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'COL_LETICIA') {
    const note =
      '23 Giugno 1933: in base all’Accordo di Ginevra del 25 maggio 1933 (dopo gli scontri di Tarapacá e Güepí), una Commissione Amministrativa della Società delle Nazioni assume il controllo provvisorio del Trapezio di Leticia fino alla restituzione alla Colombia il 19 giugno 1934.';
    return {
      ...res,
      o: 'SDN_LETICIA',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Amministrazione Provvisoria SdN · 1933–1934)',
      adminEntity: 'Società delle Nazioni — Commissione Amministrativa di Leticia (23 Giu 1933 – 19 Giu 1934)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_COLOMBIA') {
    return {
      ...res,
      o: 'COL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Colombia (Accordo di Ginevra — Leticia Temporaneamente alla SdN)',
      note: '31 Dicembre 1933: il Trapezio di Leticia è provvisoriamente amministrato dalla Società delle Nazioni (restituzione alla Colombia il 19 giugno 1934).',
    };
  }
  if (fid === 'HIST_XX_PERU') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Perù (Gen. Óscar R. Benavides dal 30 Apr 1933 · Post-Accordo Leticia)',
      note: '30 Aprile 1933: assassinio del presidente Sánchez Cerro; subentra il gen. Óscar R. Benavides favorendo l’accordo di Ginevra sulla consegna temporanea di Leticia alla SdN.',
    };
  }
  if (fid.startsWith('CU')) {
    return {
      ...res,
      o: 'CUB',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cuba (Governo dei Cento Giorni — Grau San Martín / Batista)',
      note: 'Agosto–Settembre 1933: esilio di Machado (12 ago) e Rivolta dei Sergenti di Batista (4 set). Il governo Grau San Martín abroga unilateralmente l’Emendamento Platt, ma la revoca bilaterale USA avverrà solo il 29 maggio 1934.',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay (Vittoria di Campo Vía 10–11 Dic · Tregua Natalizia Chaco)',
      note: '10 Maggio 1933: dichiarazione formale di guerra alla Bolivia. Dopo l’accerchiamento di due divisioni boliviane a Campo Vía (10–11 dic), entra in vigore una breve tregua natalizia (~19 dic, destinata a scadere ai primi di gennaio 1934).',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia (Post-Sconfitta di Campo Vía 10–11 Dic · Tregua Natalizia Chaco)',
      note: 'Dicembre 1933: grave disfatta boliviana a Campo Vía (10–11 dic) nel Chaco Boreal seguita da breve tregua temporanea di fine anno. Anti-anacronismo: Salamanca resta presidente (Corralito de Villamontes il 27 nov 1934).',
    };
  }

  return res;
}
