/**
 * Divisioni Administrative Level 1 (ADM1) dell'Etiopia — Evoluzione Storica & Geopolitica Integrale (Steps 0–22: 1936–1948)
 *
 * Basato sul dataset geometrico et.json (12 entità ADM1: ETAA, ETAF, ETAM, ETBE, ETDD, ETGA,
 * ETHA, ETOR, ETSI, ETSN, ETSO, ETTI) allineato in topologia watertight sul perimetro 1938.
 *
 * Fasi storiche coperte con precisione anti-anacronismo:
 * - Step 0 (GEN 1936): Impero d'Etiopia (ETH · Neutrale) con fronti attivi della Guerra d'Etiopia (Tigrè, Ogaden, Ganale Doria)
 * - Steps 1–2 (MAR–OTT 1938): Africa Orientale Italiana (ITA · Asse) — Governatorati AOI (Addis Abeba prima del cambio in Scioa Nov 1938)
 * - Steps 3–5 (MAR–SET 1939): AOI — Scioa (RDL 11 Nov 1938), Amara, Harar, Galla e Sidama, Eritrea (Tigrè), Somalia (Ogaden)
 * - Steps 6–7 (GIU–OTT 1940): Entrata in guerra 10 Giu 1940, isolamento strategico AOI, conquista Somaliland & Mission 101 nel Gojjam
 * - Step 8 (APR 1941): Frattura militare storica al 30 aprile 1941 — Est/Centro liberati (ETH · Alleati: Addis Abeba 6 Apr, Harar, Dire Dawa,
 *                      Ogaden, Asosa, Gambela, Tigrè con assedio sull'Amba Alagi) vs 3 ridotti AOI ancora italiani (ITA · Asse:
 *                      Amhara/Gondar del Gen. Nasi fino al 27 Nov 1941, Galla e Sidama/Gimma del Gen. Gazzera fino al 21 Giu 1941, Sidamo fino a Mag 1941)
 * - Step 9 (DIC 1941): Resa di Gondar (27 Nov 1941) -> 100% territorio etiopico restaurato (ETH · Alleati)
 * - Steps 10–14 (AGO 1942 – GIU 1944): Primo Accordo Anglo-Etiopico (31 Gen 1942), riforma Teklay Gizat, Rivolta Woyane in Tigrè (1943), BMA in Ogaden/Ferrovia
 * - Steps 15–18 (DIC 1944 – SET 1945): Secondo Accordo Anglo-Etiopico (19 Dic 1944, ripristino ferrovia Dire Dawa–Addis), Carta ONU 1945
 * - Steps 19–21 (SET 1947 – GIU 1948): Trattato di Pace di Parigi (15 Set 1947), rivendicazioni eritree all'ONU, Ogaden ancora sotto BMA
 * - Step 22 (DIC 1948): Restituzione amministrativa dell'Ogaden britannico all'Etiopia (Sett 1948) e dibattito ONU sulle ex colonie italiane
 */

import { ResolvedTerritory } from '../types';
import { makeResult } from './georesolver';

export interface EthiopiaProvinceInfo {
  id: string;
  sourceName: string;
  labelIt: string;
  modernName: string;
  step0Owner?: 'ETH' | 'ITA' | 'AUSSA';
  step0Fac?: 'Neutrale' | 'Asse';
  step0Title?: string;
  step0Admin?: string;
  step0Note: string;
  step1_2Gov: string;
  step3_5Gov: string;
  step6_7War: string;
  step8Status: {
    owner: 'ETH' | 'ITA';
    fac: 'Alleati' | 'Asse';
    title: string;
    note: string;
  };
  step9_13Note: string;
  step14_18Note: string;
  step19_21Note: string;
  step22Note: string;
  step31_38Note?: string;
  step39Note?: string;
  step40_49Note?: string;
  step50Note?: string;
  step51Note?: string;
  step52Note?: string;
  step53Note?: string;
}

