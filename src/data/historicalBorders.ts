/**
 * Precision Historical Geometries & Enclaves (1936-1940)
 *
 * Preserves full Eurostat NUTS provincial granularity across Europe while
 * providing specialized historical enclaves and non-NUTS territories:
 *
 * 1. Subcarpathian Ruthenia / Kárpátalja (Podkarpatská Rus: Užhorod, Mukačevo, Chust, Rachiv)
 * 2. Free City of Danzig / Freie Stadt Danzig (League of Nations -> German Reich 1939)
 * 3. Memel Territory / Klaipėdos kraštas (Lithuanian autonomy -> German Reich Mar 1939)
 * 4. Province of Zara (Italian Dalmatian enclave & Adriatic islands)
 * 5. Province of Carnaro / Fiume (Fiume, Abbazia, Cherso, Lussino)
 * 6. Panama Canal Zone (USA)
 * 7. Kresy Wschodnie — Województwo Wileńskie (Wilno, Brasław, Oszmiana, Święciany, Mołodeczno)
 * 8. Kresy Wschodnie — Województwo Nowogródzkie (Nowogródek, Baranowicze, Lida, Nieśwież, Słonim, Stołpce)
 * 9. Kresy Wschodnie — Województwo Poleskie (Brześć nad Bugiem, Pińsk, Kobryń, Łuniniec, Prużana, Stolin)
 * 10. Kresy Wschodnie — Województwo Wołyńskie (Łuck, Równe, Dubno, Kowel, Krzemieniec, Kostopol)
 * 11. Kresy Wschodnie — Województwo Tarnopolskie (Tarnopol, Brody, Brzeżany, Buczacz, Czortków, Zaleszczyki)
 * 12. Kresy Wschodnie — Województwo Stanisławowskie (Stanisławów, Kołomyja, Stryj, Kałusz, Nadwórna, Hoverla)
 * 13. Kresy Wschodnie — Województwo Lwowskie Orientale (Lwów, Drohobycz, Borysław, Sambor, Rawa Ruska)
 */

import { makeResult, resolveKoperZoneB, resolveBuieZoneB, resolveFeature } from './georesolver';
import { resolveGermanyProvince } from './germanyProvinces';
import { resolveFaroeIslands } from './faroeIslands';
import { ResolvedTerritory } from '../types';

/** Delega a georesolver.ts evitando la ricorsione su ft.__resolve. */
function resolveWithoutHook(ft: any, s: number): ResolvedTerritory {
  return resolveFeature({ ...ft, __resolve: undefined }, s);
}

interface CroatianAdriaticOpts {
  minPostwarStep: number;
  liberationTitle: string;
  liberationNote: string;
  liberationAdmin: string;
  titleParigi: string;
  titleMid50s: string;
  titleSfrj: string;
  titleOsimo: string;
  titleOsimoInForce: string;
  noteParigi: string;
  note1948: string;
  noteMid50s: string;
  noteSfrj: string;
  noteOsimo: string;
  noteOsimoInForce: string;
  adminLocation: string;
}

function resolveCroatianAdriaticPostwar(s: number, o: CroatianAdriaticOpts): ResolvedTerritory | null {
  if (s >= 52) {
    const inForce = s >= 54;
    return makeResult(
      'DFJ',
      inForce ? o.titleOsimoInForce : o.titleOsimo,
      inForce ? o.noteOsimoInForce : o.noteOsimo,
      'Neutrale',
      `Repubblica Socialista Federativa di Jugoslavia (SFRJ) — Socijalistička Republika Hrvatska (${o.adminLocation})`
    );
  }
  if (s >= 40) {
    return makeResult(
      'DFJ',
      o.titleSfrj,
      o.noteSfrj,
      'Neutrale',
      `Repubblica Socialista Federativa di Jugoslavia (SFRJ) — Socijalistička Republika Hrvatska (${o.adminLocation})`
    );
  }
  if (s >= 19) {
    const fac = s >= 21 ? ('Neutrale' as const) : ('Comintern' as const);
    return makeResult(
      'DFJ',
      s >= 29 ? o.titleMid50s : o.titleParigi,
      s >= 29 ? o.noteMid50s : s >= 21 ? o.note1948 : o.noteParigi,
      fac,
      `FNRJ / RFP di Jugoslavia — Narodna Republika Hrvatska (${o.adminLocation})`
    );
  }
  if (s >= o.minPostwarStep) {
    return makeResult('DFJ', o.liberationTitle, o.liberationNote, 'Alleati', o.liberationAdmin);
  }
  return null;
}
import {
  BOSNIA_FEDERATION_FEATURE,
  BOSNIA_SRPSKA_FEATURE,
  BOSNIA_BRCKO_FEATURE,
  BOSNIA_REGIONAL_FEATURES,
  BOSNIA_HERZEGOVINA_FEATURE,
} from './bosniaRegions';

// ----------------------------------------------------------------------------
// 1. RUTENIA SUBCARPATICA / CARPATHIAN RUTHENIA (Kárpátalja / Podkarpatská Rus)
// Užhorod, Mukačevo, Berehove, Chust, Tjačiv, Rachiv, Jasina
// Arco carpatico storicamente integrato nella Cecoslovacchia (1919-1939) e poi Ungheria (1939+)
// ----------------------------------------------------------------------------
export const CARPATHIAN_RUTHENIA_FEATURE: any = {
  type: 'Feature',
  id: 'CARPATHIAN_RUTHENIA_FEATURE',
  properties: {
    NAME: 'Carpathian Ruthenia',
    NUTS_NAME: 'Rutenia Subcarpatica (Podkarpatská Rus / Kárpátalja)',
    NAME_ENGL: 'Carpathian Ruthenia',
    CNTR_NAME: 'Rutenia Subcarpatica',
    CNTR_ID: 'RUTHENIA',
    CNTR_CODE: 'RUTHENIA',
    ADMIN: 'Carpathian Ruthenia',
    SOVEREIGNT: 'Czechoslovakia / Hungary',
    CAPITAL: 'Chust (Khust) / Užhorod (Ungvár)',
    HISTORICAL_NOTE:
      'Podkarpatská Rus — Terra autonoma cecoslovacca (1919-1938). Con il Primo Arbitrato di Vienna (nov 1938) la fascia con Užhorod e Mukačevo passa all\'Ungheria; a Chust si forma il governo autonomo di Avhustyn Vološyn che proclama la Repubblica di Carpato-Ucraina il 15 marzo 1939 prima dell\'invasione ungherese.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [
      [
        [
                22.155753,
                48.403496
        ],
        [
                22.248351,
                48.411842
        ],
        [
                22.364519,
                48.255359
        ],
        [
                22.500891,
                48.23971
        ],
        [
                22.606958,
                48.107221
        ],
        [
                22.820775,
                48.110351
        ],
        [
                22.871283,
                48.042541
        ],
        [
                22.849396,
                47.991423
        ],
        [
                22.896537,
                47.953867
        ],
        [
                22.935259,
                47.969516
        ],
        [
                22.938627,
                48.011245
        ],
        [
                23.073315,
                48.011245
        ],
        [
                23.125506,
                48.0874
        ],
        [
                23.174331,
                48.109308
        ],
        [
                23.251776,
                48.096789
        ],
        [
                23.357843,
                48.014374
        ],
        [
                23.494214,
                47.967429
        ],
        [
                23.534621,
                48.011245
        ],
        [
                23.768641,
                47.992467
        ],
        [
                23.854505,
                47.945522
        ],
        [
                24.007712,
                47.9643
        ],
        [
                24.233315,
                47.901706
        ],
        [
                24.430296,
                47.965343
        ],
        [
                24.588554,
                47.960127
        ],
        [
                24.661482,
                47.884326
        ],
        [
                24.6459,
                47.9144
        ],
        [
                24.6066,
                48.0102
        ],
        [
                24.6642,
                48.0213
        ],
        [
                24.6066,
                48.0867
        ],
        [
                24.6242,
                48.2273
        ],
        [
                24.477,
                48.272
        ],
        [
                24.4119,
                48.3648
        ],
        [
                24.3113,
                48.3388
        ],
        [
                24.1884,
                48.5131
        ],
        [
                24.0904,
                48.4591
        ],
        [
                24.032,
                48.4909
        ],
        [
                23.9593,
                48.4575
        ],
        [
                23.9202,
                48.5427
        ],
        [
                23.8915,
                48.5831
        ],
        [
                23.8878,
                48.5882
        ],
        [
                23.7698,
                48.5764
        ],
        [
                23.717,
                48.637
        ],
        [
                23.6232,
                48.6804
        ],
        [
                23.5541,
                48.6592
        ],
        [
                23.4873,
                48.6804
        ],
        [
                23.4873,
                48.7253
        ],
        [
                23.4122,
                48.7205
        ],
        [
                23.2541,
                48.7947
        ],
        [
                23.0725,
                48.7842
        ],
        [
                23.0499,
                48.8447
        ],
        [
                22.8798,
                49.0147
        ],
        [
                22.8407,
                49.0239
        ],
        [
                22.840802,
                49.024026
        ],
        [
                22.566551,
                49.088894
        ],
        [
                22.541297,
                49.015868
        ],
        [
                22.467219,
                48.977269
        ],
        [
                22.383039,
                48.862515
        ],
        [
                22.339265,
                48.693512
        ],
        [
                22.167538,
                48.572499
        ],
        [
                22.155753,
                48.403496
        ]
]
    ],
  },
  __layer: 'prov',
  __kind: 'CARPATHIAN_RUTHENIA',
  __resolve: (s: number): ResolvedTerritory => {
    if (s >= 16) {
      return makeResult(
        'SOV',
        "Zakarpatska Ukraina (Carpato-Ucraina — Liberata dall'Armata Rossa)",
        "Autunno 1944: la Rutenia Subcarpatica viene liberata dal 4° Fronte Ucraino dell'Armata Rossa durante l'Offensiva dei Carpazi Orientali (presa di Užhorod e Mukačevo il 27-28 ottobre 1944); il 26 novembre 1944 il Congresso dei Comitati Popolari di Mukačevo proclama solennemente la riunificazione con l'Ucraina sovietica.",
        'Comintern',
        'SSSR — Zakarpatska Ukrajina (4° Fronte Ucraino)'
      );
    }
    if (s < 2) {
      return makeResult(
        'CZE',
        'Podkarpatská Rus',
        'Krajina Podkarpatoruská (Československá republika)'
      );
    }
    if (s === 2) {
      return makeResult(
        'CZE',
        'Karpatska Ukrajina (Chust)',
        'Karpatska Ukrajina — Avtonomnyj kraj (Chust)'
      );
    }
    return makeResult(
      'HUN',
      'Kárpátalja',
      'Kárpátaljai Kormányzóság (Magyar Királyság, 1939)',
      'Asse',
      'Magyar Királyság — Kárpátaljai Kormányzóság'
    );
  },
};

// ----------------------------------------------------------------------------
// 2. CITTÀ LIBERA DI DANZICA (Freie Stadt Danzig / Wolne Miasto Gdańsk)
// Foce della Vistola, Zoppot, Westerplatte, Tiegenhof
// ----------------------------------------------------------------------------
export const DANZIG_FREE_CITY_FEATURE: any = {
  type: 'Feature',
  id: 'DANZIG',
  properties: {
    NAME: 'Free City of Danzig',
    NUTS_NAME: 'Città Libera di Danzica (Freie Stadt Danzig)',
    NAME_ENGL: 'Free City of Danzig',
    CNTR_NAME: 'Danzica',
    CNTR_ID: 'DANZIG',
    CNTR_CODE: 'DANZIG',
    ADMIN: 'Freie Stadt Danzig',
    SOVEREIGNT: 'League of Nations / Germany',
    CAPITAL: 'Danzig (Gdańsk)',
    HISTORICAL_NOTE:
      'Città-stato semi-indipendente istituita dal Trattato di Versailles (1920) sotto la Società delle Nazioni e unione doganale polacca. Il 1° settembre 1939 l\'attacco alla guarnigione polacca della Westerplatte segna l\'inizio della Seconda Guerra Mondiale; incorporata nel Reichsgau Danzig-Westpreußen.',
  },
  geometry: {"type":"Polygon","coordinates":[[[18.44,54.37],[18.48,54.41],[18.52,54.44],[18.555,54.462],[18.572371368568394,54.46323251869534],[18.611776076428306,54.42497972932601],[18.751514828526204,54.37490502433043],[18.95017956042441,54.358213455998566],[19.359294220180892,54.37281857828894],[19.63877172437669,54.45836286598973],[19.648873320913886,54.45314675088602],[19.266696251923257,54.342565110687445],[19.25659465538606,54.27892850642223],[19.317204234609243,54.20381644892886],[19.217871868660133,54.1161857151866],[18.995636744841796,54.18086554247256],[18.692588848725883,54.14956885185033],[18.661893165964905,54.13873788935673],[18.6,54.18],[18.5,54.28],[18.44,54.37]]]},
  __layer: 'prov',
  __kind: 'DANZIG_CITY',
  __resolve: (s: number): ResolvedTerritory => {
    if (s >= 17) {
      return makeResult(
        'POL',
        'Gdańsk / Danzica (Espugnata dal 2° Fronte Bielorusso — 30 Marzo 1945)',
        'Il 30 marzo 1945 le armate del 2° Fronte Bielorusso (Maresciallo Rokossovskij) espugnano Danzica e la penisola della Westerplatte, ponendo fine al dominio nazista e reintegrando la città marittima nello stato polacco.',
        'Alleati',
        'Rzeczpospolita Polska — Województwo Gdańskie'
      );
    }
    if (s < 5) {
      return makeResult(
        'DANZIG',
        'Freie Stadt Danzig',
        'Città-stato autonoma posta sotto la protezione della Società delle Nazioni e unione doganale con la Polonia; epicentro delle rivendicazioni territoriali tedesche.',
        'Neutrale',
        'Freie Stadt Danzig (Völkerbund-Mandat)'
      );
    }
    return makeResult(
      'GER',
      'Danzig (Reichsgau Danzig-Westpreußen)',
      'Annessa al Terzo Reich il 1° settembre 1939 dopo l\'assalto alla Westerplatte e alle Poste Polacche, divenendo capitale del Reichsgau Danzig-Westpreußen retto dal Gauleiter Albert Forster.',
      'Asse',
      'Reichsgau Danzig-Westpreußen (Großdeutsches Reich)'
    );
  },
};

// ----------------------------------------------------------------------------
// 3. TERRITORIO DI MEMEL (Memelland / Klaipėdos kraštas)
// Riva destra del fiume Nemunas / Neman: Klaipėda, Šilutė, Pagėgiai fino a Smalininkai
// ----------------------------------------------------------------------------
export const MEMEL_TERRITORY_FEATURE: any = {
  type: 'Feature',
  id: 'MEMEL_HIST_TERRITORY',
  properties: {
    NAME: 'Memel Territory',
    NUTS_NAME: 'Territorio di Memel (Memelland)',
    NAME_ENGL: 'Memel Territory (Klaipėda)',
    CNTR_NAME: 'Memelland',
    CNTR_ID: 'MEMEL',
    CNTR_CODE: 'MEMEL',
    ADMIN: 'Memelland',
    SOVEREIGNT: 'Lithuania / Germany',
    CAPITAL: 'Memel (Klaipėda)',
    HISTORICAL_NOTE:
      'Regione autonoma sotto sovranità lituana dal 1923 (Convenzione di Klaipėda). Il 20-22 marzo 1939, a seguito dell\'ultimatum tedesco, viene ceduta al Reich ed incorporata nella Provincia della Prussia Orientale (Regierungsbezirk Gumbinnen).',
  },
  geometry: {"type":"Polygon","coordinates":[[[20.957030072480926,55.281465829354545],[21.022690449972707,55.3638804479931],[21.03615924535564,55.3868313544494],[21.096768824578824,55.61112430390877],[21.08229059554893,55.818407814603646],[21.2,55.81],[21.3,55.78],[21.43,55.7],[21.55,55.58],[21.65,55.5],[21.75,55.35],[21.971532903531333,55.35],[21.864490161405804,55.273120045188605],[21.864490161405804,55.213656333006355],[21.76684139487957,55.227218232276],[21.687712222004855,55.204267325819686],[21.650673034701803,55.18027319634264],[21.49409828837525,55.194878318633016],[21.38298072646608,55.28563872143751],[21.273546763979773,55.24599624664934],[21.229773178985248,55.47446208819166],[21.17084719918494,55.570438606099856],[21.07824923092729,55.395177138615324],[21.002487256898313,55.27416326820935],[20.957030072480926,55.281465829354545]]]},
  __layer: 'prov',
  __kind: 'MEMEL_TERRITORY',
  __resolve: (s: number): ResolvedTerritory => {
    if (s >= 17) {
      return makeResult(
        'SOV',
        'Klaipėda / Memel (Liberata dal 1° Fronte Baltico — 28 Gennaio 1945)',
        'Il 28 gennaio 1945 le truppe del 1° Fronte Baltico del generale Bagramjan liberano il porto strategico di Klaipėda (Memel), reintegrando il territorio nella RSS Lituana.',
        'Comintern',
        'Lietuvos TSR — Memel / Klaipėda'
      );
    }
    if (s < 3) {
      return makeResult(
        'LIT',
        'Klaipėdos kraštas (Memel)',
        'Lietuvos Respublika — Regione autonoma di Klaipėda sotto sovranità lituana (Convenzione di Klaipėda del 1924); unico sbocco marittimo commerciale d\'alto mare della Lituania.',
        'Neutrale',
        'Lietuvos Respublika — Autonominis Klaipėdos kraštas'
      );
    }
    return makeResult(
      'GER',
      'Memelland (Regierungsbezirk Gumbinnen)',
      'Deutsches Reich — Cessione forzata a seguito dell\'ultimatum di Ribbentrop del 20-22 marzo 1939; annessa al Terzo Reich e incorporata nella provincia della Prussia Orientale.',
      'Asse',
      'Deutsches Reich — Gau Ostpreußen'
    );
  },
};

// ----------------------------------------------------------------------------
// 4. PROVINCIA DI ZARA (Trattato di Rapallo 1920)
// Enclave costiera di Zara + Arcipelago di Lagosta (Lastovo), Cazza e Pelagosa + Isola di Saseno
// ----------------------------------------------------------------------------
export const ZARA_ENCLAVE_FEATURE: any = {
  type: 'Feature',
  id: 'IT_ZARA',
  properties: {
    NAME: 'Zara',
    NUTS_NAME: 'Provincia di Zara (Dalmazia Italiana)',
    NAME_ENGL: 'Province of Zara (Italian Dalmatia)',
    CNTR_NAME: 'Provincia di Zara',
    CNTR_ID: 'IT_ZARA',
    CNTR_CODE: 'IT_ZARA',
    ADMIN: 'Provincia di Zara',
    SOVEREIGNT: 'Kingdom of Italy',
    CAPITAL: 'Zara (Zadar)',
    HISTORICAL_NOTE:
      'Trattato di Rapallo (12 novembre 1920) — Enclave italiana sulla costa dalmata (comune di Zara, Borgo Erizzo, Boccagnazzo, Cerno, Diclo) e isole adriatiche di Lagosta (Lastovo), Cazza (Sušac), Pelagosa (Palagruža) e Saseno (Sazan). Circondata dalla Banovina di Croazia / Jugoslavia.',
  },
  geometry: {"type":"MultiPolygon","coordinates":[[[[15.175,44.172],[15.215,44.182],[15.275,44.178],[15.335,44.152],[15.348,44.115],[15.312,44.082],[15.275,44.068],[15.242,44.095],[15.228,44.118],[15.205,44.158],[15.175,44.172]]],[[[16.943329048367893,42.76591924952224],[16.90628986106484,42.726276774734075],[16.82379348934439,42.73149288983778],[16.786754302041338,42.76174635743928],[16.855781878378856,42.77843792577113],[16.943329048367893,42.76591924952224]]],[[[16.485,42.772],[16.525,42.768],[16.518,42.745],[16.478,42.752],[16.485,42.772]]],[[[16.33554965671319,42.37262417070281],[16.273256478067147,42.36845127861984],[16.253053284992752,42.38827251601392],[16.320397261907395,42.408093753408004],[16.33554965671319,42.37262417070281]]],[[[19.265,40.512],[19.298,40.518],[19.308,40.485],[19.272,40.478],[19.265,40.512]]]]},
  __layer: 'prov',
  __kind: 'ZARA_ENCLAVE',
  __resolve: (s: number): ResolvedTerritory => {
    const pw = resolveCroatianAdriaticPostwar(s, {
      minPostwarStep: 16,
      liberationTitle: 'Zadar / Zara (Liberata dalla NOVJ — 31 Ottobre 1944)',
      liberationNote:
        "Il 31 ottobre 1944 i partigiani dell'8° Corpo della NOVJ liberano Zara ponendo fine all'amministrazione militare tedesca e integrando la città nella Jugoslavia federale.",
      liberationAdmin: 'DFJ — Demokratska Federativna Jugoslavija (ZAVNOH)',
      titleParigi: 'Zadar / Zara — RS di Croazia (Trattato di Parigi 1947)',
      titleMid50s: 'Zadar / Zara — RS di Croazia (RFP di Jugoslavia, 1952–62)',
      titleSfrj: 'Zadar / Zara — RS di Croazia, SFRJ (Costituzione 7 Aprile 1963)',
      titleOsimo: 'Zadar / Zara — RS di Croazia, SFRJ (Trattato di Osimo 1975)',
      titleOsimoInForce: 'Zadar / Zara — RS di Croazia, SFRJ (Post-Osimo 1977–78)',
      noteParigi:
        "Trattato di Pace di Parigi (10 febbraio / 15 settembre 1947): l'enclave dalmata di Zara e le isole di Lagosta e Pelagosa sono cedute de jure alla Repubblica Federativa Popolare di Jugoslavia (RS di Croazia).",
      note1948:
        "1948–1951: ratificata dal Trattato di Parigi (1947) la cessione alla Jugoslavia federale (FNRJ non allineata dopo la rottura Tito–Stalin), Zadar avvia la ricostruzione postbellica del centro urbano.",
      noteMid50s:
        "1952–1962: consolidata nella Repubblica Popolare di Croazia (FNRJ) dopo l'esodo quasi integrale della comunità italiana zaratina, Zadar ristruttura il porto adriatico.",
      noteSfrj:
        'Costituzione del 7 aprile 1963: Zara (Zadar) e le isole di Lagosta e Pelagosa appartengono stabilmente alla Repubblica Socialista di Croazia nella Repubblica Socialista Federativa di Jugoslavia (SFRJ).',
      noteOsimo:
        '1975–1976: nella SFRJ post-Costituzione 1974 e dopo il Trattato italo-jugoslavo di Osimo (10 novembre 1975), Zadar è stabilmente integrata nella RS di Croazia.',
      noteOsimoInForce:
        '1977–1978 (Post-Ratifica di Osimo, 3 aprile 1977): piena normalizzazione adriatica italo-jugoslava; Zadar è uno dei principali porti e centri culturali dalmati della RS di Croazia (SFRJ).',
      adminLocation: 'Zadar',
    });
    if (pw) return pw;
    if (s >= 13) {
      return makeResult(
        'GER',
        'Zara (Occupazione Militare Tedesca — Wehrmacht Militärverwaltung Zara)',
        'Operazione Achse (settembre 1943): all\'indomani dell\'armistizio di Cassibile, la Wehrmacht disarma il presidio italiano e instaura la Militärverwaltung Zara.',
        'Asse',
        'Wehrmacht — Militärverwaltung Zara'
      );
    }
    return makeResult(
      'ITA',
      'Provincia di Zara (Dalmazia Italiana)',
      'Trattato di Rapallo (12 novembre 1920) — Enclave italiana sulla costa dalmata e isole adriatiche.',
      'Asse',
      'Regno d\'Italia — Provincia di Zara'
    );
  },
};

