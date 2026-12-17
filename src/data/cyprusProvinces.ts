/**
 * Censimento Geocartografico e Toponomastico di Precisione di Cipro (1936-1945)
 * Copertura esaustiva e rigorosa delle 11 entità territoriali di Cipro:
 * - 2 Basi Sovrane Britanniche: Akrotiri (UK_AKROTIRI) e Dhekelia (UK_DHEKELIA)
 * - 1 Fascia Centrale: Buffer Zone ONU / Corridoio della Mesaoria (CY_UN_BUFFER)
 * - 3 Distretti Settentrionali (futura TRNC): Kyrenia (CY_KYRENIA), Nicosia Nord (CY_NICOSIA_N), Famagosta Nord (CY_FAMAGUSTA_N)
 * - 5 Distretti Meridionali (Repubblica di Cipro): Nicosia Sud (CY_NICOSIA_S), Famagosta Sud (CY_FAMAGUSTA_S), Larnaca (CY_LARNACA), Limassol (CY_LIMASSOL), Paphos (CY_PAPHOS)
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

export interface CyprusProvinceDossier {
  id: string;
  modernName: string;
  districtName: string;
  getHistoricalName: (s: number) => string;
  getAdminTitle: (s: number) => string;
  getNote: (s: number) => string;
}

export const CYPRUS_PROVINCES_META: Record<string, CyprusProvinceDossier> = {
  UK_AKROTIRI: {
    id: 'UK_AKROTIRI',
    modernName: 'Akrotiri Sovereign Base Area (Episkopi & RAF Akrotiri)',
    districtName: 'Akrotiri SBA',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Akrotiri (Presidio Navale e Idrovolanti della Royal Navy)';
      if (s <= 7) return 'Akrotiri (Stazione d\'Allerta Antisommergibile della Mediterranean Fleet)';
      if (s <= 9) return 'Akrotiri (Roccaforte Aeronavale del Levante — Operazione Exporter)';
      if (s <= 12) return 'Akrotiri (Cardine Difensivo del Canale di Suez & Radar di Capo Gata)';
      if (s === 13) return 'Akrotiri (Testa di Ponte per la Campagna del Dodecaneso)';
      if (s <= 17) return 'Akrotiri (Base Aeronavale di Riorganizzazione dell\'Egeo Liberato)';
      return 'Akrotiri (Presidio Sovrano dell\'Impero Britannico nel Levante)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — Akrotiri Sovereign Base Area (Royal Navy Anchorage)';
      if (s <= 17) return 'British Armed Forces in the Mediterranean — Akrotiri & Episkopi Garrison';
      return 'Crown Colony of Cyprus — British Sovereign Base Area (WSBA Akrotiri & Episkopi)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Presidio strategico aeronavale e rada d'ancoraggio ausiliaria della Royal Navy nella penisola di Capo Gata e presso il lago salato; punto di vedetta e monitoraggio marittimo a salvaguardia delle rotte d'accesso orientali al Canale di Suez.";
      }
      if (s <= 7) {
        return "Con l'entrata in guerra dell'Italia (giugno 1940) e le incursioni della Regia Aeronautica dal Dodecaneso, il promontorio di Akrotiri e le scogliere di Capo Zevgari vengono presidiate da batterie d'artiglieria costiera e idrovolanti da ricognizione marittima.";
      }
      if (s <= 9) {
        return "Dopo la caduta di Creta (maggio 1941), Akrotiri viene fortificata d'urgenza contro possibili aviosbarchi tedeschi; funge da base d'appoggio per le squadriglie della RAF e le navi da guerra impiegate nell'Operazione Exporter per liberare Siria e Libano dal controllo di Vichy.";
      }
      if (s <= 12) {
        return "Durante la crisi di El Alamein e l'avanzata di Rommel in Egitto (1942), la base di Akrotiri costituisce il baluardo settentrionale a difesa del delta del Nilo, garantendo la scorta aeronavale ai convogli di rifornimento nel Levante.";
      }
      if (s === 13) {
        return "Settembre 1943: a seguito dell'armistizio di Cassibile, Akrotiri e la rada di Episkopi fungono da primaria base di partenza e rifornimento per i cacciatorpediniere britannici e le unità speciali (SBS, LRDG) lanciate nell'offensiva del Dodecaneso contro Kos, Leros e Samos.";
      }
      if (s <= 17) {
        return "Base di pattugliamento avanzato della Mediterranean Fleet per bonificare i campi minati nell'Egeo e intercettare le imbarcazioni della Wehrmacht in ritirata dalla Grecia continentale.";
      }
      return "Settembre 1945: definitiva affermazione del ruolo militare strategico di Akrotiri ed Episkopi come enclave sovrana permanente della Corona britannica (futura Western Sovereign Base Area istituita nel 1960).";
    },
  },

  UK_DHEKELIA: {
    id: 'UK_DHEKELIA',
    modernName: 'Dhekelia Sovereign Base Area (Ayios Nikolaos & Dhekelia Cantonment)',
    districtName: 'Dhekelia SBA',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Dhekelia (Accampamento Militare Coloniale & Baia di Larnaca)';
      if (s <= 7) return 'Dhekelia (Stazione Segnali di Ayios Nikolaos & Difesa Costiera)';
      if (s <= 9) return 'Dhekelia (Linea Trincerata Orientale & Staging per la Siria)';
      if (s <= 12) return 'Dhekelia (Centro d\'Intercettazione Radio e Decrittazione del Levante)';
      if (s === 13) return 'Dhekelia (Supporto Logistico all\'Offensiva nel Dodecaneso)';
      if (s <= 17) return 'Dhekelia (Centro Addestramento e Smistamento Forze Imperiali)';
      return 'Dhekelia (Base Sovrana di Telecomunicazioni e Presidio Permanente)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — Dhekelia Military Cantonment';
      if (s <= 17) return 'British Army Headquarters Cyprus — Dhekelia & Ayios Nikolaos Garrison';
      return 'Crown Colony of Cyprus — British Sovereign Base Area (ESBA Dhekelia & Ayios Nikolaos)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Vasto accampamento militare dell'esercito britannico (Dhekelia Cantonment) e centro nevralgico delle telecomunicazioni imperiali telegrafiche verso il Mandato di Palestina e l'Egitto.";
      }
      if (s <= 7) {
        return "Militarizzazione del perimetro costiero della baia di Larnaca con bunker e batterie antinave campali; la stazione radio di Ayios Nikolaos avvia l'ascolto sistematico del traffico marittimo e aereo italo-tedesco nel Levante.";
      }
      if (s <= 9) {
        return "Primavera-estate 1941: posa di linee trincerate e campi minati sulla costa contro sbarchi anfibi nemici; la base funge da concentramento logistico per i reggimenti di fanteria britannici destinati all'invasione della Siria di Vichy.";
      }
      if (s <= 12) {
        return "La stazione d'ascolto elettronico di Ayios Nikolaos opera in collegamento con i centri di decrittazione Ultra, fornendo segnalazioni tempestive sui convogli nemici diretti a Tobruk e Bengasi.";
      }
      if (s === 13) {
        return "Autunno 1943: Dhekelia supporta i commando britannici impegnati nella drammatica battaglia di Leros e Kos, garantendo le trasmissioni radio cifrate e il rimpiazzo di materiali d'armamento.";
      }
      if (s <= 17) {
        return "Campo d'istruzione avanzata e smistamento truppe del Commonwealth (compresi reparti indiani e ciprioti) destinate al fronte italiano e alle operazioni nei Balcani meridionali.";
      }
      return "Settembre 1945: consolidamento definitivo della Sovereign Base Area orientale (ESBA Dhekelia) come roccaforte di telecomunicazioni, intelligence elettronica e presidio militare permanente britannico.";
    },
  },

  CY_UN_BUFFER: {
    id: 'CY_UN_BUFFER',
    modernName: 'Zona Cuscinetto ONU / UNFICYP (Piana della Mesaoria & Nicosia)',
    districtName: 'Mesaoria / Linea Verde',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Cipro Centrale (Piana della Mesaoria & Corridoio di Nicosia)';
      if (s <= 7) return 'Cipro Centrale (Mobilitazione Rurale del Cyprus Regiment)';
      if (s <= 9) return 'Cipro Centrale (Linea Difensiva Campale Anti-Paracadutisti)';
      if (s <= 12) return 'Cipro Centrale (Granaio di Guerra e Snodo Logistico della Mesaoria)';
      if (s === 13) return 'Cipro Centrale (Corridoio Ferroviario dei Rifornimenti dell\'Egeo)';
      if (s <= 17) return 'Cipro Centrale (Allentamento della Censura & Riorganizzazione Politica)';
      return 'Cipro Centrale (Ritorno dei Reduci del Cyprus Regiment & Dopoguerra)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — Mesaoria Central Agricultural Corridor';
      if (s <= 17) return 'Crown Colony of Cyprus — Mesaoria & Nicosia Central Defence Sector';
      return 'Crown Colony of Cyprus — Mesaoria Central District (Futura Green Line / UNFICYP)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Fascia pianeggiante centrale della fertile piana della Mesaoria, asse viario e ferroviario di collegamento tra Nicosia e la costa orientale; sottoposta al ferreo controllo della Palmerocrazia dopo i moti filo-ellenici del 1931.";
      }
      if (s <= 7) {
        return "Migliaia di contadini greco-ciprioti e turco-ciprioti della piana si arruolano volontari nel neocostituito Cyprus Regiment, formando le celebri compagnie someggiate (Pack Transport) che si distingueranno per coraggio e resistenza fisica su tutti i fronti.";
      }
      if (s <= 9) {
        return "Maggio-agosto 1941: a seguito dell'aviosbarco tedesco a Creta (Unternehmen Merkur), la piana della Mesaoria viene disseminata di fossati anticarro, tralicci e ostacoli antialianti per impedire atterraggi di paracadutisti nemici a ridosso di Nicosia.";
      }
      if (s <= 12) {
        return "La Mesaoria opera a pieno regime come bacino di produzione granaria d'emergenza per sostenere le truppe alleate schierate nel Levante durante la battaglia d'arresto di El Alamein.";
      }
      if (s === 13) {
        return "Settembre 1943: la linea ferroviaria statale di Cipro (Cyprus Government Railway) che attraversa la Mesaoria trasporta giorno e notte tonnellate di proiettili d'artiglieria e munizionamento pesante verso i moli d'imbarco orientali.";
      }
      if (s <= 17) {
        return "I comitati rurali e le leghe contadine ottengono il ripristino di assemblee locali; prime mobilitazioni civili congiunte di lavoratori greci e turchi.";
      }
      return "Settembre 1945: rientro solenne dei soldati del Cyprus Regiment dai campi di battaglia d'Europa; la piana centrale rimane il cardine geografico ed economico dell'isola, su cui decenni dopo (1964-1974) si consoliderà la Zona Cuscinetto delle Nazioni Unite (UNFICYP Green Line).";
    },
  },

  CY_KYRENIA: {
    id: 'CY_KYRENIA',
    modernName: 'Kyrenia (Girne / Monti Pentadaktylos)',
    districtName: 'Kyrenia',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Kyrenia (Porto Storico & Castello del Pentadaktylos)';
      if (s <= 7) return 'Kyrenia (Vedetta Antiaerea sui Monti di Kyrenia)';
      if (s <= 9) return 'Kyrenia (Presidio Settentrionale & Supporto Operazione Exporter)';
      if (s <= 12) return 'Kyrenia (Base Clandestina del SOE & Caicchi per l\'Egeo Occupato)';
      if (s === 13) return 'Kyrenia (Trampolino per le Incursioni nel Dodecaneso)';
      if (s <= 17) return 'Kyrenia (Pattugliamento delle Acque Costiere dell\'Anatolia)';
      return 'Kyrenia (Girne — Riapertura dei Traffici Marittimi Costieri)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Kyrenia (Commissioner of Kyrenia)';
      if (s <= 17) return 'Crown Colony of Cyprus — Kyrenia Coastal & Mountain Defence Sector';
      return 'Crown Colony of Cyprus — District of Kyrenia (Futuro Settore TRNC / Girne)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Distretto settentrionale dominato dalla catena montuosa del Pentadaktylos e dall'antico porto fortificato di Kyrenia; sottoposto alle ordinanze restrittive del governatore Sir Richmond Palmer.";
      }
      if (s <= 7) {
        return "Postazioni di vedetta ottica sui castelli medievali di Sant'Ilario e Buffavento sorvegliano lo spazio aereo verso l'Anatolia e segnalano i bombardieri italiani decollati dalle basi di Rodi e Leros.";
      }
      if (s <= 9) {
        return "Giugno 1941: il piccolo porto di Kyrenia funge da base avanzata per motolance armate della Royal Navy impegnate nelle operazioni di blocco navale e sbarco in Siria e Libano contro il regime di Vichy.";
      }
      if (s <= 12) {
        return "Dal porto di Kyrenia salpano imbarcazioni clandestine (caicchi a vela) del SOE e dell'MI9 per infiltrare agenti, armi e apparecchi radio nella Grecia continentale e nelle isole dell'Egeo occupate dall'Asse.";
      }
      if (s === 13) {
        return "Autunno 1943: Kyrenia costituisce una delle teste di ponte settentrionali per i raid notturni dei commandos britannici dello Special Boat Squadron (SBS) verso Castelrosso e le Sporadi meridionali.";
      }
      if (s <= 17) {
        return "Sorveglianza delle acque territoriali antistanti la Turchia e intercettazione del traffico marittimo tedesco in ritirata verso il Pireo e Salonicco.";
      }
      return "Settembre 1945: fine dell'oscuramento bellico e ripristino delle rotte commerciali tradizionali; distretto settentrionale che in futuro costituirà il cuore della Repubblica Turca di Cipro del Nord.";
    },
  },

  CY_NICOSIA_N: {
    id: 'CY_NICOSIA_N',
    modernName: 'Nicosia Nord (Lefkoşa, Conca di Morphou & Enclave di Kokkina)',
    districtName: 'Nicosia Nord',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Nicosia Nord (Lefkoşa & Conca Agrumicola di Morphou)';
      if (s <= 7) return 'Nicosia Nord (Miniere di Rame CMC & Imbarco di Karavostasi)';
      if (s <= 9) return 'Nicosia Nord (Piste Aeree da Caccia della RAF a Morphou)';
      if (s <= 12) return 'Nicosia Nord (Estrazione Intensiva di Piriti e Rame di Skouriotissa)';
      if (s === 13) return 'Nicosia Nord (Allerta Strategica per le Operazioni nell\'Egeo)';
      if (s <= 17) return 'Nicosia Nord (Mobilitazione Sindacale Operaia a Morphou & Lefkoşa)';
      return 'Nicosia Nord (Lefkoşa & Morphou — Riconversione Civile Postbellica)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Nicosia (Northern & Morphou Sector)';
      if (s <= 17) return 'Crown Colony of Cyprus — Northern Nicosia & CMC Mining Defence Command';
      return 'Crown Colony of Cyprus — District of Nicosia North (Futuro Settore TRNC / Lefkoşa)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Vasto settore a nord delle mura veneziane comprendente la fertile piana agrumicola di Morphou (Güzelyurt), i giacimenti minerari della Cyprus Mines Corporation (CMC) a Skouriotissa e l'avamposto costiero di Kokkina (Erenköy).";
      }
      if (s <= 7) {
        return "Con l'entrata in guerra, i giacimenti di rame e piriti di Skouriotissa e Mavrovouni lavorano a pieno ritmo per fornire metalli strategici alle fabbriche d'armamenti britanniche, caricati sui mercantili al pontile di Karavostasi/Xeros.";
      }
      if (s <= 9) {
        return "Maggio 1941: allestimento di piste d'atterraggio d'emergenza della RAF nella piana di Morphou per i caccia Hurricane incaricati di difendere il cielo di Cipro contro i bombardieri della Luftwaffe.";
      }
      if (s <= 12) {
        return "Produzione mineraria strategica record; impiego di migliaia di minatori greco-ciprioti e turco-ciprioti che lavorano gomito a gomito nelle gallerie della CMC a sostegno dello sforzo bellico alleato.";
      }
      if (s === 13) {
        return "Settembre 1943: le stazioni d'avvistamento costiero del golfo di Morphou e Kokkina operano in stato d'allarme durante la battaglia aeronavale per il Dodecaneso.";
      }
      if (s <= 17) {
        return "Nascita delle prime grandi organizzazioni sindacali interetniche a Morphou e Lefkoşa, con storici scioperi congiunti per l'aumento delle paghe operaie e l'assistenza medica ai lavoratori.";
      }
      return "Settembre 1945: conclusione della Seconda Guerra Mondiale; rilancio delle esportazioni agrumicole di Morphou e ripresa del lavoro civile nella capitale e nelle miniere.";
    },
  },

  CY_FAMAGUSTA_N: {
    id: 'CY_FAMAGUSTA_N',
    modernName: 'Famagosta Nord (Gazimağusa, Salamina & Penisola di Karpass)',
    districtName: 'Famagusta Nord',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Famagosta Nord (Scalo Marittimo d\'Altura & Penisola di Karpass)';
      if (s <= 7) return 'Famagosta Nord (Raid dei Bombardieri della Regia Aeronautica)';
      if (s <= 9) return 'Famagosta Nord (Porto d\'Imbarco per l\'Invasione Alleata della Siria)';
      if (s <= 12) return 'Famagosta Nord (Faro di Capo Sant\'Andrea & Sorveglianza Levantina)';
      if (s === 13) return 'Famagosta Nord (Base d\'Attacco Navale per la Presa di Leros e Kos)';
      if (s <= 17) return 'Famagosta Nord (Polo di Riparazione Navale e Rifornimento Alleato)';
      return 'Famagosta Nord (Gazimağusa — Ritorno alla Prosperità Portuale)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Famagusta (Northern & Karpass Sector)';
      if (s <= 17) return 'Crown Colony of Cyprus — Royal Navy Naval Base Famagusta & Karpass Command';
      return 'Crown Colony of Cyprus — District of Famagusta North (Futuro Settore TRNC / Gazimağusa)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Principale porto d'altura e scalo ferroviario della colonia britannica, dominato dalle imponenti mura veneziane (Torre di Otello), dalle rovine classiche di Salamina e dalla penisola di Karpass.";
      }
      if (s <= 7) {
        return "Luglio-ottobre 1940: il porto di Famagosta e le banchine ferroviarie subiscono pesanti bombardamenti aerei da parte degli SM.79 della Regia Aeronautica decollati da Rodi; installazione di robuste batterie contraeree Bofors da 40 mm.";
      }
      if (s <= 9) {
        return "Giugno 1941: Famagosta è il principale scalo marittimo da cui salpano le truppe d'assalto australiane e della Francia Libera scortate dalla Royal Navy per l'Operazione Exporter contro le truppe fedeli a Vichy in Siria.";
      }
      if (s <= 12) {
        return "All'estremità della penisola di Karpass, il faro e la stazione radiogoniometrica di Capo Sant'Andrea sorvegliano il golfo di Alessandretta, impedendo a navi corsare nemiche di minacciare i porti petroliferi del Levante.";
      }
      if (s === 13) {
        return "Settembre-novembre 1943: Famagosta è la base marittima avanzata dei cacciatorpediniere britannici (HMS Faulknor, HMS Eclipse, HMS Hurworth) impegnati nella sanguinosa Campagna del Dodecaneso.";
      }
      if (s <= 17) {
        return "I cantieri di Famagosta lavorano senza sosta alla riparazione di navi da trasporto e dragamine impegnati nelle operazioni di liberazione delle isole greche.";
      }
      return "Settembre 1945: cessazione delle ostilità mondiali e riapertura delle banchine ai traffici mercantili civili mediterranei; solenne celebrazione per la vittoria alleata all'ombra delle mura veneziane.";
    },
  },

  CY_NICOSIA_S: {
    id: 'CY_NICOSIA_S',
    modernName: 'Nicosia Sud (Lefkosia, Sede Governatorato & Troodos Orientale)',
    districtName: 'Nicosia Sud',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Nicosia Sud (Government House & Sede del Governatorato Coloniale)';
      if (s <= 7) return 'Nicosia Sud (Quartier Generale Militare & Allestimento Rifugi)';
      if (s <= 9) return 'Nicosia Sud (Comando Difesa Cipro & Base Aerea RAF Nicosia)';
      if (s <= 12) return 'Nicosia Sud (Centro di Coordinamento Strategico per il Vicino Oriente)';
      if (s === 13) return 'Nicosia Sud (Stato Maggiore per le Operazioni nel Dodecaneso)';
      if (s <= 17) return 'Nicosia Sud (Prime Elezioni Municipali & Riforme di Sir Charles Woolley)';
      return 'Nicosia Sud (Lefkosia — Celebrazione della Vittoria & Prospettive Nazionali)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — Government House Nicosia (Sir Richmond Palmer)';
      if (s <= 17) return 'British Middle East Command — Cyprus District HQ (Government House)';
      return 'Crown Colony of Cyprus — District of Nicosia South (Capitale della Repubblica di Cipro)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Centro politico dell'isola a Government House; il governatore Sir Richmond Palmer esercita un rigido regime autoritario (Palmerocrazia) con assemblea legislativa sospesa e ferrea censura a seguito della rivolta dell'ottobre 1931.";
      }
      if (s <= 7) {
        return "Con lo scoppio delle ostilità, a Nicosia viene istituito il Quartier Generale delle Forze Armate; costruzione di trincee paraschegge attorno alle mura storiche e allestimento dei rifugi sotterranei per la popolazione civile.";
      }
      if (s <= 9) {
        return "Primavera 1941: il Generale Sir Henry Maitland Wilson insedia a Nicosia il comando unificato delle forze imperiali; espansione imponente della base aerea di RAF Nicosia, presidiata da squadriglie di Hurricane per la difesa aerea dell'isola.";
      }
      if (s <= 12) {
        return "Nicosia ospita gli ufficiali di collegamento delle forze greche in esilio, della Francia Libera e dei servizi segreti britannici (MI6/SOE) che coordinano la rete clandestina nel Mediterraneo orientale.";
      }
      if (s === 13) {
        return "Settembre 1943: Government House è in costante contatto con Il Cairo e Churchill per pianificare le missioni aeree e marittime verso Kos, Leros e Samos dopo l'armistizio di Cassibile.";
      }
      if (s <= 17) {
        return "Il nuovo governatore Sir Charles Woolley avvia riforme distensive: riapertura delle elezioni municipali, legalizzazione del partito AKEL e concessione di maggiori libertà civili ai cittadini ciprioti.";
      }
      return "Settembre 1945: conclusione della guerra; Nicosia celebra la vittoria con solenni parate del Cyprus Regiment; ripresa aperta e vibrante delle aspirazioni greche per l'Enosis e della comunità turco-cipriota per la salvaguardia dei propri diritti.";
    },
  },

  CY_FAMAGUSTA_S: {
    id: 'CY_FAMAGUSTA_S',
    modernName: 'Famagosta Sud (Paralimni, Ayia Napa & Capo Greco)',
    districtName: 'Famagusta Sud',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Famagosta Sud (Comunità Costiera di Paralimni & Ayia Napa)';
      if (s <= 7) return 'Famagosta Sud (Postazione d\'Avvistamento Ottico di Capo Greco)';
      if (s <= 9) return 'Famagosta Sud (Fortificazioni Campali sulle Baie di Ayia Napa)';
      if (s <= 12) return 'Famagosta Sud (Pattugliamento Antisommergibile del Litorale)';
      if (s === 13) return 'Famagosta Sud (Ridosso Temporaneo per le Motosiluranti Alleate)';
      if (s <= 17) return 'Famagosta Sud (Rifornimento Agricolo dei Presidi Militari)';
      return 'Famagosta Sud (Paralimni — Ripresa dell\'Agricoltura e della Pesca)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Famagusta (Southern Rural Sector)';
      if (s <= 17) return 'Crown Colony of Cyprus — Cape Greco Coastal Watch & Paralimni Sector';
      return 'Crown Colony of Cyprus — District of Famagusta South (Futuro Settore Famagosta Libera)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Promontorio sud-orientale dell'isola compreso tra Capo Greco, le comunità rurali di Paralimni e Deryneia e il villaggio peschereccio attorno al monastero veneziano di Ayia Napa.";
      }
      if (s <= 7) {
        return "Il faro e le scogliere a picco di Capo Greco ospitano vedette ottiche della Royal Navy che sorvegliano il mare aperto verso Beirut e Haifa per segnalare la rotta di aerei o unità di superficie nemiche.";
      }
      if (s <= 9) {
        return "Maggio 1941: stesura di reticolati difensivi sulle calette sabbiose di Ayia Napa e Protaras per scongiurare colpi di mano o infiltrazioni di incursori della Xª Flottiglia MAS o incursori tedeschi.";
      }
      if (s <= 12) {
        return "Monitoraggio continuo delle acque costiere per prevenire attacchi di sommergibili nemici contro i piccoli convogli di cabotaggio diretti ai porti egiziani.";
      }
      if (s === 13) {
        return "Le baie riparate di Capo Greco offrono ancoraggio notturno d'emergenza alle motosiluranti (MTB) della Royal Navy impiegate nelle operazioni nel Dodecaneso.";
      }
      if (s <= 17) {
        return "Le cooperative agricole di Paralimni incrementano la produzione delle celebri patate rosse per sostenere le razioni alimentari delle guarnigioni militari dell'isola.";
      }
      return "Settembre 1945: smantellamento delle difese litoranee; ritorno della pace costiera nel settore che decenni più tardi costituirà la zona di Famagosta Libera della Repubblica di Cipro.";
    },
  },

  CY_LARNACA: {
    id: 'CY_LARNACA',
    modernName: 'Larnaca (Larnaka Port, Saline & Enclave di Ormidhia/Xylotymbou)',
    districtName: 'Larnaca',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Larnaca (Scalo Mercantile Consolare & Lago Salato di Kition)';
      if (s <= 7) return 'Larnaca (Incursioni della Regia Aeronautica sui Depositi di Nafta)';
      if (s <= 9) return 'Larnaca (Rada d\'Ancoraggio per l\'Invasione di Siria e Libano)';
      if (s <= 12) return 'Larnaca (Scorta ai Convogli Petroliferi del Canale di Suez)';
      if (s === 13) return 'Larnaca (Ospedale Militare e Smistamento Feriti dell\'Egeo)';
      if (s <= 17) return 'Larnaca (Riapertura delle Linee Mercantili con Egitto e Levante)';
      return 'Larnaca (Larnaka — Riconversione Civile e Riconsegna dei Moli)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Larnaca (Commissioner of Larnaca)';
      if (s <= 17) return 'Crown Colony of Cyprus — Larnaca Port & Oil Depot Defence Sector';
      return 'Crown Colony of Cyprus — District of Larnaca (Repubblica di Cipro)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Antico porto consolare e polo mercantile della costa meridionale, rinomato per le saline e la moschea di Hala Sultan Tekke; punto di transito commerciale con l'Egitto e la Siria.";
      }
      if (s <= 7) {
        return "Estate-autunno 1940: i bombardieri italiani SM.79 attaccano a più riprese i serbatoi di nafta e i moli commerciali di Larnaca; rischieramento di cannoni contraerei e reti parasiluro all'imbocco della rada.";
      }
      if (s <= 9) {
        return "Giugno 1941: la rada protetta di Larnaca accoglie navi da guerra e dragamine della Royal Navy e della Royal Australian Navy a supporto dell'offensiva alleata in Siria contro le forze di Vichy.";
      }
      if (s <= 12) {
        return "Punto di sosta obbligato per le navi cisterna che trasportano petrolio raffinato da Haifa verso le stazioni navali di Malta e Alessandria.";
      }
      if (s === 13) {
        return "Autunno 1943: le strutture ospedaliere civili e militari di Larnaca vengono mobilitate per curare centinaia di soldati e marinai britannici feriti negli scontri per la difesa di Leros e Kos.";
      }
      if (s <= 17) {
        return "Riapertura progressiva dei traffici marittimi passeggeri e commerciali con Haifa, Beirut e Port Said.";
      }
      return "Settembre 1945: fine della guerra; riconsegna delle banchine militari alla gestione commerciale civile e festeggiamenti popolari sul lungomare delle Finikoudes.";
    },
  },

  CY_LIMASSOL: {
    id: 'CY_LIMASSOL',
    modernName: 'Limassol (Lemesos Port, Vigneti del Troodos & Distillerie)',
    districtName: 'Limassol',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Limassol (Polo Portuale Mercantile & Vigneti del Troodos)';
      if (s <= 7) return 'Limassol (Attacchi Aerei Italiani & Mobilitazione Industriale)';
      if (s <= 9) return 'Limassol (Nodo Logistico per la 50ª Divisione Fanteria Britannica)';
      if (s <= 12) return 'Limassol (Cantiere di Riparazione Navale per Unità Ausiliarie)';
      if (s === 13) return 'Limassol (Base d\'Appoggio Navale per le Operazioni nell\'Egeo)';
      if (s <= 17) return 'Limassol (Culla del Movimento Operaio & Manifestazioni Democratiche)';
      return 'Limassol (Lemesos — Riconversione Industriale e Ritorno dei Reggimenti)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Limassol (Commissioner of Limassol)';
      if (s <= 17) return 'Crown Colony of Cyprus — Limassol Port & Industrial Defence Command';
      return 'Crown Colony of Cyprus — District of Limassol (Repubblica di Cipro)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Principale polo industriale, vinicolo ed esportatore dell'isola, affacciato sulla baia di Akrotiri e sostenuto dalla produzione delle distillerie (KEO) e dalla lavorazione del carrubo.";
      }
      if (s <= 7) {
        return "La città e le fabbriche portuali subiscono allarmi aerei e bombardamenti della Regia Aeronautica; le cantine e le industrie alimentari convertono la produzione per rifornire le razioni d'emergenza del Middle East Command.";
      }
      if (s <= 9) {
        return "Giugno 1941: Limassol è il perno logistico per lo spiegamento della 50ª Divisione di Fanteria (Northumbrian) e delle brigate australiane pronte a respingere sbarchi tedeschi.";
      }
      if (s <= 12) {
        return "Le officine meccaniche e le banchine di Limassol effettuano riparazioni rapide su dragamine, motolance e pattugliatori costieri alleati impegnati nella guerra antisommergibile.";
      }
      if (s === 13) {
        return "Settembre 1943: le motosiluranti della Royal Navy fanno tappa a Limassol prima di salpare per intercettare i convogli navali tedeschi nel Canale di Caso e nelle Cicladi meridionali.";
      }
      if (s <= 17) {
        return "Riconosciuta come la roccaforte del sindacalismo operaio di Cipro, la città è teatro di storiche adunate per il suffragio universale e la revoca definitiva delle leggi d'emergenza coloniale.";
      }
      return "Settembre 1945: fine della guerra; accoglienza trionfale della cittadinanza per i battaglioni del Cyprus Regiment di ritorno dai fronti d'Italia e d'oltremare.";
    },
  },

  CY_PAPHOS: {
    id: 'CY_PAPHOS',
    modernName: 'Paphos (Pafos, Polis Chrysochous & Penisola di Akamas)',
    districtName: 'Paphos',
    getHistoricalName: (s: number) => {
      if (s < 5) return 'Paphos (Distretto Occidentale, Foreste Demaniali & Monastero di Kykkos)';
      if (s <= 7) return 'Paphos (Produzione Forestale Bellica & Posto di Guardia Costiera)';
      if (s <= 9) return 'Paphos (Ridotto Montano del Troodos & Difesa a Oltranza)';
      if (s <= 12) return 'Paphos (Stazioni Radar Mobili della RAF sul Promontorio di Akamas)';
      if (s === 13) return 'Paphos (Sorveglianza dell\'Armistizio Italiano e delle Rotte di Rodi)';
      if (s <= 17) return 'Paphos (Addestramento alla Guerra Alpina e Anfibia di Reparti d\'Élite)';
      return 'Paphos (Pafos — Ritorno alla Pace Rurale e Benedizione dei Monasteri)';
    },
    getAdminTitle: (s: number) => {
      if (s < 5) return 'Crown Colony of Cyprus — District of Paphos (Commissioner of Paphos)';
      if (s <= 17) return 'Crown Colony of Cyprus — Paphos & Akamas Mountain Redoubt Command';
      return 'Crown Colony of Cyprus — District of Paphos (Repubblica di Cipro)';
    },
    getNote: (s: number) => {
      if (s < 5) {
        return "Distretto montano e costiero occidentale esteso tra Nea Paphos, Polis e la selvaggia penisola di Akamas; custode dei grandi boschi di pino e cedro di Cipro e dei monasteri storici di Kykkos e San Neofito.";
      }
      if (s <= 7) {
        return "I boscaioli di Paphos abbattono e lavorano tonnellate di legname strategico inviato ai cantieri ferroviari e militari del fronte egiziano; vedette costiere sorvegliano il mare aperto verso Rodi.";
      }
      if (s <= 9) {
        return "Maggio 1941: nei piani difensivi del Middle East Command, i contrafforti rocciosi e le gole boscose di Paphos sono designate come 'Ridotto di Guerriglia' in cui le forze imperiali avrebbero continuato la resistenza in caso di caduta delle coste.";
      }
      if (s <= 12) {
        return "Sulla cima delle scogliere di Akamas la RAF installa stazioni radar mobili segrete per intercettare i bombardieri a lungo raggio della Luftwaffe provenienti dalla Grecia e da Creta.";
      }
      if (s === 13) {
        return "Settembre 1943: le stazioni di Paphos monitorano l'uscita delle unità della Regia Marina dai porti del Dodecaneso dopo la proclamazione dell'armistizio per garantire il passaggio sicuro verso porti controllati dagli Alleati.";
      }
      if (s <= 17) {
        return "Le scogliere impervie di Akamas e le valli della foresta di Paphos fungono da campo d'addestramento estremo per i commando dell'SBS e del Long Range Desert Group destinati a missioni nei Balcani.";
      }
      return "Settembre 1945: conclusione vittoriosa della guerra mondiale; solenni cerimonie di rendimento di grazie a Kykkos e ripresa delle tradizionali attività marinare e agricole.";
    },
  },
};

export function isCyprusProvince(id: string): boolean {
  return (
    id === 'UK_AKROTIRI' ||
    id === 'UK_DHEKELIA' ||
    id.startsWith('CY_') ||
    id === 'CY000'
  );
}

export function getCyprusStep32Dossier(cleanId: string, fallbackName?: string, step: number = 32): {
  name: string;
  adminTitle: string;
  note: string;
} {
  const up = cleanId.toUpperCase().trim();
  const dossier = CYPRUS_PROVINCES_META[up];
  const baseName = dossier?.districtName || dossier?.modernName || fallbackName || (up === 'CY000' ? 'Cyprus' : up);
  const isMilEnclave = up === 'UK_AKROTIRI' || up === 'UK_DHEKELIA';
  if (step >= 61) {
    if (isMilEnclave) {
      return {
        name: `${baseName} (Sovereign Base Areas Britanniche — Basi Sovrane UK Invariate · Cipro Divisa Dic 1984)`,
        adminTitle: 'British Sovereign Base Areas of Akrotiri and Dhekelia (Sovranità UK Invariata · Supporto UNFICYP · Dic 1984)',
        note: `31 Dicembre 1984 (Akrotiri e Dhekelia — Regno Unito): le basi sovrane britanniche restano sotto piena sovranità del Regno Unito in appoggio alla missione UNFICYP.`,
      };
    }
    const isOccupiedNorth = up === 'CY_KYRENIA' || up === 'CY_NICOSIA_N' || up === 'CY_FAMAGUSTA_N';
    if (isOccupiedNorth) {
      return {
        name: `${baseName} — Repubblica Turca di Cipro del Nord (TRNC · Nuova Bandiera Bianca TRNC_1984 7 Mar 1984)`,
        adminTitle: 'Kuzey Kıbrıs Türk Cumhuriyeti (TRNC — Pres. Rauf Denktaş · Bandiera TRNC_1984 dal 7 Mar · Ris. ONU 550)',
        note: `7 Marzo – 31 Dicembre 1984 (${baseName} — Repubblica Turca di Cipro del Nord / TRNC): il 7 marzo 1984 la TRNC adotta la propria bandiera ufficiale bianca con mezzaluna e due bande rosse (TRNC_1984) sostituendo il vessillo turco del 1983. Riconosciuta esclusivamente dalla Turchia, viene nuovamente condannata dalla Risoluzione CdS ONU 550 (11 maggio 1984).`,
      };
    }
    if (up === 'CY_UN_BUFFER') {
      return {
        name: `Linea Verde / Linea Attila — Zona Cuscinetto ONU (UNFICYP · Ris. ONU 550 · Dic 1984)`,
        adminTitle: 'Zona Cuscinetto delle Nazioni Unite a Cipro (UNFICYP Green Line · Ris. CdS 550 · Dic 1984)',
        note: `31 Dicembre 1984 (Linea Verde UNFICYP): la forza ONU presidia la fascia smilitarizzata tra la Repubblica Turca di Cipro del Nord (TRNC) e la Repubblica di Cipro a sud.`,
      };
    }
    return {
      name: `${baseName} — Repubblica di Cipro (Governo Costituzionale Spyros Kyprianou · Ris. ONU 550 Anti-TRNC 1984)`,
      adminTitle: 'Repubblica di Cipro — Governo Costituzionale (Pres. Spyros Kyprianou · Sud Linea Verde Dic 1984)',
      note: `31 Dicembre 1984 (Repubblica di Cipro — ${baseName}): il governo costituzionale di Nicosia ottiene la Risoluzione CdS ONU 550 (11 maggio 1984) contro gli scambi diplomatici tra Turchia e TRNC.`,
    };
  }
  if (step >= 60) {
    if (isMilEnclave) {
      return {
        name: `${baseName} (Sovereign Base Areas Britanniche — Basi Sovrane UK Invariate · Cipro Divisa Dic 1983)`,
        adminTitle: 'British Sovereign Base Areas of Akrotiri and Dhekelia (Sovranità UK Invariata · Supporto UNFICYP · Dic 1983)',
        note: `31 Dicembre 1983 (Akrotiri e Dhekelia — Regno Unito): le basi sovrane britanniche restano sotto piena sovranità del Regno Unito in appoggio alla missione UNFICYP dopo la proclamazione unilaterale della TRNC a nord (15 nov 1983).`,
      };
    }
    const isOccupiedNorth = up === 'CY_KYRENIA' || up === 'CY_NICOSIA_N' || up === 'CY_FAMAGUSTA_N';
    if (isOccupiedNorth) {
      return {
        name: `${baseName} — Repubblica Turca di Cipro del Nord (TRNC · Proclamata 15 Nov 1983 · Riconosciuta Solo da Turchia)`,
        adminTitle: 'Kuzey Kıbrıs Türk Cumhuriyeti (TRNC — Pres. Rauf Denktaş · Ris. ONU 541 · Bandiera Turchia Pre-Mar 1984)',
        note: `15 Novembre – 31 Dicembre 1983 (${baseName} — Repubblica Turca di Cipro del Nord / TRNC): il 15 novembre 1983 la leadership turco-cipriota guidata da Rauf Denktaş abolisce lo Stato Federato Turco di Cipro e proclama unilateralmente la Repubblica Turca di Cipro del Nord nel 36,2% settentrionale dell'isola. Riconosciuta esclusivamente dalla Turchia e dichiarata giuridicamente nulla dalla Risoluzione CdS ONU 541 (18 novembre 1983), la TRNC utilizza ancora la bandiera della Repubblica di Turchia fino al 7 marzo 1984.`,
      };
    }
    if (up === 'CY_UN_BUFFER') {
      return {
        name: `Linea Verde / Linea Attila — Zona Cuscinetto ONU (UNFICYP · Post-Proclamazione TRNC Nov 1983)`,
        adminTitle: 'Zona Cuscinetto delle Nazioni Unite a Cipro (UNFICYP Green Line · Ris. CdS 541 · Dic 1983)',
        note: `31 Dicembre 1983 (Linea Verde UNFICYP): la forza ONU presidia la fascia smilitarizzata tra la Repubblica Turca di Cipro del Nord (TRNC, condannata dalla Ris. 541) e la Repubblica di Cipro a sud.`,
      };
    }
    return {
      name: `${baseName} — Repubblica di Cipro (Governo Costituzionale Spyros Kyprianou · Ris. ONU 541 Anti-TRNC 1983)`,
      adminTitle: 'Repubblica di Cipro — Governo Costituzionale (Pres. Spyros Kyprianou · Sud Linea Verde Dic 1983)',
      note: `31 Dicembre 1983 (Repubblica di Cipro — ${baseName}): il governo costituzionale internazionale di Nicosia ottiene il sostegno della Risoluzione CdS ONU 541 (18 novembre 1983) che respinge come giuridicamente nulla la secessione unilaterale della TRNC a nord.`,
    };
  }
  if (step >= 52) {
    if (isMilEnclave) {
      return {
        name: `${baseName} (Sovereign Base Areas Britanniche — Basi Sovrane UK Invariate · Cipro Divisa Dic 1975)`,
        adminTitle: 'British Sovereign Base Areas of Akrotiri and Dhekelia (Sovranità UK Invariata · Supporto UNFICYP · Dic 1975)',
        note: `31 Dicembre 1975 (Akrotiri e Dhekelia — Regno Unito): le basi sovrane britanniche restano sotto piena sovranità del Regno Unito in appoggio alla missione UNFICYP sull'isola divisa.`,
      };
    }
    const isOccupiedNorth = up === 'CY_KYRENIA' || up === 'CY_NICOSIA_N' || up === 'CY_FAMAGUSTA_N';
    if (isOccupiedNorth) {
      return {
        name: `${baseName} — Stato Federato Turco di Cipro (Proclamato 13 Feb 1975 · Occupazione Militare Turchia)`,
        adminTitle: 'Repubblica di Turchia / Stato Federato Turco di Cipro (Rauf Denktaş · Proclamato 13 Feb 1975 · Non Riconosciuto)',
        note: `13 Febbraio – 31 Dicembre 1975 (${baseName} — Stato Federato Turco di Cipro): nella zona settentrionale (36% dell'isola) occupata militarmente dalla Turchia, il 13 febbraio 1975 Rauf Denktaş proclama lo Stato Federato Turco di Cipro (riconosciuto solo da Ankara; Linea Verde UNFICYP a sud).`,
      };
    }
    if (up === 'CY_UN_BUFFER') {
      return {
        name: `Linea Verde / Linea Attila — Zona Cuscinetto ONU (UNFICYP · Cipro Divisa Dic 1975)`,
        adminTitle: 'Zona Cuscinetto delle Nazioni Unite a Cipro (UNFICYP Green Line · Dic 1975)',
        note: `31 Dicembre 1975 (Linea Verde UNFICYP): la forza ONU continua a presidiare la fascia smilitarizzata tra lo Stato Federato Turco di Cipro a nord e la Repubblica di Cipro a sud.`,
      };
    }
    return {
      name: `${baseName} — Repubblica di Cipro (Governo Costituzionale Makarios III · Accordi di Vienna 1975)`,
      adminTitle: 'Repubblica di Cipro — Governo Costituzionale (Pres. Arcivescovo Makarios III · Sud Linea Verde 1975)',
      note: `31 Dicembre 1975 (Repubblica di Cipro — ${baseName}): il governo costituzionale guidato da Makarios III controlla il settore meridionale oltre la Linea Verde e i negoziati intercomunitari di Vienna sullo scambio di popolazioni.`,
    };
  }
  if (step >= 51) {
    if (isMilEnclave) {
      return {
        name: `${baseName} (Sovereign Base Areas Britanniche — Basi Sovrane UK Invariate · Cipro Divisa Dic 1974)`,
        adminTitle: 'British Sovereign Base Areas of Akrotiri and Dhekelia (Sovranità UK Invariata · Supporto UNFICYP · Dic 1974)',
        note: `31 Dicembre 1974 (Akrotiri e Dhekelia — Regno Unito): le due basi sovrane britanniche (WSBA Akrotiri ed ESBA Dhekelia) restano invariate sotto piena sovranità del Regno Unito e accolgono migliaia di sfollati e truppe ONU UNFICYP dopo la partizione di Cipro (Operazione Attila, lug–ago 1974).`,
      };
    }
    const isOccupiedNorth = up === 'CY_KYRENIA' || up === 'CY_NICOSIA_N' || up === 'CY_FAMAGUSTA_N';
    if (isOccupiedNorth) {
      const district1974 =
        up === 'CY_KYRENIA'
          ? '100% del distretto di Kyrenia (Girne · sbarco Pentemili 20 Lug 1974)'
          : up === 'CY_NICOSIA_N'
          ? 'metà settentrionale del distretto di Nicosia (Nicosia Nord, aeroporto di Tymbou/Ercan, Morphou/Güzelyurt & Lefka)'
          : 'circa l’85% del distretto di Famagosta (penisola del Karpas e città di Famagosta con il quartiere di Varosha recintato e disabitato)';
      return {
        name: `${baseName} — Cipro Settentrionale Occupata (Turchia · Operazione Attila / Amm. Autonoma Turco-Cipriota Ott 1974)`,
        adminTitle: 'Repubblica di Turchia — Occupazione Militare & Amministrazione Autonoma Turco-Cipriota (1° Ott 1974 · Linea Attila)',
        note: `Luglio – 31 Dicembre 1974 (Cipro Settentrionale Occupata — ${baseName}): dopo il golpe greco-cipriota di Nikos Sampson (15 lug), le due offensive turche dell'Operazione Attila (20 lug e 14–16 ago) occupano il 36,2% settentrionale dell'isola includendo ${district1974}. Dal 1° ottobre opera l'Amministrazione Autonoma Turco-Cipriota sotto protezione militare turca (bandiera della Repubblica di Turchia; la bandiera bianca della TRNC sarà adottata solo nel 1984; nessun Stato Federato prima del feb 1975).`,
      };
    }
    if (up === 'CY_UN_BUFFER') {
      return {
        name: `Linea Verde / Linea Attila — Zona Cuscinetto ONU (UNFICYP · Partizione di Cipro Dic 1974)`,
        adminTitle: 'Zona Cuscinetto delle Nazioni Unite a Cipro (UNFICYP Green Line — Cessate il Fuoco 16 Ago 1974)',
        note: `16 Agosto – 31 Dicembre 1974 (Linea Verde / Linea Attila — UNFICYP): fascia smilitarizzata estesa da Kato Pyrgos/Morphou attraverso il centro storico di Nicosia fino a Famagosta-Dhekelia, presidiata dai caschi blu ONU (UNFICYP) a separazione delle linee turche a nord e della Guardia Nazionale della Repubblica di Cipro a sud.`,
      };
    }
    const southDetail =
      up === 'CY_FAMAGUSTA_S'
        ? 'fascia meridionale di Famagosta rimasta libera (Ayia Napa / Paralimni, c.ca 15% del distretto) mentre la città di Famagosta e Varosha a nord sono occupate dalla Turchia'
        : up === 'CY_NICOSIA_S'
        ? 'metà meridionale del distretto di Nicosia (inclusa Nicosia Sud capitale costituzionale)'
        : up === 'CY_LARNACA'
        ? 'circa il 95% del distretto di Larnaca sotto governo costituzionale di Nicosia (adiacente a Dhekelia UK e alla Linea Verde)'
        : `100% del distretto di ${baseName} sotto governo costituzionale della Repubblica di Cipro`;
    return {
      name: `${baseName} — Repubblica di Cipro (Governo Costituzionale Makarios III · Post-Attila Dic 1974)`,
      adminTitle: 'Repubblica di Cipro — Governo Costituzionale (Pres. Makarios III rientrato 7 Dic 1974 · Sud Linea Verde)',
      note: `Luglio – 31 Dicembre 1974 (Repubblica di Cipro — ${baseName}): dopo il fallito golpe di Nikos Sampson (15–23 lug) e l'invasione turca dell'Operazione Attila (20 lug – 16 ago, oltre 160.000 sfollati greco-ciprioti verso sud), l'Arcivescovo Makarios III rientra il 7 dicembre guidando ${southDetail}.`,
    };
  }
  if (step >= 44) {
    if (isMilEnclave) {
      return {
        name: `${baseName} (Sovereign Base Areas Britanniche — Accordo 1960 · Basi RAF/UNFICYP · Dic 1967)`,
        adminTitle: 'British Sovereign Base Areas of Akrotiri and Dhekelia (Sovranità UK · Supporto UNFICYP · Dic 1967)',
        note: `31 Dicembre 1967 (Akrotiri e Dhekelia — Regno Unito): le due basi sovrane britanniche restano sotto piena sovranità UK mentre l'isola attraversa la crisi di Kophinou (15 nov) e la nascita dell'Amministrazione Provvisoria Turco-Cipriota (28 dic).`,
      };
    }
    const isTurkishEnclave = up === 'CY_NICOSIA_N' || up === 'CY_KYRENIA' || up === 'CY_FAMAGUSTA_N';
    const enclave1967 =
      up === 'CY_UN_BUFFER'
        ? 'Linea Verde di Nicosia presidiata dai caschi blu UNFICYP tra la Repubblica di Cipro e le enclavi turco-cipriote.'
        : isTurkishEnclave
        ? "Enclave turco-cipriota formalizzata il 28 dicembre 1967 sotto l'Amministrazione Provvisoria Turco-Cipriota (Fazıl Küçük / Rauf Denktaş) dopo gli scontri di Kophinou (15 nov) e il ritiro forzato delle truppe greche di Grivas."
        : "Territorio sotto governo della Repubblica di Cipro (Pres. Arcivescovo Makarios III); dopo la crisi di Kophinou (15 nov 1967), la giunta di Atene ritira la divisione greca e il 28 dicembre i turco-ciprioti formalizzano l'Amministrazione Provvisoria nelle enclavi.";
    return {
      name: isTurkishEnclave
        ? `${baseName} — Repubblica di Cipro · Amministrazione Provvisoria Turco-Cipriota (28 Dic 1967)`
        : `${baseName} — Repubblica di Cipro (Crisi Kophinou Nov · Amm. Provv. Turco-Cipriota 28 Dic 1967)`,
      adminTitle: isTurkishEnclave
        ? 'Repubblica di Cipro (De Jure) · Enclavi Amministrazione Provvisoria Turco-Cipriota (28 Dic 1967 · UNFICYP)'
        : 'Repubblica di Cipro — Presidente Arcivescovo Makarios III (Post-Kophinou · UNFICYP · Dic 1967)',
      note: `28–31 Dicembre 1967 (Cipro — ${baseName}): ${enclave1967}`,
    };
  }
  if (step >= 41) {
    if (isMilEnclave) {
      return {
        name: `${baseName} (Sovereign Base Areas Britanniche — Accordo Istitutivo 1960 · Basi RAF/UNFICYP 1964)`,
        adminTitle: 'British Sovereign Base Areas of Akrotiri and Dhekelia (Sovranità UK — Supporto Logistico UNFICYP 1964)',
        note: `31 Dicembre 1964 (Akrotiri e Dhekelia — Regno Unito): le due enclavi militari sovrane restano sotto piena sovranità britannica (` + "'UK'" + `), fungendo da snodo logistico per le truppe britanniche e la forza ONU UNFICYP dispiegata sull'isola dal marzo 1964.`,
      };
    }
    const enclaveNote =
      up === 'CY_UN_BUFFER'
        ? 'Zona Cuscinetto & Linea Verde di Nicosia (tracciata a fine 1963 / presidiata dai caschi blu ONU UNFICYP dal marzo 1964 per separare i quartieri greco-ciprioti da quelli turco-ciprioti).'
        : up === 'CY_NICOSIA_N'
        ? 'Include l’enclave armata turco-cipriota di Nicosia Nord / Gönyeli-Boğaz lungo la direttrice verso Kyrenia, presidiata dalla TMT con separazione lungo la Linea Verde UNFICYP.'
        : up === 'CY_KYRENIA'
        ? 'Comprende l’enclave strategica turco-cipriota del Castello di Sant’Ilarione e del passo di Aghirda/Boğaz sui monti Pentadaktylos.'
        : up === 'CY_NICOSIA_S' || up === 'CY_PAPHOS'
        ? 'Nel settore occidentale si trovano le enclavi fortificate turco-cipriote di Kokkina (Erenköy — bombardata dall’aviazione turca nell’agosto 1964 durante la crisi militare) e di Lefka.'
        : 'Nel settore sorgono enclavi urbane turco-cipriote protette dalle forze UNFICYP (quartieri di Famagosta/Larnaca/Limassol) sotto la cornice giuridica della Repubblica di Cipro.';
    return {
      name: `${baseName} — Repubblica di Cipro (Crisi 1964 · Linea Verde UNFICYP & Enclavi Armate Turco-Cipriote)`,
      adminTitle: 'Repubblica di Cipro (Pres. Makarios III · Missione ONU UNFICYP Mar 1964 · Enclavi Armate Turco-Cipriote)',
      note: `31 Dicembre 1964 (Repubblica di Cipro — Crisi Intercomunitaria & Enclavi): dopo gli scontri del dicembre 1963 ("Natale di Sangue"), il Consiglio di Sicurezza ONU istituisce la missione UNFICYP (Ris. 186, 4 marzo 1964) lungo la Linea Verde. ${enclaveNote}`,
    };
  }
  if (step >= 37) {
    return {
      name: isMilEnclave
        ? `${baseName} (Sovereign Base Areas di Akrotiri e Dhekelia — Sovranità Britannica Trattato 16 Ago 1960)`
        : `${baseName} — Repubblica di Cipro (Indipendenza 16 Agosto 1960 · Pres. Arcivescovo Makarios III)`,
      adminTitle: isMilEnclave
        ? 'British Sovereign Base Areas of Akrotiri and Dhekelia (Treaty of Establishment 16 Aug 1960 — UK)'
        : 'Repubblica di Cipro (Kypros / Kıbrıs) — Pres. Makarios III · V.P. Fazıl Küçük (ONU 20 Set 1960)',
      note: isMilEnclave
        ? `16 Agosto – 31 Dicembre 1960 (Sovereign Base Areas of Akrotiri and Dhekelia — Impero Britannico): in forza del Trattato di Istituzione del 16 agosto 1960 che sancisce l'indipendenza della Repubblica di Cipro, il Regno Unito mantiene la piena sovranità territoriale sulle enclavi militari strategiche di Akrotiri e Dhekelia nel Mediterraneo orientale (RAF Akrotiri).`
        : `16 Agosto – 31 Dicembre 1960 (Repubblica di Cipro Sovrana): in attuazione degli Accordi di Zurigo e Londra, il 16 agosto 1960 cessa la Colonia della Corona britannica e nasce la Repubblica di Cipro indipendente con capitale Nicosia (Presidente Arcivescovo greco-cipriota Makarios III, Vicepresidente turco-cipriota Fazıl Küçük, Trattato di Garanzia di Regno Unito, Grecia e Turchia; 99°/85° gruppo ONU il 20 settembre 1960; bandiera CYP_1960 con sagoma color rame e ramoscelli d'ulivo disegnata da İsmet Güney). Le basi di Akrotiri e Dhekelia restano sotto sovranità britannica.`,
    };
  }
  if (step >= 36) {
    return {
      name: isMilEnclave
        ? `${baseName} (Basi Sovrane Britanniche di Cipro — Accordi di Zurigo/Londra 19 Feb 1959)`
        : `${baseName} — Colonia della Corona di Cipro in Transizione all'Indipendenza (Accordi Zurigo/Londra 19 Feb · Makarios III 13 Dic 1959)`,
      adminTitle: "Crown Colony of Cyprus (Transizione all'Indipendenza 16 Ago 1960 · Accordi Zurigo-Londra 19 Feb · Pres. Eletto Makarios III 13 Dic 1959)",
      note: `19 Febbraio – 31 Dicembre 1959 (Cipro Britannica in Transizione all'Indipendenza): il 19 febbraio 1959 Regno Unito, Grecia, Turchia e i rappresentanti greco-ciprioti (Arcivescovo Makarios III) e turco-ciprioti (Fazıl Küçük) firmano gli Accordi di Zurigo e Londra per la futura Repubblica di Cipro. Cessa la guerriglia dell'EOKA (tregua di marzo 1959), viene formalmente revocato lo Stato d'Emergenza il 4 dicembre e il 13 dicembre 1959 Makarios III viene eletto primo Presidente (al 31 dic 1959 Cipro resta tuttavia ancora Colonia della Corona britannica in transizione fino all'indipendenza del 16 agosto 1960; Blue Ensign CYP_1922).`,
    };
  }
  return {
    name: isMilEnclave
      ? `${baseName} (British Military Enclave in Cyprus — Stato d'Emergenza EOKA 26 Nov 1955)`
      : `${baseName} — Crown Colony of Cyprus (Insurrezione Armata Anticoloniale EOKA dal 1° Aprile & Stato d'Emergenza 26 Novembre 1955)`,
    adminTitle: "British Empire — Crown Colony of Cyprus (Stato d'Emergenza EOKA 26 Nov 1955 · Gov. Field Marshal Sir John Harding)",
    note: `31 Dicembre 1955 (Cipro Britannica — Campagna EOKA & Stato d'Emergenza): dal 1° aprile 1955 l'organizzazione clandestina greco-cipriota EOKA (Ethniki Organosis Kyprion Agoniston) guidata dal Col. Georgios Grivas ("Dighenis") con la guida politica dell'Arcivescovo Makarios III lancia la lotta armata anticoloniale per l'unione alla Grecia (Enosis). Fallita la Conferenza Tripartita di Londra tra Regno Unito, Grecia e Turchia (ago–set 1955), il 26 novembre 1955 il nuovo Governatore maresciallo Sir John Harding proclama lo Stato d'Emergenza formale su tutta l'isola (${baseName} resta sotto amministrazione coloniale dell'Impero Britannico).`,
  };
}

export function resolveCyprusProvince(ft: any, s: number): ResolvedTerritory {
  const p = ft.properties || {};
  const cleanId = String(ft.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
  const dossier = CYPRUS_PROVINCES_META[cleanId];

  const fac: FactionType = s >= 4 ? 'Alleati' : 'Neutrale';

  if (s >= 60) {
    const info = getCyprusStep32Dossier(cleanId, p.NAME || p.shapeName, s);
    const upId = cleanId.toUpperCase().trim();
    if (upId === 'UK_AKROTIRI' || upId === 'UK_DHEKELIA') {
      return makeResult('UK', info.name, info.note, 'Alleati', info.adminTitle);
    }
    if (upId === 'CY_KYRENIA' || upId === 'CY_NICOSIA_N' || upId === 'CY_FAMAGUSTA_N') {
      return makeResult('TRNC', info.name, info.note, 'Neutrale', info.adminTitle);
    }
    return makeResult('CYP', info.name, info.note, 'Neutrale', info.adminTitle);
  }

  if (s >= 51) {
    const info = getCyprusStep32Dossier(cleanId, p.NAME || p.shapeName, s);
    const upId = cleanId.toUpperCase().trim();
    if (upId === 'UK_AKROTIRI' || upId === 'UK_DHEKELIA') {
      return makeResult('UK', info.name, info.note, 'Alleati', info.adminTitle);
    }
    if (upId === 'CY_KYRENIA' || upId === 'CY_NICOSIA_N' || upId === 'CY_FAMAGUSTA_N') {
      return makeResult('TUR', info.name, info.note, 'Alleati', info.adminTitle);
    }
    return makeResult('CYP', info.name, info.note, 'Neutrale', info.adminTitle);
  }

  if (s >= 37) {
    const info = getCyprusStep32Dossier(cleanId, p.NAME || p.shapeName, s);
    const upId = cleanId.toUpperCase().trim();
    const isMilEnclave = upId === 'UK_AKROTIRI' || upId === 'UK_DHEKELIA';
    return isMilEnclave
      ? makeResult('UK', info.name, info.note, 'Alleati', info.adminTitle)
      : makeResult('CYP', info.name, info.note, 'Neutrale', info.adminTitle);
  }

  if (s >= 32) {
    const info = getCyprusStep32Dossier(cleanId, p.NAME || p.shapeName, s);
    return makeResult('UK', info.name, info.note, fac, info.adminTitle);
  }

  if (dossier) {
    return makeResult(
      'UK',
      dossier.getHistoricalName(s),
      dossier.getNote(s),
      fac,
      dossier.getAdminTitle(s)
    );
  }

  // Fallback for CY000 or generic Cyprus
  return makeResult(
    'UK',
    s >= 5 ? 'Cyprus (Crown Colony — Presidio Britannico in Guerra)' : 'Cyprus (Crown Colony of Cyprus — Sotto Palmerocrazia)',
    s >= 5
      ? 'Colonia della Corona britannica nel Mediterraneo orientale, perno strategico di supporto navale e aereo per le operazioni alleate in Medio Oriente e Nordafrica.'
      : 'Colonia della Corona britannica sotto la ferrea amministrazione autoritaria del governatore Sir Richmond Palmer.',
    fac,
    'Crown Colony of Cyprus'
  );
}