export const ETHIOPIA_PROVINCES_META: Record<string, EthiopiaProvinceInfo> = {
  ETAA: {
    id: 'ETAA',
    sourceName: 'Addis Ababa',
    labelIt: 'Addis Abeba',
    modernName: 'City Administration of Addis Ababa',
    step0Note:
      "Addis Abeba · Capitale dell'Impero d'Etiopia (Ye’Ityōṗṗyā Nigūsa Negest Mengist): l'Imperatore Hailé Selassié I dirige la mobilitazione della Guardia Imperiale (Kebur Zabagna) e delle armate imperiali lungo l'asse di Dessiè contro l'avanzata italiana.",
    step1_2Gov:
      "Governatorato di Addis Abeba (AOI · Viceré Amedeo di Savoia Duca d'Aosta) · Dopo la feroce repressione grazianea seguita all'attentato del febbraio 1937 (Yekatit 12), dal dicembre 1937 il Duca d'Aosta insediato a Palazzo Guenete Leul avvia l'urbanistica imperiale e attenua la pressione militare.",
    step3_5Gov:
      "Governatorato dello Scioa (Addis Abeba · R.D.L. 11 novembre 1938, n. 1857) · Capitale vicereale dell'AOI ampliata nello Scioa centrale; nodo della nuova Autocamionale Asmara–Addis Abeba ('Strada della Vittoria') e capolinea della ferrovia per Gibuti.",
    step6_7War:
      "Addis Abeba (Quartier Generale Superiore dell'AOI) · Dall'entrata in guerra dell'Italia (10 giugno 1940), il blocco britannico di Suez e del Mar Rosso isola la capitale vicereale da Roma; il Duca d'Aosta raziona carburante e munizioni predisponendo la difesa perimetrale dell'Impero.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Addis Abeba (Liberazione 6 Aprile 1941)",
      note: "6 aprile 1941: l'11ª Divisione Africana britannica (Gen. Alan Cunningham) entra ad Addis Abeba abbandonata da Amedeo d'Aosta senza combattimenti per risparmiare la città; preparativi immediati per l'ingresso solenne del Negus Hailé Selassié I (5 maggio 1941).",
    },
    step9_13Note:
      "Addis Abeba · Sotto i termini del Primo Accordo Anglo-Etiopico (31 gennaio 1942), il governo imperiale di Hailé Selassié I riafferma l'amministrazione civile, avvia la riorganizzazione centralizzata dei ministeri e firma la Dichiarazione delle Nazioni Unite (ottobre 1942).",
    step14_18Note:
      "Addis Abeba · Con il Secondo Accordo Anglo-Etiopico (19 dicembre 1944) cessa la giurisdizione militare britannica sulla fascia ferroviaria della capitale; nel 1945 l'Etiopia partecipa come membro fondatore alla Conferenza di San Francisco (Carta ONU).",
    step19_21Note:
      "Addis Abeba · Capitale sovrana pienamente riconosciuta dal Trattato di Pace di Parigi (15 settembre 1947, che impegna inoltre l'Italia alla restituzione del monumento del Leone di Giuda ai sensi dell'Art. 37); hub centrale della neonata Ethiopian Airlines.",
    step22Note:
      "Addis Abeba (31 dicembre 1948) · Il governo imperiale del Primo Ministro Makonnen Endelkachew gestisce la reintegrazione civile dell'Ogaden (settembre 1948) e coordina la strategia diplomatica alla Prima Commissione ONU per l'unione dell'Eritrea.",
  },
  ETAF: {
    id: 'ETAF',
    sourceName: 'Afar (Dancalia & Alto Auasc)',
    labelIt: 'Afar (Dancalia Settentrionale & Alto Auasc)',
    modernName: 'Afar Regional State (Kilbet, Fantena, Gabi & Hari Rasu)',
    step0Note:
      "Dancalia Settentrionale e Alto Auasc (Dallol, Berahle, Chifra, Gewane & Awash) · Fascia arida tra le pendici del Tigrè/Scioa e il vicino Sultanato tributario dell'Aussa: le carovaniere del sale di Dallol e il corridoio ferroviario dell'Auasc restano sotto l'Impero d'Etiopia mentre la Colonna Dancala italiana muove da Beilul/Assab (19 gennaio 1936).",
    step1_2Gov:
      "Governo dell'Eritrea & Harar (AOI · Dancalia Settentrionale e Alto Auasc) · Incorporate nell'AOI dal 1° giugno 1936 insieme al soppresso Sultanato dell'Aussa, le piste dancale vengono collegate alle basi militari di Assab e al corridoio ferroviario di Awash.",
    step3_5Gov:
      "AOI (Dancalia Settentrionale & Valle dell'Auasc) · Completata nel 1939 l'arteria Assab–Sardò–Combolcia, le autorità coloniali sorvegliano il margine orientale del Tigrè, l'Uollo e la ferrovia Franco-Etiopica verso Gibuti.",
    step6_7War:
      "Settore Dancalia–Alto Auasc (AOI in Guerra) · Dal giugno 1940 presidi coloniali e bande irregolari controllano i confini verso Gibuti (Vichy) e le piste dancale di rifornimento.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Dancalia & Corridoio Auasc (Aprile 1941)",
      note: "Aprile 1941: con la caduta di Addis Abeba e di Dessiè (26 aprile, Battaglia di Combolcia), il corridoio dell'Auasc e le piste dancale interne tornano all'Etiopia isolando il porto italiano di Assab fino all'Operazione Chronometer (giugno 1941).",
    },
    step9_13Note:
      "Dancalia Settentrionale e Alto Auasc (Impero d'Etiopia) · Ripristinata l'autorità imperiale su Tigrè orientale, Uollo e valle dell'Auasc, mentre nell'adiacente Aussa una spedizione del 1943 depone Mahammad Yayyo.",
    step14_18Note:
      "Afar / Dancalia e Alto Auasc · Le vie di transito verso Assab tornano al centro dei piani etiopici per uno sbocco al Mar Rosso (Consiglio dei Ministri degli Esteri di Londra, sett 1945).",
    step19_21Note:
      "Afar / Dancalia (1947–giugno 1948) · Fascia di collegamento strategico tra l'altopiano abissino e il porto eritreo di Assab (tuttora sotto BMA britannica).",
    step22Note:
      "Afar / Dancalia e Alto Auasc (31 dicembre 1948) · Settore nord-orientale e meridionale dell'Afar diviso amministrativamente tra le province imperiali di Tigrè, Uollo, Scioa e Hararghe.",
  },
  ETAM: {
    id: 'ETAM',
    sourceName: 'Amara',
    labelIt: 'Amhara (Gondar, Goggiam & Uollo)',
    modernName: 'Amhara Regional State',
    step0Note:
      "Altopiani Amhara (Begemder, Goggiam e Uollo) · Retrovia principale dell'esercito imperiale nel gennaio 1936: le colonne di Ras Imru (dal Goggiam verso lo Scirè) e di Ras Mulugeta (da Dessiè verso il Tigrè) risalgono verso la linea settentrionale di Mai Ceu.",
    step1_2Gov:
      "Governatorato dell'Amara (AOI · Capoluogo Gondar) · Nonostante l'espansione amministrativa attorno al Lago Tana e a Dessiè, il Goggiam e il Begemder divampano per la tenace guerriglia degli Arbegnoch guidati da Belay Zeleke, Mangascià Giambierè e Hailu Kebede.",
    step3_5Gov:
      "Governatorato dell'Amara (AOI · Gondar, Lago Tana, Uollo) · Nel 1939 il Governatore Ottorino Mezzetti e poi Luigi Frusci rafforzano i presidi sul Lago Tana e lungo la strada imperiale Gondar–Debre Tabor–Dessiè per contenere le rivolte patriottiche del Goggiam.",
    step6_7War:
      "Governatorato dell'Amara (AOI · Fronte Sudanese e Mission 101) · Nel luglio 1940 reparti italiani muovono dal fronte Amara-Eritreo su Gallabat e Kassala nel Sudan; ma dall'agosto 1940 la 'Mission 101' britannica del Col. Daniel Sandford si infiltra nel Goggiam per armare gli Arbegnoch di Belay Zeleke.",
    step8Status: {
      owner: 'ITA',
      fac: 'Asse',
      title: "AOI — Ridotto Settentrionale di Gondar (Gen. Guglielmo Nasi)",
      note: "30 aprile 1941: mentre la Gideon Force di Wingate e Belay Zeleke hanno liberato Debre Markos nel Goggiam (4 aprile) e i sudafricani hanno preso Dessiè (26 aprile), il Gen. Guglielmo Nasi concentra oltre 30.000 uomini nel bastione fortificato di Gondar, Passo Uolchefit, Debre Tabor e Culquaber (ultima roccaforte italiana che resisterà fino al 27 novembre 1941).",
    },
    step9_13Note:
      "Altopiani Amhara (Impero d'Etiopia) · Dopo la caduta eroica di Gondar (27 novembre 1941), ultima bandiera dell'AOI, le province di Begemder, Goggiam e Uollo rientrano pienamente nello Stato etiopico; nel 1942–1943 emergono tensioni tra il centralismo imperiale e capi patrioti autonomi come Belay Zeleke nel Goggiam.",
    step14_18Note:
      "Amhara (Begemder, Goggiam, Uollo) · Consolidata l'amministrazione imperiale dei Teklay Gizat con governatori fedeli ad Hailé Selassié I (arresto ed esecuzione di Belay Zeleke nel 1944–gennaio 1945) e ripristino delle comunicazioni stradali tra Gondar, Lago Tana e Addis Abeba.",
    step19_21Note:
      "Amhara (1947–giugno 1948) · Dopo il Trattato di Pace di Parigi (settembre 1947), Gondar e il Lago Tana divengono scali civili strategici dell'Etiopia nord-occidentale (collegamenti Ethiopian Airlines) a ridosso della frontiera con il Sudan Anglo-Egiziano.",
    step22Note:
      "Amhara (31 dicembre 1948) · Le province di Begemder-Semien, Goggiam e Uollo fungono da retrovia agricola, amministrativa e commerciale verso la frontiera settentrionale dell'Eritrea e il bacino del Nilo Azzurro.",
  },
  ETBE: {
    id: 'ETBE',
    sourceName: 'Benishangul Gumz',
    labelIt: 'Benishangul-Gumuz (Beni Sciangul / Metekel)',
    modernName: 'Benishangul-Gumuz Regional State',
    step0Note:
      "Beni Sciangul e Metekel (Frontiera del Nilo Azzurro) · Sotto il governo locale dello sceicco Khojali al-Hasan e di Ras Hailu, questa fascia aurifera e fluviale lungo l'Abbay presidia il confine occidentale con il Sudan Anglo-Egiziano.",
    step1_2Gov:
      "AOI — Ripartizione Occidentale tra Governatorato dell'Amara (Metekel) e Governatorato dei Galla e Sidama (Asosa) · Presidi confinari di frontiera lungo la valle del Dabus e del Nilo Azzurro in vista di possibili tracciati stradali verso il Sudan.",
    step3_5Gov:
      "AOI — Settore Confinario del Beni Sciangul (Asosa / Metekel) · L'amministrazione italiana sorveglia i confini sudanesi di Kurmuk e Roseires contrastando infiltrazioni di armi e staffette etiopiche provenienti dal Sudan britannico.",
    step6_7War:
      "Fronte Occidentale AOI (Beni Sciangul) · Nel luglio 1940 colonne leggere italo-coloniali conducono puntate offensive oltre il confine sudanese occupando temporaneamente gli avamposti di Kurmuk e Ghezzan; a fine 1940 la colonna 'Gideon Force' prepara la controffensiva lungo la pista di Um Idla.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Asosa & Beni Sciangul (Liberazione Marzo 1941)",
      note: "L'11 marzo 1941 reparti belgi della Force Publique provenienti dal Congo e truppe sudanesi espugnano la piazzaforte di Asosa, mentre la Gideon Force attraversa l'altopiano occidentale verso il Goggiam.",
    },
    step9_13Note:
      "Beni Sciangul e Metekel · Reintegrati nei Teklay Gizat occidentali dell'Impero d'Etiopia (Wollega e Begemder-Gojjam) a guardia della frontiera con la provincia sudanese del Nilo Azzurro.",
    step14_18Note:
      "Beni Sciangul · Fascia periferica pacifica integrata negli scambi fluviali con il Sudan britannico attraverso la dogana di Asosa e Kurmuk.",
    step19_21Note:
      "Beni Sciangul (1947–giugno 1948) · Frontiera occidentale etiopica stabilizzata tra l'altopiano del Wollega e il Sudan Anglo-Egiziano lungo l'estensione del Nilo Azzurro.",
    step22Note:
      "Beni Sciangul (31 dicembre 1948) · Amministrazione provinciale imperiale stabile sulle valli dell'Abbay e del Dabus senza contenziosi di confine.",
  },
  ETDD: {
    id: 'ETDD',
    sourceName: 'Dire Dawa',
    labelIt: 'Dire Daua',
    modernName: 'City Administration of Dire Dawa',
    step0Note:
      "Dire Daua (Snodo della Ferrovia Franco-Etiopica) · Principale polo ferroviario e doganale imperiale tra Addis Abeba e il porto franco-gibutino di Gibuti sul Mar Rosso; centro vitale di smistamento per armi e materiali dell'Impero.",
    step1_2Gov:
      "Governatorato di Harar (AOI · Distretto Ferroviario di Dire Daua) · Nodo ferroviario e industriale di rilevanza primaria dell'AOI, sede di officine ferroviarie e scali logistici militari italiani.",
    step3_5Gov:
      "Governatorato di Harar (AOI · Centro Logistico di Dire Daua) · Rafforzamento della linea ferroviaria Gibuti–Dire Daua–Addis Abeba e apertura dei raccordi camionabili diretti con Harar, Giggiga e Berbera.",
    step6_7War:
      "Piazzaforte Logistica di Dire Daua (AOI) · Dall'estate 1940 Dire Daua e l'attigua Harar fungono da base logistica avanzata della colonna del Gen. Guglielmo Nasi per l'invasione della Somalia Britannica (agosto 1940); subisce incursioni aeree della RAF da Aden.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Dire Daua (Liberazione 29 Marzo 1941)",
      note: "29 marzo 1941: le forze alleate del Gen. Alan Cunningham, risalite dall'Ogaden dopo la conquista di Harar, occupano Dire Daua tagliando la ferrovia per Gibuti (rimasta sotto amministrazione di Vichy) prima della marcia finale su Addis Abeba.",
    },
    step9_13Note:
      "Dire Daua (Regime Ferroviario Anglo-Etiopico 1942–1943) · Sotto il Primo Accordo Anglo-Etiopico (31 gennaio 1942), la ferrovia franco-etiopica passante per Dire Daua è soggetta a controllo militare strategico britannico dopo il ralliement di Gibuti alla Francia Libera (dicembre 1942).",
    step14_18Note:
      "Dire Daua · Con il Secondo Accordo Anglo-Etiopico del 19 dicembre 1944, la Gran Bretagna restituisce al governo di Addis Abeba il controllo pieno dell'intero corridoio ferroviario attraverso Dire Daua.",
    step19_21Note:
      "Dire Daua (1947–giugno 1948) · Principale centro ferroviario, manifatturiero (tessili e cementifici) ed aeroportuale dell'Etiopia orientale, servito dai voli commerciali verso Aden e Gibuti.",
    step22Note:
      "Dire Daua (31 dicembre 1948) · Polo commerciale di primaria importanza dell'Impero d'Etiopia collegato al porto franco di Gibuti e alla neorintegrata amministrazione etiopica dell'Ogaden.",
  },
  ETGA: {
    id: 'ETGA',
    sourceName: 'Gambela',
    labelIt: 'Gambela (Bacino del Baro)',
    modernName: "Gambela Peoples' Regional State",
    step0Note:
      "Gambela (Bacino del Baro) · Territorio fluviale sud-occidentale sul confine del Sudan Anglo-Egiziano, sede dell'enclave commerciale concessa in locazione alla Gran Bretagna (trattato del 1902) per la navigazione stagionale sul Baro–Sobat verso il Nilo Bianco.",
    step1_2Gov:
      "Governatorato dei Galla e Sidama (AOI · Residenza di Gambela) · L'amministrazione italiana assume il controllo politico dell'entroterra lasciando sussistere, in virtù di accordi diplomatici provvisori fino al 1940, l'enclave commerciale doganale britannica sul fiume Baro.",
    step3_5Gov:
      "Governatorato dei Galla e Sidama (AOI · Territorio del Baro) · Sorveglianza italiana sul corridoio fluviale verso Malakal e sull'attivismo dei commercianti britannici dell'enclave fino al deterioramento dei rapporti europei del 1939.",
    step6_7War:
      "Gambela (AOI · Sequestro dell'Enclave Britannica, Giugno 1940) · Allo scoppio della guerra nel giugno 1940 le truppe coloniali italiane espugnano e chiudono l'enclave commerciale britannica di Gambela, bloccando la rotta fluviale del Baro verso il Sudan.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Gambela (Liberazione 22 Marzo 1941)",
      note: "22 marzo 1941: colonne miste britanniche dei King's African Rifles e battaglioni della Force Publique belga provenienti dall'Alto Nilo riconquistano Gambela, lanciando l'avanzata sull'altopiano verso Saio/Dembidollo (dove resisterà fino a luglio l'ultima colonna del Gen. Gazzera).",
    },
    step9_13Note:
      "Gambela (Impero d'Etiopia · Ripristino Enclave Commerciale 1942) · Il Primo Accordo Anglo-Etiopico riattiva la stazione fluviale commerciale britannica sul Baro mentre il territorio rientra sotto la provincia imperiale dell'Ilubabor.",
    step14_18Note:
      "Gambela · Nel 1944–1945 prosegue l'esportazione fluviale stagionale di caffè dell'Etiopia sud-occidentale lungo il Baro–Sobat verso il Sudan, pur con crescente controllo sovrano etiopico.",
    step19_21Note:
      "Gambela (1947–giugno 1948) · Bassopiano periferico della provincia dell'Ilubabor sull'alto Sobat; stazione di transito verso il Sudan meridionale.",
    step22Note:
      "Gambela (31 dicembre 1948) · Regione stabile dell'Impero d'Etiopia sud-occidentale alla frontiera con le province dell'Alto Nilo nel Sudan Anglo-Egiziano.",
  },
  ETHA: {
    id: 'ETHA',
    sourceName: 'Harari',
    labelIt: 'Harar',
    modernName: "Harari People's Regional State",
    step0Note:
      "Harar (Capoluogo dell'Hararghe) · Baluardo orientale dell'Impero d'Etiopia: dalla città fortificata il Degiac Nasibù Emmanual e il consigliere ottomano Wehib Pasha coordinano la difesa dello sbarramento fortificato contro l'offensiva di Graziani dall'Ogaden.",
    step1_2Gov:
      "Governatorato di Harar (AOI · Gov. Gen. Guglielmo Nasi) · Capitale dell'omonimo Governatorato orientale; sotto la guida di Guglielmo Nasi (1936–1939) si attua un indirizzo amministrativo di equilibrio verso le élite musulmane e oromo dell'Hararghe.",
    step3_5Gov:
      "Governatorato di Harar (AOI · Amministrazione Enrico Cerulli) · Centro strategico di collegamento fra l'altopiano etiopico, Dire Daua, Giggiga e il confine della Somalia Britannica.",
    step6_7War:
      "Harar (Base d'Offensiva verso Berbera, Estate–Autunno 1940) · Nell'agosto 1940 dal comando di Harar scatta l'offensiva del Gen. Guglielmo Nasi che travolge il Passo di Tug Argan e conquista l'intera Somalia Britannica (Berbera occupata il 19 agosto).",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Harar (Liberazione 26 Marzo 1941)",
      note: "26 marzo 1941: dopo lo sfondamento dell'Ogaden e del passo di Marda, le truppe sudafricane e nigeriane della East Africa Force di Alan Cunningham entrano ad Harar dichiarata città aperta, proseguendo su Dire Dawa e Addis Abeba.",
    },
    step9_13Note:
      "Harar (Impero d'Etiopia · Provincia dell'Hararghe) · Ristabilita l'autorità imperiale sul tradizionale feudo familiare dello Scioa-Harar sotto governatori di nomina imperiale (Duca di Harar principe Makonnen), mentre il settore ferroviario e l'Ogaden restano temporaneamente vigilati dalla BMA.",
    step14_18Note:
      "Harar · Nel 1944–1945 il Secondo Accordo Anglo-Etiopico riafferma la piena sovranità amministrativa sulla città e sui distretti dell'Hararghe centrale, sede della storica scuola militare etiopica.",
    step19_21Note:
      "Harar (1947–giugno 1948) · Centro nevralgico amministrativo ed economico dell'Hararghe imperiale, proiettato sul ritiro britannico dall'adiacente Ogaden.",
    step22Note:
      "Harar (31 dicembre 1948) · Capoluogo dell'estesa provincia imperiale dell'Hararghe, nuovamente ricollegata in modo diretto ai distretti dell'Ogaden restituiti dal Regno Unito nel settembre 1948.",
  },
  ETOR: {
    id: 'ETOR',
    sourceName: 'Oromia',
    labelIt: 'Oromia (Scioa, Arsi, Bale, Uollega & Hararghe)',
    modernName: 'Oromia Regional State',
    step0Note:
      "Altopiani Centro-Meridionali e Occidentali (Scioa, Arsi, Bale, Uollega, Borana) · Nel gennaio 1936 Ras Desta Damtew combatte sul fronte meridionale del Ganale Doria e a Neghelli nel Borana (raggiunta dalle colonne motorizzate di Graziani il 20 gennaio), mentre l'Uollega occidentale organizza l'amministrazione autonoma della Confederazione Oromo Occidentale.",
    step1_2Gov:
      "AOI — Territori divisi tra Governatorato dei Galla e Sidama (Uollega, Ilubabor), Harar (Arsi, Hararghe), Scioa/Addis Abeba e Amara · Nel giugno 1936 i capi dell'Uollega tentano brevemente la proposta di mandato britannico prima dell'occupazione italiana di Lekemti.",
    step3_5Gov:
      "AOI — Pieno assetto dei Governatorati (Scioa dal nov 1938, Harar e Galla e Sidama) · Apertura delle strade coloniali verso Lekemti, Bale e Mega–Moyale sul confine keniano; attività partigiana endemica nello Scioa settentrionale sotto Ras Abebe Aregai.",
    step6_7War:
      "Frontiera Sud e Centro AOI (Borana–Moyale & Uollega) · Nel luglio 1940 forze italiane conquistano il forte di confine di Moyale nel Kenya britannico (abbandonato e poi conteso); contemporaneamente le valli dello Scioa nord-orientale sono teatro di intensi combattimenti contro i patrioti di Abebe Aregai.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Scioa, Arsi, Hararghe & Uollo (Marzo–Aprile 1941)",
      note: "Aprile 1941: l'avanzata di Cunningham su Addis Abeba (6 aprile) e la vittoria sudafricana a Combolcia–Dessiè (26 aprile) liberano quasi tutto il settore centro-orientale dello Scioa, Arsi e Hararghe; sacche residue dell'Asse resistono solo nell'estremo Uollega occidentale (Dembidollo fino a luglio).",
    },
    step9_13Note:
      "Province Imperiali di Scioa, Uollega, Arsi, Bale ed Hararghe · L'Impero centralizzato abolisce le autonomie locali tradizionali e sopprime le rivolte postbelliche locali (incluso il movimento del Bale/Rayya), insediando governatori militari fedeli ad Addis Abeba.",
    step14_18Note:
      "Fascia Centro-Meridionale (Scioa, Arsi, Uollega, Bale) · Cuore agricolo, caffeicolo ed economico dell'Impero postbellico sotto piena amministrazione civile di Addis Abeba (ripristinata sulla fascia ferroviaria dal dicembre 1944).",
    step19_21Note:
      "Oromia Storica / Province Imperiali (1947–giugno 1948) · Dopo il Trattato di Parigi (settembre 1947) prosegue l'integrazione fiscale e infrastrutturale delle province di Uollega, Ilubabor, Scioa, Arsi, Bale e Borana lungo la frontiera del Kenya britannico.",
    step22Note:
      "Province Centro-Meridionali dell'Impero (31 dicembre 1948) · Asse produttivo ed infrastrutturale portante dell'Etiopia sovrana tra la Rift Valley, l'Uollega e il corridoio di Harar–Ogaden.",
  },
  ETSI: {
    id: 'ETSI',
    sourceName: 'Sidama',
    labelIt: 'Sidama (Auasa / Laghi della Rift Valley)',
    modernName: 'Sidama Regional State',
    step0Note:
      "Sidamo (Rift Valley / Irgalam) · Sotto il comando meridionale di Ras Desta Damtew, la regione sostiene il fronte contro l'avanzata di Graziani dal Borana verso i laghi della Rift Valley e le alture del Bale–Sidamo.",
    step1_2Gov:
      "Governatorato dei Galla e Sidama (AOI · Commissariato del Sidamo — Irgalam) · Caduta Irgalam all'inizio del 1937 con la sconfitta finale e cattura di Ras Desta Damtew a Goggetti (febbraio 1937), la regione è inserita nella nuova circoscrizione meridionale di Irgalam.",
    step3_5Gov:
      "Governatorato dei Galla e Sidama (AOI · Settore Sidamo / Laghi) · Valorizzazione agricola delle terre attorno al Lago Auasa (Awasa) e tracciamento dell'arteria stradale verso Mega, Yavello e Addis Abeba.",
    step6_7War:
      "Settore Sidamo (AOI · Retrovia Fronte del Kenya) · Dal giugno 1940 l'asse Irgalam–Mega sostiene i presidi italiani schierati lungo il confine settentrionale del Kenya contro la 11ª e 12ª Divisione Africana britannica.",
    step8Status: {
      owner: 'ITA',
      fac: 'Asse',
      title: "AOI — Governatorato Galla e Sidama (Fronte della Battaglia dei Laghi)",
      note: "30 aprile 1941: il Sidamo e la conca dei laghi della Rift Valley (Irgalam / Dalle / Soddo) rimangono sotto controllo militare italiano (21ª, 24ª e 25ª Divisione Coloniale del Gen. Pietro Gazzera), impegnate in aspri scontri difensivi nella Battaglia dei Laghi che cederanno solo a fine maggio 1941 (caduta di Soddo il 22 maggio).",
    },
    step9_13Note:
      "Provincia del Sidamo (Capoluogo Irgalam · Impero d'Etiopia) · Liberata a fine maggio 1941 dopo il crollo della linea dei Laghi, entra stabilmente nell'amministrazione centrale imperiale dei Teklay Gizat di Hailé Selassié I.",
    step14_18Note:
      "Sidamo · Area stabile dell'altopiano e dei laghi meridionali impegnata nella ripresa produttiva delle piantagioni di caffè sotto il governatorato imperiale di Irgalam.",
    step19_21Note:
      "Sidamo (1947–giugno 1948) · Provincia imperiale meridionale nella Rift Valley lungo l'arteria stradale Addis Abeba–Nairobi.",
    step22Note:
      "Sidamo (31 dicembre 1948) · Amministrazione provinciale imperiale consolidata tra il Lago Auasa e il confine keniano.",
  },
  ETSN: {
    id: 'ETSN',
    sourceName: 'SNNP',
    labelIt: 'Nazioni del Sud (Gimma / Kaffa, Gamo-Gofa & Omo)',
    modernName: "Southern Nations, Nationalities, and Peoples' Region",
    step0Note:
      "Sud-Ovest Etiopico (Gimma, Kaffa, Gamo-Gofa e Valle dell'Omo) · Territori autonomi e sultanati storici dell'altopiano sud-occidentale federati all'Impero d'Etiopia, lontani dai fronti principali del 1935–gennaio 1936 fino al crollo del maggio 1936.",
    step1_2Gov:
      "Governatorato dei Galla e Sidama (AOI · Capoluogo Gimma) · Il 1° giugno 1936 Gimma (Jimma) diviene capitale dell'esteso Governatorato dei Galla e Sidama sotto il Gen. Carlo Geloso e poi il Gen. Pietro Gazzera, con ampio programma infrastrutturale stradale.",
    step3_5Gov:
      "Governatorato dei Galla e Sidama (AOI · Gimma / Kaffa / Omo) · Consolidamento militare italiano nel bacino dell'Omo-Bottego e verso il Lago Rodolfo (Turkana) al triplice confine tra AOI, Sudan e Kenya.",
    step6_7War:
      "Quartier Generale di Gimma (AOI · Gen. Pietro Gazzera) · Nel giugno–ottobre 1940 le truppe coloniali del Galla e Sidama presidiano i confini sud-occidentali di Namuruputh (Lago Rodolfo) e il basso Omo contro le infiltrazioni anglo-sudanesi.",
    step8Status: {
      owner: 'ITA',
      fac: 'Asse',
      title: "AOI — Ridotto Meridionale di Gimma / Galla e Sidama (Gen. Pietro Gazzera)",
      note: "30 aprile 1941: il Gen. Pietro Gazzera (che di lì a poco assumerà il comando vicereale dopo la resa di Amba Alagi) mantiene intatto l'intero ridotto del sud-ovest (Gimma, Kaffa, Omo e Gamo-Gofa); l'offensiva alleata su Gimma si concluderà soltanto con la caduta della città il 21 giugno e la resa finale del settore il 3–6 luglio 1941.",
    },
    step9_13Note:
      "Province Imperiali di Kaffa-Gimma e Gemu-Gofa · Con la resa di Gazzera nel giugno–luglio 1941, il sud-ovest torna sotto sovranità etiopica; soppresso l'autonomismo dell'ex Regno di Gimma, l'area viene suddivisa nei nuovi Teklay Gizat di Kaffa e Gamo-Gofa.",
    step14_18Note:
      "Kaffa e Gamo-Gofa (Bacino dell'Omo) · Regioni integre dell'Impero d'Etiopia nel dopoguerra, fulcro della produzione di caffè del Kaffa e della frontiera con il Kenya sul Lago Rodolfo.",
    step19_21Note:
      "Kaffa e Gamo-Gofa (1947–giugno 1948) · Piena sovranità imperiale postbellica, con riapertura dei collegamenti aerei civili di Ethiopian Airlines verso Gimma (Jimma).",
    step22Note:
      "Kaffa e Gamo-Gofa (31 dicembre 1948) · Salde province sud-occidentali dell'Impero d'Etiopia lungo l'asta fluviale dell'Omo e la frontiera keniana.",
  },
  ETSO: {
    id: 'ETSO',
    sourceName: 'Somali',
    labelIt: 'Regione Somala / Alto Ogaden (Gabredarre & Giggiga)',
    modernName: 'Somali Regional State',
    step0Title: "Impero d'Etiopia — Alto Ogaden (Fronte Sud · Gabredarre, Degahbur & Giggiga)",
    step0Note:
      "Alto Ogaden (Fronte Meridionale — Gennaio 1936) · Mentre le colonne motorizzate del Gen. Rodolfo Graziani occupano il Basso Ogaden da Ual-Ual fino a Gorrahei, Mustahil e Dolo (novembre 1935), l'armata meridionale etiopica di Degiacc Nasibu Emmanuèl difende il sistema fortificato di Gabredarre (Kebri Dahar), Sassabeneh, Degahbur e Giggiga a protezione di Harar.",
    step1_2Gov:
      "Governo della Somalia (AOI · Incorporazione dell'Ogaden) · Con la Legge Organica dell'AOI del 1° giugno 1936 l'intero bassopiano dell'Ogaden (da Ual-Ual e Warder fino a Mustahil) è amministrativamente annesso al Governo della Somalia Italiana (Mogadiscio), mentre Giggiga resta in ambito Harar.",
    step3_5Gov:
      "Governo della Somalia (AOI · Settore Ogaden) · Consolidamento stradale lungo la 'Strada Imperiale' Mogadiscio–Ferfer–Dagabur–Giggiga a ridosso del confine con la Somalia Britannica.",
    step6_7War:
      "Ogaden (AOI · Base per l'Invasione del Somaliland Britannico, Agosto 1940) · Dal corridoio Giggiga–Hargeisa scattano le colonne italiane (Gen. Nasi) che in 16 giorni travolgono il Somaliland Britannico nell'agosto 1940, unificando temporaneamente l'intero Corno somalo sotto l'AOI.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia — Ogaden Liberato (Marzo 1941, Transito Militare Britannico BMA)",
      note: "Marzo 1941: l'avanzata fulminea di Cunningham da Mogadiscio lungo l'asse Belet Uen–Dagabur–Giggiga (caduta il 17 marzo 1941) libera interamente l'Ogaden, posto provvisoriamente sotto amministrazione militare britannica (OETA/BMA) a tutela della sovranità etiopica restaurata.",
    },
    step9_13Note:
      "Ogaden (Sovranità Etiopica · Amministrazione Militare Britannica BMA) · Il Primo Accordo Anglo-Etiopico del 31 gennaio 1942 riconosce la sovranità etiopica ma lascia l'Ogaden e l'area confinaria dello Haud ('Reserved Area') sotto amministrazione militare britannica temporanea (BMA) per esigenze logistiche belliche e progetti britannici di 'Greater Somalia'.",
    step14_18Note:
      "Ogaden (Secondo Accordo Anglo-Etiopico, 19 Dicembre 1944 · BMA) · Pur restituendo la ferrovia e le altre regioni ad Addis Abeba nel dicembre 1944, Londra mantiene temporaneamente la BMA sull'Ogaden e sullo Haud/Reserved Area oltre la fine del conflitto nel 1945.",
    step19_21Note:
      "Ogaden (1947–giugno 1948 · Contenzioso Anglo-Etiopico sulla BMA) · Nonostante il Trattato di Parigi (settembre 1947) consacri i confini etiopici, al giugno 1948 l'Ogaden resta ancora sotto gestione della British Military Administration mentre a Londra fallisce il 'Bevin Plan' per una Grande Somalia; negoziati serrati per la restituzione civile.",
    step22Note:
      "Ogaden (31 dicembre 1948 · Restituzione all'Etiopia nel Settembre 1948) · Svolta decisiva: nel settembre 1948 il Regno Unito ritira la propria amministrazione militare dall'Ogaden restituendone il controllo civile diretto all'Impero d'Etiopia (tranne la stretta fascia della Reserved Area e dello Haud al confine col Somaliland, che rientrerà solo nel 1954–1955).",
  },
  ETTI: {
    id: 'ETTI',
    sourceName: 'Tigray',
    labelIt: 'Tigrè Meridionale & Tembien (Mai Ceu / Amba Aradam)',
    modernName: 'Tigray Regional State',
    step0Title: "Impero d'Etiopia — Tigrè Meridionale & Tembien (Amba Aradam / Mai Ceu)",
    step0Note:
      "Tigrè Meridionale & Occidentale (Fronte Settentrionale · Gennaio 1936) · Mentre le truppe italiane presidiano il Tigrè settentrionale (Adigrat, Adua, Axum e Macallè, caduta l'8 novembre 1935), le armate imperiali etiopiche di Ras Mulugeta (sull'Amba Aradam), Ras Kassa e Ras Seyoum (nel Tembien) e Ras Imru (nello Scirè dopo il passo Dembeguina) difendono le catene meridionali e combattono la Prima Battaglia del Tembien (20–24 gennaio 1936).",
    step1_2Gov:
      "Governo dell'Eritrea (AOI · Commissariati del Tigrè) · Nel giugno 1936 l'intero Tigrè storico (Adua, Axum, Macallè, Adigrat) è staccato dall'Etiopia e incorporato nella Grande Eritrea dell'AOI; nel 1937 la stele storica di Axum viene smontata e trasportata a Roma.",
    step3_5Gov:
      "Governo dell'Eritrea (AOI · Tigrè Orientale ed Occidentale) · L'asse della nuova strada Asmara–Adigrat–Macallè–Amba Alagi garantisce i collegamenti tra i porti eritrei e Addis Abeba attraverso il Tigrè.",
    step6_7War:
      "Tigrè (Governo dell'Eritrea AOI · Corridoio Strategico Nord) · Da giugno a dicembre 1940 le linee attraverso Adigrat e Macallè sostengono l'afflusso dei presidi verso il fronte eritreo di Cheren e Kassala.",
    step8Status: {
      owner: 'ETH',
      fac: 'Alleati',
      title: "Impero d'Etiopia Restaurato — Tigrè & Assedio dell'Amba Alagi (Aprile 1941)",
      note: "Aprile 1941: dopo la caduta di Cheren (27 marzo) e di Asmara (1° aprile), le colonne indo-britanniche e i reparti etiopici avanzano oltre il Mareb liberando Adua, Axum e Macallè, mentre i resti delle truppe vicereali di Amedeo di Savoia Duca d'Aosta ripiegano sul massiccio dell'Amba Alagi (confine meridionale del Tigrè, dove l'assedio si concluderà il 17–19 maggio 1941).",
    },
    step9_13Note:
      "Provincia del Tigrè (Impero d'Etiopia · Rivolta Weyane del 1943) · Ritornato allo Stato etiopico nel 1941, nel maggio–ottobre 1943 il Tigrè orientale (Endertà, Raya Azebo e Wajirat) è scosso dalla dura Rivolta contadino-nobiliare Weyane contro il fisco centralizzato e i governatori dello Scioa (guidata da Blatta Haile Mariam Redda), stroncata nell'ottobre 1943 dall'offensiva di Ras Abebe Aregai con supporto aereo britannico RAF da Aden.",
    step14_18Note:
      "Tigrè (Macallè / Adua / Axum) · Dopo la repressione della Prima Woyane (1943) ed il riassetto fiscale provinciale, il Tigrè sotto Ras Mengesha Seyoum / governatori imperiali funge da cerniera strategica etiopica verso l'Eritrea amministrata dagli inglesi.",
    step19_21Note:
      "Tigrè (1947–giugno 1948 · Articolo 37 di Parigi sull'Obelisco di Axum) · Con l'entrata in vigore del Trattato di Pace di Parigi (15 settembre 1947), l'Etiopia ottiene il riconoscimento giuridico alla restituzione dell'Obelisco di Axum mentre i partiti unionisti tigrino-eritrei intensificano i legami oltre il Mareb.",
    step22Note:
      "Tigrè (31 dicembre 1948 · Dossier Eritrea alle Nazioni Unite) · Frontiera settentrionale chiave al confine con l'Eritrea BMA al momento dell'iscrizione del futuro eritreo all'ordine del giorno dell'Assemblea Generale dell'ONU.",
  },
};

