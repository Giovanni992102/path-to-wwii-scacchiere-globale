/**
 * Estensione Cronologica Postbellica & Guerra Fredda degli Stati Uniti d'America (Steps 23–40: 1949–1963)
 * Copertura completa di tutti i 50 Stati USA, Washington D.C., Isole Aleutine Occidentali e Territori d'Oltremare
 * lungo le amministrazioni Truman II (1949–1952), Eisenhower I–II (1953–1960), Kennedy (1961–Nov 1963) e Johnson (Nov–Dic 1963).
 */

export interface USAPostwarMilestone {
  minStep: number;
  maxStep?: number;
  tag?: string;
  histTitle?: string;
  adminTitle?: string;
  note?: string;
}

export interface USAPostwarEraEntry {
  /** Titolo breve per l'intestazione storica (usato con fase presidenziale) */
  baseLabel: string;
  /** Steps 23–29 (Giu 1949 – Dic 1952: Truman II, NATO, Guerra di Corea, Test H-Bomb, Porto Rico ELA) */
  e49_52: { tag: string; note: string; admin?: string };
  /** Steps 30–33 (Dic 1953 – Dic 1956: Eisenhower I, Armistizio Corea, Brown v. Board, Autostrade Interstate, Nautilus) */
  e53_56: { tag: string; note: string; admin?: string };
  /** Steps 34–37 (Dic 1957 – Dic 1960: Eisenhower II, Little Rock, Sputnik/NASA, Statehood AK/HI, 50★, Elezione JFK) */
  e57_60: { tag: string; note: string; admin?: string };
  /** Steps 38–40 (Dic 1961 – Dic 1963: Kennedy & Johnson dal 22 Nov 1963, Berlino/Baia dei Porci, Missili Cuba, Apollo, Diritti Civili) */
  e61_63: { tag: string; note: string; admin?: string };
  /** Eventi cardine puntuali per singoli anni/step (es. 1950, 1954, 1959, 1962, 1963) */
  milestones?: USAPostwarMilestone[];
}

export function getUSAPresidentialPhaseLabel(s: number): {
  shortPeriod: string;
  adminBanner: string;
} {
  if (s >= 58) {
    return {
      shortPeriod: 'Dic 1981 · 40° Pres. Ronald Reagan (20 Gen 1981) & Fine Crisi Ostaggi Teheran',
      adminBanner: '40° Pres. Ronald Reagan (insediato il 20 Gen 1981 · Liberazione dei 52 ostaggi USA di Teheran per gli Accordi di Algeri)',
    };
  }
  if (s >= 57) {
    return {
      shortPeriod: 'Dic 1980 · Pres. Jimmy Carter in Carica (Reagan Eletto 4 Nov) · 52 Ostaggi a Teheran',
      adminBanner: '39° Pres. Jimmy Carter (in carica fino al 20 Gen 1981 dopo vittoria elettorale Ronald Reagan 4 Nov 1980 · 52 ostaggi USA ancora detenuti a Teheran)',
    };
  }
  if (s >= 56) {
    return {
      shortPeriod: 'Dic 1979 · Pres. Jimmy Carter · Crisi Ostaggi Iran & Normalizzazione Pechino',
      adminBanner: '39° Pres. Jimmy Carter (Riconoscimento RPC 1° Gen · Taiwan Relations Act 10 Apr · Cessione Zona Canale 1° Ott · Crisi Ostaggi Teheran 4 Nov 1979)',
    };
  }
  if (s >= 55) {
    return {
      shortPeriod: 'Dic 1978 · Pres. Jimmy Carter · Accordi di Camp David (17 Set)',
      adminBanner: '39° Pres. Jimmy Carter (Accordi di Camp David 17 Set 1978 · Riconoscimento Taipei fino al 31 Dic · Zona Canale USA)',
    };
  }
  if (s >= 54) {
    return {
      shortPeriod: 'Dic 1977 · Pres. Jimmy Carter · Trattati Torrijos–Carter',
      adminBanner: '39° Pres. Jimmy Carter (insediato 20 Gen 1977 · Trattati Torrijos–Carter 7 Set 1977 · Zona Canale ancora USA)',
    };
  }
  if (s >= 53) {
    return {
      shortPeriod: 'Dic 1976 · Pres. Gerald R. Ford (Carter Eletto 2 Nov)',
      adminBanner: '38° Pres. Gerald R. Ford (in carica al 31 Dic 1976 · Jimmy Carter eletto il 2 Nov 1976, giura 20 Gen 1977)',
    };
  }
  if (s >= 51) {
    return {
      shortPeriod: 'Dic 1974–75 · Pres. Gerald R. Ford',
      adminBanner: '38° Pres. Gerald R. Ford (dal 9 Ago 1974 dopo dimissioni Nixon · Atto di Helsinki)',
    };
  }
  if (s >= 46) {
    return {
      shortPeriod: 'Dic 1969 · Pres. Richard Nixon · Apollo 11',
      adminBanner: '37° Pres. Richard M. Nixon (dal 20 Gen 1969 · Allunaggio Apollo 11 · Vietnamizzazione ~475k)',
    };
  }
  if (s >= 45) {
    return {
      shortPeriod: 'Dic 1968 · Pres. Lyndon B. Johnson',
      adminBanner: '36° Pres. Lyndon B. Johnson (in carica fino al 20 Gen 1969 · R. Nixon Eletto)',
    };
  }
  if (s >= 40) {
    return {
      shortPeriod: 'Dic 1963 · Pres. Lyndon B. Johnson',
      adminBanner: 'Amm. Kennedy -> Pres. Lyndon B. Johnson (dal 22 Nov 1963)',
    };
  }
  if (s === 39) {
    return {
      shortPeriod: 'Dic 1962 · Pres. John F. Kennedy',
      adminBanner: 'Presidenza John F. Kennedy (Crisi dei Missili & Nuova Frontiera)',
    };
  }
  if (s === 38) {
    return {
      shortPeriod: 'Dic 1961 · Pres. John F. Kennedy',
      adminBanner: 'Presidenza John F. Kennedy (Insediamento Gen 1961 · Crisi Berlino)',
    };
  }
  if (s === 37) {
    return {
      shortPeriod: 'Dic 1960 · Amm. Eisenhower / JFK Eletto',
      adminBanner: 'Pres. Dwight D. Eisenhower (Bandiera 50★ · JFK Eletto Nov 1960)',
    };
  }
  if (s === 36) {
    return {
      shortPeriod: 'Dic 1959 · Amm. Eisenhower (49★)',
      adminBanner: 'Presidenza Dwight D. Eisenhower (Statehood Alaska & Hawaii 1959)',
    };
  }
  if (s >= 34) {
    return {
      shortPeriod: `Dic ${1923 + s}`,
      adminBanner: 'Presidenza Dwight D. Eisenhower II (Dottrina Eisenhower & Era Spaziale)',
    };
  }
  if (s >= 30) {
    return {
      shortPeriod: `Dic ${1923 + s}`,
      adminBanner: 'Presidenza Dwight D. Eisenhower I (New Look & Boom Postbellico)',
    };
  }
  if (s === 29) {
    return {
      shortPeriod: 'Dic 1952 · Fine Amm. Truman',
      adminBanner: 'Presidenza Harry S. Truman (Eisenhower Eletto Nov 1952)',
    };
  }
  if (s === 28) {
    return {
      shortPeriod: 'Dic 1951 · Amm. Truman II',
      adminBanner: 'Presidenza Harry S. Truman (ANZUS, San Francisco & Guerra di Corea)',
    };
  }
  if (s === 27) {
    return {
      shortPeriod: 'Giu 1951 · Amm. Truman II',
      adminBanner: 'Presidenza Harry S. Truman (Guerra di Corea · Linea Kansas)',
    };
  }
  if (s >= 25) {
    return {
      shortPeriod: s === 25 ? 'Giu 1950' : 'Dic 1950',
      adminBanner: 'Presidenza Harry S. Truman (Mobilitazione Guerra di Corea & NSC-68)',
    };
  }
  return {
    shortPeriod: s === 23 ? 'Giu 1949' : 'Dic 1949',
    adminBanner: 'Presidenza Harry S. Truman II (Patto Atlantico NATO & Fair Deal)',
  };
}

