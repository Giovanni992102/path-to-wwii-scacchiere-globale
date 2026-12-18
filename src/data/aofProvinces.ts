/**
 * Dettaglio Geocartografico e Toponomastico Storico dell'Africa Occidentale Francese (1936-1941)
 * Gouvernement Général de l'Afrique-Occidentale Française (AOF) & Haut-Commissariat de Dakar
 *
 * Copertura integrale di tutti i territori e colonie federali:
 * - Sénégal (AOF_SN): Capitale coloniale Saint-Louis e capitale federale Dakar; Quatre Communes (cittadinanza piena);
 *   base navale della Marine Nationale, rada della corazzata Richelieu, riserve auree della Banca di Francia,
 *   Battaglia di Dakar / Operazione Menace (23-25 settembre 1940).
 * - Mauritanie (AOF_MR): Territori sahariani nomadi amministrati da Saint-Louis; cerchi militari dell'Adrar e Tagant;
 *   presidi di Atar, Chinguetti, Port-Étienne (Nouadhibou) e Fort-Gouraud (F'dérik); compagnie mehariste.
 * - Soudan Français (AOF_ML): Capitale Bamako sul fiume Niger; città storiche di Tombouctou, Gao, Ségou, Mopti, Kayes;
 *   ferrovia strategica Dakar-Niger; colossale opera idraulica dell'Office du Niger e diga di Sansanding.
 * - Guinée Française (AOF_GN): Capitale Conakry; altipiani del Fouta Djallon; ferrovia transguineana Conakry-Kankan;
 *   fronte nevralgico di contatto e controspionaggio con la roccaforte navale britannica di Freetown (Sierra Leone).
 * - Côte d'Ivoire (AOF_CI): Capitale Abidjan (trasferita da Bingerville); tra il 1932 e il 1947 include la vasta regione
 *   dell'Alta Costa d'Avorio (Haute-Côte d'Ivoire) con Ouagadougou, Bobo-Dioulasso e il regno Mossi del Mogho Naba;
 *   porto lagunare di Vridi, cacao, caffè e legname.
 * - Dahomey (AOF_BJ): Capitale Porto-Novo e scalo marittimo di Cotonou (wharf metallico); antico regno di Abomey;
 *   olio di palma; stretto tra il mandato del Togo francese e la potente colonia britannica della Nigeria (Lagos).
 * - Territoires du Niger & Haute-Volta (AOF_NER_HV): Capitale Niamey sul Niger; Zinder, Agadez, Bilma; Dori nell'Haute-Volta
 *   orientale; carovane transahariane del sale (Azalaï); guarnigioni sahariane e mehariste di frontiera a ridosso del Fezzan
 *   italiano (Libia) e dell'AEF gollista (Ciad / Colonna Leclerc).
 *
 * Dinamica Temporale (Step 0 - 8):
 * - Step 0-1 (1936 - mar 1938): Terza Repubblica e governo del Fronte Popolare (Léon Blum). Governatore Generale Jules Marcel de Coppet.
 *   Allentamento dell'indigénat, riconoscimento dei sindacati indigeni, rappresentanza parlamentare a Parigi (Galandou Diouf).
 * - Step 2-4 (ott 1938 - apr 1939): Riarmo coloniale post-Monaco. Fortificazione e ampliamento della base navale atlantica di Dakar
 *   (batterie pesanti di Cap Manuel e Gorée), addestramento intensivo dei Tirailleurs Sénégalais.
 * - Step 5 (set 1939 - mag 1940): Mobilitazione bellica generale sotto il Governatore Léon Cayla. Invio di decine di battaglioni coloniali
 *   al fronte francese; evacuazione a Dakar delle riserve auree della Banca di Francia, di Polonia e del Belgio; arrivo della corazzata Richelieu.
 * - Step 6 (giu 1940 - ago 1940): Armistizio del 22 giugno 1940. L'Alto Commissario Pierre Boisson schiera fermamente l'AOF con il Regime
 *   di Vichy del Maresciallo Pétain. L'8 luglio 1940 aerosiluranti britannici della portaerei HMS Hermes attaccano la Richelieu a Dakar (Op. Catapult).
 * - Step 7 (set 1940 - mar 1941): 23-25 Settembre 1940: Battaglia di Dakar (Operazione Menace). Flotta anglo-gollista respinta con gravi perdite
 *   (HMS Resolution silurata). Boisson trionfa e Dakar diventa il simbolo della resistenza intransigente di Vichy. Irrigidimento repressivo.
 * - Step 8 (apr 1941): Consolidamento del regime di Pierre Boisson. Blocco aeronavale asfissiante della Royal Navy da Freetown e Lagos;
 *   requisizioni forzate di arachidi, olio di palma e gomma; allarme costante ai confini sahariani dopo le incursioni della Colonna Leclerc da Kufra.
 */

import { ResolvedTerritory, FactionType } from '../types';

function makeResult(
  o: string,
  name: string,
  note?: string,
  fac?: FactionType,
  adminEntity?: string
): ResolvedTerritory {
  return { o, name, note, fac, adminEntity };
}

export interface AOFProvinceInfo {
  id: string;
  iso: string;
  cntrCode: string;
  name: string;
  modernName: string;
  historicalName: string;
  adminTitle: string;
  capital: string;
  region: string;
  historicalToponym: string;
  s0_1: string;
  s2_4: string;
  s5: string;
  s6: string;
  s7: string;
  s8: string;
  getNote: (s: number) => string;
  getHistoricalName: (s: number) => string;
  getAdminTitle: (s: number) => string;
  getSovereign: (s: number) => string;
  getFaction: (s: number) => FactionType;
}