ETHIOPIA_PROVINCES_META.ETTI_NORTH_IT = {
  ...ETHIOPIA_PROVINCES_META.ETTI,
  id: 'ETTI_NORTH_IT',
  sourceName: 'Tigray North (Italian Occupied 1935-36)',
  labelIt: 'Tigrè Settentrionale (Adua, Axum, Adigrat & Macallè)',
  step0Owner: 'ITA',
  step0Fac: 'Asse',
  step0Title: 'Tigrè Settentrionale (Occupazione Militare Italiana · Adua, Axum, Adigrat & Macallè)',
  step0Admin: "Regno d'Italia — Corpo di Spedizione in Africa Orientale (Mar. Pietro Badoglio · Fronte Nord)",
  step0Note:
    "3 Ottobre 1935 – Gennaio 1936 (Fronte Settentrionale della Guerra d'Etiopia — Saliente Occupato dall'Italia): varcato il fiume Mareb dall'Eritrea il 3 ottobre 1935, le truppe italiane del Gen. Emilio De Bono conquistano Adigrat, Adua (6 ottobre), Axum (15 ottobre) e Macallè (8 novembre 1935). Sotto il Maresciallo Pietro Badoglio (dal 28 novembre), il fronte presidia il Tigrè nord-orientale fronteggiando gli attacchi etiopici sul Passo Dembeguina e nel Tembien (20–24 gennaio 1936).",
  step1_2Gov:
    "Governo dell'Eritrea (AOI · Commissariati di Adua, Axum, Adigrat & Macallè) · Incorporato nella Grande Eritrea dal 1° giugno 1936; nel 1937 la grande stele di Axum viene smontata ad Axum e trasportata a Roma mentre avanzano i cantieri stradali su Asmara–Adigrat–Macallè.",
  step3_5Gov:
    "Governo dell'Eritrea (AOI · Asse Asmara–Adigrat–Macallè) · Completata la grande autocamionale asfaltata dal Mar Rosso attraverso Adigrat e Macallè, i centri di Adua, Axum ed Enda Selassiè ospitano presidi eritreo-italiani alla vigilia del conflitto mondiale.",
  step6_7War:
    "Tigrè Settentrionale (Governo dell'Eritrea AOI · Retrovia Nord) · Da giugno a dicembre 1940 gli aeroporti e i depositi di Macallè, Adua e Adigrat sostengono i rifornimenti e le unità dirette al fronte sudanese di Cassala e alla difesa dell'Eritrea.",
  step8Status: {
    owner: 'ETH',
    fac: 'Alleati',
    title: "Impero d'Etiopia Restaurato — Tigrè Settentrionale Liberato (Adua, Axum & Macallè · Apr 1941)",
    note: "Aprile 1941: dopo la caduta di Cheren (27 marzo) e di Asmara (1° aprile), le colonne indo-britanniche e i patrioti etiopici oltrepassano il Mareb liberando Adigrat, Adua, Axum e Macallè mentre l'avanzata prosegue a sud verso le posizioni vicereali sull'Amba Alagi.",
  },
  step9_13Note:
    "Tigrè Settentrionale (Macallè / Adua / Axum · Rivolta Weyane del 1943) · Rientrato sotto sovranità etiopica, nel settembre 1943 la guarnigione di Macallè e l'Endertà settentrionale sono investite dalla rivolta autonomista Weyane di Blatta Haile Mariam Redda, repressa nell'ottobre 1943 con supporto aereo RAF su Macallè.",
  step14_18Note:
    "Tigrè Settentrionale (Macallè / Adua / Axum) · Consolidata l'autorità imperiale dopo la crisi del 1943, l'asse stradale di Adigrat e Adua assicura i traffici tra Addis Abeba e l'Eritrea amministrata dagli inglesi alla fine della WWII (1944–1945).",
  step19_21Note:
    "Tigrè Settentrionale (1947–giugno 1948 · Art. 37 di Parigi & Obelisco di Axum) · L'entrata in vigore del Trattato di Pace di Parigi (15 settembre 1947) sancisce l'obbligo di restituzione della Stele di Axum sottratta nel 1937, mentre le élite tigrine di Macallè e Adua premono per l'unione con l'Eritrea.",
  step22Note:
    "Tigrè Settentrionale (31 dicembre 1948) · Fascia di cerniera storica attorno ad Axum, Adua e Macallè lungo il fiume Mareb mentre la questione eritrea approda all'Assemblea Generale dell'ONU.",
  step31_38Note:
    "Tigrè Settentrionale (Macallè / Adua / Axum · 1954–1961) · Con l'Eritrea federata all'Impero (dal 15 settembre 1952), la strada Adigrat–Macallè riacquista unità economica diretta verso i porti di Massaua e Assab.",
  step40_49Note:
    "Tigrè Settentrionale (1963–1972) · Sotto il governatorato di Ras Mengesha Seyoum a Macallè (dopo lo scioglimento della federazione eritrea nel nov 1962), il Tigrè settentrionale consolida collegamenti stradali e funge da retrovia verso il confine eritreo.",
  step50Note:
    "Tigrè Settentrionale (Macallè / Adua / Axum · 31 Dicembre 1973) · Grave crisi alimentare e siccità del 1973 nel Tigrè e nel Wollo che logorano il prestigio del governo imperiale di Hailé Selassié I alla vigilia dei moti militari del 1974.",
};

