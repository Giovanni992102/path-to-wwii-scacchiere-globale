/**
 * ROTTE MARITTIME STRATEGICHE E CONVOGLI IMPERIALI (1936-1941)
 * Linee di navigazione oceaniche, rotte petrolifere e lifeline degli imperi globali.
 */

export interface DynamicSeaLaneStatus {
  name?: string;
  historicalName?: string;
  description: string;
  statusNote?: string;
  isContested?: boolean;
  color?: string;
}

export interface SeaLane {
  id: string;
  name: string;
  historicalName: string;
  type: 'atlantic_convoy' | 'mediterranean_lifeline' | 'cape_route' | 'pacific_trade' | 'oil_lifeline';
  color: string;
  coordinates: [number, number][] | [number, number][][]; // Line coordinates [lon, lat] or MultiLine segments
  description: string;
  activeSteps?: number[];
}

export const HISTORICAL_SEA_LANES: SeaLane[] = [
  {
    id: 'north_atlantic_convoy',
    name: 'Rotta del Nord Atlantico (North Atlantic Convoy)',
    historicalName: 'Rotta HX / SC / OB (Halifax & New York -> Liverpool & Clyde)',
    type: 'atlantic_convoy',
    color: '#5f87c0',
    coordinates: [
      [-73.95, 40.70], // New York
      [-63.57, 44.65], // Halifax
      [-52.70, 47.56], // St. John's (Terranova)
      [-40.00, 52.00], // Mid-Atlantic Gap ("Black Pit")
      [-25.00, 55.00], // Approaches
      [-15.00, 56.00], // North Channel
      [-4.50, 55.95],  // Firth of Clyde / Glasgow
      [-3.00, 53.40],  // Liverpool
    ],
    description: 'La fondamentale linea di rifornimento vitale per la sopravvivenza della Gran Bretagna (armi, petrolio, cibo) e successiva arteria postbellica.',
    activeSteps: [122, 121, 120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 82, 83, 84, 85],
  },
  {
    id: 'mediterranean_suez_lifeline',
    name: 'Corridoio Mediterraneo-Suez (Imperial Lifeline)',
    historicalName: 'Rotta Imperiale Gibilterra - Malta - Alessandria - Canale di Suez',
    type: 'mediterranean_lifeline',
    color: '#e8c979',
    coordinates: [
      [-5.35, 36.14],  // Gibilterra
      [0.00, 36.50],   // Mar di Alborán
      [8.50, 37.80],   // Canale di Sardegna
      [14.52, 35.89],  // Malta
      [22.00, 34.00],  // Mar Ionio meridionale
      [29.89, 31.19],  // Alessandria
      [32.30, 31.25],  // Porto Said / Canale di Suez
      [32.55, 29.95],  // Suez
      [35.00, 27.50],  // Mar Rosso
      [43.40, 12.60],  // Stretto di Bab el-Mandeb
      [45.00, 12.80],  // Aden (Oceano Indiano)
    ],
    description: 'Il corridoio imperiale britannico più rapido per collegare la madrepatria con l\'India Britannica, il Medio Oriente e l\'Estremo Oriente.',
    activeSteps: [122, 121, 120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 82, 83, 84, 85],
  },
  {
    id: 'cape_route',
    name: 'Rotta del Capo di Buona Speranza (Cape Route)',
    historicalName: 'Circumnavigazione dell\'Africa (Londra -> Freetown -> Cape Town -> Bombay)',
    type: 'cape_route',
    color: '#ad7e64',
    coordinates: [
      [-4.50, 50.35],  // Plymouth
      [-10.00, 40.00], // Atlantico orientale
      [-17.00, 25.00], // Canarie
      [-13.25, 8.48],  // Freetown (Sierra Leone)
      [-5.00, 0.00],   // Golfo di Guinea
      [5.00, -15.00],  // Atlantico meridionale
      [18.42, -33.92], // Città del Capo (Cape Town)
      [32.00, -30.00], // Durban
      [45.00, -15.00], // Canale del Mozambico
      [55.00, 0.00],   // Oceano Indiano equatoriale
      [72.85, 18.95],  // Bombay (India)
    ],
    description: 'Rotta strategica oceanica dell\'Atlantico meridionale e dell\'Oceano Indiano lungo il Capo di Buona Speranza.',
    activeSteps: [122, 121, 120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 82, 83, 84, 85],
  },
  {
    id: 'pacific_singapore_tokyo',
    name: 'Rotte Petrolifere del Sud-Est Asiatico (Nanshin Route)',
    historicalName: 'Rotta delle Risorse (Indie Orientali Olandesi -> Taiwan -> Giappone)',
    type: 'oil_lifeline',
    color: '#b33d4a',
    coordinates: [
      [106.85, -6.20], // Batavia (Giava)
      [104.00, 1.30],  // Stretto di Malacca / Singapore
      [109.00, 10.00], // Mar Cinese Meridionale
      [114.15, 22.28], // Hong Kong
      [120.50, 23.50], // Stretto di Formosa (Taiwan)
      [127.70, 26.20], // Okinawa
      [132.55, 34.23], // Kure / Mare Interno di Seto
      [139.70, 35.65], // Tokyo
    ],
    description: 'L\'arteria vitale per l\'Impero Giapponese: trasporto di gomma, petrolio, bauxite e riso verso le industrie della madrepatria.',
    activeSteps: [122, 121, 120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 82, 83],
  },
  {
    id: 'transpacific_us_hawaii',
    name: 'Rotta Transpacifica USA - Hawaii - Filippine',
    historicalName: 'San Francisco -> Pearl Harbor -> Guam -> Manila',
    type: 'pacific_trade',
    color: '#3d6c96',
    coordinates: [
      // Segmento Pacifico Occidentale: Manila -> Guam -> Antimeridiano (180° E)
      [
        [120.98, 14.60], // Manila (Filippine)
        [144.75, 13.44], // Isola di Guam
        [180.00, 17.00], // Antimeridiano (180° E)
      ],
      // Segmento Pacifico Orientale: Antimeridiano (-180° W) -> Midway -> Pearl Harbor -> San Francisco
      [
        [-180.00, 17.00], // Antimeridiano (-180° W)
        [-170.00, 18.00], // Rotta atollo di Midway
        [-157.85, 21.30], // Honolulu / Pearl Harbor
        [-122.42, 37.77], // San Francisco (California)
      ],
    ],
    description: 'La fondamentale linea di comunicazione aeronavale e mercantile che unisce la costa pacifica statunitense a Pearl Harbor, Guam e alle Filippine attraverso l\'Oceano Pacifico.',
    activeSteps: [122, 121, 120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 82, 83, 84, 85],
  },

  // Nuove rotte strategiche per il conflitto bellico (1940-1945)
  {
    id: 'arctic_convoys',
    name: 'Rotta dei Convogli Artici (Arctic Convoys — PQ / QP & JW / RA)',
    historicalName: 'Loch Ewe / Islanda -> Mar di Barents -> Murmansk & Arcangelo',
    type: 'atlantic_convoy',
    color: '#7fc8f8',
    coordinates: [
      [-5.60, 57.85],  // Loch Ewe (Scozia)
      [-21.94, 64.15], // Hvalfjörður / Reykjavík (Islanda)
      [-10.00, 71.00], // Mar di Norvegia settentrionale
      [5.00, 73.50],   // Jan Mayen / Mar Glaciale Artico
      [19.00, 74.50],  // Isola degli Orsi (Bear Island)
      [33.45, 69.20],  // Murmansk / Baia di Kola
      [40.50, 64.55],  // Arcangelo (Golfo di Dvina / Mar Bianco)
    ],
    description: 'La via navale più estrema della guerra: convogli alleati carichi di carri armati, aerei e munizioni affrontano ghiacci polari, tempeste e gli attacchi di U-Boot e bombardieri della Luftwaffe dai fiordi norvegesi per rifornire l\'URSS.',
    activeSteps: [9, 10, 11, 12, 13, 14, 15, 16, 17, 82, 83],
  },
  {
    id: 'axis_libya_convoy',
    name: 'Rotta dei Convogli dell\'Asse per la Libia',
    historicalName: 'Rotte del Canale di Sicilia: Napoli / Taranto -> Tripoli / Bengasi',
    type: 'mediterranean_lifeline',
    color: '#d97736',
    coordinates: [
      [14.27, 40.85], // Napoli
      [17.23, 40.47], // Taranto
      [15.55, 38.19], // Stretto di Messina
      [16.50, 36.00], // Mar Ionio
      [14.50, 34.00], // Rotta a sud di Malta
      [13.19, 32.88], // Tripoli
      [20.06, 32.11], // Bengasi
    ],
    description: 'Cordone ombelicale logistico essenziale per il sostentamento del Regio Esercito e dell\'Afrikakorps di Rommel in Nordafrica, costantemente bersagliato dalla Force K e dai sommergibili britannici basati a Malta.',
    activeSteps: [6, 7, 81, 8, 9, 10, 11, 12, 82],
  },
  {
    id: 'persian_corridor_sealane',
    name: 'Rotta del Corridoio Persiano (Persian Corridor Sea Route)',
    historicalName: 'Rotte Marittime Alleate dell\'Oceano Indiano -> Bassora & Bandar Shahpur',
    type: 'oil_lifeline',
    color: '#32a852',
    coordinates: [
      [18.42, -33.92], // Cape Town
      [55.00, 0.00],   // Oceano Indiano equatoriale
      [72.85, 18.95],  // Bombay / Mare Arabico
      [58.50, 23.50],  // Golfo di Oman
      [56.30, 26.50],  // Stretto di Hormuz
      [50.00, 27.50],  // Golfo Persico
      [48.50, 29.98],  // Khorramshahr / Bandar Shahpur (Iran)
      [47.80, 30.50],  // Bassora (Iraq)
    ],
    description: 'Arteria marittima oceanica aperta dagli Alleati dopo l\'invasione congiunta anglo-sovietica dell\'Iran nell\'agosto-settembre 1941. Convogliava autocarri Studebaker, munizioni e materiale bellico del Lend-Lease verso la Russia tramite la Ferrovia Trans-Iraniana.',
    activeSteps: [9, 10, 11, 12, 13, 14, 15, 16, 17, 82, 83],
  },
  {
    id: "persian_gulf_post_desert_storm_1991",
    name: "Rotta Petrolifera del Golfo Persico (Sminamento Post-Desert Storm · 1991)",
    historicalName: "Mina al-Ahmadi (Kuwait) -> Stretto di Hormuz -> Mar Arabico",
    type: "oil_lifeline",
    color: "#f59e0b",
    coordinates: [[48.16, 29.07], [49.4, 28.5], [51.2, 26.8], [56.35, 26.55], [59.8, 23.5]],
    description: "Operazioni internazionali di sminamento post-bellico e progressiva riapertura dei terminali petroliferi kuwaitiani dopo la liberazione del febbraio 1991.",
    activeSteps: [68],
  },
  {
    id: "adriatic_naval_blockade_1991",
    name: "Blocco Navale dell'Adriatico (JNA · Assedio di Dubrovnik & Costa Croata · 1991)",
    historicalName: "Spalato / Ragusa / Bocche di Cattaro (Autunno–Dicembre 1991)",
    type: "mediterranean_lifeline",
    color: "#ef4444",
    coordinates: [[14.5, 44.8], [15.5, 43.95], [16.44, 43.4], [18.09, 42.55], [18.65, 42.38]],
    description: "Interdizione navale imposta dalla Marina federale jugoslava (JRM) lungo le coste dalmate e attorno alla città assediata di Dubrovnik.",
    activeSteps: [68],
  },
];