export const AOF_PROVINCES_META: Record<string, AOFProvinceInfo> = {
  AOF_SN: {
    id: 'AOF_SN',
    iso: 'SN',
    cntrCode: 'SN',
    name: 'Senegal',
    modernName: 'République du Sénégal',
    historicalName: 'Colonie du Sénégal & Circonscription de Dakar et Dépendances',
    adminTitle: "Gouvernement Général de l'AOF — Colonie du Sénégal (Dakar)",
    capital: 'Saint-Louis / Dakar',
    region: 'Atlantique',
    historicalToponym: 'Saint-Louis / Dakar / Gorée / Rufisque / Thiès / Kaolack / Ziguinchor',
    s0_1: "Colonia del Senegal e capoluogo federale dell'AOF a Dakar. Sede del Governatore Generale Jules Marcel de Coppet nominato dal Fronte Popolare. Status speciale delle 'Quatre Communes' (Dakar, Gorée, Rufisque, Saint-Louis) i cui abitanti godono della piena cittadinanza francese, rappresentati a Parigi dal deputato Galandou Diouf. Grande porto atlantico di Dakar, aerodromo di Ouakam e capolinea della ferrovia Dakar-Niger; monocultura dell'arachide.",
    s2_4: "Colonia del Senegal (Dakar). Fase di riarmo post-Monaco: potenziamento delle difese costiere di Dakar come base aeronavale primaria della Marine Nationale nell'Atlantico meridionale; installazione delle batterie pesanti a Cap Manuel, isola di Gorée e Yoff; addestramento intensivo dei reggimenti di Tirailleurs Sénégalais.",
    s5: "Colonia del Senegal (settembre 1939 - maggio 1940). Piena mobilitazione bellica sotto il Governatore Léon Cayla: decine di migliaia di soldati senegalesi imbarcati per il fronte metropolitano. Nel giugno 1940 la modernissima corazzata Richelieu ripara a Dakar, dove vengono evacuate e custodite in gran segreto oltre 200 tonnellate d'oro della Banca di Francia, della Banca Nazionale di Polonia e del Belgio.",
    s6: "Colonia del Senegal (giugno - agosto 1940). A seguito dell'armistizio del 22 giugno, il Governatore Generale Pierre Boisson proclama l'obbedienza assoluta al Regime di Vichy e al Maresciallo Pétain. L'8 luglio 1940 aerosiluranti Swordfish della portaerei britannica HMS Hermes attaccano la corazzata Richelieu nella rada di Dakar (Operazione Catapult), immobilizzandone i timoni ma senza affondarla.",
    s7: "Colonia del Senegal (23-25 Settembre 1940: Battaglia di Dakar / Operazione Menace). Una flotta anglo-gollista guidata dall'ammiraglio Cunningham e dal generale Charles de Gaulle tenta di forzare il porto. Pierre Boisson respinge ogni ultimatum ('La France m'a confié Dakar, je la défendrai jusqu'au bout!'). I cannoni da 380 mm della Richelieu, le batterie di terra e il sommergibile Bévéziers infliggono pesanti danni alla flotta alleata (corazzata HMS Resolution silurata, HMS Barham danneggiata), respingendo l'attacco. Dakar si trasforma nel bastione inespugnabile di Vichy in Africa.",
    s8: "Colonia del Senegal (aprile 1941). Consolidamento del regime autoritario di Pierre Boisson e applicazione integrale della 'Révolution Nationale' pétainista. La Royal Navy impone un rigido blocco aeronavale al largo delle coste senegalesi; requisizioni obbligatorie di arachidi, tesseramento civile e sorveglianza militare delle frontiere con l'enclave britannica del Gambia.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_SN'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_SN'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_SN'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_SN'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_SN'].s2_4;
      return AOF_PROVINCES_META['AOF_SN'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Sénégal (AOF — Vichy / Roccaforte di Dakar)';
      if (s >= 5) return 'Sénégal (AOF — Mobilitazione & Base Navale di Dakar)';
      return 'Sénégal (AOF — Saint-Louis & Circonscription de Dakar)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française (Dakar — Pierre Boisson / Vichy)";
      return "Gouvernement Général de l'AOF — Colonie du Sénégal";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_MR: {
    id: 'AOF_MR',
    iso: 'MR',
    cntrCode: 'MR',
    name: 'Mauritania',
    modernName: 'République Islamique de Mauritanie',
    historicalName: 'Colonie de la Mauritanie (Territoire Civil & Cercles Militaires du Sahara)',
    adminTitle: "Gouvernement Général de l'AOF — Colonie de la Mauritanie",
    capital: 'Saint-Louis (amministrazione) / Atar',
    region: 'Sahara',
    historicalToponym: 'Saint-Louis / Port-Étienne / Atar / Chinguetti / Fort-Gouraud / Tidjikja / Kaédi',
    s0_1: "Colonia della Mauritania, amministrata congiuntamente dalla residenza di Saint-Louis in Senegal. Territorio sahariano suddiviso in cerchi civili fluviali a sud e cerchi militari a nord (Adrar, Tagant, Inchiri, Hodh). Controllo francese affidato alle compagnie mehariste indigene a dorso di dromedario; porto peschereccio e scalo aeropostale dell'Aéropostale a Port-Étienne (Nouadhibou).",
    s2_4: "Colonia della Mauritania. Pattugliamento delle piste carovaniere verso il Marocco e il Sahara Spagnolo (Rio de Oro); presidi fortificati ad Atar e Chinguetti; pacificazione delle tribù nomadi maure e controllo dei traffici carovanieri.",
    s5: "Colonia della Mauritania (settembre 1939 - maggio 1940). Arruolamento di meharisti e goumiers per la sorveglianza delle rotte di confine; protezione della baia del Levriero a Port-Étienne come scalo di sicurezza per i convogli marittimi atlantici.",
    s6: "Colonia della Mauritania (giugno - agosto 1940). Il governatore coloniale applica l'ordine di Pierre Boisson allineando la Mauritania a Vichy. Rafforzamento dei posti di blocco a nord verso il Rio de Oro spagnolo e a est verso i territori sahariani algerini.",
    s7: "Colonia della Mauritania (autunno 1940). A seguito della vittoria di Vichy a Dakar, la Mauritania costituisce il cuscinetto di sicurezza settentrionale per la rada di Dakar contro possibili incursioni di reparti speciali della Francia Libera o britannici. Presidio meharista a Fort-Gouraud e Atar.",
    s8: "Colonia della Mauritania (aprile 1941). Isolamento della rada di Port-Étienne causato dal blocco aeronavale britannico. Economia limitata alla pastorizia nomade transumante, alla raccolta della gomma arabica e al sale delle saline costiere.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_MR'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_MR'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_MR'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_MR'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_MR'].s2_4;
      return AOF_PROVINCES_META['AOF_MR'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Mauritanie (AOF — Vichy / Territoire Saharien)';
      return 'Mauritanie (AOF — Cercles Militaires du Sahara & Port-Étienne)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Colonie de Mauritanie (Vichy)";
      return "Gouvernement Général de l'AOF — Colonie de la Mauritanie";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_ML: {
    id: 'AOF_ML',
    iso: 'ML',
    cntrCode: 'ML',
    name: 'Mali',
    modernName: 'République du Mali',
    historicalName: 'Colonie du Soudan Français (Haut-Sénégal et Niger)',
    adminTitle: "Gouvernement Général de l'AOF — Colonie du Soudan Français (Bamako)",
    capital: 'Bamako',
    region: 'Sahel',
    historicalToponym: 'Bamako / Tombouctou / Gao / Ségou / Kayes / Mopti / Sikasso / Sansanding',
    s0_1: "Colonia del Sudan Francese (capitale Bamako sul fiume Niger). Spina dorsale geografica ed economica dell'AOF, collegata alla costa atlantica dalla ferrovia strategica Dakar-Niger. Sono in pieno svolgimento i grandi lavori dell'Office du Niger promossi da Émile Bélime con la costruzione della diga di Sansanding per irrigare il delta interno del Niger e produrre riso e cotone su scala industriale.",
    s2_4: "Colonia del Sudan Francese (Bamako). Espansione delle infrastrutture lungo l'ansa del Niger e scali fluviali commerciali a Mopti, Tombouctou e Gao; snodo centrale di reclutamento dei reggimenti di fanteria dei Tirailleurs Soudanais per i quadri d'oltremare dell'esercito francese.",
    s5: "Colonia del Sudan Francese (settembre 1939 - maggio 1940). Sforzo bellico prioritario: fornitura forzata di cereali, cotone e decine di migliaia di fanti soudanais inviati al fronte in Francia. Nodo di transito logistico tra la costa atlantica e il bacino del lago Ciad.",
    s6: "Colonia del Sudan Francese (giugno - agosto 1940). Il governatore coloniale recepisce le direttive di Pierre Boisson e si allinea al Regime di Vichy; sgomento nelle caserme e nei villaggi per le notizie dei massacri razziali di prigionieri neri perpetrati dalla Wehrmacht a Chasselay e sul fronte francese.",
    s7: "Colonia del Sudan Francese (autunno 1940). Chiusura totale della frontiera orientale: il confinante Ciad e l'Africa Equatoriale Francese (AEF) sono passati nell'agosto 1940 sotto il controllo della Francia Libera di Félix Éboué e De Gaulle. Il confine del Sudan Francese diventa zona militare sorvegliata per bloccare la penetrazione gaullista.",
    s8: "Colonia del Sudan Francese (aprile 1941). Difficoltà economiche per il blocco atlantico; la costruzione della diga di Sansanding subisce rallentamenti per mancanza di carburante e pezzi di ricambio. Imposizione di requisizioni forzate di riso e miglio per rifornire le guarnigioni fedeli a Pétain a Dakar e sulla costa.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_ML'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_ML'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_ML'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_ML'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_ML'].s2_4;
      return AOF_PROVINCES_META['AOF_ML'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Soudan Français (AOF — Vichy / Bamako)';
      if (s >= 5) return 'Soudan Français (AOF — Mobilitazione & Office du Niger)';
      return 'Soudan Français (AOF — Bamako, Ségou & Tombouctou)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Soudan Français (Vichy)";
      return "Gouvernement Général de l'AOF — Colonie du Soudan Français";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_GN: {
    id: 'AOF_GN',
    iso: 'GN',
    cntrCode: 'GN',
    name: 'Guinea',
    modernName: 'République de Guinée',
    historicalName: 'Colonie de la Guinée Française (Rivières du Sud)',
    adminTitle: "Gouvernement Général de l'AOF — Colonie de la Guinée Française (Conakry)",
    capital: 'Conakry',
    region: 'Golfe de Guinée',
    historicalToponym: 'Conakry / Kindia / Kankan / Mamou / Labé / Boké / Macenta',
    s0_1: "Colonia della Guinea Francese (capitale Conakry). Territorio montuoso del massiccio del Fouta Djallon, sorgente dei fiumi Niger, Senegal e Gambia. Economia fondata sulle piantagioni di banane, caffè e caucciù, collegate al porto marittimo di Conakry dalla ferrovia transguineana fino a Kankan.",
    s2_4: "Colonia della Guinea Francese. Rilevamenti geologici sui depositi di bauxite e ferro delle isole de Los; ammodernamento delle banchine portuali di Conakry e addestramento delle guarnigioni indigene di fanteria coloniale.",
    s5: "Colonia della Guinea Francese (settembre 1939 - maggio 1940). Mobilitazione di contigenti militari guineani e derrate per la Francia in guerra. Conakry opera come porto di rifornimento ausiliario per i convogli mercantili atlantici.",
    s6: "Colonia della Guinea Francese (giugno - agosto 1940). Il governatore si allinea al Regime di Vichy sotto la guida di Pierre Boisson. Posizione geografica assai delicata: confina a sud con la Sierra Leone britannica, sede della strategica base navale imperiale di Freetown.",
    s7: "Colonia della Guinea Francese (autunno 1940). Dopo la battaglia di Dakar, la Guinea diventa il fronte caldo dello spionaggio e delle provocazioni confinarie: la vicinanza tra Conakry e Freetown scatena una guerra clandestina tra i servizi segreti britannici (SOE) e la polizia coloniale di Vichy per sventare defezioni gaulliste.",
    s8: "Colonia della Guinea Francese (aprile 1941). Rigido blocco marittimo britannico imposto dalla marina di Freetown: paralisi delle esportazioni di frutta e minerali. Presidio armato sui passi montani del Fouta Djallon e fortificazioni costiere a guardia di Conakry.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_GN'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_GN'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_GN'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_GN'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_GN'].s2_4;
      return AOF_PROVINCES_META['AOF_GN'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Guinée Française (AOF — Vichy / Conakry)';
      return 'Guinée Française (AOF — Fouta Djallon & Conakry)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Guinée Française (Vichy)";
      return "Gouvernement Général de l'AOF — Colonie de la Guinée Française";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_CI: {
    id: 'AOF_CI',
    iso: 'CI',
    cntrCode: 'CI',
    name: "Côte d'Ivoire",
    modernName: 'République de Côte d\'Ivoire',
    historicalName: "Colonie de la Côte d'Ivoire (incluse la Haute-Côte d'Ivoire 1932–1947)",
    adminTitle: "Gouvernement Général de l'AOF — Colonie de la Côte d'Ivoire (Abidjan)",
    capital: 'Abidjan',
    region: 'Golfe de Guinée',
    historicalToponym: 'Abidjan / Grand-Bassam / Bouaké / Ouagadougou / Bobo-Dioulasso / Sassandra',
    s0_1: "Colonia della Costa d'Avorio (capitale Abidjan dal 1934). A seguito dello smembramento della Haute-Volta nel settembre 1932, incorpora la vasta regione dell'Alta Costa d'Avorio comprendente Ouagadougou, Bobo-Dioulasso e il popolo Mossi del Mogho Naba. Grande polo di piantagione (cacao, caffè, legname di mogano e banane); avvio degli scavi del canale di Vridi per collegare la laguna Ébrié all'oceano.",
    s2_4: "Colonia della Costa d'Avorio. Prosecuzione della ferrovia Abidjan-Niger verso Bobo-Dioulasso; espansione delle piantagioni private dei coloni europei e reclutamento di manodopera indigena regolata dal regime dell'indigénat.",
    s5: "Colonia della Costa d'Avorio (settembre 1939 - maggio 1940). Partecipazione allo sforzo bellico francese con contingenti di soldati e massicci carichi di cacao, caffè e legname per la madrepatria in guerra.",
    s6: "Colonia della Costa d'Avorio (giugno - agosto 1940). Passaggio sotto il Regime di Vichy per ordine di Pierre Boisson. Confine delicato a est con la Gold Coast britannica (Ghana) e a ovest con la Liberia; fermento tra le popolazioni dell'interno favorevoli agli Alleati.",
    s7: "Colonia della Costa d'Avorio (autunno 1940). Il governatore coloniale reprime con durezza le correnti favorevoli a De Gaulle; contatti segreti tra il Mogho Naba Kom II a Ouagadougou e le autorità britanniche della Gold Coast; sorveglianza militare delle piantagioni.",
    s8: "Colonia della Costa d'Avorio (aprile 1941). Crisi economica causata dal blocco navale britannico che impedisce le esportazioni di cacao; requisizioni coatte di gomma selvatica e cereali per rifornire la roccaforte di Dakar; completamento forzato di piste militari verso il Sahel.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_CI'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_CI'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_CI'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_CI'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_CI'].s2_4;
      return AOF_PROVINCES_META['AOF_CI'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return "Côte d'Ivoire (AOF — Vichy / Abidjan)";
      return "Côte d'Ivoire (AOF — Abidjan, Grand-Bassam & Haute-Côte d'Ivoire)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Côte d'Ivoire (Vichy)";
      return "Gouvernement Général de l'AOF — Colonie de la Côte d'Ivoire";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_BJ: {
    id: 'AOF_BJ',
    iso: 'BJ',
    cntrCode: 'BJ',
    name: 'Benin',
    modernName: 'République du Bénin',
    historicalName: 'Colonie du Dahomey (Établissements Français du Golfe de Bénin)',
    adminTitle: "Gouvernement Général de l'AOF — Colonie du Dahomey (Porto-Novo)",
    capital: 'Porto-Novo / Cotonou',
    region: 'Golfe de Guinée',
    historicalToponym: 'Porto-Novo / Cotonou / Ouidah / Abomey / Parakou / Grand-Popo',
    s0_1: "Colonia del Dahomey (capitale Porto-Novo, scalo atlantico a Cotonou con pontile / wharf metallico). Territorio dello storico regno di Dahomey (Abomey). Principale esportatore di olio di palma e palmisti nell'AOF, trasportati dalla ferrovia dell'Oceano fino a Parakou; vivace ceto intellettuale indigeno ('Quartiere Latino dell'Africa').",
    s2_4: "Colonia del Dahomey. Sviluppo delle cooperative agricole e dei centri di lavorazione dell'olio di palma; fedeltà all'amministrazione coloniale francese e reclutamento nei battaglioni di Tirailleurs Dahoméens.",
    s5: "Colonia del Dahomey (settembre 1939 - maggio 1940). Massiccia esportazione di grassi vegetali e lubrificanti per l'industria degli armamenti francese; mobilitazione di contingenti indigeni inviati in Francia.",
    s6: "Colonia del Dahomey (giugno - agosto 1940). Allineamento al Regime di Vichy deciso da Pierre Boisson. Stretto in una morsa geografica critica: a ovest il Togo francese e a est la sterminata colonia della Nigeria britannica (con la capitale Lagos a brevissima distanza).",
    s7: "Colonia del Dahomey (autunno 1940). Blocco e chiusura totale della frontiera con la Nigeria imposti dai britannici di Lagos. Presidio armato di marinai e tirailleurs a Porto-Novo e Cotonou nel timore di incursioni o sbarchi da parte delle forze navali britanniche.",
    s8: "Colonia del Dahomey (aprile 1941). Soffocamento delle attività commerciali per l'impossibilità di esportare l'olio di palma via mare; intensa propaganda della 'Révolution Nationale' del Maresciallo Pétain promossa dall'amministrazione di Vichy tra le comunità urbane.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_BJ'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_BJ'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_BJ'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_BJ'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_BJ'].s2_4;
      return AOF_PROVINCES_META['AOF_BJ'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Dahomey (AOF — Vichy / Porto-Novo & Cotonou)';
      return 'Dahomey (AOF — Porto-Novo, Cotonou & Abomey)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Colonie du Dahomey (Vichy)";
      return "Gouvernement Général de l'AOF — Colonie du Dahomey";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_BF: {
    id: 'AOF_BF',
    iso: 'BF',
    cntrCode: 'BF',
    name: 'Burkina Faso',
    modernName: 'République du Burkina Faso',
    historicalName: 'Colonie de la Haute-Volta (Démembrée 1932–1947 / Haute-Côte d\'Ivoire)',
    adminTitle: "Gouvernement Général de l'AOF — Région de Haute-Volta (Ouagadougou & Bobo-Dioulasso)",
    capital: 'Ouagadougou / Bobo-Dioulasso',
    region: 'Sahel',
    historicalToponym: 'Ouagadougou / Bobo-Dioulasso / Koudougou / Ouahigouya / Kaya / Fada N\'Gourma / Banfora / Dédougou',
    s0_1: "Territorio dell'Haute-Volta, ufficialmente soppressa e smembrata il 5 settembre 1932 (la porzione centrale e meridionale dei Mossi è aggregata alla Costa d'Avorio come 'Haute-Côte d'Ivoire', il nord al Sudan e l'est al Niger). Residenza dinastica a Ouagadougou del Mogho Naba Kom II, venerato re dei Mossi; polo economico a Bobo-Dioulasso, capolinea dei cantieri ferroviari della Régie Abidjan-Niger. Il Fronte Popolare (1936) e il Governatore Jules Marcel de Coppet allentano il duro codice dell'indigénat; il Mogho Naba Kom II promuove continue petizioni diplomatiche a Parigi chiedendo la ricostituzione dell'Alta Volta come colonia autonoma in virtù dei centomila veterani mossi della Grande Guerra.",
    s2_4: "Territorio dell'Haute-Volta (Haute-Côte d'Ivoire). Prosecuzione forzata dei binari della ferrovia Abidjan-Niger verso Bobo-Dioulasso per drenare manodopera e merci agricole verso la costa; reclutamento massiccio nei reggimenti di Tirailleurs Sénégalais di migliaia di soldati mossi a sostegno della madrepatria in vista delle crescenti tensioni belliche in Europa.",
    s5: "Territorio dell'Haute-Volta (settembre 1939 - maggio 1940). Piena mobilitazione bellica: oltre 15.000 fanti mossi partono per il fronte francese combattendo sulla Somme e sull'Aisne. L'amministrazione impone tributi straordinari e la consegna obbligatoria di derrate (miglio, sorgo, sesamo) e carichi di bestiame per assicurare la sussistenza delle truppe imperiali dell'AOF.",
    s6: "Territorio dell'Haute-Volta (giugno - agosto 1940). Con l'armistizio del 22 giugno 1940, l'amministrazione coloniale si sottomette agli ordini di Pierre Boisson e si allinea al Regime di Vichy. Ripristino del lavoro forzato coatto e rigida applicazione dell'indigénat; controllo militare sulla residenza reale del Mogho Naba a Ouagadougou per reprimere ogni simpatia filo-alleata.",
    s7: "Territorio dell'Haute-Volta (autunno 1940). Nodo nevralgico della guerra clandestina: emissari britannici della Gold Coast (Ghana) e agenti della Francia Libera di De Gaulle cercano di persuadere il Mogho Naba Kom II a guidare la ribellione dei Mossi contro Vichy. Kom II, pur rifiutando le imposizioni pétainiste, sceglie una condotta prudente di boicottaggio passivo per preservare la popolazione dalle cruente rappresaglie militari di Boisson.",
    s8: "Territorio dell'Haute-Volta (aprile 1941). Sigillata la frontiera con la Gold Coast britannica: paralisi delle rotte storiche di esportazione del bestiame e delle carovane del sale. L'amministrazione di Vichy intensifica le requisizioni coatte di burro di karité, cotone e cereali per sostenere la piazzaforte navale di Dakar sotto blocco britannico; migliaia di giovani mossi fuggono clandestinamente nella boscaglia verso i territori inglesi.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_BF'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_BF'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_BF'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_BF'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_BF'].s2_4;
      return AOF_PROVINCES_META['AOF_BF'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Haute-Volta (AOF — Vichy / Région Mossi & Ouagadougou)';
      if (s >= 5) return 'Haute-Volta (AOF — Mobilitazione Tirailleurs Mossi)';
      return 'Haute-Volta (AOF — Cercles de Ouagadougou & Bobo-Dioulasso)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Cercle de Ouagadougou (Vichy)";
      return "Gouvernement Général de l'AOF — Haute-Côte d'Ivoire (Ouagadougou)";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

  AOF_NER: {
    id: 'AOF_NER',
    iso: 'NE',
    cntrCode: 'NE',
    name: 'Niger',
    modernName: 'République du Niger',
    historicalName: 'Colonie du Niger (Territoires Militaires du Sahara)',
    adminTitle: "Gouvernement Général de l'AOF — Colonie du Niger (Niamey)",
    capital: 'Niamey / Zinder',
    region: 'Sahel',
    historicalToponym: 'Niamey / Zinder / Agadez / Bilma / Tahoua / Maradi / N\'Guigmi',
    s0_1: "Colonia del Niger (capitale Niamey sul fiume Niger). Spazio desertico e saheliano strategico di cerniera tra l'AOF, il Ciad e il Sahara centrale. Perno del commercio transahariano con le carovane Azalaï del sale tra i massicci dell'Air e le saline sahariane di Bilma; difesa delle piste affidata ai reparti meharisti e alle guardie di frontiera indigene.",
    s2_4: "Colonia del Niger. Consolidamento dei posti sahariani dell'Air, del Kaouar e del Tibesti; attenta sorveglianza delle frontiere settentrionali a ridosso del Fezzan libico, militarizzato dalle truppe dell'Italia fascista.",
    s5: "Colonia del Niger (settembre 1939 - maggio 1940). Rinforzo dei presidi sahariani lungo il confine libico (Fort de Madama e Bilma); fornitura di bestiame e contingenti di truppe coloniali per la difesa della Francia.",
    s6: "Colonia del Niger (giugno - agosto 1940). Dopo la dichiarazione di guerra dell'Italia fascista (10 giugno 1940) e l'armistizio, il Niger resta fedele al Regime di Vichy per ordine di Pierre Boisson, schierando i propri reparti a guardia della frontiera libica.",
    s7: "Colonia del Niger (autunno 1940). Posizione di accerchiamento strategico: ad est la colonia del Ciad è passata sotto la Francia Libera di Félix Éboué e De Gaulle (agosto 1940), mentre a sud la confinante Nigeria britannica è schierata con gli Alleati; il Niger pétainista si trova isolato nel cuore del Sahel.",
    s8: "Colonia del Niger (aprile 1941). Stato di massimo allarme lungo il confine sahariano orientale a seguito della vittoriosa offensiva della Colonna Leclerc della Francia Libera (presa dell'oasi di Kufra nel marzo 1941). Le guarnigioni sahariane di Agadez, Bilma e Zinder sono consegnate a una rigida vigilanza difensiva.",
    getNote: (s: number) => {
      if (s >= 8) return AOF_PROVINCES_META['AOF_NER'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_NER'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_NER'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_NER'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_NER'].s2_4;
      return AOF_PROVINCES_META['AOF_NER'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 6) return 'Niger (AOF — Vichy / Niamey & Agadez)';
      return 'Niger (AOF — Niamey, Zinder & Azalaï di Bilma)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Colonie du Niger (Vichy)";
      return "Gouvernement Général de l'AOF — Colonie du Niger";
    },
    getSovereign: (s: number) => (s >= 6 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 6 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },
  AOF_TG: {
    id: 'AOF_TG',
    iso: 'TG',
    cntrCode: 'TG',
    name: 'Togo',
    modernName: 'République Togolaise',
    historicalName: 'Territoire du Togo (Mandat de la Société des Nations sous administration française)',
    adminTitle: 'Commissariat de la République au Togo (Lomé — Mandat SDN)',
    capital: 'Lomé',
    region: 'Golfe de Guinée',
    historicalToponym: 'Lomé / Aného / Kpalimé / Atakpamé / Sokodé / Bassar / Mango',
    s0_1: "Territorio del Togo sotto mandato di Classe B della Società delle Nazioni affidato alla Francia (capitale Lomé, dotata di grande pontile/wharf atlantico e capolinea delle tre linee ferroviarie per Aného, Blitta e Kpalimé). A seguito del ripristino dell'autonomia amministrativa e finanziaria sotto il Fronte Popolare (1936-1937), il Commissario della Repubblica Montagné e poi Léonce Jore applicano le riforme sociali e tutelano l'economia esportatrice di cacao, caffè, copra e olio di palma.",
    s2_4: "Territorio del Togo sotto mandato francese. Reazione patriottica contro l'irredentismo e la propaganda coloniale della Germania nazista che reclama la restituzione dell'ex Togo tedesco ('Kolonien zurück'): notabili togolesi, commercianti e veterani fondano a Lomé il 'Cercle des Amitiés Françaises' per ribadire la fedeltà alla Francia democratica e rigettare le dottrine razziali hitleriane.",
    s5: "Territorio del Togo (settembre 1939 - maggio 1940). Piena mobilitazione bellica: reclutamento di battaglioni di Tirailleurs e riservisti togolesi per la difesa della Repubblica; ferreo controllo statale sulle esportazioni agricole e sorveglianza costiera nel Golfo di Guinea contro possibili incursioni di corsari e sommergibili tedeschi.",
    s6: "Territorio del Togo (giugno - agosto 1940). Dopo l'armistizio del 22 giugno 1940, il Governatore Léonce Jore si sottomette agli ordini dell'Alto Commissario Pierre Boisson a Dakar e allinea il mandato al Regime di Vichy. Stretto a ovest dalla Gold Coast britannica e dal Togoland britannico, il territorio subisce l'immediata chiusura delle frontiere e il blocco delle rotte commerciali deciso dalle autorità britanniche di Accra.",
    s7: "Territorio del Togo (autunno 1940 - marzo 1941). Conseguenze della battaglia di Dakar: irrigidimento dell'amministrazione pétainista a Lomé, giuramento di fedeltà al Maresciallo Pétain e rigida sorveglianza poliziesca sui simpatizzanti gollisti e sui commercianti locali. La Royal Navy britannica sigilla il litorale impedendo l'approdo delle navi da carico; penuria di manufatti importati e sviluppo del contrabbando lungo il confine del fiume Volta.",
    s8: "Territorio del Togo (aprile 1941 - 1942). Fase di massima pressione di Vichy sotto la direzione del governatore Jean-François Saliceti: applicazione della 'Révolution Nationale', requisizioni obbligatorie di mais, olio di palma e cotone per rifornire la piazzaforte di Dakar soggetta al blocco alleato; lavoro forzato coatto e divieto di espatrio. Centinaia di giovani togolesi fuggono nella Gold Coast per arruolarsi nelle Forze della Francia Libera (FFL).",
    getNote: (s: number) => {
      if (s >= 37)
        return "27 Aprile – 31 Dicembre 1960 (Repubblica Togolese Sovrana): cessa l'Amministrazione Fiduciaria ONU affidata alla Francia e nasce lo Stato indipendente del Togo con capitale Lomé sotto la guida del primo Presidente Sylvanus Olympio (CUT), ammesso all'ONU il 20 settembre 1960.";
      if (s >= 35)
        return "27 Aprile – 31 Dicembre 1958 (Repubblica Autonoma del Togo · Tutelle ONU · Vittoria CUT): alle elezioni legislative supervisionate dall'ONU del 27 aprile 1958 trionfa il Comitato dell'Unità Togolese (CUT) di Sylvanus Olympio, che diviene Primo Ministro avviando il Togo fiduciario verso la piena indipendenza dal 1960 nell'ambito dell'Amministrazione Fiduciaria ONU (Quinta Repubblica Francese).";
      if (s >= 33)
        return "30 Agosto – 31 Dicembre 1956 (Repubblica Autonoma del Togo · Union Française): in attuazione della Loi-Cadre Defferre e con decreto del 24/30 agosto 1956, nasce la République autonome du Togo sotto amministrazione associata della Francia (confermata dal referendum del 28 ottobre 1956 a favore dell'autonomia nell'Unione Francese, pur contestato dal CUT e dall'ONU); Primo Ministro è Nicolas Grunitzky (PTP) a Lomé.";
      if (s >= 19)
        return "Dal 13 dicembre 1946 il Togo francese è posto sotto Amministrazione Fiduciaria delle Nazioni Unite (Territoire sous Tutelle de l'ONU) affidata alla Francia e integrato come Territoire Associé dell'Union Française, con Assemblea Rappresentativa del Togo guidata da Sylvanus Olympio.";
      if (s >= 17)
        return "Territorio del Togo (aprile 1945 — Vittoria Alleata & Verso la Tutela ONU). Con la caduta imminente del Terzo Reich e la conferenza istitutiva delle Nazioni Unite a San Francisco, il Togo francese si prepara alla storica transizione dal Mandato di Classe B della defunta Società delle Nazioni al regime di Tutela ONU. La rinascita della vita politica e civica (in particolare con il Comité de l'Unité Togolaise - CUT guidato da figure di spicco come Sylvanus Olympio) pone le basi per la futura emancipazione e autonomia istituzionale nel quadro della cooperazione con gli Alleati.";
      if (s >= 15)
        return "Territorio del Togo (1944 — GPRF & Esercito di Liberazione). Sulla scia della storica Conferenza di Brazzaville (febbraio 1944) e della Liberazione di Parigi (agosto 1944), il Togo è retto dal Governo Provvisorio della Repubblica Francese (GPRF) di Charles de Gaulle. I contingenti di Tirailleurs togolais combattono con la 1ª Armata francese (Armée B del generale de Lattre de Tassigny) nella campagna d'Alsazia e dei Vosgi per la totale liberazione della madrepatria.";
      if (s >= 12)
        return "Territorio del Togo (febbraio - novembre 1943 — Amministrazione CFLN). Con la creazione ad Algeri del Comité Français de Libération Nationale (CFLN) presieduto congiuntamente da Charles de Gaulle e Henri Giraud, il nuovo governatore Albert Mercadier assume il governo a Lomé. Riaperti i porti e riprese le relazioni commerciali regolari con la Gran Bretagna e gli Stati Uniti; abrogata la legislazione autoritaria e discriminatoria di Vichy e piena mobilitazione agricola per le forze alleate in Africa e nel Mediterraneo.";
      if (s >= 11)
        return "Territorio del Togo (23 novembre 1942 — Ralliement dell'AOF agli Alleati). A seguito degli sbarchi dell'Operazione Torch in Nordafrica e degli accordi Darlan-Clark ad Algeri, il Governatore Generale Pierre Boisson a Dakar annuncia l'adesione ufficiale di tutta l'Africa Occidentale Francese e del mandato del Togo al fronte alleato. Cessano tutte le misure ostili con la confinante Gold Coast britannica, la Royal Navy revoca il blocco navale del litorale e il pontile di Lomé torna a operare a pieno ritmo a supporto dell'Alleanza.";
      if (s >= 8) return AOF_PROVINCES_META['AOF_TG'].s8;
      if (s >= 7) return AOF_PROVINCES_META['AOF_TG'].s7;
      if (s >= 6) return AOF_PROVINCES_META['AOF_TG'].s6;
      if (s >= 5) return AOF_PROVINCES_META['AOF_TG'].s5;
      if (s >= 2) return AOF_PROVINCES_META['AOF_TG'].s2_4;
      return AOF_PROVINCES_META['AOF_TG'].s0_1;
    },
    getHistoricalName: (s: number) => {
      if (s >= 37) return 'Repubblica Togolese (Indipendenza 27 Aprile 1960 · Pres. Sylvanus Olympio — Lomé)';
      if (s >= 35) return 'République Autonome du Togo (Tutelle ONU · PM Sylvanus Olympio, 27 Apr 1958)';
      if (s >= 33) return 'République Autonome du Togo (Tutelle ONU · Associato all\'Union Française, 30 Ago 1956)';
      if (s >= 19) return "Togo Français (Territoire sous Tutelle de l'ONU — Union Française, Lomé)";
      if (s >= 17) return 'Togo Français (GPRF — Mandat SDN & Verso la Tutela ONU)';
      if (s >= 15) return 'Togo Français (GPRF — Armée de la Libération)';
      if (s >= 12) return 'Togo Français (CFLN — Rallié aux Alliés / Gouverneur Mercadier)';
      if (s >= 11) return 'Togo Français (AOF — Rallié aux Alliés / Accord Boisson, 23 Novembre 1942)';
      if (s >= 6) return 'Togo Français (AOF — Vichy / Mandat SDN & Lomé)';
      if (s >= 5) return 'Togo Français (Mandat SDN — Mobilitazione Bellica)';
      if (s >= 2) return 'Togo Français (Mandat SDN — Amitiés Françaises contre Revendications Allemandes)';
      return 'Togo Français (Mandat de la Société des Nations — Lomé)';
    },
    getAdminTitle: (s: number) => {
      if (s >= 37) return 'République Togolaise — Presidente Sylvanus Olympio (Lomé · Indipendenza 27 Apr 1960)';
      if (s >= 35) return 'République Autonome du Togo (Tutelle ONU · PM Sylvanus Olympio — Lomé)';
      if (s >= 33) return 'République Autonome du Togo (PM Nicolas Grunitzky · Alto Commissariato Francese — Union Française, Lomé)';
      if (s >= 19) return 'Quatrième République (Union Française) — Commissariat de la République au Togo (Lomé)';
      if (s >= 15) return 'Gouvernement Provisoire de la République Française (GPRF) — Commissariat de la République au Togo';
      if (s >= 12) return 'Comité Français de Libération Nationale (CFLN) — Territoire du Togo (Lomé)';
      if (s >= 11) return 'Haut-Commissariat de France en Afrique — Territoire du Togo (Lomé — Rallié aux Alliés)';
      if (s >= 6) return "Haut-Commissariat de l'Afrique Française — Territoire sous Mandat du Togo (Vichy)";
      return 'Commissariat de la République Française au Togo (Mandat de la Société des Nations — Lomé)';
    },
    getSovereign: (s: number) => (s >= 37 ? 'TOG' : s >= 19 ? 'FRA' : s >= 6 && s < 11 ? 'VIC_AOF' : 'F_AOF'),
    getFaction: (s: number) => (s >= 37 ? ('Neutrale' as FactionType) : s >= 6 && s < 11 ? ('Fantoccio' as FactionType) : ('Alleati' as FactionType)),
  },

};

// Aliases per lookup rapido
AOF_PROVINCES_META['SN'] = AOF_PROVINCES_META['AOF_SN'];
AOF_PROVINCES_META['SEN'] = AOF_PROVINCES_META['AOF_SN'];
AOF_PROVINCES_META['SENEGAL'] = AOF_PROVINCES_META['AOF_SN'];

AOF_PROVINCES_META['MR'] = AOF_PROVINCES_META['AOF_MR'];
AOF_PROVINCES_META['MRT'] = AOF_PROVINCES_META['AOF_MR'];
AOF_PROVINCES_META['MAURITANIA'] = AOF_PROVINCES_META['AOF_MR'];
AOF_PROVINCES_META['MAURITANIE'] = AOF_PROVINCES_META['AOF_MR'];

AOF_PROVINCES_META['ML'] = AOF_PROVINCES_META['AOF_ML'];
AOF_PROVINCES_META['MLI'] = AOF_PROVINCES_META['AOF_ML'];
AOF_PROVINCES_META['MALI'] = AOF_PROVINCES_META['AOF_ML'];
AOF_PROVINCES_META['SOUDAN'] = AOF_PROVINCES_META['AOF_ML'];
AOF_PROVINCES_META['FRENCH SUDAN'] = AOF_PROVINCES_META['AOF_ML'];

AOF_PROVINCES_META['GN'] = AOF_PROVINCES_META['AOF_GN'];
AOF_PROVINCES_META['GIN'] = AOF_PROVINCES_META['AOF_GN'];
AOF_PROVINCES_META['GUINEA'] = AOF_PROVINCES_META['AOF_GN'];
AOF_PROVINCES_META['GUINEE'] = AOF_PROVINCES_META['AOF_GN'];
AOF_PROVINCES_META['FRENCH GUINEA'] = AOF_PROVINCES_META['AOF_GN'];

AOF_PROVINCES_META['CI'] = AOF_PROVINCES_META['AOF_CI'];
AOF_PROVINCES_META['CIV'] = AOF_PROVINCES_META['AOF_CI'];
AOF_PROVINCES_META['IVORY COAST'] = AOF_PROVINCES_META['AOF_CI'];
AOF_PROVINCES_META["COTE D'IVOIRE"] = AOF_PROVINCES_META['AOF_CI'];
AOF_PROVINCES_META["CÔTE D'IVOIRE"] = AOF_PROVINCES_META['AOF_CI'];

AOF_PROVINCES_META['BJ'] = AOF_PROVINCES_META['AOF_BJ'];
AOF_PROVINCES_META['BEN'] = AOF_PROVINCES_META['AOF_BJ'];
AOF_PROVINCES_META['BENIN'] = AOF_PROVINCES_META['AOF_BJ'];
AOF_PROVINCES_META['DAHOMEY'] = AOF_PROVINCES_META['AOF_BJ'];

AOF_PROVINCES_META['BF'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['BFA'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['BURKINA FASO'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['UPPER VOLTA'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['HAUTE-VOLTA'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['HAUTE VOLTA'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['OUAGADOUGOU'] = AOF_PROVINCES_META['AOF_BF'];
AOF_PROVINCES_META['BOBO-DIOULASSO'] = AOF_PROVINCES_META['AOF_BF'];

AOF_PROVINCES_META['NE'] = AOF_PROVINCES_META['AOF_NER'];
AOF_PROVINCES_META['NER'] = AOF_PROVINCES_META['AOF_NER'];
AOF_PROVINCES_META['NIGER'] = AOF_PROVINCES_META['AOF_NER'];
AOF_PROVINCES_META['NIAMEY'] = AOF_PROVINCES_META['AOF_NER'];
AOF_PROVINCES_META['AOF_NER_HV'] = AOF_PROVINCES_META['AOF_NER'];
AOF_PROVINCES_META['TG'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TGO'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TOGO'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TOGOLAND'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['FRENCH TOGOLAND'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['FRENCH_TOGOLAND'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TOGO FRANÇAIS'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TOGO_FRANÇAIS'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TOGO FRANCAIS'] = AOF_PROVINCES_META['AOF_TG'];
AOF_PROVINCES_META['TOGO_FRANCAIS'] = AOF_PROVINCES_META['AOF_TG'];


/**
 * Risolutore timeline-sensitive per le Colonie e i Territori dell'AOF (1936-1941).
 */
// Wrapper dinamico per l'adesione dell'AOF agli Alleati (23 novembre 1942, accordo Boisson-Darlan)
const FRENCH_COMMUNITY_1959_META: Record<string, { title: string; admin: string; note: string }> = {
  AOF_SN: {
    title: 'Federazione del Mali — Repubblica del Senegal (Fédération du Mali · Comunità Francese, 17 Gen / 4 Apr 1959 · Capitale Dakar)',
    admin: 'Communauté française — Fédération du Mali (Capitale Dakar · PM Modibo Keïta · Pres. Ass. Léopold Sédar Senghor · Bandiera MLI_FED_1959)',
    note: '17 Gennaio / 4 Aprile – 31 Dicembre 1959 (Federazione del Mali — Comunità Francese): le repubbliche autonome del Senegal e della Repubblica Sudanese (Mali) si uniscono nella Fédération du Mali con capitale federale Dakar e bandiera tricolore verde-giallo-rosso con maschera Dogon kanaga adottata il 4 aprile 1959 (Alto Volta e Dahomey si ritirano prima della ratifica d\'aprile). Al 31 dic 1959 la Federazione resta unita nella Comunità Francese negoziando l\'indipendenza del 1960 (scissione solo il 20 ago 1960).',
  },
  AOF_ML: {
    title: 'Federazione del Mali — Repubblica Sudanese / Mali (Fédération du Mali · Comunità Francese, 17 Gen / 4 Apr 1959 · Bamako)',
    admin: 'Communauté française — Fédération du Mali (PM Federale Modibo Keïta · Capitale Dakar · Bandiera con maschera kanaga MLI_FED_1959)',
    note: '17 Gennaio / 4 Aprile – 31 Dicembre 1959 (Federazione del Mali — Comunità Francese): la Repubblica Sudanese (ex Sudan Francese) si federa con il Senegal nella Fédération du Mali (Modibo Keïta Primo Ministro federale, capitale Dakar; bandiera kanaga del 4 aprile 1959), negoziando l\'indipendenza nell\'ambito della Comunità Francese (resterà unita al Senegal fino al 20 agosto 1960).',
  },
  AOF_MR: {
    title: 'Repubblica Islamica di Mauritania (Comunità Francese · Bandiera Verde-Oro del 1° Aprile 1959 · Nouakchott)',
    admin: 'Communauté française — République Islamique de Mauritanie (PM Moktar Ould Daddah · Bandiera MRT_1959 · Indipendenza solo 28 Nov 1960)',
    note: '1° Aprile – 31 Dicembre 1959 (Comunità Francese): la Repubblica autonoma di Mauritania guidata da Moktar Ould Daddah adotta il 1° aprile 1959 la bandiera verde con mezzaluna e stella giallo oro (`MRT_1959`), restando nella Comunità Francese fino al 28 novembre 1960.',
  },
  AOF_BJ: {
    title: 'Repubblica del Dahomey (Comunità Francese · Ritiro dalla Fed. Mali & Bandiera del 16 Novembre 1959 · Porto-Novo)',
    admin: 'Communauté française — République du Dahomey (PM Hubert Maga · Bandiera BEN_1959 · Indipendenza solo 1° Ago 1960)',
    note: '16 Novembre – 31 Dicembre 1959 (Comunità Francese): dopo essersi ritirato a marzo–aprile dalla progettata Federazione del Mali prima della ratifica, il Dahomey (PM Hubert Maga) adotta il 16 novembre 1959 la propria bandiera verde-giallo-rosso (`BEN_1959`), restando nella Comunità Francese fino al 1° agosto 1960.',
  },
  AOF_CI: {
    title: 'Repubblica della Costa d\'Avorio (Comunità Francese · Bandiera del 3 Dicembre 1959 · Abidjan)',
    admin: 'Communauté française — République de Côte d\'Ivoire (PM Félix Houphouët-Boigny · Bandiera CIV_1959 · Indipendenza solo 7 Ago 1960)',
    note: '3 – 31 Dicembre 1959 (Comunità Francese): la Repubblica autonoma guidata da Félix Houphouët-Boigny (promotore del Conseil de l\'Entente a maggio 1959) adotta il 3 dicembre 1959 il tricolore verticale arancione-bianco-verde (`CIV_1959`), restando nella Comunità Francese fino al 7 agosto 1960.',
  },
  AOF_BF: {
    title: 'Repubblica dell\'Alto Volta (Comunità Francese · Ritiro dalla Fed. Mali & Bandiera del 9 Dicembre 1959 · Ouagadougou)',
    admin: 'Communauté française — République de Haute-Volta (PM Maurice Yaméogo · Bandiera HVO_1959 · Indipendenza solo 5 Ago 1960)',
    note: '9 – 31 Dicembre 1959 (Comunità Francese): ritiratosi prima della ratifica d\'aprile dalla Federazione del Mali per aderire al Conseil de l\'Entente con Abidjan, l\'Alto Volta (Maurice Yaméogo) adotta il 9 dicembre 1959 il tricolore orizzontale nero-bianco-rosso (`HVO_1959`), restando nella Comunità Francese fino al 5 agosto 1960.',
  },
  AOF_NER: {
    title: 'Repubblica del Niger (Comunità Francese · Bandiera del 23 Novembre 1959 · Niamey)',
    admin: 'Communauté française — République du Niger (PM Hamani Diori · Bandiera NER_1959 · Indipendenza solo 3 Ago 1960)',
    note: '23 Novembre – 31 Dicembre 1959 (Comunità Francese): la Repubblica autonoma del Niger guidata da Hamani Diori adotta il 23 novembre 1959 il tricolore arancione-bianco-verde con disco solare (`NER_1959`), restando nella Comunità Francese fino al 3 agosto 1960.',
  },
};

const FRENCH_COMMUNITY_1958_META: Record<string, { title: string; admin: string; note: string }> = {
  AOF_ML: {
    title: 'Repubblica Sudanese / Mali (République Soudanaise — Stato Autonomo della Comunità Francese, 24 Novembre 1958 · Bamako)',
    admin: 'Communauté française — République Soudanaise (Modibo Keïta · 24 Nov 1958)',
    note: '24 Novembre – 31 Dicembre 1958: approvato il referendum della Quinta Repubblica del 28 settembre, l\'ex Sudan Francese proclama il 24 novembre 1958 la République Soudanaise quale Repubblica autonoma membro della Comunità Francese sotto Modibo Keïta (bandiera autonoma adottata solo nel 1959).',
  },
  AOF_SN: {
    title: 'Repubblica del Senegal (République du Sénégal — Stato Autonomo della Comunità Francese, 25 Novembre 1958 · Dakar)',
    admin: 'Communauté française — République du Sénégal (Léopold Sédar Senghor & Mamadou Dia · 25 Nov 1958)',
    note: '25 Novembre – 31 Dicembre 1958: votato il "Sì" al referendum del 28 settembre, il Senegal proclama il 25 novembre 1958 la République du Sénégal quale Repubblica autonoma nella Comunità Francese sotto Léopold Sédar Senghor e Mamadou Dia.',
  },
  AOF_MR: {
    title: 'Repubblica Islamica di Mauritania (Stato Autonomo della Comunità Francese, 28 Novembre 1958 · Nouakchott)',
    admin: 'Communauté française — République Islamique de Mauritanie (Moktar Ould Daddah · 28 Nov 1958)',
    note: '28 Novembre – 31 Dicembre 1958: l\'Assemblea di Nouakchott proclama il 28 novembre 1958 la République Islamique de Mauritanie quale Repubblica autonoma nella Comunità Francese sotto Moktar Ould Daddah (la bandiera verde con mezzaluna sarà adottata solo nel 1959).',
  },
  AOF_BJ: {
    title: 'Repubblica del Dahomey (République du Dahomey — Stato Autonomo della Comunità Francese, 4 Dicembre 1958 · Porto-Novo)',
    admin: 'Communauté française — République du Dahomey (Sourou-Migan Apithy · 4 Dic 1958)',
    note: '4 – 31 Dicembre 1958: proclamata il 4 dicembre 1958 la République du Dahomey quale Stato autonomo della Comunità Francese guidato da Sourou-Migan Apithy.',
  },
  AOF_CI: {
    title: 'Repubblica della Costa d\'Avorio (République de Côte d\'Ivoire — Stato Autonomo della Comunità Francese, 4 Dicembre 1958 · Abidjan)',
    admin: 'Communauté française — République de Côte d\'Ivoire (Félix Houphouët-Boigny · 4 Dic 1958)',
    note: '4 – 31 Dicembre 1958: su impulso di Félix Houphouët-Boigny, sostenitore dell\'associazione franco-africana, il 4 dicembre 1958 viene proclamata la République de Côte d\'Ivoire nella Comunità Francese.',
  },
  AOF_BF: {
    title: 'Repubblica dell\'Alto Volta (République de Haute-Volta — Stato Autonomo della Comunità Francese, 11 Dicembre 1958 · Ouagadougou)',
    admin: 'Communauté française — République de Haute-Volta (Maurice Yaméogo · 11 Dic 1958)',
    note: '11 – 31 Dicembre 1958: proclamata l\'11 dicembre 1958 la République de Haute-Volta quale Stato autonomo membro della Comunità Francese sotto Maurice Yaméogo.',
  },
  AOF_NER: {
    title: 'Repubblica del Niger (République du Niger — Stato Autonomo della Comunità Francese, 18 Dicembre 1958 · Niamey)',
    admin: 'Communauté française — République du Niger (Hamani Diori · 18 Dic 1958)',
    note: '18 – 31 Dicembre 1958: dopo la campagna referendaria di settembre e le elezioni di dicembre vinte da Hamani Diori, il 18 dicembre 1958 viene proclamata la République du Niger nella Comunità Francese.',
  },
};

const AOF_1960_META: Record<string, { owner: string; title: string; admin: string; note: string }> = {
  AOF_SN: {
    owner: 'SEN',
    title: 'Repubblica del Senegal (Indipendenza 20 Agosto 1960 · Scissione Federazione del Mali · Pres. Léopold Sédar Senghor)',
    admin: 'République du Sénégal — Presidente Léopold Sédar Senghor (Dakar · Scissione Federazione del Mali, 20 Ago 1960)',
    note: "20 Agosto – 31 Dicembre 1960 (Repubblica del Senegal Sovrana): il 20 giugno 1960 la Federazione del Mali (Senegal + Sudan Francese) ottiene l'indipendenza dalla Francia, ma il 20 agosto 1960 il Senegal si ritira proclamando la propria repubblica sovrana sotto Léopold Sédar Senghor (PM Mamadou Dia) e adottando la bandiera verde-giallo-rossa con stella verde (SEN_1960; ONU 28 settembre 1960).",
  },
  AOF_ML: {
    owner: 'MLI',
    title: 'Repubblica del Mali (Indipendenza Federazione 20 Giu · Repubblica del Mali 22 Set 1960 · Pres. Modibo Keïta)',
    admin: 'République du Mali — Presidente Modibo Keïta (Bamako · Ex Sudan Francese · Bandiera Kanaga MLI_FED_1959 fino al Mar 1961)',
    note: "20 Giugno / 22 Settembre – 31 Dicembre 1960 (Repubblica del Mali Sovrana): ottenuta l'indipendenza con il Senegal nella Federazione del Mali (20 giugno), dopo la secessione senegalese del 20 agosto l'ex Sudan Francese proclama il 22 settembre 1960 la Repubblica del Mali sotto Modibo Keïta (capitale Bamako; ONU 28 settembre). Continua a sventolare la bandiera verde-oro-rossa con il kanaga nero (MLI_FED_1959, rimosso solo il 1° marzo 1961).",
  },
  AOF_BJ: {
    owner: 'BEN',
    title: 'Repubblica del Dahomey (Indipendenza 1° Agosto 1960 · Pres. Hubert Maga — Porto-Novo)',
    admin: 'République du Dahomey — Presidente Hubert Maga (Porto-Novo / Cotonou · Indipendenza 1° Ago 1960)',
    note: "1° Agosto – 31 Dicembre 1960 (Repubblica del Dahomey Sovrana): il Dahomey (odierno Benin) conquista la piena indipendenza dalla Francia il 1° agosto 1960 sotto il Presidente Hubert Maga ed entra all'ONU il 20 settembre 1960 (bandiera panafricana BEN_1959).",
  },
  AOF_NER: {
    owner: 'NER',
    title: 'Repubblica del Niger (Indipendenza 3 Agosto 1960 · Pres. Hamani Diori — Niamey)',
    admin: 'République du Niger — Presidente Hamani Diori (Niamey · Indipendenza 3 Ago 1960)',
    note: "3 Agosto – 31 Dicembre 1960 (Repubblica del Niger Sovrana): il Niger conquista la piena indipendenza dalla Francia il 3 agosto 1960 sotto la presidenza di Hamani Diori ed è ammesso all'ONU il 20 settembre 1960 (bandiera NER_1959 con disco solare arancio).",
  },
  AOF_BF: {
    owner: 'HVO',
    title: "Repubblica dell'Alto Volta (Indipendenza 5 Agosto 1960 · Pres. Maurice Yaméogo — Ouagadougou)",
    admin: 'République de Haute-Volta — Presidente Maurice Yaméogo (Ouagadougou · Indipendenza 5 Ago 1960)',
    note: "5 Agosto – 31 Dicembre 1960 (Repubblica dell'Alto Volta Sovrana): l'Alto Volta ottiene la piena indipendenza dalla Francia il 5 agosto 1960 sotto il Presidente Maurice Yaméogo, entrando all'ONU il 20 settembre 1960 (tricolore nero-bianco-rosso HVO_1959).",
  },
  AOF_CI: {
    owner: 'CIV',
    title: "Repubblica della Costa d'Avorio (Indipendenza 7 Agosto 1960 · Pres. Félix Houphouët-Boigny — Abidjan)",
    admin: "République de Côte d'Ivoire — Presidente Félix Houphouët-Boigny (Abidjan · Indipendenza 7 Ago 1960)",
    note: "7 Agosto – 31 Dicembre 1960 (Repubblica della Costa d'Avorio Sovrana): Félix Houphouët-Boigny proclama l'indipendenza piena il 7 agosto 1960 (capitale Abidjan, leader del Conseil de l'Entente; ONU 20 settembre 1960; tricolore arancio-bianco-verde CIV_1959).",
  },
  AOF_MR: {
    owner: 'MRT',
    title: 'Repubblica Islamica di Mauritania (Indipendenza 28 Novembre 1960 · PM Moktar Ould Daddah — Nouakchott)',
    admin: 'République Islamique de Mauritanie — Primo Ministro Moktar Ould Daddah (Nouakchott · Indipendenza 28 Nov 1960)',
    note: "28 Novembre – 31 Dicembre 1960 (Repubblica Islamica di Mauritania Sovrana): il 28 novembre 1960 la Mauritania ottiene la piena indipendenza dalla Francia sotto Moktar Ould Daddah (capitale Nouakchott; rivendicazioni irredentiste del Marocco e veto sovietico ritardano l'ingresso all'ONU fino all'ottobre 1961; bandiera verde con mezzaluna e stella oro MRT_1959).",
  },
};

for (const item of new Set(Object.values(AOF_PROVINCES_META))) {
  if (item.id === 'AOF_TG') {
    // Togo dispone di dettagli toponomastici, storici e amministrativi dedicati passo per passo (Step 0-37)
    continue;
  }
  const origSov = item.getSovereign.bind(item);
  const origFac = item.getFaction.bind(item);
  const origHist = item.getHistoricalName.bind(item);
  const origAdmin = item.getAdminTitle.bind(item);
  const origNote = item.getNote.bind(item);

  item.getSovereign = (s: number) =>
    s >= 37 && AOF_1960_META[item.id]
      ? AOF_1960_META[item.id].owner
      : s >= 35 && item.id === 'AOF_GN'
      ? 'GUI'
      : s >= 19
      ? 'FRA'
      : s >= 11
      ? 'F_AOF'
      : origSov(s);
  item.getFaction = (s: number) =>
    s >= 37 && AOF_1960_META[item.id]
      ? ('Neutrale' as FactionType)
      : s >= 35 && item.id === 'AOF_GN'
      ? ('Neutrale' as FactionType)
      : s >= 11
      ? ('Alleati' as FactionType)
      : origFac(s);
  const histBase = item.historicalName || item.historicalToponym || item.name;
  item.getHistoricalName = (s: number) => {
    if (s >= 55 && item.id === 'AOF_MR') {
      return 'Repubblica Islamica di Mauritania (Golpe Col. Ould Salek 10 Lug · Tregua Polisario 12 Lug 1978)';
    }
    if (s >= 51 && item.id === 'AOF_NER') {
      return 'Repubblica del Niger (Golpe Militare Ten. Col. Seyni Kountché · 15 Aprile 1974)';
    }
    if (s >= 49 && item.id === 'AOF_BJ') {
      return 'Repubblica del Dahomey (Colpo di Stato Militare Magg. Mathieu Kérékou · 26 Ottobre 1972)';
    }
    if (s >= 63 && item.id === 'AOF_ML') {
      return 'Repubblica del Mali (Sentenza CIG Agacher 22 Dic 1986 — Disputa Chiusa · Moussa Traoré)';
    }
    if (s >= 62 && item.id === 'AOF_ML') {
      return 'Repubblica del Mali (Guerra di Natale Striscia di Agacher · 25–30 Dic 1985 · Moussa Traoré)';
    }
    if (s >= 45 && item.id === 'AOF_ML') {
      return 'Repubblica del Mali (Golpe Militare Ten. Moussa Traoré — CMLN, 19 Novembre 1968)';
    }
    if (s >= 64 && item.id === 'AOF_BF') {
      return 'Burkina Faso (Golpe Blaise Compaoré & Assassinio Thomas Sankara · 15 Ott 1987 · BFA_1984 Invariata)';
    }
    if (s >= 63 && item.id === 'AOF_BF') {
      return 'Burkina Faso (Sentenza CIG Agacher 22 Dic 1986 — Disputa Chiusa · Thomas Sankara · BFA_1984)';
    }
    if (s >= 62 && item.id === 'AOF_BF') {
      return 'Burkina Faso (Guerra di Natale Striscia di Agacher 25–30 Dic 1985 · Thomas Sankara · BFA_1984)';
    }
    if (s >= 61 && item.id === 'AOF_BF') {
      return 'Burkina Faso (Ridenominato da Alto Volta il 4 Agosto 1984 · Thomas Sankara · BFA_1984)';
    }
    if (s >= 61 && item.id === 'AOF_GN') {
      return 'Repubblica di Guinea (Golpe Militare Col. Lansana Conté · 3 Aprile 1984 · CMRN)';
    }
    if (s >= 60 && item.id === 'AOF_BF') {
      return "Repubblica dell'Alto Volta (Colpo di Stato Rivoluzionario Cap. Thomas Sankara · 4 Agosto 1983 · Pre-Burkina Faso 1984)";
    }
    if (s >= 57 && item.id === 'AOF_BF') {
      return "Repubblica dell'Alto Volta (Golpe Militare Col. Saye Zerbo · 25 Novembre 1980)";
    }
    if (s >= 43 && item.id === 'AOF_BF') {
      return "Repubblica dell'Alto Volta (Colpo di Stato Militare Ten. Col. Sangoulé Lamizana · 3 Gennaio 1966)";
    }
    if (s >= 42 && item.id === 'AOF_BJ') {
      return 'Repubblica del Dahomey (Colpi di Stato Militari del Gen. Christophe Soglo · 29 Nov & 22 Dic 1965)';
    }
    if (s >= 37 && AOF_1960_META[item.id]) {
      return AOF_1960_META[item.id].title;
    }
    if (s >= 36 && FRENCH_COMMUNITY_1959_META[item.id]) {
      return FRENCH_COMMUNITY_1959_META[item.id].title;
    }
    if (s >= 35) {
      if (item.id === 'AOF_GN') {
        return 'Repubblica di Guinea (Indipendenza Sovrana 2 Ottobre 1958 · Pres. Ahmed Sékou Touré — Conakry)';
      }
      if (FRENCH_COMMUNITY_1958_META[item.id]) {
        return FRENCH_COMMUNITY_1958_META[item.id].title;
      }
    }
    return s >= 19
      ? item.id === 'AOF_BF'
        ? 'Territoire de la Haute-Volta (Ricostituito il 4 Settembre 1947 — Union Française, AOF)'
        : `${histBase} (AOF — Territoire d'Outre-Mer, Union Française)`
      : s >= 11
      ? `${histBase} (AOF — Rallié aux Alliés / Accord Boisson, 23 Novembre 1942)`
      : origHist(s);
  };
  item.getAdminTitle = (s: number) => {
    if (s >= 55 && item.id === 'AOF_MR') {
      return 'République Islamique de Mauritanie — CMRN Col. Mustafa Ould Salek (Golpe 10 Lug 1978 · Nouakchott)';
    }
    if (s >= 51 && item.id === 'AOF_NER') {
      return 'République du Niger — Conseil Militaire Suprême (Ten. Col. Seyni Kountché · 15 Apr 1974)';
    }
    if (s >= 49 && item.id === 'AOF_BJ') {
      return 'République du Dahomey — Presidente Magg. Mathieu Kérékou (Governo Militare Rivoluzionario · 26 Ott 1972)';
    }
    if (s >= 63 && item.id === 'AOF_ML') {
      return 'République du Mali — Presidente Gen. Moussa Traoré (Bamako · Sentenza CIG Agacher 22 Dic 1986)';
    }
    if (s >= 62 && item.id === 'AOF_ML') {
      return 'République du Mali — Presidente Gen. Moussa Traoré (Bamako · Guerra di Natale Agacher 25–30 Dic 1985)';
    }
    if (s >= 45 && item.id === 'AOF_ML') {
      return 'République du Mali — Comité Militaire de Libération Nationale (CMLN · Ten. Moussa Traoré · Golpe 19 Nov 1968)';
    }
    if (s >= 64 && item.id === 'AOF_BF') {
      return 'Burkina Faso (Golpe Blaise Compaoré & Assassinio Thomas Sankara · 15 Ott 1987 · BFA_1984 Invariata)';
    }
    if (s >= 63 && item.id === 'AOF_BF') {
      return 'Burkina Faso — Cap. Thomas Sankara (Ouagadougou · Sentenza CIG Agacher 22 Dic 1986 · BFA_1984)';
    }
    if (s >= 62 && item.id === 'AOF_BF') {
      return 'Burkina Faso — Cap. Thomas Sankara (Ouagadougou · Guerra di Natale Agacher 25–30 Dic 1985 · BFA_1984)';
    }
    if (s >= 61 && item.id === 'AOF_BF') {
      return 'Burkina Faso — Cap. Thomas Sankara / CNR (Ouagadougou · Ridenominazione & Bandiera BFA_1984 · 4 Ago 1984)';
    }
    if (s >= 61 && item.id === 'AOF_GN') {
      return 'République de Guinée — CMRN Col. Lansana Conté (Conakry · Golpe 3 Apr 1984)';
    }
    if (s >= 60 && item.id === 'AOF_BF') {
      return 'République de Haute-Volta — Cap. Thomas Sankara / CNR (Ouagadougou · Golpe 4 Ago 1983 · Pre-Burkina Faso Ago 1984)';
    }
    if (s >= 57 && item.id === 'AOF_BF') {
      return 'République de Haute-Volta — Col. Saye Zerbo / CMRPN (Ouagadougou · Golpe 25 Nov 1980)';
    }
    if (s >= 43 && item.id === 'AOF_BF') {
      return 'République de Haute-Volta — Presidente Ten. Col. Sangoulé Lamizana (Ouagadougou · Golpe 3 Gen 1966)';
    }
    if (s >= 42 && item.id === 'AOF_BJ') {
      return 'République du Dahomey — Presidente Gen. Christophe Soglo (Cotonou / Porto-Novo · Golpe 22 Dic 1965)';
    }
    if (s >= 37 && AOF_1960_META[item.id]) {
      return AOF_1960_META[item.id].admin;
    }
    if (s >= 36 && FRENCH_COMMUNITY_1959_META[item.id]) {
      return FRENCH_COMMUNITY_1959_META[item.id].admin;
    }
    if (s >= 35) {
      if (item.id === 'AOF_GN') {
        return 'République de Guinée — Presidente Ahmed Sékou Touré (Conakry · 82° Membro ONU 12 Dic 1958)';
      }
      if (FRENCH_COMMUNITY_1958_META[item.id]) {
        return FRENCH_COMMUNITY_1958_META[item.id].admin;
      }
    }
    return s >= 19
      ? item.id === 'AOF_BF'
        ? "Quatrième République (Union Française) — Territoire de la Haute-Volta (AOF — Ouagadougou)"
        : "Quatrième République (Union Française) — Haut-Commissariat de l'AOF (Dakar — René Barthes)"
      : s >= 11
      ? 'Haut-Commissariat de France en Afrique (Dakar — Pierre Boisson rallié aux Alliés)'
      : origAdmin(s);
  };
  item.getNote = (s: number) => {
    if (s >= 55 && item.id === 'AOF_MR') {
      return "10 Luglio – 31 Dicembre 1978 (Repubblica Islamica di Mauritania — Golpe Ould Salek & Tregua Polisario): logorato dal conflitto nel Sahara Occidentale, il Presidente Moktar Ould Daddah viene deposto il 10 luglio 1978 da un golpe militare incruento guidato dal col. Mustafa Ould Salek (seguito il 12 luglio dalla tregua unilaterale del Fronte Polisario verso la sola Mauritania).";
    }
    if (s >= 51 && item.id === 'AOF_NER') {
      return "15 Aprile – 31 Dicembre 1974 (Repubblica del Niger — Golpe di Seyni Kountché): il 15 aprile 1974 il Ten. Col. Seyni Kountché depone con un colpo di Stato militare il Presidente Hamani Diori (al potere dal 1960) durante la gravissima siccità del Sahel, instaurando il Consiglio Militare Supremo a Niamey.";
    }
    if (s >= 49 && item.id === 'AOF_BJ') {
      return "26 Ottobre – 31 Dicembre 1972 (Repubblica del Dahomey — Golpe di Mathieu Kérékou): il 26 ottobre 1972 il Maggiore Mathieu Kérékou guida un colpo di Stato militare a Cotonou rovesciando il Consiglio Presidenziale civile di Justin Ahomadégbé e instaurando un governo militare nazionalista (il Paese assumerà il nome Benin solo nel 1975).";
    }
    if (s >= 63 && item.id === 'AOF_ML') {
      return "22 Dicembre 1986 (Repubblica del Mali — Sentenza CIG sulla Striscia di Agacher): la Corte Internazionale di Giustizia dell'Aia pronuncia la sentenza definitiva che ripartisce in modo paritetico (~50/50) la Striscia di Agacher tra Mali (settore occidentale) e Burkina Faso (settore orientale, inclusa Beli), chiudendo permanentemente la disputa della Guerra di Natale del 1985.";
    }
    if (s >= 62 && item.id === 'AOF_ML') {
      return "25–30 Dicembre 1985 (Repubblica del Mali — Guerra di Natale nella Striscia di Agacher): il 25 dicembre 1985 scoppiano brevi combattimenti armati tra Mali (Pres. Moussa Traoré) e Burkina Faso lungo la contesa Striscia di Agacher al confine settentrionale; il cessate il fuoco ANAD del 30 dicembre congela le posizioni in attesa del verdetto della Corte Internazionale di Giustizia del dicembre 1986.";
    }
    if (s >= 45 && item.id === 'AOF_ML') {
      return "19 Novembre – 31 Dicembre 1968 (Repubblica del Mali — Golpe di Moussa Traoré): il 19 novembre 1968 ufficiali dell'esercito guidati dal Ten. Moussa Traoré rovesciano il Presidente socialista Modibo Keïta a Bamako, sciolgono il governo e instaurano il Comité Militaire de Libération Nationale (CMLN).";
    }
    if (s >= 64 && item.id === 'AOF_BF') {
      return 'Burkina Faso (Golpe Blaise Compaoré & Assassinio Thomas Sankara · 15 Ott 1987 · BFA_1984 Invariata)';
    }
    if (s >= 63 && item.id === 'AOF_BF') {
      return "22 Dicembre 1986 (Burkina Faso — Sentenza CIG sulla Striscia di Agacher): la Corte Internazionale di Giustizia dell'Aia assegna definitivamente al Burkina Faso la metà orientale (incl. Beli) e al Mali la metà occidentale della Striscia di Agacher, chiudendo ogni ostilità sotto il Presidente Thomas Sankara (che governa ancora fino all'ott 1987 · bandiera BFA_1984).";
    }
    if (s >= 62 && item.id === 'AOF_BF') {
      return "25–30 Dicembre 1985 (Burkina Faso — Guerra di Natale nella Striscia di Agacher): tra il 25 e il 30 dicembre 1985 il Burkina Faso di Thomas Sankara e il Mali combattono la 'Guerra di Natale' per la sovranità sulla Striscia di Agacher fino alla tregua mediata dall'ANAD il 30 dicembre (spartizione definitiva CIG nel dicembre 1986 · bandiera BFA_1984).";
    }
    if (s >= 61 && item.id === 'AOF_BF') {
      return "4 Agosto – 31 Dicembre 1984 (Burkina Faso — Thomas Sankara): nel primo anniversario della rivoluzione del capitano Thomas Sankara, la Repubblica dell'Alto Volta viene ufficialmente rinominata Burkina Faso («Terra degli uomini integri») e adotta la bandiera bicolore rosso-verde con stella gialla al centro (BFA_1984).";
    }
    if (s >= 61 && item.id === 'AOF_GN') {
      return "26 Marzo / 3 Aprile – 31 Dicembre 1984 (Repubblica di Guinea — Golpe Conté): dopo la morte dello storico presidente Ahmed Sékou Touré (26 marzo), il 3 aprile 1984 un colpo di Stato militare guidato dal col. Lansana Conté instaura il Comitato Militare di Risanamento Nazionale (CMRN) a Conakry.";
    }
    if (s >= 60 && item.id === 'AOF_BF') {
      return "4 Agosto – 31 Dicembre 1983 (Repubblica dell'Alto Volta — Golpe Rivoluzionario di Thomas Sankara): il 4 agosto 1983 il capitano Thomas Sankara depone il magg. Jean-Baptiste Ouédraogo istituendo il Consiglio Nazionale della Rivoluzione (CNR) a Ouagadougou. Il Paese mantiene ancora la denominazione ufficiale di Repubblica dell'Alto Volta fino al 4 agosto 1984 (quando diventerà Burkina Faso).";
    }
    if (s >= 57 && item.id === 'AOF_BF') {
      return "25 Novembre – 31 Dicembre 1980 (Repubblica dell'Alto Volta — Golpe di Saye Zerbo): dopo mesi di scioperi dei sindacati e crisi sociale a Ouagadougou, il 25 novembre 1980 il Col. Saye Zerbo guida un colpo di Stato militare incruento che depone il Presidente Sangoulé Lamizana e istituisce il Comitato Militare di Ripresa per il Progresso Nazionale (CMRPN; il Paese sarà ridenominato Burkina Faso solo nel 1984).";
    }
    if (s >= 43 && item.id === 'AOF_BF') {
      return "3 Gennaio – 31 Dicembre 1966 (Repubblica dell'Alto Volta — Golpe di Sangoulé Lamizana): a seguito dello sciopero generale e delle proteste sindacali contro l'austerità di Maurice Yaméogo a Ouagadougou, il 3 gennaio 1966 il Capo di Stato Maggiore Ten. Col. Sangoulé Lamizana depone Yaméogo, sospende la Costituzione e scioglie l'Assemblea Nazionale assumendo la guida del governo militare.";
    }
    if (s >= 42 && item.id === 'AOF_BJ') {
      return "29 Novembre – 22 Dicembre 1965 (Repubblica del Dahomey — Colpi di Stato di Christophe Soglo): il 29 novembre 1965 il Gen. Christophe Soglo costringe alle dimissioni il Presidente Sourou-Migan Apithy e il PM Justin Ahomadégbé, e il 22 dicembre 1965 assume direttamente la Presidenza con una giunta militare sospendendo la Costituzione e i partiti politici a Porto-Novo/Cotonou.";
    }
    if (s >= 37 && AOF_1960_META[item.id]) {
      return AOF_1960_META[item.id].note;
    }
    if (s >= 36 && FRENCH_COMMUNITY_1959_META[item.id]) {
      return FRENCH_COMMUNITY_1959_META[item.id].note;
    }
    if (s >= 35) {
      if (item.id === 'AOF_GN') {
        return "2 Ottobre – 31 Dicembre 1958 (Repubblica di Guinea Sovrana): al referendum costituzionale francese del 28 settembre 1958 la Guinea di Ahmed Sékou Touré vota in massa 'No' (95,2%), unica in AOF/AEF, conquistando l'indipendenza immediata il 2 ottobre 1958. Adotta il tricolore verticale rosso-giallo-verde il 10 novembre 1958 ed è ammessa all'ONU il 12 dicembre 1958.";
      }
      if (FRENCH_COMMUNITY_1958_META[item.id]) {
        return FRENCH_COMMUNITY_1958_META[item.id].note;
      }
    }
    return s >= 19
      ? item.id === 'AOF_BF'
        ? "Con la Legge n. 47-1707 del 4 settembre 1947 il Parlamento francese ricostituisce il Territorio dell'Alta Volta (Territoire de la Haute-Volta) nei confini del 1932, staccandolo da Costa d'Avorio, Sudan Francese e Niger all'interno dell'AOF e dell'Union Française."
        : `Territoire d'Outre-Mer dell'Africa Occidentale Francese (AOF — ${item.capital}) integrato nell'Union Française ai sensi della Costituzione della Quarta Repubblica (27 ottobre 1946), dopo l'abolizione del lavoro forzato (Legge Houphouët-Boigny, aprile 1946) e dello statuto dell'indigénat sotto l'Alto Commissario René Barthes a Dakar.`
      : s >= 11
      ? `Il 23 novembre 1942, a seguito degli sbarchi alleati dell'Operazione Torch in Nordafrica e dell'accordo Darlan-Clark ad Algeri, il Governatore Generale dell'AOF Pierre Boisson a Dakar annuncia l'adesione ufficiale dell'intera Africa Occidentale Francese allo schieramento alleato, aprendo il porto strategico e le basi aeree di Dakar alla marina e all'aviazione alleata per la caccia antisommergibile nell'Atlantico.`
      : origNote(s);
  };
}

export function resolveAOFProvince(
  arg1: any,
  arg2?: any,
  arg3?: any,
  arg4?: string
): ResolvedTerritory | null {
  let s = 0;
  let rawId = '';
  let props: any = {};
  let rawName = '';

  if (typeof arg1 === 'number') {
    s = arg1;
    rawId = String(arg2 || '');
    props = arg3 || {};
    rawName = arg4 || String(props.NAME || props.name || props.shapeName || props.HISTORICAL_NAME || '');
  } else if (typeof arg1 === 'object' && arg1 !== null) {
    const ft = arg1;
    s = typeof arg2 === 'number' ? arg2 : 0;
    props = ft.properties || {};
    rawId = String(ft.id || props.id || props.shapeISO || props.ISO || props.CNTR_CODE || '');
    rawName = String(props.NAME || props.name || props.shapeName || props.HISTORICAL_NAME || arg4 || '');
  } else {
    rawId = String(arg1 || '');
    s = typeof arg2 === 'number' ? arg2 : 0;
    props = arg3 || {};
    rawName = arg4 || '';
  }

  const cleanId = rawId.toUpperCase().trim().replace('-', '_');
  const cntrCode = String(props?.CNTR_CODE || props?.shapeISO || '').toUpperCase().trim();
  const provName = rawName || props?.shapeName || props?.NAME || props?.HISTORICAL_NAME || '';

  let meta: AOFProvinceInfo | undefined =
    AOF_PROVINCES_META[cleanId] ||
    AOF_PROVINCES_META[cntrCode] ||
    AOF_PROVINCES_META[rawId.toUpperCase().trim()];

  if (!meta && cleanId.startsWith('AOF_')) {
    meta = AOF_PROVINCES_META[cleanId];
  }

  // Lookup fuzzy per nome
  if (!meta && provName) {
    const pNorm = provName.toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const key of Object.keys(AOF_PROVINCES_META)) {
      const item = AOF_PROVINCES_META[key];
      const nrmItem = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const nrmMod = item.modernName.toLowerCase().replace(/[^a-z0-9]/g, '');
      const nrmHist = item.historicalName.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (
        pNorm === nrmItem ||
        pNorm === nrmMod ||
        (nrmItem.length >= 4 && pNorm.includes(nrmItem)) ||
        (nrmItem.length >= 4 && nrmHist.includes(pNorm))
      ) {
        meta = item;
        break;
      }
    }
  }

  if (!meta) return null;

  return makeResult(
    meta.getSovereign(s),
    meta.getHistoricalName(s),
    meta.getNote(s),
    meta.getFaction(s),
    meta.getAdminTitle(s)
  );
}

/**
 * Popola il dizionario storico con toponimi e denominazioni per tutte le entità dell'AOF.
 */
export function populateAOFToponyms(dict: Record<string, any>): void {
  if (!dict['F_AOF']) dict['F_AOF'] = {};
  if (!dict['VIC_AOF']) dict['VIC_AOF'] = {};

  for (const key of Object.keys(AOF_PROVINCES_META)) {
    const item = AOF_PROVINCES_META[key];
    const match = {
      historicalName: item.historicalName,
      adminTitle: item.adminTitle,
      historicalNote: item.s0_1,
      name: item.name,
      modernName: item.modernName,
      capital: item.capital,
      note: item.s0_1,
    };
    const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const lowId = item.id.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const lowIso = item.iso.toLowerCase().replace(/[^a-z0-9]/g, '_');

    dict['F_AOF'][normName] = match;
    dict['F_AOF'][lowId] = match;
    dict['F_AOF'][lowIso] = match;

    dict['VIC_AOF'][normName] = match;
    dict['VIC_AOF'][lowId] = match;
    dict['VIC_AOF'][lowIso] = match;

    // Flat compatibility
    dict[lowId] = match;
    dict[lowIso] = match;
    dict[normName] = match;
  }
}