ETHIOPIA_PROVINCES_META.ETSO_SOUTH_IT = {
  ...ETHIOPIA_PROVINCES_META.ETSO,
  id: 'ETSO_SOUTH_IT',
  sourceName: 'Ogaden South (Italian Occupied 1935-36)',
  labelIt: 'Basso Ogaden (Ual-Ual, Gorrahei, Mustahil & Dolo)',
  step0Owner: 'ITA',
  step0Fac: 'Asse',
  step0Title: 'Basso Ogaden (Occupazione Militare Italiana · Ual-Ual, Gorrahei, Mustahil & Dolo)',
  step0Admin: "Regno d'Italia — Corpo d'Operazioni della Somalia (Gen. Rodolfo Graziani · Fronte Sud)",
  step0Note:
    "Ottobre 1935 – Gennaio 1936 (Fronte Meridionale della Guerra d'Etiopia — Settore Occupato dall'Italia): partendo da Ual-Ual e dalla Somalia Italiana, le colonne motorizzate del Gen. Rodolfo Graziani occupano Dolo, Mustahil, Callafo, Scillave e Gorrahei (5 novembre 1935), spingendosi lungo il fiume Ganale Doria fino alla conquista di Neghelli (20 gennaio 1936) contro l'armata di Ras Desta Damtew.",
  step1_2Gov:
    "Governo della Somalia (AOI · Basso Ogaden: Ual-Ual, Warder & Gorrahei) · Con la Legge Organica del 1° giugno 1936 le aree occupate da Graziani tra Ual-Ual, Mustahil, Gorrahei e Dolo sono annesse direttamente al Governo della Somalia Italiana amministrato da Mogadiscio.",
  step3_5Gov:
    "Governo della Somalia (AOI · Asse Ferfer–Ual-Ual–Gorrahei–Dolo) · Potenziamento delle piste camionabili e dei pozzi militari tra il basso Uebi Scebeli, Gorrahei e il Giuba a ridosso della frontiera con il Kenya.",
  step6_7War:
    "Basso Ogaden (Governo della Somalia AOI · Retrovia Meridionale 1940) · Dal giugno 1940 i presidi di Dolo, Mustahil, Gorrahei e Warder sorvegliano le piste verso il Kenya settentrionale (Mandera/Wajir) e riforniscono l'offensiva di agosto sul Somaliland.",
  step8Status: {
    owner: 'ETH',
    fac: 'Alleati',
    title: "Impero d'Etiopia — Basso Ogaden Liberato (Feb–Mar 1941 · Dolo, Gorrahei & Ual-Ual · BMA)",
    note: "Febbraio–Marzo 1941: risalendo da Mogadiscio e dal Giuba lungo Ferfer–Mustahil–Gorrahei e Dolo, le divisioni africane del Gen. Cunningham travolgono per primi i capisaldi del Basso Ogaden aprendo la via su Dagabur e Harar.",
  },
  step9_13Note:
    "Basso Ogaden (Sovranità Etiopica · BMA di Mogadiscio, 1942–1943) · Sotto il Primo Accordo Anglo-Etiopico del 31 gennaio 1942, Ual-Ual, Warder, Gorrahei, Mustahil e Dolo restano provvisoriamente amministrati dalla BMA britannica collegata a Mogadiscio.",
  step14_18Note:
    "Basso Ogaden (Secondo Accordo Anglo-Etiopico, 19 Dic 1944 · BMA) · Pur restaurando l'amministrazione imperiale sulle valli centrali e sulla ferrovia, Londra mantiene la gestione militare BMA sul Basso Ogaden (Ual-Ual / Gorrahei) fino ai negoziati postbellici.",
  step19_21Note:
    "Basso Ogaden (1947–giugno 1948 · Negoziati per il Ritiro BMA) · Fallito il Bevin Plan per una Grande Somalia e riaffermati i confini dal Trattato di Parigi (sett 1947), il governo di Addis Abeba ottiene l'impegno britannico alla restituzione civile dell'Ogaden.",
  step22Note:
    "Basso Ogaden (31 dicembre 1948 · Restituzione Civile all'Etiopia nel Settembre 1948) · Nel settembre 1948 la BMA cede interamente l'amministrazione civile di Gorrahei, Mustahil, Dolo e Warder/Ual-Ual alle autorità imperiali etiopiche al confine con la Somalia.",
  step31_38Note:
    "Basso Ogaden (1954–1961 · Frontiera con AFIS / Repubblica Somala 1960) · Con il confine provvisorio italo-etiopico lungo la linea amministrativa del 1950 e poi la nascita della Repubblica Somala (1° luglio 1960), l'area Ual-Ual–Mustahil–Dolo diviene zona di frizione diplomatica e pastorale.",
  step40_49Note:
    "Basso Ogaden (1963–1972 · Guerra di Confine Etiopia–Somalia 1964) · Tra il giugno 1963 e il marzo 1964 il Basso Ogaden (Ual-Ual, Warder, Ferfer, Dolo e Gorrahei) è teatro di insurrezione locale (Nasrullah) e pesanti scontri di frontiera tra esercito etiopico e forze somale fino al cessate il fuoco di Khartoum (30 marzo 1964).",
  step50Note:
    "Basso Ogaden (Ual-Ual / Gorrahei / Dolo · 31 Dicembre 1973) · Prospezioni petrolifere statunitensi e rinascita delle rivendicazioni irredentiste somale sull'Ogaden sotto il regime di Siad Barre alimentano forti tensioni al confine sud-orientale.",
};