// ----------------------------------------------------------------------------
// 5. PROVINCIA DEL CARNARO (Trattato di Roma 1924)
// Fiume, Abbazia, Laurana, Mattuglie, Clana, Elsane, Cherso (Cres), Lussino (Lošinj), Unie e Sansego
// Il confine connette con Istria (HR036), Postumia/Villa del Nevoso (SI_HIST_POSTUMIA) e lascia Castua/Sušak alla Jugoslavia
// ----------------------------------------------------------------------------
export const resolveCarnaroLiburnia = (s: number): ResolvedTerritory => {
  const pw = resolveCroatianAdriaticPostwar(s, {
    minPostwarStep: 17,
    liberationTitle: 'Liburnia, Cherso e Lussino (Liberate dalla 4ª Armata Jugoslava — Aprile 1945)',
    liberationNote:
      "Nell'aprile 1945 la 4ª Armata jugoslava (NOVJ) libera le isole di Cherso e Lussino (20 apr 1945), Abbazia/Opatija (29 apr 1945) e Clana dall'occupazione tedesca OZAK (la vicina Fiume/Rijeka cadrà il 3 maggio 1945), integrandole nella nuova Jugoslavia federale.",
    liberationAdmin: 'Demokratska Federativna Jugoslavija — Opatija / Cres / Lošinj',
    titleParigi: 'Opatija (Abbazia), Klana, Cres & Lošinj — RS di Croazia (Trattato di Parigi 1947)',
    titleMid50s: 'Opatija, Cres (Cherso) & Lošinj (Lussino) — RS di Croazia (RFP di Jugoslavia, 1952–62)',
    titleSfrj: 'Opatija, Cres & Lošinj — RS di Croazia, SFRJ (Costituzione 7 Aprile 1963)',
    titleOsimo: 'Opatija, Cres & Lošinj — RS di Croazia, SFRJ (Trattato di Osimo 1975)',
    titleOsimoInForce: 'Opatija, Cres & Lošinj — RS di Croazia, SFRJ (Post-Osimo 1977–78)',
    noteParigi:
      "Trattato di Pace di Parigi (10 febbraio / 15 settembre 1947): Liburnia (Abbazia/Opatija, Volosco, Laurana, Mattuglie, Clana) e le isole di Cherso (Cres), Lussino (Lošinj), Unie e Sansego passano de jure alla RFP di Jugoslavia (RS di Croazia).",
    note1948:
      "1948–1951: Abbazia (Opatija), Cherso e Lussino sono integrate nella RS di Croazia dopo la rottura Tito–Stalin (1948), mentre si compie l'esodo della popolazione italiana.",
    noteMid50s:
      '1952–1962: la riviera di Opatija e le isole di Cres e Lošinj diventano poli turistici e cantieristici della RS di Croazia nella Jugoslavia non allineata.',
    noteSfrj:
      'Costituzione del 7 aprile 1963: Liburnia, Clana e le isole di Cherso e Lussino fanno parte della RS di Croazia nella SFRJ.',
    noteOsimo:
      'Trattato di Osimo (10 novembre 1975): chiusura definitiva del contenzioso confinario italo-jugoslavo sull\'Adriatico settentrionale.',
    noteOsimoInForce:
      '1977–1978 (Trattato di Osimo in vigore dal 3 aprile 1977): piena integrazione di Opatija, Cres e Lošinj nella RS di Croazia (SFRJ).',
    adminLocation: 'Opatija / Cres / Lošinj',
  });
  if (pw) return pw;
  if (s >= 13) {
    return makeResult(
      'OZAK',
      'Liburnia, Cherso e Lussino (Operationszone Adriatisches Küstenland)',
      "Operazione Achse (settembre 1943): Abbazia/Opatija, Volosco, Laurana, Clana e le isole di Cherso e Lussino passano de facto sotto l'amministrazione tedesca dell'OZAK (Gauleiter Friedrich Rainer).",
      'Asse',
      'Operationszone Adriatisches Küstenland — Provinz Fiume / Quarnero'
    );
  }
  return makeResult(
    'ITA',
    'Provincia del Carnaro — Liburnia, Cherso e Lussino',
    "Regno d'Italia: Abbazia/Opatija, Volosco, Laurana, Mattuglie, Clana e le isole di Cherso/Cres, Lussino/Lošinj, Unie e Sansego furono assegnate all'Italia già col Trattato di Rapallo (12 nov 1920, Provincia dell'Istria) e aggregate alla nuova Provincia del Carnaro col R.D.L. 22 feb 1924 n. 213.",
    'Asse',
    "Regno d'Italia — Provincia del Carnaro (ex Istria 1920–1924)"
  );
};

export const FIUME_CARNARO_FEATURE: any = {
  type: 'Feature',
  id: 'IT_FIUME',
  properties: {
    NAME: 'Fiume and Carnaro',
    NUTS_NAME: 'Stato Libero di Fiume / Fiume (Rijeka)',
    NAME_ENGL: 'Fiume (Free State / Rijeka)',
    CNTR_NAME: 'Provincia del Carnaro',
    CNTR_ID: 'IT_FIUME',
    CNTR_CODE: 'IT_FIUME',
    ADMIN: 'Stato Libero di Fiume (1920–24) / Provincia del Carnaro (1924–43)',
    SOVEREIGNT: 'Kingdom of Italy',
    CAPITAL: 'Fiume (Rijeka)',
    HISTORICAL_NOTE:
      "Stato Libero di Fiume (1920–1924, Trattato di Rapallo 12 nov 1920): Corpus Separatum ungherese a ovest della Fiumara/Rječina + corridoio costiero occidentale (Cantrida, Zamet, Srdoči, Preluca). Annesso all'Italia col Trattato di Roma (27 gen / R.D.L. 22 feb 1924 n. 211) e unito a Volosco-Abbazia, Clana, Cherso e Lussino nella nuova Provincia del Carnaro (R.D.L. n. 213); Sušak, il Delta e Porto Baross passarono al Regno SCS.",
  },
  geometry: {"type":"MultiPolygon","coordinates":[[[[14.518945879440558,44.474718557496345],[14.456652700794514,44.5268797085334],[14.463387098485974,44.54461449988601],[14.512211481749098,44.52166359342969],[14.54251627136069,44.47576178051709],[14.574504660395142,44.45176765104003],[14.532414674823492,44.43298963666669],[14.518945879440558,44.474718557496345]]],[[[14.278,44.492],[14.285,44.512],[14.322,44.508],[14.318,44.485],[14.278,44.492]]],[[[14.40782831753139,44.61451044227566],[14.42971511002866,44.5696518523838],[14.36573833195974,44.56130606821786],[14.390992323302733,44.6155536652964],[14.40782831753139,44.61451044227566]]],[[[14.256304369473433,44.64372068685641],[14.269773164856367,44.631202010607524],[14.256304369473433,44.612423996234185],[14.2377847758219,44.63015878758678],[14.256304369473433,44.64372068685641]]],[[[14.276507562547827,44.687536053727555],[14.288292758507886,44.66667159331273],[14.256304369473433,44.646850355918644],[14.251253571204835,44.66667159331273],[14.276507562547827,44.687536053727555]]],[[[14.530731075400631,44.628072341545305],[14.495375487520441,44.610337550192696],[14.419613513491463,44.66667159331273],[14.397726720994193,44.66667159331273],[14.397726720994193,44.63015878758678],[14.387625124456996,44.619726557379366],[14.355636735422543,44.646850355918644],[14.345535138885346,44.66667159331273],[14.390992323302733,44.729264974557196],[14.318597548119477,44.88887809673061],[14.30176155389082,44.9139154492284],[14.305128752736557,44.935823132663955],[14.318597548119477,44.945212139850625],[14.364054732536879,44.90974255714542],[14.392675922725594,44.91808834131136],[14.350585937153944,45.04014543473808],[14.318597548119477,45.06309634119438],[14.279874761393565,45.104825262024036],[14.276507562547827,45.12047360733516],[14.296710755622222,45.1444677368122],[14.303445153313682,45.164288974206286],[14.318597548119477,45.173677981392956],[14.353953135999667,45.15489996701962],[14.40109391983993,45.0130216361988],[14.473488695023171,44.962946931203234],[14.451601902525915,44.86175429819133],[14.5071606834805,44.66667159331273],[14.530731075400631,44.628072341545305]]],[[[14.405,45.45],[14.395,45.415],[14.335,45.39],[14.333,45.373],[14.342,45.353],[14.385,45.358],[14.426,45.36],[14.442,45.34],[14.444,45.326],[14.4398,45.3139],[14.439797715530286,45.31388386593264],[14.43977220081268,45.313893120509036],[14.348902337731069,45.346853002836],[14.311863150428017,45.33120465752488],[14.225999579861842,45.15385674399887],[14.18896039255879,45.286346067633005],[14.204112787364586,45.35415556398118],[14.111514819106937,45.48247199553235],[14.11824921679841,45.481428772511606],[14.290097130651274,45.476954672362744],[14.318597548119477,45.4762126574079],[14.385191780990692,45.500172602891624],[14.405,45.45]]]]},
  __layer: 'prov',
  __kind: 'FIUME_CARNARO',
  __resolve: (s: number): ResolvedTerritory => {
    const pw = resolveCroatianAdriaticPostwar(s, {
      minPostwarStep: 17,
      liberationTitle: 'Fiume (Liberata dalla 4ª Armata Jugoslava — Maggio 1945)',
      liberationNote:
        "Nell'aprile-maggio 1945 le truppe della 4ª Armata jugoslava della NOVJ (generale Petar Drapšin) sfondano le linee difensive tedesche dell'OZAK e liberano la città di Fiume (3 maggio 1945), integrandola nella nuova Jugoslavia federale.",
      liberationAdmin: 'Demokratska Federativna Jugoslavija — Rijeka',
      titleParigi: 'Rijeka (ex Fiume) — RS di Croazia (Trattato di Parigi 1947)',
      titleMid50s: 'Rijeka (ex Fiume) — RS di Croazia (RFP di Jugoslavia, 1952–62)',
      titleSfrj: 'Rijeka (ex Fiume) — RS di Croazia, SFRJ (Costituzione 7 Aprile 1963)',
      titleOsimo: 'Rijeka (ex Fiume) — RS di Croazia, SFRJ (Trattato di Osimo 1975)',
      titleOsimoInForce: 'Rijeka (ex Fiume) — RS di Croazia, SFRJ (Post-Osimo 1977–78)',
      noteParigi:
        "Trattato di Pace di Parigi (10 febbraio / 15 settembre 1947): la città di Fiume (ex Provincia del Carnaro; Corpus Separatum e corridoio occidentale) è ceduta de jure alla Repubblica Federativa Popolare di Jugoslavia (RS di Croazia).",
      note1948:
        "1948–1951: unificata amministrativamente con Sušak nella città di Rijeka (RS di Croazia) dopo il Trattato di Parigi e la rottura Tito–Stalin (1948), mentre prosegue l'esodo degli italiani di Fiume.",
      noteMid50s:
        '1952–1962: porto industriale e cantieristico ("3. Maj") di punta della Repubblica Popolare di Croazia nella Jugoslavia non allineata; dopo l\'esodo giuliano-dalmata, Rijeka si sviluppa come primo scalo marittimo federale.',
      noteSfrj:
        'Costituzione del 7 aprile 1963: Rijeka (ex Fiume) costituisce il polo portuale e petrolchimico settentrionale della RS di Croazia nella SFRJ.',
      noteOsimo:
        'Trattato di Osimo (10 novembre 1975): chiusura definitiva dei contenziosi confinari dell\'Adriatico settentrionale tra Italia e SFRJ; Rijeka è pienamente integrata nella RS di Croazia.',
      noteOsimoInForce:
        '1977–1978 (Trattato di Osimo in Vigore dal 3 aprile 1977): consolidamento della cooperazione portuale e confinaria Alto Adriatico tra l\'Italia e la RS di Croazia (SFRJ) su Rijeka.',
      adminLocation: 'Rijeka',
    });
    if (pw) return pw;
    if (s >= 13) {
      return makeResult(
        'OZAK',
        'Fiume (Operationszone Adriatisches Küstenland)',
        "Operazione Achse (settembre 1943): Fiume (capoluogo della Provincia del Carnaro) viene annessa de facto al Terzo Reich nella Zona d'operazione del Litorale Adriatico (OZAK) sotto il Gauleiter Friedrich Rainer.",
        'Asse',
        'Operationszone Adriatisches Küstenland — Provinz Fiume'
      );
    }
    return makeResult(
      'ITA',
      'Provincia del Carnaro — Fiume (ex Stato Libero 1920–1924)',
      "Regno d'Italia — Trattato di Roma (27 gen / R.D.L. 22 feb 1924 n. 211): capoluogo della Provincia del Carnaro (ex Corpus Separatum + corridoio occidentale Preluca–Cantrida; unità con Liburnia, Cherso e Lussino per R.D.L. n. 213).",
      'Asse',
      "Regno d'Italia — Provincia del Carnaro (Fiume)"
    );
  },
};

// ----------------------------------------------------------------------------
// 5b. CAPODISTRIA / ZONA B NORD (SI_HIST_KOPER — Territorio Libero di Trieste)
// Koper/Capodistria, Isola d'Istria, Pirano, Marezige, Pomjan, Villa Decani
// ----------------------------------------------------------------------------
export const KOPER_ZONE_B_FEATURE: any = {
  type: 'Feature',
  id: 'SI_HIST_KOPER',
  properties: {
    id: 'SI_HIST_KOPER',
    NUTS_ID: 'SI_HIST_KOPER',
    NAME: 'Koper (Capodistria)',
    NUTS_NAME: 'Capodistria / Slovenska Istra',
    NAME_LATN: 'Koper (Capodistria)',
    CNTR_CODE: 'SI',
    CNTR_ID: 'SI_HIST_KOPER',
    ADMIN: 'Provincia di Pola / Trieste',
    HISTORICAL_NAME: 'Capodistria (Slovenska Istra)',
    HISTORICAL_NOTE:
      'Trattato di Rapallo (1920) e spartizione post-bellica del Territorio Libero di Trieste (Zona B Settentrionale: Capodistria, Isola d\'Istria, Pirano, Marezige, Monte di Capodistria e Villa Decani).',
    SOVEREIGNT: 'Kingdom of Italy',
    CAPITAL: 'Capodistria (Koper)',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[[13.77647853395657,45.46265075813827],[13.651892176664468,45.45430497397234],[13.648524977818731,45.45743464303456],[13.641790580127271,45.45952108907605],[13.621587387052877,45.46369398115901],[13.613169389938541,45.464737204179755],[13.603067793401344,45.467866873241974],[13.601384193978483,45.467866873241974],[13.587915398595548,45.47725588042864],[13.592966196864147,45.48664488761531],[13.586231799172687,45.49812034084347],[13.587915398595548,45.500206786884945],[13.594649796287023,45.50333645594718],[13.594649796287023,45.50750934803014],[13.592966196864147,45.51272546313385],[13.591282597441285,45.514811909175336],[13.591282597441285,45.51689835521681],[13.591282597441285,45.52002802427903],[13.592966196864147,45.52211447032052],[13.594649796287023,45.524200916362005],[13.598016995132745,45.525244139382735],[13.599700594555621,45.52628736240348],[13.606434992247081,45.52837380844497],[13.606434992247081,45.53150347750719],[13.601384193978483,45.53254670052793],[13.601384193978483,45.53671959261089],[13.614852989361417,45.53984926167311],[13.628321784744337,45.533589923548675],[13.64010698070441,45.53254670052793],[13.64684137839587,45.533589923548675],[13.656942974933067,45.53567636959015],[13.656942974933067,45.5419357077146],[13.668728170893125,45.53984926167311],[13.673778969161724,45.5419357077146],[13.680513366853198,45.54506537677682],[13.693982162236118,45.54819504583905],[13.707450957619052,45.54715182281831],[13.71923615357911,45.54402215375609],[13.732704948962045,45.55132471490127],[13.732704948962045,45.55654083000498],[13.74112294607638,45.55758405302572],[13.734388548384906,45.559670499067195],[13.734388548384906,45.561756945108684],[13.736072147807782,45.56384339115017],[13.74617374434498,45.565929837191646],[13.74617374434498,45.56905950625388],[13.725970551270585,45.58053495948202],[13.72428695184771,45.58157818250277],[13.722603352424848,45.583664628544255],[13.720919753001986,45.586794297606474],[13.720919753001986,45.58888074364795],[13.722603352424848,45.59201041271018],[13.722603352424848,45.5951400817724],[13.837088113179753,45.586794297606474],[13.846,45.552],[13.842,45.518],[13.838,45.495],[13.818,45.474],[13.77647853395657,45.46265075813827]]],
  },
  __layer: 'prov',
  __kind: 'KOPER_ZONE_B',
  __resolve: (s: number): ResolvedTerritory => resolveKoperZoneB(s),
};

// ----------------------------------------------------------------------------
// 5c. BUIE E UMAGO / ZONA B SUD (HR_HIST_BUIE — Territorio Libero di Trieste)
// Buje d'Istria, Umago, Cittanova d'Istria, Grisignana, Verteneglio a nord del Quieto
// ----------------------------------------------------------------------------
export const BUIE_ZONE_B_FEATURE: any = {
  type: 'Feature',
  id: 'HR_HIST_BUIE',
  properties: {
    id: 'HR_HIST_BUIE',
    NUTS_ID: 'HR_HIST_BUIE',
    NAME: 'Buje (Buiese)',
    NUTS_NAME: 'Buie e Umago (Buiese)',
    NAME_LATN: 'Buje (Buiese)',
    CNTR_CODE: 'HR',
    CNTR_ID: 'HR_HIST_BUIE',
    ADMIN: 'Provincia di Pola',
    HISTORICAL_NAME: 'Buie e Umago (Buiese)',
    HISTORICAL_NOTE:
      'Trattato di Rapallo (1920) e spartizione post-bellica del Territorio Libero di Trieste (Zona B Meridionale: Buie d\'Istria, Umago, Cittanova d\'Istria, Grisignana e Verteneglio a nord del fiume Quieto/Mirna).',
    SOVEREIGNT: 'Kingdom of Italy',
    CAPITAL: 'Buie d\'Istria (Buje)',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[[13.564657632692079,45.315],[13.513837023989446,45.48664488761531],[13.61148579051568,45.46369398115901],[13.651892176664468,45.45430497397234],[13.77647853395657,45.46265075813827],[13.766,45.412],[13.754,45.382],[13.74,45.353],[13.705,45.345],[13.665,45.332],[13.625,45.318],[13.578,45.315],[13.564657632692079,45.315]]],
  },
  __layer: 'prov',
  __kind: 'BUIE_ZONE_B',
  __resolve: (s: number): ResolvedTerritory => resolveBuieZoneB(s),
};

// ----------------------------------------------------------------------------
// 6. ZONA DEL CANALE DI PANAMA (Panama Canal Zone - USA)
// ----------------------------------------------------------------------------
export const PANAMA_CANAL_ZONE_FEATURE: any = {
  type: 'Feature',
  properties: {
    NAME: 'Panama Canal Zone',
    NUTS_NAME: 'Zona del Canale di Panama (USA)',
    NAME_ENGL: 'Panama Canal Zone',
    CNTR_NAME: 'Zona del Canale di Panama',
    CNTR_ID: 'US_PCZ',
    CNTR_CODE: 'US_PCZ',
    ADMIN: 'Panama Canal Zone',
    SOVEREIGNT: 'United States',
    CAPITAL: 'Balboa / Cristóbal',
    HISTORICAL_NOTE:
      'Trattato Hay-Bunau-Varilla (1903) — Striscia di 5 miglia su ciascun lato dell\'asse del Canale di Panama controllata e fortificata dagli Stati Uniti per il passaggio strategico tra l\'Oceano Atlantico e il Pacifico.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [
      [
        [-80.02, 9.38],
        [-79.88, 9.35],
        [-79.52, 8.95],
        [-79.60, 8.88],
        [-79.95, 9.24],
        [-80.02, 9.38],
      ],
    ],
  },
  __layer: 'prov',
  __kind: 'PANAMA_CANAL_ZONE',
  __resolve: (s: number): ResolvedTerritory => {
    if (s >= 56) {
      return makeResult(
        'PAN',
        'Ex Zona del Canale di Panama — Restituita a Panama (1° Ottobre 1979 · Trattati Torrijos–Carter)',
        "1° Ottobre – 31 Dicembre 1979 (Ex Zona del Canale di Panama — Repubblica di Panama): in attuazione dei Trattati Torrijos–Carter (1977), il 1° ottobre 1979 la Zona del Canale cessa formalmente di esistere come territorio statunitense e passa sotto sovranità civile e territoriale della Repubblica di Panama (la gestione mista del Canale proseguirà fino al trasferimento finale del 31 dic 1999).",
        'Alleati',
        'República de Panamá — Autoridad del Canal / Ex Zona del Canale (Sovranità PAN dal 1° Ott 1979)'
      );
    }
    if (s >= 55) {
      return makeResult(
        'USA',
        'Zona del Canale di Panama (Amministrazione USA · Ultimo Anno Pre-Trasferimento 1° Ott 1979)',
        '31 Dicembre 1978 (Zona del Canale di Panama): in base ai Trattati Torrijos–Carter (1977), la Zona del Canale rimane ancora sotto giurisdizione degli Stati Uniti al 31 dicembre 1978 fino alla soppressione programmata per il 1° ottobre 1979.',
        'Alleati',
        'United States of America — Panama Canal Zone (Pres. Jimmy Carter · Soppressione 1° Ott 1979)'
      );
    }
    if (s >= 54) {
      return makeResult(
        'USA',
        'Zona del Canale di Panama (Amministrazione USA · Trattati Torrijos–Carter 7 Set 1977)',
        '7 Settembre – 31 Dicembre 1977 (Trattati Torrijos–Carter sul Canale di Panama): firmati a Washington da Jimmy Carter e Omar Torrijos, prevedono la fine della Zona del Canale nel 1979 e il trasferimento completo a Panama nel 1999; al 31 dicembre 1977 la Zona rimane sotto piena giurisdizione USA.',
        'Alleati',
        'United States of America — Panama Canal Zone (Pres. Jimmy Carter · Trattati Torrijos–Carter 7 Set 1977)'
      );
    }
    return makeResult(
      'USA',
      'Panama Canal Zone',
      'Unorganized U.S. Territory (Military Governor)'
    );
  },
};

