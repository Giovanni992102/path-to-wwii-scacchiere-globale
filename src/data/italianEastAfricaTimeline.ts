/**
 * APPROFONDIMENTO STORICO PER ERITREA ITALIANA (1936–1940) E SOMALIA ITALIANA / AFIS (1936–1940, 1950–1954)
 * Copre esclusivamente i periodi di amministrazione italiana effettiva ("finché esistono"):
 * - Colonia / Governo dell'Eritrea (Steps 0–7: GEN 1936 – OTT 1940, prima di Cheren/Massaua Apr 1941)
 * - Colonia / Governo della Somalia (Steps 0–7: GEN 1936 – OTT 1940, prima di Chisimaio/Mogadiscio Feb 1941)
 * - AFIS — Amministrazione Fiduciaria Italiana della Somalia (Steps 25–31: GIU 1950 – DIC 1954, Mandato ONU)
 */

import type { FactionType } from '../types';

export interface ColonyPhaseEntry {
  name: string;
  adminTitle: string;
  note: string;
}

export function resolveEritreaItalianPhase(step: number): ColonyPhaseEntry {
  if (step <= 0) {
    return {
      name: "Colonia Eritrea (Regno d'Italia — Base della Campagna d'Etiopia)",
      adminTitle: "Colonia del Regno d'Italia — Governo dell'Eritrea (Pietro Badoglio / Asmara)",
      note: "Colonia primogenita fondata nel 1890: nel gennaio 1936 Asmara (Quartier Generale del Maresciallo Pietro Badoglio), Massaua e gli aeroporti di Gura e Otumlo fungono da principale retrovia logistica per le armate italiane impegnate sul fronte settentrionale etiopico (Tembien e Amba Aradam).",
    };
  }
  if (step <= 2) {
    return {
      name: "Governo dell'Eritrea (AOI — \"Grande Eritrea\" & Teleferica Massaua–Asmara)",
      adminTitle: "Governo Generale dell'AOI — Governo dell'Eritrea (Asmara / Massaua)",
      note: "Con la Legge Organica dell'AOI (1° giugno 1936, n. 1019) nasce la \"Grande Eritrea\", ampliata con il Tigrè storico e la Dancalia. Nel 1937 entra in funzione la monumentale teleferica Massaua–Asmara (75 km) mentre Asmara assume il volto urbanistico razionalista della \"Piccola Roma\".",
    };
  }
  if (step <= 5) {
    return {
      name: "Governo dell'Eritrea (AOI — Strada della Vittoria & Base Navale Mar Rosso)",
      adminTitle: "Governo Generale dell'AOI — Governo dell'Eritrea (Gov. Giuseppe Daodice)",
      note: "Vigilia del conflitto (1939): completati i grandi assi asfaltati Asmara–Dessiè–Addis Abeba (\"Strada della Vittoria\") e Assab–Sardò; potenziamento della base navale di Massaua (Comando Superiore Navale AOI) e apprestamenti difensivi ai passi di Cheren e Tessenei sul confine sudanese.",
    };
  }
  if (step === 6) {
    return {
      name: "Governo dell'Eritrea (AOI in Guerra — Isolamento di Suez & Mar Rosso)",
      adminTitle: "Governo Generale dell'AOI — Governo dell'Eritrea (Gen. Luigi Frusci · Giugno 1940)",
      note: "10 giugno 1940: con l'entrata in guerra dell'Italia, il blocco britannico di Suez e di Aden isola completamente la colonia dalla madrepatria. Da Massaua salpano i sommergibili (tra cui Galileo Galilei e Macallè) e i cacciatorpediniere della Flottiglia del Mar Rosso mentre le truppe di Frusci si schierano sul confine del Sudan.",
    };
  }
  return {
    name: "Governo dell'Eritrea (AOI — Presa di Cassala & Flottiglia del Mar Rosso)",
    adminTitle: "Governo Generale dell'AOI — Governo dell'Eritrea (Gen. Luigi Frusci · Ottobre 1940)",
    note: "Autunno 1940: le colonne coloniali del Gen. Luigi Frusci mantengono la città sudanese di Cassala (Kassala, conquistata il 4 luglio 1940) e Gallabat, mentre i cacciatorpediniere (Pantera, Tigre, Leone, Sauro, Battisti) e i MAS basati a Massaua conducono incursioni contro i convogli alleati del Mar Rosso.",
  };
}

