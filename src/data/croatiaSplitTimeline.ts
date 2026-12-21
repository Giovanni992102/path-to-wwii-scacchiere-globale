import type { ResolvedTerritory } from '../types';

/**
 * Refined historical timeline (1936–1991, Steps 0..68) for the 8 watertight Croatian/RSK
 * split county pairs so both parent HRV_REP polygons and *_RSK sub-polygons stay
 * historically accurate in every era (Kingdom of Yugoslavia, Banovina of Croatia 1939–41,
 * Axis partition 1941–44 including Hungarian Baranja & NDH Knin, Liberation 1944–45,
 * FNRJ/SFRJ 1945–90, Log Revolution / SAO Krajina Dec 1990, and RSK Dec 1991).
 */

export const CROATIA_PARENT_LABELS_1991: Record<string, string> = {
  HR034: 'Šibenik & Isole Incoronate (Kornati)',
  HR_HIST_ZADAR: 'Biograd, Nin & Isole (Dugi Otok, Ugljan, Pašman)',
  HR032: 'Gospić, Otočac, Senj & Isola di Pag',
  HR027: 'Karlovac & Ogulin',
  HR028: 'Sisak, Kutina & Novska',
  HR024: 'Nova Gradiška & Slavonski Brod',
  HR025: 'Osijek, Valpovo & Đakovo',
  HR026: 'Vinkovci & Županja',
};