export function getDynamicSeaLaneStatus(lane: SeaLane, step: number): DynamicSeaLaneStatus {
  if (step === 122 || step === 121 || step === 120 || step === 119 || step === 118 || step === 90 || step === 89 || step === 88 || step === 87 || step === 86 || step === 77 || step === 78) {
    return getDynamicSeaLaneStatus(lane, 0);
  }
    if (step === 79) {
    return getDynamicSeaLaneStatus(lane, 2);
  }
  if (step === 80) {
    return getDynamicSeaLaneStatus(lane, 5);
  }
  if (step === 81) {
    return getDynamicSeaLaneStatus(lane, 7);
  }
  if (step === 82) {
    return getDynamicSeaLaneStatus(lane, 11);
  }
  if (step === 83) {
    return getDynamicSeaLaneStatus(lane, 13);
  }
  let name = lane.name;
  let historicalName = lane.historicalName;
  let description = lane.description;
  let statusNote = 'Rotta Marittima Attiva';
  let isContested = false;
  let color = lane.color;

  switch (lane.id) {
    case 'north_atlantic_convoy':
      if (step >= 76) {
        statusNote = 'Corridoio Atlantico NATO-19 (1999) — Euro Scritturale (11 Stati), Amsterdam, Devoluzione UK & Canale di Panama 100% PAN';
        color = '#5f87c0';
        description = 'Al 31 dicembre 1999 la NATO conta 19 membri (+Polonia, Repubblica Ceca, Ungheria dal 12 mar) dopo Operation Allied Force e lo schieramento KFOR in Kosovo. L’Euro esordisce in forma scritturale in 11 Stati (1° gen, nessuna banconota fisica fino al 2002; Grecia ancora fuori), entra in vigore il Trattato di Amsterdam (1° mag), si attua la devoluzione in Scozia, Galles e Irlanda del Nord (2 dic) e gli Stati Uniti consegnano definitivamente il Canale di Panama a Panama (31 dic mezzogiorno).';
      } else if (step >= 75) {
        statusNote = 'Corridoio Atlantico NATO 1998 — Euro-11 & BCE (Euro NON attivo), Venerdì Santo, Guerra Kosovo (KVM) & Default Russo';
        color = '#5f87c0';
        description = 'Al 31 dicembre 1998 la NATO resta a 16 membri (POL/CZE/HUN solo mar 1999) con sorveglianza Operation Eagle Eye sul Kosovo; UE-15 designa Euro-11 e istituisce la BCE a Francoforte (Euro attivo solo dal 1° gen 1999), Italia e Austria completano Schengen terrestre, si firmano Venerdì Santo e Statuto di Roma CPI, mentre la Russia affronta il default del 17 ago (PM Primakov) e in Africa esplodono la Seconda Guerra del Congo e la guerra Eritrea–Etiopia.';
      } else if (step >= 73) {
        statusNote = 'Corridoio Atlantico NATO 1996 — Clinton & El’cin Rieletti, SFOR Bosnia (20 Dic), CTBT, Shanghai Five & Prima Guerra del Congo';
        color = '#5f87c0';
        description = 'Al 31 dicembre 1996 la NATO (16 membri) guida la nuova missione SFOR in Bosnia (subentrata a IFOR il 20 dic), l’UE-15 prosegue la CIG di Torino (Schengen ancora a 7 Stati), Bill Clinton e Boris El’cin sono rieletti, l’ONU adotta il CTBT (Boutros-Ghali SG fino al 31 dic), nascono Shanghai Five e Comunità Russia–Bielorussia, mentre in Asia e Africa si acuiscono la Terza Crisi dello Stretto di Taiwan, la caduta di Kabul (Emirato Talebano non riconosciuto) e la Prima Guerra del Congo (AFDL nello Zaire orientale).';
      } else if (step >= 62) {
        statusNote = 'Corridoio Atlantico NATO 1985 — Gorbačëv (`SOV`), Ginevra Nov, Groenlandia Fuori CEE (`GL_1985`), Schengen & Sanguinetti/Sarney';
        color = '#5f87c0';
        description = 'Al 31 dicembre 1985 Michail Gorbačëv guida l’URSS dall’11 marzo incontrando Ronald Reagan al Vertice di Ginevra (19–21 nov). La Groenlandia esce dalla CEE il 1° febbraio (`GL_1985` dal 21 giu), Spagna e Portogallo firmano l’adesione CEE (effettiva 1° gen 1986; CEE ancora a 10), 5 Paesi siglano Schengen (14 giu), Londra e Dublino firmano Hillsborough (15 nov), mentre Uruguay (1° mar) e Brasile (mar–apr) tornano alla democrazia.';
      } else if (step >= 61) {
        statusNote = 'Corridoio Atlantico NATO 1984 — Rielezione Reagan (`USA`), URSS Černenko (`SOV`), CEE a 10 (Groenlandia Ancora CEE)';
        color = '#5f87c0';
        description = 'Al 31 dicembre 1984 Ronald Reagan è rieletto negli USA (6 nov), Konstantin Černenko guida l’URSS dal 13 febbraio (pre-Gorbačëv mar 1985) con boicottaggio delle Olimpiadi di Los Angeles, e le Comunità Europee restano a 10 membri con la Groenlandia ancora inclusa fino al 1° febbraio 1985.';
      } else if (step >= 57) {
        statusNote = 'Corridoio Atlantico NATO 1980 — Solidarność (`PL63`), Golpe Turchia (`TUR`), Morte Tito (`DFJ`) · Carter ancora Pres. USA';
        color = '#5f87c0';
        description = 'Al 31 dicembre 1980 Jimmy Carter resta Presidente USA (Ronald Reagan entrerà in carica il 20 gennaio 1981 insieme al rilascio dei 52 ostaggi di Teheran); in Europa CEE conta ancora 9 membri (Grecia 1° gen 1981), Solidarność nasce a Danzica (`PL63`, 31 ago / 10 nov), in Turchia governa il Gen. Kenan Evren (12 set) e in Jugoslavia subentra la Presidenza Collettiva post-Tito (4 mag). Nelle Americhe dilaga la guerra civile in El Salvador (`SLV`, FMLN 10 ott), in Perù scatta Sendero Luminoso (17 mag), colpi di Stato in Suriname e Bolivia e referendum del Quebec (59,56% NO).';
      } else if (step >= 56) {
        statusNote = 'Corridoio Atlantico NATO 1979 — PM Margaret Thatcher (`UK`), Euromissili NATO & Indip. `LCA` / `VCT` · Golpe `GRD`';
        color = '#5f87c0';
        description = 'Nel dicembre 1979 la rotta atlantica collega Washington (Pres. Jimmy Carter, Crisi Ostaggi Teheran) al Regno Unito guidato da Margaret Thatcher (dal 4 mag) e all’Europa NATO dopo le prime elezioni dirette del Parlamento Europeo e la Doppia Decisione sugli euromissili (12 dic). Nei Caraibi ottengono l’indipendenza Saint Lucia (`LCA`, 22 feb) e Saint Vincent (`VCT`, 27 ott), Grenada (`GRD`) vira a sinistra con Maurice Bishop (13 mar), il Nicaragua vira ai Sandinisti (19 lug) e Panama assume la sovranità sulla Zona del Canale (1° ott).';
      } else if (step >= 55) {
        statusNote = 'Corridoio Atlantico NATO 1978 — Costituzione Spagnola (`SPA`), Legge 851 (`GRE_1978`), Indip. Dominica (`DMA`) & Guerra Civile Nicaragua (`NIC`)';
        color = '#5f87c0';
        description = 'Nel dicembre 1978 l\'asse euro-atlantico collega l\'America di Jimmy Carter (Zona Canale ancora USA) e l\'Europa della Grecia a nove strisce (`GRE_1978`), della Costituzione democratica spagnola (29 dic) e dell\'Italia di Sandro Pertini dopo il delitto Moro; nei Caraibi nasce il Commonwealth di Dominica (`DMA`, 3 nov) mentre il Nicaragua (`NIC`) è in guerra civile FSLN.';
      } else if (step >= 47) {
        statusNote = 'Dorsale Marittima NATO & Rifornimento Occidentale (1970)';
        color = '#5f87c0';
        description = 'Nel 1970, nell’anno della Ostpolitik (Trattati di Mosca e Varsavia) e sotto il nuovo governo conservatore britannico di Edward Heath, la dorsale atlantica sostiene gli scambi euro-americani e i rischieramenti strategici NATO.';
      } else if (step >= 46) {
        statusNote = 'Corridoio Atlantico NATO 1969 — Vertice CEE dell\'Aia, Cancelliere Brandt & Blocco di Gibilterra';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1969 la NATO celebra il ventennale mentre in Europa Georges Pompidou succede a Charles de Gaulle (15 giu) sbloccando l\'allargamento CEE al Vertice dell\'Aia (1–2 dic) e Willy Brandt guida la BRD (21 ott, Ostpolitik). Alla porta atlantica del Mediterraneo la Spagna chiude totalmente il confine con Gibilterra (8 giu), mentre l\'Esercito Britannico è schierato in Irlanda del Nord (Operazione Banner, 14 ago).';
      } else if (step >= 45) {
        statusNote = 'Corridoio Atlantico NATO 1968 (Invasione Cecoslovacchia · Ritiro ALB · Evacuazione Mers el-Kébir)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1968 la NATO potenzia la vigilanza aero-marittima nel Mediterraneo (MARAIRMED a Napoli) e nell\'Atlantico dopo l\'invasione sovietica della Cecoslovacchia (20–21 ago) e l\'uscita dell\'Albania dal Patto di Varsavia (13 set), mentre la Francia (`FRA`) evacua anticipatamente Mers el-Kébir (`DZA`, 1° feb) e Lyndon B. Johnson resta Presidente USA al 31 dic (Nixon eletto il 5 nov).';
      } else if (step >= 44) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri · SHAPE a Mons/Casteau Apr 1967) — Trattato di Fusione CEE (1° Lug)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1967 il comando militare NATO (`SHAPE`) opera da Mons/Casteau (`BE32`, Belgio) dopo lo sgombero finale delle basi USA/NATO dalla Francia (1° apr), mentre entra in vigore il Trattato di Fusione delle Comunità Europee (`CEE`/`CECA`/`Euratom`, 1° lug) e la crisi della sterlina colpisce Londra tra blocco di Beira sulla Rhodesia e blocco navale federale sul Biafra (`BIA`).';
      } else if (step >= 38) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri · OCSE 30 Set 1961) — JFK, Muro di Berlino & Baia dei Porci';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1961 John F. Kennedy guida la Casa Bianca (insediato il 20 gen), l\'OCSE / OECD entra in vigore con USA e Canada (30 set), la NATO fronteggia la crisi del Muro di Berlino (12–13 ago) e a Cuba la Brigata 2506 è sconfitta alla Baia dei Porci (17–19 apr).';
      } else if (step >= 37) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri) — USA Bandiera 50★ (4 Lug 1960) · Crisi U-2, Embargo Cuba & Elezione JFK';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1960 entra in vigore dal 4 luglio la bandiera USA a 50 stelle; John F. Kennedy viene eletto l\'8 novembre (Dwight D. Eisenhower ancora in carica fino al 20 gen 1961) mentre scatta l\'embargo commerciale USA contro Cuba, fallisce il vertice di Parigi dopo il caso U-2 e venti nazioni firmano la Convenzione OCSE (14 dic 1960, in vigore dal 1961).';
      } else if (step >= 36) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri · Post-Tag X Saarland) — USA 50 Stati (Alaska & Hawaii) & Rivoluzione Cubana';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1959 la NATO presidia l\'Atlantico Settentrionale mentre la RFT completa l\'integrazione economica del Saarland (Tag X, 6 lug), gli USA salgono a 50 Stati con Alaska (3 gen) e Hawaii (21 ago, bandiera 49 stelle in vigore / EO 10834), a Cuba trionfa il Governo Rivoluzionario di Fidel Castro (1°–8 gen) e 12 nazioni firmano il Trattato Antartico (1° dic 1959).';
      } else if (step >= 35) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri · Crisi Berlino Nov 1958) — CEE/Euratom in Vigore (1° Gen) & V Repubblica Francese';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1958 entrano in vigore CEE ed Euratom tra i Sei (1° gennaio), nasce la V Repubblica Francese (4 ottobre) con la Comunità Franco-Africana, debutta la Federazione delle Indie Occidentali nei Caraibi e la NATO respinge l\'ultimatum sovietico di novembre su Berlino Ovest.';
      } else if (step >= 34) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri · Vertice di Parigi Dic 1957) — Trattati di Roma (25 Mar) & Saarland in RFT (1° Gen)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1957 l\'asse euro-atlantico riflette la distensione inter-alleata dopo la Crisi di Suez (Harold Macmillan Premier UK), la reintegrazione del Saarland nella RFT (1° gennaio), la firma dei Trattati di Roma CEE/Euratom (25 marzo) e la nuova Red Ensign canadese con foglie d\'acero rosse (8 ottobre 1957).';
      } else if (step >= 33) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri · Frattura su Suez) — Vigilia Trattati di Roma (CECA attiva · NO CEE)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1956 l\'arteria atlantica attraversa la grave crisi diplomatica tra Washington e Londra/Parigi dopo l\'intervento anglo-francese a Suez e l\'evacuazione del 22 dicembre, mentre in Europa i Sei della CECA elaborano i progetti del Rapporto Spaak (i Trattati di Roma CEE/Euratom verranno firmati solo il 25 marzo 1957).';
      } else if (step >= 32) {
        statusNote = 'Corridoio Atlantico NATO (15 Membri: RFT Ammessa il 9 Maggio 1955) — UEO Operativa & Post-Staatsvertrag Austriaco';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1955 l\'arteria euro-atlantica collega una NATO allargata a 15 membri: entrati in vigore gli Accordi di Parigi (5 mag 1955), la Repubblica Federale Tedesca riacquista la sovranità ed entra nella NATO (9 mag) e nella nuova UEO a Sette con l\'Italia, fronteggiando la nascita del Patto di Varsavia (14 mag) e il ritorno della piena sovranità/neutralità austriaca (27 lug / 26 ott 1955).';
      } else if (step >= 31) {
        statusNote = 'Corridoio Atlantico NATO (14 Membri · Accordi Parigi 23 Ott 1954 Non Ratificati) — Post-CED & Ritorno di Trieste';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1954 l\'arteria euro-atlantica collega la NATO a 14 membri dopo il rigetto francese della CED (30 ago) e la firma degli Accordi di Parigi del 23 ottobre 1954 (ratifica e ingresso RFT previsti solo per maggio 1955; nessun Patto di Varsavia prima di maggio 1955). Sul fianco europeo prosegue la CECA dei Sei e Trieste torna all\'Italia dal 26 ottobre.';
      } else if (step >= 30) {
        statusNote = 'Corridoio Atlantico NATO (14 Membri · RFT Esclusa) — Mercato Comune CECA & Incoronazione Elisabetta II (Dic 1953)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1953 la dorsale euro-atlantica collega la Presidenza Eisenhower a Washington, l\'incoronazione di Elisabetta II a Londra (2 giu) e il mercato comune CECA tra i Sei (carbone/ferro feb, acciaio mag). La NATO resta a 14 membri (senza la RFT fino al 1955) mentre i Patti di Madrid (26 set) aprono basi bilaterali USA in Spagna.';
      } else if (step >= 29) {
        statusNote = 'Corridoio Atlantico NATO (14 Membri: Grecia & Turchia) — CECA in Vigore & Regina Elisabetta II (Dic 1952)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1952 la dorsale euro-atlantica riflette il regno della Regina Elisabetta II nel Regno Unito e nel Commonwealth (dal 6 feb 1952), il primo allargamento della NATO a Grecia e Turchia (18 feb 1952) e l\'entrata in vigore della CECA (23 lug 1952 · Alta Autorità a Lussemburgo dal 10 ago), oltre al nuovo Stato Libero Associato di Porto Rico (25 lug 1952) nei Caraibi.';
      } else if (step >= 28) {
        statusNote = 'Corridoio Atlantico NATO — SHAPE Operativo, Mutual Security Act & Ratifiche CECA (Dic 1951)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1951 l\'asse Atlantico sostiene il dispositivo integrato NATO SHAPE, il Mutual Security Act statunitense (ottobre 1951) e il ritorno di Winston Churchill a Londra (26 ottobre), mentre procedono le ratifiche parlamentari della CECA (in vigore dal luglio 1952).';
      } else if (step >= 27) {
        statusNote = 'Corridoio Atlantico NATO — SHAPE Operativo (2 Apr 1951) & Trattato CECA (18 Apr 1951)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 30 giugno 1951 l\'asse Atlantico alimenta il comando integrato NATO SHAPE (operativo dal 2 aprile sotto il Gen. Eisenhower) e accompagna la firma del Trattato di Parigi istitutivo della CECA tra i Sei (18 aprile 1951).';
      } else if (step >= 26) {
        statusNote = 'Corridoio Atlantico NATO — Comando Supremo Alleato in Europa (Eisenhower SACEUR, Dic 1950)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1950 l\'asse Atlantico alimenta il rafforzamento militare NATO (nomina del Gen. Eisenhower a primo SACEUR il 19 dicembre 1950) e i convogli logistici atlantici verso il teatro coreano.';
      } else if (step >= 25) {
        statusNote = 'Corridoio Atlantico NATO, Piano Schuman & Mobilitazione ONU Corea (Giugno 1950)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 30 giugno 1950 le rotte del Nord Atlantico sostengono la ricostruzione ERP/NATO e i piani CECA della Dichiarazione Schuman (9 maggio) mentre lo scoppio della Guerra di Corea (25 giugno) avvia lo sforzo logistico euro-atlantico ONU.';
      } else if (step >= 24) {
        statusNote = 'Corridoio Atlantico NATO & Riarmo MDAP (Dicembre 1949)';
        isContested = false;
        color = '#5f87c0';
        description = 'Al 31 dicembre 1949 le linee transatlantiche da New York, Halifax e St. John\'s alimentano il Piano Marshall e i primi trasferimenti militari del programma statunitense MDAP (Mutual Defense Assistance Act, 6 ottobre 1949) verso gli alleati NATO dell\'Europa occidentale e la nuova Repubblica Federale Tedesca.';
      } else if (step >= 23) {
        statusNote = 'Corridoio Atlantico NATO (Patto Atlantico — 4 Aprile 1949) & Rotta St. John\'s–Canadese';
        isContested = false;
        color = '#5f87c0';
        description = 'Dopo la firma del Trattato del Nord Atlantico (NATO, 4 aprile 1949) e l\'ingresso di Terranova e Labrador nella Confederazione canadese (31 marzo 1949), le linee marittime e aeronavali del Nord Atlantico da New York, Halifax e St. John\'s costituiscono l\'arteria strategica dell\'Alleanza Atlantica e del Piano Marshall verso Regno Unito, Francia, Benelux e la nuova RFT.';
      } else if (step >= 18) {
        statusNote = step >= 19 ? 'Rotte Civili & Aiuti Europei (Pre-Piano Marshall 1947)' : 'Smobilitazione Alleata & Convogli UNRRA (1945)';
        isContested = false;
        color = '#5f87c0';
        description = step >= 19
          ? 'Al 30 settembre 1947 l\'Atlantico Settentrionale costituisce il principale corridoio mercantile e logistico tra il Nord America e l\'Europa occidentale alla vigilia del Piano Marshall (ERP).'
          : 'Dopo la fine del conflitto in Europa, le rotte transatlantiche convogliano i rientri delle truppe statunitensi/canadesi (Operation Magic Carpet) e i rifornimenti UNRRA per la ricostruzione.';
      } else if (step >= 14) {
        statusNote = 'Dominio Aeronavale Alleato — Alimentazione Fronte Occidentale (Overlord)';
        isContested = false;
        color = '#5f87c0';
        description = 'Con gli U-Boot neutralizzati dall\'aviazione e dai gruppi hunter-killer alleati, giganteschi convogli statunitensi riforniscono in sicurezza le armate alleate in Francia, Belgio e Germania fino alla resa del maggio 1945.';
      } else if (step < 5) {
        statusNote = 'Navigazione Commerciale Regolare';
        description = 'La fondamentale arteria commerciale transatlantica che collega gli Stati Uniti e il Canada ai porti industriali del Regno Unito.';
      } else if (step <= 6) {
        statusNote = 'Attivazione Sistema Convogli (HX/SC)';
        isContested = true;
        description = 'Con l\'inizio della guerra, l\'Ammiragliato britannico introduce convogli scortati obbligatori per proteggere il flusso di grano, materie prime e munizioni dagli U-Boot.';
      } else if (step <= 8) {
        statusNote = 'Prima Epoca Felice degli U-Boot (Happy Time)';
        isContested = true;
        description = 'Operando dalle nuove basi conquistate in Bretagna (Brest, Lorient), gli U-Boot della Kriegsmarine infliggono perdite devastanti alle rotte di convoglio alleate.';
      } else if (step === 9) {
        statusNote = 'Battaglia dell\'Atlantico & Lend-Lease (Black Pit)';
        isContested = true;
        description = 'Espansione delle scorte statunitensi e canadesi a tutela dei mercantili; i branchi di lupi di Dönitz colpiscono nel Mid-Atlantic Gap privo di copertura aerea.';
      } else if (step === 10 || step === 11) {
        statusNote = 'Seconda Epoca Felice (Operazione Paukenschlag / Drumbeat)';
        isContested = true;
        description = 'Nel gennaio-agosto 1942 gli U-Boot di Dönitz (Operazione Paukenschlag) colpiscono lungo la costa orientale degli Stati Uniti, nel Golfo del Messico e nei Caraibi, oltre che nel Mid-Atlantic Gap, provocando l\'entrata in guerra di Messico (maggio 1942) e Brasile (agosto 1942).';
      } else {
        statusNote = 'Punto di Svolta dell\'Atlantico (Maggio Nero 1943 & Radar Centimetrico)';
        isContested = false;
        color = '#5f87c0';
        description = 'Nel maggio 1943 ("Maggio Nero"), la tecnologia alleata (radar a microonde H2S a 10 cm, decrittazione Enigma con Ultra, portaerei di scorta escort carrier e pattugliatori a lunghissimo raggio B-24 Liberator) infligge perdite insostenibili agli U-Boot (43 battelli affondati in un solo mese): l\'ammiraglio Dönitz è costretto a ritirare i branchi di lupi dalle rotte centrali del Nord Atlantico. I convogli alleati viaggiano in sicurezza garantita verso la Gran Bretagna.';
      }
      break;

    case 'mediterranean_suez_lifeline':
      if (step >= 67) {
        statusNote = 'MEDITERRANEO 1990 — Riunificazione Tedesca (3 Ott) · CFE & Carta di Parigi (19–21 Nov) · Fine Guerra Civile Libano (13 Ott) · Sede Lega Araba al Cairo';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel 1990 il Mediterraneo sostiene il ponte logistico di Desert Shield verso il Canale di Suez; la caduta di Michel Aoun chiude la guerra civile libanese (13 ott), la Lega Araba riporta la sede al Cairo e a Parigi la Carta di Parigi (21 nov) chiude la Guerra Fredda.';
      } else if (step >= 66) {
        statusNote = 'MEDITERRANEO 1989 — Vertice di Malta (2–3 Dic) · Taba Resa a EGY (15 Mar) · Rientro Egitto Lega Araba (23 Mag) · Ta if Libano (22 Ott)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel Mediterraneo del 1989 Bush e Gorbačëv chiudono simbolicamente la Guerra Fredda al Vertice di Malta (2–3 dic); l Egitto ottiene la riconsegna fisica di Taba (15 mar) e rientra nella Lega Araba (23 mag). In Libano l Accordo di Ta if apre la transizione verso la fine della guerra civile mentre prosegue la Prima Intifada.';
      } else if (step >= 65) {
        statusNote = 'MEDITERRANEO 1988 — Dichiarazione di Algeri `PSE_1988` (15 Nov) · Lodo Taba (`EGY` 29 Set) · Libano Due Governi Aoun/Hoss (`LBBA`) · Volo Pan Am 103';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel Mediterraneo del 1988 la Giordania si disimpegna dalla Cisgiordania (31 lug), ad Algeri nasce simbolicamente lo Stato di Palestina (`PSE_1988`, 15 nov) mentre l’IDF presidia i Territori; il lodo di Ginevra assegna Taba all’Egitto (29 set · ancora `ISR` fino mar 1989) e a Beirut due governi rivali (Aoun Est vs Hoss Ovest) spaccano il Libano.';
      } else if (step >= 64) {
        statusNote = 'MEDITERRANEO 1987 — Atto Unico Europeo (1° Lug) · Golpe Tunisia (`TUN` Ben Ali 7 Nov) · Prima Intifada (`PAL_GAZ` 8–9 Dic) · Siria a Beirut Ovest';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel Mediterraneo del 1987 entra in vigore l’Atto Unico Europeo nella CEE a 12 (1° lug), Zine El Abidine Ben Ali succede a Bourguiba in Tunisia (7 nov), la Siria rientra a Beirut Ovest (22 feb) mentre Taba resta israeliana e dall’8–9 dicembre esplode la Prima Intifada a Gaza e in Cisgiordania; in Ciad il governo libera il nord nella Guerra delle Toyota.';
      } else if (step >= 63) {
        statusNote = 'MEDITERRANEO 1986 — Op. El Dorado Canyon (`LBY` 14–15 Apr) · Arbitrato Taba (`EGY`/`ISR` 11 Set) · Libano Fascia Sud · CEE a 12 (`SPA`/`POR`)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel Mediterraneo del 1986 Spagna e Portogallo aderiscono alla CEE (1° gen · 12 membri) e Madrid vota Sì al referendum NATO (12 mar); il 14–15 aprile gli USA eseguono l’Operazione El Dorado Canyon su Tripoli e Benghazi (senza sorvolo FRA/SPA). Egitto e Israele firmano l’arbitrato su Taba (11 set · ancora `ISR`), mentre nel Sud del Libano persiste la Fascia di Sicurezza e in Ciad scatta Opération Épervier.';
      } else if (step >= 62) {
        statusNote = 'CANALE DI SUEZ ATTIVO · Ritiro IDF Libano Sud (`LBJA`/`LBNA` -> `LEB`), Crisi Sigonella (`ITA`/`USA`) & Guerra dei Campi';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel Mediterraneo tra febbraio e giugno 1985 Israele ritira il grosso dell’IDF da Sidone, Tiro e Nabatiye verso la stretta Fascia di Sicurezza sul confine (`LBJA`/`LBNA` tornano `LEB`) mentre a Beirut scoppia la Guerra dei Campi (`LBBA`). Il 10–11 ottobre l’Italia affronta la crisi di Sigonella con gli USA dopo l’Achille Lauro (`ITA`), in Albania Ramiz Alia succede a Hoxha (apr) e il Mar Rosso fronteggia il golpe Swar al-Dahab in Sudan (6 apr).';
      } else if (step >= 61) {
        statusNote = 'CANALE DI SUEZ ATTIVO · Egitto `EGY_1984` (4 Ott) · TRNC Bianca `TRNC_1984` (7 Mar) · Libano Linea Verde / Ritiro MNF & Awali `ISR`';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel Mediterraneo orientale l’Egitto adotta l’Aquila di Saladino (`EGY_1984`, 4 ott) e la TRNC la bandiera bianca a strisce rosse (`TRNC_1984`, 7 mar · Ris. ONU 550); in Libano Amal e PSP prendono Beirut Ovest (6 feb), la MNF evacua e l’Accordo del 17 Maggio è abrogato (5 mar) mentre l’IDF presidia ancora il fiume Awali (`ISR`); in Ciad vige la linea del 16° parallelo post-Manta (nov).';
      } else if (step >= 57) {
        statusNote = 'CANALE DI SUEZ ATTIVO · Bandiera Siria `SYR_1980` vs Egitto `EGY_1972` · Legge Gerusalemme (`PAL_JRS`) · Libia a N’Djamena (`AEF_TD`)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Al 31 dicembre 1980 il Canale di Suez opera sotto controllo egiziano (il Sinai orientale `EGSIN_EAST` resta ancora `ISR` fino al 1982). La Siria adotta la bandiera `SYR_1980` con due stelle verdi (30 mar) mentre l’Egitto conserva `EGY_1972`; Israele approva la Legge di Gerusalemme (30 lug, Ris. ONU 478), in Libano resta l’UNIFIL, in Ciad l’esercito libico (`LBY`) occupa N’Djamena (15 dic) e nel Sahara Occidentale avanza il Berm marocchino Fase I (ago).';
      } else if (step >= 56) {
        statusNote = 'CANALE DI SUEZ ATTIVO · Pace `EGY`–`ISR` (26 Mar) & Ritiro Sinai El Arish–Ras Muhammad · Cade Idi Amin (`UGA`) · Rivoluzione `IRN`';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel dicembre 1979 il Canale di Suez opera in pieno assetto pacifico post-Trattato Egiziano-Israeliano (26 mar): Israele evacua i due terzi occidentali del Sinai (`EGSIN`, `EGJS` a `EGY`) trattenendo la fascia est (`EGSIN_EAST`, `EGJS_EAST`), mentre la Lega Araba sospende l’Egitto spostando la sede a Tunisi. Nel Corno d’Africa e Uganda cade Idi Amin (11 apr), mentre attraverso il Mar Rosso si riverbera la crisi rivoluzionaria iraniana e la presa della Grande Moschea della Mecca (nov–dic).';
      } else if (step >= 55) {
        statusNote = 'CANALE DI SUEZ ATTIVO · Camp David (17 Set 1978), Op. Litani & UNIFIL/SLA (`LEB`), Vittoria `ETH` Ogaden/Eritrea (Nakfa `ERI_EPLF`)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel dicembre 1978 il Canale di Suez opera sotto controllo egiziano mentre gli Accordi di Camp David (17 set) preparano la pace (Sinai ancora `ISR` fino al 1979); in Libano l\'UNIFIL e la Fascia di Sicurezza SLA segnano il confine dopo l\'Operazione Litani. Nel Mar Rosso l\'Etiopia (`ETH`) riconquista Jijiga e le città eritree respingendo l\'EPLF (`ERI_EPLF`) su Nakfa, mentre in Yemen salgono al potere Saleh (`YAR`) e Ismail (`YMD`).';
      } else if (step >= 54) {
        statusNote = 'CANALE DI SUEZ ATTIVO · Visita Sadat a Gerusalemme (Nov 1977) · Indip. Gibuti (`DJI`) · Guerra dell\'Ogaden & Assedi Eritrea (`ERI_EPLF`)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Nel dicembre 1977 il Canale di Suez opera sotto controllo egiziano mentre Anwar Sadat compie la storica visita a Gerusalemme (19–21 nov) e scopppia la crisi libico-egiziana di luglio (`LBY_1977`). All\'imbocco del Mar Rosso nasce la Repubblica di Gibuti (27 giu, `DJI_1977`, base militare francese) tra la guerra dell\'Ogaden (`SOM` fino a Harar/Dire Dawa `ETH`) e l\'avanzata dell\'EPLF in Eritrea (`ERI_EPLF` assedia Asmara e Massawa `ETH`). Nel Libano del Sud (`LBJA`/`LBNA`) nessuna invasione israeliana fino al mar 1978.';
      } else if (step >= 53) {
        statusNote = 'CANALE DI SUEZ ATTIVO (Sinai II) · Libano: Intervento Siriano / FAD & Linea Rossa del Litani · Sahara 3-Way';
        isContested = true;
        color = '#5aa0c2';
        description = 'Il Canale di Suez opera regolarmente nel 1976 dopo il disimpegno Sinai II sotto vigilanza UNEF II. Nel Levante la Siria interviene in Libano (giu 1976) assumendo il mandato della Forza Araba di Dissuasione (FAD, Vertici Riad/Cairo ott 1976) tra Beirut e la Linea Rossa sul fiume Litani, mentre il Libano del Sud (`LBJA`/`LBNA`) resta zona di frizione pre-Litani.';
      } else if (step >= 52) {
        statusNote = 'CANALE DI SUEZ RIAPERTO (5 Giu 1975) · Accordo Sinai II (4 Set · Abu Rudeis a EGY) & Libano in Guerra Civile';
        isContested = false;
        color = '#5aa0c2';
        description = 'Dopo 8 anni di blocco dalla Guerra dei Sei Giorni (1967), il 5 giugno 1975 l’Egitto riapre ufficialmente il Canale di Suez al traffico marittimo mondiale; il 4 settembre l’Accordo Sinai II restituisce a Il Cairo i pozzi costieri di Ras Sudr e Abu Rudeis arretrando l’IDF oltre Mitla e Gidi (UNEF II), mentre a Beirut scoppia la Guerra Civile Libanese.';
      } else if (step >= 47) {
        statusNote = 'Canale di Suez Chiuso — Cessate il Fuoco Rogers (Ago 1970) & Allerta VI Flotta USA';
        color = '#d9534f';
        description = 'Il Canale di Suez resta bloccato al traffico commerciale dalla Guerra dei Sei Giorni (1967) nonostante il cessate il fuoco del Piano Rogers (7–8 agosto 1970); nel settembre 1970 la VI Flotta USA e la 5ª Eskadra sovietica incrociano nel Mediterraneo orientale durante la crisi di Settembre Nero in Giordania.';
      } else if (step >= 46) {
        statusNote = 'CANALE DI SUEZ CHIUSO — Guerra d\'Attrito (8 Mar 1969) · Linea Bar-Lev · Gheddafi Libia (1° Set) & Blocco Gibilterra';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1969 il Canale di Suez rimane sbarrato dalla Guerra d\'Attrito egiziano-israeliana scoppiata l\'8 marzo 1969 lungo la Linea Bar-Lev (\'UAR\' vs \'ISR\'). Nel Mediterraneo la Spagna serra il confine di Gibilterra (8 giu), il Libano sottoscrive l\'Accordo del Cairo sull\'OLP/Fatahland (3 nov) e in Libia la rivoluzione del 1° settembre di Muʿammar Gheddafi (`LBY_1969`, 7 nov) avvia le trattative per lo sgombero delle basi UK/USA.';
      } else if (step >= 38) {
        statusNote = 'Corridoio Mediterraneo–Suez — Crisi di Biserta, Putsch d’Algeri, Secessione Siria/RAU & Operazione Vantage (Kuwait)';
        isContested = true;
        color = '#e8c979';
        description = 'Al 31 dicembre 1961 il Corridoio Mediterraneo attraversa l\'Algeria francese (Putsch d\'Algeri apr, OAS & negoziati Évian) e Biserta (crisi aeronavale franco-tunisina lug 1961), il Canale di Suez gestito dalla RAU/Egitto dopo la secessione siriana (28 set), fino al Golfo Persico dove il neo-indipendente Kuwait (19 giu, Op. Vantage lug) presidia l\'OPEC.';
      } else if (step >= 37) {
        statusNote = 'Corridoio Mediterraneo–Suez — Repubblica di Cipro (16 Ago 1960), Basi UK Akrotiri/Dhekelia, Golpe Turchia & Nascita OPEC';
        isContested = true;
        color = '#e8c979';
        description = 'Al 31 dicembre 1960 il Corridoio Mediterraneo tocca la neo-indipendente Repubblica di Cipro (16 ago, bandiera CYP_1960, basi sovrane britanniche ad Akrotiri/Dhekelia) e la Turchia del Comitato di Unità Nazionale (golpe 27 mag, NATO/CENTO), prosegue oltre il Canale di Suez (RAU) fino al Corno d\'Africa con l\'unificazione della Repubblica Somala (1° lug) e al Golfo Persico dopo la fondazione dell\'OPEC a Baghdad (14 set, con il Kuwait ancora protettorato UK).';
      } else if (step >= 36) {
        statusNote = 'Corridoio Mediterraneo–Suez — Accordi Zurigo–Londra Cipro (19 Feb), Piano Challe Algeria & Nascita CENTO / Iraq';
        isContested = true;
        color = '#e8c979';
        description = 'Al 31 dicembre 1959 il Canale di Suez opera sotto sovranità RAU mentre il Medio Oriente vede il ritiro formale dell\'Iraq dal Patto di Baghdad (24 mar, bandiera verticale Qasim 14 lug) e la nascita della CENTO ad Ankara (19 ago). Nel Mediterraneo Cipro revoca lo stato d\'emergenza EOKA dopo gli Accordi di Zurigo-Londra ed elegge Makarios III (13 dic, colonia fino ago 1960), mentre in Algeria proseguono il Piano Challe e il discorso De Gaulle del 16 set.';
      } else if (step >= 35) {
        statusNote = 'Corridoio Mediterraneo–Suez — RAU Unita (Feb 1958), Rivoluzione Iraq (14 Lug), Libano & Angra de Cintra';
        isContested = true;
        color = '#e8c979';
        description = 'Al 31 dicembre 1958 il Canale di Suez opera sotto piena sovranità della nuova Repubblica Araba Unita (Egitto + Siria + amministrazione Gaza); in Iraq la Rivoluzione del 14 luglio rovescia la monarchia hascemita paralizzando il Patto di Baghdad, il Libano chiude la crisi dopo il ritiro USA d\'ottobre (UNOGIL), il Marocco recupera Tarfaya (Angra de Cintra) mentre in Algeria infuriano GPRA e Linea Morice e a Cipro l\'EOKA prosegue sotto dominio britannico.';
      } else if (step >= 34) {
        statusNote = 'CANALE DI SUEZ RIAPERTO (Apr 1957) — Ritiro Israeliano da Gaza/Sinai (Mar 1957), UNEF a Sharm el-Sheikh & Linea Morice';
        isContested = true;
        color = '#e8c979';
        description = 'Al 31 dicembre 1957 il Canale di Suez è nuovamente aperto al traffico mercantile mondiale dall\'aprile 1957 sotto controllo dell\'Autorità egiziana dopo lo sgombero dei relitti e il completo ritiro israeliano dal Sinai e da Gaza (6–8 marzo 1957), con i Caschi Blu UNEF dispiegati sullo Stretto di Tiran. Nel Maghreb Tangeri è integrata nel Marocco (1° gen), la Tunisia diviene Repubblica (25 lug), in Algeria opera la Linea Morice e all\'estremo Atlantico infuria la Guerra d\'Ifni (nov–dic).';
      } else if (step >= 33) {
        statusNote = 'CANALE DI SUEZ BLOCCATO (Crisi di Suez Ott–Dic 1956) — Evacuazione UK/FRA 22 Dic, UNEF & Occupazione Israeliana di Sinai/Gaza';
        isContested = true;
        color = '#dc2626';
        description = 'Al 31 dicembre 1956 il Canale di Suez (nazionalizzato da Nasser il 26 luglio) è ancora ostruito dalle navi affondate durante la guerra di ottobre–novembre: Regno Unito e Francia hanno completato l\'evacuazione della Zona del Canale il 22 dicembre sotto presidio UNEF dell\'ONU, ma Israele occupa ancora la Striscia di Gaza e oltre l\'80% del Sinai (fino a Sharm el-Sheikh). Tutto il traffico petrolifero verso l\'Europa è deviato attorno al Capo di Buona Speranza, mentre sul fianco maghrebino Marocco e Tunisia sono indipendenti e infuria la Battaglia di Algeri.';
      } else if (step >= 32) {
        statusNote = 'Corridoio Mediterraneo–Suez — Emergenza EOKA a Cipro (1° Apr), Nord Costantinese (20 Ago) & Patto di Baghdad';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1955 il corridoio attraversa l\'Egeo e il Levante toccando Cipro scossa dall\'insurrezione EOKA (1° apr; emergenza 26 nov 1955), costeggia il Nord Costantinese in piena Guerra d\'Algeria (20 ago) e il Canale di Suez (ancora gestito dalla Compagnie Universelle mentre procede lo sgombero militare UK 1954–56), con il Sudan ormai alla vigilia dell\'indipendenza (1° gen 1956) mentre infuria l\'ammutinamento di Torit e mentre la rotta prosegue verso l\'Asia sud-orientale dopo la fine dell\'enclave francese di Hải Phòng (16 mag).';
      } else if (step >= 31) {
        statusNote = 'Corridoio Mediterraneo–Suez — Accordo di Suez (19 Ott), Ritorno Trieste, Guerra d\'Algeria (1° Nov) & Ritiro da Hải Phòng';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1954 la linea attraversa l\'Adriatico dopo la chiusura del TLT (Trieste all\'Italia dal 26 ott), costeggia l\'Algeria scossa dal Toussaint Rouge (1° nov 1954) e il Canale di Suez dopo l\'accordo anglo-egiziano di sgombero in 20 mesi (19 ott, Nasser al Cairo), oltrepassa Pondichéry trasferita all\'India (1° nov) e alimenta lo Stato del Vietnam a sud del 17° parallelo nonché il ponte marittimo dei 300 giorni da Hải Phòng (Passage to Freedom).';
      } else if (step >= 30) {
        statusNote = 'Corridoio Mediterraneo–Suez — Repubblica d\'Egitto (18 Giu 1953), Iran Post-Ajax (Zahedi) & Crisi Trieste TLT (Dic 1953)';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1953 la rotta attraversa la crisi adriatica del Territorio Libero di Trieste (ancora AMG/VUJA dopo gli scontri di novembre), costeggia la Libia entrata nella Lega Araba (28 mar) e la neo-proclamata Repubblica d\'Egitto (18 giu, Naguib/Nasser), collega il Golfo Persico dopo il colpo di Stato pro-Scià in Iran (Operazione Ajax, 19 ago) e sostiene nell\'Oceano Indiano la Federazione coloniale di Rhodesia-Nyasaland (FRN), il Kenya e l\'Unione Francese verso Laos, Cambogia e Điện Biên Phủ.';
      } else if (step >= 29) {
        statusNote = 'Corridoio Mediterraneo–Suez — Egitto Rivoluzionario (Fuad II), Rottura Iran–UK, Federazione Eritrea & Mau Mau Kenya (Dic 1952)';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1952 il corridoio collega l\'area NATO mediterranea (estesa a Grecia e Turchia dal 18 feb) con tre fronti caldi: l\'Egitto governato de facto dagli Ufficiali Liberi sotto Re Fuad II (ancora Regno d\'Egitto con bandiera del 1923 fino al giu 1953), il Golfo Persico dopo la rottura diplomatica iraniana con Londra (22 ott 1952), la neonata Federazione di Etiopia ed Eritrea sul Mar Rosso (15 set 1952) e l\'Oceano Indiano verso il Kenya in Stato d\'Emergenza Mau Mau (20 ott 1952) e il Vietnam di Nà Sản e Điện Biên Phủ.';
      } else if (step >= 28) {
        statusNote = 'Corridoio Mediterraneo–Suez — Guerriglia nel Canale di Suez (Ott 1951), Blocco di Abadan & Indipendenza del Regno Unito di Libia (24 Dic 1951)';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1951 il corridoio attraversa tre snodi cruciali: nel Mediterraneo centrale nasce il 24 dicembre 1951 lo Stato sovrano del Regno Unito di Libia (Tripoli e Bengasi); nella Zona del Canale di Suez (Ismailia, Suez, Port Said) infuria la guerriglia armata egiziana dopo l\'abrogazione unilaterale del Trattato del 1936 (ottobre 1951); nel Golfo Persico la Royal Navy mantiene l\'embargo sul petrolio iraniano dopo l\'espulsione dei tecnici AIOC da Abadan.';
      } else if (step >= 27) {
        statusNote = 'Corridoio Mediterraneo–Suez — Crisi Petrolifera di Abadan (Mag–Giu 1951) & Libia Provvisoria';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 30 giugno 1951 la nazionalizzazione iraniana dell\'AIOC ad Abadan nel Khuzestan (governo Mossadegh) blocca le esportazioni petrolifere britanniche verso Suez; in Libia permane la BMA britannica/Fezzan francese accanto al Governo Federale Provvisorio (29 marzo), mentre prosegue la Linea de Lattre in Indocina.';
      } else if (step >= 26) {
        statusNote = 'Corridoio Mediterraneo–Suez — Ris. ONU Eritrea, AFIS Somalia, Repubblica d\'Indonesia & Convogli Suez (Dic 1950)';
        isContested = false;
        color = '#5aa0c2';
        description = 'Al 31 dicembre 1950 la linea Gibilterra–Malta–Suez collega i traffici europei alla Somalia fiduciaria (AFIS), all\'Eritrea BMA (Risoluzione ONU 390 A(V) del 2 dicembre 1950), alla Repubblica d\'India, allo Stato unitario d\'Indonesia e al Tonchino di de Lattre.';
      } else if (step >= 25) {
        statusNote = 'Corridoio Mediterraneo–Suez — Repubblica dell\'India, AFIS Somalia & Convogli Suez (Giu 1950)';
        isContested = false;
        color = '#5aa0c2';
        description = 'Al 30 giugno 1950 l\'arteria Gibilterra–Malta–Suez collega i traffici verso la sovrana Repubblica dell\'India (26 gen 1950), il nuovo mandato AFIS italiano in Somalia (1° apr 1950), la Federazione della Malesia (nuova bandiera 26 mag) e i convogli francesi verso Saigon.';
      } else if (step >= 24) {
        statusNote = 'Corridoio Mediterraneo–Suez (Fine Guerre Civile Greca & Armistizi Arabo-Israeliani Completati, Dic 1949)';
        isContested = false;
        color = '#5aa0c2';
        description = 'Al 31 dicembre 1949, chiusi tutti gli armistizi arabo-israeliani (con l\'accordo Siria-Israele del 20 luglio) e terminata la Guerra Civile Greca (16 ottobre 1949), l\'arteria Gibilterra–Malta–Suez sostiene i traffici petroliferi verso gli Stati Uniti d\'Indonesia (RIS), l\'India (Dominion) e i convogli francesi verso Saigon.';
      } else if (step >= 23) {
        statusNote = 'Corridoio Mediterraneo–Suez (Linea Verde Armistiziale 1949 & Canal Zone)';
        isContested = false;
        color = '#5aa0c2';
        description = 'Al 30 giugno 1949, dopo gli Armistizi di Rodi tra Israele ed Egitto/Libano/Giordania e l\'apertura dello sbocco israeliano sul Mar Rosso a Eilat (Operazione Uvda), la rotta Suez–Mediterraneo garantisce i traffici petroliferi del Golfo, i rifornimenti francesi verso Saigon e i collegamenti dell\'Unione con l\'Asia meridionale.';
      } else if (step >= 18) {
        statusNote = step >= 19 ? 'Corridoio Marittimo Postbellico Suez–Mediterraneo' : 'Rotta Postbellica Rimpatrio & Presidio Suez (1945)';
        isContested = false;
        color = '#5aa0c2';
        description = step >= 19
          ? 'Arteria marittima internazionale lungo il Canale di Suez presidiato nella Canal Zone britannica, fondamentale per i traffici petroliferi del Golfo e la smobilitazione imperiale dall\'India.'
          : 'Corridoio marittimo riaperto al traffico mercantile postbellico e ai trasferimenti navali verso l\'India, la Malesia e l\'Estremo Oriente.';
      } else if (step < 6) {
        statusNote = 'Arteria Imperiale Britannica Aperta';
        description = 'Il corridoio marittimo più rapido per collegare la Gran Bretagna con l\'Egitto, l\'India Britannica e Singapore attraverso Gibilterra e Suez.';
      } else if (step < 10) {
        statusNote = 'Rotte del Mediterraneo Bloccate / Rerouted al Capo';
        isContested = true;
        color = '#e07a5f';
        description = 'Dopo l\'entrata in guerra dell\'Italia (giugno 1940), il canale di Sicilia diventa intransitabile per i mercantili alleati sotto il tiro delle forze aero-navali dell\'Asse. Il traffico di linea viene deviato attorno all\'Africa (Rotta del Capo); solo convogli da guerra speciali (Operation Halberd, Tiger) tentano la traversata scortati dalla Force H.';
      } else if (step === 10) {
        statusNote = 'Assedio di Malta & Operazione Pedestal (Battaglia di Mezzo Agosto)';
        isContested = true;
        color = '#e07a5f';
        description = 'Con il transito ordinario deviato sulla Rotta del Capo e la Panzerarmee Afrika ferma a El Alamein, nell\'agosto 1942 i convogli britannici affrontano la furiosa Battaglia di Mezzo Agosto (Operazione Pedestal, 10-15 agosto 1942): a caro prezzo (perdita della portaerei HMS Eagle), la petroliera SS Ohio raggiunge La Valletta garantendo la sopravvivenza di Malta.';
      } else if (step === 11) {
        statusNote = 'Operazione Torch & Sblocco Definitivo di Malta (Convoglio Stoneage)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Gli sbarchi alleati in Algeria e Marocco (Operazione Torch, 8 novembre 1942) e la riconquista della Cirenaica consentono l\'arrivo a Malta del convoglio MW 13 (Operazione Stoneage, 20 novembre 1942) senza alcuna perdita: l\'assedio di Malta è infranto definitivamente e le forze aeronavali alleate dominano il Mediterraneo centrale.';
      } else {
        statusNote = 'Riapertura del Canale di Sicilia & Controllo Totale Alleato';
        isContested = false;
        color = '#5aa0c2';
        description = 'Con la capitolazione totale delle forze dell\'Asse in Tunisia (13 maggio 1943) e l\'invasione anfibia alleata della Sicilia (Operazione Husky, 10 luglio 1943), il Canale di Sicilia e l\'intero bacino del Mediterraneo sono definitivamente riaperti alla libera navigazione delle flotte alleate, ripristinando la rotta marittima più rapida verso il Canale di Suez e l\'India.';
      }
      break;

    case 'cape_route':
      if (step >= 67) {
        statusNote = 'GOLFO & INDIANO 1990 — Kuwait Annesso (2 Ago) · Blocco Navale Ris. 661 & Desert Shield · Namibia Indipendente (21 Mar · Walvis Bay SAF) · Yemen Unificato (22 Mag) · Ritiro IPKF (24 Mar)';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico e nell Oceano Indiano del 1990 l Iraq invade e annette il Kuwait (2–28 ago · embargo marittimo Ris. 661 e schieramento difensivo Desert Shield · nessuna offensiva Desert Storm pre-1991). La Namibia conquista l indipendenza (Walvis Bay ancora SAF), lo Yemen si riunifica (YEM_1990) e l IPKF lascia totalmente lo Sri Lanka (24 mar).';
      } else if (step >= 66) {
        statusNote = 'INDIANO & AFRICA 1989 — UNTAG Namibia (1° Apr) · Ritiro IPKF Concordato (18 Set) · EPRDF Tigray · Nimba Liberia (24 Dic)';
        isContested = true;
        color = '#ad7e64';
        description = 'In Africa e nell Oceano Indiano del 1989 si avvia la transizione ONU UNTAG in Namibia (1° apr · vittoria SWAPO nov), l EPRDF conquista il Tigray, scoppia la guerra civile liberiana a Nimba (24 dic) e Colombo concorda il ritiro dell IPKF (18 set). Nel Golfo Persico prosegue la tregua UNIIMOG dopo la morte di Khomeini (3 giu).';
      } else if (step >= 65) {
        statusNote = 'GOLFO PERSICO & AFRICA 1988 — Cessate il Fuoco Iran–Iraq UNIIMOG (`IQBA` 100% `IRQ` · 20 Ago) · Op. Cactus (`MDV`) · Afabet (`EPLF`) · Accordi NY (`AOCCU`/`AOCNN`)';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico l’Iraq riconquista al-Faw, Shalamcheh e Majnoon raggiungendo il cessate il fuoco UNIIMOG del 20 agosto (`IQBA` torna al 100% `IRQ` senza co-bandiera `IRN`). Nell’Oceano Indiano paracadutisti indiani sventano il golpe alle Maldive (Op. Cactus 3 nov); nel Corno d’Africa l’EPLF vince ad Afabet e in Angola gli Accordi di New York (22 dic) sanciscono il ritiro sudafricano completato ad agosto.';
      } else if (step >= 64) {
        statusNote = 'GOLFO PERSICO & INDIANO 1987 — Operation Earnest Will USA · Karbala-5 & al-Faw (`IQBA` `IRN`) · IPKF Sri Lanka (`CEY`+`IND`) · Cuito Cuanavale (`AOCCU`)';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico gli USA avviano l’Operation Earnest Will di scorta navale e colpiscono piattaforme iraniane (Nimble Archer ott), mentre dopo Karbala-5 l’Iran mantiene al-Faw e Majnoon (`IQBA`). Nell’Oceano Indiano l’IPKF sbarca in Sri Lanka (`CEY`+`IND`, Jaffna Op. Pawan); in Africa il Ciad espelle la Libia dal BET (sola Aouzou `LBY`), il Marocco completa il 6° Berm, l’Etiopia diviene PDRE (`ETH_1987`), il Lesotho adotta `LSO_1987` e Cuba/FAPLA difendono Cuito Cuanavale.';
      } else if (step >= 63) {
        statusNote = 'HORMUZ TANKER WAR & AFRICA 1986 — Iran Conquista al-Faw (`IQBA` Val-Fajr 8) · Yemen Sud Aden (`YMD`) · NRA Kampala (`UGA`) · Sentenza CIG Agacher (`MLI`/`HVO`) · `SAF` Emergenza';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico l’Iran conquista la penisola irachena di al-Faw in Val-Fajr 8 (9–11 feb · `IQBA` co-bandiera `IRN`), riprende Mehran (lug) e sostiene la Tanker War, mentre Aden affronta la guerra civile (`YMD` al-Attas gen). In Africa Museveni entra a Kampala (26 gen), la CIG divide Agacher (22 dic), il Mozambico perde Machel (19 ott -> Chissano), il Sudafrica impone l’emergenza nazionale (12 giu) e il Lesotho resta `LSO_1966` dopo il golpe Lekhanya.';
      } else if (step >= 62) {
        statusNote = 'HORMUZ TANKER WAR & AFRICA 1985 — Op. Badr (`IQBA`), Bandiera `OMN_1985`, Guerra Natale Agacher, Fiume Lomba (`AOCCU`) & Emergenza `SAF`';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico l’Oman adotta le bande uguali `OMN_1985` e la Guerra Iran–Iraq infuria con l’Operazione Badr (mar), la Guerra delle Città e i raid su Kharg (al-Faw ancora `IRQ`, Majnoon `IRN`). Nell’Africa sub-sahariana: golpe Swar al-Dahab (`SUD` 6 apr), Okello vs NRA (`UGA` 27 lug), Babangida (`NGA` 27 ago), Guerra di Natale Agacher (`MLI`/`HVO` 25–30 dic), Battaglia del Fiume Lomba (`AOCCU`), 4°/5° Berm nel Sahara (`MAR`/`RASD`) ed emergenza in Sudafrica (`SAF` lug).';
      } else if (step >= 61) {
        statusNote = 'HORMUZ TANKER WAR & OCEANO INDIANO 1984 — Op. Kheibar Isole Majnoon (`IQBA`) · Indip. Brunei (`BRN_1984`) · India Rajiv Gandhi · Lusaka/Nkomati';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico l’Iran espugna le Isole Majnoon (`IQBA` · Op. Kheibar feb–mar) e scoppia la Guerra delle Petroliere (raid su Kharg e rotte verso Hormuz); nell’Oceano Indiano l’India affronta Op. Blue Star (giu), l’assassinio di Indira Gandhi (-> Rajiv Gandhi 31 ott) e Bhopal (dic), le Isole Cocos votano l’integrazione in Australia (`AST` 6 apr) ed in Africa australe si firmano Lusaka (`AOCNN` 16 feb) e Nkomati (`MOZ` 16 mar) mentre il Marocco esce dall’OUA (12 nov).';
      } else if (step >= 57) {
        statusNote = 'ROTTA DEL CAPO & GOLFO PERSICO 1980 — Guerra Iran–Iraq (`IRQ` Khorramshahr / Assedio Abadan `IRN_1980`) · Indip. Zimbabwe (`ZWE`)';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel Golfo Persico il 22 settembre 1980 scoppia la Guerra Iran–Iraq: l’Iraq occupa Khorramshahr (`IRN_KHZ_WEST`, 10 nov), Mehran e Qasr-e Shirin mentre Abadan (`IRN_KHZ`, bandiera `IRN_1980` del 29 lug) resiste assediata minacciando la navigazione energetica attraverso Hormuz. In Africa nasce la Repubblica dello Zimbabwe (`ZWE_1980`, 18 apr), scoppiano i golpe in Liberia (Samuel Doe, 12 apr), Guinea-Bissau (Vieira, 14 nov) e Alto Volta (Saye Zerbo, 25 nov) e Milton Obote torna al potere in Uganda (17 dic).';
      } else if (step >= 56) {
        statusNote = 'ROTTA DEL CAPO & HORMUZ 1979 — Repubblica Islamica `IRN_1979`, Fine CENTO, Crisi Mecca & Accordi Lancaster House Rhodesia (`UK`)';
        isContested = true;
        color = '#ad7e64';
        description = 'Nel 1979 il Golfo Persico e l’Oceano Indiano vivono la Rivoluzione Islamica iraniana (`IRN` `Neutrale`, `IRN_1979`, Crisi Ostaggi USA 4 nov, scioglimento CENTO) e la crisi della Grande Moschea della Mecca (nov–dic), mentre Saddam Hussein assume la presidenza a Baghdad (16 lug · confine Iran ancora in pace pre-1980). In Africa australe gli Accordi di Lancaster House (21 dic) riportano temporaneamente la Rhodesia sotto governatorato britannico diretto (`UK` Lord Soames).';
      } else if (step >= 55) {
        statusNote = 'ROTTA DEL CAPO & HORMUZ 1978 — Scioperi Petroliferi & Insurrezione `IRN`, Vittoria Ogaden `ETH`, Shaba II Kolwezi (`ZAI`) & `COM_1978`';
        isContested = true;
        color = '#ad7e64';
        description = 'Lungo il Golfo Persico e l\'Oceano Indiano nel 1978 gli scioperi petroliferi della Rivoluzione Iraniana (`IRN`, Scià ancora a Teheran) scuotono le forniture greggio; alle Comore (`COM_1978`) il golpe Denard riporta Ahmed Abdallah (Mayotte resta `FRA`). In Africa australe/centrale l\'Etiopia riconquista l\'Ogaden (`ETH`), mentre Legione Straniera francese e paracadutisti belgi liberano Kolwezi nella crisi Shaba II (`ZAI`, mag).';
      } else if (step >= 54) {
        statusNote = 'ROTTA DEL CAPO 1977 — Guerra dell\'Ogaden (`SOM`), Gibuti (`DJI`), Golpe Seychelles (`SYC_1977`), Shaba I (`ZAI`), Embargo `SAF` Ris. 418';
        isContested = true;
        color = '#ad7e64';
        description = 'Lungo l\'Oceano Indiano e il Capo nel 1977: la Somalia (`SOM`) espelle i consiglieri sovietici (13 nov, abbandono di Berbera) mentre il ponte aereo URSS/Cuba rifornisce Etiopia (`ETH`); alle Seychelles France-Albert René instaura la bandiera `SYC_1977` (5 giu). In Africa australe/centrale lo Zaire respinge Shaba I nel Katanga (`ZAI`, mag), la Rhodesia effettua raid in Mozambico (nov) e l\'ONU impone al Sudafrica (`SAF`, Bophuthatswana fittizio non riconosciuto) l\'embargo obbligatorio sulle armi (Ris. 418, 4 nov).';
      } else if (step >= 53) {
        statusNote = 'ROTTA DEL CAPO 1976 — Angola 100% MPLA (`AGO`), Mozambico (`MOZ` · Maputo), Seychelles (`SYC` · +BIOT) & Crisi Soweto/Transkei (`SAF`)';
        isContested = true;
        color = '#ad7e64';
        description = 'Lungo l’Oceano Indiano le neo-indipendenti Seychelles (29 giu 1976, `SYC_1976`) recuperano Aldabra, Farquhar e Desroches dal BIOT. Sull’Atlantico l’MPLA consolida tutte le 18 province dell’Angola (`AGO`) dopo il ritiro sudafricano del 27 marzo 1976, mentre la Nigeria vara i 19 Stati (3 feb) e il Sudafrica è scosso da Soweto (16 giu) e dal non riconoscimento ONU del Transkei (26 ott).';
      } else if (step >= 52) {
        statusNote = 'ROTTA DEL CAPO 1975 — Indip. Mozambico (25 Giu), Capo Verde (5 Lug), Comore (6 Lug · No Mayotte FRA), São Tomé (12 Lug) & Angola (11 Nov)';
        isContested = true;
        color = '#ad7e64';
        description = 'Nonostante la riapertura del Canale di Suez (5 giu 1975), le superpetroliere VLCC continuano a doppiare il Capo di Buona Speranza tra la nuova Repubblica Popolare del Mozambico (25 giu), Capo Verde (5 lug), São Tomé (12 lug) e la Repubblica Popolare d’Angola (11 nov, guerra civile MPLA+Cuba vs FNLA/Zaire & UNITA/SAF).';
      } else if (step >= 47) {
        statusNote = 'Arteria Petrolifera Principale Golfo Persico–Europa (Suez Chiuso · 1970)';
        color = '#d98a4a';
        description = 'Con il Canale di Suez ancora chiuso nel 1970, la Rotta del Capo resta il corridoio obbligato delle superpetroliere dal Golfo Persico (Oman di Qaboos e protettorati britannici del Golfo) verso l’Europa occidentale e il Nord America.';
      } else if (step >= 46) {
        statusNote = 'ROTTA OBBLIGATA DEL CAPO (1969) — Ifni a `MAR`, Golpi `LBY`/`SUD`/`SOM`, Biafra Owerri–Uli & Suez Chiuso';
        isContested = true;
        color = '#e07a5f';
        description = 'Con il Canale di Suez bloccato dalla Guerra d\'Attrito (`UAR` vs `ISR`), il traffico energetico tra Golfo Persico ed Europa transita lungo il Capo di Buona Speranza (`SAF`). In Africa la Spagna retrocede Ifni al Marocco (`MAR`, 30 giu), cambiano regime Sudan (`SUD`, 25 mag, bandiera `SUD_1956`), Libia (`LBY`, 1° set, `LBY_1969`) e Somalia (`SOM`, 21 ott), il Congo-Brazzaville proclama la Repubblica Popolare (`COG`, 31 dic, `COG_1958`), mentre il Biafra (`BIA`) resiste nella sola sacca di Owerri–Uli dopo la perdita di Umuahia (22 apr).';
      } else if (step >= 45) {
        statusNote = 'ARTERIA MONDIALE OBBLIGATA POST-SUEZ (1968) — Indipendenza `MUS`/`SWZ`/`GNQ` · Port Harcourt `NGA` · `RHO_1968`';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1968 il Canale di Suez resta chiuso al traffico internazionale dirottando le superpetroliere lungo il Capo di Buona Speranza (`SAF`). Nell\'Oceano Indiano accedono all\'indipendenza Mauritius (`MUS`, 12 mar) e Swaziland (`SWZ`, 6 set) e le Maldive (`MDV`) divengono Repubblica (11 nov, RAF Gan UK); nel Golfo di Guinea nasce la Guinea Equatoriale (`GNQ`, 12 ott) e la Nigeria (`NGA`) conquista Port Harcourt (19 mag) tagliando il Biafra (`BIA`) dal mare; la Rhodesia adotta la bandiera `RHO_1968` (11 nov).';
      } else if (step >= 44) {
        statusNote = 'ARTERIA MONDIALE OBBLIGATA POST-SUEZ (Chiusura 5 Giu 1967) — Yemen del Sud (`YMD`), Biafra & Embargo Rhodesia';
        isContested = true;
        color = '#e07a5f';
        description = 'Al 31 dicembre 1967, con la chiusura del Canale di Suez (5 giu 1967, "Flotta Gialla" bloccata ai Laghi Amari), l\'intero traffico petrolifero e commerciale tra Europa, Golfo Persico e Asia è dirottato attorno al Capo di Buona Speranza. Sul Mar Rosso debutta la Repubblica Popolare dello Yemen Meridionale (`YMD`, Aden 30 nov); nel Golfo di Guinea il blocco navale nigeriano stringe il Biafra (`BIA`), mentre prosegue il Beira Patrol contro la Rhodesia (`RHO`).';
      } else if (step >= 43) {
        statusNote = 'Rotta del Capo & Oceano Indiano 1966 — Guyana, Botswana, Lesotho & Barbados Indipendenti · SWAPO Namibia · Fine Konfrontasi';
        isContested = true;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1966 Guyana (`GUY`), Botswana (`BWA`), Lesotho (`LSO`) e Barbados (`BRB`) sono indipendenti nel Commonwealth, Indonesia e Malaysia hanno posto fine alla Konfrontasi (11 ago), persiste l\'embargo navale/petrolifero Beira Patrol sulla Rhodesia UDI (`RHO`), scoppia la guerriglia SWAPO in Namibia (`SAF`) e cresce la tensione intorno a Aden (`UK`).';
      } else if (step >= 42) {
        statusNote = 'Rotta del Capo & Oceano Indiano 1965 — Gambia & Maldive Indipendenti, Rhodesia UDI & Embargo, Singapore Sovrana';
        isContested = true;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1965 Gambia (`GMB`, 18 feb) e Sultanato delle Maldive (`MDV`, 26 lug · base RAF Gan UK) sono indipendenti, Singapore (`SGP`, 9 ago) presidia lo Stretto di Malacca, mentre la Rhodesia (`RHO`) proclama l\'UDI (11 nov) affrontando l\'embargo petrolifero ONU e il blocco navale Beira Patrol.';
      } else if (step >= 41) {
        statusNote = 'Rotta del Capo & Oceano Indiano 1964 — Tanzania Unita, Malawi & Zambia Indipendenti, Mozambico FRELIMO';
        isContested = true;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1964 Tanganica e Zanzibar sono unificate nella Repubblica Unita di Tanzania (`TZA`), Malawi (`MWI`) e Zambia (`ZMB`) sono indipendenti nel Commonwealth, il Kenya è Repubblica (`KEN`), la Rhodesia è colonia autogovernata sotto Ian Smith (`UK`, bandiera azzurra `RHO_1964`) e in Mozambico (`POR`) il FRELIMO lancia la guerra d\'indipendenza (25 set).';
      } else if (step >= 40) {
        statusNote = 'Rotta del Capo & Oceano Indiano 1963 — OUA, Kenya & Zanzibar Indipendenti, Guinea-Bissau & Scioglimento Rhodesia-Nyasaland';
        isContested = true;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1963 nasce ad Addis Abeba l\'OUA (25 mag), il Sultanato di Zanzibar (10 dic) e il Kenya (12 dic) accedono all\'indipendenza sull\'Oceano Indiano, il Katanga rientra definitivamente nel Congo-Léopoldville (gen), scoppia la guerra del PAIGC in Guinea-Bissau (gen) e la Federazione di Rhodesia e Nyasaland si scioglie alla mezzanotte del 31 dicembre.';
      } else if (step >= 38) {
        statusNote = 'Rotta del Capo & Atlantico Africano 1961 — Sierra Leone, Tanganica, Repubblica Sudafrica, Angola & Congo';
        isContested = true;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1961 Sierra Leone (27 apr) e Tanganica (9 dic, esclusa Zanzibar UK) diventano sovrani, il Sudafrica proclama la Repubblica uscendo dal Commonwealth (31 mag), il Camerun Britannico si divide tra Nigeria (1° giu) e Camerun Federale (1° ott), scoppia la Guerra d\'Indipendenza in Angola (Portogallo) e in Congo Léopoldville riassorbe Stanleyville/Kivu/Sud-Kasai contro il Katanga.';
      } else if (step >= 37) {
        statusNote = 'Rotta del Capo & "L\'Anno dell\'Africa" (1960) — 17 Nuove Repubbliche Sovrane · Crisi del Congo & Massacro di Sharpeville';
        isContested = true;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1960 diciassette nuovi Stati africani sovrani si affacciano sulle rotte atlantiche e indiane (Camerun, Togo, Madagascar, Congo-Léopoldville, Somalia, Dahomey, Niger, Alto Volta, Costa d\'Avorio, Ciad, Centrafrica, Congo-Brazzaville, Gabon, Senegal, Mali, Nigeria e Mauritania). L\'ex Congo Belga è diviso tra Léopoldville, Katanga, Sud Kasai e Stanleyville sotto missione ONUC, mentre il Sudafrica vive lo stato d\'emergenza post-Sharpeville restando Unione nel Commonwealth.';
      } else if (step >= 36) {
        statusNote = 'Rotta del Capo & Golfo di Guinea — Federazione del Mali (4 Apr), 7 Bandiere Comunità Francese & Rivoluzione Ruandese (Nov 1959)';
        isContested = false;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1959 Senegal e Sudan Francese sono uniti nella Federazione del Mali (Dakar, 4 apr), sette repubbliche autonome adottano le bandiere 1959 nella Comunità Francese (Gabon col cantone francese), il Camerun è a poche ore dall\'indipendenza del 1° gen 1960, il Congo Belga è agitato dai moti post-Léopoldville e il Ruanda-Urundi affronta la Rivoluzione Ruandese del nov 1959 sotto tutela belga.';
      } else if (step >= 35) {
        statusNote = 'Rotta del Capo & Golfo di Guinea — Indipendenza Guinea (2 Ott) & Comunità Francese (Dic 1958)';
        isContested = false;
        color = '#ad7e64';
        description = 'Al 31 dicembre 1958 la Guinea di Ahmed Sékou Touré (2 ottobre 1958) diviene Stato sovrano nell\'Africa Occidentale mentre 11 repubbliche autonome AOF/AEF e il Madagascar aderiscono alla nuova Comunità Francese della V Repubblica; la navigazione commerciale lungo il Capo e Suez prosegue regolarmente.';
      } else if (step >= 34) {
        statusNote = 'Rotta del Capo Rientrata alla Normalità Post-Suez (Apr 1957) — Indipendenza del Ghana (6 Mar 1957)';
        isContested = false;
        color = '#ad7e64';
        description = 'Dall\'aprile 1957, con la riapertura del Canale di Suez al traffico mondiale, le superpetroliere europee riprendono la via mediterranea riducendo il sovraccarico emergenziale intorno al Capo di Buona Speranza; lungo la costa occidentale africana il nuovo Stato indipendente del Ghana (6 marzo 1957) presidia il Golfo di Guinea.';
      } else if (step >= 33) {
        statusNote = 'ARTERIA PETROLIFERA D\'EMERGENZA — Chiusura Canale di Suez (Nov–Dic 1956)';
        isContested = true;
        color = '#e07a5f';
        description = 'Nel novembre–dicembre 1956, a seguito dell\'ostruzione del Canale di Suez durante la Crisi di Suez, l\'intera flotta di superpetroliere e mercantili tra Golfo Persico, Asia ed Europa occidentale viene nuovamente dirottata attorno al Capo di Buona Speranza (Sudafrica).';
      } else if (step >= 18) {
        statusNote = 'Rotta Commerciale Sudafrica–Oceano Indiano';
        description = 'Linea oceanica pacifica del dopoguerra tra l\'Europa, il Sudafrica e i nuovi Dominion dell\'Asia meridionale (India e Pakistan al 1947).';
      } else if (step >= 14) {
        statusNote = 'Rotta Logistica di Riserva e Teatro Indiano-SEAC';
        description = 'Dopo la riapertura del Mediterraneo, la rotta del Capo sostiene i rifornimenti strategici per il Comando Alleato del Sud-Est Asiatico (SEAC) a Ceylon, in India e in Birmania.';
      } else if (step < 6) {
        statusNote = 'Rotta Oceanica Secondaria';
        description = 'Rotta commerciale trans-oceanica di collegamento tra l\'Impero Britannico, l\'Africa australe e l\'Oceano Indiano.';
      } else {
        statusNote = 'La Lifeline Primaria dell\'Impero Britannico';
        description = 'Con il Mediterraneo chiuso ai mercantili, la circumnavigazione dell\'Africa (12.000 miglia) diventa l\'arteria irrinunciabile per rifornire l\'VIII Armata in Egitto e le guarnigioni in India, scortata dalle basi di Freetown e Simon\'s Town.';
      }
      break;

    case 'pacific_singapore_tokyo':
      if (step >= 17) {
        statusNote = 'Arteria Recisa — Blocco Totale Alleato (Operazione Starvation)';
        isContested = true;
        color = '#7a7a7a';
        description = 'Primavera 1945: la marina mercantile giapponese è annientata dai sommergibili USA, dagli attacchi della Task Force 38 nel Mar Cinese Meridionale e dalle mine dei B-29; il collegamento con Singapore e Palembang è definitivamente spezzato.';
      } else if (step >= 14) {
        statusNote = 'Rotta Giapponese Stritolata dai Sommergibili & Aviazione USA';
        isContested = true;
        color = '#e07a5f';
        description = 'Dalla metà del 1944 i sommergibili statunitensi della Pacific Fleet (wolfpacks nel Canale di Luzon) e le incursioni aeree alleate affondano la maggior parte delle petroliere giapponesi dirette da Sumatra e Borneo verso il Giappone.';
      } else if (step < 9) {
        statusNote = 'Linee Commerciali e Petrolifere Giapponesi';
        description = 'L\'arteria vitale per l\'approvvigionamento di riso, ferro e petrolio verso le isole metropolitane dell\'Impero Giapponese.';
      } else if (step === 9) {
        statusNote = 'Direttrice d\'Invasione a Sud (Nanshin-ron)';
        isContested = true;
        color = '#e63946';
        description = 'In seguito all\'embargo petrolifero totale imposto dagli Alleati nell\'estate 1941, la rotta si trasforma nella direttrice d\'assalto della Marina Imperiale per la conquista lampo della Malesia, di Singapore e dei campi petroliferi delle Indie Olandesi.';
      } else {
        statusNote = 'Arteria Imperiale della Sfera di Co-Prosperità (Palembang & Balikpapan -> Tokyo)';
        isContested = false;
        color = '#b33d4a';
        description = 'Con la conquista di Singapore (febbraio 1942), delle Indie Orientali Olandesi (marzo 1942) e delle Filippine (maggio 1942), l\'Impero Giapponese controlla interamente l\'arteria marittima del Mar Cinese Meridionale, convogliando petrolio, gomma e stagno verso la madrepatria.';
      }
      break;

    case 'transpacific_us_hawaii':
      if (step >= 67) {
        statusNote = 'PACIFICO & ASIA 1990 — Fine TTPI ONU (Ris. 683 · 22 Dic · FSM/MHL/CNMI · Palau TTPI) · Elezioni Myanmar NLD · Mongolia Lug 1990 · Bougainville BRA';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Pacifico del 1990 la Risoluzione CdS ONU 683 (22 dic) pone formalmente fine al mandato fiduciario USA su Micronesia, Isole Marshall e Marianne Settentrionali (Palau resta TTPI; FSM/MHL ancora non ONU). A Bougainville il BRA proclama una UDI non riconosciuta e in Myanmar lo SLORC annulla il voto NLD.';
      } else if (step >= 66) {
        statusNote = 'PACIFICO & ASIA 1989 — Era Heisei (Akihito) · Tienanmen · Unione di Myanmar · Stato di Cambogia (CAM_1989) · Ritiro VIE & URSS AFG';
        isContested = true;
        color = '#3d6c96';
        description = 'In Asia orientale e nel Pacifico il 1989 vede l avvio dell Era Heisei in Giappone (8 gen), la repressione di Piazza Tienanmen in Cina (3–4 giu), la rinominazione dell Unione di Myanmar (18 giu), il ritiro completo sovietico dall Afghanistan (15 feb) e vietnamita dalla Cambogia (26 set · Pailin ai Khmer Rossi), le tre province in Nuova Caledonia e la capitale Palikir in Micronesia.';
      } else if (step >= 65) {
        statusNote = 'ROTTA PACIFICA & ASIA 1988 — Scontro Spratly (`CCP_CHI`/`VIE` 14 Mar) · SLORC Birmania (`BUR`) · Olimpiadi Seul (`ROK`) · Ritiro Fase 1 URSS Afghanistan · Matignon';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Mar Cinese Meridionale RPC e Vietnam si scontrano a Johnson South Reef (14 mar, 6 avamposti RPC nelle Spratly) mentre Hanoi avvia un ritiro parziale dalla Cambogia (`CAM`). A Rangoon lo SLORC prende il potere (18 set, ancora Birmania), a Seul si tengono le XXIV Olimpiadi (Roh Tae-woo), in Nuova Caledonia arrivano gli Accordi di Matignon e in Afghanistan l’URSS evacua il 50% della 40ª Armata (Salang/Kabul/Herat/Mazar ancora `SOV`).';
      } else if (step >= 64) {
        statusNote = 'ROTTA PACIFICA 1987 — Taiwan Fine Legge Marziale (`CHI` 15 Lug) · Repubblica delle Figi (`FJI_1970` Ott) · Elezioni Corea Sud (`ROK`) · Op. Magistral (`AFG_1987`)';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Pacifico e in Asia orientale Taiwan revoca la legge marziale (15 lug, Chiang Ching-kuo), le Figi proclamano la Repubblica uscendo dal Commonwealth (ott · `FJI_1970` invariata), la Corea del Sud elegge Roh Tae-woo (16 dic · Chun Doo-hwan ancora in carica fino feb 1988), l’India eleva Mizoram, Arunachal Pradesh e Goa e in Afghanistan l’Operazione Magistral raggiunge Khost (`AFG_1987`).';
      } else if (step >= 63) {
        statusNote = 'Rotta Pacifica 1986 — COFA `MHL_1986` & `FSM_1986` · Covenant `US_MNP_1986` (Solo Palau TTPI) · Rivoluzione EDSA (`PHL_1986`) · Vietnam Đổi Mới (`VIE`)';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Pacifico centrale entrano in vigore i COFA con gli USA per Isole Marshall (`MHL_1986`, 21 ott, Majuro) e Micronesia (`FSM_1986`, 3 nov, Kolonia) ed il Covenant Marianne Settentrionali (`US_MNP_1986`, 3–4 nov), lasciando nel TTPI la sola Palau (sciolta ONU solo 1990). A Manila People Power / EDSA insedia Corazon Aquino (`PHL_1986` blu navy), il Vietnam lancia il Đổi Mới (Nguyễn Văn Linh dic), l’Australia attua l’Australia Act (3 mar) e in Afghanistan arrivano i missili FIM-92 Stinger.';
      } else if (step >= 62) {
        statusNote = 'Rotta Pacifica 1985 — Filippine EO 1010 (`PHL_1985`), Offensiva Secca Cambogia (`CAM`), ANZUS Congelato & Rainbow Warrior (`NZL`)';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Sud-Est Asiatico l’offensiva secca RPK–Vietnam libera le basi di confine (`KH24`/`KH22` -> `CAM`, PM Hun Sen dal gen 1985); a Manila Marcos introduce la banda azzurro chiaro `PHL_1985` (25 feb) e in Afghanistan il contingente sovietico tocca il picco (~110k). Nel Pacifico meridionale il divieto nucleare di Wellington congela l’ANZUS (feb), la DGSE affonda la Rainbow Warrior ad Auckland (10 lug) e l’Australia restituisce Uluru agli Anangu (26 ott).';
      } else if (step >= 61) {
        statusNote = 'Rotta Pacifica 1984 — Indip. Brunei (`BRN_1984` · 6° ASEAN), Accordo Hong Kong (`UK`/`CCP_CHI` 19 Dic) & Taegeukgi `ROK_1984`';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Sud-Est Asiatico il Negara Brunei Darussalam (`BRN_1984`) conquista l’indipendenza il 1° gennaio divenendo il 6° membro ASEAN (7 gen); il 19 dicembre Regno Unito e Cina firmano la Dichiarazione Congiunta su Hong Kong (restituzione 1° lug 1997 · Hong Kong ancora `UK`); la Corea del Sud standardizza il Taegeukgi (`ROK_1984` 21 feb) e in Afghanistan l’URSS lancia la 7ª Offensiva del Panjshir (apr–mag).';
      } else if (step >= 57) {
        statusNote = 'Rotta Pacifica 1980 — Indip. Vanuatu (`VUT_1980`, 30 Lug) & Guerra del Cocco · Insurrezione Mujaheddin `AFG_1980` · Gwangju (`ROK`)';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Pacifico meridionale termina il condominio delle Nuove Ebridi e nasce la Repubblica di Vanuatu (`VUT_1980`, 30 lug, con soppressione della secessione di Espiritu Santo da parte della Kumul Force PNG ad agosto). In Asia la Corea del Sud vive la rivolta di Gwangju (18–27 mag) e la Quinta Repubblica di Chun Doo-hwan (27 ott), mentre in Afghanistan la 40ª Armata sovietica fronteggia l’insurrezione rurale dei Mujaheddin (oltre 70–80% delle campagne, `AFG_1980` dal 21 apr).';
      } else if (step >= 56) {
        statusNote = 'Rotta Pacifica 1979 — Relazioni USA–RPC 1° Gen · Caduta Phnom Penh (`CAM_1979`) · Guerra Sino-Vietnamita · Indip. Kiribati (`KIR`)';
        isContested = true;
        color = '#3d6c96';
        description = 'Il 1° gennaio 1979 Washington avvia le relazioni diplomatiche con la RPC (`CCP_CHI`, Taiwan Relations Act 10 apr su `CHI`); nel Pacifico centrale nasce la Repubblica di Kiribati (12 lug, `KIR_1979`, Trattato di Tarawa 20 set) e dal 1° ottobre Panama sopprime la Zona del Canale (`US_PCZ` -> `PAN`). Nel Sud-Est Asiatico Phnom Penh cade il 7 gennaio alla RPK (`CAM_1979` vs sacche Khmer Rossi `CAM_DK`) seguita dalla Guerra Sino-Vietnamita di febbraio–marzo e dal golpe militare 12.12 a Seul.';
      } else if (step >= 55) {
        statusNote = 'Rotta Pacifica 1978 — Invasione Vietnam Cambogia (25–31 Dic · `VIE` vs `CAM`), Indip. `SLB` & `TVL`, III Plenum Deng (`CCP_CHI`)';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Pacifico meridionale diventano indipendenti le Isole Salomone (`SLB`, 7 lug, Honiara) e Tuvalu (`TVL`, 1° ott, Funafuti). In Asia orientale Deng Xiaoping vara «Riforma e Apertura» al III Plenum (`CCP_CHI`, 18–22 dic, riconoscimento USA a Taipei fino al 31 dic), mentre dal 25 dicembre il Vietnam (`VIE`) invade la Kampuchea Democratica conquistando Kratié e le province orientali (Phnom Penh ancora `CAM` al 31 dic prima del 7 gen 1979).';
      } else if (step >= 54) {
        statusNote = 'Rotta Pacifica 1977 — Carter & Trattati Torrijos–Carter (`US_PCZ`), Scontri Cambogia–Vietnam (`CAM`/`VIE` 31 Dic), Deng Riabilitato (`CCP_CHI`), Sciolta SEATO';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel 1977 il Presidente USA Jimmy Carter firma i Trattati Torrijos–Carter sul Canale di Panama (7 set; `US_PCZ` ancora sotto controllo statunitense fino al 1979) e la SEATO si scioglie formalmente (30 giu). In Asia il Vietnam (`VIE`) entra all\'ONU (20 set) ma rompe le relazioni diplomatiche con la Kampuchea Democratica (`CAM`) il 31 dicembre dopo duri scontri al Becco del Pappagallo; in Cina Deng Xiaoping è riabilitato (lug), in India Morarji Desai guida il Janata Party e in Pakistan il Gen. Zia-ul-Haq prende il potere (5 lug).';
      } else if (step >= 53) {
        statusNote = 'Rotta Pacifica 1976 — Vietnam Riunificato (`VIE` · Città di Ho Chi Minh), Timor Timur (`IDN`) vs FRETILIN (`TLS`), Post-Mao (`CCP_CHI`) & Golpe Thai';
        isContested = true;
        color = '#3d6c96';
        description = 'Nel Pacifico occidentale il 2 luglio 1976 nasce la Repubblica Socialista del Vietnam riunificata (`VIE`, Saigon ridenominata Città di Ho Chi Minh) e in Cina la morte di Zhou Enlai e Mao Zedong porta Hua Guofeng al potere con l’arresto della Banda dei Quattro (6 ott); in Indonesia Giakarta annette Timor Est come 27ª provincia Timor Timur (17 lug, contrastata dal FRETILIN nei monti) e in Thailandia un golpe militare abbatte il governo civile (6 ott).';
      } else if (step >= 47) {
        statusNote = 'Ponte Aeronavale USA–Indocina (Vietnamizzazione 334.600) & Pacifico Sud Sovrano (1970)';
        color = '#3d6c96';
        description = 'Nel dicembre 1970 la linea transpacifica supporta il ripiegamento graduale del contingente USA nel Vietnam del Sud (~334.600 militari), l’incursione di primavera in Cambogia e l’ingresso nella sovranità dei nuovi Stati pacifici di Tonga (4 giu) e Figi (10 ott).';
      } else if (step >= 46) {
        statusNote = 'Rotta Transpacifica USA 1969 — Apollo 11, Nixon & Vietnamizzazione (~475k), Morte Hồ Chí Minh & Scontri Ussuri';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1969 gli Stati Uniti guidati da Richard Nixon celebrano l\'allunaggio dell\'Apollo 11 (20 lug, ammaraggio nel Pacifico) e avviano la Vietnamizzazione (~475.000 truppe USA in `SVN`) davanti al nuovo GRP/PRG (8 giu), mentre ad Hà Nội muore Hồ Chí Minh (2 set). In Indonesia l\'ONU approva la Ris. 2504 sull\'Irian Barat (19 nov), la Malaysia è sotto emergenza MAGERAN (13 mag), Nixon e Satō concordano il futuro ritorno di Okinawa (nov) e l\'Estremo Oriente è scosso dagli scontri sino-sovietici sull\'Ussuri/Zhenbao.';
      } else if (step >= 45) {
        statusNote = 'Rotta Transpacifica USA 1968 — Indipendenza Nauru (`NRU`), Ritorno Ogasawara (`JAP`), Offensiva Têt & Stop *Rolling Thunder*';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1968 la Repubblica di Nauru (`NRU`, 31 gen) è sovrana nel Pacifico centrale e gli USA hanno restituito Ogasawara/Bonin e Iwo Jima al Giappone (`JP13`, 26 giu, mentre Okinawa resta USCAR). In Vietnam (~536.000 truppe USA) dopo l\'Offensiva del Têt (gen–feb) gli Stati Uniti hanno sospeso tutti i bombardamenti *Rolling Thunder* sul Vietnam del Nord (`VIE`, 1° nov) aprendo i negoziati di Parigi, mentre in Corea cattura della `USS Pueblo` (23 gen) e in Cina tutti i 29 Comitati Rivoluzionari sono attivi dal 5 set.';
      } else if (step >= 44) {
        statusNote = 'Rotta Transpacifica USA — Fondazione ASEAN (8 Ago 1967), ~485.000 Truppe USA in Vietnam & Deposizione Sukarno';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1967 cinque nazioni del Sud-Est Asiatico fondano l\'ASEAN a Bangkok (8 ago: `IDN`, `MAL`, `PHL`, `SGP`, `SIA`); in Indonesia l\'MPRS depone formalmente Sukarno nominando Suharto Presidente ad interim (12 mar). In Vietnam (`SVN`, Seconda Repubblica Thiệu–Kỳ 31 ott) i militari USA raggiungono ~485.000 unità tra la battaglia di Đắk Tô (nov) e l\'assedio PAVN di Khe Sanh (fine dic, vigilia pre-Têt 1968).';
      } else if (step >= 38) {
        statusNote = 'Rotta Transpacifica USA — Operazione Vijay (Goa), Golpe Park Chung-hee (ROK), Laos 1961 & Trikora Papua';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1961 la Repubblica dell\'India annette Goa, Daman e Diu (Operazione Vijay, 18–19 dic), il magg. gen. Park Chung-hee guida la giunta SCNR a Seul (golpe 16 mag), il Pathet Lao consolida Xiangkhouang e le alture orientali laotiane mentre la Nuova Guinea Occidentale resta sotto sovranità olandese nonostante l\'ordine Trikora (19 dic).';
      } else if (step >= 37) {
        statusNote = 'Rotta Transpacifica USA 50★ — Fine Emergenza Malese, Seconda Repubblica ROK, Battaglia Vientiane & Fondazione FNL Vietnam';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1960 la dorsale transpacifica collega le Hawaii (bandiera USA 50★ dal 4 lug) all\'Asia orientale: in Corea del Sud la Rivoluzione d\'Aprile instaura la Seconda Repubblica (Chang Myon / Yun Posun), in Malesia si chiude l\'Emergenza Malese (31 lug) restando Singapore autonomo sotto UK, in Laos i neutralisti di Kong Le e il Pathet Lao occupano la Piana delle Giare dopo la Battaglia di Vientiane (13–16 dic) e in Vietnam del Sud nasce l\'FNL / Viet Cong a Tây Ninh (20 dic).';
      } else if (step >= 36) {
        statusNote = 'Rotta Transpacifica USA — Hawaii 50° Stato & Alaska 49° Stato (49★/50★) · Rivolta Lhasa/Tibet, Autogoverno Singapore, Laos & Cuba';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1959 la rotta transpacifica collega la California al neoproclamato 50° Stato delle Hawaii (21 ago) e al 49° Stato dell\'Alaska (3 gen); nel Sud-Est Asiatico Singapore ottiene il pieno autogoverno interno (3 giu, Lee Kuan Yew, bandiera SGP_1959 3 dic), riprende la guerra civile in Laos con il Sentiero di Ho Chi Minh verso il Vietnam del Sud, mentre nell\'Himalaya la Rivolta di Lhasa porta allo scioglimento del Kashag e agli scontri sino-indiani a Longju e Passo Kongka.';
      } else if (step >= 35) {
        statusNote = 'Rotta Transpacifica USA — Seconda Crisi Stretto di Taiwan (Kinmen/Matsu), Controffensiva TNI & Golpe Asia/Cuba';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1958 la 7ª Flotta USA scorta i rifornimenti verso Kinmen e Matsu nella Seconda Crisi dello Stretto di Taiwan (dal 23 agosto 1958, zero perdite insulari ROC). Nel Sud-Est Asiatico l\'esercito indonesiano schiaccia i governi ribelli PRRI/Permesta a Sumatra e Sulawesi (restando la Nuova Guinea Occidentale olandese), Phoui Sananikone guida il Laos mentre i militari prendono il potere in Thailandia e Birmania; nell\'emisfero occidentale Cuba è all\'offensiva ribelle di Santa Clara alla vigilia della caduta di Batista.';
      } else if (step >= 34) {
        statusNote = 'Rotta Transpacifica USA — Malesia Indipendente (Hari Merdeka 31 Ago), Laos Vientiane (Nov) & Era Sputnik (4 Ott 1957)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1957 la dorsale transpacifica sostiene la difesa USA in Giappone/Okinawa, Corea e Taiwan nell\'anno dello shock strategico dello Sputnik 1 sovietico (4 ottobre). Nel Sud-Est Asiatico nasce il 31 agosto 1957 la Federazione della Malesia indipendente (restano britannici Singapore, Sarawak, Sabah/Labuan e Brunei), in Laos gli Accordi di Vientiane riunificano il Paese e in Indonesia la legge marziale e la Carta di Permesta preludono alla crisi del 1958.';
      } else if (step >= 33) {
        statusNote = 'Rotta Transpacifica USA — Giappone All\'ONU (18 Dic 1956), Cina/Tibet (Rivolta Khampa) & Golfo del Messico/Cuba (Granma 2 Dic)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1956 la dorsale pacifica consolida l\'asse USA–Giappone (ammesso all\'ONU il 18 dicembre 1956 come 80° membro sotto il patto di sicurezza bilaterale e Dichiarazione sovietico-giapponese del 19 ottobre) e la difesa di Taiwan/Kinmen/Matsu e della Repubblica del Vietnam (Ngô Đình Diệm), mentre nell\'emisfero occidentale Cuba entra nella fase rivoluzionaria con lo sbarco del Granma sulla Sierra Maestra (2 dicembre 1956).';
      } else if (step >= 32) {
        statusNote = 'Rotta Transpacifica USA — Caduta Dachen (Feb 1955), Evacuazione Hải Phòng (16 Mag) & Proclamazione Rep. Vietnam (26 Ott)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1955 la dorsale transpacifica tutela Taiwan, Kinmen e Matsu dopo che la 7ª Flotta USA ha coperto l\'evacuazione ROC di Dachen (feb 1955, mentre Yijiangshan e le isole dello Zhejiang passano al 100% alla RPC) e rifornisce la neonata Repubblica del Vietnam di Ngô Đình Diệm (proclamata il 26 ott 1955 a Saigon), completato lo sgombero francese da Hải Phòng il 16 maggio 1955.';
      } else if (step >= 31) {
        statusNote = 'Rotta Transpacifica USA — SEATO (8 Set 1954), Prima Crisi Stretto di Taiwan & Trattato USA–ROC (2 Dic 1954)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1954 la dorsale transpacifica rifornisce il Giappone sovrano e Okinawa (USCAR), sostiene la DMZ coreana e proietta verso sud la neonata SEATO (Patto di Manila, 8 settembre 1954) e l\'Operazione Passage to Freedom da Hải Phòng (enclave SVN/CEFEO fino a mag 1955); nello Stretto di Taiwan la 7ª Flotta affianca il Trattato di Mutua Difesa USA–ROC (2 dicembre 1954) durante i bombardamenti EPL su Kinmen e mentre Yijiangshan e Dachen restano ancora ROC.';
      } else if (step >= 30) {
        statusNote = 'Rotta Transpacifica USA — Armistizio di Panmunjom & DMZ Coreana (27 Lug 1953) · Isole Amami Restituite al Giappone (25 Dic 1953)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1953 la dorsale transpacifica rifornisce il presidio post-armistiziale nella Corea del Sud lungo la nuova DMZ (Armistizio di Panmunjom 27 lug & Trattato di difesa USA–ROK 1° ott), accompagna la restituzione al Giappone delle isole Amami (25 dic 1953, restando Okinawa a sud del 27°N e Bonin sotto USCAR) e tutela Taiwan, Kinmen, Matsu e Dachen dopo il raid ROC su Dongshan (lug 1953).';
      } else if (step >= 29) {
        statusNote = 'Rotta Transpacifica USA — Giappone Pienamente Sovrano (28 Apr 1952), Okinawa USCAR & Stallo MDL in Corea (Dic 1952)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1952, entrato in vigore il Trattato di Pace di San Francisco (28 aprile 1952), il Giappone ha riacquistato la piena sovranità sulle 46 prefetture metropolitane pur mantenendo le basi del Trattato di Sicurezza USA–Giappone, mentre Okinawa (Ryūkyū), le isole Amami (restituite dic 1953) e le Bonin restano sotto USCAR; la linea sostiene il Comando ONU nella guerra di trincea lungo la MDL coreana (Old Baldy, White Horse, Triangle Hill) e lo Stato della Repubblica di Cina a Taiwan, Kinmen, Matsu e Dachen.';
      } else if (step >= 28) {
        statusNote = 'Rotta Transpacifica USA — Trattato di San Francisco (8 Set 1951, Giappone ancora SCAP), Patto ANZUS & Panmunjom MDL in Corea';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1951 la dorsale transpacifica riflette la firma del Patto ANZUS (1° settembre) e del Trattato di Pace di San Francisco con il Giappone (8 settembre 1951 — Giappone ancora formalmente sotto occupazione SCAP fino al 28 aprile 1952, con Okinawa e Bonin sotto amministrazione militare USA), rifornendo l\'8ª Armata e il Comando ONU lungo la Linea di Demarcazione Militare di Panmunjom (27 novembre 1951).';
      } else if (step >= 27) {
        statusNote = 'Rotta Transpacifica USA — Linea Kansas/Wyoming in Corea (Ridgway, Offerta 30 Giu) & Giappone SCAP';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 30 giugno 1951 la dorsale USA–Giappone SCAP (Gen. Matthew Ridgway dall\'11 aprile, senza alcun trattato di San Francisco fino a settembre)–Incheon/Busan sostiene le linee fortificate ONU Kansas e Wyoming oltre il 38° parallelo alla data dell\'offerta radiofonica di armistizio (negoziati di Kaesong non ancora aperti).';
      } else if (step >= 26) {
        statusNote = 'Rotta Transpacifica USA — Evacuazione di Hungnam (24 Dic), Rifornimenti Comando ONU Corea & 7ª Flotta (Dic 1950)';
        isContested = true;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1950, completata l\'evacuazione aeronavale ONU da Hungnam (24 dicembre) sotto la spinta dei PVA cinesi, la dorsale pacifica USA–Giappone SCAP–Busan/Incheon sostiene il Comando delle Nazioni Unite (UNC) in Corea e il pattugliamento della 7ª Flotta nello Stretto di Taiwan.';
      } else if (step >= 25) {
        statusNote = 'Rotta Transpacifica USA — Ponte Logistico Corea (Busan) & 7ª Flotta nello Stretto di Taiwan (30 Giu 1950)';
        isContested = true;
        color = '#3d6c96';
        description = 'Dal 25–27 giugno 1950 (Risoluzioni ONU 82–83), il ponte aeronavale USA dal Pacifico e dalle basi SCAP in Giappone avvia il trasporto di rifornimenti e della Task Force Smith verso Busan in Corea del Sud, mentre la Settima Flotta USA pattuglia lo Stretto di Taiwan dopo la perdita nazionalista di Hainan (1° mag) e Zhoushan (19 mag).';
      } else if (step >= 24) {
        statusNote = 'Rotta Transpacifica USA — Stretto di Taiwan, Blocco di Shanghai & Stati Uniti d\'Indonesia (Dic 1949)';
        isContested = false;
        color = '#3d6c96';
        description = 'Al 31 dicembre 1949, dopo la proclamazione della RPC a Pechino (1° ott) e il ritiro del governo della Repubblica di Cina a Taipei (7 dic), la marina ROC mantiene il blocco navale sulle coste continentali (Guanbi) dalle basi di Zhoushan, Kinmen e Hainan, mentre gli USA consolidano la rete Pacifica verso Giappone (SCAP), Taiwan, Filippine e i neonati Stati Uniti d\'Indonesia (27 dic).';
      } else if (step >= 23) {
        statusNote = 'Rotta Transpacifica USA — Rete Difensiva Pacifica & Evacuazioni dal Mar Cinese (Giu 1949)';
        isContested = false;
        color = '#3d6c96';
        description = 'Al 30 giugno 1949 la dorsale marittima statunitense collega la California alle basi avanzate di Pearl Harbor, Guam, Okinawa, Giappone (SCAP) e Filippine mentre la caduta di Shanghai e Qingdao sposta la proiezione navale della Settima Flotta USA attorno a Taiwan e al Giappone.';
      } else if (step >= 18) {
        statusNote = step >= 19 ? 'Rotta Transpacifica USA — Trust Territory & Repubblica delle Filippine' : 'Ponte Navale Postbellico USA verso Filippine, Okinawa e Giappone (SCAP)';
        isContested = false;
        color = '#3d6c96';
        description = step >= 19
          ? 'Linea di comunicazione statunitense lungo il Pacifico settentrionale che collega la California a Pearl Harbor, Guam, il Trust Territory della Micronesia (ONU 1947), le basi in Giappone e Manila.'
          : 'Settembre 1945: la marina e i trasporti statunitensi dominano incontrastati l\'intero Pacifico per il rimpatrio delle truppe e il rifornimento delle forze di occupazione SCAP in Giappone e Corea del Sud.';
      } else if (step >= 14) {
        statusNote = 'Spinta Strategica Statunitense verso Marianne, Filippine & Okinawa';
        isContested = true;
        color = '#5aa0c2';
        description = 'Con la conquista di Saipan, Guam (1944), Luzon, Iwo Jima e Okinawa (1945), la gigantesca catena logistica della U.S. Navy trasporta divisioni, flotte di portaerei e bombardieri B-29 attraverso il Pacifico sino alle porte del Giappone.';
      } else if (step < 9) {
        statusNote = 'Arteria di Comunicazione USA - Filippine';
        description = 'La fondamentale linea di comunicazione aeronavale e mercantile che unisce la costa pacifica statunitense a Pearl Harbor, Guam e Manila.';
      } else if (step === 9) {
        statusNote = 'Tranciata a Ovest di Oahu (Attacco di Pearl Harbor)';
        isContested = true;
        color = '#d9534f';
        description = 'L\'attacco aereo a sorpresa di Pearl Harbor (7 dicembre 1941), la fulminea caduta di Guam (10 dicembre) e Wake (23 dicembre) e gli sbarchi a Luzon recidono la rotta diretta per Manila, isolando le truppe americane e filippine del generale MacArthur.';
      } else if (step === 10) {
        statusNote = 'Fronte del Pacifico Centrale (Vittoria di Midway & Controffensiva di Guadalcanal)';
        isContested = true;
        color = '#d9534f';
        description = 'Sebbene il segmento occidentale (Manila-Guam-Wake) sia in mano giapponese dopo la caduta di Corregidor (6 maggio 1942), la decisiva vittoria delle portaerei americane a Midway (4-7 giugno 1942) blinda Pearl Harbor e consente agli USA di aprire la controffensiva nel Pacifico meridionale a Guadalcanal (7 agosto 1942).';
      } else if (step === 11) {
        statusNote = 'Consolidamento Alleato nelle Salomone & Difesa di Guadalcanal';
        isContested = true;
        color = '#5aa0c2';
        description = 'Dopo la vittoria nella Battaglia navale di Guadalcanal (12-15 novembre 1942), la marina e l\'aviazione degli Stati Uniti controllano saldamente le vie d\'accesso marittime all\'arcipelago, garantendo i rifornimenti a Henderson Field e bloccando i rinforzi dell\'Impero Giapponese.';
      } else {
        statusNote = 'Operazione Cartwheel & Offensiva nelle Salomone Centrali (New Georgia)';
        isContested = true;
        color = '#5aa0c2';
        description = 'Dopo la riconquista totale di Guadalcanal (febbraio 1943), le forze combinate alleate avviano l\'Operazione Cartwheel (fine giugno 1943), risalendo la catena delle Salomone verso la Nuova Georgia per neutralizzare l\'aeroporto di Munda e isolare la base giapponese di Rabaul.';
      }
      break;

    case 'arctic_convoys':
      if (step >= 14) {
        statusNote = 'Convogli Artici JW / RA — Supremazia Alleata nel Mar di Barents';
        isContested = true;
        color = '#7fc8f8';
        description = 'Dopo l\'affondamento dello Scharnhorst e la messa fuori combattimento della Tirpitz (novembre 1944), i convogli artici JW/RA dall\'Islanda e dalla Scozia consegnano a Murmansk e Arcangelo rifornimenti quasi ininterrotti fino alla vittoria in Europa.';
      } else if (step >= 10) {
        statusNote = 'Tragedia del Convoglio PQ-17 & Assalti nel Mar di Barents';
        isContested = true;
        description = 'Nell\'estate 1942 la rotta artica sotto il sole di mezzanotte diventa un inferno aeronavale: nel luglio 1942 il convoglio PQ-17 perde 24 mercantili su 35 sotto gli attacchi combinati di U-Boot e aerosiluranti della Luftwaffe dopo l\'ordine di dispersione per la minaccia della corazzata Tirpitz.';
      } else {
        statusNote = 'Convogli Artici Lend-Lease (PQ / QP)';
        isContested = true;
        description = 'I convogli della speranza attraverso i mari di Barents e Groenlandia: mercantili scortati affrontano tempeste polari e incursioni della Luftwaffe e degli U-Boot dalla Norvegia per recapitare carri Matilda, caccia Hurricane e materiali bellici a Murmansk e Arcangelo.';
      }
      break;

    case 'axis_libya_convoy':
      if (step >= 12) {
        statusNote = 'Rotte dell\'Asse Interrotte (Caduta della Tunisia e Invasione della Sicilia)';
        isContested = false;
        color = '#7a7a7a';
        description = 'Con la capitolazione di 250.000 soldati dell\'Asse in Tunisia (13 maggio 1943) e lo sbarco alleato in Sicilia (Operazione Husky, luglio 1943), le linee marittime italo-tedesche verso il Nordafrica cessano completamente: gli Alleati controllano incontrastati le acque del Canale di Sicilia.';
      } else if (step === 11) {
        statusNote = 'Perdita della Cirenaica & Riorientamento Convogli sulla Tunisia';
        isContested = true;
        color = '#c25a5a';
        description = 'Dopo la perdita di Tobruk e Bengasi (novembre 1942), i convogli dell\'Asse vengono ridiretti sui porti di Tunisi e Biserta ("Rotta della Morte") e su Tripoli per alimentare la testa di ponte in Tunisia, subendo gravissime perdite a opera delle forze aeree di Malta e della Force Q alleata da Bona.';
      } else if (step === 10) {
        statusNote = 'Linea Logistica per El Alamein (Tripoli, Bengasi & Tobruk)';
        isContested = true;
        description = 'Con l\'avanzata di Rommel fino a El Alamein (giugno-agosto 1942), i convogli della Regia Marina estendono le rotte fino a Bengasi e Tobruk, ma la carenza cronica di petroliere e gli attacchi da Malta strangolano i rifornimenti di carburante per la Panzerarmee Afrika alla vigilia di Alam el Halfa.';
      } else {
        statusNote = 'Convogli dell\'Asse per la Libia';
        isContested = true;
        description = 'Cordone ombelicale dell\'Afrikakorps e del Regio Esercito in Cirenaica e Tripolitania. Le rotte da Napoli e Taranto verso Tripoli e Bengasi sono costantemente minacciate dagli aerosiluranti e dai sommergibili della Royal Navy stanziati a Malta.';
      }
      break;

    case 'persian_corridor_sealane':
      statusNote = step >= 14 ? 'Convogli Lend-Lease Finali del Golfo Persico' : 'Rotte del Golfo Persico (Lend-Lease)';
      description = 'Arteria logistica creata dopo l\'invasione anglo-sovietica dell\'Iran nell\'autunno 1941; imponenti convogli scaricano a Bassora e Bandar Shahpur armamenti pesanti e autocarri americani destinati all\'Armata Rossa attraverso la Ferrovia Trans-Iraniana fino alla resa della Germania (maggio 1945).';
      break;
  }

  return {
    name,
    historicalName,
    description,
    statusNote,
    isContested,
    color,
  };
}