export function resolveSomaliaItalianAndAfisPhase(step: number): ColonyPhaseEntry {
  // 1. AFIS — Amministrazione Fiduciaria Italiana della Somalia (1° aprile 1950 – 1960)
  if (step >= 31) {
    return {
      name: "Amministrazione Fiduciaria Italiana della Somalia (AFIS — Bandiera Somala 12 Ott 1954)",
      adminTitle: "Amministrazione Fiduciaria Italiana della Somalia — AFIS (ONU / Repubblica Italiana — Amb. Enrico Martino, Mogadiscio)",
      note: "Dicembre 1954: consolidamento politico dell'AFIS sotto l'Amministratore Enrico Martino dopo le prime elezioni municipali della storia somala (28 marzo 1954, ampia affermazione della Lega dei Giovani Somali / SYL). Il 12 ottobre 1954 viene ufficialmente adottata e issata a Mogadiscio, accanto al vessillo ONU e al Tricolore italiano, la bandiera nazionale somala azzurra con stella bianca a cinque punte disegnata da Mohammed Awale Liban.",
    };
  }
  if (step === 30) {
    return {
      name: "Amministrazione Fiduciaria Italiana della Somalia (AFIS — Amministratore Enrico Martino, Dic 1953)",
      adminTitle: "Amministrazione Fiduciaria Italiana della Somalia — AFIS (ONU / Repubblica Italiana — Amb. Enrico Martino, Mogadiscio)",
      note: "Dicembre 1953: nel settembre 1953 l'Ambasciatore Enrico Martino succede a Giovanni Fornari alla guida dell'AFIS; promulgazione dell'ordinamento per le prime elezioni amministrative a suffragio municipale e intesa con il Consiglio Territoriale e la SYL verso la transizione costituzionale.",
    };
  }
  if (step === 29) {
    return {
      name: "Amministrazione Fiduciaria Italiana della Somalia (AFIS — Commissariati Regionali & Riforme, 1952)",
      adminTitle: "Amministrazione Fiduciaria Italiana della Somalia — AFIS (ONU / Repubblica Italiana — Amb. Giovanni Fornari, Mogadiscio)",
      note: "Dicembre 1952: sotto la guida dell'Amministratore Giovanni Fornari l'AFIS consolida i sei commissariati regionali (Benadir, Alto Giuba, Basso Giuba, Mudugh, Migiurtinia, Hiran), espande l'istruzione pubblica somala e i programmi idraulico-agricoli lungo lo Uebi Scebeli e il Giuba.",
    };
  }
  if (step >= 27) {
    return {
      name: "Amministrazione Fiduciaria Italiana della Somalia (AFIS — Consiglio Territoriale, 1951)",
      adminTitle: "Amministrazione Fiduciaria Italiana della Somalia — AFIS (ONU / Repubblica Italiana — Amb. Giovanni Fornari, Mogadiscio)",
      note: "1951 (Mandato ONU AFIS): insediamento a Mogadiscio del primo Consiglio Territoriale consultivo somalo (gennaio 1951) con delegati regionali e dei partiti politici (SYL e Hisbia Digil Mirifle); apertura della Scuola di Politica e Amministrazione per formare la futura classe dirigente somala in vista dell'indipendenza del 1960.",
    };
  }
  if (step === 26) {
    return {
      name: "Amministrazione Fiduciaria Italiana della Somalia (AFIS — Accordo di Tutela ONU 2 Dic 1950)",
      adminTitle: "Amministrazione Fiduciaria Italiana della Somalia — AFIS (ONU / Repubblica Italiana — Amb. Giovanni Fornari, Mogadiscio)",
      note: "31 Dicembre 1950: il 2 dicembre 1950 l'Assemblea Generale dell'ONU ratifica formalmente l'Accordo di Tutela per l'AFIS guidata dall'Amministratore Giovanni Fornari e vigilata dal Consiglio Consultivo ONU (Colombia, Egitto, Filippine); in corso la circolazione della nuova moneta ('somalo') e la formazione del Corpo di Sicurezza della Somalia con i Carabinieri.",
    };
  }
  if (step >= 25) {
    return {
      name: "Amministrazione Fiduciaria Italiana della Somalia (AFIS — Mandato ONU dal 1° Aprile 1950, Mogadiscio)",
      adminTitle: "Amministrazione Fiduciaria Italiana della Somalia — AFIS (ONU / Repubblica Italiana — Amb. Giovanni Fornari, Mogadiscio)",
      note: "Il 1° aprile 1950 cessa l'amministrazione militare britannica (BMA) nell'ex Somalia Italiana e inizia ufficialmente il mandato decennale (1950–1960) dell'Amministrazione Fiduciaria Italiana della Somalia (AFIS) per conto delle Nazioni Unite (Risoluzione ONU 289 del 21 novembre 1949), con esposizione congiunta della bandiera ONU e del Tricolore della Repubblica Italiana sotto l'Amministratore Giovanni Fornari a Mogadiscio (il Somaliland Britannico e l'Ogaden restano rispettivamente a Regno Unito ed Etiopia).",
    };
  }

  // 2. Colonia / Governo della Somalia Italiana (Steps 0–7: 1936–1940)
  if (step <= 0) {
    return {
      name: "Colonia della Somalia Italiana (Mogadiscio / Oltregiuba — Fronte Sud)",
      adminTitle: "Colonia del Regno d'Italia (Capoluogo Mogadiscio — Gen. Rodolfo Graziani)",
      note: "Possedimento italiano sull'Oceano Indiano unificato nel 1908 e ampliato nel 1924–25 con l'annessione dell'Oltregiuba (Chisimaio). Nel gennaio 1936 Mogadiscio e Dolo sostengono l'offensiva meridionale del Gen. Rodolfo Graziani sul Ganale Doria e su Neghelli contro l'Impero d'Etiopia.",
    };
  }
  if (step <= 2) {
    return {
      name: "Governo della Somalia (AOI — Ogaden, SAIS & Genale)",
      adminTitle: "Governo Generale dell'AOI — Governo della Somalia (Mogadiscio · Gov. Francesco Saverio Caroselli)",
      note: "Organizzato come Governo della Somalia dell'AOI dal R.D.L. 1° giugno 1936 n. 1019 con l'incorporazione dell'Ogaden; polo agro-industriale SAIS (zucchero e cotone) al Villaggio Duca degli Abruzzi (Giohar), comprensorio irriguo di Genale e porti di Mogadiscio, Merca e Chisimaio.",
    };
  }
  if (step <= 5) {
    return {
      name: "Governo della Somalia (AOI — Strada Imperiale & Bande Dubat)",
      adminTitle: "Governo Generale dell'AOI — Governo della Somalia (Gov. Francesco Saverio Caroselli)",
      note: "1939: completamento della grande arteria 'Strada Imperiale' Mogadiscio–Belet Uen–Ferfer–Giggiga, piena integrazione degli ex sultanati settentrionali (Migiurtinia, Obbia e Nogal) e schieramento dei Gruppi Bande Dubat a presidio delle frontiere del Kenya e della Somalia Britannica.",
    };
  }
  if (step === 6) {
    return {
      name: "Governo della Somalia (AOI in Guerra — Fronte del Giuba)",
      adminTitle: "Governo Generale dell'AOI — Settore Meridionale Somalia (Gen. Carlo De Simone · Giugno 1940)",
      note: "Giugno 1940: allo scoppio del conflitto la 101ª e 102ª Divisione Somala (Gen. Carlo De Simone) e i reparti Dubat presidiano la linea fluviale del Giuba (Chisimaio–Bardera–Dolo) contro le forze del Commonwealth in Kenya, mentre la costa sull'Oceano Indiano è isolata dalla madrepatria.",
    };
  }
  return {
    name: "Governo della Somalia (AOI — Incursioni in Kenya & Blocco Navale sul Benadir)",
    adminTitle: "Governo Generale dell'AOI — Governo della Somalia (Mogadiscio · Ottobre 1940)",
    note: "Ottobre 1940: in concomitanza con la conquista italiana della Somalia Britannica a nord, colonne mobili dalla Somalia e dal Borana occupano i posti di confine keniani di El Wak, Buna e Moyale, mentre Mogadiscio e Chisimaio subiscono il blocco marittimo e i raid navali della Royal Navy.",
  };
}

export type EritreaSector = 'ASMARA' | 'ASSAB' | 'NAKFA' | 'REST';

export interface EritreaResolvedEntry {
  o: 'ITA' | 'UK' | 'ETH' | 'ERI_EPLF';
  name: string;
  note: string;
  faction?: FactionType;
  adminTitle: string;
}

export function detectEritreaSector(cleanId: string, nrm: string): EritreaSector {
  if (cleanId === 'HIST_XX_ERITREA_ASMARA_ENCLAVE' || (nrm.includes('asmara') && !nrm.includes('italy'))) {
    return 'ASMARA';
  }
  if (cleanId === 'HIST_XX_ERITREA_ASSAB_ENCLAVE' || nrm.includes('assab')) {
    return 'ASSAB';
  }
  if (cleanId === 'HIST_XX_ERITREA_NAKFA_SAHEL' || nrm.includes('nakfa')) {
    return 'NAKFA';
  }
  return 'REST';
}