const RSK_META: Record<string, {
  shortName: string;
  yugBanovina: string;
  inBanovina1939: boolean;
  sao1990: boolean;
  saoNote1990: string;
  preNote: string;
  wwiiNote: string;
  libNote: string;
}> = {
  HR034_RSK: {
    shortName: 'Knin & Drniš',
    yugBanovina: 'Banovina del Litorale',
    inBanovina1939: true,
    sao1990: true,
    saoNote1990:
      '17 Agosto / 21 Dicembre 1990 (Capitale della SAO Krajina): epicentro della Rivoluzione dei Tronchi (17 ago); il 21 dicembre Knin e Drniš proclamano la Regione Autonoma Serba della Krajina (non riconosciuta; sovranità giuridica ancora RSFJ).',
    preNote:
      'Fortezza medievale di Knin e valle della Krka con Drniš, snodo ferroviario strategico tra la costa dalmata (Sebenico/Spalato), la Lika e la Bosnia occidentale.',
    wwiiNote:
      "Trattati di Roma (18 maggio 1941): a differenza della costa di Sebenico annessa direttamente all'Italia, Knin e Drniš rimangono nello Stato Indipendente di Croazia (NDH — Grande Župa Bribir e Sidraga), incluse nella Zona II smilitarizzata presidiata dalla 2ª Armata italiana.",
    libNote:
      "3–4 Dicembre 1944 (Battaglia di Knin): dopo aspri combattimenti l'8° Corpo della NOVJ libera Knin e Drniš distruggendo il presidio tedesco-ustascia del XV Corpo d'Armata da montagna.",
  },
  HR_HIST_ZADAR_RSK: {
    shortName: 'Benkovac, Obrovac & Gračac',
    yugBanovina: 'Banovina del Litorale / Sava',
    inBanovina1939: true,
    sao1990: true,
    saoNote1990:
      "17 Agosto / 21 Dicembre 1990 (SAO Krajina — Bukovica / Dalmazia Interna): Benkovac, Obrovac e Gračac aderiscono alla Rivoluzione dei Tronchi e alla SAO Krajina proclamata a Knin il 21 dicembre (sovranità giuridica ancora RSFJ).",
    preNote:
      'Entroterra calcareo della Bukovica e dei Ravni Kotari (Benkovac, Obrovac sul fiume Zrmanja) e conca montana di Gračac tra Velebit e Lika meridionale.',
    wwiiNote:
      "Trattati di Roma (18 maggio 1941): Benkovac (Bencovazzo) e Obrovac (Obbrovazzo) sono annesse direttamente alla Provincia italiana di Zara nel Governatorato della Dalmazia; la conca interna di Gračac resta invece nello NDH (Zona II smilitarizzata).",
    libNote:
      "Autunno 1944: l'8° Corpo della NOVJ libera l'entroterra di Benkovac, Obrovac e Gračac nell'ambito dell'avanzata verso Zara e Knin.",
  },
  HR032_RSK: {
    shortName: 'Korenica, Donji Lapac & Udbina',
    yugBanovina: 'Banovina della Sava',
    inBanovina1939: true,
    sao1990: true,
    saoNote1990:
      "Agosto – Dicembre 1990 (SAO Krajina — Lika Orientale): i comuni a maggioranza serba di Titova Korenica (area dei Laghi di Plitvice), Donji Lapac e Udbina aderiscono alla SAO Krajina proclamata il 21 dicembre (sovranità giuridica ancora RSFJ).",
    preNote:
      'Altopiano carsico della Lika orientale ai piedi della Plješevica (Korenica, Udbina, Donji Lapac e Parco dei Laghi di Plitvice), storicamente appartenente al Confine Militare asburgico.',
    wwiiNote:
      "1941–1944 (Lika Orientale — NDH): inserita nello NDH (Grande Župa Krbava e Psat / Lika e Gacka); dal 27 luglio 1941 l'area di Srb e Donji Lapac diviene uno dei principali focolai della rivolta armata contro il regime ustascia.",
    libNote:
      "Primavera 1945 (Liberazione della Lika): la 4ª Armata Jugoslava (DFJ) riconquista Korenica, Udbina e Donji Lapac risalendo verso Fiume e Trieste.",
  },
  HR027_RSK: {
    shortName: 'Slunj & Vojnić (Kordun)',
    yugBanovina: 'Banovina della Sava',
    inBanovina1939: true,
    sao1990: true,
    saoNote1990:
      "Autunno – 21 Dicembre 1990 (SAO Krajina — Kordun): i comuni serbi di Vojnić e del settore di Slunj aderiscono alla Rivoluzione dei Tronchi e alla SAO Krajina (sovranità giuridica ancora RSFJ).",
    preNote:
      'Regione storica del Kordun (ex Confine Militare asburgico) tra i fiumi Korana e Glina, dominata dal massiccio boscoso della Petrova Gora e dalle cascate di Rastoke presso Slunj.',
    wwiiNote:
      "1941–1945 (Kordun — Petrova Gora, NDH): formalmente parte dello NDH, la Petrova Gora attorno a Vojnić diviene una delle principali basi partigiane autonome di Croazia (tipografie, ospedale partigiano e quartier generale del KPH/ZAVNOH).",
    libNote:
      "Maggio 1945: la ritirata delle forze tedesco-ustascia chiude le operazioni nel Kordun sotto il controllo della Demokratska Federativna Jugoslavija (DFJ).",
  },
  HR028_RSK: {
    shortName: 'Glina, Petrinja, Kostajnica, Dvor & Jasenovac',
    yugBanovina: 'Banovina della Sava',
    inBanovina1939: true,
    sao1990: true,
    saoNote1990:
      "Autunno – 21 Dicembre 1990 (SAO Krajina — Banija): Dvor, Glina, Petrinja e Kostajnica vivono forti tensioni interetniche e si raccordano alla SAO Krajina di Knin (sovranità giuridica ancora RSFJ).",
    preNote:
      'Regione collinare della Banija (ex Confine Militare) tra la Kupa e la Sava con i centri storici di Glina, Petrinja, Hrvatska Kostajnica, Dvor sull\'Una e il borgo fluviale di Jasenovac.',
    wwiiNote:
      "1941–1945 (Banija & Jasenovac — NDH): teatro degli eccidi di Glina (1941) e sede, lungo la Sava a Jasenovac, del più vasto complesso di campi di concentramento e sterminio dello NDH gestito dagli ustascia (1941–aprile 1945).",
    libNote:
      "Aprile – Maggio 1945: lo sfondamento partigiano lungo la Sava libera Jasenovac (evacuato e distrutto dagli ustascia il 22 aprile 1945 dopo la rivolta dei prigionieri) e l'intera Banija.",
  },
  HR024_RSK: {
    shortName: 'Okučani & Stara Gradiška',
    yugBanovina: 'Banovina della Sava',
    inBanovina1939: true,
    sao1990: false,
    saoNote1990:
      "31 Dicembre 1990 (Slavonia Occidentale — RS di Croazia / RSFJ): dopo le elezioni multipartitiche e la Costituzione di Natale (22 dic 1990), crescono le tensioni nell'area di Okučani lungo l'autostrada Zagabria–Belgrado, ma l'entità autonoma SAO Slavonia Occidentale non sarà proclamata fino all'estate 1991.",
    preNote:
      "Corridoio della Posavina occidentale attorno a Okučani e alla fortezza asburgica di Stara Gradiška sulla sponda sinistra della Sava.",
    wwiiNote:
      "1941–1945 (Stara Gradiška — NDH): all'interno dello Stato Indipendente di Croazia (Grande Župa Livac e Zapolje), la fortezza di Stara Gradiška ospita il campo femminile e minorile affiliato al complesso di Jasenovac.",
    libNote:
      "Aprile 1945: le truppe della 1ª e 2ª Armata Jugoslava (DFJ) liberano Okučani e Stara Gradiška avanzando lungo la Sava verso Zagabria.",
  },
  HR025_RSK: {
    shortName: 'Baranja / Beli Manastir & Darda',
    yugBanovina: 'Banovina del Danubio',
    inBanovina1939: false,
    sao1990: false,
    saoNote1990:
      "31 Dicembre 1990 (Baranja — RS di Croazia / RSFJ): dopo la Costituzione di Natale croata (22 dic 1990) salgono le tensioni nel triangolo transdraveno di Beli Manastir e Darda, ma la Baranja resta formalmente parte della Croazia nella RSFJ (occupazione JNA/RSK solo dall'estate 1991).",
    preNote:
      'Triangolo fertile della Baranja meridionale delimitato dalla Drava (a sud), dal Danubio (a est) e dal confine ungherese del Trattato del Trianon (1920), con Beli Manastir (Pélmonostor) e Darda.',
    wwiiNote:
      "11–14 Aprile 1941 – Novembre 1944 (Annessione Ungherese): la Baranja meridionale viene occupata e annessa dal Regno d'Ungheria di Horthy come parte della contea di Baranya (Pélmonostor), rimanendo sotto sovranità ungherese e non appartenendo mai allo NDH croato.",
    libNote:
      "Novembre 1944 (Battaglia di Batina): il 3° Fronte Ucraino sovietico e la 51ª Divisione partigiana jugoslava forzano il Danubio a Batina liberando Beli Manastir e l'intera Baranja dal controllo ungherese-tedesco.",
  },
  HR026_RSK: {
    shortName: 'Vukovar, Ilok & Tovarnik',
    yugBanovina: 'Banovina del Danubio / Sava',
    inBanovina1939: true,
    sao1990: false,
    saoNote1990:
      "31 Dicembre 1990 (Sirmia Occidentale / Vukovar — RS di Croazia / RSFJ): dopo la Costituzione di Natale (22 dic 1990) si polarizza la convivenza interetnica a Vukovar, Borovo e Ilok; l'escalation armata inizierà nel maggio 1991 (massacro di Borovo Selo).",
    preNote:
      'Sponda occidentale del Danubio con il porto fluviale e il castello Eltz di Vukovar, l\'area archeologica di Vučedol, Tovarnik e le colline vinicole di Ilok sul confine della Sirmia.',
    wwiiNote:
      "1941–1945 (Sirmia / Grande Župa Vuka — NDH): capoluogo della Grande Župa Vuka nello NDH; dall'autunno 1944 l'area di Ilok, Tovarnik e Vukovar costituisce uno dei settori più sanguinosi del Fronte di Sirmia (Sremski Front, ott 1944 – apr 1945).",
    libNote:
      "12 Aprile 1945 (Sfondamento del Fronte di Sirmia): la 1ª Armata Jugoslava (DFJ) supera definitivamente le difese tedesco-ustascia liberando Vukovar, Ilok e Tovarnik.",
  },
};