// ----------------------------------------------------------------------------
// 7. CORRIDOIO POLACCO / GDYNIA (Województwo Pomorskie)
// Gdynia, Puck, Wejherowo, Penisola di Hel
// ----------------------------------------------------------------------------
export const POLISH_CORRIDOR_GDYNIA_FEATURE: any = {
  type: 'Feature',
  id: 'PL_HIST_CORRIDOR',
  properties: {
    NAME: 'Polish Corridor',
    NUTS_NAME: 'Województwo Pomorskie — Gdynia e Corridoio Polacco (Puck / Hel)',
    NAME_ENGL: 'Polish Corridor (Gdynia)',
    CNTR_NAME: 'Polonia',
    CNTR_ID: 'POL_CORRIDOR',
    CNTR_CODE: 'POL',
    ADMIN: 'Województwo Pomorskie',
    SOVEREIGNT: 'Poland',
    CAPITAL: 'Gdynia',
    HISTORICAL_NOTE: 'Corridoio di Danzica (Polski Korytarz) — Accesso sovrano della Polonia al Mar Baltico con il porto strategico di Gdynia e la penisola di Hel.',
  },
  geometry: {"type":"MultiPolygon","coordinates":[[[[17.667276800200362,54.78280522544024],[17.970324696316275,54.82975026137359],[18.33061497280965,54.83183670741508],[18.40806054626149,54.79532390168913],[18.406376946838627,54.72960085138244],[18.541064900667926,54.58459285149941],[18.56126809374232,54.47401121130085],[18.572371368568394,54.46323251869534],[18.555,54.462],[18.52,54.44],[18.48,54.41],[18.44,54.37],[18.5,54.28],[18.6,54.18],[18.661893165964905,54.13873788935673],[18.571369690279518,54.10679670799993],[18.32724777396391,54.14122306768439],[18.180774624174553,54.19442744174219],[17.8002811546068,54.17773587341034],[17.717784782886348,54.21737834819851],[17.721151981732085,54.3185709812104],[17.80869915172112,54.40620171495266],[17.869308730944304,54.4145474991186],[17.87267592979004,54.47401121130085],[17.796913955761063,54.591895412644604],[17.8053319528754,54.67326680826241],[17.73630437653788,54.75359498085949],[17.667276800200362,54.78280522544024]]],[[[18.741413231989007,54.661791355034254],[18.754882027371927,54.66909391617945],[18.825593203132307,54.62527854930832],[18.81549160659511,54.591895412644604],[18.77845241929206,54.61275987305942],[18.741413231989007,54.661791355034254]]]]},
  __layer: 'prov',
  __kind: 'POLISH_CORRIDOR',
};
POLISH_CORRIDOR_GDYNIA_FEATURE.__resolve = (s: number): ResolvedTerritory => {
  if (s >= 17) {
    return makeResult(
      'POL',
      'Gdynia e Litorale Polacco (Liberata — 28 Marzo 1945)',
      'Il 28 marzo 1945 le forze corazzate sovietiche e polacche liberano il porto di Gdynia e la costa baltica, cacciando le forze tedesche verso la penisola di Hel.',
      'Alleati',
      'Rzeczpospolita Polska — Województwo Pomorskie (Gdynia)'
    );
  }
  if (s < 5) {
    return makeResult(
      'POL',
      'Województwo Pomorskie (Gdynia)',
      'Provincia marittima della Seconda Repubblica Polacca comprendente la penisola fortificata di Hel e il grande porto moderno di Gdynia, vitale sbocco sovrano polacco sul Mar Baltico.',
      'Alleati',
      'Rzeczpospolita Polska (Województwo Pomorskie)'
    );
  }
  return makeResult(
    'GER',
    'Gotenhafen (Reichsgau Danzig-Westpreußen)',
    'Territorio polacco annesso direttamente al Terzo Reich nel settembre 1939 dopo la caduta di Hel e Westerplatte; la città portuale viene ribattezzata Gotenhafen e trasformata in base navale primaria della Kriegsmarine.',
    'Asse',
    'Reichsgau Danzig-Westpreußen (Großdeutsches Reich)'
  );
};

// ----------------------------------------------------------------------------
// 8. KOSOVO E METOCHIA (Regno di Jugoslavia 1918-1941)
// ----------------------------------------------------------------------------
export const KOSOVO_METOHIJA_FEATURE: any = {
  type: 'Feature',
  id: 'YUG_HIST_KOSOVO',
  properties: {
    NAME: 'Kosovo and Metohija',
    NUTS_NAME: 'Kosovo e Metochia (Pristina / Prizren)',
    NAME_ENGL: 'Kosovo and Metohija',
    CNTR_NAME: 'Regno di Jugoslavia',
    CNTR_ID: 'XK',
    CNTR_CODE: 'YUG',
    ADMIN: 'Kosovo',
    SOVEREIGNT: 'Kingdom of Yugoslavia',
    CAPITAL: 'Pristina',
    HISTORICAL_NOTE: 'Regno di Jugoslavia — Territorio integrato nella Banovina del Vardar e Morava (1929-1941).',
  },
  geometry: {"type":"Polygon","coordinates":[[[20.029366790481653,42.7116716524437],[20.036101188173113,42.758616688377046],[20.0815583725905,42.776351479729655],[20.221297124688398,42.75340057327334],[20.278539505065844,42.823296515663],[20.35261787967196,42.83372874587042],[20.468786239849727,42.8535499832645],[20.512559824844253,42.886933119928216],[20.50582542715278,42.955785839297135],[20.65903297463361,43.02881145074903],[20.682603366553728,43.11644218449129],[20.652298576942137,43.151911767196495],[20.618626588484823,43.19259746500539],[20.818974919805903,43.27292563760247],[20.874533700760487,43.17381945063205],[20.923358084023597,43.145652429072044],[21.116972017653218,43.11957185355351],[21.169163599762065,43.01629277450013],[21.228089579562386,43.005860544292716],[21.268495965711175,42.90884080336379],[21.435172308574927,42.87232799763784],[21.409918317231934,42.748184458169646],[21.571543861827088,42.72940644379629],[21.660774631239,42.682461407862945],[21.753372599496636,42.701239422236284],[21.77862659083963,42.651164717240704],[21.709599014502125,42.53745340797992],[21.687712222004855,42.50198382527471],[21.650673034701803,42.469643911631735],[21.563125864712752,42.34341392612205],[21.586696256632884,42.263085753524976],[21.46716069760938,42.26517219956646],[21.443590305689263,42.23491873196497],[21.367828331660284,42.226572947799035],[21.3072187524371,42.109731969476016],[21.21293718475659,42.11077519249676],[21.165796400916342,42.18693047301087],[21.135491611304737,42.19110336509383],[21.095085225155948,42.19736270321828],[20.783619331925713,42.073219163750075],[20.753314542314122,42.013755451567825],[20.76341613885132,41.93760017105372],[20.714591755588195,41.864574559601834],[20.59505619656469,41.87709323585073],[20.608524991947625,41.95950785448928],[20.514243424267114,42.20988137946718],[20.366086675054895,42.306901120396105],[20.26001991141431,42.33402491893538],[20.18930873565393,42.469643911631735],[20.0765075743219,42.55623142235326],[20.100077966242033,42.65429438630294],[20.029366790481653,42.7116716524437]]]},
  __layer: 'prov',
  __kind: 'KOSOVO',
};
KOSOVO_METOHIJA_FEATURE.__resolve = (s: number): ResolvedTerritory => {
  if (s >= 16) {
    return makeResult(
      'DFJ',
      'Kosovo e Metochia (Liberato dai Partigiani della NOVJ — Novembre 1944)',
      'Novembre 1944: l\'Armata di Liberazione Nazionale (NOVJ) di Tito libera Pristina, Prizren e l\'intero bacino del Kosovo dal presidio della Wehrmacht e delle milizie collaborazioniste, reintegrandolo nella Jugoslavia Federale Democratica.',
      'Alleati',
      'Demokratska Federativna Jugoslavija — Kosovo i Metohija'
    );
  }
  if (s >= 13) {
    return makeResult(
      'GER',
      'Kosovo e Metochia (Occupazione Militare Tedesca — Wehrmacht & Milizie Albanesi Vulnetari)',
      "Operazione Achse (settembre 1943): all'indomani dell'armistizio italiano, la Wehrmacht e le Waffen-SS assumono il controllo diretto del Kosovo per proteggere le strategiche miniere di Trepča e le linee ferroviarie di Mitrovica.",
      'Asse',
      'Deutsche Wehrmacht (Militärverwaltung Serbien & Albanien)'
    );
  }
  if (s >= 8) {
    return makeResult(
      'ITA',
      'Kosovë e Metohi (Prishtinë / Prizren / Pejë — Grande Albania)',
      'Regno d\'Italia / Regno d\'Albania — Territorio del Kosovo e della Metochia (Pristina, Prizren, Peć, Đakovica) occupato dalle forze dell\'Asse nell\'aprile 1941 (Operazione 25) e annesso alla "Grande Albania" sotto la Corona Sabauda; il bacino minerario settentrionale di Kosovska Mitrovica (miniere di piombo e zinco di Trepča) è posto sotto controllo strategico tedesco.',
      'Asse',
      'Mbretnija Shqiptare (Unione Imperiale con il Regno d\'Italia — Luogotenenza Generale di Tirana)'
    );
  }
  return makeResult(
    'YUG',
    'Kosovo i Metohija',
    'Kraljevina Jugoslavija (Vardarska, Zetska i Moravska banovina)'
  );
};