export function resolveEritreaTerritory(cleanId: string, nrm: string, s: number): EritreaResolvedEntry {
  const sector = detectEritreaSector(cleanId, nrm);

  if (s >= 68) {
    const label =
      sector === 'NAKFA'
        ? 'Sahel / Nakfa — Eritrea (Governo Provvisorio EPLF · Dic 1991)'
        : sector === 'ASSAB'
          ? 'Assab — Liberata dall’EPLF (25 Mag 1991 · Governo Provvisorio)'
          : sector === 'ASMARA'
            ? 'Asmara / Maekel — Capitale De Facto EPLF (Liberata 24 Mag 1991)'
            : 'Massaua & Bassopiani — Eritrea (Governo Provvisorio EPLF · Dic 1991)';
    return {
      o: 'ERI_EPLF',
      name: label,
      note: "24–25 Maggio / 31 Dicembre 1991 (Eritrea — De Facto Indipendente): dopo la fuga di Mengistu (21 mag), l'EPLF di Isaias Afwerki libera Asmara (24 mag) e Assab (25 mag) assumendo il pieno controllo di tutta l'Eritrea (riconoscimento formale e indipendenza ONU solo nel 1993).",
      faction: 'Neutrale',
      adminTitle: 'Governo Provvisorio dell’Eritrea (EPLF · Isaias Afwerki · Dic 1991 · EPLF_1977)',
    };
  }

  if (s >= 67) {
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel & Afabet / Nakfa — EPLF (Consolidamento Controllo Nord Eritrea 1990 · EPLF_1977)",
        note: "31 Dicembre 1990 (Eritrea Settentrionale — Sahel / Afabet): l'EPLF consolida il controllo del nord dell'Eritrea e del corridoio verso il porto di Massaua conquistato con l'Operazione Fenkil a febbraio 1990 (bandiera EPLF_1977).",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Sahel & Afabet (Dic 1990 · EPLF_1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Strategico PDRE sul Mar Rosso (Mengistu Dic 1990 · ETH)",
        note: "31 Dicembre 1990 (Eritrea — Porto di Assab): dopo la perdita di Massaua a febbraio 1990 (Operazione Fenkil), Assab resta l'unico grande sbocco marittimo controllato dalla Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu Haile Mariam ancora al potere fino al mag 1991).",
        faction: 'Comintern',
        adminTitle: "Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu) — Assab (Dic 1990)",
      };
    }
    if (sector === 'ASMARA') {
      return {
        o: 'ETH',
        name: "Asmara / Maekel — Enclave PDRE Assediata (Ponte Aereo Etiope · Dic 1990 · ETH)",
        note: "Febbraio – 31 Dicembre 1990 (Eritrea — Asmara): dopo la caduta di Massaua in mano all'EPLF (8–10 feb 1990), la guarnigione etiopica di Asmara resta isolata via terra e rifornita esclusivamente tramite ponte aereo dalla PDRE di Mengistu Haile Mariam fino al maggio 1991.",
        faction: 'Comintern',
        adminTitle: "Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu) — Asmara Assediata (Dic 1990)",
      };
    }
    return {
      o: 'ERI_EPLF',
      name: "Massaua & Bassopiani Eritrei — EPLF (Operazione Fenkil 8–10 Feb 1990 · EPLF_1977)",
      note: "8–10 Febbraio – 31 Dicembre 1990 (Eritrea — Conquista EPLF di Massaua): con l'Operazione Fenkil (8–10 feb 1990), l'EPLF espugna il porto strategico di Massaua tagliando fuori via terra Asmara e collegando i bassopiani al Sahel liberato (Asmara e Assab restano presidiate dalla PDRE fino al mag 1991).",
      faction: 'Neutrale',
      adminTitle: "Eritrean People's Liberation Front (EPLF) — Massaua & Territori Liberati (Dic 1990 · EPLF_1977)",
    };
  }

  if (s >= 65) {
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel & Roccaforte di Afabet / Nakfa — EPLF (Vittoria di Afabet 17–20 Mar 1988 · EPLF_1977)",
        note: "17–20 Marzo – 31 Dicembre 1988 (Eritrea Settentrionale — Vittoria EPLF di Afabet): nella battaglia decisiva di Afabet (17–20 marzo 1988) l'EPLF annienta il Comando Nadew dell'esercito etiopico (catturando imponenti depositi d'armi pesanti e ufficiali consiglieri sovietici) e avanza oltre il Sahel verso Keren e i dintorni di Massaua (bandiera EPLF_1977).",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Afabet & Sahel (Mar–Dic 1988 · EPLF_1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Strategico PDRE sul Mar Rosso (Mengistu 1988 · ETH)",
        note: "31 Dicembre 1988 (Eritrea — Porto di Assab): principale scalo marittimo militare ed economico della Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu Haile Mariam) dopo il crollo del Comando Nadew ad Afabet nel nord.",
        faction: 'Comintern',
        adminTitle: "Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu) — Assab (Dic 1988)",
      };
    }
    return {
      o: 'ETH',
      name:
        sector === 'ASMARA'
          ? "Asmara / Maekel & Massaua — Piazzeforti PDRE Assediate dopo Afabet (Mar–Dic 1988 · ETH)"
          : "Eritrea — Enclavi Urbane PDRE sotto Pressione EPLF dopo la Sconfitta di Afabet (1988)",
      note: "Marzo – 31 Dicembre 1988 (Eritrea — Post-Afabet): dopo la disfatta del Comando Nadew ad Afabet (17–20 marzo 1988), la PDRE di Mengistu Haile Mariam proclama la mobilitazione generale ma vede ridursi il proprio controllo militare effettivo alle sole piazzeforti principali di Asmara, Keren, Massaua e Assab.",
      faction: 'Comintern',
      adminTitle: "Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu) — Asmara & Massaua (Dic 1988)",
    };
  }

  if (s >= 62) {
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel Settentrionale & Roccaforte di Nakfa — EPLF (Difesa Controffensiva Etiope 1985 · EPLF_1977)",
        note: "Estate – 31 Dicembre 1985 (Eritrea Settentrionale — Sahel / Nakfa): nonostante la controffensiva dell'esercito etiopico che in luglio–agosto riconquista Barentu e Tessenei nel Bassopiano Occidentale, l'EPLF conserva saldamente le montagne fortificate di Nakfa e il Sahel settentrionale (Operazione Bahre Negash respinta alla fine del 1985 · bandiera EPLF_1977).",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Roccaforte di Nakfa / Sahel (1985 · EPLF_1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Strategico Etiope sul Mar Rosso (Derg / WPE 1985 · ETH)",
        note: "31 Dicembre 1985 (Eritrea — Porto di Assab): scalo marittimo strategico dell'Etiopia socialista del Derg/WPE sul Mar Rosso meridionale.",
        faction: 'Comintern',
        adminTitle: "Etiopia (Derg / WPE · Mengistu Haile Mariam) — Porto di Assab (Dic 1985)",
      };
    }
    return {
      o: 'ETH',
      name:
        sector === 'ASMARA'
          ? "Asmara / Maekel, Barentu & Massaua — Riconquista Barentu / Tessenei (Lug–Ago 1985 · ETH)"
          : "Eritrea — Riconquista Etiope di Barentu & Tessenei (Estate 1985) vs Nakfa EPLF",
      note: "Luglio–Agosto / 31 Dicembre 1985 (Eritrea — Offensiva Etiope): l'esercito etiopico (Derg/WPE) riconquista Barentu e Tessenei nell'ovest dell'Eritrea dopo la breve presa EPLF di luglio, ma non riesce a sfondare verso la roccaforte EPLF di Nakfa nel Sahel.",
      faction: 'Comintern',
      adminTitle: "Etiopia (Derg / WPE · Mengistu) — Barentu, Asmara & Massaua (Dic 1985)",
    };
  }

  if (s >= 61) {
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel Settentrionale, Nakfa & Mersa Teklai — EPLF (Sfondamento Mar 1984 sul Mar Rosso · EPLF_1977)",
        note: "Marzo – 31 Dicembre 1984 (Eritrea Settentrionale — Sfondamento EPLF & Presa di Mersa Teklai): nel marzo 1984 le forze dell'EPLF sfondano il fronte etiopico a nord-est di Nakfa travolgendo il Comando Wukaw del Derg e conquistando il porto costiero di Mersa Teklai sul Mar Rosso, ampliando la roccaforte liberata del Sahel (bandiera EPLF_1977).",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Nakfa & Mersa Teklai sul Mar Rosso (Mar–Dic 1984 · EPLF_1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Strategico Etiope sul Mar Rosso (Derg / WPE 1984 · ETH)",
        note: "31 Dicembre 1984 (Eritrea — Porto di Assab): scalo marittimo militare e umanitario strategico dell'Etiopia del Derg/WPE sul Mar Rosso meridionale.",
        faction: 'Comintern',
        adminTitle: "Etiopia (Derg / WPE · Mengistu Haile Mariam) — Porto Strategico di Assab (Dic 1984)",
      };
    }
    return {
      o: 'ETH',
      name:
        sector === 'ASMARA'
          ? "Asmara / Maekel & Massaua — Presidio Etiope (Dopo Perdita di Mersa Teklai Mar 1984 · ETH)"
          : "Eritrea — Centri Urbani Etiopi & Fronte Settentrionale dopo Caduta di Mersa Teklai (1984)",
      note: "Marzo – 31 Dicembre 1984 (Eritrea — Derg/WPE vs EPLF): il governo etiopico mantiene le piazzeforti urbane di Asmara, Massaua, Keren e Barentu, ma subisce a marzo 1984 il grave sfondamento EPLF sul fronte nord-orientale del Sahel con la perdita di Mersa Teklai sul Mar Rosso.",
      faction: 'Comintern',
      adminTitle: "Etiopia (Derg / WPE · Mengistu) — Enclavi Urbane Eritree (Post-Mersa Teklai 1984)",
    };
  }

  if (s >= 56) {
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel Settentrionale & Roccaforte di Nakfa — EPLF (5ª Offensiva Respinta & Controffensiva Dic 1979 · EPLF_1977)",
        note: "1° Gennaio – 31 Dicembre 1979 (Eritrea Settentrionale — Fronte di Nakfa / Sahel): l'EPLF respinge la 4ª e la 5ª Offensiva del Derg etiopico (14–26 luglio 1979) e dal 2 al 16 dicembre 1979 lancia una vittoriosa controffensiva lungo il fronte di Nakfa, sfondando le posizioni etiopiche a Ithalbeb e ricacciando l'esercito di Addis Abeba fino al passo di Adi Shrum presso Afabet.",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Roccaforte Inespugnata di Nakfa / Sahel (Dic 1979 · EPLF_1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Strategico Etiope sul Mar Rosso (Derg Mengistu · Dic 1979 · ETH)",
        note: "31 Dicembre 1979 (Eritrea — Porto di Assab): principale scalo marittimo militare e logistico dell'Etiopia del Derg (Mengistu Haile Mariam) sul Mar Rosso meridionale.",
        faction: 'Neutrale',
        adminTitle: "Etiopia (Derg · Mengistu Haile Mariam) — Porto Strategico di Assab (Dic 1979)",
      };
    }
    return {
      o: 'ETH',
      name:
        sector === 'ASMARA'
          ? "Asmara / Maekel & Massaua — Presidio Etiope (Offensiva su Nakfa Respinta · ETH Dic 1979)"
          : "Eritrea — Centri Urbani & Bassopiano Occidentale (Derg ETH · Guerriglia ELF/EPLF Dic 1979)",
      note: "1° Gennaio – 31 Dicembre 1979 (Eritrea — Dopo il fallimento della 5ª Offensiva): le truppe etiopiche del Derg mantengono il controllo delle città principali (Asmara, Massaua, Keren, Agordat, Barentu, Tessenei) e delle vie di comunicazione, ma vengono respinte a luglio e nella controffensiva EPLF del 2–16 dicembre 1979 davanti a Nakfa ripiegando verso Afabet, mentre l'ELF conserva basi mobili nel Barka occidentale al confine sudanese.",
      faction: 'Neutrale',
      adminTitle: "Etiopia (Derg · Mengistu Haile Mariam) — Città & Arterie Eritree (Respinta 5ª Offensiva · Dic 1979)",
    };
  }

  if (s >= 55) {
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel Settentrionale & Roccaforte di Nakfa — EPLF (Controffensiva Etiope 1978 · EPLF_1977)",
        note: "Maggio – 31 Dicembre 1978 (Eritrea Settentrionale — Roccaforte di Nakfa / Sahel): dopo la grande controffensiva etiopica-sovietica che riconquista Asmara, Massaua, Agordat, Barentu e Keren (26–27 novembre 1978), i guerriglieri indipendentisti dell'EPLF attuano una ritirata strategica arroccandosi nella roccaforte fortificata di Nakfa tra le montagne del Sahel settentrionale.",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Roccaforte Montuosa di Nakfa / Sahel (Dic 1978 · EPLF_1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Etiope sul Mar Rosso (Controffensiva 1978 · ETH)",
        note: "31 Dicembre 1978 (Eritrea — Porto di Assab): principale sbocco marittimo etiopico sul Mar Rosso consolidato dal Derg di Mengistu Haile Mariam dopo la vittoria nell'Ogaden e l'offensiva del 1978.",
        faction: 'Neutrale',
        adminTitle: "Etiopia (Derg · Mengistu Haile Mariam) — Porto Strategico di Assab (Dic 1978)",
      };
    }
    return {
      o: 'ETH',
      name:
        sector === 'ASMARA'
          ? "Asmara / Maekel & Massaua — Liberate dall'Assedio (Controffensiva Etiope 1978 · ETH)"
          : "Eritrea — Città & Arterie Principali Riconquistate dall'Etiopia (Keren 26–27 Nov 1978 · ETH)",
      note: "Maggio – 31 Dicembre 1978 (Eritrea — Controffensiva Etiopica): conclusa la campagna nell'Ogaden, l'esercito dell'Etiopia rompe gli assedi di Asmara e del porto di Massaua e riconquista Barentu, Agordat, Tessenei, Decamhare e Keren (26–27 novembre 1978). Tutte le città, i porti e le arterie stradali eritree tornano a ETH mentre l'EPLF si attesta a Nakfa nel Sahel settentrionale.",
      faction: 'Neutrale',
      adminTitle: "Etiopia (Derg · Mengistu Haile Mariam) — Controllo Urbano & Costiero dell'Eritrea (Dic 1978)",
    };
  }

  if (s >= 54) {
    if (sector === 'ASMARA') {
      return {
        o: 'ETH',
        name: "Asmara / Maekel & Settore Massaua — Enclave Etiope Assediata da EPLF/ELF (Derg Mengistu · 31 Dic 1977)",
        note: "31 Dicembre 1977 (Eritrea — Enclave di Asmara & Massaua): dopo la caduta di Nakfa (mar) e Keren (lug 1977) in mano ai ribelli eritrei, le forze etiopiche del Derg di Mengistu Haile Mariam resistono assediate e rifornite per via aerea nella sola capitale Asmara, nella base navale parzialmente accerchiata di Massaua (e nella guarnigione isolata di Barentu) fino alla controffensiva del 1978.",
        faction: 'Neutrale',
        adminTitle: "Etiopia (Derg · Mengistu Haile Mariam) — Enclave Assediata di Asmara & Massaua (Dic 1977)",
      };
    }
    if (sector === 'ASSAB') {
      return {
        o: 'ETH',
        name: "Assab (Debubawi Keyih Bahri) — Porto Etiope Assediato sul Mar Rosso (Derg Mengistu · 31 Dic 1977)",
        note: "31 Dicembre 1977 (Eritrea — Porto Assediato di Assab): principale scalo etiopico sul Mar Rosso rimasto sotto il controllo delle truppe di Addis Abeba lungo la costa meridionale della Dancalia mentre l'85–90% dell'Eritrea è controllato da EPLF ed ELF.",
        faction: 'Neutrale',
        adminTitle: "Etiopia (Derg · Mengistu Haile Mariam) — Porto Strategico di Assab Assediato (Dic 1977)",
      };
    }
    if (sector === 'NAKFA') {
      return {
        o: 'ERI_EPLF',
        name: "Sahel Settentrionale & Nakfa Liberata — EPLF (Caduta 22–23 Mar 1977 · EPLF_1977)",
        note: "Marzo – 31 Dicembre 1977 (Sahel Settentrionale & Nakfa): il 22–23 marzo 1977 l'EPLF espugna la piazzaforte montuosa di Nakfa trasformandola nella propria capitale operativa di retrovia e centro logistico-sanitario sotterraneo nel Sahel (EPLF_1977).",
        faction: 'Neutrale',
        adminTitle: "Eritrean People's Liberation Front (EPLF) — Sede Liberata di Nakfa / Sahel (Dic 1977 · EPLF_1977)",
      };
    }
    return {
      o: 'ERI_EPLF',
      name: "Eritrea Liberata — Fronti Indipendentisti EPLF / ELF (~85–90% del Territorio al 31 Dic 1977 · Nakfa & Keren)",
      note: "Marzo – 31 Dicembre 1977 (Offensiva Indipendentista in Eritrea): approfittando dello sfondamento somalo nell'Ogaden, i fronti indipendentisti EPLF ed ELF espugnano Nakfa (marzo), Keren (luglio), Decamhare e Agordat controllando circa l'85–90% dell'Eritrea e stringendo d'assedio Asmara, Massaua e Assab (EPLF_1977 · pre-controffensiva etiopica estate 1978).",
      faction: 'Neutrale',
      adminTitle: "Eritrean People's Liberation Front (EPLF) & ELF — ~85–90% Territorio Eritreo (Nakfa / Keren · EPLF_1977)",
    };
  }

  if (s === 53) {
    const names: Record<EritreaSector, string> = {
      ASMARA: "Asmara & Massaua — Presidi del Derg in Eritrea (Fallimento «Marcia Rossa» 1976 · ETH_1975)",
      ASSAB: "Assab (Dancalia Meridionale) — Porto & Raffineria Statale dell'Etiopia (Derg 1976 · ETH_1975)",
      NAKFA: "Sahel Settentrionale & Nacfa — Guarnigione Assediata dall'EPLF (Pre-Caduta Mar 1977 · ETH)",
      REST: "Eritrea (14ª Provincia — Derg · Fallimento «Marcia Rossa» 1976 & Guerriglia EPLF/ELF)",
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: "31 Dicembre 1976 (Asmara & Massaua — Derg di Tafari Benti / Mengistu): fallita tra maggio e giugno 1976 la disastrosa «Marcia Rossa» delle milizie contadine verso il fronte eritreo, il Derg mantiene saldamente presidiati la capitale Asmara, il porto di Massaua e l'asse ferroviario, mentre l'ex stazione USA di Kagnew è in via di smobilitazione.",
      ASSAB: "31 Dicembre 1976 (Assab — Etiopia / Derg): scalo vitale dell'Etiopia sul Mar Rosso e sede dell'unica raffineria petrolifera statale del Paese lungo il confine afar, saldamente presidiato dalle forze armate del Derg prima della crisi del 1977.",
      NAKFA: "31 Dicembre 1976 (Sahel Settentrionale & Nacfa): dopo il collasso della «Marcia Rossa» etiopica (giu 1976), l'EPLF domina le zone rurali del Sahel stringendo d'assedio la guarnigione etiopica di Nacfa (che cadrà solo il 22–23 marzo 1977).",
      REST: "31 Dicembre 1976 (Eritrea — Regione Settentrionale sotto il Derg): tra il maggio e il giugno 1976 fallisce la «Marcia Rossa» (campagna Raza) lanciata dal Derg di Tafari Benti e Mengistu Haile Mariam; i fronti EPLF ed ELF controllano ampie aree rurali di Barka, Ansaba e Sahel, mentre l'esercito etiope conserva Asmara, Keren, Massaua, Assab e le principali città.",
    };
    return {
      o: 'ETH',
      name: names[sector],
      note: notes[sector],
      faction: 'Neutrale',
      adminTitle: "Etiopia (Derg Militare Socialista · Tafari Benti / Mengistu · Bandiera ETH_1975)",
    };
  }

  if (s === 52) {
    const names: Record<EritreaSector, string> = {
      ASMARA: "Asmara & Massaua — Battaglia di Asmara (Gen–Feb 1975) & Presidio del Derg (ETH_1975)",
      ASSAB: "Assab — Porto Strategico & Raffineria sul Mar Rosso (Derg · Tensione Afar 1975)",
      NAKFA: "Sahel & Nacfa — Retrovia Montuosa EPLF/ELF nella Guerra d'Eritrea (1975 · ETH_1975)",
      REST: "Eritrea (Etiopia del Derg — Offensiva congiunta EPLF/ELF & Tricolore Senza Leone ETH_1975)",
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: "31 Dicembre 1975 (Asmara & Massaua — Guerra d'Eritrea): tra il 31 gennaio e il febbraio 1975 l'offensiva congiunta di EPLF ed ELF raggiunge i sobborghi di Asmara provocando aspri combattimenti e pesanti rappresaglie del Derg; dal settembre 1975 sventola il tricolore etiopico privo del Leone di Giuda (ETH_1975).",
      ASSAB: "31 Dicembre 1975 (Assab — Etiopia / Derg): porto meridionale e raffineria statale sotto controllo del Derg, snodo critico per i rifornimenti navali etiopici durante l'insurrezione nella vicina Dancalia/Aussa (giugno 1975) e adozione del tricolore senza Leone di Giuda (ETH_1975).",
      NAKFA: "31 Dicembre 1975 (Sahel & Nacfa — Retrovia EPLF/ELF): sulle montagne del Sahel settentrionale e attorno a Nacfa si consolidano le basi logistiche e le officine dell'EPLF che nel 1975 riforniscono l'offensiva verso Asmara, mentre il presidio etiopico resta attestato nei capoluoghi fortificati.",
      REST: "Settembre – 31 Dicembre 1975 (Eritrea sotto il Derg): il regime militare socialista di Tafari Benti e Mengistu affronta una forte offensiva EPLF/ELF seguita alla battaglia nei sobborghi di Asmara (gen–feb 1975) e sostituisce la bandiera imperiale con il tricolore verde-giallo-rosso privo del Leone di Giuda (ETH_1975).",
    };
    return {
      o: 'ETH',
      name: names[sector],
      note: notes[sector],
      faction: 'Neutrale',
      adminTitle: "Etiopia (Derg Militare Socialista · Tafari Benti / Mengistu · Bandiera ETH_1975)",
    };
  }

  if (s === 51) {
    const names: Record<EritreaSector, string> = {
      ASMARA: "Asmara & Massaua — Presidio dell'Etiopia del Derg dopo il 12 Set 1974 (ETH_1974)",
      ASSAB: "Assab — Porto & Raffineria dell'Etiopia sotto la Giunta del Derg (Dic 1974 · ETH_1974)",
      NAKFA: "Sahel & Nacfa — Basi EPLF/ELF dopo la Deposizione del Negus (12 Set – 31 Dic 1974)",
      REST: "Eritrea (Etiopia del Derg — Aman Andom, «Sabato di Sangue» 23 Nov 1974 & Guerriglia EPLF/ELF)",
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: "12 Settembre – 31 Dicembre 1974 (Asmara & Massaua — Colpo di Stato del Derg): dopo la deposizione di Hailé Selassié I (12 set), il primo presidente del Derg Gen. Aman Andom (d'origine eritrea) tenta una mediazione ad Asmara ma viene ucciso nel «Sabato di Sangue» (23 nov 1974) per l'opposizione della linea dura di Mengistu.",
      ASSAB: "12 Settembre – 31 Dicembre 1974 (Assab — Etiopia del Derg): abolita la monarchia salomonica il 12 settembre 1974, la raffineria e il porto militare di Assab passano sotto l'autorità della giunta socialista del Derg (bandiera ETH_1974 privata della corona imperiale).",
      NAKFA: "12 Settembre – 31 Dicembre 1974 (Sahel & Nacfa): il fallimento della linea negoziale di Aman Andom dopo il «Sabato di Sangue» (23 novembre 1974) accelera l'intesa tattica tra EPLF ed ELF dalle basi del Sahel in vista dell'offensiva del gennaio 1975.",
      REST: "12 Settembre – 31 Dicembre 1974 (Eritrea dopo la fine dell'Impero d'Etiopia): rovesciato Hailé Selassié I, la giunta militare del Derg abolisce la corona sulla bandiera (ETH_1974); l'assassinio del leader moderato eritreo Gen. Aman Andom il 23 novembre 1974 chiude ogni spiraglio politico ad Asmara rafforzando EPLF ed ELF.",
    };
    return {
      o: 'ETH',
      name: names[sector],
      note: notes[sector],
      faction: 'Neutrale',
      adminTitle: "Etiopia (Giunta Militare del Derg · Dal 12 Set 1974 · Bandiera ETH_1974)",
    };
  }

  if (s >= 39) {
    const isAnnexYear = s === 39;
    const isLateEmpire = s >= 50;
    const names: Record<EritreaSector, string> = {
      ASMARA: isAnnexYear
        ? "Asmara & Massaua — Capoluogo della 14ª Provincia Imperiale & Kagnew Station (15 Nov 1962)"
        : "Asmara & Massaua — 14ª Provincia dell'Impero d'Etiopia & Stazione USA Kagnew",
      ASSAB: "Assab (Dancalia Meridionale) — Porto Imperiale sul Mar Rosso & Raffineria Etiopica",
      NAKFA: isAnnexYear
        ? "Sahel & Nacfa — Distretto Settentrionale annesso all'Impero d'Etiopia (15 Nov 1962)"
        : isLateEmpire
        ? "Sahel Settentrionale & Nacfa — Stato d'Emergenza & Basi EPLF/ELF (1970–1973)"
        : "Sahel Settentrionale & Nacfa — 14ª Provincia d'Etiopia (Stato d'Emergenza & Basi Guerriglia)",
      REST: "Eritrea — 14ª Provincia Ordinaria dell'Impero d'Etiopia (Annessione 15 Novembre 1962 · Guerriglia ELF)",
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: isAnnexYear
        ? "15 Novembre – 31 Dicembre 1962 (Asmara & Massaua): sciolto lo statuto federale del 1952, Asmara diviene capoluogo della 14ª provincia ordinaria dell'Impero d'Etiopia mentre la base statunitense di telecomunicazioni Kagnew Station e lo scalo di Massaua restano nodi strategici imperiali."
        : isLateEmpire
        ? "31 Dicembre 1973 (Asmara & Massaua): sede del governatorato provinciale imperiale e della Base Navale Etiopica a Massaua; la stazione USA Kagnew avvia il progressivo ritiro mentre cresce l'opposizione studentesca e militare contro il governo di Addis Abeba."
        : "1963–1972 (Asmara & Massaua — Impero d'Etiopia): centro nevralgico amministrativo dell'Eritrea annessa e sede della Base Navale Imperiale di Massaua nonché del centro USA Kagnew Station (fino al ridimensionamento degli anni '70).",
      ASSAB: isAnnexYear
        ? "15 Novembre – 31 Dicembre 1962 (Assab): principale scalo marittimo meridionale integrato direttamente nell'Impero unitario dopo l'abolizione della federazione eritrea, vitale per i collegamenti lungo la strada Assab–Combolcia–Addis Abeba."
        : "1963–1973 (Porto & Raffineria di Assab): dopo i lavori portuali jugoslavi (1961), nel 1967 viene inaugurata ad Assab la grande raffineria petrolifera costruita con assistenza tecnica sovietica, rendendo il porto il fulcro energetico dell'Impero sul Mar Rosso.",
      NAKFA: isAnnexYear
        ? "15 Novembre – 31 Dicembre 1962 (Sahel & Nacfa): il distretto settentrionale montuoso viene incorporato nella 14ª provincia imperiale unitaria dopo lo scioglimento della federazione voluta dall'ONU."
        : isLateEmpire
        ? "31 Dicembre 1973 (Sahel & Nacfa): sotto legge marziale dal dicembre 1970, l'altopiano isolato del Sahel intorno a Nacfa diviene la principale culla operativa dell'EPLF (staccatosi dall'ELF nel 1970–1973)."
        : "1963–1972 (Sahel & Nacfa): regione montuosa settentrionale segnata dall'estensione della guerriglia indipendentista dall'ovest verso il Mar Rosso, dalla scissione dell'EPLF (1970) e dalla proclamazione dello stato d'emergenza militare imperiale (dicembre 1970).",
      REST: isAnnexYear
        ? "15 Novembre – 31 Dicembre 1962 (Annessione dell'Eritrea all'Etiopia): sotto pressione politico-militare di Addis Abeba l'Assemblea Eritrea scioglie la federazione e il 15 novembre 1962 l'Imperatore Hailé Selassié annette il 100% del territorio come quattordicesima provincia ordinaria dell'Impero d'Etiopia, abolendo autonomia e bandiera federata (ERI_1952) mentre nel bassopiano occidentale (Gash-Barka / Anseba) prosegue la guerriglia indipendentista dell'ELF."
        : "1963–1973 (14ª Provincia dell'Impero d'Etiopia): integrata nello Stato unitario sotto Hailé Selassié I (con Cheren, Agordat e Barka teatri della guerriglia ELF, poi affiancata dal 1970 dalle brigate EPLF nel Sahel), l'Eritrea rimane sotto amministrazione imperiale fino alla rivoluzione del Derg nel settembre 1974.",
    };
    return {
      o: 'ETH',
      name: names[sector],
      note: notes[sector],
      faction: 'Alleati',
      adminTitle: "Impero d'Etiopia — 14ª Provincia dell'Eritrea (Imperatore Hailé Selassié I · Fine Federazione 15 Nov 1962)",
    };
  }

  if (s >= 29) {
    const names: Record<EritreaSector, string> = {
      ASMARA: "Asmara & Massaua — Regione Autonoma Federata dell'Eritrea (Capitale Federata & Kagnew Station)",
      ASSAB: "Assab — Porto della Regione Autonoma Federata dell'Eritrea (Federazione Etiopia–Eritrea)",
      NAKFA: "Sahel & Nacfa — Regione Autonoma Federata dell'Eritrea (Federazione Etiopia–Eritrea)",
      REST: "Regione Autonoma Federata dell'Eritrea — Federazione di Etiopia ed Eritrea (Entrata in Vigore della Risoluzione ONU 390 A(V) il 15 Settembre 1952: Anseba, Debub, Debubawi Keyih Bahri, Gash-Barka, Maekel, Semenawi Keyih Bahri)",
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: "15 Settembre 1952 – 1961 (Asmara & Massaua — Federazione di Etiopia ed Eritrea): Asmara ospita Parlamento e governo autonomo federato (Capo Esecutivo Tedla Bairu, poi Asfaha Woldemikael) con bandiera propria ERI_1952 accanto alla corona etiopica; dal maggio 1953 la base americana di Kagnew ad Asmara e lo scalo di Massaua assumono ruolo strategico nel Mar Rosso.",
      ASSAB: "15 Settembre 1952 – 1961 (Assab — Federazione di Etiopia ed Eritrea): porto federato eritreo con bandiera ERI_1952 e sovranità della corona etiopica; fra il 1958 e il 1961 Addis Abeba promuove ad Assab il potenziamento delle banchine marittime per il commercio estero dell'Impero.",
      NAKFA:
        s >= 38
          ? "31 Dicembre 1961 (Sahel & Nacfa — Federazione Etiopia–Eritrea): dopo la soppressione di fatto dei simboli autonomi federali (bandiera e lingue), il 1° settembre 1961 Hamid Idris Awate dà avvio ad Adal (nel vicino Barka) alla lotta armata del Fronte di Liberazione Eritreo (ELF), destinata a estendersi al Sahel."
          : "15 Settembre 1952 – 1960 (Sahel & Nacfa — Federazione di Etiopia ed Eritrea): distretto settentrionale costiero-montano inserito nella regione autonoma federata eritrea (bandiera azzurra ONU ERI_1952 sotto sovranità imperiale etiopica) prima della svolta armata del settembre 1961.",
      REST:
        s >= 38
          ? "31 Dicembre 1961 (Federazione di Etiopia ed Eritrea — Vigilia dell'Annessione 1962): mentre l'Eritrea mantiene formalmente lo status federale fino al 15 novembre 1962, il 1° settembre 1961 ad Adal nel bassopiano occidentale (Barka) Hamid Idris Awate apre la lotta armata dell'ELF contro l'accentramento di Addis Abeba."
          : "15 Settembre – 31 Dicembre 1952 (100% Federazione di Etiopia ed Eritrea): cessa l'Amministrazione Militare Britannica (BMA) sull'ex colonia italiana dell'Eritrea. In attuazione della Risoluzione ONU 390 A(V), tutte le regioni dell'Eritrea (Anseba, Debub, Debubawi Keyih Bahri, Gash-Barka, Maekel, Semenawi Keyih Bahri) vengono federate al 100% come unità autonoma dotata di proprio parlamento, governo (Capo Esecutivo Tedla Bairu) e bandiera ufficiale (azzurro ONU con ghirlanda d'ulivo verde) sotto la sovranità della corona dell'Impero d'Etiopia (Hailé Selassié I).",
    };
    return {
      o: 'ETH',
      name: names[sector],
      note: notes[sector],
      faction: 'Neutrale',
      adminTitle: "Federazione di Etiopia ed Eritrea — Regione Autonoma dell'Eritrea (Imperatore Hailé Selassié I · Capo Esecutivo Tedla Bairu, Asmara — dal 15 Set 1952)",
    };
  }

  if (s >= 28) {
    const suffix =
      sector === 'ASMARA'
        ? ' · Sede BMA Asmara & Porto di Massaua'
        : sector === 'ASSAB'
        ? ' · Porto BMA di Assab'
        : sector === 'NAKFA'
        ? ' · Distretto Sahel / Nacfa'
        : '';
    return {
      o: 'UK',
      name: `Eritrea (BMA Britannica in Transizione Costituente${suffix} — Federazione con l'Etiopia solo dal 15 Settembre 1952)`,
      note: '31 Dicembre 1951 (100% Amministrazione Militare Britannica BMA): sotto la supervisione del Commissario ONU Eduardo Anze Matienzo prosegue la redazione della Costituzione eritrea in attuazione della Risoluzione ONU 390 A(V), ma al 31 dicembre 1951 l\'Eritrea resta sotto piena Amministrazione Militare Britannica (la federazione con l\'Etiopia diverrà effettiva solo il 15 settembre 1952).',
      faction: 'Alleati',
      adminTitle: 'British Military Administration of Eritrea (BMA — Transizione ONU pre-Federazione Set 1952)',
    };
  }

  if (s >= 27) {
    return {
      o: 'UK',
      name:
        sector === 'ASSAB'
          ? 'Assab — Eritrea (BMA Britannica · Transizione pre-Federazione 1952)'
          : sector === 'NAKFA'
          ? 'Sahel & Nacfa — Eritrea (BMA Britannica · Transizione pre-Federazione 1952)'
          : 'Eritrea (BMA Britannica — Transizione pre-Federazione Etiopica 1952)',
      note: '30 Giugno 1951 (Amministrazione Militare Britannica BMA): prosegue il regime provvisorio britannico (British Military Administration) ad Asmara, Massaua e Assab in attuazione della Risoluzione ONU 390 A(V); la federazione con l\'Etiopia non entrerà in vigore prima del 15 settembre 1952.',
      faction: 'Alleati',
      adminTitle: 'British Military Administration of Eritrea (BMA — Federazione Rimandata al Set 1952)',
    };
  }

  if (s >= 26) {
    return {
      o: 'UK',
      name:
        sector === 'ASSAB'
          ? 'Assab — Eritrea (BMA Britannica · Risoluzione ONU 390 A(V) 2 Dic 1950)'
          : sector === 'NAKFA'
          ? 'Sahel & Nacfa — Eritrea (BMA Britannica · Risoluzione ONU 390 A(V))'
          : 'Eritrea (BMA Britannica — Risoluzione ONU 390 A(V) del 2 Dicembre 1950)',
      note: '31 Dicembre 1950 (Amministrazione Militare Britannica): il 2 dicembre 1950 l\'Assemblea Generale ONU approva la Risoluzione 390 A(V) che predispone la futura federazione dell\'Eritrea con l\'Etiopia entro settembre 1952. Al 31 dicembre 1950 il territorio resta ancora amministrato dalla British Military Administration (BMA Eritrea).',
      faction: 'Alleati',
      adminTitle: 'British Military Administration of Eritrea (BMA — In Attesa Federazione Ris. ONU 390 A(V))',
    };
  }

  if (s >= 19) {
    const names: Record<EritreaSector, string> = {
      ASMARA: 'Asmara & Massaua — Eritrea (Amministrazione Militare Britannica BMA · Post-Parigi 1947)',
      ASSAB: 'Assab — Eritrea (Porto sotto Amministrazione Militare Britannica BMA)',
      NAKFA: 'Sahel & Nacfa — Eritrea (Amministrazione Militare Britannica BMA)',
      REST: 'Eritrea (Amministrazione Militare Britannica — Asmara)',
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: 'Trattato di Pace di Parigi (in vigore 15 set 1947, Art. 23): Asmara (QG del Brig. F.G. Drew e stazione USA Radio Marina), lo scalo di Massaua e l\'altopiano centrale restano sotto British Military Administration in attesa della Commissione d\'inchiesta delle Quattro Potenze e dell\'ONU.',
      ASSAB: 'Trattato di Pace di Parigi (15 set 1947, Art. 23): il porto dancalo di Assab rimane sotto amministrazione provvisoria britannica (BMA Eritrea), al centro delle trattative diplomatiche sull\'accesso etiopico al Mar Rosso.',
      NAKFA: 'Trattato di Pace di Parigi (15 set 1947, Art. 23): il distretto settentrionale del Sahel/Nacfa permane sotto BMA britannica, attraversato dai negoziati politici fra Lega Musulmana, Blocco dell\'Indipendenza e partiti unionisti esaminati dalle Quattro Potenze.',
      REST: 'Trattato di Pace di Parigi (in vigore dal 15 settembre 1947, Articolo 23): l\'Italia rinuncia a ogni diritto e titolo sull\'Eritrea. Il territorio rimane retto dalla British Military Administration (BMA Eritrea) con sede ad Asmara sotto l\'egida alleata provvisoria in attesa delle decisioni delle Nazioni Unite.',
    };
    return {
      o: 'UK',
      name: names[sector],
      note: notes[sector],
      faction: 'Alleati',
      adminTitle: 'British Military Administration of Eritrea (BMA — Brigadier F.G. Drew, Asmara)',
    };
  }

  if (s >= 9) {
    const names: Record<EritreaSector, string> = {
      ASMARA: 'Asmara & Massaua — Eritrea (BMA Britannica · Radio Marina USA & Arsenale Alleato)',
      ASSAB: 'Assab — Eritrea (BMA Britannica · Porto Catturato con Operazione Chronometer, Giu 1941)',
      NAKFA: 'Sahel Settentrionale & Nacfa — Eritrea (Amministrazione Militare Britannica BMA)',
      REST: 'Eritrea (Occupazione Militare Alleata BMA — Cheren, Asmara e Bassopiano)',
    };
    const notes: Record<EritreaSector, string> = {
      ASMARA: '1941–1945 (Asmara & Massaua — BMA Britannica): dopo il recupero dei relitti del porto di Massaua (1942) e la trasformazione degli impianti militari di Asmara in retrovia alleata e centro trasmissioni USA «Radio Marina» (1943, futuro nucleo di Kagnew), Asmara è capitale della British Military Administration.',
      ASSAB: '1941–1945 (Assab — BMA Britannica): catturata il 10–11 giugno 1941 dalle truppe alleate sbarcate da Aden nell\'Operazione Chronometer, la cittadina costiera entra nella BMA Eritrea quale scalo meridionale verso Dessiè ed Addis Abeba.',
      NAKFA: '1941–1945 (Sahel & Nacfa — BMA Britannica): distretto settentrionale della fascia del Mar Rosso amministrato dalla BMA di Asmara lungo il confine anglo-sudanese durante le operazioni alleate nel Medio Oriente.',
      REST: 'Campagna dell\'Africa Orientale (1941–1945): dopo la resa di Cheren, Asmara e Massaua (mar–apr 1941) e di Assab (giu 1941), l\'intera Eritrea italiana è retta provvisoriamente dalla British Military Administration (BMA) durante il resto della Seconda Guerra Mondiale.',
    };
    return {
      o: 'UK',
      name: names[sector],
      note: notes[sector],
      faction: 'Alleati',
      adminTitle: 'Occupied Enemy Territory Administration (OETA) — British Military Administration of Eritrea, Asmara',
    };
  }

  if (s === 8) {
    if (sector === 'ASSAB') {
      return {
        o: 'ITA',
        name: "Assab — Ultimo Porto AOI sul Mar Rosso (Resiste fino a Operazione Chronometer, 10–11 Giu 1941)",
        note: "30 Aprile 1941 (Eritrea — Sacca Costiera di Assab): dopo la caduta di Cheren (27 marzo), Asmara (1° aprile), Massaua (8 aprile) e Dessiè-Combolcia (26 aprile), il piccolo presidio italiano di Assab resiste ancora isolato lungo la costa dancala come estremo scalo dell'AOI sul Mar Rosso fino allo sbarco britannico dell'Operazione Chronometer (10–11 giugno 1941).",
        faction: 'Asse',
        adminTitle: "Regno d'Italia (AOI) — Presidio Isolato di Assab (Pre-Operazione Chronometer Giu 1941)",
      };
    }
    if (sector === 'ASMARA') {
      return {
        o: 'UK',
        name: 'Asmara & Massaua Occupate (OETA / BMA — Caduta 1° & 8 Apr 1941)',
        note: '30 Aprile 1941 (Asmara & Massaua — Occupazione Alleata): sfondata Cheren il 27 marzo, la 5ª Divisione Indiana entra ad Asmara il 1° aprile e cattura Massaua l\'8 aprile 1941 nonostante l\'autoaffondamento della Flottiglia del Mar Rosso; nasce la BMA di Asmara.',
        faction: 'Alleati',
        adminTitle: 'Occupied Enemy Territory Administration (OETA) — BMA Asmara & Massaua',
      };
    }
    if (sector === 'NAKFA') {
      return {
        o: 'UK',
        name: 'Sahel Settentrionale & Nacfa Occupati (OETA / BMA — Post-Cheren Apr 1941)',
        note: '30 Aprile 1941 (Sahel & Nacfa): in seguito al crollo della linea difensiva di Cheren (27 marzo) e alla presa britannica di Asmara, l\'intera dorsale montuosa settentrionale di Nacfa-Carora passa sotto controllo della BMA britannica.',
        faction: 'Alleati',
        adminTitle: 'Occupied Enemy Territory Administration (OETA) — Settore Sahel / Nacfa',
      };
    }
    return {
      o: 'UK',
      name: 'Eritrea (Occupazione Militare Alleata — Cheren, Altopiano & Bassopiano)',
      note: '30 Aprile 1941 (Campagna dell\'AOI): dopo i 53 giorni dell\'aspra battaglia di Cheren (5 febbraio – 27 marzo 1941), le divisioni anglo-indiane del Gen. William Platt occupano l\'altopiano e il bassopiano eritreo fino a Massaua (8 aprile), mentre il solo porto isolato di Assab resiste a sud fino a giugno.',
      faction: 'Alleati',
      adminTitle: 'Occupied Enemy Territory Administration (OETA) — British Military Administration of Eritrea, Asmara',
    };
  }

  // Steps 0..7 (GEN 1936 – OTT 1940): Colonia Eritrea / Governo dell'Eritrea (AOI)
  const eri = resolveEritreaItalianPhase(s);
  if (sector === 'ASMARA') {
    const names = [
      "Asmara & Massaua (Colonia Eritrea — QG Badoglio & Porto di Sbarco)",
      "Asmara & Massaua (Governo dell'Eritrea AOI — Teleferica 75 km & «Piccola Roma»)",
      "Asmara & Massaua (Governo dell'Eritrea AOI — Comando Superiore Navale Mar Rosso)",
      "Asmara & Massaua (AOI in Guerra — Sommergibili & Flottiglia del Mar Rosso)",
      "Asmara & Massaua (AOI in Guerra — Raid Convogli & Difesa Aerea Altopiano)",
    ];
    const notes = [
      "Gennaio 1936 (Asmara & Massaua): sede del Quartier Generale del Maresciallo Pietro Badoglio ad Asmara e principale scalo logistico militare di Massaua (aeroporti di Gura e Otumlo) per la campagna del Tigrè sul fronte settentrionale.",
      "1936–1938 (Asmara & Massaua — Governo dell'Eritrea AOI): Asmara diventa grande capitale urbanistica razionalista («Piccola Roma») collegata al porto di Massaua dalla monumentale teleferica di 75 km inaugurata nel 1937.",
      "1939 (Asmara & Massaua — Vigilia WWII): potenziamento della base navale di Massaua (Comando Superiore Navale dell'AOI) e snodo settentrionale dell'arteria asfaltata «Strada della Vittoria» verso Dessiè e Addis Abeba.",
      "Giugno 1940 (Asmara & Massaua in Guerra): il blocco britannico di Suez e Aden chiude il Mar Rosso; da Massaua salpano sommergibili (Galileo Galilei, Macallè) e cacciatorpediniere italiani contro le rotte britanniche.",
      "Ottobre 1940 (Asmara & Massaua): incursioni navali e della RAF colpiscono la base di Massaua e i campi di Gura mentre la Flottiglia del Mar Rosso continua le sortite contro i convogli alleati di Aden.",
    ];
    const idx = s <= 0 ? 0 : s <= 2 ? 1 : s <= 5 ? 2 : s === 6 ? 3 : 4;
    return { o: 'ITA', name: names[idx], note: notes[idx], adminTitle: eri.adminTitle };
  }
  if (sector === 'ASSAB') {
    const names = [
      "Assab & Costa Dancala (Colonia Eritrea — Base Colonna Dancala 19 Gen 1936)",
      "Assab (Governo dell'Eritrea AOI — Nuovo Porto & Strada Assab–Sardò)",
      "Assab (Governo dell'Eritrea AOI — Asse Strategico Assab–Dessiè–Addis Abeba)",
      "Assab (AOI in Guerra — Scalo Mar Rosso & Frontiera Gibuti, Giu 1940)",
      "Assab (AOI in Guerra — Presidio Costiero sul Bab el-Mandeb, Ott 1940)",
    ];
    const notes = [
      "Gennaio 1936 (Porto di Assab — Colonia Eritrea): base marittima meridionale dell'Eritrea da cui il 19 gennaio 1936 muove la Colonna Dancala (Col. Ruggero / De Martini) verso Sardò e il Sultanato dell'Aussa.",
      "1936–1938 (Assab — Governo dell'Eritrea AOI): ingrandimento del porto commerciale e militare di Assab e cantiere della nuova arteria camionabile attraverso la Dancalia verso Sardò e Dessiè.",
      "1939 (Assab — AOI): completata la strada asfaltata imperiale Assab–Sardò–Combolcia–Addis Abeba, che fornisce allo Scioa e al Viceré il collegamento stradale diretto con il Mar Rosso meridionale.",
      "Giugno 1940 (Assab in Guerra): scalo d'estremità vicino allo stretto di Bab el-Mandeb e al confine con la Côte Française des Somalis (Gibuti), soggetto al controllo aeronavale britannico di Aden.",
      "Ottobre 1940 (Assab): piccolo presidio portuale fortificato lungo la costa dancala meridionale isolato dal blocco marittimo britannico nel Mar Rosso.",
    ];
    const idx = s <= 0 ? 0 : s <= 2 ? 1 : s <= 5 ? 2 : s === 6 ? 3 : 4;
    return { o: 'ITA', name: names[idx], note: notes[idx], adminTitle: eri.adminTitle };
  }
  if (sector === 'NAKFA') {
    const names = [
      "Sahel Settentrionale & Nacfa (Colonia Eritrea — Confine Mar Rosso / Sudan)",
      "Sahel Settentrionale & Nacfa (Governo dell'Eritrea AOI — Zona Settentrionale)",
      "Sahel Settentrionale & Nacfa (AOI — Caposaldi Nord verso il Sudan)",
      "Sahel Settentrionale & Nacfa (AOI in Guerra — Schieramento Nord 1940)",
      "Sahel Settentrionale & Nacfa (AOI — Retrovia dell'Offensiva di Cassala, Ott 1940)",
    ];
    const notes = [
      "Gennaio 1936 (Sahel & Nacfa — Colonia Eritrea): circoscrizione montuosa e costiera settentrionale tra Nacfa, Afabet e Carora al confine del Sudan Anglo-Egiziano, presidiata da battaglioni territoriali eritrei.",
      "1936–1938 (Sahel & Nacfa — Grande Eritrea AOI): distretto settentrionale del Governo dell'Eritrea ampliato con la riforma organica del 1° giugno 1936, con piste militari lungo il basso Ansaba e il Rora Habab.",
      "1939 (Sahel & Nacfa — Vigilia WWII): rafforzamento dei capisaldi lungo le mulattiere verso Carora e Port Sudan a copertura del fianco nord dell'altopiano di Cheren.",
      "Giugno 1940 (Sahel & Nacfa in Guerra): le brigate coloniali del settore settentrionale sorvegliano gli accessi sudanesi lungo la valle del Barca e il massiccio del Sahel.",
      "Ottobre 1940 (Sahel & Nacfa): retrovia settentrionale del dispositivo del Gen. Luigi Frusci durante il mantenimento della piazzaforte sudanese di Cassala prima della battaglia difensiva del 1941.",
    ];
    const idx = s <= 0 ? 0 : s <= 2 ? 1 : s <= 5 ? 2 : s === 6 ? 3 : 4;
    return { o: 'ITA', name: names[idx], note: notes[idx], adminTitle: eri.adminTitle };
  }

  return { o: 'ITA', name: eri.name, note: eri.note, adminTitle: eri.adminTitle };
}