export function refineCroatiaSplitTimeline(
  origFidUpper: string,
  step: number,
  res: ResolvedTerritory
): ResolvedTerritory {
  // --- A. Parent county refinements (Step 8–12 Zara annexation & Step 67 SAO Krajina / coastal distinction) ---
  if (origFidUpper === 'HR_HIST_ZADAR' && step >= 8 && step <= 12) {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Biograd (Zaravecchia), Nin & Isole — Provincia di Zara (Governatorato della Dalmazia, Mag 1941 – Set 1943)',
      note: "Trattati di Roma (18 maggio 1941): la fascia costiera di Biograd na Moru (Zaravecchia), Nin (Nona), Novigrad e le isole di Dugi Otok, Ugljan e Pašman vengono annesse direttamente al Regno d'Italia nella Provincia di Zara (Governatorato della Dalmazia).",
      adminEntity: "Regno d'Italia — Governatorato della Dalmazia (Provincia di Zara)",
    };
  }
  if (origFidUpper === 'HR_HIST_ZADAR' && step >= 13 && step <= 15) {
    return {
      ...res,
      name: 'Biograd, Nin & Isole — Occupazione Tedesca / Dalmazia Settentrionale (Post-8 Set 1943)',
      note: "8 Settembre 1943 – Autunno 1944: dopo l'armistizio italiano la costa di Biograd, Nin e le isole dell'arcipelago zaratino cadono sotto occupazione militare tedesca (Wehrmacht) prima della liberazione partigiana (ott 1944).",
    };
  }
  if (step === 67 && CROATIA_PARENT_LABELS_1991[origFidUpper]) {
    const label = CROATIA_PARENT_LABELS_1991[origFidUpper];
    return {
      ...res,
      o: 'DFJ',
      fac: 'Neutrale',
      name: `${label} — Repubblica di Croazia (Costituzione di Natale 22 Dic 1990 · RSFJ)`,
      note: `31 Dicembre 1990 (${label}): territorio saldamente sotto autorità della Repubblica di Croazia (HDZ / Franjo Tuđman) dopo le elezioni multipartitiche e la Costituzione del 22 dic 1990; la sovranità giuridica internazionale resta ancora della RSFJ (co-bandiera CRO_1990).`,
    };
  }
  if (step === 68 && CROATIA_PARENT_LABELS_1991[origFidUpper]) {
    const label = CROATIA_PARENT_LABELS_1991[origFidUpper];
    return {
      ...res,
      name: `${label} — Repubblica di Croazia (Indip. 8 Ott 1991 · CRO_1990)`,
    };
  }

  // --- B. *_RSK sub-polygon refinements across Steps 0..67 ---
  if (step >= 68) return res;
  const meta = RSK_META[origFidUpper];
  if (!meta) return res;

  // 1. HR025_RSK (Baranja / Beli Manastir) — distinct Hungarian sovereignty 1941–1944 & Danube Banovina 1936–41!
  if (origFidUpper === 'HR025_RSK') {
    if (step <= 3) {
      return {
        o: 'YUG',
        fac: 'Neutrale',
        name: 'Baranja / Beli Manastir & Darda (Banovina del Danubio — Regno di Jugoslavia)',
        note: `${meta.preNote} Amministrata nella Banovina del Danubio (Dunavska banovina, sede Novi Sad).`,
        adminEntity: 'Regno di Jugoslavia — Dunavska Banovina',
      };
    }
    if (step <= 7) {
      return {
        o: 'YUG',
        fac: 'Neutrale',
        name: 'Baranja / Beli Manastir & Darda (Banovina del Danubio — Esclusa dalla Banovina di Croazia)',
        note: `${meta.preNote} A differenza di Osijek a sud della Drava, l'Accordo Cvetković–Maček (26 ago 1939) lasciò la Baranja nella Banovina del Danubio fino all'aprile 1941.`,
        adminEntity: 'Regno di Jugoslavia — Dunavska Banovina (Pre-Aprile 1941)',
      };
    }
    if (step <= 15) {
      return {
        o: 'HUN',
        fac: 'Asse',
        name: 'Pélmonostor / Baranya vármegye (Baranja — Annessione Ungherese, Apr 1941 – Nov 1944)',
        note: meta.wwiiNote,
        adminEntity: "Regno d'Ungheria — Baranya vármegye (Pélmonostor)",
      };
    }
    if (step <= 17) {
      return {
        o: 'DFJ',
        fac: 'Alleati',
        name: 'Baranja / Beli Manastir (Liberata — Battaglia di Batina, Nov 1944 · DFJ)',
        note: meta.libNote,
        adminEntity: 'Demokratska Federativna Jugoslavija (DFJ) — Baranja',
      };
    }
  }

  // 2. HR034_RSK (Knin & Drniš) — NDH Zone II (NOT direct Italian Governorate annexation!) & Battle of Knin
  if (origFidUpper === 'HR034_RSK') {
    if (step >= 8 && step <= 12) {
      return {
        o: 'CRO',
        fac: 'Fantoccio',
        name: 'Knin & Drniš (Grande Župa Bribir e Sidraga — NDH, Zona II Italiana)',
        note: meta.wwiiNote,
        adminEntity: 'Stato Indipendente di Croazia (NDH) — Zona II Smilitarizzata',
      };
    }
    if (step >= 13 && step <= 15) {
      return {
        o: 'CRO',
        fac: 'Asse',
        name: 'Knin & Drniš (NDH · Presidio Wehrmacht / XV Gebirgs-AK)',
        note: "8 Settembre 1943 – Autunno 1944: dopo l'armistizio italiano la Wehrmacht (XV Corpo d'Armata da montagna) assume il controllo militare di Knin e Drniš a sostegno dello NDH.",
        adminEntity: 'NDH / Comando Militare Tedesco (Knin)',
      };
    }
    if (step >= 16 && step <= 17) {
      return {
        o: 'DFJ',
        fac: 'Alleati',
        name: 'Knin & Drniš (Liberata — Battaglia di Knin, 3–4 Dic 1944 · NOVJ)',
        note: meta.libNote,
        adminEntity: 'Demokratska Federativna Jugoslavija (DFJ) — Dalmazia Interna',
      };
    }
  }

  // 3. HR_HIST_ZADAR_RSK (Benkovac, Obrovac & Gračac) — Italian Province of Zara 1941–43 (Gračac NDH Zone II)
  if (origFidUpper === 'HR_HIST_ZADAR_RSK') {
    if (step >= 8 && step <= 12) {
      return {
        o: 'ITA',
        fac: 'Asse',
        name: 'Bencovazzo / Obbrovazzo (Provincia di Zara — Dalmazia; Gračac in Zona II NDH)',
        note: meta.wwiiNote,
        adminEntity: "Regno d'Italia — Governatorato della Dalmazia (Provincia di Zara)",
      };
    }
    if (step >= 13 && step <= 15) {
      return {
        o: 'CRO',
        fac: 'Fantoccio',
        name: 'Benkovac, Obrovac & Gračac (Occupazione Tedesca / NDH — Post-8 Set 1943)',
        note: "8 Settembre 1943 – Autunno 1944: ritiratisi i presidi italiani, la Wehrmacht e le forze NDH presidiano la Bukovica (Benkovac/Obrovac) e la conca di Gračac contro l'8° Corpo NOVJ.",
        adminEntity: 'Wehrmacht / NDH — Bukovica & Lika Meridionale',
      };
    }
    if (step >= 16 && step <= 17) {
      return {
        o: 'DFJ',
        fac: 'Alleati',
        name: "Benkovac, Obrovac & Gračac (Liberata dall'8° Corpo NOVJ — Autunno 1944)",
        note: meta.libNote,
        adminEntity: 'Demokratska Federativna Jugoslavija (DFJ) — Dalmazia Settentrionale',
      };
    }
  }

  // 4. Generic accurate labels & historical notes for all 8 *_RSK sub-polygons across remaining eras
  if (step <= 3) {
    return {
      ...res,
      name: `${meta.shortName} (${meta.yugBanovina} — Regno di Jugoslavia)`,
      note: meta.preNote,
    };
  }
  if (step <= 7) {
    return {
      ...res,
      name: meta.inBanovina1939
        ? `${meta.shortName} (Banovina di Croazia — Accordo Cvetković–Maček)`
        : `${meta.shortName} (${meta.yugBanovina})`,
      note: meta.preNote,
    };
  }
  if (step <= 15) {
    return {
      ...res,
      name: `${meta.shortName} (NDH — 1941–1944)`,
      note: meta.wwiiNote,
    };
  }
  if (step <= 17) {
    const isSrem = origFidUpper === 'HR026_RSK';
    return {
      ...res,
      name:
        res.o === 'DFJ'
          ? `${meta.shortName} (Liberata — ${isSrem ? 'Fronte di Sirmia, Apr 1945' : 'NOVJ / DFJ, 1944–1945'})`
          : `${meta.shortName} (${isSrem ? 'Fronte di Sirmia / Sremski Front — NDH' : 'NDH — Fine Guerra'})`,
      note: meta.libNote,
    };
  }
  if (step === 18) {
    return {
      ...res,
      name: `${meta.shortName} (DFJ — Demokratska Federativna Jugoslavija, 1945)`,
      note: meta.libNote,
    };
  }
  if (step <= 39) {
    return {
      ...res,
      name: `${meta.shortName} (Repubblica Popolare di Croazia — FNRJ)`,
      note:
        step >= 21
          ? `${meta.preNote} Parte della Repubblica Popolare di Croazia nella FNRJ (non allineata dopo la rottura Tito–Stalin del 1948).`
          : `${meta.preNote} Parte della Repubblica Popolare di Croazia nella FNRJ (costituzione del 1946–1947).`,
    };
  }
  if (step <= 66) {
    return {
      ...res,
      name: `${meta.shortName} (Repubblica Socialista di Croazia — SFRJ)`,
      note: `${meta.preNote} Parte della Repubblica Socialista di Croazia nella SFRJ (Costituzione del 7 aprile 1963).`,
    };
  }
  // step === 67 (DIC 1990)
  return {
    ...res,
    o: 'DFJ',
    fac: 'Neutrale',
    name: meta.sao1990
      ? `${meta.shortName} (SAO Krajina — 21 Dic 1990 · RSFJ)`
      : `${meta.shortName} (Repubblica di Croazia · RSFJ — Dic 1990)`,
    note: meta.saoNote1990,
  };
}
