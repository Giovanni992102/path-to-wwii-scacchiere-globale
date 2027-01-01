export interface BritishCameroonsResolution {
  owner: 'UK' | 'NGA' | 'CMR';
  faction: 'Neutrale' | 'Alleati';
  name: string;
  note: string;
  adminTitle: string;
}

/**
 * Risolutore cronologico granulare (Steps 0-37, GEN 1936 - DIC 1960)
 * per i due territori mandatari/fiduciari del Camerun Britannico:
 * - UK_NORTHERN_CAMEROONS (Dikwa/Ngala-Bama-Gwoza + Mubi-Mandara & Chamba-Gashaka-Mambilla-Kurmi)
 * - UK_SOUTHERN_CAMEROONS (Victoria, Buea, Kumba, Mamfe, Bamenda/Wum/Nkambe, Bakassi)
 */
export function resolveBritishCameroonsProvince(
  featureId: string,
  props: any,
  rawName: string,
  step: number
): BritishCameroonsResolution | null {
  const cleanId = String(featureId || props?.id || '').toUpperCase().trim().replace(/-/g, '_');
  const cntr = String(props?.CNTR_CODE || '').toUpperCase().trim();
  const rKind = String(props?.REGION_KIND || '').toUpperCase().trim();
  const nrm = String(rawName || props?.NAME || props?.HISTORICAL_NAME || '').toLowerCase();

  const isBritishCameroons =
    cleanId === 'UK_NORTHERN_CAMEROONS' ||
    cleanId === 'UK_SOUTHERN_CAMEROONS' ||
    rKind === 'BRITISH_CAMEROONS' ||
    cntr === 'CM_UK' ||
    nrm.includes('british cameroon') ||
    nrm.includes('northern cameroons') ||
    nrm.includes('southern cameroons');

  if (!isBritishCameroons) return null;

  const isNorthern =
    cleanId === 'UK_NORTHERN_CAMEROONS' ||
    (nrm.includes('northern') && !nrm.includes('southern'));

  const faction: 'Neutrale' | 'Alleati' = step >= 4 ? 'Alleati' : 'Neutrale';

  if (isNorthern) {
    if (step >= 38) {
      return {
        owner: 'NGA',
        faction: 'Neutrale',
        name: 'Camerun Settentrionale — Incorporato nella Federazione della Nigeria (1° Giugno 1961)',
        adminTitle: 'Federation of Nigeria · Northern Region — Sardauna Province (Incorporazione 1° Giugno 1961 · Dikwa & Mubi)',
        note: "1° Giugno – 31 Dicembre 1961 (Ex British Northern Cameroons): dopo il plebiscito ONU dell'11–12 febbraio 1961 (circa 60% per l'unione alla Nigeria), il 1° giugno 1961 i distretti settentrionali (Dikwa/Ngala, Mubi-Mandara e Chamba-Gashaka-Mambilla) vengono incorporati nella Federazione della Nigeria (Regione Settentrionale, Provincia Sardauna — attuali Stati di Borno, Adamawa e Taraba).",
      };
    }
    if (step >= 37) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Tutela ONU Separata dalla Nigeria — Mubi, 1960)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (UK Administrator Sir Percy Wyn-Harris — Mubi)',
        note: "1° Ottobre – 31 Dicembre 1960 (British Northern Cameroons): all'indipendenza della Nigeria (1° ott 1960), in esecuzione del voto di rinvio del 1959, i distretti settentrionali (Emirato di Dikwa/Ngala sul Lago Ciad, Madagali-Michika-Mubi e i settori meridionali di Chamba, Gashaka, Mambilla e United Hills/Kurmi) vengono scorporati dalla Nigeria in territorio fiduciario ONU separato retto dall'Amministratore britannico Sir Percy Wyn-Harris con capoluogo Mubi (bandiere UK & ONU) in attesa del plebiscito dell'11–12 febbraio 1961.",
      };
    }
    if (step === 36) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Plebiscito ONU del 7 Nov 1959: Rinvio — Dikwa & Mubi)',
        adminTitle: 'UN Trust Territory of Northern Cameroons (Nov 7, 1959 Referendum — Postponed Decision)',
        note: "Nel plebiscito ONU del 7 novembre 1959 il 62,25% degli elettori del Camerun Settentrionale (70.546 voti contro 42.788 per l'unione immediata con la Nigeria, su 129.549 iscritti) vota per rinviare la scelta costituzionale, esprimendo malcontento verso il governo dell'NPC di Kaduna e aprendo allo scorporo amministrativo fissato al 1° ottobre 1960.",
      };
    }
    if (step === 35) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Missione ONU Nov 1958 — Attesa Plebiscito 1959)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (Northern Region, Nigeria · UN Mission 1958)',
        note: "Nel novembre 1958 la Missione di Visita del Consiglio di Tutela ONU ispeziona Dikwa, Mubi e Ganye valutando l'integrazione con la Regione Settentrionale della Nigeria autonoma (NPC di Ahmadu Bello); le petizioni dei partiti d'opposizione (NEPU/UMBC) spingono l'ONU a indire un plebiscito separato per il novembre 1959.",
      };
    }
    if (step === 34) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Tutela ONU — Conferenza Costituzionale Nigeriana 1957)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (UK / Consultative Committee, Kaduna)',
        note: "Mentre il Camerun Meridionale evolve verso il pieno regime ministeriale, alla Conferenza Costituzionale di Londra del maggio-giugno 1957 il Camerun Settentrionale mantiene il proprio status integrato nella Regione Settentrionale nigeriana tramite il Consultative Committee for Northern Cameroons (emirati di Dikwa e Adamawa).",
      };
    }
    if (step >= 32) {
      return {
        owner: 'UK',
        faction,
        name:
          step === 33
            ? 'Camerun Settentrionale Britannico (Tutela ONU — Espansione Politica NPC & NEPU, 1956)'
            : 'Camerun Settentrionale Britannico (Tutela ONU — Consultative Committee Nord-Nigeriano, 1955)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (Northern Region of Nigeria — UK)',
        note:
          step === 33
            ? "Nel 1956 le elezioni regionali nord-nigeriane confermano nei distretti di Dikwa, Mubi e Chamba il predominio dei notabili vicini all'NPC di Kaduna, contrastato localmente da raggruppamenti riformisti (UMBC/NEPU); a differenza dell'unione appena votata nel Togo Britannico (mag 1956), lo status dei due Camerun resta sospeso."
            : "Nel 1955 entra in funzione il Consultative Committee for the Northern Cameroons presso il governo della Regione Settentrionale a Kaduna, coordinando l'amministrazione fiduciaria dei tre nuclei storici in Bornu (Dikwa), Adamawa (Mubi-Chamba-Mambilla) e Benue (United Hills).",
      };
    }
    if (step === 31) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Costituzione Lyttelton Ott 1954 — Regione Nord Nigeria)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (Lyttelton Constitution, Northern Region)',
        note: "Con la Costituzione Lyttelton (1° ottobre 1954), mentre il Camerun Meridionale si separa in Territorio Quasi-Federale autonomo a Buea, il Camerun Settentrionale (Emirato di Dikwa, Mubi-Mandara e settori meridionali separati da Yola-Fufore) resta integrato nella Regione Settentrionale della Federazione della Nigeria sotto tutela ONU britannica.",
      };
    }
    if (step === 30) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Tutela ONU — Conferenza di Londra 1953)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (UK / Northern Region Administration)',
        note: "Alla Conferenza di Londra (luglio–agosto 1953), diversamente dalla delegazione del Sud guidata da Endeley, i rappresentanti dei distretti settentrionali (Dikwa e Adamawa orientale) scelgono di restare associati alla Regione Settentrionale della Nigeria pur mantenendo lo statuto giuridico internazionale di Territorio Fiduciario ONU.",
      };
    }
    if (step === 29) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Tutela ONU — Assemblea di Kaduna, Cost. Macpherson 1952)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (Northern House of Assembly — UK)',
        note: "Nel 1952 i rappresentanti eletti dalle Native Authorities dell'Emirato di Dikwa e dei distretti orientali dell'Adamawa prendono seggio alla Northern House of Assembly di Kaduna secondo la Costituzione Macpherson, rafforzando l'integrazione amministrativa indiretta col Nord della Nigeria.",
      };
    }
    if (step >= 25) {
      return {
        owner: 'UK',
        faction,
        name:
          step >= 27
            ? 'Camerun Settentrionale Britannico (Tutela ONU & Costituzione Macpherson — Dikwa & Adamawa)'
            : 'Camerun Settentrionale Britannico (Territorio Fiduciario ONU — Insegna ONU 1950)',
        adminTitle: 'United Nations Trust Territory of Northern Cameroons (UK / Northern Provinces, Nigeria)',
        note:
          step >= 27
            ? "Sotto la nuova Costituzione Macpherson (giugno 1951), il Territorio Fiduciario del Camerun Settentrionale elegge i primi rappresentanti locali nei collegi collegati alle province settentrionali nigeriane di Bornu (Emirato di Dikwa fino al Lago Ciad), Adamawa (Mubi, Chamba, Gashaka, Mambilla) e Benue (Kurmi/United Hills)."
            : "Territorio Fiduciario delle Nazioni Unite sotto tutela britannica (bandiera ONU affiancata alla Union Jack post Ris. 325 (IV) / 1950): la Conferenza di Ibadan del 1950 ribadisce l'amministrazione congiunta attraverso gli emirati settentrionali di Bornu (Dikwa-Ngala), Adamawa e Benue.",
      };
    }
    if (step === 23 || step === 24) {
      return {
        owner: 'UK',
        faction,
        name:
          step === 24
            ? 'Camerun Settentrionale Britannico (Prima Missione ONU Nov 1949 — Dikwa & Adamawa)'
            : 'Camerun Settentrionale Britannico (Tutela ONU — Bornu, Adamawa & Benue, 1949)',
        adminTitle: 'United Nations Trust Territory (Northern Cameroons — Northern Provinces of Nigeria, UK)',
        note:
          step === 24
            ? "Nel novembre 1949 la prima Missione di Visita del Consiglio di Tutela ONU ispeziona l'Emirato di Dikwa e i distretti di Mubi, Chamba e Mambilla, registrando le richieste di infrastrutture e istruzione nei due tronconi settentrionale e meridionale separati dal corridoio di Yola-Fufore."
            : "Nel 1949, mentre il Camerun Meridionale viene sdoppiato in due province sotto Buea, i settori del Camerun Settentrionale restano amministrati dai Residenti delle Province Settentrionali nigeriane di Bornu (Dikwa), Adamawa e Benue.",
      };
    }
    if (step >= 19) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Tutela ONU dal 13 Dic 1946 — Nigeria Settentrionale)',
        adminTitle: 'United Nations Trust Territory (Northern Cameroons — UN Agreement 13 Dec 1946, UK)',
        note: "Il 13 dicembre 1946 l'Assemblea Generale ONU approva l'Accordo di Tutela britannico: il Camerun Settentrionale transita dal mandato SdN al Consiglio di Tutela ONU, articolato per indirect rule fra Bornu (Emirato di Dikwa fino al Lago Ciad), Adamawa (Madagali-Mubi e Chamba-Gashaka-Mambilla) e Benue (United Hills).",
      };
    }
    if (step === 18) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Fine WWII — Mandato SdN & Carta di San Francisco, 1945)',
        adminTitle: 'British League of Nations Mandate — Northern Cameroons (Postwar 1945)',
        note: "Settembre 1945: con la conclusione della Seconda Guerra Mondiale e la firma della Carta di San Francisco (26 giu 1945, Cap. XII sulle future amministrazioni fiduciarie), il Regno Unito gestisce ancora come mandato SdN i distretti di Dikwa, Mubi e Chamba-Gashaka-Mambilla preparando il rientro dei reparti RWAFF.",
      };
    }
    if (step >= 9) {
      return {
        owner: 'UK',
        faction,
        name:
          step >= 14
            ? 'Camerun Settentrionale Britannico (Mandato SdN — Mobilitazione RWAFF, 1944–1945)'
            : 'Camerun Settentrionale Britannico (Mandato SdN — Fronte Interno & Retrovia Alleata, 1941–1943)',
        adminTitle: 'League of Nations Class B Mandate — WWII Allied Administration (Northern Cameroons)',
        note:
          step >= 14
            ? "1944–1945: i distretti settentrionali mandatari di Dikwa (Bornu), Mubi-Mandara e Chamba-Mambilla sostengono lo sforzo bellico britannico fornendo bestiame, arachidi, pelli e volontari nelle divisioni dell'Africa Occidentale (81ª e 82ª RWAFF) impiegate in Birmania."
            : "1941–1943: dopo il definitivo ralliement del vicino Camerun francese alla Francia Libera, le piste del Bornu (Dikwa-Ngala) e dell'Adamawa fungono da retrovia sicura per i convogli alleati diretti verso il Lago Ciad e il fronte del Nordafrica.",
      };
    }
    if (step === 7 || step === 8) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Mandato SdN — Confine con la Francia Libera, 1940–1941)',
        adminTitle: 'League of Nations Class B Mandate — Allied Border Corridor with Free French Cameroun',
        note: "Dal 27 agosto 1940 l'adesione del Camerun francese alla Francia Libera (Col. Leclerc) elimina la minaccia vichysta alle frontiere orientali di Dikwa, Bama, Mubi e Ganye, aprendo la collaborazione militare e carovaniera trans-ciadiana tra Nigeria britannica ed AEF.",
      };
    }
    if (step === 6) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Mandato SdN — Vigilanza Frontiera Ciad/Vichy, Giu 1940)',
        adminTitle: 'League of Nations Class B Mandate — WWII Alert on French Chad & Cameroun Border (1940)',
        note: "Nel giugno 1940, alla caduta della Francia e prima del ralliement dell'AEF (ago 1940), le autorità britanniche di Kaduna e dell'Emirato di Dikwa rafforzano il controllo lungo il confine con il Ciad e il Camerun settentrionale francese, applicando il regime d'emergenza imperiale.",
      };
    }
    if (step >= 4) {
      return {
        owner: 'UK',
        faction,
        name: 'Camerun Settentrionale Britannico (Mandato SdN — Stato di Guerra Britannico, 1939)',
        adminTitle: 'League of Nations Class B Mandate — WWII Imperial Mobilization (Northern Cameroons)',
        note: "Con l'ingresso del Regno Unito in guerra (settembre 1939), nei distretti di Dikwa, Mubi-Mandara e Chamba-Mambilla vengono attivati i Defence Regulations imperiali e il reclutamento volontario nella Royal West African Frontier Force (RWAFF).",
      };
    }
    if (step >= 1) {
      return {
        owner: 'UK',
        faction,
        name:
          step === 1
            ? 'Camerun Settentrionale Britannico (Mandato SdN — Pressioni Coloniali Tedesche, Mar 1938)'
            : step === 2
            ? 'Camerun Settentrionale Britannico (Mandato SdN — Crisi di Monaco & Dikwa, Ott 1938)'
            : 'Camerun Settentrionale Britannico (Mandato SdN — Vigilia Bellica, Mar 1939)',
        adminTitle: 'League of Nations Class B Mandate (Northern Cameroons — Northern Provinces, Nigeria)',
        note:
          step === 1
            ? "1938: di fronte alle campagne revisioniste del Reichskolonialbund per la restituzione dell'ex Kamerun tedesco, Londra respinge qualsiasi cessione dei mandati; l'amministrazione tramite le Province Settentrionali nigeriane prosegue nei due blocchi non contigui di Dikwa-Mubi e Chamba-Gashaka-Mambilla."
            : step === 2
            ? "Ottobre 1938: durante le tensioni europee della crisi di Monaco e le rinnovate richieste coloniali di Berlino, le Native Authorities dell'Emirato di Dikwa (fino al Lago Ciad) e dei distretti Adamawa/United Hills mantengono salda l'amministrazione mandataria britannica da Kaduna."
            : "Marzo 1939: mentre crolla la pace europea dopo Praga e Memel, il mandato del Camerun Settentrionale (Emirato di Dikwa, Mubi e settori Chamba-Mambilla) rafforza i presidi locali di polizia e amministrazione sotto la Nigeria Settentrionale britannica.",
      };
    }
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Settentrionale Britannico (Mandato SdN — Settori Dikwa & Adamawa/Benue, 1936)',
      adminTitle: 'League of Nations Class B Mandate (Northern Cameroons — Northern Provinces, Nigeria)',
      note: "Mandato britannico di Classe B della Società delle Nazioni (1922–1946) amministrato tramite le Province Settentrionali della Nigeria: comprende l'Emirato di Dikwa fino al Lago Ciad (Ngala/Wulgo), Madagali-Michika-Mubi e i distretti meridionali di Chamba (Ganye/Jada/Toungo), Gashaka, Mambilla e United Hills (Kurmi), separati dal corridoio di Yola-Fufore.",
    };
  }

  // Southern Cameroons (Victoria, Buea, Kumba, Mamfe, Bamenda, Wum, Nkambe, Bakassi)
  if (step >= 49) {
    return {
      owner: 'CMR',
      faction: 'Neutrale',
      name: 'Repubblica Unita del Camerun — Ex Camerun Occidentale (Abolizione Federazione 2 Giu 1972)',
      adminTitle: 'République Unie du Cameroun — Pres. Ahmadou Ahidjo (Ex West Cameroon / Buea & Bamenda · 2 Giu 1972)',
      note: "20 Maggio / 2 Giugno – 31 Dicembre 1972 (Ex Camerun Occidentale Anglofono): con il referendum del 20 maggio e la Costituzione del 2 giugno 1972, il Presidente Ahmadou Ahidjo scioglie la federazione sopprimendo l'autonomia di West Cameroon (Buea/Bamenda) e dividendo la regione nelle province anglofone Nord-Ouest e Sud-Ouest della Repubblica Unita del Camerun.",
    };
  }
  if (step >= 38) {
    return {
      owner: 'CMR',
      faction: 'Neutrale',
      name: 'Camerun Occidentale — Unione nella Repubblica Federale del Camerun (1° Ottobre 1961)',
      adminTitle: 'République Fédérale du Cameroun · West Cameroon (Buea · VP & Premier John Ngu Foncha, 1° Ott 1961)',
      note: "1° Ottobre – 31 Dicembre 1961 (Ex British Southern Cameroons): a seguito del plebiscito ONU dell'11–12 febbraio 1961 (70,5% favorevole all'unione con il Camerun) e della Conferenza di Foumban (luglio 1961), il 1° ottobre 1961 il Camerun Meridionale britannico si unisce alla Repubblica del Camerun dando vita alla Repubblica Federale del Camerun (Camerun Occidentale anglofono: attuali regioni Nord-Ouest e Sud-Ouest; John Ngu Foncha Vicepresidente federale e Premier a Buea).",
    };
  }
  if (step >= 37) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Tutela ONU Autonoma — Premier John Ngu Foncha, Buea 1960)',
      adminTitle: 'United Nations Trust Territory of Southern Cameroons (Commissioner Sir J.O. Field · Premier John Ngu Foncha — Buea)',
      note: "1° Gennaio – 31 Dicembre 1960 (British Southern Cameroons): retto dal Premier John Ngu Foncha (KNDP) e dal Commissario Sir John Osbaldiston Field a Buea, il territorio (Divisioni Victoria, Kumba, Mamfe e Bamenda/Wum/Nkambe) resta distinto tanto dalla Repubblica del Camerun (indipendente dal 1° gen) quanto dalla Nigeria (indipendente dal 1° ott) sotto tutela ONU britannica in attesa del plebiscito dell'11–12 febbraio 1961.",
    };
  }
  if (step === 36) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Vittoria KNDP Gen 1959 — Premier John Ngu Foncha, Buea)',
      adminTitle: 'UN Trust Territory of Southern Cameroons (Commissioner Sir J.O. Field · Premier John Ngu Foncha — Buea)',
      note: "Nelle elezioni del 24 gennaio 1959 il KNDP conquista 14 seggi su 26 (contro 12 di KNC–KPP): il 1° febbraio 1959 John Ngu Foncha succede a E.M.L. Endeley come Premier a Buea, sostenendo il distacco dalla Nigeria in vista del plebiscito ONU (Ris. 1350/1352) per una futura riunificazione federale col Camerun.",
    };
  }
  if (step === 35) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Governo Ministeriale Pieno — Premier Dr. E.M.L. Endeley, 1958)',
      adminTitle: 'UN Trust Territory of Southern Cameroons (Commissioner Sir J.O. Field · Premier Dr. E.M.L. Endeley — Buea)',
      note: "Nel maggio 1958 entra in vigore il pieno sistema ministeriale con Dr. Emmanuel Mbela Lifafa Endeley nominato primo Premier del Camerun Meridionale a Buea; nel novembre 1958 la Missione ONU visita il territorio preparando l'Assemblea Generale per la consultazione popolare pre-indipendenza.",
    };
  }
  if (step === 34) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Elezioni 1957 & Bando UPC — Commissioner J.O. Field, Buea)',
      adminTitle: 'UN Trust Territory of Southern Cameroons (Commissioner Sir J.O. Field · Leader Dr. E.M.L. Endeley)',
      note: "Nelle elezioni del marzo 1957 alla House of Assembly il KNC di Endeley ottiene 6 seggi contro 5 del KNDP di Foncha e 2 del KPP; il 30 maggio 1957 le autorità britanniche mettono al bando i militanti nazionalisti dell'UPC rifugiatisi dal Camerun francese tra Kumba e Bamenda.",
    };
  }
  if (step === 32 || step === 33) {
    return {
      owner: 'UK',
      faction,
      name:
        step === 33
          ? 'Camerun Meridionale Britannico (Conferenza di Bamenda & Commissioner J.O. Field, 1956)'
          : 'Camerun Meridionale Britannico (Fondazione del KNDP di Foncha & Territorio Autonomo, 1955)',
      adminTitle:
        step === 33
          ? 'UN Trust Territory of Southern Cameroons (Commissioner Sir J.O. Field · Dr. E.M.L. Endeley — Buea)'
          : 'UN Trust Territory of Southern Cameroons (Commissioner E.J. Gibbons · Dr. E.M.L. Endeley — Buea)',
      note:
        step === 33
          ? "Nel maggio 1956 si tiene la Conferenza di Bamenda sul futuro assetto costituzionale mentre Sir John Osbaldiston Field succede a E.J. Gibbons come Commissioner a Buea; numerosi esuli dell'UPC francese (messa al bando nel 1955) cercano rifugio nelle divisioni di Kumba e Bamenda."
          : "Nel 1955 John Ngu Foncha si scinde dal KNC fondando a Bamenda il Kamerun National Democratic Party (KNDP) contro l'integrazione nella Nigeria e per la riunificazione col Camerun; il Camerun Meridionale opera come Territorio Quasi-Federale autonomo guidato da Endeley a Buea.",
    };
  }
  if (step === 31) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Costituzione Lyttelton Ott 1954 — Quasi-Federale, Endeley)',
      adminTitle: 'United Nations Trust Territory of Southern Cameroons (Commissioner E.J. Gibbons · Dr. E.M.L. Endeley — Buea)',
      note: "Dal 1° ottobre 1954 (Costituzione Lyttelton) il Camerun Meridionale si separa dalla Regione Orientale nigeriana divenendo Territorio Quasi-Federale autonomo nella Federazione della Nigeria, con propria House of Assembly, Esecutivo presieduto da Dr. E.M.L. Endeley a Buea e Commissioner E.J. Gibbons.",
    };
  }
  if (step === 30) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Crisi di Enugu & Accordo di Londra 1953 — Buea)',
      adminTitle: 'United Nations Trust Territory of Southern Cameroons (Special Resident E.J. Gibbons · Conferenza di Londra 1953)',
      note: "Nella crisi regionale di Enugu del 1953 i 13 deputati sud-camerunesi (guidati da E.M.L. Endeley) dichiarano la 'neutralità benevola' abbandonando l'Assemblea Orientale nigeriana e fondano il KNC; alla Conferenza di Londra (30 lug – 22 ago 1953) ottengono la futura separazione regionale.",
    };
  }
  if (step === 29) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (13 Deputati ad Enugu — Costituzione Macpherson 1952)',
      adminTitle: 'United Nations Trust Territory (Special Resident E.J. Gibbons · Eastern House of Assembly, Enugu)',
      note: "Nel 1952 i 13 deputati eletti del Camerun Meridionale (fra cui E.M.L. Endeley, John Ngu Foncha, Salomon Tandeng Muna e N.N. Mbile) siedono nell'Eastern House of Assembly di Enugu secondo la Costituzione Macpherson, maturando insofferenza per la marginalizzazione finanziaria e politica subita a est del Cross River.",
    };
  }
  if (step >= 25) {
    return {
      owner: 'UK',
      faction,
      name:
        step >= 27
          ? 'Camerun Meridionale Britannico (Tutela ONU & Costituzione Macpherson — Buea & Bamenda)'
          : 'Camerun Meridionale Britannico (Tutela ONU & Insegna ONU 1950 — Buea & Bamenda)',
      adminTitle: 'United Nations Trust Territory of Southern Cameroons (Special Resident E.J. Gibbons — Buea)',
      note:
        step >= 27
          ? "Con la Costituzione Macpherson (giugno 1951), le province di Cameroons (Buea) e Bamenda eleggono i primi 13 rappresentanti sud-camerunesi all'Assemblea della Regione Orientale nigeriana (Enugu), mentre le piantagioni della CDC a Victoria/Tiko espandono esportazioni e infrastrutture."
          : "Territorio Fiduciario ONU sotto tutela britannica (bandiera ONU affiancata alla Union Jack post Ris. 325 (IV) / 1950): articolato nelle due province di Cameroons (Buea, Victoria, Kumba, Mamfe) e Bamenda sotto lo Special Resident Edward John Gibbons dopo la Conferenza di Ibadan del 1950.",
    };
  }
  if (step === 23 || step === 24) {
    return {
      owner: 'UK',
      faction,
      name:
        step === 24
          ? 'Camerun Meridionale Britannico (Sdoppiamento Cameroons/Bamenda & Missione ONU Nov 1949)'
          : 'Camerun Meridionale Britannico (Tutela ONU — Sdoppiamento Provinciale Buea & Bamenda, 1949)',
      adminTitle: 'United Nations Trust Territory (Southern Cameroons — Special Resident E.J. Gibbons, Buea)',
      note:
        step === 24
          ? "Nel 1949 il territorio viene diviso in due province — Cameroons (Buea) e Bamenda (Bamenda) — sotto lo Special Resident Edward John Gibbons; nel novembre 1949 la prima Missione di Visita ONU raccoglie a Buea e Bamenda il 'Petition' della Cameroons National Federation."
          : "Nel 1949 l'amministrazione britannica (D.A.F. Shute, poi Special Resident E.J. Gibbons dopo N. Mackenzie) separa gli altipiani di Bamenda dalle divisioni costiere/forestali di Victoria, Kumba e Mamfe, avviando l'autonomia amministrativa delle Grassfields.",
    };
  }
  if (step >= 19) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Tutela ONU 1946 & Nascita CDC Bota/Victoria 1947)',
      adminTitle: 'United Nations Trust Territory (British Resident Neil Mackenzie — Buea)',
      note: "Il 13 dicembre 1946 l'ONU approva l'Accordo di Tutela britannico (S.D.O./Resident Neil Mackenzie a Buea); nel gennaio 1947 nasce a Bota (Victoria) la Cameroons Development Corporation (CDC) sulle ex piantagioni tedesche di gomma, olio di palma e banane, mentre CYL e sindacati promuovono l'identità autonoma sud-camerunese.",
    };
  }
  if (step === 18) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Fine WWII — Custodian of Enemy Property & Buea, 1945)',
      adminTitle: 'British League of Nations Mandate — Cameroons Province (Alfred Leeming / F.B. Bridges, Buea)',
      note: "Settembre 1945: al termine della Seconda Guerra Mondiale (amministrazione Alfred Leeming / Frank B. Bridges a Buea), il Regno Unito gestisce attraverso il Custodian of Enemy Property le vaste piantagioni sequestrate attorno al Monte Camerun e predispone la smobilitazione dei veterani RWAFF.",
    };
  }
  if (step >= 9) {
    return {
      owner: 'UK',
      faction,
      name:
        step >= 14
          ? 'Camerun Meridionale Britannico (Mandato SdN — Sforzo Bellico & Piantagioni Strategiche, 1944–1945)'
          : 'Camerun Meridionale Britannico (Mandato SdN — Gomma, CYL & RWAFF, 1941–1943)',
      adminTitle:
        step >= 14
          ? 'League of Nations Class B Mandate — Resident Percy Graham Harris / Alfred Leeming (Buea)'
          : 'League of Nations Class B Mandate — Resident A.E.F. Murray / L. Sealy-King / J.M. Simpson (Buea)',
      note:
        step >= 14
          ? "1944–1945: le ex piantagioni tedesche di Victoria, Tiko e Kumba riforniscono gli Alleati di gomma naturale e olio di palma sotto il Resident P.G. Harris, mentre i reparti camerunesi arruolati nella RWAFF combattono sul fronte birmano; E.M.L. Endeley guida le prime rivendicazioni civiche."
          : "1941–1943: persa la gomma malese dopo Pearl Harbor, le piantagioni sequestrate del Monte Camerun diventano strategiche per l'industria bellica britannica; la Cameroons Province (Victoria, Kumba, Mamfe, Bamenda) contribuisce con oltre 3.500 reclute volontarie alle forze alleate.",
    };
  }
  if (step === 7 || step === 8) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Mandato SdN — Ponte Logistico con Douala Libera, 1940–1941)',
      adminTitle: 'League of Nations Class B Mandate — Senior Resident A.E.F. Murray (Buea)',
      note: "Dopo lo sbarco e il ralliement di Douala/Yaoundé alla Francia Libera (Col. Leclerc, 27 agosto 1940), scompare ogni minaccia vichysta sull'estuario dello Wouri; i porti di Victoria/Tiko e le strade verso Mamfe-Bamenda diventano retrovia solidale dell'Africa Equatoriale Francia Libera.",
    };
  }
  if (step === 6) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Internamento Coloni Tedeschi & Fondazione CYL, Giu 1940)',
      adminTitle: 'League of Nations Class B Mandate — Senior Resident Arthur E.F. Murray (Buea)',
      note: "Nel giugno 1940 le autorità britanniche del Senior Resident A.E.F. Murray internano i piantatori tedeschi attorno a Buea, Victoria e Tiko sequestrando le loro tenute agricole; intanto il 27 marzo 1940 studenti sud-camerunesi guidati da E.M.L. Endeley fondano la Cameroons Youth League (CYL).",
    };
  }
  if (step >= 4) {
    return {
      owner: 'UK',
      faction,
      name: 'Camerun Meridionale Britannico (Mandato SdN — Emergenza Bellica a Buea, 1939)',
      adminTitle: 'League of Nations Class B Mandate — Senior Resident Arthur Evelyn Francis Murray (Buea)',
      note: "Allo scoppio della Seconda Guerra Mondiale (1939), il Senior Resident A.E.F. Murray pone sotto stretta sorveglianza le grandi piantagioni tedesche di banane e palma da olio fra Victoria, Tiko e Kumba (gestite da società del Reich prima della guerra), attivando la difesa costiera di Ambas Bay.",
    };
  }
  if (step >= 1) {
    return {
      owner: 'UK',
      faction,
      name:
        step === 1
          ? 'Camerun Meridionale Britannico (Mandato SdN — Piantagioni Tedesche & Pressioni del Reich, Mar 1938)'
          : step === 2
          ? 'Camerun Meridionale Britannico (Mandato SdN — Crisi di Monaco & Victoria/Buea, Ott 1938)'
          : 'Camerun Meridionale Britannico (Mandato SdN — Tensione Prebellica & Sasse College, Mar 1939)',
      adminTitle:
        step === 1
          ? 'League of Nations Class B Mandate — Senior Resident O.W. Firth (Cameroons Province, Buea)'
          : 'League of Nations Class B Mandate — Acting Resident Ludlow Sealy-King (Buea)',
      note:
        step === 1
          ? "Marzo 1938: pur sotto mandato britannico con capoluogo Buea (Resident O.W. Firth), gran parte delle piantagioni bananiere e di palma di Victoria/Tiko è ancora gestita da cittadini e consorzi tedeschi riacquistati negli anni '20; Londra respinge le pretese coloniali naziste su Kamerun."
          : step === 2
          ? "Ottobre 1938: nel clima teso dell'Accordo di Monaco il Resident Ludlow Sealy-King a Buea intensifica la sorveglianza politica sui piantatori e sulle società commerciali tedesche concentrate attorno al Monte Camerun, Victoria e Tiko."
          : "Marzo 1939: mentre in Europa precipita la crisi cecoslovacca, il Resident Ludlow Sealy-King consolida il controllo delle quattro divisioni (Victoria, Kumba, Mamfe, Bamenda); nei primi mesi del 1939 apre a Sasse (Buea) il St. Joseph's College, prima scuola secondaria del territorio.",
    };
  }
  return {
    owner: 'UK',
    faction,
    name: 'Camerun Meridionale Britannico (Mandato SdN — Provincia del Camerun, Buea 1936)',
    adminTitle: 'League of Nations Class B Mandate — Senior Resident O.W. Firth (Cameroons Province, Buea)',
    note: "Mandato britannico di Classe B della Società delle Nazioni (1922–1946) con sede del Resident a Buea (Divisioni Victoria/Ambas Bay, Kumba, Mamfe, Bamenda e penisola di Bakassi), amministrato congiuntamente alle Province Meridionali della Nigeria britannica tramite indirect rule.",
  };
}