// ----------------------------------------------------------------------------
// 9. KÖNIGSBERG IN PREUSSEN / OSTPREUSSEN (Nord-Ostpreußen — Versailles 1919-1945)
// Königsberg, Insterburg, Gumbinnen, Tilsit, Pillau
// ----------------------------------------------------------------------------
export const KONIGSBERG_OSTPREUSSEN_FEATURE: any = {
  type: 'Feature',
  id: 'DE_HIST_KONIGSBERG',
  properties: {
    NAME: 'Königsberg',
    NUTS_NAME: 'Königsberg in Preußen',
    NAME_ENGL: 'Königsberg in Prussia',
    CNTR_NAME: 'Germania',
    CNTR_ID: 'GER_KONIGSBERG',
    CNTR_CODE: 'GER',
    ADMIN: 'Provinz Ostpreußen',
    SOVEREIGNT: 'Germany',
    CAPITAL: 'Königsberg in Preußen',
    MODERN_NAME: 'Königsberg (Prussia Orientale, oggi Kaliningrad)',
    HISTORICAL_NAME: 'Königsberg in Preußen (Hauptstadt Provinz Ostpreußen)',
    REGION_KIND: 'GERMANY_PROVINCE',
    HISTORICAL_NOTE:
      'Hauptstadt der Provinz Ostpreußen — Enclave tedesca separata dal Corridoio Polacco a seguito del Trattato di Versailles (1919). Roccaforte del Baltico e centro del I Armeekorps della Wehrmacht.',
  },
  geometry: {"type":"MultiPolygon","coordinates":[[[[19.648873,54.453147],[19.638772,54.458363],[19.64045,54.45889],[19.64216,54.46045],[19.64563,54.46178],[19.65079,54.46542],[19.65296,54.4662],[19.65337,54.46698],[19.65512,54.46725],[19.656095,54.468412],[19.683467,54.485608],[19.719032,54.511504],[19.776526,54.550281],[19.805707,54.572073],[19.81153,54.577099],[19.81525,54.57933],[19.81804,54.58217],[19.81892,54.58218],[19.81933,54.5832],[19.82021,54.58322],[19.840678,54.600038],[19.865743,54.622844],[19.872216,54.629636],[19.877409,54.636222],[19.877488,54.637044],[19.87685,54.63713],[19.877439,54.637897],[19.876954,54.639001],[19.86531,54.6467],[19.873715,54.641713],[19.874993,54.640348],[19.882786,54.637],[19.887215,54.633228],[19.887212,54.632032],[19.885809,54.629813],[19.887348,54.625055],[19.879417,54.623751],[19.876486,54.621779],[19.874713,54.619145],[19.874769,54.617947],[19.875946,54.617084],[19.881352,54.615323],[19.883744,54.615519],[19.881932,54.61017],[19.878963,54.608716],[19.872715,54.607611],[19.871273,54.60652],[19.859127,54.604234],[19.853093,54.601678],[19.84917,54.595876],[19.848855,54.593684],[19.845846,54.591563],[19.836411,54.587831],[19.832498,54.585631],[19.832935,54.584572],[19.83101,54.583457],[19.829364,54.580454],[19.825894,54.576938],[19.826186,54.576514],[19.82166,54.573692],[19.821481,54.57255],[19.820194,54.572516],[19.820189,54.57189],[19.818293,54.571357],[19.818876,54.570721],[19.818209,54.569327],[19.816742,54.568938],[19.817003,54.567784],[19.815907,54.567425],[19.816121,54.566816],[19.815448,54.566105],[19.814646,54.566013],[19.814939,54.56523],[19.812169,54.563361],[19.811455,54.560506],[19.810393,54.559561],[19.80878,54.55928],[19.808505,54.558672],[19.809298,54.558145],[19.807149,54.557016],[19.806907,54.55593],[19.80388,54.554609],[19.794336,54.55321],[19.793641,54.552077],[19.7888,54.549614],[19.7886,54.54884],[19.786339,54.547632],[19.786706,54.547386],[19.786162,54.546661],[19.781823,54.545868],[19.782097,54.54475],[19.780173,54.544193],[19.77865,54.54272],[19.77547,54.542116],[19.773711,54.541284],[19.773663,54.540592],[19.771991,54.540339],[19.770924,54.539145],[19.77068,54.536739],[19.771718,54.535371],[19.772039,54.532491],[19.772995,54.531366],[19.772086,54.529927],[19.77266,54.52921],[19.770543,54.528346],[19.770498,54.52758],[19.769329,54.527214],[19.768092,54.527744],[19.75976,54.524318],[19.758825,54.523606],[19.75795,54.521465],[19.75642,54.520903],[19.755525,54.518688],[19.751282,54.515557],[19.751772,54.513613],[19.74829,54.51245],[19.742526,54.50899],[19.74203,54.5084],[19.742565,54.507873],[19.741655,54.507204],[19.74009,54.507189],[19.740219,54.50601],[19.73686,54.50476],[19.737356,54.503771],[19.73692,54.502899],[19.735071,54.502254],[19.73345,54.499363],[19.733643,54.497279],[19.734558,54.496103],[19.724767,54.494446],[19.723983,54.493481],[19.71966,54.491897],[19.717383,54.489893],[19.711603,54.48675],[19.708581,54.484385],[19.708406,54.483443],[19.703922,54.48141],[19.701757,54.47756],[19.697287,54.476399],[19.694088,54.474769],[19.68352,54.4732],[19.683527,54.472471],[19.681254,54.471689],[19.679264,54.469842],[19.6744,54.46964],[19.670838,54.468409],[19.671346,54.467967],[19.67031,54.46691],[19.66633,54.465411],[19.66148,54.46105],[19.6567,54.45958],[19.65373,54.45622],[19.65285,54.45621],[19.65244,54.45518],[19.648735,54.453267],[19.648873,54.453147]]],[[[20.95703,55.281466],[21.002487,55.274163],[20.998201,55.265435],[20.996717,55.264143],[20.974938,55.260374],[20.960431,55.255912],[20.950479,55.252001],[20.946935,55.249652],[20.945534,55.247738],[20.944976,55.246318],[20.946287,55.243918],[20.944553,55.239017],[20.939774,55.235079],[20.925469,55.230454],[20.913099,55.224356],[20.910841,55.22183],[20.90715,55.214839],[20.904039,55.212135],[20.900474,55.207233],[20.897631,55.204669],[20.893262,55.202812],[20.88701,55.19796],[20.88455,55.19694],[20.88299,55.19514],[20.88098,55.19412],[20.88076,55.19335],[20.87986,55.19335],[20.87898,55.19155],[20.87807,55.19155],[20.87786,55.18848],[20.87607,55.18668],[20.87564,55.18361],[20.87476,55.18207],[20.84995,55.166087],[20.84886,55.16309],[20.850397,55.158593],[20.853037,55.156753],[20.855931,55.1566],[20.854839,55.155395],[20.855389,55.154929],[20.856449,55.154726],[20.855497,55.155597],[20.855921,55.155994],[20.863705,55.153237],[20.861824,55.152464],[20.856424,55.14837],[20.84871,55.1444],[20.84513,55.14349],[20.84023,55.14093],[20.83397,55.13899],[20.83399,55.13849],[20.8304,55.13758],[20.8255,55.13502],[20.81969,55.13296],[20.81746,55.13283],[20.81746,55.13232],[20.81434,55.13141],[20.81388,55.13077],[20.81255,55.13103],[20.81121,55.13013],[20.80183,55.1291],[20.7947,55.12613],[20.79269,55.12485],[20.78914,55.121],[20.77889,55.11561],[20.76644,55.10508],[20.7651,55.10329],[20.7611,55.10097],[20.75646,55.09354],[20.74555,55.08814],[20.74378,55.08583],[20.74267,55.08557],[20.74089,55.08377],[20.74,55.08377],[20.73956,55.08275],[20.73822,55.08274],[20.73512,55.08016],[20.73422,55.08016],[20.73134,55.07632],[20.7258,55.07273],[20.7249,55.07272],[20.72312,55.07093],[20.72223,55.07093],[20.71447,55.06348],[20.71047,55.06142],[20.70692,55.05885],[20.7067,55.05808],[20.70314,55.05705],[20.70137,55.05525],[20.69159,55.051],[20.68448,55.04702],[20.67958,55.04559],[20.67603,55.04405],[20.67537,55.04315],[20.6707,55.04147],[20.668962,55.039693],[20.66315,55.03761],[20.6596,55.03517],[20.64491,55.03192],[20.64403,55.03077],[20.64048,55.02871],[20.63826,55.02845],[20.63782,55.02755],[20.636882,55.027283],[20.63628,55.02562],[20.63472,55.02485],[20.63385,55.02279],[20.63185,55.02228],[20.62942,55.0201],[20.62852,55.02022],[20.62692,55.01749],[20.62077,55.01482],[20.619738,55.011498],[20.620555,55.01018],[20.620069,55.009228],[20.620942,55.008954],[20.619856,55.007734],[20.618806,55.007655],[20.61918,55.006879],[20.617925,55.007192],[20.617141,55.006835],[20.617718,55.006469],[20.617267,55.006254],[20.611744,55.00575],[20.606889,55.004358],[20.601679,55.001955],[20.600799,55.002263],[20.600305,55.001645],[20.60078,55.001444],[20.600558,54.999274],[20.596536,54.996245],[20.594264,54.995819],[20.592223,54.994],[20.589799,54.992968],[20.586742,54.990197],[20.585832,54.98804],[20.579761,54.984424],[20.574775,54.982761],[20.54966,54.977982],[20.546976,54.978746],[20.537963,54.977723],[20.537033,54.9768],[20.538022,54.975569],[20.536003,54.974454],[20.534115,54.972179],[20.533112,54.96838],[20.53101,54.968565],[20.533069,54.967284],[20.534338,54.964973],[20.534428,54.963391],[20.533523,54.96211],[20.535113,54.960178],[20.534829,54.959387],[20.528729,54.958384],[20.530773,54.961724],[20.5263,54.95686],[20.51341,54.95566],[20.511703,54.953997],[20.51431,54.95515],[20.52053,54.95594],[20.52455,54.95442],[20.524975,54.953207],[20.524468,54.952782],[20.525081,54.952964],[20.529361,54.950303],[20.528996,54.951166],[20.526127,54.953092],[20.5261,54.95481],[20.52772,54.955643],[20.527518,54.956152],[20.528157,54.956564],[20.529892,54.955726],[20.534276,54.95538],[20.534376,54.954003],[20.532481,54.955091],[20.530137,54.953833],[20.527554,54.955372],[20.52968,54.95355],[20.528713,54.952497],[20.52914,54.952111],[20.53047,54.953161],[20.532374,54.952012],[20.534012,54.951828],[20.534113,54.953702],[20.53659,54.95242],[20.53862,54.94999],[20.53839,54.94948],[20.540232,54.948673],[20.54156,54.94616],[20.542753,54.945263],[20.542497,54.944554],[20.54402,54.94464],[20.544097,54.944048],[20.54603,54.94375],[20.552632,54.940451],[20.554691,54.940549],[20.55542,54.93981],[20.558593,54.939013],[20.558678,54.940076],[20.561045,54.939756],[20.564964,54.937876],[20.569519,54.938028],[20.569053,54.937681],[20.573616,54.934987],[20.574034,54.934064],[20.578003,54.933643],[20.578542,54.93433],[20.577915,54.934463],[20.579093,54.935241],[20.579014,54.935937],[20.580911,54.938189],[20.581991,54.937278],[20.582819,54.935412],[20.582361,54.935106],[20.586722,54.933377],[20.59196,54.93328],[20.591795,54.934252],[20.5955,54.93509],[20.59703,54.93816],[20.59634,54.9397],[20.59768,54.94022],[20.59768,54.9397],[20.59946,54.93971],[20.59947,54.9392],[20.6008,54.9392],[20.60081,54.93869],[20.60971,54.93833],[20.62214,54.94055],[20.62215,54.94004],[20.62571,54.93965],[20.62748,54.94005],[20.62794,54.93852],[20.63551,54.93867],[20.63772,54.93944],[20.63951,54.93907],[20.63951,54.93804],[20.64129,54.93882],[20.64219,54.93754],[20.64352,54.9378],[20.64307,54.93805],[20.64351,54.93857],[20.64397,54.93754],[20.64619,54.93781],[20.64619,54.93729],[20.64842,54.93756],[20.64841,54.93832],[20.65154,54.93782],[20.65198,54.93719],[20.65509,54.93757],[20.65509,54.93706],[20.65732,54.93643],[20.65999,54.93605],[20.65999,54.93656],[20.66132,54.93657],[20.66044,54.9363],[20.66133,54.93542],[20.665292,54.935268],[20.666923,54.936198],[20.668267,54.935776],[20.669541,54.936815],[20.672281,54.937224],[20.675538,54.936277],[20.677358,54.937547],[20.678828,54.93697],[20.678162,54.936389],[20.680436,54.93567],[20.681148,54.934766],[20.688534,54.933938],[20.692083,54.931444],[20.692452,54.93043],[20.693499,54.934216],[20.697555,54.93378],[20.69411,54.933301],[20.693702,54.932133],[20.694873,54.931315],[20.701426,54.931962],[20.701614,54.932642],[20.70317,54.93295],[20.704833,54.932379],[20.709484,54.932653],[20.70956,54.931361],[20.711542,54.930846],[20.714039,54.930945],[20.714782,54.931733],[20.716669,54.932138],[20.720024,54.931142],[20.72319,54.93135],[20.72435,54.932324],[20.72942,54.93162],[20.729676,54.932385],[20.73124,54.932254],[20.731563,54.932842],[20.735566,54.932703],[20.736455,54.9335],[20.739353,54.933361],[20.739757,54.934243],[20.743396,54.934646],[20.744043,54.935544],[20.747048,54.935544],[20.747534,54.936094],[20.746752,54.936574],[20.74752,54.93676],[20.747547,54.937611],[20.751698,54.938479],[20.752466,54.939423],[20.75562,54.940383],[20.758935,54.94228],[20.76066,54.944424],[20.762763,54.943898],[20.762385,54.944308],[20.77093,54.943882],[20.772062,54.944772],[20.774771,54.944981],[20.775414,54.945645],[20.777063,54.945174],[20.776253,54.946247],[20.777787,54.94657],[20.777291,54.947084],[20.777854,54.947626],[20.780103,54.948075],[20.78204,54.94709],[20.781904,54.946597],[20.784744,54.945694],[20.788069,54.946636],[20.792434,54.946192],[20.795484,54.944397],[20.796417,54.941934],[20.798276,54.941518],[20.799562,54.940171],[20.803974,54.939043],[20.804279,54.938365],[20.80609,54.937773],[20.805814,54.93698],[20.807615,54.937801],[20.806671,54.936613],[20.812885,54.936963],[20.81541,54.935441],[20.814419,54.935277],[20.814619,54.934631],[20.81702,54.935429],[20.820366,54.933856],[20.821094,54.93415],[20.821673,54.933144],[20.822657,54.933213],[20.82201,54.932547],[20.824193,54.931703],[20.823668,54.931231],[20.82422,54.930325],[20.826404,54.930015],[20.82608,54.929675],[20.827414,54.929311],[20.827899,54.92849],[20.830325,54.928985],[20.83197,54.925772],[20.833722,54.926004],[20.83325,54.925632],[20.833549,54.924392],[20.832813,54.924647],[20.832813,54.924156],[20.834325,54.924332],[20.834879,54.923684],[20.836705,54.924047],[20.835896,54.922721],[20.837715,54.922017],[20.837937,54.920709],[20.839352,54.920481],[20.838941,54.9193],[20.840193,54.9177],[20.838015,54.915973],[20.839234,54.915613],[20.840968,54.916123],[20.839978,54.915205],[20.840903,54.915051],[20.840747,54.913931],[20.842155,54.913503],[20.841679,54.912645],[20.84312,54.912034],[20.844391,54.912788],[20.845056,54.911866],[20.846354,54.912375],[20.847573,54.911637],[20.848146,54.911101],[20.846634,54.911555],[20.847494,54.910558],[20.848727,54.910846],[20.850616,54.909405],[20.849996,54.909087],[20.850837,54.908288],[20.851874,54.908337],[20.85158,54.907805],[20.852871,54.907775],[20.85409,54.90674],[20.85366,54.906384],[20.855094,54.904671],[20.854592,54.90427],[20.854984,54.903626],[20.856222,54.904563],[20.856535,54.903907],[20.858061,54.904019],[20.860453,54.902835],[20.861164,54.90315],[20.863733,54.902392],[20.863941,54.902981],[20.864971,54.902842],[20.869013,54.900451],[20.869085,54.899806],[20.871243,54.900533],[20.873101,54.899772],[20.873902,54.899942],[20.873408,54.900106],[20.873753,54.900413],[20.874874,54.899945],[20.875989,54.900728],[20.878115,54.900372],[20.878415,54.900916],[20.882031,54.901574],[20.88462,54.903148],[20.88762,54.90241],[20.888063,54.903269],[20.887665,54.904176],[20.888402,54.904551],[20.887534,54.904918],[20.89131,54.906887],[20.8945,54.90549],[20.8945,54.906],[20.89627,54.90626],[20.89762,54.9046],[20.900864,54.904779],[20.90286,54.902744],[20.9074,54.90128],[20.91362,54.90064],[20.914068,54.899841],[20.9157,54.899931],[20.916958,54.898522],[20.919648,54.899041],[20.920037,54.89995],[20.921943,54.900448],[20.923371,54.899125],[20.926369,54.900037],[20.92785,54.89898],[20.92962,54.89873],[20.93673,54.90001],[20.93851,54.89899],[20.94251,54.89899],[20.945846,54.896997],[20.94784,54.89682],[20.951388,54.898083],[20.96073,54.89695],[20.967097,54.894589],[20.970852,54.894822],[20.97051,54.89349],[20.97361,54.89286],[20.97496,54.89337],[20.97762,54.89273],[20.977614,54.893404],[20.986341,54.894487],[20.98789,54.893545],[20.992536,54.892617],[20.995526,54.892879],[20.99562,54.89145],[20.99673,54.89081],[21.003685,54.891358],[21.008351,54.892917],[21.01317,54.89504],[21.017511,54.899229],[21.01895,54.89977],[21.02184,54.89836],[21.025769,54.893575],[21.02872,54.89234],[21.030083,54.892049],[21.03406,54.89311],[21.04072,54.89336],[21.04561,54.89451],[21.047621,54.895824],[21.047709,54.897826],[21.049087,54.897613],[21.04962,54.89861],[21.05273,54.89912],[21.058142,54.901646],[21.06241,54.900531],[21.063816,54.89811],[21.06716,54.89527],[21.071005,54.893313],[21.07464,54.893733],[21.075909,54.892411],[21.080508,54.891884],[21.08071,54.89322],[21.082168,54.893264],[21.084185,54.890831],[21.0856,54.89065],[21.087259,54.891276],[21.08827,54.89308],[21.093585,54.892668],[21.091449,54.89356],[21.09044,54.894831],[21.091146,54.897179],[21.095173,54.902895],[21.099404,54.904862],[21.100907,54.906309],[21.10652,54.90689],[21.11718,54.90586],[21.125172,54.906524],[21.13098,54.9088],[21.13498,54.9093],[21.13632,54.91058],[21.13943,54.91071],[21.14744,54.91377],[21.157224,54.916009],[21.17457,54.91655],[21.179012,54.915877],[21.19148,54.91832],[21.198156,54.917582],[21.207517,54.919257],[21.21284,54.92187],[21.2144,54.92302],[21.21463,54.92404],[21.21774,54.9248],[21.219723,54.928215],[21.224518,54.929542],[21.22422,54.93017],[21.22668,54.93273],[21.22935,54.93298],[21.22981,54.93477],[21.233057,54.935775],[21.23339,54.93694],[21.23605,54.93784],[21.23718,54.9386],[21.23785,54.94026],[21.23918,54.94038],[21.24187,54.94397],[21.24276,54.94397],[21.24568,54.94884],[21.24749,54.95267],[21.24841,54.95779],[21.248,54.96317],[21.24756,54.96419],[21.246,54.96445],[21.24602,54.96752],[21.24513,54.96753],[21.24492,54.96958],[21.24381,54.96983],[21.24382,54.97188],[21.24249,54.97189],[21.24272,54.97393],[21.24116,54.97419],[21.24184,54.97547],[21.2414,54.97675],[21.23985,54.97701],[21.23985,54.97753],[21.24074,54.97751],[21.2403,54.97881],[21.23852,54.97881],[21.2383,54.97983],[21.23097,54.98279],[21.23098,54.98343],[21.22919,54.98331],[21.229314,54.984516],[21.22876,54.98485],[21.22631,54.98472],[21.22653,54.98549],[21.22743,54.98549],[21.22899,54.98728],[21.229,54.98907],[21.22834,54.98984],[21.22968,54.98958],[21.22857,54.99163],[21.22636,54.9942],[21.22526,54.99727],[21.21949,55.00087],[21.21905,55.00215],[21.21771,55.00164],[21.21772,55.00215],[21.21594,55.00242],[21.21594,55.00293],[21.21461,55.00306],[21.2126,55.00447],[21.2133,55.00781],[21.21463,55.00843],[21.22042,55.00894],[21.23023,55.00866],[21.24184,55.01222],[21.25611,55.01463],[21.25657,55.01565],[21.25835,55.01642],[21.26195,55.02077],[21.26329,55.02102],[21.26329,55.02153],[21.27133,55.0242],[21.27891,55.02457],[21.27891,55.02405],[21.280935,55.024525],[21.27358,55.02522],[21.2691,55.02433],[21.2691,55.02381],[21.26128,55.02102],[21.26106,55.02025],[21.26016,55.02025],[21.26016,55.01923],[21.25926,55.01923],[21.25836,55.01744],[21.25747,55.01744],[21.25746,55.01667],[21.25657,55.01669],[21.25612,55.01565],[21.25522,55.01566],[21.25433,55.01476],[21.24006,55.01248],[21.23202,55.00968],[21.22622,55.00918],[21.22266,55.00996],[21.21419,55.00908],[21.21509,55.01163],[21.21776,55.01073],[21.21956,55.01087],[21.21688,55.0115],[21.21599,55.01266],[21.21911,55.01368],[21.2207,55.01726],[21.22048,55.01828],[21.22137,55.01828],[21.2216,55.02033],[21.22071,55.02213],[21.22074,55.02545],[21.21875,55.02904],[21.21564,55.03033],[21.21498,55.03264],[21.21524,55.03904],[21.21658,55.03904],[21.21415,55.04365],[21.21394,55.04647],[21.21305,55.04647],[21.21262,55.04878],[21.21172,55.04852],[21.2124,55.04929],[21.21085,55.0516],[21.21308,55.0521],[21.20974,55.05313],[21.2111,55.05672],[21.21066,55.05826],[21.21134,55.05953],[21.21044,55.05954],[21.21202,55.06261],[21.21136,55.06363],[21.20957,55.06364],[21.20979,55.06466],[21.20914,55.06594],[21.21003,55.06594],[21.20982,55.06799],[21.20804,55.06927],[21.20782,55.0703],[21.20916,55.07029],[21.20895,55.07311],[21.20739,55.07337],[21.20739,55.07388],[21.20873,55.07414],[21.20897,55.07695],[21.20875,55.07772],[21.20764,55.07798],[21.20809,55.07875],[21.20742,55.07952],[21.20832,55.07952],[21.20765,55.08003],[21.20766,55.08208],[21.20632,55.08259],[21.20588,55.08362],[21.20701,55.08592],[21.20589,55.08618],[21.20545,55.0872],[21.20524,55.08849],[21.20613,55.08848],[21.20503,55.0913],[21.20548,55.09309],[21.2046,55.09515],[21.20374,55.10104],[21.20262,55.10155],[21.2024,55.10232],[21.20242,55.10514],[21.20153,55.10566],[21.20153,55.10668],[21.20042,55.10693],[21.20042,55.10796],[21.20132,55.10796],[21.19843,55.11103],[21.19866,55.1118],[21.19776,55.1118],[21.19599,55.11411],[21.19688,55.11437],[21.19576,55.11462],[21.19644,55.1159],[21.19733,55.1159],[21.19667,55.11744],[21.1969,55.11923],[21.1978,55.12],[21.19691,55.12],[21.19761,55.1259],[21.19583,55.12794],[21.19471,55.1282],[21.19184,55.13486],[21.19185,55.13769],[21.19119,55.13947],[21.1903,55.13948],[21.19142,55.14075],[21.19031,55.14152],[21.18898,55.14486],[21.191,55.14562],[21.18989,55.14742],[21.19078,55.14741],[21.18967,55.14895],[21.18946,55.15049],[21.19035,55.15049],[21.18924,55.15126],[21.18924,55.15331],[21.18814,55.1551],[21.18724,55.1551],[21.18747,55.15715],[21.18636,55.15895],[21.18771,55.15895],[21.18547,55.15933],[21.18436,55.16023],[21.18393,55.16356],[21.1826,55.16689],[21.18305,55.16843],[21.18084,55.17304],[21.18088,55.18175],[21.17999,55.1838],[21.1791,55.18431],[21.17867,55.18969],[21.17914,55.19481],[21.1787,55.19558],[21.17915,55.19712],[21.18208,55.19943],[21.18835,55.20094],[21.18971,55.20273],[21.19195,55.20324],[21.1915,55.20376],[21.19374,55.20439],[21.19912,55.20426],[21.19957,55.20477],[21.19956,55.20426],[21.20092,55.20489],[21.20628,55.20501],[21.20696,55.20552],[21.20673,55.20629],[21.20943,55.2068],[21.21033,55.20757],[21.20943,55.20757],[21.20943,55.20808],[21.21212,55.20808],[21.21212,55.20859],[21.21392,55.20858],[21.21392,55.2091],[21.22153,55.20844],[21.22511,55.20882],[21.22511,55.20831],[21.22891,55.20676],[21.2298,55.20548],[21.22957,55.20471],[21.2309,55.20471],[21.23202,55.20215],[21.23201,55.20087],[21.22998,55.19806],[21.22706,55.19729],[21.22638,55.19473],[21.2275,55.19524],[21.22773,55.19601],[21.23221,55.19677],[21.23265,55.19754],[21.23759,55.19791],[21.24072,55.19803],[21.24072,55.19727],[21.24161,55.19726],[21.24161,55.19675],[21.2443,55.19675],[21.2443,55.19828],[21.24744,55.19828],[21.24744,55.19777],[21.25056,55.19699],[21.25056,55.19648],[21.25191,55.19648],[21.25124,55.19776],[21.25148,55.19904],[21.25461,55.19954],[21.25461,55.19877],[21.2564,55.19851],[21.26019,55.19595],[21.26085,55.19466],[21.26352,55.19388],[21.26397,55.19312],[21.271009,55.192008],[21.27919,55.19232],[21.28096,55.1895],[21.28766,55.18718],[21.28677,55.18806],[21.28543,55.18822],[21.28543,55.18897],[21.2823,55.18949],[21.28098,55.1918],[21.28008,55.1918],[21.27964,55.19283],[21.26621,55.19312],[21.26622,55.19363],[21.26264,55.19466],[21.2622,55.19569],[21.2613,55.19569],[21.26064,55.19671],[21.25863,55.19749],[21.25955,55.20056],[21.26089,55.20055],[21.26089,55.20131],[21.26224,55.20131],[21.26268,55.20055],[21.26581,55.20067],[21.26895,55.20105],[21.26896,55.20156],[21.2703,55.20194],[21.27388,55.20181],[21.27434,55.20283],[21.27344,55.20283],[21.27345,55.20334],[21.27614,55.20436],[21.27659,55.20513],[21.2757,55.2054],[21.27659,55.2054],[21.2766,55.20615],[21.27795,55.20615],[21.2784,55.20769],[21.27974,55.20744],[21.27975,55.2082],[21.28199,55.20896],[21.28133,55.2105],[21.28159,55.21511],[21.28248,55.2151],[21.28204,55.21613],[21.28294,55.21613],[21.2825,55.21715],[21.2834,55.21715],[21.28386,55.21997],[21.28476,55.22022],[21.28521,55.21971],[21.28432,55.22099],[21.28589,55.2215],[21.28567,55.22227],[21.28657,55.22227],[21.28657,55.22303],[21.28747,55.22278],[21.28837,55.22405],[21.28927,55.22405],[21.28861,55.22585],[21.28907,55.22713],[21.2884,55.2279],[21.28929,55.22789],[21.28841,55.22969],[21.28752,55.22969],[21.28708,55.23123],[21.2882,55.23148],[21.28867,55.2343],[21.28556,55.23789],[21.284995,55.239591],[21.282786,55.241084],[21.280445,55.241358],[21.279408,55.240926],[21.279493,55.240141],[21.27593,55.23945],[21.2708,55.24305],[21.271206,55.244089],[21.273553,55.245002],[21.273547,55.245996],[21.382981,55.285639],[21.494098,55.194878],[21.650673,55.180273],[21.670876,55.167755],[21.687712,55.161495],[21.869541,55.093686],[22.024432,55.076994],[22.081674,55.029006],[22.192792,55.057173],[22.465535,55.047784],[22.588438,55.070735],[22.633895,54.984147],[22.83256,54.901733],[22.87465,54.818275],[22.849396,54.776546],[22.753431,54.729601],[22.746696,54.639884],[22.696188,54.588766],[22.702923,54.474011],[22.792153,54.36343],[21.687712,54.326917],[21.559759,54.322744],[20.813924,54.370732],[20.313895,54.402029],[19.803764,54.442715],[19.80467,54.44346],[19.80905,54.45222],[19.814379,54.458811],[19.81932,54.46141],[19.831401,54.469492],[19.84408,54.47215],[19.85062,54.47426],[19.85367,54.47544],[19.85538,54.477],[19.86366,54.48002],[19.867139,54.48266],[19.87411,54.48396],[19.88071,54.48391],[19.88069,54.48441],[19.88157,54.48442],[19.88203,54.48378],[19.88511,54.48381],[19.89037,54.4845],[19.89035,54.48501],[19.89255,54.48503],[19.89301,54.48439],[19.90091,54.48498],[19.9031,54.48564],[19.90393,54.48718],[19.90568,54.48758],[19.90921,54.48723],[19.9092,54.48774],[19.91182,54.48841],[19.91622,54.48844],[19.91904,54.48988],[19.91923,54.49091],[19.92011,54.49091],[19.92013,54.49015],[19.92409,54.49044],[19.92407,54.49095],[19.926311,54.491973],[19.923977,54.493947],[19.926081,54.495349],[19.924398,54.493736],[19.928044,54.494801],[19.928592,54.494252],[19.927874,54.493979],[19.928888,54.49298],[19.930025,54.493353],[19.928204,54.49512],[19.931156,54.494728],[19.935883,54.495491],[19.93994,54.49826],[19.94056,54.4998],[19.94407,54.5006],[19.94382,54.50163],[19.94489,54.50266],[19.94665,54.50293],[19.94484,54.50471],[19.94877,54.50577],[19.94918,54.50705],[19.94742,54.50704],[19.947454,54.507781],[19.94937,54.50833],[19.952282,54.51093],[19.95277,54.51297],[19.95364,54.51349],[19.95998,54.52379],[19.96512,54.538778],[19.966211,54.552538],[19.967656,54.553437],[19.970243,54.553773],[19.973098,54.555811],[19.97814,54.566172],[19.980668,54.569849],[19.985251,54.573523],[19.993316,54.576855],[19.997746,54.577561],[20.002325,54.576754],[20.009425,54.577032],[20.016414,54.576331],[20.02106,54.57515],[20.031428,54.570903],[20.036193,54.567747],[20.04334,54.56521],[20.04469,54.56394],[20.04601,54.56395],[20.04942,54.55963],[20.04996,54.55527],[20.05113,54.55246],[20.05246,54.55222],[20.05559,54.54994],[20.06003,54.54843],[20.06046,54.54921],[20.06749,54.54952],[20.06748,54.55028],[20.07057,54.55031],[20.07098,54.55134],[20.07231,54.55109],[20.07272,54.55264],[20.08414,54.55437],[20.09162,54.55457],[20.0929,54.55663],[20.09858,54.55872],[20.09901,54.55949],[20.1025,54.5608],[20.10293,54.56157],[20.10425,54.56158],[20.10467,54.56235],[20.10818,54.56314],[20.10904,54.56417],[20.10992,54.56418],[20.111298,54.566716],[20.12257,54.57042],[20.12122,54.57143],[20.12475,54.57159],[20.12869,54.57277],[20.12868,54.57354],[20.13043,54.57381],[20.13345,54.57665],[20.13566,54.57692],[20.13651,54.5782],[20.13871,54.57848],[20.13912,54.58002],[20.14044,54.58003],[20.14043,54.58079],[20.142154,54.58131],[20.14325,54.58286],[20.14366,54.58491],[20.14772,54.59058],[20.15037,54.5906],[20.15055,54.59239],[20.15163,54.59342],[20.15819,54.59603],[20.15949,54.59732],[20.18933,54.60521],[20.18978,54.60495],[20.1889,54.60444],[20.19857,54.60655],[20.19902,54.60604],[20.19945,54.60681],[20.20297,54.60708],[20.20164,54.60734],[20.20207,54.60785],[20.20998,54.60957],[20.21834,54.61091],[20.23379,54.61152],[20.23641,54.61205],[20.243359,54.615081],[20.245898,54.61283],[20.241847,54.611987],[20.246353,54.612357],[20.24586,54.61403],[20.242806,54.616636],[20.24914,54.6161],[20.24913,54.61661],[20.25132,54.61739],[20.25133,54.61688],[20.25221,54.61688],[20.25175,54.6179],[20.25836,54.6186],[20.26011,54.61924],[20.2601,54.61975],[20.26319,54.62002],[20.263516,54.620917],[20.273361,54.625443],[20.27629,54.62804],[20.28417,54.63156],[20.287242,54.631966],[20.276732,54.683164],[20.278665,54.687248],[20.277049,54.687214],[20.275555,54.688125],[20.274798,54.690781],[20.273785,54.691199],[20.274041,54.692226],[20.273447,54.691328],[20.267242,54.689449],[20.266559,54.687691],[20.264897,54.687296],[20.257409,54.68809],[20.253869,54.687282],[20.252588,54.686346],[20.249421,54.686364],[20.24833,54.687895],[20.248934,54.688177],[20.248551,54.688953],[20.245485,54.691189],[20.245762,54.692058],[20.244335,54.691466],[20.244684,54.692607],[20.244048,54.693169],[20.240027,54.691611],[20.238668,54.692208],[20.233538,54.690462],[20.232727,54.690985],[20.22477,54.6906],[20.222677,54.68954],[20.22194,54.68841],[20.21968,54.687776],[20.195943,54.692065],[20.196319,54.692753],[20.19487,54.692966],[20.194115,54.691036],[20.192084,54.691571],[20.178663,54.691779],[20.173939,54.694689],[20.176564,54.690201],[20.178296,54.690217],[20.17619,54.688027],[20.170804,54.68666],[20.167389,54.687456],[20.16528,54.686852],[20.16462,54.686255],[20.165293,54.685781],[20.163983,54.684548],[20.160243,54.682866],[20.158235,54.680959],[20.151749,54.68021],[20.147403,54.6774],[20.146657,54.675954],[20.145919,54.676289],[20.144607,54.675542],[20.145273,54.675165],[20.132336,54.667328],[20.131037,54.665928],[20.129074,54.666932],[20.128436,54.666563],[20.129964,54.665532],[20.126377,54.662512],[20.121118,54.662212],[20.120588,54.665545],[20.11879,54.665177],[20.118394,54.657743],[20.117793,54.657372],[20.103624,54.653391],[20.101694,54.653879],[20.096423,54.653403],[20.090869,54.652839],[20.086747,54.651686],[20.084298,54.652751],[20.082361,54.652038],[20.081231,54.65222],[20.087798,54.657179],[20.083096,54.658336],[20.074179,54.662021],[20.064535,54.669089],[20.062043,54.672689],[20.059859,54.680422],[20.060084,54.684312],[20.059449,54.685589],[20.060837,54.690112],[20.058816,54.689867],[20.062675,54.694296],[20.061836,54.696901],[20.060234,54.697387],[20.061616,54.698029],[20.061177,54.700634],[20.060111,54.700935],[20.060597,54.701263],[20.060082,54.701367],[20.05883,54.70595],[20.05771,54.70645],[20.05786,54.70953],[20.05696,54.71004],[20.05649,54.71157],[20.05537,54.71182],[20.05534,54.71335],[20.05445,54.71335],[20.05194,54.71691],[20.049067,54.717764],[20.048736,54.718832],[20.047683,54.71927],[20.048501,54.720251],[20.04713,54.720257],[20.047453,54.720847],[20.04607,54.72173],[20.04628,54.72225],[20.04496,54.72198],[20.04494,54.723],[20.043431,54.723757],[20.04092,54.72425],[20.04006,54.72348],[20.03978,54.724277],[20.03737,54.72486],[20.02184,54.72653],[20.014046,54.726685],[20.01035,54.72606],[20.01033,54.72657],[20.009,54.72668],[20.00752,54.726001],[20.006831,54.725265],[20.007155,54.724781],[20.006718,54.725281],[20.007495,54.726076],[20.006783,54.726367],[20.006506,54.723834],[20.006256,54.725044],[20.004081,54.72611],[19.99597,54.727032],[19.994472,54.726516],[19.993156,54.726954],[19.992181,54.726231],[19.98644,54.7265],[19.98216,54.725235],[19.98071,54.72568],[19.97542,54.72461],[19.974671,54.723235],[19.972312,54.723163],[19.973046,54.722393],[19.969244,54.720095],[19.96806,54.71828],[19.96717,54.71827],[19.96719,54.7175],[19.96631,54.71749],[19.96398,54.71337],[19.958652,54.708472],[19.95539,54.707455],[19.954875,54.706662],[19.950412,54.705472],[19.946764,54.703066],[19.944962,54.698851],[19.946464,54.69585],[19.946464,54.693072],[19.948266,54.690319],[19.94615,54.68428],[19.94403,54.68118],[19.94451,54.67965],[19.94205,54.67195],[19.9421,54.67015],[19.941515,54.669605],[19.94192,54.66849],[19.94047,54.66502],[19.939263,54.664648],[19.940065,54.664243],[19.939487,54.663434],[19.94083,54.65977],[19.94019,54.65861],[19.94073,54.65503],[19.94255,54.65274],[19.94305,54.65069],[19.94486,54.64892],[19.94465,54.6484],[19.948219,54.64723],[19.95348,54.64822],[19.95395,54.64746],[19.9613,54.64496],[19.96312,54.64293],[19.963844,54.639673],[19.954446,54.640219],[19.952257,54.638183],[19.95215,54.637413],[19.951935,54.638841],[19.949489,54.638717],[19.949682,54.637723],[19.951506,54.637363],[19.945765,54.636912],[19.946036,54.635548],[19.925699,54.633937],[19.9245,54.634497],[19.922951,54.634052],[19.922946,54.634467],[19.919233,54.633592],[19.920686,54.635608],[19.923486,54.636688],[19.922169,54.637233],[19.911087,54.634416],[19.908708,54.63485],[19.923119,54.639349],[19.922058,54.64062],[19.91577,54.638968],[19.915017,54.63976],[19.920975,54.641798],[19.919896,54.643012],[19.912667,54.640838],[19.911372,54.642593],[19.909865,54.64223],[19.909383,54.639725],[19.907464,54.636125],[19.903821,54.636126],[19.902574,54.634712],[19.903007,54.635844],[19.900752,54.635593],[19.902938,54.63784],[19.9025,54.641185],[19.901921,54.641697],[19.903302,54.642368],[19.903411,54.644308],[19.910677,54.64483],[19.910717,54.646048],[19.914198,54.645349],[19.916885,54.645383],[19.916732,54.645912],[19.914884,54.64588],[19.914838,54.646727],[19.911083,54.64669],[19.911068,54.647753],[19.913506,54.648033],[19.909231,54.64915],[19.907592,54.648994],[19.899715,54.644625],[19.896424,54.640795],[19.891149,54.641906],[19.895747,54.640504],[19.894562,54.638094],[19.891345,54.638539],[19.890462,54.63926],[19.889559,54.638538],[19.888524,54.639814],[19.884268,54.641317],[19.881197,54.643624],[19.871409,54.648426],[19.868684,54.649196],[19.87141,54.648685],[19.874441,54.647185],[19.880546,54.650065],[19.896124,54.664836],[19.919985,54.691112],[19.931486,54.706587],[19.94078,54.72086],[19.94965,54.73733],[19.95235,54.74427],[19.953,54.74453],[19.95588,54.75326],[19.95755,54.756185],[19.96045,54.76483],[19.96362,54.778016],[19.96454,54.787387],[19.963713,54.795091],[19.962134,54.798865],[19.959271,54.810616],[19.956378,54.815777],[19.95237,54.82034],[19.948137,54.83562],[19.942449,54.844244],[19.94148,54.84688],[19.93843,54.850626],[19.936419,54.855572],[19.934292,54.857103],[19.932831,54.860827],[19.932086,54.865813],[19.932243,54.871445],[19.930429,54.883064],[19.932048,54.892824],[19.931919,54.900743],[19.931436,54.901593],[19.932341,54.90585],[19.934947,54.911182],[19.940337,54.919679],[19.944599,54.924062],[19.946006,54.927595],[19.953249,54.932126],[19.960755,54.938516],[19.963983,54.942825],[19.966487,54.947901],[19.974885,54.955066],[19.97661,54.957712],[19.977255,54.960459],[19.979843,54.961213],[19.992453,54.960766],[19.995898,54.959312],[19.997612,54.957188],[20.004382,54.95357],[20.012067,54.952099],[20.016007,54.949004],[20.021217,54.947743],[20.03674,54.946391],[20.07065,54.948357],[20.081781,54.947248],[20.092789,54.947949],[20.122313,54.943938],[20.128561,54.944071],[20.158027,54.947113],[20.181128,54.952269],[20.194284,54.956371],[20.198818,54.956621],[20.216016,54.960327],[20.212547,54.959129],[20.213561,54.958939],[20.208443,54.958681],[20.212399,54.954758],[20.216202,54.955335],[20.214122,54.958349],[20.216259,54.95555],[20.217051,54.955309],[20.220338,54.954771],[20.229175,54.955105],[20.247804,54.95743],[20.264392,54.962611],[20.270805,54.963172],[20.27264,54.960401],[20.27534,54.959473],[20.281487,54.954458],[20.288079,54.951136],[20.289702,54.949023],[20.294671,54.946209],[20.29642,54.94448],[20.299221,54.943416],[20.30893,54.94161],[20.31871,54.94166],[20.325002,54.940462],[20.33432,54.9397],[20.34369,54.9377],[20.35393,54.93724],[20.371791,54.937749],[20.398267,54.942041],[20.446687,54.952986],[20.474169,54.962296],[20.49989,54.96931],[20.51247,54.97448],[20.54931,54.98768],[20.5655,54.9953],[20.57216,54.99737],[20.590594,55.005713],[20.609483,55.015867],[20.628384,55.02816],[20.63999,55.03409],[20.65152,55.0418],[20.68016,55.05776],[20.685982,55.062451],[20.709454,55.07798],[20.71922,55.08603],[20.72522,55.08989],[20.72877,55.09348],[20.73189,55.09528],[20.73543,55.09913],[20.73633,55.09913],[20.73765,55.10093],[20.73855,55.10093],[20.74099,55.10298],[20.74121,55.10375],[20.74211,55.10375],[20.74476,55.10709],[20.7461,55.10735],[20.7512,55.11248],[20.75275,55.11504],[20.75365,55.11504],[20.75609,55.1171],[20.76653,55.12711],[20.76876,55.12788],[20.7712,55.13096],[20.77365,55.13327],[20.77454,55.13327],[20.77677,55.13583],[20.77811,55.13609],[20.78745,55.1443],[20.78879,55.14456],[20.79191,55.1479],[20.79503,55.14918],[20.79524,55.14995],[20.7997,55.15278],[20.80215,55.15534],[20.80349,55.1556],[20.810016,55.161367],[20.8153,55.16434],[20.823396,55.17023],[20.83693,55.181],[20.84051,55.18255],[20.84095,55.18408],[20.84185,55.18408],[20.84206,55.18485],[20.8443,55.18614],[20.84853,55.19049],[20.85255,55.19228],[20.85255,55.19332],[20.85345,55.19332],[20.85478,55.19511],[20.85567,55.19511],[20.85567,55.19588],[20.85702,55.19614],[20.85701,55.19691],[20.85791,55.19691],[20.85835,55.19793],[20.85925,55.19793],[20.85925,55.1987],[20.86014,55.1987],[20.86326,55.20229],[20.86461,55.20255],[20.86594,55.20434],[20.86684,55.20435],[20.86773,55.2064],[20.87131,55.20819],[20.8713,55.20896],[20.8722,55.20896],[20.87711,55.2146],[20.87979,55.21563],[20.88024,55.21665],[20.88113,55.21665],[20.884654,55.220282],[20.92944,55.25639],[20.940568,55.267107],[20.948176,55.275475],[20.95703,55.281466]]]]},
  __layer: 'prov',
  __kind: 'KONIGSBERG',
};
KONIGSBERG_OSTPREUSSEN_FEATURE.__resolve = (s: number): ResolvedTerritory => {
  return resolveGermanyProvince(KONIGSBERG_OSTPREUSSEN_FEATURE, s);
};