ETHIOPIA_PROVINCES_META.ETOR_EAST_OGADEN = {
  id: 'ETOR_EAST_OGADEN',
  sourceName: 'Oromia Orientale (Bale & Hararghe)',
  labelIt: 'Oromia Orientale (Bale & Hararghe Orientale)',
  modernName: 'Oromia Regional State (Bale & East Hararghe)',
  step0Note:
    "Bale & Hararghe Orientale (Babile, Gursum, Ginir & Goba — Fronte Sud-Orientale, Gennaio 1936) · Fascia strategica compresa tra le alte valli del Ganale Doria e dell'Uebi Scebeli e la linea fortificata di Harar–Marda (difesa dal Degiac Nasibù Emmanual e da Ras Desta Damtew) lungo i margini dell'Ogaden contro l'avanzata del Gen. Rodolfo Graziani.",
  step1_2Gov:
    "Governatorato di Harar & Galla e Sidama (AOI · Bale & Hararghe Orientale) · Con la riorganizzazione del 1° giugno 1936, l'Hararghe orientale (Babile, Gursum, passo di Marda) e il Bale nord-orientale (Goba, Ginir) fanno da raccordo stradale e logistico verso Giggiga e l'Ogaden incorporato nel Governatorato della Somalia.",
  step3_5Gov:
    "Governatorato di Harar (AOI · Corridoio Babile–Passo di Marda–Bale) · Completamento dei collegamenti camionabili tra Harar, Babile, El Kere e Giggiga e sorveglianza delle vie pastorali fra gli altipiani oromo e l'Ogaden.",
  step6_7War:
    "Retrovia Orientale AOI (Babile, Marda & Bale — Estate/Autunno 1940) · Dal giugno 1940 le piste dell'Hararghe orientale sostengono la colonna del Gen. Guglielmo Nasi lanciata da Harar attraverso il Passo di Marda nella conquista della Somalia Britannica (agosto 1940).",
  step8Status: {
    owner: 'ETH',
    fac: 'Alleati',
    title: "Impero d'Etiopia Restaurato — Bale & Hararghe Orientale (Marzo–Aprile 1941)",
    note: "Aprile 1941: risalite dall'Ogaden le forze sudafricane, nigeriane e dell'11ª/12ª Divisione Africana del Gen. Alan Cunningham sfondano il Passo di Marda (21–24 marzo) e liberano Babile, l'Hararghe orientale e il Bale avanzando su Harar (26 marzo) e Dire Dawa (29 marzo).",
  },
  step9_13Note:
    "Bale & Hararghe Orientale (Impero d'Etiopia · Confine BMA dell'Ogaden 1942–1943) · Rientrati nell'amministrazione civile dei Teklay Gizat imperiali dopo il Primo Accordo Anglo-Etiopico (31 gen 1942), mentre la fascia limitrofa di Giggiga e la Reserved Area restano temporaneamente presidiate dalla BMA britannica.",
  step14_18Note:
    "Bale & Hararghe Orientale · Sotto il Secondo Accordo Anglo-Etiopico (19 dic 1944), Addis Abeba consolida l'autorità sui distretti orientali dell'Hararghe e del Bale affacciati sulla linea provvisoria della BMA nell'Ogaden.",
  step19_21Note:
    "Bale & Hararghe Orientale (1947 – Giugno 1948) · Fascia agricola e pastorale strategica dell'Impero d'Etiopia a immediato ridosso dell'Ogaden ancora amministrato dal Regno Unito prima del ritiro del settembre 1948.",
  step22Note:
    "Bale & Hararghe Orientale (31 Dicembre 1948) · Dopo la restituzione britannica dell'Ogaden all'Etiopia (sett 1948), l'asse Babile–Gursum–Ginir si ricollega direttamente alle piste commerciali e pastorali di Giggiga e dell'Uebi Scebeli.",
  step31_38Note:
    "Bale & Hararghe Orientale (1954–1961) · Evacuate dal Regno Unito anche la Reserved Area e lo Haud (1954–1955) e nata la Repubblica Somala (1960), crescono le tensioni confinarie, fiscali e pastorali tra le autorità imperiali di Goba/Harar e i clan oromo e somali lungo la frontiera dell'Ogaden.",
  step39Note:
    "Bale & Hararghe Orientale (31 Dicembre 1962) · Istituzione della nuova provincia imperiale autonoma del Bale (staccata dall'Hararghe): i nuovi catasti e le tassazioni amhara innescano il malcontento rurale che sfocerà nella Rivolta del Bale.",
  step40_49Note:
    "Bale & Hararghe Orientale (1963–1972 · Rivolta del Bale di Waako Gutu) · Tra il 1963 e il 1970 le alture del Bale (Ginir, El Kere, Dello, Goba) sono epicentro della prolungata insurrezione armata guidata da Waako Gutu contro il fisco imperiale e le espropriazioni terriere, sostenuta logisticamente dalla Somalia fino alla pacificazione militare del Gen. Jagama Kello (1970).",
  step50Note:
    "Bale & Hararghe Orientale (31 Dicembre 1973) · Al confine con l'Ogaden, la crisi alimentare del 1973 e il riemergere dell'irredentismo somalo sotto Siad Barre riaccendono la mobilitazione lungo le valli di Babile e del Bale orientale.",
  step51Note:
    "Bale & Hararghe Orientale (12 Settembre – 31 Dicembre 1974 · Rivoluzione del Derg) · Dopo la deposizione di Hailé Selassié I (12 set 1974), le giunte militari provinciali del Derg avviano epurazioni nell'Hararghe e nel Bale mentre crescono gli attriti lungo la frontiera dell'Ogaden (bandiera ETH_1974 priva di corona).",
  step52Note:
    "Bale & Hararghe Orientale (Settembre – 31 Dicembre 1975 · Riforma Agraria del Derg) · La riforma agraria del marzo 1975 abolisce il latifondo feudale amhara nel Bale e nell'Hararghe orientale, ma le requisizioni militari e la crescente attività guerrigliera anti-Derg alimentano la mobilitazione armata filosomala alla frontiera (bandiera ETH_1975 senza Leone di Giuda).",
  step53Note:
    "Bale & Hararghe Orientale (31 Dicembre 1976 · Mobilitazione WSLF & SALF) · Alla vigilia della Guerra dell'Ogaden, il riorganizzato WSLF (gennaio 1976) e i guerriglieri del Somali Abo Liberation Front (SALF) intensificano le infiltrazioni da Mogadiscio nelle province orientali di Bale ed Hararghe contro i presidi etiopici del Derg di Tafari Benti / Mengistu.",
};

