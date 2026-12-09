export type CongoProvinceId =
  | 'CD_LEOPOLDVILLE'
  | 'CD_EQUATEUR'
  | 'CD_ORIENTALE'
  | 'CD_KIVU'
  | 'CD_KATANGA'
  | 'CD_KASAI_WEST'
  | 'CD_SUD_KASAI';

export interface CongoProvinceResolution {
  owner: 'BEL' | 'COD' | 'KAT' | 'SKAS' | 'CON_STA' | 'ZAI';
  faction: 'Neutrale' | 'Alleati' | 'Comintern';
  name: string;
  note: string;
  adminTitle: string;
}

function detectCongoProvinceId(featureId: string, props: any, rawName: string): CongoProvinceId | null {
  const cleanId = String(featureId || props?.id || '').toUpperCase().trim().replace(/-/g, '_');
  if (
    cleanId === 'CD_LEOPOLDVILLE' ||
    cleanId === 'CD_EQUATEUR' ||
    cleanId === 'CD_ORIENTALE' ||
    cleanId === 'CD_KIVU' ||
    cleanId === 'CD_KATANGA' ||
    cleanId === 'CD_KASAI_WEST' ||
    cleanId === 'CD_SUD_KASAI'
  ) {
    return cleanId;
  }

  const cntr = String(props?.CNTR_CODE || '').toUpperCase().trim();
  const rKind = String(props?.REGION_KIND || '').toUpperCase().trim();
  const nrm = String(rawName || props?.NAME || props?.HISTORICAL_NAME || '').toLowerCase();

  // Escludi Ruanda-Urundi e Congo Francese (Médio-Congo / Brazzaville)
  if (
    nrm.includes('ruanda') ||
    nrm.includes('rwanda') ||
    nrm.includes('urundi') ||
    nrm.includes('burundi') ||
    nrm.includes('brazzaville') ||
    nrm.includes('moyen-congo') ||
    nrm.includes('french congo') ||
    cntr === 'RW' ||
    cntr === 'BI' ||
    cntr === 'CG'
  ) {
    return null;
  }

  const isCongoBelgianOrCD =
    cleanId.startsWith('CD_') ||
    cntr === 'CD' ||
    rKind === 'CONGO_PROVINCE' ||
    cleanId === 'HIST_XX_BELGIAN_CONGO' ||
    nrm.includes('belgian congo') ||
    nrm.includes('congo belga') ||
    nrm.includes('katanga') ||
    nrm.includes('sud kasai') ||
    nrm.includes('sud-kasai') ||
    nrm.includes('south kasai') ||
    nrm.includes('orientale') ||
    nrm.includes('stanleyville') ||
    nrm.includes('costermansville') ||
    nrm.includes('coquilhatville') ||
    nrm.includes('leopoldville') ||
    nrm.includes('léopoldville') ||
    nrm.includes('elisabethville') ||
    nrm.includes('élisabethville') ||
    nrm.includes('kivu') ||
    nrm.includes('equateur') ||
    nrm.includes('équateur') ||
    nrm.includes('lusambo') ||
    nrm.includes('kasai') ||
    nrm.includes('kasaï');

  if (!isCongoBelgianOrCD) return null;

  if (nrm.includes('katanga') || nrm.includes('elisabethville') || nrm.includes('élisabethville')) return 'CD_KATANGA';
  if (nrm.includes('sud kasai') || nrm.includes('sud-kasai') || nrm.includes('south kasai') || nrm.includes('bakwanga')) return 'CD_SUD_KASAI';
  if (nrm.includes('orientale') || nrm.includes('stanleyville')) return 'CD_ORIENTALE';
  if (nrm.includes('kivu') || nrm.includes('costermansville') || nrm.includes('bukavu')) return 'CD_KIVU';
  if (nrm.includes('equateur') || nrm.includes('équateur') || nrm.includes('coquilhatville')) return 'CD_EQUATEUR';
  if (nrm.includes('kasai') || nrm.includes('kasaï') || nrm.includes('lusambo') || nrm.includes('luluabourg')) return 'CD_KASAI_WEST';
  return 'CD_LEOPOLDVILLE';
}

/**
 * Risolutore geostorico cronologico granulare (Steps 0–37, GEN 1936 – DIC 1960)
 * per le 7 unità provinciali del Congo Belga / Repubblica del Congo (1933–1960):
 * - Periodo Interbellico (1936–1939): 6 province Tilkens dal nome del capoluogo (Léopoldville,
 *   Coquilhatville, Stanleyville, Costermansville, Élisabethville, Lusambo), Governatore Generale
 *   Pierre Ryckmans, espansione OTRACO/UMHK/Kilo-Moto/Symétain/Bécéka & vigilie prebelliche 1939.
 * - WWII (1940–1945): Congo Belga Libero alleato dal 28 maggio 1940, Campagna d'Etiopia 1941 (Saïo),
 *   sciopero UMHK dic 1941, uranio di Shinkolobwe per il Progetto Manhattan (1942–1945),
 *   requisizioni di gomma/olio in Équateur, diamanti industriali a Bakwanga, ammutinamento di Luluabourg (feb 1944)
 *   e sciopero portuale di Matadi (nov 1945).
 * - Dopoguerra & Riforma 27 maggio 1947 (1947–1949): Équateur, Orientale, Kivu, Katanga, Kasaï (cap. Lusambo),
 *   Carte du Mérite Civique (1948) e lancio del Plan Décennal (1949).
 * - Modernizzazione & Risveglio Nazionalista (1950–1959): Luluabourg capoluogo del Kasaï (1950),
 *   fondazione ABAKO (1950), Base di Kamina, Bukavu (1° gen 1954), Lovanium (1954), visita Re Baldovino (1955),
 *   Manifesto ABAKO & 50° UMHK/Forminière (1956), elezioni comunali (dic 1957), MNC/CONAKAT/CEREA (1958),
 *   Moti di Léopoldville, Stanleyville e conflitto Lulua–Baluba (1959).
 * - Anno dell'Africa & Crisi del Congo (1960): Indipendenza 30 giu 1960 & quadripartizione COD / KAT / SKAS / CON_STA.
 */