// ----------------------------------------------------------------------------
// ----------------------------------------------------------------------------
// 10. BOSNIA ED ERZEGOVINA (Regno di Jugoslavia 1918-1941) — Alta Risoluzione ba.json
// Sarajevo, Banja Luka, Mostar, Tuzla, Zenica, Bihać, Brčko
// Suddivisa nelle 3 entità storiche: Federacija BiH, Republika Srpska e Distretto di Brčko
// ----------------------------------------------------------------------------
export {
  BOSNIA_FEDERATION_FEATURE,
  BOSNIA_SRPSKA_FEATURE,
  BOSNIA_BRCKO_FEATURE,
  BOSNIA_REGIONAL_FEATURES,
  BOSNIA_HERZEGOVINA_FEATURE,
};

// ----------------------------------------------------------------------------
// 11. LITORALE LITUANO — PALANGA E KRETINGA (Nord Klaipėdos apskritis)
// ----------------------------------------------------------------------------
export const LITHUANIA_PALANGA_FEATURE: any = {
  type: 'Feature',
  id: 'LT_HIST_PALANGA',
  properties: {
    NAME: 'Palanga and Kretinga',
    NUTS_NAME: 'Litorale Lituano (Palanga / Kretinga)',
    NAME_ENGL: 'Lithuanian Coast (Palanga)',
    CNTR_NAME: 'Lituania',
    CNTR_ID: 'LT',
    CNTR_CODE: 'LIT',
    ADMIN: 'Klaipėdos apskritis (Nord)',
    SOVEREIGNT: 'Lithuania',
    CAPITAL: 'Palanga / Kretinga',
    HISTORICAL_NOTE: 'Costa baltica storicamente lituana (Palanga, Kretinga, Skuodas). Accesso marittimo sovrano della Repubblica di Lituania.',
  },
  geometry: {"type":"Polygon","coordinates":[[[21.064780435544357,56.06909921001416],[21.201151988796532,56.084747555325265],[21.244925573791043,56.161946058860124],[21.52440307798684,56.30278116666018],[21.687712222004855,56.31217017384685],[21.97897492216071,56.385195785298734],[21.940252135434783,56.32886174217872],[21.970556925046374,56.30799728176389],[22.00254531408084,56.203674979689765],[21.918365342937527,56.12960614521714],[21.751689000073775,56.10143912365713],[21.687712222004855,56.052407641682294],[21.59511425374722,55.99294392950004],[21.598481452592956,55.877146174197776],[21.52440307798684,55.81455279295329],[21.687712222004855,55.75508908077104],[21.750005400650913,55.74674329660512],[21.805564181605497,55.629902318282106],[21.8796425562116,55.59651918161839],[21.834185371794213,55.557919929850954],[21.83250177237135,55.504715555793155],[21.8796425562116,55.43168994434127],[21.989076518697907,55.42334416017535],[22.012646910618038,55.37952879330422],[21.971532903531333,55.35],[21.75,55.35],[21.65,55.5],[21.55,55.58],[21.43,55.7],[21.3,55.78],[21.2,55.81],[21.08229059554893,55.818407814603646],[21.064780435544357,56.06909921001416]]]},
  __layer: 'prov',
  __kind: 'PALANGA',
};
LITHUANIA_PALANGA_FEATURE.__resolve = (s: number): ResolvedTerritory => {
  if (s >= 16) {
    return makeResult(
      'SOV',
      'Palanga ir Kretinga (Liberata dal 1° Fronte Baltico — Ottobre 1944)',
      "SSSR — Il 10 ottobre 1944 le truppe corazzate del 1° Fronte Baltico del generale Ivan Bagramjan raggiungono la costa baltica a Palanga nel corso dell'Operazione di Memel, tagliando le vie di ritirata al Gruppo d'Armate Nord tedesco nella Sacca di Curlandia e reintegrando definitivamente il litorale settentrionale nella RSS Lituana.",
      'Comintern',
      'SSSR — Lietuvos TSR (Litovskaya SSR)'
    );
  }
  if (s >= 9) {
    return makeResult(
      'GER',
      'Generalbezirk Litauen — Palanga ir Kretinga (Reichskommissariat Ostland)',
      "Reichskommissariat Ostland (Generalbezirk Litauen) — Travolto nelle primissime ore dell'Operazione Barbarossa (22 giugno 1941) dall'assalto della 291ª Divisione di Fanteria della Wehrmacht partita dalla Prussia Orientale; il litorale di Palanga e Kretinga viene incorporato nel Reichskommissariat Ostland (Generalbezirk Litauen, Kauen) sotto il Generalkommissar Theodor Adrian von Renteln.",
      'Asse',
      'Reichskommissariat Ostland — Generalbezirk Litauen (Generalkommissar Theodor Adrian von Renteln, Kauen)'
    );
  }
  if (s < 6) {
    return makeResult(
      'LIT',
      'Palanga ir Kretinga',
      'Lietuvos Respublika — Costa baltica storicamente lituana (Palanga, Kretinga, Skuodas). Accesso marittimo sovrano della Repubblica di Lituania prima e dopo la perdita del Memelland.',
      'Neutrale',
      'Lietuvos Respublika — Klaipėdos apskritis (Nord)'
    );
  }
  return makeResult(
    'SOV',
    'Palanga (Litovskaya SSR)',
    'SSSR — Litorale settentrionale lituano occupato dalla Flotta sovietica del Baltico e dalle truppe confinarie del NKVD.',
    'Comintern',
    'SSSR — Lietuvos TSR (Litovskaya SSR)'
  );
};

// ----------------------------------------------------------------------------
// 12. MONTE ARARAT E DISTRETTO DI DOĞUBAYAZIT (Frontiera Turco-Iraniana e Caucaso)
// ----------------------------------------------------------------------------
export const TURKEY_MOUNT_ARARAT_FEATURE: any = {
  type: 'Feature',
  id: 'TUR_HIST_ARARAT',
  properties: {
    NAME: 'Mount Ararat and Doğubayazıt',
    NUTS_NAME: 'Monte Ararat e Doğubayazıt (Ağrı Dağı)',
    NAME_ENGL: 'Mount Ararat and Doğubayazıt',
    CNTR_NAME: 'Turchia',
    CNTR_ID: 'TR',
    CNTR_CODE: 'TUR',
    ADMIN: 'Provincia di Ağrı / Iğdır (Frontiera Orientale)',
    SOVEREIGNT: 'Republic of Turkey',
    CAPITAL: 'Doğubayazıt',
    HISTORICAL_NOTE:
      'Massiccio del Monte Ararat (Büyük Ağrı e Küçük Ağrı) e distretto confinario di Doğubayazıt — Territorio sovrano della Repubblica di Turchia. Il settore del Piccolo Ararat venne unificato alla Turchia a seguito dell\'accordo confinario turco-iraniano del 1932 (scambio territoriale di Kotur), sigillando la frontiera con l\'Iran e il Caucaso sovietico.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [
      [
        [44.40957003300715, 39.42656236012963],
        [44.502168001264785, 39.716578359895685],
        [44.60991836432823, 39.778128518119416],
        [44.68062954008861, 39.735356374269024],
        [44.736188321043194, 39.70197323760531],
        [44.749657116426114, 39.68945456135641],
        [44.40957003300715, 39.42656236012963],
      ],
    ],
  },
  __layer: 'prov',
  __kind: 'ARARAT',
};
TURKEY_MOUNT_ARARAT_FEATURE.__resolve = (_s: number): ResolvedTerritory => {
  return makeResult(
    'TUR',
    'Ağrı Dağı ve Doğubayazıt',
    'Settore strategico di confine della Repubblica di Turchia comprendente il massiccio vulcanico del Monte Ararat (Ağrı Dağı, 5.137 m) e il distretto frontaliero di Doğubayazıt verso Iran e Caucaso sovietico.',
    'Neutrale',
    'Türkiye Cumhuriyeti (Ağrı İli)'
  );
};

// ----------------------------------------------------------------------------
// 13. GUIANA FRANCESE / FRENCH GUIANA (Colonie de Guyane — Cayenne)
// ----------------------------------------------------------------------------
export const FRENCH_GUIANA_FEATURE: any = {
  type: 'Feature',
  id: 'FR_HIST_GUIANA',
  properties: {
    NAME: 'French Guiana',
    NUTS_ID: 'FRY30',
    NUTS_NAME: 'Guiana Francese (Cayenne)',
    NAME_ENGL: 'French Guiana',
    CNTR_NAME: 'Guiana Francese',
    CNTR_ID: 'GF',
    CNTR_CODE: 'FRA',
    ADMIN: 'Colonie de Guyane',
    SOVEREIGNT: 'France',
    CAPITAL: 'Cayenne',
    HISTORICAL_NOTE:
      'Colonie de Guyane (Cayenne) — Territorio coloniale della Repubblica Francese in Sud America. Confinante a ovest con la Guiana Olandese (Suriname) lungo il fiume Maroni e a sud ed est con gli Stati Uniti del Brasile lungo la catena montuosa dei Tumuc-Humac e il fiume Oyapock.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [
      [
        [-51.62341782132032, 4.215936265901369],
        [-51.616723027619145, 4.025991044954104],
        [-52.112790074738285, 3.285596452668948],
        [-52.30506607571485, 2.941168390229983],
        [-52.502839055451176, 2.495001874879641],
        [-52.71179672757032, 2.188624940828127],
        [-52.8463868764961, 2.092475019410891],
        [-53.09821030178907, 2.10368450732593],
        [-53.59794327298047, 2.278708539918703],
        [-53.994721379669926, 2.002992235139651],
        [-54.09599014798047, 2.034172855333132],
        [-54.388329472931645, 2.261286817506594],
        [-54.16830917874219, 2.694873414949221],
        [-53.97731110134961, 3.357142053560061],
        [-53.99023529568555, 3.554147563890261],
        [-54.224938359650395, 3.934184871629519],
        [-54.26356979885938, 4.232750497773928],
        [-54.323883977326176, 4.518472276643557],
        [-54.36608978787305, 4.689873300508303],
        [-54.30420013943555, 4.957256875947756],
        [-54.12839218655469, 5.295245252565188],
        [-53.83686157742383, 5.689471326783938],
        [-53.73890396633985, 5.647584997133059],
        [-53.27408310452344, 5.515142522767825],
        [-53.02668091336133, 5.426703058198733],
        [-52.66687866726758, 5.179635606721682],
        [-52.09794708767774, 4.691536985353274],
        [-51.85281845608594, 4.437868677095217],
        [-51.71012589016797, 4.228457056001467],
        [-51.62341782132032, 4.215936265901369],
      ],
    ],
  },
  __layer: 'prov',
  __kind: 'FRENCH_GUIANA',
};