ETHIOPIA_PROVINCES_META.ETAF_AUSSA = {
  id: 'ETAF_AUSSA',
  sourceName: "Sultanato dell'Aussa (Awsa)",
  labelIt: "Sultanato dell'Aussa (Awsa — Asaita & Sardò)",
  modernName: 'Awsi Rasu (Zone 1 · Afar Region)',
  step0Owner: 'AUSSA',
  step0Fac: 'Neutrale',
  step0Title: "Sultanato dell'Aussa (Awsa — Asaita & Sardò · Tributario d'Etiopia)",
  step0Admin: "Sultanato dell'Aussa — Sultano Mahammad Yayyo (Dinastia Mudaito · Tributario dell'Impero d'Etiopia dal 1896)",
  step0Note:
    "Gennaio 1936 (Sultanato Semi-Indipendente dell'Aussa / Awsa): centrato sull'oasi fertile del basso fiume Auasc ad Asaita (Aussa) fino al Lago Abbe e a Sardò, il sultanato della dinastia Mudaito — tributario dell'Impero d'Etiopia dalla battaglia di Arraddó (1896) ma di fatto autogovernato dal Sultano Mahammad Yayyo (r. 1927–1944) — non è ancora occupato dall'Italia al 31 gennaio 1936. La colonna dancala italiana (Col. Vittorio Ruggero e Francesco De Martini) lascia Beilul/Assab solo il 19 gennaio 1936, raggiungerà Sardò l'11 marzo e completerà l'occupazione dell'Aussa il 1° aprile 1936.",
  step1_2Gov:
    "Africa Orientale Italiana (Ex Sultanato dell'Aussa · Eritrea / Harar) · Dopo l'occupazione di Sardò (11 marzo 1936) e dell'intero sultanato (1° aprile 1936), l'Italia sopprime la sovranità autonoma dell'Aussa (1° giugno 1936) spartendone il territorio tra i governatorati dell'Eritrea e dello Harar; Mahammad Yayyo si reca a Roma a giurare fedeltà all'Impero italiano.",
  step3_5Gov:
    "AOI (Settore Sardò–Asaita · Strada Imperiale Assab–Combolcia) · Completata nel 1939 la grande arteria asfaltata Assab–Sardò–Combolcia–Addis Abeba attraverso il cuore dell'ex sultanato lungo il basso Auasc.",
  step6_7War:
    "AOI in Guerra (Sardò & Asaita · Retrovia Dancala 1940) · Dal giugno 1940 i presidi italiani di Sardò ed Eli Dar controllano le comunicazioni interne tra Assab e l'altopiano e fronteggiano la frontiera della Somalia Francese (Gibuti).",
  step8Status: {
    owner: 'ETH',
    fac: 'Alleati',
    title: "Impero d'Etiopia Restaurato — Aussa / Sardò & Basso Auasc (Apr 1941)",
    note: "Aprile 1941: il crollo del fronte vicereale su Addis Abeba (6 aprile) e Combolcia–Dessiè (26 aprile) riporta il bacino dell'Aussa sotto sovranità etiopica isolando il presidio italiano costiero di Assab fino all'Operazione Chronometer (giugno 1941).",
  },
  step9_13Note:
    "Aussa / Asaita (Impero d'Etiopia · Spedizione Imperiale del 1943) · Rientrata nell'Impero restaurato, la corte di Asaita resta in bilico fino alla spedizione militare inviata da Hailé Selassié I nel 1943 che cattura il Sultano Mahammad Yayyo per la collaborazione bellica con l'Italia, preparando l'ascesa di Alimirah Hanfare (1944).",
  step14_18Note:
    "Aussa / Awsa (Sultano Alimirah Hanfare dal 1944 · Impero d'Etiopia) · Investito nel 1944 (incoronazione 1945, titolo imperiale di Dejazmach), Sultan Alimirah Hanfare governa l'awrajja dell'Aussa come entità formalmente integrata nell'Uollo imperiale ma dotata di eccezionale autonomia interna tradizionale centrata ad Asaita.",
  step19_21Note:
    "Aussa / Asaita (1947–giugno 1948 · Autonomia Feudale nell'Impero) · Alimirah Hanfare consolida il controllo locale delle terre del basso Auasc mantenendo le istituzioni consuetudinarie Mudaito, mentre il governatore nominato da Addis Abeba per l'awrajja di Aussa risiede fuori distretto, a Bati.",
  step22Note:
    "Aussa / Asaita (31 dicembre 1948) · Cuore politico del popolo Afar dentro l'Impero d'Etiopia: pur formalmente inquadrato nell'amministrazione dell'Uollo, il Sultanato d'Aussa opera con ampio autogoverno interno ad Asaita mentre si acuiscono i primi attriti fiscali con Addis Abeba (che porteranno alla protesta del 1950).",
  step31_38Note:
    "Aussa / Asaita (1954–1961 · Vertice dei Capi Afar in Eritrea 1961) · Rientrato ad Asaita dopo il ritiro di protesta del 1950–1952 mediato da Fitawrari Yayyo, Alimirah Hanfare difende l'autonomia del basso Auasc; nel 1961 55 capi Afar in Eritrea sostengono l'unificazione amministrativa autonoma degli Afar dentro l'Impero.",
  step39Note:
    "Aussa / Asaita (31 dicembre 1962 · Post-Scioglimento Federazione Eritrea) · Dopo l'annessione dell'Eritrea (15 nov 1962), i leader Afar guidati dal Sultanato d'Aussa si mobilitano verso i congressi di Assab (1963) e Addis Abeba (1964) per una provincia autonoma Afar dentro l'Impero.",
  step40_49Note:
    "Aussa / Asaita (1963–1972 · Petizioni Autonomiste 1963–64 & Concessioni dell'Auasc) · Respinte da Hailé Selassié I le proposte autonomiste dei congressi di Assab (1963) e Addis Abeba (1964), Alimirah Hanfare conserva comunque una singolare autonomia di fatto ad Asaita (con il governatore imperiale confinato a Bati), pur tra tensioni sui progetti agricoli dell'Awash Valley Authority.",
  step50Note:
    "Aussa / Asaita (31 Dicembre 1973 · Crisi Pre-Derg nel Basso Auasc) · La siccità e la grave carestia del 1973 nel Wollo e nell'Afar, unite alle tensioni agrarie nell'Auasc, precedono il crollo della monarchia imperiale (1974) e la rottura con il regime del Derg che nel 1975 costringerà il Sultano Alimirah Hanfare all'esilio.",
};

ETHIOPIA_PROVINCES_META.ETSO.step31_38Note =
  "Alto Ogaden (1954–1961 · Restituzione dello Haud & Reserved Area 1954–55) · Con l'Accordo Anglo-Etiopico del 29 novembre 1954 (attuato nel febbraio–marzo 1955), la Gran Bretagna restituisce infine ad Addis Abeba anche la fascia dello Haud e della Reserved Area attorno a Giggiga e Degahbur.";
ETHIOPIA_PROVINCES_META.ETSO.step40_49Note =
  "Alto Ogaden (Giggiga / Degahbur / Gabredarre · 1963–1972) · Sotto la III Divisione dell'Esercito Etiopico di base a Harar–Giggiga, il settore di Togochale, Degahbur e Kebri Dahar regge gli scontri della Guerra Etiopia–Somalia del febbraio–marzo 1964 prima della tregua di Khartoum.";
ETHIOPIA_PROVINCES_META.ETSO.step50Note =
  "Alto Ogaden (Gabredarre / Degahbur / Giggiga · 31 Dicembre 1973) · Riorganizzazione difensiva etiopica su Giggiga e Kebri Dahar davanti alla pressione diplomatica e militare somala al Vertice OUA di Addis Abeba del maggio 1973.";
ETHIOPIA_PROVINCES_META.ETTI.step40_49Note =
  "Tigrè Meridionale & Tembien (1963–1972) · Dopo lo scioglimento della federazione eritrea (nov 1962), i distretti di Tembien, Endertà meridionale e Raya Azebo restano integrati nella provincia imperiale del Tigrè sotto amministrazione centrale etiopica.";
ETHIOPIA_PROVINCES_META.ETTI.step50Note =
  "Tigrè Meridionale & Tembien (31 Dicembre 1973) · La grave siccità e carestia del 1973 colpisce duramente le zone rurali di Raya Azebo, Mai Ceu ed Endertà, preludendo alla crisi del regime imperiale del 1974.";

export const ETHIOPIA_ADM1_IDS = new Set<string>(Object.keys(ETHIOPIA_PROVINCES_META));