export const USA_POSTWAR_EXTENSIONS: Record<string, USAPostwarEraEntry> = {
  US_AL: {
    baseLabel: 'State of Alabama (Birmingham, Mobile & Huntsville)',
    e49_52: {
      tag: 'Redstone Arsenal & Mobilitazione Corea',
      note: '1949–1952 (Alabama): nel 1950 l\'équipe missilistica di Wernher von Braun viene trasferita a Redstone Arsenal (Huntsville), ponendo le basi dell\'astronautica USA, mentre i cantieri di Mobile e le acciaierie di Birmingham sostengono lo sforzo bellico in Corea.',
    },
    e53_56: {
      tag: 'Redstone Missiles & Boicottaggio di Montgomery',
      note: '1953–1956 (Alabama): Redstone Arsenal sviluppa il missile balistico Redstone (1953); il 1° dicembre 1955 l\'arresto di Rosa Parks a Montgomery innesca il boicottaggio degli autobus guidato da Martin Luther King Jr., concluso con la sentenza di desegregazione del 1956.',
    },
    e57_60: {
      tag: 'NASA Marshall (Huntsville) & Explorer 1',
      note: '1957–1960 (Alabama): i missili Juno/Jupiter-C di Huntsville lanciano Explorer 1 (1958) e nel luglio 1960 nasce a Redstone il NASA Marshall Space Flight Center diretto da von Braun per i razzi Saturno del programma spaziale.',
    },
    e61_63: {
      tag: 'Razzi Saturno NASA & Campagna di Birmingham 1963',
      note: '1961–1963 (Alabama): mentre Huntsville collauda i propulsori Saturno per Apollo, lo Stato è epicentro della lotta per i diritti civili — dai Freedom Rides (1961) alla sfida segregazionista del Gov. George Wallace e alla Campagna di Birmingham (primavera–autunno 1963).',
    },
    milestones: [
      { minStep: 32, maxStep: 33, tag: 'Boicottaggio Bus Montgomery (1955–56)' },
      { minStep: 35, maxStep: 37, tag: 'Explorer 1 & NASA Marshall Center (Huntsville)' },
      { minStep: 40, tag: 'Campagna Diritti Civili di Birmingham & Razzi Saturn (1963)' },
    ],
  },
  US_AZ: {
    baseLabel: 'State of Arizona (Phoenix, Tucson & Grand Canyon)',
    e49_52: {
      tag: 'Boom Rame, Irrigazione & Basi SAC',
      note: '1949–1952 (Arizona): la guerra di Corea spinge al massimo l\'estrazione di rame (Morenci, Bisbee) e potenzia le basi USAF di Davis-Monthan (Tucson), Luke e Williams; la rapida diffusione dell\'aria condizionata accelera la crescita di Phoenix.',
    },
    e53_56: {
      tag: 'Elettronica, Motorola & Sen. Barry Goldwater',
      note: '1953–1956 (Arizona): il senatore Barry Goldwater diviene voce di spicco del conservatorismo occidentale mentre Motorola, Hughes Aircraft (Tucson) e il settore elettronico-difensivo trasformano l\'economia della Salt River Valley.',
    },
    e57_60: {
      tag: 'Fort Huachuca, Diga Glen Canyon & Boom Sun Belt',
      note: '1957–1960 (Arizona): avvio dei lavori della diga di Glen Canyon sul fiume Colorado (1956–60) ed espansione missilistica ICBM Titan II attorno a Tucson; forte crescita urbana e industriale della Sun Belt.',
    },
    e61_63: {
      tag: 'Silos Titan II, Sentenza Arizona v. California & Goldwater',
      note: '1961–1963 (Arizona): nel 1963 la Corte Suprema risolve la contesa idrica con la California (Arizona v. California) aprendo la strada al Central Arizona Project, mentre a Tucson diventano operativi i 18 complessi missilistici nucleari Titan II.',
    },
  },
  US_AR: {
    baseLabel: 'State of Arkansas (Little Rock & Bacino Bauxite)',
    e49_52: {
      tag: 'Bauxite Alluminio & Camp Robinson',
      note: '1949–1952 (Arkansas): le miniere di Saline County producono oltre il 90% della bauxite nazionale per i programmi aeronautici della Guerra di Corea mentre prosegue la meccanizzazione agricola del Delta.',
    },
    e53_56: {
      tag: 'Blytheville / Little Rock AFB (SAC)',
      note: '1953–1956 (Arkansas): apertura della grande base strategica di Little Rock AFB (Jacksonville, 1955) e potenziamento di Blytheville AFB per i bombardieri B-47 dello Strategic Air Command.',
    },
    e57_60: {
      tag: 'Crisi della Central High di Little Rock (1957)',
      note: '1957–1960 (Arkansas): nel settembre 1957 il Presidente Eisenhower invia la 101ª Divisione Aviotrasportata a Little Rock per garantire l\'iscrizione dei "Little Rock Nine" contro il blocco del governatore Orval Faubus.',
    },
    e61_63: {
      tag: 'Navigazione Fiume Arkansas & Silos Titan II',
      note: '1961–1963 (Arkansas): installazione dei complessi missilistici Titan II attorno a Little Rock AFB (1962–63) e avanzamento del grande progetto di canalizzazione McClellan–Kerr sul fiume Arkansas.',
    },
    milestones: [
      { minStep: 34, maxStep: 35, tag: 'Crisi Desegregazione Little Rock (Set 1957)' },
    ],
  },
  US_CA: {
    baseLabel: 'State of California (Los Angeles, Bay Area & Mojave)',
    e49_52: {
      tag: 'Corea Logistica, Edwards AFB & Warren',
      note: '1949–1952 (California): i porti di San Francisco, Oakland e San Diego fungono da principale retrovia verso la Guerra di Corea; a Edwards AFB (Mojave) volano i prototipi supersonici mentre l\'industria aerospaziale Lockheed/Douglas esplode.',
    },
    e53_56: {
      tag: 'Silicio (Shockley), Livermore & Disneyland',
      note: '1953–1956 (California): il Lawrence Livermore National Laboratory affianca la ricerca termonucleare (1952); nel 1955–56 Shockley Semiconductor fonda a Palo Alto la futura Silicon Valley mentre il boom demografico trasforma la California del Sud.',
    },
    e57_60: {
      tag: 'Vandenberg ICBM, Jet Civili & Crisi Sacco Nixon',
      note: '1957–1960 (California): da Vandenberg AFB partono i primi satelliti polari Discoverer/Corona (1959) e i missili Atlas/Thor; nel 1958 nasce Fairchild Semiconductor e il circuito integrato, consolidando il primato hi-tech dello Stato.',
    },
    e61_63: {
      tag: '1° Stato per Popolazione, Apollo Aerospazio & Berkeley',
      note: '1961–1963 (California): tra fine 1962 e il 1963 la California supera New York diventando lo Stato più popoloso dell\'Unione; North American Aviation (Downey), Aerojet e JPL/Caltech guidano la costruzione del programma spaziale Apollo e delle sonde Mariner.',
    },
    milestones: [
      { minStep: 39, tag: 'Sorpasso Demografico su NY & Apollo / Mariner JPL (1962–63)' },
    ],
  },
  US_CO: {
    baseLabel: 'State of Colorado (Denver, Cheyenne Mountain & Rocky Flats)',
    e49_52: {
      tag: 'Boom Uranio & Impianto Nucleare Rocky Flats',
      note: '1949–1952 (Colorado): l\'altopiano del Colorado guida l\'estrazione domestica di uranio e nel 1951–52 l\'AEC costruisce vicino a Denver l\'impianto strategico di Rocky Flats per i noccioli di plutonio delle testate atomiche.',
    },
    e53_56: {
      tag: 'Air Force Academy & Ent AFB (CONAD)',
      note: '1953–1956 (Colorado): Colorado Springs diventa baricentro della difesa aerea nordamericana con Ent AFB (1951/54) e la fondazione dell\'U.S. Air Force Academy (1954), mentre Denver vive il boom energetico e federale.',
    },
    e57_60: {
      tag: 'Quartier Generale NORAD & Scavo Cheyenne Mountain',
      note: '1957–1960 (Colorado): nel 1957 nasce a Colorado Springs il comando bi-nazionale USA–Canada NORAD e la Martin Marietta vicino a Denver avvia la produzione dei missili balistici intercontinentali Titan I.',
    },
    e61_63: {
      tag: 'Bunker Nucleare Cheyenne Mountain & Titan II (1961–63)',
      note: '1961–1963 (Colorado): dal maggio 1961 il Genio Militare scava il centro di comando sotterraneo antiatomico del NORAD dentro il granito di Cheyenne Mountain, mentre Denver e Boulder rafforzano i poli federali aerospaziali e climatici.',
    },
  },
  US_CT: {
    baseLabel: 'State of Connecticut (Hartford, Groton & New London)',
    e49_52: {
      tag: 'Chiglia USS Nautilus & Turboventole Pratt & Whitney',
      note: '1949–1952 (Connecticut): ai cantieri Electric Boat di Groton il 14 giugno 1952 il Pres. Truman presiede la posa della chiglia dell\'USS Nautilus (SSN-571), primo sottomarino nucleare della storia; Pratt & Whitney produce i turbogetti J57.',
    },
    e53_56: {
      tag: 'Varo USS Nautilus (1954) & Motore Atomico Sottomarino',
      note: '1953–1956 (Connecticut): il 21 gennaio 1954 a Groton viene varato l\'USS Nautilus ("Underway on nuclear power" il 17 gen 1955), rivoluzionando la guerra sottomarina; avvio della rete stradale Connecticut Turnpike.',
    },
    e57_60: {
      tag: 'Sommergibili Lanciamissili Polaris & Sikorsky',
      note: '1957–1960 (Connecticut): Electric Boat vara i primi sommergibili lanciamissili balistici classe George Washington armati con missili Polaris (1959–60), affiancati dagli elicotteri Sikorsky a Stratford e dai motori Pratt & Whitney.',
    },
    e61_63: {
      tag: 'Flotta SSBN Polaris & Fabbriche Difesa New England',
      note: '1961–1963 (Connecticut): Groton e la base di New London consegnano la spina dorsale della deterrenza sottomarina strategica Polaris (classi Ethan Allen e Lafayette) durante la Crisi di Berlino e Cuba.',
    },
    milestones: [
      { minStep: 31, maxStep: 32, tag: 'Varo & Navigazione Nucleare USS Nautilus (1954–55)' },
    ],
  },
  US_DE: {
    baseLabel: 'State of Delaware (Wilmington & Dover AFB)',
    e49_52: {
      tag: 'DuPont Chimica, Dover AFB MATS & Brown Belton',
      note: '1949–1952 (Delaware): DuPont sviluppa nuove fibre sintetiche (Dacron/Orlon) e gestisce l\'impianto atomico del Savannah River per l\'AEC; dal 1952 Dover AFB diviene grande hub cargo Atlantico del MATS.',
    },
    e53_56: {
      tag: 'Sentenza Belton/Gebhart & Hub Trasporti Dover AFB',
      note: '1953–1956 (Delaware): i casi scolastici del Delaware (Belton v. Gebhart) confluiscono nella storica sentenza Brown v. Board (1954); apertura del ponte Memorial sul fiume Delaware e crescita chimico-automobilistica.',
    },
    e57_60: {
      tag: 'Aerei Cargo C-133 Cargomaster & Polo Corporativo',
      note: '1957–1960 (Delaware): Dover AFB schiera i giganti cargo C-133 Cargomaster per il trasporto intercontinentale NATO/ICBM mentre Wilmington consolida il primato societario e finanziario statunitense.',
    },
    e61_63: {
      tag: 'Tute Spaziali ILC Dover & Terminale Aereo Crisi',
      note: '1961–1963 (Delaware): nel 1962 Dover AFB gestisce il ponte logistico atlantico durante la Crisi di Cuba e funge da scalo per le missioni nazionali; le industrie del Delaware avviano lo sviluppo delle tute spaziali Apollo (ILC Dover).',
    },
  },
  US_DC: {
    baseLabel: 'District of Columbia — Washington D.C.',
    e49_52: {
      tag: 'Firma NATO (1949), NSC-68, Corea & Elezione Eisenhower',
      note: '1949–1952 (Washington D.C.): il 4 aprile 1949 viene firmato a Washington il Patto Atlantico (NATO). Tra 1950 e 1952 la Casa Bianca adotta la dottrina NSC-68, guida l\'intervento ONU in Corea e approva il programma della bomba H; nel nov 1952 Dwight D. Eisenhower vince le elezioni presidenziali (Truman in carica fino al 20 gen 1953).',
    },
    e53_56: {
      tag: 'Presidenza Eisenhower, Brown v. Board & Crisi Suez',
      note: '1953–1956 (Washington D.C.): dal 20 gennaio 1953 Dwight D. Eisenhower guida la politica "New Look" e l\'Armistizio di Corea; il 17 maggio 1954 la Corte Suprema di Earl Warren emette la storica sentenza Brown v. Board of Education; nel 1956 vengono varate l\'Autostrada Interstate e la posizione USA su Ungheria e Suez.',
    },
    e57_60: {
      tag: 'NASA (1958), Crisi U-2 & Elezione JFK (Nov 1960)',
      note: '1957–1960 (Washington D.C.): il 29 luglio 1958 il Congresso istituisce la NASA; tra 1959 e il 4 luglio 1960 entrano in vigore le bandiere USA a 49 e 50 stelle; nel 1960 scoppiano la crisi dell\'aereo-spia U-2 e l\'embargo a Cuba, mentre l\'8 novembre John F. Kennedy è eletto Presidente (Eisenhower resta in carica fino al 20 gen 1961).',
    },
    e61_63: {
      tag: 'Nuova Frontiera JFK, Marcia su Washington & Pres. LBJ',
      note: '1961–1963 (Washington D.C.): dal 20 gennaio 1961 la "Nuova Frontiera" di JFK affronta Muro di Berlino, Baia dei Porci, programma Apollo e Crisi dei Missili d\'ottobre 1962; il 28 agosto 1963 oltre 250.000 persone marciano al Lincoln Memorial ("I Have a Dream"); il 22 novembre 1963, dopo l\'assassinio di Kennedy a Dallas, Lyndon B. Johnson assume la presidenza.',
    },
    milestones: [
      {
        minStep: 38,
        maxStep: 38,
        histTitle: 'District of Columbia — Washington D.C. (Pres. John F. Kennedy · Muro di Berlino & Programma Apollo, 1961)',
        adminTitle: 'United States of America — 35° Pres. John F. Kennedy (dal 20 Gen 1961 · Bandiera 50★)',
        note: '20 Gennaio – 31 Dicembre 1961 (Washington D.C.): insediato John F. Kennedy ("Ask not what your country can do for you"), gli Stati Uniti lanciano l\'Alleanza per il Progresso, i Peace Corps e l\'obiettivo lunare Apollo (25 mag 1961) mentre gestiscono la Baia dei Porci (apr) e la Crisi di Berlino (ago–ott 1961).',
      },
      {
        minStep: 39,
        maxStep: 39,
        histTitle: 'District of Columbia — Washington D.C. (Pres. John F. Kennedy · Crisi Missili di Cuba Ott 1962)',
        adminTitle: 'United States of America — 35° Pres. John F. Kennedy (EXCOMM & Quarantena Cuba Ott 1962)',
        note: '1962 (Washington D.C.): ad ottobre 1962 l\'EXCOMM guidato da JFK alla Casa Bianca affronta i 13 giorni della Crisi dei Missili di Cuba imponendo la quarantena navale e negoziando con Nikita Chruščëv il ritiro dei missili R-12/R-14 in cambio dell\'impegno a non invadere Cuba e del successivo ritiro dei Jupiter da Italia e Turchia.',
      },
      {
        minStep: 40,
        maxStep: 40,
        histTitle: 'District of Columbia — Washington D.C. (Marcia su Washington Ago 1963 · Assassinio JFK → Pres. Lyndon B. Johnson 22 Nov 1963)',
        adminTitle: 'United States of America — 36° Pres. Lyndon B. Johnson (dal 22 Nov 1963, succeduto a J.F. Kennedy)',
        note: '1963 (Washington D.C.): dopo la firma del Trattato sul Bando Parziale ai Test Nucleari (5 ago) e la storica Marcia per il Lavoro e la Libertà guidata da Martin Luther King Jr. (28 ago 1963), l\'assassinio di John F. Kennedy a Dallas il 22 novembre 1963 porta alla Casa Bianca il 36° Presidente Lyndon B. Johnson (l\'Air Force One atterra alla Andrews AFB col nuovo Presidente e le spoglie di JFK).',
      },
      {
        minStep: 41,
        maxStep: 44,
        histTitle: 'District of Columbia — Washington D.C. (Civil Rights Act 2 Lug · Risoluzione Tonchino 7 Ago · Rielezione LBJ 3 Nov 1964)',
        adminTitle: 'United States of America — 36° Pres. Lyndon B. Johnson (Rieletto 3 Nov 1964 · Civil Rights Act · Golfo del Tonchino)',
        note: '1964 (Washington D.C.): il 2 luglio 1964 il Presidente Lyndon B. Johnson firma lo storico Civil Rights Act; il 7 agosto il Congresso approva la Risoluzione del Golfo del Tonchino che autorizza l\'impiego delle forze armate in Sud-Est Asiatico; il 3 novembre 1964 LBJ vince con larghissimo margine su Barry Goldwater lanciando la "Great Society".',
      },
      {
        minStep: 45,
        maxStep: 50,
        histTitle: 'District of Columbia — Washington D.C. (Pres. Lyndon B. Johnson in Carica · Stop Bombardamenti Vietnam 1° Nov · Nixon Eletto)',
        adminTitle: 'United States of America — 36° Pres. Lyndon B. Johnson (in carica fino al 20 Gen 1969)',
        note: '31 Dicembre 1968 (Washington D.C.): il 31 marzo LBJ rinuncia alla ricandidatura dopo l\'Offensiva del Têt e sospende parzialmente i bombardamenti sul Vietnam del Nord (cessazione totale dal 1° novembre 1968); alle elezioni del 5 novembre Richard Nixon sconfigge Hubert Humphrey ma al 31 dicembre 1968 Lyndon B. Johnson è ancora pienamente in carica fino all\'insediamento del 20 gennaio 1969.',
      },
      {
        minStep: 51,
        maxStep: 52,
        histTitle: 'District of Columbia — Washington D.C. (Presidenza Gerald R. Ford dal 9 Ago 1974 · Accordo di Helsinki)',
        adminTitle: 'United States of America — 38° Pres. Gerald R. Ford (9 Ago 1974 – 1975)',
        note: '9 Agosto 1974 – 31 Dicembre 1975 (Washington D.C.): dopo le dimissioni di Richard Nixon per il caso Watergate (9 ago 1974), il 38° Presidente Gerald R. Ford guida gli Stati Uniti con il Segretario di Stato Henry Kissinger (Vertice di Vladivostok nov 1974, Atto Finale CSCE di Helsinki 1° ago 1975 e disimpegno Sinai II).',
      },
      {
        minStep: 53,
        maxStep: 53,
        histTitle: 'District of Columbia — Washington D.C. (Pres. Gerald Ford in Carica · Jimmy Carter Eletto 2 Nov 1976)',
        adminTitle: 'United States of America — 38° Pres. Gerald R. Ford (In carica al 31 Dic 1976 · Insediamento Carter 20 Gen 1977)',
        note: '2 Novembre – 31 Dicembre 1976 (Washington D.C.): nelle elezioni presidenziali del 2 novembre 1976 il democratico Jimmy Carter sconfigge Gerald Ford, ma al 31 dicembre 1976 il 38° Presidente Gerald R. Ford è ancora pienamente in carica alla Casa Bianca fino all\'insediamento del 20 gennaio 1977 (nessun Trattato Torrijos–Carter fino al set 1977).',
      },
      {
        minStep: 54,
        maxStep: 54,
        histTitle: 'District of Columbia — Washington D.C. (39° Pres. Jimmy Carter · Trattati Torrijos–Carter 7 Set 1977)',
        adminTitle: 'United States of America — 39° Pres. Jimmy Carter (Insediato 20 Gen 1977 · Trattati Canale di Panama)',
        note: '20 Gennaio / 7 Settembre – 31 Dicembre 1977 (Washington D.C.): Jimmy Carter presta giuramento come 39° Presidente USA e firma con Omar Torrijos i Trattati sul Canale di Panama (7 sett 1977).',
      },
      {
        minStep: 55,
        maxStep: 55,
        histTitle: 'District of Columbia — Washington D.C. (39° Pres. Jimmy Carter · Accordi di Camp David 17 Set 1978)',
        adminTitle: 'United States of America — 39° Pres. Jimmy Carter (Accordi di Camp David · 17 Set 1978)',
        note: '17 Settembre – 31 Dicembre 1978 (Washington D.C.): il Presidente Jimmy Carter media gli storici Accordi di Camp David tra Egitto e Israele; al 31 dicembre 1978 gli USA riconoscono ancora formalmente Taipei (normalizzazione RPC il 1° gen 1979).',
      },
      {
        minStep: 56,
        maxStep: 56,
        histTitle: 'District of Columbia — Washington D.C. (39° Pres. Jimmy Carter · RPC 1° Gen & Crisi Ostaggi Iran 4 Nov 1979)',
        adminTitle: 'United States of America — 39° Pres. Jimmy Carter (Normalizzazione RPC & Crisi Ostaggi Teheran 1979)',
        note: '1° Gennaio / 4 Novembre – 31 Dicembre 1979 (Washington D.C.): gli USA stabiliscono relazioni diplomatiche con la RPC (1° gen) approvando il Taiwan Relations Act (10 apr), trasferiscono la sovranità sulla Zona del Canale a Panama (1° ott) e affrontano la Crisi degli Ostaggi all\'Ambasciata USA a Teheran (4 nov 1979).',
      },
      {
        minStep: 57,
        maxStep: 57,
        histTitle: 'District of Columbia — Washington D.C. (39° Pres. Jimmy Carter Ancora in Carica · Reagan Eletto 4 Nov · 52 Ostaggi in Iran)',
        adminTitle: 'United States of America — 39° Pres. Jimmy Carter (In Carica fino al 20 Gen 1981 · 52 Ostaggi ancora a Teheran)',
        note: '4 Novembre – 31 Dicembre 1980 (Washington D.C.): pur dopo la vittoria di Ronald Reagan alle elezioni presidenziali del 4 novembre 1980, al 31 dicembre 1980 Jimmy Carter è ancora il 39° Presidente degli Stati Uniti in carica e i 52 ostaggi statunitensi sono tuttora detenuti a Teheran (fino al 20 gennaio 1981).',
      },
      {
        minStep: 58,
        histTitle: 'District of Columbia — Washington D.C. (40° Pres. Ronald Reagan 20 Gen 1981 · Liberazione dei 52 Ostaggi di Teheran)',
        adminTitle: 'United States of America — 40° Pres. Ronald Reagan (Insediato 20 Gen 1981 · Fine Crisi Ostaggi Iran)',
        note: '20 Gennaio – 31 Dicembre 1981 (Washington D.C.): Ronald Reagan presta giuramento come 40° Presidente degli Stati Uniti; pochi minuti dopo, in attuazione degli Accordi di Algeri (19 gen 1981), l’Iran libera tutti i 52 ostaggi statunitensi detenuti a Teheran dal novembre 1979.',
      },
    ],
  },
  US_FL: {
    baseLabel: 'State of Florida (Cape Canaveral, Miami & Key West)',
    e49_52: {
      tag: 'Poligono Missilistico di Cape Canaveral (1950)',
      note: '1949–1952 (Florida): il 24 luglio 1950 dal nuovo poligono atlantico di Cape Canaveral (Bumper 8) viene lanciato il primo razzo della futura capitale spaziale americana; espansione navale di Jacksonville, Pensacola ed Eglin AFB.',
    },
    e53_56: {
      tag: 'Test Vanguard/Atlas & Boom Urbano Miami',
      note: '1953–1956 (Florida): Cape Canaveral e Patrick AFB si ampliano per i collaudi dei missili Redstone, Atlas, Thor e Snark mentre l\'aria condizionata e i flussi turistici fanno esplodere la popolazione costiera della Florida.',
    },
    e57_60: {
      tag: 'Explorer 1 (1958), Basi Missili & Esodo Cubano (1959–60)',
      note: '1957–1960 (Florida): da Cape Canaveral partono Explorer 1 (31 gen 1958, primo satellite USA) e i primi missili Titan/Polaris; dal gennaio 1959 Miami accoglie decine di migliaia di esuli cubani in fuga dal regime di Fidel Castro.',
    },
    e61_63: {
      tag: 'John Glenn (1962), Crisi Missili di Cuba & Key West',
      note: '1961–1963 (Florida): nel 1961 Homestead e Key West diventano la retrovia aeronavale della Baia dei Porci e poi (ott 1962) del blocco navale contro Cuba; il 20 febbraio 1962 John Glenn parte da Cape Canaveral con Friendship 7 per il primo volo orbitale americano (NASA Launch Operations Center / Kennedy Space Center 1962–63).',
    },
    milestones: [
      { minStep: 35, maxStep: 35, tag: 'Lancio Explorer 1 da Cape Canaveral (Gen 1958)' },
      { minStep: 39, maxStep: 39, tag: 'Volo Orbitale John Glenn & Quarantena Cuba (1962)' },
      { minStep: 40, tag: 'Kennedy Space Center (Nov 1963) & Progetto Apollo/Gemini' },
    ],
  },
  US_GA: {
    baseLabel: 'State of Georgia (Atlanta, Marietta & Savannah)',
    e49_52: {
      tag: 'Lockheed Marietta (B-47) & Savannah',
      note: '1949–1952 (Georgia): nel 1951 Lockheed riapre il gigantesco stabilimento aeronautico di Marietta per costruire i bombardieri a reazione B-47 Stratojet e poi i trasporti C-130 Hercules; Fort Benning addestra i quadri per la Corea.',
    },
    e53_56: {
      tag: 'C-130 Hercules, Warner Robins & Nuova Bandiera 1956',
      note: '1953–1956 (Georgia): primo volo del Lockheed C-130 Hercules a Marietta/Burbank (1954–56); nel 1956 l\'Assemblea statale reintroduce l\'emblema confederato nella bandiera della Georgia in reazione a Brown v. Board.',
    },
    e57_60: {
      tag: 'Hub Aviazione Delta & SNCC ad Atlanta (1960)',
      note: '1957–1960 (Georgia): ad Atlanta si consolida la rete aerea Delta/Hartsfield e nell\'aprile 1960 nascono i sit-in studenteschi dello SNCC guidati da giovani leader afroamericani.',
    },
    e61_63: {
      tag: 'Movimento di Albany, Desegregazione & C-141 Starlifter',
      note: '1961–1963 (Georgia): campagne per i diritti civili ad Albany e integrazione pacifica ad Atlanta sotto il sindaco Ivan Allen Jr.; nel dicembre 1963 a Marietta vola per la prima volta il grande trasporto a reazione militare Lockheed C-141 Starlifter.',
    },
  },
  US_ID: {
    baseLabel: 'State of Idaho (Boise, Arco & Piana Snake River)',
    e49_52: {
      tag: 'NRTS Arco — Prima Elettricità Nucleare EBR-I (1951)',
      note: '1949–1952 (Idaho): presso Arco (National Reactor Testing Station), il 20 dicembre 1951 il reattore sperimentale EBR-I genera per la prima volta al mondo energia elettrica da fissione nucleare.',
    },
    e53_56: {
      tag: 'Prototipo Motore Nautilus & Mountain Home AFB',
      note: '1953–1956 (Idaho): ad Arco il reattore prototipo S1W dimostra la propulsione navale per l\'USS Nautilus (1953) e la cittadina di Arco diventa nel 1955 la prima località illuminata da energia nucleare (Borax-III); sviluppo idroelettrico Hells Canyon.',
    },
    e57_60: {
      tag: 'Mountain Home AFB SAC & Missili Titan I',
      note: '1957–1960 (Idaho): potenziamento di Mountain Home AFB per bombardieri strategici e installazione delle postazioni missilistiche Titan I nella piana dello Snake River.',
    },
    e61_63: {
      tag: 'Ricerca Nucleare INEL (Arco) & Legno/Silvicoltura',
      note: '1961–1963 (Idaho): dopo l\'incidente al reattore militare SL-1 ad Arco (gen 1961), il sito prosegue i test su oltre 50 reattori sperimentali mentre Mountain Home AFB entra in allerta nucleare durante la Crisi di Cuba.',
    },
  },
  US_IL: {
    baseLabel: 'State of Illinois (Chicago, Argonne & Grandi Laghi)',
    e49_52: {
      tag: 'Hub Ferroviario/Industriale, Adlai Stevenson & Argonne',
      note: '1949–1952 (Illinois): il governatore dell\'Illinois Adlai Stevenson II è candidato democratico alla presidenza nel 1952; Argonne National Laboratory (Lemont) avvia i progetti dei reattori ad acqua bollente ed energia civile.',
    },
    e53_56: {
      tag: 'Aeroporto O\'Hare, McDonald\'s & Argonne EBWR',
      note: '1953–1956 (Illinois): nel 1955 Chicago inaugura i voli commerciali a O\'Hare e Ray Kroc apre a Des Plaines il primo McDonald\'s in franchising; nel 1956 entra in funzione a Lemont l\'Experimental Boiling Water Reactor.',
    },
    e57_60: {
      tag: 'Via Marittima San Lorenzo (1959), Dresden & Dibattito 1960',
      note: '1957–1960 (Illinois): nel 1959 l\'apertura della St. Lawrence Seaway trasforma il Porto di Chicago in scalo oceanico; nel 1960 entra in esercizio la centrale nucleare di Dresden-1 e gli studi CBS di Chicago ospitano il primo storico dibattito TV Kennedy–Nixon (26 set 1960).',
    },
    e61_63: {
      tag: 'Metropoli Chicago, Ricerca Fermilab Precursore & Siderurgia',
      note: '1961–1963 (Illinois): la macchina politica di Richard J. Daley a Chicago, il polo Caterpillar/John Deere e le acciaierie del Calumet alimentano l\'espansione manifatturiera e le rotte cargo dei Grandi Laghi negli anni Kennedy–Johnson.',
    },
  },
  US_IN: {
    baseLabel: 'State of Indiana (Indianapolis, Gary & South Bend)',
    e49_52: {
      tag: 'Turbogetti Allison, Acciaio Gary & Corea',
      note: '1949–1952 (Indiana): le acciaierie del Calumet (Gary/East Chicago) e i motori a getto/turboelica Allison (Indianapolis) lavorano a pieno regime per le forze ONU in Corea; nel 1952 Truman nazionalizza brevemente le acciaierie suscitando lo stop della Corte Suprema.',
    },
    e53_56: {
      tag: 'Indiana Toll Road & Turbopropulsione Militare',
      note: '1953–1956 (Indiana): Allison Division produce i turboelica T56 per il trasporto militare C-130 Hercules mentre si apre la grande arteria autostradale East-West Toll Road attraverso il Nord dello Stato.',
    },
    e57_60: {
      tag: 'Sciopero Acciaio 1959 & Bunker/Grissom AFB',
      note: '1957–1960 (Indiana): il grande sciopero siderurgico del 1959 colpisce Gary ed East Chicago; la base di Bunker Hill (poi Grissom AFB) ospita i bombardieri strategici supersonici B-58 Hustler dello SAC.',
    },
    e61_63: {
      tag: 'B-58 Hustler SAC & Ristrutturazione Auto South Bend',
      note: '1961–1963 (Indiana): nel dicembre 1963 Studebaker chiude lo storico stabilimento automobilistico di South Bend segnando le prime trasformazioni della Rust Belt, mentre Indianapolis e Gary restano poli metallurgici e motoristici centrali.',
    },
  },
  US_IA: {
    baseLabel: 'State of Iowa (Des Moines, Ames Lab & Corn Belt)',
    e49_52: {
      tag: 'Ames Laboratory AEC & Produzione Agricola Corea',
      note: '1949–1952 (Iowa): la meccanizzazione rurale e i trattori della Corn Belt raddoppiano la produttività di mais e carne suina mentre l\'Ames Laboratory dell\'AEC perfeziona le terre rare e i metalli nucleari puri (torio e uranio).',
    },
    e53_56: {
      tag: 'Collins Radio (Cedar Rapids) & Agroindustria',
      note: '1953–1956 (Iowa): a Cedar Rapids la Collins Radio produce avionica ad alta frequenza per l\'Air Force One e i bombardieri SAC; crescita della lavorazione carni e chimica agricola lungo il Mississippi.',
    },
    e57_60: {
      tag: 'Visita di Nikita Chruščëv (Set 1959)',
      note: '1957–1960 (Iowa): nel settembre 1959 il premier sovietico Nikita Chruščëv visita personalmente le fattorie dell\'Iowa (Coon Rapids) durante lo storico viaggio negli USA su invito di Eisenhower.',
    },
    e61_63: {
      tag: 'Avionica Spaziale Mercury/Apollo & Corn Belt',
      note: '1961–1963 (Iowa): Collins Radio progetta i sistemi di telecomunicazione per le capsule spaziali Mercury e Apollo (NASA) e l\'Ames Lab consolida la ricerca metallurgica sui materiali avanzati.',
    },
  },
  US_KS: {
    baseLabel: 'State of Kansas (Wichita, Topeka & Grandi Pianure)',
    e49_52: {
      tag: 'Boeing Wichita B-47 Stratojet & Grande Alluvione 1951',
      note: '1949–1952 (Kansas): nel 1951 i bombardieri B-47 Stratojet escono in serie da Boeing Wichita ("Capitale Mondiale dell\'Aeronautica") mentre in luglio la catastrofica piena del Kansas River colpisce Topeka e Kansas City.',
    },
    e53_56: {
      tag: 'Sentenza Brown v. Board of Education (Topeka, 1954)',
      note: '1953–1956 (Kansas): il caso promosso a Topeka nel 1951 sfocia il 17 maggio 1954 nella sentenza storica della Corte Suprema Brown v. Board of Education che dichiara incostituzionale la segregazione scolastica; Boeing Wichita avvia l\'allestimento per il B-52.',
    },
    e57_60: {
      tag: 'B-52 Stratofortress Wichita & Silos ICBM Atlas/Titan',
      note: '1957–1960 (Kansas): Wichita produce la flotta principale dei bombardieri B-52G/H e dei velivoli civili Cessna/Beechcraft mentre attorno a Salina (Schilling), Forbes e McConnell AFB vengono scavati silos ICBM Atlas e poi Titan II.',
    },
    e61_63: {
      tag: 'Silos Nucleari Titan II & Centro Aerospaziale Wichita',
      note: '1961–1963 (Kansas): con i 18 complessi missilistici Titan II attivati a McConnell AFB e gli stormi B-52/B-47 in allerta nucleare, il Kansas funge da cerniera strategica dello SAC durante la Crisi dei Missili del 1962.',
    },
    milestones: [
      { minStep: 31, maxStep: 33, tag: 'Sentenza Brown v. Board (Topeka, 17 Mag 1954)' },
    ],
  },
  US_KY: {
    baseLabel: 'Commonwealth of Kentucky (Louisville, Fort Knox & Paducah)',
    e49_52: {
      tag: 'Impianto Arricchimento Uranio di Paducah & Fort Knox',
      note: '1949–1952 (Kentucky): nel 1951–52 l\'AEC avvia presso Paducah il colossale impianto di diffusione gassosa dell\'uranio mentre Fort Knox resta la capitale delle divisioni corazzate e del tesoro aureo USA.',
    },
    e53_56: {
      tag: 'Appliance Park Louisville & Autostrade Kentucky',
      note: '1953–1956 (Kentucky): General Electric inaugura l\'immenso polo di Appliance Park a Louisville segnando l\'industrializzazione della valle dell\'Ohio, accanto alle distillerie e al carbone appalachiano.',
    },
    e57_60: {
      tag: 'Desegregazione Louisville & Basi Fort Campbell',
      note: '1957–1960 (Kentucky): Louisville attua l\'integrazione scolastica pubblica senza disordini; a Fort Campbell viene riattivata la celebre 101ª Divisione Aviotrasportata ("Screaming Eagles").',
    },
    e61_63: {
      tag: '101ª Aviotrasportata, Paducah Nucleare & Coal Belt',
      note: '1961–1963 (Kentucky): Fort Campbell mantiene la 101ª Divisione in pronta reazione per Berlino e Cuba (ott 1962) e Paducah alimenta lo stock strategico nucleare nazionale prima dei tagli di produzione del tardo decennio.',
    },
  },
  US_LA: {
    baseLabel: 'State of Louisiana (New Orleans, Baton Rouge & Golfo)',
    e49_52: {
      tag: 'Offshore Petrolio Golfo & Barksdale AFB SAC',
      note: '1949–1952 (Louisiana): inizia l\'espansione delle prime piattaforme petrolifere offshore nel Golfo del Messico al largo della Louisiana; Barksdale AFB (Shreveport) ospita i comandi strategici dello SAC.',
    },
    e53_56: {
      tag: 'Corridoio Petrochimico Baton Rouge–New Orleans',
      note: '1953–1956 (Louisiana): il basso corso del Mississippi da Baton Rouge a New Orleans diventa uno dei principali corridoi petrolchimici e portuali del pianeta (Esso/Exxon Baton Rouge) grazie anche alle leggi Tidelands sul petrolio sottomarino.',
    },
    e57_60: {
      tag: 'Ponte Lake Pontchartrain & Crisi Scuole New Orleans 1960',
      note: '1957–1960 (Louisiana): nel 1956–58 il traffico sul Golfo accelera e nel novembre 1960 Ruby Bridges entra alla William Frantz Elementary di New Orleans scortata dai Marshall federali tra dure proteste segregazioniste.',
    },
    e61_63: {
      tag: 'NASA Michoud Assembly Facility (Razzi Saturno Apollo)',
      note: '1961–1963 (Louisiana): nel settembre 1961 la NASA acquisisce l\'enorme complesso Michoud di New Orleans affidando a Boeing e Chrysler la fabbricazione dei giganteschi primi stadi S-IC e S-IB del razzo lunare Saturn V / Saturn I.',
    },
  },
  US_ME: {
    baseLabel: 'State of Maine (Loring AFB, Bath Iron Works & Portland)',
    e49_52: {
      tag: 'Costruzione Loring AFB (Limestone SAC) & Bath',
      note: '1949–1952 (Maine): nell\'estremo nord-est nasce Loring AFB (Limestone), la base bombardieri SAC più vicina all\'Europa e alle rotte polari sovietiche; Bath Iron Works costruisce nuovi cacciatorpediniere di scorta.',
    },
    e53_56: {
      tag: 'Bombardieri B-36/B-52 a Loring AFB & Dow AFB',
      note: '1953–1956 (Maine): Loring AFB diviene operativa per i bombardieri nucleari intercontinentali B-36 e poi B-52 dell\'8th Air Force, con depositi speciali atomici a guardia del Corridoio Atlantico.',
    },
    e57_60: {
      tag: 'Basi B-52/Snark (Presque Isle) & Samantha/Musica Cold War',
      note: '1957–1960 (Maine): Presque Isle AFB ospita il primo stormo operativo di missili da crociera intercontinentali SM-62 Snark (1959) mentre il Portsmouth Naval Shipyard (Kittery) passa alla costruzione di sommergibili nucleari d\'attacco.',
    },
    e61_63: {
      tag: 'Sommergibili Nucleari Kittery & Allerta Loring Cuba 1962',
      note: '1961–1963 (Maine): Loring AFB e Dow AFB restano in allerta massima Chrome Dome durante le crisi di Berlino e Cuba; Kittery costruisce e mantiene i sommergibili nucleari della Flotta Atlantica (l\'USS Thresher parte proprio da Portsmouth prima del tragico naufragio dell\'apr 1963).',
    },
  },
  US_MD: {
    baseLabel: 'State of Maryland (Baltimora, Annapolis & Fort Meade NSA)',
    e49_52: {
      tag: 'Fort Meade (Nascita NSA 1952) & Aberdeen Proving Ground',
      note: '1949–1952 (Maryland): il 4 novembre 1952 nasce la National Security Agency (NSA), destinata a insediarsi a Fort Meade; a Baltimora entra in servizio il ponte sulla Baia di Chesapeake (1952) e i cantieri Bethlehem Steel lavorano a pieno ritmo.',
    },
    e53_56: {
      tag: 'HQ NSA Fort Meade & Idrovolanti Martin SeaMaster',
      note: '1953–1956 (Maryland): costruzione del complesso centrale della NSA a Fort Meade e del Bethesda Naval Hospital / NIH nel corridoio scientifico di Washington; Glenn L. Martin sviluppa missili Matador e razzi Vanguard a Middle River.',
    },
    e57_60: {
      tag: 'Razzi Vanguard/Titan (Martin Baltimora) & Goddard NASA',
      note: '1957–1960 (Maryland): nel 1959 apre a Greenbelt il NASA Goddard Space Flight Center per satelliti scientifici e tracciamento globale, mentre Martin Company costruisce a Baltimora i missili Titan per l\'USAF e il programma spaziale.',
    },
    e61_63: {
      tag: 'Goddard Space Center, Fort Meade NSA & Route 40 Desegregazione',
      note: '1961–1963 (Maryland): NSA Fort Meade gestisce la decrittazione e sorveglianza globale durante le crisi di Berlino e Cuba; il Maryland diventa inoltre nodo chiave dei diritti civili lungo l\'asse Baltimora–Washington.',
    },
  },
  US_MA: {
    baseLabel: 'Commonwealth of Massachusetts (Boston, MIT & Route 128)',
    e49_52: {
      tag: 'Sen. JFK (1952), MIT Lincoln Lab & Sistema Whirlwind',
      note: '1949–1952 (Massachusetts): il MIT avvia il progetto informatico real-time Whirlwind e nel 1951 fonda il Lincoln Laboratory per la difesa aerea continentale; nel novembre 1952 il giovane John F. Kennedy è eletto al Senato USA.',
    },
    e53_56: {
      tag: 'Route 128 Hi-Tech, Raytheon & Rete Difesa SAGE',
      note: '1953–1956 (Massachusetts): attorno alla tangenziale Route 128 (Boston) esplode il polo elettronico militare USA (Raytheon, DEC fondata nel 1957); Otis AFB e Hanscom Field guidano l\'allerta radar SAGE e i primi lanci Texas Towers.',
    },
    e57_60: {
      tag: 'DEC PDP-1, Quattro River & Corsa Presidenziale JFK 1960',
      note: '1957–1960 (Massachusetts): a Quincy vengono costruite le navi nucleari di superficie USS Long Beach e Bainbridge; Digital Equipment Corporation rivoluziona l\'informatica interattiva e l\'8 novembre 1960 il senatore del Massachusetts John F. Kennedy è eletto Presidente.',
    },
    e61_63: {
      tag: 'Informatica Apollo MIT Instrumentation Lab & "Camelot"',
      note: '1961–1963 (Massachusetts): il MIT Instrumentation Laboratory (Draper) riceve nel 1961 il primo grande contratto del programma Apollo per progettare il computer di guida lunare; nel novembre 1963 il Massachusetts commemora la scomparsa del proprio figlio alla Casa Bianca.',
    },
  },
  US_MI: {
    baseLabel: 'State of Michigan (Detroit, Motor City & Soo Locks)',
    e49_52: {
      tag: 'Arsenale Corazzati Corea, Detroit Motor City & UAW',
      note: '1949–1952 (Michigan): con lo scoppio della Guerra di Corea Detroit torna a produrre carri armati M46/M47 Patton e camion militari accanto al boom dell\'auto civile; nel 1950 il "Trattato di Detroit" tra GM e UAW (Walter Reuther) fissa il patto sociale del boom industriale.',
    },
    e53_56: {
      tag: 'Big Three Dominio Auto & Ponte Mackinac',
      note: '1953–1956 (Michigan): General Motors, Ford e Chrysler raggiungono picchi record di vendita nella prosperità Eisenhower (1955 oltre 7 milioni di auto); avvio del grande ponte sospeso sullo Stretto di Mackinac.',
    },
    e57_60: {
      tag: 'Inaugurazione Ponte Mackinac (1957) & B-52 Kincheloe/Wurtsmith',
      note: '1957–1960 (Michigan): nel novembre 1957 il Ponte di Mackinac collega fisicamente le due penisole del Michigan; lungo il confine nord le basi USAF di Wurtsmith, Kincheloe e K.I. Sawyer ospitano stormi B-52 dello SAC a guardia delle rotte polari.',
    },
    e61_63: {
      tag: 'Detroit Marcia per la Libertà (Giu 1963) & Motown',
      note: '1961–1963 (Michigan): mentre il settore auto tocca nuovi massimi produttivi e nasce l\'industria discografica Motown, il 23 giugno 1963 125.000 persone partecipano con Martin Luther King Jr. alla grande Walk to Freedom di Detroit, anticipazione della Marcia su Washington.',
    },
  },
  US_MN: {
    baseLabel: 'State of Minnesota (Twin Cities, Mesabi Range & Mayo)',
    e49_52: {
      tag: 'Minerale Ferro Mesabi per Corea & Sperry/ERA Computer',
      note: '1949–1952 (Minnesota): le miniere di ferro del Mesabi Range toccano massimi produttivi per l\'acciaio della Guerra di Corea mentre Engineering Research Associates (St. Paul, ERA 1101/1103) apre la strada all\'informatica per NSA e difesa.',
    },
    e53_56: {
      tag: 'Taconite Mesabi, Univac St. Paul & Humphrey al Senato',
      note: '1953–1956 (Minnesota): inaugurazione dei primi grandi impianti di taconite (Reserve Mining) per rigenerare l\'industria ferrifera del Lago Superiore; il senatore Hubert Humphrey e Orville Freeman guidano il DFL dello Stato.',
    },
    e57_60: {
      tag: 'Control Data Corporation (Seymour Cray) & Porto Duluth 1959',
      note: '1957–1960 (Minnesota): nel 1957 William Norris e Seymour Cray fondano a Minneapolis Control Data Corporation (CDC 1604), pioniera dei supercomputer; nel 1959 l\'apertura della St. Lawrence Seaway collega direttamente il porto di Duluth all\'Atlantico.',
    },
    e61_63: {
      tag: 'Supercomputer CDC 6600 & Elettronica Twin Cities',
      note: '1961–1963 (Minnesota): tra 1961 e il 1963 Seymour Cray completa nei laboratori di Chippewa Falls/Minneapolis il progetto del rivoluzionario CDC 6600 (primo supercomputer commerciale al mondo, 1963–64) mentre Medtronic lancia i primi pacemaker cardiaci.',
    },
  },
  US_MS: {
    baseLabel: 'State of Mississippi (Jackson, Biloxi & Pascagoula)',
    e49_52: {
      tag: 'Keesler AFB & Agricoltura Meccanizzata del Delta',
      note: '1949–1952 (Mississippi): Keesler AFB (Biloxi) diventa il principale centro elettronico e radar dell\'U.S. Air Force mentre la diffusione delle raccoglitrici meccaniche trasforma radicalmente le piantagioni di cotone del Delta.',
    },
    e53_56: {
      tag: 'Omicidio Emmett Till (1955) & White Citizens\' Councils',
      note: '1953–1956 (Mississippi): nell\'agosto 1955 il brutale linciaggio del giovane Emmett Till vicino a Money sconvolge la nazione accelerando il nascente movimento per i diritti civili di fronte alla dura reazione segregazionista statale.',
    },
    e57_60: {
      tag: 'Cantieri Navali Ingalls (Pascagoula) & Sommergibili Nucleari',
      note: '1957–1960 (Mississippi): i cantieri Ingalls di Pascagoula passano alle costruzioni militari complesse ottenendo i primi ordini per sommergibili a propulsione nucleare d\'attacco per la U.S. Navy.',
    },
    e61_63: {
      tag: 'Crisi di Ole Miss (1962), Medgar Evers (1963) & Sito NASA Stennis',
      note: '1961–1963 (Mississippi): nel settembre–ottobre 1962 migliaia di soldati federali intervengono a Oxford per l\'ammissione di James Meredith all\'Università del Mississippi; il 12 giugno 1963 viene assassinato a Jackson il leader NAACP Medgar Evers. Avviati i lavori per il sito di prova NASA dei razzi Saturn V a Hancock County.',
    },
    milestones: [
      { minStep: 39, maxStep: 39, tag: 'Crisi di Ole Miss & James Meredith (Ott 1962)' },
      { minStep: 40, tag: 'Assassinio Medgar Evers (Giu 1963) & Sito Razzi NASA' },
    ],
  },
  US_MO: {
    baseLabel: 'State of Missouri (St. Louis, Kansas City & Whiteman)',
    e49_52: {
      tag: 'Casa di Truman, McDonnell F2H Banshee & Whiteman SAC',
      note: '1949–1952 (Missouri): mentre Harry S. Truman rientra a Independence a fine mandato nel gen 1953, McDonnell Aircraft (St. Louis) produce i caccia a reazione F2H Banshee per le portaerei USA al largo della Corea.',
    },
    e53_56: {
      tag: 'McDonnell F-101 Voodoo & Strutture Aerospaziali',
      note: '1953–1956 (Missouri): a St. Louis McDonnell sviluppa l\'intercettore supersonico F-101 Voodoo e l\'F4H Phantom II; nel 1956 lungo la Route 40 presso St. Charles viene aperto il primo tratto appaltato dell\'Interstate Highway System.',
    },
    e57_60: {
      tag: 'McDonnell Capsule Spaziali Mercury (St. Louis) & Gateway Arch',
      note: '1957–1960 (Missouri): nel gennaio 1959 la NASA affida a McDonnell Aircraft di St. Louis la progettazione e costruzione delle navicelle spaziali del Programma Mercury; prosegue la costruzione del Gateway Arch sulle rive del Mississippi.',
    },
    e61_63: {
      tag: 'Capsule Mercury/Gemini (McDonnell) & 150 Silos Minuteman',
      note: '1961–1963 (Missouri): McDonnell produce tutte le capsule Mercury (Shepard 1961, Glenn 1962) e avvia il programma Gemini per Apollo, mentre attorno a Whiteman AFB (1962–63) vengono scavati 150 silos per missili balistici intercontinentali Minuteman.',
    },
  },
  US_MT: {
    baseLabel: 'State of Montana (Great Falls, Malmstrom AFB & Butte)',
    e49_52: {
      tag: 'Great Falls / Malmstrom AFB & Miniere Rame di Butte',
      note: '1949–1952 (Montana): Great Falls (poi Malmstrom AFB) funge da scalo strategico dei rifornimenti aerei tra il Nord-Ovest e l\'Alaska durante il ponte bellico di Corea, mentre Butte estrae rame per la difesa.',
    },
    e53_56: {
      tag: 'Diga Hungry Horse & Grande Apertura Scavo Berkeley Pit',
      note: '1953–1956 (Montana): nel 1955 l\'Anaconda Copper Mining avvia a Butte lo sfruttamento a cielo aperto del gigantesco Berkeley Pit; completamento idroelettrico di Hungry Horse sulle Montagne Rocciose.',
    },
    e57_60: {
      tag: 'B-52 SAC Glasgow AFB & Preparazione Silos ICBM',
      note: '1957–1960 (Montana): Glasgow AFB accoglie i bombardieri B-52 a guardia della frontiera settentrionale e l\'U.S. Air Force seleziona Malmstrom AFB come prima base al mondo destinata ai nuovi missili ICBM a propellente solido Minuteman.',
    },
    e61_63: {
      tag: 'Prima Ala ICBM Minuteman Operativa al Mondo (1962 — Malmstrom)',
      note: '1961–1963 (Montana): durante i giorni drammatici della Crisi dei Missili di Cuba (ott 1962), i primi 10 missili intercontinentali Minuteman I dello stormo 341st Strategic Missile Wing a Malmstrom AFB entrano in allerta nucleare ("Ace in the Hole"), portati poi a 150 silos nel 1963.',
    },
    milestones: [
      { minStep: 39, tag: 'Primi Missili ICBM Minuteman in Allerta a Malmstrom (Ott 1962)' },
    ],
  },
  US_NE: {
    baseLabel: 'State of Nebraska (Omaha, Offutt AFB — HQ SAC)',
    e49_52: {
      tag: 'Offutt AFB (Omaha) Quartier Generale Globale dello SAC',
      note: '1949–1952 (Nebraska): insediato nel novembre 1948, lo Strategic Air Command guidato dal Gen. Curtis LeMay dirige da Offutt AFB (Omaha) la flotta nucleare globale USA costruendo il grande bunker sotterraneo di comando.',
    },
    e53_56: {
      tag: 'Bunker Nucleare Offutt AFB & Dottrina Massiccia Rappresaglia',
      note: '1953–1956 (Nebraska): Offutt AFB coordina la deterrenza atomica intercontinentale sotto Eisenhower/Dulles mentre a Lincoln vengono ultimati gli impianti e le basi di appoggio B-47/KC-97 nella valle del Platte.',
    },
    e57_60: {
      tag: 'Comando Unificato SIOP & Pronti Silos Atlas attorno Lincoln/Offutt',
      note: '1957–1960 (Nebraska): ad Offutt AFB entra in servizio il centro di comando integrato SIOP/Looking Glass in volo continuo (dal 1961) e attorno a Offutt e Lincoln AFB sorgono i complessi missilistici ICBM Atlas D/E/F.',
    },
    e61_63: {
      tag: 'SAC "Looking Glass" & Rete Atlas-F nella Crisi di Cuba 1962',
      note: '1961–1963 (Nebraska): durante la Crisi di Berlino (1961) e la Crisi dei Missili di Cuba (ott 1962), il Gen. Thomas Power comanda da Offutt AFB il massimo stato d\'allerta DEFCON 2 della flotta B-52 e dei missili ICBM statunitensi.',
    },
    milestones: [
      { minStep: 39, tag: 'Offutt AFB HQ SAC — Allerta Nucleare DEFCON 2 (Ott 1962)' },
    ],
  },
  US_NV: {
    baseLabel: 'State of Nevada (Las Vegas, Nevada Test Site & Reno)',
    e49_52: {
      tag: 'Apertura Nevada Test Site (1951) — Test Atomici Atmosferici',
      note: '1949–1952 (Nevada): nel dicembre 1950–gennaio 1951 l\'AEC apre il Nevada Proving Ground (Yucca Flat, 100 km da Las Vegas), dando avvio a decine di detonazioni atomiche atmosferiche (Ranger, Buster-Jangle, Tumbler-Snapper).',
    },
    e53_56: {
      tag: 'Teapot, Area 51 (U-2, 1955) & Strip di Las Vegas',
      note: '1953–1956 (Nevada): nel 1955 presso Groom Lake ("Area 51") la CIA e Lockheed Skunk Works collaudano in gran segreto il ricognitore ad alta quota U-2 mentre le detonazioni di Yucca Flat diventano visibili dai nuovi casinò di Las Vegas.',
    },
    e57_60: {
      tag: 'Operazione Plumbbob (1957) & Primo Test Nucleare Sotterraneo (Rainier)',
      note: '1957–1960 (Nevada): il 19 settembre 1957 il test Rainier inaugura le esplosioni nucleari interamente sotterranee; nel 1958–60 vige la moratoria sui test interrotta poi dall\'URSS nel 1961 mentre prosegue l\'ascesa segreta a Nellis/Groom Lake (A-12).',
    },
    e61_63: {
      tag: 'Test Sotterranei (Post-Bando Ago 1963) & Collaudi Segreti A-12',
      note: '1961–1963 (Nevada): ripresi i test nel 1961–62 (incluso il cratere Sedan da 104 kt), dopo il Trattato sul Bando Parziale del 5 agosto 1963 il Nevada Test Site esegue esclusivamente test sotterranei; ad Area 51 vola in segreto il ricognitore supersonico Lockheed A-12 (Mach 3+).',
    },
  },
  US_NH: {
    baseLabel: 'State of New Hampshire (Concord, Portsmouth & Pease AFB)',
    e49_52: {
      tag: 'Prime Primarie Presidenziali (1952) & Portsmouth Navy Yard',
      note: '1949–1952 (New Hampshire): nel marzo 1952 il New Hampshire inaugura le moderne primarie presidenziali popolari (vittoria di Eisenhower su Taft e sorpresa Kefauver su Truman); avvio della costruzione di Pease AFB.',
    },
    e53_56: {
      tag: 'Pease AFB (Bombardieri SAC) & Transizione Tessile/Hi-Tech',
      note: '1953–1956 (New Hampshire): nel 1956 entra in servizio Pease AFB (Portsmouth) con i bombardieri medi e poi B-47 dello SAC mentre l\'economia passa dal vecchio settore tessile (Manchester) a elettronica, meccanica e turismo montano.',
    },
    e57_60: {
      tag: 'Sanders Associates Difesa & Elettronica Nashua',
      note: '1957–1960 (New Hampshire): crescita della difesa elettronica attorno a Nashua e Manchester (Sanders Associates) e dei sommergibili d\'attacco atomici costruiti al cantiere navale dirimpettaio di Portsmouth.',
    },
    e61_63: {
      tag: 'Alan Shepard (Primo Americano nello Spazio) & Pease SAC',
      note: '1961–1963 (New Hampshire): il 5 maggio 1961 l\'astronauta originario di Derry (NH) Alan Shepard diviene il primo statunitense nello spazio (Freedom 7); Pease AFB resta in allerta SAC B-47 per l\'Atlantico del Nord durante le crisi 1961–62.',
    },
  },
  US_NJ: {
    baseLabel: 'State of New Jersey (Newark, Bell Labs & McGuire AFB)',
    e49_52: {
      tag: 'Transistor Bell Labs (Murray Hill), NJ Turnpike & Fort Dix',
      note: '1949–1952 (New Jersey): i Bell Telephone Laboratories (Murray Hill) sviluppano il transistor a giunzione per l\'era elettronica; nel 1951–52 apre la moderna autostrada a pedaggio New Jersey Turnpike collegando New York e Filadelfia.',
    },
    e53_56: {
      tag: 'Celle Solari Bell Labs (1954), Cavi Transatlantici & McGuire AFB',
      note: '1953–1956 (New Jersey): nel 1954 i Bell Labs presentano la prima cella fotovoltaica al silicio pratica; McGuire AFB si potenzia come principale scalo cargo transatlantico militare MATS verso Europa e basi artiche.',
    },
    e57_60: {
      tag: 'Primo Laser Ottico/Maser Bell Labs & Satellite Echo 1 / TIROS',
      note: '1957–1960 (New Jersey): a Princeton (RCA Astro Electronics) nasce nel 1960 il primo satellite meteorologico al mondo TIROS-1, affiancato dalle ricerche Bell Labs di Holmdel/Murray Hill su comunicazioni satellitari e maser/laser.',
    },
    e61_63: {
      tag: 'Satellite Telstar 1 (Bell Labs, Lug 1962) & Corridoio Farmaceutico',
      note: '1961–1963 (New Jersey): il 10 luglio 1962 Bell Labs (Murray Hill) e NASA lanciano Telstar 1, primo satellite attivo per trasmissioni TV transatlantiche in diretta; nel 1963 l\'industria chimico-farmaceutica e portuale del New Jersey tocca nuovi record produttivi.',
    },
  },
  US_NM: {
    baseLabel: 'State of New Mexico (Los Alamos, Sandia & White Sands)',
    e49_52: {
      tag: 'Los Alamos Bomba H (1952), Sandia Lab & Grants Uranio',
      note: '1949–1952 (New Mexico): Los Alamos e i neoistituiti Sandia National Laboratories (Albuquerque, 1949) progettano le prime armi termonucleari (test Ivy Mike nov 1952) mentre nel 1950 a Grants viene scoperto un enorme giacimento di uranio.',
    },
    e53_56: {
      tag: 'Capitale Nucleare & Missilistica (White Sands / Holloman)',
      note: '1953–1956 (New Mexico): a White Sands e Holloman AFB proseguono i test di razzi ad alta quota, capsule fisiologiche (Col. John Stapp su slitte supersoniche) e armamenti tattici mentre l\'uranio del New Mexico domina il mercato USA.',
    },
    e57_60: {
      tag: 'Test Stratosferici Project Manhigh / Excelsior & Kirtland',
      note: '1957–1960 (New Mexico): sopra il deserto del New Mexico (Holloman AFB) Joseph Kittinger stabilisce nel 1959–60 i record mondiali di lancio stratosferico (31.300 m) aprendo la strada al volo umano spaziale.',
    },
    e61_63: {
      tag: 'Laboratorio Testate nucleari Los Alamos/Sandia & Silos Atlas',
      note: '1961–1963 (New Mexico): Los Alamos e Sandia proseguono i test nucleari strategici e i sensori spaziali Vela (1963) per verificare il rispetto del Trattato sul Bando Parziale, mentre Walker AFB (Roswell) ospita 12 silos ICBM Atlas-F.',
    },
  },
  US_NY: {
    baseLabel: 'State of New York (New York City, Sede ONU & Hudson)',
    e49_52: {
      tag: 'Palazzo di Vetro ONU (1951–52), Wall Street & Levittown',
      note: '1949–1952 (New York): completato nel 1951–52 il Palazzo di Vetro sull\'East River, New York diviene la sede permanente delle Nazioni Unite; il boom suburbano (Levittown) e l\'industria di Wall Street consolidano il primato finanziario mondiale.',
    },
    e53_56: {
      tag: 'IBM Computing Revolution & New York Thruway',
      note: '1953–1956 (New York): IBM (Armonk / Poughkeepsie) lancia i computer a valvole serie 701/704 e il Fortran; entra in servizio la grande arteria Governor Thomas E. Dewey Thruway tra New York City e i Grandi Laghi.',
    },
    e57_60: {
      tag: 'Via San Lorenzo (1959), Gov. Rockefeller & Crisi ONU 1960',
      note: '1957–1960 (New York): dal 1959 Nelson Rockefeller guida lo Stato; nel settembre 1960 l\'Assemblea Generale dell\'ONU a Manhattan vede riuniti contemporaneamente Eisenhower, Chruščëv, Castro, Nasser, Nehru e Tito nel pieno culmine della Guerra Fredda.',
    },
    e61_63: {
      tag: 'Grumman Modulo Lunare Apollo (Long Island) & IBM System/360',
      note: '1961–1963 (New York): nel novembre 1962 la NASA assegna alla Grumman di Bethpage (Long Island) il contratto per il Modulo Lunare (LEM) di Apollo; all\'ONU Adlai Stevenson smaschera i missili sovietici a Cuba (ott 1962) mentre IBM prepara la rivoluzione mainframe System/360.',
    },
    milestones: [
      { minStep: 28, maxStep: 29, tag: 'Sede Permanente Palazzo ONU Manhattan (1951–52)' },
      { minStep: 39, maxStep: 39, tag: 'Scontro Adlai Stevenson–Zorin all\'ONU & Contratto LEM Grumman (Ott–Nov 1962)' },
    ],
  },
  US_NC: {
    baseLabel: 'State of North Carolina (Raleigh, Charlotte & Research Triangle)',
    e49_52: {
      tag: 'Fort Bragg (82ª Aviotrasportata) & Boom Tessile/Tabacco',
      note: '1949–1952 (North Carolina): Fort Bragg diviene centro d\'addestramento della 82ª Aviotrasportata e nel 1952 vi nascono gli U.S. Army Special Forces ("Berretti Verdi"); continua l\'espansione tessile del Piedmont.',
    },
    e53_56: {
      tag: 'Seymour Johnson SAC & Espansione Universitaria',
      note: '1953–1956 (North Carolina): Seymour Johnson AFB e Camp Lejeune consolidano l\'apparato militare atlantico mentre lo Stato investe nelle grandi arterie viarie e nella ricerca accademica (Duke, UNC, NC State).',
    },
    e57_60: {
      tag: 'Research Triangle Park (1959) & Sit-In di Greensboro (Feb 1960)',
      note: '1957–1960 (North Carolina): nel 1959 nasce il celebre Research Triangle Park tra Raleigh, Durham e Chapel Hill; il 1° febbraio 1960 quattro studenti afroamericani danno avvio al movimento nazionale dei sit-in al bancone Woolworth di Greensboro.',
    },
    e61_63: {
      tag: 'Berretti Verdi (Fort Bragg), Research Triangle & Diritti Civili',
      note: '1961–1963 (North Carolina): Fort Bragg espande i reparti Special Forces sostenuti dal Presidente Kennedy per le operazioni controinsurrezionali (Vietnam/America Latina) e nella Crisi di Cuba 1962 l\'82ª Aviotrasportata entra in allerta immediata di sbarco.',
    },
    milestones: [
      { minStep: 37, maxStep: 37, tag: 'Sit-In Studenteschi di Greensboro (Feb 1960)' },
    ],
  },
  US_ND: {
    baseLabel: 'State of North Dakota (Bismarck, Minot & Grand Forks)',
    e49_52: {
      tag: 'Scoperta Petrolio Williston Basin (1951) & Diga Garrison',
      note: '1949–1952 (North Dakota): nell\'aprile 1951 il pozzo Clarence Iverson vicino a Tioga inaugura il grande boom petrolifero del bacino di Williston; prosegue l\'edificazione della gigantesca diga di Garrison sul Missouri.',
    },
    e53_56: {
      tag: 'Completamento Garrison Dam & Avvio Basi SAC Minot/Grand Forks',
      note: '1953–1956 (North Dakota): nel 1953–56 entra in funzione la diga di Garrison (Lago Sakakawea) e l\'USAF avvia la costruzione delle nuove super-basi strategiche di Minot e Grand Forks per i bombardieri B-52 e intercettori artici.',
    },
    e57_60: {
      tag: 'Stormi B-52 Minot / Grand Forks (SAC Polare)',
      note: '1957–1960 (North Dakota): Minot AFB e Grand Forks AFB ospitano stormi di bombardieri intercontinentali B-52 e aerocisterne KC-135 lungo l\'asse polare verso l\'Unione Sovietica.',
    },
    e61_63: {
      tag: 'Centinaia di Silos ICBM Minuteman (Minot 1962–63)',
      note: '1961–1963 (North Dakota): tra 1962 e fine 1963 l\'USAF attiva 150 silos missilistici nucleari Minuteman attorno a Minot AFB e avvia gli scavi a Grand Forks, rendendo il North Dakota uno dei pilastri della deterrenza ICBM USA.',
    },
  },
  US_OH: {
    baseLabel: 'State of Ohio (Cleveland, Wright-Patterson & Columbus)',
    e49_52: {
      tag: 'Wright-Patterson USAF R&D, Acciaio & Gomma Akron',
      note: '1949–1952 (Ohio): Wright-Patterson AFB (Dayton) dirige la ricerca aerospaziale USAF per i velivoli supersonici e la Guerra di Corea; Cleveland, Youngstown e Akron lavorano a pieno carico tra acciaio e pneumatici.',
    },
    e53_56: {
      tag: 'Impianto Uranium Portsmouth & Ohio Turnpike',
      note: '1953–1956 (Ohio): tra 1952 e 1956 entra in esercizio a Piketon (Portsmouth Gaseous Diffusion Plant) il terzo grande impianto statunitense d\'arricchimento dell\'uranio; apre la Ohio Turnpike (1955).',
    },
    e57_60: {
      tag: 'Selezione Astronauti Mercury (W-P AFB) & NASA Lewis',
      note: '1957–1960 (Ohio): a Cleveland il laboratorio NACA confluisce nel NASA Lewis Research Center per la propulsione spaziale a idrogeno liquido (razzi Centaur); a Wright-Patterson vengono eseguiti test aeromedici per i primi 7 astronauti Mercury.',
    },
    e61_63: {
      tag: 'John Glenn (Figlio dell\'Ohio), Propulsione Centaur & Industria',
      note: '1961–1963 (Ohio): il 20 febbraio 1962 l\'astronauta nativo di New Concord (Ohio) John Glenn diventa il primo americano in orbita; nel novembre 1963 il razzo Atlas-Centaur progettato al NASA Lewis di Cleveland compie il primo volo riuscito a idrogeno liquido.',
    },
  },
  US_OK: {
    baseLabel: 'State of Oklahoma (Oklahoma City, Tinker AFB & Tulsa)',
    e49_52: {
      tag: 'Tinker AFB (Manutenzione B-29/B-36 Corea) & Tulsa Oil',
      note: '1949–1952 (Oklahoma): Tinker AFB (Oklahoma City) diventa il maggiore polo di manutenzione per bombardieri e trasporti militari impegnati in Corea, mentre Tulsa si conferma "Capitale Mondiale del Petrolio".',
    },
    e53_56: {
      tag: 'Turner Turnpike, Fort Sill Missili & B-47/B-52 Logistica',
      note: '1953–1956 (Oklahoma): Fort Sill (Lawton) espande la scuola d\'artiglieria ai missili tattici nucleari Honest John e Corporal; inaugurazione della Turner Turnpike e integrazione industriale aerospaziale.',
    },
    e57_60: {
      tag: 'Sit-In di Oklahoma City (1958) & B-52 Clinton-Sherman/Altus',
      note: '1957–1960 (Oklahoma): nell\'agosto 1958 Clara Luper e giovani attivisti dell\'NAACP conducono i primi sit-in di massa a Oklahoma City (Katz Drug Store); Altus e Clinton-Sherman AFB schierano bombardieri B-52 e missili Atlas-F.',
    },
    e61_63: {
      tag: 'Canale Navigabile Arkansas–Tulsa & Silos Atlas-F Altus',
      note: '1961–1963 (Oklahoma): ad Altus AFB entrano in servizio 12 silos missilistici intercontinentali Atlas-F operativi durante la Crisi di Cuba del 1962, mentre cresce l\'industria aerospaziale e petrolchimica dello Stato.',
    },
  },
  US_OR: {
    baseLabel: 'State of Oregon (Portland, Columbia Basin & Tektronix)',
    e49_52: {
      tag: 'Dighe sul Fiume Columbia & Ricostruzione Post-Vanport',
      note: '1949–1952 (Oregon): avanzano le dighe federali McNary e Detroit sul bacino del Columbia per controllare le piene ed espandere l\'idroelettrico a basso costo; Tektronix (Beaverton) lancia oscilloscopi di precisione leader mondiali.',
    },
    e53_56: {
      tag: 'The Dalles Dam, Silvicoltura & Elettronica Nord-Ovest',
      note: '1953–1956 (Oregon): la costruzione di The Dalles Dam e il boom edilizio nazionale alimentano l\'industria del legname dell\'Oregon e fonderie d\'alluminio lungo il Columbia.',
    },
    e57_60: {
      tag: 'Centenario Statale (1959), Sen. Wayne Morse & Alta Tecnologia',
      note: '1957–1960 (Oregon): nel 1959 l\'Oregon celebra il centenario dell\'Unione con forte crescita di Tektronix ed elettronica strumentale; il senatore Wayne Morse guida posizioni riformatrici al Congresso.',
    },
    e61_63: {
      tag: 'Tempesta del Columbus Day (1962) & Idroelettrico Pacifico',
      note: '1961–1963 (Oregon): nell\'ottobre 1962 il potente tifone extratropicale di Columbus Day colpisce la costa del Pacifico nord-occidentale (abbattendo miliardi di piedi cubi di legname); prosegue la cooperazione energetica con il Canada sul Columbia.',
    },
  },
  US_PA: {
    baseLabel: 'Commonwealth of Pennsylvania (Pittsburgh, Filadelfia & Shippingport)',
    e49_52: {
      tag: 'UNIVAC I (Filadelfia, 1951) & Reattore Sottomarino Westinghouse',
      note: '1949–1952 (Pennsylvania): a Filadelfia Eckert-Mauchly (Remington Rand) consegna nel 1951 l\'UNIVAC I, primo computer commerciale USA; presso Pittsburgh Westinghouse sviluppa i reattori nucleari navali mentre le acciaierie lavorano per la Corea.',
    },
    e53_56: {
      tag: 'Vaccino Salk (Pittsburgh, 1955) & Nascita Nuclear Power',
      note: '1953–1956 (Pennsylvania): nel 1954–55 all\'Università di Pittsburgh Jonas Salk mette a punto e dichiara sicuro il vaccino contro la poliomielite; a Shippingport iniziano i lavori per la prima centrale nucleare commerciale USA.',
    },
    e57_60: {
      tag: 'Centrale Nucleare Shippingport (1957) & Superportaerei Philadelphia',
      note: '1957–1960 (Pennsylvania): nel dicembre 1957 entra in rete presso Pittsburgh Shippingport Atomic Power Station, prima centrale elettronucleare commerciale americana su larga scala; il Philadelphia Navy Yard costruisce la portaerei USS Kitty Hawk.',
    },
    e61_63: {
      tag: 'Acciaio, Crisi Industriali & Sentenza Abington School District (1963)',
      note: '1961–1963 (Pennsylvania): Filadelfia e Pittsburgh attraversano la transizione tecnologica da siderurgia e carbone tradizionale verso chimica, ingegneria nucleare Westinghouse e servizi medici avanzati.',
    },
    milestones: [
      { minStep: 34, maxStep: 35, tag: 'Centrale Nucleare di Shippingport & Rinascita Pittsburgh (1957–58)' },
    ],
  },
  US_RI: {
    baseLabel: 'State of Rhode Island (Providence, Newport & Quonset Point)',
    e49_52: {
      tag: 'Flotta Atlantica Newport & Naval Air Station Quonset Point',
      note: '1949–1952 (Rhode Island): Newport ospita lo snodo operativo dei cacciatorpediniere della U.S. Atlantic Fleet e il Naval War College per le dottrine NATO nel Nord Atlantico.',
    },
    e53_56: {
      tag: 'Patto Atlantico Navale, Quonset Point & Uragano Carol (1954)',
      note: '1953–1956 (Rhode Island): dopo il devastante uragano Carol del 1954 a Providence vengono progettate moderne barriere contro le mareggiate; Quonset Point e Davisville addestrano i Seabees e le portaerei antisommergibile.',
    },
    e57_60: {
      tag: 'Task Force Antisommergibile (ASW) & Riconversione Manifattura',
      note: '1957–1960 (Rhode Island): Newport e Quonset Point guidano il pattugliamento antisommergibile atlantico contro la crescente flotta sottomarina sovietica; l\'economia statale si diversifica dal tessile alla meccanica navale e gioielleria.',
    },
    e61_63: {
      tag: 'Ritiro Estivo JFK a Newport (Hammersmith Farm) & Flotta Cuba',
      note: '1961–1963 (Rhode Island): Newport ospita la "Casa Bianca Estiva" della famiglia Kennedy (Hammersmith Farm); nell\'ottobre 1962 decine di cacciatorpediniere della base di Newport salpano per imporre la quarantena navale attorno a Cuba.',
    },
  },
  US_SC: {
    baseLabel: 'State of South Carolina (Columbia, Savannah River & Charleston)',
    e49_52: {
      tag: 'Impianto Nucleare Savannah River (Trizio/Plutonio) & Briggs',
      note: '1949–1952 (South Carolina): nel 1950–52 l\'AEC e DuPont costruiscono su 800 km² lungo il fiume Savannah (Aiken) il colossale Savannah River Plant per produrre trizio e plutonio destinati all\'arsenale termonucleare.',
    },
    e53_56: {
      tag: 'Sentenza Briggs v. Elliott, Savannah River & Strom Thurmond',
      note: '1953–1956 (South Carolina): il ricorso scolastico Briggs v. Elliott (Clarendon County) diviene uno dei pilastri della sentenza Brown v. Board (1954); il senatore Strom Thurmond guida l\'opposizione sudista del Manifesto del Sud (1956).',
    },
    e57_60: {
      tag: 'Base Sommergibili Polaris a Charleston & Bomba Mark 39',
      note: '1957–1960 (South Carolina): il cantiere e arsenale navale di Charleston viene designato porto atlantico primario per i sottomarini strategici nucleari Polaris mentre l\'industria tessile del Piedmont continua a espandersi.',
    },
    e61_63: {
      tag: 'Integrazione Clemson (Harvey Gantt, 1963) & Charleston Polaris',
      note: '1961–1963 (South Carolina): nel gennaio 1963 Harvey Gantt diviene il primo studente afroamericano ammesso pacificamente a Clemson University segnando l\'avvio dell\'integrazione universitaria statale; Charleston gestisce i depositi e l\'appoggio ai sottomarini balistici USA.',
    },
  },
  US_SD: {
    baseLabel: 'State of South Dakota (Pierre, Ellsworth AFB & Missouri Dams)',
    e49_52: {
      tag: 'Ellsworth AFB (B-36 SAC) & Dighe Fort Randall/Oahe',
      note: '1949–1952 (South Dakota): Rapid City AFB (ridenominata Ellsworth AFB nel 1953) ospita i bombardieri strategici intercontinentali B-36; avanzano le grandi dighe di sbarramento Fort Randall e Oahe sul fiume Missouri.',
    },
    e53_56: {
      tag: 'Mount Rushmore & Stormi Atomici Ellsworth AFB',
      note: '1953–1956 (South Dakota): completamento dei bacini idroelettrici sul Missouri ed espansione di Ellsworth AFB come base di punta dello Strategic Air Command nelle Grandi Pianure settentrionali.',
    },
    e57_60: {
      tag: 'Bombardieri B-52 a Ellsworth & Diga Oahe',
      note: '1957–1960 (South Dakota): ad Ellsworth AFB arrivano i bombardieri a reazione intercontinentali B-52 e le aerocisterne KC-135, affiancati dai primi complessi missilistici Titan I attorno alle Black Hills.',
    },
    e61_63: {
      tag: 'Silos ICBM Minuteman (150 Unità) & Operatività Oahe Dam',
      note: '1961–1963 (South Dakota): inaugurata nel 1962 la diga di Oahe (Pres. Kennedy) per l\'energia del Nord-Ovest; tra il 1962 e il 1963 attorno a Ellsworth AFB sorgono 150 silos per missili balistici intercontinentali Minuteman.',
    },
  },
  US_TN: {
    baseLabel: 'State of Tennessee (Nashville, Oak Ridge ORNL & Memphis)',
    e49_52: {
      tag: 'Oak Ridge ORNL, AEDC Tullahoma & Elezione Estes Kefauver',
      note: '1949–1952 (Tennessee): mentre l\'AEDC di Tullahoma collauda motori supersonici, l\'Oak Ridge National Laboratory sviluppa reattori e separazione isotopica per l\'era termonucleare e il senatore Estes Kefauver guida le inchieste nazionali sul crimine.',
    },
    e53_56: {
      tag: 'Desegregazione di Clinton (1956), Sun Records & TVA',
      note: '1953–1956 (Tennessee): nel 1956 la Guardia Nazionale tutela i primi studenti afroamericani integrati alla Clinton High School (primo liceo statale del Sud); a Memphis (Sun Records, Elvis Presley) esplode il rock and roll mentre la TVA alimenta il complesso atomico di Oak Ridge.',
    },
    e57_60: {
      tag: 'Sit-In di Nashville (1960) & Reattori di Ricerca Oak Ridge',
      note: '1957–1960 (Tennessee): nella primavera 1960 John Lewis, Diane Nash e gli studenti di Fisk/Nashville conquistano la storica desegregazione dei locali pubblici cittadini tramite sit-in nonviolenti; Oak Ridge potenzia la ricerca fisica ed energetica.',
    },
    e61_63: {
      tag: 'Centro Aerodinamico Arnold (Apollo), TVA & Oak Ridge',
      note: '1961–1963 (Tennessee): le enormi gallerie del vento dell\'Arnold Engineering Development Center (Tullahoma) collaudano le capsule spaziali e gli stadi Saturno per la NASA mentre Oak Ridge conduce ricerche su reattori autofertilizzanti avanzati.',
    },
  },
  US_TX: {
    baseLabel: 'State of Texas (Austin, Houston MSC & Carswell)',
    e49_52: {
      tag: 'Carswell AFB B-36, Bell Elicotteri & Petrochimica Golfo',
      note: '1949–1952 (Texas): Fort Worth (Convair B-36 e Bell Helicopter dal 1951) guida la produzione strategica della Guerra di Corea; lungo la costa del Golfo si moltiplicano raffinerie e petrolchimici.',
    },
    e53_56: {
      tag: 'Texas Instruments (Transistor al Silicio 1954) & B-58 Hustler',
      note: '1953–1956 (Texas): nel 1954 a Dallas la Texas Instruments produce il primo transistor al silicio commerciale e la prima radio tascabile a transistor; a Fort Worth Convair costruisce il primo bombardiere supersonico Mach 2 B-58 Hustler (primo volo nov 1956).',
    },
    e57_60: {
      tag: 'Circuito Integrato Kilby (Dallas 1958) & Lyndon Johnson (Ticket 1960)',
      note: '1957–1960 (Texas): nel settembre 1958 Jack Kilby inventa a Dallas (Texas Instruments) il circuito integrato, pietra angolare della microelettronica; il leader del Senato texano Lyndon B. Johnson viene eletto Vicepresidente USA nel novembre 1960 insieme a JFK.',
    },
    e61_63: {
      tag: 'Houston Manned Spacecraft Center (NASA) & Assassinio JFK a Dallas (22 Nov 1963)',
      note: '1961–1963 (Texas): nel settembre 1961 Houston viene scelta come sede del Manned Spacecraft Center (controllo missione Gemini/Apollo). Il 22 novembre 1963 il Presidente John F. Kennedy viene assassinato a Dealey Plaza (Dallas): a bordo dell\'Air Force One a Love Field, Lyndon B. Johnson giura come 36° Presidente USA.',
    },
    milestones: [
      { minStep: 35, maxStep: 35, tag: 'Invenzione Circuito Integrato Jack Kilby (Dallas, 1958)' },
      { minStep: 38, maxStep: 39, tag: 'NASA Houston Space Center ("Houston" Apollo · 1961–62)' },
      { minStep: 40, tag: 'Assassinio JFK a Dallas & Giuramento LBJ a Love Field (22 Nov 1963)' },
    ],
  },
  US_UT: {
    baseLabel: 'State of Utah (Salt Lake City, Hill AFB & Thiokol)',
    e49_52: {
      tag: 'Hill AFB Logistica Jet Corea & Uranio Moab',
      note: '1949–1952 (Utah): Hill AFB (Ogden) diventa il principale polo USAF di manutenzione e revisione per caccia a reazione in partenza per la Corea; attorno a Moab esplode la corsa all\'uranio dell\'Altopiano del Colorado.',
    },
    e53_56: {
      tag: 'Thiokol Propellenti Solidi (Brigham City) & Geneva Steel',
      note: '1953–1956 (Utah): nel 1956 Thiokol Chemical avvia nella contea di Box Elder gli impianti per motori a razzo a propellente solido che trasformeranno la missilistica balistica strategica statunitense.',
    },
    e57_60: {
      tag: 'Motori Minuteman (Thiokol) & Hercules Bacchus',
      note: '1957–1960 (Utah): Thiokol, Hercules (Magna) e Sperry Utah costruiscono i propulsori principali dei missili intercontinentali Minuteman e dei missili navali Polaris facendo dell\'area Salt Lake–Ogden un hub missilistico chiave.',
    },
    e61_63: {
      tag: 'Diga Flaming Gorge, Razzi Minuteman & Kennecott Bingham Canyon',
      note: '1961–1963 (Utah): l\'asse aerospaziale dello Wasatch Front (Thiokol/Hercules/Hill AFB) produce gli stadi a propellente solido della nuova flotta strategica Minuteman mentre nel 1962–63 inizia l\'invaso di Flaming Gorge sul Green River.',
    },
  },
  US_VT: {
    baseLabel: 'State of Vermont (Montpelier, Burlington & Green Mountains)',
    e49_52: {
      tag: 'Macchine Utensili Springfield & Elezione Cons. Progressiva',
      note: '1949–1952 (Vermont): le officine di precisione della valle del Connecticut (Springfield) riforniscono torni e fresatrici per il riarmo coreano e l\'Europa del Piano Marshall.',
    },
    e53_56: {
      tag: 'IBM Burlington (1956) & Modernizzazione Agricola',
      note: '1953–1956 (Vermont): nel 1956 IBM si insedia a Essex Junction presso Burlington segnando l\'inizio dell\'economia high-tech del Vermont accanto all\'allevamento e all\'industria lattiero-casearia.',
    },
    e57_60: {
      tag: 'Avvio Costruzione Interstate 89/91 & Base Ethan Allen',
      note: '1957–1960 (Vermont): l\'espansione della rete Interstate collega le Green Mountains ai mercati di Boston e Montréal; il Vermont manda per la prima volta nel XX secolo un deputato democratico alla Camera (1958).',
    },
    e61_63: {
      tag: 'Microelettronica IBM Essex Junction & Svolta Politica 1962',
      note: '1961–1963 (Vermont): nel 1962 Philip Hoff viene eletto primo governatore democratico del Vermont dal 1853, mentre IBM a Burlington espande gli impianti di componenti elettronici e logici.',
    },
  },
  US_VA: {
    baseLabel: 'Commonwealth of Virginia (Pentagono, Norfolk & Langley NASA)',
    e49_52: {
      tag: 'Pentagono Corea, Norfolk Flotta NATO SACLANT & Forrestal',
      note: '1949–1952 (Virginia): il Pentagono (Arlington) dirige la guerra di Corea e nel 1952 Norfolk diviene sede del Comando Supremo Alleato Atlantico NATO (SACLANT), mentre i cantieri di Newport News impostano la prima "superportaerei" USS Forrestal.',
    },
    e53_56: {
      tag: 'Varo USS Forrestal (1954), NASA Langley & Massive Resistance',
      note: '1953–1956 (Virginia): nel 1954 Newport News vara la superportaerei USS Forrestal (CVA-59); nel 1956 l\'organizzazione segregazionista di Harry Byrd lancia in Virginia la "Massive Resistance" contro la sentenza Brown v. Board.',
    },
    e57_60: {
      tag: 'Portaerei Nucleare USS Enterprise (1960), CIA McLean & Mercury',
      note: '1957–1960 (Virginia): NACA Langley diviene NASA Langley Research Center (Hampton) guidando lo Space Task Group del Progetto Mercury (1958–60); nel 1959 apre a Langley (McLean) il nuovo quartier generale CIA e nel set 1960 Newport News vara la USS Enterprise (CVAN-65), prima portaerei nucleare al mondo.',
    },
    e61_63: {
      tag: 'Pentagono/CIA Crisi Missili 1962 & USS Enterprise Blocco Cuba',
      note: '1961–1963 (Virginia): dal 1961 la prima portaerei nucleare USS Enterprise e le navi di Norfolk impongono la quarantena navale a Cuba nell\'ottobre 1962, mentre al Pentagono Robert McNamara e a McLean la CIA coordinano la risposta globale di difesa.',
    },
    milestones: [
      { minStep: 37, maxStep: 37, tag: 'Varo USS Enterprise Nucleare (Newport News) & Space Task Group NASA' },
      { minStep: 39, maxStep: 39, tag: 'Pentagono, CIA Langley & USS Enterprise — Blocco Navale Cuba (Ott 1962)' },
    ],
  },
  US_WA: {
    baseLabel: 'State of Washington (Seattle Boeing, Hanford & Puget Sound)',
    e49_52: {
      tag: 'Boeing B-52 (Primo Volo 1952), Hanford Plutonio & Tacoma',
      note: '1949–1952 (Washington): il 15 aprile 1952 a Seattle compie il primo volo il gigantesco bombardiere Boeing YB-52 Stratofortress; il sito nucleare di Hanford sul Columbia attiva nuovi reattori per il programma atomico Truman.',
    },
    e53_56: {
      tag: 'Boeing 707 Jet Civile (1954) & Super-Flotta B-52',
      note: '1953–1956 (Washington): nel luglio 1954 vola a Renton/Seattle il prototipo Dash-80 del Boeing 707 e dell\'aerocisterna militare KC-135, inaugurando l\'era del trasporto aereo civile a reazione in tutto il mondo.',
    },
    e57_60: {
      tag: 'Dominio Jet Commerciali Boeing 707/720 & Base Bangor/Bremerton',
      note: '1957–1960 (Washington): Boeing domina i cieli commerciali con il 707 (entrato in servizio Pan Am nel 1958) e avvia il programma del missile balistico Minuteman mentre Bremerton aggiorna le portaerei della Pacific Fleet.',
    },
    e61_63: {
      tag: 'Expo Mondiale Seattle "Century 21" (1962), Boeing 727 & Reattore N Hanford',
      note: '1961–1963 (Washington): nel 1962 Seattle ospita l\'Esposizione Universale Century 21 (Space Needle) celebrando la corsa spaziale; nel febbraio 1963 vola il Boeing 727 e a fine 1963 diviene critico il Reattore N ad Hanford prima dei primi tagli agli armamenti fissili.',
    },
  },
  US_WV: {
    baseLabel: 'State of West Virginia (Charleston, Kanawha & Appalachi)',
    e49_52: {
      tag: 'Carbone Metallurgico Corea, Chimica Kanawha & McCarthy Wheeling',
      note: '1949–1952 (West Virginia): nel febbraio 1950 a Wheeling il senatore Joseph McCarthy pronuncia il celebre discorso che dà origine al maccartismo; carbone e chimica della Kanawha Valley alimentano il riarmo coreano.',
    },
    e53_56: {
      tag: 'Meccanizzazione Miniere, Crisi Occupazione Carbone & Chimica',
      note: '1953–1956 (West Virginia): la meccanizzazione mineraria e il passaggio ferroviario dal carbone al diesel dimezzano gli occupati nelle valli carbonifere appalachiane innescando emigrazione verso il Midwest industriale.',
    },
    e57_60: {
      tag: 'Primarie Decisive JFK 1960 & Radiotelescopio Green Bank (NRAO)',
      note: '1957–1960 (West Virginia): nel 1959 apre a Green Bank il National Radio Astronomy Observatory; nel maggio 1960 la vittoria di John F. Kennedy nelle primarie della West Virginia dimostra che un candidato cattolico può vincere in uno Stato protestante.',
    },
    e61_63: {
      tag: 'Programmi Federali Appalachi, Centenario (1963) & Industria Chimica',
      note: '1961–1963 (West Virginia): l\'amministrazione Kennedy avvia i piani di soccorso economico e alimentare negli Appalachi (anticipazione della War on Poverty); nel giugno 1963 lo Stato celebra il centenario della secessione unionista del 1863.',
    },
  },
  US_WI: {
    baseLabel: 'State of Wisconsin (Madison, Milwaukee & Grandi Laghi)',
    e49_52: {
      tag: 'Ascesa Politica Sen. Joseph McCarthy & Manifattura Milwaukee',
      note: '1949–1952 (Wisconsin): il senatore del Wisconsin Joseph McCarthy (rieletto nel 1952) domina la politica nazionale con le campagne anticomuniste mentre Milwaukee produce turbine, trattori Allis-Chalmers ed equipaggiamenti per la Corea.',
    },
    e53_56: {
      tag: 'Censura Senato a McCarthy (1954), Birrerie & Macchine Pesanti',
      note: '1953–1956 (Wisconsin): dopo le udienze televisive Army–McCarthy del 1954 il Senato censura McCarthy (dic 1954); crescono l\'economia lattiero-casearia ("America\'s Dairyland") e le spedizioni sui Grandi Laghi.',
    },
    e57_60: {
      tag: 'Via Marittima San Lorenzo (1959) & Guidatore Elettronica AC Spark Plug',
      note: '1957–1960 (Wisconsin): con la St. Lawrence Seaway (1959) il porto di Milwaukee accoglie navi oceaniche; a Oak Creek/Milwaukee AC Spark Plug (GM) produce sistemi di guida inerziale per i missili balistici Thor e Titan II.',
    },
    e61_63: {
      tag: 'Guida Inerziale Apollo (Milwaukee) & Rinnovamento Gaylord Nelson',
      note: '1961–1963 (Wisconsin): il gov./senatore Gaylord Nelson promuove le prime leggi di tutela ambientale e lavorando con il MIT il polo AC Spark Plug di Milwaukee progetta la piattaforma inerziale del Programma Apollo.',
    },
  },
  US_WY: {
    baseLabel: 'State of Wyoming (Cheyenne, Warren AFB & Bacino Powder River)',
    e49_52: {
      tag: 'Francis E. Warren AFB, Petrolio & Ferrovia Union Pacific',
      note: '1949–1952 (Wyoming): espansione dell\'estrazione di petrolio, carbone e soda naturale (trona) a Green River; Warren AFB (Cheyenne) opera come grande base tecnica d\'addestramento USAF.',
    },
    e53_56: {
      tag: 'Scoperta Uranio Gas Hills (1953) & Idrocarburi',
      note: '1953–1956 (Wyoming): nel 1953–55 il Wyoming diventa uno dei maggiori produttori americani di uranio (bacini Gas Hills e Shirley); prosegue la dieselizzazione completa della transcontinentale Union Pacific.',
    },
    e57_60: {
      tag: 'Prima Base ICBM Operativa Atlas della Nazione (Warren AFB, 1959)',
      note: '1957–1960 (Wyoming): nel 1958–60 Warren AFB (Cheyenne) viene convertita in 1ª ala missilistica strategica USA (ICBM Atlas D operativi nel 1959–60 lungo le praterie del Wyoming, Colorado e Nebraska).',
    },
    e61_63: {
      tag: '200 Silos Minuteman Warren AFB & Crisi Missili 1962',
      note: '1961–1963 (Wyoming): i complessi Atlas di Warren AFB entrano in allerta nucleare durante la Crisi di Cuba 1962 e dal 1963 parte l\'installazione della più grande rete ICBM del paese (200 silos Minuteman tra Wyoming, Nebraska e Colorado).',
    },
  },
  US_AK: {
    baseLabel: 'Alaska (49° Stato Federato dal 3 Gen 1959)',
    e49_52: {
      tag: 'Territorio Artico — Elmendorf/Eielson SAC & Difesa Bering',
      note: '1949–1952 (Territorio dell\'Alaska): di fronte al test atomico sovietico (1949) e alla Guerra di Corea, Elmendorf ed Eielson AFB schierano bombardieri e caccia intercettori F-89/F-94 a difesa dell\'Artico.',
    },
    e53_56: {
      tag: 'Rete Radar DEW Line Artica & Convenzione Costituzionale (1955–56)',
      note: '1953–1956 (Territorio dell\'Alaska): tra 1954 e il 1956 viene eretta lungo la costa polare la Distant Early Warning (DEW) Line contro bombardieri sovietici; a Fairbanks i delegati territoriali approvano nel 1955–56 la Costituzione per la Statehood.',
    },
    e57_60: {
      tag: '49° Stato Federato USA (3 Gen 1959) & Petrolio Kenai',
      note: '1957–1960 (State of Alaska): scoperto petrolio nella penisola di Kenai (1957), il 3 gennaio 1959 l\'Alaska diventa il 49° Stato degli Stati Uniti d\'America (Gov. William A. Egan, capitale Juneau); dal 4 lug 1959 la bandiera USA sale a 49 stelle (50 dal 4 lug 1960) e Clear AFS attiva i radar antimissile BMEWS.',
    },
    e61_63: {
      tag: '49° Stato USA — BMEWS Clear AFS, Artico & Crisi di Cuba 1962',
      note: '1961–1963 (State of Alaska): i colossali radar balistici BMEWS di Clear Air Force Station monitorano h24 le traiettorie transpolari sovietiche durante la Crisi di Berlino e Cuba; l\'Alaska sviluppa pesca, legname, miniere e prospezioni petrolifere settentrionali.',
    },
    milestones: [
      { minStep: 36, maxStep: 36, tag: '49° Stato Federato USA (3 Gen 1959 · Bandiera 49★)' },
      { minStep: 37, maxStep: 37, tag: '49° Stato USA · BMEWS Clear AFS & Bandiera 50★ (Lug 1960)' },
    ],
  },
  US_AK_ALEUTIANS_WEST: {
    baseLabel: 'Western Aleutian Islands — Attu, Shemya & Adak (Alaska)',
    e49_52: {
      tag: 'Territorio Alaska — Shemya AFB & Stazioni LORAN Bering',
      note: '1949–1952 (Aleutine Occidentali — Territorio dell\'Alaska): Shemya AFB e la base navale di Adak controllano le rotte subartiche tra Siberia/Kamčatka e Pacifico settentrionale nella Guerra di Corea.',
    },
    e53_56: {
      tag: 'Catena Radar DEW Aleutina & Intercettazione Mare di Bering',
      note: '1953–1956 (Aleutine Occidentali — Territorio dell\'Alaska): potenziamento della rete radar di allerta precoce e dei cavi di sorveglianza sottomarina SOSUS ad Adak verso i sommergibili sovietici di Petropavlovsk.',
    },
    e57_60: {
      tag: 'State of Alaska (1959) — Shemya Telemetria ICBM Sovietici',
      note: '1957–1960 (Aleutine Occidentali — 49° Stato Alaska dal 3 Gen 1959): da Shemya (Eareckson) potenti radar di tracciamento monitorano i test balistici intercontinentali R-7 sovietici diretti in Kamčatka e nel Pacifico.',
    },
    e61_63: {
      tag: 'State of Alaska — Sorveglianza NORAD / RC-135 Ricognizione',
      note: '1961–1963 (Aleutine Occidentali — State of Alaska): Shemya AFB, Attu LORAN e NAS Adak operano come avamposto più occidentale della difesa NORAD nordamericana per la ricognizione elettronica e il monitoraggio missilistico e nucleare sovietico.',
    },
  },
  US_HAWAII: {
    baseLabel: 'Hawaii (50° Stato Federato dal 21 Ago 1959 — Honolulu)',
    e49_52: {
      tag: 'Territorio Hawaii — Grande Sciopero Portuali ILWU & Hub Corea',
      note: '1949–1952 (Territorio delle Hawaii): dopo lo storico sciopero portuale ILWU del 1949, dal giugno 1950 Pearl Harbor e Hickam AFB fungono da snodo logistico centrale per truppe, flotte e feriti verso il fronte di Corea.',
    },
    e53_56: {
      tag: 'Svolta Politica Democratica (1954) & USPACOM Pearl Harbor',
      note: '1953–1956 (Territorio delle Hawaii): alle elezioni territoriali del 1954 il Partito Democratico multietnico guida la fine dell\'oligarchia delle "Big Five" aprendo la spinta decisiva per la piena Statualità nell\'Unione.',
    },
    e57_60: {
      tag: '50° Stato Federato USA (21 Ago 1959) & Bandiera 50★ (1960)',
      note: '1957–1960 (State of Hawaii): il 21 agosto 1959 le Hawaii diventano il 50° Stato USA (Gov. William F. Quinn, escluso Palmyra); dal 4 luglio 1960 entra in vigore la bandiera USA a 50 stelle mentre Camp H. M. Smith ospita il Comando Unificato del Pacifico USPACOM.',
    },
    e61_63: {
      tag: '50° Stato USA — USPACOM (Laos & Vietnam) & Boom Turistico Jet',
      note: '1961–1963 (State of Hawaii): l\'introduzione dei jet civili Boeing 707 dimezza i tempi da San Francisco innescando il boom turistico di Waikiki; da Camp Smith (Oahu) l\'Amm. Harry Felt dirige l\'USPACOM tra crisi del Laos (1961–62) e impegno crescente dei consiglieri USA in Vietnam del Sud.',
    },
    milestones: [
      { minStep: 36, maxStep: 36, tag: '50° Stato Federato USA (21 Ago 1959 · Escluso Palmyra)' },
      { minStep: 37, maxStep: 37, tag: '50° Stato USA · Bandiera USA 50★ (4 Lug 1960)' },
    ],
  },
  PR: {
    baseLabel: 'Estado Libre Asociado de Puerto Rico (San Juan — Gov. Luis Muñoz Marín)',
    e49_52: {
      tag: 'Stato Libero Associato / Commonwealth (Costituzione 25 Lug 1952)',
      note: '1949–1952 (Porto Rico): insediato nel gen 1949 Luis Muñoz Marín come primo governatore eletto e varata la "Operation Bootstrap", il 25 luglio 1952 entra in vigore la Costituzione dello Stato Libero Associato (Commonwealth non incorporato USA) con l\'adozione ufficiale della bandiera portoricana accanto a quella statunitense.',
      admin: 'Commonwealth of Puerto Rico (Estado Libre Asociado — Gov. Luis Muñoz Marín dal 25 Lug 1952)',
    },
    e53_56: {
      tag: 'Stato Libero Associato — Industrializzazione Operation Bootstrap',
      note: '1953–1956 (Porto Rico): l\'ONU riconosce nel 1953 lo statuto di autogoverno interno dell\'Estado Libre Asociado; i programmi industriali Operation Bootstrap trasformano rapidamente l\'economia agricola dell\'isola mentre Roosevelt Roads rimane perno navale USA.',
      admin: 'Commonwealth of Puerto Rico (Estado Libre Asociado — Gov. Luis Muñoz Marín · Roosevelt Roads)',
    },
    e57_60: {
      tag: 'Commonwealth — Sviluppo Urbano San Juan & Turismo Caraibi',
      note: '1957–1960 (Porto Rico): San Juan diventa polo finanziario e manifatturiero caraibico grazie alle esenzioni fiscali federali; la base di Ramey AFB ospita bombardieri strategici SAC B-52 e Roosevelt Roads guida le manovre atlantiche.',
      admin: 'Commonwealth of Puerto Rico (Estado Libre Asociado — Gov. Luis Muñoz Marín)',
    },
    e61_63: {
      tag: 'Commonwealth — Visita JFK, Alleanza per il Progresso & Quarantena 1962',
      note: '1961–1963 (Porto Rico): nel dicembre 1961 John F. Kennedy visita San Juan celebrando Porto Rico come modello dell\'Alleanza per il Progresso in America Latina; nell\'ottobre 1962 le basi di Roosevelt Roads e Ramey AFB operano nella quarantena navale attorno a Cuba.',
      admin: 'Commonwealth of Puerto Rico (Gov. Luis Muñoz Marín · Asse Alleanza per il Progresso)',
    },
    milestones: [
      {
        minStep: 23,
        maxStep: 28,
        histTitle: 'Territory of Puerto Rico (1° Gov. Eletto Luis Muñoz Marín · Pre-Commonwealth Lug 1952)',
        adminTitle: 'United States of America — Territory of Puerto Rico (Gov. Luis Muñoz Marín dal Gen 1949)',
        note: '1949–1951 (Porto Rico): con l\'insediamento di Luis Muñoz Marín (2 gen 1949) inizia l\'autogoverno esecutivo eletto e l\'iter della Legge Pubblica 600 per la redazione della Costituzione del Commonwealth (effettiva solo dal 25 luglio 1952).',
      },
      {
        minStep: 29,
        maxStep: 29,
        histTitle: 'Estado Libre Asociado de Puerto Rico (Costituzione del 25 Luglio 1952 · Bandiera PRI_1952)',
        adminTitle: 'Commonwealth of Puerto Rico (Estado Libre Asociado dal 25 Lug 1952 · Gov. Luis Muñoz Marín)',
      },
    ],
  },
  VI: {
    baseLabel: 'United States Virgin Islands (Charlotte Amalie — St. Thomas & St. Croix)',
    e49_52: {
      tag: 'Territorio Non Incorporato — Avvio Riforma Organica',
      note: '1949–1952 (Isole Vergini Statunitensi): sotto il Governatore Morris F. de Castro (1950, primo governatore nato nell\'arcipelago), cresce il turismo caraibico e il dibattito per ampliare il governo rappresentativo locale.',
      admin: 'United States Virgin Islands (Dept. of the Interior — Gov. Morris F. de Castro)',
    },
    e53_56: {
      tag: 'Revised Organic Act (22 Lug 1954) & Parco Nazionale St. John',
      note: '1953–1956 (Isole Vergini Statunitensi): il 22 luglio 1954 il Congresso USA approva il Revised Organic Act istituendo una legislatura unicamerale elettiva; nel 1956 nasce il Virgin Islands National Park su St. John grazie alla donazione Rockefeller.',
      admin: 'United States Virgin Islands (Revised Organic Act 22 Lug 1954 · Parlamento Unicamerale)',
    },
    e57_60: {
      tag: 'Boom Turistico Post-1959 & Sviluppo Crociere St. Thomas',
      note: '1957–1960 (Isole Vergini Statunitensi): dopo la chiusura di Cuba al turismo statunitense nel 1959–60, Charlotte Amalie (St. Thomas) diventa la prima destinazione crocieristica e duty-free degli Stati Uniti nei Caraibi.',
      admin: 'United States Virgin Islands (Territorio Non Incorporato · Revised Organic Act)',
    },
    e61_63: {
      tag: 'Gov. Ralph M. Paiewonsky (1961) & Sviluppo Industriale St. Croix',
      note: '1961–1963 (Isole Vergini Statunitensi): nel 1961 il Presidente Kennedy nomina governatore l\'isolano Ralph M. Paiewonsky, guidando lo sviluppo portuale di St. Croix (impianti allumina Harvey e polo raffineria Hess) e del turismo.',
      admin: 'United States Virgin Islands (Gov. Ralph M. Paiewonsky · Amm. Kennedy–Johnson)',
    },
  },
  GU: {
    baseLabel: 'Territory of Guam (Hagåtña — Andersen AFB & Apra Harbor)',
    e49_52: {
      tag: 'Guam Organic Act (1° Ago 1950 — Cittadinanza & Governo Civile)',
      note: '1949–1952 (Guam): il 1° agosto 1950 entra in vigore l\'Organic Act of Guam firmato da Truman che conferisce la cittadinanza statunitense ai residenti e trasferisce il potere dall\'U.S. Navy al Dipartimento degli Interni (Gov. civile Carlton Skinner), mentre Andersen AFB lancia B-29 e B-36 sul fronte di Corea.',
      admin: 'Territory of Guam (Organic Act 1° Ago 1950 · Dept. of Interior & Andersen AFB SAC)',
    },
    e53_56: {
      tag: 'Base Strategica B-36 / B-47 Andersen AFB (SAC Pacifico)',
      note: '1953–1956 (Guam): terminata la guerra di Corea, Andersen AFB diviene perno della deterrenza nucleare del 3rd Air Division (SAC) nel Pacifico occidentale mentre Apra Harbor sostiene la 7ª Flotta.',
      admin: 'Territory of Guam (Governo Civile Organizzato & Comando Strategico SAC Pacifico)',
    },
    e57_60: {
      tag: 'Bombardieri B-52 Andersen AFB & Espansione Autonomia Civile',
      note: '1957–1960 (Guam): i grandi bombardieri intercontinentali B-52 e le aerocisterne KC-135 sostituiscono la vecchia flotta ad Andersen AFB mentre il Guam Legislature eletto consolida le competenze civili ad Agaña.',
      admin: 'Territory of Guam (Dept. of Interior · 3rd Air Division SAC & Apra Harbor)',
    },
    e61_63: {
      tag: 'Fine Restrizioni Navali (1962), Tifone Karen & Hub Pacifico',
      note: '1961–1963 (Guam): nel 1962 il Presidente Kennedy revoca l\'obbligo di autorizzazione navale militare (Security Clearance) aprendo Guam ai viaggi civili e al commercio; nel novembre 1962 l\'isola è colpita dal devastante Tifone Karen avviando un imponente piano di ricostruzione federale.',
      admin: 'Territory of Guam (Apertura Civile 1962 · Andersen AFB & Apra Harbor)',
    },
    milestones: [
      {
        minStep: 23,
        maxStep: 25,
        histTitle: 'Territory of Guam (Transizione U.S. Navy -> Governo Civile, 1949–Giu 1950)',
        adminTitle: 'United States Navy / Dept. of Interior — Guam (Pre-Organic Act 1° Ago 1950)',
        note: '1949 – 30 Giugno 1950 (Guam): nel settembre 1949 la casa bianca nomina il primo governatore civile Carlton Skinner per preparare il passaggio dalla U.S. Navy agli Interni (Organic Act effettivo il 1° agosto 1950).',
      },
    ],
  },
  AS: {
    baseLabel: 'American Samoa (Pago Pago — Tutuila & Manu\'a)',
    e49_52: {
      tag: 'Trasferimento al Dipartimento degli Interni (1° Lug 1951)',
      note: '1949–1952 (Samoa Americane): con l\'Ordine Esecutivo 10264 di Truman (1° luglio 1951), cessa dopo cinquant\'anni l\'amministrazione navale della U.S. Navy e il territorio passa al Dipartimento degli Interni USA, avviando lo sviluppo dell\'industria conserviera del tonno a Pago Pago.',
      admin: 'Territory of American Samoa (Dept. of the Interior dal 1° Lug 1951 · Pago Pago)',
    },
    e53_56: {
      tag: 'Polo Ittico Pacifico & 1° Gov. Samoano Peter Tali Coleman (1956)',
      note: '1953–1956 (Samoa Americane): Van Camp e StarKist insediano a Pago Pago gli stabilimenti di lavorazione del tonno; nell\'ottobre 1956 Eisenhower nomina Peter Tali Coleman primo governatore di origine samoana nella storia del territorio.',
      admin: 'Territory of American Samoa (Dept. of Interior · Gov. Peter Tali Coleman dal 1956)',
    },
    e57_60: {
      tag: 'Prima Costituzione & Bandiera Ufficiale US_AS_1960 (27 Apr 1960)',
      note: '1957–1960 (Samoa Americane): nel 1960 entra in vigore la prima Costituzione delle Samoa Americane (17 ott 1960) preceduta il 27 aprile 1960 dall\'adozione della bandiera ufficiale territoriale (`US_AS_1960`).',
      admin: 'Territory of American Samoa (Costituzione 1960 & Bandiera Ufficiale US_AS_1960)',
    },
    e61_63: {
      tag: 'Modernizzazione Pago Pago, Aeroporto Jet & TV Educativa',
      note: '1961–1963 (Samoa Americane — Pago Pago): mentre la vicina Western Samoa diviene indipendente nel gen 1962, Washington e il Gov. H. Rex Lee finanziano l\'aeroporto internazionale di Tafuna presso Pago Pago, infrastrutture stradali e una celebre rete pionieristica di istruzione televisiva nelle isole (sotto Costituzione e bandiera `US_AS_1960`).',
      admin: 'Territory of American Samoa (Costituzione 1960 · Sviluppo Pago Pago 1961–63)',
    },
    milestones: [
      {
        minStep: 23,
        maxStep: 27,
        histTitle: 'American Samoa (Naval Station Tutuila · Transizione Pre-Lug 1951)',
        adminTitle: 'U.S. Navy / Dept. of Interior (Trasferimento Ufficiale 1° Lug 1951)',
      },
    ],
  },
  UM_MIDWAY: {
    baseLabel: 'Midway Atoll (Pacifico Centrale)',
    e49_52: {
      tag: 'Ponte Aereo Corea — Naval Station Midway',
      note: '1949–1952 (Atollo di Midway): riattivata nel 1950 come scalo vitale delle squadriglie di trasporto aereo e pattugliamento marittimo MATS/U.S. Navy impegnate nel supporto logistico alla Guerra di Corea.',
      admin: 'U.S. Navy — Naval Station Midway (Ponte Logistico Guerra di Corea)',
    },
    e53_56: {
      tag: 'Radar Difensivo Pacifico Centrale (AEW)',
      note: '1953–1956 (Atollo di Midway): convertita da stazione aeronavale classica a perno del futuro sbarramento radar aereo di allerta precoce nel Pacifico centrale.',
      admin: 'U.S. Navy — Naval Station Midway (14th Naval District)',
    },
    e57_60: {
      tag: 'Barrier Force Pacific — Aerei Radar WV-2 Warning Star (1958+)',
      note: '1957–1960 (Atollo di Midway): dal 1958 Naval Air Facility Midway ospita gli aerei radar quadrimotori WV-2 (EC-121) della Pacific Barrier Extension della DEW Line a difesa dello spazio aereo nordamericano.',
      admin: 'U.S. Navy — Pacific Barrier AEW Extension (Midway)',
    },
    e61_63: {
      tag: 'Sorveglianza DEW Pacific Barrier & Rotte Transpacifiche',
      note: '1961–1963 (Atollo di Midway): le squadriglie VW-12/VW-14 continuano da Midway il pattugliamento radar continuo lungo il margine occidentale dell\'arco difensivo nordamericano tra le Aleutine e le Hawaii.',
      admin: 'U.S. Navy — Pacific Barrier Early Warning (Midway)',
    },
  },
  UM_WAKE: {
    baseLabel: 'Wake Island (Atollo Transpacifico)',
    e49_52: {
      tag: 'Ponte Aereo Guerra di Corea — Incontro Truman–MacArthur (Ott 1950)',
      note: '1949–1952 (Atollo di Wake): il 15 ottobre 1950 Wake Island ospita lo storico vertice tra il Presidente Harry S. Truman e il Gen. Douglas MacArthur sulla conduzione della Guerra di Corea, fungendo da scalo critico del ponte aereo verso Tokyo e Seul.',
      admin: 'U.S. Civil Aeronautics Administration / U.S. Navy — Wake Island',
    },
    e53_56: {
      tag: 'Scalo Aereo Transpacifico CAA / USAF',
      note: '1953–1956 (Atollo di Wake): dopo l\'Armistizio di Corea, Wake Island mantiene funzioni di rifornimento, meteo e controllo del traffico aereo per i voli Pan Am e MATS tra Honolulu, Guam e Tokyo.',
      admin: 'Civil Aeronautics Administration / USAF — Wake Island',
    },
    e57_60: {
      tag: 'Passaggio FAA (1958) & Rilevamento Test Missili Pacifico',
      note: '1957–1960 (Atollo di Wake): nel 1958 la gestione civile passa alla neoistituita Federal Aviation Agency (FAA) mentre l\'atollo installa stazioni di telemetria ottica e radar per la fascia di collaudo missilistica del Pacifico.',
      admin: 'Federal Aviation Agency (FAA) / U.S. Dept. of Defense — Wake Island',
    },
    e61_63: {
      tag: 'Stazione Telemetria Missili USA & Scalo Jet Pacifico',
      note: '1961–1963 (Atollo di Wake): l\'atollo opera quale nodo di tracciamento balistico (Pacific Missile Range / test atomici Operation Dominic 1962) e pista di emergenza/scalo per le rotte aeree verso il Sud-Est Asiatico.',
      admin: 'FAA / U.S. Pacific Missile Range Support — Wake Island',
    },
  },
  US_PCZ: {
    baseLabel: 'Panama Canal Zone (Balboa & Quarry Heights — USA)',
    e49_52: {
      tag: 'Panama Canal Company (1° Lug 1951) & Transiti Guerra di Corea',
      note: '1949–1952 (Zona del Canale di Panama): dal giugno 1950 il canale gestisce il massiccio transito navale dall\'Atlantico verso il Pacifico coreano; il 1° luglio 1951 l\'amministrazione passa alla nuova Panama Canal Company e al Canal Zone Government.',
      admin: 'Panama Canal Company & Canal Zone Government (dal 1° Lug 1951 · USARCARIB)',
    },
    e53_56: {
      tag: 'Trattato Remón–Eisenhower (25 Gen 1955) & Ponte delle Americhe',
      note: '1953–1956 (Zona del Canale di Panama): il 25 gennaio 1955 USA e Panama firmano il Trattato Remón–Eisenhower aumentando la rendita annua di Panama, riducendo discriminazioni salariali e restituendo alcune aree urbane non essenziali.',
      admin: 'Panama Canal Zone — Trattato Remón–Eisenhower (1955) & U.S. Caribbean Command',
    },
    e57_60: {
      tag: 'Moti per la Bandiera (Nov 1959) & Ordine Eisenhower (Set 1960)',
      note: '1957–1960 (Zona del Canale di Panama): dopo gli scontri della "Operazione Siembra de Banderas" (nov 1959), il 17 settembre 1960 il Presidente Eisenhower autorizza simbolicamente lo sventolio della bandiera panamense accanto a quella USA a Shaler Triangle.',
      admin: 'Panama Canal Zone (U.S. Caribbean Command · Svolta Doppia Bandiera Set 1960)',
    },
    e61_63: {
      tag: 'Accordi Chiari–Kennedy (1962–63) & U.S. Southern Command (SOUTHCOM)',
      note: '1961–1963 (Zona del Canale di Panama): nel giugno 1962 Kennedy e Chiari istituiscono una commissione congiunta portando l\'accordo sull\'esposizione congiunta delle due bandiere nei siti civili della Zona (gen 1963); nel giu 1963 nasce a Quarry Heights lo U.S. Southern Command (SOUTHCOM) mentre crescono le tensioni studentesche pre-gennaio 1964.',
      admin: 'Panama Canal Zone (Gov. Robert J. Fleming · HQ SOUTHCOM da Giu 1963)',
    },
    milestones: [
      {
        minStep: 41,
        maxStep: 53,
        histTitle: 'Panama Canal Zone (Balboa · Scontri «Giornata dei Martiri» 9 Gen 1964 · Presidio USA)',
        adminTitle: 'Panama Canal Zone (USA — SOUTHCOM · Post-Crisi 9 Gennaio 1964)',
        note: '9 Gennaio – 31 Dicembre 1964 (Zona del Canale di Panama): il 9 gennaio 1964 esplodono i sanguinosi scontri per la bandiera tra studenti panamensi e forze USA della Zona ("Día de los Mártires"), provocando la rottura diplomatica con Panama fino ad aprile 1964 e l\'impegno a negoziare futuri accordi, restando la Zona al 100% sotto amministrazione USA.',
      },
      {
        minStep: 54,
        histTitle: 'Zona del Canale di Panama (Amministrazione USA · Trattati Torrijos–Carter 7 Set 1977)',
        adminTitle: 'United States of America — Panama Canal Zone (Pres. Jimmy Carter · Trattati Torrijos–Carter 7 Set 1977)',
        note: '7 Settembre – 31 Dicembre 1977 (Trattati Torrijos–Carter sul Canale di Panama): firmati a Washington dal Presidente USA Jimmy Carter e dal leader panamense Gen. Omar Torrijos, i trattati stabiliscono la futura abolizione della Zona del Canale (1979) e il passaggio completo a Panama nel 1999; al 31 dicembre 1977 la Zona del Canale rimane ancora interamente sotto controllo e giurisdizione statunitense.',
      },
    ],
  },
  US_GUANTANAMO: {
    baseLabel: 'U.S. Naval Base Guantánamo Bay (Enclave USA — Cuba)',
    e49_52: {
      tag: 'Fleet Training Group Caraibi — Flotta Atlantica',
      note: '1949–1952 (Baia di Guantánamo): principale base di addestramento navale dell\'Atlantic Fleet nei Caraibi, riorganizzata attorno all\'area operativa di Leeward Point e McCalla Field.',
      admin: 'U.S. Navy — U.S. Naval Base Guantánamo Bay (Trattato 1934)',
    },
    e53_56: {
      tag: 'Pista Aerea Leeward Point & Addestramento Navale',
      note: '1953–1956 (Baia di Guantánamo): inaugurazione della moderna pista a reazione di Leeward Point (1953–54) mentre le navi della Flotta Atlantica svolgono esercitazioni antisommergibile nei Caraibi sotto accordi con il governo Batista.',
      admin: 'U.S. Navy — Guantánamo Bay Naval Base (Atlantic Fleet Training)',
    },
    e57_60: {
      tag: 'Enclave Isolata Post-Rivoluzione Cubana (1° Gen 1959) & Embargo',
      note: '1957–1960 (Baia di Guantánamo): dopo la vittoria della Rivoluzione Cubana (gen 1959) e l\'ascesa di Fidel Castro, Guantánamo rimane enclave militare statunitense circondata dalle forze rivoluzionarie cubane che ne contestano la legittimità del trattato del 1903.',
      admin: 'U.S. Navy — Guantánamo Bay Naval Base (Enclave USA Contesta da L\'Avana)',
    },
    e61_63: {
      tag: 'Rottura Diplomatica (1961) & Fortificazione Crisi dei Missili (Ott 1962–63)',
      note: '1961–1963 (Baia di Guantánamo): rotti i rapporti USA–Cuba (gen 1961) e respinti i tentativi di pressione dell\'Avana, durante la Crisi dei Missili d\'ottobre 1962 i familiari vengono evacuati e la guarnigione dei Marines viene portata a oltre 10.000 uomini dietro fitti campi minati e difese anticarro, assetto mantenuto per tutto il 1963.',
      admin: 'U.S. Navy & USMC — Enclave Fortificata di Guantánamo Bay (Post-Crisi 1962)',
    },
    milestones: [
      {
        minStep: 36,
        maxStep: 38,
        tag: 'Enclave USA Dopo la Rivoluzione Cubana (1959–61)',
      },
      {
        minStep: 39,
        maxStep: 39,
        tag: 'Stato d\'Assedio & Rinforzo USMC nella Crisi dei Missili (Ott 1962)',
      },
      {
        minStep: 40,
        tag: 'Enclave USA Fortificata nei Caraibi (1963)',
      },
    ],
  },
};