FRENCH_GUIANA_FEATURE.__resolve = (step: number): ResolvedTerritory => {
  if (step >= 35) {
    return makeResult(
      'FRA',
      `Guyane française (Département d'Outre-Mer — Ve République${step >= 44 ? ' & Centre Spatial de Kourou' : ''})`,
      step >= 44
        ? "Guyana Francese (Département d'Outre-Mer 973 della Quinta Repubblica): con l'entrata in servizio del Centre Spatial Guyanais (CSG) di Kourou dal 1968 e capoluogo Cayenne, la regione opera come spazioporto europeo della Francia."
        : "Guyana Francese (Département d'Outre-Mer 973 della Quinta Repubblica Francese, capoluogo Cayenne).",
      'Alleati',
      `Cinquième République — Département d'Outre-Mer de la Guyane française (Cayenne${step >= 44 ? ' / Kourou' : ''})`
    );
  }
  if (step >= 19) {
    return makeResult(
      'FRA',
      "Guyane française (Département d'Outre-Mer — Quatrième République, Loi 1946)",
      "Con la Loi de départementalisation del 19 marzo 1946, la Guyana Francese diviene ufficialmente Département d'Outre-Mer (DOM 973) della Quarta Repubblica Francese.",
      'Alleati',
      "Quatrième République (Union Française) — Département d'Outre-Mer de la Guyane française (Cayenne)"
    );
  }
  if (step >= 12) {
    return makeResult(
      'FRA',
      'Guyane française (Ralliement CFLN — Comité de Salut Public de Cayenne, Marzo 1943)',
      'Nel marzo 1943 la popolazione e i notabili di Cayenne guidati dal Comité de Salut Public rovesciano il governatore pétainista René Veber e proclamano il ralliement al generale Giraud e de Gaulle (CFLN), chiudendo la pagina della repressione nei bagni penali.',
      'Alleati',
      'Comité Français de Libération Nationale (CFLN) — Colonie de la Guyane française'
    );
  }
  return step < 6
    ? makeResult(
        'F_COL',
        'Guyane française (Cayenne)',
        'Colonie de Guyane (Troisième République)',
        'Alleati',
        'Colonie de Guyane — Chef-lieu Cayenne'
      )
    : makeResult(
        'VIC_COL',
        'Guyane française (Cayenne — Régime de Vichy)',
        'Colonie de Guyane (État français — Gouverneur René Veber)',
        'Fantoccio',
        'Colonie de Guyane — Gouverneur René Veber'
      );
};


// ----------------------------------------------------------------------------
// 6. LITORALE CROATO / HRVATSKO PRIMORJE (Sušak, Krk, Rab, Gorski Kotar)
// Trattati di Rapallo (1920) e Roma (1924) — Regno di Jugoslavia
// ----------------------------------------------------------------------------
export const CROATIAN_LITTORAL_FEATURE: any = {
  type: 'Feature',
  id: 'HR_HIST_PRIMORJE',
  properties: {
    NAME: 'Croatian Littoral',
    NUTS_NAME: 'Litorale Croato (Sušak / Krk / Rab / Gorski Kotar)',
    NAME_ENGL: 'Croatian Littoral (Sušak)',
    CNTR_NAME: 'Regno di Jugoslavia',
    CNTR_ID: 'HR031',
    CNTR_CODE: 'YUG',
    ADMIN: 'Hrvatsko Primorje',
    SOVEREIGNT: 'Kingdom of Yugoslavia',
    CAPITAL: 'Sušak (Rijeka est)',
    HISTORICAL_NOTE:
      'Regno di Jugoslavia — Comprensorio di Sušak, Castua (Kastav), Delnice, Čabar, Vinodol e le isole di Veglia (Krk) e Arbe (Rab). Assegnato alla Jugoslavia a seguito dei Trattati di Rapallo (1920) e Roma (1924). Dal 1939 integrato nella Banovina Hrvatska.',
  },
  geometry: {"type":"MultiPolygon","coordinates":[[[[14.867450959973873,44.706314068100895],[14.838829769785143,44.70109795299719],[14.788321787099157,44.74387009684757],[14.74286460268177,44.765777780283145],[14.700774617110106,44.757431996117205],[14.65531743269272,44.78872868673945],[14.683938622881449,44.79707447090537],[14.704141815955843,44.83776016871428],[14.746231801527493,44.85236529100466],[14.747915400950369,44.88679165068912],[14.773169392293362,44.86801363631578],[14.74286460268177,44.81480926225798],[14.832095372093683,44.75325910403424],[14.867450959973873,44.706314068100895]]],[[[14.751282599796092,44.92539090245654],[14.754649798641829,44.94416891682988],[14.840513369208004,44.9066128880832],[14.82031017613361,44.8836619816269],[14.751282599796092,44.92539090245654]]],[[[14.492008288674704,44.98068172255583],[14.515578680594835,45.00154618297066],[14.574504660395142,44.94729858589211],[14.54251627136069,44.94208247078841],[14.492008288674704,44.98068172255583]]],[[[14.594707853469536,45.01928097432325],[14.481906692137507,45.04118865775882],[14.453285501948777,45.0860472476507],[14.529047475977755,45.15072707493664],[14.544300246882269,45.2192483045304],[14.555,45.218],[14.631002523509183,45.167927749217476],[14.682255023458588,45.08500402462995],[14.783270988830559,44.970249492348415],[14.704141815955843,44.94938503193359],[14.594707853469536,45.01928097432325]]],[[[14.82031017613361,45.46891009626272],[14.896072150162588,45.480385549490876],[14.938162135734252,45.52107124729977],[15.15534646128399,45.42926762147455],[15.22605763704437,45.42718117543306],[15.19070204916418,45.35415556398118],[15.106522078020866,45.28947573669522],[15.017291308608954,45.314513089193014],[14.980252121305902,45.295735074819675],[14.98361932015164,45.160116082123324],[15.017291308608954,45.12256005337663],[15.003822513226034,45.08083113254699],[14.91290814439126,45.07248534838105],[14.880919755356793,45.03075642755141],[14.821993775556486,45.114214269210706],[14.633430640195463,45.19975855691149],[14.630153209686735,45.19511667777136],[14.565,45.24],[14.549190267981487,45.24121613323219],[14.555985066743624,45.27174094534263],[14.439797715530286,45.31388386593264],[14.4398,45.3139],[14.444,45.326],[14.442,45.34],[14.426,45.36],[14.385,45.358],[14.342,45.353],[14.333,45.373],[14.335,45.39],[14.395,45.415],[14.405,45.45],[14.385,45.5],[14.385,45.50010360199044],[14.475172294446047,45.53254670052793],[14.569453862126544,45.67338180832799],[14.700774617110106,45.533589923548675],[14.82031017613361,45.46891009626272]]]]},
  __layer: 'prov',
  __kind: 'CROATIAN_LITTORAL',
};
CROATIAN_LITTORAL_FEATURE.__resolve = (s: number): ResolvedTerritory => {
  const pw = resolveCroatianAdriaticPostwar(s, {
    minPostwarStep: 17,
    liberationTitle: 'Litorale Quarnarino e Gorski Kotar (Liberato dalla 4ª Armata — Aprile 1945)',
    liberationNote:
      "Nell'aprile 1945 la 4ª Armata della NOVJ (generale Petar Drapšin) risale la costa adriatica e libera Sušak, Senj e le isole di Veglia (Krk) e Arbe (Rab), ricongiungendosi alle forze che avanzano verso Fiume, l'Istria e Trieste.",
    liberationAdmin: 'Demokratska Federativna Jugoslavija — ZAVNOH',
    titleParigi: 'Sušak, Gorski Kotar & Isole del Quarnaro — RP di Croazia (FNRJ, 1947)',
    titleMid50s: 'Hrvatsko Primorje e Gorski Kotar (Sušak / Krk / Rab) — RP di Croazia (FNRJ, 1952–62)',
    titleSfrj: 'Hrvatsko Primorje e Gorski Kotar (Krk / Rab) — RS di Croazia, SFRJ (Costituzione 7 Apr 1963)',
    titleOsimo: 'Hrvatsko Primorje e Gorski Kotar — RS di Croazia, SFRJ (Trattato di Osimo 1975)',
    titleOsimoInForce: 'Hrvatsko Primorje e Gorski Kotar — RS di Croazia, SFRJ (Post-Osimo 1977–78)',
    noteParigi:
      'Settembre 1947: con l\'entrata in vigore del Trattato di Pace di Parigi e il ricongiungimento della vicina Fiume alla Jugoslavia, il distretto di Sušak (sulla sponda orientale dell\'Eneo/Rječina), il Gorski Kotar e le isole di Veglia (Krk) e Arbe (Rab) fanno parte della Repubblica Popolare di Croazia (FNRJ).',
    note1948:
      'Giugno 1948 (Rottura Tito–Stalin, 28 giugno 1948): unificata amministrativamente Sušak con Fiume nel comune di Rijeka, il Litorale Croato e il Gorski Kotar appartengono alla Jugoslavia socialista non allineata (FNRJ).',
    noteMid50s:
      '1952–1962: sviluppo portuale, forestale e turistico della fascia costiera di Crikvenica, Senj e delle isole di Krk e Rab nella Repubblica Popolare di Croazia (FNRJ).',
    noteSfrj:
      'Costituzione del 7 aprile 1963: il Litorale Croato (Hrvatsko Primorje), il Gorski Kotar, Veglia (Krk) e Arbe (Rab) fanno parte della Repubblica Socialista di Croazia nella Repubblica Socialista Federativa di Jugoslavia (SFRJ).',
    noteOsimo:
      '1975–1976: sotto la Costituzione SFRJ del 1974 e il Trattato italo-jugoslavo di Osimo (10 novembre 1975), il comprensorio quarnarino orientale consolida le infrastrutture industriali e il collegamento dell\'isola di Krk nella RS di Croazia.',
    noteOsimoInForce:
      '1977–1978 (Post-Ratifica di Osimo 1977): piena normalizzazione adriatica italo-jugoslava; il Litorale Croato e Gorski Kotar sono stabilmente parte della RS di Croazia (SFRJ).',
    adminLocation: 'Hrvatsko Primorje / Sušak',
  });
  if (pw) return pw;
  if (s >= 13) {
    return makeResult(
      'OZAK',
      'Litorale Croato e Isole del Quarnaro (Operationszone Adriatisches Küstenland)',
      'Settembre 1943: le isole di Veglia (Krk), Arbe (Rab) e la fascia costiera di Sušak vengono occupate dalla Wehrmacht e integrate nell\'Operationszone Adriatisches Küstenland (OZAK) con forte scontro antipartigiano.',
      'Asse',
      'Operationszone Adriatisches Küstenland (OZAK)'
    );
  }
  if (s >= 8) {
    return makeResult(
      'ITA',
      'Litorale Quarnarino e Gorski Kotar (Sušak / Veglia / Arbe — Provincia del Carnaro)',
      'Regno d\'Italia — Comprensorio di Sušak, Castua, Čabar, Delnice, Buccari (Bakar) e isole quarnarine di Veglia (Krk) e Arbe (Rab) occupato dalla 2ª Armata italiana (Gen. Vittorio Ambrosio) nell\'aprile 1941 e annesso al Regno d\'Italia (ampliamento della Provincia del Carnaro / Fiume e Intendenza Civile dei Territori Annessi del Fiumano e della Kupa).',
      'Asse',
      'Regno d\'Italia — Provincia del Carnaro (Fiume) e Intendenza Civile del Fiumano e della Kupa'
    );
  }
  return makeResult(
    'YUG',
    s >= 4
      ? 'Hrvatsko primorje i Gorski kotar (Banovina Hrvatska)'
      : 'Hrvatsko primorje i Gorski kotar (Savska banovina)',
    'Kraljevina Jugoslavija — Srez Sušak, Delnice, Čabar i Krk'
  );
};


// ----------------------------------------------------------------------------
// 4b. DALMAZIA SETTENTRIONALE / ENTROTERRA ZARATINO (Zadarska županija)
// Benkovac, Nin, Pag, Dugi Otok, Ugljan, Pašman — Regno di Jugoslavia
// ----------------------------------------------------------------------------
export const ZADAR_DALMATIA_FEATURE: any = {
  type: 'Feature',
  id: 'HR_HIST_ZADAR',
  properties: {
    NAME: 'Zadar and Northern Dalmatia',
    NUTS_NAME: 'Dalmazia Settentrionale (Benkovac / Nin / Pag / Dugi Otok)',
    NAME_ENGL: 'Northern Dalmatia (Benkovac)',
    CNTR_NAME: 'Regno di Jugoslavia',
    CNTR_ID: 'HR033',
    CNTR_CODE: 'YUG',
    ADMIN: 'Zadarsko Okružje',
    SOVEREIGNT: 'Kingdom of Yugoslavia',
    CAPITAL: 'Benkovac / Biograd',
    HISTORICAL_NOTE:
      'Regno di Jugoslavia — Entroterra zaratino (Ravni Kotari, Benkovac, Nona, Pago) e arcipelago dalmata (Isola Lunga, Ugliano, Pasmano). La città di Zara costituiva un enclave sovrana del Regno d\'Italia a seguito del Trattato di Rapallo (1920). Dal 1939 integrata nella Banovina Hrvatska.',
  },
  geometry: {"type":"MultiPolygon","coordinates":[[[[14.64353223673266,44.40169294604446],[14.668786228075653,44.42360062948002],[14.7209778101845,44.399606500002974],[14.697407418264383,44.371439478442966],[14.64353223673266,44.40169294604446]]],[[[14.761384196333289,44.36726658636],[14.761384196333289,44.41734129135557],[14.810208579596413,44.40064972302372],[14.796739784213493,44.38291493167111],[14.821993775556486,44.35161824104888],[14.795056184790617,44.33909956479998],[14.761384196333289,44.36726658636]]],[[[14.768118594024763,44.27337651449329],[14.800106983059216,44.28380874470071],[14.833778971516544,44.23895015480883],[14.801790582482091,44.220172140435494],[14.768118594024763,44.27337651449329]]],[[[14.843880568053741,44.229561147622164],[14.88428695420253,44.246252715954014],[14.921326141505581,44.208696687207336],[14.901122948431187,44.189918672834],[14.843880568053741,44.229561147622164]]],[[[14.896072150162588,44.527922931554144],[14.916275343236983,44.53835516176156],[15.114940075135202,44.431946413645946],[15.195752847432779,44.340142787820724],[15.116623674558063,44.33284022667554],[14.896072150162588,44.527922931554144]]],[[[14.958365328808647,44.083509924718385],[14.992037317265961,44.09602860096729],[15.057697694757742,44.01257075930799],[15.037494501683348,43.99692241399687],[14.958365328808647,44.083509924718385]]],[[[14.980252121305902,44.15549231314954],[15.042545299951946,44.1826161116888],[15.039178101106224,44.13045496065175],[15.022342106877552,44.12315239950655],[14.980252121305902,44.15549231314954]]],[[[15.012240510340355,44.32553766553035],[15.072850089563538,44.32032155042664],[15.089686083792209,44.302586759074046],[15.066115691872078,44.28172229865922],[15.02570930572329,44.29841386699108],[15.012240510340355,44.32553766553035]]],[[[15.042545299951946,44.08142347867691],[15.066115691872078,44.091855708884324],[15.113256475712326,44.06994802544875],[15.106522078020866,44.02926232763984],[15.042545299951946,44.08142347867691]]],[[[15.05601409533488,43.99066307587242],[15.069482890717815,44.00005208305909],[15.210905242238574,43.91868068744128],[15.222690438198633,43.879038212653114],[15.185651250895582,43.87382209754941],[15.121674472826662,43.91450779535832],[15.05601409533488,43.99066307587242]]],[[[15.06274849302634,44.133584629713965],[15.079584487255012,44.1471465289836],[15.150295663015392,44.10541760815396],[15.212588841661436,44.07933703263542],[15.236159233581567,44.02926232763984],[15.21932323935291,44.01987332045317],[15.143561265323918,44.07516414055246],[15.114940075135202,44.1064608311747],[15.06274849302634,44.133584629713965]]],[[[15.195752847432779,44.18470255773029],[15.214272441084312,44.255641723140684],[15.387683181639524,44.27963585261773],[15.29003441511329,44.363093694277026],[15.345593196067874,44.40273616906519],[15.599816708920663,44.29319775188738],[15.758075054670094,44.27441973751402],[15.818684633893277,44.31719188136442],[15.77996184716735,44.41003873021039],[15.90959900272805,44.48828045676598],[16.047654155403073,44.44550831291559],[16.131834126546387,44.45489732010226],[16.207596100575365,44.34327245688296],[16.209279699998227,44.23269081668438],[16.172240512695176,44.208696687207336],[16.08469334270614,44.13254140669322],[15.965157783682635,44.168010989398425],[15.919700599265248,44.149232975025086],[15.847305824081992,44.08768281680135],[15.811950236201803,43.95936638525018],[15.734504662749963,43.87277887452866],[15.559410322771875,43.87173565150792],[15.36747998856513,43.95310704712574],[15.280690706368835,44.07015324024766],[15.312,44.082],[15.348,44.115],[15.335,44.152],[15.275,44.178],[15.215,44.182],[15.200453353187307,44.178363338296826],[15.195752847432779,44.18470255773029]]]]},
  __layer: 'prov',
  __kind: 'ZADAR_DALMATIA',
};
ZADAR_DALMATIA_FEATURE.__resolve = (s: number): ResolvedTerritory => {
  const pw = resolveCroatianAdriaticPostwar(s, {
    minPostwarStep: 16,
    liberationTitle: "Dalmazia Settentrionale (Liberata dall'8° Corpo della NOVJ — 31 Ottobre 1944)",
    liberationNote:
      "Autunno 1944: con la campagna di Dalmazia dell'8° Corpo d'Armata della NOVJ (generale Drapšin), le formazioni partigiane liberano Dubrovnik, Spalato, Zara, Sebenico e l'entroterra di Benkovac e Knin, cacciando le forze dell'Asse.",
    liberationAdmin: 'Demokratska Federativna Jugoslavija — Dalmacija',
    titleParigi: 'Dalmazia Settentrionale (Benkovac / Nin / Pag) — RP di Croazia (FNRJ, 1947)',
    titleMid50s: 'Dalmazia Settentrionale (Benkovac / Pag / Zadar) — RP di Croazia (FNRJ, 1952–62)',
    titleSfrj: 'Dalmazia Settentrionale (Benkovac / Nin / Pag) — RS di Croazia, SFRJ (Costituzione 7 Apr 1963)',
    titleOsimo: 'Dalmazia Settentrionale (Benkovac / Nin / Pag) — RS di Croazia, SFRJ (Trattato di Osimo 1975)',
    titleOsimoInForce: 'Dalmazia Settentrionale (Benkovac / Nin / Pag) — RS di Croazia, SFRJ (Post-Osimo 1977–78)',
    noteParigi:
      'Settembre 1947: il comprensorio dalmata di Benkovac, Nin, Biograd e delle isole di Pag e Dugi Otok, riunificato con la contigua enclave di Zadar ceduta dal Trattato di Parigi, fa parte della Repubblica Popolare di Croazia (FNRJ).',
    note1948:
      'Giugno 1948 (Rottura Tito–Stalin, 28 giugno 1948): la Dalmazia settentrionale integra il retroterra dei Ravni Kotari e le isole nella Repubblica Popolare di Croazia (FNRJ non allineata a Mosca).',
    noteMid50s:
      '1952–1962: consolidamento amministrativo nella regione zaratina e ravnokotarska della Repubblica Popolare di Croazia (FNRJ).',
    noteSfrj:
      'Costituzione del 7 aprile 1963: la Dalmazia settentrionale (Benkovac, Nin, Biograd, Pag e arcipelago zaratino) è parte della Repubblica Socialista di Croazia nella SFRJ.',
    noteOsimo:
      '1975–1976: sotto la Costituzione SFRJ del 1974 e dopo il Trattato italo-jugoslavo di Osimo (10 novembre 1975), i distretti della Dalmazia settentrionale permangono nella RS di Croazia (SFRJ).',
    noteOsimoInForce:
      '1977–1978 (Post-Ratifica di Osimo 1977): piena stabilità adriatica italo-jugoslava; Benkovac, Nin e Pag sono stabilmente nella RS di Croazia (SFRJ).',
    adminLocation: 'Severna Dalmacija / Benkovac',
  });
  if (pw) return pw;
  if (s >= 13) {
    return makeResult(
      'CRO',
      'Dalmazia Settentrionale (Annessione allo Stato Indipendente di Croazia / Presidio Wehrmacht)',
      'Con l\'armistizio dell\'8 settembre 1943 (Operazione Achse), la Wehrmacht disarma la 2ª Armata italiana. Il Poglavnik Ante Pavelić dichiara nulli i Patti di Roma proclamando l\'annessione della Dalmazia allo Stato Indipendente di Croazia (NDH), con presidi congiunti ustaša e tedeschi.',
      'Asse',
      'Nezavisna Država Hrvatska (NDH) & Deutsche Wehrmacht'
    );
  }
  if (s >= 8) {
    return makeResult(
      'ITA',
      'Dalmazia Settentrionale (Bencovazzo / Nona / Zaravecchia — Governatorato della Dalmazia)',
      'Regno d\'Italia — Entroterra zaratino (Bencovazzo/Benkovac, Nona/Nin, Zaravecchia/Biograd, Obrovazzo, Chistagne) e arcipelago settentrionale dalmata (Isola Lunga/Dugi Otok, Ugliano, Pasmano) occupati dalle forze italiane nell\'aprile 1941 e annessi al Regno d\'Italia nel Governatorato della Dalmazia (Provincia di Zara ampliata, Governatore Giuseppe Bastianini).',
      'Asse',
      'Regno d\'Italia — Governatorato della Dalmazia (Provincia di Zara)'
    );
  }
  return makeResult(
    'YUG',
    s >= 4
      ? 'Severna Dalmacija (Banovina Hrvatska)'
      : 'Severna Dalmacija (Primorska banovina)',
    'Kraljevina Jugoslavija — Srez Benkovac, Ravni kotari'
  );
};

