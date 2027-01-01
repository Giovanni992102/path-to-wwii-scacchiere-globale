/**
 * Dettaglio Geocartografico, Istituzionale e Toponomastico Storico:
 * - Sette Emirati della Costa della Tregua (Emirati Arabi Uniti & Ras al-Khaimah): 1936–1971
 * - Undici Governatorati del Sultanato di Mascate e Oman / Sultanato dell'Oman: 1936–1971
 *
 * Ogni entità traccia governanti locali, giurisdizione della British Political Residency in the
 * Persian Gulf (Bushehr -> Manama 1946–47), trattati petroliferi, conflitti regionali
 * (Crisi di Buraimi 1952–55, Guerra del Jebel Akhdar 1954–59, Ribellione del Dhofar 1965–71),
 * riconoscimento di Fujairah (1952), ritiro britannico East of Suez (1968), golpe Qaboos (1970),
 * indipendenza EAU & secessione iniziale di Ras al-Khaimah / occupazione iraniana delle Tunb (1971).
 */

import { ResolvedTerritory, FactionType } from '../types';

export interface GulfProvincePhase {
  minStep: number;
  o?: string;
  title: string;
  adminEntity: string;
  note: string;
}

export interface GulfProvinceSpec {
  id: string;
  countryGroup: 'UAE' | 'RAK' | 'OMAN';
  shortName: string;
  capital: string;
  getTimeline: (gulfJurisdictionNote: string) => GulfProvincePhase[];
}

function makeResult(
  o: string,
  name: string,
  note: string,
  fac: FactionType,
  adminEntity: string
): ResolvedTerritory {
  return { o, name, note, fac, adminEntity };
}