export function resolveUSAPostwarName(id: string, s: number): string | null {
  const entry = USA_POSTWAR_EXTENSIONS[id];
  if (!entry) return null;
  const phase = getUSAPresidentialPhaseLabel(s);
  const milestone = entry.milestones?.find(
    (m) => s >= m.minStep && (m.maxStep === undefined || s <= m.maxStep)
  );
  if (milestone?.histTitle) return milestone.histTitle;
  const era =
    s >= 38 ? entry.e61_63 : s >= 34 ? entry.e57_60 : s >= 30 ? entry.e53_56 : entry.e49_52;
  const tag = milestone?.tag || era.tag;
  return `${entry.baseLabel} (${tag} · ${phase.shortPeriod})`;
}

export function resolveUSAPostwarAdmin(id: string, modernName: string, s: number): string | null {
  const entry = USA_POSTWAR_EXTENSIONS[id];
  if (!entry) return null;
  const milestone = entry.milestones?.find(
    (m) => s >= m.minStep && (m.maxStep === undefined || s <= m.maxStep)
  );
  if (milestone?.adminTitle) return milestone.adminTitle;
  const era =
    s >= 38 ? entry.e61_63 : s >= 34 ? entry.e57_60 : s >= 30 ? entry.e53_56 : entry.e49_52;
  if (era.admin) return era.admin;
  const phase = getUSAPresidentialPhaseLabel(s);
  return `United States of America — ${modernName} (${phase.adminBanner})`;
}

export function resolveUSAPostwarNote(id: string, s: number): string | null {
  const entry = USA_POSTWAR_EXTENSIONS[id];
  if (!entry) return null;
  const milestone = entry.milestones?.find(
    (m) => s >= m.minStep && (m.maxStep === undefined || s <= m.maxStep)
  );
  if (milestone?.note) return milestone.note;
  if (s >= 38) return entry.e61_63.note;
  if (s >= 34) return entry.e57_60.note;
  if (s >= 30) return entry.e53_56.note;
  return entry.e49_52.note;
}