// ----------------------------------------------------------------------------
// 14. SERENISSIMA REPUBBLICA DI SAN MARINO
// Monte Titano, Città di San Marino, Borgo Maggiore, Serravalle
// Microstato sovrano neutrale (coordinate originali general_world_countries_geojson.txt con buffer di visualizzazione Mercatore)
// ----------------------------------------------------------------------------
export const SAN_MARINO_FEATURE: any = {
  type: 'Feature',
  id: 'SMR_HIST',
  properties: {
    NAME: 'San Marino',
    NUTS_NAME: 'Repubblica di San Marino',
    NAME_ENGL: 'San Marino',
    CNTR_NAME: 'San Marino',
    CNTR_ID: 'SMR',
    CNTR_CODE: 'SMR',
    ADMIN: 'Repubblica di San Marino',
    SOVEREIGNT: 'Republic of San Marino',
    CAPITAL: 'Città di San Marino',
    HISTORICAL_NOTE:
      'Antichissima repubblica sovrana incastonata tra Romagna e Marche. Rimase rigorosamente neutrale durante la Seconda Guerra Mondiale sotto la guida dei Capitani Reggenti, accogliendo oltre 100.000 rifugiati durante il passaggio del fronte (Linea Gotica, settembre 1944).',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [12.417813799703545, 43.8988594500472],
      [12.493575773732523, 43.91555101837905],
      [12.51041176796118, 43.94267481691833],
      [12.505360969692582, 43.986490183789456],
      [12.41107940201207, 43.95310704712574],
      [12.417813799703545, 43.8988594500472],
    ]],
  },
  __layer: 'prov',
  __kind: 'SAN_MARINO',
  __resolve: (s: number): ResolvedTerritory => resolveWithoutHook(SAN_MARINO_FEATURE, s),
};

// ----------------------------------------------------------------------------
// 15. STATO DELLA CITTÀ DEL VATICANO
// San Pietro, Musei Vaticani, Castel Sant'Angelo
// Stato sovrano papale neutrale (Patti Lateranensi 1929, enclave chirurgica sui colli vaticani)
// ----------------------------------------------------------------------------
export const VATICAN_CITY_FEATURE: any = {
  type: 'Feature',
  id: 'VAT_HIST',
  properties: {
    NAME: 'Vatican City',
    NUTS_NAME: 'Stato della Città del Vaticano',
    NAME_ENGL: 'Vatican City',
    CNTR_NAME: 'Città del Vaticano',
    CNTR_ID: 'VAT',
    CNTR_CODE: 'VAT',
    ADMIN: 'Stato della Città del Vaticano',
    SOVEREIGNT: 'Holy See / Vatican City',
    CAPITAL: 'Città del Vaticano',
    HISTORICAL_NOTE:
      'Stato sovrano indipendente istituito dai Patti Lateranensi dell\'11 febbraio 1929 tra la Santa Sede e il Regno d\'Italia. Mantenne una rigida neutralità per tutto il conflitto sotto i pontificati di Pio XI (fino a feb 1939) e Pio XII.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [12.407712203166348, 41.89378480418259],
      [12.421180998549268, 41.8864822430374],
      [12.485157776618188, 41.89065513512036],
      [12.471688981235253, 41.92925438688779],
      [12.443067791046538, 41.9219518257426],
      [12.407712203166348, 41.89378480418259],
    ]],
  },
  __layer: 'prov',
  __kind: 'VATICAN_CITY',
  __resolve: (s: number): ResolvedTerritory => resolveWithoutHook(VATICAN_CITY_FEATURE, s),
};

// ----------------------------------------------------------------------------
// 16. GIBILTERRA (Gibraltar Crown Colony & Fortress)
// Rocca di Gibilterra, Punto Europa, Stretto di Gibilterra
// Piazzaforte britannica (Force H, Royal Navy, base d'accesso al Mediterraneo)
// Coordinate autentiche da general_world_countries_geojson.txt
// ----------------------------------------------------------------------------
export const GIBRALTAR_COLONY_FEATURE: any = {
  type: 'Feature',
  id: 'GIB_HIST',
  properties: {
    NAME: 'Gibraltar',
    NUTS_NAME: 'Gibraltar (Crown Colony)',
    NAME_ENGL: 'Gibraltar',
    CNTR_NAME: 'Gibilterra',
    CNTR_ID: 'GIB',
    CNTR_CODE: 'GIB',
    ADMIN: 'Gibraltar',
    SOVEREIGNT: 'United Kingdom',
    CAPITAL: 'Gibraltar',
    HISTORICAL_NOTE:
      'Colonia della Corona Britannica e fondamentale piazzaforte aeronavale fortificata a controllo dello Stretto di Gibilterra ("The Rock"). Base della Force H della Royal Navy, fu oggetto di incursioni aeree italiane e dell\'Operazione Felix pianificata dall\'Asse.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [-5.358387, 36.141109],
      [-5.338773, 36.141120],
      [-5.339915, 36.129828],
      [-5.339060, 36.123847],
      [-5.342030, 36.110500],
      [-5.350250, 36.119289],
      [-5.358387, 36.141109],
    ]],
  },
  __layer: 'prov',
  __kind: 'GIBRALTAR_COLONY',
  __resolve: (s: number): ResolvedTerritory => resolveWithoutHook(GIBRALTAR_COLONY_FEATURE, s),
};

// ----------------------------------------------------------------------------
// 17. PRINCIPATO D'ANDORRA (Principat d'Andorra)
// Valli di Valira, Andorra la Vella, Escaldes-Engordany, Encamp, Canillo, La Massana, Sant Julià de Lòria, Ordino
// Coprincipato sovrano neutrale incastonato nei Pirenei orientali tra Francia e Spagna
// Coordinate autentiche di confine da scripts/world_1938.json
// ----------------------------------------------------------------------------
export const ANDORRA_FEATURE: any = {
  type: 'Feature',
  id: 'AND_HIST',
  properties: {
    NAME: 'Andorra',
    NUTS_NAME: 'Principato d\'Andorra',
    NAME_ENGL: 'Principality of Andorra',
    CNTR_NAME: 'Andorra',
    CNTR_ID: 'AND',
    CNTR_CODE: 'AND',
    ADMIN: 'Principato d\'Andorra',
    SOVEREIGNT: 'Andorra (Co-Principality)',
    CAPITAL: 'Andorra la Vella',
    HISTORICAL_NOTE:
      'Antico coprincipato parlamentare sovrano incastonato tra i Pirenei catalani e francesi, retto congiuntamente dal Vescovo di Urgell e dal Presidente della Repubblica Francese. Durante la Guerra Civile Spagnola e la Seconda Guerra Mondiale mantenne una rigorosa neutralità; dal 1936 al 1940 un distaccamento di guardie mobili francesi (René Baulard) stazionò nel principato per garantirne l\'ordine e la sicurezza senza alterarne la sovranità. Fu rifugio per civili e via di fuga montuosa clandestina.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [1.4424291620387564, 42.60317645828661],
      [1.447479960307355, 42.46129812746581],
      [1.464315954536012, 42.43939044403024],
      [1.538394329142129, 42.43626077496802],
      [1.6074219054796473, 42.46129812746581],
      [1.7252738650802755, 42.504070271316195],
      [1.7555786546918668, 42.53745340797992],
      [1.7858834443034581, 42.57396621370586],
      [1.5350271302963918, 42.65325116328219],
      [1.4424291620387564, 42.60317645828661],
    ]],
  },
  __layer: 'prov',
  __kind: 'ANDORRA',
  __resolve: (s: number): ResolvedTerritory => resolveWithoutHook(ANDORRA_FEATURE, s),
};

// ----------------------------------------------------------------------------
// 18. PRINCIPATO DEL LIECHTENSTEIN (Fürstentum Liechtenstein)
// Vaduz, Schaan, Balzers, Triesen, Eschen, Mauren, Triesenberg, Ruggell, Gamprin, Schellenberg, Planken
// Principato alpino sovrano neutrale in unione doganale e monetaria con la Svizzera (1923)
// Coordinate autentiche di precisione (general_world_countries_geojson.txt)
// ----------------------------------------------------------------------------
export const LIECHTENSTEIN_FEATURE: any = {
  type: 'Feature',
  id: 'LIE_HIST',
  properties: {
    NAME: 'Liechtenstein',
    NUTS_ID: 'LI000',
    NUTS_NAME: 'Fürstentum Liechtenstein',
    NAME_ENGL: 'Liechtenstein',
    CNTR_NAME: 'Liechtenstein',
    CNTR_ID: 'LIE',
    CNTR_CODE: 'LIE',
    ADMIN: 'Fürstentum Liechtenstein',
    SOVEREIGNT: 'Principality of Liechtenstein',
    CAPITAL: 'Vaduz',
    HISTORICAL_NOTE:
      'Principato alpino sovrano incastonato tra il Cantone San Gallo (Svizzera) e il Vorarlberg (Austria / Terzo Reich). Retto dal Principe Franz I (fino al 1938) e dal Principe Franz Josef II (dal 1938) con il Capo del Governo Josef Hoop. Mantenne una rigorosa neutralità armata ed una vitale unione doganale e monetaria con la Confederazione Svizzera (trattato del 1923), resistendo con fermezza alle pressioni di annessione filonaziste (Volksdeutsche Bewegung). La bandiera con la corona principesca (Fürstenhut) fu adottata ufficialmente nel 1937 dopo le Olimpiadi del 1936.',
  },
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [9.530440789488004, 47.27055625308279],
      [9.621355158322778, 47.15162882871829],
      [9.607886362939844, 47.060868425913796],
      [9.476565607956282, 47.051479418727126],
      [9.511921195836472, 47.10468379278494],
      [9.493401602184939, 47.18396874236126],
      [9.530440789488004, 47.27055625308279],
    ]],
  },
  __layer: 'prov',
  __kind: 'LIECHTENSTEIN',
  __resolve: (s: number): ResolvedTerritory => resolveWithoutHook(LIECHTENSTEIN_FEATURE, s),
};


// Exported precision non-NUTS historical features
// ----------------------------------------------------------------------------
// 19. ISOLE FÆR ØER (Færøerne / Føroyar)
// Tórshavn (Streymoy), Klaksvík (Borðoy), Hoyvík, Fuglafjørður, Vágur, Tvøroyri
// Contea del Regno di Danimarca (Færø Amt) occupata militarmente dalla Gran Bretagna
// il 12-13 aprile 1940 (Operazione Valentine) a seguito dell'invasione tedesca della Danimarca.
// Coordinate autentiche di precisione (general_world_countries_geojson.txt)
// ----------------------------------------------------------------------------
export const FAROE_ISLANDS_FEATURE: any = {
  type: 'Feature',
  id: 'FO_FAROE_HIST',
  properties: {
    NAME: 'Faroe Islands',
    NUTS_ID: 'FO001',
    NUTS_NAME: 'Færøerne (Føroyar)',
    NAME_ENGL: 'Faroe Islands',
    NAME_DAN: 'Færøerne',
    NAME_FAR: 'Føroyar',
    CNTR_NAME: 'Faroe Islands',
    CNTR_ID: 'DEN_FAROE',
    CNTR_CODE: 'DEN',
    ISO_A2: 'FO',
    ISO_A3: 'FRO',
    ADMIN: 'Færøerne',
    SOVEREIGNT: 'Kongeriget Danmark',
    CAPITAL: 'Tórshavn',
    HISTORICAL_NOTE:
      "Arcipelago di 18 isole vulcaniche nell'Atlantico settentrionale tra Scozia, Islanda e Norvegia. Contea autonoma del Regno di Danimarca (Færø Amt) retta dall'amtmand Carl Aage Hilbert con il parlamento locale (Løgting) a Tórshavn. Il 12-13 aprile 1940, in risposta all'invasione tedesca della Danimarca (Operazione Weserübung), il Regno Unito attuò l'occupazione preventiva dell'arcipelago (Operazione Valentine) con la Royal Navy (incrociatore HMS Suffolk) e i Royal Marines per bloccare le rotte navali e sottomarine della Kriegsmarine. Le autorità britanniche mantennero inalterata l'amministrazione civile del Løgting e riconobbero ufficialmente il 25 aprile 1940 la bandiera faroese (Merkið) per proteggere la flotta navale e mercantile locale.",
  },
  geometry: {
    type: 'MultiPolygon',
    coordinates: [[[[-6.654775,61.395941],[-6.677602,61.39411],[-6.699778,61.404242],[-6.736684,61.430732],[-6.827463,61.471869],[-6.870473,61.501532],[-6.865834,61.526923],[-6.892242,61.542426],[-6.923085,61.566107],[-6.946034,61.590725],[-6.948964,61.608832],[-6.953521,61.613674],[-6.962554,61.62873],[-6.942128,61.62873],[-6.944325,61.632392],[-6.944692,61.633368],[-6.948964,61.636135],[-6.912221,61.647895],[-6.894643,61.649115],[-6.880035,61.64232],[-6.900217,61.631578],[-6.907338,61.62873],[-6.897857,61.624335],[-6.887766,61.622219],[-6.877024,61.621731],[-6.865834,61.622504],[-6.914174,61.601386],[-6.914174,61.595201],[-6.825673,61.600165],[-6.799062,61.583441],[-6.737457,61.579047],[-6.715566,61.567857],[-6.713206,61.554429],[-6.724273,61.546454],[-6.740631,61.544867],[-6.753774,61.550482],[-6.766103,61.55801],[-6.782623,61.561591],[-6.797719,61.560614],[-6.805572,61.554185],[-6.786204,61.551703],[-6.774526,61.54328],[-6.766428,61.533596],[-6.757192,61.526923],[-6.747222,61.525946],[-6.725331,61.528469],[-6.715566,61.526923],[-6.705719,61.521064],[-6.70165,61.514716],[-6.704661,61.509345],[-6.715566,61.505805],[-6.715566,61.498969],[-6.67398,61.488471],[-6.677602,61.479926],[-6.686594,61.47842],[-6.698069,61.47956],[-6.709381,61.479153],[-6.743642,61.469957],[-6.761098,61.468899],[-6.783844,61.472317],[-6.783844,61.46483],[-6.77245,61.463568],[-6.762685,61.460028],[-6.755198,61.453681],[-6.750356,61.444322],[-6.73884,61.455715],[-6.721181,61.459377],[-6.681386,61.457994],[-6.683827,61.454291],[-6.688303,61.444322],[-6.666249,61.439846],[-6.651235,61.425238],[-6.646352,61.408149],[-6.654775,61.395941]]],[[[-6.612538,61.821112],[-6.626454,61.810492],[-6.633168,61.803697],[-6.629872,61.800605],[-6.627675,61.795315],[-6.629872,61.766547],[-6.634633,61.763332],[-6.641916,61.756293],[-6.651031,61.749254],[-6.660959,61.746039],[-6.66804,61.748847],[-6.733225,61.81391],[-6.746653,61.821112],[-6.838287,61.829006],[-6.85436,61.832221],[-6.867665,61.839342],[-6.87328,61.852118],[-6.877553,61.869574],[-6.899078,61.893866],[-6.907338,61.909857],[-6.884267,61.907864],[-6.841868,61.898871],[-6.821685,61.896877],[-6.789703,61.8994],[-6.777659,61.896877],[-6.768219,61.891791],[-6.754058,61.879828],[-6.742909,61.87641],[-6.66686,61.866034],[-6.654775,61.858954],[-6.648183,61.844794],[-6.619211,61.830878],[-6.612538,61.821112]]],[[[-7.383697,62.094875],[-7.410756,62.105699],[-7.429555,62.128485],[-7.431549,62.148179],[-7.407623,62.150092],[-7.37206,62.132961],[-7.359853,62.129584],[-7.352406,62.128852],[-7.329172,62.129584],[-7.32136,62.131741],[-7.318837,62.13642],[-7.318023,62.141099],[-7.315175,62.143256],[-7.303619,62.145494],[-7.286122,62.15526],[-7.215891,62.163764],[-7.215891,62.157538],[-7.222646,62.157538],[-7.222646,62.150092],[-7.183909,62.137437],[-7.171132,62.13581],[-7.160146,62.132554],[-7.144154,62.116156],[-7.133901,62.109117],[-7.109039,62.104926],[-7.082631,62.105699],[-7.057973,62.103176],[-7.038319,62.088609],[-7.050689,62.075832],[-7.059804,62.062893],[-7.071848,62.052558],[-7.093007,62.047675],[-7.110911,62.049302],[-7.127268,62.053046],[-7.143544,62.054023],[-7.161204,62.047675],[-7.153228,62.044135],[-7.145009,62.041693],[-7.136138,62.040473],[-7.126454,62.040229],[-7.184885,62.026557],[-7.202138,62.019721],[-7.193593,62.030585],[-7.189117,62.034003],[-7.196034,62.047919],[-7.207428,62.060207],[-7.221425,62.06623],[-7.236318,62.061347],[-7.228017,62.058051],[-7.215688,62.051174],[-7.206614,62.042548],[-7.208404,62.034003],[-7.218984,62.032864],[-7.26358,62.047675],[-7.325754,62.0539],[-7.3662,62.06745],[-7.380279,62.068183],[-7.380279,62.074937],[-7.28482,62.074937],[-7.307118,62.083197],[-7.332834,62.089504],[-7.383697,62.094875]]],[[[-7.222646,62.1706],[-7.232086,62.176418],[-7.235219,62.180162],[-7.236318,62.187649],[-7.233957,62.198391],[-7.228261,62.201117],[-7.221588,62.201402],[-7.215891,62.204739],[-7.210357,62.218451],[-7.209462,62.228705],[-7.205068,62.235663],[-7.189117,62.239447],[-7.20816,62.254218],[-7.208119,62.275214],[-7.195424,62.314602],[-7.190256,62.309801],[-7.185618,62.308824],[-7.180816,62.309149],[-7.174957,62.307766],[-7.106435,62.300035],[-7.072621,62.290269],[-7.058217,62.276679],[-7.045481,62.252387],[-6.997222,62.20718],[-6.997385,62.184231],[-6.963775,62.1789],[-6.906606,62.155463],[-6.856068,62.147895],[-6.84732,62.142035],[-6.846344,62.133368],[-6.852691,62.122748],[-6.862213,62.115424],[-6.875478,62.108954],[-6.889312,62.104315],[-6.900502,62.102281],[-6.812978,62.104234],[-6.798085,62.091742],[-6.784088,62.076728],[-6.779368,62.066107],[-6.787587,62.061347],[-6.845937,62.061347],[-6.845937,62.0539],[-6.810536,62.046332],[-6.742909,62.047105],[-6.715566,62.034003],[-6.726145,62.021715],[-6.734039,62.005357],[-6.731923,61.991116],[-6.698842,61.982082],[-6.700754,61.9737],[-6.705881,61.960761],[-6.701894,61.944037],[-6.734486,61.938218],[-6.765004,61.953681],[-6.793853,61.974514],[-6.856923,61.994778],[-6.910146,62.037909],[-6.945546,62.047675],[-6.959828,62.049994],[-6.969146,62.056952],[-6.97411,62.06859],[-6.975697,62.084906],[-6.982167,62.094062],[-6.99767,62.103746],[-7.016021,62.111884],[-7.030873,62.116604],[-7.109446,62.122748],[-7.126943,62.127143],[-7.137115,62.136664],[-7.136138,62.146145],[-7.120229,62.150092],[-7.128814,62.162055],[-7.142486,62.160793],[-7.158559,62.15412],[-7.174957,62.150092],[-7.185618,62.152411],[-7.213694,62.16474],[-7.222646,62.1706]]],[[[-7.055084,62.290351],[-7.063588,62.296373],[-7.075022,62.301947],[-7.084055,62.307766],[-7.085561,62.314602],[-7.077138,62.321601],[-7.06664,62.320502],[-7.055247,62.316392],[-7.044586,62.314602],[-7.022857,62.318996],[-6.98644,62.332261],[-6.940663,62.336982],[-6.928456,62.335028],[-6.918121,62.331041],[-6.909332,62.326239],[-6.899973,62.322414],[-6.887522,62.321438],[-6.883209,62.311225],[-6.900706,62.304145],[-6.923411,62.297919],[-6.934641,62.290351],[-6.934234,62.273586],[-6.931304,62.260077],[-6.923207,62.24901],[-6.907338,62.239447],[-6.917388,62.269924],[-6.912953,62.281806],[-6.83849,62.294176],[-6.813832,62.293402],[-6.798085,62.280463],[-6.805979,62.279486],[-6.824778,62.273017],[-6.746653,62.266791],[-6.737131,62.262112],[-6.745432,62.252021],[-6.763499,62.242418],[-6.783844,62.239447],[-6.783844,62.232001],[-6.772288,62.23017],[-6.753326,62.221096],[-6.742909,62.218411],[-6.734731,62.219184],[-6.715728,62.224555],[-6.705637,62.225816],[-6.65095,62.216254],[-6.608632,62.202379],[-6.60554,62.19599],[-6.618764,62.192288],[-6.643951,62.191067],[-6.703969,62.195136],[-6.722401,62.191067],[-6.722401,62.184231],[-6.600087,62.153388],[-6.564117,62.13581],[-6.6162,62.139146],[-6.667795,62.150092],[-6.667795,62.143256],[-6.645823,62.141018],[-6.625478,62.13345],[-6.59203,62.116604],[-6.59203,62.109117],[-6.610097,62.110419],[-6.630686,62.109076],[-6.649159,62.104193],[-6.660959,62.094875],[-6.656606,62.092963],[-6.652252,62.090033],[-6.647328,62.088609],[-6.647328,62.081244],[-6.655751,62.077053],[-6.659535,62.072943],[-6.659088,62.068061],[-6.654775,62.061347],[-6.691396,62.073391],[-6.701243,62.094184],[-6.701527,62.119127],[-6.709381,62.143256],[-6.726796,62.161282],[-6.75357,62.181708],[-6.783844,62.19481],[-6.811838,62.191067],[-6.788401,62.178046],[-6.758656,62.165595],[-6.733022,62.14883],[-6.722401,62.122748],[-6.740305,62.101142],[-6.780873,62.116685],[-6.859609,62.163764],[-6.900258,62.162543],[-6.910756,62.167182],[-6.916982,62.171576],[-6.937978,62.182115],[-6.945546,62.184231],[-6.957509,62.189602],[-7.020334,62.239691],[-7.055084,62.290351]]],[[[-6.537465,62.191067],[-6.571278,62.213324],[-6.582753,62.228583],[-6.578359,62.245673],[-6.57136,62.251776],[-6.567494,62.251125],[-6.564809,62.247707],[-6.561025,62.245673],[-6.55309,62.247016],[-6.551503,62.250881],[-6.551422,62.256496],[-6.547963,62.263373],[-6.54601,62.271959],[-6.548899,62.299506],[-6.551096,62.307766],[-6.563303,62.328315],[-6.571685,62.346747],[-6.566518,62.361274],[-6.537465,62.369818],[-6.544911,62.362372],[-6.516916,62.323065],[-6.482737,62.295111],[-6.440175,62.275133],[-6.386586,62.259955],[-6.405263,62.244615],[-6.436513,62.242377],[-6.468577,62.248928],[-6.489654,62.259955],[-6.49649,62.252509],[-6.45934,62.228095],[-6.439849,62.22012],[-6.420766,62.225816],[-6.417795,62.208319],[-6.414296,62.202582],[-6.407094,62.197821],[-6.407094,62.191067],[-6.423818,62.185492],[-6.444163,62.183092],[-6.463857,62.185533],[-6.479075,62.194485],[-6.506459,62.221747],[-6.522125,62.22956],[-6.537465,62.225816],[-6.516021,62.191799],[-6.506988,62.181098],[-6.503163,62.174058],[-6.509918,62.173814],[-6.519399,62.176418],[-6.529368,62.180609],[-6.532094,62.183905],[-6.534088,62.187567],[-6.537465,62.191067]]],[[[-7.559722,62.107733],[-7.54601,62.101793],[-7.536733,62.098782],[-7.546254,62.096991],[-7.558705,62.096137],[-7.640696,62.09984],[-7.644154,62.107001],[-7.617258,62.114447],[-7.588043,62.115139],[-7.559722,62.107733]]],[[[-6.321441,62.308092],[-6.291331,62.307685],[-6.275787,62.30272],[-6.276845,62.296291],[-6.306142,62.281806],[-6.29955,62.271552],[-6.299428,62.262274],[-6.304107,62.256008],[-6.31314,62.2508],[-6.32608,62.247138],[-6.341868,62.24433],[-6.35851,62.245836],[-6.370351,62.255927],[-6.380727,62.26911],[-6.384348,62.280219],[-6.372467,62.287991],[-6.355621,62.291897],[-6.321441,62.308092]]],[[[-6.585276,62.289862],[-6.580719,62.281562],[-6.579701,62.266791],[-6.594472,62.261176],[-6.6162,62.266303],[-6.636383,62.280097],[-6.646311,62.289618],[-6.673329,62.321031],[-6.684316,62.344062],[-6.680816,62.366116],[-6.664296,62.374213],[-6.648061,62.366523],[-6.639272,62.351996],[-6.596262,62.304755],[-6.585276,62.289862]]],[[[-6.654693,62.264065],[-6.648183,62.259833],[-6.63915,62.24901],[-6.6433,62.238511],[-6.658599,62.236477],[-6.676666,62.2414],[-6.691029,62.252265],[-6.698964,62.268459],[-6.708974,62.283271],[-6.716054,62.289618],[-6.735829,62.304145],[-6.762278,62.327704],[-6.769439,62.336005],[-6.787221,62.361274],[-6.789052,62.375312],[-6.779124,62.379584],[-6.765289,62.373725],[-6.751943,62.362128],[-6.724355,62.328843],[-6.654693,62.264065]]],[[[-6.409169,62.324042],[-6.401519,62.320014],[-6.394602,62.309882],[-6.399403,62.301093],[-6.405914,62.294257],[-6.423695,62.290351],[-6.455719,62.295966],[-6.485463,62.310004],[-6.509267,62.329779],[-6.524078,62.346503],[-6.533437,62.371894],[-6.546295,62.378119],[-6.555898,62.390937],[-6.542551,62.398912],[-6.519032,62.395331],[-6.504628,62.3876],[-6.49474,62.374945],[-6.48705,62.360338],[-6.474762,62.349351],[-6.460439,62.33983],[-6.454701,62.331041],[-6.454823,62.324205],[-6.449127,62.317816],[-6.438466,62.319078],[-6.42748,62.325873],[-6.415517,62.326239],[-6.409169,62.324042]]]],
  },
  __layer: 'prov',
  __kind: 'FAROE_ISLANDS',
  __resolve: (s: number): ResolvedTerritory => {
    const resFo = resolveFaroeIslands(s);
    return makeResult(resFo.owner, resFo.name, resFo.note, resFo.faction, resFo.adminTitle);
  },
};