export function resolveEthiopiaProvince(ft: any, s: number): ResolvedTerritory | null {
  const p = ft?.properties || {};
  const candIds = [ft?.id, p.id, p.NUTS_ID, p.shapeISO]
    .filter(Boolean)
    .map((x) => String(x).trim().toUpperCase());

  let meta: EthiopiaProvinceInfo | undefined;
  for (const cid of candIds) {
    if (ETHIOPIA_PROVINCES_META[cid]) {
      meta = ETHIOPIA_PROVINCES_META[cid];
      break;
    }
  }

  if (!meta && p.REGION_KIND === 'ETHIOPIA_PROVINCE') {
    const raw = String(p.name || p.NAME_LATN || p.NUTS_NAME || p.NAME || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
    for (const item of Object.values(ETHIOPIA_PROVINCES_META)) {
      const sNrm = item.sourceName.toLowerCase().replace(/[^a-z0-9]/g, '');
      const lNrm = item.labelIt.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (raw && (raw === sNrm || raw === lNrm || raw.includes(sNrm))) {
        meta = item;
        break;
      }
    }
  }

  if (!meta) return null;

  // Step 0 (GEN 1936): Impero d'Etiopia sovrano vs salienti nord/sud occupati dall'Italia nella Guerra d'Etiopia
  if (s === 0) {
    const owner0 = meta.step0Owner || 'ETH';
    const fac0 = meta.step0Fac || 'Neutrale';
    const title0 = meta.step0Title || `Impero d'Etiopia — ${meta.labelIt}`;
    const admin0 =
      meta.step0Admin ||
      `Ye’Ityōṗṗyā Nigūsa Negest Mengist — ${meta.labelIt} (Negus Hailé Selassié I)`;
    return makeResult(owner0, title0, meta.step0Note, fac0, admin0);
  }

  // Steps 1–2 (MAR–OTT 1938): AOI — prima del cambio di Addis Abeba in Governatorato dello Scioa (11 Nov 1938)
  if (s >= 1 && s <= 2) {
    return makeResult(
      'ITA',
      `Africa Orientale Italiana (AOI) — ${meta.labelIt}`,
      meta.step1_2Gov,
      'Asse',
      `Regno d'Italia (AOI · Viceré Amedeo di Savoia Duca d'Aosta) — ${meta.labelIt}`
    );
  }

  // Steps 3–5 (MAR–SET 1939): AOI consolidata (Scioa nov 1938, reti stradali, vigilia WWII)
  if (s >= 3 && s <= 5) {
    return makeResult(
      'ITA',
      `Africa Orientale Italiana (AOI) — ${meta.labelIt}`,
      meta.step3_5Gov,
      'Asse',
      `Regno d'Italia (AOI) — ${meta.labelIt}`
    );
  }

  // Steps 6–7 (GIU–OTT 1940): Entrata in guerra, Somaliland & isolamento dell'AOI
  if (s >= 6 && s <= 7) {
    return makeResult(
      'ITA',
      `Africa Orientale Italiana (AOI in Guerra) — ${meta.labelIt}`,
      meta.step6_7War,
      'Asse',
      `Regno d'Italia (AOI — Fronti di Guerra 1940) — ${meta.labelIt}`
    );
  }

  // Step 8 (APR 1941): Mappa militare fedele al 30 aprile 1941 (ETAM, ETSN, ETSI ancora ridotti AOI ITA; resto ETH Alleati)
  if (s === 8) {
    return makeResult(
      meta.step8Status.owner,
      meta.step8Status.title,
      meta.step8Status.note,
      meta.step8Status.fac,
      meta.step8Status.owner === 'ITA'
        ? `Regno d'Italia (AOI — Ultima Resistenza 1941) — ${meta.labelIt}`
        : `Impero d'Etiopia Restaurato (Hailé Selassié I / Alleati) — ${meta.labelIt}`
    );
  }

  // Steps 9–13 (DIC 1941 – SET 1943): Resa di Gondar, Primo Accordo Anglo-Etiopico 1942 & Rivolta Woyane 1943
  if (s >= 9 && s <= 13) {
    return makeResult(
      'ETH',
      `Impero d'Etiopia Restaurato — ${meta.labelIt}`,
      meta.step9_13Note,
      'Alleati',
      `Impero d'Etiopia (Teklay Gizat — Negus Hailé Selassié I) — ${meta.labelIt}`
    );
  }

  // Steps 14–18 (GIU 1944 – SET 1945): Secondo Accordo Anglo-Etiopico Dic 1944 & Carta ONU 1945
  if (s >= 14 && s <= 18) {
    return makeResult(
      'ETH',
      `Impero d'Etiopia — ${meta.labelIt}`,
      meta.step14_18Note,
      'Alleati',
      s >= 18
        ? `Impero d'Etiopia (Membro Fondatore ONU — Hailé Selassié I) — ${meta.labelIt}`
        : `Impero d'Etiopia (Alleati — Imperatore Hailé Selassié I) — ${meta.labelIt}`
    );
  }

  // Steps 19–21 (SET 1947 – GIU 1948): Trattato di Parigi 1947 & negoziati BMA Ogaden / Eritrea
  if (s >= 19 && s <= 21) {
    return makeResult(
      'ETH',
      `Impero d'Etiopia — ${meta.labelIt}`,
      meta.step19_21Note,
      'Neutrale',
      `Ye’Ityōṗṗyā Nigūsa Negest Mengist — ${meta.labelIt} (Post-Parigi 1947)`
    );
  }

  // Steps 29+ (1952–1991): Federazione, Derg, Guerra dell'Ogaden, Carestia/WPE (1984), PDRE (1987), Afabet (1988), Tigray EPRDF (1989–90) & Transizione EPRDF (1991)
  if (s >= 68) {
    return makeResult(
      'ETH',
      `Etiopia (Governo di Transizione EPRDF) — ${meta.labelIt} (ETH_1991 · Dic 1991)`,
      `28 Maggio – 31 Dicembre 1991 (Etiopia — Caduta di Mengistu): dopo la fuga di Mengistu Haile Mariam (21 mag), le forze dell'EPRDF di Meles Zenawi entrano ad Addis Abeba il 28 maggio 1991. Abolito lo stemma della PDRE, viene ripristinato il tricolore semplice ETH_1991.`,
      'Neutrale',
      `Transitional Government of Ethiopia (EPRDF · Meles Zenawi · Dic 1991 · ETH_1991) — ${meta.labelIt}`
    );
  }
  if (s >= 67) {
    const isTigray = meta.id === 'ETTI' || meta.id === 'ETTI_NORTH_IT';
    const isAmhara = meta.id === 'ETAM';
    return makeResult(
      'ETH',
      isTigray
        ? `${meta.labelIt} — Roccaforte EPRDF/TPLF (Tigray Liberato · Dic 1990 · PDRE Ancora al Potere)`
        : isAmhara
          ? `${meta.labelIt} — Avanzata EPRDF in Wollo & Gondar (1990 · ETH_1987)`
          : `Repubblica Democratica Popolare d'Etiopia — ${meta.labelIt} (PDRE · Mengistu Ancora ad Addis Abeba · Dic 1990)`,
      isTigray
        ? `31 Dicembre 1990 (${meta.labelIt} — Tigray): consolidamento dell'amministrazione di fatto del TPLF/EPRDF su tutto il Tigray; sovranità statale internazionale ancora ETH / PDRE fino al maggio 1991.`
        : isAmhara
          ? `31 Dicembre 1990 (${meta.labelIt} — Wollo / Gondar): le forze dell'EPRDF consolidano ampie zone del Wollo e del Gondar settentrionale preparando la spallata verso Addis Abeba del 1991.`
          : `31 Dicembre 1990 (PDRE — ${meta.labelIt}): dopo la perdita di Massaua (feb 1990) e l'erosione degli aiuti sovietici, Mengistu Haile Mariam annuncia riforme economiche parziali ma resta ancora saldo ad Addis Abeba fino al maggio 1991 (bandiera ETH_1987).`,
      'Comintern',
      isTigray
        ? `Etiopia — Tigray Sotto Controllo EPRDF/TPLF (Dic 1990 · Sovranità ETH) — ${meta.labelIt}`
        : `People's Democratic Republic of Ethiopia (PDRE · Mengistu · Dic 1990) — ${meta.labelIt}`
    );
  }
  if (s >= 66) {
    const isTigray = meta.id === 'ETTI' || meta.id === 'ETTI_NORTH_IT';
    const isAmhara = meta.id === 'ETAM';
    return makeResult(
      'ETH',
      isTigray
        ? `${meta.labelIt} — Evacuata dalla PDRE · Controllo EPRDF/TPLF (Feb–Dic 1989 · ETH_1987)`
        : isAmhara
          ? `${meta.labelIt} — Offensiva EPRDF in Wollo & Gondar Settentrionale (1989 · ETH_1987)`
          : `Repubblica Democratica Popolare d'Etiopia — ${meta.labelIt} (PDRE · Crisi Militare 1989 · ETH_1987)`,
      isTigray
        ? `Febbraio–Dicembre 1989 (${meta.labelIt} — Caduta di Shire & Evacuazione del Tigray): dopo la disfatta governativa nella battaglia di Shire (15–19 feb 1989), la PDRE di Mengistu evacua anche Macallè abbandonando l'intero Tigray al controllo de facto del TPLF/EPRDF (al 31 dic 1989 sovranità statale internazionale ancora ETH / ETH_1987).`
        : isAmhara
          ? `Estate–Dicembre 1989 (${meta.labelIt} — Offensiva EPRDF): dopo la conquista dell'intero Tigray, la coalizione ribelle EPRDF (guidata dal TPLF) sfonda in direzione del Wollo e del Gondar settentrionale minacciando le principali arterie verso Addis Abeba.`
          : `Maggio–Dicembre 1989 (PDRE — ${meta.labelIt}): dopo il fallito golpe militare di maggio contro Mengistu Haile Mariam e la perdita del Tigray a favore del TPLF/EPRDF, il regime della PDRE vacilla gravemente (bandiera statale ETH_1987).`,
      'Comintern',
      isTigray
        ? `Etiopia — Tigray Sotto Controllo EPRDF/TPLF (Evacuazione PDRE Feb 1989 · ETH_1987) — ${meta.labelIt}`
        : `People's Democratic Republic of Ethiopia (PDRE · Crisi 1989 · ETH_1987) — ${meta.labelIt}`
    );
  }
  if (s >= 65) {
    const isTigray = meta.id === 'ETTI' || meta.id === 'ETTI_NORTH_IT';
    const isAmhara = meta.id === 'ETAM';
    return makeResult(
      'ETH',
      isTigray
        ? `${meta.labelIt} — PDRE (Avanzata TPLF 1988 · Macallè Ancora Governativa Pre-Feb 1989 · ETH_1987)`
        : isAmhara
          ? `${meta.labelIt} — PDRE (Fronte Settentrionale Post-Afabet 1988 · ETH_1987)`
          : `Repubblica Democratica Popolare d'Etiopia — ${meta.labelIt} (PDRE · Post-Afabet 1988 · ETH_1987)`,
      isTigray
        ? `Marzo–Giugno / 31 Dicembre 1988 (${meta.labelIt} — Offensiva TPLF in Tigray): parallelamente al trionfo eritreo di Afabet (17–20 mar), il TPLF espande il controllo nel Tigray conquistando temporaneamente Axum, Adwa, Adigrat e Shire mentre Macallè rimane presidiata dalla PDRE di Mengistu fino al febbraio 1989 (bandiera ETH_1987).`
        : `17–20 Marzo / 31 Dicembre 1988 (PDRE — ${meta.labelIt}): la sconfitta nella decisiva Battaglia di Afabet in Eritrea contro l'EPLF aggrava la crisi militare del regime di Mengistu Haile Mariam mentre il TPLF avanza nel Tigray settentrionale (bandiera statale ETH_1987).`,
      'Comintern',
      isTigray
        ? `PDRE Etiopia (Offensiva TPLF 1988 · Macallè Ancora PDRE Pre-Feb 1989 · ETH_1987) — ${meta.labelIt}`
        : `People's Democratic Republic of Ethiopia (PDRE · Post-Afabet 1988 · ETH_1987) — ${meta.labelIt}`
    );
  }
  if (s >= 64) {
    const isNorthernFront = meta.id === 'ETTI' || meta.id === 'ETTI_NORTH_IT' || meta.id === 'ETAM';
    return makeResult(
      'ETH',
      isNorthernFront
        ? `${meta.labelIt} — PDRE (12 Set 1987 · Fronte TPLF in Tigray & Wollo · ETH_1987)`
        : `Repubblica Democratica Popolare d'Etiopia — ${meta.labelIt} (PDRE 12 Set 1987 · ETH_1987)`,
      isNorthernFront
        ? `12 Settembre – 31 Dicembre 1987 (${meta.labelIt} — PDRE & Fronte Settentrionale): sciolto formalmente il Derg il 12 settembre 1987 e proclamata la Repubblica Democratica Popolare d'Etiopia (PDRE · Mengistu Haile Mariam Presidente · bandiera ETH_1987), prosegue l'insurrezione armata del TPLF in Tigray e Wollo mentre l'Eritrea rimane contesa (pre-Battaglia di Afabet mar 1988).`
        : `12 Settembre – 31 Dicembre 1987 (PDRE — ${meta.labelIt}): dopo il referendum costituzionale di febbraio, il 12 settembre 1987 il Derg viene sciolto e nasce la Repubblica Democratica Popolare d'Etiopia (PDRE), Stato socialista monopartitico guidato dal WPE sotto il Presidente Mengistu Haile Mariam con la nuova bandiera statale ETH_1987.`,
      'Comintern',
      isNorthernFront
        ? `PDRE Etiopia (12 Set 1987 · ETH_1987 · Fronte TPLF Pre-Afabet 1988) — ${meta.labelIt}`
        : `People's Democratic Republic of Ethiopia (PDRE · Mengistu 12 Set 1987 · ETH_1987) — ${meta.labelIt}`
    );
  }
  if (s >= 61) {
    const isFamineCore = meta.id === 'ETTI' || meta.id === 'ETTI_NORTH_IT' || meta.id === 'ETAM';
    return makeResult(
      'ETH',
      isFamineCore
        ? `${meta.labelIt} — Catastrofica Carestia 1984 in Tigray & Wollo (Derg / WPE 10 Set 1984)`
        : `Etiopia Socialista — ${meta.labelIt} (Fondazione WPE 10 Set & Carestia 1984)`,
      isFamineCore
        ? `1984 (${meta.labelIt} — Carestia in Tigray e Wollo & Controinsurrezione TPLF): una devastante carestia aggrava le province settentrionali del Tigray e del Wollo (Amara) mentre il regime del Derg (che il 10 settembre 1984 fonda il Partito dei Lavoratori d'Etiopia WPE sotto Mengistu Haile Mariam) combatte il TPLF e subisce in Eritrea la caduta di Mersa Teklai per mano dell'EPLF.`
        : `10 Settembre – 31 Dicembre 1984 (Etiopia — ${meta.labelIt}): il regime militare di Mengistu Haile Mariam istituisce formalmente il Partito dei Lavoratori d'Etiopia (WPE) come partito unico marxista-leninista mentre il Paese affronta la drammatica carestia del 1984 e i fronti bellici in Tigray ed Eritrea.`,
      'Comintern',
      isFamineCore
        ? `Etiopia (Derg / WPE 10 Set 1984 · Carestia Tigray–Wollo & Fronte TPLF) — ${meta.labelIt}`
        : `Etiopia Socialista (Derg / WPE · Mengistu Haile Mariam · 1984) — ${meta.labelIt}`
    );
  }
  if (s >= 55) {
    if (meta.id === 'ETSO' || meta.id === 'ETSO_SOUTH_IT' || meta.id === 'ETOR_EAST_OGADEN') {
      return makeResult(
        'ETH',
        `${meta.labelIt} — Ogaden & Bale Riconquistati dall'Etiopia (Vittoria Jijiga 5 Mar · Ritiro Somalia 15 Mar 1978)`,
        `Gennaio – 31 Dicembre 1978 (${meta.labelIt} — Fine della Guerra dell'Ogaden): grazie al ponte aereo sovietico e a 15.000–17.000 soldati cubani, l'esercito etiopico spezza l'assedio di Harar e Dire Dawa (fine gennaio) e riconquista Jijiga il 5 marzo 1978. La Somalia ritira le truppe regolari oltre confine entro il 15 marzo 1978: al 31 dicembre 1978 il 100% dell'Ogaden e dell'Oromia orientale torna sotto sovranità dell'Etiopia (guerriglia residua WSLF nelle aree desertiche remote).`,
        'Neutrale',
        `Etiopia (Derg · Mengistu Haile Mariam · Ogaden Riconquistato Mar 1978) — ${meta.labelIt}`
      );
    }
    if (meta.id === 'ETHA' || meta.id === 'ETDD') {
      return makeResult(
        'ETH',
        `${meta.labelIt} — Assedio Somalo Spezzato (Controffensiva Etiope-Cubana Gen–Mar 1978)`,
        `Gennaio – 31 Dicembre 1978 (${meta.labelIt} — Liberazione di Harar & Dire Dawa): la controffensiva congiunta etiope-cubana sostenuta dai rifornimenti URSS rompe a fine gennaio 1978 l'assedio somalo/WSLF su Harar e Dire Dawa prima della riconquista di Jijiga (5 marzo 1978).`,
        'Neutrale',
        `Etiopia (Derg · Mengistu Haile Mariam · Fronte Orientale Liberato 1978) — ${meta.labelIt}`
      );
    }
    return makeResult(
      'ETH',
      `Etiopia (Derg · Vittoria nell'Ogaden & Controffensiva in Eritrea 1978) — ${meta.labelIt}`,
      `31 Dicembre 1978 (Etiopia — Derg di Mengistu Haile Mariam / ${meta.labelIt}): riconquistato al 100% l'Ogaden dopo il ritiro somalo del marzo 1978 (supporto URSS e Cuba) e riprese le principali città eritree (Asmara, Massaua, Keren 26–27 nov), il regime socialista militare consolida il potere ad Addis Abeba.`,
      'Neutrale',
      `Etiopia (Derg Militare Socialista · Presidente Mengistu Haile Mariam · 1978) — ${meta.labelIt}`
    );
  }
  if (s >= 54) {
    if (meta.id === 'ETSO' || meta.id === 'ETSO_SOUTH_IT' || meta.id === 'ETOR_EAST_OGADEN') {
      return makeResult(
        'SOM',
        `Ogaden & Bale Occupati (Somalia / WSLF — Picco Guerra dell'Ogaden, 31 Dic 1977) · ${meta.labelIt}`,
        `13 Luglio – 31 Dicembre 1977 (${meta.labelIt} — Picco Avanzata Somala / WSLF): l'esercito regolare somalo di Siad Barre e il Fronte di Liberazione della Somalia Occidentale (WSLF) conquistano Gode (luglio) e la base corazzata di Jijiga (12–14 set) sfondando il Passo di Marda. Al 31 dicembre 1977 la Somalia controlla ~90% dell'Ogaden e il Bale/Hararghe orientale assediando Harar e Dire Dawa (pre-controffensiva sovietico-cubana del gen–mar 1978; rottura Somalia–URSS nov 1977).`,
        'Neutrale',
        `Repubblica Democratica Somala / WSLF — Occupazione Militare dell'Ogaden (Siad Barre · Dic 1977) — ${meta.labelIt}`
      );
    }
    if (meta.id === 'ETHA' || meta.id === 'ETDD') {
      return makeResult(
        'ETH',
        `${meta.labelIt} — Guarnigione Etiope Assediata da Somalia/WSLF (Derg Mengistu · 31 Dic 1977)`,
        `Settembre – 31 Dicembre 1977 (${meta.labelIt} — Assedio di Harar & Dire Dawa): dopo la caduta di Jijiga (14 set) e del Passo di Marda, le truppe etiopiche resistono sotto stretto assedio somalo/WSLF difendendo Harar e Dire Dawa mentre il ponte aereo URSS–Cuba inizia a rafforzare Addis Abeba (pre-controffensiva 1978).`,
        'Neutrale',
        `Etiopia (Derg · Mengistu Haile Mariam · Caposaldo Assediato Dic 1977) — ${meta.labelIt}`
      );
    }
    return makeResult(
      'ETH',
      `Etiopia (Derg · Mengistu Haile Mariam · Terrore Rosso) — ${meta.labelIt}`,
      `3 Febbraio – 31 Dicembre 1977 (Etiopia — Presa del Potere di Mengistu Haile Mariam / ${meta.labelIt}): il 3 febbraio 1977 il ten. col. Mengistu Haile Mariam elimina il gen. Tafari Benti assumendo la presidenza del Derg e scatenando il «Terrore Rosso» (Qey Shibir). Attaccata dalla Somalia nell'Ogaden (lug) e assediata in Eritrea (EPLF/ELF), Addis Abeba riceve da novembre un massiccio ponte aereo militare dall'URSS e da Cuba (pre-controffensiva gen–mar 1978).`,
      'Neutrale',
      `Etiopia (Derg Militare Socialista · Presidente Mengistu Haile Mariam · 3 Feb 1977+) — ${meta.labelIt}`
    );
  }
  if (s >= 53) {
    return makeResult(
      'ETH',
      `Etiopia (Giunta Militare del Derg · Tafari Benti / Mengistu) — ${meta.labelIt}`,
      meta.step53Note ||
        `31 Dicembre 1976 (Etiopia — Derg / ${meta.labelIt}): il Consiglio Militare Amministrativo Provvisorio (Derg) guidato ancora dal Gen. Tafari Benti e da Mengistu Haile Mariam mantiene la bandiera tricolore senza Leone (ETH_1975) affrontando le tensioni interne ed eritree (prima dell'epurazione di Tafari Benti del 3 febbraio 1977 e della Guerra dell'Ogaden del luglio 1977).`,
      'Neutrale',
      `Etiopia (Derg Militare Socialista · Tafari Benti ancora Capo di Stato · Pre-Feb 1977) — ${meta.labelIt}`
    );
  }
  if (s >= 52) {
    return makeResult(
      'ETH',
      `Etiopia (Giunta Militare del Derg · Tricolore Senza Leone) — ${meta.labelIt}`,
      meta.step52Note ||
        `Settembre – 31 Dicembre 1975 (Etiopia — Derg / ${meta.labelIt}): il regime militare socialista guidato dal Gen. Tafari Benti e dal Magg. Mengistu Haile Mariam consolida le riforme agrarie e dal settembre 1975 rimuove definitivamente l'emblema del Leone di Giuda dal tricolore verde-giallo-rosso (bandiera ETH_1975).`,
      'Neutrale',
      `Etiopia (Derg Militare Socialista · Tafari Benti / Mengistu · Bandiera ETH_1975) — ${meta.labelIt}`
    );
  }
  if (s >= 51) {
    return makeResult(
      'ETH',
      `Etiopia (Giunta Militare del Derg) — ${meta.labelIt}`,
      meta.step51Note ||
        `Etiopia — Rivoluzione del Derg (${meta.labelIt} · 12 Settembre – 31 Dicembre 1974): il 12 settembre 1974 il Comitato Militare Coordinatore (Derg) depone l'Imperatore Hailé Selassié I abolendo la monarchia salomonica e avviando la trasformazione socialista (Gen. Aman Andom fino al «Sabato di Sangue» del 23 novembre, poi Brig. Gen. Tafari Benti e Magg. Mengistu Haile Mariam; bandiera ETH_1974 privata della corona imperiale).`,
      'Neutrale',
      `Etiopia (Derg Militare Socialista · Tafari Benti / Mengistu · Dal 12 Set 1974) — ${meta.labelIt}`
    );
  }
  if (s >= 50) {
    return makeResult(
      'ETH',
      `Impero d'Etiopia — ${meta.labelIt}`,
      meta.step50Note ||
        `Impero d'Etiopia (${meta.labelIt} · 31 Dicembre 1973): ultima fase del regno dell'Imperatore Hailé Selassié I (prima della rivoluzione del Derg del settembre 1974), segnata dalla crisi economica e dalla grave carestia nel Wollo e nel Tigrè e dalla guerriglia ELF/shifta ai confini.`,
      'Neutrale',
      `Ye’Ityōṗṗyā Nigūsa Negest Mengist — ${meta.labelIt} (Impero d'Etiopia · Pre-Derg 1974)`
    );
  }
  if (s >= 40) {
    return makeResult(
      'ETH',
      `Impero d'Etiopia — ${meta.labelIt}`,
      meta.step40_49Note ||
        `Impero d'Etiopia (${meta.labelIt} · Era OUA 1963+): dopo l'annessione dell'Eritrea come 14ª provincia (15 novembre 1962) e la fondazione dell'Organizzazione dell'Unità Africana ad Addis Abeba (25 maggio 1963), Hailé Selassié I esercita la piena sovranità imperiale su tutta l'Etiopia.`,
      'Neutrale',
      `Ye’Ityōṗṗyā Nigūsa Negest Mengist — ${meta.labelIt} (Impero d'Etiopia · Era OUA 1963–1972)`
    );
  }
  if (s >= 39) {
    return makeResult(
      'ETH',
      `Impero d'Etiopia — ${meta.labelIt}`,
      meta.step39Note ||
        `Impero d'Etiopia (${meta.labelIt} · Post-Annessione Eritrea 15 Nov 1962): sciolto lo statuto federale del 1952, l'Impero amministra direttamente tutte le province dall'altopiano abissino al Mar Rosso.`,
      'Neutrale',
      `Ye’Ityōṗṗyā Nigūsa Negest Mengist — ${meta.labelIt} (Stato Unitario · 15 Nov 1962)`
    );
  }
  if (s >= 29) {
    const fedNote =
      s >= 31 && meta.step31_38Note
        ? meta.step31_38Note
        : `Impero d'Etiopia (${meta.labelIt} · 15 Settembre 1952+): in attuazione della Risoluzione ONU 390 A(V), l'Eritrea è federata sotto la corona di Hailé Selassié I mentre le regioni dell'Impero consolidano l'ordinamento centrale.`;
    return makeResult(
      'ETH',
      `Impero d'Etiopia — ${meta.labelIt}`,
      fedNote,
      'Neutrale',
      `Impero d'Etiopia (Federazione Etiopia–Eritrea 1952–1962) — ${meta.labelIt}`
    );
  }

  // Steps 22–28 (DIC 1948 – GIU 1952): Restituzione Ogaden Sett 1948 & Dibattito ONU Eritrea
  return makeResult(
    'ETH',
    `Impero d'Etiopia — ${meta.labelIt}`,
    meta.step22Note,
    'Neutrale',
    `Ye’Ityōṗṗyā Nigūsa Negest Mengist (PM Makonnen Endelkachew) — ${meta.labelIt}`
  );
}