export const GULF_PROVINCES_META: Record<string, GulfProvinceSpec> = {
  // =========================================================================
  // 1–7. EMIRATI ARABI UNITI (EAU) & EMIRATO DI RAS AL-KHAIMAH
  // =========================================================================
  HIST_XX_TRUCIAL_OMAN_2: {
    id: 'HIST_XX_TRUCIAL_OMAN_2',
    countryGroup: 'UAE',
    shortName: 'Abu Dhabi',
    capital: 'Abu Dhabi',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Abu Dhabi (Capitale Federale · Federazione a 7 Emirati Completata 10 Feb 1972)',
        adminEntity: 'United Arab Emirates (Abu Dhabi) — Pres. Sceicco Zayed bin Sultan Al Nahyan (7 Emirati · ARE_1971)',
        note: "10 Febbraio – 31 Dicembre 1972 (Emirato di Abu Dhabi — Capitale degli EAU Uniti): con l'adesione di Ras al-Khaimah del 10 febbraio 1972, si completa l'unione dei sette emirati negli Emirati Arabi Uniti sotto la Presidenza dello Sceicco Zayed bin Sultan Al Nahyan ad Abu Dhabi (l'exclave di Al Ain / Buraimi resta polo interno della federazione).",
      },
      {
        minStep: 48,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Abu Dhabi (Capitale Federale · 2 Dic 1971)',
        adminEntity: 'United Arab Emirates (Abu Dhabi) — Pres. Sceicco Zayed bin Sultan Al Nahyan (2 Dic 1971)',
        note: "2–31 Dicembre 1971 (Emirato di Abu Dhabi — Capitale degli Emirati Arabi Uniti): allo scadere dei trattati di protettorato britannico (1° dic), Abu Dhabi guida la nascita della federazione degli Emirati Arabi Uniti (2 dic 1971) con i sei emirati federati (Abu Dhabi, Dubai, Sharjah, Ajman, Umm al-Quwain, Fujairah; esclusa Ras al-Khaimah fino al feb 1972). Lo Sceicco Zayed bin Sultan Al Nahyan assume la Presidenza federale; ammissione all'ONU (9 dic) e bandiera federale ARE_1971.",
      },
      {
        minStep: 45,
        title: 'Trucial States — Emirato di Abu Dhabi (Sceicco Zayed & Consiglio Stati della Tregua 1968–1971)',
        adminEntity: 'Emirate of Abu Dhabi — Sceicco Zayed bin Sultan Al Nahyan (Trucial States Council · TRUC_1968)',
        note: `1968–1971 (Emirato di Abu Dhabi — Ritiro "East of Suez" & Progetto Federale): dopo l'annuncio britannico di ritiro militare dal Golfo Persico entro il 1971 (16 gen 1968), lo Sceicco Zayed bin Sultan Al Nahyan firma con Rashid di Dubai l'Accordo di Unione di Al Samih (18 feb 1968) avviando i negoziati per la federazione degli emirati sotto l'insegna federale TRUC_1968. La produzione petrolifera di Murban/Bab e Umm Shaif trasforma rapidamente Abu Dhabi nel fulcro finanziario del Golfo.${gulfNote}`,
      },
      {
        minStep: 43,
        title: 'Trucial States — Emirato di Abu Dhabi (Ascesa di Sceicco Zayed bin Sultan Al Nahyan, 6 Ago 1966)',
        adminEntity: 'Emirate of Abu Dhabi — Sceicco Zayed bin Sultan Al Nahyan (dal 6 Ago 1966 · Al-Ain & Capitale)',
        note: `6 Agosto 1966–1967 (Emirato di Abu Dhabi — Transizione di Zayed): sostenuto dalla famiglia Al Nahyan e dal consenso britannico, il governatore di Al Ain Sceicco Zayed bin Sultan Al Nahyan depone pacificamente il fratello Shakhbut (6 agosto 1966) e avvia la prima modernizzazione infrastrutturale finanziata dalle esportazioni petrolifere di Das Island e Jebel Dhanna.${gulfNote}`,
      },
      {
        minStep: 35,
        title: 'Trucial States — Emirato di Abu Dhabi (Scoperte Petrolifere Offshore Umm Shaif 1958 & Esportazione 1962)',
        adminEntity: 'Emirate of Abu Dhabi — Sceicco Shakhbut bin Sultan Al Nahyan (ADMA / ADPC · Das Island)',
        note: `1958–1965 (Emirato di Abu Dhabi — Era del Petrolio): nel 1958 la compagnia ADMA scopre il giacimento sottomarino di Umm Shaif al largo di Das Island, seguito nel 1959 dal giacimento terrestre di Bab/Murban (PDTC/ADPC). Nel luglio 1962 parte la prima petroliera commerciale da Das Island, inaugurando la trasformazione economica dell'emirato sotto lo Sceicco Shakhbut bin Sultan Al Nahyan.${gulfNote}`,
      },
      {
        minStep: 29,
        title: 'Trucial States — Emirato di Abu Dhabi (Crisi di Buraimi 1952–1955 & Oasi di Al Ain)',
        adminEntity: 'Emirate of Abu Dhabi — Sceicco Shakhbut bin Sultan Al Nahyan (Al Ain: Zayed bin Sultan)',
        note: `1952–1957 (Emirato di Abu Dhabi — Frontiera di Buraimi & Al Ain): mentre nell'oasi orientale di Al Ain governa Sceicco Zayed bin Sultan Al Nahyan, nell'agosto 1952 una spedizione saudita occupa Hamasa nel contiguo bacino di Buraimi. Dopo il fallimento dell'arbitrato di Ginevra, il 26 ottobre 1955 i Trucial Oman Levies guidati da ufficiali britannici ripristinano il controllo anglo-emiratino e delimitano la frontiera tra Al Ain (Abu Dhabi) e Buraimi (Oman).${gulfNote}`,
      },
      {
        minStep: 19,
        title: 'Trucial States — Emirato di Abu Dhabi (Concessioni Petrolifere & Foreign Office, 1947–1951)',
        adminEntity: 'Emirate of Abu Dhabi — Sceicco Shakhbut bin Sultan Al Nahyan (British Residency Manama)',
        note: `1947–1951 (Emirato di Abu Dhabi — Dopoguerra): dopo la crisi delle perle coltivate e il trasferimento della giurisdizione dal Raj britannico al Foreign Office di Londra, lo Sceicco Shakhbut bin Sultan Al Nahyan negozia le dispute di confine meridionali con l'Arabia Saudita e i diritti di prospezione della PDTC nell'entroterra di Liwa e lungo il litorale del Khor al-Udaid.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Trucial States — Emirato di Abu Dhabi (Protettorato Britannico · Sceicco Shakhbut Al Nahyan)',
        adminEntity: 'Trucial States — Emirate of Abu Dhabi (Sceicco Shakhbut bin Sultan Al Nahyan · PDTC 1939)',
        note: `1936–1945 (Emirato di Abu Dhabi — Costa della Tregua): retto dallo Sceicco Shakhbut bin Sultan Al Nahyan (al potere dal 1928) con base costiera sull'isola di Abu Dhabi e nelle oasi interne di Liwa e Al Ain. L'11 gennaio 1939 Abu Dhabi concede alla Petroleum Development (Trucial Coast) una concessione petrolifera di 75 anni; durante la Seconda Guerra Mondiale la pesca delle perle subisce il collasso dei mercati mentre le acque dell'emirato sono pattugliate dalla Royal Navy.${gulfNote}`,
      },
    ],
  },

  HIST_XX_TRUCIAL_DUBAI: {
    id: 'HIST_XX_TRUCIAL_DUBAI',
    countryGroup: 'UAE',
    shortName: 'Dubai',
    capital: 'Dubai',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Dubai (Co-Fondatore & Vicepresidenza · 7 Emirati Uniti 1972)',
        adminEntity: 'United Arab Emirates (Dubai) — Sceicco Rashid bin Saeed Al Maktoum (Vicepres. & Primo Ministro EAU)',
        note: "10 Febbraio – 31 Dicembre 1972 (Emirato di Dubai — Stato Federato degli EAU): sotto il Vicepresidente e Primo Ministro federale Sceicco Rashid bin Saeed Al Maktoum, Dubai consolida il ruolo commerciale e portuale di Port Rashid all'interno degli Emirati Arabi Uniti ora estesi a tutti e sette gli emirati (inclusa Ras al-Khaimah dal 10 febbraio).",
      },
      {
        minStep: 48,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Dubai (Co-Fondatore & Vicepresidenza · 2 Dic 1971)',
        adminEntity: 'United Arab Emirates (Dubai) — Sceicco Rashid bin Saeed Al Maktoum (Vicepres. & Primo Ministro EAU)',
        note: "2–31 Dicembre 1971 (Emirato di Dubai — Stato Federato degli EAU): l'emiro Rashid bin Saeed Al Maktoum porta Dubai nella federazione sovrana degli Emirati Arabi Uniti assumendo la carica di Vicepresidente e Primo Ministro federale accanto a Zayed di Abu Dhabi. Polo commerciale e aeroportuale del Basso Golfo, Dubai integra i proventi del giacimento offshore di Fateh nello sviluppo di Port Rashid.",
      },
      {
        minStep: 45,
        title: 'Trucial States — Emirato di Dubai (Accordo di Al Samih 1968 · Polo Commerciale & Petrolio Fateh)',
        adminEntity: 'Emirate of Dubai — Sceicco Rashid bin Saeed Al Maktoum (Trucial States Council · TRUC_1968)',
        note: `1968–1971 (Emirato di Dubai — Verso la Federazione): il 18 febbraio 1968 lo Sceicco Rashid bin Saeed Al Maktoum sigla con Zayed bin Sultan ad Al Samih la prima unione bilaterale aperta agli emirati del Golfo. Nel settembre 1969 iniziano le esportazioni petrolifere dal giacimento offshore di Fateh mentre proseguono i lavori del grande porto di acque profonde di Port Rashid.${gulfNote}`,
      },
      {
        minStep: 35,
        title: 'Trucial States — Emirato di Dubai (Sceicco Rashid bin Saeed Al Maktoum · Scoperta Fateh 1966)',
        adminEntity: 'Emirate of Dubai — Sceicco Rashid bin Saeed Al Maktoum (dal 9 Set 1958 · DPC Offshore)',
        note: `Settembre 1958–1967 (Emirato di Dubai — Modernizzazione di Rashid): alla morte di Saeed bin Maktoum (9 set 1958), il figlio Rashid bin Saeed Al Maktoum diventa sovrano dopo aver guidato da reggente il dragaggio del Dubai Creek, l'apertura dell'aeroporto di Dubai (1960) e la costruzione delle infrastrutture idriche ed elettriche. Nel giugno 1966 la Dubai Petroleum Company scopre il primo grande giacimento petrolifero offshore di Fateh.${gulfNote}`,
      },
      {
        minStep: 19,
        title: 'Trucial States — Emirato di Dubai (Hub Mercantile del Golfo & Political Agency 1954)',
        adminEntity: 'Emirate of Dubai — Sceicco Saeed bin Maktoum Al Maktoum (Reggente Rashid bin Saeed)',
        note: `1947–1957 (Emirato di Dubai — Ascesa Commerciale): con il trasferimento a Dubai della British Political Agency per gli Stati della Tregua da Sharjah (1954), il porto franco sul Creek si impone come principale scalo mercantile, aurifero e marittimo tra l'India, l'Iran e la penisola arabica sotto la guida operativa di Rashid bin Saeed Al Maktoum.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Trucial States — Emirato di Dubai (Movimento Riformista del Majlis 1938–39 & Sceicco Saeed)',
        adminEntity: 'Trucial States — Emirate of Dubai (Sceicco Saeed bin Maktoum Al Maktoum)',
        note: `1936–1945 (Emirato di Dubai — Majlis del 1938 & Anni di Guerra): governato dallo Sceicco Saeed bin Maktoum Al Maktoum. Tra l'ottobre 1938 e il marzo 1939 i notabili mercantili guidati da Mani bin Rashid impongono un breve Consiglio Legislativo riformista (Majlis di Dubai), sciolto nel marzo 1939 da Saeed e dal reggente Rashid con sostegno britannico. Negli anni bellici il commercio sul Creek compensa il tracollo delle perle.${gulfNote}`,
      },
    ],
  },

  HIST_XX_TRUCIAL_SHARJAH: {
    id: 'HIST_XX_TRUCIAL_SHARJAH',
    countryGroup: 'UAE',
    shortName: 'Sharjah',
    capital: 'Sharjah',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Sharjah (Membro Federato · Ascesa di Sceicco Sultan bin Muhammad Al Qasimi 25 Gen 1972)',
        adminEntity: 'United Arab Emirates (Sharjah) — Sceicco Sultan bin Muhammad Al Qasimi (dal 25 Gen 1972)',
        note: "25 Gennaio – 31 Dicembre 1972 (Emirato di Sharjah — Transizione al Consiglio Supremo): dopo il tentativo di colpo di Stato e l'uccisione dell'emiro Khalid il 24 gennaio 1972 ad opera di Saqr bin Sultan, l'esercito federale EAU ristabilisce l'ordine e il 25 gennaio il Consiglio Supremo nomina nuovo emiro lo Sceicco Sultan bin Muhammad Al Qasimi. L'isola di Abu Musa resta co-gestita con occupazione militare iraniana della metà nord.",
      },
      {
        minStep: 48,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Sharjah (Membro Fondatore · Crisi Abu Musa 30 Nov 1971)',
        adminEntity: 'United Arab Emirates (Sharjah) — Sceicco Khalid bin Mohammad Al Qasimi (2 Dic 1971)',
        note: "2–31 Dicembre 1971 (Emirato di Sharjah — Ingresso negli EAU & Isola di Abu Musa): il 29–30 novembre 1971 l'emirato firma un controverso memorandum con l'Iran su Abu Musa che precede lo sbarco militare iraniano sulla parte settentrionale dell'isola (30 nov), mentre cessa la storica base RAF Sharjah. Il 2 dicembre 1971 lo Sceicco Khalid bin Mohammad Al Qasimi aderisce agli Emirati Arabi Uniti mantenendo le exclave orientali sul Golfo dell'Oman (Khor Fakkan, Kalba, Dibba al-Hisn) e Nahwa in territorio omanita.",
      },
      {
        minStep: 42,
        title: 'Trucial States — Emirato di Sharjah (Deposizione di Saqr 1965 · Sceicco Khalid Al Qasimi & RAF)',
        adminEntity: 'Emirate of Sharjah — Sceicco Khalid bin Mohammad Al Qasimi (dal 24 Giu 1965 · RAF Sharjah)',
        note: `Giugno 1965–1971 (Emirato di Sharjah — Transizione Filo-Federale): nel giugno 1965 le autorità britanniche depongono lo Sceicco Saqr bin Sultan Al Qasimi per le sue aperture al nazionalismo arabo nasseriano e alla Lega Araba, insediando il cugino Khalid bin Mohammad Al Qasimi. La base RAF Sharjah e il quartier generale dei Trucial Oman Scouts restano il perno militare britannico nel Golfo fino al novembre 1971.${gulfNote}`,
      },
      {
        minStep: 29,
        title: 'Trucial States — Emirato di Sharjah (Sceicco Saqr II Al Qasimi · Reintegrazione di Kalba 1952)',
        adminEntity: 'Emirate of Sharjah — Sceicco Saqr bin Sultan Al Qasimi (1951–1965 · Kalba Riunificata 1952)',
        note: `1952–1964 (Emirato di Sharjah — Riunificazione di Kalba & Quartier Generale Scouts): nel 1952 il Regno Unito pone fine all'autonomia separata dello sceiccato di Kalba reincorporandolo nell'Emirato di Sharjah sotto il nuovo sovrano Sceicco Saqr bin Sultan Al Qasimi (asceso nel 1951). A Sharjah opera il comando centrale dei Trucial Oman Levies/Scouts e dal 1952 si riunisce il Trucial States Council.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Trucial States — Emirato di Sharjah (Scalo Strategico RAF & Imperial Airways Al Mahatta, 1936–1951)',
        adminEntity: 'Trucial States — Emirate of Sharjah (Sceicco Sultan bin Saqr Al Qasimi II · British Residency Agent)',
        note: `1936–1951 (Emirato di Sharjah — Cardine Aeronautico & Sede del Residency Agent): sotto lo Sceicco Sultan bin Saqr Al Qasimi II (1924–1951), Sharjah ospita la storica stazione fortificata di Al Mahatta (aperta nel 1932 per Imperial Airways tra Londra e l'India) e la residenza dell'Agente politico locale britannico. Durante la Seconda Guerra Mondiale la base RAF Sharjah è snodo essenziale per i voli alleati e il rifornimento di convogli aerei tra Egitto, Persia e Raj Indiano.${gulfNote}`,
      },
    ],
  },

  HIST_XX_TRUCIAL_AJMAN: {
    id: 'HIST_XX_TRUCIAL_AJMAN',
    countryGroup: 'UAE',
    shortName: 'Ajman',
    capital: 'Ajman',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Ajman (Stato Federato · Federazione a 7 Emirati 1972)',
        adminEntity: 'United Arab Emirates (Ajman) — Sceicco Rashid bin Humaid Al Nuaimi III (EAU · 1972)',
        note: "1972 (Emirato di Ajman — Stato Federato degli EAU): confermato membro del Consiglio Supremo federale sotto lo Sceicco Rashid bin Humaid Al Nuaimi III negli Emirati Arabi Uniti completi dei sette emirati dopo l'ingresso di Ras al-Khaimah (10 feb 1972).",
      },
      {
        minStep: 48,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Ajman (Membro Fondatore degli EAU · 2 Dic 1971)',
        adminEntity: 'United Arab Emirates (Ajman) — Sceicco Rashid bin Humaid Al Nuaimi III (2 Dic 1971)',
        note: "2–31 Dicembre 1971 (Emirato di Ajman — Stato Federato degli EAU): l'anziano emiro Rashid bin Humaid Al Nuaimi III (al governo ininterrottamente dal 1928) firma l'atto costitutivo degli Emirati Arabi Uniti il 2 dicembre 1971, conferendo al più piccolo dei sette emirati e alle sue exclave agricole interne di Masfout e Manama piena partecipazione alla federazione sovrana.",
      },
      {
        minStep: 45,
        title: 'Trucial States — Emirato di Ajman (Negoziati Federali & Trucial States Council 1968–1971)',
        adminEntity: 'Emirate of Ajman — Sceicco Rashid bin Humaid Al Nuaimi III (Trucial States Council · TRUC_1968)',
        note: `1968–1971 (Emirato di Ajman — Sostegno alla Federazione): privo di rendite petrolifere proprie, Ajman beneficia dei programmi idrici, stradali ed educativi del Trucial States Development Fund sostenuto da Abu Dhabi e Gran Bretagna, partecipando con decisione ai negoziati costituzionali per la nascita degli Emirati Arabi Uniti dopo l'annuncio del ritiro britannico del 1968.${gulfNote}`,
      },
      {
        minStep: 21,
        title: 'Trucial States — Emirato di Ajman (Integrazione di Masfout 1948 & Trucial States Council)',
        adminEntity: 'Emirate of Ajman — Sceicco Rashid bin Humaid Al Nuaimi III (Ajman · Manama · Masfout)',
        note: `1948–1967 (Emirato di Ajman — Consolidamento Territoriale): nel 1947–48 l'emiro Rashid bin Humaid Al Nuaimi III acquisisce l'oasi montana di Masfout nei Monti Hajar (che si affianca all'enclave interna di Manama). Dal 1952 Ajman partecipa attivamente alle sedute del Trucial States Council e avvia i primi cantieri moderni e le scuole finanziate dal fondo di sviluppo degli Emirati della Tregua.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Trucial States — Emirato di Ajman (Sceicco Rashid bin Humaid Al Nuaimi III, 1936–1947)',
        adminEntity: 'Trucial States — Emirate of Ajman (Sceicco Rashid bin Humaid Al Nuaimi III)',
        note: `1936–1947 (Emirato di Ajman — Cantieristica Dhow & Pesca): sotto lo Sceicco Rashid bin Humaid Al Nuaimi III (al potere dal 1928), Ajman mantiene una florida tradizione di cantieristica navale in legno (dhow) e pesca lungo la laguna di Ajman nonostante la crisi delle perle degli anni Trenta e i razionamenti marittimi della Seconda Guerra Mondiale.${gulfNote}`,
      },
    ],
  },

  HIST_XX_TRUCIAL_UMM_AL_QUWAIN: {
    id: 'HIST_XX_TRUCIAL_UMM_AL_QUWAIN',
    countryGroup: 'UAE',
    shortName: 'Umm al-Quwain',
    capital: 'Umm al-Quwain',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Umm al-Quwain (Stato Federato · Federazione a 7 Emirati 1972)',
        adminEntity: 'United Arab Emirates (Umm al-Quwain) — Sceicco Ahmad bin Rashid Al Mualla (EAU · 1972)',
        note: "1972 (Emirato di Umm al-Quwain — Stato Federato degli EAU): integrato con l'oasi interna di Falaj Al Mualla negli Emirati Arabi Uniti completi a sette emirati sotto lo Sceicco Ahmad bin Rashid Al Mualla.",
      },
      {
        minStep: 48,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Umm al-Quwain (Membro Fondatore · 2 Dic 1971)',
        adminEntity: 'United Arab Emirates (Umm al-Quwain) — Sceicco Ahmad bin Rashid Al Mualla (2 Dic 1971)',
        note: "2–31 Dicembre 1971 (Emirato di Umm al-Quwain — Stato Federato degli EAU): lo Sceicco Ahmad bin Rashid Al Mualla (al potere dal 1929) sottoscrive il 2 dicembre 1971 l'atto fondativo degli Emirati Arabi Uniti integrando la penisola di Umm al-Quwain, l'isola di Al Sinniyah e l'oasi interna di Falaj Al Mualla nella nuova federazione sovrana.",
      },
      {
        minStep: 45,
        title: 'Trucial States — Emirato di Umm al-Quwain (Consiglio degli Stati della Tregua 1968–1971)',
        adminEntity: 'Emirate of Umm al-Quwain — Sceicco Ahmad bin Rashid Al Mualla (Trucial States Council · TRUC_1968)',
        note: `1968–1971 (Emirato di Umm al-Quwain — Transizione Post-Imperiale): alla vigilia del ritiro militare britannico, l'emiro Ahmad bin Rashid Al Mualla sostiene il percorso federativo nel Trucial States Council mentre concessioni esplorative offshore vengono assegnate lungo la fascia marittima verso l'isola di Abu Musa e il Golfo Persico.${gulfNote}`,
      },
      {
        minStep: 25,
        title: 'Trucial States — Emirato di Umm al-Quwain (Concessioni Esplorative & Oasi Falaj Al Mualla)',
        adminEntity: 'Emirate of Umm al-Quwain — Sceicco Ahmad bin Rashid Al Mualla (Trucial States Council 1952+)',
        note: `1950–1967 (Emirato di Umm al-Quwain — Modernizzazione Costiera): membro del Trucial States Council sin dalla fondazione nel 1952, l'emirato sviluppa le infrastrutture portuali e stradali collegando il capoluogo lagunare di Khor al-Beida con l'oasi agricola interna di Falaj Al Mualla e le vicine città di Sharjah e Ras al-Khaimah.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Trucial States — Emirato di Umm al-Quwain (Sceicco Ahmad bin Rashid Al Mualla, 1936–1949)',
        adminEntity: 'Trucial States — Emirate of Umm al-Quwain (Sceicco Ahmad bin Rashid Al Mualla)',
        note: `1936–1949 (Emirato di Umm al-Quwain — Laguna & Accordi Marittimi): governato dallo Sceicco Ahmad bin Rashid Al Mualla (regnante dal 1929 al 1981). L'emirato basa la propria sussistenza sulla pesca nella laguna di Al Sinniyah e sull'agricoltura di datteri nell'oasi interna di Falaj Al Mualla, firmando nel 1945 accordi esplorativi preliminari con la PDTC.${gulfNote}`,
      },
    ],
  },

  HIST_XX_TRUCIAL_FUJAIRAH: {
    id: 'HIST_XX_TRUCIAL_FUJAIRAH',
    countryGroup: 'UAE',
    shortName: 'Fujairah',
    capital: 'Fujairah',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Fujairah (Stato Federato sul Golfo dell Oman · 1972)',
        adminEntity: 'United Arab Emirates (Fujairah) — Sceicco Mohammed bin Hamad Al Sharqi (EAU · 1972)',
        note: "1972 (Emirato di Fujairah — Stato Federato degli EAU): sbocco orientale degli Emirati Arabi Uniti sul Golfo dell'Oman sotto lo Sceicco Mohammed bin Hamad Al Sharqi nella federazione ormai completata a sette membri.",
      },
      {
        minStep: 48,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Fujairah (Membro Fondatore sul Golfo dell Oman · 2 Dic 1971)',
        adminEntity: 'United Arab Emirates (Fujairah) — Sceicco Mohammed bin Hamad Al Sharqi (2 Dic 1971)',
        note: "2–31 Dicembre 1971 (Emirato di Fujairah — Sbocco Orientale degli EAU): unico dei sei emirati fondatori affacciato interamente sul Golfo dell'Oman fuori dallo Stretto di Hormuz, Fujairah entra il 2 dicembre 1971 negli Emirati Arabi Uniti sotto la guida dello Sceicco Mohammed bin Hamad Al Sharqi (sovrano dal 1938), garantendo alla federazione l'accesso diretto al Mar Arabico.",
      },
      {
        minStep: 45,
        title: 'Trucial States — Emirato di Fujairah (Settimo Sceiccato della Tregua & Sviluppo 1968–1971)',
        adminEntity: 'Emirate of Fujairah — Sceicco Mohammed bin Hamad Al Sharqi (Trucial States Council · TRUC_1968)',
        note: `1968–1971 (Emirato di Fujairah — Preparazione Federale): riconosciuto come membro paritario del Trucial States Council (rappresentato dalla settima punta della stella federale nella bandiera TRUC_1968), Fujairah sviluppa il primo collegamento stradale attraverso i Monti Hajar verso Sharjah e Dubai in vista dell'indipendenza.${gulfNote}`,
      },
      {
        minStep: 29,
        title: 'Trucial States — Emirato di Fujairah (Riconoscimento Britannico Ufficiale, Marzo 1952)',
        adminEntity: 'Emirate of Fujairah — Sceicco Mohammed bin Hamad Al Sharqi (7° Trucial State · 1952+)',
        note: `Marzo 1952–1967 (Emirato di Fujairah — Riconoscimento Britannico come 7° Emirato): nel marzo 1952 il governo britannico riconosce formalmente lo sceiccato Al Sharqi di Fujairah come settimo Stato della Tregua autonomo (contestualmente alla reincorporazione della vicina Kalba in Sharjah), ammettendo lo Sceicco Mohammed bin Hamad Al Sharqi nel Trucial States Council con piena tutela trattatistica.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Costa dell Oman — Sceiccato di Fujairah (Autonomia Tribale Al Sharqi Pre-Riconoscimento 1936–1951)',
        adminEntity: 'Al-Sharqiyyin Sheikhdom of Fujairah (Sceicco Mohammed bin Hamad Al Sharqi · Sfera UK/Sharjah)',
        note: `1936–1951 (Fujairah — Fase Pre-Trattato sullo Sbocco del Golfo dell Oman): sebbene retto autonomamente dai capi Al Sharqiyyin (dal 1938 dallo Sceicco Mohammed bin Hamad Al Sharqi attorno al forte di Fujairah), fino al marzo 1952 il governo britannico non concede a Fujairah un trattato separato di Stato della Tregua, considerandola formalmente compresa nella sfera di Sharjah e della vicina enclave di Kalba.${gulfNote}`,
      },
    ],
  },

  HIST_XX_RAS_AL_KHAIMAH: {
    id: 'HIST_XX_RAS_AL_KHAIMAH',
    countryGroup: 'RAK',
    shortName: 'Ras al-Khaimah',
    capital: 'Ras al-Khaimah',
    getTimeline: (gulfNote) => [
      {
        minStep: 49,
        o: 'ARE',
        title: 'Emirati Arabi Uniti — Emirato di Ras al-Khaimah (7° Membro della Federazione EAU dal 10 Febbraio 1972)',
        adminEntity: 'United Arab Emirates (Ras al-Khaimah) — Sceicco Saqr bin Mohammad Al Qasimi (7° Emirato · Bandiera ARE_1971)',
        note: "10 Febbraio – 31 Dicembre 1972 (Emirato di Ras al-Khaimah — Adesione agli Emirati Arabi Uniti): superate le divergenze diplomatiche post-crisi delle isole Tunb, il 10 febbraio 1972 lo Sceicco Saqr bin Mohammad Al Qasimi firma l'adesione formale di Ras al-Khaimah agli Emirati Arabi Uniti come settimo e ultimo emirato membro, completando l'unificazione territoriale della federazione (le isole Grande e Piccola Tunb restano occupate dall'Iran).",
      },
      {
        minStep: 48,
        o: 'RAK',
        title: 'Emirato di Ras al-Khaimah (Emirato Indipendente Separato · Non Ancora negli EAU al 31 Dic 1971)',
        adminEntity: 'Emirate of Ras al-Khaimah — Sceicco Saqr bin Mohammad Al Qasimi (Indipendente 2–31 Dic 1971 · EAU 10 Feb 1972)',
        note: "2–31 Dicembre 1971 (Emirato di Ras al-Khaimah — Emirato Indipendente Separato): all'indomani dell'occupazione militare iraniana delle isole Grande e Piccola Tunb (30 nov 1971, con scontri e caduti della polizia emiratina), lo Sceicco Saqr bin Mohammad Al Qasimi rifiuta l'ingresso immediato nella federazione degli Emirati Arabi Uniti proclamata il 2 dicembre 1971. Al 31 dicembre 1971 Ras al-Khaimah (settore costiero settentrionale + exclave meridionale interna di Masafi/Huwaylat) permane emirato sovrano separato sotto la bandiera RAK_1820; aderirà agli EAU solo il 10 febbraio 1972.",
      },
      {
        minStep: 45,
        title: 'Trucial States — Emirato di Ras al-Khaimah (Sceicco Saqr Al Qasimi · Disputa delle Isole Tunb 1968–1971)',
        adminEntity: 'Emirate of Ras al-Khaimah — Sceicco Saqr bin Mohammad Al Qasimi (Trucial States Council · TRUC_1968)',
        note: `1968–Novembre 1971 (Emirato di Ras al-Khaimah — Crisi delle Tunb & Negoziati Federali): lo Sceicco Saqr bin Mohammad Al Qasimi respinge le rivendicazioni imperiali dello Scià di Persia sulle isole Grande e Piccola Tunb e richiede garanzie federali e britanniche sulla sovranità dell'arcipelago. Il 30 novembre 1971, alla vigilia della fine del protettorato britannico, reparti navali iraniani occupano le due isole scatenando la rottura temporanea con la neonata federazione EAU.${gulfNote}`,
      },
      {
        minStep: 21,
        title: 'Trucial States — Emirato di Ras al-Khaimah (Ascesa di Sceicco Saqr bin Mohammad Al Qasimi, Feb 1948)',
        adminEntity: 'Emirate of Ras al-Khaimah — Sceicco Saqr bin Mohammad Al Qasimi (dal Feb 1948 · Qasimi)',
        note: `Febbraio 1948–1967 (Emirato di Ras al-Khaimah — Riforme di Saqr bin Mohammad): nel febbraio 1948 Saqr bin Mohammad Al Qasimi succede allo zio Sultan bin Salim e avvia l'ammodernamento agricolo della piana di Al-Jiri, i collegamenti stradali verso la zona meridionale di Masafi/Huwaylat e la piena partecipazione al Trucial States Council dal 1952.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Trucial States — Emirato di Ras al-Khaimah (Sceicco Sultan bin Salim Al Qasimi, 1936–1947)',
        adminEntity: 'Trucial States — Emirate of Ras al-Khaimah (Sceicco Sultan bin Salim Al Qasimi · Qasimi)',
        note: `1936–1947 (Emirato di Ras al-Khaimah — Controllo di Hormuz & Anni di Guerra): retto dallo Sceicco Sultan bin Salim Al Qasimi (riconosciuto autonomamente da Londra dal 1921). Il litorale tra Al-Rams e la penisola di Musandam ospita basi di idrovolanti ausiliari per la rotta imperiale britannica e posti di osservazione costiera allo sbocco dello Stretto di Hormuz.${gulfNote}`,
      },
    ],
  },

  // =========================================================================
  // 8–18. SULTANATO DI MASCATE E OMAN / SULTANATO DELL'OMAN (11 GOVERNATORATI)
  // =========================================================================
  HIST_XX_MUSCAT_AND_OMAN: {
    id: 'HIST_XX_MUSCAT_AND_OMAN',
    countryGroup: 'OMAN',
    shortName: 'Mascate (Muscat)',
    capital: 'Mascate (Muscat)',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Mascate (Capitale Imperiale · Golpe Qaboos bin Said 23 Lug 1970)",
        adminEntity: "Saltanat 'Uman (Mascate · Capitale) — Sultano Qaboos bin Said al-Said (OMN_1970)",
        note: "23 Luglio 1970 – 31 Dicembre 1971 (Mascate — Capitale del Sultanato dell'Oman): dopo il colpo di Stato di palazzo a Salalah del 23 luglio 1970, il giovane Sultano Qaboos bin Said si insedia a Mascate, abolisce la denominazione duale Sultanato di Mascate e Oman, nomina Primo Ministro lo zio riformatore Tariq bin Taimur e il 17 dicembre 1970 adotta la nuova bandiera nazionale (OMN_1970), avviando l'ingresso nell'ONU (7 ott 1971) e nella Lega Araba (29 set 1971).",
      },
      {
        minStep: 44,
        title: 'Sultanato di Mascate e Oman — Mascate (Terminal Petrolifero Mina al-Fahal 1967 & Kuria Muria)',
        adminEntity: "Sultanate of Muscat and Oman (Mascate) — Sultano Sa'id bin Taimur (Mina al-Fahal · Bait al-Falaj)",
        note: "Luglio 1967 – Giugno 1970 (Mascate — Primi Proventi Petroliferi & Isolamento di Said): il 27 luglio 1967 partono da Mina al-Fahal (presso Mascate/Matrah) le prime esportazioni commerciali di greggio omanita estratto a Fahud. Il 30 novembre 1967 Londra trasferisce al Sultanato le isole Kuria Muria dall'ex Colonia di Aden, ma la chiusura autoritaria di Sa'id bin Taimur alimenta il malcontento fino al golpe riformatore del luglio 1970.",
      },
      {
        minStep: 35,
        title: 'Sultanato di Mascate e Oman — Mascate (Comando Militare SAF a Bait al-Falaj & Accordo UK 1958)',
        adminEntity: "Sultanate of Muscat and Oman (Mascate) — Sultano Sa'id bin Taimur (SAF HQ Bait al-Falaj)",
        note: `1958–1966 (Mascate — Riorganizzazione delle Sultan's Armed Forces): dopo la vendita di Gwadar al Pakistan (settembre 1958) e lo scambio di lettere anglo-omanita del luglio 1958, la piazzaforte di Bait al-Falaj (Matrah/Mascate) diventa il comando centrale delle moderne Sultan's Armed Forces (SAF) inquadrate da ufficiali britannici durante la chiusura della campagna del Jebel Akhdar.${gulfNote}`,
      },
      {
        minStep: 19,
        title: 'Sultanato di Mascate e Oman — Mascate (Trattato di Seeb · British Consulate & Legazione Foreign Office)',
        adminEntity: "Sultanate of Muscat and Oman (Mascate) — Sultano Sa'id bin Taimur (Foreign Office Residency)",
        note: `1947–1957 (Mascate — Sfera Britannica del Golfo): con l'indipendenza dell'India (1947), il Consolato Britannico di Mascate passa dal servizio politico indiano al Foreign Office di Londra. Nel dicembre 1951 è firmato il nuovo Trattato anglo-omanita di Amicizia, Commercio e Navigazione mentre il Sultano Sa'id bin Taimur prepara la riconquista dell'interno dall'enclave portuale fortificata di Mascate-Matrah.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Sultanato di Mascate e Oman — Mascate (Corte Al-Busaid · Trattato di Seeb & WWII)',
        adminEntity: "Sultanate of Muscat and Oman (Mascate) — Sultano Sa'id bin Taimur (Al Alam Palace · Seeb 1920)",
        note: `1936–1946 (Mascate — Sultanato Costiero sotto Trattato di Seeb): sede storica della dinastia Al-Busaid (Sultano Sa'id bin Taimur, al trono dal 1932) stretta attorno alle fortezze portoghesi di Al-Jalali e Al-Mirani e al porto di Matrah. In base al Trattato di Seeb del 1920 il potere effettivo del Sultano è concentrato sulla fascia costiera, sui porti e sugli affari esteri sotto protezione britannica.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_DAKHILIYAH: {
    id: 'HIST_XX_OMAN_DAKHILIYAH',
    countryGroup: 'OMAN',
    shortName: 'Ad Dakhiliyah (Nizwa)',
    capital: 'Nizwa',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Governatorato di Ad Dakhiliyah (Nizwa & Jebel Akhdar · Riconciliazione 1970)",
        adminEntity: "Saltanat 'Uman (Ad Dakhiliyah — Nizwa) — Sultano Qaboos bin Said al-Said",
        note: "1970–1971 (Ad Dakhiliyah — Integrazione nell'Oman Unificato): con l'ascesa di Qaboos bin Said (23 lug 1970), l'antica roccaforte ibadita di Nizwa, Bahla e l'altopiano del Jebel Akhdar entrano nella fase di pacificazione civile, con l'abolizione dei dazi interni e dei posti di blocco fra costa ed entroterra e l'amnistia per i seguaci dell'ex Imamato.",
      },
      {
        minStep: 36,
        title: 'Sultanato di Mascate e Oman — Ad Dakhiliyah (Fine dell Imamato · Vittoria SAF/SAS al Jebel Akhdar, Gen 1959)',
        adminEntity: "Sultanate of Muscat and Oman (Nizwa — Post-Imamato) — Sultano Sa'id bin Taimur (Amministrazione Diretta)",
        note: `Gennaio 1959–1969 (Ad Dakhiliyah — Fine della Guerra del Jebel Akhdar): nel gennaio 1959 i reparti speciali britannici del 22nd SAS (Operazione Leopard) e le SAF espugnano l'altopiano impervio del Jebel Akhdar, costringendo l'Imam Ghalib bin Ali al-Hinai all'esilio in Arabia Saudita. Il Trattato di Seeb viene abrogato e tutta la regione di Nizwa passa sotto stretto controllo militare e amministrativo del Sultanato.${gulfNote}`,
      },
      {
        minStep: 31,
        title: 'Imamato dell Oman / Guerra del Jebel Akhdar (Nizwa — Imam Ghalib bin Ali al-Hinai, 1954–1958)',
        adminEntity: 'Imamate of Oman (Nizwa · Jebel Akhdar) — Imam Ghalib bin Ali al-Hinai vs Sultano Sa’id (Conflitto Armato)',
        note: `1954–1958 (Ad Dakhiliyah — Crisi & Guerra del Jebel Akhdar): alla morte di Imam al-Khalili (mag 1954), il nuovo Imam Ghalib bin Ali al-Hinai proclama la piena indipendenza dell'Imamato dall'Impero e chiede l'adesione alla Lega Araba. Nel dicembre 1955 le forze del Sultano prendono Nizwa; dal 1957 una rivolta armata sostenuta da Arabia Saudita ed Egitto costringe i ribelli sul bastione montano del Jebel Akhdar sotto bombardamenti della RAF.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Imamato Autonomo dell Oman — Ad Dakhiliyah (Nizwa · Imam Muhammad al-Khalili, Trattato di Seeb)',
        adminEntity: 'Imamate of Oman (Nizwa) — Imam Muhammad bin Abdullah al-Khalili (Autonomia de facto 1920–1954)',
        note: `1936–1953 (Ad Dakhiliyah — Imamato Ibadita di Nizwa): in virtù del Trattato di Seeb (1920), tutto l'entroterra montano centrato su Nizwa e Bahla gode di ampia autonomia teocratica ibadita sotto l'Imam Muhammad bin Abdullah al-Khalili (1920–1954), in pacifica coesistenza formale con il Sultano Sa'id bin Taimur a Mascate ma precluso all'accesso diretto di esploratori petroliferi stranieri.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_DHOFAR: {
    id: 'HIST_XX_OMAN_DHOFAR',
    countryGroup: 'OMAN',
    shortName: 'Dhofar & Kuria Muria',
    capital: 'Salalah',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Dhofar & Isole Kuria Muria (Golpe Qaboos a Salalah · Guerra del Dhofar)",
        adminEntity: "Saltanat 'Uman (Dhofar — Fronte PFLOAG & Teatro Operativo SAF/SAS) — Sultano Qaboos bin Said",
        note: "23 Luglio 1970 – 31 Dicembre 1971 (Dhofar — Golpe di Palazzo a Salalah & Controffensiva sul Jebel): proprio nel palazzo Al-Husn di Salalah il 23 luglio 1970 Qaboos bin Said depone il padre Sa'id bin Taimur (che lo teneva agli arresti domiciliari) e lancia un piano combinato di amnistia, sviluppo civile ('Firqa' lealiste) e offensiva SAF/SAS britannica contro i guerriglieri marxisti del PFLOAG sostenuti dallo Yemen del Sud (PDRY), mentre la guarnigione conserva Salalah, Taqah, Mirbat e le isole Kuria Muria.",
      },
      {
        minStep: 44,
        title: 'Mascate e Oman — Dhofar & Kuria Muria (Retrocessione Kuria Muria 30 Nov 1967 & Offensiva PFLOAG)',
        adminEntity: "Sultanate of Muscat and Oman (Salalah · Al Hallaniyah) — Sultano Sa'id bin Taimur vs PFLOAG",
        note: "30 Novembre 1967 – Giugno 1970 (Dhofar — Espansione della Guerriglia & Isole Kuria Muria): il 30 novembre 1967 il Regno Unito retrocede al Sultanato l'arcipelago di Kuria Muria (Al Hallaniyah) al largo del Dhofar (atto contestato dal neonato Yemen del Sud YMD). Dal 1968 il movimento ribelle si trasforma nel Fronte Popolare marxista-leninista PFLOAG occupando gran parte del Jebel dhofarita fino a stringere la piana di Salalah.",
      },
      {
        minStep: 42,
        title: 'Mascate e Oman — Provincia del Dhofar (Scoppio della Ribellione del Dhofar, 9 Giu 1965)',
        adminEntity: "Sultanate of Muscat and Oman (Salalah — Residenza Reale di Sa'id bin Taimur · DLF 1965)",
        note: `Giugno 1965–1967 (Dhofar — Inizio della Ribellione): il 9 giugno 1965 il Fronte di Liberazione del Dhofar (DLF) compie il primo attacco contro gli impianti petroliferi e le truppe del Sultano a Thumrait. Il 26 aprile 1966 ribelli della Dhofar Force tentano addirittura l'assassinio del Sultano Sa'id bin Taimur durante una parata militare a Salalah, inasprendo la repressione e il conflitto sull'altopiano.${gulfNote}`,
      },
      {
        minStep: 35,
        title: 'Mascate e Oman — Provincia del Dhofar (Ritiro di Sa’id bin Taimur a Salalah dal 1958)',
        adminEntity: "Sultanate of Muscat and Oman (Salalah — Al-Husn Palace · Residenza Permanente del Sultano)",
        note: `1958–1964 (Dhofar — Capitale di Fatto del Sultano Sa'id bin Taimur): dal 1958 il Sultano Sa'id bin Taimur si ritira permanentemente nel palazzo di Al-Husn a Salalah, amministrando l'intero Sultanato via radio dalla provincia meridionale mentre vieta opere pubbliche moderne e impone rigide restrizioni doganali, provocando l'emigrazione clandestina dei giovani dhofariti verso il Golfo.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman — Dipendenza del Dhofar (Salalah · Dominio Personale Al-Busaid, 1936–1957)',
        adminEntity: "Sultanate of Muscat and Oman — Royal Dependency of Dhofar (Salalah · Sa'id bin Taimur)",
        note: `1936–1957 (Dhofar — Feudo Personale del Sultano & Base di Rifornimento Bellica): provincia sud-occidentale ricca di incenso lungo i monti del Qara, retta personalmente dalla dinastia Al-Busaid come dipendenza distinta da Mascate. Durante la Seconda Guerra Mondiale l'aeroporto di Salalah funge da pista di atterraggio alleata della RAF per i pattugliamenti antisommergibile dell'Oceano Indiano verso Aden e Masirah.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_SHARQIYAH_SOUTH: {
    id: 'HIST_XX_OMAN_SHARQIYAH_SOUTH',
    countryGroup: 'OMAN',
    shortName: 'Ash Sharqiyah Sud & Masirah',
    capital: 'Sur (e RAF Masirah)',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Ash Sharqiyah Meridionale & Masirah (Sur & Base Aerea RAF Masirah)",
        adminEntity: "Saltanat 'Uman (Sur · Isola di Masirah RAF Staging Post) — Sultano Qaboos bin Said",
        note: "1970–1971 (Ash Sharqiyah Sud & Masirah — Snodo Aereo RAF nel Dopoguerra Fredda): mentre Sur è integrata nei piani di sviluppo portuale del nuovo Sultano Qaboos, l'isola strategica di Masirah ospita ancora nel 1971 un'importante stazione aerea della Royal Air Force britannica (esclusa dal ritiro dal Golfo Persico) fondamentale per i collegamenti militari e il supporto logistico verso il fronte del Dhofar.",
      },
      {
        minStep: 32,
        title: 'Mascate e Oman — Ash Sharqiyah Sud & Isola di Masirah (RAF Masirah · Guerre Jebel Akhdar & Dhofar)',
        adminEntity: 'Sultanate of Muscat and Oman (Sur · RAF Masirah Defence Agreement 1958)',
        note: `1955–1969 (Ash Sharqiyah Meridionale & Masirah — Piattaforma Aerea Britannica): l'isola di Masirah, concessa in uso militare difensivo alla Gran Bretagna (formalizzata nell'accordo anglo-omanita del luglio 1958), funge da base avanzata dei cacciabombardieri RAF Venom, Shackleton e Hunter impegnati prima contro i ribelli del Jebel Akhdar (1957–59) e dal 1965 nel ponte aereo verso Salalah nel Dhofar.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman — Porto di Sur & Stazione Aerea RAF Masirah (Rotta Imperiale WWII, 1936–1954)',
        adminEntity: 'Sultanate of Muscat and Oman (Sur · RAF Staging Post Masirah · Imperial Airways)',
        note: `1936–1954 (Ash Sharqiyah Sud & Masirah — Cantieri Dhow & Pista Alleata WWII): il grande porto di Sur conserva la tradizione oceanica delle navi dhow verso Zanzibar e Bombay, mentre sin dagli anni Trenta e poi su larga scala nella Seconda Guerra Mondiale l'isola di Masirah ospita un aeroporto militare vitale della RAF e dell'USAAF sulla rotta aerea Cairo–Aden–Karachi contro i sommergibili dell'Asse nell'Oceano Indiano.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_MUSANDAM: {
    id: 'HIST_XX_OMAN_MUSANDAM',
    countryGroup: 'OMAN',
    shortName: 'Musandam & Madha',
    capital: 'Khasab',
    getTimeline: (gulfNote) => [
      {
        minStep: 48,
        o: 'OMN',
        title: "Sultanato dell'Oman — Governatorato di Musandam & Madha (Sentinella sullo Stretto di Hormuz)",
        adminEntity: "Saltanat 'Uman (Musandam Exclave · Khasab · Exclave di Madha) — Sultano Qaboos bin Said",
        note: "Dicembre 1971 (Musandam & Madha — Guardia sullo Stretto di Hormuz): all'atto del ritiro britannico dal Golfo e dell'occupazione iraniana delle isole Tunb e Abu Musa (30 nov 1971), l'exclave settentrionale omanita del Musandam (Khasab, Bukha, Stretto di Hormuz) assume rilevanza geostrategica vitale lungo il corridoio petrolifero mondiale, insieme all'enclave interna di Madha circondata da Sharjah, Fujairah e Ras al-Khaimah.",
      },
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Musandam & Madha (Presidio di Khasab sotto Qaboos bin Said, Lug 1970)",
        adminEntity: "Saltanat 'Uman (Musandam — Khasab & Madha) — Sultano Qaboos bin Said al-Said (23 Lug 1970)",
        note: "23 Luglio – 31 Dicembre 1970 (Musandam & Madha — Riforme di Qaboos sullo Stretto): con l'ascesa di Qaboos bin Said e la nascita del Sultanato dell'Oman unificato (OMN_1970), Khasab e la penisola di Musandam ricevono i primi presidi amministrativi moderni e collegamenti marittimi diretti con Mascate, integrando l'enclave interna di Madha.",
      },
      {
        minStep: 46,
        title: 'Mascate e Oman — Musandam & Exclave di Madha (Riconoscimento Patto di Madha 1969)',
        adminEntity: "Sultanate of Muscat and Oman (Musandam — Khasab · Accordo di Fedeltà di Madha 1969)",
        note: `1969–Giugno 1970 (Musandam & Madha — Definizione Enclave): nel 1969 gli anziani dell'oasi montana di Madha confermano la storica fedeltà al Sultanato di Mascate e Oman rispetto ai vicini sceiccati della Tregua (dando origine all'exclave omanita di Madha con dentro la contro-enclave di Nahwa di Sharjah).${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman — Penisola di Musandam & Khasab (Pattugliamento Stretto di Hormuz, 1936–1968)',
        adminEntity: 'Sultanate of Muscat and Oman — Musandam Exclave (Khasab · Royal Navy Persian Gulf Patrol)',
        note: `1936–1968 (Musandam — Guardiano dello Stretto di Hormuz): exclave settentrionale di Mascate e Oman affacciata sui fiordi di Khor Ash Shamm (Elphinstone Inlet) e sul passaggio marittimo obbligato delle petroliere dallo Shatt al-Arab e dal Golfo Persico, pattugliata congiuntamente da navi omanite e dallo Squadrone del Golfo Persico della Royal Navy.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_BURAYMI: {
    id: 'HIST_XX_OMAN_BURAYMI',
    countryGroup: 'OMAN',
    shortName: 'Al Buraymi',
    capital: 'Al Buraymi',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Governatorato di Al Buraymi (Frontiera con Al Ain / EAU, 1970–1971)",
        adminEntity: "Saltanat 'Uman (Al Buraymi & Mahdah) — Sultano Qaboos bin Said",
        note: "1970–1971 (Al Buraymi — Frontiera Omanita verso gli EAU): sotto il Sultano Qaboos bin Said il distretto di Al Buraymi e l'enclave settentrionale di Mahdah consolidano la frontiera pacifica con Al Ain (Abu Dhabi) e con Dubai/Ras al-Khaimah nel quadro dell'apertura diplomatica verso la nuova federazione degli Emirati Arabi Uniti.",
      },
      {
        minStep: 32,
        title: 'Mascate e Oman — Oasi di Al Buraymi (Riconquista Anglo-Omanita di Hamasa, 26 Ott 1955)',
        adminEntity: "Sultanate of Muscat and Oman (Al Buraymi · Post-Crisi Ott 1955) — Sultano Sa'id bin Taimur",
        note: `Ottobre 1955–1969 (Al Buraymi — Ripristino della Sovranità): il 26 ottobre 1955 i Trucial Oman Levies e le forze del Sultanato espellono il distaccamento saudita dal villaggio di Hamasa nell'oasi di Buraimi, ponendo fine all'occupazione iniziata nel 1952 e consolidando la spartizione storica dell'oasi tra il versante orientale omanita (Al Buraymi) e i villaggi occidentali di Abu Dhabi (Al Ain).${gulfNote}`,
      },
      {
        minStep: 29,
        title: 'Oasi di Al Buraymi — Crisi di Buraimi (Occupazione Saudita di Hamasa, Ago 1952 – Set 1955)',
        adminEntity: 'Al Buraymi Oasis (Disputa Anglo-Omanita / Abu Dhabi vs Arabia Saudita · Hamasa)',
        note: `Agosto 1952–Settembre 1955 (Al Buraymi — Crisi Internazionale di Buraimi): nell'agosto 1952 l'emiro saudita Turki bin Abdullah al-Utaishan entra ad Hamasa con truppe armate rivendicando l'intera oasi per l'Arabia Saudita (sostenuta dagli interessi petroliferi Aramco). Gran Bretagna, Mascate e Abu Dhabi istituiscono un blocco militare e sottopongono il contenzioso all'arbitrato internazionale di Ginevra prima dell'intervento armato del 1955.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman / Confine Tribale — Oasi di Al Buraymi & Mahdah (1936–1951)',
        adminEntity: 'Sultanate of Muscat and Oman / Tribal Buffer — Al Buraymi (Bani Kaab & Al Bu Shamis)',
        note: `1936–1951 (Al Buraymi — Crocevia Tribale dell'Oman Settentrionale): nodo strategico di nove villaggi irrigui fra le montagne dello Hajar e le piste verso Abu Dhabi, Muscat e l'Imamato di Nizwa, retto da sceicchi locali (Al Nuaim e Bani Kaab) in equilibrio tra il Sultano di Mascate, lo Sceicco di Abu Dhabi e la rivendicazione saudita sul confine orientale.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_DHAHIRA: {
    id: 'HIST_XX_OMAN_DHAHIRA',
    countryGroup: 'OMAN',
    shortName: 'Ad Dhahirah (Ibri & Fahud)',
    capital: 'Ibri',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Ad Dhahirah (Ibri & Bacino Petrolifero di Fahud / Yibal, 1970–1971)",
        adminEntity: "Saltanat 'Uman (Ad Dhahirah — Ibri · Campi Petroliferi PDO Fahud & Yibal)",
        note: "1970–1971 (Ad Dhahirah — Motore Petrolifero del Nuovo Oman): i grandi giacimenti di Fahud, Natih e Yibal gestiti dalla Petroleum Development Oman (PDO), collegati all'oleodotto verso Mina al-Fahal, finanziano i programmi di modernizzazione scolastica, sanitaria e militare lanciati dal Sultano Qaboos bin Said in tutto il Paese.",
      },
      {
        minStep: 39,
        title: 'Mascate e Oman — Ad Dhahirah (Grandi Scoperte Petrolifere Yibal 1962 · Natih 1963 · Fahud 1964)',
        adminEntity: "Sultanate of Muscat and Oman (Ibri · Petroleum Development Oman — Fahud & Yibal 1962–1967)",
        note: `1962–1969 (Ad Dhahirah — Nascita dell'Industria Petrolifera Omanita): la Petroleum Development Oman (PDO, partecipata Shell) scopre in rapida successione i giacimenti giganti di Yibal (1962), Natih (1963) e Fahud (1964). Nel luglio 1967 viene inaugurato il grande oleodotto da Fahud al terminal costiero di Mina al-Fahal, trasformando per sempre l'economia dell'Oman.${gulfNote}`,
      },
      {
        minStep: 31,
        title: 'Mascate e Oman — Ad Dhahirah (Presa di Ibri 1955 & Prime Trivellazioni a Fahud)',
        adminEntity: "Sultanate of Muscat and Oman (Ibri — Muscat & Oman Field Force · Esplorazioni PD(Oman))",
        note: `1954–1961 (Ad Dhahirah — Svolta Strategica su Ibri e Fahud): nel 1954–55 le squadre geologiche della PD(Oman) sbarcano a Duqm per raggiungere il Jebel Fahud e la Muscat & Oman Field Force occupa Ibri (1955), rompendo l'isolamento dell'Imamato interno e aprendo il corridoio petrolifero occidentale fra i monti Hajar e il Rub' al-Khali.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Oman Interno — Ad Dhahirah (Ibri & Frontiera del Rub’ al-Khali, 1936–1953)',
        adminEntity: 'Interior Oman / Ibri — Confed. Tribali (Ad Dhahirah · Trattato di Seeb & Confine Saudita)',
        note: `1936–1953 (Ad Dhahirah — Oasi di Ibri & Margine del Quarto Vuoto): ampia fascia desertica e pedemontana tra i monti Hajar occidentali e le dune del Rub' al-Khali, divisa tra tribù legate all'Imamato di Nizwa e clan di confine soggetti a pressioni fiscali saudite prima dell'arrivo delle prime spedizioni petrolifere.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_BATINAH_NORTH: {
    id: 'HIST_XX_OMAN_BATINAH_NORTH',
    countryGroup: 'OMAN',
    shortName: 'Al Batinah Settentrionale',
    capital: 'Sohar',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Al Batinah Settentrionale (Sohar & Piana Costiera, 1970–1971)",
        adminEntity: "Saltanat 'Uman (Al Batinah Nord — Sohar · Shinas · Saham) — Sultano Qaboos bin Said",
        note: "1970–1971 (Al Batinah Settentrionale — Sviluppo Agricolo & Costiero): sotto Qaboos bin Said inizia la costruzione della strada costiera asfaltata tra Mascate, Sohar e gli Emirati della Tregua, valorizzando le coltivazioni irrigue di palme e limoni e gli scali pescherecci di Sohar e Shinas.",
      },
      {
        minStep: 29,
        title: 'Mascate e Oman — Al Batinah Settentrionale (Sohar · Base Costiera della Batinah Force 1952+)',
        adminEntity: "Sultanate of Muscat and Oman (Sohar · Batinah Force / SAF Garrison)",
        note: `1952–1969 (Al Batinah Nord — Roccaforte Costiera del Sultanato): fedele al governo di Mascate anche durante le crisi di Buraimi (1952–55) e del Jebel Akhdar (1954–59), l'area di Sohar fornisce sin dal 1952 le reclute locali della Batinah Force, primo nucleo militare modernizzato guidato da ufficiali britannici.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman — Al Batinah Settentrionale (Sohar & Costa del Golfo dell Oman, 1936–1951)',
        adminEntity: 'Sultanate of Muscat and Oman (Wali di Sohar · Fascia Costiera del Sultanato)',
        note: `1936–1951 (Al Batinah Nord — Porto Storico di Sohar): la piana costiera fertile tra Shinas e Saham rappresenta il cuore demografico e agricolo fedele al Sultano di Mascate sin dal Trattato di Seeb del 1920, governato attraverso i Wali di Sohar e collegato per via marittima ai porti del Golfo.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_BATINAH_SOUTH: {
    id: 'HIST_XX_OMAN_BATINAH_SOUTH',
    countryGroup: 'OMAN',
    shortName: 'Al Batinah Meridionale',
    capital: 'Rustaq & Barka',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Al Batinah Meridionale (Rustaq & Barka, 1970–1971)",
        adminEntity: "Saltanat 'Uman (Al Batinah Sud — Rustaq · Barka · Nakhal) — Sultano Qaboos bin Said",
        note: "1970–1971 (Al Batinah Meridionale — Cerniera fra Costa e Monti Hajar): pacificata definitivamente la frontiera storica tra la piana di Barka e le fortezze montane di Rustaq e Nakhal, il governatorato si integra nella rete amministrativa e viaria del Sultanato dell'Oman unificato da Qaboos bin Said.",
      },
      {
        minStep: 32,
        title: 'Mascate e Oman — Al Batinah Meridionale (Rustaq Riconquistata 1955–59 & Pedemonte Hajar)',
        adminEntity: "Sultanate of Muscat and Oman (Rustaq · Barka — Comando Costiero-Montano)",
        note: `1955–1969 (Al Batinah Sud — Recupero di Rustaq): durante l'offensiva del Sultanato contro l'Imamato dell'Oman (1955–59), le forze di Mascate riconquistano la storica capitale yarubita di Rustaq e le valli di Nakhal e Wadi Bani Ghafir, saldando il controllo sulla fascia pedemontana verso Barka e Seeb.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman / Confine di Seeb — Al Batinah Meridionale (Barka Costiera vs Rustaq Interna)',
        adminEntity: 'Sultanate of Muscat and Oman (Barka Costiera) / Imamate Margin (Rustaq, 1936–1954)',
        note: `1936–1954 (Al Batinah Sud — Zona di Sutura del Trattato di Seeb): mentre il litorale di Barka è sotto pieno controllo del Sultano di Mascate, i centri interni fortificati di Rustaq e Al-Awabi ai piedi dei Monti Hajar rappresentano la prima soglia verso le tribù autonome dell'Imamato di Oman.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_SHARQIYAH_NORTH: {
    id: 'HIST_XX_OMAN_SHARQIYAH_NORTH',
    countryGroup: 'OMAN',
    shortName: 'Ash Sharqiyah Settentrionale',
    capital: 'Ibra',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Ash Sharqiyah Settentrionale (Ibra & Oasi dello Sharqiyah, 1970–1971)",
        adminEntity: "Saltanat 'Uman (Ash Sharqiyah Nord — Ibra · Al Mudaybi) — Sultano Qaboos bin Said",
        note: "1970–1971 (Ash Sharqiyah Nord — Pacificazione Tribale & Sviluppo Civile): dopo l'amnistia proclamata dal Sultano Qaboos bin Said nel luglio 1970, i clan Hinawi e Ghafiri delle oasi di Ibra, Al Mudaybi e Bidiyah aderiscono stabilmente alla nuova amministrazione nazionale dell'Oman unificato.",
      },
      {
        minStep: 34,
        title: 'Mascate e Oman — Ash Sharqiyah Settentrionale (Sottomissione della Rivolta del 1957–1959)',
        adminEntity: "Sultanate of Muscat and Oman (Ibra — Post-Rivolta Harthi 1957–59) — Sultano Sa'id bin Taimur",
        note: `1957–1969 (Ash Sharqiyah Nord — Sottomissione al Sultanato): nel 1957 i capi della potente confederazione Al-Harthi (Salih bin Isa al-Harthi) appoggiano la sollevazione dell'Imamato al fianco dei ribelli del Jebel Akhdar. Sconfitta la rivolta con supporto aereo britannico tra il 1958 e il 1959, Ibra e l'entroterra dello Sharqiyah vengono presidiati permanentemente dalle SAF.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Imamato dell Oman / Tribù dello Sharqiyah — Ibra & Oasi di Bidiyah (1936–1956)',
        adminEntity: 'Imamate Sphere & Al-Harthi Confederacy (Ibra · Sharqiyah · Trattato di Seeb)',
        note: `1936–1956 (Ash Sharqiyah Nord — Confederazioni Tribali & Imamato): corridoio di oasi interne tra i monti Hajar orientali e le sabbie di Wahiba, dominato dalla confederazione Al-Harthi e legato all'Imamato ibadita di Nizwa lungo le vie carovaniere interne verso il porto di Sur e Mascate.${gulfNote}`,
      },
    ],
  },

  HIST_XX_OMAN_WUSTA: {
    id: 'HIST_XX_OMAN_WUSTA',
    countryGroup: 'OMAN',
    shortName: 'Al Wusta (Hayma & Duqm)',
    capital: 'Hayma',
    getTimeline: (gulfNote) => [
      {
        minStep: 47,
        o: 'OMN',
        title: "Sultanato dell'Oman — Governatorato di Al Wusta (Jiddat al-Harasis & Retrovie del Dhofar)",
        adminEntity: "Saltanat 'Uman (Al Wusta — Hayma · Duqm · Rotta Logistica Dhofar) — Sultano Qaboos bin Said",
        note: "1970–1971 (Al Wusta — Corridoio Strategico Nord-Sud): l'altopiano arido del Jiddat al-Harasis (Hayma) e lo scalo marittimo di Duqm costituiscono l'asse logistico vitale lungo la pista interna che collega Mascate e i campi petroliferi di Fahud al teatro bellico del Dhofar durante la controffensiva guidata dal Sultano Qaboos.",
      },
      {
        minStep: 31,
        title: 'Mascate e Oman — Al Wusta (Sbarco a Duqm 1954 · Pista per Fahud & Campi Petroliferi)',
        adminEntity: "Sultanate of Muscat and Oman (Duqm · Hayma — Muscat & Oman Field Force 1954+)",
        note: `1954–1969 (Al Wusta — Da Duqm all'Interno Petrolifero): nel febbraio 1954 la spedizione geologica PD(Oman) scortata dalla neonata Muscat & Oman Field Force sbarca sulle coste deserte di Duqm risalendo il Jiddat al-Harasis verso Fahud. Negli anni Sessanta l'intera regione diventa corridoio di transito logistico verso il Dhofar e sede di prospezioni petrolifere costiere.${gulfNote}`,
      },
      {
        minStep: 0,
        title: 'Mascate e Oman — Al Wusta (Deserto del Jiddat al-Harasis & Baia di Duqm, 1936–1953)',
        adminEntity: 'Sultanate of Muscat and Oman — Al Wusta & Jiddat al-Harasis (Tribù Nomadi Harasis & Janaba)',
        note: `1936–1953 (Al Wusta — Tavolato Desertico & Pesca Costiera): vasto tavolato calcareo privo di centri urbani abitato dalle tribù nomadi degli Harasis nell'entroterra e dai pescatori Janaba lungo le rade di Duqm e Al Jazir, cerniera naturale disabitata tra le province dell'Oman centrale e la dipendenza meridionale del Dhofar.${gulfNote}`,
      },
    ],
  },
};

export function resolveGulfProvince(
  fid: string,
  step: number,
  gFac: FactionType,
  gulfJurisdictionNote: string
): ResolvedTerritory | null {
  const spec = GULF_PROVINCES_META[fid];
  if (!spec) return null;
  const phases = spec.getTimeline(gulfJurisdictionNote);
  for (const phase of phases) {
    if (step >= phase.minStep) {
      const owner = phase.o || 'UK';
      const fac: FactionType = phase.o && phase.o !== 'UK' ? 'Neutrale' : gFac;
      return makeResult(owner, phase.title, phase.note, fac, phase.adminEntity);
    }
  }
  const last = phases[phases.length - 1];
  return makeResult(last.o || 'UK', last.title, last.note, gFac, last.adminEntity);
}

export function resolveGulfProvinceToponym(
  fid: string,
  step: number
): { name: string; adminTitle: string; note: string } | null {
  const spec = GULF_PROVINCES_META[fid];
  if (!spec) return null;
  const gulfJurisdictionNote =
    step >= 19
      ? " Dopo l'indipendenza dell'India dell'agosto 1947, la giurisdizione degli Ufficiali Politici britannici nel Golfo Persico passa dal governo di Nuova Delhi al Foreign Office di Londra tramite la British Political Residency di Manama."
      : '';
  const phases = spec.getTimeline(gulfJurisdictionNote);
  for (const phase of phases) {
    if (step >= phase.minStep) {
      return {
        name: phase.title,
        adminTitle: phase.adminEntity,
        note: phase.note,
      };
    }
  }
  const last = phases[phases.length - 1];
  return {
    name: last.title,
    adminTitle: last.adminEntity,
    note: last.note,
  };
}