// ----------------------------------------------------------------------------
// 20. PRINCIPATO DI MONACO (Principauté de Monaco)
// Monaco-Ville (Le Rocher), Monte-Carlo, La Condamine, Fontvieille, La Rousse
// Antico principato sovrano retto dalla dinastia Grimaldi (Principe Luigi II di Monaco)
// Neutralità fino all'11 novembre 1942 (Operazione Anton / Occupazione Italiana del Regio Esercito)
// Coordinate autentiche di precisione (geoBoundaries / OpenStreetMap)
// ----------------------------------------------------------------------------
export const MONACO_FEATURE: any = {
  type: 'Feature',
  id: 'MCO_HIST',
  properties: {
    NAME: 'Monaco',
    NUTS_NAME: "Principato di Monaco",
    NAME_ENGL: 'Principality of Monaco',
    NAME_FREN: 'Principauté de Monaco',
    CNTR_NAME: 'Monaco',
    CNTR_ID: 'MCO',
    CNTR_CODE: 'MC',
    ADMIN: 'Principauté de Monaco',
    SOVEREIGNT: 'Principality of Monaco',
    CAPITAL: 'Monaco',
    HISTORICAL_NOTE:
      "Antico principato sovrano retto dalla dinastia Grimaldi (Principe Luigi II di Monaco). Legato alla Francia dal trattato franco-monegasco del 17 luglio 1918, mantenne la propria neutralità fino all'11 novembre 1942, quando a seguito dell'Operazione Anton fu occupato militarmente dal Regio Esercito italiano (4ª Armata del Gen. Mario Vercellino) e successivamente, dopo l'8 settembre 1943, dalla Wehrmacht e dalle SS.",
  },
  geometry: {"type": "Polygon", "coordinates": [[[7.409028, 43.729578], [7.418523, 43.72476], [7.419217, 43.725267], [7.419376, 43.725201], [7.419482, 43.725264], [7.419406, 43.725403], [7.42047, 43.726175], [7.420642, 43.726124], [7.42073, 43.726206], [7.420652, 43.726311], [7.420998, 43.72656], [7.42398, 43.727964], [7.423832, 43.728128], [7.422877, 43.727671], [7.422729, 43.727714], [7.42263, 43.72766], [7.422677, 43.727597], [7.422494, 43.727512], [7.422391, 43.727539], [7.421933, 43.727804], [7.421645, 43.728101], [7.421429, 43.72851], [7.421466, 43.728623], [7.421567, 43.728622], [7.421541, 43.728847], [7.421452, 43.728847], [7.421439, 43.728764], [7.419311, 43.728659], [7.419264, 43.7291], [7.418653, 43.729075], [7.418561, 43.730012], [7.419118, 43.730069], [7.419104, 43.730144], [7.417717, 43.730007], [7.417611, 43.730066], [7.417525, 43.730305], [7.418488, 43.730922], [7.418763, 43.730716], [7.418553, 43.730912], [7.418684, 43.730944], [7.419462, 43.730769], [7.419797, 43.730531], [7.419973, 43.730256], [7.420081, 43.730213], [7.420096, 43.730097], [7.420345, 43.729885], [7.420774, 43.729895], [7.421244, 43.730219], [7.421662, 43.730166], [7.421988, 43.729558], [7.422219, 43.729439], [7.422443, 43.729536], [7.422582, 43.729473], [7.422532, 43.728476], [7.422822, 43.728465], [7.422834, 43.7286], [7.422764, 43.728607], [7.422805, 43.729411], [7.423429, 43.729362], [7.424238, 43.72942], [7.424617, 43.729779], [7.424959, 43.729808], [7.425018, 43.730041], [7.425416, 43.730299], [7.425888, 43.730464], [7.426147, 43.730674], [7.426761, 43.730526], [7.427667, 43.731239], [7.427827, 43.731804], [7.428096, 43.732058], [7.42831, 43.732088], [7.428162, 43.73226], [7.428237, 43.732328], [7.428172, 43.732372], [7.42826, 43.732814], [7.429454, 43.733861], [7.429338, 43.733949], [7.432085, 43.736413], [7.431818, 43.736558], [7.429031, 43.734114], [7.428889, 43.7342], [7.428381, 43.734138], [7.427833, 43.734462], [7.427708, 43.734918], [7.427582, 43.735002], [7.427296, 43.734964], [7.427215, 43.734851], [7.427274, 43.734625], [7.427422, 43.734631], [7.427612, 43.733938], [7.427487, 43.733879], [7.427622, 43.733898], [7.427691, 43.733624], [7.424599, 43.732975], [7.424322, 43.733623], [7.424549, 43.733743], [7.424025, 43.733678], [7.423992, 43.733587], [7.424234, 43.733609], [7.42451, 43.732958], [7.423756, 43.732802], [7.423557, 43.733318], [7.423491, 43.733307], [7.42366, 43.732867], [7.423465, 43.732829], [7.423362, 43.733082], [7.422841, 43.733405], [7.422587, 43.734071], [7.422519, 43.734551], [7.422694, 43.734574], [7.422834, 43.73406], [7.422903, 43.734068], [7.422762, 43.734578], [7.423247, 43.734651], [7.423407, 43.734103], [7.423531, 43.734119], [7.423185, 43.735428], [7.423051, 43.735411], [7.423169, 43.734857], [7.422704, 43.734789], [7.422571, 43.735305], [7.422504, 43.735295], [7.422643, 43.734782], [7.422437, 43.734752], [7.422249, 43.73544], [7.422162, 43.73552], [7.421892, 43.735548], [7.421904, 43.736012], [7.42204, 43.736388], [7.42228, 43.736719], [7.424934, 43.737], [7.425106, 43.736912], [7.425638, 43.736962], [7.42572, 43.736359], [7.425802, 43.736367], [7.425668, 43.737074], [7.426737, 43.737177], [7.427043, 43.736064], [7.426893, 43.736044], [7.426951, 43.735833], [7.427085, 43.735736], [7.42738, 43.735776], [7.427443, 43.73589], [7.427111, 43.737123], [7.429104, 43.737531], [7.429777, 43.736329], [7.430074, 43.736433], [7.429401, 43.737623], [7.430129, 43.738276], [7.429929, 43.738604], [7.430361, 43.739007], [7.430258, 43.739162], [7.430555, 43.739427], [7.430442, 43.739579], [7.430663, 43.739785], [7.430557, 43.739938], [7.430687, 43.740072], [7.430487, 43.740352], [7.430402, 43.740368], [7.430512, 43.740958], [7.430678, 43.741016], [7.430659, 43.741173], [7.430806, 43.74141], [7.43164, 43.742557], [7.4325, 43.743377], [7.432639, 43.743631], [7.432613, 43.744292], [7.432818, 43.744467], [7.433261, 43.744612], [7.433495, 43.744865], [7.433334, 43.744968], [7.43328, 43.744912], [7.433339, 43.744875], [7.433136, 43.744702], [7.432938, 43.744689], [7.43282, 43.744829], [7.432745, 43.745208], [7.432919, 43.745635], [7.433258, 43.745883], [7.433945, 43.746071], [7.434294, 43.74575], [7.434342, 43.745782], [7.43395, 43.746136], [7.434267, 43.746538], [7.434744, 43.746814], [7.435347, 43.746887], [7.435737, 43.746827], [7.436028, 43.746695], [7.435898, 43.746507], [7.435502, 43.746371], [7.435601, 43.746287], [7.435938, 43.746388], [7.436198, 43.746733], [7.436454, 43.74692], [7.436319, 43.746991], [7.436323, 43.746922], [7.436135, 43.746814], [7.435867, 43.747055], [7.435955, 43.747274], [7.436215, 43.747573], [7.436551, 43.747658], [7.436691, 43.747647], [7.437533, 43.746566], [7.437893, 43.7463], [7.438542, 43.746199], [7.43892, 43.74624], [7.43943, 43.746365], [7.439816, 43.74658], [7.43987, 43.74671], [7.439061, 43.749187], [7.438381, 43.749413], [7.438336, 43.749545], [7.4386, 43.74988], [7.438565, 43.750202], [7.438421, 43.750451], [7.438656, 43.750916], [7.438636, 43.751292], [7.437679, 43.751808], [7.43691, 43.751931], [7.43679, 43.751592], [7.437115, 43.751368], [7.437595, 43.751206], [7.435978, 43.749992], [7.434786, 43.749866], [7.433689, 43.749492], [7.43241, 43.749255], [7.431909, 43.748867], [7.431694, 43.748854], [7.431422, 43.748953], [7.430817, 43.748936], [7.430641, 43.749024], [7.430439, 43.748226], [7.429809, 43.748061], [7.429288, 43.746862], [7.428787, 43.746564], [7.428603, 43.746031], [7.428584, 43.745627], [7.428678, 43.745442], [7.428624, 43.745183], [7.428139, 43.744574], [7.428058, 43.743945], [7.427658, 43.743586], [7.427019, 43.743227], [7.426792, 43.742941], [7.426677, 43.742648], [7.426082, 43.742169], [7.425878, 43.741876], [7.425455, 43.741636], [7.425287, 43.741433], [7.425078, 43.741552], [7.424472, 43.740873], [7.422971, 43.741707], [7.422354, 43.741363], [7.422222, 43.741414], [7.42186, 43.741119], [7.421599, 43.740703], [7.421717, 43.740624], [7.420632, 43.739696], [7.420572, 43.73974], [7.419978, 43.739413], [7.416868, 43.737399], [7.414898, 43.736241], [7.414089, 43.735611], [7.41266, 43.734672], [7.412578, 43.734499], [7.412289, 43.734343], [7.412815, 43.733965], [7.412674, 43.733456], [7.413078, 43.732961], [7.412906, 43.731691], [7.412457, 43.73156], [7.411965, 43.731626], [7.4116, 43.73157], [7.410545, 43.731106], [7.410019, 43.730731], [7.409028, 43.729578]]]},
  __layer: 'prov',
  __kind: 'MONACO',
  __resolve: (s: number): ResolvedTerritory => {
    if (s >= 18) {
      return resolveWithoutHook(MONACO_FEATURE, s);
    }
    if (s >= 15) {
      return makeResult(
        'MCO',
        'Principauté de Monaco (Libérée — Restauration Souveraine)',
        'Il 3 settembre 1944 le truppe alleate franco-americane (First Special Service Force / FFI) liberano Monaco dall\'occupazione tedesca. Il Principe Luigi II e le istituzioni monegasche riassumono la piena sovranità neutrale a fianco degli Alleati.',
        'Neutrale',
        'Principauté de Monaco — Prince Louis II'
      );
    }
    if (s >= 13) {
      return makeResult(
        'GER',
        'Principauté de Monaco (Occupazione Militare Tedesca — Wehrmacht & Gestapo)',
        "Operazione Achse (settembre 1943): all'indomani dell'armistizio di Cassibile, le truppe corazzate della Wehrmacht e agenti della Gestapo occupano Monaco, ponendo fine al periodo di rifugio e scatenando arresti e deportazioni sotto l'amministrazione militare diretta tedesca.",
        'Asse',
        'Deutsche Wehrmacht — Wehrmacht Befehlshaber Südfrankreich / Gestapo Monte-Carlo'
      );
    }
    if (s >= 11) {
      return makeResult(
        'ITA',
        'Principauté de Monaco (Occupazione Militare Italiana — Regio Esercito)',
        "L'11 novembre 1942, in risposta allo sbarco alleato in Nordafrica (Operazione Torch), scatta l'Operazione Anton: la 4ª Armata del Regio Esercito italiano (Gen. Mario Vercellino) varca il confine e occupa militarmente il Principato di Monaco, insediando guarnigioni e requisendo hotel storici (Hôtel de Paris, Hermitage). Nonostante l'occupazione dell'Asse e le pressioni naziste, le autorità militari e consolari italiane rifiutano di applicare le direttive di deportazione razziale, trasformando temporaneamente Monaco in una vitale isola di salvezza per centinaia di rifugiati ed ebrei fino all'arrivo della Wehrmacht e della Gestapo nel settembre 1943.",
        'Asse',
        'Presidio Militare Italiano di Monaco — 4ª Armata del Regio Esercito (Gen. Mario Vercellino) & Comando di Piazza'
      );
    }
    if (s === 10) {
      return makeResult(
        'MCO',
        'Principauté de Monaco (Oasi Neutrale tra Francia di Vichy e Occupazione Italiana)',
        "All'apice dell'espansione dell'Asse (agosto 1942), mentre nella Francia metropolitana infuriano le retate antisemite di Vichy (come la retata del Vél d'Hiv di luglio), Monaco preserva la propria sovranità neutrale retta dal Principe Luigi II e dal ministro filo-francese Émile Roblot. Nonostante le pesanti pressioni diplomatiche dell'Asse e l'emanazione di ordinanze restrittive, la polizia e i funzionari monegaschi rilasciano segretamente lasciapassare e documenti d'identità a centinaia di profughi braccati in cerca di scampo sulla Costa Azzurra.",
        'Neutrale',
        'Principauté de Monaco — Governo del Principe Luigi II (Ministro di Stato Émile Roblot)'
      );
    }
    if (s >= 6) {
      return makeResult(
        'MCO',
        'Principauté de Monaco (Stato Sovrano Neutrale — Protettorato Consolare)',
        "Dopo la caduta della Francia e l'armistizio del giugno 1940, Monaco si ritrova incastonata tra il dipartimento delle Alpi Marittime (governato dal regime di Vichy di Philippe Pétain) e l'enclave di Mentone occupata dall'Italia. Il Principe Luigi II (\"il Principe soldato\", veterano e generale di brigata francese) mantiene una stretta neutralità e ottime relazioni personali con Pétain, tutelando l'integrità del Principato sancita dal trattato franco-monegasco del 1918 e facendo di Monaco un vivace snodo per scambi finanziari e rifugio per perseguitati.",
        'Neutrale',
        "Principauté de Monaco — Dinastia Grimaldi (Principe Luigi II & Ministre d'État Émile Roblot)"
      );
    }
    if (s >= 2) {
      return makeResult(
        'MCO',
        'Principauté de Monaco (Neutralità Sovrana — Vigilia Bellica)',
        "Dalla Conferenza di Monaco (settembre 1938) allo scoppio della guerra (settembre 1939), il Principato si prepara alla crisi bellica. Con l'apertura delle ostilità, Luigi II proclama la rigorosa neutralità di Monaco, mentre circa 300 cittadini monegaschi e i riservisti francesi residenti vengono mobilitati; il turismo d'élite e le grandi manifestazioni internazionali (Gran Premio automobilistico e rally) si interrompono per far posto a misure di difesa passiva e rifornimenti d'emergenza.",
        'Neutrale',
        'Principauté de Monaco — Trattato Franco-Monegasco del 1918 (Principe Luigi II & Émile Roblot)'
      );
    }
    return makeResult(
      'MCO',
      'Principauté de Monaco (Monaco-Ville, Monte-Carlo, La Condamine)',
      "Antico principato sovrano retto dalla dinastia Grimaldi nella persona del Principe Luigi II di Monaco (succeduto ad Alberto I nel 1922). Fondato sul Trattato del 17 luglio 1918 con la Repubblica Francese, il Principato è un polo mondiale del turismo d'élite, dell'alta finanza e del gioco d'azzardo (Casinò di Monte-Carlo e Société des Bains de Mer), celebre per il Gran Premio automobilistico e il Rallye de Monte-Carlo, in una condizione di prospera neutralità mediterranea.",
      'Neutrale',
      "Principauté de Monaco — Dinastia Grimaldi (Principe Luigi II & Ministre d'État Maurice Bouilloux-Lafont / Émile Roblot)"
    );
  },
};

export const PRECISION_HISTORICAL_FEATURES: any[] = [
  CARPATHIAN_RUTHENIA_FEATURE,
  DANZIG_FREE_CITY_FEATURE,
  MEMEL_TERRITORY_FEATURE,
  ZARA_ENCLAVE_FEATURE,
  ZADAR_DALMATIA_FEATURE,
  FIUME_CARNARO_FEATURE,
  CROATIAN_LITTORAL_FEATURE,
  PANAMA_CANAL_ZONE_FEATURE,
  POLISH_CORRIDOR_GDYNIA_FEATURE,
  KOSOVO_METOHIJA_FEATURE,
  KONIGSBERG_OSTPREUSSEN_FEATURE,
  ...BOSNIA_REGIONAL_FEATURES,
  LITHUANIA_PALANGA_FEATURE,
  TURKEY_MOUNT_ARARAT_FEATURE,
  FRENCH_GUIANA_FEATURE,
  SAN_MARINO_FEATURE,
  VATICAN_CITY_FEATURE,
  GIBRALTAR_COLONY_FEATURE,
  ANDORRA_FEATURE,
  LIECHTENSTEIN_FEATURE,
  FAROE_ISLANDS_FEATURE,
  MONACO_FEATURE,
];


export {
  WEST_BERLIN_FEATURE,
  EAST_BERLIN_FEATURE,
  BERLIN_DIVIDED_FEATURES,
  BERLIN_DIVIDED_COLLECTION,
} from './berlinDivided';

export { resolveGreenland, resolveSvalbard, resolveJanMayen, resolveEcuadorOriente, resolveEcuador, resolvePeru } from './georesolver';