export function resolveCongoProvince(
  featureId: string,
  props: any,
  rawName: string,
  step: number
): CongoProvinceResolution | null {
  const pid = detectCongoProvinceId(featureId, props, rawName);
  if (!pid) return null;

  const belFaction: 'Neutrale' | 'Alleati' = step >= 6 ? 'Alleati' : 'Neutrale';

  // --- STEP 55: DIC 1978 (Invasione di Shaba II & Battaglia di Kolwezi 11–20 Mag 1978 · Intervento Francia & Belgio · 100% Zaire) ---
  if (step >= 55 && pid === 'CD_KATANGA') {
    return {
      owner: 'ZAI',
      faction: 'Alleati',
      name: 'Provincia dello Shaba (Kolwezi Riconquistata · Crisi di Shaba II Mag–Giu 1978 · Zaire)',
      adminTitle: 'République du Zaïre — Pres. Mobutu Sese Seko (Shaba II Respinta 20 Mag 1978 · Supporto Francia, Belgio & Forza Interafricana)',
      note: "11 Maggio – Giugno / 31 Dicembre 1978 (Shaba II & Battaglia di Kolwezi): l'11 maggio 1978 i ribelli katanghesi del FNLC occupano Kolwezi; il 19–20 maggio paracadutisti della Legione Straniera francese e truppe belghe riconquistano la città respingendo gli invasori oltre confine. Al 31 dicembre 1978 lo Zaire, affiancato dalla Forza Interafricana a guida marocchina, controlla al 100% tutto lo Shaba.",
    };
  }

  // --- STEP 54: DIC 1977 (Crisi di Shaba I nello Shaba/Katanga, Mar–Mag 1977 · Controffensiva Zaire + Marocco/Francia) ---
  if (step >= 54 && pid === 'CD_KATANGA') {
    return {
      owner: 'ZAI',
      faction: 'Alleati',
      name: 'Provincia dello Shaba (Kolwezi / Mutshatsha / Lubumbashi — Vittoria Shaba I · Zaire 1977)',
      adminTitle: 'République du Zaïre — Pres. Mobutu Sese Seko (Shaba Riconquistato 26 Mag 1977 · Supporto Marocco & Francia)',
      note: "8 Marzo – 26 Maggio – 31 Dicembre 1977 (Crisi di Shaba I — Shaba / ex Katanga): gli ex gendarmi katanghesi del FNLC (Nathaniel Mbumba) invadono dall'Angola occupando Mutshatsha e minacciando il polo cuprifero di Kolwezi. Grazie all'invio di 1.500 militari marocchini elitrasportati da aerei francesi, il regime di Mobutu respinge l'offensiva entro il 26 maggio 1977 ripristinando al 100% la sovranità dello Zaire su tutto lo Shaba.",
    };
  }

  // --- STEP 48: DIC 1971 (Repubblica dello Zaire — Authenticité Mobutu 27 Ott 1971 & Bandiera ZAI_1971 21 Nov 1971) ---
  if (step >= 48) {
    const provLabel =
      pid === 'CD_LEOPOLDVILLE'
        ? 'Kinshasa (Capitale Repubblica dello Zaire — Ridenominazione 27 Ott 1971)'
        : pid === 'CD_KATANGA'
        ? 'Katanga / Lubumbashi (Repubblica dello Zaire · Authenticité 27 Ott 1971)'
        : pid === 'CD_ORIENTALE'
        ? 'Orientale / Kisangani (Repubblica dello Zaire · 27 Ott 1971)'
        : pid === 'CD_EQUATEUR'
        ? 'Équateur / Mbandaka (Repubblica dello Zaire · 27 Ott 1971)'
        : pid === 'CD_KIVU'
        ? 'Kivu / Bukavu (Repubblica dello Zaire · 27 Ott 1971)'
        : 'Kasai / Mbuji-Mayi (Repubblica dello Zaire · 27 Ott 1971)';
    return {
      owner: 'ZAI',
      faction: 'Alleati',
      name: provLabel,
      adminTitle: 'République du Zaïre — Pres. Mobutu Sese Seko (Authenticité 27 Ott 1971 · Bandiera ZAI_1971)',
      note: "27 Ottobre / 21 Novembre – 31 Dicembre 1971 (Repubblica dello Zaire — ZAI): nell'ambito della politica dell'Authenticité promossa dal Presidente Mobutu Sese Seko (MPR), il 27 ottobre 1971 la Repubblica Democratica del Congo è ufficialmente ridenominata Repubblica dello Zaire (e il fiume Congo diviene fiume Zaire), adottando il 21 novembre 1971 la nuova bandiera verde con disco giallo e torcia accesa (ZAI_1971).",
    };
  }

  // --- STEP 44: DIC 1967 (Sconfitta Ammutinamento Mercenari di Schramme a Bukavu Nov 1967 & Costituzione MPR Mobutu) ---
  if (step >= 44) {
    if (pid === 'CD_KIVU') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Kivu / Bukavu (Sconfitta Ammutinamento Mercenari di Jean Schramme — Nov 1967 · RDC)',
        adminTitle: 'République Démocratique du Congo — Kivu / Bukavu (Riconquista ANC Nov 1967 · Regime Mobutu)',
        note: "Luglio – Novembre – 31 Dicembre 1967 (Crisi di Bukavu — Kivu): i mercenari europei guidati dal col. Jean Schramme e i gendarmi katanghesi occupano Bukavu tra agosto e novembre 1967 prima di essere sconfitti dall'ANC di Mobutu e costretti a riparare in Ruanda (5 novembre), chiudendo definitivamente l'era delle secessioni mercenarie in Congo.",
      };
    }
    if (pid === 'CD_LEOPOLDVILLE') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Kinshasa (Capitale RDC — Costituzione Presidenziale Giu 1967 & Consolidamento MPR Gen. Mobutu)',
        adminTitle: 'République Démocratique du Congo — Capitale Kinshasa (Pres. Gen. Mobutu · MPR · Dic 1967)',
        note: "Giugno – 31 Dicembre 1967 (Kinshasa — RDC): promulgata la nuova costituzione presidenziale (giu 1967) con partito unico MPR e schiacciato l'ammutinamento mercenario di Bukavu (nov), il Presidente Joseph-Désiré Mobutu consolida il controllo sull'intero Paese (Zaire solo dal 1971).",
      };
    }
    return {
      owner: 'COD',
      faction: 'Alleati',
      name: `${pid === 'CD_KATANGA' ? 'Katanga / Lubumbashi' : pid === 'CD_ORIENTALE' ? 'Orientale / Kisangani' : pid === 'CD_EQUATEUR' ? 'Équateur / Mbandaka' : 'Kasai / Mbuji-Mayi'} — Repubblica Democratica del Congo (Post-Bukavu · Regime Mobutu Dic 1967)`,
      adminTitle: 'République Démocratique du Congo — Pres. Gen. Joseph-Désiré Mobutu (Kinshasa · Dic 1967)',
      note: "31 Dicembre 1967 (RDC): dopo la liquidazione dell'ammutinamento mercenario di Schramme a Bukavu (nov 1967) e la nuova costituzione MPR, l'intero territorio congolese resta unificato sotto il governo centrale di Kinshasa.",
    };
  }

  // --- STEP 43: DIC 1966 (30 Giu 1966 Africanizzazione Toponimi Mobutu: Kinshasa, Lubumbashi, Kisangani, Mbandaka, Mbuji-Mayi) ---
  if (step >= 43) {
    if (pid === 'CD_LEOPOLDVILLE') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Kinshasa (già Léopoldville — Ridenominata 30 Giugno 1966 · Regime Militare Gen. Mobutu)',
        adminTitle: 'République Démocratique du Congo — Capitale Kinshasa (Ridenominazione 30 Giu 1966 · Pres. Gen. Mobutu)',
        note: "30 Giugno – 31 Dicembre 1966 (Africanizzazione dei Toponimi in RDC): il 30 giugno 1966, sesto anniversario dell'indipendenza, il regime militare del Presidente Gen. Joseph-Désiré Mobutu abolisce le denominazioni coloniali belghe ribattezzando Léopoldville in Kinshasa (unitamente a Élisabethville → Lubumbashi, Stanleyville → Kisangani, Coquilhatville → Mbandaka e Bakwanga → Mbuji-Mayi). Al 31 dicembre 1966 il Paese conserva la denominazione ufficiale di Repubblica Democratica del Congo (Zaire solo dal 1971).",
      };
    }
    if (pid === 'CD_KATANGA') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Katanga / Lubumbashi (già Élisabethville — Ridenominata 30 Giugno 1966 · RDC)',
        adminTitle: 'République Démocratique du Congo — Katanga / Lubumbashi (30 Giu 1966 · Regime Mobutu)',
        note: "30 Giugno – 31 Dicembre 1966 (Katanga / Lubumbashi): il capoluogo Élisabethville è ufficialmente rinominato Lubumbashi (mentre Jadotville e Kipushi conservano transitoriamente il profilo minerario nell'orbita UMHK sotto controllo centrale del governo Mobutu; l'africanizzazione in Shaba avverrà solo nel 1971–1972).",
      };
    }
    if (pid === 'CD_ORIENTALE') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Orientale / Kisangani (già Stanleyville — Ridenominata 30 Giugno 1966 · RDC)',
        adminTitle: 'République Démocratique du Congo — Orientale / Kisangani (30 Giu 1966 · Regime Mobutu)',
        note: "30 Giugno – 31 Dicembre 1966 (Kisangani / Rivolta dei Mercenari Katanghesi Lug–Set 1966): Stanleyville è ribattezzata Kisangani il 30 giugno 1966; tra luglio e settembre 1966 truppe fedeli a Mobutu schiacciano a Kisangani l'ammutinamento dei reggimenti katanghesi (Diabos) legati a Tshombe.",
      };
    }
    if (pid === 'CD_EQUATEUR') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Équateur / Mbandaka (già Coquilhatville — Ridenominata 30 Giugno 1966 · RDC)',
        adminTitle: 'République Démocratique du Congo — Équateur / Mbandaka (30 Giu 1966 · Regime Mobutu)',
        note: "30 Giugno – 31 Dicembre 1966: Coquilhatville è ufficialmente rinominata Mbandaka nel quadro della riforma toponomastica varata dal governo Mobutu il 30 giugno 1966.",
      };
    }
    if (pid === 'CD_SUD_KASAI' || pid === 'CD_KASAI_WEST') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Kasai / Mbuji-Mayi (già Bakwanga · Luluabourg — Riforma Toponomastica 30 Giugno 1966)',
        adminTitle: 'République Démocratique du Congo — Kasai / Mbuji-Mayi (30 Giu 1966 · Regime Mobutu)',
        note: "30 Giugno – 31 Dicembre 1966: Bakwanga viene ufficialmente ribattezzata Mbuji-Mayi nel riordino toponomastico del 30 giugno 1966 (Luluabourg diverrà Kananga solo nel 1972).",
      };
    }
    return {
      owner: 'COD',
      faction: 'Alleati',
      name: `${pid.replace('CD_', '')} — Repubblica Democratica del Congo (Riforma Kinshasa 30 Giu 1966 · Regime Mobutu)`,
      adminTitle: 'République Démocratique du Congo — Pres. Gen. Joseph-Désiré Mobutu (Kinshasa · Dic 1966)',
      note: "30 Giugno – 31 Dicembre 1966 (Repubblica Democratica del Congo): consolidamento del regime centralizzato del Gen. Mobutu con africanizzazione dei principali centri urbani (Kinshasa, Lubumbashi, Kisangani, Mbandaka, Mbuji-Mayi).",
    };
  }

  // --- STEP 42: DIC 1965 (Secondo Golpe Mobutu 24–25 Nov 1965 · Sconfitta Ribellione Simba eccetto Fizi-Baraka [Che Guevara] & Kwilu) ---
  if (step >= 42) {
    if (pid === 'CD_KIVU') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Provincia del Kivu (Sacca Residua Simba Fizi–Baraka & Fallita Missione Che Guevara Apr–Nov 1965)',
        adminTitle: 'République Démocratique du Congo — Kivu (Regime Mobutu · Sacca Fizi-Baraka)',
        note: "Aprile – 31 Dicembre 1965 (Kivu / Fizi–Baraka): mentre l'ANC e i mercenari completano la riconquista quasi totale dell'est del Congo, nella zona montuosa di Fizi–Baraka sul lago Tanganica sopravvive una sacca residua Simba (Laurent-Désiré Kabila) sostenuta segretamente tra aprile e novembre 1965 dalla colonna cubana guidata da Ernesto «Che» Guevara, costretta infine a ritirarsi attraverso il lago.",
      };
    }
    if (pid === 'CD_LEOPOLDVILLE') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Léopoldville (Capitale RDC — Secondo Golpe Militare di Joseph-Désiré Mobutu 24–25 Nov 1965 · Sacca Residua Kwilu)',
        adminTitle: 'République Démocratique du Congo — Pres. Gen. Joseph-Désiré Mobutu (Golpe 24–25 Nov 1965)',
        note: "24–25 Novembre – 31 Dicembre 1965 (Colpo di Stato di Mobutu a Léopoldville): dopo mesi di stallo istituzionale tra il Presidente Kasa-Vubu e Moïse Tshombe, nella notte tra il 24 e il 25 novembre 1965 il Gen. Joseph-Désiré Mobutu prende il potere con il suo secondo golpe militare proclamandosi Presidente per cinque anni (il Paese conserva il nome Repubblica Democratica del Congo fino al 1971; nel Kwilu resiste solo un ridotto focolaio di Pierre Mulele).",
      };
    }
    return {
      owner: 'COD',
      faction: 'Alleati',
      name: `${pid.replace('CD_', '')} — Repubblica Democratica del Congo (Regime Militare Mobutu · Nov–Dic 1965)`,
      adminTitle: 'République Démocratique du Congo — Gen. Joseph-Désiré Mobutu (2° Golpe 24–25 Nov 1965 · COD_1964)',
      note: "24–25 Novembre – 31 Dicembre 1965 (Repubblica Democratica del Congo): il Gen. Mobutu assume pieni poteri esecutivi a Léopoldville instaurando un regime militare autoritario; la ribellione Simba è sostanzialmente annientata sull'intero territorio ad eccezione delle isolate sacche di Fizi–Baraka (Kivu) e del Kwilu.",
    };
  }

  // --- STEP 41: DIC 1964 (RDC 1° Ago Costituzione di Luluabourg · Governo Tshombe · Rivolta Simba & Op. Dragon Rouge 24 Nov) ---
  if (step >= 41) {
    if (pid === 'CD_ORIENTALE') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Provincia dell’Orientale / Stanleyville (Riconquista Dragon Rouge 24 Nov 1964 · Sacche Simba in Ituri/Haut-Uele)',
        adminTitle: 'République Démocratique du Congo — Orientale (Riconquista Stanleyville 24 Nov 1964 · Dragon Rouge)',
        note: "Agosto – 31 Dicembre 1964 (RDC — Riconquista di Stanleyville): dopo la presa di Stanleyville da parte dei ribelli Simba guidati da Christophe Gbenye e Gaston Soumialot («Repubblica Popolare del Congo» ago–nov 1964), il 24 novembre 1964 i paracadutisti belgi con trasporto aereo USA (Operazione Dragon Rouge) e le colonne ANC/mercenari di Tshombe liberano gli ostaggi e riconquistano la città. Al 31 dicembre 1964 Stanleyville è sotto controllo governativo COD, con sacche di resistenza Simba residue nell'est/nord (Ituri, Haut-Uele).",
      };
    }
    if (pid === 'CD_KIVU') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Provincia del Kivu (Kindu & Bukavu Riconquistate · Sacche Simba nel Sud-Kivu / Fizi, Dic 1964)',
        adminTitle: 'République Démocratique du Congo — Kivu (Kindu Riconquistata · Focolai Simba Fizi/Sud-Kivu)',
        note: "1964 (RDC — Kivu): teatro dell'offensiva Simba (caduta di Uvira e Kindu in estate; resistenza governativa ANC a Bukavu nell'agosto 1964). Dopo il contrattacco dell'ANC e dei mercenari guidati da Mike Hoare (autunno 1964), Kindu e le principali direttrici tornano alla RDC (`COD`), restando focolai Simba nell'entroterra del Sud-Kivu (zona di Fizi).",
      };
    }
    if (pid === 'CD_LEOPOLDVILLE') {
      return {
        owner: 'COD',
        faction: 'Alleati',
        name: 'Léopoldville (Capitale RDC — Costituzione di Luluabourg 1° Ago · Governo Tshombe · Sacca Mulele nel Kwilu)',
        adminTitle: 'République Démocratique du Congo — Léopoldville (Pres. Kasa-Vubu · PM Moïse Tshombe · Kwilu)',
        note: "1° Agosto – 31 Dicembre 1964 (RDC — Capitale & Kwilu): con la Costituzione di Luluabourg (1° ago 1964) lo Stato adotta il nome di Repubblica Democratica del Congo e la bandiera blu cielo `COD_1964`; il 10 luglio 1964 Moïse Tshombe diventa Primo Ministro di Léopoldville. Nell'entroterra del Kwilu prosegue una sacca residua della guerriglia di Pierre Mulele.",
      };
    }
    return {
      owner: 'COD',
      faction: 'Alleati',
      name: `${pid.replace('CD_', '')} — Repubblica Democratica del Congo (Costituzione Luluabourg 1964 · Governo Tshombe)`,
      adminTitle: 'République Démocratique du Congo — Pres. Kasa-Vubu · PM Moïse Tshombe (bandiera COD_1964)',
      note: "1° Agosto – 31 Dicembre 1964 (Repubblica Democratica del Congo): sotto la Costituzione di Luluabourg e il governo del Primo Ministro Moïse Tshombe, l'ANC ristabilisce progressivamente il controllo sui capoluoghi provinciali (con bande Simba residue ai margini nord-orientali).",
    };
  }

  // --- STEP 40: DIC 1963 (Resa definitiva del Katanga a Kolwezi 15–21 Gen -> 100% COD; Ribellione del Kwilu di Pierre Mulele H2 1963) ---
  if (step >= 40) {
    if (pid === 'CD_KATANGA') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Provincia del Katanga (Reintegrata nella Repubblica del Congo · Resa di Kolwezi 15–21 Gen 1963)',
        adminTitle: 'République du Congo — Katanga Riunificato (Resa Moïse Tshombe a Kolwezi · Gen 1963)',
        note: "15–21 Gennaio – 31 Dicembre 1963 (Fine Secessione del Katanga): dopo la caduta di Jadotville e l'accordo di resa firmato da Moïse Tshombe a Kolwezi (15–21 gennaio 1963) dinanzi all'ONUC, la secessione katanghese termina definitivamente e il 100% del territorio è reintegrato nella Repubblica del Congo (Congo-Léopoldville).",
      };
    }
    if (pid === 'CD_LEOPOLDVILLE') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Provincia di Léopoldville & Kwilu (Scoppio Ribellione Armata del Kwilu · Pierre Mulele H2 1963)',
        adminTitle: 'République du Congo — Léopoldville · Insurrezione del Kwilu (Pierre Mulele · Dic 1963)',
        note: "Seconda Metà 1963 – 31 Dicembre 1963 (Repubblica del Congo — Rivolta del Kwilu): mentre la capitale Léopoldville consolida l'unità dopo la fine del Katanga, nell'entroterra occidentale del Kwilu (Kikwit, Gungu, Idiofa) esplode nella seconda metà del 1963 la ribellione armata maoista-lumumbista guidata da Pierre Mulele contro il governo centrale di Cyrille Adoula.",
      };
    }
    return {
      owner: 'COD',
      faction: 'Neutrale',
      name: `${pid.replace('CD_', '')} — Repubblica del Congo (Unità Restaurata Post-Katanga · Governo Adoula 1963)`,
      adminTitle: 'République du Congo — Pres. Joseph Kasa-Vubu · PM Cyrille Adoula (Léopoldville · Dic 1963)',
      note: "31 Dicembre 1963 (Repubblica del Congo Riunificata): dopo la resa definitiva del Katanga (gennaio 1963), il governo centrale di Cyrille Adoula e Joseph Kasa-Vubu esercita la sovranità sull'intero Paese (membro fondatore OUA mag 1963), mentre nell'ovest si accende l'insurrezione del Kwilu.",
    };
  }

  // --- STEP 39: DIC 1962 (Operazione Grand Slam ONUC dal 28 Dic; Élisabethville presa ma secessione KAT non ancora arresa fino Gen 1963) ---
  if (step >= 39) {
    if (pid === 'CD_KATANGA') {
      return {
        owner: 'KAT',
        faction: 'Alleati',
        name: "Stato del Katanga (Operazione Grand Slam ONUC — Élisabethville Presa 29–30 Dic, Ritirata a Kolwezi/Jadotville)",
        adminTitle: "État du Katanga — Moïse Tshombe (Offensiva Finale ONUC «Op. Grand Slam» · Dic 1962)",
        note: "28 – 31 Dicembre 1962 (Crisi del Congo — Offensiva ONUC Grand Slam): dal 28 dicembre i caschi blu ONUC sferrano l'Operazione Grand Slam conquistando Élisabethville (29–30 dic) e Kipushi mentre le forze della gendarmeria katanghese ripiegano verso Jadotville e Kolwezi; al 31 dicembre 1962 lo Stato del Katanga non ha ancora capitolato (la resa definitiva avverrà il 15–21 gennaio 1963).",
      };
    }
    return {
      owner: 'COD',
      faction: 'Neutrale',
      name: `${pid.replace('CD_', '')} — Repubblica del Congo (Governo Centrale Adoula · Op. Grand Slam Dic 1962)`,
      adminTitle: 'République du Congo — Pres. Joseph Kasa-Vubu · PM Cyrille Adoula (Léopoldville)',
      note: "31 Dicembre 1962 (Repubblica del Congo — Governo Centrale Adoula): consolidato il controllo su Léopoldville, Équateur, Orientale (post-arresto Gizenga gen 1962), Kasaï, Sud-Kasai e Kivu, le autorità centrali sostengono l'offensiva finale ONUC «Operazione Grand Slam» lanciata il 28 dicembre contro la secessione katanghese.",
    };
  }

  // --- STEP 38: DIC 1961 (Riunificazione Stanleyville/Kivu/Sud-Kasai in COD; Katanga ancora KAT) ---
  if (step >= 38) {
    if (pid === 'CD_KATANGA') {
      return {
        owner: 'KAT',
        faction: 'Alleati',
        name: 'Stato del Katanga (Secessione Armata · Operazioni ONUC Morthor/Unokat — Élisabethville, Dic 1961)',
        adminTitle: 'État du Katanga — Presidente Moïse Tshombe · Min. Int. Godefroid Munongo (Élisabethville)',
        note: "31 Dicembre 1961 (Crisi del Congo — Katanga): nonostante le operazioni ONU (ONUC Rumpunch 28 ago, Morthor 13 set — durante i cui negoziati muore il Segr. Gen. ONU Dag Hammarskjöld nello schianto di Ndola del 18 set — e Unokat 5–19 dic) e l'accordo di Kitona (21 dic), lo Stato del Katanga di Moïse Tshombe resta al 31 dicembre 1961 un'entità secessionista armata fuori dal controllo effettivo di Léopoldville.",
      };
    }
    if (pid === 'CD_SUD_KASAI') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Sud-Kasai (Riassorbito nella Repubblica del Congo · Arresto Kalonji Dic 1961 — Bakwanga)',
        adminTitle: 'République du Congo — Governo Unità Nazionale Cyrille Adoula (Reintegrazione Sud-Kasai · Bakwanga)',
        note: "31 Dicembre 1961 (Crisi del Congo — Sud-Kasai): dopo la formazione del governo di unità nazionale di Cyrille Adoula (2 ago), l'Esercito Nazionale Congolese (ANC) riprende il controllo del Kasai meridionale e il 30 dicembre 1961 il Parlamento revoca l'immunità arrestando Albert Kalonji e ponendo fine alla secessione autonoma del Sud-Kasai.",
      };
    }
    if (pid === 'CD_ORIENTALE') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Provincia Orientale (Riunificata sotto Governo Adoula · Stanleyville, Dic 1961)',
        adminTitle: 'République du Congo — Governo Unità Nazionale Cyrille Adoula · Vicepremier Antoine Gizenga (Stanleyville)',
        note: "2 Agosto – 31 Dicembre 1961 (Crisi del Congo — Provincia Orientale): con l'elezione parlamentare a Lovanium del Governo di Unità Nazionale guidato dal Primo Ministro Cyrille Adoula (2 agosto 1961), il governo rivale di Stanleyville viene sciolto e Antoine Gizenga assume la vicepresidenza del Consiglio a Léopoldville (rientrando poi a Stanleyville in ottobre tra crescenti tensioni prima dell'intervento ANC del gennaio 1962).",
      };
    }
    if (pid === 'CD_KIVU') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Provincia del Kivu (Riunificata nella Repubblica del Congo · Bukavu / Kindu, Dic 1961)',
        adminTitle: 'République du Congo — Governo Centrale Cyrille Adoula & ONUC (Kivu / Maniema)',
        note: "2 Agosto – 31 Dicembre 1961 (Crisi del Congo — Kivu & Maniema): dopo lo scioglimento del regime rivale di Stanleyville nel governo di unità nazionale Adoula (2 ago), il Kivu rientra formalmente sotto Léopoldville pur restando teatro di disordini militari (massacro degli aviatori italiani dell'ONUC a Kindu l'11 novembre 1961).",
      };
    }
    if (pid === 'CD_EQUATEUR') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: "Repubblica del Congo — Provincia dell'Équateur (Leale a Léopoldville · Coquilhatville, Dic 1961)",
        adminTitle: "République du Congo — Governo Cyrille Adoula · ANC Gen. Mobutu (Coquilhatville)",
        note: "31 Dicembre 1961 (Repubblica del Congo — Équateur): la provincia fluviale dell'Équateur (Coquilhatville) rimane saldamente sotto il governo centrale di Joseph Kasa-Vubu e Cyrille Adoula e costituisce la retrovia dell'Armée Nationale Congolaise.",
      };
    }
    if (pid === 'CD_KASAI_WEST') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Repubblica del Congo — Kasaï (Luluabourg · Riassorbimento Sud-Kasai, Dic 1961)',
        adminTitle: 'République du Congo — Governo Cyrille Adoula · Luluabourg (Kasaï Occidentale & Sankuru)',
        note: "31 Dicembre 1961 (Repubblica del Congo — Kasaï): sotto il governo nazionale di Cyrille Adoula e il presidio ONUC di Luluabourg, il Kasaï coordina le operazioni che a fine dicembre 1961 portano al riassorbimento politico-militare di Bakwanga e all'arresto di Albert Kalonji.",
      };
    }
    return {
      owner: 'COD',
      faction: 'Neutrale',
      name: 'Repubblica del Congo — Provincia di Léopoldville (Governo Unità Nazionale Adoula · Dic 1961)',
      adminTitle: 'République du Congo — Pres. Joseph Kasa-Vubu · PM Cyrille Adoula (dal 2 Ago 1961)',
      note: "31 Dicembre 1961 (Crisi del Congo — Léopoldville): dopo l'assassinio di Patrice Lumumba in Katanga (17 gennaio 1961), il Conclave parlamentare di Lovanium porta all'insediamento del governo di unità nazionale di Cyrille Adoula (2 agosto 1961), che riunifica formalmente Orientale, Kivu e Sud-Kasai mentre prosegue il braccio di ferro armato dell'ONUC con il Katanga di Tshombe.",
    };
  }

  // --- STEP 37: DIC 1960 (Indipendenza 30 Giugno 1960 & Crisi del Congo a 4 poli) ---
  if (step >= 37) {
    if (pid === 'CD_KATANGA') {
      return {
        owner: 'KAT',
        faction: 'Alleati',
        name: 'Stato del Katanga (Secessione 11 Luglio 1960 · Pres. Moïse Tshombe — Élisabethville)',
        adminTitle: 'État du Katanga — Presidente Moïse Tshombe · Min. Godefroid Munongo (Élisabethville)',
        note: "11 Luglio – 31 Dicembre 1960 (Crisi del Congo — Secessione del Katanga): undici giorni dopo l'indipendenza congolese, Moïse Tshombe (CONAKAT) con il sostegno economico dell'Union Minière du Haut-Katanga (UMHK) e della gendarmeria inquadrata da ufficiali e mercenari belgi proclama lo Stato del Katanga a Élisabethville, fronteggiando la rivolta nord-katanghese Balubakat di Jason Sendwe (Manono/Albertville) e le forze ONU (ONUC).",
      };
    }
    if (pid === 'CD_SUD_KASAI') {
      return {
        owner: 'SKAS',
        faction: 'Neutrale',
        name: 'Stato Minerario del Sud Kasai (Secessione 8 Agosto 1960 · Albert Kalonji — Bakwanga)',
        adminTitle: 'État Autonome / Minier du Sud-Kasaï — Presidente Albert Kalonji · PM Joseph Ngalula (Bakwanga)',
        note: "8 Agosto – 31 Dicembre 1960 (Crisi del Congo — Sud Kasai): proclamato da Albert Kalonji l'8 agosto 1960 a Élisabethville con capitale a Bakwanga nel ricco bacino diamantifero baluba della Forminière/Bécéka (esteso ai territori di Ngandajika, Kamiji, Mwene-Ditu e Luilu), lo Stato Autonomo del Sud Kasai resiste alla sanguinosa offensiva dell'Armée Nationale Congolaise (agosto-settembre 1960) con l'appoggio logistico del Katanga.",
      };
    }
    if (pid === 'CD_ORIENTALE') {
      return {
        owner: 'CON_STA',
        faction: 'Comintern',
        name: 'Repubblica Libera del Congo — Provincia Orientale (Governo Rivale di Stanleyville · 12 Dic 1960)',
        adminTitle: 'République Libre du Congo (Stanleyville) — Antoine Gizenga · Gen. Victor Lundula (Orientale)',
        note: "12 – 31 Dicembre 1960 (Crisi del Congo — Governo Rivale di Stanleyville): dopo la deposizione e l'arresto di Patrice Lumumba (1° dicembre, detenuto al campo Hardy di Thysville), il vicepremier Antoine Gizenga proclama il 12 dicembre 1960 a Stanleyville il governo rivale legittimista (Province Orientale e Kivu), sostenuto dal generale Victor Lundula e riconosciuto da URSS, Cina, Jugoslavia, Ghana e RAU.",
      };
    }
    if (pid === 'CD_KIVU') {
      return {
        owner: 'CON_STA',
        faction: 'Comintern',
        name: 'Repubblica Libera del Congo — Provincia del Kivu (Allineata a Stanleyville · Dic 1960)',
        adminTitle: 'République Libre du Congo (Kivu / Maniema) — CEREA Anicet Kashamura · Governo Gizenga (Bukavu)',
        note: "Dicembre 1960 (Crisi del Congo — Fronte del Kivu e Maniema): il governo provinciale di Bukavu e il movimento nazionalista CEREA di Anicet Kashamura insieme alle guarnigioni ANC di Kindu e Bukavu aderiscono al governo rivale legittimista di Antoine Gizenga a Stanleyville, trasformando il Kivu-Maniema nel fianco meridionale del blocco lumumbista.",
      };
    }
    if (pid === 'CD_EQUATEUR') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: "Repubblica del Congo — Provincia dell'Équateur (Leale a Léopoldville · Coquilhatville)",
        adminTitle: "République du Congo — Province de l'Équateur (Coquilhatville · Governo Centrale Kasa-Vubu / Mobutu)",
        note: "30 Giugno – 31 Dicembre 1960 (Crisi del Congo — Équateur): l'immensa provincia fluviale dell'Équateur (Coquilhatville, Ubangi, Mongala, Tshuapa) resta sotto il controllo del governo centrale di Léopoldville sostenuta dai leader locali della PUNA (Jean Bolikango) e dell'UNIMO (Justin Bomboko), fungendo da retrovia settentrionale per le unità dell'ANC del col. Mobutu (originario di Lisala).",
      };
    }
    if (pid === 'CD_KASAI_WEST') {
      return {
        owner: 'COD',
        faction: 'Neutrale',
        name: 'Repubblica del Congo — Kasaï Occidentale & Sankuru (Leale a Léopoldville · Luluabourg)',
        adminTitle: 'République du Congo — Province du Kasaï (Luluabourg · Amministrazione Centrale / ONUC)',
        note: "30 Giugno – 31 Dicembre 1960 (Crisi del Congo — Kasaï Occidentale & Sankuru): dopo la secessione kalonjista del Sud Kasai (agosto 1960), il capoluogo provinciale di Luluabourg, il Sankuru e le regioni Lulua e Songye (Kabinda, Lubao) restano sotto l'autorità centrale di Léopoldville e il presidio ONU (ONUC), teatro di scontri etnici e base dell'offensiva ANC di fine agosto 1960 verso Bakwanga.",
      };
    }
    return {
      owner: 'COD',
      faction: 'Neutrale',
      name: 'Repubblica del Congo — Provincia di Léopoldville (Potere Centrale & Basso Congo · 1960)',
      adminTitle: 'République du Congo — Pres. Joseph Kasa-Vubu · Col. Mobutu · PM dep. Lumumba (Léopoldville)',
      note: "30 Giugno – 31 Dicembre 1960 (Crisi del Congo — Governo Centrale di Léopoldville): l'indipendenza del 30 giugno degenera in pochi giorni nell'ammutinamento della Force Publique a Thysville (5 luglio) e nell'intervento militare belga (10 luglio), seguito dall'invio dei caschi blu ONUC. Dopo la rottura istituzionale tra Kasa-Vubu e Lumumba (5 settembre) e il golpe del Col. Mobutu (14 settembre, Collegio dei Commissari), il governo centrale controlla Léopoldville, il Basso Congo e Kwango-Kwilu mentre Lumumba viene arrestato (1° dicembre) e detenuto a Thysville.",
    };
  }

  // --- STEP 36: DIC 1959 ---
  if (step === 36) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Moti 4–7 Gennaio 1959 & Disobbedienza ABAKO · Congo Unito)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Hendrik Cornelis · Post-Moti Gen 1959)',
          note: "4–7 Gennaio – 31 Dicembre 1959 (Congo Belga — Léopoldville e Basso Congo): i moti indipendentisti del 4–7 gennaio 1959 a Léopoldville (oltre 49 morti ufficiali) costringono Re Baldovino alla dichiarazione del 13 gennaio sulla futura indipendenza. Nella capitale, a Thysville e nel Basso Congo l'ABAKO di Joseph Kasa-Vubu lancia la disobbedienza civile fiscale e amministrativa, mentre nel Kwilu-Kwango sorge il PSA di Antoine Gizenga. Al 31 dic 1959 il Congo resta al 100% unito sotto sovranità belga.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Mobilitazione PUNA & Coquilhatville 1959 · Congo Unito)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Gov. Gen. H. Cornelis, 1959)",
          note: "1959 (Congo Belga — Équateur): nel quadro della rapida politicizzazione aperta dalla dichiarazione reale del 13 gennaio 1959, i movimenti federalisti e unitari dell'Ubangi, della Mongala e della Tshuapa (PUNA di Jean Bolikango, UNIMO di Justin Bomboko) si preparano alla Tavola Rotonda di Bruxelles mentre la provincia resta pienamente sotto amministrazione coloniale belga.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Moti di Stanleyville Ott 1959 & Roccaforte MNC · Congo Unito)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Arresto Lumumba Nov 1959)',
          note: "Ottobre – Dicembre 1959 (Congo Belga — Provincia Orientale): Stanleyville è l'epicentro del Mouvement National Congolais (MNC) di Patrice Lumumba. Dopo i violenti scontri del congresso di fine ottobre 1959 (~30 vittime), le autorità belghe arrestano Lumumba il 1° novembre 1959 per incitamento alla rivolta; ciononostante l'MNC trionfa nelle elezioni comunali di dicembre (90% a Stanleyville) alla vigilia della Tavola Rotonda di Bruxelles.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Nazionalismo CEREA a Bukavu & Rifugiati Ruandesi 1959)',
          adminTitle: 'Congo Belge — Province du Kivu (Bukavu · Settori Kivu-Maniema sotto Sovranità Belga, 1959)',
          note: "1959 (Congo Belga — Kivu e Maniema): a Bukavu il movimento CEREA di Anicet Kashamura e le sezioni MNC-Lumumba conquistano crescente consenso tra i lavoratori di Bukavu, Kindu e delle miniere del Maniema, mentre da novembre 1959 affluiscono nel Nord e Sud Kivu le prime ondate di profughi tutsi in fuga dalla rivoluzione nel confinante Ruanda-Urundi.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (CONAKAT vs BALUBAKAT 1959 · Congo Unito)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · Sovranità Belga Unitaria, Dic 1959)',
          note: "1959 (Congo Belga — Katanga): la CONAKAT di Moïse Tshombe e Godefroid Munongo intensifica la pressione per un'ampia autonomia federale del Copperbelt katanghese in opposizione al cartello BALUBAKAT di Jason Sendwe (radicato nel Katanga settentrionale). Al 31 dicembre 1959 nessuna secessione è stata proclamata e il Katanga resta parte integrante del Congo Belga.",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kasaï (Conflitto Lulua–Baluba a Luluabourg 1959 · Congo Unito)',
          adminTitle: 'Congo Belge — Province du Kasaï (Luluabourg · Stato d’Emergenza Locale 1959)',
          note: "Agosto – Dicembre 1959 (Congo Belga — Kasaï Occidentale): dopo la scissione dell'MNC tra Patrice Lumumba e Albert Kalonji (luglio 1959), nell'agosto-ottobre 1959 esplode attorno a Luluabourg un grave conflitto intercomunitario tra Lulua e Baluba, costringendo l'amministrazione belga a mobilitare la Force Publique e provocando un esodo di massa dei Baluba verso il Sud-Kasaï.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Bacino di Bakwanga / Sud-Kasaï (Esodo Baluba & MNC-Kalonji 1959 · Congo Unito)',
          adminTitle: 'Congo Belge — District de Kabinda / Bakwanga (Province du Kasaï · Sovranità Belga, 1959)',
          note: "Ottobre – Dicembre 1959 (Congo Belga — Bacino di Bakwanga): l'area diamantifera baluba (ancora distretto amministrativo della Provincia del Kasaï) accoglie oltre 100.000 sfollati baluba espulsi da Luluabourg dopo i disordini d'autunno, consolidando l'egemonia politica dell'MNC-Kalonji alla vigilia della Tavola Rotonda del 1960.",
        };
    }
  }

  // --- STEP 35: DIC 1958 ---
  if (step === 35) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Nascita MNC Ott 1958 & Gov. Gen. Cornelis)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Hendrik Cornelis · Ott 1958)',
          note: "1958 (Congo Belga — Léopoldville): dopo la chiusura dell'Expo 58 di Bruxelles (che favorisce l'incontro dei delegati congolesi) e la nomina di Hendrik Cornelis a Governatore Generale, il 5 ottobre 1958 nasce il Mouvement National Congolais (MNC), mentre il 28 dicembre Patrice Lumumba rientra dalla Conferenza di Accra infiammando le richieste d'indipendenza immediata a Léopoldville.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Fondazione CONAKAT Nov 1958 · Élisabethville)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · Base Militare di Kamina, 1958)',
          note: "Novembre 1958 (Congo Belga — Katanga): in reazione all'ascesa del nazionalismo unitario di Léopoldville, a Élisabethville viene fondata la CONAKAT (Confédération des Associations Tribales du Katanga, guidata da Godefroid Munongo e Moïse Tshombe) con l'appoggio dei coloni europei UCOL e dell'Union Minière, mentre la base militare belga di Kamina resta il fulcro strategico coloniale.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Espansione MNC & Polo di Stanleyville, 1958)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Gov. Gen. H. Cornelis, 1958)',
          note: "1958 (Congo Belga — Provincia Orientale): Stanleyville e il distretto dell'Alto Congo diventano il principale bacino politico di Patrice Lumumba e dei quadri nazionalisti del nuovo MNC, accanto ai poli estrattivi dell'oro di Kilo-Moto nell'Ituri.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Fondazione CEREA a Bukavu · 1958)',
          adminTitle: 'Congo Belge — Province du Kivu (Bukavu · Distretti Kivu & Maniema, 1958)',
          note: "1958 (Congo Belga — Kivu): nell'agosto 1958 viene fondato a Bukavu il CEREA (Centre de Regroupement Africain) da Anicet Kashamura e Marcel Bisukiro, portavoce dei lavoratori delle piantagioni montane del Kivu e dei minatori dello stagno nel Maniema.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino Diamantifero di Bakwanga (Provincia del Kasaï · 1958)'
              : 'Congo Belga — Provincia del Kasaï (Luluabourg & Tensioni Statutarie Lulua–Baluba, 1958)',
          adminTitle: 'Congo Belge — Province du Kasaï (Luluabourg · Amministrazione Belga, 1958)',
          note: "1958 (Congo Belga — Kasaï): in vista delle riforme istituzionali belghe (Gruppo di Lavoro parlamentare), a Luluabourg e nel bacino minerario di Bakwanga cresce la competizione tra l'associazione Lulua-Frères e le élite baluba attorno ad Albert Kalonji e Joseph Ngalula.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Coquilhatville · Associazioni Regionali 1958)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Congo Belga, 1958)",
          note: "1958 (Congo Belga — Équateur): la provincia fluviale guidata da Coquilhatville vede i primi circoli politici degli évolués di etnia Mongo e Ngombe (UNIMO di Justin Bomboko) in collegamento con le federazioni etniche di Léopoldville.",
        };
    }
  }

  // --- STEP 34: DIC 1957 (Prime Elezioni Comunali Urbane Dic 1957) ---
  if (step === 34) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Prime Elezioni Comunali Dic 1957)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Léo Pétillon · Dic 1957)',
          note: "Dicembre 1957 (Congo Belga — Léopoldville): nelle prime elezioni comunali urbane dell'8 dicembre 1957 l'ABAKO di Joseph Kasa-Vubu conquista i comuni popolari africani (Dendale, Kalamu, Saint-Jean), trasformando l'associazione bakongo nel primo movimento indipendentista di massa della capitale.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Elezioni Comunali Élisabethville & Jadotville, Dic 1957)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · Base Militare di Kamina, 1957)',
          note: "Dicembre 1957 (Congo Belga — Katanga): le prime elezioni municipali a Élisabethville e Jadotville vedono la vittoria di candidati originari del Kasaï nelle cité indigènes, innescando la mobilitazione autonomista dei notabili katanghesi (Godefroid Munongo, Moïse Tshombe) e dei coloni europei UCOL.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Stanleyville · Scarcerazione & Rientro Politico di Lumumba, 1957)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Circoli Évolués & Kilo-Moto, 1957)',
          note: "1957 (Congo Belga — Provincia Orientale): dopo il rilascio dal carcere di Stanleyville nel giugno 1957, Patrice Lumumba sposta progressivamente il proprio baricentro sindacale e politico verso Léopoldville pur conservando a Stanleyville una fitta rete di sostenitori e circoli postali.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Bukavu · Associazioni Lavoratori & CNKi, 1957)',
          adminTitle: 'Congo Belge — Province du Kivu (Bukavu · Distretti Kivu & Maniema, 1957)',
          note: "1957 (Congo Belga — Kivu): nel capoluogo Bukavu e nei centri minerari della Symétain nel Maniema maturano i primi sindacati e associazioni d'évolués che confluiranno nella fondazione del CEREA, mentre le concessioni del CNKi sul lago Kivu raggiungono il picco di colonato europeo.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Élite Baluba Bécéka, 1957)'
              : 'Congo Belga — Provincia del Kasaï (Luluabourg · Tensioni Amministrative Lulua–Baluba, 1957)',
          adminTitle: 'Congo Belge — Province du Kasaï (Luluabourg · Amministrazione Coloniale, 1957)',
          note: "1957 (Congo Belga — Kasaï): con il decreto belga di riforma delle circoscrizioni indigene, a Luluabourg si acuisce la rivalità politica tra l'aristocrazia rurale lulua e i quadri istruiti baluba impiegati nelle amministrazioni ferroviarie BCK e nelle miniere di Bakwanga.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Coquilhatville · Associazioni Mongo & Bangala, 1957)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Piano Decennale, 1957)",
          note: "1957 (Congo Belga — Équateur): a Coquilhatville e nei porti del Medio Congo (Lisala, Bumba) i quadri africani dell'amministrazione e delle compagnie fluviali OTRACO danno vita alle prime associazioni culturali mongo e bangala in collegamento con Jean Bolikango.",
        };
    }
  }

  // --- STEP 33: DIC 1956 (Manifesto Conscience Africaine, Contromanifesto ABAKO & 50° UMHK/Forminière) ---
  if (step === 33) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Manifesto Conscience Africaine & ABAKO, 1956)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Léo Pétillon · 1956)',
          note: "Luglio – Agosto 1956 (Congo Belga — Léopoldville): in risposta al 'Piano trentennale per l'emancipazione dell'Africa belga' di Jef Van Bilsen, il gruppo cattolico 'Conscience Africaine' di Joseph Ileo pubblica il primo manifesto politico congolese (luglio), subito superato ad agosto dal contromanifesto dell'ABAKO di Joseph Kasa-Vubu per l'immediata emancipazione.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Cinquantenario UMHK & Ferrovia Kamina–Kabalo, 1956)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · 50° Anniversario UMHK, 1956)',
          note: "1956 (Congo Belga — Katanga): solenni celebrazioni del cinquantenario dell'Union Minière du Haut-Katanga (fondata nel 1906) a Élisabethville e completamento della bretella ferroviaria Kamina–Kabalo, che salda per la prima volta le reti BCK e CFL collegando direttamente il Katanga al Lago Tanganica (Albertville) e al Kivu.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino di Bakwanga (50° Forminière & Espansione Bécéka, 1956)'
              : 'Congo Belga — Provincia del Kasaï (50° Forminière/BCK · Capoluogo Luluabourg, 1956)',
          adminTitle: 'Congo Belge — Province du Kasaï (Luluabourg · Cinquantenario Forminière/BCK, 1956)',
          note: "1956 (Congo Belga — Kasaï): celebrazioni per i 50 anni della Forminière e della compagnia ferroviaria BCK (1906–1956); i giacimenti meccanizzati di Bakwanga forniscono oltre il 70% della produzione mondiale occidentale di diamanti industriali mentre a Luluabourg si moltiplicano i circoli degli évolués.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Stanleyville · Caso Postale & Circoli Lumumba, 1956)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Inchiesta Amministrativa 1956)',
          note: "1956 (Congo Belga — Provincia Orientale): a Stanleyville Patrice Lumumba, animatore dei circoli locali e rientrato da un viaggio d'invito in Belgio, viene arrestato nel luglio 1956 per un ammanco di cassa postale, trasformando il suo caso in simbolo politico presso i nazionalisti orientali accanto all'attività aurifera di Kilo-Moto.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Bukavu · Collegamento Ferroviario verso Kabalo, 1956)',
          adminTitle: 'Congo Belge — Province du Kivu (Bukavu · Maniema Symétain & Rete CFL, 1956)',
          note: "1956 (Congo Belga — Kivu): la connessione ferroviaria Kabalo–Kamina integra i traffici fluviali-ferroviari del Maniema (Kindu) con il bacino del Katanga, mentre a Bukavu si sviluppano le scuole superiori e le prime organizzazioni sindacali indigene.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Coquilhatville · Agricoltura & Rete Fluviale 1956)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Piano Decennale, 1956)",
          note: "1956 (Congo Belga — Équateur): il Piano Decennale consolida gli scali fluviali di Coquilhatville, Boende e Lisala e le piantagioni meccanizzate di olio di palma, gomma e caffè lungo i fiumi Ubangi, Mongala e Tshuapa.",
        };
    }
  }

  // --- STEP 32: DIC 1955 (Viaggio Reale di Re Baldovino Mag-Giu 1955 & "Comunità Belgo-Congolese") ---
  if (step === 32) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Visita di Re Baldovino Mag 1955)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Léo Pétillon · Mag 1955)',
          note: "Maggio 1955 (Congo Belga — Léopoldville): accoglienza trionfale di Re Baldovino ('Bwana Kitoko') a Léopoldville e inaugurazione della diga idroelettrica di Zongo; il progetto ufficiale della 'Comunità belgo-congolese' viene però accolto con crescente scetticismo dall'ABAKO guidata da Joseph Kasa-Vubu.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Tappa Reale a Stanleyville Mag 1955 · Lumumba)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Visita Reale Mag 1955)',
          note: "Maggio 1955 (Congo Belga — Provincia Orientale): durante la tappa reale a Stanleyville nel maggio 1955, Re Baldovino si intrattiene pubblicamente con un giovane funzionario postale e leader dei circoli locali, Patrice Lumumba, il cui profilo pubblico emerge su scala coloniale insieme al potenziamento della diga della Tshopo.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Tappa Reale a Bukavu · 1955)',
          adminTitle: 'Congo Belge — Province du Kivu (Bukavu · Visita Re Baldovino Mag–Giu 1955)',
          note: "Maggio–Giugno 1955 (Congo Belga — Kivu): Re Baldovino visita Bukavu (ribattezzata ufficialmente dall'anno precedente) e le concessioni attorno al lago Kivu, mentre il bacino stannifero del Maniema (Kindu, Kalima) sostiene le esportazioni verso l'Occidente.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Tappa Reale Élisabethville & Base Kamina, 1955)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · Base Militare di Kamina, 1955)',
          note: "Maggio–Giugno 1955 (Congo Belga — Katanga): visita reale di Baldovino negli stabilimenti UMHK di Élisabethville e Jadotville e nella piazzaforte militare interforze di Kamina, mentre proseguono i lavori ferroviari verso Kabalo.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Visita Reale 1955)'
              : 'Congo Belga — Provincia del Kasaï (Tappa Reale a Luluabourg · 1955)',
          adminTitle: 'Congo Belge — Province du Kasaï (Luluabourg · Bécéka/Forminière, 1955)',
          note: "1955 (Congo Belga — Kasaï): passaggio di Re Baldovino a Luluabourg nel quadro del viaggio reale congolese e proseguimento della crescita urbana attorno all'asse BCK e alle concessioni diamantifere Bécéka di Bakwanga.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Tappa Reale a Coquilhatville · 1955)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Visita Re Baldovino, 1955)",
          note: "1955 (Congo Belga — Équateur): tappa della delegazione reale a Coquilhatville lungo il medio Congo e sviluppo dell'istruzione tecnica e delle piantagioni equatoriali previste dal Plan Décennal.",
        };
    }
  }

  // --- STEP 31: DIC 1954 (Ridenominazione Bukavu 1° Gen 1954, Univ. Lovanium, Kasa-Vubu Presidente ABAKO) ---
  if (step === 31) {
    switch (pid) {
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Capoluogo Ridenominato Bukavu · 1° Gen 1954)',
          adminTitle: 'Congo Belge — Province du Kivu (Bukavu, ex Costermansville dal 1° Gen 1954)',
          note: "1° Gennaio 1954 (Congo Belga — Kivu): Costermansville assume ufficialmente il nome di Bukavu come capoluogo della Provincia del Kivu, integrando gli altopiani agricoli lacustri (CNKi) con i distretti minerari stanniferi della Symétain nel Maniema (Kalima, Kindu).",
        };
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Univ. Lovanium & Kasa-Vubu Leader ABAKO, 1954)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Kimwenza / Léopoldville · 1954)',
          note: "1954 (Congo Belga — Léopoldville): apertura a Kimwenza (colline sopra Léopoldville) dell'Université Lovanium, prima università del Congo Belga; nello stesso 1954 Joseph Kasa-Vubu assume la presidenza dell'ABAKO imprimeendo una svolta politica al movimento bakongo.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Base Kamina Operativa & Kolwezi UMHK, 1954)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · Base Militare di Kamina, 1954)',
          note: "1954 (Congo Belga — Katanga): entra pienamente in servizio il grande complesso aereo-militare metropolitano di Kamina nell'Alto Lomami mentre i concentratori UMHK di Kolwezi e Jadotville consolidano il primato strategico occidentale su rame e cobalto.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Stanleyville · Centrale Tshopo & Kilo-Moto, 1954)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Gov. Gen. Léo Pétillon, 1954)',
          note: "1954 (Congo Belga — Provincia Orientale): costruzione della centrale idroelettrica delle cascate della Tshopo a Stanleyville e attività estrattiva aurifera a Kilo-Moto nell'Ituri, mentre Patrice Lumumba è attivo nel Cercle Libéral di Stanleyville.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Meccanizzazione Bécéka 1954)'
              : 'Congo Belga — Provincia del Kasaï (Capoluogo Luluabourg · Consolidamento 1954)',
          adminTitle: 'Congo Belge — Province du Kasaï (Luluabourg · Bécéka/Forminière, 1954)',
          note: "1954 (Congo Belga — Kasaï): il capoluogo provinciale di Luluabourg (dal 1950) si sviluppa rapidamente lungo la linea BCK, mentre il bacino di Bakwanga completa nuovi impianti meccanizzati Bécéka raddoppiando l'estrazione di diamanti industriali.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Coquilhatville · Plan Décennal 1954)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Congo Belga, 1954)",
          note: "1954 (Congo Belga — Équateur): a Coquilhatville e nei distretti forestali dell'Ubangi e della Tshuapa procedono gli investimenti sanitari, scolastici e portuali del Piano Decennale coloniale.",
        };
    }
  }

  // --- STEPS 27–30: GIU 1951 – DIC 1953 (Gov. Gen. Léo Pétillon dal 1952, Immatricolazione 1952, Costermansville fino al 1953) ---
  if (step >= 27) {
    const yearLabel = step <= 28 ? '1951' : step === 29 ? '1952' : '1953';
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia di Léopoldville (Gov. Gen. Pétillon & Immatricolazione, ${yearLabel})`,
          adminTitle: `Congo Belge — Province de Léopoldville (Gov. Gen. Léo Pétillon · ${yearLabel})`,
          note: `1951–${yearLabel} (Congo Belga — Léopoldville): nel 1952 Léo Pétillon succede a Eugène Jungers come Governatore Generale varando il decreto d'Immatricolazione per l'assimilazione giuridica degli évolués. A Léopoldville crescono i quartieri africani, i cantieri idroelettrici di Zongo e i circoli ABAKO.`,
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia del Kivu (Capoluogo Costermansville · ${yearLabel})`,
          adminTitle: `Congo Belge — Province du Kivu (Costermansville · Settore Kivu-Maniema, ${yearLabel})`,
          note: `1951–${yearLabel} (Congo Belga — Kivu): il capoluogo provinciale conserva ancora il nome di Costermansville (fino alla fine del 1953). Alto rendimento delle miniere stannifere Symétain nel Maniema e crescita delle piantagioni di tè, caffè arabica e piretro attorno al lago Kivu.`,
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia del Katanga (Cantiere Base Kamina & Boom Coreano UMHK, ${yearLabel})`,
          adminTitle: `Congo Belge — Province du Katanga (Élisabethville · Kamina & UMHK, ${yearLabel})`,
          note: `1951–${yearLabel} (Congo Belga — Katanga): la domanda bellica occidentale legata alla Guerra di Corea spinge ai massimi storici l'estrazione UMHK di rame, cobalto e uranio (Shinkolobwe), mentre prosegue la costruzione delle grandi piste militari di Kamina nell'Alto Lomami.`,
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia Orientale (Stanleyville · Polo INÉAC Yangambi, ${yearLabel})`,
          adminTitle: `Congo Belge — Province Orientale (Stanleyville · Ituri-Uele-Alto Congo, ${yearLabel})`,
          note: `1951–${yearLabel} (Congo Belga — Provincia Orientale): Stanleyville consolida il proprio ruolo commerciale e scolastico nell'Alto Congo (primi circoli associativi frequentati da Patrice Lumumba), affiancata dal centro di ricerca tropicale INÉAC di Yangambi e dall'oro di Kilo-Moto.`,
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? `Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Domanda Strategica USA, ${yearLabel})`
              : `Congo Belga — Provincia del Kasaï (Capoluogo Luluabourg · ${yearLabel})`,
          adminTitle: `Congo Belge — Province du Kasaï (Luluabourg dal 1950 · Forminière/Bécéka, ${yearLabel})`,
          note: `1951–${yearLabel} (Congo Belga — Kasaï): completato il consolidamento della nuova sede provinciale a Luluabourg (trasferita da Lusambo nel 1950); i giacimenti Bécéka di Bakwanga riforniscono massicciamente le riserve strategiche statunitensi durante il riarmo occidentale.`,
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: `Alleati`,
          name: `Congo Belga — Provincia dell'Équateur (Coquilhatville · Flotta OTRACO, ${yearLabel})`,
          adminTitle: `Congo Belge — Province de l'Équateur (Coquilhatville · Congo Belga, ${yearLabel})`,
          note: `1951–${yearLabel} (Congo Belga — Équateur): ammodernamento della flotta fluviale OTRACO sul medio Congo e sugli affluenti Ubangi–Tshuapa con centro amministrativo a Coquilhatville e sviluppo delle piantagioni di palma da olio, cacao ed hevea.`,
        };
    }
  }

  // --- STEPS 25–26: GIU – DIC 1950 (Spostamento Capoluogo Kasaï a Luluabourg, Fondazione ABAKO, Base Kamina 1950) ---
  if (step >= 25) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Fondazione ABAKO & Plan Décennal, 1950)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Eugène Jungers · 1950)',
          note: "1950 (Congo Belga — Léopoldville): nel 1950 Edmond Nzeza Nlandu fonda a Léopoldville l'ABAKO (Association des Bakongo pour l'unification, la conservation et l'expansion de la langue kikongo), futura colonna del nazionalismo del Basso Congo, mentre prendono corpo i grandi cantieri del Piano Decennale.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Capoluogo Luluabourg 1950)'
              : 'Congo Belga — Provincia del Kasaï (Nuovo Capoluogo Luluabourg dal 1950)',
          adminTitle: 'Congo Belge — Province du Kasaï (Trasferimento da Lusambo a Luluabourg · 1950)',
          note: "1950 (Congo Belga — Kasaï): nel 1950 il capoluogo della Provincia del Kasaï viene ufficialmente trasferito da Lusambo allo snodo ferroviario BCK di Luluabourg; contemporaneamente il settore di Bakwanga intensifica l'estrazione di diamanti industriali Bécéka.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Avvio Base Militare di Kamina & Rame UMHK, 1950)',
          adminTitle: 'Congo Belge — Province du Katanga (Élisabethville · Cantiere Base di Kamina, 1950)',
          note: "1950 (Congo Belga — Katanga): il governo belga avvia a Kamina la costruzione di una gigantesca base strategica interforze ('ridotto africano' in caso di conflitto in Europa), mentre il boom dei metalli del 1950 rilancia i poli UMHK di Élisabethville, Jadotville e Kolwezi.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Capoluogo Costermansville · 1950)',
          adminTitle: 'Congo Belge — Province du Kivu (Costermansville · Settore Kivu-Maniema, 1950)',
          note: "1950 (Congo Belga — Kivu): dal capoluogo Costermansville l'amministrazione avvia gli studi per il raccordo ferroviario Kindu–Kabalo e sostiene l'attività stannifera del Maniema e l'agricoltura commerciale degli altopiani del Kivu.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Stanleyville · Hub Aereo & INÉAC Yangambi, 1950)',
          adminTitle: 'Congo Belge — Province Orientale (Stanleyville · Ituri-Uele-Alto Congo, 1950)',
          note: "1950 (Congo Belga — Provincia Orientale): potenziamento dei collegamenti aerei Sabena su Stanleyville, delle ricerche agronomiche a Yangambi e della rete stradale dell'Ituri e dell'Uele nel quadro del Piano Decennale.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Coquilhatville · Plan Décennal 1950)",
          adminTitle: "Congo Belge — Province de l'Équateur (Coquilhatville · Congo Belga, 1950)",
          note: "1950 (Congo Belga — Équateur): riorganizzazione postbellica dell'economia rurale della Tshuapa, Ubangi e Mongala attorno a Coquilhatville dopo la fine delle quote obbligatorie di gomma selvatica.",
        };
    }
  }

  // --- STEPS 21–24: GIU 1948 – DIC 1949 (Carte du Mérite Civique 1948 & Lancio Plan Décennal 1949) ---
  if (step >= 21) {
    const yearLabel = step <= 22 ? '1948' : '1949';
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia di Léopoldville (Carte Mérite Civique 1948 & Plan Décennal 1949)`,
          adminTitle: `Congo Belge — Province de Léopoldville (Gov. Gen. Eugène Jungers · ${yearLabel})`,
          note: `${yearLabel} (Congo Belga — Léopoldville): nel luglio 1948 viene istituita la 'Carte du Mérite Civique' per gli évolués africani e nel 1949 viene ufficialmente lanciato il Piano Decennale per lo sviluppo economico e sociale (1949–1959), imperniato sul corridoio portuale-industriale Matadi–Léopoldville.`,
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia dell'Équateur (Coquilhatville · Riqualificazione Forestale ${yearLabel})`,
          adminTitle: `Congo Belge — Province de l'Équateur (Capoluogo Coquilhatville · ${yearLabel})`,
          note: `${yearLabel} (Congo Belga — Équateur): la provincia rinominata nel 1947 beneficia dei primi stanziamenti 1948–1949 per trasporti fluviali, sanità rurale e piantagioni organizzate attorno a Coquilhatville, Lisala e Boende.`,
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia Orientale (Stanleyville · Progetti Idroelettrici Tshopo ${yearLabel})`,
          adminTitle: `Congo Belge — Province Orientale (Capoluogo Stanleyville · ${yearLabel})`,
          note: `${yearLabel} (Congo Belga — Provincia Orientale): con l'avvio del Piano Decennale (1949) si progetta la diga idroelettrica della Tshopo a Stanleyville e l'ammodernamento della ferrovia Vicicongo e delle miniere di Kilo-Moto nell'Ituri.`,
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia del Kivu (Capoluogo Costermansville · ${yearLabel})`,
          adminTitle: `Congo Belge — Province du Kivu (Capoluogo Costermansville · ${yearLabel})`,
          note: `${yearLabel} (Congo Belga — Kivu): sviluppo urbano e agricolo di Costermansville e degli altopiani del Kivu (Società coloniale CNKi), affiancato dall'espansione postbellica dell'estrazione dello stagno Symétain nel Maniema.`,
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: `Congo Belga — Provincia del Katanga (Espansione Kolwezi & Accordi Uranio, ${yearLabel})`,
          adminTitle: `Congo Belge — Province du Katanga (Élisabethville · UMHK Kolwezi–Jadotville, ${yearLabel})`,
          note: `${yearLabel} (Congo Belga — Katanga): massiccia espansione industriale del settore occidentale UMHK attorno a Kolwezi (rame e cobalto), mentre proseguono in regime riservato gli approvvigionamenti di uranio da Shinkolobwe verso il blocco anglo-americano.`,
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? `Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Capoluogo Lusambo, ${yearLabel})`
              : `Congo Belga — Provincia del Kasaï (Capoluogo Lusambo · ${yearLabel})`,
          adminTitle: `Congo Belge — Province du Kasaï (Capoluogo Lusambo · Ferrovia BCK, ${yearLabel})`,
          note: `${yearLabel} (Congo Belga — Kasaï): la sede provinciale resta ancora a Lusambo sul Sankuru mentre il nodo commerciale di Luluabourg e le concessioni diamantifere Bécéka di Bakwanga crescono rapidamente nel quadro del Plan Décennal del 1949.`,
        };
    }
  }

  // --- STEPS 19–20: SET – DIC 1947 (Riforma del 27 Maggio 1947 · Gov. Gen. Eugène Jungers) ---
  if (step >= 19) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia di Léopoldville (Gov. Gen. Jungers & Riforma 1947)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Eugène Jungers · 1947)',
          note: "27 Maggio – Dicembre 1947 (Congo Belga — Léopoldville): sotto il nuovo Governatore Generale Eugène Jungers (1947–1951) la riforma amministrativa del 27 maggio 1947 lascia invariato il nome della Provincia di Léopoldville, avviando il dibattito postbellico sullo statuto dei lavoratori e degli évolués nella capitale.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Congo Belga — Provincia dell'Équateur (Ex Coquilhatville, Riforma 27 Mag 1947)",
          adminTitle: "Congo Belge — Province de l'Équateur (Riforma 27 Maggio 1947 · Cap. Coquilhatville)",
          note: "27 Maggio – Dicembre 1947 (Congo Belga — Équateur): con il decreto reale del 27 maggio 1947 la Provincia di Coquilhatville (denominata così dal 1933) riassume ufficialmente il nome geografico di Provincia dell'Équateur, conservando il capoluogo a Coquilhatville.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia Orientale (Ex Stanleyville, Riforma 27 Mag 1947)',
          adminTitle: 'Congo Belge — Province Orientale (Riforma 27 Maggio 1947 · Cap. Stanleyville)',
          note: "27 Maggio – Dicembre 1947 (Congo Belga — Provincia Orientale): il decreto reale del 27 maggio 1947 ribattezza la Provincia di Stanleyville in Provincia Orientale, con capoluogo a Stanleyville, estesa dall'Uele e dall'Ituri fino alla conca del Medio Congo.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Kivu (Ex Costermansville, Riforma 27 Mag 1947)',
          adminTitle: 'Congo Belge — Province du Kivu (Riforma 27 Maggio 1947 · Cap. Costermansville)',
          note: "27 Maggio – Dicembre 1947 (Congo Belga — Kivu): la riforma del 27 maggio 1947 sostituisce la denominazione di Provincia di Costermansville con Provincia del Kivu mantenendo il capoluogo a Costermansville e consolidando l'integrazione di Nord Kivu, Sud Kivu e Maniema.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Congo Belga — Provincia del Katanga (Ex Élisabethville, Riforma 27 Mag 1947)',
          adminTitle: 'Congo Belge — Province du Katanga (Riforma 27 Maggio 1947 · Cap. Élisabethville)',
          note: "27 Maggio – Dicembre 1947 (Congo Belga — Katanga): la riforma amministrativa del 27 maggio 1947 ripristina il nome storico di Provincia del Katanga (sostituendo quello del 1933 di Provincia di Élisabethville), mantenendo Élisabethville capitale del complesso minerario UMHK di rame, cobalto e uranio.",
        };
      case 'CD_KASAI_WEST':
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name:
            pid === 'CD_SUD_KASAI'
              ? 'Congo Belga — Bacino di Bakwanga (Provincia del Kasaï · Cap. Lusambo, 1947)'
              : 'Congo Belga — Provincia del Kasaï (Ex Lusambo, Riforma 27 Mag 1947)',
          adminTitle: 'Congo Belge — Province du Kasaï (Riforma 27 Maggio 1947 · Cap. Lusambo)',
          note: "27 Maggio – Dicembre 1947 (Congo Belga — Kasaï): con la riforma del 27 maggio 1947 la Provincia di Lusambo diventa ufficialmente Provincia del Kasaï; la sede governativa rimane a Lusambo mentre a Bakwanga espandono le estrazioni diamantifere Bécéka.",
        };
    }
  }

  // --- STEPS 17–18: APR – SET 1945 (Fine WWII, Sciopero Portuale Matadi Nov 1945 & Smobilitazione Force Publique) ---
  if (step >= 17) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Léopoldville (Congo Libero · Sciopero di Matadi 1945 & Rientro Force Publique)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1945)',
          note: "Aprile – Novembre 1945 (Congo Belga — Léopoldville e Matadi): la smobilitazione bellica e il carovita del dopoguerra sfociano nei gravi scioperi dei portuali di Matadi e di Léopoldville del novembre 1945, mentre i veterani congolesi rientrano dai fronti d'Etiopia, Nigeria e Medio Oriente ponendo fine all'isolamento coloniale prebellico.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Élisabethville (Congo Libero · Uranio Shinkolobwe per Progetto Manhattan, 1945)',
          adminTitle: 'Congo Belge — Province d’Élisabethville (UMHK & Shinkolobwe · 1945)',
          note: "1945 (Provincia di Élisabethville): l'uranio ad altissimo tenore estratto a Shinkolobwe nel Katanga alimenta i reattori di Hanford e gli ordigni finali del Progetto Manhattan (1945), mentre il Copperbelt katanghese avvia la riconversione produttiva verso i mercati della ricostruzione europea.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Stanleyville (Congo Libero · Smobilitazione Force Publique & Oro Kilo-Moto, 1945)',
          adminTitle: 'Congo Belge — Province de Stanleyville (1945)',
          note: "1945 (Provincia di Stanleyville): rientro dei battaglioni della Force Publique dall'Egitto e dal Medio Oriente (ospedale militare belga e unità logistiche) nelle caserme dell'Alto Congo e proseguimento dell'estrazione aurifera a Kilo-Moto.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Costermansville (Congo Libero · Fine Sforzo Stannifero Bellico, 1945)',
          adminTitle: 'Congo Belge — Province de Costermansville (Kivu & Maniema · 1945)',
          note: "1945 (Provincia di Costermansville): con la fine del conflitto nel Pacifico si attenuano le emergenze estrattive sulla cassiterite e sul tungsteno del Maniema, mentre Costermansville consolida il proprio tessuto amministrativo ed europeo sul lago Kivu.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Coquilhatville (Congo Libero · Fine Requisizioni Belliche di Gomma, 1945)',
          adminTitle: 'Congo Belge — Province de Coquilhatville (1945)',
          note: "1945 (Provincia di Coquilhatville): la riapertura delle rotte marittime verso il Sud-Est asiatico pone termine alle estenuanti corvée belliche della raccolta di gomma selvatica nella foresta della Tshuapa e dell'Ubangi.",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Lusambo — Kasaï Occidentale (Congo Libero · Post-Ammutinamento Luluabourg, 1945)',
          adminTitle: 'Congo Belge — Province de Lusambo (Settore Occidentale · 1945)',
          note: "1945 (Provincia di Lusambo): riorganizzazione militare delle guarnigioni del Kasaï dopo i processi e le riforme disciplinari seguiti all'ammutinamento della Force Publique di Luluabourg del 1944.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Libero · Diamanti Industriali Bécéka, 1945)',
          adminTitle: 'Congo Belge — District de Kabinda / Bakwanga (Province de Lusambo · 1945)',
          note: "1945 (Bacino di Bakwanga nella Provincia di Lusambo): al termine della guerra mondiale Bakwanga rimane il fornitore dominante di diamanti industriali per la ricostruzione industriale occidentale.",
        };
    }
  }

  // --- STEPS 14–16: GIU – DIC 1944 (Ammutinamento Luluabourg Feb 1944, Combined Development Trust Shinkolobwe, Conferenza Brazzaville) ---
  if (step >= 14) {
    switch (pid) {
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Lusambo — Kasaï Occidentale (Ammutinamento di Luluabourg, Feb 1944)',
          adminTitle: 'Congo Belge Libre — Province de Lusambo (Crisi Guarnigione Luluabourg 1944)',
          note: "20 Febbraio 1944 (WWII — Provincia di Lusambo): i sottufficiali e soldati congolesi della guarnigione di Luluabourg insorgono contro i maltrattamenti, le corvée belliche e l'invio ai fronti esteri. La rivolta, guidata dal serg. Ngoie Mukalenga, viene repressa dalla Force Publique ma segna una frattura profonda nella lealtà coloniale.",
        };
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Léopoldville (Congo Libero · Hub Aereo-Portuale & Eco Brazzaville 1944)',
          adminTitle: 'Congo Belge Libre — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1944)',
          note: "1944 (WWII — Provincia di Léopoldville): mentre sull'altra riva del fiume de Gaulle presiede la Conferenza di Brazzaville (gennaio-febbraio 1944), Léopoldville e il porto di Matadi operano a pieno regime per il rifornimento degli Alleati in Europa e nel Mediterraneo.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Élisabethville (Congo Libero · Riapertura Shinkolobwe / Combined Trust 1944)',
          adminTitle: 'Congo Belge Libre — Province d’Élisabethville (Shinkolobwe · Segreto Atomico 1944)',
          note: "1944 (WWII — Provincia di Élisabethville): su intesa diretta USA–Regno Unito–Belgio (Combined Development Trust), l'esercito americano assiste alla riapertura dei pozzi allagati di Shinkolobwe nel Katanga per estrarre nuovo minerale d'uranio destinato al Progetto Manhattan, accanto al massimo sforzo rame-cobalto UMHK.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Stanleyville (Congo Libero · Fronte Logistico Cairo & Oro Kilo-Moto, 1944)',
          adminTitle: 'Congo Belge Libre — Province de Stanleyville (Ituri & Medio Oriente 1944)',
          note: "1944 (WWII — Provincia di Stanleyville): truppe sanitarie e logistiche della Force Publique reclutate nell'Alto Congo e nell'Uele operano a fianco degli Alleati in Medio Oriente, sostenute dalla produzione aurifera di Kilo-Moto nell'Ituri.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Costermansville (Congo Libero · Picco Stagno & Tungsteno Maniema 1944)',
          adminTitle: 'Congo Belge Libre — Province de Costermansville (Symétain Maniema · 1944)',
          note: "1944 (WWII — Provincia di Costermansville): massimo sfruttamento bellico dei giacimenti stanniferi e di wolframio del Maniema (Symétain, Cobelmin) e delle colture di piretro e chinino attorno al lago Kivu per le truppe alleate.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Coquilhatville (Congo Libero · Requisizioni Belliche Gomma & Palma 1944)',
          adminTitle: 'Congo Belge Libre — Province de Coquilhatville (Effort de Guerre 1944)',
          note: "1944 (WWII — Provincia di Coquilhatville): prosegue l'intensa mobilitazione rurale nella conca forestale di Tshuapa, Ubangi e Mongala (aumentati i giorni di corvée obbligatoria fino a 120 giorni l'anno) per la gomma selvatica e l'olio di palma.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Libero · Diamanti Industriali Bécéka 1944)',
          adminTitle: 'Congo Belge Libre — District de Kabinda / Bakwanga (Province de Lusambo · 1944)',
          note: "1944 (WWII — Bacino di Bakwanga): le miniere della Bécéka/Forminière a Bakwanga forniscono la quota decisiva dei diamanti industriali utilizzati dalle industrie belliche alleate durante l'offensiva del 1944.",
        };
    }
  }

  // --- STEPS 10–13: AGO 1942 – SET 1943 (Progetto Manhattan 1942, Perdita Malesia -> Quote Gomma/Stagno, Corpo Spedizione Medio Oriente) ---
  if (step >= 10) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Léopoldville (Congo Libero · Sforzo Bellico Totale & Convogli Matadi, 1942–1943)',
          adminTitle: 'Congo Belge Libre — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1942–1943)',
          note: "1942–1943 (WWII — Provincia di Léopoldville): con il blocco dell'Asia sud-orientale, Léopoldville e il porto di Matadi diventano arteria primaria dei materiali strategici alleati nell'Atlantico meridionale; truppe motorizzate della Force Publique transitano in Nigeria e poi in Egitto.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Coquilhatville (Congo Libero · Campagna Gomma Selvatica post-Malesia 1942)',
          adminTitle: 'Congo Belge Libre — Province de Coquilhatville (Requisizioni Gomma 1942–1943)',
          note: "1942–1943 (WWII — Provincia di Coquilhatville): dopo la caduta della Malesia e delle Indie Orientali Olandesi nel 1942, le foreste della Provincia di Coquilhatville (Tshuapa, Ubangi, Mongala) vengono mobilitate con quote coatte di gomma selvatica e olio di palma per gli Alleati.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Élisabethville (Congo Libero · Contratto Uranio Manhattan Set 1942 & UMHK)',
          adminTitle: 'Congo Belge Libre — Province d’Élisabethville (Uranio Shinkolobwe · 1942–1943)',
          note: "Settembre 1942 – 1943 (WWII — Provincia di Élisabethville): il 18 settembre 1942 il Col. Kenneth Nichols del Progetto Manhattan acquista da Edgar Sengier (UMHK) le 1.200 tonnellate di uranio di Shinkolobwe già trasferite segretamente da Matadi a New York, mentre il Katanga massimizza rame e cobalto.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Stanleyville (Congo Libero · Invio Reparti Medio Oriente & Oro Kilo-Moto, 1942–1943)',
          adminTitle: 'Congo Belge Libre — Province de Stanleyville (Force Publique & Ituri · 1942–1943)',
          note: "1942–1943 (WWII — Provincia di Stanleyville): dopo la vittoria d'Etiopia del 1941, i reparti della Force Publique vengono rischierati attraverso la Nigeria (1942) fino al Cairo/Medio Oriente (1943), mentre le miniere d'oro di Kilo-Moto sostengono le finanze belliche belghe a Londra.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Costermansville (Congo Libero · Emergenza Stagno Maniema post-1942)',
          adminTitle: 'Congo Belge Libre — Province de Costermansville (Kivu & Maniema · 1942–1943)',
          note: "1942–1943 (WWII — Provincia di Costermansville): perduti i bacini stanniferi della Malesia, le miniere della Symétain nel Maniema (Kindu, Kalima) diventano vitali fornitori di cassiterite e tungsteno per la produzione bellica anglo-americana.",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Lusambo — Kasaï Occidentale (Congo Libero · Sforzo Bellico BCK & Cotone, 1942–1943)',
          adminTitle: 'Congo Belge Libre — Province de Lusambo (Asse BCK · 1942–1943)',
          note: "1942–1943 (WWII — Provincia di Lusambo): pesanti requisizioni di cotone, prodotti alimentari e manodopera per le miniere lungo l'asse ferroviario BCK tra Port-Francqui (Ilebo), Luluabourg e il Katanga.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Libero · Monopolio Diamanti Alleato 1942–1943)',
          adminTitle: 'Congo Belge Libre — District de Kabinda / Bakwanga (Province de Lusambo · 1942–1943)',
          note: "1942–1943 (WWII — Bacino di Bakwanga nella Provincia di Lusambo): la produzione Bécéka/Forminière di Bakwanga copre oltre due terzi del fabbisogno alleato mondiale di diamanti industriali (boart) per lavorazioni aeronautiche e ottiche di precisione.",
        };
    }
  }

  // --- STEPS 8–9: APR – DIC 1941 (Campagna d'Etiopia Asosa-Gambela-Saïo Lug 1941 & Sciopero UMHK Dic 1941) ---
  if (step >= 8) {
    switch (pid) {
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: "Provincia di Stanleyville (Congo Libero · Vittoria Force Publique di Saïo, Lug 1941)",
          adminTitle: "Congo Belge Libre — Province de Stanleyville (Campagna d'Etiopia 1941)",
          note: "Aprile – Luglio 1941 (WWII — Provincia di Stanleyville): dalle retrovie dell'Alto Congo e dell'Ituri muove la colonna nord-orientale della Force Publique (Gen. Auguste Gilliaert) che ottiene le vittorie di Asosa, Gambela e Saïo in Etiopia occidentale (3 luglio 1941), catturando 9 generali e circa 15.000 uomini dell'AOI italiana.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Élisabethville (Congo Libero · Sciopero Minatori UMHK Dic 1941 & Rame Bellico)',
          adminTitle: 'Congo Belge Libre — Province d’Élisabethville (UMHK & Shinkolobwe · 1941)',
          note: "Dicembre 1941 (WWII — Provincia di Élisabethville): mentre l'Union Minière du Haut-Katanga (UMHK) rifornisce intensamente l'industria bellica britannica di rame e cobalto (e i barili d'uranio di Shinkolobwe giacciono già al sicuro a New York), uno sciopero salariale dei minatori africani a Jadotville ed Élisabethville viene duramente represso il 9 dicembre 1941.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Costermansville (Congo Libero · Retrovia Campagna AOI & Stagno, 1941)',
          adminTitle: 'Congo Belge Libre — Province de Costermansville (Kivu & Maniema · 1941)',
          note: "1941 (WWII — Provincia di Costermansville): mobilitazione di contingenti della Force Publique e corridoio logistico lungo i laghi Kivu e Tanganica a supporto delle operazioni alleate in Africa Orientale, accanto alle miniere stannifere del Maniema.",
        };
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Léopoldville (Congo Libero · Accordo Finanziario Anglo-Belga 1941 & Matadi)',
          adminTitle: 'Congo Belge Libre — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1941)',
          note: "1941 (WWII — Provincia di Léopoldville): l'accordo economico anglo-belga di Londra (gennaio 1941) integra il Congo nell'area della sterlina; Léopoldville coordina la mobilitazione della Force Publique e gli imbarchi strategici da Matadi verso Regno Unito e Stati Uniti.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Coquilhatville (Congo Libero · Sforzo Agricolo & Flotta Congo, 1941)',
          adminTitle: 'Congo Belge Libre — Province de Coquilhatville (1941)',
          note: "1941 (WWII — Provincia di Coquilhatville): integrazione fluviale della Tshuapa, Ubangi e Mongala nelle forniture alleate di olio di palma, copale e legno tropicale lungo l'asse Coquilhatville–Léopoldville.",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Lusambo — Kasaï Occidentale (Congo Libero · Corridoio BCK & Cotone, 1941)',
          adminTitle: 'Congo Belge Libre — Province de Lusambo (Settore Occidentale · 1941)',
          note: "1941 (WWII — Provincia di Lusambo): la ferrovia BCK smista le risorse del Katanga verso Port-Francqui (Ilebo) e Matadi mentre il Kasaï fornisce reclute alla Force Publique e quote cotoniere per gli Alleati.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Libero · Diamanti Industriali Bécéka, 1941)',
          adminTitle: 'Congo Belge Libre — District de Kabinda / Bakwanga (Province de Lusambo · 1941)',
          note: "1941 (WWII — Bacino di Bakwanga nella Provincia di Lusambo): accordo alleato sulla fornitura prioritaria dei diamanti industriali Bécéka/Forminière all'industria bellica britannica e nordamericana.",
        };
    }
  }

  // --- STEPS 6–7: GIU – OTT 1940 (Proclamazione Ryckmans 28 Mag 1940, Congo Belga Libero, Trasferimento Uranio a NY, Asse Brazzaville–Léopoldville) ---
  if (step >= 6) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Léopoldville (Congo Belga Libero 28 Mag 1940 · Ponte con Brazzaville)',
          adminTitle: 'Congo Belge Libre — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1940)',
          note: "28 Maggio – Ottobre 1940 (WWII — Congo Belga Libero): dopo la capitolazione militare in Europa, il Governatore Generale Pierre Ryckmans respinge ogni armistizio e proclama la continuazione della guerra a fianco della Gran Bretagna (decreto di Londra su Albert de Vleeschauwer del 18 giugno). Léopoldville e Matadi spediscono via nave verso New York le casse d'uranio UMHK e cooperano con la Francia Libera di Brazzaville sul fronte opposto del fiume.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Élisabethville (Congo Libero · Spedizione Segreta Uranio Shinkolobwe 1940)',
          adminTitle: 'Congo Belge Libre — Province d’Élisabethville (Edgar Sengier / UMHK · 1940)',
          note: "1940 (WWII — Provincia di Élisabethville): temendo una vittoria tedesca in Europa, l'amministratore delegato dell'UMHK Edgar Sengier dispone il trasferimento segreto verso New York (tramite ferrovia e porto di Matadi) di oltre mille tonnellate di minerale d'uranio estratto a Shinkolobwe nel Katanga, allineando il rame e il cobalto alla causa alleata.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Stanleyville (Congo Libero · Mobilitazione Force Publique vs AOI, 1940)',
          adminTitle: 'Congo Belge Libre — Province de Stanleyville (Fronte Sudan / Ituri · 1940)',
          note: "Giugno – Ottobre 1940 (WWII — Provincia di Stanleyville): immediata mobilitazione dei battaglioni della Force Publique lungo i confini dell'Ituri e dell'Uele con il Sudan anglo-egiziano, preparando il dispiegamento alleato contro l'Africa Orientale Italiana e proteggendo le miniere aurifere di Kilo-Moto.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Costermansville (Congo Libero · Presidio Orientale & Stagno Maniema 1940)',
          adminTitle: 'Congo Belge Libre — Province de Costermansville (Kivu & Maniema · 1940)',
          note: "1940 (WWII — Provincia di Costermansville): mobilitazione difensiva della Force Publique sui laghi orientali in raccordo con l'Uganda e il Tanganica britannici; produzione stannifera della Symétain nel Maniema pienamente reindirizzata verso i mercati alleati.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Coquilhatville (Congo Libero · Corridoio Fiume Congo & AEF Francia Libera 1940)',
          adminTitle: 'Congo Belge Libre — Province de Coquilhatville (1940)',
          note: "1940 (WWII — Provincia di Coquilhatville): la provincia fluviale di Coquilhatville si schiera senza esitazioni con la Belgio Libera a Londra e fiancheggia lungo l'Ubangi e il Medio Congo la Francia Libera appena proclamata nell'AEF (agosto 1940).",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Provincia di Lusambo — Kasaï Occidentale (Congo Libero · Asse Ferroviario BCK 1940)',
          adminTitle: 'Congo Belge Libre — Province de Lusambo (Settore Occidentale · 1940)',
          note: "1940 (WWII — Provincia di Lusambo): la ferrovia BCK assicura lo smistamento delle materie prime dal Katanga verso Port-Francqui e l'Atlantico in supporto allo sforzo bellico del governo belga in esilio a Londra.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: 'Alleati',
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Libero · Diamanti Bécéka 1940)',
          adminTitle: 'Congo Belge Libre — District de Kabinda / Bakwanga (Province de Lusambo · 1940)',
          note: "1940 (WWII — Bacino di Bakwanga nella Provincia di Lusambo): interrotti i contatti con Anversa occupata dalla Wehrmacht, la produzione diamantifera Bécéka di Bakwanga viene indirizzata verso Londra e New York per lo sforzo industriale alleato.",
        };
    }
  }

  // --- STEPS 3–5: MAR – SET 1939 (Vigilie Belliche in Europa, Neutralità Belga, Spedizioni Iniziali Uranio & Vigilanza AOI) ---
  if (step >= 3) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Léopoldville (Congo Belga · Mobilitazione di Neutralità 1939)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1939)',
          note: "1939 (Congo Belga — Provincia di Léopoldville): sotto il Governatore Generale Pierre Ryckmans, con lo scoppio della guerra in Europa (settembre 1939) il Belgio proclama la neutralità ma il porto di Matadi e la rete fluviale OTRACO predispongono piani di sicurezza e approvvigionamento coloniale autonomo.",
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Élisabethville (Congo Belga · Uranio Shinkolobwe & Copperbelt UMHK 1939)',
          adminTitle: "Congo Belge — Province d'Élisabethville (Riforma 1933–1947 · UMHK Kolwezi/Shinkolobwe 1939)",
          note: "1939 (Congo Belga — Provincia di Élisabethville): mentre a Parigi il gruppo Joliot-Curie negozia con l'UMHK di Edgar Sengier forniture di ossido d'uranio di Shinkolobwe e a Kolwezi avanza la meccanizzazione estrattiva del rame, il Katanga prepara la tutela dei propri impianti strategici nel quadro della neutralità belga.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Stanleyville (Congo Belga · Vigilanza Frontiera Sudan–AOI 1939)',
          adminTitle: 'Congo Belge — Province de Stanleyville (Riforma 1933–1947 · Kilo-Moto & Uele 1939)',
          note: "1939 (Congo Belga — Provincia di Stanleyville): rafforzamento prudenziale dei distaccamenti della Force Publique nell'Alto Congo e nell'Uele ai confini del Sudan, accanto alla piena attività delle miniere aurifere di Kilo-Moto nell'Ituri.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Costermansville (Congo Belga · Kivu-Maniema & Symétain 1939)',
          adminTitle: 'Congo Belge — Province de Costermansville (Riforma 1933–1947 · 1939)',
          note: "1939 (Congo Belga — Provincia di Costermansville): l'aumento del riarmo europeo fa crescere la domanda internazionale di cassiterite (stagno) estratta dalla Symétain nel Maniema e consolida le piantagioni europee del CNKi attorno a Costermansville.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Coquilhatville (Congo Belga · Economia Forestale & OTRACO 1939)',
          adminTitle: 'Congo Belge — Province de Coquilhatville (Riforma 1933–1947 · 1939)',
          note: "1939 (Congo Belga — Provincia di Coquilhatville): sotto la neutralità belga del settembre 1939 prosegue regolarmente il traffico fluviale su Coquilhatville e i grandi corsi d'acqua Tshuapa e Ubangi (olio di palma, copale e legname).",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Lusambo — Kasaï Occidentale (Congo Belga · Asse BCK 1939)',
          adminTitle: 'Congo Belge — Province de Lusambo (Riforma 1933–1947 · Capoluogo Lusambo 1939)',
          note: "1939 (Congo Belga — Provincia di Lusambo): la rete ferroviaria BCK da Luluabourg a Port-Francqui e i distretti agricoli del Sankuru assicurano il collegamento tra il Katanga minerario e i porti del Basso Congo.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Belga · Bécéka 1939)',
          adminTitle: 'Congo Belge — District de Kabinda / Bakwanga (Province de Lusambo · 1939)',
          note: "1939 (Congo Belga — Provincia di Lusambo): i giacimenti della Società Mineraria del Bécéka (Forminière) a Bakwanga consolidano la propria quota mondiale nei diamanti industriali alla vigilia del conflitto mondiale.",
        };
    }
  }

  // --- STEPS 1–2: MAR – OTT 1938 (OTRACO, Avvio Kolwezi 1937-38, Consolidamento Pierre Ryckmans) ---
  if (step >= 1) {
    switch (pid) {
      case 'CD_LEOPOLDVILLE':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Léopoldville (Congo Belga · Espansione OTRACO 1938)',
          adminTitle: 'Congo Belge — Province de Léopoldville (Gov. Gen. Pierre Ryckmans · 1938)',
          note: '1938 (Congo Belga — Provincia di Léopoldville): consolidamento dell\'ente pubblico OTRACO (Office d\'Exploitation des Transports Coloniaux) sulla ferrovia Matadi–Léopoldville e sul bacino fluviale; espansione delle Huileries du Congo Belge nel Kwilu sotto il Governatore Generale Pierre Ryckmans.',
        };
      case 'CD_KATANGA':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Élisabethville (Congo Belga · Sviluppo Bacino di Kolwezi 1937–1938)',
          adminTitle: "Congo Belge — Province d'Élisabethville (UMHK Élisabethville–Jadotville–Kolwezi · 1938)",
          note: "1938 (Congo Belga — Provincia di Élisabethville): l'Union Minière du Haut-Katanga (UMHK) apre i grandi giacimenti di rame e cobalto di Kolwezi (1937–1938), rilanciando la produzione katanghese dopo la Grande Depressione lungo le ferrovie BCK e CFL.",
        };
      case 'CD_EQUATEUR':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Coquilhatville (Congo Belga · Piantagioni & Copale 1938)',
          adminTitle: 'Congo Belge — Province de Coquilhatville (Riforma 1933–1947 · 1938)',
          note: "1938 (Congo Belga — Provincia di Coquilhatville): espansione delle coltivazioni obbligatorie e delle concessioni di palma da olio (HCB) e copale attorno a Coquilhatville, Bumba e Boende.",
        };
      case 'CD_ORIENTALE':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Stanleyville (Congo Belga · INÉAC Yangambi & Kilo-Moto 1938)',
          adminTitle: 'Congo Belge — Province de Stanleyville (Riforma 1933–1947 · 1938)',
          note: "1938 (Congo Belga — Provincia di Stanleyville): il centro sperimentale agronomico INÉAC di Yangambi (presso Stanleyville) e la ferrovia Vicicongo dell'Uele affiancano la ripresa delle miniere d'oro di Kilo-Moto nell'Ituri.",
        };
      case 'CD_KIVU':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Costermansville (Congo Belga · Stagno Maniema & CNKi 1938)',
          adminTitle: 'Congo Belge — Province de Costermansville (Riforma 1933–1947 · 1938)',
          note: "1938 (Congo Belga — Provincia di Costermansville): rapida crescita di Costermansville sul lago Kivu quale polo turistico e agricolo coloniale del CNKi, mentre la Symétain amplia la rete stradale e mineraria a Kalima e Kindu nel Maniema.",
        };
      case 'CD_KASAI_WEST':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Provincia di Lusambo — Kasaï Occidentale (Congo Belga · Cotone & BCK 1938)',
          adminTitle: 'Congo Belge — Province de Lusambo (Riforma 1933–1947 · Capoluogo Lusambo 1938)',
          note: "1938 (Congo Belga — Provincia di Lusambo): diffusione delle colture cotoniere obbligatorie nel Sankuru e nel Lomami e crescita commerciale di Luluabourg lungo il corridoio ferroviario BCK diretto verso Port-Francqui.",
        };
      case 'CD_SUD_KASAI':
        return {
          owner: 'BEL',
          faction: belFaction,
          name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Belga · Diamanti Bécéka 1938)',
          adminTitle: 'Congo Belge — District de Kabinda / Bakwanga (Province de Lusambo · 1938)',
          note: "1938 (Congo Belga — Provincia di Lusambo): espansione degli impianti di lavaggio diamantifero Bécéka lungo il fiume Bushimayi a Bakwanga, affermatosi come primo bacino mondiale per il boart industriale.",
        };
    }
  }

  // --- STEP 0: GEN 1936 (Periodo Interbellico · Nomi Ufficiali Riforma Tilkens 1933–1947 · BEL Neutrale) ---
  switch (pid) {
    case 'CD_LEOPOLDVILLE':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Provincia di Léopoldville (Congo Belga)',
        adminTitle: 'Congo Belge — Province de Léopoldville (Riforma Amministrativa 1933)',
        note: '1936 (Congo Belga — Provincia di Léopoldville): istituita con la riforma Tilkens del 1° ottobre 1933, riunisce la capitale federale Léopoldville, i porti marittimi e fluviali di Boma e Matadi lungo la ferrovia CFMK (scartamento normale dal 1932) e i distretti agricoli del Kwango, Kwilu e Lago Léopold II.',
      };
    case 'CD_EQUATEUR':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Provincia di Coquilhatville (Congo Belga)',
        adminTitle: 'Congo Belge — Province de Coquilhatville (Riforma 1933–1947)',
        note: "1936 (Congo Belga — Provincia di Coquilhatville): dal 1° ottobre 1933 al maggio 1947 l'antica provincia dell'Équateur porta il nome del proprio capoluogo Coquilhatville (confluenza Congo–Ruki), centro amministrativo della conca forestale e delle piantagioni dell'Ubangi, della Mongala e della Tshuapa.",
      };
    case 'CD_ORIENTALE':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Provincia di Stanleyville (Congo Belga)',
        adminTitle: 'Congo Belge — Province de Stanleyville (Riforma 1933–1947)',
        note: "1936 (Congo Belga — Provincia di Stanleyville): dal 1933 al 1947 la futura Provincia Orientale è denominata ufficialmente Provincia di Stanleyville, imperniata sullo snodo fluviale delle Boyoma/Stanley Falls, sulla ferrovia Vicicongo dell'Uele e sulle miniere d'oro di Kilo-Moto nell'Ituri.",
      };
    case 'CD_KIVU':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Provincia di Costermansville (Congo Belga)',
        adminTitle: 'Congo Belge — Province de Costermansville (Riforma 1933–1947 · Kivu-Maniema)',
        note: "1936 (Congo Belga — Provincia di Costermansville): creata il 1° ottobre 1933 unendo gli altopiani del Kivu al distretto minerario del Maniema con capoluogo a Costermansville, sede del Comité National du Kivu (CNKi) e della compagnia stannifera Symétain.",
      };
    case 'CD_KATANGA':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Provincia di Élisabethville (Congo Belga)',
        adminTitle: "Congo Belge — Province d'Élisabethville (Riforma 1933–1947 · Copperbelt UMHK)",
        note: "1936 (Congo Belga — Provincia di Élisabethville): dal 1933 al maggio 1947 il Katanga porta ufficialmente il nome del capoluogo Élisabethville; ospita il distretto minerario dell'Union Minière du Haut-Katanga (Élisabethville, Jadotville, Kipushi, Shinkolobwe), il Tanganica di Albertville e la rete ferroviaria BCK.",
      };
    case 'CD_KASAI_WEST':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Provincia di Lusambo — Kasaï Occidentale & Sankuru (Congo Belga)',
        adminTitle: 'Congo Belge — Province de Lusambo (Riforma 1933–1947 · Asse BCK–Sankuru)',
        note: '1936 (Congo Belga — Provincia di Lusambo): dal 1° ottobre 1933 al maggio 1947 la provincia del Kasaï porta il nome del capoluogo fluviale di Lusambo sul Sankuru, collegato al corridoio ferroviario Port-Francqui (Ilebo)–Luluabourg–Bukama.',
      };
    case 'CD_SUD_KASAI':
      return {
        owner: 'BEL',
        faction: belFaction,
        name: 'Bacino di Bakwanga — Provincia di Lusambo (Congo Belga)',
        adminTitle: 'Congo Belge — District de Kabinda / Bakwanga (Province de Lusambo, 1933–1947)',
        note: '1936 (Congo Belga — Provincia di Lusambo): settore sud-orientale del Kasaï compreso tra il fiume Lubilash/Bushimayi e i territori Luba meridionali di Bakwanga, Mwene-Ditu e Ngandajika, fulcro della concessione diamantifera Forminière/Bécéka sotto sovranità unitaria belga.',
      };
  }
}
