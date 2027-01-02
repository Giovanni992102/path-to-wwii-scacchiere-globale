/**
 * Historical Flag Resolver & Verification Engine
 * Implements the Historical Flag Resolution & Verification Protocol (SKILL: historical-flag-resolver)
 *
 * Ensures deterministic, anti-anachronistic resolution of state and war flags, civil flags,
 * and naval ensigns across calendar dates (YYYY-MM-DD) and timeline steps.
 */

export interface FlagValidityWindow {
  valid_from: string; // YYYY-MM-DD
  valid_to: string;   // YYYY-MM-DD
}

export interface FlagAsset {
  file_name: string;
  source_repository: 'Wikimedia Commons' | 'Wikidata' | 'Flags of the World' | 'Constitutional Archive' | 'Local SVG';
  direct_svg_url: string;
  commons_page: string;
  license: string;
}

export interface HistoricalFlagMetadata {
  entity_id: string;
  common_name: string;
  historical_name_at_date: string;
  query_date: string;
  flag_status: 'official' | 'de_facto' | 'civil' | 'war_state';
  flag_category: 'state_and_national' | 'state_war' | 'civil_merchant' | 'transitional';
  validity_window: FlagValidityWindow;
  asset: FlagAsset;
  historical_rationale: string;
  flags_of_the_world_ref: string;
  wikidata_item_id?: string;
}

/**
 * Mapping of app timeline step index (0-18) to canonical calendar date (YYYY-MM-DD)
 */
export const STEP_CHRONOLOGICAL_DATES: Record<number, string> = {
  0: '1936-01-31',  // GEN 1936: Status quo Versailles (<= 31 Gen 1936)
  1: '1938-03-12',  // MAR 1938: Anschluss d'Austria
  2: '1938-10-31',  // OTT 1938: Accordo di Monaco, Sudeti, Zaolzie, Hatay, Vinaròs, Wuhan, Canton, Khasan & Pace del Chaco (Mar–31 Ott 1938 · pre-Arbitrato Vienna 2 Nov)
  3: '1939-03-15',  // MAR 1939: Fine della Cecoslovacchia e Memel
  4: '1939-04-07',  // APR 1939: Invasione italiana dell'Albania
  5: '1939-09-30',  // SET 1939: Invasione della Polonia (Scoppio WWII · <= 30 Set 1939)
  6: '1940-06-22',  // GIU 1940: Armistizio di Compiègne e caduta della Francia
  7: '1940-10-31',  // OTT 1940: Patto Tripartito, Arbitrati Balcanici e Invasione della Grecia (Giu – 31 Ott 1940)
  8: '1941-04-06',  // APR 1941: Operazione 25 e Marita (Balcani e Grecia)
  9: '1941-12-07',  // DIC 1941: Attacco a Pearl Harbor
  10: '1942-08-07', // AGO 1942: Sbarco a Guadalcanal e Battaglia del Caucaso
  11: '1942-11-08', // NOV 1942: Operazione Torch e Sacca di Stalingrado (Urano)
  12: '1943-07-10', // LUG 1943: Sbarco in Sicilia (Husky) e Battaglia di Kursk
  13: '1943-09-08', // SET 1943: Armistizio di Cassibile e proclamazione della RSI
  14: '1944-06-06', // GIU 1944: D-Day in Normandia e Operazione Bagration
  15: '1944-08-25', // AGO 1944: Liberazione di Parigi e Rivolta di Varsavia
  16: '1944-12-16', // DIC 1944: Offensiva delle Ardenne, Budapest e Curlandia
  17: '1945-04-25', // APR 1945: Insurrezione 25 Aprile in Italia, Elbe Day e Berlino
  18: '1945-09-02', // SET 1945: Resa del Giappone USS Missouri e nuovo ordine postbellico
  19: '1947-09-30', // SET 1947: Partizione dell'India, Trattati di Parigi, FTT Trieste, Dottrina Truman
  20: '1947-12-31', // DIC 1947: Controffensiva PCC in Cina, Prima Guerra del Kashmir, Risoluzione ONU 181, RPR Romania, Costituzione Dimitrov Bulgaria, Governo Provvisorio DSE
  21: '1948-06-30', // GIU 1948: Indipendenza di Birmania e Ceylon, Proclamazione di Israele e Prima Tregua ONU, Colpo di Stato di Praga, Rottura Tito-Stalin, Blocco di Berlino e Trizona, Accordo di Renville
  22: '1948-12-31', // DIC 1948: Due Coree (ROK/PRK), Fine Campagna di Liaoshen & Huaihai/Pingjin in Cina, Operazione Polo a Hyderabad, Cessate il Fuoco Kashmir, Yoav/Horev/Hiram, Tutto-Palestina (Gaza), Gerico, Operatie Kraai & PDRI
  23: '1949-06-30', // GIU 1949: Proclamazione RFT/BRD (23 mag), Fine Blocco Berlino (12 mag), Stato del Vietnam (14 giu), Terranova in Canada (31 mar), Irlanda Repubblica (18 apr), Attraversamento Yangtze, Linea Verde & Evacuazione Yogyakarta
  24: '1949-12-31', // DIC 1949: Proclamazione RPC a Pechino (1° ott), Ritiro ROC a Taipei (7 dic), Nascita RDT/DDR (7 ott), Stati Uniti d'Indonesia RIS (27 dic), Costituzione Rep. Pop. Ungherese (20 ago), Fine Guerra Civile Greca (16 ott), Laos & Cambogia Stati Associati, Armistizio Israele-Siria
  25: '1950-06-30', // GIU 1950: Scoppio Guerra di Corea (Caduta di Seul 28 giu), Repubblica dell'India (26 gen), AFIS in Somalia (1° apr), Annessione Giordana della Cisgiordania (24 apr), Presa RPC di Hainan/Zhoushan/Xichang, Centralizzazione RIS & Insurrezione RMS ad Ambon, Bandiera Malesia a 11 strisce (26 mag)
  26: '1950-12-31', // DIC 1950: Controffensiva PVA in Corea al 38° Parallelo & Comando ONU (UNC), Stato Unitario Repubblica d'Indonesia (17 ago), Disfatta Francese sulla RC4 in Vietnam, Battaglia di Chamdo in Tibet & Risoluzione ONU 390 A(V) sull'Eritrea
  27: '1951-06-30', // GIU 1951: Linea Kansas/Wyoming in Corea (Seul ROK-UNC dal 15 mar; offerta Ridgway 30 giu), Accordo dei 17 Punti sul Tibet (23 mag, EPL non a Lhasa), Trattato CECA (18 apr) & SHAPE NATO (2 apr), Nazionalizzazione Petrolio Iran & Crisi di Abadan, Compromesso di Delhi in Nepal & Bandiera Ceylon (2 mar)
  28: '1951-12-31', // DIC 1951: Indipendenza del Regno Unito di Libia (24 dic, bandiera LBY_1951), Ingresso EPL a Lhasa in Tibet (9 set / 26 ott), Panmunjom & Linea di Demarcazione Militare in Corea (27 nov), Offensiva francese su Hòa Bình in Vietnam (14 nov), Firma Trattato di San Francisco (8 set, ancora SCAP), Re Baldovino in Belgio (17 lug), Re Talal in Giordania (5 set) & Crisi del Canale di Suez (ott 1951)
  29: '1952-12-31', // DIC 1952: Fine Occupazione Alleata SCAP & Piena Sovranità del Giappone (28 apr; Okinawa/Amami/Bonin USCAR), Federazione di Etiopia ed Eritrea (15 set, bandiera ERI_1952), Stato Libero Associato di Porto Rico (25 lug, bandiera PRI_1952), Costituzione Repubblica Popolare Rumena (24 set, bandiera ROM_1952 con stella rossa), Costituzione Repubblica Popolare Polacca PRL (22 lug), Allargamento NATO a Grecia e Turchia (18 feb), Entrata in vigore CECA (23 lug), Ascesa Regina Elisabetta II (6 feb), Rivoluzione Egiziana (23-26 lug, Re Fuad II ancora Regno d'Egitto), Re Hussein in Giordania (11 ago), Evacuazione francese di Hòa Bình & Campagna del Nord-Ovest in Vietnam (Nà Sản & Điện Biên Phủ), Emergenza Mau Mau in Kenya (20 ott), Rivoluzione Boliviana (apr-ott) & Golpe di Batista a Cuba (10 mar)
  30: '1953-12-31', // DIC 1953: Armistizio di Panmunjom e DMZ coreana (27 lug); morte di Stalin (5 mar, Malenkov/Chruščëv & epurazione Berija); insediamento Pres. Eisenhower (20 gen); proclamazione Repubblica d'Egitto (18 giu, Naguib/Nasser; doppia bandiera verde 1922 + Bandiera della Liberazione EGY_LIB_1953); Operazione Ajax in Iran (19 ago, Zahedi & Scià); Federazione di Rhodesia e Nyasaland (1 ago / 23 ott, bandiera FRN_1953 del 7 set); indipendenza piena di Laos (22 ott) e Cambogia (9 nov, CAM_SOVEREIGN_1953); invasione Việt Minh/Pathet Lao del Laos & Operazione Castor a Điện Biên Phủ (20 nov); restituzione Isole Amami al Giappone (25 dic); rivolta 17 giu nella DDR; golpe Rojas Pinilla in Colombia (13 giu); crisi di Trieste ott-nov 1953 (TLT ancora attivo)
  31: '1954-12-31', // DIC 1954: Caduta di Điện Biên Phủ (7 mag) & Accordi di Ginevra (20–21 lug: partizione Vietnam al 17° parallelo con Hà Nội RDV 10 ott e Hải Phòng 300 giorni fino mag 1955; Pathet Lao Phongsaly/Houaphanh; Cambogia unitaria); Memorandum di Londra per Trieste (5/26 ott: Zona A ITA, Zona B DFJ, fine TLT); trasferimento de facto India Francese (1° nov) & liberazione Dadra e Nagar Haveli (2 ago); SEATO Patto di Manila (8 set); Trattato USA–ROC (2 dic) nella Prima Crisi dello Stretto di Taiwan; Guerra d'Algeria Toussaint Rouge (1° nov); Accordo Suez (19 ott) & ascesa Nasser (14 nov); Accordi di Parigi (23 ott, non ancora in vigore fino mag 1955); golpe Guatemala (27 giu) & morte Vargas in Brasile (24 ago); Flags Act australiano in vigore (14 apr, AST_FLAGS_ACT_1954)
  32: '1955-12-31', // DIC 1955: Trattato di Stato Austriaco (15 mag / 27 lug) & Neutralità Permanente dell'Austria (26 ott, fine occupazione quadripartita); Sovranità RFT (5 mag) & Ingresso NATO/UEO (9 mag); Sovranità RDT (20 set) & Nascita del Patto di Varsavia (14 mag, 8 membri); Referendum Saar (23 ott, ancora protettorato autonomo); Patto di Baghdad (feb–nov: IRQ, TUR, UK, PAK, IRN); Evacuazione francese di Hải Phòng (16 mag -> 100% Nord 17° parallelo alla RDV, nuova bandiera stella a bordi dritti 30 nov 1955) & Proclamazione Repubblica del Vietnam a Sud (26 ott, Ngô Đình Diệm); Presa RPC di Yijiangshan e Dachen nello Zhejiang (gen–feb) & Ritiro URSS da Port Arthur/Dalian (mag); Insurrezione EOKA a Cipro (1° apr / emergenza 26 nov); Ammutinamento di Torit e guerra civile nel Sudan meridionale (18 ago, Sudan ancora Condominio Anglo-Egiziano al 31 dic); Massacri di Philippeville in Algeria (20 ago) & Rientro Sultano Mohammed V in Marocco (16 nov, ancora protettorato); Revolución Libertadora in Argentina (16–23 set); Conferenza di Bandung (apr) & Ammissione di 16 Stati all'ONU (14 dic)
  33: '1956-12-31', // DIC 1956: Indipendenza Repubblica del Sudan (1° gen, bandiera SUD_1956 & guerra civile meridionale); Indipendenza Marocco (2 mar FRA / 7 apr SPA / Tangeri de facto 29 ott, bandiera MAR_1956; Ceuta/Melilla/Ifni/Capo Juby/Sahara alla SPA); Indipendenza Regno di Tunisia (20 mar, bandiera TUN_1956, ancora monarchia); Repubblica Islamica del Pakistan (23 mar, PAK_1956); XX Congresso PCUS (25 feb), scioglimento Cominform (17 apr) & declassamento RSS Carelo-Finlandese a RSSA nella RSFSR (16 lug, 15 RSS URSS); Ottobre Polacco (Gomułka 19–21 ott) & Rivoluzione Ungherese (23 ott – 11 nov, Operazione Turbine 4 nov, Kádár, tricolore HUN_1956 senza stemma Rákosi); Crisi di Suez (nazionalizzazione 26 lug, invasione 29 ott–6 nov, evacuazione UK/FRA 22 dic con UNEF & Sinai/Gaza ancora occupati da Israele al 31 dic); States Reorganisation Act in India (1° nov: 14 Stati e 6 Territori dell'Unione) & cessione Pondichéry (28 mag); Rivolta Khampa in Sichuan/Qinghai; Repubblica Autonoma del Togo (30 ago) & unione Togo Britannico alla Costa d'Oro (Ris. ONU 1044 13 dic); Congresso Soummam & Battaglia d'Algeri; Trattato di Lussemburgo Saar (27 ott, ultimo giorno protettorato al 31 dic); sbarco del Granma a Cuba (2 dic -> Sierra Maestra)
  34: '1957-12-31', // DIC 1957: Reintegrazione politica del Saarland come 10° Land della RFT (1° gen); Indipendenza del Dominion del Ghana + Togo Britannico (6 mar, bandiera GHA_1957); Evacuazione israeliana dal Sinai e da Gaza con UNEF (6–8 mar); Trattati di Roma CEE/Euratom (25 mar); Legge II ungherese formalizza il tricolore senza stemma (23 mag, HUN_1956); Proclamazione della Repubblica di Tunisia (25 lug, Habib Bourguiba) & Re Mohammed V in Marocco (ago, Tangeri integrata 1° gen); Indipendenza della Federazione della Malesia (31 ago, Hari Merdeka, bandiera sovrana MAL_FED_1950; Singapore/Sarawak/Sabah/Brunei ancora UK); Sputnik 1 (4 ott); Canadian Red Ensign con foglie d'acero rosse (8 ott, CAN_1957); Fine Battaglia d'Algeri (ott) & Linea Morice (set); Accordi di Vientiane in Laos (2–19 nov -> Phongsaly/Houaphanh reintegrate); Guerra d'Ifni nell'AOE (23 nov); Dissidenze Permesta/Sumatra in Indonesia (mar/dic); NHTA in India (1° dic)
  35: '1958-12-31', // DIC 1958: Repubblica Araba Unita RAU Egitto-Siria (1°/22 feb, UAR_1958) & Stati Arabi Uniti con lo Yemen (8 mar); Rivoluzione del 14 luglio in Iraq (Gen. Qasim, scioglimento Federazione Araba, bandiera provvisoria pre-luglio 1959); Crisi del Libano (Blue Bat & Fuad Chehab); Quinta Repubblica Francese (4 ott, De Gaulle), Indipendenza Guinea (2 ott, GUI_1958) & 12 Repubbliche autonome Comunità Francese (prime bandiere MAD_1958, COG_1958, CAF_1958); GPRA al Cairo (19 set); Trattato Angra de Cintra (1°–10 apr, Tarfaya al Marocco); Federazione Indie Occidentali (3 gen, WIF_1958); CEE/Euratom in vigore (1° gen); Colpi militari in Pakistan, Tailandia e Birmania (ott); 2ª Crisi Stretto di Taiwan (23 ago); Sconfitta PRRI/Permesta; Vigilia caduta di Batista a Cuba (31 dic)
  36: '1959-12-31', // DIC 1959: Trionfo Rivoluzione Cubana (1°–8 gen, Governo Rivoluzionario di Cuba); Alaska 49° Stato USA (3 gen) & Hawaii 50° Stato USA (21 ago, bandiera 49 stelle dal 4 lug & EO 10834 50 stelle 21 ago); Rivolta di Lhasa (10–21 mar) & abolizione Kashag Tibet (28 mar, sola bandiera RPC); Scontri sino-indiani Longju (25 ago) & Passo Kongka/Aksai Chin (20–21 ott); Stato di Singapore autogoverno interno (3 giu, Lee Kuan Yew, bandiera SGP_1959 3 dic); Ripresa Guerra Civile Laos (Pathet Lao Phongsaly/Houaphanh) & Sentiero Ho Chi Minh/guerriglia Sud Vietnam (Gruppo 559 mag); Federazione del Mali (4 apr, MLI_FED_1959) & 7 bandiere 1959 Comunità Francese (MRT, GAB con cantone, TCD, BEN, NER, CIV, HVO); Rivoluzione Ruandese (1–14 nov) & moti Léopoldville Congo Belga (4–7 gen); Camerun vigilia 1° gen 1960; Saarland Tag X (6 lug); Accordi Zurigo-Londra Cipro (19 feb) & elezione Makarios III (13 dic); Uscita formale Iraq Patto di Baghdad (24 mar), nuova bandiera Iraq Qasim (14 lug) & nascita CENTO (19 ago, Ankara); Trattato Antartico (1° dic); Galles Drago Rosso (23 feb) & Costituzione Brunei (29 set)
  37: '1960-12-31', // DIC 1960: "L'Anno dell'Africa" — 17 Nuovi Stati Indipendenti (CMR, TOG, MDG, COD, SOM, BEN, NER, HVO, CIV, TCD, CAF, COG, GAB, SEN, MLI, NGA, MRT); Crisi del Congo in 4 zone (COD, KAT, SKAS, CON_STA · ONUC · Lumumba vivo a Thysville); Unificazione Repubblica Somala (1° lug); Scissione Federazione del Mali (SEN 20 ago / MLI 22 set con kanaga provvisorio); Indipendenza Repubblica di Cipro & Basi Sovrane UK Akrotiri/Dhekelia (16 ago); Ghana Repubblica (1° lug); Corea del Sud Rivoluzione d'Aprile & 2ª Repubblica; Golpe Turchia (27 mag, Cemal Gürsel); Fondazione OPEC a Baghdad (14 set); Bandiera USA 50 stelle (4 lug) & Elezione JFK (Eisenhower in carica al 31 dic); Fine Emergenza Malese (31 lug); Laos (Kong Le & Battaglia di Vientiane); Nascita FNL/Viet Cong a Tây Ninh (20 dic); Sharpeville Sudafrica (Unione Commonwealth)
  38: '1961-12-31', // DIC 1961: Muro di Berlino (12–13 ago); Indipendenza Sierra Leone (27 apr, SLE_1961), Kuwait (19 giu, KWT_1961) & Tanganica (9 dic, TGN_1961; Zanzibar ancora UK); Repubblica del Sudafrica fuori dal Commonwealth (31 mag); Secessione della Siria dalla RAU (28 set, SYR_1961 tre stelle rosse) & fine Stati Arabi Uniti con Yemen (26 dic); Camerun Britannico: Nord alla Nigeria (1° giu) & Sud alla Rep. Federale del Camerun (1° ott, CMR_1961 2 stelle gialle); Mali senza kanaga (1° mar, MLI_1961); Operazione Vijay India su Goa, Daman e Diu (18–19 dic) & DNH Territorio Unione (11 ago); Guerra d'Indipendenza in Angola; Riunificazione Stanleyville/Kivu/Sud-Kasai in COD vs Katanga ONUC; Crisi Biserta & Algeria francese; Baia dei Porci Cuba (17–19 apr); Park Chung-hee Corea (16 mag); Morte Trujillo Rep. Dom. (30 mag); Volgograd (10 nov)
  39: '1962-12-31', // DIC 1962: 7 Nuovi Stati Indipendenti (WSM 1° gen, RWA & BDI 1° lug, DZA 3/5 lug, JAM 6 ago, TTO 31 ago, UGA 9 ott); Fine Federazione Indie Occidentali (31 mag); Annessione dell'Eritrea all'Etiopia (15 nov, fine ERI_1952); Nuova Guinea Occidentale sotto UNTEA (1° ott); Golpe Ne Win in Birmania (2 mar); Guerra Civile Yemen del Nord (YAR 26–27 set vs realisti YEM); Guerra Sino-Indiana Aksai Chin & NEFA (20 ott – 21 nov) + ratifica Pondichéry (16 ago); Crisi dei Missili di Cuba (16–28 ott); Op. Grand Slam ONUC in Katanga (28–30 dic)
  40: '1963-12-31', // DIC 1963: Federazione della Malaysia (`MYS_1963`, 16 set) & Konfrontasi; Irian Barat dall'UNTEA all'Indonesia (1° mag); Indipendenza Sultanato di Zanzibar (`ZAN_1963`, 10 dic) & Kenya (`KEN_1963`, 12 dic · Guerra Shifta); Resa Katanga a Kolwezi (15–21 gen) & rivolta Kwilu; Scioglimento Federazione Rhodesia-Nyasaland (31 dic); Guerra Guinea-Bissau PAIGC (23 gen); Evacuazione francese Biserta (15 ott); Golpe Ba'ath in Iraq (8 feb, `IRQ_1963` 31 lug) & Siria (8 mar, `SYR_1963`); Fondazione OUA (25 mag); Repubblica Federale Nigeria (1° ott); Nagaland 16° Stato India (1° dic); Assassinio JFK -> LBJ (22 nov); Golpe contro Diệm Vietnam del Sud (1–2 nov); Terza Repubblica Corea del Sud (17 dic)
  41: '1964-12-31', // DIC 1964: Rivoluzione Zanzibar (12 gen) & Unione Tanganica–Zanzibar -> Tanzania (`TZA_1964`, 26 apr / 29 ott); Indipendenza Malawi (`MWI_1964`, 6 lug), Stato di Malta (`MLT_1964`, 21 set) & Repubblica dello Zambia (`ZMB_1964`, 24 ott); Costituzione Luluabourg RDC (`COD_1964`, 1° ago · Dragon Rouge 24 nov); Rhodesia bandiera azzurra (`RHO_1964`, 8 apr · ridenominazione 24 ott); Repubblica del Kenya (12 dic); Golfo del Tonchino & Pierce Arrow (2–5 ago); Bình Giã (dic) & Barrel Roll Laos; FRELIMO Mozambico (25 set); UNFICYP Linea Verde & Enclavi Cipro; Test Nucleare RPC Lop Nur (16 ott); Destituzione Chruščëv (14 ott); Golpe Brasile (31 mar) & Bolivia (4 nov); Re Faysal Arabia Saudita (2 nov); Fondazione OLP Gerusalemme Est (28 mag)
  42: '1965-12-31', // DIC 1965: 3 Nuovi Stati Indipendenti (Gambia `GMB_1965` 18 feb, Sultanato Maldive `MDV_1965` 26 lug, Repubblica di Singapore `SGP_1965` 9 ago); Bandiera canadese Maple Leaf (`CAN_1965` 15 feb); UDI Rhodesia (`RHO` / `RHO_1964` 11 nov); Autogoverno Isole Cook (`CK_COOK` / `NZL` 4 ago); Golpe Boumédiène Algeria (`DZA` 19 giu), crisi G30S Indonesia (`IDN` 30 set, Sukarno presidente formale), Mobutu RDC (`COD` 24–25 nov), Soglo Dahomey (`BEN` nov-dic), Bokassa RCA (`CAF` 31 dic) & fallito golpe Hutu Burundi (`BDI` ott); Guerra del Vietnam (Rolling Thunder 2 mar, Marines Đà Nẵng 8 mar, Ia Drang nov); Seconda Guerra Indo-Pakistana (cessate il fuoco 23 set pre-Tashkent); Op. Power Pack Rep. Dominicana (28 apr); Regione Autonoma Tibet (`CHN_TIBET` 1° set)
  43: '1966-12-31', // DIC 1966: 4 Nuovi Stati Indipendenti (Guyana `GUY_1966` 26 mag, Botswana `BWA_1966` 30 set, Lesotho `LSO_1966` 4 ott, Barbados `BRB_1966` 30 nov); Malawi Repubblica (6 lug) & Burundi Repubblica (`BDI_1966` senza tamburo karyenda dal 29 nov, prima delle 3 stelle del giu 1967); Ghana golpe NLC (24 feb) con abolizione della banda bianca del 1964–1966 (`GHA_1964`) e ripristino della fascia oro del 1957 (`GHA_1966`, 28 feb); Uscita Francia dal comando militare integrato NATO (7 mar); Supersemar Indonesia (11 mar); Rivoluzione Culturale RPC (mag-ago); Ritiro Tashkent India-Pakistan (25 feb) & Punjab Reorganisation Act (`IN_HAR`/`IN_CHA`/`IN_HP`/`IN_PUN` 1° nov); Africanizzazione toponimi RDC (Kinshasa 30 giu); Inizio guerriglia SWAPO Namibia (26 ago) & Guerra della Boscaglia Rhodesia (28 apr); Fine Konfrontasi Borneo (11 ago); Escalation Vietnam & ritiro USA dalla Rep. Dominicana (21 set)
  44: '1967-12-31', // DIC 1967: Guerra dei Sei Giorni (5–10 giu: Israele `ISR` su Sinai, Gaza, Cisgiordania, Gerusalemme Est & Golan · chiusura Canale di Suez); Secessione Repubblica del Biafra (`BIA`, 30 mag, `BIA_1967` · Guerra Civile Nigeriana · Umuahia & Port Harcourt tenute); Indipendenza Repubblica Popolare dello Yemen Meridionale (`YMD`, 30 nov, `YMD_1967` · NLF · Aden) & Kuria Muria a Mascate e Oman; Golpe dei Colonnelli in Grecia (21 apr) & esilio Re Costantino II (13 dic); Deposizione formale Sukarno MPRS Indonesia (12 mar, Gen. Suharto Pres. ad interim); 5 Stati Associati Indie Occidentali UK (`ATG_1967`, `LCA_1967`, `GRD_1967`, Dominica, Saint Kitts-Nevis-Anguilla); Bandiera Burundi a 3 stelle rosse (`BDI_1967`, 28 giu); Amministrazione Provvisoria Turco-Cipriota (28 dic); Sgombero finale basi NATO/USA dalla Francia (1° apr -> SHAPE a Mons/Casteau); Trattato di Fusione CEE (1° lug) & ASEAN (8 ago); 9 Comitati Rivoluzionari RPC; Morte Che Guevara in Bolivia (9 ott) & assedio Khe Sanh Pre-Têt in Vietnam (~485k USA)
  45: '1968-12-31', // DIC 1968: 4 Nuovi Stati Sovrani (Nauru `NRU_1968` 31 gen, Mauritius `MUS_1968` 12 mar, Swaziland `SWZ_1968` 6 set, Guinea Equatoriale `GNQ_1968` 12 ott); Primavera di Praga & Invasione Patto di Varsavia in Cecoslovacchia (`CZE`, 20–21 ago Operazione Danubio, presenza permanente URSS dal 16 ott, Stato ancora unitario fino al 1° gen 1969); Ritiro formale Albania (`ALB`) dal Patto di Varsavia (13 set); Offensiva del Têt (`SVN`) & Stop totale bombardamenti USA *Rolling Thunder* su `VIE` (1° nov); Biafra (`BIA`) ridotto alla sacca interna di Umuahia–Uli dopo perdita Onitsha (mar), Port Harcourt (19 mag), Aba & Owerri (set); Repubblica delle Maldive (11 nov, `MDV_1965` senza stendardo sultaniale); Bandiera Rhodesia verde-bianco-verde (`RHO_1968`, 11 nov); Restituzione USA Ogasawara/Bonin al Giappone (`JP13`, 26 giu); Evacuazione francese Mers el-Kébir (`DZA`, 1° feb); 29 Comitati Rivoluzionari completati in Cina (5 set); Golpe Iraq (lug), Congo-Brazzaville (dic), Perù (3 ott), Panama (11 ott), Mali (19 nov) & AI-5 Brasile (13 dic); LBJ ancora Presidente USA al 31 dic & Ifni ancora spagnola
  46: '1969-12-31', // DIC 1969: Nessun nuovo Stato sovrano; Retrocessione Ifni (`ES_IFNI` SPA -> `MAR`, Trattato di Fez 4 gen / 30 giu); Federazione interna Cecoslovacca (1° gen) & Husák (17 apr); Annessione formale Irian Barat (`IDPA`/`IDPB` -> `IDN`, PEPERA & Ris. AG ONU 2504 19 nov); Rivoluzioni/Golpe Sudan (Nimeiry 25 mag, ancora bandiera 1956), Yemen del Sud (`YMD` Movimento Correttivo 22 giu), Libia (Gheddafi 1° set, nuova bandiera `LBY_1969` 7 nov), Somalia (Siad Barre 21 ott); Bhutan bandiera arancio `BHU_1969`; Ghana Seconda Repubblica conferma `GHA_1966`; Scontri sino-sovietici Ussuri/Zhenbao (2–15 mar) & Xinjiang/Tielieketi (13 ago); Irlanda del Nord Operation Banner (14 ago) & chiusura Gibilterra (8 giu); Guerra d'Attrito Suez/Bar-Lev (8 mar) & Accordo del Cairo Libano (3 nov); Biafra sacca finale Owerri–Orlu–Uli dopo caduta Umuahia (22 apr, ancora vivo pre-gen 1970); Nixon (20 gen), Apollo 11 (20 lug), Pompidou (20 giu), Brandt Ostpolitik (21 ott), Ho Chi Minh +2 set, GRP Vietnam Sud (8 giu), Malaysia MAGERAN (13 mag), Guerra del Calcio SLV/HND (lug, zero cambi confini) & Anguilla Sheepskin (19 mar)
  47: '1970-12-31', // DIC 1970: 2 Nuovi Stati Sovrani nel Pacifico (Tonga `TON_1970` 4 giu, Figi `FJI_1970` 10 ott, 127° ONU); Resa definitiva del Biafra (`NGA` 100%, 15 gen); Repubblica Khmer (`CAM_1970`, 9 ott dopo golpe Lon Nol 18 mar) vs `GRUNK`/Khmer Rossi & NVA nel NE + Incursione Cambogia (29 apr–22 lug); Vietnamizzazione ~334.6k USA; Cessate il fuoco Piano Rogers su Suez (7–8 ago, Sinai ancora 100% `ISR`) & Sadat succede a Nasser (28 set/15 ott); Settembre Nero in Giordania (Ajloun–Jerash); Assad Siria (13 nov); Qaboos Sultanato dell'Oman (`OMN_1970`, 23 lug/17 dic); Fine guerra civile Yemen del Nord (`YAR` 100%); Yemen del Sud PDRY (30 nov); Bandiera Sudan panaraba (`SUD_1970`, 20 mag) & Congo-Brazzaville rossa (`COG_1970`, 2 gen); Repubbliche di Guyana (23 feb), Rhodesia (2 mar) & Gambia (24 apr); Allende in Cile (3 nov); Ostpolitik (Mosca 12 ago & Varsavia 7 dic); Crisi Baltica Polonia (Gierek 20 dic); Elezioni Pakistan (7 dic, Est ancora `PAK`); Crisi d'Ottobre Quebec risolta; Anti-1971 guardrails (NO Bangladesh, NO Idi Amin, NO Indip. Golfo, NO Zaire, NO PRC all'ONU, NO Falco di Quraysh)
  48: '1971-12-31', // DIC 1971: 4 Nuovi Stati Sovrani (Bahrein `BHR_1971` 15 ago, Qatar `QAT_1971` 3 set, Emirati Arabi Uniti `ARE_1971` 2 dic senza Ras al-Khaimah `RAK_1820`, Bangladesh `BGD_1971` con mappa dorata 16 dic); Terza Guerra Indo-Pakistana (occupazioni occidentali Turtuk/Kargil, Tharparkar/Sindh, Shakargarh vs Chumb/Hussainiwala al 31 dic) & Bhutto (20 dic); Himachal Pradesh 18° Stato India (25 gen); Occupazione iraniana Abu Musa & Tunb (30 nov); Espulsione OLP da Ajloun-Jerash in Giordania (13-19 lug); Repubblica Araba d'Egitto (`EGY` dal 2 set, ancora bandiera `UAR_1958` 2 stelle); Repubblica dello Zaire (`ZAI_1971` 27 ott/21 nov); Ris. ONU 2758 (`CCP_CHI` sostituisce `CHI` 25 ott, morte Lin Biao 13 set); Golpe Idi Amin Uganda (25 gen), Memorandum Turchia (12 mar), Assad eletto Siria (mar), Sudan contro-golpe Nimeiry lug & guerra Anyanya, Hugo Banzer Bolivia (21 ago), auto-golpe Thanom Thailandia (17 nov), Lam Son 719 Laos & ~156.8k USA Vietnam Sud; Anti-1972 guardrails (NO Falco Quraysh FAR, NO Bangladesh senza mappa, NO RAK negli EAU, NO Nixon Cina, NO pace Addis Abeba, NO Okinawa JAP, NO Sri Lanka)
  49: '1972-12-31', // DIC 1972: Zero nuovi Stati sovrani indipendenti; Adesione Ras al-Khaimah agli EAU (10 feb); Restituzione USA di Okinawa al Giappone (`JP47` -> `JAP`, 15 mag); Repubblica dello Sri Lanka (`LKA_1972`, 22 mag); Repubblica Unita del Camerun (`CMR`, 20 mag/2 giu); Visita Nixon Cina & Comunicato di Shanghai (21-28 feb); SALT I & ABM Mosca (26 mag); Grundlagenvertrag RFT-RDT (21 dic); Accordo di Simla & Linea di Controllo LoC Kashmir + Riorganizzazione Nord-Est India (`Manipur`/`Tripura`/`Meghalaya`/`Mizoram`/`Arunachal Pradesh`, 21 gen); Accordo di Addis Abeba Sud Sudan Autonomo (27 feb); Offensiva di Pasqua Vietnam (`VN25_S` -> `VIE`, Linebacker II 18-29 dic, ~24.2k USA); Governo Diretto UK in Irlanda del Nord (24-30 mar); Bandiere FAR Falco di Quraysh (`EGY_1972`/`SYR_1972`/`LBY_1972`, 1° gen), Bangladesh senza mappa (`BGD_1972`, 13/17 gen), Bahrein 8 punte standardizzate (`BHR_1972`, 17 feb); Anti-1973 guardrails (NO Accordi di Parigi Vietnam, NO Bahamas/Guinea-Bissau, NO RFT/RDT all'ONU, NO Repubbliche Grecia/Afghanistan, NO golpe Pinochet Cile, NO Guerra del Kippur)
  50: '1973-12-31', // DIC 1973: Bahamas indipendenti (`BHS_1973` 10 lug), Guinea-Bissau UDI PAIGC (`GNB_1973` 24 set) vs Portogallo a Bissau/costa/Bolama, Papua Nuova Guinea autogoverno (1° dic); Abolizioni monarchiche Grecia (1° giu / Ioannidis 25 nov, mantiene `GRE_1970`) & Afghanistan (`AFG_1973` 17 lug, senza aquila 1974); Golpe Uruguay (27 giu), Ruanda (5 lug), Cile (Pinochet 11 set) & rivolta studenti Thailandia (14 ott); CEE 9 (UK/IRE/DEN 1° gen), BRD+DDR+BHS all'ONU (18 set -> 135 membri), OUA `GNB` (19 nov), OPEC `ECU` + embargo ott; Guerra del Kippur congelata (Egitto km 101/Adabiya su West Bank & Sinai `ISR` con 2 teste ponte; Siria Golan + Bashan `ISR`); Accordi di Parigi Vietnam (ritiro USA 29 mar, pelle di leopardo) & stop bombardamenti Cambogia (15 ago); India `Karnataka`/`Lakshadweep` (1° nov) & `GNQ_1973` (12 lug); Anti-1974 guardrails (NO disimpegni Sinai/Golan 1974, NO Rivoluzione Garofani POR, NO crisi Cipro lug 1974, NO dimissioni Nixon, NO Derg Etiopia, NO Grenada, NO AFG_1974)
  51: '1974-12-31', // DIC 1974: Grenada indipendente (`GRD_1974` 7 feb), Guinea-Bissau riconosciuta da Lisbona ed unificata 100% (`GNB_1973` 10 set/ott), Niue autogoverno con NZL (19 ott); Rivoluzione dei Garofani in Portogallo (25 apr) & Governo di Transizione FRELIMO in Mozambico (20 set); Fine Giunta & Terza Repubblica Ellenica in Grecia (lug/8 dic, mantiene `GRE_1970`); Fine Impero d'Etiopia & Derg (12 set, bandiera transitoria senza corona `ETH_1974`); Bandiera socialista Birmania (`BUR_1974` 3 gen) & Aquila Repubblica dell'Afghanistan (`AFG_1974` 9 mag); Invasione turca e partizione di Cipro (`TUR` + Amm. Autonoma Turco-Cipriota `CYP_TCA` su Kyrenia, Nicosia N, Famagosta N · Linea Verde UNFICYP); Disimpegno Sinai I (evacuazione IDF Suez ovest `EGIS`/`EGSUZ` & UNEF II) & Golan (`SYR_GHT` Bashan & Quneitra UNDOF); Guerra curdo-irachena, Assam/Pokhran Smiling Buddha & Sikkim Stato Associato (4 set); Offensiva NVA/GRP su Phước Long; Dimissioni Nixon -> Gerald Ford (9 ago), Isabelita Perón (1° lug), Niger Kountché (15 apr), Malta Repubblica (13 dic); Anti-1975 guardrails (NO caduta Phnom Penh/Saigon apr 1975, NO indip. Mozambico/Angola/Capo Verde/PNG/Comore/Suriname 1975)
  52: '1975-12-31', // DIC 1975: 7 Nuovi Stati Sovrani (Mozambico `MOZ_1975` 25 giu, Capo Verde `CPV_1975` 5 lug, Comore `COM_1975` 6 lug / 12 nov senza Mayotte FRA, São Tomé e Príncipe `STP_1975` 12 lug / 5 nov, Papua Nuova Guinea `PNG_1975` 16 set, Angola `AGO_1975` 11 nov con Guerra Civile MPLA+Cuba / FNLA+Zaire / UNITA+SAF, Suriname `SUR_1975` 25 nov); Indocina (Phnom Penh 17 apr `CAM_1975`, Saigon 30 apr GRP `SVN_1975`, Laos 2 dic RDP `LAO_1975`); Etiopia `ETH_1975` senza Leone (set); Timor Est FRETILIN `TLS_1975` (28 nov) vs Operasi Seroja `IDN` (7 dic); Marcia Verde Sahara Occ. (MAR/MRT); Sikkim 22° Stato IND; Libano Guerra Civile; Sinai II & Canale Suez riaperto (5 giu); Algeri & Iraq curdi; Helsinki CSCE; Franco->Juan Carlos I; Anti-1976 guardrails (NO riunificazione Vietnam 2 lug 1976, NO RASD 27 feb 1976, NO annessione Timor 17 lug 1976, NO Seychelles indip. 29 giu 1976, NO Siria in Libano giu 1976, NO golpe Argentina 24 mar 1976, Mao & Zhou Enlai vivi)
  53: '1976-12-31', // DIC 1976: Indipendenza Seychelles (`SYC_1976` 29 giu, +Aldabra/Farquhar/Desroches dal BIOT); Proclamazione RASD / Fronte Polisario (`RASD_1976` 27 feb, ritiro spagnolo 26 feb, Convenzione Rabat 14 apr MAR 2/3 & MRT 1/3); Riunificazione Formale Vietnam (`VIE_1955` 2 lug, fine `SVN_1975`, Città di Ho Chi Minh, rimosso 17° parallelo); Kampuchea Democratica (5 gen, `CAM_1975`); Annessione Timor Timur (`IDN` 17 lug vs `TLS_1975` FRETILIN); Angola 100% MPLA (`AGO_1975`, ritiro SAF 27 mar, guerriglia UNITA); Nigeria 19 Stati (3 feb); Libano Intervento Siriano FAD (giu-ott, arresto Linea Rossa Litani); Trinidad e Tobago Repubblica (1° ago); Impero Centrafricano Bokassa I (4 dic); Transkei non riconosciuto (26 ott, `SAF`) & Soweto (16 giu); Cina fine Rivoluzione Culturale (+Zhou 8 gen, +Mao 9 set, Hua Guofeng, arresto Banda dei Quattro 6 ott); Golpe Argentina Videla (24 mar) & Thailandia (6 ott); Anti-1977 guardrails (Gerald Ford ancora Pres. USA fino 20 gen 1977, Gibuti ancora FRA fino 27 giu 1977, Tafari Benti ETH & no Ogaden, Bhutto PAK, `SYC_1976` pre-golpe giu 1977, Libia `LBY_1972` prima bandiera verde nov 1977)
  54: '1977-12-31', // DIC 1977: Indipendenza Gibuti (`DJI_1977` 27 giu, Pres. Hassan Gouled Aptidon); Guerra dell'Ogaden (13 lug, caduta Gode & Jijiga 12-14 set -> 90% Ogaden/Bale alla Somalia, assedio Harar/Dire Dawa ETH); Eritrea (`ERI_EPLF`, `EPLF_1977`: Nakfa & Keren -> 85-90% EPLF/ELF vs enclavi assediate Asmara/Massaua & Assab ETH); Mengistu Pres. Derg & Terrore Rosso (3 feb); Libia Gran Jamahiriya (2 mar) & bandiera verde (`LBY_1977` nov); Seychelles golpe socialista René (5 giu) & bandiera ondulata (`SYC_1977` 29 giu); Spagna stemma transitorio (`SPA_1977` 21 gen) & elezioni Suárez (15 giu); Pakistan golpe Zia-ul-Haq (5 lug); India fine Emergenza & PM Desai (24 mar); USA Pres. Carter (20 gen) & Trattati Torrijos-Carter (7 set, Zona Canale ancora USA); Incoronazione Bokassa I (`CAF` 4 dic); Costituzione URSS Brežnev (7 ott); Shaba I respinta in Zaire (mag); Scontri Cambogia-Vietnam & rottura 31 dic (`CAM`); Sadat a Gerusalemme (19-21 nov, pre-Camp David 1978); Bophuthatswana non riconosciuto (`SAF` 6 dic); Anti-1978 guardrails (no controffensiva Ogaden/Eritrea 1978, no Op. Litani / UNIFIL mar 1978, no Camp David set 1978, no Rivoluzione Saur AFG apr 1978, no invasione totale Cambogia dic 1978, no Salomone/Tuvalu/Dominica, Papa Paolo VI ancora vivo)
  55: '1978-12-31', // DIC 1978: 3 Nuovi Stati Indipendenti (Isole Salomone `SLB_1978` 7 lug, Tuvalu `TVL_1978` 1 ott, Dominica `DMA_1978` 3 nov); Rivoluzione di Saur Afghanistan & bandiera rossa Khalq (`AFG_1978` 19 ott); Comore golpe Denard & bandiera verde (`COM_1978` 1 ott); Grecia Legge 851 ripristina 9 strisce (`GRE_1978` 22 dic); Vittoria etiope-cubana nell'Ogaden (Jijiga 5 mar, ritiro Somalia 15 mar) & controffensiva Eritrea (Asmara/Massaua/Keren riprese -> EPLF arroccato su `HIST_XX_ERITREA_NAKFA_SAHEL`); Invasione Vietnam della Cambogia (25-31 dic: Kratié & province orientali a `VIE`, Phnom Penh ancora `CAM`); Libano Op. Litani, UNIFIL & SLA Fascia di Sicurezza; Accordi di Camp David (17 set, Sinai ancora `ISR`); Shaba II Kolwezi respinta (`ZAI`); Rivoluzione Iraniana & legge marziale; Guerra civile FSLN Nicaragua; Pertini Italia, Papa Giovanni Paolo II (16 ott), Deng Xiaoping III Plenum (dic), Costituzione Spagnola (29 dic); Anti-1979 guardrails (no caduta Phnom Penh 7 gen 1979, no partenza Scià 16 gen / Khomeini / Rep. Islamica, no Switch USA->RPC 1 gen 1979, no Guerra Sino-Vietnamita feb 1979, no Pace Egitto-Israele mar 1979, no caduta Idi Amin apr 1979, no vittoria FSLN lug 1979, no invasione URSS AFG dic 1979, no indipendenza Saint Lucia/Kiribati/Saint Vincent, no Thatcher/Saddam Pres.)
  56: '1979-12-31', // DIC 1979: 3 Nuovi Stati Indipendenti (Saint Lucia `LCA_1979` 22 feb, Kiribati `KIR_1979` 12 lug + Trattato Tarawa 20 set, Saint Vincent e Grenadine `VCT_1979` 27 ott con foglia breadfruit pre-1985); Rivoluzione Islamica Iran (16 gen fuga Scià, 1° feb Khomeini, 1° apr Rep. Islamica, 4 nov Ostaggi Teheran, tricolore `IRN_1979` senza emblema lug 1980, insurrezione curda); Invasione URSS Afghanistan (24-27 dic · Storm-333 · Babrak Karmal · ancora rossa `AFG_1978` pre-apr 1980); Caduta Phnom Penh (7 gen · RPK `CAM_1979` 5 torri vs Khmer Rossi `CAM_DK` 3 torri a Pailin/Oddar Meanchey) & Guerra Sino-Vietnamita (17 feb-16 mar); Pace Egitto-Israele (26 mar · sospesa Lega Araba -> Tunisi) & ritiro israeliano Sinai fino El Arish-Ras Muhammad (`EGSIN`/`EGJS` `EGY` vs `EGSIN_EAST`/`EGJS_EAST` `ISR` Sharm el-Sheikh pre-apr 1982); Ritiro Mauritania (5 ago) & annessione Marocco Dakhla (`MAR` vs `RASD`); Accordi Lancaster House (12-21 dic · Lord Soames `UK` Union Jack su Rhodesia pre-Zimbabwe apr 1980); Soppressione Zona Canale Panama (1° ott -> `PAN`); Sandinisti Nicaragua (19 lug `NIC`); Caduta Idi Amin Uganda (11 apr `UGA`); Op. Barracuda CAR (`CAF` `CAF_1958`); Golpe Obiang GNQ (3 ago -> `GNQ_1968`/`GNQ_1979`); Golpe Grenada Bishop (`GRD`), Ghana Rawlings/Limann (`GHA`), Corea Sud Park/Chun 12.12 (`KOR`), El Salvador (`SLV`), Saddam Hussein Iraq (`IRQ`), Margaret Thatcher UK (`UK`), Grande Moschea Mecca (`SAU`), Switch USA->RPC (`USA`/`CCP_CHI`), Venda fittizio (`SAF`); Anti-1980 guardrails (no Zimbabwe 18 apr 1980, no Guerra Iran-Iraq 22 set 1980, no emblema IRN lug 1980, no tricolore AFG apr 1980, no Solidarność/Vanuatu/Reagan, Tito vivo)
  57: '1980-12-31', // DIC 1980: 2 Nuovi Stati Sovrani (Zimbabwe `ZWE_1980` 18 apr Salisbury, Vanuatu `VUT_1980` 30 lug + soppressione Vemarana Espiritu Santo ago); Scoppio Guerra Iran-Iraq (22 set · caduta Khorramshahr 10 nov, assedio Abadan 6 nov, Qasr-e Shirin/Mehran `IRQ`); Emblema Iran `IRN_1980` (29 lug · 52 ostaggi USA ancora a Teheran); Tricolore AFG `AFG_1980` (21 apr · 85-100k URSS vs 70-80% Mujaheddin & Panjshir); Bandiera 2 stelle Siria `SYR_1980` (30 mar · Egitto mantiene Falco `EGY_1972` fino 1984); Solidarność Polonia (Accordi Danzica 31 ago / 10 nov · Wałęsa); Morte Tito (4 mag · Presidenza Collettiva `DFJ`); Golpe Turchia Kenan Evren (12 set); Gwangju & Quinta Rep. Corea Sud Chun Doo-hwan; Legge Gerusalemme 30 lug / Ris. 478; Intervento Libia a N'Djamena (`TCD`/`LBY` 15 dic); Berm Sahara Occ. (ago); Sendero Luminoso Perù (17 mag); FMLN El Salvador (10 ott); Referendum Quebec NO 59,56% (20 mag); Golpe Suriname/Liberia/Bolivia/Guinea-Bissau/Alto Volta; Obote Uganda (17 dic); Carter ancora Pres. USA & CEE ancora a 9; Anti-1981 guardrails (NO Grecia CEE pre-1° gen 1981, NO Reagan/fine ostaggi pre-20 gen 1981, NO Belize/Antigua indipendenti, NO morte Sadat / Legge marziale Jaruzelski / Golan / fine assedio Abadan, NO `DMA_1981`/`EGY_1984`)
  58: '1981-12-31', // DIC 1981: 2 Nuovi Stati Sovrani (Belize `BLZ_1981` 21 set Belmopan, Antigua e Barbuda `ATG_1981` 1° nov Saint John's); Bandiera costituzionale Spagna `SPA_1981` (19 dic · 23-F · Calvo-Sotelo · NO NATO fino mag 1982); Bandiera Dominica `DMA_1981` (3 nov) & Jersey `UK_JE_1981` (7 apr); Grecia 10° Membro CEE (1° gen) & Fondazione CCG/GCC (25 mag · 6 monarchie Golfo); Reagan Pres. USA & liberazione 52 ostaggi Teheran (20 gen); Mitterrand Pres. Francia (21 mag); Legge marziale Polonia Jaruzelski (13 dic · Solidarność sospeso); Assassinio Sadat -> Hosni Mubarak (6/14 ott · `EGY_1972` · Sinai est ancora `ISR`); Guerra Iran-Iraq (Op. Samen-ol-A'emeh 27-29 set Abadan liberata `IRN` · Khorramshahr ancora `IRQ` fino mag 1982); Raid israeliano Osirak (7 giu · `IQBG` · Ris. 487); Legge Golan (14 dic · `SYR_GOL` · Ris. 497); Ritiro Libico dal Ciad -> Forza OUA (nov · nessuna co-bandiera LBY su `TCD`, Aouzou ancora `LBY`); Golpe Kolingba `CAF` (1° set) & Rawlings `GHA` (31 dic); Guerra di Paquisha Ecuador-Perù (gen-feb); Ciskei non riconosciuto (`SAF` 4 dic); Anti-1982 guardrails (NO Guerra Falklands apr 1982, NO ritiro totale Sinai/Sharm el-Sheikh 25 apr 1982, NO liberazione Khorramshahr 24 mag 1982, NO invasione Libano giu 1982, NO Spagna NATO 30 mag 1982, NO morte Brežnev nov 1982, NO Harare, NO `EGY_1984`)
  59: '1982-12-31', // DIC 1982: Zero nuovi Stati sovrani nel 1982; Guerra delle Falkland/Malvinas (2 apr–20 giu · vittoria UK & Blue Ensign `UK_FK_1948` · Galtieri -> Gen. Reynaldo Bignone 1° lug `ARG`); Evacuazione finale israeliana dal Sinai (25 apr · MFO · eccezione enclave contesa di Taba · ripristino `EGY_1972`); Libano Operazione Pace in Galilea (6 giu · evacuazione OLP a Tunisi 21 ago–1° set · Sabra e Shatila · Amine Gemayel · MNF · Libano Sud/Nabatieh/Shouf `ISR` vs Tripoli/Akkar/Beqaa centro-nord `SYR` vs Beirut `LEB`); Khorramshahr liberata (24 mag · Op. Beit ol-Moqaddas) & Operazione Ramadan in Iraq verso Bassora (`IQBA` 13 lug); Spagna 16° Membro NATO (30 mag) & PM Felipe González (2 dic · `SPA_1981`); Canada Constitution Act (17 apr); Referendum Groenlandia uscita CEE 53% (23 feb · ancora nella CEE fino al 1985); RFT Cancelliere Helmut Kohl (1° ott); URSS morte Leonid Brežnev (10 nov) -> Jurij Andropov (12 nov); Ciad Hissène Habré conquista N'Djamena (7 giu `TCD` senza `LBY`) & GUNT Goukouni nel Tibesti con sostegno `LBY` (`TD_TI` `TCD_FROLINAT`, `TD_AOUZOU` `LBY`); Zimbabwe capitale rinominata Harare (18 apr); Golpe Ríos Montt Guatemala (23 mar) & Ershad Bangladesh (24 mar); Kenya fallito golpe (1° ago); Suriname Omicidi di Dicembre (8 dic); Contras Nicaragua; CGDK Cambogia (22 giu); Anti-1983 guardrails (NO indip. Saint Kitts & Nevis 19 set 1983 / Brunei 1° gen 1984, NO TRNC 15 nov 1983, NO ritiro Shouf set 1983 / attentati Beirut 23 ott 1983, NO Urgent Fury Grenada 25 ott 1983 / KAL 007, NO Sankara/Burkina Faso, NO `MOZ_1983`/`EGY_1984`)
  60: '1983-12-31', // DIC 1983: 1 Nuovo Stato Sovrano (Saint Kitts e Nevis `KNA_1983` 19 set, Basseterre · Anguilla resta `UK`); Proclamazione Unilaterale TRNC Cipro Nord (`TRNC` 15 nov · Ris. ONU 541 · usa bandiera turca `TRNC_1983` fino al 6 mar 1984); Mozambico nuova bandiera `MOZ_1983` (1° mag · libro/zappa/AK-47); Grenada coup & inv. USA Operation Urgent Fury (25 ott `GRD`); Argentina elezione Raúl Alfonsín (30 ott / 10 dic `ARG`); Alto Volta golpe Thomas Sankara (4 ago `HVO` · nome Burkina Faso solo ago 1984); Nigeria golpe Muhammadu Buhari (31 dic `NGA`); Sudafrica referendum tricamerale (2 nov `ZAF`); Libano ritiro IDF all'Awali (3-4 set · Guerra Montagna Shouf `LEB`+PSP/SYR · Libano Sud `ISR`), attentati caserme MNF Beirut (23 ott · MNF resta fino feb 1984) & 2ª evacuazione OLP Tripoli (20 dic); Ciad partizione 15° parallelo Op. Manta (BET `TCD_FROLINAT`+`LBY`, Aouzou `LBY`, Sud/N'Djamena `TCD`); Sudan 2ª Guerra Civile SPLA (`SSD`+`SUD` mag-set); Sri Lanka Black July/LTTE (`LKA` lug); Iran-Iraq Haj Omran/Panjwin (`IQAR`/`IQSU`); Sahara Berm a Smara (`MAR` vs `RASD`); KAL 007 (1° set), Able Archer 83 & Pershing II; Anti-1984 guardrails (NO Brunei 1° gen 1984, NO Burkina Faso 4 ago 1984, NO `TRNC_1984` 7 mar 1984, NO `EGY_1984` 4 ott 1984, NO morte Andropov feb 1984, NO ritiro MNF / Kheibar Majnoon / Indira Gandhi / Hong Kong)
  61: '1984-12-31', // DIC 1984: 1 Nuovo Stato Sovrano (Negara Brunei Darussalam `BRN_1984` 1° gen, Bandar Seri Begawan · 6° ASEAN 7 gen · 48° Commonwealth · 159° ONU 21 set); Burkina Faso (`BFA_1984` 4 ago · ex Alto Volta `HVO` · Sankara); Cipro Nord TRNC bandiera bianca (`TRNC_1984` 7 mar · Ris. ONU 550); Egitto Aquila di Saladino (`EGY_1984` 4 ott); Corea del Sud Taegeukgi standardizzato (`ROK_1984` 21 feb); URSS Konstantin Černenko (13 feb · pre-Gorbačëv); Dichiarazione Congiunta Sino-Britannica Hong Kong (19 dic -> `UK` fino 1997); Sudafrica Costituzione Tricamerale / P.W. Botha (14 set · Vaal Triangle); Accordi Lusaka (16 feb `AOCNN`) & Nkomati (16 mar `MOZ`); Guinea Lansana Conté (3 apr); Isole Cocos in Australia (6 apr); India Op. Blue Star (`IN_PUN` giu), Indira Gandhi -> Rajiv Gandhi (31 ott) & Bhopal (`IN_MP` dic); Reagan rieletto USA (6 nov); Libano crollo Beirut Ovest (6 feb), ritiro MNF, abrogazione 5 mar & Awali ancora `ISR` (anti-1985); Iran-Iraq Op. Kheibar Isole Majnoon (`IQBA`) & Tanker War; Ciad ritiro asimmetrico 16° parallelo (`TCD_FROLINAT`+`LBY` vs `TCD`); Sahara Berm 3/4 (`MAR` esce OUA 12 nov vs `RASD`); Carestia Tigray/Wollo & EPLF Mersa Teklai (mar); 7ª Offensiva Panjshir (`AF_PAR`); CEE ancora a 10 (Groenlandia esce 1° feb 1985); Anti-1985 guardrails (NO Gorbačëv, NO ritiro Israele da Sidone/Awali, NO caduta Nimeiry/Obote, NO `VCT_1985`, NO Spagna/Portogallo CEE)
  62: '1985-12-31', // DIC 1985: Zero nuovi Stati sovrani nel 1985; Uscita Groenlandia dalla CEE (1° feb `GL_GREENLAND` resta PTOM `DEN`, adotta Erfalasorput `GL_1985` 21 giu); CEE ancora a 10 (Spagna & Portogallo firmano adesione 12 giu effettiva 1° gen 1986; Schengen firmato 14 giu `BEL`/`FRA`/`LUX`/`HOL`/`BRD`); URSS ascesa Michail Gorbačëv (11 mar · morto Černenko 10 mar · Vertice Ginevra 19-21 nov); Albania Ramiz Alia (11 apr); Italia Cossiga (3 lug) & Sigonella (10-11 ott); Accordo Anglo-Irlandese (15 nov); Bandiere 1985 (`OMN_1985` 1° gen bande uguali, `UK_GG_1985` 15 feb croce d'oro Guernsey, `PHL_1985` 25 feb azzurro chiaro EO 1010 Marcos, `GL_1985` 21 giu, `VCT_1985` 21 ott tre diamanti); Libano ritiro IDF da Sidone/Tiro/Nabatiye alla Fascia di Sicurezza (`LBJA`/`LBNA` tornano `LEB`, Guerra dei Campi `LBBA`); Iran-Iraq Op. Badr & Guerra delle Città (al-Faw ancora `IRQ`, Majnoon `IRN`); Cambogia offensiva secca PRK/Vietnam (`KH24`/`KH22` -> `CAM`, CGDK mantiene ONU); Sudan golpe Swar al-Dahab (6 apr `SUD`); Uganda golpe Tito Okello (27 lug `UGA`) vs NRA (ovest/SO, Kampala ancora Okello); Nigeria golpe Babangida (27 ago `NGA`); Liberia fallito golpe Quiwonkpa (12 nov `LBR`); Guerra di Natale Agacher (`MLI`/`HVO` 25-30 dic); Sahara Berm 4/5 (`MAR` vs `RASD`); Eritrea Barentu ripresa `ETH` vs Nakfa `ERI_EPLF`; Angola fiume Lomba (`AOCCU`); Uruguay (Sanguinetti 1° mar) & Brasile (Sarney mar-apr) democrazie; Colombia Palazzo Giustizia & Armero; NZ ANZUS & Rainbow Warrior; Uluru (`AST`); Anti-1986 guardrails (NO Spagna/Portogallo in CEE, NO separazione Aruba, NO caduta Kampala 26 gen, NO guerra Aden, NO caduta Duvalier/Marcos, NO perdita al-Faw, NO Černobyl'/COFA)
  63: '1986-12-31', // DIC 1986: COFA Pacifico USA (Isole Marshall `MHL_1986` 21 ott Majuro, Micronesia `FSM_1986` 3 nov Kolonia, Covenant Marianne `US_MNP_1986` 3-4 nov -> solo Palau nel TTPI; scioglimento ONU solo 1990); Terzo Allargamento CEE (`SPA` & `POR` 1° gen -> 12 Membri, Atto Unico Europeo 17/28 feb); Aruba Status Aparte (`ABW_1986` 1° gen); Australia Act (3 mar); Spagna referendum NATO (12 mar); Haiti caduta Duvalier -> Namphy & `HAI_1986` (7/25 feb); Filippine People Power / EDSA -> Corazon Aquino & `PHL_1986` blu navy (25 feb / 16 set); URSS disastro Černobyl' (`UKR_82`/`BLR_100` 26 apr), Vertice Reykjavík (11-12 ott) & Jeltoqsan Alma-Ata (`KAZ` 16-19 dic); Iran-Iraq al-Faw (`IQBA` Val-Fajr 8 feb) & riconquista Mehran (`IRN_ILM_WEST` giu-lug); Raid USA Libia El Dorado Canyon (14-15 apr); Ciad Op. Épervier (14 feb) & rivolta Tibesti (`TD_TI` `TCD`, mentre `TD_BO`/`TD_EE`/`TD_EO` restano `TCD_FROLINAT`+`LBY` pre-Toyota War 1987); Sentenza CIG Agacher (`MLI`/`HVO` 22 dic); Uganda NRA Kampala -> Museveni (26-29 gen) & guerriglia nord Acholi; Yemen Sud guerra Aden -> al-Attas (13-24 gen); Afghanistan Najibullah (4 mag), Zhawar & missili Stinger; Vietnam Đổi Mới (`VIE` dic); Mozambico morte Machel -> Chissano (ott-nov); Sudafrica emergenza nazionale (12 giu); Lesotho golpe Lekhanya (20 gen, ancora `LSO_1966` pre-1987); Taba arbitrato 11 set ancora `ISR`; Anti-1987 guardrails (NO `LSO_1987`, NO Guerra Toyota Fada/Faya-Largeau, NO 6° Berm Sahara, NO Intifada, NO golpe Figi/Tunisia/Burkina, NO Trattato INF)
  64: '1987-12-31', // DIC 1987: Nessun nuovo Stato sovrano; PDRE Etiopia (`ETH_1987` 12 set, Mengistu); Repubblica delle Figi (6-7 ott, fuori dal Commonwealth 15 ott, mantiene `FJI_1970`); Repubblica dell'Afghanistan (`AFG_1987` 30 nov, Najibullah) & Op. Magistral Khost (~100k+ URSS ancora presenti); Lesotho bandiera diagonale (`LSO_1987` 20 gen); Golpe Burkina Faso (Compaoré 15 ott, mantiene `BFA_1984`) & Tunisia (Ben Ali 7 nov); Atto Unico Europeo (1° lug · CEE 12); Trattato INF firmato Washington (8 dic · in vigore 1° giu 1988); Taiwan fine legge marziale (15 lug); Corea Sud Roh Tae-woo eletto 16 dic ma Chun Doo-hwan ancora Pres.; Ciad Guerra delle Toyota (Fada/Ouadi Doum/Faya-Largeau liberati -> `TCD`, sola Aouzou a `LBY`, cessate il fuoco 11 set); Sahara 6° Berm Guerguerat (`MAR` vs `RASD`); Prima Intifada (`PAL_GAZ`/`PAL_SAM`/`PAL_JRS` 8-9 dic `ISR`); Iran-Iraq Karbala-5, Sardasht & Earnest Will (al-Faw/Majnoon ancora `IRN` su `IQBA`); IPKF India in Sri Lanka (`CEY`+`IND` Jaffna Op. Pawan); Angola Cuito Cuanavale (`AOCCU`); India 3 nuovi Stati (`Mizoram`, `Arunachal Pradesh`, `Goa` vs `Daman & Diu`); Anti-1988 guardrails (NO ritiro URSS AFG mag 1988, NO cessate fuoco Iran-Iraq ago 1988 / Halabja mar 1988 / perdita al-Faw apr 1988, NO Nagorno-Karabakh feb 1988, NO Afabet mar 1988, NO Roh Tae-woo insediato feb 1988, NO 8888 Birmania, NO Stato Palestina Algeri nov 1988, NO morte Zia-ul-Haq ago 1988)
  65: '1988-12-31', // DIC 1988: Nessun nuovo Stato sovrano all'ONU; Stato di Palestina proclamato ad Algeri (`PSE_1988` 15 nov · disimpegno Giordania 31 lug · occupazione effettiva `ISR` con co-bandiera `PSE_1988`); RSS Lituana ripristina il tricolore (`LTU_SSR_1988` 18 nov); Dominica aggiornamento araldico (`DMA_1988` 3 nov); Fine Guerra Iran-Iraq (UNIIMOG 20 ago · al-Faw/Majnoon 100% `IRQ` con `IRQ_1963` senza Allahu Akbar · Halabja 16 mar); Trattato INF in vigore (1° giu) & Discorso ONU Gorbačëv (-500k truppe 7 dic); Accordi di Ginevra & Ritiro URSS Fase 1 Afghanistan (50% evacuato); Crisi Nagorno-Karabakh & Terremoto di Spitak (7 dic); Sovranità Estonia (16 nov); Accordi di New York (22 dic) & Ritiro SADF da Angola; Battaglia di Afabet (17-20 mar) & Tigray; Scontro Spratly (14 mar); Birmania 8888 / SLORC (ancora `Unione della Birmania`, bandiera `BUR_1974`); Pakistan morte Zia-ul-Haq & Benazir Bhutto PM (2 dic); Corea del Sud Roh Tae-woo Sesta Rep.; Cile plebiscito No (Pinochet ancora Pres.); Ungheria Grósz; Libano Aoun/Hoss; Lockerbie Pan Am 103 (21 dic); Arbitrato Taba (ancora `ISR` fino 15 mar 1989); Anti-1989 guardrails (NO completamento ritiro AFG feb 1989, NO insediamento G.H.W. Bush pre-20 gen 1989, NO restituzione Taba mar 1989, NO Myanmar giu 1989, NO morte Hirohito gen 1989 o Khomeini giu 1989, NO abrogazione Kosovo/Vojvodina mar 1989, NO Allahu Akbar `IRQ` 1991)
  66: '1989-12-31', // DIC 1989: Zero nuovi Stati sovrani ONU (159 membri); Rivoluzioni del 1989 (Polonia Tavola Rotonda, Mazowiecki 24 ago, Rep. Polonia & Aquila coronata POL_1989 31 dic; Ungheria Rep. 23 ott; RDT Muro Berlino caduto 9 nov, ancora divisa dalla RFT; Bulgaria Živkov deposto 10 nov; Cecoslovacchia Riv. Velluto, Havel Pres. 29 dic, ancora ČSSR; Romania Ceaușescu giustiziato 25 dic, FSN Iliescu, ROM_1989 27 dic; Vertice Malta 2-3 dic); Ritiro URSS 100% Afghanistan 15 feb & Vietnam 100% Cambogia 26 set; Stato di Cambogia CAM_1989 30 apr & Pailin CAM_DK 22 ott; Taba resa fisicamente a EGY 15 mar; Myanmar/Yangon 18 giu (BUR_1974); FSM capitale Palikir 3 nov; Akihito/Heisei 7-8 gen; G.H.W. Bush 20 gen; Tiananmen 3-4 giu & Jiang Zemin; Khomeini †3 giu -> Khamenei; Omar al-Bashir Sudan 30 giu; F.W. de Klerk SAF (Mandela incarcerato); V.P. Singh India & Kashmir; Aylwin eletto Cile (Pinochet ancora in carica); Collor eletto Brasile (Sarney ancora in carica); Rodríguez golpe Paraguay 2-3 feb; Premadasa Sri Lanka & JVP sconfitto; Op. Just Cause Panama 20-31 dic (USA co-flag, Noriega in Nunziatura); UNTAG Namibia 1 apr (SAF co-flag UN_1947); EPRDF Tigray; NPFL Nimba Liberia 24 dic; Kosovo/Vojvodina revocati 28 mar & NKAO 28 nov/1 dic; Anti-1990 guardrails (NO resa Noriega 3 gen 1990, NO indip. Namibia 21 mar 1990, NO indip. baltiche 1990, NO Baku gen 1990, NO riunificazione Germania/Yemen 1990, NO liberazione Mandela feb 1990, NO Kuwait ago 1990, NO ČSFR 1990)
  67: '1990-12-31', // DIC 1990: Indipendenza Namibia 21 mar (NAM_1990, ONU 23 apr, Sam Nujoma · Walvis Bay ancora SAF); Riunificazione Yemen 22 mag (YEM_1990 · YAR+YMD); Riunificazione Germania 3 ott (BRD · fine DDR · Due più Quattro 12 set · Oder-Neisse 14 nov); Fine mandato ONU TTPI Ris. 683 22 dic (FSM/MHL/CNMI · Palau ancora TTPI); Invasione Iraq Kuwait 2-28 ago (co-flag KWT · IRQ_1963 senza Allahu Akbar · Desert Shield difensivo); Fine Guerra Civile Libanese 13 ott (caduta Aoun); Benin BEN_1990 (1 ago), Bulgaria BUL_1990 (27 nov), Dominica DMA_1990 (3 nov), ČSFR, Mozambico, Ungheria stemma coronato; Carta Parigi & CFE (19-21 nov), Convenzione Schengen (19 giu); Mandela liberato 11 feb (apartheid ancora vigente); Parata Sovranità URSS (unico Stato SOV · RSFSR RUS_SFSR_1954 · EST_1990, LVA_1990, LTU_SSR_1988, MDA_1990, ARM_1990, GEO_1990); SAO Krajina 21 dic & CRO_1990 (RSFJ intatta); Massaua EPLF feb (Asmara/Assab ETH); Ciad Déby 1-2 dic (Aouzou LBY); Ritiro IPKF Sri Lanka 24 mar; Anti-1991 guardrails (NO Desert Storm, NO Allahu Akbar Iraq, NO dissoluzione URSS/Patto Varsavia, NO indip. Slovenia/Croazia, NO caduta Siad Barre/Mengistu, NO RUS_1991)
  68: '1991-12-31', // DIC 1991: Dissoluzione URSS (25-26 dic · Beloveža 8 dic · Alma-Ata 21 dic · 15 repubbliche indipendenti + CSI 11 · ICH Cecenia & PMR Transnistria); Fine Patto di Varsavia (1 lug) & COMECON (28 giu); ONU 166 membri (+7 il 17 set: EST, LAT, LIT, PRK, ROK, MHL, FSM; RUS_FED eredita seggio P5 SOV); Dissoluzione RSFJ in corso (SVN_REP, HRV_REP, RSK 19 dic, MKD transizionale YUG_MKD_1946; BA/RS/ME/XK ancora DFJ); Liberazione Kuwait (KWT, 26-27 feb · Ris. 687) & Iraq IRQ_1991 (Allahu Akbar 14 gen · NFZ 36°N curda); Caduta Mengistu (ETH_1991 28 mag) & Eritrea ERI_EPLF de facto (Asmara 24 mag); Caduta Siad Barre & Somaliland SML_1991 (18 mag, non riconosciuto); Anti-1992 guardrails (NO firma Maastricht/UE, NO Republika Srpska/Bosnia/FRY, NO golpe Algeria, NO caduta Najibullah, NO Khojaly/Shusha/Lachin, NO NFZ 32°N Iraq, NO guerre Tagikistan/Abcasia, NO Chapultepec/Roma/UNTAC/UNITAF)
  69: '1992-12-31', // DIC 1992: Fine RSFJ (BIH 3 mar/6 apr, SRPSKA 9 gen/12 ago, HERCEG_BOSNA, RFJ Serbia-Montenegro 27 apr); ONU 179 (+13: ARM, AZE, KAZ, KGZ, MDA, TJK, TKM, UZB, SMR, SVN_REP, HRV_REP, BIH, GEO · DFJ estinta / RFJ esclusa Ris. 777 · MKD non ancora ONU); Maastricht firmato 7 feb (UE non ancora in vigore); Cecoslovacchia unita ultimo giorno; Protocollo Lisbona START I (23 mag); Caucaso (NKR+Lachin, Abcasia fronte Gumista con Sukhumi GEO, Ossezia Sud tregua Soči, Inguscezia 4 giu); Tagikistan guerra civile; Transnistria/Bender tregua 21 lug; Algeria golpe/guerra civile; Iraq NFZ 32°N Southern Watch (27 ago) & KRG (19 mag); Somalia UNITAF (9 dic); Angola ripresa guerra (Huambo ancora AGO); Mozambico Pace Roma (4 ott); Afghanistan Rabbani/Kabul/Dostum; Cambogia UNTAC; Subic Bay evacuata; Chapultepec El Salvador; 17 nuove bandiere 1992; Anti-1993 guardrails (NO split ČSFR, NO Clinton insediato, NO Eritrea indip., NO EU in vigore, NO Maslenica/Huambo/Kelbajar/Sukhumi/Oslo/Taliban/RUS 2:3)
  70: '1993-12-31', // DIC 1993: Divorzio di Velluto (1° gen: CZE_1993 & SVK_1993 · ONU 19 gen); Eritrea indip. 24 mag (ERI_1993 2:3 · ONU 28 mag · ETH landlocked); ONU 184 (+6: CZE, SVK_REP, MKD FYROM 8 apr, ERI, MCO 28 mag, AND 28 lug); Mercato Unico 1° gen & UE a 12 Maastricht 1° nov; Oslo I 13 set (ISR controllo diretto Gaza/Cisgiordania, no ANP); Cambogia monarchia 24 set (CAM_1993, fine UNTAC); Russia crisi ott & Costituzione 12/25 dic (RUS_1993 2:3 11 dic); CSI 12 (+AZE set, +GEO dic); Bosnia 4-way (SRPSKA, HRHB, BIH, APZB_1993 27 set, Vareš BIH 3 nov, Cerska SRPSKA mar, Stari Most 9 nov); Croazia Maslenica/Medak; NKR +6 distretti AZE (~13.4% AZE); Abcasia Sukhumi 27 set (ABK fino Inguri); Angola Huambo UNITA 6 mar; Somalia UNOSOM II 4 mag & Mogadiscio 3-4 ott; Ruanda Arusha/UNAMIR; Burundi guerra civile 21 ott; Nigeria Abacha 17 nov; USA Clinton; Anti-1994 guardrails (NO NAFTA attivo, NO Chiapas EZLN, NO Walvis Bay NAM, NO Aouzou TCD, NO Mandela/nuova bandiera SAF, NO genocidio Ruanda, NO ANP/Gaza-Gerico, NO guerra Yemen, NO Horadiz AZE, NO Talebani, NO Palau, NO morte Kim Il-sung, NO guerra Cecena)
  71: '1994-12-31', // DIC 1994: Palau indip. 1° ott (PLW_1994 5:8 · Koror · ONU 15 dic 185°); Sudafrica fine apartheid 27 apr (SAF_1994 2:3 · Mandela 10 mag · 9 province · rientro Commonwealth 1° giu & AG ONU 23 giu); Walvis Bay -> NAM (1° mar); Aouzou -> TCD (30 mag UNASOG); NAFTA & SEE (1° gen · UE ancora 12, NO AUT/FIN/SWE); Marrakech/WTO firmato 15 apr (non attivo fino 1995); Eurotunnel 6 mag; Budapest/START I 5 dic; Pace Israele-Giordania 26 ott; Iraq riconosce Kuwait 10 nov; Ruanda genocidio & RPF (4–18 lug · profughi Kivu ZAI); Prima Guerra Cecena (11 dic, assalto Grozny 31 dic); Bosnia Washington (18 mar · FBiH), Kupres (3 nov), Pauk APZB (dic), tregua Carter (31 dic); Croazia Zagabria (29 mar · RSK ~26%); Nagorno-Karabakh Horadiz AZE (5 gen) & Protocollo Biškek (12 mag); Abkhazia Inguri (14 mag); Gagauzia autonomia MDA (23 dic); Gaza–Gerico ANP PSE (4 mag · resto Cisgiordania ISR pre-Oslo II); Yemen guerra civile/unità (7 lug); Afghanistan Kabul & Talebani Kandahar/Zabul (AFG_TALIBAN_1994 bianca, Helmand/Herat/Kabul AFG); Angola Huambo MPLA (9 nov) & Lusaka (20 nov); Somalia ritiro USA 31 mar; Chiapas EZLN (1° gen); Haiti Uphold Democracy / Aristide (15 ott); Kim Il-sung †8 lug -> Kim Jong-il; Kučma UKR & Lukašėnka BLR; Jammeh GMB; Muluzi MWI; Zéroual DZA; Berlusconi dimissionario ITA; Itamar Franco ancora Pres. BRA; Anti-1995 guardrails (NO UE 15, NO WTO attivo, NO Schengen attivo, NO Cardoso/Dini, NO Cenepa, NO Bljesak/Oluja/Srebrenica/Dayton, NO Oslo II/morte Rabin, NO Herat/Kabul talebani, NO presa Grozny, NO FDRE Etiopia, NO nuove bandiere BLR/MKD/ERI 1995)
  72: '1995-12-31', // DIC 1995: UE-15 (+AUS/FIN/SWE 1° gen); WTO/OMC attivo (1° gen); Schengen operativo (7 Stati, 26 mar); Barcellona (nov); Nessun nuovo Stato ONU (185 stabili); Nigeria sospesa Commonwealth (11 nov); Etiopia federale 21 ago (ETH_1991 ancora senza disco blu); Kazakistan Costituzione 30 ago & Akmola designata (Almaty ancora capitale); Bielorussia BLR_1995 (7 giu); Macedonia Accordo Interinale 13 set & MKD_1995 (5 ott); Eritrea ERI_1995 1:2 (5 dic); Tuvalu TVL_1995 (Tuvalu National Flag Act 22 dic, 8 stelle senza Union Jack); Croazia Bljesak (mag), Oluja (ago), Erdut (12 nov, pre-UNTAES 1996); Bosnia Srebrenica/Žepa (lug), APZB eliminata (7 ago), Deliberate Force, Dayton (21 nov/14 dic, 51% FBiH / 49% RS, IFOR 20 dic, Brčko sospeso); Cecenia presa Groznyj (gen–mar) vs rilievi sud ICH (Budënnovsk giu); Oslo II 28 set (6 città Area A, Hebron ancora ISR, Rabin †4 nov -> Peres); Afghanistan Talebani Herat (5 set) & assedio Kabul (Kabul ancora Rabbani/Massoud); Sri Lanka Jaffna Riviresa (dic); Somalia fine UNOSOM II (3 mar); Sierra Leone Executive Outcomes; Liberia Abuja I; Angola UNAVEM III; Cenepa Ecuador–Perù (MOMEP); Québec NO 50,58%; Cardoso BRA, Dini ITA, Chirac FRA, Hamad QAT, Kwaśniewski POL, Zéroual DZA; Anti-1996 guardrails (NO UNTAES, NO Brčko Distretto, NO bandiera ETH 1996/BIH 1998, NO Hebron ANP/Netanyahu, NO Kabul talebana, NO morte Dudaev/Chasavjurt, NO 1ª Guerra Congo/RDC, NO Hong Kong RPC, NO Astana)
  73: '1996-12-31', // DIC 1996: Nessun nuovo Stato ONU (185 stabili · Boutros-Ghali SG fino 31 dic, Annan 1° gen 1997); CTBT adottato (10/24 set); Shanghai Five (26 apr); Comunità RUS–BLR (2 apr); UE-15 (CIG Torino · Schengen 7); Afghanistan caduta Kabul (27 set · Emirato Talebano non riconosciuto · bandiera bianca pura pre-ott 1997); Iraq Erbil (31 ago KDP/PUK) & NFZ 33°N (Desert Strike); Libano Operazione Furore/Qana; Palestina elezioni ANP & Hebron ancora ISR; Cecenia Chasavjurt (31 ago · tutta ICH); Croazia UNTAES (Ris. 1037 · 15 gen); Bosnia Sarajevo riunificata & SFOR (20 dic); Prima Guerra del Congo AFDL (Goma/Bukavu/Bunia · Kisangani/Kinshasa ancora ZAI_1971); Taiwan 1ª elezione diretta; Pailin (CAM) & Anlong Veng (CAM_DK); Sri Lanka Kilinochchi; Guatemala pace 29 dic; Lima crisi ambasciata; Paci Mindanao/Abidjan/Abuja II/Mali; Nuove bandiere ETH_1996, SYC_1996, COM_1996, SML_1996 (TVL_1995 ancora senza Union Jack); Anti-1997 guardrails (NO Hong Kong PRC, NO caduta Mobutu/RDC, NO Hebron ANP, NO Annan SG/Blair/Sharif, NO morte Deng Xiaoping, NO Shahada talebana, NO rami ulivo TKM, NO Astana)
  74: '1997-12-31', // DIC 1997: Nessun nuovo Stato ONU (185 stabili · Kofi Annan 7° SG dal 1° gen); Passaggio Hong Kong UK->RPC (HKSAR 1° lug · HKG_1997 · Macao ancora POR); Fine Zaire -> RD del Congo (COD_1997 17 mag · Kabila · 9/9 CD_*); Kazakistan capitale Akmola (10 dic · NON Astana); ASEAN 9 (+LAO, +BUR 23 lug · CAM congelata); Trattato Amsterdam (2 ott · Schengen aeroporti ITA 26 ott / AUT 1° dic); Atto NATO–Russia (27 mag) & Madrid (8–9 lug · invito POL/CZE/HUN pre-1999); CWC (29 apr), Ottawa (3–4 dic), Kyoto (11 dic); Pace Tagikistan (27 giu), Russia–Cecenia (12 mag), Flotta Mar Nero/Sebastopoli (28–31 mag); Congo-Brazzaville (Sassou Nguesso 25 ott); Comore secessione Anjouan/Mohéli (COM_ANJ 3/11 ago · COM_1996); Sierra Leone golpe AFRC/RUF (25 mag); Liberia Taylor (2 ago); Albania Op. Alba (15 apr–12 ago); Hebron H1/H2 (15–17 gen); Afghanistan Mazar-i-Sharif (AFG_TALIBAN_1997 Shahada 27 ott · riconosciuto solo PAK/SAU/ARE); UNTAES ancora attiva (pre-15 gen 1998); UÇK Drenica (28 nov · no guerra); Nuove bandiere TKM_1997 (29 gen), TVL_1978 ripristinata (11 apr), COD_1997 (17 mag), HKG_1997 (1° lug), AFG_TALIBAN_1997 (27 ott); Anti-1998 guardrails (NO Astana, NO BIH 1998, NO Brčko Distretto, NO fine UNTAES, NO guerra Kosovo, NO Venerdì Santo, NO Kim Dae-jung insediato, NO dimissioni Suharto, NO 2ª Guerra Congo, NO Macao RPC, NO Euro)
  75: '1998-12-31', // DIC 1998: Nessun nuovo Stato ONU (185 stabili · Kofi Annan SG); Kazakistan Akmola -> Astana (6 mag); Euro-11 (2 mag) & BCE Francoforte (1° giu · Euro NON ancora attivo); Schengen frontiere terrestri ITA/AUT (fine mar / 1° apr); Venerdì Santo (10 apr / 22 mag · Omagh 15 ago), Nouméa (5 mag), Pokhran-II IND (11–13 mag) & Chagai-I/II PAK (28–30 mag), Statuto di Roma CPI (17 lug), Wye River (23 ott), Atto di Brasilia ECU–PER (26 ott); Croazia fine UNTAES (15 gen · 100% HRV_REP); Guerra del Kosovo (Prekaz mar · KVM OSCE 13 ott · Podujevo dic); Bosnia BIH_1998 (4 feb · Brčko rinviato); Seconda Guerra del Congo (2 ago · RCD/RPA/UPDF ~38–40% est/NE vs COD/AGO/ZWE/NAM); Guerra Eritrea–Etiopia (Badme 6–12 mag · Zalambessa · Bure); Puntland autonomo (1° ago · Garowe · bandiera SOM_1960); Comore Mohéli rientro (COM_1996) vs Anjouan COM_ANJ_1998 (25 feb); Afghanistan Talebani ~85% (Mazar-i-Sharif 8 ago, Bamyan 13 set) vs NE Alleanza del Nord (Taloqan ott); Desert Fox Iraq (16–19 dic) & Accordo Washington KDP–PUK (set); Isole Hanish PCA (9 ott / 1° nov); Cambogia KH22->CAM (morte Pol Pot 15 apr); Colombia Zona de Distensión (7 nov); Nuove bandiere BIH_1998 (4 feb) & COM_ANJ_1998 (25 feb); Leadership: Habibie IDN, Kim Dae-jung ROK, Abubakar NGA, Obuchi JAP, D’Alema ITA, Schröder BRD, Primakov/El’cin RUS_FED, Caldera ancora VEN; Anti-1999 guardrails (NO Euro attivo, NO Amsterdam attivo, NO POL/CZE/HUN NATO, NO Račak/Allied Force/UNMIK, NO Brčko Distretto, NO Macao RPC, NO Timor Est referendum, NO Badme ripresa, NO assalto Freetown 6 gen, NO caduta Gbadolite, NO Chávez insediato, NO Putin, NO Kargil/2ª Guerra Cecena, NO Kiribati/Nauru/Tonga ONU)
  76: '1999-12-31', // DIC 1999: Chiusura XX secolo · Nessun nuovo Stato indipendente (ONU 188: +KIR, +NRU, +TON 14 set); Passaggio Macao POR->PRC (MSAR 20 dic · Edmund Ho · MAC_1999); Canale di Panama 100% PAN (31 dic · Moscoso); Euro scritturale in 11 Stati (1° gen · NO GRE / NO banconote fino 2002); NATO 19 (+POL, +CZE, +HUN 12 mar); ASEAN 10 (+CAM 30 apr); Trattato di Amsterdam attivo (1° mag · Schengen GRE non ancora attivo); Devoluzione UK (Scozia/Galles 1° lug · NI 2 dic); Stato dell’Unione RUS–BLR (8 dic); Costituzione Bolivariana VEN (dic · Chávez · ancora 7 stelle); Kosovo UNMIK/KFOR (Ris. 1244 · 10 giu · Milošević ancora FRY); Brčko lodo arbitrale (5 mar · BIH · insediamento formale solo 8 mar 2000); Seconda Guerra Cecena (Dagestan ago–set · assedio Grozny in corso al 31 dic vs ICH sud); Kirghizistan Batken (13 ott); Skrunda chiusa (ott); Timor Est UNTAET (Ris. 1272 · 25 ott · referendum 30 ago 78,5% · INTERFET); North Maluku IDMU (4 ott · NO Banten/Gorontalo/Bangka); Kargil LoC ripristinata (26 lug); Badme ETH (feb) vs Zalambessa ERI; RDC 4-way Lusaka/MONUC (RCD-Goma, RCD-ML Ituri, MLC Gbadolite vs COD); Angola caduta Bailundo/Andulo (ott) & Jamba (dic); Sierra Leone Lomé (7 lug) & UNAMSIL; Libano evacuazione Jezzine (LBJA->LEB giu · LBNA ancora ISR fino mag 2000); Sharm el-Sheikh (set); Nuove bandiere MAC_1999 (20 dic), UK_FK_1999 (25 gen), UK_GS_1999 (14 feb), TUN_1999 (3 lug), JAP_1999 (13 ago); Leadership: Putin ad interim RUS_FED (31 dic), Musharraf PAK (12 ott), Wahid IDN (20 ott), Obasanjo NGA (29 mag · +CW), Mbeki SAF (16 giu), Barak ISR (6 lug), Abdullah II JOR (7 feb), Hamad Al Khalifa BHR (6 mar), Mohammed VI MAR (23 lug), Bouteflika DZA (27 apr), Tandja NER (22 dic), de la Rúa ARG (10 dic), Guéï CIV (24 dic), Mané GNB (7 mag), Azali COM (30 apr), Clinton USA (assolto 12 feb); Anti-2000 guardrails (NO Euro fisico, NO Grecia Euro/Schengen, NO caduta Grozny, NO insediamento Brčko 8 mar 2000, NO caduta Milošević, NO ritiro Israele Libano mag 2000, NO 2ª Intifada, NO Timor Est indip. 2002, NO elezione Putin mar 2000, NO fine guerra Eritrea-Etiopia, NO caduta Elephant Pass, NO Banten/Gorontalo/Bangka, NO Bush/Fox/fine Fujimori)
  77: '1936-12-31', // DIC 1936: Scenario intercalato tra GEN 1936 (<=31 Gen 1936) e MAR 1938 · Guerra Civile Spagnola (SPA_1936 bicolore senza aquila, SPR Madrid/Valencia/Málaga/Menorca/Frente Norte, EUS_1936 Ikurriña su ES213), Africa Orientale Italiana (AOI 6 Governatorati, Addis Abeba non Scioa, Arbegnoch), Rimilitarizzazione Renania (7 mar), Convenzione Montreux (20 lug), Trattato Anglo-Egiziano / Suez (26 ago), Costituzione URSS 5 dic (7->11 RSS), Sind & Orissa (1° apr · Birmania ancora RAJ), Incidente Xi'an (12-25 dic · QG PCC Bao'an) & Bailingmiao Suiyuan (24 nov), Asse Roma-Berlino (1° nov) & Patto Anti-Comintern GER+JAP (25 nov · senza ITA), Re Giorgio VI (11 dic), Blum FRA, Metaxas GRE, Faruq EGY, Bakr Sidqi IRQ, Schuschnigg AUS (Accordo di Luglio), Rafael Franco PAR, David Toro BOL, Somoza eletto NIC, FDR rieletto USA; Anti-1937 guardrails (NO Birmania separata, NO caduta Málaga/Bilbao/Santander/Gijón o Guernica, NO Aquila San Giovanni, NO Seconda Guerra Sino-Giapponese / Ponte Marco Polo, NO Italia Anti-Comintern o uscita SdN, NO Piano Peel, NO Hatay, NO Bunreacht na hÉireann, NO Anschluss)
  78: '1937-12-31', // DIC 1937: Scenario intercalato tra DIC 1936 e MAR 1938 · Seconda Guerra Sino-Giapponese (Ponte Marco Polo 7 lug, Pechino/Tianjin/Hebei CHI_PROV bandiera 5 colori CHI_PROV_1937 14 dic, Mengjiang MEJ_1936 22 nov, Taiyuan 8 nov, Jinan 27 dic con Qingdao ancora CHI, Shanghai nov, Nanchino 13 dic / massacro, Hangzhou 24 dic, QG PCC Yan'an gen, KMT Wuhan/Chongqing nov), Guerra Civile Spagnola (caduta Málaga 8 feb, Bilbao 19 giu senza EUS_1936, Santander 26 ago, Gijón 21 ott / fine Frente Norte -> SPA_1936 senza Aquila; Teruel battaglia urbana in corso; capitale SPR Barcellona 31 ott), Birmania Britannica BUR_1939 & Colonia di Aden ADEN_1937 separate dal Raj (1° apr), Éire Bunreacht na hÉireann (29 dic, presidenza vacante), Alessandretta Statuto Autonomo SdN in F_SYR (29 nov), Piano Peel Palestina (7 lug), Egitto Montreux 8 mag / SdN 26 mag / Faruq pieni poteri 29 lug, Italia Patto Anti-Comintern 6 nov & uscita SdN 11 dic, Patto di Saadabad (8 lug), AOI Yekatit 12 / Ras Desta / Amedeo d'Aosta (ancora Addis Abeba non Scioa), URSS 5 RSS Costituzioni 1937 & Grande Terrore, Brasile Estado Novo (10 nov), Chamberlain UK, Chautemps FRA, Goga ROM, Busch BOL, al-Midfai IRQ; Anti-1938 guardrails (NO Anschluss, NO Monaco/Sudeti, NO Aquila SPA feb 1938, NO caduta finale Teruel gen 1938, NO Qingdao/Xuzhou/Wuhan/Canton JAP, NO Gov. Riformato mar 1938, NO Stato di Hatay set 1938, NO Addis Abeba->Scioa nov 1938, NO Douglas Hyde giu 1938, NO morte Atatürk nov 1938, NO MEJ 7 strisce set 1939)
  79: '1938-12-31', // DIC 1938: Scenario intercalato tra OTT 1938 (<=31 Ott) e MAR 1939 · Primo Arbitrato di Vienna (Felvidék & Rutenia sud-occidentale -> HUN 2/5–10 nov), Seconda Repubblica ČSR (Legge Federale 22 nov, Emil Hácha 30 nov, Bratislava & Chust ancora CZE), Kristallnacht (9–10 nov), Accordi di Pasqua in vigore (16 nov), Leggi razziali Italia (17 nov), Morte Atatürk -> İsmet İnönü (10–11 nov), Governatorato dello Scioa AOI (R.D.L. 1857, 11 nov), Commissione Woodhead Palestina (9 nov), Fine Battaglia dell'Ebro (16 nov) & Offensiva Catalogna in corso (23–31 dic, Barcellona/Tarragona/Gerona/Menorca/Madrid/Valencia ancora SPR), Berija NKVD (25 nov), Codreanu Romania (30 nov), Dichiarazione Franco-Tedesca (6 dic), Incendio Changsha (nov, ancora CHI) & defezione Wang Jingwei ad Hanoi (dic, pre-1940), Phibun PM Siam (16 dic, ancora Siam pre-giu 1939), Aguirre Cerda Cile & Dichiarazione di Lima (24 dic), MEJ ancora MEJ_1936 (no 7 strisce set 1939), Libia ancora colonia (pre-9 gen 1939); Anti-1939 guardrails (NO Protettorato Boemia-Moravia / Slovacchia / Chust HUN mar 1939, NO Memel mar 1939, NO Albania ITA apr 1939, NO caduta Barcellona/Tarragona/Madrid/Menorca, NO Hatay->TUR, NO Hainan JAP, NO Thailandia, NO Libro Bianco Palestina, NO Patto d'Acciaio / Molotov-Ribbentrop / WWII)
  80: '1939-12-31', // DIC 1939: Scenario intercalato tra SET 1939 (<=30 Set) e GIU 1940 · Libia Italiana R.D.L. 70 (9 gen, 4 province costiere metropolitane vs Territorio Militare del Sud), Smembramento ČSR (Protettorato Boemia e Moravia BOH_1939 16 mar, Slovacchia SLO 14 mar, Rutenia HUN), Memel->GER (22-23 mar), Fine Guerra Civile Spagnola (1° apr, 100% SPA), Albania ITA (7-12 apr, ALB_1939), Thailandia (24 giu, Phibun), Hatay->TUR (29 giu/23 lug), Mengjiang 7 strisce (1° set), Spartizione Polonia (4 zone: Reich/GG 4 distretti no Galizien/URSS 1-2 nov/Vilnius->LIT/Spiš-Orava->SLO), Stati Baltici ancora indipendenti con basi URSS, Guerra d'Inverno FIN (30 nov-31 dic, Terijoki, Mannerheim regge, NO cessioni pre-mar 1940), Espulsione URSS dalla SdN (14 dic), USA cash and carry (4 nov), River Plate/Graf Spee (13-17 dic), Scapa Flow (14 ott), Phoney War statica, Pio XII (2 mar), Faisal II Iraq (4 apr), Libro Bianco Palestina (17 mag), Menzies AST (26 apr), Quintanilla BOL (ago), Cina Hainan/Spratly/Nanchang/Nanning (24 nov) vs Changsha CHI, WJ_CHI 5 strisce pre-mar 1940; Anti-1940 guardrails (NO Pace di Mosca/Viipuri mar 1940, NO annessione Baltici/Bessarabia estate 1940, NO invasione Danimarca/Norvegia/Benelux/Francia o Vichy, NO Italia in guerra 10 giu 1940, NO Galizien ago 1941, NO Wang Jingwei 30 mar 1940, NO Indocina JAP set 1940, NO 2° Arbitrato Vienna / Patto Tripartito)
  81: '1940-12-31', // DIC 1940: Scenario intercalato tra OTT 1940 (<=31 Ott) e APR 1941 · Primo Allargamento Patto Tripartito (HUN 20 nov, ROM 23 nov, SLO 24 nov · BUL e YUG ancora neutrali!), Controffensiva Greca in Albania meridionale (AL034 Korçë/Pogradec & AL033 Gjirokastër/Sarandë -> GRE; AL035 Vlorë ITA linea Himarë-Tepelenë-Klisura-Ocrida), Operazione Compass (EGMT liberato EGY; LYBU Bardia accerchiata ancora ITA!), Gabon Libreville FFL_AEF (9-12 nov), Destituzione Laval Vichy (13 dic), Corsica ancora VIC, Tangeri SPA, AOI tiene Somalia Britannica/Kassala/Gallabat/Moyale, Pace di Mosca / RSS Carelo-Finlandese KAR_SSR_1940 (31 mar), Baltici 3 RSS (EST_SSR_1940, LVA_SSR_1940, LTU_SSR_1940 + Švenčionys/Druskininkai 6 nov), RSS Moldava (MDA_SSR_1941), Wang Jingwei pennone giallo WJ_CHI_1940 (30 mar), Tonchino JAP vs Cocincina libera, scaramucce Mekong Thailandia-Indocina, FDR 3° mandato (5 nov) & Destroyers for Bases (USA ancora neutrali!), Batista Cuba (10 ott), Ávila Camacho Messico (1° dic), Blitz/Coventry & Taranto (11-12 nov); Anti-1941 guardrails (NO caduta Bardia/Tobruk/Afrika Korps, NO controffensiva AOI, NO BUL/YUG Tripartito, NO invasione Jugo/Grecia/NDH, NO Lend-Lease, NO golpe Iraq, NO Siria/Libano alleati, NO Ko Chang, NO Barbarossa/Galizien/Indocina Sud/Pearl Harbor)
  82: '1942-12-31', // DIC 1942: Scenario intercalato tra NOV 1942 (<=30 Nov) e LUG 1943 · Dichiarazione Nazioni Unite (1° gen, 26 Stati), Protocollo di Rio Ecuador-Perù (29 gen, Maynas al Perù), Messico (22 mag) & Brasile (22 ago) in guerra (ARG/CHL ancora neutrali), Sacca di Stalingrado Kessel ancora GER, Operazione Piccolo Saturno medio Don (16-30 dic, ARMIR/3ª Romena travolte, Millerovo assediata), Wintergewitter respinto (Kotel'nikovo 29 dic, Tormošin 31 dic, Elista SOV 31 dic), Caucaso settentrionale ancora GER (ritiro autorizzato 27-30 dic), Leningrado assediata (NO Iskra), Fall Anton & Corsica ITA, Repubblica di Bihać / AVNOJ (DFJ stella rossa partigiana), Libia ritirata su Buerat/ovest Sirte (LYSR UK, Tripoli ancora ITA), Tunisia (Jendouba/Le Kef UK, Kassérine/Gafsa USA, Tozeur FRA, costa/Tunisi/Biserta/Sfax/Gabès GER, Longstop Hill), Algeri (assassinio Darlan 24 dic, Giraud 26 dic; NO CFLN fino giu 1943), Gibuti FFL (28 dic), AOF allineata ad Algeri, Madagascar transizione UK->FFL, Impero d'Etiopia sovrano (Ogaden/Haud BMA UK + co-flag ETH), Birmania Ba Maw Amm. Esecutiva (NO Stato indep. fino ago 1943), Filippine (NO indep. fino ott 1943), Arakan UK, Buna-Gona (Gona caduta 9 dic, Buna/Sanananda resistono), Guadalcanal attiva, Attu/Kiska JAP, Yunnan sul Salween, WJ_CHI conserva pennone giallo WJ_CHI_1940, Quisling NOR (1° feb), Wannsee (20 gen), Quit India (8 ago); Anti-1943 guardrails (NO resa Stalingrado/Iskra/Millerovo/Voronež/Kursk/Rostov/Charkov, NO caduta Tripoli/Tunisia/Buna/Guadalcanal/Attu/Kiska, NO Casablanca/Sicilia/25 Lug/RSI/CFLN)
  83: '1943-12-31', // DIC 1943: Scenario intercalato tra SET 1943 (<=30 Set) e GIU 1944 · Conferenze Casablanca/Mosca/Cairo/Teheran, scioglimento Comintern (15 mag), Trattato ČSR-URSS (12 dic); Italia cobelligerante (13 ott, Napoli 1° ott, Molise/Chieti/Ortona 20-28 dic ITA) vs Linea Gustav/Cassino/Roma (RSI tricolore semplice senza aquila) + OZAV/OZAK; Corsica CFLN (4 ott); ex zone ITA Francia/Balcani/Albania (aquila pre-1939)/Dodecaneso (Coo/Lero/Samo) GER; II Sessione AVNOJ Jajce (29 nov, DFJ/NKOJ); Danimarca occup. diretta GER (29 ago); Bulgaria Simeone II; Azzorre basi UK (POR neutrale); Fronte Orientale Kuban'/Novorossijsk (9 ott), Dnipro (25 ott), Kiev (6 nov), Gomel' (26 nov), Čerkasy (14 dic), Žitomir (31 dic), riva sin. Cherson SOV vs Crimea/Nikopol'/Odessa ROM/Bielorussia GER; Libano indip. (22 nov, cedro 7 dic, co-flag FRA); Aleutine USA, Gilbert Tarawa/Makin USA (Marshall/Saipan ancora JAP), Lae/Finschhafen AST, Bougainville/Cape Gloucester teste di ponte USA vs Rabaul JAP; Thailandia +4 Malesia/+2 Shan (ott); Stato di Birmania (BUR_1943 pavone, 1° ago), Filippine Laurel (14 ott), Azad Hind (21 ott, Andamane 29 dic), WJ_CHI senza pennone giallo, Changde CHI; BOL/COL belligeranti, ARG ancora neutrale (golpe GOU), CHL rotto rapporti; Anti-1944 guardrails (NO Iskra finale/Nikopol'/Odessa/Crimea/Bagration, NO Anzio/Montecassino/Roma/D-Day, NO aquila RSI 28 gen 1944, NO Repubblica Islanda, NO Margarethe/Varsavia/Marshall/Saipan/Leyte/Imphal/Ichi-Go/ARG rottura)
  84: '1945-12-31', // DIC 1945: Scenario intercalato tra SET 1945 (<=30 Set) e SET 1947 · Carta ONU in vigore (24 ott, 51 fondatori, P5), Conferenza di Mosca (16-26 dic), Processo di Norimberga (20 nov), RFPJ Jugoslavia (29 nov, stella bordata d'oro), Austria elezioni libere Renner/Figl (25 nov / 20 dic), Italia 1° Gov. De Gasperi (10 dic, ancora Regno), Germania & Austria 4 zone + Berlino/Vienna, Oder-Neisse & Königsberg SOV (NO Kaliningrad), Linea Morgan Zona A AMG/Zona B DFJ (NO TLT), Dodecaneso UK, Tangeri Internazionale (11 ott), Corea 38°N SOV/USA, Manciuria ancora SOV (Port Arthur/Dairen), Taiwan restituita ROC (25 ott), Vietnam 16°N DRV/KMT vs FRA/UK Saigon, Indonesia Batavia UK/NICA + Surabaya (nov) + capitale verso Yogyakarta (dic), Timor POR, Thailandia rinuncia annessioni 1943 (conserva fasce 1941), Iran Nord ancora SOV + Governo Popolare dell'Azerbaigian Tabriz AZR_1945 (12 dic, NO Mahabad), Siria/Libano accordo evacuazione 13 dic, Brasile deposizione Vargas -> Linhares (29 ott), Venezuela golpe Betancourt (18 ott); Anti-1946 guardrails (NO Mahabad 22 gen 1946, NO ritiro URSS Iran/Manciuria, NO riconoscimento ROC Mongolia 5 gen 1946, NO Kaliningrad 4 lug 1946, NO TLT/Dodecaneso GRE/Briga-Tenda FRA 1947, NO Repubbliche ALB/HUN/ITA/BUL/ROM, NO indip. Transgiordania/Filippine/India/Pakistan, NO restituzione fasce 1941 Thailandia, NO BRD/DDR/ROK/PRK, NO Prima Guerra d'Indocina dic 1946)
  85: '1946-12-31', // DIC 1946: Scenario intercalato tra DIC 1945 e SET 1947 · Indipendenza Transgiordania (JOR, 25 mag, Re Abdullah I, NO membro ONU veto URSS) & Filippine (PHL, 4 lug, Manuel Roxas), riconoscimento ROC Mongolia (MON, 5 gen), fine Società delle Nazioni (18-20 apr), ONU 51->55 (+AFG/ICE/SWE 19 nov, +SIA Siam 16 dic); nuove Repubbliche ALB_1946 (11 gen / 14 mar), HUN_1946 Kossuth (1° feb), ITA tricolore senza Savoia (2/19 giu, De Nicola/De Gasperi), BUL_1946 (15 set, Dimitrov), FRA Quarta Repubblica (24 dic, DOM 19 mar), RFPJ Costituzione (31 gen), ROM ancora Regno (Michele I); Iran 100% IRN (ritiro URSS 9 mag, caduta Tabriz 12-13 dic & Mahabad 15-17 dic); evacuazione totale Siria (17 apr) & Libano (31 dic); Manciuria ritiro URSS (3 mag, KMT Liaoning/Jilin vs PCC Harbin/Heilongjiang/Shandong/Yan'an); restituzioni Siam 17 nov (9 prov. KH*/LA* -> FRA) & Malayan Union/Singapore SGP_1946/Sarawak/North Borneo UK; Prima Guerra d'Indocina (Haiphong 23 nov, Hanoi 19 dic); Indonesia Yogyakarta (4 gen), ritiro AFNEI (30 nov, IDJK->HOL), Linggadjati (15 nov), NIT (24 dic); Kaliningrad (4 lug, ex Königsberg), Saar barriera doganale FRA (22 dic), Germania 4 zone (pre-Bizona 1° gen 1947), Linea Morgan AMG (NO TLT), Dodecaneso UK, Alto Adige De Gasperi-Gruber (5 set), Grecia Guerra Civile DSE; RAJ ancora unito (Direct Action Day, Nehru interim), PAL King David Hotel UK; Americhe Dutra/Perón/Monje/Videla/Alemán; Anti-1947 guardrails (NO Trattati di Pace di Parigi/TLT/Dodecaneso GRE/Briga-Tenda, NO Bizona operativa/abolizione Prussia, NO Dottrina Truman/Piano Marshall/Cominform, NO Partizione India/Pakistan, NO Ris. 181 Palestina/Israele, NO caduta Yan'an/Op. Product/228 Taiwan/Rivolta Madagascar/RPR Romania)
  86: '1935-12-31', // DIC 1935: Rientro Saarland nel Reich (1° mar, plebiscito 13 gen 90,7%), Riarmo tedesco (Luftwaffe 9 mar, coscrizione 16 mar, accordo navale UK 18 giu), Leggi di Norimberga & bandiera unica svastica 3:5 (15 set), Fronte di Stresa (11-14 apr), Patti FRA-URSS (2 mag) & CZE-URSS (16 mag), Renania ancora smilitarizzata, Guerra d'Etiopia (3 ott: Adwa/Adigrat/Aksum/Makallé & Gorrahai ITA vs ~85-90% ETH & controffensiva Natale; sanzioni SdN 18 nov, Hoare-Laval dic), Persia->Iran (21 mar), Restaurazione Regno di Grecia (25 nov, Re Giorgio II, corona reale), Commonwealth delle Filippine (15 nov, Quezon, sovranità USA), Consiglio Autonomo Hebei Orientale (Yin Rugeng, Tongzhou, 25 nov, 5 colori), Consiglio Politico Hebei-Chahar (Song Zheyuan, Beiping, 18 dic), Lunga Marcia PCC a Wuqi/Wayaobao (Shaanxi Nord), vendita URSS CER al Manciukuò (23 mar), cessate il fuoco Guerra del Chaco (14 giu, PAR/BOL), Government of India Act 1935 non ancora operativo (Sind/Orissa/Birmania/Aden nel RAJ), morte Piłsudski (12 mag), Baldwin PM UK (7 giu), Mackenzie King CAN (23 ott), Beneš Pres. CZE (18 dic), morte Gómez VEN (17 dic); Anti-1936 guardrails (NO caduta Addis Abeba/Impero AOI, NO rimilitarizzazione Renania/Montreux, NO Guerra Civile Spagnola, NO Asse/Anti-Comintern, NO morte Giorgio V/Fu'ad I, NO Metaxas, NO Sind/Orissa/Birmania/Aden separate, NO Costituzione URSS 11 RSS, NO Bao'an/Yan'an/Xi'an, NO cessione Aouzou/Doumeira)
  87: '1934-12-31', // DIC 1934: Intercalato tra DIC 1933 e DIC 1935 · Saar ancora Mandato SdN (SAAR_1920 blu-bianco-nero), Renania smilitarizzata, Germania doppia bandiera co-ufficiale (GER + GER_1933 nero-bianco-rosso · Notte Lunghi Coltelli / Führer 2 ago), Austria Ständestaat (1° mag, Putsch lug, assassinio Dollfuss 25 lug, Schuschnigg, Brennero), Patto GER-POL (26 gen), Patto Balcanico (9 feb), Protocolli di Roma (17 mar), attentato Marsiglia (9 ott, Alessandro I & Barthou), Asturie/Catalogna (ott), Päts EST / Ulmanis LAT / Zveno BUL, Leopoldo III BEL, Grecia 2ª Repubblica (GRE_1924 senza corona), URSS nella SdN (18 set, +AFG 27 set, +ECU 28 set, NKVD 10 lug, Kirov 1° dic, Birobidžan 7 mag, Kiev capitale RSSU 24 giu, 7 SSR); Manciukuò Impero Kangde (1° mar), crollo Fujian (gen) & Kashgar ETR (feb, Sheng Shicai), Ruijin KMT (10 nov) & Lunga Marcia nel Guizhou verso Zunyi (pre-gen/ott 1935), Persia pre-Iran, Ta'if SAU-YEM (20 mag, Al-Hudayda evac.), Tydings-McDuffie PHL (24 mar, ancora USA), Walwal Etiopia (5 dic, crisi pre-guerra, NO invasione), Libia R.D.L. 2012 (3 dic, in vigore 1° gen 1935), Terranova Commission of Government UK (16 feb), Cuba fine Emendamento Platt (29 mag), Leticia->COL (19 giu), fine occupazione USA Haiti (15 ago), Guerra del Chaco attiva (Ballivián/El Carmen/Corralito de Villamontes 27 nov), Brasile Costituzione 16 lug, Cárdenas MEX (1° dic); Anti-1935 guardrails (NO plebiscito/rientro Saar, NO Iran, NO coscrizione/svastica unica GER, NO guerra Etiopia, NO tregua Chaco, NO Zunyi/Shaanxi/CER/Hebei Or., NO Commonwealth Filippine, NO Re Grecia, NO abdicazione Siam, NO Laval-Mussolini/Stresa/India Act)
  88: '1933-12-31', // DIC 1933: Intercalato tra DIC 1932 e DIC 1934 · Germania Hitler Canc. (30 gen), monopartitismo NSDAP (14 lug), Hindenburg vivo, doppia bandiera co-ufficiale (GER + GER_1933 12 mar), uscita SdN (14 ott); Giappone Rapporto Lytton & uscita SdN (27 mar), Op. Nekka / Rehe-Jehol annesso allo Stato del Manciukuò (mar, pre-Impero 1934), Tregua di Tanggu (31 mag); Repubblica Popolare del Fujian (FPG_1933, 20 nov); 1ª Repubblica del Turkestan Orientale a Kashgar (ETR_1933, Kökbayraq, 12 nov) vs Sheng Shicai Ürümqi (12 apr); Soviet Jiangxi/Ruijin attivo (5ª Campagna, NO Lunga Marcia); Saar SdN (SAAR_1920), Renania smilitarizzata, Grecia 2ª Rep. (GRE_1924), Austria decreti Dollfuss (4 mar), Portogallo Estado Novo (11 apr), Spagna Bienio Negro (voto femminile 19 nov), Romania Duca assassinato (29 dic), Groenlandia Orientale->DEN (5 apr); URSS fuori dalla SdN (OGPU, 7 SSR, Charkov cap. RSSU, Holodomor, riconoscimento USA 16 nov); USA New Deal (4 mar), XXI Emendamento (5 dic); Nicaragua libero (2 gen, Sandino vivo), Haiti occupata USA, Trapezio di Leticia sotto Commissione SdN (SDN_LETICIA, 23 giu), Cuba caduta Machado/Batista, Perù Benavides, Uruguay Terra, Chaco Campo Vía & tregua natalizia, Terranova ancora Dominion autonomo (NFLD_1904); Tibet morte 13° Dalai Lama, Iraq Simele/Re Ghazi, Arabia Saudita SOCAL, Etiopia 100% sovrana pre-Walwal, Tripolitania & Cirenaica separate.
  89: '1932-12-31', // DIC 1932: Intercalato tra DIC 1931 e DIC 1933 · Regno dell'Iraq indipendente & SdN (3 ott, Re Faysal I); Regno dell'Arabia Saudita unificato (23 set, SAU_1932 con banda bianca); Stato del Manciukuò (1° mar, Puyi Capo Esecutivo, Harbin 5 feb, Rapporto Lytton 2 ott — Rehe/Jehol ANCORA cinese!); Siam monarchia costituzionale (24 giu / 10 dic); Turchia nella SdN (18 lug); Repubblica di Weimar (GER_WEIMAR nero-rosso-oro, Hindenburg rieletto 10 apr, Preußenschlag 20 lug, Kurt von Schleicher 3 dic, NO Hitler/svastica, ancora nella SdN); USA Hoover presidente in carica (FDR eletto 8 nov -> 4 mar 1933); Portogallo PM Salazar (5 lug, pre-Estado Novo); Irlanda de Valera (9 mar); Spagna Catalogna autonoma (9 set); URSS 7 SSR fuori SdN (OGPU, Charkov cap. RSSU, Holodomor, passaporti interni 27 dic, patti non aggressione FIN/LAT/EST/POL/FRA); Groenlandia E/SE occupata NOR (contesa CPGI); Leticia occupata de facto PRU (1° set); Marines USA ancora in Nicaragua & Haiti; Guerra del Chaco non dichiarata (Pitiantuta/Boquerón/Saavedra); Brasile São Paulo repressa (2 ott); Shanghai DMZ (5 mag) & Kham/Jinsha tregua; Cirenaica pacificata (gen, separata Tripolitania) & Tafilalt occupato (gen).
  90: '1931-12-31', // DIC 1931: Nuova prima tappa cronologica assoluta (prima di DIC 1932) · Statuto di Westminster (11 dic: CAN/IRE/SAF); Seconda Repubblica Spagnola (14 apr / 9 dic, Alcalá-Zamora/Azaña, tricolore rosso-giallo-viola); Incidente di Mukden (18 set, JAP occupa Mukden/Changchun/Jilin/Qiqihar · NO Manciukuò · Jinzhou/Harbin/Rehe ANCORA CHI); Repubblica Sovietica Cinese a Ruijin (7 nov, CCP_CHI_1931); Xinjiang Kumul/Hami; Regno del Hejaz e del Nejd (SAU_HEJAZ_NEJD, 13 province ADM1 SA01..SA14, pre-Arabia Saudita 23 set 1932); Iraq ancora Mandato britannico (co-flag IRQ 1924); Siria 1925–1931 (SYR_MANDATE_1925) & Bahrein pre-1932 (BHR_1820); Groenlandia solo Eirik Raudes Land NOR (SE ancora DEN); Leticia COL; Messico nella SdN (12 set · TUR & IRQ fuori); Clipperton->FRA (28 gen); Libia Kufra (gen) & Omar al-Mukhtar (set); Cipro Rivolta d'Ottobre; Germania Weimar (Brüning, Fronte Harzburg, Prussia Braun, GER_WEIMAR); Austria Creditanstalt & stop Unione Doganale; UK fine Gold Standard; USA Hoover (Moratoria), NIC/HAI occupati USA; AST Scullin, IRE Cosgrave, POR pre-Salazar, SIA monarchia assoluta.
  91: '1930-12-31', // DIC 1930: Nuova prima tappa cronologica assoluta (prima di DIC 1931) · Regno di Spagna Alfonso XIII (SPR_1785, Berenguer dictablanda, Jaca 12 dic); Germania Weimar (Brüning, elezioni 14 set NSDAP 107, Renania evacuata 30 giu ma DMZ, GER_WEIMAR); Piano Young & BRI Basilea; Trattato Navale Londra; Manciuria 100% CHI (pre-Mukden 18 set 1931, zero MAN/zero JAP mainland); Cina Pianure Centrali vinta, Weihaiwei/Amoy restituiti, Jiangxi base rurale CCP_CHI_1927 (pre-Ruijin 7 nov 1931); Taiwan Incidente Musha; Indocina Soviet Nghệ-Tĩnh; India Marcia del Sale, Allahabad & Saya San Birmania; Iraq Trattato Anglo-Iracheno (ancora Mandato UK); Regno del Hejaz e del Nejd (SAU_HEJAZ_NEJD, amm. diretta Asir nov); Libia Fezzan ITA vs Kufra SENUSSI (fino 20 gen 1931); Etiopia incoronazione Haile Selassie I (2 nov, pre-Costituzione 1931); Afghanistan Nadir Shah (AFG_1929); Turchia İstanbul/Ankara/İzmir, Ararat repressa & amicizia GRE; Groenlandia 100% DEN; Canada Isole Sverdrup (pre-Westminster); Messico fuori SdN; Leticia consegnata a COL (ago); USA Smoot-Hawley, NIC/HAI occupati; Ondata golpista LatAm 1930 (ARG Uriburu, BRA Vargas, PER Sánchez Cerro, BOL Blanco Galindo, DOM Trujillo); URSS 7 SSR (UZB_SSR_1929, TJK_SSR_1929), Charkov cap. RSSU, OGPU.
  92: '1929-12-31', // DIC 1929: Patti Lateranensi / Stato della Città del Vaticano (11 feb / 7 giu, Pio XI, VAT); Regno di Jugoslavia & 9 Banovine (6 gen / 3 ott, Alessandro I); URSS 7 SSR (+RSS Tagika 5 dic, Stalinabad, TJK_SSR_1929, Grande Svolta, collettivizzazione 27 dic, Trockij espulso, Charkov cap. RSSU, OGPU); Patto Briand-Kellogg (24 lug), Protocollo Litvinov (9 feb), 1ª Conf. Aia / Piano Young; Crollo Wall Street (24–29 ott, Hoover, NO Smoot-Hawley); Renania 2ª Zona evacuata (Coblenza 30 nov / Wiesbaden UK) ma 3ª Zona (Magonza/Palatinato DEB3*) ANCORA FRA; Weimar Hermann Müller (morte Stresemann 3 ott, NSDAP 12 seggi, GER_WEIMAR); Regno di Spagna Alfonso XIII & Primo de Rivera (SPR_1785); Romania Reggenza Michele I; Turchia Ararat attiva (TRA21 = ARARAT, ARARAT_1927) & pre-ridenominazioni mar 1930; Jan Mayen NOR (8 mag) & Isola Pietro I; Groenlandia 100% DEN; Sverdrup ancora contese; Conflitto CER sino-sovietico / Chabarovsk (22 dic, Manciuria 100% CHI); Zhenjiang restituita nov (Weihaiwei & Amoy ancora UK); Conferenza Gutian PCC (CCP_CHI_1927); Mongolia MON_1924 & Tuva TUV_1926; Afghanistan Nadir Shah (ott, AFG_1929); Palestina disordini ago & Commissione Shaw; Sabilla vs Ikhwan (Asir ancora protettorato); Iraq Mandato UK (pre-trattato giu 1930); Libia Badoglio (Fezzan + Kufra ancora SENUSSI = 6 prov.!); Etiopia Imperatrice Zewditu; India Lahore Purna Swaraj (31 dic); Indie Olandesi arresto Sukarno; Trattato di Lima Tacna->PRU (28 ago), Leticia ancora PRU (co-flag COL); Chaco conciliazione set; Messico fine Guerra Cristera (21 giu, fuori SdN); Haiti Les Cayes (6 dic, USA); Venezuela VEN_1905; Zero golpe 1930 (Yrigoyen, Washington Luís, Leguía, Siles, Vásquez).
  93: '1928-12-31', // DIC 1928: ZERO nuovi Stati SdN; NO Città del Vaticano (VAT_HIST = ITA, Questione Romana aperta pre-Patti Lateranensi 1929!); Regno SCS (YUG) ancora 33 oblast' (pre-dittatura 6 gen / 9 Banovine 3 ott 1929!); Regno d'Albania (Re Zog I, 1° set, ALB_1928 verbatim); Riunificazione nominale Cina KMT (Beiping 28 giu, Nanchino 10 ott, Manciuria Zhang Xueliang 29 dic — 100% CHI, Fengtian pre-Liaoning, ZERO MAN/JAP mainland eccetto Kwantung); Occupazione temp. JAP Jinan/Shandong (co-flag JAP); PCC Jinggangshan (CCP_CHI_1927); Concessioni UK Weihaiwei/Zhenjiang/Amoy ancora attive; Xinjiang Jin Shuren; Renania Zone 2+3 ENTRAMBE occupate (DEB1/2/3 FRA, DE714 UK); Saar SdN; Weimar Hermann Müller (Stresemann vivo, NSDAP 12 seggi, GER_WEIMAR); URSS ancora 6 SSR (RSSA Tagika nella RSS Uzbeka -> UZB_SSR_1927 PNG verbatim 1927-1929 su UZB+TJK; UKR_SSR_1919 su UKR, Charkov cap. RSSU; 1° Piano Quinquennale 1° ott; Trockij ad Alma-Ata; Šachty); Afghanistan Re Amanullah Khan ancora sul trono (AFG_1928 SVG verbatim, rivolta Shinwari/Kalakani); NO UK_IOM (pre-27 ago 1929); Turchia alfabeto latino (1° nov) & Ararat attiva (ARARAT_1927); Libia 29° parallelo (6 prov. SENUSSI libere); Tangeri Italia (25 lug); SAF Oranje-Blanje-Blou (31 mag); Norvegia Bouvet (NO Jan Mayen mag 1929, NO Pietro I feb 1929); Groenlandia 100% DEN; USA Calvin Coolidge ancora Presidente (NO Wall Street Crash!); Brasile ritirato SdN (giu 1928); Spagna attiva SdN (set, SPR_1785); Messico Portes Gil / Obregón assassinato / Guerra Cristera attiva; Leticia PRU (ratifica 19 mar, co-flag COL); Tacna+Arica entrambe CHL; Chaco Fortín Vanguardia (5 dic); NIC & HAI occupati USA; Venezuela VEN_1905, MON_1924, TUV_1926.
  94: '1927-12-31', // DIC 1927: Cina spaccata BEIYANG vs CHI Nanchino vs CCP_CHI Jinggangshan; Trattato di Gedda; UK con Irlanda del Nord; Canberra; Labrador NFLD; II Tirana; Ararat ARARAT_MT_1927; 7 SENUSSI; BRA ancora in SdN.
  95: '1926-12-31', // DIC 1926: Germania nella SdN & Locarno; Preavvisi BRA/SPR; Dichiarazione Balfour; Colonia evacuata; Spedizione del Nord KMT (16 vs 28 BEIYANG); Hejaz & Sultanato Nejd; Mosul Iraq; Fine Rif; Gomel' BSSR; Era Shōwa.
  96: '1925-12-31', // DIC 1925: Germania FUORI SdN; Firma Locarno; Ruhr evacuata ma Colonia occupata; Rep. d'Albania; Reza Shah Pahlavi; URSS 6 SSR (Gomel' RSFSR); Svalbard NOR; Sakhalin Nord URSS; Caduta Hejaz -> Nejd; ASIR indip.; Mosul contestata; RIF attiva; Oltre Giuba ITA; Canton KMT (3 vs 41).
  97: '1924-12-31', // DIC 1924: Intercalato tra DIC 1923 e DIC 1925 · Estinzione Stato Libero di Fiume (Tr. Roma 27 gen / 22 feb); 1ª Costituzione URSS (31 gen, 4 SSR; morte Lenin 21 gen / Leningrado 26 gen; delimitazione Asia Centrale 27 ott; RSSA Moldava 12 ott; 1° allargamento RSSB mar; RUS_SFSR_1918); Abolizione Califfato (3 mar) & Losanna in vigore (6 ago); 2ª Rep. Ellenica (25 mar, GRE_1924); Rep. Popolare di Mongolia (26 nov, Ulan Bator, MON_1924); Fine occupazione USA & ingresso SdN Rep. Dominicana (29 set — unico nuovo membro 1924; GER ancora fuori!); Piano Dawes / Reichsmark (Ruhr & tutte e 3 le zone renane ANCORA occupate!); Crisi Matteotti (NO 3 gen 1925!); 2° Baldwin / Cartel des Gauches; Ebert/Marx; Principato Albania (Zogu 24 dic, ALB_1920); Kristiania (non Oslo!); Sakhalin Nord ANCORA JAP; Sun Yat-sen vivo a Canton (2 vs 42 BEIYANG); Hejaz spaccato (SA02 La Mecca/Ta'if Nejd vs SA03/SA07 Medina/Gedda HEJAZ_1917); ASIR indip.; RIF massima espansione (Xauen); Oltre Giuba ancora Kenya; Giarabub ancora Egitto; Khuzestan sottomesso (Qajar titolare).
  122: '1906-12-31', // DIC 1906: Nuova prima tappa cronologica assoluta (123 fasi) · Atto di Algeciras (Marocco pre-occ. FRA Oujda/Casablanca!), Primo Majlis & Costituzione Persia (Mozaffar ad-Din vivo · IRN_1896 Leone e Sole bianco Qajar pre-ott 1907!), Prima Duma & Stolypin in Russia, Battambang/Siem Reap/Sisophon & 4 stati malesi ANCORA SIA (Trat TH23 occupata F_IND!), Confine Sinai Rafah-Taba (1° ott), Condominio Nuove Ebridi (20 ott), Territorio di Papua ad AST (1° set · AST_1903), Nigeria Meridionale unificata con Lagos (1° mag), Stato Libero del Congo (CONGO_FREE · Leopoldo II), Rawdat Muhanna (Nejd · SA01/SA05 SAU), Seconda Occupazione USA di Cuba (co-flag USA_45), Oklahoma/Indian Territory pre-46° Stato (USA_45 · PHL_1898_USA45), NZL & NFLD ancora Colonie, Gojong vivo in Corea (KOR_1897 + JAP_RES_KOR), Bhutan pre-Wangchuck (BHU_PRE1907), Svezia Re Oscar II vivo!
  121: '1907-12-31', // DIC 1907: 122 fasi · Convenzione Anglo-Russa (31 ago · Triplice Intesa completata), Trattato Franco-Siamese (23 mar · Battambang/Siem Reap/Sisophon a F_IND + CAM_1863 · 4 stati malesi SIA!), Stato Libero del Congo (CONGO_FREE · dominio personale di Re Leopoldo II · NO BEL!), Impero Ottomano assolutista (Abdul Hamid II · Mehmed Ferid Pascià · pre-Giovani Turchi!), Bosnia de iure ottomana occupata AHE (BIH_1878 · pre-annessione ott 1908!), Sangiaccato Novi Pazar con guarnigioni AHE, Principato tributario di Bulgaria (pre-Regno ott 1908!), Impero Qing (Guangxu & Cixi vivi · Yuan Shikai · QING_1889), Impero di Corea (Sunjong · Itō Hirobumi · KOR_1897), Bhutan monarchia ereditaria (17 dic · BHU), Dominion NZL & NFLD (26 set), Portogallo (Carlo I vivo · João Franco · POR_1830), Principato Montenegro (MNE_1905), Persia (Mohammad Ali Shah · Costituzione 7 ott · IRN_1907 · NO russi a Tabriz!), Marocco (Abd al-Aziz vs Abd al-Hafid · Oujda/Casablanca FRA · NO Melilla!), USA 45★ (USA_45 · Oklahoma 46° Stato 16 nov ma 46ª stella solo 4 lug 1908!), Filippine (PHL_1907_USA45), Cuba (Gov. Provv. USA · co-flag USA_45), Australia 6 punte (AST_1903), Nicaragua (NIC_1896), Egitto (EGY_1882), RUS_EMP_1896!
  120: '1908-12-31', // DIC 1908: Nuova prima tappa cronologica assoluta (121 fasi) · Rivoluzione Giovani Turchi (Abdülhamid II ancora Sultano!), Crisi Bosniaca (BIH_1908 · non ancora riconosciuta!) & Indipendenza Bulgara (non ancora riconosciuta!), Congo Belga (15 nov · CONGO_BEL · Re Leopoldo II vivo!), Siam su Kedah/Perlis/Kelantan/Terengganu (pre-Bangkok 10 mar 1909 · SIA_1855!), Cuba sotto Governo Provvisorio USA (co-flag USA · fino al 28 gen 1909!), USA 46★ (4 lug 1908 · USA_46 · Theodore Roosevelt!), Impero Qing 100% intatto (Puyi 2 dic · Yuan Shikai ancora in carica · QING_1889), Impero di Corea protettorato JAP (Itō Hirobumi vivo · KOR_1897), Regno Portogallo Monarchico (Manuel II · POR_1830), Principato Montenegro (MNE_1905), Persia guerra civile costituzionale (NO RUS_EMP a Tabriz!), Marocco (Abd al-Hafid · MAR_1666 · NO Melilla!), Creta (CRETE_1898 · truppe internazionali!), Egitto (EGY_1882), RUS_EMP_1896!
  119: '1909-12-31', // DIC 1909: Impero di Corea ancora esistente (Daehan Jeguk · KOR_1897 Taegeukgi + co-flag JAP · pre-annessione 29 ago 1910!), Sudafrica Britannico Pre-Unione (4 colonie UK · pre-Unione 31 mag 1910!), Regno del Portogallo Monarchico (Re Manuel II · bandiera reale blu-bianca POR_1830 · pre-Repubblica 5 ott 1910!), Congo Francese Pre-AEF (decreto AEF 15 gen 1910!), Principato del Montenegro (pre-Regno 28 ago 1910!), Impero Qing 100% intatto (QING_1889), Impero Ottomano intatto (Mehmed V · Hüseyin Hilmi Pascià), Marocco MAR_1666, USA 46★ (USA_46), SIA_1855 (Rama V vivo!), SLV_1875, CRETE_1898, EGY_1882, RUS_EMP_1896!
  118: '1910-12-31', // DIC 1910: Annessione Corea al Giappone (Chōsen, 29 ago — bandiera coreana soppressa!), Unione Sudafricana (31 mag, SAF_1910), Rivoluzione Portogallo (5 ott, vessillo verde-rosso provvisorio 1° dic · NO Costituzione 1911!), AEF (15 gen · NO Neukamerun!), Regno del Montenegro (28 ago, MNE_1910), Impero Qing 100% intatto (QING_1889 su Cina, Tibet/Lhasa, Mongolia Esterna & Urjanchaj — ZERO Xinhai!), Impero Ottomano intatto (Libia, Dodecaneso, Balcani, Al-Hasa & Yemen TUR — ZERO Guerra Italo-Turca!), Marocco MAR_1666 pre-Fès/pre-Agadir, USA 46★ (USA_46), SIA_1855, SLV_1875, CRETE_1898, EGY_1882, RUS_EMP_1896!
  117: '1911-12-31', // DIC 1911: Rivoluzione Xinhai (QING_1889 vs XINHAI_1911 · Puyi sul trono, Sun Yat-sen non insediato!), Mongolia indipendente 29 dic, Guerra Italo-Turca (5 teste di ponte libiche ITA · Dodecaneso & Misurata TUR!), Agadir / Marocco MAR_1666 pre-Fès, Europa Ottomana 100% intatta, Durbar Delhi (Calcutta / Bengala diviso!), USA 46★ (USA_46), SAF_1910, SIA_1855, SLV_1875!
  116: '1912-12-31', // DIC 1912: Prima Guerra Balcanica & Armistizio di Çatalca (SENZA Grecia!), 4 fortezze ottomane assediate (Edirne, Giannina, Scutari, Chio), Albania Valona (ALB_1912), Stato Cretese (CRETE_1898), Ouchy (Libia costiera & Dodecaneso ITA), Fès/Madrid (Marocco rossa piena MAR_1666), fine Qing / BEIYANG_1912, Al-Hasa ANCORA TUR, Neukamerun GER, Urga, USA 48★ / Taft!
  115: '1913-12-31', // DIC 1913: Chiusura Guerre Balcaniche (Londra, Bucarest, Costantinopoli, Atene/Creta Enosis, Firenze), Albania ALB_1912 (NO Wied!), Al-Hasa SAU, Nigeria Nord/Sud separate (NGA_NORTH_1900 / NGA_SOUTH_1900), Fezzan Nord ITA (Murzuk/Ghat liberi!), Tuva MON (pre-RUS!), NO Veracruz!
  114: '1914-06-28', // GIU 1914: Belle Époque / Vigilia di Sarajevo · Pace generale, Triplice Alleanza vs Intesa, RUS_EMP_1896 (NO cantone giallo!), EGY_1882 (1 mezzaluna/1 stella!), colonie GER integre, NO KUW_1914
  113: '1914-12-31', // DIC 1914: Scoppio WWI, Marna/Ypres I, Łódź GER, Liepāja/Varsavia/Lwów/Bucovina RUS, Przemyśl AHE assediata, Kolubara SER libera, Sarıkamış, Basra/Qurna UK, Cipro UK, Egitto Hussein Kamel (EGY_1914), SWA GER, ITA/BUL/ROM/GRE/POR/USA/Cina neutrali
  112: '1915-05-31', // MAG 1915: Nuova prima tappa cronologica assoluta (113 fasi) · Italia in guerra solo vs AHE, Gorlice-Tarnów, Przemyśl/Lwów/Varsavia RUS, Gallipoli Helles/Anzac, Van RUS, solo Basra UK, Windhoek SAF, Ventuno Richieste (BEIYANG_1912)
  111: '1915-12-31', // DIC 1915: Nuova prima tappa cronologica assoluta (112 fasi) · Bulgaria in guerra, Grande Ritirata, Crollo Serbia, MNE indip., Capo Helles, Kut assediata, SWA SAF, Impero di Cina Yuan Shikai (EMP_CHINA_1915), Darīn, Kjachta, Haiti USA
  110: '1916-08-31', // AGO 1916: Nuova prima tappa cronologica assoluta (111 fasi) · Offensiva Brusilov, Romania in guerra (27 ago), Gorizia, Verdun/Somme, Hindenburg-Ludendorff, Rivolta Araba (HEJAZ_1916), Dar es Salaam ancora GER, MEX_1893 pre-20 set
  109: '1916-12-31', // DIC 1916: Nuova prima tappa cronologica assoluta (110 fasi) · Impero Russo zarista (RUS_EMP_1914, Nicola II, Rasputin 29–30 dic N.S.), pre-Alberich (Bapaume/Péronne/Noyon GER), Gorizia/Isonzo ITA, Romania (Bucarest GER, Dobrugia BUL, Brăila ancora ROM!), Carlo I / Czernin, Atto del 5 Novembre, Lloyd George PM UK, Nivelle FRA, Scisma Greco (GRE_ND vs GRE bloccata), Repubblica Autonoma di Korçë (10 dic, KORCE_1916), Bassora UK vs Kut/Baghdad/Samarra/Gaza/Aqaba/Al-Wajh TUR, Kermanshah/Hamadan TUR, Hejaz rosso provvisorio (HEJAZ_1916), Lettow-Vorbeck SE AOT GER, USVI ancora DEN, DOM Gov. Mil. USA, USA/CUB/PAN/BRA/BEIYANG/SIA (elefante bianco SIA_1916) neutrali!
  108: '1917-04-30', // APR 1917: Intercalato tra DIC 1916 e DIC 1917 (110 fasi) · Rivoluzione di Febbraio (RUS_PROV, abdicazione Nicola II, doppio potere L'vov/Soviet, Tesi d'Aprile di Lenin), USA/Cuba/Panama in guerra vs GER (6–7 apr), USVI 31 mar, Alberich/Linea Hindenburg, Arras/Vimy & Nivelle, Isonzo (Gorizia ITA!), Riga/Tarnopol/Bucovina russe, Siret, Scisma Greco (GRE_ND vs GRE), Baghdad/Samarra UK vs Tikrit/Ramadi/Gaza/Aqaba TUR, Lettow-Vorbeck SE AOT GER, Siam SIA_1916 (elefante bianco)!
  107: '1917-12-31', // DIC 1917: Nuova prima tappa cronologica assoluta (108 fasi) · Rivoluzione d'Ottobre (Pietrogrado, calendario giuliano, Ceka 20 dic, SOV_1917 NO РСФСР!), Armistizi di Brest-Litovsk (15 dic — NO trattato!), Focșani (9 dic) & Erzincan (18 dic), Caporetto/Piave (Orlando/Diaz), Passchendaele/Cambrai (pre-Michael!), Finlandia unita (6/31 dic FIN_1917), UNR autonoma (III Univ. 20 nov) vs Charkov SOV, Moldavia autonoma (15 dic), Crimea PR (26 dic), Alash (13 dic), Kokand (~10 dic), Don bianco (Kaledin/Alekseev/Kornilov), TCDF con Trebisonda/Erzurum/Erzincan/Van ancora russe, Gerusalemme (9–11 dic) & Aqaba, Ramadi/Tikrit, Lettow-Vorbeck in Mozambico (25 nov), Grecia/Siam (Trairanga)/Liberia/Cina Beiyang/Brasile in guerra!
  106: '1918-03-31', // MAR 1918: Nuova prima tappa cronologica assoluta (107 fasi) · Brest-Litovsk (UNR 9 feb, RSFSR 3 mar), Buftea (5 mar), Operazione Michael (Péronne/Bapaume/Noyon/Albert/Montdidier · NO Georgette/Blücher!), Mosca capitale sovietica (10–12 mar, PCR(b), RKKA, SOV_1917 drappo rosso semplice NO РСФСР!), Guerra Civile Finlandese (FIN_RED Helsinki/Turku/Vyborg/Tampere assediata vs FIN_1917 Vaasa leone d’oro · Åland GER 5 mar · NO Hanko 3 apr / NO croce blu 29 mag!), Faustschlag GER (Estonia 24 feb, Lettonia, Lituania 16 feb Vytis, Bielorussia BNR 25 mar, Polonia Congresso, Valacchia), UNR (Kiev/Odessa, NO Etmanato 29 apr · Charkov/Donbas/Crimea/Rostov SOV!), Moldavia RDM (6 feb N.S., unione solo 9 apr N.S.!), Marcia di Ghiaccio Kuban (Kornilov vivo!), Sejm Transcaucasico (Batum/Kars/Ardahan presidiate · Trebisonda/Erzurum TUR · Giornate di Marzo a Baku!), Prima Incursione in Transgiordania (Amman), Mehmed V vivo, Centroamerica ancora neutrale!
  105: '1918-07-31', // LUG 1918: Picco Imperi Centrali (Bucarest 7 mag, Poti 28 mag, Batum 4 giu), Marna/Château-Thierry (NO Amiens/Soissons), Piave/Solstizio (NO Vittorio Veneto), Guerra Civile Russa (1ª Cost. RSFSR 10 lug, rivolta SR, esecuzione Romanov, Komuch Samara/Simbirsk/Ufa/Orenburg, Ekaterinburg, Omsk, Vladivostok 29 giu, Murmansk, Stavropol’, Transcaspia; Arkhangelsk/Kazan’/Perm’/Caricyn/Ekaterinodar ancora SOV!), collasso Comune di Baku (31 lug, Ganja AZE_1918_JUN), Finlandia Croce Blu (Svinhufvud), Etmanato ucraino (Skoropadskyi), Don (Krasnov), Palestina ferma a Giaffa–Gerusalemme–Gerico (Siria/Libano/Transgiordania/Mosul/Kirkuk/Yemen ancora TUR), Lettow-Vorbeck in Mozambico!
  104: '1918-10-31', // OTT 1918: Salonicco (29 set) & Mudros (30 ott), dissoluzione AHE (Praga 28 ott CZE_1918, Stato SHS 29 ott SHS_1918, Austria Tedesca 30 ott, Rivoluzione delle Astrie Budapest 31 ott con corona, Cracovia 31 ott); WWI ancora in corso! Cento Giorni (Lille/Ostenda/Bruges liberate; Bruxelles/Anversa/Lussemburgo/Alsazia ancora GER_1871); Vittorio Veneto (Trento/Trieste ancora AHE, Fiume SHS!); Belgrado ancora AHE (1° nov!); Ober Ost GER (Estonia/Lettonia non ancora indipendente/Lituania/Bielorussia/Polonia/Crimea/Valacchia); Etmanato ucraino UKR_HETMAN; Direttorio Ufa/Omsk (NO Kolčak fino al 18 nov!); Baku AZE_1918_JUN rossa con truppe ottomane (NO britannici!); Mosul/Batum/Kars/Costantinopoli/Yemen ancora TUR; Medina assediata (SA03+TUR); Islanda ancora DEN (1° dic!); Lettow-Vorbeck ancora attivo in Africa!
  103: '1918-12-31', // DIC 1918: Nuova prima tappa cronologica assoluta (104 fasi) · Armistizi WWI (Salonicco/Mudros/Villa Giusti/Compiègne), NO Conferenza di Parigi, NO Versailles/Saint-Germain/Neuilly/Trianon, NO SdN (0 membri!); GER_1871 nero-bianco-rosso (NO Weimar!), CZE_1918 bianco-rosso (NO triangolo blu!), AUS_1918, HUN_1918 (Károlyi), POL_1918 (Posnania in insurrezione 27 dic -> GER+POL), ISL_1918 (Regno d'Islanda 1° dic), AFG_1901 (NO Rawalpindi!), MON_1911 (Bogd Khanato autonomo, NO Cina!), UKR_UNR_1918 (Kiev), ZUNR_1918 (Galizia Or.), DON_1918 (Krasnov sul Don), Kolčak/Denikin/Arkhangelsk/Murmansk/Odessa/Crimea RUS_WHITE, 3 Rep. Baltiche (Narva/Tartu/Latgale SOV; Riga LAT; Wilno LIT), 3 Rep. Caucaso indipendenti (Batumi/Baku UK), Bukhara/Khiva intatti, Medina ancora ottomana assediata (SA03+TUR), OETA Est Siria (ARAB_REVOLT_1917), Fiume ITA (NO D'Annunzio!), Dervish State attivo, Wilson senza ictus (NO XVIII Em. USA).
  102: '1919-12-31', // DIC 1919: Nuova prima tappa cronologica assoluta (103 fasi) · Trattati di Parigi firmati ma NON vigenti (Versailles/Saint-Germain/Neuilly); SdN NON ancora operativa (0 membri!); GER pre-Versailles (Corridoio/Danzica/Memel/Saar/Schleswig/Eupen/Hlučín/Alta Slesia); Burgenland HUN; Tracia occ. occupazione FRA; CZE_1918 bianco-rosso (NO triangolo blu!); FIN_1918; HUN_1919 (NO Reggente Horthy); ALB_1914 (Valona/Gjirokastër ITA, Korçë FRA); Guerra Civile Russa (RUS_WHITE: Rostov/Tsaritsyn/Odessa/Crimea/Arkhangelsk/Murmansk/Siberia; Latgale SOV; Bukhara Emirato & Khiva Khanato; GEO_DR/ARM_DR/AZE_DR tutte indipendenti; NO FER/NO Gilan/NO Sakhalin Nord JAP); Fiume D'Annunzio; GRE 3 prov. Smirne, Cilicia/Antep/Maraş/Urfa FRA, Antalya/Muğla/Konya ITA, Mustafa Kemal ad Ankara (NO TBMM); SYR_OETA (ARAB_REVOLT_1917, NO Regno Arabo/NO Grande Libano); Dervish State attivo; Africa Orientale Britannica (pre-Kenya); Wilson colpito da ictus (NO Proibizionismo USA).
  101: '1920-12-31', // DIC 1920: Intercalato tra DIC 1919 e DIC 1921 (103 fasi) · Versailles & Nascita SdN (10 gen, ammissioni AUT/BUL/CRC/FIN/LUX/ALB dic; NO EST/LAT/LIT fino a set 1921, NO HUN fino a set 1922); Saint-Germain/Neuilly vigenti; Trianon/Sèvres non vigenti; Burgenland ancora HUN; NO URSS / Georgia ancora indipendente GEO_DR (Batumi); Fine Crimea bianca (Wrangel nov); FER (5 prov. incl. Chabarovsk), Primor'e/Vladivostok & Sakhalin Nord JAP; Danzica (15 nov), Memel (SdN/FRA), Saarland (28 lug), Lituania Centrale (Wilno); Alta Slesia interalleata (pre-mar 1921); Ruhr & Düsseldorf/Duisburg LIBERE; Åland contese FIN+SWE; Fiume (Patto di Abbazia 31 dic); GRE 10 prov. (Afyon/Kütahya/Eskişehir TUR!), Cilicia+Antep FRA, Grande Libano (1° set), Iraq/Transgiordania senza Re Faysal; Egitto Prot. UK; Ha'il/Jabal Shammar intatta, Nejd+Abha (SA14), Gilan SSR; NO Rif / NO Tuva / Mongolia BEIYANG; Wilson ancora USA.
  100: '1921-12-31', // DIC 1921: Intercalato tra DIC 1920 e DIC 1922 (102 fasi) · NO URSS / NO TSFSR (RSFSR + UKR_SSR + BLR_SSR + GEO_SSR + ARM_SSR + AZE_SSR + FER + PRIAMURYE); Lituania Centrale (Wilno); Estinzione Ha'il (2 nov); Ingressi Baltici SdN (22 set); Irlanda pre-ratifica (UK+IRE); Fronte greco-turco Afyon-Eskişehir (Smirne/Tracia GRE); Cilicia FRA in sgombero; Egitto Protettorato UK; Alta Slesia pre-consegna; Burgenland/Sopron; Åland FIN; Fiume Zanella; Rif (18 set); Iraq IRQ_1921; Tannu Tuva (14 ago); Qingdao JAP; Coto War & Federazione Centroamericana.
  99: '1922-12-31', // DIC 1922: Nuova prima tappa cronologica assoluta (100 fasi) · Fondazione URSS (30 dic, 4 SSR, NO bandiera federale ancora!), Fine Impero Ottomano (1° nov, Califfato/GNA Ankara, Costantinopoli/Stretti occupati!), Stato Libero d'Irlanda (6 dic, guerra civile, fuori SdN), Regno d'Egitto (28 feb, EGY_1914 rossa!), Fine FER (15 nov), Ruhr LIBERA (solo Düsseldorf/Duisburg), Memel SdN/Petisné (MEMEL_1920), Ungheria SdN (18 set), Marcia su Roma, Trattato di Uqayr, Qingdao restituito, Sakhalin Nord JAP, Harding USA, DOM occupata USA (Piano Hughes–Peynado).
  98: '1923-12-31', // DIC 1923: Nuova prima tappa cronologica assoluta · Repubblica di Turchia (29 ott, Ankara 13 ott, Califfato ancora esistente!); Losanna firmato (24 lug, non in vigore fino al 6 ago 1924); Occupazione franco-belga della Ruhr (11 gen, Rentenmark 15 nov, Putsch Monaco 8–9 nov); Memel/Klaipėda alla Lituania; Confini orientali polacchi riconosciuti (15 mar); Stato Libero di Fiume (FIUME_1920, Gov. Giardino); URSS pre-Costituzione (SOV_1923, Lenin vivo, Pietrogrado, RSSB ridotta, no MASSR); Bukhara (BPSR) & Khorezm (KhSSR) separate; Regno di Grecia (GRE_1863); Mongolia Bogd Khanato (Urga, MON_1921); Irlanda (10 set) & Etiopia (28 set) ammesse nella SdN (DOM ancora fuori e occupata USA!); Mandati Medio Oriente in vigore (29 set); Iraq IRQ_1921 (Mosul contesa); Hejaz intatto (Re Hussein bin Ali); Oltre Giuba ancora Kenya UK (KEN_1921); Rhodesia Meridionale autogovernata (1° ott, no SRHOD_1924); Nepal trattato 21 dic; Baldwin ancora PM UK; Primo de Rivera; Cankov; Coolidge; Kantō/Toranomon; Sakhalin Nord JAP; Rivolta de la Huerta (Messico).
};

/**
 * Builds direct raw Wikimedia Commons file path
 */
export function buildWikimediaCommonsSvgUrl(fileName: string): string {
  const cleanName = fileName.replace(/\s+/g, '_');
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(cleanName)}`;
}

export function buildWikimediaCommonsPageUrl(fileName: string): string {
  const cleanName = fileName.replace(/\s+/g, '_');
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(cleanName)}`;
}

/**
 * Check if a date string is chronologically between valid_from and valid_to (inclusive)
 */
export function isDateInWindow(dateStr: string, from: string, to: string): boolean {
  return dateStr >= from && dateStr <= to;
}

export function getStepExactDate(step: number): string {
  return STEP_CHRONOLOGICAL_DATES[step] || '1939-09-01';
}

interface FlagDefinition {
  entity_id: string;
  match_codes: string[];
  common_name: string;
  historical_name: string;
  valid_from: string;
  valid_to: string;
  flag_status: 'official' | 'de_facto' | 'civil' | 'war_state';
  flag_category: 'state_and_national' | 'state_war' | 'civil_merchant' | 'transitional';
  file_name: string;
  wikidata_item_id?: string;
  license: string;
  historical_rationale: string;
  fotw_url: string;
}

/**
 * Registry of authoritative historical flags with temporal validity windows
 */
const HISTORICAL_FLAG_REGISTRY: FlagDefinition[] = [
  // ITALIA
  {
    entity_id: 'ITA_MONARCHY',
    match_codes: ['ITA', 'IT', 'ITALIA', 'REGNO_D_ITALIA', 'REGNO_DITALIA'],
    common_name: "Regno d'Italia",
    historical_name: "Regno d'Italia (Monarchia Sabauda)",
    valid_from: '1861-03-17',
    valid_to: '1946-06-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Italy_(1861-1946).svg',
    wikidata_item_id: 'Q172579',
    license: 'Public Domain',
    historical_rationale: "Tricolore verde, bianco e rosso con stemma sabaudo sormontato dalla corona reale, istituito con la proclamazione del Regno d'Italia e mantenuto fino al Decreto Presidenziale del 19 giugno 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/it-hist.html',
  },
  {
    entity_id: 'IT_1947',
    match_codes: ['ITA_REP', 'IT_REP', 'REPUBBLICA_ITALIANA', 'ITA', 'IT', 'ITALIA'],
    common_name: 'Repubblica Italiana',
    historical_name: 'Repubblica Italiana',
    valid_from: '1946-06-19',
    valid_to: '2003-01-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Italy_(1946–2003).svg',
    wikidata_item_id: 'Q38',
    license: 'Public Domain',
    historical_rationale: "Tricolore repubblicano a bande verticali privo dello stemma sabaudo, introdotto con Decreto Presidenziale del 19 giugno 1946 a seguito dell'esito del referendum del 2 giugno e confermato dall'Art. 12 della Costituzione del 1947.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/it-hist.html',
  },
  {
    entity_id: 'RSI_1943_PROVISIONAL',
    match_codes: ['RSI', 'REPUBBLICA_SOCIALE_ITALIANA', 'SALO'],
    common_name: 'Repubblica Sociale Italiana (Fase Costitutiva)',
    historical_name: 'Repubblica Sociale Italiana (Proclamazione di settembre 1943 — Tricolore privo di stemma sabaudo)',
    valid_from: '1943-09-08',
    valid_to: '1944-01-27',
    flag_status: 'de_facto',
    flag_category: 'transitional',
    file_name: 'Flag_of_Italy.svg',
    wikidata_item_id: 'Q153660',
    license: 'Public Domain',
    historical_rationale: "Alla proclamazione della Repubblica Sociale Italiana nel settembre 1943 e nei primi mesi del governo di Salò fu impiegato il tricolore nazionale privo dello scudo sabaudo, prima del D.Lgs. n. 141 del 28 gennaio 1944 che istituì l'aquila repubblicana.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/it_rsi.html',
  },
  {
    entity_id: 'RSI',
    match_codes: ['RSI', 'REPUBBLICA_SOCIALE_ITALIANA', 'SALO'],
    common_name: 'Repubblica Sociale Italiana',
    historical_name: 'Repubblica Sociale Italiana (RSI — Governo di Salò)',
    valid_from: '1944-01-28',
    valid_to: '1945-04-25',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Italian_Social_Republic.svg',
    wikidata_item_id: 'Q153660',
    license: 'Public Domain',
    historical_rationale: "Tricolore con aquila repubblicana nera rostrata ad ali spiegate che ghermisce il fascio repubblicano orizzontale, formalizzato dal Decreto Legislativo del Duce n. 141 del 28 gennaio 1944 come bandiera di combattimento delle Forze Armate Repubblicane.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/it_rsi.html',
  },
  {
    entity_id: 'OZAV_OZAK_REICH',
    match_codes: ['OZAV', 'OZAK', 'ALPENVORLAND', 'ADRIATISCHES_KUSTENLAND', 'OPERATIONSZONE_ALPENVORLAND', 'OPERATIONSZONE_ADRIATISCHES_KUSTENLAND'],
    common_name: "Zone d'Operazione Tedesche in Italia (OZAV / OZAK)",
    historical_name: 'Operationszonen Alpenvorland & Adriatisches Küstenland (Deutsches Reich)',
    valid_from: '1943-09-08',
    valid_to: '1945-05-08',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany_(1935–1945).svg',
    wikidata_item_id: 'Q7318',
    license: 'Public Domain',
    historical_rationale: "Le province nord-orientali sottratte alla RSI con le ordinanze del 10 settembre 1943 (OZAV sotto Franz Hofer e OZAK sotto Friedrich Rainer) dipesero direttamente dai commissari supremi nazionalsocialisti del Grande Reich.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1935.html',
  },

  // GERMANIA
  {
    entity_id: 'GER_REICH',
    match_codes: ['GER', 'DE', 'DEUTSCHES_REICH', 'GERMANY', 'NAZI_GERMANY'],
    common_name: 'Deutsches Reich',
    historical_name: 'Deutsches Reich (1935–1945)',
    valid_from: '1935-09-15',
    valid_to: '1945-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany_(1935–1945).svg',
    wikidata_item_id: 'Q7318',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con disco bianco e svastica nera (Hakenkreuzfahne) ruotata di 45 gradi e decentrata verso l'asta, istituita dal Reichsflaggengesetz del 15 settembre 1935 come unica bandiera nazionale del Reich tedesco fino alla capitolazione dell'8 maggio 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1935.html',
  },
  {
    entity_id: 'GER_ALLIED_CONTROL',
    match_codes: ['ACC', 'ALLIED_CONTROL_COUNCIL', 'GER_1945', 'GER_OCCUPIED', 'ALLIIERTER_KONTROLLRAT', 'GER', 'DE', 'GERMANY'],
    common_name: 'Germania (Consiglio di Controllo Alleato)',
    historical_name: 'Alliierter Kontrollrat (Germania Occupata 1945–1949)',
    valid_from: '1945-05-09',
    valid_to: '1949-05-23',
    flag_status: 'official',
    flag_category: 'civil_merchant',
    file_name: 'Merchant_flag_of_Germany_(1946–1949).svg',
    wikidata_item_id: 'Q151414',
    license: 'Public Domain',
    historical_rationale: "Gagliardetto marittimo C-Pennant (C-Doppelstander) a coda di rondine con 5 bande orizzontali blu-bianco-rosso-bianco-blu (bandiera Charlie del Codice Internazionale dei Segnali), istituito dalla Legge n. 39 del Consiglio di Controllo Alleato come unica insegna legale per evitare l'uso di simboli nazisti prima della nascita della RFT e della RDT.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1945.html',
  },

  // STATI UNITI D'AMERICA
  {
    entity_id: 'USA_45',
    match_codes: ['USA_45', 'USA', 'US', 'UNITED_STATES', 'AMERICA'],
    common_name: "Stati Uniti d'America (45 Stelle · 1896–1908)",
    historical_name: 'United States of America (45-Star Flag · Pre-4 Jul 1908)',
    valid_from: '1896-07-04',
    valid_to: '1908-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1896–1908).svg',
    wikidata_item_id: 'Q30',
    license: 'Public Domain',
    historical_rationale: "Bandiera statunitense a 45 stelle (in vigore dal 4 luglio 1896 al 3 luglio 1908): sebbene l'Oklahoma sia stato ammesso come 46° Stato il 16 novembre 1907, la 46ª stella entra ufficialmente nella bandiera solo il 4 luglio 1908.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/us-1896.html',
  },
  {
    entity_id: 'PHL_1898_USA45',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'PHL_1898_USA45'],
    common_name: 'Isole Filippine (Governo Insulare USA — Pre-Flag Act 1907)',
    historical_name: 'Insular Government of the Philippine Islands (45-Star US Flag · Pre-23 Ago 1907)',
    valid_from: '1898-12-10',
    valid_to: '1907-08-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1896–1908).svg',
    wikidata_item_id: 'Q1850819',
    license: 'Public Domain',
    historical_rationale: "Governo Insulare statunitense delle Filippine sotto la bandiera ufficiale USA a 45 stelle prima del Flag Act n. 1696 del 23 agosto 1907.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-hist.html',
  },
  {
    entity_id: 'PHL_1907_USA45',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'PHL_1907_USA45'],
    common_name: 'Isole Filippine (Sovranità USA — Bandiera a 45 Stelle)',
    historical_name: 'Insular Government of the Philippine Islands (Flag Act 1907 · 45-Star US Flag)',
    valid_from: '1907-08-23',
    valid_to: '1908-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1896–1908).svg',
    wikidata_item_id: 'Q1850819',
    license: 'Public Domain',
    historical_rationale: "Durante il governo insulare statunitense e il Flag Act del 23 agosto 1907, al 31 dicembre 1907 nelle Filippine era esposta la bandiera ufficiale USA a 45 stelle (prima del 4 luglio 1908).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-1907.html',
  },
  {
    entity_id: 'USA_46',
    match_codes: ['USA_46', 'USA', 'US', 'UNITED_STATES', 'AMERICA'],
    common_name: "Stati Uniti d'America (46 Stelle · 1908–1912)",
    historical_name: 'United States of America (46-Star Flag · Pre-NM/AZ 1912)',
    valid_from: '1908-07-04',
    valid_to: '1912-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1908–1912).svg',
    wikidata_item_id: 'Q30',
    license: 'Public Domain',
    historical_rationale: "Bandiera statunitense a 46 stelle (in vigore dal 4 luglio 1908 al 3 luglio 1912): al 31 dicembre 1911 Nuovo Messico (6 gen 1912) e Arizona (14 feb 1912) sono ancora Territori, quindi la bandiera a 48 stelle sarebbe anacronistica.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/us-1908.html',
  },
  {
    entity_id: 'PHL_1907_USA46',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'PHL_1907_USA46'],
    common_name: 'Isole Filippine (Sovranità USA — Bandiera a 46 Stelle)',
    historical_name: 'Insular Government of the Philippine Islands (Flag Act 1907 · 46-Star US Flag)',
    valid_from: '1908-07-04',
    valid_to: '1912-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1908–1912).svg',
    wikidata_item_id: 'Q1850819',
    license: 'Public Domain',
    historical_rationale: "Durante il governo insulare statunitense e il Flag Act del 1907, nelle Filippine era esposta la bandiera ufficiale USA in vigore: al 31 dicembre 1911 quella a 46 stelle (prima del 4 luglio 1912).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-1907.html',
  },
  {
    entity_id: 'USA_48',
    match_codes: ['USA', 'US', 'UNITED_STATES', 'AMERICA'],
    common_name: 'Stati Uniti d\'America',
    historical_name: 'United States of America (48-Star Flag)',
    valid_from: '1912-07-04',
    valid_to: '1959-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1912-1959).svg',
    wikidata_item_id: 'Q30',
    license: 'Public Domain',
    historical_rationale: "Bandiera a stelle e strisce con cantone blu contenente esattamente 48 stelle bianche a cinque punte ordinate in griglia 6x8 (a seguito dell'ammissione dell'Arizona nel 1912). Rimasta in vigore per tutta la Seconda Guerra Mondiale fino all'ingresso di Alaska e Hawaii nel 1959.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/us-1912.html',
  },

  // UNIONE SOVIETICA
  {
    entity_id: 'SOV_1924',
    match_codes: ['SOV', 'USSR', 'SSSR', 'SOVIET_UNION', 'URSS', 'SOV_1924'],
    common_name: 'Unione Sovietica (1924–1936)',
    historical_name: 'Unione delle Repubbliche Socialiste Sovietiche (Costituzione 1924)',
    valid_from: '1924-04-18',
    valid_to: '1936-12-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Soviet_Union_(1924–1936).svg',
    wikidata_item_id: 'Q15180',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera statale ufficiale dell'URSS (Decreto CEC del 18 aprile 1924): drappo rosso 1:2 con falce, martello e stella a cinque punte nel cantone secondo il disegno precedente alla Costituzione Staliniana del 5 dicembre 1936.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-1924.html',
  },
  {
    entity_id: 'SOV_1936',
    match_codes: ['SOV', 'USSR', 'SSSR', 'SOVIET_UNION', 'URSS', 'SOV_1936'],
    common_name: 'Unione Sovietica',
    historical_name: 'Unione delle Repubbliche Socialiste Sovietiche (Costituzione 1936)',
    valid_from: '1936-12-05',
    valid_to: '1955-08-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Soviet_Union_(1936–1955).svg',
    wikidata_item_id: 'Q15180',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con stella rossa a cinque punte bordata d'oro sopra la falce e martello incrociati nel cantone superiore, conformata all'Art. 144 della Costituzione Sovietica del 1936 con la curvatura araldica classica di epoca staliniana.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su.html',
  },
  {
    entity_id: 'SOV_1955',
    match_codes: ['SOV', 'USSR', 'SSSR', 'SOVIET_UNION', 'URSS', 'SOV_1955'],
    common_name: 'Unione Sovietica',
    historical_name: 'Unione delle Repubbliche Socialiste Sovietiche (Statuto del 19 agosto 1955)',
    valid_from: '1955-08-19',
    valid_to: '1980-08-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Soviet_Union_(1955–1980).svg',
    wikidata_item_id: 'Q15180',
    license: 'Public Domain',
    historical_rationale: "Versione codificata dal Decreto del Presidium del Soviet Supremo del 19 agosto 1955 (Statuto della Bandiera di Stato dell'URSS): ridefinisce le proporzioni geometriche esatte di stella rossa bordata d'oro, falce ricurva e manico accorciato del martello nel cantone.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su.html',
  },
  {
    entity_id: 'SOV_1980',
    match_codes: ['SOV', 'USSR', 'SSSR', 'SOVIET_UNION', 'URSS', 'SOV_1980'],
    common_name: 'Unione Sovietica',
    historical_name: 'Unione delle Repubbliche Socialiste Sovietiche (Statuto del 15 agosto 1980)',
    valid_from: '1980-08-15',
    valid_to: '1991-12-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Soviet_Union.svg',
    wikidata_item_id: 'Q15180',
    license: 'Public Domain',
    historical_rationale: "Versione aggiornata dal Decreto del Presidium del Soviet Supremo del 15 agosto 1980: adotta una tonalità di rosso più brillante e rimuove falce, martello e stella dal retro del drappo (in vigore fino allo scioglimento dell'URSS nel dicembre 1991).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su.html',
  },

  // GIAPPONE
  {
    entity_id: 'JAP_EMPIRE',
    match_codes: ['JAP', 'JP', 'JAPAN', 'DAI_NIPPON_TEIKOKU'],
    common_name: 'Impero del Giappone',
    historical_name: 'Dai Nippon Teikoku (Impero del Grande Giappone)',
    valid_from: '1870-02-27',
    valid_to: '1945-09-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Japan.svg',
    wikidata_item_id: 'Q188712',
    license: 'Public Domain',
    historical_rationale: "Nisshōki (disco solare rosso Hi no Maru su campo bianco) bandiera di stato e nazionale dell'Impero del Giappone, affiancata dalla Kyokujitsuki (insegna navale a 16 raggi) della Marina Imperiale Giapponese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jp.html',
  },
  {
    entity_id: 'JAP_SCAP',
    match_codes: ['JAP', 'JP', 'JAPAN', 'JAP_OCCUPIED', 'JAP_1945', 'SCAP_JAPAN'],
    common_name: 'Giappone (Occupazione Alleata SCAP)',
    historical_name: 'Occupazione Alleata del Giappone — SCAP (Douglas MacArthur / Matthew Ridgway)',
    valid_from: '1945-09-03',
    valid_to: '1952-04-27',
    flag_status: 'de_facto',
    flag_category: 'transitional',
    file_name: 'Flag_of_Japan.svg',
    wikidata_item_id: 'Q207869',
    license: 'Public Domain',
    historical_rationale: "Giappone metropolitano sotto l'autorità suprema del Comandante Supremo delle Potenze Alleate (SCAP). L'esposizione del Nisshōki fu inizialmente contingentata e le imbarcazioni mercantili utilizzarono la bandiera modificata SCAJAP (pennone E modificato) fino all'entrata in vigore del Trattato di San Francisco il 28 aprile 1952.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jp_scap.html',
  },
  {
    entity_id: 'JAP_SOVEREIGN_1952',
    match_codes: ['JAP', 'JP', 'JAPAN', 'GIAPPONE', 'NIHON_KOKU', 'JAP_1952'],
    common_name: 'Giappone (Nihon-koku — Sovranità Ripristinata)',
    historical_name: 'Nihon-koku (Stato del Giappone — Entrata in Vigore del Trattato di Pace di San Francisco, 28 Aprile 1952)',
    valid_from: '1952-04-28',
    valid_to: '1999-08-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Japan_(1870–1999).svg',
    wikidata_item_id: 'Q17',
    license: 'Public Domain',
    historical_rationale: "Hinomaru / Nisshōki (campo bianco #FFFFFF con disco solare rosso cremisi #BC002D), ripristinato il 28 aprile 1952 con l'entrata in vigore del Trattato di Pace di San Francisco come bandiera nazionale pienamente sovrana senza restrizioni d'uso dell'occupazione alleata SCAP (eccezion fatta per Okinawa/Ryūkyū, dove resta in vigore la bandiera USA / stendardo civile Ryūkyū sotto USCAR).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jp.html',
  },

  // REGNO UNITO
  {
    entity_id: 'UK_UNION_JACK',
    match_codes: ['UK', 'GB', 'BRITAIN', 'UNITED_KINGDOM', 'GREAT_BRITAIN'],
    common_name: 'Regno Unito',
    historical_name: 'United Kingdom of Great Britain and Northern Ireland',
    valid_from: '1801-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_Kingdom.svg',
    wikidata_item_id: 'Q145',
    license: 'Public Domain',
    historical_rationale: "Union Flag (Union Jack) combinante le croci di San Giorgio (Inghilterra), Sant'Andrea (Scozia) e San Patrizio (Irlanda), immutata dal 1801.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb.html',
  },

  // FRANCIA
  {
    entity_id: 'FRA_THIRD_REP',
    match_codes: ['FRA', 'FR', 'FRANCE', 'TROISIEME_REPUBLIQUE', 'F_SOM', 'COTE_FRANCAISE_DES_SOMALIS'],
    common_name: 'Repubblica Francese',
    historical_name: 'Troisième République Française',
    valid_from: '1870-09-04',
    valid_to: '1940-06-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q7080',
    license: 'Public Domain',
    historical_rationale: "Tricolore blu, bianco e rosso della Terza Repubblica Francese, adottato nel 1870 e rimasto in vigore fino all'armistizio di Compiègne del 22 giugno 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },
  {
    entity_id: 'VIC_FRANCE',
    match_codes: ['VIC', 'VICHY', 'ETAT_FRANCAIS', 'VIC_AOF', 'VIC_MAD', 'VIC_COL', 'VIC_IND', 'VIC_NAF', 'VIC_SOM', 'VIC_SYR'],
    common_name: 'Stato Francese (Vichy)',
    historical_name: 'État Français (Régime de Vichy — Maréchal Pétain)',
    valid_from: '1940-06-22',
    valid_to: '1944-08-25',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_Vichy_France.svg',
    wikidata_item_id: 'Q69808',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese con al centro l'insegna personale del Capo dello Stato Philippe Pétain: ascia bipenne gallica (Francisque) a lame smaltate tricolori con manico a bastone da Maresciallo di Francia ornato da 7 stelle dorate (impiegata dal regime di Vichy e dalle sue amministrazioni coloniali fino alla Liberazione).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr_vichy.html',
  },
  {
    entity_id: 'VIC_IND_RESIDUAL',
    match_codes: ['VIC_IND'],
    common_name: 'Indocina Francese di Vichy — Amministrazione Residua (Ago 1944 – Mar 1945)',
    historical_name: 'Gouvernement Général de l’Indochine (Amm. Jean Decoux — Isolata dopo la Liberazione di Parigi)',
    valid_from: '1944-08-26',
    valid_to: '1945-03-09',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_Vichy_France.svg',
    wikidata_item_id: 'Q69808',
    license: 'Public Domain',
    historical_rationale: "Dopo la caduta del regime metropolitano di Vichy (25 agosto 1944), l'amministrazione coloniale dell'ammiraglio Jean Decoux in Indocina (compreso il presidio civile residuo di Kouang-Tchéou-Wan / Fort-Bayard) restò isolata sotto occupazione militare giapponese fino al colpo di mano Meigō del 9–10 marzo 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr_vichy.html',
  },
  {
    entity_id: 'FFL_FRANCE',
    match_codes: ['FFL', 'FRANCE_LIBRE', 'FFL_AEF', 'GPRF'],
    common_name: 'Francia Libera',
    historical_name: 'France Libre / Forces Françaises Libres (Général De Gaulle)',
    valid_from: '1940-06-22',
    valid_to: '1944-08-25',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_Free_France_(1940-1944).svg',
    wikidata_item_id: 'Q151198',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese caricato al centro della striscia bianca con la Croce di Lorena rossa a due bracci, adottata nel giugno-luglio 1940 dalla Francia Libera del Generale de Gaulle e dell'Ammiraglio Muselier e innalzata nei territori africani dell'AEF (Ciad, Congo, Camerun, Gabon) e del Pacifico.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr_ffl.html',
  },
  {
    entity_id: 'FRA_FIGHTING_CFLN',
    match_codes: ['FRA', 'FR', 'FRANCE', 'F_NAF', 'F_AOF', 'F_SOM', 'FFL_FRANCE'],
    common_name: 'Francia Combattente / CFLN (Algeri)',
    historical_name: 'France Combattante / Comité Français de Libération Nationale (Nov 1942 – Ago 1944)',
    valid_from: '1942-11-08',
    valid_to: '1944-08-25',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_Free_France_(1940-1944).svg',
    wikidata_item_id: 'Q151198',
    license: 'Public Domain',
    historical_rationale: "Dallo sbarco alleato in Nordafrica (Operazione Torch, 8 novembre 1942) e dal passaggio di Nordafrica (F_NAF) e AOF (F_AOF) al campo alleato sotto la Francia Combattente e il CFLN/GPRF di Algeri fino alla Liberazione di Parigi (25 agosto 1944), il tricolore francese reca la Croce di Lorena simbolo della Resistenza.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr_ffl.html',
  },
  {
    entity_id: 'FRA_FOURTH_REP',
    match_codes: ['FRA', 'FR', 'FRANCE', 'GPRF', 'QUATRIEME_REPUBLIQUE', 'FOURTH_REPUBLIC', 'F_NAF', 'F_AOF', 'F_SOM', 'FFL_AEF'],
    common_name: 'Repubblica Francese',
    historical_name: 'GPRF / Quatrième République Française (Union Française)',
    valid_from: '1944-08-26',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q69829',
    license: 'Public Domain',
    historical_rationale: "Con la Liberazione di Parigi (25 agosto 1944), il Governo Provvisorio (GPRF) e poi la Quarta Repubblica Francese (Costituzione del 27 ottobre 1946) ripristinano ufficialmente il Tricolore repubblicano blu-bianco-rosso privo della Croce di Lorena per tutta la Repubblica e l'Union Française.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },

  // JUGOSLAVIA
  {
    entity_id: 'YUG_KINGDOM',
    match_codes: ['YUG', 'KRALJEVINA_JUGOSLAVIJA', 'YUGOSLAVIA'],
    common_name: 'Regno di Jugoslavia',
    historical_name: 'Kraljevina Jugoslavija (Regno dei Serbi, Croati e Sloveni / Jugoslavia)',
    valid_from: '1918-12-01',
    valid_to: '1941-04-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kingdom_of_Yugoslavia.svg',
    wikidata_item_id: 'Q191077',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale panslavo blu, bianco e rosso senza emblemi centrali per l'uso civile, con stemma regio delle tre tribù jugoslave per l'uso di stato.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_shs.html',
  },
  {
    entity_id: 'AVNOJ_1942',
    match_codes: ['DFJ', 'AVNOJ_1942', 'TITO_JUGOSLAVIA'],
    common_name: 'Repubblica di Bihać / Movimento Partigiano Jugoslavo (AVNOJ)',
    historical_name: 'NOVJ / AVNOJ — 1ª Sessione di Bihać (26 Nov 1942 – 28 Nov 1943)',
    valid_from: '1942-11-26',
    valid_to: '1943-11-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Democratic_Federal_Yugoslavia.svg',
    wikidata_item_id: 'Q1668884',
    license: 'Public Domain',
    historical_rationale: "Tricolore jugoslavo blu-bianco-rosso caricato al centro dalla stella rossa partigiana a cinque punte adottato dal movimento partigiano di Tito nella Repubblica di Bihać (1ª Sessione dell'AVNOJ, 26–27 novembre 1942).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_dfj.html',
  },
  {
    entity_id: 'DFJ',
    match_codes: ['DFJ', 'DEMOKRATSKA_FEDERATIVNA_JUGOSLAVIJA', 'TITO_JUGOSLAVIA'],
    common_name: 'Jugoslavia Federale Democratica',
    historical_name: 'Demokratska Federativna Jugoslavija (DFJ — Maresciallo Tito)',
    valid_from: '1943-11-29',
    valid_to: '1945-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Democratic_Federal_Yugoslavia.svg',
    wikidata_item_id: 'Q1668884',
    license: 'Public Domain',
    historical_rationale: "Tricolore panslavo blu-bianco-rosso caricato al centro della grande stella rossa partigiana a cinque punte bordata d'oro (proclamata alla II Sessione dell'AVNOJ a Jajce nel novembre 1943 e ratificata dal governo Tito-Šubašić).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_dfj.html',
  },
  {
    entity_id: 'FNRJ',
    match_codes: [
      'FNRJ',
      'SFRJ',
      'DFJ',
      'YUG',
      'JUGOSLAVIA',
      'YUGOSLAVIA',
      'FEDERATIVE_PEOPLES_REPUBLIC_OF_YUGOSLAVIA',
      'REPUBBLICA_FEDERATIVA_POPOLARE_DI_JUGOSLAVIA',
      'REPUBBLICA_SOCIALISTA_FEDERALE_DI_JUGOSLAVIA',
    ],
    common_name: 'Repubblica Federativa Popolare di Jugoslavia',
    historical_name: 'Federativna Narodna Republika Jugoslavija (FNRJ — Maresciallo Tito)',
    valid_from: '1945-11-29',
    valid_to: '1992-04-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Yugoslavia_(1946-1992).svg',
    wikidata_item_id: 'Q83286',
    license: 'Public Domain',
    historical_rationale: "Tricolore panslavo blu, bianco e rosso caricato al centro della grande stella rossa a cinque punte bordata d'oro che si estende nelle fasce blu e rossa, adottata ufficialmente con la Costituzione della FNRJ del 31 gennaio 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_fed.html',
  },
  {
    entity_id: 'VUJA_TLT_B',
    match_codes: ['VUJA', 'VUJA_FTT', 'TLT_B', 'FTT_B', 'STT_B', 'ZONA_B_TLT'],
    common_name: 'Territorio Libero di Trieste — Zona B (VUJA)',
    historical_name: 'Zona B del Territorio Libero di Trieste (Vojna Uprava Jugoslovenske Armije)',
    valid_from: '1947-09-15',
    valid_to: '1954-10-25',
    flag_status: 'de_facto',
    flag_category: 'transitional',
    file_name: 'Flag_of_Yugoslavia_(1946-1992).svg',
    wikidata_item_id: 'Q83286',
    license: 'Public Domain',
    historical_rationale: "La Zona B del TLT (Capodistria e Buie), posta sotto amministrazione militare dell'Armata Popolare Jugoslava (VUJA) ai sensi dell'Allegato VII del Trattato di Parigi del 1947, non ebbe mai una propria bandiera territoriale separata né adottò l'alabarda rossa triestina della Zona A: sugli edifici pubblici e doganali veniva esposta de facto la bandiera ufficiale della FNRJ.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_fed.html',
  },

  // SPAGNA
  {
    entity_id: 'SPR',
    match_codes: ['SPR', 'SEGUNDA_REPUBLICA', 'REPUBLICA_ESPANOLA'],
    common_name: 'Repubblica Spagnola',
    historical_name: 'Segunda República Española (Governo del Fronte Popolare)',
    valid_from: '1931-04-14',
    valid_to: '1939-04-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Second_Spanish_Republic.svg',
    wikidata_item_id: 'Q8828',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso, giallo e porpora (viola) caricato dello stemma murale repubblicano privo di corona reale, adottato il 27 aprile 1931 dalla Seconda Repubblica Spagnola.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/es_rep.html',
  },
  {
    entity_id: 'SPA_1936',
    match_codes: ['SPA_1936', 'BANDO_NACIONAL_1936', 'SPA', 'ESPANA_FRANQUISTA', 'ESTADO_ESPANOL'],
    common_name: 'Spagna Nazionalista (1936–1938)',
    historical_name: 'Junta de Defensa Nacional / Bando Nacional (Decreto n. 77 del 29 Agosto 1936)',
    valid_from: '1936-08-29',
    valid_to: '1938-02-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Bando_Nacional_(1936–1938).svg',
    wikidata_item_id: 'Q171416',
    license: 'Public Domain',
    historical_rationale: "Bicolore rosso-giallo-rosso restaurato dalla Junta de Defensa Nacional di Burgos con Decreto n. 77 del 29 agosto 1936, in vigore fino all'adozione dell'Águila de San Juan il 2 febbraio 1938.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/es1936.html',
  },
  {
    entity_id: 'EUS_1936',
    match_codes: ['EUS_1936', 'EUS', 'IKURRINA', 'EUZKADI'],
    common_name: 'Paesi Baschi / Euzkadi (Ikurriña)',
    historical_name: 'Governo Autonomo di Euzkadi — Ikurriña (19 Ottobre 1936 – 19 Giugno 1937)',
    valid_from: '1936-10-19',
    valid_to: '1937-06-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Basque_Country.svg',
    wikidata_item_id: 'Q120971',
    license: 'Public Domain',
    historical_rationale: "Ikurriña adottata ufficialmente il 19 ottobre 1936 dal Governo Autonomo Repubblicano di Euzkadi (Bilbao / Vizcaya) guidato da José Antonio Aguirre.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/es-pv.html',
  },
  {
    entity_id: 'SPA',
    match_codes: ['SPA', 'ESPANA_FRANQUISTA', 'ESTADO_ESPANOL'],
    common_name: 'Spagna Franchista',
    historical_name: 'Estado Español (Bando Nacional / Generalísimo Franco)',
    valid_from: '1938-02-02',
    valid_to: '1945-10-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Spain_(1938–1945).svg',
    wikidata_item_id: 'Q171416',
    license: 'Public Domain',
    historical_rationale: "Bicolore rosso-giallo-rosso caricato dell'Águila de San Juan nera con motto 'Una Grande Libre', fascio di frecce e giogo dei Re Cattolici e Colonne d'Ercole, formalizzata dal Decreto di Burgos del 2 febbraio 1938.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/es1938.html',
  },
  {
    entity_id: 'SPA_1945',
    match_codes: ['SPA', 'ESPANA_FRANQUISTA', 'ESTADO_ESPANOL', 'ESP', 'ES'],
    common_name: 'Spagna (Estado Español)',
    historical_name: 'Estado Español (Regime Franchista — Decreto dell\'11 Ottobre 1945)',
    valid_from: '1945-10-12',
    valid_to: '1977-01-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Spain_(1945–1977).svg',
    wikidata_item_id: 'Q171416',
    license: 'Public Domain',
    historical_rationale: "Regolamento sulle bandiere emanato l'11 ottobre 1945 dall'Estado Español: stemma dell'Aquila di San Giovanni stilizzato e centrato sulla fascia gialla senza modifiche cromatiche alla 'Rojigualda', rimasto ufficiale fino al 1977.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/es1945.html',
  },

  // VIETNAM
  {
    entity_id: 'VIE_DRV',
    match_codes: ['VIE', 'DRV', 'VIET_MINH', 'DEMOCRATIC_REPUBLIC_VIETNAM'],
    common_name: 'Repubblica Democratica del Vietnam',
    historical_name: 'Việt Nam Dân chủ Cộng hòa (Hồ Chí Minh — 1945–1955)',
    valid_from: '1945-09-02',
    valid_to: '1955-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_North_Vietnam_(1945-1955).svg',
    wikidata_item_id: 'Q172640',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con al centro la grande stella dorata a cinque punte a braccia piene e spesse, adottata solennemente ad Hanoi il 2 settembre 1945 con la Proclamazione d'Indipendenza da Hồ Chí Minh fino alla riforma grafica del 30 novembre 1955.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vn-hist.html',
  },
  {
    entity_id: 'VIE_1955',
    match_codes: ['VIE', 'DRV', 'VIE_1955', 'DRV_1955', 'VIET_MINH', 'DEMOCRATIC_REPUBLIC_VIETNAM', 'NORTH_VIETNAM'],
    common_name: 'Repubblica Democratica del Vietnam (Vietnam del Nord)',
    historical_name: 'Việt Nam Dân chủ Cộng hòa (Stella a Raggi Dritti — 30 Novembre 1955)',
    valid_from: '1955-11-30',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Vietnam.svg',
    wikidata_item_id: 'Q172640',
    license: 'Public Domain',
    historical_rationale: "Il 30 novembre 1955 la Repubblica Democratica del Vietnam rettifica ufficialmente il disegno della stella dorata a cinque punte su campo rosso (#da251d), rendendo i bordi dei cinque raggi perfettamente dritti e spigolosi (proporzioni 2:3).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vn.html',
  },
  {
    entity_id: 'PHL_COMMONWEALTH',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'COMMONWEALTH_OF_THE_PHILIPPINES'],
    common_name: 'Commonwealth delle Filippine',
    historical_name: 'Commonwealth of the Philippines (Sergio Osmeña — 1935–1946)',
    valid_from: '1935-11-15',
    valid_to: '1946-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Philippines_(1936–1985,_1986–1998).svg',
    wikidata_item_id: 'Q1467198',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Commonwealth delle Filippine associato agli USA (blu marino scuro nella fascia superiore, codificata con l'Ordine Esecutivo n. 23 del 25 marzo 1936), restaurata nel 1945 fino all'indipendenza del 4 luglio 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-hist.html',
  },
  {
    entity_id: 'PHL_REP',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'REPUBLIC_OF_THE_PHILIPPINES'],
    common_name: 'Repubblica delle Filippine',
    historical_name: 'Republika ng Pilipinas (Terza Repubblica — Manuel Roxas, 4 Luglio 1946)',
    valid_from: '1946-07-04',
    valid_to: '1985-02-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Philippines.svg',
    wikidata_item_id: 'Q134627',
    license: 'Public Domain',
    historical_rationale: "Bandiera nazionale e di stato della Repubblica indipendente delle Filippine con triangolo bianco all'asta, sole aureo a otto raggi e tre stelle dorate, banda superiore blu e inferiore rossa, in vigore dal giorno dell'indipendenza (4 luglio 1946).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph.html',
  },

  // INDONESIA
  {
    entity_id: 'IDN_REP',
    match_codes: ['IDN', 'INDONESIA', 'REPUBLIK_INDONESIA'],
    common_name: 'Repubblica d\'Indonesia',
    historical_name: 'Republik Indonesia (Sukarno-Hatta — 17 Agosto 1945)',
    valid_from: '1945-08-17',
    valid_to: '1949-12-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Indonesia.svg',
    wikidata_item_id: 'Q252',
    license: 'Public Domain',
    historical_rationale: "Sang Saka Merah-Putih (bicolore rosso e bianco) cucita da Fatmawati Sukarno e issata a Giacarta il 17 agosto 1945 alla proclamazione d'indipendenza, richiamante i vessilli dell'antico Impero Majapahit.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id.html',
  },

  // CINA
  {
    entity_id: 'CHI_ROC',
    match_codes: ['CHI', 'ROC', 'CHINA', 'REPUBLIC_OF_CHINA', 'KUOMINTANG'],
    common_name: 'Repubblica di Cina',
    historical_name: 'Zhonghua Minguo (Repubblica di Cina — Governo Nazionalista di Chiang Kai-shek)',
    valid_from: '1928-10-08',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_China.svg',
    wikidata_item_id: 'Q13426199',
    license: 'Public Domain',
    historical_rationale: "Cielo blu con un sole bianco a dodici raggi nel cantone superiore su campo interamente rosso (Qingtian Bairi Manshidihong), bandiera ufficiale della Repubblica di Cina.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tw.html',
  },
  {
    entity_id: 'CCP_CHI',
    match_codes: ['CCP', 'CCP_CHI', 'CHINESE_SOVIET_REPUBLIC', 'YANAN'],
    common_name: 'Partito Comunista Cinese (Yan\'an)',
    historical_name: 'Regione Autonoma Shaan-Gan-Ning & 8ª Armata di Strada (PCC — Mao Zedong)',
    valid_from: '1931-11-07',
    valid_to: '1949-09-30',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Chinese_Soviet_Republic.svg',
    wikidata_item_id: 'Q736936',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con stella gialla a cinque punte nel cantone caricata della falce e martello incrociati, insegna dell'Armata Rossa Cinese e delle Basi Rosse di Yan'an fino alla fondazione della RPC nel 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-sov.html',
  },

  // ISLANDA
  {
    entity_id: 'ICE_KINGDOM',
    match_codes: ['ICE', 'IS', 'ICELAND', 'ICE_K', 'KINGDOM_OF_ICELAND'],
    common_name: 'Regno d\'Islanda',
    historical_name: 'Konungsríkið Ísland (Regno d\'Islanda in unione personale con la Corona danese)',
    valid_from: '1918-12-01',
    valid_to: '1944-06-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iceland_(1918–1944).svg',
    wikidata_item_id: 'Q1393',
    license: 'Public Domain',
    historical_rationale: "Croce scandinava rossa bordata di bianco su campo azzurro cielo (ultramarine sky-blue), con tonalità celeste più chiara rispetto alla bandiera repubblicana post-1944.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/is-hist.html',
  },
  {
    entity_id: 'ICE_REP',
    match_codes: ['ICE', 'IS', 'ICELAND', 'REPUBLIC_OF_ICELAND', 'LYDVELDID_ISLAND'],
    common_name: 'Repubblica d\'Islanda',
    historical_name: 'Lýðveldið Ísland (Repubblica d\'Islanda — Proclamazione di Þingvellir)',
    valid_from: '1944-06-17',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iceland.svg',
    wikidata_item_id: 'Q189',
    license: 'Public Domain',
    historical_rationale: "Croce scandinava rossa bordata di bianco su campo blu scuro oceanico, formalizzata il 17 giugno 1944 con la proclamazione della Repubblica e la rescissione del trattato con la Danimarca.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/is.html',
  },

  // TRIESTE (GOVERNO MILITARE ALLEATO / MORGAN LINE)
  {
    entity_id: 'AMG_TRIESTE',
    match_codes: ['AMG', 'AMG_VG', 'AMG_FTT', 'TRIESTE_ZONE_A', 'TLT', 'FTT', 'STO', 'TERRITORIO_LIBERO_DI_TRIESTE', 'FREE_TERRITORY_OF_TRIESTE'],
    common_name: 'Governo Militare Alleato (Zona A — Trieste)',
    historical_name: 'Allied Military Government Free Territory of Trieste (Zona A — AMG-FTT)',
    valid_from: '1945-06-09',
    valid_to: '1954-10-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Free_Territory_of_Trieste.svg',
    wikidata_item_id: 'Q378772',
    license: 'Public Domain',
    historical_rationale: "Alabarda bianca gigliata di San Sergio in campo rosso vermiglio, stemma civico millenario di Trieste elevato a bandiera ufficiale del Territorio Libero di Trieste sotto amministrazione alleata.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/it-ts-ft.html',
  },

  // DOMINION DEL PAKISTAN (1947–1956) & REPUBBLICA ISLAMICA DEL PAKISTAN (dal 23 marzo 1956)
  {
    entity_id: 'PAK',
    match_codes: ['PAK', 'PK', 'PAKISTAN', 'DOMINION_OF_PAKISTAN'],
    common_name: 'Pakistan',
    historical_name: 'Dominion del Pakistan (Dominion of Pakistan)',
    valid_from: '1947-08-14',
    valid_to: '1956-03-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Pakistan.svg',
    wikidata_item_id: 'Q843',
    license: 'Public Domain',
    historical_rationale: "Drappo verde scuro con crescente di luna e stella a cinque punte bianca, con una striscia bianca verticale all'asta a simboleggiare le minoranze religiose, disegnato da Amiruddin Kidwai e adottato dall'Assemblea Costituente dell'11 agosto 1947 con entrata in vigore il 14 agosto 1947.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pk.html',
  },
  {
    entity_id: 'PAK_1956',
    match_codes: ['PAK', 'PK', 'PAKISTAN', 'ISLAMIC_REPUBLIC_OF_PAKISTAN', 'PAK_1956'],
    common_name: 'Repubblica Islamica del Pakistan',
    historical_name: 'Repubblica Islamica del Pakistan (Costituzione del 23 Marzo 1956)',
    valid_from: '1956-03-23',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Pakistan.svg',
    wikidata_item_id: 'Q843',
    license: 'Public Domain',
    historical_rationale: "Con l'entrata in vigore della Costituzione del 23 marzo 1956 il Pakistan cessa di essere Dominion sotto la Corona britannica proclamandosi Repubblica Islamica sovrana nel Commonwealth e confermando ufficialmente la bandiera verde scuro e bianca con mezzaluna e stella.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pk.html',
  },

  // DOMINION DELL'INDIA (1947–1950)
  {
    entity_id: 'IND',
    match_codes: ['IND', 'IN', 'INDIA', 'DOMINION_OF_INDIA', 'INDIAN_UNION', 'UNIONE_INDIANA'],
    common_name: 'India',
    historical_name: 'Dominion dell\'India (Tiranga)',
    valid_from: '1947-07-22',
    valid_to: '1950-01-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_India.svg',
    wikidata_item_id: 'Q668',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale zafferano, bianco e verde con al centro la ruota della legge (Ashoka Chakra) a 24 raggi in blu marino, adottato dall'Assemblea Costituente il 22 luglio 1947 e divenuto la bandiera ufficiale del Dominion dell'India il 15 agosto 1947.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in.html',
  },

  // REPUBBLICA DELL'INDIA (26 gennaio 1950)
  {
    entity_id: 'IND_REP_1950',
    match_codes: ['IND', 'IN', 'INDIA', 'REPUBLIC_OF_INDIA', 'REPUBBLICA_DELL_INDIA', 'BHARAT'],
    common_name: 'Repubblica dell\'India',
    historical_name: 'Republic of India / Bhārat Gaṇarājya (Tiranga — Costituzione del 26 Gennaio 1950)',
    valid_from: '1950-01-26',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_India.svg',
    wikidata_item_id: 'Q668',
    license: 'Public Domain',
    historical_rationale: "Con l'entrata in vigore della Costituzione il 26 gennaio 1950, la Tiranga (zafferano intenso #FF9933, bianco e verde con Ashoka Chakra blu navy a 24 raggi) viene confermata quale bandiera nazionale della sovrana Repubblica dell'India (Presidente Rajendra Prasad).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in.html',
  },

  // STATO PRINCIPESCO DI HYDERABAD (1724-1948)
  {
    entity_id: 'HYD',
    match_codes: ['HYD', 'HYDERABAD', 'NIZAM'],
    common_name: 'Hyderabad',
    historical_name: 'Stato Principesco di Hyderabad (Asaf Jahi)',
    valid_from: '1724-01-01',
    valid_to: '1948-09-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Asafia_flag_of_Hyderabad_State.svg',
    wikidata_item_id: 'Q1248037',
    license: 'Public Domain',
    historical_rationale: "Insegna di stato Asafia dei Nizam di Hyderabad con campo giallo oro, bande verdi e bianche e scudo Asaf Jahi, in uso fino all'annessione militare indiana (Operazione Polo) nel settembre 1948.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in-hyd.html',
  },

  // STATO PRINCIPESCO DI JAMMU E KASHMIR (1846-1952)
  {
    entity_id: 'KAS',
    match_codes: ['KAS', 'KASHMIR', 'JAMMU_KASHMIR'],
    common_name: 'Jammu e Kashmir',
    historical_name: 'Stato Principesco di Jammu e Kashmir',
    valid_from: '1846-03-16',
    valid_to: '1952-11-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jammu_and_Kashmir_(1936-1953).svg',
    wikidata_item_id: 'Q118544',
    license: 'Public Domain',
    historical_rationale: "Bandiera di stato del Principato di Jammu e Kashmir (1936–1953) con drappo rosso cremisi, tre strisce verticali bianche all'asta e aratro bianco al centro sotto il Maharaja Hari Singh.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in-jk.html',
  },

  // PROTETTORATO DELLA SAAR (1947-1956)
  {
    entity_id: 'SAAR',
    match_codes: ['SAAR', 'SAARLAND', 'PROTECTORATE_OF_THE_SAAR'],
    common_name: 'Protettorato della Saar',
    historical_name: 'Protettorato della Saar (Saarland 1947–1956)',
    valid_from: '1947-06-06',
    valid_to: '1956-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saar_(1947–1956).svg',
    wikidata_item_id: 'Q83011',
    license: 'Public Domain',
    historical_rationale: "Croce scandinava bianca su drappo 2:3 con i due quarti all'asta in blu e i due quarti al battente in rosso, a simboleggiare i colori della Francia tutelare combinati con la croce tradizionale della Saar (adottata ufficialmente con la Costituzione del 15 dicembre 1947 ed entrata in uso de facto sin dalla separazione economica dell'estate 1947).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de-sa_hi.html',
  },

  // REGNO HASCEMITA DI TRANSGIORDANIA
  {
    entity_id: 'JOR',
    match_codes: ['JOR', 'TRANSJORDAN', 'JORDAN', 'HASHEMITE_KINGDOM_OF_TRANSJORDAN'],
    common_name: 'Transgiordania',
    historical_name: 'Regno Hascemita di Transgiordania',
    valid_from: '1928-04-16',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jordan.svg',
    wikidata_item_id: 'Q810',
    license: 'Public Domain',
    historical_rationale: "Bandiera a tre bande orizzontali nera, bianca e verde con triangolo rosso all'asta caricato di una stella bianca a sette punte a simboleggiare i sette versetti della prima sura del Corano.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jo.html',
  },
  // AFRICA & MEDIO ORIENTE (1936–1947)
  {
    entity_id: 'EGY',
    match_codes: ['EGY', 'EG', 'EGYPT', 'EGITTO'],
    common_name: "Egitto (Regno d'Egitto 1923–53 / Repubblica d'Egitto 1953–58)",
    historical_name: "Egitto — Bandiera Nazionale Ufficiale Verde con Mezzaluna e Tre Stelle (1923–1958)",
    valid_from: '1923-12-10',
    valid_to: '1958-02-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Egypt_(1922-1958).svg',
    wikidata_item_id: 'Q124943',
    license: 'Public Domain',
    historical_rationale: "Drappo verde con mezzaluna bianca e tre stelle bianche a cinque punte: bandiera nazionale ufficiale dell'Egitto dal 1923 fino alla formazione della Repubblica Araba Unita nel febbraio 1958 (mantenuta formalmente anche dopo la proclamazione della Repubblica il 18 giugno 1953 accanto alla Bandiera della Liberazione). Vietata la bandiera RAU a due stelle verdi prima del 1958.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg-1922.html',
  },
  // REPUBBLICA D'EGITTO — BANDIERA DELLA LIBERAZIONE / ALAM AL-TAHRIR (18 giugno 1953 – 21 febbraio 1958)
  {
    entity_id: 'EGY_LIB_1953',
    match_codes: ['EGY_LIB_1953', 'EGY_LIBERATION', 'ALAM_AL_TAHRIR'],
    common_name: "Repubblica d'Egitto — Bandiera della Liberazione (1953–1958)",
    historical_name: "Jumhūriyyat Miṣr — Bandiera della Liberazione (Alam al-Tahrir, Proclamazione della Repubblica 18 Giugno 1953)",
    valid_from: '1953-06-18',
    valid_to: '1958-02-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Egypt_(1952–1958).svg',
    wikidata_item_id: 'Q1434832',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Liberazione (Alam al-Tahrir): tricolore orizzontale rosso-bianco-nero caricato dell'Aquila d'oro di Saladino con scudo verde a mezzaluna e tre stelle bianche sul petto, insegna rivoluzionaria e governativa della Repubblica d'Egitto affiancata alla bandiera nazionale verde del 1922–1958 dopo la deposizione della monarchia il 18 giugno 1953 (prima della bandiera RAU del 1958).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg-1952.html',
  },
  {
    entity_id: 'SYR',
    match_codes: ['SYR', 'SY', 'SYRIA', 'SIRIA'],
    common_name: 'Repubblica Siriana',
    historical_name: 'Repubblica Siriana (Indipendenza)',
    valid_from: '1932-01-01',
    valid_to: '1958-02-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_(1930–1958,_1961–1963).svg',
    wikidata_item_id: 'Q858',
    license: 'Public Domain',
    historical_rationale: "Tricolore verde-bianco-nero della Prima Repubblica Siriana adottato dalla Costituzione del 1930 (issato nel 1932) con tre stelle rosse a cinque punte per Damasco, Aleppo e Deir ez-Zor (sostituito il 22 febbraio 1958 dalla bandiera della Repubblica Araba Unita).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy-1932.html',
  },
  {
    entity_id: 'SYR_1961',
    match_codes: ['SYR_1961', 'SYR', 'SY', 'SYRIA', 'SIRIA', 'SYRIAN_ARAB_REPUBLIC'],
    common_name: 'Repubblica Araba Siriana (1961–1963)',
    historical_name: 'Repubblica Araba Siriana — Ripristino Bandiera Indipendenza (28 Settembre 1961)',
    valid_from: '1961-09-28',
    valid_to: '1963-03-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_(1930–1958,_1961–1963).svg',
    wikidata_item_id: 'Q858',
    license: 'Public Domain',
    historical_rationale: "Con la secessione della Siria dalla RAU (28 settembre 1961), Damasco ripristina immediatamente lo storico tricolore verde-bianco-nero del 1932 con tre stelle rosse a cinque punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy-1932.html',
  },
  {
    entity_id: 'SYR_1963',
    match_codes: ['SYR', 'SY', 'SYRIA', 'SIRIA', 'SYR_1963'],
    common_name: 'Repubblica Araba Siriana (1963–1972)',
    historical_name: 'Al-Jumhūriyya al-ʿArabiyya as-Sūriyya — Bandiera Baathista a Tre Stelle Verdi (8 Marzo / Maggio 1963)',
    valid_from: '1963-03-08',
    valid_to: '1971-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_(1963–1972).svg',
    wikidata_item_id: 'Q165827',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso-bianco-nero con tre stelle verdi a cinque punte al centro (2:3), adottato dopo la Rivoluzione Baathista dell'8 marzo 1963 in vista dell'unione tripartita con Egitto e Iraq, in sostituzione della bandiera verde-bianco-nera a tre stelle rosse.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy_1963.html',
  },
  {
    entity_id: 'LEB',
    match_codes: ['LEB', 'LBN', 'LB', 'LEBANON', 'LIBANO'],
    common_name: 'Repubblica Libanese',
    historical_name: 'Repubblica Libanese (1943)',
    valid_from: '1943-12-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lebanon.svg',
    wikidata_item_id: 'Q822',
    license: 'Public Domain',
    historical_rationale: "Adottata dal Parlamento libanese nel dicembre 1943 dopo la crisi dell'indipendenza: due fasce rosse orizzontali con fascia bianca centrale doppia (1:2:1) caricata del Cedro verde del Libano.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lb.html',
  },
  {
    entity_id: 'IRQ',
    match_codes: ['IRQ', 'IQ', 'IRAQ', 'IRAK'],
    common_name: "Iraq (Regno 1924–Lug 1958 · Repubblica Provvisoria pre-Lug 1959)",
    historical_name: "Regno dell'Iraq (1924–14 Lug 1958) -> Repubblica d'Iraq (Insegna orizzontale provvisoria pre-14 Lug 1959)",
    valid_from: '1924-03-22',
    valid_to: '1959-07-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iraq_(1924–1959).svg',
    wikidata_item_id: 'Q149805',
    license: 'Public Domain',
    historical_rationale: "Tricolore panarabo orizzontale nero-bianco-verde con trapezio rosso all'asta vigente nel Regno dell'Iraq fino alla Rivoluzione del 14 luglio 1958 e rimasto provvisoriamente in uso (con abolizione delle due stelle monarchiche) fino all'adozione della nuova bandiera repubblicana verticale di Qasim con stella a otto punte il 14 luglio 1959.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/iq_1924.html',
  },
  {
    entity_id: 'IRN',
    match_codes: ['IRN', 'IR', 'IRAN', 'PERSIA', 'PER_IR'],
    common_name: "Stato Imperiale dell'Iran",
    historical_name: "Keshvar-e Shāhanshāhi-ye Irān (Dinastia Pahlavi · 1933–1964)",
    valid_from: '1933-01-01',
    valid_to: '1964-08-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'State_flag_of_Iran_(1933–1964).svg',
    wikidata_item_id: 'Q207991',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato dell'Iran Pahlavi (1933–1964): tricolore verde-bianco-rosso allungato (proporzioni 1:3) con emblema centrale dorato del Leone e del Sole (Shir-o-Khorshid) con scimitarra.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir-1925.html',
  },
  {
    entity_id: 'IRN_1964',
    match_codes: ['IRN', 'IR', 'IRAN', 'PERSIA', 'PER_IR', 'IRN_1964'],
    common_name: "Stato Imperiale dell'Iran (1964–1979)",
    historical_name: "Keshvar-e Shāhanshāhi-ye Irān (Standardizzazione Pahlavi 4:7, 1964–1979)",
    valid_from: '1964-08-02',
    valid_to: '1979-02-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'State_flag_of_Iran_(1964–1980).svg',
    wikidata_item_id: 'Q207991',
    license: 'Public Domain',
    historical_rationale: "Standardizzazione del 1964 della bandiera di Stato dell'Iran Imperiale sotto lo Scià Mohammad Reza Pahlavi: adozione delle nuove proporzioni 4:7 (rispetto al precedente 1:3) e disegno codificato del Leone e del Sole dorato (Shir-o-Khorshid) con scimitarra e corona Pahlavi al centro della banda bianca fino alla Rivoluzione del 1979.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir_imp.html',
  },
  {
    entity_id: 'SAU_1934',
    match_codes: ['SAU', 'SA', 'SAUDI_ARABIA', 'ARABIA_SAUDITA', 'SAU_1934'],
    common_name: 'Arabia Saudita (1934–1938)',
    historical_name: "Regno dell'Arabia Saudita (Abdulaziz Al Saud — Variante 1934–1938)",
    valid_from: '1934-01-01',
    valid_to: '1938-03-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saudi_Arabia_(1934–1938).svg',
    wikidata_item_id: 'Q851',
    license: 'Public Domain',
    historical_rationale: "Versione del vessillo reale saudita adottata nel 1934 dopo l'unificazione del Regno dell'Arabia Saudita, con banda bianca all'asta più stretta e proporzioni storiche precedenti alla codificazione del 15 marzo 1938.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa1934.html',
  },
  {
    entity_id: 'SAU',
    match_codes: ['SAU', 'SA', 'SAUDI_ARABIA', 'ARABIA_SAUDITA'],
    common_name: 'Arabia Saudita',
    historical_name: "Regno dell'Arabia Saudita (Abdulaziz Al Saud)",
    valid_from: '1938-03-15',
    valid_to: '1973-03-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saudi_Arabia_(1938–1973).svg',
    wikidata_item_id: 'Q851',
    license: 'Public Domain',
    historical_rationale: "Drappo verde con la Shahada bianca in calligrafia Thuluth e la spada ricurva sottostante nella versione codificata nel 1938 e in uso fino al 1973.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa1938.html',
  },
  {
    entity_id: 'SAU_1973',
    match_codes: ['SAU', 'SA', 'SAUDI_ARABIA', 'ARABIA_SAUDITA', 'SAU_1973'],
    common_name: 'Arabia Saudita (dal 15 Mar 1973)',
    historical_name: "Regno dell'Arabia Saudita — Standardizzazione 1973 (Shahada Thuluth senza banda bianca)",
    valid_from: '1973-03-15',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saudi_Arabia.svg',
    wikidata_item_id: 'Q132831',
    license: 'Public Domain',
    historical_rationale: "Decreto reale saudita del 15 marzo 1973 (10 Safar 1393 H) sotto Re Faysal: abolisce la banda verticale bianca all'asta della versione 1938–1973 e codifica proporzioni 2:3, campo verde uniforme, Shahada in calligrafia Thuluth bianca centrata e spada dritta orizzontale con impugnatura rivolta al battente.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa.html',
  },
  {
    entity_id: 'YEM',
    match_codes: ['YEM', 'YE', 'YEMEN', 'KINGDOM_OF_YEMEN'],
    common_name: 'Regno Mutawakkilita dello Yemen',
    historical_name: 'Al-Mamlakah al-Mutawakkiliyyah al-Yamaniyyah (1927–1962 · Sacca Realista 1962–1970)',
    valid_from: '1927-01-01',
    valid_to: '1970-12-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Mutawakkilite_Kingdom_of_Yemen.svg',
    wikidata_item_id: 'Q193065',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale del Regno Mutawakkilita dello Yemen (Imam Yahya e Ahmad dal 1927 al 26 settembre 1962); dopo il golpe repubblicano di Sana'a (YAR), resta l'insegna delle forze realiste dell'Imam al-Badr negli altipiani settentrionali per l'intera Guerra Civile Yemenita fino alla riconciliazione del 1970.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-king.html',
  },
  {
    entity_id: 'ETH',
    match_codes: ['ETH', 'ET', 'ETHIOPIA', 'ABYSSINIA', 'ETIOPIA'],
    common_name: "Impero d'Etiopia",
    historical_name: "Impero d'Etiopia (Negus Hailé Selassié I)",
    valid_from: '1897-10-06',
    valid_to: '1974-09-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ethiopia_(1897–1974).svg',
    wikidata_item_id: 'Q207521',
    license: 'Public Domain',
    historical_rationale: "Tricolore imperiale etiopico verde-giallo-rosso caricato del Leone di Giuda coronato con stendardo crociato, restaurato con il ritorno di Hailé Selassié I (1941) e pienamente confermato al 1947.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/et-imp.html',
  },
  {
    entity_id: 'AUSSA_1734',
    match_codes: ['AUSSA', 'AUSSA_1734', 'AWSA', 'SULTANATO_DELL_AUSSA', 'SULTANATE_OF_AUSSA'],
    common_name: "Sultanato dell'Aussa",
    historical_name: "Sultanate of Aussa / Awsa (Dinastia Mudaito — Tributario d'Etiopia)",
    valid_from: '1734-01-01',
    valid_to: '1936-04-01',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Red_flag.svg',
    wikidata_item_id: 'Q791787',
    license: 'Public Domain',
    historical_rationale: "Tradizionale drappo rosso piano registrato per il Sultanato dell'Aussa su Wikidata (Q791787 · P41) fino all'occupazione italiana di Sardò e Asaita (1° aprile 1936); la voce Wikipedia e FOTW non attestano stemmi o mezzelune codificate.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/et-afar.html',
  },
  {
    entity_id: 'LBR',
    match_codes: ['LBR', 'LR', 'LIBERIA'],
    common_name: 'Repubblica di Liberia',
    historical_name: 'Republic of Liberia',
    valid_from: '1847-08-24',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Liberia.svg',
    wikidata_item_id: 'Q1014',
    license: 'Public Domain',
    historical_rationale: "Bandiera nazionale della Repubblica di Liberia (11 strisce orizzontali bianco-rosse e cantone blu con stella bianca a cinque punte), ininterrottamente ufficiale dal 1847.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lr.html',
  },
  {
    entity_id: 'SAF',
    match_codes: ['SAF', 'ZA', 'ZAF', 'SOUTH_AFRICA', 'SUDAFRICA'],
    common_name: 'Unione Sudafricana',
    historical_name: 'Union of South Africa / Unie van Suid-Afrika',
    valid_from: '1928-05-31',
    valid_to: '1994-04-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Africa_(1928–1994,_dark_colors).svg',
    wikidata_item_id: 'Q193619',
    license: 'Public Domain',
    historical_rationale: "Prinsenvlag arancio-bianco-blu dell'Unione Sudafricana recante al centro le tre bandiere miniaturizzate dell'Union Jack, dello Stato Libero d'Orange e del Transvaal (ufficiale dal 1928 al 1994).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/za1928.html',
  },
  {
    entity_id: 'TANGER_PRE_1923_DIPLO',
    match_codes: ['TANGER', 'TANGIER', 'TANGERI', 'INT_TANGER'],
    common_name: 'Tangeri — Regime Diplomatico Internazionale (1912–1923)',
    historical_name: 'Tanger — Regime Diplomatico pre-Statuto Internazionale (30 Mar 1912 – 17 Dic 1923)',
    valid_from: '1912-03-30',
    valid_to: '1923-12-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tangier_International_Zone.svg',
    wikidata_item_id: 'Q1138534',
    license: 'Public Domain',
    historical_rationale: "Prima dello Statuto di Tangeri del 18 dicembre 1923, la città godeva già di uno statuto diplomatico internazionalizzato (Trattato di Fez del 1912 / Conferenza di Algeciras del 1906) sottratto sia al protettorato francese sia a quello spagnolo.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma-tng.html',
  },
  {
    entity_id: 'TANGER_INT_PREWAR',
    match_codes: ['TANGER', 'TANGIER', 'TANGERI', 'INT_TANGER'],
    common_name: 'Zona Internazionale di Tangeri',
    historical_name: 'Zone Internationale de Tanger (Statuto del 1923)',
    valid_from: '1923-12-18',
    valid_to: '1940-06-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tangier_International_Zone.svg',
    wikidata_item_id: 'Q1138534',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Zona Internazionale di Tangeri (campo rosso con stella verde a cinque punte e stemma civico di Tingis), sostituita dall'occupazione militare spagnola nel giugno 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma-tng.html',
  },
  {
    entity_id: 'TANGER_SPA_OCC',
    match_codes: ['TANGER', 'TANGIER', 'TANGERI', 'INT_TANGER'],
    common_name: 'Tangeri (Occupazione Spagnola)',
    historical_name: 'Tánger — Zona Ocupada por España',
    valid_from: '1940-06-14',
    valid_to: '1945-10-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Spain_(1938–1945).svg',
    wikidata_item_id: 'Q1138534',
    license: 'Public Domain',
    historical_rationale: "Dal 14 giugno 1940 all'11 ottobre 1945 la Zona Internazionale di Tangeri è occupata militarmente dalle truppe dell'Estado Español sotto il governo franchista.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma-tng.html',
  },
  {
    entity_id: 'TANGER_INT_RESTORED',
    match_codes: ['TANGER', 'TANGIER', 'TANGERI', 'INT_TANGER'],
    common_name: 'Zona Internazionale di Tangeri',
    historical_name: 'Zone Internationale de Tanger (Statuto Restaurato)',
    valid_from: '1945-10-11',
    valid_to: '1956-10-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tangier_International_Zone.svg',
    wikidata_item_id: 'Q1138534',
    license: 'Public Domain',
    historical_rationale: "Con l'evacuazione spagnola dell'11 ottobre 1945 e l'Accordo di Parigi, è ripristinata l'amministrazione internazionale e l'insegna della Zona Internazionale di Tangeri fino all'unificazione marocchina del 1956.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma-tng.html',
  },

  // THAILANDIA / SIAM
  {
    entity_id: 'SIA_TRAIRANGA',
    match_codes: ['SIA', 'TH', 'THA', 'SIAM', 'THAILAND', 'THAILANDIA'],
    common_name: 'Thailandia / Siam',
    historical_name: 'Ratcha-anachak Thai (Regno di Thailandia)',
    valid_from: '1917-09-28',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Thailand.svg',
    wikidata_item_id: 'Q134885',
    license: 'Public Domain',
    historical_rationale: "Trairanga (Thong Trairong a cinque bande orizzontali rosso-bianco-blu-bianco-rosso), bandiera nazionale e di stato adottata dal Regno del Siam con decreto reale del 28 settembre 1917 e mantenuta senza interruzioni nel periodo bellico e postbellico.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/th.html',
  },

  // PORTOGALLO MONARCHICO (1830 – 4 Ottobre 1910 · Re Manuel II)
  {
    entity_id: 'POR_1830',
    match_codes: ['POR', 'PRT', 'PT', 'PORTUGAL', 'PORTOGALLO', 'POR_1830'],
    common_name: 'Regno del Portogallo (Monarchia Costituzionale)',
    historical_name: 'Reino de Portugal (Monarquia Constitucional · Bandeira Azul e Branca 1830–1910)',
    valid_from: '1830-10-18',
    valid_to: '1910-10-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Portugal_(1830–1910).svg',
    wikidata_item_id: 'Q1650794',
    license: 'Public Domain',
    historical_rationale: "Bicolore verticale blu e bianco caricato al centro dello scudo reale portoghese sormontato dalla corona: bandiera nazionale e di stato del Regno del Portogallo e delle sue colonie ultramarine fino alla Rivoluzione Repubblicana del 5 ottobre 1910.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pt_1830.html',
  },

  // IMPERO DI COREA — DAEHAN JEGUK (12 Ottobre 1897 – 29 Agosto 1910 · Taegeukgi Imperiale)
  {
    entity_id: 'KOR_1897',
    match_codes: ['KOR_EMP', 'KOR_1897', 'KOREAN_EMPIRE', 'DAEHAN_JEGUK'],
    common_name: 'Impero di Corea (Daehan Jeguk)',
    historical_name: 'Daehan Jeguk (Impero di Corea — Protettorato Giapponese 1905–1910)',
    valid_from: '1897-10-12',
    valid_to: '1910-08-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Korea_(1899).svg',
    wikidata_item_id: 'Q28233',
    license: 'Public Domain',
    historical_rationale: "Taegeukgi autentico dell'Impero di Corea (Daehan Jeguk, versione ufficiale 1899 da U.S. Navy Flags of Maritime Nations / infobox Wikipedia Korean Empire), in uso sotto gli Imperatori Gojong e Sunjong fino all'annessione giapponese del 29 agosto 1910.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kr-hist.html',
  },

  // RESIDENZA GENERALE GIAPPONESE DI COREA (TŌKANFU · 17 Nov 1905 – 29 Ago 1910)
  {
    entity_id: 'JAP_RES_KOR',
    match_codes: ['JAP_RES_KOR', 'RESIDENT_GENERAL_KOREA', 'TOKANFU'],
    common_name: 'Residenza Generale Giapponese di Corea (Tōkanfu)',
    historical_name: 'Kankoku Tōkanfu (Protettorato Giapponese sull’Impero di Corea · 1905–1910)',
    valid_from: '1905-11-17',
    valid_to: '1910-08-29',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Japanese_Resident_General_of_Korea_(1905–1910).svg',
    wikidata_item_id: 'Q702762',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale del Residente Generale Giapponese di Corea (drappo blu con Hinomaru nel cantone), adottata col Trattato di Eulsa (1905) e issata a Hanseong/Seoul fino all'annessione formale del 29 agosto 1910.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jp_kor.html',
  },

  // PORTOGALLO (e Timor Portoghese / Macao / colonie lusitane)
  {
    entity_id: 'POR_REPUBLIC',
    match_codes: ['POR', 'PRT', 'PT', 'PORTUGAL', 'PORTOGALLO'],
    common_name: 'Portogallo',
    historical_name: 'República Portuguesa (Império Colonial Português)',
    valid_from: '1910-10-05',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Portugal.svg',
    wikidata_item_id: 'Q128812',
    license: 'Public Domain',
    historical_rationale: "Bicolore verde e rosso caricato dello scudo delle cinque quinas e della sfera armillare: adottato provvisoriamente dopo la Rivoluzione del 5 ottobre 1910 (issato il 1° dicembre 1910 dal Governo Provvisorio di Teófilo Braga), codificato ufficialmente il 30 giugno 1911 e utilizzato nella metropoli e nei possedimenti ultramarini (Timor Português, Macao, Angola, Mozambico).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pt.html',
  },

  // AUSTRALIA (Blue Ensign 1903–1908 a 6 punte & 1908–1954 a 7 punte)
  {
    entity_id: 'AST_1903',
    match_codes: ['AST_1903', 'AST', 'AU', 'AUSTRALIA'],
    common_name: 'Australia (1903–1908 · Stella a 6 Punte)',
    historical_name: 'Commonwealth of Australia (1903–1908 Blue Ensign · 6-Point Commonwealth Star)',
    valid_from: '1903-02-20',
    valid_to: '1908-12-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Australia_(1903–1908).svg',
    wikidata_item_id: 'Q81676',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign australiana approvata nel 1903 con la Stella del Commonwealth a sei punte (rappresentante i sei stati federati); la settima punta venne aggiunta solo l'8 dicembre 1908.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/au_hist.html',
  },
  {
    entity_id: 'AST_COMMONWEALTH',
    match_codes: ['AST', 'AU', 'AUSTRALIA'],
    common_name: 'Australia',
    historical_name: 'Commonwealth of Australia',
    valid_from: '1908-12-08',
    valid_to: '1954-04-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Australia.svg',
    wikidata_item_id: 'Q81676',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign del Commonwealth d'Australia con Union Jack nel cantone, Stella del Commonwealth a sette punte e Croce del Sud, emblema ufficiale nel Pacifico sud-occidentale e sui territori amministrati (Papua, Nuova Guinea, Nauru) prima dell'entrata in vigore del Flags Act 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/au.html',
  },
  {
    entity_id: 'AST_FLAGS_ACT_1954',
    match_codes: ['AST', 'AU', 'AUSTRALIA', 'COMMONWEALTH_OF_AUSTRALIA'],
    common_name: 'Australia (Flags Act 1953)',
    historical_name: 'Commonwealth of Australia (Australian Blue Ensign — Flags Act 1953, in vigore dal 14 Aprile 1954)',
    valid_from: '1954-04-14',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Australia.svg',
    wikidata_item_id: 'Q81676',
    license: 'Public Domain',
    historical_rationale: "Con la proclamazione reale del Flags Act 1953 (Royal Assent 12 febbraio 1954, entrato in vigore il 14 aprile 1954), la Australian Blue Ensign su campo blu scuro (#00008B) diviene per legge federale l'unica bandiera nazionale ufficiale dell'Australia su terraferma, sostituendo definitivamente l'uso civile della Red Ensign.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/au.html',
  },

  // GUERRA CIVILE GRECA — ELAS (1942-1945) & DSE (1946-1949)
  {
    entity_id: 'ELAS_1944',
    match_codes: ['ELAS', 'EAM', 'EAM_ELAS', 'DSE', 'PEEA'],
    common_name: 'EAM-ELAS (Grecia)',
    historical_name: 'Esercito Popolare di Liberazione Greco (ELAS — Dekemvriana)',
    valid_from: '1942-02-16',
    valid_to: '1945-02-12',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'ELAS_flag.svg',
    wikidata_item_id: 'Q712257',
    license: 'Public Domain',
    historical_rationale: "Vessillo storico dell'Esercito Popolare di Liberazione Greco (ELAS): croce bianca ellenica in campo blu caricata al centro dalle iniziali 'ΕΛΑΣ', in uso dalla fondazione resistenziale fino allo scioglimento con l'Accordo di Varkiza del 12 febbraio 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr%7Delas.html',
  },
  {
    entity_id: 'DSE_1946',
    match_codes: ['DSE', 'DIMOKRATIKOS_STRATOS'],
    common_name: 'Esercito Democratico di Grecia (DSE)',
    historical_name: 'Dimokratikos Stratos Elladas (DSE — "Grecia Libera" / Grammos–Vitsi)',
    valid_from: '1946-10-28',
    valid_to: '1949-10-16',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Democratic_Army_of_Greece.svg',
    wikidata_item_id: 'Q1185950',
    license: 'Public Domain',
    historical_rationale: "Insegna ufficiale dell'Esercito Democratico di Grecia (DSE) istituito il 28 ottobre 1946 dal KKE sotto comando di Markos Vafiadis: croce ellenica bianca su sfondo azzurro caricata al centro dallo stemma Δ (Dimokratia) con triangolo/stella rossa.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr-civil.html',
  },

  // SECONDA REPUBBLICA DEL TURKESTAN ORIENTALE (1944-1949)
  {
    entity_id: 'SECOND_ETR',
    match_codes: ['ETR', 'SECOND_ETR', 'EAST_TURKESTAN', 'EAST_TURKISTAN', 'THREE_DISTRICTS', 'TURKESTAN_ORIENTALE'],
    common_name: 'Seconda Repubblica del Turkestan Orientale',
    historical_name: 'Shärqiy Türkistan Jumhuriyiti (Tre Distretti: Ili, Tarbagatay, Altay)',
    valid_from: '1944-11-12',
    valid_to: '1949-12-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Second_East_Turkestan_Republic.svg',
    wikidata_item_id: 'Q1049172',
    license: 'Public Domain',
    historical_rationale: "Vessillo ufficiale della Seconda Repubblica del Turkestan Orientale proclamata il 12 novembre 1944 a Ghulja (Yining) nella Rivoluzione dei Tre Distretti (Ili, Tarbagatay e Altay): mezzaluna e stella a cinque punte bianche in campo verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-etr2.html',
  },

  // ROMANIA — REGNO DI ROMANIA (fino al 29 dicembre 1947) & REPUBBLICA POPOLARE ROMENA (dal 30 dicembre 1947)
  {
    entity_id: 'ROM_KINGDOM',
    match_codes: ['ROM', 'RO', 'ROU', 'ROMANIA', 'KINGDOM_OF_ROMANIA', 'REGNO_DI_ROMANIA'],
    common_name: 'Regno di Romania',
    historical_name: 'Regatul României (Monarchia Hohenzollern-Sigmaringen)',
    valid_from: '1881-03-26',
    valid_to: '1947-12-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Romania.svg',
    wikidata_item_id: 'Q203493',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale blu, giallo e rosso del Regno di Romania (con stemma reale Hohenzollern-Sigmaringen sull'insegna di Stato), in vigore fino all'abdicazione forzata di Re Michele I il 30 dicembre 1947.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ro-king.html',
  },
  {
    entity_id: 'ROM_RPR_1947',
    match_codes: ['ROM', 'RO', 'ROU', 'ROMANIA', 'RPR', 'REPUBLICA_POPULARA_ROMANA'],
    common_name: 'Repubblica Popolare Romena',
    historical_name: 'Republica Populară Română (RPR — Proclamazione del 30 Dicembre 1947)',
    valid_from: '1947-12-30',
    valid_to: '1948-04-12',
    flag_status: 'official',
    flag_category: 'transitional',
    file_name: 'Flag_of_Romania.svg',
    wikidata_item_id: 'Q842794',
    license: 'Public Domain',
    historical_rationale: "Con l'abdicazione forzata di Re Michele I e la proclamazione della Repubblica Popolare Romena (Legge n. 363 del 30 dicembre 1947), il tricolore verticale blu-giallo-rosso viene mantenuto rimuovendo immediatamente lo stemma reale monarchico fino all'adozione della Costituzione del 13 aprile 1948.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ro-rpr.html',
  },
  {
    entity_id: 'ROM_RPR_1948',
    match_codes: ['ROM', 'RO', 'ROU', 'ROMANIA', 'RPR', 'REPUBLICA_POPULARA_ROMANA'],
    common_name: 'Repubblica Popolare Romena (Costituzione 13 Aprile 1948)',
    historical_name: 'Republica Populară Română (RPR — Costituzione del 13 Aprile 1948)',
    valid_from: '1948-04-13',
    valid_to: '1952-09-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Romania_(1948–1952).svg',
    wikidata_item_id: 'Q842794',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Repubblica Popolare Romena sancita dalla Costituzione del 13 aprile 1948: tricolore verticale blu, giallo e rosso caricato al centro del nuovo emblema socialista RPR (montagne boschive, torre petrolifera, sole nascente e corona di spighe di grano con nastro 'RPR', privo della stella rossa aggiunta nel 1952).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ro-rpr.html',
  },
  {
    entity_id: 'ROM_RPR_1952',
    match_codes: ['ROM', 'RO', 'ROU', 'ROMANIA', 'RPR', 'REPUBLICA_POPULARA_ROMANA', 'ROM_1952'],
    common_name: 'Repubblica Popolare Rumena (Costituzione 24 Settembre 1952)',
    historical_name: 'Republica Populară Română (RPR — Costituzione del 24 Settembre 1952, Stemma con Stella Rossa)',
    valid_from: '1952-09-24',
    valid_to: '1965-08-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Romania_(1952–1965).svg',
    wikidata_item_id: 'Q842794',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica Popolare Rumena aggiornata con la Costituzione socialista del 24 settembre 1952: tricolore verticale blu (#002B7F), giallo (#FCD116) e rosso (#CE1126) con lo stemma socialista del 1948 al centro sormontato dall'aggiunta di una stella rossa a cinque punte bordata d'oro tra le punte delle spighe di grano (proporzioni 2:3).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ro-rpr.html',
  },
  {
    entity_id: 'ROM_RSR_1965',
    match_codes: ['ROM', 'RO', 'ROU', 'ROMANIA', 'RSR', 'REPUBLICA_SOCIALISTA_ROMANIA', 'ROM_1965'],
    common_name: 'Repubblica Socialista di Romania (Costituzione 21 Agosto 1965)',
    historical_name: 'Republica Socialistă România (RSR — Stemma del 1965–1989)',
    valid_from: '1965-08-21',
    valid_to: '1989-12-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Romania_(1965–1989).svg',
    wikidata_item_id: 'Q842794',
    license: 'Public Domain',
    historical_rationale: "Con la Costituzione del 21 agosto 1965 (inizio dell'era Ceaușescu), lo Stato muta denominazione da Repubblica Popolare a Repubblica Socialista di Romania: il nastro tricolore alla base dello stemma viene aggiornato con la scritta 'REPUBLICA SOCIALISTĂ ROMÂNIA', restando in vigore fino alla Rivoluzione del dicembre 1989.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ro-rsr.html',
  },

  // BULGARIA — ZARATO E REPUBBLICA POPOLARE DI BULGARIA (Costituzione Dimitrov del 4 dicembre 1947)
  {
    entity_id: 'BUL_KINGDOM',
    match_codes: ['BUL', 'BG', 'BGR', 'BULGARIA', 'KINGDOM_OF_BULGARIA'],
    common_name: 'Regno di Bulgaria',
    historical_name: 'Tsarstvo Bălgariya (Zarato di Bulgaria)',
    valid_from: '1879-04-16',
    valid_to: '1946-09-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bulgaria.svg',
    wikidata_item_id: 'Q147909',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale bianco, verde e rosso adottato dalla Costituzione di Tărnovo del 1879 per il Principato e poi Regno di Bulgaria.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bg-king.html',
  },
  {
    entity_id: 'BUL_PR_1946',
    match_codes: ['BUL', 'BG', 'BGR', 'BULGARIA', 'NRB'],
    common_name: 'Repubblica Popolare di Bulgaria',
    historical_name: 'Narodna Republika Bălgariya (Proclamazione del 15 Settembre 1946)',
    valid_from: '1946-09-15',
    valid_to: '1947-12-03',
    flag_status: 'official',
    flag_category: 'transitional',
    file_name: 'Flag_of_Bulgaria_(1946–1948).svg',
    wikidata_item_id: 'Q121932',
    license: 'Public Domain',
    historical_rationale: "Tricolore bianco-verde-rosso della Repubblica Popolare di Bulgaria proclamata il 15 settembre 1946 dopo il referendum antimonarchico, in attesa della nuova Costituzione repubblicana.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bg-1947.html',
  },
  {
    entity_id: 'BUL_NRB_1947',
    match_codes: ['BUL', 'BG', 'BGR', 'BULGARIA', 'NRB', 'NARODNA_REPUBLIKA_BALGARIYA'],
    common_name: 'Repubblica Popolare di Bulgaria (Costituzione Dimitrov)',
    historical_name: 'Narodna Republika Bălgariya (Costituzione Dimitrov del 4 Dicembre 1947)',
    valid_from: '1947-12-04',
    valid_to: '1967-05-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bulgaria_(1946–1948).svg',
    wikidata_item_id: 'Q121932',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica Popolare di Bulgaria ai sensi della Costituzione Dimitrov entrata in vigore il 4 dicembre 1947: tricolore bianco-verde-rosso con il nuovo emblema del leone rampante circondato da spighe di grano, ruota dentata e stella rossa con la data '9 IX 1944' nel cantone superiore sinistro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bg-1947.html',
  },
  {
    entity_id: 'BUL_NRB_1967',
    match_codes: ['BUL', 'BG', 'BGR', 'BULGARIA', 'NRB', 'NARODNA_REPUBLIKA_BALGARIYA', 'BUL_1967'],
    common_name: 'Repubblica Popolare di Bulgaria (Stemma 1967–1971)',
    historical_name: 'Narodna Republika Bălgariya (Revisione Araldica del 1967–1971)',
    valid_from: '1967-05-19',
    valid_to: '1971-05-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bulgaria_(1967–1971).svg',
    wikidata_item_id: 'Q121932',
    license: 'Public Domain',
    historical_rationale: "Revisione del 1967 dello stemma della Repubblica Popolare di Bulgaria nel cantone superiore della banda bianca (spighe di grano chiare/argentate al posto delle precedenti dorate e contorni araldici aggiornati sul nastro '9 IX 1944'), in vigore fino alla Costituzione Živkov del maggio 1971.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bg-1967.html',
  },
  {
    entity_id: 'BUL_NRB_1971',
    match_codes: ['BUL', 'BG', 'BGR', 'BULGARIA', 'NRB', 'NARODNA_REPUBLIKA_BALGARIYA', 'BUL_1971'],
    common_name: 'Repubblica Popolare di Bulgaria (Costituzione 1971)',
    historical_name: 'Narodna Republika Bălgariya (Costituzione Živkov del 18 Maggio 1971)',
    valid_from: '1971-05-18',
    valid_to: '1990-11-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bulgaria_(1971–1990).svg',
    wikidata_item_id: 'Q121932',
    license: 'Public Domain',
    historical_rationale: "Con la Costituzione della Repubblica Popolare di Bulgaria adottata dal referendum del 16 maggio ed entrata in vigore il 18 maggio 1971, il nuovo stemma statale nel cantone superiore sinistro introduce lo scudo azzurro chiaro con il nastro tricolore e la scritta commemorativa '681–1944' (1300º anniversario dello Stato bulgaro e rivoluzione del 1944).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bg-1971.html',
  },

  // UNIONE DELLA BIRMANIA (4 gennaio 1948)
  {
    entity_id: 'BUR_1948',
    match_codes: ['BUR', 'MM', 'MMR', 'BURMA', 'BIRMANIA', 'MYANMAR', 'UNION_OF_BURMA', 'UNIONE_DELLA_BIRMANIA'],
    common_name: 'Unione della Birmania',
    historical_name: 'Pyidaungzu Myanma Naingngandaw (Union of Burma — Indipendenza del 4 Gennaio 1948)',
    valid_from: '1948-01-04',
    valid_to: '1974-01-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burma_(1948–1974).svg',
    wikidata_item_id: 'Q836',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'Unione della Birmania issata a Rangoon il 4 gennaio 1948: campo rosso con cantone blu scuro caricato di una grande stella bianca a cinque punte circondata da cinque stelle bianche più piccole (simbolo dell'unione tra Bamar, Shan, Kachin, Chin, Karen e Kayah).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mm-1948.html',
  },

  // DOMINION DI CEYLON (4 febbraio 1948 – 1951)
  {
    entity_id: 'CEY_1948',
    match_codes: ['CEY', 'LK', 'LKA', 'CEYLON', 'DOMINION_OF_CEYLON', 'DOMINION_DI_CEYLON', 'SRI_LANKA'],
    common_name: 'Dominion di Ceylon',
    historical_name: 'Dominion of Ceylon (Bandiera del Leone — 4 Febbraio 1948 – 1951)',
    valid_from: '1948-02-04',
    valid_to: '1951-03-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ceylon_(1948–1951).svg',
    wikidata_item_id: 'Q1456619',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera del Dominion di Ceylon indipendente (1948–1951): stendardo reale dell'ultimo re di Kandy (Sri Vikrama Rajasinha) con il Leone passante dorato che brandisce la spada kastane su campo cremisi e quattro foglie dorate di Bo agli angoli, privo delle due bande verticali verde e arancione aggiunte solo nel marzo 1951.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lk-hist.html',
  },

  // DOMINION DI CEYLON (2 marzo 1951 – 21 maggio 1972: bande verde e zafferano per le minoranze)
  {
    entity_id: 'CEY_1951',
    match_codes: ['CEY', 'LK', 'LKA', 'CEYLON', 'DOMINION_OF_CEYLON', 'DOMINION_DI_CEYLON', 'SRI_LANKA'],
    common_name: 'Dominion di Ceylon',
    historical_name: 'Dominion of Ceylon (Bandiera del Leone con Bande delle Minoranze — 2 Marzo 1951 – 1972)',
    valid_from: '1951-03-02',
    valid_to: '1972-05-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ceylon_(1951–1972).svg',
    wikidata_item_id: 'Q1456619',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Dominion di Ceylon adottata il 2 marzo 1951 (proporzioni 1:2): aggiunge al riquadro amaranto con il Leone dorato e le quattro foglie di Bo due bande verticali sul lato dell'asta racchiuse dal medesimo bordo giallo oro — verde (#00534E) per la comunità musulmana e zafferano/arancione (#EB7400) per la comunità tamil.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lk-hist.html',
  },

  // STATO DI ISRAELE (14 maggio 1948)
  {
    entity_id: 'ISR_1948',
    match_codes: ['ISR', 'IL', 'ISRAEL', 'ISRAELE', 'STATE_OF_ISRAEL', 'STATO_DI_ISRAELE', 'MEDINAT_YISRAEL'],
    common_name: 'Stato di Israele',
    historical_name: 'Medinat Yisrael (Proclamazione d\'Indipendenza del 14 Maggio 1948)',
    valid_from: '1948-05-14',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Israel.svg',
    wikidata_item_id: 'Q801',
    license: 'Public Domain',
    historical_rationale: "Bandiera dello Stato di Israele proclamato da David Ben-Gurion a Tel Aviv il 14 maggio 1948 (5 Iyar 5708): campo bianco con due fasce orizzontali blu Tekhelet (ispirate al tallit) e lo Scudo di Davide (Magen David) blu al centro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/il.html',
  },

  // STATO DI PASUNDAN / NEGARA PASUNDAN (24 aprile 1948)
  {
    entity_id: 'PAS_1948',
    match_codes: ['PAS', 'PASUNDAN', 'NEGARA_PASUNDAN', 'STATE_OF_PASUNDAN', 'STATO_DI_PASUNDAN'],
    common_name: 'Stato di Pasundan (Negara Pasundan)',
    historical_name: 'Negara Pasundan (Wali Negara Wiranatakusumah V — Bandung, 24 Aprile 1948)',
    valid_from: '1948-04-24',
    valid_to: '1950-03-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Pasundan.svg',
    wikidata_item_id: 'Q1974238',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale verde-bianco-verde dello Stato federale di Pasundan (Negara Pasundan) istituito a Bandung in Giava Occidentale il 24 aprile 1948 sotto la presidenza di Raden Adipati Aria Muharam Wiranatakusumah V.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-pas.html',
  },

  // STATO DI MADURA / NEGARA MADURA (20 febbraio 1948)
  {
    entity_id: 'MAD_1948',
    match_codes: ['MAD', 'MADURA', 'NEGARA_MADURA', 'STATE_OF_MADURA', 'STATO_DI_MADURA'],
    common_name: 'Stato di Madura (Negara Madura)',
    historical_name: 'Negara Madura (Wali Negara Tjakraningrat XII — Pamekasan, 20 Febbraio 1948)',
    valid_from: '1948-02-20',
    valid_to: '1950-03-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Various_Autonomous_Indonesian_States.svg',
    wikidata_item_id: 'Q2481051',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale verde e bianco dello Stato federale di Madura (Negara Madura) riconosciuto il 20 febbraio 1948 sotto il Wali Negara Raden Ario Tumenggung Tjakraningrat XII.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-mad.html',
  },

  // FEDERAZIONE DELLA MALESIA (1° febbraio 1948 – maggio 1950)
  {
    entity_id: 'MAL_FED_1948',
    match_codes: ['MAL', 'FOM', 'FEDERATION_OF_MALAYA', 'FEDERAZIONE_DELLA_MALESIA', 'PERSEKUTUAN_TANAH_MELAYU'],
    common_name: 'Federazione della Malesia',
    historical_name: 'Federation of Malaya / Persekutuan Tanah Melayu (1° Febbraio 1948 – Maggio 1950)',
    valid_from: '1948-02-01',
    valid_to: '1950-05-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Federated_Malay_States_(1895–1946).svg',
    wikidata_item_id: 'Q1479726',
    license: 'Public Domain',
    historical_rationale: "Bandiera a quattro bande orizzontali bianco-rosso-giallo-nero con ovale bianco centrale caricato della tigre malese rampante, rimasta in uso per gli Stati Malesi Federati e per la neonata Federazione della Malesia (istituita il 1° febbraio 1948) fino all'adozione della bandiera a strisce e stella a 11 punte del 26 maggio 1950.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-fms.html',
  },

  // REPUBBLICA DI COREA — COREA DEL SUD (15 agosto 1948)
  {
    entity_id: 'ROK_1948',
    match_codes: ['ROK', 'KR', 'KOR', 'SOUTH_KOREA', 'COREA_DEL_SUD'],
    common_name: 'Repubblica di Corea (Corea del Sud)',
    historical_name: 'Daehan Minguk (Taegeukgi 1948–1949 — Proclamazione del 15 Agosto 1948)',
    valid_from: '1948-08-15',
    valid_to: '1949-10-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Korea_(1948–1949).svg',
    wikidata_item_id: 'Q884',
    license: 'Public Domain',
    historical_rationale: "Prima variante costituzionale del Taegeukgi della Repubblica di Corea proclamata da Syngman Rhee il 15 agosto 1948 a Seul, in vigore fino alla standardizzazione geometrica dell'ottobre 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kr-hist.html',
  },

  // REPUBBLICA POPOLARE DEMOCRATICA DI COREA — COREA DEL NORD (8 settembre 1948)
  {
    entity_id: 'PRK_1948',
    match_codes: ['PRK', 'KP', 'DPRK', 'RPDC', 'NORTH_KOREA', 'COREA_DEL_NORD'],
    common_name: 'Repubblica Popolare Democratica di Corea',
    historical_name: 'Chosŏn Minjujuŭi Inmin Konghwaguk (8 Settembre 1948 – 21 Ottobre 1992)',
    valid_from: '1948-09-08',
    valid_to: '1992-10-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_North_Korea_(1948–1992).svg',
    wikidata_item_id: 'Q423',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale adottata dalla Costituzione della Repubblica Popolare Democratica di Corea l'8 settembre 1948 (proclamazione del 9 settembre 1948 sotto Kim Il-sung): fascia centrale rossa bordata di bianco su fondo blu con cerchio bianco decentrato e stella rossa a cinque punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kp-1948.html',
  },

  // GOVERNO DI TUTTO-PALESTINA — STRISCIA DI GAZA (22 settembre 1948)
  {
    entity_id: 'APG_1948',
    match_codes: ['APG', 'ALL_PALESTINE', 'TUTTO_PALESTINA', 'GOVERNO_DI_TUTTO_PALESTINA'],
    common_name: 'Governo di Tutto-Palestina (Gaza)',
    historical_name: 'Hukumat Umum Filastin (Protettorato Egiziano di Gaza — 22 Settembre 1948)',
    valid_from: '1948-09-22',
    valid_to: '1959-06-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Arab_Revolt.svg',
    wikidata_item_id: 'Q146726',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Rivolta Araba adottata dal Governo di Tutto-Palestina proclamato a Gaza il 22 settembre 1948 da Amin al-Husseini e Ahmed Hilmi Pasha sotto tutela militare egiziana.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ps.html',
  },

  // STATO DI SUMATRA MERIDIONALE — NEGARA SUMATERA SELATAN (30 agosto 1948)
  {
    entity_id: 'NSS_1948',
    match_codes: ['NSS', 'NEGARA_SUMATERA_SELATAN', 'SUMATRA_MERIDIONALE'],
    common_name: 'Stato di Sumatra Meridionale (NSS)',
    historical_name: 'Negara Sumatera Selatan (30 Agosto 1948)',
    valid_from: '1948-08-30',
    valid_to: '1950-03-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Sumatra.svg',
    wikidata_item_id: 'Q7603546',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale giallo e verde dello Stato federale di Sumatra Meridionale (Negara Sumatera Selatan) istituito il 30 agosto 1948 a Palembang sotto egida olandese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-nss.html',
  },

  // STATO DI GIAVA ORIENTALE — NEGARA JAWA TIMUR (26 novembre 1948)
  {
    entity_id: 'NJT_1948',
    match_codes: ['NJT', 'NEGARA_JAWA_TIMUR', 'GIAVA_ORIENTALE'],
    common_name: 'Stato di Giava Orientale (NJT)',
    historical_name: 'Negara Jawa Timur (26 Novembre 1948)',
    valid_from: '1948-11-26',
    valid_to: '1950-02-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Various_Autonomous_Indonesian_States.svg',
    wikidata_item_id: 'Q7603363',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale verde e bianco dello Stato federale di Giava Orientale (Negara Jawa Timur) riconosciuto il 26 novembre 1948 a Surabaya sotto tutela olandese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-njt.html',
  },

  // GOVERNO DEMOCRATICO PROVVISORIO DI GRECIA (24 dicembre 1947)
  {
    entity_id: 'PDG_1947',
    match_codes: ['PDG', 'PROSORINI_DIMOKRATIKI_KYVERNISI', 'GOVERNO_DEMOCRATICO_PROVVISORIO'],
    common_name: 'Governo Democratico Provvisorio di Grecia',
    historical_name: 'Prosorini Dimokratiki Kyvernisi (DSE — Markos Vafiadis, 24 Dicembre 1947)',
    valid_from: '1947-12-24',
    valid_to: '1949-08-30',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Democratic_Army_of_Greece.svg',
    wikidata_item_id: 'Q2562625',
    license: 'Public Domain',
    historical_rationale: "Vessillo del Governo Democratico Provvisorio (Prosorini Dimokratiki Kyvernisi) proclamato il 24 dicembre 1947 dal generale Markos Vafiadis sulle montagne dell'Epiro e della Macedonia: croce greca bianca su campo azzurro con il monogramma Δ dell'Esercito Democratico di Grecia (DSE).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr-civil.html',
  },

  // AZAD JAMMU E KASHMIR (24 ottobre 1947)
  {
    entity_id: 'AZK_1947',
    match_codes: ['AZK', 'AJK', 'AZAD_KASHMIR', 'AZAD_JAMMU_AND_KASHMIR'],
    common_name: 'Azad Jammu e Kashmir',
    historical_name: 'Governo Provvisorio di Azad Jammu e Kashmir (Sardar Ibrahim Khan — 24 Ottobre 1947)',
    valid_from: '1947-10-24',
    valid_to: '1975-09-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Azad_Kashmir.svg',
    wikidata_item_id: 'Q200130',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Governo Provvisorio di Azad Jammu e Kashmir proclamato a Muzaffarabad il 24 ottobre 1947 da Sardar Muhammad Ibrahim Khan: campo verde islamico con mezzaluna e stella bianca e rettangolo color zafferano/arancione nel cantone a rappresentare le minoranze religiose della regione.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pk-azk.html',
  },

  // MOVIMIENTO 26 DE JULIO / ESERCITO RIBELLE DI CUBA (2 Dic 1956 – 1° Gen 1959)
  {
    entity_id: 'M26_7_1956',
    match_codes: ['M26_7', 'M_26_7', 'M267', 'EJERCITO_REBELDE', 'MOVIMIENTO_26_DE_JULIO'],
    common_name: 'Movimiento 26 de Julio (M-26-7)',
    historical_name: 'Movimiento 26 de Julio — Ejército Rebelde (Sierra Maestra, Oriente & Las Villas)',
    valid_from: '1956-12-02',
    valid_to: '1959-01-01',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'M-26-7.svg',
    wikidata_item_id: 'Q217121',
    license: 'Public Domain',
    historical_rationale: "Vessillo rosso e nero bicolore orizzontale caricato dalle lettere bianche e rosse 'M-26-7' del Movimiento 26 de Julio ed Ejército Rebelde guidato da Fidel Castro, Raúl Castro, Ernesto 'Che' Guevara e Camilo Cienfuegos dalla spedizione del Granma (2 dic 1956) alla liberazione dell'Oriente e di Las Villas (dic 1958).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cu%7Dm26j.html',
  },

  // REGNO UNITO — 4 NAZIONI COSTITUTIVE & 3 DIPENDENZE DELLA CORONA
  {
    entity_id: 'UK_SCOTLAND',
    match_codes: ['UK_SCOTLAND', 'SCOTLAND'],
    common_name: 'Scozia',
    historical_name: 'Scozia (Nazione Costitutiva del Regno Unito)',
    valid_from: '1603-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Scotland.svg',
    license: 'Public Domain',
    historical_rationale: "Croce di Sant'Andrea (Saltire) bianca su fondo azzurro, vessillo nazionale storico della Scozia in unione dal 1707.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-scotl.html',
  },
  {
    entity_id: 'UK_ENGLAND',
    match_codes: ['UK_ENGLAND', 'ENGLAND'],
    common_name: 'Inghilterra',
    historical_name: 'Inghilterra (Nazione Costitutiva del Regno Unito)',
    valid_from: '1603-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_England.svg',
    license: 'Public Domain',
    historical_rationale: 'Croce di San Giorgio rossa su fondo bianco, bandiera nazionale storica dell\'Inghilterra.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-eng.html',
  },
  {
    entity_id: 'UK_WALES_1807',
    match_codes: ['UK_WALES_1807'],
    common_name: 'Galles (1807–1953)',
    historical_name: 'Principato del Galles — Y Ddraig Goch (pre-1953)',
    valid_from: '1807-01-01',
    valid_to: '1953-03-10',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Wales_(1807–1953).svg',
    license: 'Public Domain',
    historical_rationale: 'Vessillo storico gallese con il Drago Rosso in uso dal XIX secolo fino alla concessione dello stemma reale aumentato dell\'11 marzo 1953.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-wales.html',
  },
  {
    entity_id: 'UK_WALES_1953',
    match_codes: ['UK_WALES_1953'],
    common_name: 'Galles (1953–1959)',
    historical_name: 'Galles — Stendardo Reale Aumentato con Motto (11 Mar 1953 – 23 Feb 1959)',
    valid_from: '1953-03-11',
    valid_to: '1959-02-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Wales_(1953–1959).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera ufficiale del Galles concessa l\'11 marzo 1953 con lo scudo reale circondato dal motto "Y Ddraig Goch ddyry cychwyn", sostituita dall\'attuale Drago Rosso semplice il 23 febbraio 1959.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-wales.html',
  },
  {
    entity_id: 'UK_NI_1924',
    match_codes: ['UK_NI_1924'],
    common_name: 'Irlanda del Nord (1924–1953)',
    historical_name: 'Irlanda del Nord (Governo di Stormont — Corona Tudor)',
    valid_from: '1924-07-01',
    valid_to: '1953-06-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Northern_Ireland_(1924–1953).svg',
    license: 'Public Domain',
    historical_rationale: 'Vessillo dell\'Irlanda del Nord con la croce di San Giorgio, la Mano Rossa dell\'Ulster e la Corona Tudor di Giorgio V/Giorgio VI fino all\'incoronazione del 1953.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-ni.html',
  },
  {
    entity_id: 'UK_NI_1953',
    match_codes: ['UK_NI_1953'],
    common_name: 'Irlanda del Nord (1953–1972)',
    historical_name: 'Irlanda del Nord — Ulster Banner (Corona di Sant\'Edoardo, 1953–1972)',
    valid_from: '1953-06-02',
    valid_to: '1972-03-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Northern_Ireland_(1953–1972).svg',
    license: 'Public Domain',
    historical_rationale: 'Ulster Banner ufficializzato per il Governo dell\'Irlanda del Nord nel giugno 1953 in occasione dell\'Incoronazione di Elisabetta II con la Corona di Sant\'Edoardo.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-ni.html',
  },
  {
    entity_id: 'UK_IOM',
    match_codes: ['UK_IOM', 'ISLE_OF_MAN'],
    common_name: 'Isola di Man',
    historical_name: 'Isle of Man — Crown Dependency (Triskelion)',
    valid_from: '1929-08-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Isle_of_Mann.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera ufficiale del Tynwald / Isola di Man (Triskelion in argento e oro su campo rosso), approvata dal 1929.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/im.html',
  },
  {
    entity_id: 'UK_GG_1936',
    match_codes: ['UK_GG_1936', 'GUERNSEY'],
    common_name: 'Guernsey (1936–1985)',
    historical_name: 'Baliato di Guernsey — Croce di San Giorgio (1936–1985)',
    valid_from: '1936-01-01',
    valid_to: '1985-02-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guernsey_(1936).svg',
    license: 'Public Domain',
    historical_rationale: 'Croce di San Giorgio autorizzata da Re Edoardo VIII nel 1936 per il Baliato di Guernsey; la croce dorata di Guglielmo il Conquistatore verrà aggiunta solo nel 1985.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gg.html',
  },
  {
    entity_id: 'UK_JE_PRE81',
    match_codes: ['UK_JE_PRE81', 'JERSEY'],
    common_name: 'Jersey (pre-1981)',
    historical_name: 'Baliato di Jersey — Croce di Sant\'Andrea Rossa (pre-1981)',
    valid_from: '1900-01-01',
    valid_to: '1981-04-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jersey_(pre_1981).svg',
    license: 'Public Domain',
    historical_rationale: 'Decusse rosso su sfondo bianco privo dello stemma reale coronato dei Plantageneti (introdotto solo il 7 aprile 1981).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/je.html',
  },
  {
    entity_id: 'UK_JE_1981',
    match_codes: ['UK_JE_1981', 'JERSEY'],
    common_name: 'Jersey (dal 7 Apr 1981)',
    historical_name: 'Baliato di Jersey — Croce di Sant\'Andrea con Stemma Plantageneto Coronato (7 Apr 1981+)',
    valid_from: '1981-04-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jersey.svg',
    wikidata_item_id: 'Q189614',
    license: 'Public Domain',
    historical_rationale: 'Approva dalla Regina Elisabetta II il 10 dicembre 1980 e issata ufficialmente il 7 aprile 1981: croce di Sant\'Andrea rossa su sfondo bianco sormontata dallo stemma araldico rosso dei tre leopardi d\'oro dei Plantageneti e dalla corona reale.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/je.html',
  },

  // TERRITORI ESTERNI E NON INCORPORATI USA
  {
    entity_id: 'US_ALASKA_1927',
    match_codes: ['US_ALASKA_1927', 'ALASKA'],
    common_name: 'Territorio dell\'Alaska',
    historical_name: 'Territory of Alaska (1927–1959)',
    valid_from: '1927-05-02',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Alaska.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera di Benny Benson (Orsa Maggiore e Stella Polare d\'oro su campo blu) adottata il 2 maggio 1927 dal Territorio dell\'Alaska (Stato federato dal 3 gennaio 1959).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/us-ak.html',
  },
  {
    entity_id: 'US_HAWAII',
    match_codes: ['US_HAWAII', 'HAWAII'],
    common_name: 'Territorio delle Hawaii',
    historical_name: 'Territory of Hawaii — Ka Hae Hawaiʻi (1898–1959)',
    valid_from: '1898-07-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hawaii.svg',
    license: 'Public Domain',
    historical_rationale: 'Ka Hae Hawaiʻi a 8 strisce e Union Jack nel cantone, vessillo del Territorio delle Hawaii fino all\'ammissione come 50° Stato il 21 agosto 1959.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/us-hi.html',
  },
  {
    entity_id: 'US_GUAM_1948',
    match_codes: ['US_GUAM_1948', 'GUAM'],
    common_name: 'Territorio di Guam',
    historical_name: 'Territory of Guam (dal 9 Febbraio 1948)',
    valid_from: '1948-02-09',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guam.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera di Guam con bordo rosso approvata il 9 febbraio 1948 sotto amministrazione navale/civile USA.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gu.html',
  },
  {
    entity_id: 'US_PCZ_1915',
    match_codes: ['US_PCZ_1915', 'PANAMA_CANAL_ZONE'],
    common_name: 'Zona del Canale di Panama',
    historical_name: 'Panama Canal Zone (1915–1979)',
    valid_from: '1915-06-08',
    valid_to: '1979-10-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Panama_Canal_Zone.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera blu con il sigillo del Governatorato della Zona del Canale introdotta nel giugno 1915.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/pa-cz.html',
  },
  {
    entity_id: 'US_VI_1921',
    match_codes: ['US_VI_1921', 'US_VIRGIN_ISLANDS'],
    common_name: 'Isole Vergini Statunitensi',
    historical_name: 'United States Virgin Islands (dal 17 Maggio 1921)',
    valid_from: '1921-05-17',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_Virgin_Islands.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera ufficiale delle Isole Vergini Americane adottata il 17 maggio 1921.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/vi.html',
  },
  {
    entity_id: 'US_AS_1960',
    match_codes: ['US_AS_1960', 'AMERICAN_SAMOA'],
    common_name: 'Samoa Americane',
    historical_name: 'Territory of American Samoa (dal 27 Aprile 1960)',
    valid_from: '1960-04-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_American_Samoa.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera ufficiale delle Samoa Americane con aquila calva, fue e uatogi adottata il 27 aprile 1960 (prima di tale data era usata solo la bandiera federale USA).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/as.html',
  },

  // 6 REPUBBLICHE COSTITUTIVE DELLA JUGOSLAVIA FNRJ (1946–1992)
  {
    entity_id: 'YUG_SLO_1947',
    match_codes: ['YUG_SLO_1947'],
    common_name: 'NR Slovenija (FNRJ)',
    historical_name: 'Repubblica Popolare di Slovenia (1947–1991)',
    valid_from: '1947-01-16',
    valid_to: '1991-06-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Slovenia_(1945–1991).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera repubblicana della NR Slovenija adottata costituzionalmente il 16 gennaio 1947.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_sl.html',
  },
  {
    entity_id: 'YUG_CRO_1947',
    match_codes: ['YUG_CRO_1947'],
    common_name: 'NR Hrvatska (FNRJ)',
    historical_name: 'Repubblica Popolare di Croazia (1947–1990)',
    valid_from: '1947-01-18',
    valid_to: '1990-06-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Croatia_(1947–1990).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera repubblicana della NR Hrvatska adottata con la Costituzione del 18 gennaio 1947.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_hr.html',
  },
  {
    entity_id: 'YUG_BIH_1946',
    match_codes: ['YUG_BIH_1946'],
    common_name: 'NR Bosna i Hercegovina (FNRJ)',
    historical_name: 'Repubblica Popolare di Bosnia ed Erzegovina (1946–1992)',
    valid_from: '1946-12-31',
    valid_to: '1992-05-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bosnia_and_Herzegovina_(1946–1992).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera rossa con la bandiera federale FNRJ nel cantone adottata il 31 dicembre 1946.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_ba.html',
  },
  {
    entity_id: 'YUG_MNE_SRB_1947',
    match_codes: ['YUG_MNE_SRB_1947'],
    common_name: 'NR Crna Gora / NR Srbija (FNRJ)',
    historical_name: 'Repubblica Popolare di Montenegro (31 Dic 1946) / Serbia (17 Gen 1947)',
    valid_from: '1946-12-31',
    valid_to: '1992-04-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Montenegro_(1946–1993),_Flag_of_Serbia_(1947–1992).svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore rosso-blu-bianco con stella rossa bordata d\'oro adottato dalla NR Crna Gora (31 dic 1946) e dalla NR Srbija (17 gen 1947).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_rs.html',
  },
  {
    entity_id: 'YUG_MKD_1946',
    match_codes: ['YUG_MKD_1946', 'MKD'],
    common_name: 'NR Makedonija (FNRJ) / Macedonia (1991–1992)',
    historical_name: 'Repubblica Popolare/Socialista di Macedonia & Transizione 1991–1992',
    valid_from: '1946-12-31',
    valid_to: '1992-08-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Socialist_Republic_of_Macedonia_(1946–1991);_Flag_of_North_Macedonia_(1991-1992).svg',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con stella d'oro contornata nel cantone adottata dalla NR Makedonija il 31 dicembre 1946 e mantenuta come bandiera transizionale della Repubblica di Macedonia indipendente fino all'agosto 1992 (Sole di Vergina).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu_mk.html',
  },

  // STATO DI SUMATRA ORIENTALE / NEGARA SUMATERA TIMUR (25 dicembre 1947)
  {
    entity_id: 'NST_1947',
    match_codes: ['NST', 'NEGARA_SUMATERA_TIMUR', 'EAST_SUMATRA', 'STATE_OF_EAST_SUMATRA'],
    common_name: 'Stato di Sumatra Orientale (Negara Sumatera Timur)',
    historical_name: 'Negara Sumatera Timur (Tengku Mansur — Medan, 25 Dicembre 1947)',
    valid_from: '1947-12-25',
    valid_to: '1950-08-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_East_Sumatra.svg',
    wikidata_item_id: 'Q2608568',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale giallo, bianco e verde dello Stato di Sumatra Orientale (Negara Sumatera Timur) istituito a Medan il 25 dicembre 1947 sotto la presidenza di Tengku Mansur nell'ambito del sistema federale patrocinato dai Paesi Bassi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-est.html',
  },

  // AUSTRIA — STÄNDESTAAT (1934–1938) & SECONDA REPUBBLICA D'AUSTRIA (dal 1° maggio 1945)
  {
    entity_id: 'AUS_STANDESTAAT',
    match_codes: ['AUS', 'AUT', 'AT', 'AUSTRIA', 'OSTERREICH'],
    common_name: 'Stato Federale d\'Austria',
    historical_name: 'Bundesstaat Österreich (Ständestaat 1934–1938)',
    valid_from: '1934-05-01',
    valid_to: '1938-03-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Austria_(1934–1938).svg',
    wikidata_item_id: 'Q212085',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato dello Ständestaat austriaco con l'aquila bicipite nimbata recante la Kruckenkreuz sul petto (Costituzione di maggio 1934 fino all'Anschluss del marzo 1938).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/at_1934.html',
  },
  {
    entity_id: 'AUS_SECOND_REP',
    match_codes: ['AUS', 'AUT', 'AT', 'AUSTRIA', 'OSTERREICH', 'SECOND_REPUBLIC_OF_AUSTRIA'],
    common_name: 'Repubblica d\'Austria (Seconda Repubblica)',
    historical_name: 'Republik Österreich (Wappengesetz StGBl. Nr. 7/1945 — Catene Spezzate)',
    valid_from: '1945-05-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Austria_(state).svg',
    wikidata_item_id: 'Q40',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Seconda Repubblica d'Austria (Dienstflagge des Bundes) istituita il 1° maggio 1945 con l'aquila federale a una testa, corona murale, falce, martello e le catene spezzate della liberazione dal Terzo Reich.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/at.html',
  },

  // UNGHERIA — REGNO (1919–1946) & SECONDA REPUBBLICA UNGHERESE (1946–1949)
  {
    entity_id: 'HUN_KINGDOM',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'UNGHERIA', 'KINGDOM_OF_HUNGARY'],
    common_name: 'Regno d\'Ungheria',
    historical_name: 'Magyar Királyság (Corona di Santo Stefano)',
    valid_from: '1919-08-01',
    valid_to: '1946-01-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary_(1915-1918,_1919-1946).svg',
    wikidata_item_id: 'Q326074',
    license: 'Public Domain',
    historical_rationale: "Tricolore rosso-bianco-verde caricato dello stemma storico ungherese sormontato dalla Sacra Corona di Santo Stefano, rimasto in uso fino all'abolizione della monarchia (Legge I/1946).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu_1920.html',
  },
  {
    entity_id: 'HUN_SECOND_REP',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'UNGHERIA', 'MAGYAR_KOZTARSASAG', 'SECOND_HUNGARIAN_REPUBLIC'],
    common_name: 'Seconda Repubblica Ungherese',
    historical_name: 'Magyar Köztársaság (Stemma di Kossuth — 1° Febbraio 1946 – 19 Agosto 1949)',
    valid_from: '1946-02-01',
    valid_to: '1949-08-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary_(1946-1949,_1956-1957).svg',
    wikidata_item_id: 'Q632746',
    license: 'Public Domain',
    historical_rationale: "Tricolore della Seconda Repubblica Ungherese adottato dal 1° febbraio 1946 con lo stemma di Kossuth (Kossuth-címer privo della corona reale monarchica) prima dell'introduzione dello stemma comunista Rákosi del 20 agosto 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu-1946.html',
  },

  // POLONIA — SECONDA REPUBBLICA (1928–1944) & POLONIA POSTBELLICA AQUILA SENZA CORONA (1945–1980)
  {
    entity_id: 'POL_SECOND_REP',
    match_codes: ['POL', 'PL', 'POLAND', 'POLONIA', 'DRUGA_RZECZPOSPOLITA', 'POL_SECOND_REP', 'POL_1928'],
    common_name: 'Seconda Repubblica di Polonia',
    historical_name: 'Rzeczpospolita Polska (Aquila Bianca Incoronata — 1928–1944)',
    valid_from: '1928-03-28',
    valid_to: '1944-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland_(with_coat_of_arms,_1928-1939).svg',
    wikidata_item_id: 'Q207272',
    license: 'Public Domain',
    historical_rationale:
      "Bandiera di Stato della Seconda Repubblica di Polonia con l'Aquila Bianca incoronata disegnata da Zygmunt Kamiński e campo rosso vermiglio (#e34234, Dz.U. 1927 nr 115 poz. 980, in vigore dal 28 marzo 1928).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl_1919.html',
  },
  {
    entity_id: 'POL_POSTWAR',
    match_codes: ['POL', 'PL', 'POLAND', 'POLONIA', 'RZECZPOSPOLITA_POLSKA', 'POL_POSTWAR', 'POL_1945', 'POL_PRL', 'PRL', 'POLSKA_RZECZPOSPOLITA_LUDOWA'],
    common_name: 'Repubblica di Polonia',
    historical_name: 'Rzeczpospolita Polska / PRL (Aquila Bianca Senza Corona — 1945–1980)',
    valid_from: '1945-01-01',
    valid_to: '1980-01-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland_(with_coat_of_arms,_1955-1980).svg',
    wikidata_item_id: 'Q212278',
    license: 'Public Domain',
    historical_rationale:
      "Bandiera di Stato bianco-vermiglio della Polonia postbellica (RTRP dal 31 dic 1944 / TRJN / PRL): l'Aquila Bianca viene privata della corona reale dal 1944–1945 sulle insegne governative, formalizzata dalla Costituzione PRL (22 lug 1952) e dal Decreto del 7 dicembre 1955 mantenendo il rosso vermiglio (#e34234) fino al 1980.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl-1945.html',
  },
  {
    entity_id: 'POL_1980',
    match_codes: ['POL', 'PL', 'POLAND', 'POLONIA', 'POL_1980', 'POL_PRL', 'PRL', 'POLSKA_RZECZPOSPOLITA_LUDOWA'],
    common_name: 'Repubblica Popolare Polacca (PRL)',
    historical_name: 'Polska Rzeczpospolita Ludowa (Legge sull’Emblema & Bandiera del 31 Gennaio 1980 · 1980–1990)',
    valid_from: '1980-02-01',
    valid_to: '1989-12-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland_(with_coat_of_arms,_1980-1990).svg',
    wikidata_item_id: 'Q212278',
    license: 'Public Domain',
    historical_rationale:
      "Bandiera di Stato della Repubblica Popolare Polacca aggiornata dalla Legge del 31 gennaio 1980 sugli emblemi e i colori nazionali (Dz.U. 1980 nr 7 poz. 18): sostituisce il rosso vermiglio con la tonalità cremisi normata in coordinate CIELUV mantenendo l'Aquila Bianca senza corona fino al febbraio 1990.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl-1980.html',
  },

  // ALBANIA — REGNO (1934–1939), PROTETTORATO ITALIANO (1939–1943), GOVERNO DEMOCRATICO (1944–1946) & REPUBBLICA POPOLARE (1946–1992)
  {
    entity_id: 'ALB_KINGDOM',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'MBRETERIA_SHQIPTARE'],
    common_name: 'Regno d\'Albania',
    historical_name: 'Mbretëria Shqiptare (Re Zog I — 1934–1939)',
    valid_from: '1934-06-28',
    valid_to: '1939-04-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1934–1939).svg',
    wikidata_item_id: 'Q149334',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Regno d'Albania sotto Re Zog I: drappo rosso con aquila bicipite nera sormontata dall'Elmo di Skanderbeg.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1928.html',
  },
  {
    entity_id: 'ALB_DEM_GOV',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'QEVERIA_DEMOKRATIKE'],
    common_name: 'Governo Democratico d\'Albania',
    historical_name: 'Qeveria Demokratike e Shqipërisë (1944–1946)',
    valid_from: '1944-10-20',
    valid_to: '1946-03-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Democratic_Government_of_Albania_(1944–1946).svg',
    wikidata_item_id: 'Q3274469',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Governo Democratico provvisorio di Enver Hoxha dalla liberazione dell'ottobre 1944 fino alla Costituzione della Repubblica Popolare del 14 marzo 1946, con stella d'oro nel cantone superiore.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1944.html',
  },
  {
    entity_id: 'ALB_PR_1946',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'REPUBLIKA_POPULLORE_E_SHQIPERISE'],
    common_name: 'Repubblica Popolare d\'Albania',
    historical_name: 'Republika Popullore e Shqipërisë (Sadik Kaceli — 15 Marzo 1946 – 1992)',
    valid_from: '1946-03-15',
    valid_to: '1992-04-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1946–1992).svg',
    wikidata_item_id: 'Q189161',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con l'aquila bicipite nera sormontata al centro dalla stella rossa bordata d'oro, adottata con la Costituzione della Repubblica Popolare d'Albania del marzo 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1946.html',
  },

  // MONGOLIA — 1930–1940, 1940–1945 & SOYOMBO TRICOLORE CON STELLA (dal 10 luglio 1945)
  {
    entity_id: 'MON_1930',
    match_codes: ['MON', 'MN', 'MNG', 'MONGOLIA'],
    common_name: 'Repubblica Popolare Mongola',
    historical_name: 'Bügd Nairamdakh Mongol Ard Uls (1930–1940)',
    valid_from: '1930-01-01',
    valid_to: '1940-06-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Mongolian_People\'s_Republic_(1930–1940).svg',
    wikidata_item_id: 'Q212422',
    license: 'Public Domain',
    historical_rationale: "Insegna della Repubblica Popolare Mongola in vigore dal 1930 alla Costituzione del 30 giugno 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn-hist.html',
  },
  {
    entity_id: 'MON_1940',
    match_codes: ['MON', 'MN', 'MNG', 'MONGOLIA'],
    common_name: 'Repubblica Popolare Mongola (1940–1945)',
    historical_name: 'Bügd Nairamdakh Mongol Ard Uls (Costituzione 30 Giugno 1940 – Luglio 1945)',
    valid_from: '1940-06-30',
    valid_to: '1945-07-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Mongolian_People\'s_Republic_(1940–1945).svg',
    wikidata_item_id: 'Q212422',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con l'emblema di Stato del cavaliere introdotta dalla Costituzione del 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn-hist.html',
  },
  {
    entity_id: 'MON_1945',
    match_codes: ['MON', 'MN', 'MNG', 'MONGOLIA'],
    common_name: 'Repubblica Popolare Mongola',
    historical_name: 'Bügd Nairamdakh Mongol Ard Uls (Soyombo & Stella — 10 Luglio 1945 – 1992)',
    valid_from: '1945-07-10',
    valid_to: '1992-02-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Mongolian_People\'s_Republic_(1945–1992).svg',
    wikidata_item_id: 'Q212422',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale rosso-blu-rosso con il simbolo dorato Soyombo e la stella socialista a cinque punte adottata dal Presidium della Piccola Khural il 10 luglio 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn-hist.html',
  },

  // REGNO DI GRECIA, CECOSLOVACCHIA, FINLANDIA & EUROPA OCCIDENTALE/NORDICA
  {
    entity_id: 'GRE_KINGDOM',
    match_codes: ['GRE', 'GRC', 'GR', 'GREECE', 'GRECIA', 'KINGDOM_OF_GREECE'],
    common_name: 'Regno di Grecia',
    historical_name: 'Vasileion tis Ellados (Bandiera Reale di Stato 1935–1970)',
    valid_from: '1935-11-03',
    valid_to: '1970-08-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'State_Flag_of_Greece_(1863-1924_and_1935-1973).svg',
    wikidata_item_id: 'Q209065',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato del Regno di Grecia con croce ellenica bianca su sfondo azzurro caricata della corona reale dorata, restaurata nel 1935 e confermata fino al 1970.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr-king.html',
  },
  {
    entity_id: 'CZE_REPUBLIC',
    match_codes: ['CZE', 'CS', 'CZ', 'CZECHOSLOVAKIA', 'CECOSLOVACCHIA'],
    common_name: 'Repubblica Cecoslovacca',
    historical_name: 'Československá republika (Terza Repubblica 1945–1948)',
    valid_from: '1920-03-30',
    valid_to: '1992-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Czechoslovakia.svg',
    wikidata_item_id: 'Q33946',
    license: 'Public Domain',
    historical_rationale: "Bicolore bianco-rosso con triangolo blu all'asta adottato il 30 marzo 1920 e pienamente restaurato nella Terza Repubblica Cecoslovacca di Edvard Beneš.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cs.html',
  },
  {
    entity_id: 'FIN_STATE',
    match_codes: ['FIN', 'FI', 'FINLAND', 'FINLANDIA'],
    common_name: 'Repubblica di Finlandia',
    historical_name: 'Suomen tasavalta (Bandiera di Stato)',
    valid_from: '1920-02-18',
    valid_to: '1978-05-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Finland_(state).svg',
    wikidata_item_id: 'Q33',
    license: 'Public Domain',
    historical_rationale: "Croce scandinava blu mare su campo bianco con lo stemma del Leone finlandese al centro, in uso come bandiera di Stato dal 1920 al 1978.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fi.html',
  },
  {
    entity_id: 'FIN_STATE_1978',
    match_codes: ['FIN', 'FI', 'FINLAND', 'FINLANDIA', 'FIN_STATE_1978'],
    common_name: 'Repubblica di Finlandia (Legge Bandiera 380/1978)',
    historical_name: 'Suomen tasavalta — Valtiollipu (Legge 380/1978, dal 1° Giugno 1978)',
    valid_from: '1978-06-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Finland_(state).svg',
    wikidata_item_id: 'Q33',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Repubblica di Finlandia rinnovata dalla Legge sulla Bandiera 380/1978 (promulgata il 26 maggio 1978, in vigore dal 1° giugno 1978): croce nordica blu su campo bianco caricata dello scudo quadrato semplificato con il leone coronato privo della corona ducale esterna.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fi.html',
  },
  {
    entity_id: 'RAJ_BRITISH',
    match_codes: ['RAJ', 'BRITISH_RAJ', 'INDIA_BRITANNICA', 'IMPERO_ANGLO_INDIANO', 'RAJ_BRITISH'],
    common_name: 'Impero Anglo-Indiano (British Raj)',
    historical_name: 'Indian Empire (Star of India Red Ensign — 1885–14 Agosto 1947)',
    valid_from: '1885-01-01',
    valid_to: '1947-08-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'British_Raj_Red_Ensign.svg',
    wikidata_item_id: 'Q129286',
    license: 'Public Domain',
    historical_rationale: "Red Ensign britannica (1:2) caricata della Stella dell'India (Order of the Star of India, corona Tudor e motto 'Heaven's Light Our Guide'): insegna ufficiale di rappresentanza internazionale del British Raj (Società delle Nazioni, ONU, Olimpiadi) fino alla partizione del 14–15 agosto 1947.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in-colon.html',
  },
  {
    entity_id: 'RAJ_VICEROY',
    match_codes: ['RAJ_VICEROY', 'VICEROY_OF_INDIA'],
    common_name: "Viceré e Governatore Generale dell'India",
    historical_name: 'Viceroy and Governor-General of India (Union Flag + Star of India Coronata, 1885–14 Ago 1947)',
    valid_from: '1885-01-01',
    valid_to: '1947-08-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Governor-General_of_India_(1885–1947).svg',
    wikidata_item_id: 'Q129286',
    license: 'Public Domain',
    historical_rationale: "Union Flag britannica caricata al centro della Stella dell'India sormontata dalla Corona Tudor: stendardo ufficiale del Viceré e dell'amministrazione imperiale britannica in India fino al 14 agosto 1947 (affiancato in patria alla Union Jack mentre la Red Ensign fungeva da vessillo di rappresentanza esterna).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in-colon.html',
  },
  {
    entity_id: 'CAN_1921',
    match_codes: ['CAN', 'CA', 'CANADA'],
    common_name: 'Dominion del Canada',
    historical_name: 'Dominion of Canada (Canadian Red Ensign 1921–1957)',
    valid_from: '1921-11-21',
    valid_to: '1957-10-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Canada_(1921–1957).svg',
    wikidata_item_id: 'Q16',
    license: 'Public Domain',
    historical_rationale: "Canadian Red Ensign con foglie d'acero verdi sullo scudo reale canadese (versione 1921–1957 prima che le foglie divenissero rosse l'8 ottobre 1957).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ca-1921.html',
  },
  {
    entity_id: 'CAN_1957',
    match_codes: ['CAN', 'CA', 'CANADA', 'CAN_1957'],
    common_name: 'Dominion del Canada',
    historical_name: 'Dominion of Canada (Canadian Red Ensign 1957–1965 — Foglie d\'Acero Rosse)',
    valid_from: '1957-10-08',
    valid_to: '1965-02-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Canada_(1957–1965).svg',
    wikidata_item_id: 'Q16',
    license: 'Public Domain',
    historical_rationale: "Modifica ufficiale della Canadian Red Ensign adottata l'8 ottobre 1957: le tre foglie d'acero nella punta dello scudo canadese passano da verdi a rosse (rimarrà in vigore fino al 15 febbraio 1965).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ca-1957.html',
  },
  {
    entity_id: 'CAN_1965',
    match_codes: ['CAN', 'CA', 'CANADA', 'CAN_1965'],
    common_name: 'Canada',
    historical_name: 'Canada (National Flag of Canada — Maple Leaf, 15 Febbraio 1965)',
    valid_from: '1965-02-15',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Canada.svg',
    wikidata_item_id: 'Q16',
    license: 'Public Domain',
    historical_rationale: "Bandiera nazionale della Foglia d'Acero (Maple Leaf) innalzata ufficialmente il 15 febbraio 1965 su Parlamento di Ottawa in sostituzione della Canadian Red Ensign (proclamazione della Regina Elisabetta II su proposta di Lester B. Pearson e disegno di George Stanley).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ca.html',
  },
  {
    entity_id: 'NZL',
    match_codes: ['NZL', 'NZ', 'NEW_ZEALAND', 'NUOVA_ZELANDA'],
    common_name: 'Nuova Zelanda',
    historical_name: 'Dominion / Realm of New Zealand (Statute of Westminster Adoption Act 1947)',
    valid_from: '1902-06-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_New_Zealand.svg',
    wikidata_item_id: 'Q664',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica con le quattro stelle rosse bordate di bianco della Croce del Sud, adottata ufficialmente dal New Zealand Ensign Act 1901.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/nz.html',
  },
  {
    entity_id: 'SWE',
    match_codes: ['SWE', 'SE', 'SWEDEN', 'SVEZIA'],
    common_name: 'Regno di Svezia',
    historical_name: 'Konungariket Sverige',
    valid_from: '1906-06-22',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sweden.svg',
    wikidata_item_id: 'Q34',
    license: 'Public Domain',
    historical_rationale: "Croce scandinava gialla su campo blu codificata dalla Legge sulla Bandiera del 22 giugno 1906.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/se.html',
  },
  {
    entity_id: 'NOR',
    match_codes: ['NOR', 'NO', 'NORWAY', 'NORVEGIA'],
    common_name: 'Regno di Norvegia',
    historical_name: 'Kongeriket Norge',
    valid_from: '1899-12-15',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Norway.svg',
    wikidata_item_id: 'Q20',
    license: 'Public Domain',
    historical_rationale: "Croce scandinava blu scuro bordata di bianco su campo rosso cremisi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/no.html',
  },
  {
    entity_id: 'DEN',
    match_codes: ['DEN', 'DK', 'DNK', 'DENMARK', 'DANIMARCA'],
    common_name: 'Regno di Danimarca',
    historical_name: 'Kongeriget Danmark (Dannebrog)',
    valid_from: '1748-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Denmark.svg',
    wikidata_item_id: 'Q35',
    license: 'Public Domain',
    historical_rationale: "Dannebrog: croce scandinava bianca su campo rosso.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/dk.html',
  },
  {
    entity_id: 'SWI',
    match_codes: ['SWI', 'CH', 'CHE', 'SWITZERLAND', 'SVIZZERA'],
    common_name: 'Confederazione Svizzera',
    historical_name: 'Schweizerische Eidgenossenschaft',
    valid_from: '1889-12-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Switzerland.svg',
    wikidata_item_id: 'Q39',
    license: 'Public Domain',
    historical_rationale: "Croce svizzera bianca equilatera in campo rosso con formato ufficiale quadrato 1:1.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ch.html',
  },
  {
    entity_id: 'IRE',
    match_codes: ['IRE', 'IE', 'IRL', 'EIR', 'IRELAND', 'IRLANDA'],
    common_name: 'Irlanda (Éire)',
    historical_name: 'Éire / Ireland (Costituzione 1937)',
    valid_from: '1922-12-06',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ireland.svg',
    wikidata_item_id: 'Q27',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale verde, bianco e arancione sancito dall'Articolo 7 della Costituzione irlandese del 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ie.html',
  },
  {
    entity_id: 'BEL',
    match_codes: ['BEL', 'BE', 'BELGIUM', 'BELGIO'],
    common_name: 'Regno del Belgio',
    historical_name: 'Royaume de Belgique / Koninkrijk België',
    valid_from: '1831-01-23',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Belgium.svg',
    wikidata_item_id: 'Q31',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale nero, giallo e rosso sancito dalla Costituzione belga del 1831.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/be.html',
  },
  {
    entity_id: 'HOL_1815',
    match_codes: ['HOL', 'NL', 'NLD', 'NETHERLANDS', 'PAESI_BASSI', 'HOLLAND', 'HOL_1815'],
    common_name: 'Regno dei Paesi Bassi (Pre-Decreto 1937)',
    historical_name: 'Koninkrijk der Nederlanden (Bandiera Statale Storica 1815–1937)',
    valid_from: '1815-03-16',
    valid_to: '1937-02-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Netherlands.svg',
    wikidata_item_id: 'Q55',
    license: 'Public Domain',
    historical_rationale: "Tricolore rosso-bianco-blu del Regno dei Paesi Bassi in uso continuativo dal 1815 prima del Decreto Reale di conferma cromatica del 19 febbraio 1937 (contro la Prinsenvlag arancione).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/nl.html',
  },
  {
    entity_id: 'HOL',
    match_codes: ['HOL', 'NL', 'NLD', 'NETHERLANDS', 'PAESI_BASSI', 'HOLLAND'],
    common_name: 'Regno dei Paesi Bassi',
    historical_name: 'Koninkrijk der Nederlanden',
    valid_from: '1937-02-19',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Netherlands.svg',
    wikidata_item_id: 'Q55',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso vermiglio brillante, bianco e blu cobalto fissato dal Decreto Reale della Regina Guglielmina del 19 febbraio 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/nl.html',
  },
  {
    entity_id: 'LUX',
    match_codes: ['LUX', 'LU', 'LUXEMBOURG', 'LUSSEMBURGO'],
    common_name: 'Granducato di Lussemburgo',
    historical_name: 'Grand-Duché de Luxembourg',
    valid_from: '1845-06-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Luxembourg.svg',
    wikidata_item_id: 'Q32',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso, bianco e azzurro cielo restaurato dopo la liberazione del 1944–1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lu.html',
  },
  {
    entity_id: 'TUR_1923',
    match_codes: ['TUR', 'TR', 'TURKEY', 'TURCHIA', 'TUR_1923'],
    common_name: 'Repubblica di Turchia (Pre-Legge 29 Mag 1936)',
    historical_name: 'Türkiye Cumhuriyeti (Vessillo 1923–1936 prima della Legge n. 2994)',
    valid_from: '1923-10-29',
    valid_to: '1936-05-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ottoman_Empire_(1844–1922).svg',
    wikidata_item_id: 'Q43',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con mezzaluna e stella bianca della tradizione del 1844 mantenuto dalla Repubblica di Turchia dalla proclamazione del 1923 fino alla Legge n. 2994 sulla Bandiera Turca del 29 maggio 1936.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tr.html',
  },
  {
    entity_id: 'TUR',
    match_codes: ['TUR', 'TR', 'TURKEY', 'TURCHIA'],
    common_name: 'Repubblica di Turchia',
    historical_name: 'Türkiye Cumhuriyeti',
    valid_from: '1936-05-29',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Turkey.svg',
    wikidata_item_id: 'Q43',
    license: 'Public Domain',
    historical_rationale: "Ay Yıldız: drappo rosso con mezzaluna e stella bianca codificati dalla Legge n. 2994 del 29 maggio 1936.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tr.html',
  },
  {
    entity_id: 'MCO',
    match_codes: ['MCO', 'MC', 'MONACO'],
    common_name: 'Principato di Monaco',
    historical_name: 'Principauté de Monaco',
    valid_from: '1881-04-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Monaco.svg',
    wikidata_item_id: 'Q235',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale rosso e bianco dei Grimaldi adottato il 4 aprile 1881.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mc.html',
  },
  {
    entity_id: 'SMR',
    match_codes: ['SMR', 'SM', 'SAN_MARINO'],
    common_name: 'Repubblica di San Marino',
    historical_name: 'Serenissima Repubblica di San Marino',
    valid_from: '1862-04-06',
    valid_to: '2011-07-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_San_Marino.svg',
    wikidata_item_id: 'Q238',
    license: 'Public Domain',
    historical_rationale: "Bicolore bianco e azzurro caricato dello stemma storico dei Tre Pennoni con corona, in uso fino alla standardizzazione grafica del 2011.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sm.html',
  },
  {
    entity_id: 'VAT',
    match_codes: ['VAT', 'VA', 'VATICAN', 'VATICANO', 'HOLY_SEE'],
    common_name: 'Stato della Città del Vaticano',
    historical_name: 'Status Civitatis Vaticanae',
    valid_from: '1929-06-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Vatican_City.svg',
    wikidata_item_id: 'Q237',
    license: 'Public Domain',
    historical_rationale: "Drappo quadrato giallo e bianco caricato delle Chiavi Decussate e del Triregno papale (Legge Fondamentale del 7 giugno 1929).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/va.html',
  },
  {
    entity_id: 'AND',
    match_codes: ['AND', 'AD', 'ANDORRA'],
    common_name: 'Principato d\'Andorra',
    historical_name: 'Principat d\'Andorra',
    valid_from: '1866-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Andorra.svg',
    wikidata_item_id: 'Q228',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale blu, giallo e rosso con stemma dei Coprincipi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ad.html',
  },
  {
    entity_id: 'LIE_1921',
    match_codes: ['LIE', 'LI', 'LIECHTENSTEIN', 'LIE_1921'],
    common_name: 'Principato del Liechtenstein (1921–1937 · Senza Corona)',
    historical_name: 'Fürstentum Liechtenstein (Costituzione 5 Ottobre 1921)',
    valid_from: '1921-10-05',
    valid_to: '1937-06-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Liechtenstein_(1921–1937).svg',
    wikidata_item_id: 'Q347',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale blu e rosso privo di corona principesca, vigente dal 5 ottobre 1921 fino al 23 giugno 1937: alle Olimpiadi di Berlino dell'agosto 1936 si scoprì l'identità con la bandiera di Haiti, portando all'aggiunta della corona d'oro il 24 giugno 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/li.html',
  },
  {
    entity_id: 'LIE',
    match_codes: ['LIE', 'LI', 'LIECHTENSTEIN'],
    common_name: 'Principato del Liechtenstein',
    historical_name: 'Fürstentum Liechtenstein',
    valid_from: '1937-06-24',
    valid_to: '1982-06-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Liechtenstein_(1937–1982).svg',
    wikidata_item_id: 'Q347',
    license: 'Public Domain',
    historical_rationale: "Bicolore blu e rosso con corona principesca d'oro aggiunta il 24 giugno 1937 dopo le Olimpiadi di Berlino.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/li.html',
  },
  {
    entity_id: 'GIB',
    match_codes: ['GIB', 'GI', 'GIBRALTAR', 'GIBILTERRA'],
    common_name: 'Colonia di Gibilterra',
    historical_name: 'Crown Colony of Gibraltar (Blue Ensign)',
    valid_from: '1875-01-01',
    valid_to: '1982-11-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Governor_of_Gibraltar.svg',
    wikidata_item_id: 'Q1410',
    license: 'Public Domain',
    historical_rationale: "Insegna governativa britannica di Gibilterra (Blue Ensign con castello e chiave d'oro) in vigore durante e subito dopo la Seconda Guerra Mondiale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gi.html',
  },

  // ASIA CENTRO-MERIDIONALE & HIMALAYA (1945–1947)
  {
    entity_id: 'AFG_KINGDOM',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN'],
    common_name: 'Regno dell\'Afghanistan',
    historical_name: 'Da Afghānistān Shāhī Dawlat (Re Mohammed Zahir Shah, 1931–16 Lug 1973)',
    valid_from: '1931-10-31',
    valid_to: '1973-07-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1931–1973).svg',
    wikidata_item_id: 'Q1145764',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale nero, rosso e verde con emblema della moschea tra spighe di grano e data 1348 AH (1929), ufficiale sotto Re Zahir Shah.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1931.html',
  },
  {
    entity_id: 'NEP_RANA',
    match_codes: ['NEP', 'NP', 'NPL', 'NEPAL'],
    common_name: 'Regno del Nepal',
    historical_name: 'Regno del Nepal (Dinastia Shah / Rana · fino al 15 Dic 1962)',
    valid_from: '1743-01-01',
    valid_to: '1962-12-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nepal_(1743–1962).svg',
    wikidata_item_id: 'Q837',
    license: 'Public Domain',
    historical_rationale: "Doppio gagliardetto cremisi bordato di blu con proporzioni originali 294:435 e sole e luna recanti volti stilizzati (standard 1928 fino alla Costituzione del 16 dicembre 1962).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/np-hist.html',
  },
  {
    entity_id: 'NEP_1962',
    match_codes: ['NEP', 'NP', 'NPL', 'NEPAL', 'NEP_1962'],
    common_name: 'Regno del Nepal (Costituzione 16 Dicembre 1962)',
    historical_name: 'Nepal Adhirajya (Costituzione Panchayat di Re Mahendra — 16 Dic 1962)',
    valid_from: '1962-12-16',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nepal.svg',
    wikidata_item_id: 'Q837',
    license: 'Public Domain',
    historical_rationale: "Con la Costituzione del 16 dicembre 1962 (Art. 5 e Allegato 1, sistema Panchayat di Re Mahendra), il Nepal codifica matematicamente il celebre doppio gagliardetto cremisi bordato di blu rimuovendo i volti umani da Sole e Luna e fissando la costruzione geometrica moderna in vigore tuttora.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/np.html',
  },
  {
    entity_id: 'BHU_PRE1907',
    match_codes: ['BHU', 'BT', 'BTN', 'BHUTAN', 'BHU_PRE1907'],
    common_name: 'Bhutan (Sistema Duale Tradizionale Chhoe-sid-nyi)',
    historical_name: 'Bhutan (Druk Desi / Je Khenpo — Pre-Monarchia Ereditaria Wangchuck 17 Dic 1907)',
    valid_from: '1850-01-01',
    valid_to: '1907-12-16',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bhutan_(1949–1956).svg',
    wikidata_item_id: 'Q917',
    license: 'Public Domain',
    historical_rationale: "Bhutan sotto il tradizionale sistema duale Chhoe-sid-nyi (Druk Desi / Je Khenpo) prima della proclamazione della monarchia ereditaria Wangchuck del 17 dicembre 1907.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bt-hist.html',
  },
  {
    entity_id: 'BHU_WANGCHUCK',
    match_codes: ['BHU', 'BT', 'BTN', 'BHUTAN'],
    common_name: 'Regno del Bhutan',
    historical_name: 'Druk Yul (Regno del Bhutan — Versione 1949–1956)',
    valid_from: '1907-12-17',
    valid_to: '1956-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bhutan_(1949–1956).svg',
    wikidata_item_id: 'Q917',
    license: 'Public Domain',
    historical_rationale: "Bandiera reale storica del Bhutan con campo diviso diagonalmente in giallo senape e rosso scuro e il Drago del Tuono (Druk) verde/chiaro centrato (in uso fino alla riforma del 1956).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bt-hist.html',
  },
  {
    entity_id: 'BHU_1956',
    match_codes: ['BHU', 'BT', 'BTN', 'BHUTAN', 'BHU_1956'],
    common_name: 'Regno del Bhutan (1956–1968)',
    historical_name: 'Druk Yul (Regno del Bhutan — Riforma di Re Jigme Dorji Wangchuck, 1956–1968)',
    valid_from: '1957-01-01',
    valid_to: '1968-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bhutan_(1956–1969).svg',
    wikidata_item_id: 'Q917',
    license: 'Public Domain',
    historical_rationale: "Seconda versione ufficiale della bandiera del Bhutan introdotta nel 1956 da Re Jigme Dorji Wangchuck per il viaggio reale nel Bhutan orientale: il Drago del Tuono (Druk) diventa bianco candido ingrandito lungo la diagonale giallo-rossa, prima del cambio del triangolo inferiore da rosso ad arancio nel 1969.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bt-hist.html',
  },
  {
    entity_id: 'BHU_1969',
    match_codes: ['BHU', 'BT', 'BTN', 'BHUTAN', 'BHU_1969'],
    common_name: 'Regno del Bhutan (Riforma Arancio-Zafferano del 1969)',
    historical_name: 'Druk Yul (Regno del Bhutan — Standardizzazione di Dasho Shingkhar Lam · 1969)',
    valid_from: '1969-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bhutan.svg',
    wikidata_item_id: 'Q917',
    license: 'Public Domain',
    historical_rationale: "Nel 1969 Re Jigme Dorji Wangchuck affida a Dasho Shingkhar Lam il ridisegno definitivo della bandiera nazionale in proporzioni rettangolari 2:3 (ispirate allo standard indiano) con il passaggio del triangolo inferiore da rosso scuro ad arancio-zafferano e il Druk bianco allineato lungo la diagonale, tuttora vigente.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bt.html',
  },
  {
    entity_id: 'TIB_GANDEN',
    match_codes: ['TIB', 'TIBET'],
    common_name: 'Tibet (Ganden Phodrang)',
    historical_name: 'Tibet (Governo di Lhasa — Leoni delle Nevi)',
    valid_from: '1912-01-01',
    valid_to: '1951-05-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tibet.svg',
    wikidata_item_id: 'Q17252',
    license: 'Public Domain',
    historical_rationale: "Bandiera dei Leoni delle Nevi codificata dal XIII Dalai Lama (1916–1925) e in uso a Lhasa come bandiera nazionale de facto fino all'Accordo dei 17 Punti (23 maggio 1951); successivamente permane esclusivamente come insegna regionale/locale del Kashag.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/xtb.html',
  },
  {
    entity_id: 'TIB_SNOW_LION_AUTONOMY',
    match_codes: ['TIB_SNOW_LION'],
    common_name: 'Tibet (Kashag — Leone delle Nevi)',
    historical_name: 'Governo Locale del Tibet (Kashag) sotto Accordo dei 17 Punti (Mag 1951 – Mar 1959)',
    valid_from: '1951-05-23',
    valid_to: '1959-03-28',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tibet.svg',
    wikidata_item_id: 'Q17252',
    license: 'Public Domain',
    historical_rationale: "Insegna regionale del governo locale tibetano (Kashag) mantenuta al fianco della sovranità RPC tra la firma dell'Accordo dei 17 Punti (23 maggio 1951) e lo scioglimento del marzo 1959.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/xtb.html',
  },
  {
    entity_id: 'TIB_PRC_1951',
    match_codes: ['TIB', 'TIBET'],
    common_name: 'Tibet / Xizang (Sovranità RPC — Accordo dei 17 Punti)',
    historical_name: 'Xizang / Tibet (Bandiera Sovrana della Repubblica Popolare Cinese dal 23 Maggio 1951; EPL a Lhasa Settembre–Ottobre 1951)',
    valid_from: '1951-05-23',
    valid_to: '1959-03-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_People's_Republic_of_China.svg",
    wikidata_item_id: 'Q148',
    license: 'Public Domain',
    historical_rationale: "Con la firma dell'Accordo dei Diciassette Punti (23 maggio 1951), la ratifica del XIV Dalai Lama (24 ottobre 1951) e l'ingresso pacifico della 18ª Armata dell'EPL a Lhasa (9 settembre / 26 ottobre 1951), la bandiera sovrana primaria su tutto il Tibet è la Bandiera Rossa a Cinque Stelle della RPC, mentre la Bandiera del Leone delle Nevi resta circoscritta ad emblema dell'amministrazione autonoma regionale del Kashag.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-51.html',
  },

  // AMERICHE (1936–1947)
  {
    entity_id: 'BRA_1889',
    match_codes: ['BRA', 'BR', 'BRAZIL', 'BRASILE', 'BRA_1889'],
    common_name: 'Stati Uniti del Brasile',
    historical_name: 'Estados Unidos do Brasil (21 Stelle — 1889–1960)',
    valid_from: '1889-11-19',
    valid_to: '1960-04-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brazil_(1889–1960).svg',
    wikidata_item_id: 'Q155',
    license: 'Public Domain',
    historical_rationale:
      "Bandiera repubblicana brasiliana istituita con Decreto nº 4 del 19 novembre 1889 con esattamente 21 stelle nella sfera celeste ('Ordem e Progresso': 20 Stati + Municipio Neutro/Rio de Janeiro); in vigore lungo la Repubblica Velha, l'Estado Novo di Getúlio Vargas (1937–45), la campagna della FEB in Italia (1944–45) e fino all'inaugurazione di Brasília il 21 aprile 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/br-1889.html',
  },
  {
    entity_id: 'BRA_1960',
    match_codes: ['BRA', 'BR', 'BRAZIL', 'BRASILE', 'BRA_1960'],
    common_name: 'Stati Uniti / Repubblica Federativa del Brasile',
    historical_name: 'Estados Unidos do Brasil (22 Stelle — 21 Apr 1960 – 27 Mag 1968)',
    valid_from: '1960-04-21',
    valid_to: '1968-05-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brazil_(1960–1968).svg',
    wikidata_item_id: 'Q155',
    license: 'Public Domain',
    historical_rationale:
      "Prima modifica al campo stellato dalla proclamazione della Repubblica (Decreto nº 48.124 del 16 aprile 1960, in vigore dal 21 aprile 1960 con l'inaugurazione di Brasília e la trasformazione dell'ex Distretto Federale di Rio de Janeiro nello Stato di Guanabara): la sfera celeste sale da 21 a 22 stelle con l'aggiunta di Alpha Hydrae (Alphard). Accompagna le presidenze Kubitschek, Jânio Quadros e João Goulart, il golpe militare del 31 marzo 1964 (Mar. Castelo Branco) e la Costituzione del 1967 (ridenominazione in República Federativa do Brasil).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/br.html',
  },
  {
    entity_id: 'BRA_1968',
    match_codes: ['BRA', 'BR', 'BRAZIL', 'BRASILE', 'BRA_1968'],
    common_name: 'Repubblica Federativa del Brasile',
    historical_name: 'República Federativa do Brasil (23 Stelle — 28 Mag 1968 – 10 Mag 1992)',
    valid_from: '1968-05-28',
    valid_to: '1992-05-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brazil_(1968–1992).svg',
    wikidata_item_id: 'Q155',
    license: 'Public Domain',
    historical_rationale:
      "Adottata con la Legge nº 5.443 del 28 maggio 1968 (innalzata ufficialmente il 30 maggio 1968 durante la presidenza militare del Maresciallo Artur da Costa e Silva), aggiorna la sfera celeste della República Federativa do Brasil da 22 a 23 stelle aggiungendo Gamma Hydrae per lo Stato dell'Acre (elevato a Stato nel 1962). È l'insegna nazionale in vigore alla promulgazione dell'Atto Istituzionale Nº 5 (AI-5, 13 dicembre 1968) e fino alla riforma delle 27 stelle del 1992.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/br.html',
  },
  {
    entity_id: 'MEX_1934',
    match_codes: ['MEX', 'MX', 'MEXICO', 'MESSICO'],
    common_name: 'Stati Uniti Messicani',
    historical_name: 'Estados Unidos Mexicanos (Stemma del 1934–1968)',
    valid_from: '1934-02-05',
    valid_to: '1968-09-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mexico_(1934-1968).svg',
    wikidata_item_id: 'Q96',
    license: 'Public Domain',
    historical_rationale: "Tricolore messicano con la versione dello stemma dell'aquila su cactus codificata nel decreto del 5 febbraio 1934 (sotto Abelardo L. Rodríguez) e rimasta ufficiale fino al 15 settembre 1968.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mx_1934.html',
  },
  {
    entity_id: 'MEX_1968',
    match_codes: ['MEX', 'MX', 'MEXICO', 'MESSICO', 'MEX_1968'],
    common_name: 'Stati Uniti Messicani (Riforma del 16 Settembre 1968)',
    historical_name: 'Estados Unidos Mexicanos (Decreto Díaz Ordaz / Francisco Eppens Helguera · 16 Set 1968)',
    valid_from: '1968-09-16',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mexico.svg',
    wikidata_item_id: 'Q96',
    license: 'Public Domain',
    historical_rationale: "Adottata ufficialmente il 16 settembre 1968 (Giorno dell'Indipendenza, alla vigilia delle Olimpiadi di Città del Messico) su decreto del Presidente Gustavo Díaz Ordaz con il nuovo disegno araldico dell'aquila reale sul nopal firmato da Francisco Eppens Helguera e uso obbligatorio dello stemma sull'insegna nazionale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mx.html',
  },
  {
    entity_id: 'ARG',
    match_codes: ['ARG', 'AR', 'ARGENTINA'],
    common_name: 'Repubblica Argentina',
    historical_name: 'República Argentina',
    valid_from: '1818-02-25',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Argentina.svg',
    wikidata_item_id: 'Q414',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale argentina a fasce celeste-bianco-celeste con Sol de Mayo dorato al centro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ar.html',
  },
  {
    entity_id: 'CHL',
    match_codes: ['CHL', 'CL', 'CHILE', 'CILE'],
    common_name: 'Repubblica del Cile',
    historical_name: 'República de Chile',
    valid_from: '1817-10-18',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Chile.svg',
    wikidata_item_id: 'Q298',
    license: 'Public Domain',
    historical_rationale: "La Estrella Solitaria: bicolore bianco e rosso con cantone blu e stella bianca a cinque punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cl.html',
  },
  {
    entity_id: 'COL',
    match_codes: ['COL', 'CO', 'COLOMBIA'],
    common_name: 'Repubblica di Colombia',
    historical_name: 'República de Colombia',
    valid_from: '1861-11-26',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Colombia.svg',
    wikidata_item_id: 'Q739',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale giallo (1/2), blu (1/4) e rosso (1/4).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/co.html',
  },
  {
    entity_id: 'PRU',
    match_codes: ['PRU', 'PER', 'PE', 'PERU', 'PERÙ'],
    common_name: 'Repubblica del Perù',
    historical_name: 'República del Perú (Bandera Nacional con Escudo de Armas, 1825–1950)',
    valid_from: '1825-02-25',
    valid_to: '1950-03-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Peru_(1825–1950).svg',
    wikidata_item_id: 'Q419',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale rosso-bianco-rosso con lo scudo nazionale disegnato secondo la legge del 1825 fino al Decreto-Legge N.º 11323 di Manuel A. Odría del 31 marzo 1950.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pe-hist.html',
  },
  {
    entity_id: 'PRU_1950',
    match_codes: ['PRU', 'PER', 'PE', 'PERU', 'PERÙ'],
    common_name: 'Repubblica del Perù',
    historical_name: 'República del Perú (Bandera Nacional — Decreto Ley N.º 11323, 31 Marzo 1950)',
    valid_from: '1950-03-31',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Peru.svg',
    wikidata_item_id: 'Q419',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale rosso-bianco-rosso senza stemma istituito quale Bandera Nacional dal Decreto Ley N.º 11323 del 31 marzo 1950 (governo Odría), riservando lo scudo alle sole insegne di Stato e militari.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pe.html',
  },
  {
    entity_id: 'VEN_1930',
    match_codes: ['VEN', 'VE', 'VENEZUELA'],
    common_name: 'Stati Uniti del Venezuela',
    historical_name: 'Estados Unidos de Venezuela (7 Stelle — Legge del 15 Luglio 1930)',
    valid_from: '1930-07-15',
    valid_to: '1954-02-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Venezuela_(1930–2006).svg',
    wikidata_item_id: 'Q717',
    license: 'Public Domain',
    historical_rationale: "Tricolore giallo-blu-rosso con sette stelle bianche ad arco introdotto dalla legge del 15 luglio 1930 (senza stemma nazionale sulla bandiera generale fino alla legge del 1954).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ve-1930.html',
  },
  {
    entity_id: 'VEN_1954',
    match_codes: ['VEN', 'VE', 'VENEZUELA'],
    common_name: 'Repubblica del Venezuela',
    historical_name: 'República de Venezuela (Ley de Bandera, Escudo e Himno Nacional — 17 Febbraio 1954)',
    valid_from: '1954-02-17',
    valid_to: '2006-03-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Venezuela_(1954–2006).svg',
    wikidata_item_id: 'Q717',
    license: 'Public Domain',
    historical_rationale: "Tricolore giallo-blu-rosso con sette stelle bianche ad arco e lo Scudo Nazionale nel cantone superiore sinistro recante i nastri tricolori e l'iscrizione «República de Venezuela», adottato dalla Ley de Bandera, Escudo e Himno Nacional del 17 febbraio 1954.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ve-1954.html',
  },
  {
    entity_id: 'ECU',
    match_codes: ['ECU', 'EC', 'ECUADOR'],
    common_name: 'Repubblica dell\'Ecuador',
    historical_name: 'República del Ecuador',
    valid_from: '1900-11-07',
    valid_to: '2009-11-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ecuador.svg',
    wikidata_item_id: 'Q736',
    license: 'Public Domain',
    historical_rationale: "Tricolore giallo-blu-rosso caricato dello stemma dell'Ecuador adottato dal decreto legislativo del 1900.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ec.html',
  },
  {
    entity_id: 'BOL',
    match_codes: ['BOL', 'BO', 'BOLIVIA'],
    common_name: 'Repubblica di Bolivia',
    historical_name: 'República de Bolivia',
    valid_from: '1851-10-31',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bolivia_(state).svg',
    wikidata_item_id: 'Q750',
    license: 'Public Domain',
    historical_rationale: "Tricolore rosso-giallo-verde caricato dello stemma di Stato della Bolivia.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bo.html',
  },
  {
    entity_id: 'PAR_1842',
    match_codes: ['PAR', 'PY', 'PRY', 'PARAGUAY', 'PAR_1842'],
    common_name: 'Repubblica del Paraguay',
    historical_name: 'República del Paraguay (1842–1954)',
    valid_from: '1842-11-25',
    valid_to: '1954-07-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Paraguay_(1842–1954).svg',
    wikidata_item_id: 'Q733',
    license: 'Public Domain',
    historical_rationale: "Tricolore rosso-bianco-blu con lo stemma della Repubblica al dritto (1842–1954).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/py-hist.html',
  },
  {
    entity_id: 'PAR_1954',
    match_codes: ['PAR', 'PY', 'PRY', 'PARAGUAY', 'PAR_1954'],
    common_name: 'Repubblica del Paraguay',
    historical_name: 'República del Paraguay (1954–1988)',
    valid_from: '1954-07-15',
    valid_to: '1988-05-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Paraguay_(1954–1988).svg',
    wikidata_item_id: 'Q733',
    license: 'Public Domain',
    historical_rationale: "Tricolore rosso-bianco-blu con la nuova configurazione grafica dello stemma nazionale paraguaiano e dei rami di palma e ulivo adottata il 15 luglio 1954 (in vigore fino al 1988).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/py-hist.html',
  },
  {
    entity_id: 'URU',
    match_codes: ['URU', 'UY', 'URY', 'URUGUAY'],
    common_name: 'Repubblica Orientale dell\'Uruguay',
    historical_name: 'República Oriental del Uruguay',
    valid_from: '1830-07-11',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Uruguay.svg',
    wikidata_item_id: 'Q77',
    license: 'Public Domain',
    historical_rationale: "Pabellón Nacional con nove fasce bianco-blu e Sol de Mayo dorato nel cantone.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/uy.html',
  },
  {
    entity_id: 'CUB',
    match_codes: ['CUB', 'CU', 'CUBA'],
    common_name: 'Repubblica di Cuba',
    historical_name: 'República de Cuba',
    valid_from: '1902-05-20',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cuba.svg',
    wikidata_item_id: 'Q241',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Stella Solitaria adottata ufficialmente all'indipendenza del 20 maggio 1902.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cu.html',
  },
  {
    entity_id: 'DOM',
    match_codes: ['DOM', 'DO', 'DOMINICAN_REPUBLIC', 'REPUBBLICA_DOMINICANA'],
    common_name: 'Repubblica Dominicana',
    historical_name: 'República Dominicana',
    valid_from: '1844-11-06',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Dominican_Republic.svg',
    wikidata_item_id: 'Q786',
    license: 'Public Domain',
    historical_rationale: "Croce bianca tra quarti blu e rossi caricata dello stemma nazionale dominicano.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/do.html',
  },
  {
    entity_id: 'HAI_1859',
    match_codes: ['HAI', 'HT', 'HTI', 'HAITI'],
    common_name: 'Repubblica di Haiti',
    historical_name: 'République d\'Haïti (Bicolore Blu-Rosso 1859–1964)',
    valid_from: '1859-01-15',
    valid_to: '1964-06-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Haiti_(1820–1849,_1859–1964).svg',
    wikidata_item_id: 'Q790',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale blu e rosso con lo stemma haitiano su pannello bianco (prima del cambio nero-rosso di Duvalier nel giugno 1964).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ht-hist.html',
  },
  {
    entity_id: 'HAI_1964',
    match_codes: ['HAI', 'HT', 'HTI', 'HAITI', 'HAI_1964'],
    common_name: 'Repubblica di Haiti (Regime Duvalier · 1964–1986)',
    historical_name: 'République d\'Haïti (Costituzione Duvalier del 21 Giugno 1964 — Nero-Rosso Verticale)',
    valid_from: '1964-06-21',
    valid_to: '1986-02-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Haiti_(1964–1986).svg',
    wikidata_item_id: 'Q790',
    license: 'Public Domain',
    historical_rationale: "Sancita dalla Costituzione duvalierista del 21 giugno 1964 (dopo l'autoproclamazione di François 'Papa Doc' Duvalier a Presidente a vita): sostituisce l'orizzontale blu-rosso con il bicolore verticale nero all'asta e rosso al battente (richiamando i colori del 1805 di Dessalines e l'ideologia noiriste), con bandierine nere-rosse nello stemma privo di berretto frigio.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ht-1964.html',
  },
  {
    entity_id: 'GTM',
    match_codes: ['GTM', 'GT', 'GUATEMALA'],
    common_name: 'Repubblica del Guatemala',
    historical_name: 'República de Guatemala',
    valid_from: '1871-08-17',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guatemala.svg',
    wikidata_item_id: 'Q774',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale azzurro-bianco-azzurro con lo stemma del Quetzal e della pergamena 'Libertad 15 de Septiembre de 1821'.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gt.html',
  },
  {
    entity_id: 'SLV',
    match_codes: ['SLV', 'SV', 'EL_SALVADOR'],
    common_name: 'Repubblica di El Salvador',
    historical_name: 'República de El Salvador',
    valid_from: '1912-05-17',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_El_Salvador.svg',
    wikidata_item_id: 'Q792',
    license: 'Public Domain',
    historical_rationale: "Tricolore centroamericano blu-bianco-blu con lo stemma dei cinque vulcani.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sv.html',
  },
  {
    entity_id: 'HND',
    match_codes: ['HND', 'HN', 'HON', 'HONDURAS'],
    common_name: 'Repubblica dell\'Honduras',
    historical_name: 'República de Honduras',
    valid_from: '1866-02-16',
    valid_to: '2022-01-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Honduras_(1949–2022).svg',
    wikidata_item_id: 'Q783',
    license: 'Public Domain',
    historical_rationale: "Banda blu-bianco-blu con cinque stelle a cinque punte (Decreto 1866 / conferma Decreto n. 29 del 18 gennaio 1949): negli anni '30 (incluso il 1936) le autorità onduregne impiegavano storicamente la tonalità blu scuro fino alla riforma cromatica turchese del 2022.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hn.html',
  },
  {
    entity_id: 'NIC_1896',
    match_codes: ['NIC_1896', 'NIC', 'NI', 'NICARAGUA'],
    common_name: 'Repubblica del Nicaragua (1896–1908)',
    historical_name: 'República de Nicaragua (1896–1908 · Pre-Decreto 4 Set 1908)',
    valid_from: '1896-11-01',
    valid_to: '1908-09-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nicaragua_(1896–1908).svg',
    wikidata_item_id: 'Q811',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Nicaragua in vigore sotto il presidente José Santos Zelaya fino al decreto del 4 settembre 1908.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ni-1896.html',
  },
  {
    entity_id: 'NIC',
    match_codes: ['NIC', 'NI', 'NICARAGUA'],
    common_name: 'Repubblica del Nicaragua',
    historical_name: 'República de Nicaragua',
    valid_from: '1908-09-04',
    valid_to: '1971-08-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nicaragua_(1908–1971).svg',
    wikidata_item_id: 'Q811',
    license: 'Public Domain',
    historical_rationale: "Tricolore blu-bianco-blu con triangolo e arcobaleno storico adottato nel 1908.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ni.html',
  },
  {
    entity_id: 'NIC_1971',
    match_codes: ['NIC', 'NI', 'NICARAGUA', 'NIC_1971'],
    common_name: 'Repubblica del Nicaragua (Decreto 27 Agosto 1971)',
    historical_name: 'República de Nicaragua (Standardizzazione Vessillologica del 27 Agosto 1971)',
    valid_from: '1971-08-28',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nicaragua.svg',
    wikidata_item_id: 'Q184601',
    license: 'Public Domain',
    historical_rationale: "Con la Ley sobre Características y Uso de los Símbolos Patrios del 27 agosto 1971, il Nicaragua standardizza il tricolore nazionale (blu cobalto e bianco, proporzioni 3:5) e il disegno ufficiale dello stemma con i cinque vulcani, il berretto frigio radiante e l'arcobaleno.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ni.html',
  },
  {
    entity_id: 'CRI',
    match_codes: ['CRI', 'CR', 'CRC', 'COSTA_RICA'],
    common_name: 'Repubblica di Costa Rica',
    historical_name: 'República de Costa Rica (Bandera de Estado)',
    valid_from: '1906-11-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Costa_Rica_(state).svg',
    wikidata_item_id: 'Q800',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Costa Rica a cinque bande blu-bianco-rosso-bianco-blu con stemma nazionale dei sette astri e vulcani.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cr.html',
  },
  {
    entity_id: 'PAN',
    match_codes: ['PAN', 'PA', 'PANAMA'],
    common_name: 'Repubblica di Panama',
    historical_name: 'República de Panamá',
    valid_from: '1903-11-03',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Panama.svg',
    wikidata_item_id: 'Q804',
    license: 'Public Domain',
    historical_rationale: "Inquartato bianco con stella blu, rosso, blu e bianco con stella rossa (Legge 64 del 1904).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pa.html',
  },
  // GIUGNO 1949: NUOVE ENTITÀ STATALI VERIFICATE (RFT / BRD & STATO DEL VIETNAM)
  {
    entity_id: 'BRD_1949',
    match_codes: ['BRD', 'RFT', 'FRG', 'WEST_GERMANY', 'GERMANIA_OVEST', 'BUNDESREPUBLIK_DEUTSCHLAND'],
    common_name: 'Repubblica Federale Tedesca (Germania Ovest)',
    historical_name: 'Bundesrepublik Deutschland (Grundgesetz — Bonn, 23 Maggio 1949)',
    valid_from: '1949-05-23',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany.svg',
    wikidata_item_id: 'Q713750',
    license: 'Public Domain',
    historical_rationale: "Tricolore nero-rosso-oro in proporzioni 3:5 sancito dall'Art. 22 della Legge Fondamentale (Grundgesetz) promulgata a Bonn il 23 maggio 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de.html',
  },
  {
    entity_id: 'SVN_1949',
    match_codes: ['SVN', 'QGVN', 'STATE_OF_VIETNAM', 'STATO_DEL_VIETNAM', 'QUOC_GIA_VIET_NAM', 'BAO_DAI_VIETNAM', 'RVN', 'REPUBLIC_OF_VIETNAM', 'VNCH'],
    common_name: 'Stato del Vietnam / Repubblica del Vietnam',
    historical_name: 'Quốc gia Việt Nam (1949–1955) -> Việt Nam Cộng hòa (Repubblica del Vietnam, 26 Ottobre 1955)',
    valid_from: '1949-06-02',
    valid_to: '1975-04-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Vietnam.svg',
    wikidata_item_id: 'Q1193879',
    license: 'Public Domain',
    historical_rationale: "Bandiera nazionale giallo oro (#FFDA00) con tre bande orizzontali rosse (#DA251D, Cờ vàng ba sọc đỏ) adottata nello Stato del Vietnam di Bảo Đại (giugno 1949) e confermata ufficialmente come bandiera della Repubblica del Vietnam proclamata da Ngô Đình Diệm il 26 ottobre 1955.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vn-south.html',
  },

  // REPUBBLICA POPOLARE CINESE — RPC (1° ottobre 1949: Bandiera Rossa a Cinque Stelle)
  {
    entity_id: 'PRC_1949',
    match_codes: ['CCP_CHI', 'CCP', 'PRC', 'RPC', 'CHINA_PRC', 'PEOPLES_REPUBLIC_OF_CHINA'],
    common_name: 'Repubblica Popolare Cinese (RPC)',
    historical_name: 'Zhōnghuá Rénmín Gònghéguó (Proclamazione di Mao Zedong — 1° Ottobre 1949)',
    valid_from: '1949-10-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_People's_Republic_of_China.svg",
    wikidata_item_id: 'Q148',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa a cinque stelle gialle (Wǔxīng Hóngqí), disegnata da Zeng Liansong e issata per la prima volta in Piazza Tiananmen a Pechino il 1° ottobre 1949 alla proclamazione della RPC.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn.html',
  },

  // REPUBBLICA DEMOCRATICA TEDESCA — GERMANIA EST (7 ottobre 1949 – 30 settembre 1959: senza emblema)
  {
    entity_id: 'DDR_1949',
    match_codes: ['DDR', 'DDR_1949', 'RDT', 'GDR', 'EAST_GERMANY', 'GERMANIA_EST', 'DEUTSCHE_DEMOKRATISCHE_REPUBLIK'],
    common_name: 'Repubblica Democratica Tedesca (Germania Est)',
    historical_name: 'Deutsche Demokratische Republik (7 Ottobre 1949 – 30 Settembre 1959 — Tricolore senza emblema)',
    valid_from: '1949-10-07',
    valid_to: '1959-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany.svg',
    wikidata_item_id: 'Q16957',
    license: 'Public Domain',
    historical_rationale: "Dal 7 ottobre 1949 fino al 1° ottobre 1959 la RDT/DDR adottò il tricolore nero-rosso-oro senza alcuno stemma centrale (l'emblema con martello, compasso e spighe venne aggiunto solo con la legge del 1° ottobre 1959).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de_ddr49.html',
  },
  // REPUBBLICA DEMOCRATICA TEDESCA — GERMANIA EST (1° ottobre 1959 – 2 ottobre 1990: legge sull'emblema di Stato sulla bandiera)
  {
    entity_id: 'DDR_1959',
    match_codes: ['DDR', 'DDR_1959', 'RDT', 'GDR', 'EAST_GERMANY', 'GERMANIA_EST', 'DEUTSCHE_DEMOKRATISCHE_REPUBLIK'],
    common_name: 'Repubblica Democratica Tedesca (Germania Est)',
    historical_name: 'Deutsche Demokratische Republik (Legge 1° Ottobre 1959 — Schwarz-Rot-Gold con Hammer, Zirkel und Ährenkranz)',
    valid_from: '1959-10-01',
    valid_to: '1990-10-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_East_Germany.svg',
    wikidata_item_id: 'Q16957',
    license: 'Public Domain',
    historical_rationale: "Con la legge del 1° ottobre 1959 di modifica alla legge sull'emblema e la bandiera di Stato, la RDT/DDR caricò il centro del tricolore nero-rosso-oro (3:5) con lo stemma socialista adottato nel 1955: martello (classe operaia), compasso (intellighenzia) e corona di spighe di segale avvolta da un nastro nero-rosso-oro (contadini), differenziando formalmente il vessillo da quello della RFT.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de_ddr.html',
  },

  // REPUBBLICA POPOLARE UNGHERESE — RÁKOSI COAT OF ARMS (20 agosto 1949 – 1956)
  {
    entity_id: 'HUN_1949',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'UNGHERIA', 'MAGYAR_NEPKOZTARSASAG', 'HUNGARIAN_PEOPLES_REPUBLIC'],
    common_name: 'Repubblica Popolare Ungherese',
    historical_name: 'Magyar Népköztársaság (Costituzione del 20 Agosto 1949 — Stemma di Rákosi)',
    valid_from: '1949-08-20',
    valid_to: '1956-10-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary_(1949-1956).svg',
    wikidata_item_id: 'Q43310',
    license: 'Public Domain',
    historical_rationale: "Tricolore rosso-bianco-verde caricato dello stemma socialista di Rákosi (stella rossa, spighe di grano, martello e spiga d'oro), adottato il 20 agosto 1949 con la Costituzione della Repubblica Popolare Ungherese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu_1949.html',
  },
  {
    entity_id: 'HUN_1956',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'UNGHERIA', 'MAGYAR_NEPKOZTARSASAG', 'HUNGARIAN_PEOPLES_REPUBLIC', 'HUN_1956'],
    common_name: 'Repubblica Popolare Ungherese',
    historical_name: "Magyar Népköztársaság (Tricolore Rosso-Bianco-Verde — Formalizzato dalla Legge II del 23 Maggio 1957)",
    valid_from: '1956-10-23',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary.svg',
    wikidata_item_id: 'Q43310',
    license: 'Public Domain',
    historical_rationale: "Dopo la Rivoluzione ungherese del 23 ottobre 1956 (simboleggiata dal ritaglio dello stemma Rákosi al centro del vessillo), il governo di János Kádár emana la Legge II del 23 maggio 1957 che formalizza costituzionalmente il tricolore rosso-bianco-verde privo di stemma al centro (adottando il nuovo stemma di Stato 'stemma Kádár' solo per uso ufficiale/governativo, mai reinserito stabilmente nella bandiera nazionale).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu.html',
  },

  // DOMINION DEL GHANA (Indipendenza: 6 marzo 1957)
  {
    entity_id: 'GHA_1957',
    match_codes: ['GHA', 'GH', 'GHANA', 'DOMINION_OF_GHANA', 'GHA_1957'],
    common_name: 'Dominion del Ghana',
    historical_name: 'Dominion / Republic of Ghana (1957–1963 — Tricolore Panafricano Rosso-Oro-Verde)',
    valid_from: '1957-03-06',
    valid_to: '1963-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ghana.svg',
    wikidata_item_id: 'Q117',
    license: 'Public Domain',
    historical_rationale: "Disegnata da Theodosia Okoh e issata il 6 marzo 1957 all'indipendenza del Ghana (fusione della Colonia della Costa d'Oro e del Togo Britannico): tricolore orizzontale rosso, oro e verde con stella nera a cinque punte (Black Star of African Freedom) al centro della banda gialla.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gh.html',
  },
  {
    entity_id: 'GHA_1964',
    match_codes: ['GHA', 'GH', 'GHANA', 'GHA_1964'],
    common_name: 'Repubblica del Ghana (CPP 1964–1966)',
    historical_name: 'Republic of Ghana — One-Party CPP Regime (1° Gennaio 1964 – 27 Febbraio 1966)',
    valid_from: '1964-01-01',
    valid_to: '1966-02-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ghana_(1964–1966).svg',
    wikidata_item_id: 'Q117',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato monopartitica adottata dal 1° gennaio 1964 da Kwame Nkrumah (i colori rosso, bianco e verde del Convention People's Party con la stella nera al centro). Abolita dalla giunta militare NLC del gen. Ankrah dopo il golpe del 24 febbraio 1966.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gh-1964.html',
  },
  {
    entity_id: 'GHA_1966',
    match_codes: ['GHA', 'GH', 'GHANA', 'GHA_1966'],
    common_name: 'Repubblica del Ghana (Ripristino NLC 1966 & Seconda Repubblica Set 1969)',
    historical_name: 'Republic of Ghana — Restoration of 1957 Gold-Stripe Tricolor (dal 28 Feb 1966 / Seconda Repubblica Set 1969)',
    valid_from: '1966-02-28',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ghana.svg',
    wikidata_item_id: 'Q117',
    license: 'Public Domain',
    historical_rationale: "Dopo la parentesi monopartitica CPP con fascia centrale bianca (1964–24 feb 1966), il tricolore nazionale originale rosso (#CE1126) – giallo oro (#FCD116) – verde (#006B3F) con stella nera a cinque punte viene ripristinato il 28 febbraio 1966 dalla giunta NLC e solennemente confermato nel settembre 1969 al ritorno al governo civile con la Seconda Repubblica di Kofi Abrefa Busia.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gh.html',
  },

  // REPUBBLICA / REPUBBLICA DEMOCRATICA DEL SUDAN (1° gennaio 1956 – 19 maggio 1970)
  {
    entity_id: 'SUD_1956',
    match_codes: ['SUD', 'SDN', 'SD', 'SUDAN', 'REPUBLIC_OF_SUDAN', 'SUD_1956'],
    common_name: 'Repubblica / Rep. Democratica del Sudan (1956 – Mag 1970)',
    historical_name: 'Jumhūriyyat as-Sūdān (Tricolore 1956–1970 mantenuto dopo il Golpe Nimeiry del 25 Mag 1969)',
    valid_from: '1956-01-01',
    valid_to: '1970-05-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sudan_(1956–1970).svg',
    wikidata_item_id: 'Q1049',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera nazionale del Sudan sovrano issata il 1° gennaio 1956: tricolore orizzontale blu (#0072C6), giallo (#FCD116) e verde (#007A3D). Rimane pienamente in vigore anche dopo il golpe militare del Col. Jaafar Nimeiry (25 maggio 1969, Repubblica Democratica del Sudan) fino al 20 maggio 1970, quando sarà sostituita dal tricolore panarabo con triangolo verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sd_1956.html',
  },

  // IMPERO SCERIFFIANO DEL MAROCCO (Sovranità ripristinata: 2 marzo / 7 aprile 1956)
  {
    entity_id: 'MAR_1956',
    match_codes: ['MAR', 'MA', 'MOR', 'MOROCCO', 'MAROCCO', 'MAR_1956'],
    common_name: 'Marocco',
    historical_name: 'Impero Sceriffiano del Marocco (Sovranità Ripristinata — 2 Marzo / 7 Aprile 1956)',
    valid_from: '1956-03-02',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Morocco.svg',
    wikidata_item_id: 'Q1028',
    license: 'Public Domain',
    historical_rationale: "Con la Dichiarazione congiunta franco-marocchina del 2 marzo 1956 e l'accordo ispano-marocchino del 7 aprile 1956 (integrati da Tangeri il 29 ottobre 1956), il vessillo nazionale rosso vivo (#C1272D) con il Sigillo di Salomone verde (#006233) al centro viene ripristinato su tutto il Marocco sovrano unificato sotto il Sultano Mohammed V.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma.html',
  },

  // REGNO DI TUNISIA (Indipendenza: 20 marzo 1956 – 2 luglio 1999 pre-standardizzazione legge organica)
  {
    entity_id: 'TUN_1956',
    match_codes: ['TUN', 'TN', 'TUNISIA', 'KINGDOM_OF_TUNISIA', 'TUN_1956'],
    common_name: 'Regno di Tunisia',
    historical_name: 'Regno di Tunisia (Al-Mamlakah at-Tūnisiyyah — Indipendenza del 20 Marzo 1956)',
    valid_from: '1956-03-20',
    valid_to: '1999-07-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tunisia.svg',
    wikidata_item_id: 'Q948',
    license: 'Public Domain',
    historical_rationale: "Con il Protocollo franco-tunisino del 20 marzo 1956 che sancisce l'indipendenza del Regno di Tunisia (Muhammad VIII al-Amin Bey e Primo Ministro Habib Bourguiba), la bandiera nazionale rossa (#E70013) con disco bianco, mezzaluna e stella rossa a cinque punte torna a sventolare sovrana priva di insegne coloniali francesi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tn.html',
  },

  // STATI UNITI D'INDONESIA — REPUBLIK INDONESIA SERIKAT (27 dicembre 1949 – 16 agosto 1950)
  {
    entity_id: 'RIS_1949',
    match_codes: ['RIS', 'IDN', 'INDONESIA', 'REPUBLIK_INDONESIA_SERIKAT', 'UNITED_STATES_OF_INDONESIA'],
    common_name: 'Stati Uniti d\'Indonesia (RIS)',
    historical_name: 'Republik Indonesia Serikat (Trasferimento di Sovranità — 27 Dicembre 1949)',
    valid_from: '1949-12-27',
    valid_to: '1950-08-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Indonesia.svg',
    wikidata_item_id: 'Q252',
    license: 'Public Domain',
    historical_rationale: "Sang Saka Merah-Putih confermata come bandiera sovrana della federazione degli Stati Uniti d'Indonesia (RIS) dal trasferimento di sovranità del 27 dicembre 1949 fino alla dissoluzione della federazione il 17 agosto 1950.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id.html',
  },

  // REPUBBLICA D'INDONESIA — STATO UNITARIO (17 agosto 1950)
  {
    entity_id: 'IDN_UNITARY_1950',
    match_codes: ['IDN', 'INA', 'INDONESIA', 'REPUBLIK_INDONESIA'],
    common_name: 'Repubblica d\'Indonesia (Stato Unitario)',
    historical_name: 'Republik Indonesia (Sang Saka Merah-Putih — Stato Unitario dal 17 Agosto 1950)',
    valid_from: '1950-08-17',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Indonesia.svg',
    wikidata_item_id: 'Q252',
    license: 'Public Domain',
    historical_rationale: "Con la Costituzione Provvisoria del 17 agosto 1950 viene sciolta la federazione degli Stati Uniti d'Indonesia (RIS) e aboliti gli Stati federati (NST e NIT); il bicolore Sang Saka Merah-Putih diventa l'insegna unica dell'intero Stato unitario.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id.html',
  },

  // REGNO DEL LAOS — STATO ASSOCIATO NELL'UNIONE FRANCESE (19 luglio 1949)
  {
    entity_id: 'LAO_1949',
    match_codes: ['LAO', 'LAOS', 'KINGDOM_OF_LAOS', 'REGNO_DEL_LAOS'],
    common_name: 'Regno del Laos',
    historical_name: 'Kingdom of Laos (Stato Associato nell\'Unione Francese — Convenzione 19 Luglio 1949)',
    valid_from: '1949-07-19',
    valid_to: '1975-12-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Laos_(1952–1975).svg',
    wikidata_item_id: 'Q870055',
    license: 'Public Domain',
    historical_rationale: "Bandiera cremisi con l'elefante bianco a tre teste Erawan sormontato dal parasole reale su piedistallo a cinque gradini, vessillo ufficiale del Regno del Laos riconosciuto Stato Associato nell'Unione Francese dalla Convenzione del 19 luglio 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/la_k.html',
  },

  // REGNO DI CAMBOGIA — STATO ASSOCIATO NELL'UNIONE FRANCESE (8 novembre 1949 – 8 novembre 1953)
  {
    entity_id: 'CAM_1949',
    match_codes: ['CAM', 'KHM', 'CAMBODIA', 'CAMBOGIA', 'KINGDOM_OF_CAMBODIA'],
    common_name: 'Regno di Cambogia',
    historical_name: 'Kingdom of Cambodia (Stato Associato nell\'Unione Francese — Trattato 8 Novembre 1949)',
    valid_from: '1949-11-08',
    valid_to: '1953-11-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia.svg',
    wikidata_item_id: 'Q2638486',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale blu-rosso-blu caricato dell'effigie bianca di Angkor Wat, bandiera del Regno di Cambogia riconosciuto Stato Associato nell'Unione Francese con il trattato franco-cambogiano dell'8 novembre 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh.html',
  },

  // REGNO DI CAMBOGIA — STATO PIENAMENTE SOVRANO (9 novembre 1953)
  {
    entity_id: 'CAM_SOVEREIGN_1953',
    match_codes: ['CAM', 'KHM', 'CAMBODIA', 'CAMBOGIA', 'KINGDOM_OF_CAMBODIA'],
    common_name: 'Regno di Cambogia (Piena Sovranità)',
    historical_name: 'Kingdom of Cambodia (Stato Pienamente Sovrano — Indipendenza Effettiva 9 Novembre 1953)',
    valid_from: '1953-11-09',
    valid_to: '1970-10-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia.svg',
    wikidata_item_id: 'Q2638486',
    license: 'Public Domain',
    historical_rationale: "Con il trasferimento completo dei poteri militari e giudiziari il 9 novembre 1953 a seguito della crociata reale di Norodom Sihanouk, la bandiera blu-rosso-blu con Angkor Wat a tre torri diviene vessillo pienamente sovrano del Regno di Cambogia indipendente.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh.html',
  },

  // REPUBBLICA DI COREA — STANDARDIZZAZIONE TAEGEUKGI (15 ottobre 1949)
  {
    entity_id: 'ROK_1949',
    match_codes: ['ROK', 'KR', 'KOR', 'SOUTH_KOREA', 'COREA_DEL_SUD'],
    common_name: 'Repubblica di Corea (Corea del Sud)',
    historical_name: 'Daehan Minguk (Taegeukgi standardizzato — 15 Ottobre 1949)',
    valid_from: '1949-10-15',
    valid_to: '1984-02-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Korea_(1949–1984).svg',
    wikidata_item_id: 'Q884',
    license: 'Public Domain',
    historical_rationale: "Standardizzazione geometrica ufficiale del Taegeukgi promulgata dal governo di Seul il 15 ottobre 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kr.html',
  },

  // STATO DELL'INDONESIA ORIENTALE — NEGARA INDONESIA TIMUR (24 dicembre 1946 – 17 agosto 1950)
  {
    entity_id: 'NIT_1946',
    match_codes: ['NIT', 'NEGARA_INDONESIA_TIMUR', 'STATE_OF_EAST_INDONESIA'],
    common_name: 'Stato dell\'Indonesia Orientale (NIT)',
    historical_name: 'Negara Indonesia Timur (24 Dicembre 1946 – 17 Agosto 1950)',
    valid_from: '1946-12-24',
    valid_to: '1950-08-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_State_of_East_Indonesia.svg',
    wikidata_item_id: 'Q1344845',
    license: 'Public Domain',
    historical_rationale: "Quattro bande orizzontali rosso, bianco, blu e verde dello Stato federale dell'Indonesia Orientale (NIT) con capitale Makassar.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-nit.html',
  },

  // AMMINISTRAZIONE FIDUCIARIA ITALIANA DELLA SOMALIA — AFIS (1° aprile 1950)
  {
    entity_id: 'AFIS_1950',
    match_codes: ['AFIS', 'SOM_AFIS', 'TRUST_TERRITORY_OF_SOMALILAND', 'AMMINISTRAZIONE_FIDUCIARIA_ITALIANA_DELLA_SOMALIA'],
    common_name: 'Amministrazione Fiduciaria Italiana della Somalia (AFIS)',
    historical_name: 'Trust Territory of Somaliland under Italian Administration (AFIS — Bandiera ONU & Tricolore Italiano, 1° Aprile 1950)',
    valid_from: '1950-04-01',
    valid_to: '1960-06-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_Nations.svg',
    wikidata_item_id: 'Q1642095',
    license: 'Public Domain',
    historical_rationale: "Dal 1° aprile 1950 nell'Amministrazione Fiduciaria Italiana della Somalia (mandato ONU decennale) vengono esposte congiuntamente la bandiera delle Nazioni Unite e il Tricolore della Repubblica Italiana.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/so-afis.html',
  },

  // REPUBBLICA DELLE MOLUCCHE MERIDIONALI — RMS (25 aprile 1950)
  {
    entity_id: 'RMS_1950',
    match_codes: ['RMS', 'REPUBLIK_MALUKU_SELATAN', 'SOUTH_MOLUCCAS', 'MOLUCCHE_MERIDIONALI'],
    common_name: 'Repubblica delle Molucche Meridionali (RMS)',
    historical_name: 'Republik Maluku Selatan (Benang Raja — Proclamata ad Ambon il 25 Aprile 1950)',
    valid_from: '1950-04-25',
    valid_to: '1963-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Moluccas.svg',
    wikidata_item_id: 'Q738694',
    license: 'Public Domain',
    historical_rationale: "Benang Raja a quattro strisce verticali blu, bianco, verde sul lato dell'asta e ampio campo rosso sul battente (1:2:1:6), issata dalla Repubblica delle Molucche Meridionali ad Ambon il 25 aprile 1950.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-rms.html',
  },

  // FEDERAZIONE DELLA MALESIA — 11 STRISCE E STELLA A 11 PUNTE (26 maggio 1950 – 15 settembre 1963; Sovrana dal 31 agosto 1957)
  {
    entity_id: 'MAL_FED_1950',
    match_codes: ['MAL', 'FOM', 'FEDERATION_OF_MALAYA', 'FEDERAZIONE_DELLA_MALESIA', 'PERSEKUTUAN_TANAH_MELAYU'],
    common_name: 'Federazione della Malesia (1950–1963)',
    historical_name: 'Federation of Malaya / Persekutuan Tanah Melayu (11 Strisce & Stella a 11 Punte — Sovrana dal 31 Agosto 1957)',
    valid_from: '1950-05-26',
    valid_to: '1963-09-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Malaya_(1950–1963).svg',
    wikidata_item_id: 'Q1479726',
    license: 'Public Domain',
    historical_rationale: "Bandiera originale della Federazione della Malesia adottata il 19 maggio 1950 e innalzata come vessillo nazionale pienamente sovrano il 31 agosto 1957 (Hari Merdeka): 11 strisce alternate rosse e bianche e stella a 11 punte giallo oro con mezzaluna su cantone blu scuro (le 14 strisce/punte arrivano solo il 16 settembre 1963).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my_1950.html',
  },

  // COMANDO DELLE NAZIONI UNITE IN COREA — UNC (7 luglio 1950+)
  {
    entity_id: 'UNC_1950',
    match_codes: ['UNC', 'ROK_UNC', 'UN_COMMAND_KOREA', 'COMANDO_ONU_COREA'],
    common_name: 'Comando delle Nazioni Unite in Corea (UNC)',
    historical_name: 'United Nations Command Korea (Risoluzione ONU 84 del 7 Luglio 1950 · Armistizio DMZ 1953+)',
    valid_from: '1950-07-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_United_Nations.svg',
    wikidata_item_id: 'Q482411',
    license: 'Public Domain',
    historical_rationale: "Istituito con la Risoluzione 84 del Consiglio di Sicurezza ONU del 7 luglio 1950 sotto comando statunitense a fianco della Repubblica di Corea durante la Guerra di Corea (1950–1953) e mantenuto permanentemente in vigore dopo l'Armistizio di Panmunjom (27 luglio 1953) come comando congiunto garante della Zona Demilitarizzata (DMZ) lungo il 38° parallelo.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/uno.html',
  },
  // NAZIONI UNITE — BANDIERA UFFICIALE ONU & AMMINISTRAZIONI FIDUCIARIE (20 ottobre 1947+)
  {
    entity_id: 'UN_1947',
    match_codes: ['UN', 'ONU', 'UN_1947', 'UNITED_NATIONS', 'UNTAET', 'UNMIK'],
    common_name: 'Organizzazione delle Nazioni Unite (ONU)',
    historical_name: 'United Nations / ONU (Risoluzione Assemblea Generale 167 (II) del 20 Ottobre 1947)',
    valid_from: '1947-10-20',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_Nations.svg',
    wikidata_item_id: 'Q189524',
    license: 'Public Domain',
    historical_rationale: "Adozione ufficiale dell'emblema ONU in campo azzurro chiaro (#5b92e5) con planisfero in proiezione azimutale equidistante centrato sul Polo Nord racchiuso da due rami d'ulivo (Risoluzione A/RES/167 (II), 20 ottobre 1947). Esposta congiuntamente alle bandiere delle potenze amministratrici nei Territori Fiduciari ONU (Trust Territories) ai sensi della Risoluzione 325 (IV) del 15 novembre 1949 (Nuova Guinea, Samoa, Ruanda-Urundi, Tanganica, Camerun, Togo, Isole del Pacifico).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/uno.html',
  },

  // REGNO UNITO DI LIBIA (24 dicembre 1951 – 6 novembre 1969) & REPUBBLICA ARABA LIBICA (7 novembre 1969 – 1972)
  {
    entity_id: 'LBY_1951',
    match_codes: ['LBY', 'LY', 'LIBYA', 'LIBIA', 'UNITED_KINGDOM_OF_LIBYA', 'REGNO_UNITO_DI_LIBIA', 'KINGDOM_OF_LIBYA', 'REGNO_DI_LIBIA'],
    common_name: 'Regno Unito di Libia',
    historical_name: 'Al-Mamlakah al-Lībiyyah al-Muttaḥidah (Regno Unito di Libia — Costituzione del 7 Ottobre 1951, Indipendenza del 24 Dicembre 1951 – 6 Novembre 1969)',
    valid_from: '1951-12-24',
    valid_to: '1969-11-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Libya_(1951–1969).svg',
    wikidata_item_id: 'Q31454',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso (#e70013), nero (#000000, altezza doppia 1:2:1) e verde (#239e46) con crescente lunare e stella bianca a cinque punte al centro (proporzioni 1:2): adottata dalla Costituzione federale del 7 ottobre 1951 e issata ufficialmente il 24 dicembre 1951 sotto Re Idris I fino alla Rivoluzione del 1° settembre / adozione del nuovo vessillo il 7 novembre 1969.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ly_1951.html',
  },
  {
    entity_id: 'LBY_1969',
    match_codes: ['LBY', 'LY', 'LIBYA', 'LIBIA', 'LIBYAN_ARAB_REPUBLIC', 'REPUBBLICA_ARABA_LIBICA', 'LBY_1969'],
    common_name: 'Repubblica Araba Libica (1969–1972)',
    historical_name: 'Al-Jumhūriyyah al-ʻArabiyyah al-Lībiyyah (Rivoluzione del 1° Settembre · Vessillo del 7 Novembre 1969 – 1972)',
    valid_from: '1969-11-07',
    valid_to: '1971-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Libya_(1969–1972).svg',
    wikidata_item_id: 'Q31454',
    license: 'Public Domain',
    historical_rationale: "Adottata il 7 novembre 1969 dal Consiglio del Comando della Rivoluzione guidato dal Col. Muammar Gheddafi dopo la deposizione di Re Idris I (1° settembre 1969): tricolore orizzontale panarabo della Liberazione Araba rosso (#CE1126), bianco (#FFFFFF) e nero (#000000) in proporzioni 1:2, privo di stemmi o stelle fino all'introduzione del Falco di Quraish della Federazione delle Repubbliche Arabe nel gennaio 1972.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ly-1969.html',
  },

  // ERITREA AUTONOMA — FEDERAZIONE DI ETIOPIA ED ERITREA (15 settembre 1952 – 14 novembre 1962)
  {
    entity_id: 'ERI_1952',
    match_codes: ['ERI', 'ERITREA', 'ERITREA_AUTONOMA', 'AUTONOMOUS_ERITREA', 'FEDERATION_OF_ETHIOPIA_AND_ERITREA', 'ERI_1952'],
    common_name: 'Eritrea Autonoma (Federazione di Etiopia ed Eritrea)',
    historical_name: 'Regione Autonoma Federata dell\'Eritrea — Federazione di Etiopia ed Eritrea (Risoluzione ONU 390 A(V), 15 Settembre 1952)',
    valid_from: '1952-09-15',
    valid_to: '1962-11-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Eritrea_(1952-1961).svg',
    wikidata_item_id: 'Q1400200',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'Eritrea autonoma nella Federazione di Etiopia ed Eritrea adottata dalla Costituzione eritrea ed entrata in vigore il 15 settembre 1952: campo interamente azzurro chiaro / blu ONU (#4189DD) con al centro un emblema verde (#1EB53A) raffigurante un ramo d'ulivo verticale circondato da una ghirlanda di due rami d'ulivo (proporzioni 2:3). Sostituisce l'insegna della British Military Administration mentre l'Impero d'Etiopia mantiene il tricolore con il Leone di Giuda.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/er_1952.html',
  },

  // STATO LIBERO ASSOCIATO DI PORTO RICO — COMMONWEALTH (24–25 luglio 1952 – 1995)
  {
    entity_id: 'PRI_1952',
    match_codes: ['PRI', 'PR', 'PUERTO_RICO', 'PORTO_RICO', 'ESTADO_LIBRE_ASOCIADO_DE_PUERTO_RICO', 'COMMONWEALTH_OF_PUERTO_RICO', 'PRI_1952'],
    common_name: 'Stato Libero Associato di Porto Rico',
    historical_name: 'Estado Libre Asociado de Puerto Rico (Costituzione del 25 Luglio 1952)',
    valid_from: '1952-07-24',
    valid_to: '1995-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Puerto_Rico_(1952–1995).svg',
    wikidata_item_id: 'Q1183',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale dell'Estado Libre Asociado de Puerto Rico adottata il 24–25 luglio 1952 con l'entrata in vigore della Costituzione del Commonwealth: cinque strisce orizzontali alternate rosse (#ED0000, 3 strisce) e bianche (#FFFFFF, 2 strisce) con triangolo equilatero blu intenso (#0050F0, tonalità ufficiale 1952–1995) sul lato dell'asta contenente una stella bianca a cinque punte (proporzioni 2:3), issata accanto alla bandiera degli Stati Uniti.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pr.html',
  },

  // FEDERAZIONE DI RHODESIA E NYASALAND — FEDERAZIONE CENTRAFRICANA (7 settembre 1953 – 30 dicembre 1963)
  {
    entity_id: 'FRN_1953',
    match_codes: ['FRN', 'FRN_1953', 'RHODESIA_NYASALAND', 'FEDERATION_OF_RHODESIA_AND_NYASALAND', 'CENTRAL_AFRICAN_FEDERATION'],
    common_name: 'Federazione di Rhodesia e Nyasaland',
    historical_name: 'Federation of Rhodesia and Nyasaland (Blue Ensign con Stemma Federale — Adottata il 7 Settembre 1953)',
    valid_from: '1953-09-07',
    valid_to: '1963-12-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Rhodesia_and_Nyasaland_(1953–1963).svg',
    wikidata_item_id: 'Q654342',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica (1:2, campo blu #012169 e Union Jack nel cantone) caricata al battente dello stemma federale concesso il 22 luglio / 7 settembre 1953: sole d'oro nascente su azzurro (Nyasaland), leone passante rosso in campo oro (Rhodesia Meridionale) e pali ondati bianchi e neri (Rhodesia Settentrionale).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zw_fed.html',
  },

  // ISOLE FÆR ØER — MERKIÐ (Riconoscimento ufficiale britannico 25 aprile 1940 & Home Rule 23 marzo 1948)
  {
    entity_id: 'FO_1940',
    match_codes: ['FO_1940', 'FO', 'FAROE', 'MERKID'],
    common_name: 'Isole Fær Øer (Merkið)',
    historical_name: 'Isole Fær Øer — Merkið (Riconoscimento Ammiragliato Britannico 25 Apr 1940 & Home Rule Danese 23 Mar 1948)',
    valid_from: '1940-04-25',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'civil_merchant',
    file_name: 'Flag_of_the_Faroe_Islands.svg',
    license: 'Public Domain',
    historical_rationale: "Il 25 aprile 1940, durante l'occupazione britannica (Operazione Valentine), l'Ammiragliato britannico riconobbe ufficialmente il Merkið (croce nordica rossa bordata d'azzurro su fondo bianco) per le imbarcazioni faroesi; confermato poi dal Home Rule Act danese del 23 marzo 1948 come insegna della regione autonoma.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fo.html',
  },

  // ISOLE ÅLAND — BANDIERA UFFICIALE DELLA PROVINCIA AUTONOMA (3 aprile 1954)
  {
    entity_id: 'AX_1954',
    match_codes: ['AX_1954', 'AX', 'ALAND', 'ALAND_ISLANDS'],
    common_name: 'Isole Åland (Autonomia Finlandese)',
    historical_name: 'Landskapet Åland — Bandiera Ufficiale delle Isole Åland (3 Aprile 1954)',
    valid_from: '1954-04-03',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Åland.svg',
    license: 'Public Domain',
    historical_rationale: "Adottata ufficialmente dal Landsting delle Isole Åland ed issata per la prima volta a Mariehamn il 3 aprile 1954 sulla base della legge d'autonomia del 1951: croce nordica doppia giallo-oro e rossa in campo blu svedese-finlandese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ax.html',
  },

  // CITTÀ LIBERA DI DANZICA — STAATS- UND HANDELSFLAGGE (1920–1939)
  {
    entity_id: 'DANZIG_1920',
    match_codes: [
      'DANZIG',
      'DANZIG_1920',
      'DANZICA',
      'FREE_CITY_OF_DANZIG',
      'FREIE_STADT_DANZIG',
      'CITTA_LIBERA_DI_DANZICA',
      'WOLNE_MIASTO_GDANSK',
    ],
    common_name: 'Città Libera di Danzica (Freie Stadt Danzig)',
    historical_name: 'Freie Stadt Danzig — Staats- und Handelsflagge (Costituzione 1922, Art. 2)',
    valid_from: '1920-11-15',
    valid_to: '1939-08-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Free_City_of_Danzig.svg',
    wikidata_item_id: 'Q216173',
    license: 'Public Domain',
    historical_rationale:
      "Bandiera ufficiale statale e mercantile della Città Libera di Danzica (Freie Stadt Danzig), istituita il 15 novembre 1920 dal Trattato di Versailles e codificata dall'Articolo 2 della Costituzione (14 giugno 1922): campo rosso con due croci patenti d'argento sormontate da corona d'oro verso l'asta. Soppressa con l'annessione tedesca del 1° settembre 1939.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/',
  },

  // REPUBBLICHE BALTICHE INTERBELLICHE (ESTONIA, LETTONIA, LITUANIA)
  {
    entity_id: 'EST_1918',
    match_codes: ['EST', 'EE', 'ESTONIA'],
    common_name: 'Repubblica di Estonia',
    historical_name: 'Eesti Vabariik (Sinimustvalge)',
    valid_from: '1918-02-24',
    valid_to: '1940-06-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Estonia.svg',
    wikidata_item_id: 'Q191',
    license: 'Public Domain',
    historical_rationale: "Tricolore blu-nero-bianco in proporzioni 7:11 sancito ufficialmente dalla Repubblica di Estonia il 21 novembre 1918 (e Legge sulla Bandiera del 27 giugno 1922) fino all'occupazione sovietica del giugno 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ee.html',
  },
  {
    entity_id: 'LAT_1918',
    match_codes: ['LAT', 'LV', 'LVA', 'LATVIA', 'LETTONIA'],
    common_name: 'Repubblica di Lettonia',
    historical_name: 'Latvijas Republika',
    valid_from: '1918-11-18',
    valid_to: '1940-06-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Latvia.svg',
    wikidata_item_id: 'Q211',
    license: 'Public Domain',
    historical_rationale: "Vessillo rosso carminio con banda centrale bianca (proporzioni 2:1:2 su rapporto 1:2) istituito dal 1918 e codificato dalla Costituzione lettone fino all'occupazione sovietica del 17 giugno 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lv.html',
  },
  {
    entity_id: 'LIT_1918',
    match_codes: ['LIT', 'LT', 'LTU', 'LITHUANIA', 'LITUANIA'],
    common_name: 'Repubblica di Lituania (1918–1940)',
    historical_name: 'Lietuvos Respublika (Proporzioni Interbelliche 2:3)',
    valid_from: '1918-04-25',
    valid_to: '1940-06-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lithuania_(1918–1940).svg',
    wikidata_item_id: 'Q37',
    license: 'Public Domain',
    historical_rationale: "Tricolore giallo-verde-rosso della Prima Repubblica Lituana con le storiche proporzioni 2:3 del periodo 1918–1940 (diverse dal rapporto 3:5 introdotto solo nel 2004).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lt-1918.html',
  },

  // STATI & ENTITÀ DELL'ASIA ORIENTALE & CENTRALE NEL 1936–1945 (MANCIUKUÒ, MENGJIANG, XINJIANG, TANNU TUVA, CINA COLLABORAZIONISTA)
  {
    entity_id: 'MAN_1932',
    match_codes: ['MAN', 'MANCHUKUO', 'MANCHURIA', 'MANCIUKUO'],
    common_name: 'Impero del Grande Manciukuò',
    historical_name: 'Dà Mǎnzhōu Dìguó (Bandiera dei Cinque Colori, 1932–1945)',
    valid_from: '1932-03-01',
    valid_to: '1945-08-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Manchukuo.svg',
    wikidata_item_id: 'Q30623',
    license: 'Public Domain',
    historical_rationale: "Drappo giallo oro Manciù con cantone a quattro strisce orizzontali rosso, blu, bianco e nero ('Cinque Razze sotto un\'unica Unione'), ufficiale dal 1° marzo 1932 alla resa dell'agosto 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-manch.html',
  },
  {
    entity_id: 'MEJ_1936',
    match_codes: ['MEJ', 'MENGJIANG', 'MENKYO', 'MEJ_1936'],
    common_name: 'Governo Militare Mongolo (Mengjiang 1936–1937)',
    historical_name: 'Mongol Military Government (Principe Demchugdongrub, Maggio 1936 – Nov 1937)',
    valid_from: '1936-01-01',
    valid_to: '1937-11-21',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mongol_Military_Government_(1936-1937).svg',
    wikidata_item_id: 'Q700720',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera del movimento autonomo filonipponico di Demchugdongrub (Governo Militare Mongolo del Chahar, maggio 1936 – novembre 1937): drappo blu con quattro bande verticali rosso-giallo-bianco-nero sul cantone, precedente alla bandiera a sette strisce del Mengjiang unificato.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn_mengj.html',
  },
  {
    entity_id: 'MEJ_1937',
    match_codes: ['MEJ', 'MENGJIANG', 'MENKYO', 'MEJ_1937'],
    common_name: 'Mengjiang (Governo Autonomo Unito)',
    historical_name: 'Mengjiang United Autonomous Government (1937–1945)',
    valid_from: '1937-11-22',
    valid_to: '1945-08-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mengjiang.svg',
    wikidata_item_id: 'Q700720',
    license: 'Public Domain',
    historical_rationale: "Bandiera a strisce orizzontali giallo-blu-bianco con fascia centrale rossa adottata dal novembre 1937 e dal Governo Autonomo Unito del Mengjiang fino all'agosto 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn_mengj.html',
  },
  {
    entity_id: 'XIN_1933',
    match_codes: ['XIN', 'XINJIANG', 'SINKIANG'],
    common_name: 'Governo Provinciale dello Xinjiang (Sheng Shicai)',
    historical_name: 'Provincia dello Xinjiang — Insegna della Stella d\'Oro a Sei Punte (1933–1944)',
    valid_from: '1933-04-12',
    valid_to: '1944-09-30',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Xinjiang_(1933–1944).svg',
    wikidata_item_id: 'Q34800',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con stella dorata a sei punte simboleggiante le Sei Grandi Politiche del regime filo-sovietico di Sheng Shicai a Ürümqi (1933–1944).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-xinj.html',
  },
  {
    entity_id: 'TUV_1935',
    match_codes: ['TUV', 'TANNU_TUVA', 'TUVA'],
    common_name: 'Repubblica Popolare di Tannu Tuva (1935–1941)',
    historical_name: 'Tyva Arat Respublika (Vessillo 1935–1941)',
    valid_from: '1935-07-04',
    valid_to: '1941-06-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Tuvan_People's_Republic_(1935-1939).svg",
    wikidata_item_id: 'Q207299',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Repubblica Popolare di Tannu Tuva (1935–1941) su campo rosso con l'emblema nazionale del cavaliere nello sfondo montano-solare sormontato dalle lettere TAPR e stella rossa.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tuva.html',
  },
  {
    entity_id: 'TUV_1941',
    match_codes: ['TUV', 'TANNU_TUVA', 'TUVA', 'TUV_1941'],
    common_name: 'Repubblica Popolare di Tannu Tuva (1941–1943)',
    historical_name: 'Tıva Arat Respublika (Vessillo del 25 Giugno 1941 — Lettere Latine TAR)',
    valid_from: '1941-06-25',
    valid_to: '1943-09-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Tuvan_People's_Republic_(1941-1943).svg",
    wikidata_item_id: 'Q207299',
    license: 'Public Domain',
    historical_rationale: "Adottata il 25 giugno 1941 allo scoppio della guerra contro la Germania in segno di solidarietà con l'URSS: campo rosso sul modello delle repubbliche sovietiche con le iniziali 'TAR' in alfabeto turco latino nel cantone superiore.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tuva.html',
  },
  {
    entity_id: 'TUV_1943',
    match_codes: ['TUV', 'TANNU_TUVA', 'TUVA', 'TUV_1943'],
    common_name: 'Repubblica Popolare di Tannu Tuva (1943–1944)',
    historical_name: 'Тыва Арат Республик (Vessillo dell\'8 Settembre 1943 — Caratteri Cirillici ТАР)',
    valid_from: '1943-09-08',
    valid_to: '1944-10-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Tuvan_People's_Republic_(1943-1944).svg",
    wikidata_item_id: 'Q207299',
    license: 'Public Domain',
    historical_rationale: "Adottata l'8 settembre 1943 con la transizione della lingua tuvana dall'alfabeto latino a quello cirillico (caratteri dorati 'ТАР' nel cantone su drappo rosso): rimase in vigore fino all'annessione di Tuva all'Unione Sovietica l'11 ottobre 1944.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tuva.html',
  },
  {
    entity_id: 'HAT_1938',
    match_codes: ['HAT', 'HATAY', 'HAT_1938', 'REPUBLIC_OF_HATAY', 'STATE_OF_HATAY'],
    common_name: 'Stato di Hatay (1938–1939)',
    historical_name: 'Hatay Devleti (Repubblica di Hatay / Sangiaccato di Alessandretta · Set 1938 – Giu 1939)',
    valid_from: '1938-09-02',
    valid_to: '1939-06-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hatay.svg',
    wikidata_item_id: 'Q209582',
    license: 'Public Domain',
    historical_rationale: "Disegnata da Mustafa Kemal Atatürk e adottata ufficialmente il 2 settembre 1938 alla proclamazione dello Stato autonomo di Hatay (Antiochia/Alessandretta): campo rosso con mezzaluna bianca e stella a cinque punte profilata di bianco con cuore rosso, in vigore fino all'annessione alla Turchia il 29 giugno 1939.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tr-hatay.html',
  },
  {
    entity_id: 'WJ_CHI_1938',
    match_codes: ['WJ_CHI', 'WANG_JINGWEI', 'REFORMED_GOVERNMENT'],
    common_name: 'Governi Collaborazionisti Cinesi (Cinque Colori)',
    historical_name: 'Wǔzú Gōnghé qí — Governo Provvisorio / Riformato (1937–Mar 1940)',
    valid_from: '1937-12-14',
    valid_to: '1940-03-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_China_(1912–1928).svg',
    wikidata_item_id: 'Q696242',
    license: 'Public Domain',
    historical_rationale: "Bandiera a cinque strisce orizzontali rosso-giallo-blu-bianco-nero riesumata dai governi collaborazionisti filo-giapponesi in Cina dal dicembre 1937 fino al 29 marzo 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1912.html',
  },
  {
    entity_id: 'WJ_CHI_1940',
    match_codes: ['WJ_CHI', 'WJ_CHI_1940', 'WANG_JINGWEI'],
    common_name: 'Governo Nazionale Riorganizzato di Nanchino (Pennone Giallo)',
    historical_name: 'Wang Jingwei — Repubblica di Cina di Nanchino (30 Mar 1940 – 2 Feb 1943)',
    valid_from: '1940-03-30',
    valid_to: '1943-02-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_China-Nanjing_(Peace,_Anti-Communism,_National_Construction).svg',
    wikidata_item_id: 'Q701092',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica di Cina sormontata dal pennone triangolare giallo ('Pace, Anticomunismo, Costruzione Nazionale'), in vigore a Nanchino dal 30 marzo 1940 fino al 2 febbraio 1943.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-j_wj.html',
  },
  {
    entity_id: 'WJ_CHI_1943',
    match_codes: ['WJ_CHI', 'WANG_JINGWEI'],
    common_name: 'Governo Nazionale Riorganizzato di Nanchino (Senza Pennone)',
    historical_name: 'Wang Jingwei — Repubblica di Cina di Nanchino (3 Feb 1943 – 15 Ago 1945)',
    valid_from: '1943-02-03',
    valid_to: '1945-08-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_China.svg',
    wikidata_item_id: 'Q13426199',
    license: 'Public Domain',
    historical_rationale: "Dal 3 febbraio 1943 il regime collaborazionista di Wang Jingwei rimosse il pennone triangolare giallo, utilizzando la bandiera standard della Repubblica di Cina fino alla resa giapponese dell'agosto 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-j_wj.html',
  },

  // AMMINISTRAZIONI COLONIALI & MANDATARIE FRANCESI (1936–1940) E CO-BANDIERE 1936
  {
    entity_id: 'F_NAF',
    match_codes: ['F_NAF'],
    common_name: 'Nordafrica Francese (Algeria, Marocco & Tunisia)',
    historical_name: 'Afrique Française du Nord (Terza Repubblica Francese)',
    valid_from: '1870-09-04',
    valid_to: '1940-06-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q142',
    license: 'Public Domain',
    historical_rationale: "Tricolore della Terza Repubblica Francese su Algeria, Protettorato del Marocco e Protettorato di Tunisia (con co-esposizione delle bandiere cherifiana e beylicale sui rispettivi protettorati).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },
  {
    entity_id: 'F_AOF',
    match_codes: ['F_AOF'],
    common_name: 'Africa Occidentale Francese (AOF)',
    historical_name: 'Afrique-Occidentale Française (Terza Repubblica)',
    valid_from: '1895-06-16',
    valid_to: '1940-06-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q210682',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese impiegato ufficialmente nella federazione coloniale dell'AOF (Senegal, Sudan Francese, Guinea, Costa d'Avorio, Niger, Dahomey, Mauritania, Togo).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },
  {
    entity_id: 'F_AEF',
    match_codes: ['F_AEF'],
    common_name: 'Africa Equatoriale Francese (AEF)',
    historical_name: 'Afrique-Équatoriale Française (Terza Repubblica)',
    valid_from: '1910-01-15',
    valid_to: '1940-06-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q272771',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese nella federazione dell'AEF (Ciad, Ubangi-Sciari, Moyen-Congo, Gabon) e Mandato del Camerun fino all'adesione alla Francia Libera nell'agosto 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },
  {
    entity_id: 'F_MAD',
    match_codes: ['F_MAD'],
    common_name: 'Madagascar Francese',
    historical_name: 'Colonie de Madagascar et Dépendances',
    valid_from: '1896-08-06',
    valid_to: '1940-06-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q2093334',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese della Colonia del Madagascar e Comore fino al 1940.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },
  {
    entity_id: 'F_COL',
    match_codes: ['F_COL'],
    common_name: 'Possedimenti Oltremare Francesi',
    historical_name: 'Empire Colonial Français (Antille, Guiana, Pacifico, Gibuti)',
    valid_from: '1870-09-04',
    valid_to: '1940-06-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q142',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese della Terza Repubblica nei possedimenti insulari, Guiana, Indocina francese meridionale, Gibuti e Nuove Ebridi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr.html',
  },
  {
    entity_id: 'F_IND',
    match_codes: ['F_IND', 'INDOCHINA', 'INDOCHINE'],
    common_name: 'Indocina Francese (Union Indochinoise)',
    historical_name: 'Union Indochinoise (Cocincina, Annam, Tonchino, Cambogia, Laos)',
    valid_from: '1887-10-17',
    valid_to: '1945-03-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_French_Indochina.svg',
    wikidata_item_id: 'Q185682',
    license: 'Public Domain',
    historical_rationale: "Insegna del Governo Generale dell'Indocina Francese (bandiera gialla con tricolore francese nel cantone, coesistente nei protettorati con i vessilli locali di Annam, Cambogia e Luang Prabang/Laos).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fr-indoc.html',
  },
  {
    entity_id: 'F_SYR',
    match_codes: ['F_SYR'],
    common_name: 'Mandato Francese di Siria e Libano',
    historical_name: 'Mandat pour la Syrie et le Liban (Società delle Nazioni)',
    valid_from: '1920-07-24',
    valid_to: '1946-04-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_France.svg',
    wikidata_item_id: 'Q139708',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Potenza Mandataria francese sul Mandato di Siria e Libano (esposta insieme al vessillo siriano 1932 o al tricolore con Cedro del Grande Libano 1920).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy-fr.html',
  },

  // CO-BANDIERE STORICHE 1936 DI MANDATI, PROTETTORATI E COLONIE (SISTEMA A DOPPIO RIQUADRO)
  {
    entity_id: 'LEB_MANDATE_1920',
    match_codes: ['LEB_MANDATE_1920'],
    common_name: 'Grande Libano (Mandato Francese)',
    historical_name: 'État du Grand Liban / République Libanaise (1920–1943)',
    valid_from: '1920-09-01',
    valid_to: '1943-12-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lebanon_during_French_Mandate_(1920-1943).svg',
    wikidata_item_id: 'Q822',
    license: 'Public Domain',
    historical_rationale: "Tricolore francese caricato del Cedro del Libano verde sulla banda bianca centrale, bandiera ufficiale del Grande Libano sotto Mandato Francese dal 1920 fino all'adozione del vessillo d'indipendenza del 7 dicembre 1943.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lb-1920.html',
  },
  {
    entity_id: 'SYR_MANDATE_1932',
    match_codes: ['SYR_MANDATE_1932', 'SYR_1932'],
    common_name: 'Repubblica Siriana sotto Mandato Francese (1932–1946)',
    historical_name: 'République Syrienne — Mandat Français du Levant (1932–1946)',
    valid_from: '1932-01-01',
    valid_to: '1946-04-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_(1930–1958,_1961–1963).svg',
    wikidata_item_id: 'Q858',
    license: 'Public Domain',
    historical_rationale: "Tricolore verde-bianco-nero con tre stelle rosse a cinque punte issato nel 1932 dalla Repubblica Siriana sotto Mandato della Società delle Nazioni amministrato dalla Francia (affiancato al tricolore francese fino al ritiro definitivo del 17 aprile 1946).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy-1932.html',
  },
  {
    entity_id: 'JOR_1928',
    match_codes: ['JOR_1928'],
    common_name: 'Emirato di Transgiordania (Mandato Britannico 1928–1946)',
    historical_name: 'Emirate of Transjordan — British Mandate (1928–1946)',
    valid_from: '1928-04-16',
    valid_to: '1946-05-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jordan.svg',
    wikidata_item_id: 'Q149818',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'Emirato Hashemita di Transgiordania istituita con la Legge Organica del 16 aprile 1928 sotto Mandato Britannico: tre bande nero-bianco-verde della Rivolta Araba e triangolo rosso all'asta con stella hashemita a sette punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jo.html',
  },
  {
    entity_id: 'MAR_1915',
    match_codes: ['MAR_1915'],
    common_name: 'Protettorato del Marocco (Bandiera Cherifiana 1915–1956)',
    historical_name: 'Empire Chérifien — Protectorat Français au Maroc (Dahir 17 Nov 1915)',
    valid_from: '1915-11-17',
    valid_to: '1956-03-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Morocco.svg',
    wikidata_item_id: 'Q1028',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con pentagramma verde (Sigillo di Salomone) istituita con Dahir del Sultano Yusef del 17 novembre 1915 durante il Protettorato Francese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma.html',
  },
  {
    entity_id: 'TUN_1831',
    match_codes: ['TUN_1831'],
    common_name: 'Protettorato di Tunisia (Bandiera Beylicale)',
    historical_name: 'Royaume de Tunis / Protectorat Français de Tunisie (1831–1956)',
    valid_from: '1831-01-01',
    valid_to: '1956-03-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tunisia.svg',
    wikidata_item_id: 'Q948',
    license: 'Public Domain',
    historical_rationale: "Vessillo rosso con disco bianco, mezzaluna e stella rossa di Ahmad I Bey (1831), conservato come bandiera nazionale tunisina sotto il Protettorato Francese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tn.html',
  },
  {
    entity_id: 'CAM_1863',
    match_codes: ['CAM_1863'],
    common_name: 'Protettorato Francese di Cambogia (1863–1948)',
    historical_name: 'Royaume du Cambodge — Protectorat Français (Variante 1863–1948)',
    valid_from: '1863-08-11',
    valid_to: '1948-10-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia_(1863–1948).svg',
    wikidata_item_id: 'Q424',
    license: 'Public Domain',
    historical_rationale: "Storica bandiera cambogiana del protettorato (Angkor Wat a cinque/tre torri bianche con contorni reali su campo blu bordato di rosso), in uso dal 1863 alla riforma grafica del 29 ottobre 1948.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-hist.html',
  },
  {
    entity_id: 'CAM_1948',
    match_codes: ['CAM_1948', 'CAM', 'CAMBODIA', 'CAMBOGIA'],
    common_name: 'Regno di Cambogia (1948–1970)',
    historical_name: 'Royaume du Cambodge — Bandiera Nazionale Azzurro-Rossa (29 Ott 1948 – 1970)',
    valid_from: '1948-10-29',
    valid_to: '1949-11-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia.svg',
    wikidata_item_id: 'Q2638486',
    license: 'Public Domain',
    historical_rationale: 'Bandiera nazionale adottata ufficialmente dal Regno di Cambogia il 29 ottobre 1948 (tre fasce orizzontali blu-rosso-blu con il tempio di Angkor Wat stilizzato al centro), utilizzata nella transizione da Protettorato a Stato Associato dell’Unione Francese.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh.html',
  },
  {
    entity_id: 'LAO_1893',
    match_codes: ['LAO_1893'],
    common_name: 'Regno di Luang Prabang / Protettorato del Laos (1893–1952)',
    historical_name: 'Royaume de Luang Prabang — Protectorat Français du Laos',
    valid_from: '1893-10-03',
    valid_to: '1952-05-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Laos_(1893–1952).svg',
    wikidata_item_id: 'Q819',
    license: 'Public Domain',
    historical_rationale: "Vessillo del Protettorato francese del Laos / Regno di Luang Prabang (elefante bianco a tre teste Erawan con parasole su campo rosso e tricolore francese nel cantone), adottato dal 1893 al 1952.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/la-king.html',
  },
  {
    entity_id: 'ANNAM_1920',
    match_codes: ['ANNAM_1920'],
    common_name: 'Protettorato dell\'Annam (Dinastia Nguyễn / Huế)',
    historical_name: 'Protectorat d\'Annam — Long Tinh (1920–1945)',
    valid_from: '1920-01-01',
    valid_to: '1945-03-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Colonial_Annam.svg',
    wikidata_item_id: 'Q1086209',
    license: 'Public Domain',
    historical_rationale: "Bandiera protettorale dell'Impero d'Annam sotto tutela francese (campo giallo con tricolore francese al cantone), impiegata durante il regno di Khải Định e Bảo Đại fino al marzo 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vn-fr.html',
  },
  {
    entity_id: 'PAL_MANDATE_1927',
    match_codes: ['PAL_MANDATE_1927'],
    common_name: 'Mandato Britannico della Palestina (Red Ensign 1927–1948)',
    historical_name: 'Mandatory Palestine — Civil & Maritime Ensign (1927–1948)',
    valid_from: '1927-01-01',
    valid_to: '1948-05-14',
    flag_status: 'official',
    flag_category: 'civil_merchant',
    file_name: 'Palestine-Mandate-Ensign-1927-1948.svg',
    wikidata_item_id: 'Q193714',
    license: 'Public Domain',
    historical_rationale: "Red Ensign con Union Jack al cantone e disco bianco inscritto 'PALESTINE' al battente, insegna distintiva del Mandato Britannico della Palestina dal 1927 al 14 maggio 1948.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ps_gb.html',
  },
  {
    entity_id: 'CYP_1922',
    match_codes: ['CYP_1922'],
    common_name: 'Colonia della Corona di Cipro (1922–1960)',
    historical_name: 'Crown Colony of Cyprus — British Blue Ensign (Due Leoni)',
    valid_from: '1922-04-24',
    valid_to: '1960-08-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cyprus_(1922–1960).svg',
    wikidata_item_id: 'Q229',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica caricata dei due leoni passanti rossi di Cipro (adottata nell'aprile 1922 e mantenuta fino all'indipendenza cipriota del 16 agosto 1960).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cy-gb.html',
  },
  // IMPERO BRITANNICO IN MEDIO ORIENTE (Aden, Protettorato Arabo Meridionale & Stati Protetti del Golfo Persico)
  {
    entity_id: 'ADEN_1937',
    match_codes: ['ADEN_1937'],
    common_name: 'Colonia della Corona di Aden (1937–1963)',
    historical_name: 'Crown Colony of Aden — British Blue Ensign (1° Apr 1937 – 18 Gen 1963)',
    valid_from: '1937-04-01',
    valid_to: '1963-01-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Aden_(1937–1963).svg',
    wikidata_item_id: 'Q508090',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign della Colonia della Corona di Aden adottata dopo il distacco dall'India Britannica (1° aprile 1937), caricata dello stemma circolare con il sambuco arabo disegnato da George Kruger Gray.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-adenc.html',
  },
  {
    entity_id: 'ADEN_QUAITI_1880',
    match_codes: ['ADEN_QUAITI_1880'],
    common_name: "Stato Qu'aiti nell'Hadhramaut (1880–1939)",
    historical_name: "Qu'aiti State in Hadhramaut — Bandiera 1880–1° Ott 1939",
    valid_from: '1880-01-01',
    valid_to: '1939-10-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_Qu'aiti_State_in_Hadhramaut_(1880-1939).svg",
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con banda verticale bianca all'asta dello Stato Qu'aiti di Shihr e Mukalla, in uso dal 1880 fino all'adozione del tricolore con le tre torri il 2 ottobre 1939.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-quai.html',
  },
  {
    entity_id: 'ADEN_QUAITI_1939',
    match_codes: ['ADEN_QUAITI_1939'],
    common_name: "Sultanato Qu'aiti di Shihr e Mukalla (1939–1967)",
    historical_name: "Qu'aiti Sultanate of Shihr and Mukalla — Tricolore (2 Ott 1939 – 1967)",
    valid_from: '1939-10-02',
    valid_to: '1967-09-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Qu'aiti_Sultanate_(1939-1967).svg",
    license: 'Public Domain',
    historical_rationale: 'Tricolore orizzontale rosso-giallo-blu adottato il 2 ottobre 1939 con le tre torri bianche sui dischi raffiguranti Al-Shihr, Al-Mukalla e Shibam.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-quai.html',
  },
  {
    entity_id: 'ADEN_LAHEJ',
    match_codes: ['ADEN_LAHEJ'],
    common_name: 'Sultanato di Lahej (Protettorato di Aden)',
    historical_name: 'Sultanate of Lahej (Abdali Dynasty — Western Aden Protectorate)',
    valid_from: '1886-01-01',
    valid_to: '1967-08-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Sultanate_of_Lahej.svg',
    license: 'Public Domain',
    historical_rationale: 'Vessillo dinastico bicolore bianco e rosso con jambiya incrociate e lancia dello storico Sultanato Abdali di Lahej, principale stato del Protettorato Occidentale di Aden.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-lahj.html',
  },
  {
    entity_id: 'ADEN_FADHLI',
    match_codes: ['ADEN_FADHLI'],
    common_name: 'Sultanato di Fadhli (Protettorato di Aden)',
    historical_name: 'Fadhli Sultanate — Zinjibar / Shuqrah (Western Aden Protectorate)',
    valid_from: '1886-01-01',
    valid_to: '1967-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Sultanate_of_Fadhli.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore nero, verde e blu separato da sottili filetti bianchi con mezzaluna e stella bianca al centro del Sultanato di Fadhli nel Protettorato di Aden.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-fadh.html',
  },
  {
    entity_id: 'ADEN_MAHRA',
    match_codes: ['ADEN_MAHRA'],
    common_name: 'Sultanato Mahra di Qishn e Socotra',
    historical_name: 'Mahra Sultanate of Qishn and Socotra (Eastern Aden Protectorate)',
    valid_from: '1886-04-23',
    valid_to: '1967-10-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Mahra_Sultanate.svg',
    license: 'Public Domain',
    historical_rationale: 'Vessillo storico verde-bianco-rosso con mezzaluna e stella nera del Sultanato Mahra di Qishn e dell\'isola di Socotra sotto protettorato britannico dal 1886.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-mahr.html',
  },
  {
    entity_id: 'ADEN_WAHIDI',
    match_codes: ['ADEN_WAHIDI'],
    common_name: 'Sultanato Wahidi di Balhaf (Shabwah)',
    historical_name: 'Wahidi Sultanate of Balhaf (Eastern Aden Protectorate)',
    valid_from: '1886-01-01',
    valid_to: '1967-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Wahidi_Balhaf.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera verde-giallo-blu con palo rosso all\'asta caricato di mezzaluna e stella bianca del Sultanato Wahidi di Balhaf nel Protettorato di Aden.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-wahd.html',
  },
  {
    entity_id: 'ADEN_DHALA',
    match_codes: ['ADEN_DHALA'],
    common_name: 'Emirato di Dhala (Protettorato di Aden)',
    historical_name: 'Emirate of Dhala (Amiri Dynasty — Western Aden Protectorate)',
    valid_from: '1886-01-01',
    valid_to: '1967-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Dhala.svg',
    license: 'Public Domain',
    historical_rationale: "Bandiera storica dell'Emirato Amiri di Dhala lungo la frontiera montana dell'Aden Protectorate.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-dhal.html',
  },
  {
    entity_id: 'KUW_1921',
    match_codes: ['KUW_1921'],
    common_name: 'Sceiccato del Kuwait (1921–1940)',
    historical_name: 'Sheikhdom of Kuwait (British Protected State — 1921–1940)',
    valid_from: '1921-01-01',
    valid_to: '1940-05-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kuwait_(1921-1940).svg',
    wikidata_item_id: 'Q817',
    license: 'Public Domain',
    historical_rationale: 'Vessillo cremisi con il nome "Kuwait" in calligrafia araba al centro, adottato dallo sceicco Ahmad Al-Jaber Al-Sabah nel 1921 fino all\'aggiunta del bordo dentellato e della Shahada nel 1940.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kw-hist.html',
  },
  {
    entity_id: 'KUW_1940',
    match_codes: ['KUW_1940', 'KWT', 'KW', 'KUW', 'KUWAIT'],
    common_name: 'Sceiccato del Kuwait (1940–1961)',
    historical_name: 'Sheikhdom of Kuwait (British Protected State — 1940–1961)',
    valid_from: '1940-01-01',
    valid_to: '1961-09-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kuwait_(1940-1961).svg',
    wikidata_item_id: 'Q817',
    license: 'Public Domain',
    historical_rationale: 'Bandiera cremisi del protettorato del Kuwait con striscia bianca seghettata all\'asta, artiglio di falco stilizzato, Shahada verticale e iscrizione "Kuwait" (1940–1961).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kw-hist.html',
  },
  {
    entity_id: 'QAT_1936',
    match_codes: ['QAT_1936'],
    common_name: 'Sceiccato del Qatar (1936–1949)',
    historical_name: 'Sheikhdom of Qatar (British Protected State — 1936–1949)',
    valid_from: '1936-01-01',
    valid_to: '1949-08-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Qatar_(1936–1949).svg',
    wikidata_item_id: 'Q846',
    license: 'Public Domain',
    historical_rationale: 'Bandiera ufficiale del Qatar definita con l\'Agente Politico Britannico nel 1936 con rombi rossi e iscrizione araba "Qatar", in uso fino al cambio dinastico dell\'agosto 1949.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/qa-hist.html',
  },
  {
    entity_id: 'QAT_1949',
    match_codes: ['QAT_1949'],
    common_name: 'Sceiccato del Qatar (1949–1971)',
    historical_name: 'Sheikhdom of Qatar (British Protected State — Ago 1949 – Lug 1971)',
    valid_from: '1949-08-20',
    valid_to: '1971-07-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Qatar_(1949–1971).svg',
    wikidata_item_id: 'Q846',
    license: 'Public Domain',
    historical_rationale: 'Vessillo amaranto del Qatar con nove punte bianche seghettate in proporzione 11:30 confermato nel 1949 sotto lo sceicco Ali bin Abdullah Al Thani fino alla standardizzazione del 9 luglio 1971.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/qa-hist.html',
  },
  {
    entity_id: 'BHR_1932',
    match_codes: ['BHR_1932'],
    common_name: 'Sceiccato del Bahrein (1932–1972)',
    historical_name: 'Sheikhdom of Bahrain (British Protected State — 1932–1972)',
    valid_from: '1932-01-01',
    valid_to: '1972-08-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bahrain_(1932–1972).svg',
    wikidata_item_id: 'Q398',
    license: 'Public Domain',
    historical_rationale: 'Bandiera rossa del Bahrein con bordo dentellato bianco a 28 punte (adottata nel 1932 fino alla riduzione a 8 punte del 1972); Manama ospita la British Political Residency nel Golfo dal 1946.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/bh-hist.html',
  },
  {
    entity_id: 'TRUC_1820',
    match_codes: ['TRUC_1820'],
    common_name: 'Stati della Tregua / Trucial Oman (1820–1968)',
    historical_name: 'Trucial States — General Maritime Treaty Trucial Flag No. 1 (1820–1968)',
    valid_from: '1820-01-08',
    valid_to: '1968-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'General_Maritime_Truce_Flag.svg',
    license: 'Public Domain',
    historical_rationale: 'Insegna rossa con bordo bianco circostante (Trucial Flag No. 1, Art. 3 del Trattato Generale Marittimo del 1820 con la Gran Bretagna), distinta dalla bandiera del Trucial States Council introdotta solo nel 1968.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ae-truc.html',
  },
  {
    entity_id: 'OMN_1856',
    match_codes: ['OMN_1856', 'OMN', 'OM', 'OMAN'],
    common_name: 'Sultanato di Mascate e Oman (1856–1970)',
    historical_name: 'Sultanate of Muscat and Oman (1856–1970)',
    valid_from: '1856-10-19',
    valid_to: '1970-12-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Muscat.svg',
    wikidata_item_id: 'Q842',
    license: 'Public Domain',
    historical_rationale: 'Storico stendardo cremisi pieno del Sultanato di Mascate e Oman utilizzato per tutto il regno di Said bin Taimur fino alla riforma vessillologica del dicembre 1970.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/om-hist.html',
  },
  {
    entity_id: 'MLT_1923',
    match_codes: ['MLT_1923'],
    common_name: 'Colonia di Malta (1923–1943 · Pre-George Cross)',
    historical_name: 'Crown Colony of Malta — Blue Ensign (1923–1943)',
    valid_from: '1923-01-01',
    valid_to: '1943-12-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Malta_(1923–1943).svg',
    wikidata_item_id: 'Q233',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale di Malta con scudo bianco e rosso (senza George Cross, che sarà aggiunta al vessillo maltese solo il 28 dicembre 1943 dopo il valore dimostrato nell'assedio del 1940–43).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mt-gb.html',
  },
  {
    entity_id: 'HKG_1876',
    match_codes: ['HKG_1876'],
    common_name: 'Colonia di Hong Kong (1876–1955)',
    historical_name: 'Crown Colony of Hong Kong — Blue Ensign (1876–1955)',
    valid_from: '1876-01-01',
    valid_to: '1955-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hong_Kong_(1876–1955).svg',
    wikidata_item_id: 'Q8646',
    license: 'Public Domain',
    historical_rationale: "Storica Blue Ensign di Hong Kong con stemma coloniale del porto ('Queen Victoria / scene portuale') precedente al restyling del 1955 e allo stemma del 1959.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hk-1876.html',
  },
  {
    entity_id: 'STRAITS_1925',
    match_codes: ['STRAITS_1925'],
    common_name: 'Straits Settlements (Singapore, Penang, Malacca, Labuan)',
    historical_name: 'Crown Colony of the Straits Settlements (1925–1946)',
    valid_from: '1904-01-01',
    valid_to: '1946-03-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_British_Straits_Settlements_(1925–1946).svg',
    wikidata_item_id: 'Q751142',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign degli Stabilimenti dello Stretto con losanga rossa contenente tre corone d'oro (Singapore, Penang, Malacca), valida dal 1925 allo scioglimento coloniale del 31 marzo 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-ss.html',
  },
  {
    entity_id: 'SARAWAK_1870',
    match_codes: ['SARAWAK_1870'],
    common_name: 'Regno di Sarawak (Rajah Bianchi Brooke)',
    historical_name: 'Kingdom / Raj of Sarawak (Sir Charles Vyner Brooke, 1870–1946)',
    valid_from: '1870-05-07',
    valid_to: '1946-06-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sarawak_(1870–1946,_1963–1973).svg',
    wikidata_item_id: 'Q193372',
    license: 'Public Domain',
    historical_rationale: "Drappo giallo con croce bicolore nera e rossa sormontata da corona orientale dei Rajah Bianchi Brooke di Sarawak, protettorato britannico fino all'annessione a Crown Colony del 1° luglio 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-sa_70.html',
  },
  {
    entity_id: 'NORTH_BORNEO_1902',
    match_codes: ['NORTH_BORNEO_1902'],
    common_name: 'Borneo Settentrionale Britannico (BNBCC, 1902–1946)',
    historical_name: 'British North Borneo Chartered Company (Protettorato 1902–1946)',
    valid_from: '1902-01-01',
    valid_to: '1946-07-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_North_Borneo_(1902–1946).svg',
    wikidata_item_id: 'Q1151092',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign con leone passante rosso in disco giallo della British North Borneo Chartered Company, in vigore fino alla creazione della Crown Colony del 15 luglio 1946.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-sa_nb.html',
  },
  {
    entity_id: 'SRHOD_1924',
    match_codes: ['SRHOD_1924'],
    common_name: 'Colonia Autonoma della Rhodesia Meridionale (1924–1953)',
    historical_name: 'Self-Governing Colony of Southern Rhodesia (Blue Ensign 1924–1953)',
    valid_from: '1924-08-11',
    valid_to: '1953-09-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Southern_Rhodesia_(1924–1964).svg',
    wikidata_item_id: 'Q750583',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica della Rhodesia Meridionale con lo stemma verde, piccone d'oro e leone passante (adottata l'11 agosto 1924).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zw_sr23.html',
  },
  {
    entity_id: 'NFLD_1904',
    match_codes: ['NFLD_1904', 'NFLD', 'NEWFOUNDLAND', 'DOMINION_OF_NEWFOUNDLAND'],
    common_name: 'Dominion di Terranova (Commission of Government, 1904–1949)',
    historical_name: 'Dominion of Newfoundland — Blue Ensign (1904–1949)',
    valid_from: '1904-05-18',
    valid_to: '1949-03-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Newfoundland_(1904–1949).svg',
    wikidata_item_id: 'Q1463506',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign ufficiale del Dominion di Terranova con medaglione di Mercurio che presenta il pescatore a Britannia ('Terra Nova'), vigente fino all'ingresso di Terranova e Labrador nella Confederazione canadese il 31 marzo 1949.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ca-nl.html',
  },
  // 1958: REPUBBLICA ARABA UNITA, GUINEA, FEDERAZIONE INDIE OCCIDENTALI & PRIME REPUBBLICHE AUTONOME DELLA COMUNITÀ FRANCESE
  {
    entity_id: 'UAR_1958',
    match_codes: ['UAR', 'RAU', 'UAR_1958', 'EGY', 'EG', 'SYR', 'SY', 'UNITED_ARAB_REPUBLIC', 'REPUBBLICA_ARABA_UNITA'],
    common_name: 'Repubblica Araba Unita (RAU)',
    historical_name: 'Al-Jumhūriyya al-ʿArabiyya al-Muttaḥida (Egitto & Siria, 22 Febbraio 1958)',
    valid_from: '1958-02-22',
    valid_to: '1971-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_Arab_Republic_(1958–1971).svg',
    wikidata_item_id: 'Q170468',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso-bianco-nero con due stelle verdi a cinque punte (simbolo dell'unione organica tra Egitto e Siria proclamata il 1°/22 febbraio 1958 sotto Gamal Abdel Nasser). Dopo il referendum sulla Federazione delle Repubbliche Arabe (1° settembre 1971) e il cambio di nome in Repubblica Araba d'Egitto (2 settembre 1971), Il Cairo mantiene in vigore questo vessillo fino alla mezzanotte del 31 dicembre 1971 (il Falco di Quraysh dorato entrerà in vigore solo il 1° gennaio 1972).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg-uar.html',
  },
  {
    entity_id: 'GUI_1958',
    match_codes: ['GUI', 'GIN', 'GUI_1958', 'GUINEA', 'REPUBBLICA_DI_GUINEA'],
    common_name: 'Repubblica di Guinea',
    historical_name: 'République de Guinée (Indipendenza 2 Ottobre · Bandiera 10 Novembre 1958)',
    valid_from: '1958-10-02',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guinea.svg',
    wikidata_item_id: 'Q1006',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale panafricano rosso-giallo-verde adottato dalla Repubblica di Guinea il 10 novembre 1958 dopo l'indipendenza immediata del 2 ottobre 1958 guidata da Ahmed Sékou Touré.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gn.html',
  },
  {
    entity_id: 'WIF_1958',
    match_codes: ['WIF', 'WIF_1958', 'WEST_INDIES_FEDERATION', 'FEDERAZIONE_DELLE_INDIE_OCCIDENTALI'],
    common_name: 'Federazione delle Indie Occidentali',
    historical_name: 'West Indies Federation (3 Gennaio 1958 – 31 Maggio 1962)',
    valid_from: '1958-01-03',
    valid_to: '1962-05-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_West_Indies_Federation_(1958–1962).svg',
    wikidata_item_id: 'Q652560',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale 'Sun and Seas' della Federazione delle Indie Occidentali istituita il 3 gennaio 1958: campo blu con quattro onde bianche e disco solare arancio-oro al centro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/xc-wif.html',
  },
  {
    entity_id: 'MAD_1958',
    match_codes: ['MAD_1958', 'MDG', 'MADAGASCAR'],
    common_name: 'Repubblica Malgascia (Comunità Francese -> Indipendenza 1960)',
    historical_name: 'République Malgache (14 Ott 1958 Comunità Francese · Indipendenza 26 Giu 1960)',
    valid_from: '1958-10-14',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Madagascar.svg',
    wikidata_item_id: 'Q1019',
    license: 'Public Domain',
    historical_rationale: "Banda verticale bianca all'asta e due bande orizzontali rosso-verde al battente, adottata dalla Repubblica autonoma malgascia il 14/21 ottobre 1958 e mantenuta all'indipendenza del 26 giugno 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mg.html',
  },
  {
    entity_id: 'COG_1958',
    match_codes: ['COG_1958', 'COG', 'CONGO_BRAZZAVILLE'],
    common_name: 'Repubblica del Congo — Brazzaville (dal 1958)',
    historical_name: 'République du Congo (18 Ago 1958 Comunità Francese · Indipendenza 15 Ago 1960)',
    valid_from: '1958-08-18',
    valid_to: '1970-01-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_the_Congo.svg',
    wikidata_item_id: 'Q971',
    license: 'Public Domain',
    historical_rationale: "Tricolore diagonale panafricano verde-giallo-rosso adottato dalla Repubblica del Congo il 18 agosto 1958 e confermato all'indipendenza del 15 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cg.html',
  },
  {
    entity_id: 'CAF_1958',
    match_codes: ['CAF_1958', 'CAF', 'CAR'],
    common_name: 'Repubblica Centrafricana (dal 1° Dic 1958)',
    historical_name: 'République Centrafricaine (1° Dic 1958 Comunità Francese · Indipendenza 13 Ago 1960)',
    valid_from: '1958-12-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Central_African_Republic.svg',
    wikidata_item_id: 'Q929',
    license: 'Public Domain',
    historical_rationale: "Bandiera disegnata da Barthélemy Boganda (quattro bande blu-bianco-verde-giallo, stella gialla e palo rosso centrale) adottata il 1° dicembre 1958 e mantenuta all'indipendenza del 13 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cf.html',
  },
  // ESTENSIONE COLONIE IMPERO BRITANNICO, CONGO BELGA, TOGO AUTONOMO, CINA SOVIETICA, RSS URSS & BANDIERE DI GUERRA
  {
    entity_id: 'BUR_1939',
    match_codes: ['BUR_1939', 'BRITISH_BURMA'],
    common_name: 'Birmania Britannica',
    historical_name: 'Colony of Burma (British Burma Blue Ensign, 6 Febbraio 1939 – 3 Gennaio 1948)',
    valid_from: '1939-02-06',
    valid_to: '1948-01-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burma_(1939–1941,_1945–1948).svg',
    wikidata_item_id: 'Q237645',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale britannica caricata del pavone d'oro birmano su disco azzurro, introdotta il 6 febbraio 1939 dopo la separazione amministrativa dal British Raj (1° aprile 1937) fino all'indipendenza del 4 gennaio 1948.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mm_colon.html',
  },
  {
    entity_id: 'CEY_1875',
    match_codes: ['CEY_1875', 'BRITISH_CEYLON'],
    common_name: 'Ceylon Britannica',
    historical_name: 'Crown Colony of Ceylon (Colonial Blue Ensign, 1875 – 3 Febbraio 1948)',
    valid_from: '1875-01-01',
    valid_to: '1948-02-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ceylon_(1875–1948).svg',
    wikidata_item_id: 'Q215760',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale con il sigillo dell'elefante davanti allo stupa e alle palme, in vigore nella Colonia della Corona di Ceylon fino all'indipendenza del 4 febbraio 1948.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lk-colon.html',
  },
  {
    entity_id: 'GHA_COLONIAL',
    match_codes: ['GHA_COLONIAL', 'GOLD_COAST'],
    common_name: "Colonia della Costa d'Oro",
    historical_name: 'Gold Coast Colony (Blue Ensign, 1877 – 5 Marzo 1957)',
    valid_from: '1877-01-01',
    valid_to: '1957-03-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Gold_Coast_(1877–1957).svg',
    wikidata_item_id: 'Q503623',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica con l'elefante e la palma d'Africa occidentale e la sigla 'G.C.' coronata fino all'indipendenza del Ghana il 6 marzo 1957.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gh-colon.html',
  },
  {
    entity_id: 'NGA_NORTH_1900',
    match_codes: ['NGA_NORTH_1900'],
    common_name: 'Protettorato della Nigeria Settentrionale (1900–1913)',
    historical_name: 'Northern Nigeria Protectorate — Blue Ensign (pre-Unificazione 1° Gen 1914)',
    valid_from: '1900-01-01',
    valid_to: '1913-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Northern_Nigeria_Protectorate_(1900–1914).svg',
    wikidata_item_id: 'Q1850865',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica con stemma del Protettorato della Nigeria Settentrionale, ancora distinto dalla Nigeria Meridionale al 31 dicembre 1913 (l'unificazione nella Colonia e Protettorato della Nigeria entrerà in vigore il giorno seguente, 1° gennaio 1914).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ng-hist.html',
  },
  {
    entity_id: 'NGA_SOUTH_1900',
    match_codes: ['NGA_SOUTH_1900'],
    common_name: 'Colonia e Protettorato della Nigeria Meridionale (1900–1913)',
    historical_name: 'Southern Nigeria Protectorate — Blue Ensign (pre-Unificazione 1° Gen 1914)',
    valid_from: '1900-01-01',
    valid_to: '1913-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Southern_Nigeria_Protectorate_(1900–1914).svg',
    wikidata_item_id: 'Q2158478',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica con stemma della Colonia e Protettorato della Nigeria Meridionale, ancora separata dalla Nigeria Settentrionale al 31 dicembre 1913 (unificata il 1° gennaio 1914).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ng-hist.html',
  },
  {
    entity_id: 'NGA_1914',
    match_codes: ['NGA_1914', 'NIGERIA_1914'],
    common_name: 'Colonia e Protettorato della Nigeria (1914–1952)',
    historical_name: 'Colony and Protectorate of Nigeria (Tudor Crown Blue Ensign)',
    valid_from: '1914-01-01',
    valid_to: '1952-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nigeria_(1914–1952).svg',
    wikidata_item_id: 'Q1033',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale nigeriana caricata dell'esagramma verde (Sigillo di Salomone) con la Corona Tudor al centro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ng-colon.html',
  },
  {
    entity_id: 'NGA_1952',
    match_codes: ['NGA_1952', 'NIGERIA_1952'],
    common_name: 'Federazione / Colonia della Nigeria (1952–1960)',
    historical_name: 'Colony and Protectorate of Nigeria (St Edward Crown Blue Ensign)',
    valid_from: '1952-01-01',
    valid_to: '1960-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nigeria_(1952–1960).svg',
    wikidata_item_id: 'Q1033',
    license: 'Public Domain',
    historical_rationale: "Versione aggiornata con Corona di Sant'Edoardo dopo l'ascesa di Elisabetta II (1952) fino all'indipendenza del 1° ottobre 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ng-colon.html',
  },
  {
    entity_id: 'CAMEROONS_UK_1922',
    match_codes: ['CAMEROONS_UK_1922', 'CM_UK', 'UK_NORTHERN_CAMEROONS', 'UK_SOUTHERN_CAMEROONS'],
    common_name: 'Camerun Britannico (1922–1961)',
    historical_name: 'British Cameroons (Mandato SdN 1922–1946 · Tutela ONU 1946–1961)',
    valid_from: '1922-07-20',
    valid_to: '1961-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_British_Cameroon.svg',
    wikidata_item_id: 'Q1016419',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale del Camerun Britannico (sigillo bianco bordato d'oro con casco di banane e scritta BRITISH CAMEROON), impiegata nel mandato di Classe B SdN (1922–1946) e nella tutela ONU britannica fino ai plebisciti del 1961 (1° giu Settentrionale in Nigeria, 1° ott Meridionale in Camerun).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cm-hist.html#bri',
  },
  {
    entity_id: 'KEN_1921',
    match_codes: ['KEN_1921'],
    common_name: 'Colonia e Protettorato del Kenya',
    historical_name: 'Colony and Protectorate of Kenya (1921–1963)',
    valid_from: '1921-01-01',
    valid_to: '1963-12-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kenya_(1921–1963).svg',
    wikidata_item_id: 'Q114',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica con il leone rosso passante del Kenya fino all'indipendenza del 12 dicembre 1963.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ke-colon.html',
  },
  {
    entity_id: 'SOM_1903',
    match_codes: ['SOM_1903'],
    common_name: 'Protettorato del Somaliland Britannico (1903–1950)',
    historical_name: 'British Somaliland Protectorate (1903–1950)',
    valid_from: '1903-01-01',
    valid_to: '1950-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_British_Somaliland_(1903–1950).svg',
    wikidata_item_id: 'Q662653',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign del Protettorato del Somaliland Britannico caricata dell'emblema del kudu fino al riordino araldico del 1950–1952.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/so-brit.html',
  },
  {
    entity_id: 'SOM_1952',
    match_codes: ['SOM_1952'],
    common_name: 'Protettorato del Somaliland Britannico (1950/1952–1960)',
    historical_name: 'British Somaliland Protectorate (1950/1952–1960)',
    valid_from: '1951-01-01',
    valid_to: '1960-06-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_British_Somaliland_(1952–1960).svg',
    wikidata_item_id: 'Q662653',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign del Protettorato del Somaliland Britannico con nuovo scudo bipartito (testa di kudu e simbolo araldico coloniale concesso dal College of Arms il 18 dicembre 1950 e aggiornato con la Corona di Sant'Edoardo) fino all'indipendenza del 26 giugno 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/so-brit.html',
  },
  {
    entity_id: 'SLE_1916',
    match_codes: ['SLE_1916', 'SLE', 'SL', 'SIERRA_LEONE'],
    common_name: 'Colonia e Protettorato della Sierra Leone',
    historical_name: 'Colony and Protectorate of Sierra Leone (1916–1961)',
    valid_from: '1916-01-01',
    valid_to: '1961-04-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sierra_Leone_(1916–1961).svg',
    wikidata_item_id: 'Q1044',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica della Sierra Leone fino all'indipendenza del 27 aprile 1961.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sl-colon.html',
  },
  {
    entity_id: 'JAM_1906',
    match_codes: ['JAM_1906'],
    common_name: 'Colonia della Giamaica (1906–1957)',
    historical_name: 'Colony of Jamaica (1906–1957)',
    valid_from: '1906-01-01',
    valid_to: '1957-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jamaica_(1906–1957).svg',
    wikidata_item_id: 'Q766',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale della Giamaica con lo stemma della croce di San Giorgio e cinque ananas fino all'ingresso nella West Indies Federation (1958).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jm-colon.html',
  },
  {
    entity_id: 'BGU_1919',
    match_codes: ['BGU_1919'],
    common_name: 'Guiana Britannica (1919–1955)',
    historical_name: 'British Guiana (1919–1955)',
    valid_from: '1919-01-01',
    valid_to: '1954-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_British_Guiana_(1919–1955).svg',
    wikidata_item_id: 'Q918120',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign della Guiana Britannica con il sigillo navale a veliero fino al nuovo stemma concesso l'8 dicembre 1954.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gy-colon.html',
  },
  {
    entity_id: 'BGU_1955',
    match_codes: ['BGU_1955'],
    common_name: 'Guiana Britannica (1955–1966)',
    historical_name: 'British Guiana (1955–1966)',
    valid_from: '1955-01-01',
    valid_to: '1966-05-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_British_Guiana_(1955–1966).svg',
    wikidata_item_id: 'Q918120',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign aggiornata della Guiana Britannica con il nuovo stemma araldico coloniale (1955–1966).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gy-colon.html',
  },
  {
    entity_id: 'BHO_1919',
    match_codes: ['BHO_1919'],
    common_name: 'Honduras Britannico (Belize)',
    historical_name: 'Colony of British Honduras (1919–1981)',
    valid_from: '1919-01-01',
    valid_to: '1981-09-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_British_Honduras_(1919–1981).svg',
    wikidata_item_id: 'Q242',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale dell'Honduras Britannico fino all'indipendenza del Belize (1981).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bz-colon.html',
  },
  {
    entity_id: 'BHS_1923',
    match_codes: ['BHS_1923'],
    common_name: 'Colonia delle Bahamas (1923–1953)',
    historical_name: 'Crown Colony of the Bahamas (1923–1953)',
    valid_from: '1923-01-01',
    valid_to: '1953-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Bahamas_(1923–1953).svg',
    wikidata_item_id: 'Q778',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale delle Bahamas con Corona Tudor fino al 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bs-colon.html',
  },
  {
    entity_id: 'BHS_1953',
    match_codes: ['BHS_1953'],
    common_name: 'Colonia delle Bahamas (1953–1964)',
    historical_name: 'Crown Colony of the Bahamas (1953–1964)',
    valid_from: '1953-01-01',
    valid_to: '1964-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Bahamas_(1953–1964).svg',
    wikidata_item_id: 'Q778',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign delle Bahamas aggiornata con Corona di Sant'Edoardo (1953–1964).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bs-colon.html',
  },
  {
    entity_id: 'MLT_1943',
    match_codes: ['MLT_1943'],
    common_name: 'Colonia della Corona di Malta (George Cross)',
    historical_name: 'Crown Colony of Malta (Blue Ensign con George Cross, 28 Dic 1943 – 1964)',
    valid_from: '1943-12-28',
    valid_to: '1964-09-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Malta_(1943–1964).svg',
    wikidata_item_id: 'Q233',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign maltese aggiornata il 28 dicembre 1943 con la George Cross d'argento sul cantone dello scudo per l'eroica resistenza dell'isola.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mt-1943.html',
  },
  {
    entity_id: 'CONGO_FREE',
    match_codes: ['CONGO_FREE', 'CFS', 'CONGO_FREE_STATE', 'ETAT_INDEPENDANT_DU_CONGO'],
    common_name: 'Stato Libero del Congo (1885–1908)',
    historical_name: 'État Indépendant du Congo (Dominio Personale di Re Leopoldo II · Pre-15 Nov 1908)',
    valid_from: '1877-01-01',
    valid_to: '1908-11-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Congo_Free_State.svg',
    wikidata_item_id: 'Q1001816',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale dello Stato Libero del Congo (campo blu con stella d'oro a cinque punte), dominio personale sovrano di Re Leopoldo II fino all'annessione al Regno del Belgio il 15 novembre 1908.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-free.html',
  },
  {
    entity_id: 'CONGO_BEL',
    match_codes: ['CONGO_BEL', 'BELGIAN_CONGO'],
    common_name: 'Congo Belga',
    historical_name: 'Congo Belge / Belgisch-Congo (Insegna Territoriale alla Stella d\'Oro, 1908–1960)',
    valid_from: '1908-11-15',
    valid_to: '1960-06-29',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Congo_Free_State.svg',
    wikidata_item_id: 'Q1001816',
    license: 'Public Domain',
    historical_rationale: "Insegna territoriale blu con stella d'oro a cinque punte (ereditata dallo Stato Libero del 1885) utilizzata sul Congo Belga accanto al tricolore belga di sovranità fino al 30 giugno 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-colon.html',
  },
  {
    entity_id: 'TOG_1957',
    match_codes: ['TOG_1957'],
    common_name: 'Repubblica Autonoma del Togo',
    historical_name: 'République Autonome du Togo (Tutela Francese, 1957–1958)',
    valid_from: '1957-01-01',
    valid_to: '1960-04-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Togo_(1957–1958).svg',
    wikidata_item_id: 'Q945',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera della Repubblica Autonoma del Togo sotto tutela francese ONU: drappo verde con due stelle bianche e tricolore francese nel cantone (1957–1958).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tg-57.html',
  },
  {
    entity_id: 'CSR_1931',
    match_codes: ['CSR_1931', 'CHINESE_SOVIET_REPUBLIC'],
    common_name: 'Repubblica Sovietica Cinese',
    historical_name: 'Zhōnghuá Sūwéi\'āi Gònghéguó (7 Nov 1931 – 22 Set 1937)',
    valid_from: '1931-11-07',
    valid_to: '1937-09-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'National_Flag_of_Chinese_Soviet_Republic.svg',
    wikidata_item_id: 'Q736936',
    license: 'Public Domain',
    historical_rationale: "Bandiera statale della Repubblica Sovietica Cinese (Jiangxi -> Shaanxi/Yan'an) dal 7 novembre 1931 fino al suo scioglimento nel Secondo Fronte Unito il 22 settembre 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-comm.html',
  },
  {
    entity_id: 'PLA_1949',
    match_codes: ['PLA_1949'],
    common_name: 'Esercito Popolare di Liberazione Cinese',
    historical_name: "Chinese People's Liberation Army (Decreto del 15 Giugno 1949)",
    valid_from: '1949-06-15',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: "Flag_of_the_People's_Liberation_Army.svg",
    wikidata_item_id: 'Q200106',
    license: 'Public Domain',
    historical_rationale: "Bandiera militare ufficiale dell'Esercito Popolare di Liberazione (stella d'oro e caratteri '8-1' per la Rivolta di Nanchang del 1° agosto 1927), adottata il 15 giugno 1949 prima della proclamazione della RPC.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn%5Epla.html',
  },
  {
    entity_id: 'RSI_CIVIL',
    match_codes: ['RSI_CIVIL'],
    common_name: 'Repubblica Sociale Italiana (Bandiera Nazionale Civile)',
    historical_name: 'Repubblica Sociale Italiana — Tricolore Nazionale Privo di Stemma (D.Lgs. 28 Gen 1944)',
    valid_from: '1943-09-08',
    valid_to: '1945-04-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Italy.svg',
    wikidata_item_id: 'Q153660',
    license: 'Public Domain',
    historical_rationale: "Tricolore verde-bianco-rosso privo dello stemma sabaudo adottato quale bandiera nazionale della RSI dal settembre 1943 e distinto dalla bandiera di combattimento con aquila su fascio (D.Lgs. n. 141 del 28 gennaio 1944).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/it_rsi.html',
  },
  {
    entity_id: 'JAP_NAVY',
    match_codes: ['JAP_NAVY', 'IJN'],
    common_name: 'Marina Imperiale Giapponese (Kaigun)',
    historical_name: 'Dai-Nippon Teikoku Kaigun — Insegna Navale da Guerra Kyokujitsu-ki (1889–1945)',
    valid_from: '1889-10-07',
    valid_to: '1945-09-02',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Naval_ensign_of_the_Empire_of_Japan.svg',
    wikidata_item_id: 'Q219712',
    license: 'Public Domain',
    historical_rationale: "Bandiera navale da guerra a 16 raggi del Sole Nascente decentrato verso l'asta, insegna bellica della Marina Imperiale Giapponese fino alla capitolazione del 2 settembre 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jp%5E.html',
  },
  {
    entity_id: 'GER_WAR',
    match_codes: ['GER_WAR', 'REICHSKRIEGSFLAGGE'],
    common_name: 'Wehrmacht / Kriegsmarine (Reichskriegsflagge)',
    historical_name: 'Reichskriegsflagge (1938 – 8 Maggio 1945)',
    valid_from: '1938-05-01',
    valid_to: '1945-05-08',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'War_Ensign_of_Germany_(1938–1945).svg',
    wikidata_item_id: 'Q155489',
    license: 'Public Domain',
    historical_rationale: "Bandiera di guerra delle Forze Armate tedesche (Wehrmacht / Kriegsmarine) nel disegno definitivo adottato nel 1938 fino alla resa dell'8 maggio 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1935w.html',
  },
  {
    entity_id: 'UKR_SSR_1937',
    match_codes: ['UKR_SSR_1937'],
    common_name: 'RSS Ucraina (1929/1937–1949)',
    historical_name: 'Repubblica Socialista Sovietica Ucraina (URSS — Costituzione 1929/1937 – 20 Nov 1949)',
    valid_from: '1929-05-15',
    valid_to: '1949-11-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1937–1949).svg',
    wikidata_item_id: 'Q133356',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con falce, martello e sigla dorata УРСР della RSS Ucraina fino al decreto del 21 novembre 1949 (membro ONU dal 1945).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ua-h.html',
  },
  {
    entity_id: 'UKR_SSR_1949',
    match_codes: ['UKR_SSR_1949'],
    common_name: 'RSS Ucraina (1949–1991)',
    historical_name: 'Repubblica Socialista Sovietica Ucraina (URSS — Decreto 21 Nov 1949)',
    valid_from: '1949-11-21',
    valid_to: '1991-09-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ukrainian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q133356',
    license: 'Public Domain',
    historical_rationale: "Nuova bandiera della RSS Ucraina con fascia inferiore azzurra (prima delle repubbliche sovietiche a introdurre le bande cromatiche postbelliche, 21 novembre 1949).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ua.html',
  },
  {
    entity_id: 'BLR_SSR_1937',
    match_codes: ['BLR_SSR_1937'],
    common_name: 'RSS Bielorussa (1927/1937–1951)',
    historical_name: 'Repubblica Socialista Sovietica Bielorussa (URSS — Costituzione 1927/1937 – 24 Dic 1951)',
    valid_from: '1927-04-11',
    valid_to: '1951-12-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Byelorussian_Soviet_Socialist_Republic_(1937–1951).svg',
    wikidata_item_id: 'Q2895',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Bielorussa con sigla БССР fino al decreto del 25 dicembre 1951 (membro ONU dal 1945).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-by-h.html',
  },
  {
    entity_id: 'BLR_SSR_1951',
    match_codes: ['BLR_SSR_1951'],
    common_name: 'RSS Bielorussa (1951–1991)',
    historical_name: 'Repubblica Socialista Sovietica Bielorussa (URSS — Decreto 25 Dic 1951)',
    valid_from: '1951-12-25',
    valid_to: '1991-09-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Byelorussian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q2895',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Bielorussa con banda verde inferiore e ornamento tradizionale bielorusso rosso-bianco all'asta (25 dicembre 1951).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-by.html',
  },
  {
    entity_id: 'RUS_SFSR_1937',
    match_codes: ['RUS_SFSR_1937'],
    common_name: 'RSFS Russa (1925/1937–1954)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Russa (URSS — 1925/1937–8 Gen 1954)',
    valid_from: '1925-05-11',
    valid_to: '1954-01-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1937–1954).svg',
    wikidata_item_id: 'Q2184',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSFS Russa con sigla dorata РСФСР nel cantone fino al decreto del 9 gennaio 1954.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ru-h.html',
  },
  {
    entity_id: 'RUS_SFSR_1954',
    match_codes: ['RUS_SFSR_1954'],
    common_name: 'RSFS Russa (1954–1991)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Russa (URSS — Decreto 9 Gen 1954 – Ago 1991)',
    valid_from: '1954-01-09',
    valid_to: '1991-08-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic.svg',
    wikidata_item_id: 'Q2184',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSFS Russa con striscia verticale azzurra all'asta (1/8 della larghezza), adottata il 9 gennaio 1954 e sostituita dal tricolore bianco-azzurro-scarlatto il 22 agosto 1991.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ru.html',
  },
  {
    entity_id: 'KFSSR_1940',
    match_codes: ['KFSSR_1940'],
    common_name: 'RSS Carelo-Finlandese (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Carelo-Finlandese (URSS — 31 Mar 1940 – 12 Mar 1953)',
    valid_from: '1940-03-31',
    valid_to: '1953-03-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Karelo-Finnish_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q192180',
    license: 'Public Domain',
    historical_rationale: "Bandiera con doppia iscrizione finlandese-russa della RSS Carelo-Finlandese istituita il 31 marzo 1940 dopo la Guerra d'Inverno.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kf.html',
  },
  {
    entity_id: 'KFSSR_1953',
    match_codes: ['KFSSR_1953'],
    common_name: 'RSS Carelo-Finlandese (1953–1956)',
    historical_name: 'Repubblica Socialista Sovietica Carelo-Finlandese (URSS — 13 Mar 1953 – 16 Lug 1956)',
    valid_from: '1953-03-13',
    valid_to: '1956-07-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Karelo-Finnish_Soviet_Socialist_Republic_(1953–1956).svg',
    wikidata_item_id: 'Q192180',
    license: 'Public Domain',
    historical_rationale: "Bandiera con fasce azzurra e verde della RSS Carelo-Finlandese fino al declassamento a RSSA della RSFSR il 16 luglio 1956.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kf.html',
  },
  {
    entity_id: 'GEO_SSR_1937',
    match_codes: ['GEO_SSR_1937'],
    common_name: 'RSS Georgiana (1937–1951)',
    historical_name: 'Repubblica Socialista Sovietica Georgiana (URSS — 1937–10 Apr 1951)',
    valid_from: '1937-02-13',
    valid_to: '1951-04-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Georgian_Soviet_Socialist_Republic_(1937–1951).svg',
    wikidata_item_id: 'Q130229',
    license: 'Public Domain',
    historical_rationale: "Bandiera con scritta georgiana dorata della RSS Georgiana fino al decreto dell'11 aprile 1951.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ge.html',
  },
  {
    entity_id: 'GEO_SSR_1951',
    match_codes: ['GEO_SSR_1951'],
    common_name: 'RSS Georgiana (1951–1990)',
    historical_name: 'Repubblica Socialista Sovietica Georgiana (URSS — 11 Apr 1951 – 1990)',
    valid_from: '1951-04-11',
    valid_to: '1990-11-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Georgian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q130229',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Georgiana con sole azzurro raggiante nel cantone e fascia azzurra orizzontale (11 aprile 1951).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ge.html',
  },
  {
    entity_id: 'KAZ_SSR_1940',
    match_codes: ['KAZ_SSR_1940'],
    common_name: 'RSS Kazaka (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Kazaka (URSS — 1940–23 Gen 1953)',
    valid_from: '1940-11-10',
    valid_to: '1953-01-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kazakh_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q168811',
    license: 'Public Domain',
    historical_rationale: "Bandiera con iscrizione cirillica bilingue della RSS Kazaka fino al 24 gennaio 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kz.html',
  },
  {
    entity_id: 'KAZ_SSR_1953',
    match_codes: ['KAZ_SSR_1953', 'KAZ'],
    common_name: 'RSS Kazaka / Kazakistan (1953–1992)',
    historical_name: 'Repubblica Socialista Sovietica Kazaka / Repubblica del Kazakistan (24 Gen 1953 – 3 Giu 1992)',
    valid_from: '1953-01-24',
    valid_to: '1992-06-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kazakh_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q168811',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Kazaka con fascia azzurra inferiore adottata il 24 gennaio 1953 e rimasta in uso anche dopo l'indipendenza del 16 dicembre 1991 fino al 4 giugno 1992.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kz.html',
  },
  {
    entity_id: 'MDA_SSR_1941',
    match_codes: ['MDA_SSR_1941'],
    common_name: 'RSS Moldava (1940/1941–1952)',
    historical_name: 'Repubblica Socialista Sovietica Moldava (URSS — Annessione Giu/Ago 1940 · Bandiera 1941–1952)',
    valid_from: '1940-06-22',
    valid_to: '1952-01-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Moldavian_Soviet_Socialist_Republic_(1941–1952).svg',
    wikidata_item_id: 'Q170895',
    license: 'Public Domain',
    historical_rationale: "Insegna rossa della RSS Moldava con sigla РССМ formalizzata il 10 febbraio 1941 dopo l'occupazione della Bessarabia (28 giugno 1940) e l'istituzione della RSSM (2 agosto 1940), in vigore fino al 31 gennaio 1952.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-md.html',
  },
  {
    entity_id: 'MDA_SSR_1952',
    match_codes: ['MDA_SSR_1952'],
    common_name: 'RSS Moldava (1952–1990)',
    historical_name: 'Repubblica Socialista Sovietica Moldava (URSS — 31 Gen 1952 – 1990)',
    valid_from: '1952-01-31',
    valid_to: '1990-04-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Moldavian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q170895',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Moldava con fascia verde centrale su campo rosso adottata il 31 gennaio 1952.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-md.html',
  },
  {
    entity_id: 'EST_SSR_1940',
    match_codes: ['EST_SSR_1940'],
    common_name: 'RSS Estone (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Estone (URSS — Giu/Ago 1940 – 5 Feb 1953)',
    valid_from: '1940-06-21',
    valid_to: '1953-02-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Estonian_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q130280',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Estone con sigla ENSV (adottata nell'autunno 1940 dopo l'occupazione sovietica del giugno 1940 e l'annessione del 6 agosto 1940) fino al 6 febbraio 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ee.html',
  },
  {
    entity_id: 'EST_SSR_1953',
    match_codes: ['EST_SSR_1953'],
    common_name: 'RSS Estone (1953–1990)',
    historical_name: 'Repubblica Socialista Sovietica Estone (URSS — 6 Feb 1953 – 1990)',
    valid_from: '1953-02-06',
    valid_to: '1990-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Estonian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q130280',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Estone con onde marine blu e bianche adottata il 6 febbraio 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ee.html',
  },
  {
    entity_id: 'LVA_SSR_1940',
    match_codes: ['LVA_SSR_1940'],
    common_name: 'RSS Lettone (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Lettone (URSS — Giu/Ago 1940 – 16 Gen 1953)',
    valid_from: '1940-06-21',
    valid_to: '1953-01-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Latvian_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q192184',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Lettone con sigla LPSR (formalizzata il 25 agosto 1940 dopo l'occupazione di giugno e l'annessione del 5 agosto 1940) fino al 17 gennaio 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-lv.html',
  },
  {
    entity_id: 'LVA_SSR_1953',
    match_codes: ['LVA_SSR_1953'],
    common_name: 'RSS Lettone (1953–1990)',
    historical_name: 'Repubblica Socialista Sovietica Lettone (URSS — 17 Gen 1953 – 1990)',
    valid_from: '1953-01-17',
    valid_to: '1990-02-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Latvian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q192184',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Lettone con onde del Mar Baltico adottata il 17 gennaio 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-lv.html',
  },
  {
    entity_id: 'LTU_SSR_1940',
    match_codes: ['LTU_SSR_1940'],
    common_name: 'RSS Lituana (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Lituana (URSS — Giu/Ago 1940 – 14 Lug 1953)',
    valid_from: '1940-06-21',
    valid_to: '1953-07-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Lithuanian_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q173761',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Lituana con sigla LIETUVOS TSR (formalizzata il 27 settembre 1940 dopo l'occupazione di giugno e l'annessione del 3 agosto 1940) fino al 15 luglio 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-lt.html',
  },
  {
    entity_id: 'LTU_SSR_1953',
    match_codes: ['LTU_SSR_1953'],
    common_name: 'RSS Lituana (1953–1988)',
    historical_name: 'Repubblica Socialista Sovietica Lituana (URSS — 15 Lug 1953 – 17 Nov 1988)',
    valid_from: '1953-07-15',
    valid_to: '1988-11-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Lithuanian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q173761',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Lituana con fasce bianca e verde inferiori adottata il 15 luglio 1953 e sostituita il 18 novembre 1988 dal ripristino del tricolore storico.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-lt.html',
  },
  {
    entity_id: 'LTU_SSR_1988',
    match_codes: ['LTU_SSR_1988', 'LIT'],
    common_name: 'RSS Lituana / Lituania — Tricolore Ripristinato (1988–2004)',
    historical_name: 'Repubblica Socialista Sovietica Lituana / Repubblica di Lituania — Tricolore Giallo-Verde-Rosso (18 Novembre 1988 – 31 Agosto 2004)',
    valid_from: '1988-11-18',
    valid_to: '2004-08-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lithuania_(1988–2004).svg',
    wikidata_item_id: 'Q173761',
    license: 'Public Domain',
    historical_rationale: "Emendamento costituzionale del Soviet Supremo della RSS Lituana del 18 novembre 1988 che ripristina ufficialmente il tricolore nazionale giallo-verde-rosso in proporzioni 1:2 (sostituito dall'emendamento di formato 3:5 nel 2004).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lt.html',
  },
  // URSS — ZSFSR (fino al 5 Dic 1936), Caucaso (Armenia, Azerbaigian), Asia Centrale (Uzbekistan, Turkmenistan, Tagikistan, Kirghizistan) & Kazakistan 1937–1940
  {
    entity_id: 'TSFSR_1922',
    match_codes: ['TSFSR_1922', 'ZSFSR'],
    common_name: 'RSFS Transcaucasica (1922–1936)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Transcaucasica (URSS — 13 Dic 1922 – 5 Dic 1936)',
    valid_from: '1922-12-13',
    valid_to: '1936-12-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Transcaucasian_SFSR.svg',
    wikidata_item_id: 'Q545205',
    license: 'Public Domain',
    historical_rationale: 'Bandiera costituzionale della RSFS Transcaucasica (Georgia, Armenia e Azerbaigian riunite fino allo scioglimento con la Costituzione Staliniana del 5 dicembre 1936).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tc.html',
  },
  {
    entity_id: 'ARM_SSR_1937',
    match_codes: ['ARM_SSR_1937'],
    common_name: 'RSS Armena (1937–1940)',
    historical_name: 'Repubblica Socialista Sovietica Armena (URSS — 23 Mar 1937 – 5 Set 1940)',
    valid_from: '1937-03-23',
    valid_to: '1940-09-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Armenian_Soviet_Socialist_Republic_(1936–1940).svg',
    wikidata_item_id: 'Q132856',
    license: 'Public Domain',
    historical_rationale: 'Prima bandiera della RSS Armena dopo lo scioglimento della ZSFSR, con falce e martello e sigla armena dorata ХССР (HSSR).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-am.html',
  },
  {
    entity_id: 'ARM_SSR_1940',
    match_codes: ['ARM_SSR_1940'],
    common_name: 'RSS Armena (1940–1952)',
    historical_name: 'Repubblica Socialista Sovietica Armena (URSS — 6 Set 1940 – 16 Dic 1952)',
    valid_from: '1940-09-06',
    valid_to: '1952-12-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Armenian_Soviet_Socialist_Republic_(1940–1952).svg',
    wikidata_item_id: 'Q132856',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Armena adottata il 6 settembre 1940 con la nuova sigla armena ՀՍՍՌ (HSSR) sotto falce e martello.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-am.html',
  },
  {
    entity_id: 'ARM_SSR_1952',
    match_codes: ['ARM_SSR_1952'],
    common_name: 'RSS Armena (1952–1990)',
    historical_name: 'Repubblica Socialista Sovietica Armena (URSS — 17 Dic 1952 – 24 Ago 1990)',
    valid_from: '1952-12-17',
    valid_to: '1990-08-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Armenian_Soviet_Socialist_Republic_(1952–1990).svg',
    wikidata_item_id: 'Q132856',
    license: 'Public Domain',
    historical_rationale: 'Bandiera postbellica della RSS Armena con fascia centrale blu reale adottata con decreto del 17 dicembre 1952.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-am.html',
  },
  {
    entity_id: 'AZE_SSR_1937',
    match_codes: ['AZE_SSR_1937'],
    common_name: 'RSS Azera (1937–1940)',
    historical_name: 'Repubblica Socialista Sovietica Azera (URSS — 14 Mar 1937 – 19 Mar 1940)',
    valid_from: '1937-03-14',
    valid_to: '1940-03-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1937–1940).svg',
    wikidata_item_id: 'Q131337',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Azera con sigla AzSSR in alfabeto latino turco unificato (Costituzione del 14 marzo 1937).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-az.html',
  },
  {
    entity_id: 'AZE_SSR_1940',
    match_codes: ['AZE_SSR_1940'],
    common_name: 'RSS Azera (1940–1952)',
    historical_name: 'Repubblica Socialista Sovietica Azera (URSS — 20 Mar 1940 – 6 Ott 1952)',
    valid_from: '1940-03-20',
    valid_to: '1952-10-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1940–1952).svg',
    wikidata_item_id: 'Q131337',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Azera adottata il 20 marzo 1940 con la sigla cirillica АзССР a seguito della cirillizzazione dell’azero.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-az.html',
  },
  {
    entity_id: 'AZE_SSR_1952',
    match_codes: ['AZE_SSR_1952'],
    common_name: 'RSS Azera (1952–1991)',
    historical_name: 'Repubblica Socialista Sovietica Azera (URSS — 7 Ott 1952 – 5 Feb 1991)',
    valid_from: '1952-10-07',
    valid_to: '1991-02-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q131337',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Azera con fascia blu inferiore (1/4 dell’altezza) adottata il 7 ottobre 1952.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-az.html',
  },
  {
    entity_id: 'UZB_SSR_1935',
    match_codes: ['UZB_SSR_1935'],
    common_name: 'RSS Uzbeka (1935–1937)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka (URSS — 1935 – 13 Feb 1937)',
    valid_from: '1935-01-01',
    valid_to: '1937-02-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1935–1937).svg',
    wikidata_item_id: 'Q484578',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Uzbeka in vigore al 1° gennaio 1936 con sigla latina dorata OzSSR.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz.html',
  },
  {
    entity_id: 'UZB_SSR_1937',
    match_codes: ['UZB_SSR_1937'],
    common_name: 'RSS Uzbeka (1937–1941)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka (URSS — 14 Feb 1937 – 15 Gen 1941)',
    valid_from: '1937-02-14',
    valid_to: '1941-01-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1937–1941).svg',
    wikidata_item_id: 'Q484578',
    license: 'Public Domain',
    historical_rationale: 'Bandiera costituzionale della RSS Uzbeka (14 febbraio 1937) con doppia scritta in caratteri latini uzbechi e cirillici russi.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz.html',
  },
  {
    entity_id: 'UZB_SSR_1941',
    match_codes: ['UZB_SSR_1941'],
    common_name: 'RSS Uzbeka (1941–1952)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka (URSS — 16 Gen 1941 – 28 Ago 1952)',
    valid_from: '1941-01-16',
    valid_to: '1952-08-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1941–1952).svg',
    wikidata_item_id: 'Q484578',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Uzbeka adottata il 16 gennaio 1941 con doppia iscrizione cirillica ЎзССР / УзССР.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz.html',
  },
  {
    entity_id: 'UZB_SSR_1952',
    match_codes: ['UZB_SSR_1952'],
    common_name: 'RSS Uzbeka (1952–1991)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka (URSS — 29 Ago 1952 – 18 Nov 1991)',
    valid_from: '1952-08-29',
    valid_to: '1991-11-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1952–1991).svg',
    wikidata_item_id: 'Q484578',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Uzbeka con fascia centrale azzurra bordata di bianco adottata con decreto del 29 agosto 1952.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz.html',
  },
  {
    entity_id: 'TKM_SSR_1926',
    match_codes: ['TKM_SSR_1926'],
    common_name: 'RSS Turkmena (1926–1937)',
    historical_name: 'Repubblica Socialista Sovietica Turkmena (URSS — 6 Ott 1926 – 1 Mar 1937)',
    valid_from: '1926-10-06',
    valid_to: '1937-03-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkmen_Soviet_Socialist_Republic_(1926-1937).svg',
    wikidata_item_id: 'Q199707',
    license: 'Public Domain',
    historical_rationale: 'Prima bandiera statale della RSS Turkmena con falce e martello e stella rossa orlata d’oro (art. 83 Costituzione 1926).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tm.html',
  },
  {
    entity_id: 'TKM_SSR_1937',
    match_codes: ['TKM_SSR_1937'],
    common_name: 'RSS Turkmena (1937–1940)',
    historical_name: 'Repubblica Socialista Sovietica Turkmena (URSS — 2 Mar 1937 – 18 Lug 1940)',
    valid_from: '1937-03-02',
    valid_to: '1940-07-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkmen_Soviet_Socialist_Republic_(1937–1940).svg',
    wikidata_item_id: 'Q199707',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Turkmena con sigla latina T.S.S.R. (Costituzione del 2 marzo 1937).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tm.html',
  },
  {
    entity_id: 'TKM_SSR_1940',
    match_codes: ['TKM_SSR_1940'],
    common_name: 'RSS Turkmena (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Turkmena (URSS — 19 Lug 1940 – 31 Lug 1953)',
    valid_from: '1940-07-19',
    valid_to: '1953-07-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkmen_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q199707',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Turkmena con sigla cirillica ТССР adottata il 19 luglio 1940 dopo il passaggio al cirillico.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tm.html',
  },
  {
    entity_id: 'TKM_SSR_1953',
    match_codes: ['TKM_SSR_1953'],
    common_name: 'RSS Turkmena (1953–1974)',
    historical_name: 'Repubblica Socialista Sovietica Turkmena (URSS — 1 Ago 1953 – 22 Set 1974)',
    valid_from: '1953-08-01',
    valid_to: '1974-09-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkmen_Soviet_Socialist_Republic_(1953–1974).svg',
    wikidata_item_id: 'Q199707',
    license: 'Public Domain',
    historical_rationale: 'Bandiera postbellica della RSS Turkmena con doppia fascia azzurra orizzontale adottata il 1° agosto 1953.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tm.html',
  },
  {
    entity_id: 'TKM_SSR_1974',
    match_codes: ['TKM_SSR_1974', 'TKM'],
    common_name: 'RSS Turkmena / Turkmenistan (1974–1992)',
    historical_name: 'Repubblica Socialista Sovietica Turkmena / Turkmenistan (23 Set 1974 – 18 Feb 1992)',
    valid_from: '1974-09-23',
    valid_to: '1992-02-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkmen_Soviet_Socialist_Republic_(1974–1991).svg',
    wikidata_item_id: 'Q199707',
    license: 'Public Domain',
    historical_rationale: "Versione riformata con il decreto del 23 settembre 1974 sullo statuto della bandiera della RSS Turkmena e mantenuta in via transitoria dopo l'indipendenza del 27 ottobre 1991 fino all'adozione della bandiera verde del 19 febbraio 1992.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tm.html',
  },
  {
    entity_id: 'TJK_SSR_1935',
    match_codes: ['TJK_SSR_1935'],
    common_name: 'RSS Tagika (1935–1936)',
    historical_name: 'Repubblica Socialista Sovietica Tagika (URSS — 4 Lug 1935 – 25 Mag 1936)',
    valid_from: '1935-07-04',
    valid_to: '1936-05-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1935–1936).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Tagika in vigore nel gennaio 1936 con iscrizione latina ÇSS Tocikiston.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj.html',
  },
  {
    entity_id: 'TJK_SSR_1938',
    match_codes: ['TJK_SSR_1938'],
    common_name: 'RSS Tagika (1938–1940)',
    historical_name: 'Repubblica Socialista Sovietica Tagika (URSS — 1938 – 27 Set 1940)',
    valid_from: '1938-01-01',
    valid_to: '1940-09-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1938–1940).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: 'Bandiera bilingue della RSS Tagika con iscrizione latina RSS Tocikiston e cirillica Таджикская ССР.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj.html',
  },
  {
    entity_id: 'TJK_SSR_1940',
    match_codes: ['TJK_SSR_1940'],
    common_name: 'RSS Tagika (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Tagika (URSS — 28 Set 1940 – 19 Mar 1953)',
    valid_from: '1940-09-28',
    valid_to: '1953-03-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Tagika adottata il 28 settembre 1940 con doppia iscrizione cirillica РСС Тоҷикистон / Таджикская ССР.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj.html',
  },
  {
    entity_id: 'TJK_SSR_1953',
    match_codes: ['TJK_SSR_1953'],
    common_name: 'RSS Tagika (1953–1991)',
    historical_name: 'Repubblica Socialista Sovietica Tagika (URSS — 20 Mar 1953 – 9 Set 1991)',
    valid_from: '1953-03-20',
    valid_to: '1991-09-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1953–1991),_Flag_of_Tajikistan_(1991–1992).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Tagika con bande orizzontali bianca e verde adottata il 20 marzo 1953 e sostituita il 9 settembre 1991 dalla variante di transizione priva di falce e martello (TJK_1991).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj.html',
  },
  {
    entity_id: 'KGZ_SSR_1937',
    match_codes: ['KGZ_SSR_1937'],
    common_name: 'RSS Kirghisa (1937–1940)',
    historical_name: 'Repubblica Socialista Sovietica Kirghisa (URSS — 23 Mar 1937 – 31 Ago 1940)',
    valid_from: '1937-03-23',
    valid_to: '1940-08-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kirghiz_Soviet_Socialist_Republic_(1936–1940).svg',
    wikidata_item_id: 'Q130272',
    license: 'Public Domain',
    historical_rationale: 'Prima bandiera della RSS Kirghisa (elevata da RASS nella RSFSR il 5 dicembre 1936) con sigla latina kirghisa Qьrƣьz SSR e russa Киргизская ССР.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kg.html',
  },
  {
    entity_id: 'KGZ_SSR_1940',
    match_codes: ['KGZ_SSR_1940'],
    common_name: 'RSS Kirghisa (1940–1952)',
    historical_name: 'Repubblica Socialista Sovietica Kirghisa (URSS — Set 1940 – 21 Dic 1952)',
    valid_from: '1940-09-01',
    valid_to: '1952-12-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kirghiz_Soviet_Socialist_Republic_(1940–1952).svg',
    wikidata_item_id: 'Q130272',
    license: 'Public Domain',
    historical_rationale: 'Bandiera della RSS Kirghisa aggiornata in caratteri cirillici КЫРГЫЗ ССР / КИРГИЗСКАЯ ССР dal settembre 1940 fino al dicembre 1952.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kg.html',
  },
  {
    entity_id: 'KGZ_SSR_1952',
    match_codes: ['KGZ_SSR_1952', 'KGZ'],
    common_name: 'RSS Kirghisa / Kirghizistan (1952–1992)',
    historical_name: 'Repubblica Socialista Sovietica Kirghisa / Repubblica del Kirghizistan (22 Dic 1952 – 3 Mar 1992)',
    valid_from: '1952-12-22',
    valid_to: '1992-03-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kirghiz_Soviet_Socialist_Republic_(1952–1991);_Flag_of_Kyrgyzstan_(1991–1992).svg',
    wikidata_item_id: 'Q130272',
    license: 'Public Domain',
    historical_rationale: "Bandiera della RSS Kirghisa con fascia centrale blu navy attraversata da riga bianca adottata il 22 dicembre 1952 e mantenuta dopo l'indipendenza del 31 agosto 1991 fino al 3 marzo 1992.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kg.html',
  },
  {
    entity_id: 'KAZ_SSR_1937',
    match_codes: ['KAZ_SSR_1937'],
    common_name: 'RSS Kazaka (1937–1940)',
    historical_name: 'Repubblica Socialista Sovietica Kazaka (URSS — 26 Mar 1937 – 9 Nov 1940)',
    valid_from: '1937-03-26',
    valid_to: '1940-11-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Kazakh_Soviet_Socialist_Republic_(1937–1940).svg',
    wikidata_item_id: 'Q168811',
    license: 'Public Domain',
    historical_rationale: 'Prima bandiera della RSS Kazaka (elevata da RASS nella RSFSR il 5 dicembre 1936) con doppia sigla Qazaq SSR / Казахская ССР fino al 10 novembre 1940.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kz.html',
  },
  // BALCANI — ALBANIA (1934–1944), CROAZIA BANOVINA & NDH (1939–1945), SERBIA NEDIĆ, MONTENEGRO & LUBIANA OZAK
  {
    entity_id: 'ALB_1934',
    match_codes: ['ALB_1934'],
    common_name: "Regno d'Albania (Re Zog I, 1934–1939)",
    historical_name: 'Mbretëria Shqiptare (1934–7 Apr 1939)',
    valid_from: '1934-06-28',
    valid_to: '1939-04-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1934–1939).svg',
    wikidata_item_id: 'Q149334',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Regno d'Albania di Re Zog I con aquila bicipite nera ed Elmo di Skanderbeg.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1928.html',
  },
  {
    entity_id: 'ALB_1939',
    match_codes: ['ALB_1939', 'ALB_1939_CIVIL'],
    common_name: "Regno d'Albania in Unione Personale con l'Italia (1939–1943)",
    historical_name: "Mbretëria Shqiptare — Unione Personale sotto Vittorio Emanuele III (1939–1943)",
    valid_from: '1939-04-07',
    valid_to: '1943-09-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1939-1943;_crowned).svg',
    wikidata_item_id: 'Q1075878',
    license: 'Public Domain',
    historical_rationale: "Invasione aprile 1939 & decreto reale del 28 settembre 1939: aquila bicipite albanese fiancheggiata dai fasci littori e dai nodi Savoia sotto l'Elmo di Skanderbeg.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1939.html',
  },
  {
    entity_id: 'ALB_1943',
    match_codes: ['ALB_1943'],
    common_name: "Regno d'Albania (Reggenza sotto Occupazione Tedesca, 1943–1944)",
    historical_name: 'Mbretëria Shqiptare — Këshilli i Naltë i Regjencës (Set 1943 – Nov 1944)',
    valid_from: '1943-09-08',
    valid_to: '1944-11-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1943–1944).svg',
    wikidata_item_id: 'Q2397848',
    license: 'Public Domain',
    historical_rationale: "Con l'armistizio italiano del settembre 1943 e l'occupazione tedesca vengono aboliti i fasci littori e ripristinato il drappo 1:2 con aquila bicipite albanese fino alla liberazione del novembre 1944.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1943.html',
  },
  {
    entity_id: 'CRO_BANOVINA_1939',
    match_codes: ['CRO_BANOVINA_1939'],
    common_name: 'Banovina di Croazia (1939–1941)',
    historical_name: 'Banovina Hrvatska — Kraljevina Jugoslavija (26 Ago 1939 – Apr 1941)',
    valid_from: '1939-08-26',
    valid_to: '1941-04-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Banate_of_Croatia_(1939-1941).svg',
    wikidata_item_id: 'Q659029',
    license: 'Public Domain',
    historical_rationale: 'Entità autonoma creata con l\'Accordo Cvetković-Maček del 26 agosto 1939: tricolore croato caricato con lo scudo šahovnica a primo scacco rosso.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr_ban.html',
  },
  {
    entity_id: 'CRO_WAR_1941',
    match_codes: ['CRO', 'NDH', 'CRO_WAR_1941', 'CRO_STATE_2_3', 'CRO_CIVIL_1941'],
    common_name: 'Stato Indipendente di Croazia — NDH (1941–1945)',
    historical_name: 'Nezavisna Država Hrvatska — Ratna i Državna Zastava (1941–1945)',
    valid_from: '1941-04-06',
    valid_to: '1945-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'War_flag_of_Croatia_(1941–1945).svg',
    wikidata_item_id: 'Q153126',
    license: 'Public Domain',
    historical_rationale: 'Legge statutaria sui simboli dell\'NDH (aprile 1941): bandiera di Stato (2:5 / 2:3), bandiera civile e insegna di guerra/marina (Ratna i Pomorska Zastava).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr_1941.html',
  },
  {
    entity_id: 'SLO_1939',
    match_codes: ['SLO', 'SVK_1939', 'SLOVAKIA_1939', 'FIRST_SLOVAK_REPUBLIC'],
    common_name: 'Prima Repubblica Slovacca (1939–1945)',
    historical_name: 'Slovenský štát / Slovenská republika (14 Mar 1939 – 8 Mag 1945)',
    valid_from: '1939-03-14',
    valid_to: '1945-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_First_Slovak_Republic_1939-1945.svg',
    wikidata_item_id: 'Q154409',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale bianco-blu-rosso (ufficializzato con Legge n. 151 del 23 giugno 1939) della Prima Repubblica Slovacca di Jozef Tiso, Stato satellite dell'Asse dalla dissoluzione della Cecoslovacchia (14 marzo 1939) fino alla capitolazione del maggio 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sk-1939.html',
  },
  {
    entity_id: 'SER_1941',
    match_codes: ['SER_1941'],
    common_name: 'Serbia — Governo di Salvezza Nazionale (1941–1944)',
    historical_name: 'Vlada Nacionalnog Spasa (Milan Nedić — 29 Ago 1941 – Ott 1944)',
    valid_from: '1941-08-29',
    valid_to: '1944-10-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Government_of_National_Salvation_(occupied_Yugoslavia).svg',
    wikidata_item_id: 'Q703716',
    license: 'Public Domain',
    historical_rationale: 'Bandiera usata dall\'amministrazione collaborazionista del generale Milan Nedić sotto comando militare tedesco in Serbia fino alla liberazione di Belgrado (20 ottobre 1944).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/rs_1941.html',
  },
  {
    entity_id: 'BIH_1878',
    match_codes: ['BIH_1878', 'BIH', 'BOSNIA_1878'],
    common_name: 'Bosnia ed Erzegovina (Occupazione AHE 1878–1908)',
    historical_name: 'Bosnia und Herzegowina — Bandiera Provinciale pre-Annessione (29 Lug 1878 – 4 Ott 1908)',
    valid_from: '1878-07-29',
    valid_to: '1908-10-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bosnia_(1878–1908).svg',
    wikidata_item_id: 'Q781495',
    license: 'Public Domain',
    historical_rationale: "Bandiera provinciale della Bosnia ed Erzegovina durante l'occupazione/amministrazione austro-ungarica sotto sovranità nominale ottomana de iure (Trattato di Berlino 1878 – annessione del 5–6 ottobre 1908).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba_ah.html',
  },
  {
    entity_id: 'CAM_1863',
    match_codes: ['CAM_1863', 'CAM_PROTECTORATE'],
    common_name: 'Protettorato Francese di Cambogia (1863–1948)',
    historical_name: 'Protectorat français du Cambodge (11 Ago 1863 – 29 Ott 1948)',
    valid_from: '1863-08-11',
    valid_to: '1948-10-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia_(1863–1948).svg',
    wikidata_item_id: 'Q424',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Protettorato Francese di Cambogia nell'Indocina Francese (include Battambang, Siem Reap e Sisophon cedute dal Siam col Trattato del 23 marzo 1907).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-1863.html',
  },
  {
    entity_id: 'BIH_1908',
    match_codes: ['BIH', 'BIH_1908', 'BOSNIA_1908'],
    common_name: 'Condominio di Bosnia ed Erzegovina (1908–1918)',
    historical_name: 'Kondominium Bosnien und Herzegowina — Bandiera Provinciale Rosso-Gialla (5 Ott 1908 – 29 Ott 1918)',
    valid_from: '1908-10-05',
    valid_to: '1918-10-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bosnia_(1908–1918).svg',
    wikidata_item_id: 'Q781495',
    license: 'Public Domain',
    historical_rationale: 'Bandiera provinciale bicolore orizzontale rosso-gialla del Condominio Austro-Ungarico di Bosnia ed Erzegovina adottata a seguito dell’annessione unilaterale proclamata dall’Imperatore Francesco Giuseppe I il 5–6 ottobre 1908 (non ancora riconosciuta internazionalmente al 31 dicembre 1908).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba-ah.html',
  },
  {
    entity_id: 'MNE_1905',
    match_codes: ['MNE', 'MNE_1905'],
    common_name: 'Principato del Montenegro (1905–1910)',
    historical_name: 'Knjaževina Crna Gora — Bandiera di Stato con Aquila Bicipite e Monogramma H.I. (19 Dic 1905 – 27 Ago 1910)',
    valid_from: '1905-12-19',
    valid_to: '1910-08-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Montenegro_(1905–1918).svg',
    wikidata_item_id: 'Q779011',
    license: 'Public Domain (PD-MNEGov)',
    historical_rationale: 'Bandiera di Stato ufficiale del Principato del Montenegro (Art. 39 della Costituzione del 19 dicembre 1905 · Principe Nicola I Petrović-Njegoš): tricolore rosso-blu-bianco caricato al centro dall’aquila bicipite bianca coronata con leone passante d’oro e monogramma cirillico H.I. Rimane Principato fino all’elevazione a Regno del 28 agosto 1910.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/me_1910.html',
  },
  {
    entity_id: 'MNE_1910',
    match_codes: ['MNE', 'MNE_1910'],
    common_name: 'Regno del Montenegro (1910–1918)',
    historical_name: 'Kraljevina Crna Gora — Bandiera di Stato con Aquila Bicipite e Monogramma H.I. (28 Ago 1910 – 26 Nov 1918)',
    valid_from: '1910-08-28',
    valid_to: '1918-11-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Montenegro_(1905–1918).svg',
    wikidata_item_id: 'Q386496',
    license: 'Public Domain (PD-MNEGov)',
    historical_rationale: 'Bandiera di Stato ufficiale del Regno del Montenegro proclamato da Re Nicola I Petrović-Njegoš il 28 agosto 1910: tricolore rosso-blu-bianco con aquila bicipite bianca coronata, leone d’oro e monogramma cirillico H.I., in vigore fino all’Assemblea di Podgorica del 26 novembre 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/me_1910.html',
  },
  {
    entity_id: 'MNE_1941',
    match_codes: ['MNE_1941'],
    common_name: 'Montenegro — Governatorato Italiano & Occupazione Tedesca (1941–1944)',
    historical_name: 'Governatorato del Montenegro / Militärverwaltung Montenegro (1941–1944)',
    valid_from: '1941-04-06',
    valid_to: '1944-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Montenegro_(1905–1918,_1941–1944).svg',
    wikidata_item_id: 'Q749903',
    license: 'Public Domain',
    historical_rationale: 'Tricolore storico montenegrino rosso-blu-bianco riutilizzato in ambito territoriale sotto il Governatorato Italiano (1941–1943) e l\'occupazione tedesca (1943–1944).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/me_1941.html',
  },
  {
    entity_id: 'SLO_LAIBACH_1943',
    match_codes: ['SLO_LAIBACH_1943'],
    common_name: 'Provincia di Lubiana — Provinz Laibach / Domobranci (1943–1945)',
    historical_name: 'Operationszone Adriatisches Küstenland — Provinz Laibach (Set 1943 – Mag 1945)',
    valid_from: '1943-09-08',
    valid_to: '1945-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Slovene_Home_Guard.svg',
    wikidata_item_id: 'Q699084',
    license: 'Public Domain',
    historical_rationale: 'Vessillo territoriale della Carniola/Guardia Civica Slovena reintrodotto nella Provincia di Lubiana integrata nell\'OZAK tedesca tra settembre 1943 e maggio 1945.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/si_1943.html',
  },
  {
    entity_id: 'FMS_1895',
    match_codes: ['FMS_1895'],
    common_name: 'Federated Malay States (1895–1946)',
    historical_name: 'Federated Malay States — Protettorato Britannico (Perak, Selangor, Negeri Sembilan, Pahang)',
    valid_from: '1895-07-01',
    valid_to: '1946-03-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Federated_Malay_States_(1895–1946).svg',
    wikidata_item_id: 'Q1400264',
    license: 'Public Domain',
    historical_rationale: 'Bandiera federale a 4 fasce (bianco, rosso, giallo, nero) con tigre in salto, in vigore nei Federated Malay States dal 1895 fino allo scioglimento il 31 marzo 1946.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-fms.html',
  },
  {
    entity_id: 'JOH_1871',
    match_codes: ['JOH_1871'],
    common_name: 'Sultanato di Johor (1871–1948)',
    historical_name: 'Unfederated Malay States — Sultanate of Johor',
    valid_from: '1871-01-01',
    valid_to: '1965-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Johor.svg',
    wikidata_item_id: 'Q1426630',
    license: 'Public Domain',
    historical_rationale: 'Bandiera statale del Sultanato di Johor (Stato Malese Non Federato sotto protettorato britannico nel 1936).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-jo.html',
  },
  {
    entity_id: 'KED_1912',
    match_codes: ['KED_1912'],
    common_name: 'Sultanato di Kedah (1912–1948)',
    historical_name: 'Unfederated Malay States — Sultanate of Kedah',
    valid_from: '1912-01-01',
    valid_to: '1965-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kedah.svg',
    wikidata_item_id: 'Q2118874',
    license: 'Public Domain',
    historical_rationale: 'Bandiera statale rossa con mezzaluna verde, scudo dorato e spighe di riso del Sultanato di Kedah (Unfederated Malay States).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-kd.html',
  },
  {
    entity_id: 'KEL_1924',
    match_codes: ['KEL_1924'],
    common_name: 'Sultanato di Kelantan (1924–1948)',
    historical_name: 'Unfederated Malay States — Sultanate of Kelantan',
    valid_from: '1924-01-01',
    valid_to: '1965-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kelantan.svg',
    wikidata_item_id: 'Q2586655',
    license: 'Public Domain',
    historical_rationale: 'Bandiera statale rossa con emblema bianco a mezzaluna, stella, lance e kris del Sultanato di Kelantan (dal 1924).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-kn.html',
  },
  {
    entity_id: 'PER_1870',
    match_codes: ['PER_1870'],
    common_name: 'Regno di Perlis (1870–1948)',
    historical_name: 'Unfederated Malay States — State of Perlis',
    valid_from: '1870-01-01',
    valid_to: '1965-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Perlis.svg',
    wikidata_item_id: 'Q1859500',
    license: 'Public Domain',
    historical_rationale: 'Bicolore giallo-blu del Regno di Perlis (Unfederated Malay States sotto protettorato britannico).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-ps.html',
  },
  {
    entity_id: 'TRG_1933',
    match_codes: ['TRG_1933'],
    common_name: 'Sultanato di Terengganu (1933–1947)',
    historical_name: 'Unfederated Malay States — Sultanate of Terengganu (1933–1947)',
    valid_from: '1933-01-01',
    valid_to: '1947-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Terengganu_(1933_-_1947).svg',
    wikidata_item_id: 'Q2595140',
    license: 'Public Domain',
    historical_rationale: 'Versione storica 1933–1947 della bandiera di Terengganu con bordo bianco attorno al campo nero caricato di mezzaluna e stella.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-tr.html',
  },
  {
    entity_id: 'BRU_1906',
    match_codes: ['BRU_1906'],
    common_name: 'Sultanato del Brunei (1906–1959)',
    historical_name: 'State of Brunei — Protettorato Britannico (1906–1959)',
    valid_from: '1906-01-01',
    valid_to: '1959-09-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brunei_1906-1959.svg',
    wikidata_item_id: 'Q103063',
    license: 'Public Domain',
    historical_rationale: 'Bandiera gialla con banda diagonale bianco-nera priva dello stemma rosso (introdotto il 29 settembre 1959).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/bn_1906.html',
  },
  // REGISTRO VESSILLOLOGICO 1959 (Step 36 — 31 Dicembre 1959)
  {
    entity_id: 'USA_49_1959',
    match_codes: ['USA', 'US', 'UNITED_STATES', 'AMERICA', 'USA_49_1959'],
    common_name: "Stati Uniti d'America (49 Stelle)",
    historical_name: 'United States of America (49-Star Flag · Ammissione Alaska 3 Gen 1959)',
    valid_from: '1959-07-04',
    valid_to: '1960-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1959–1960).svg',
    wikidata_item_id: 'Q30',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale statunitense a 49 stelle (7 file sfalsate da 7 stelle) entrata in vigore il 4 luglio 1959 a seguito dell'ammissione dell'Alaska come 49° Stato (3 gennaio 1959). Pur essendo stato promulgato il disegno a 50 stelle con l'Ordine Esecutivo 10834 del 21 agosto 1959 dopo l'ammissione delle Hawaii, la bandiera a 49 stelle restò legalmente ufficiale fino al 3 luglio 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/us-1959.html',
  },
  {
    entity_id: 'USA_50_1960',
    match_codes: ['USA', 'US', 'UNITED_STATES', 'AMERICA', 'USA_50_1960'],
    common_name: "Stati Uniti d'America (50 Stelle — EO 10834)",
    historical_name: 'United States of America (50-Star Flag · Ordine Esecutivo 10834 del 21 Ago 1959, in vigore 4 Lug 1960)',
    valid_from: '1960-07-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States.svg',
    wikidata_item_id: 'Q30',
    license: 'Public Domain',
    historical_rationale: "Bandiera a 50 stelle (9 file alternate da 6 e 5 stelle) approvata con Executive Order 10834 del Presidente Eisenhower il 21 agosto 1959 all'ammissione delle Hawaii quale 50° Stato federato ed entrata ufficialmente in vigore il 4 luglio 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/us.html',
  },
  {
    entity_id: 'IRQ_1959',
    match_codes: ['IRQ', 'IQ', 'IRAQ', 'IRAK', 'IRQ_1959'],
    common_name: "Repubblica d'Iraq (Qasim 1959–1963)",
    historical_name: "Al-Jumhūriyyah al-‘Irāqiyyah — Bandiera Repubblicana di Qasim (14 Luglio 1959 – 1963)",
    valid_from: '1959-07-14',
    valid_to: '1963-07-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iraq_(1959–1963).svg',
    wikidata_item_id: 'Q796',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale nero-bianco-verde adottato il 14 luglio 1959 dal governo rivoluzionario di Abd al-Karim Qasim con al centro una stella rossa a otto punte (simbolo kurdo-arabo) e un disco giallo oro bordato di bianco; in vigore fino al golpe baathista del 1963.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/iq_1959.html',
  },
  {
    entity_id: 'SGP_1946',
    match_codes: ['SGP_1946'],
    common_name: 'Colonia della Corona di Singapore (1946–1959)',
    historical_name: 'Crown Colony of Singapore — Blue Ensign Coloniale (1° Apr 1946 – 2 Dic 1959)',
    valid_from: '1946-04-01',
    valid_to: '1959-12-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Singapore_(1946-1959).svg',
    wikidata_item_id: 'Q334',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica separata dagli Straits Settlements il 1° aprile 1946 con stemma a corona singola sulla losanga rossa, in vigore fino al 2 dicembre 1959.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sg_colon.html',
  },
  {
    entity_id: 'SGP_1959',
    match_codes: ['SGP_1959'],
    common_name: 'Stato di Singapore (Majulah Singapura, 3 Dic 1959 – 8 Ago 1965)',
    historical_name: 'State of Singapore — Bandiera Nazionale adottata il 3 Dicembre 1959',
    valid_from: '1959-12-03',
    valid_to: '1965-08-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Singapore.svg',
    wikidata_item_id: 'Q334',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale rosso-bianco con mezzaluna e cinque stelle bianche nel cantone adottato il 3 dicembre 1959 dallo Stato autonomo di Singapore (Primo Ministro Lee Kuan Yew) in sostituzione della Blue Ensign coloniale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sg.html',
  },
  {
    entity_id: 'SGP_1965',
    match_codes: ['SGP_1965', 'SGP', 'SINGAPORE'],
    common_name: 'Repubblica di Singapore',
    historical_name: 'Republic of Singapore — Bandiera Sovrana (9 Agosto 1965)',
    valid_from: '1965-08-09',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Singapore.svg',
    wikidata_item_id: 'Q334',
    license: 'Public Domain',
    historical_rationale: "Con la separazione/espulsione dalla Federazione della Malaysia il 9 agosto 1965 (Proclamation of Singapore), lo stesso bicolore rosso-bianco del 1959 diviene ufficialmente la bandiera nazionale dello Stato sovrano indipendente di Singapore.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sg.html',
  },
  {
    entity_id: 'MLI_FED_1959',
    match_codes: ['MLI_FED_1959', 'MLI', 'MALI'],
    common_name: 'Federazione del Mali / Repubblica del Mali (1959–1° Mar 1961)',
    historical_name: 'Fédération du Mali (1959) -> République du Mali con kanaga provvisorio fino al 1° Mar 1961',
    valid_from: '1959-04-04',
    valid_to: '1961-02-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mali_(1959–1961).svg',
    wikidata_item_id: 'Q624510',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale verde-giallo-rosso con l'ideogramma nero della maschera Dogon kanaga adottato il 4 aprile 1959 e mantenuto provvisoriamente dalla Repubblica del Mali fino al 1° marzo 1961.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ml_fed.html',
  },
  {
    entity_id: 'MRT_1959',
    match_codes: ['MRT_1959', 'MRT', 'MAURITANIA'],
    common_name: 'Repubblica Islamica di Mauritania (1959–2017)',
    historical_name: 'République Islamique de Mauritanie (1° Apr 1959 · Indipendenza 28 Nov 1960)',
    valid_from: '1959-04-01',
    valid_to: '2017-08-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mauritania_(1959–2017).svg',
    wikidata_item_id: 'Q1025',
    license: 'Public Domain',
    historical_rationale: "Bandiera verde con mezzaluna montante e stella a cinque punte giallo oro adottata il 1° aprile 1959 e mantenuta all'indipendenza del 28 novembre 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mr-1959.html',
  },
  {
    entity_id: 'GAB_1959',
    match_codes: ['GAB_1959'],
    common_name: 'Repubblica Gabonese (1959–1960)',
    historical_name: 'République Gabonaise — Tricolore Orizzontale con Cantone Francese (29 Giugno 1959 – 8 Agosto 1960)',
    valid_from: '1959-06-29',
    valid_to: '1960-08-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Gabon_(1959–1960).svg',
    wikidata_item_id: 'Q1000',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera della Repubblica Gabonese adottata il 29 giugno 1959 con striscia gialla centrale stretta (metà delle bande verde e blu) e il Tricolore Francese nel cantone superiore sinistro (rimosso solo il 9 agosto 1960).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ga_1959.html',
  },
  {
    entity_id: 'TCD_1959',
    match_codes: ['TCD_1959', 'TCD', 'CHAD', 'CIAD', 'TCD_FAN', 'TCD_FAT'],
    common_name: 'Repubblica del Ciad (dal 6 Nov 1959)',
    historical_name: 'République du Tchad (6 Nov 1959 · Indipendenza 11 Ago 1960)',
    valid_from: '1959-11-06',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Chad.svg',
    wikidata_item_id: 'Q657',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale blu-giallo-rosso adottato dalla Repubblica del Ciad il 6 novembre 1959 e confermato all'indipendenza dell'11 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/td.html',
  },
  {
    entity_id: 'FROLINAT_1966',
    match_codes: ['FROLINAT_1966', 'TCD_FROLINAT', 'FROLINAT', 'FAP_TCHAD'],
    common_name: 'FROLINAT — Front de Libération Nationale du Tchad',
    historical_name: 'Front de Libération Nationale du Tchad (Fondato a Nyala il 22 Giu 1966)',
    valid_from: '1966-06-22',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_Frolinat.svg',
    wikidata_item_id: 'Q1469702',
    license: 'Public Domain',
    historical_rationale: 'Bandiera storica bicolore rossa e celeste con scaglione bianco all’asta caricato della mezzaluna e stella verdi adottata dal FROLINAT nella guerra civile ciadiana dal giugno 1966.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/td%7Dfroli.html',
  },
  {
    entity_id: 'BEN_1959',
    match_codes: ['BEN_1959', 'BEN', 'DAHOMEY', 'BENIN'],
    common_name: 'Repubblica del Dahomey (1959–1975)',
    historical_name: 'République du Dahomey (16 Nov 1959 · Indipendenza 1° Ago 1960)',
    valid_from: '1959-11-16',
    valid_to: '1975-11-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Benin.svg',
    wikidata_item_id: 'Q962',
    license: 'Public Domain',
    historical_rationale: "Bandiera verde-giallo-rosso adottata dalla Repubblica del Dahomey il 16 novembre 1959 e mantenuta all'indipendenza del 1° agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bj.html',
  },
  {
    entity_id: 'BEN_1975',
    match_codes: ['BEN_1975', 'BEN', 'BENIN', 'PEOPLES_REPUBLIC_OF_BENIN'],
    common_name: 'Repubblica Popolare del Benin (1975–1990)',
    historical_name: 'République Populaire du Bénin (1° Dicembre 1975 – 31 Luglio 1990)',
    valid_from: '1975-12-01',
    valid_to: '1990-07-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Benin_(1975–1990).svg',
    wikidata_item_id: 'Q102935',
    license: 'Public Domain',
    historical_rationale: "Drappo verde con stella rossa a cinque punte nel cantone superiore sinistro adottato il 1° dicembre 1975 alla proclamazione della Repubblica Popolare del Benin da parte di Mathieu Kérékou in sostituzione del tricolore del Dahomey.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bj_1975.html',
  },
  {
    entity_id: 'NER_1959',
    match_codes: ['NER_1959', 'NER', 'NIGER'],
    common_name: 'Repubblica del Niger (dal 23 Nov 1959)',
    historical_name: 'République du Niger (23 Nov 1959 · Indipendenza 3 Ago 1960)',
    valid_from: '1959-11-23',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Niger.svg',
    wikidata_item_id: 'Q1032',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale arancione-bianco-verde con disco solare arancione centrale adottato il 23 novembre 1959 e confermato all'indipendenza del 3 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ne.html',
  },
  {
    entity_id: 'CIV_1959',
    match_codes: ['CIV_1959', 'CIV', 'IVORY_COAST'],
    common_name: "Repubblica della Costa d'Avorio (dal 3 Dic 1959)",
    historical_name: "République de Côte d'Ivoire (3 Dic 1959 · Indipendenza 7 Ago 1960)",
    valid_from: '1959-12-03',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_Côte_d'Ivoire.svg",
    wikidata_item_id: 'Q1008',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale arancione-bianco-verde adottato il 3 dicembre 1959 e confermato all'indipendenza del 7 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ci.html',
  },
  {
    entity_id: 'HVO_1959',
    match_codes: ['HVO_1959', 'HVO', 'UPPER_VOLTA'],
    common_name: "Repubblica dell'Alto Volta (1959–1984)",
    historical_name: 'République de Haute-Volta (9 Dic 1959 · Indipendenza 5 Ago 1960)',
    valid_from: '1959-12-09',
    valid_to: '1984-08-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Upper_Volta.svg',
    wikidata_item_id: 'Q797422',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale nero-bianco-rosso adottato il 9 dicembre 1959 e mantenuto all'indipendenza del 5 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bf_hv.html',
  },
  {
    entity_id: 'UK_WALES_1959',
    match_codes: ['UK_WALES_1959'],
    common_name: 'Galles (dal 23 Feb 1959)',
    historical_name: 'Galles (Nazione Costitutiva del Regno Unito) — Y Ddraig Goch Moderno (dal 23 Febbraio 1959)',
    valid_from: '1959-02-23',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Wales.svg',
    wikidata_item_id: 'Q165756',
    license: 'Public Domain',
    historical_rationale: "Bandiera attuale del Galles con il Drago Rosso su campo partito bianco-verde promulgata dalla Regina Elisabetta II il 23 febbraio 1959 in sostituzione dello stendardo reale aumentato del 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gb-wales.html',
  },
  {
    entity_id: 'BRU_1959',
    match_codes: ['BRU_1959'],
    common_name: 'Sultanato del Brunei (Protettorato Britannico 1959–1983)',
    historical_name: 'State of Brunei — Protettorato Britannico & Costituzione del 29 Settembre 1959',
    valid_from: '1959-09-29',
    valid_to: '1983-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brunei.svg',
    wikidata_item_id: 'Q103063',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Sultanato del Brunei con l'emblema di Stato rosso (mezzaluna, parasole reale, ali, mani e iscrizione araba) aggiunta con la Costituzione del 29 settembre 1959 sotto protettorato UK fino al 31 dicembre 1983.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bn.html',
  },
  {
    entity_id: 'TIB_PRC_1959',
    match_codes: ['TIB', 'TIBET'],
    common_name: 'Xizang / Tibet (Amministrazione Diretta RPC, post-28 Mar 1959)',
    historical_name: 'Xizang / Tibet — Scioglimento del Kashag (28 Marzo 1959 · Sola Bandiera RPC)',
    valid_from: '1959-03-29',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_People's_Republic_of_China.svg",
    wikidata_item_id: 'Q148',
    license: 'Public Domain',
    historical_rationale: "Con l'ordinanza del Consiglio di Stato della RPC del 28 marzo 1959 dopo la Rivolta di Lhasa e la fuga del XIV Dalai Lama, il governo locale del Kashag viene abolito e con esso ogni uso ufficiale della Bandiera del Leone delle Nevi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-51.html',
  },
  // REGISTRO VESSILLOLOGICO 1960 ("L'ANNO DELL'AFRICA", CIPRO, CONGO, KATANGA, SUD KASAI — Step 37 · 31 Dicembre 1960)
  {
    entity_id: 'CYP_1960',
    match_codes: ['CYP', 'CYP_1960', 'CYPRUS', 'CIPRO'],
    common_name: 'Repubblica di Cipro (1960–2006)',
    historical_name: 'Republic of Cyprus — Disegno Originale di İsmet Güney (16 Agosto 1960 – 2006)',
    valid_from: '1960-08-16',
    valid_to: '2006-08-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cyprus_(1960–2006).svg',
    wikidata_item_id: 'Q229',
    license: 'Public Domain',
    historical_rationale: "Campo bianco con la sagoma giallo rame (#D57800) dell'isola di Cipro sopra due rami d'ulivo verdi incrociati (#4E5B31), adottata all'indipendenza del 16 agosto 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cy.html',
  },
  {
    entity_id: 'SOM_1960',
    match_codes: ['SOM', 'SOM_1960', 'SOMALIA', 'PUNTLAND'],
    common_name: 'Repubblica Somala (dal 1° Lug 1960)',
    historical_name: 'Jamhuuriyadda Soomaaliyeed — Unificazione Somaliland & AFIS (1° Luglio 1960)',
    valid_from: '1960-07-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Somalia.svg',
    wikidata_item_id: 'Q1045',
    license: 'Public Domain',
    historical_rationale: "Campo azzurro cielo (#4189DD) con stella bianca a cinque punte centrale (simbolo delle cinque terre somale), issata a Mogadiscio all'unificazione del 1° luglio 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/so.html',
  },
  {
    entity_id: 'COD_1960',
    match_codes: ['COD', 'COD_1960', 'CON_STA', 'CONGO_LEOPOLDVILLE'],
    common_name: 'Repubblica del Congo — Léopoldville (1960–Giu 1964)',
    historical_name: 'République du Congo (Congo-Léopoldville & Governo Stanleyville — 30 Giugno 1960 – 30 Giugno 1964)',
    valid_from: '1960-06-30',
    valid_to: '1964-06-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_the_Congo_(Léopoldville)_(1960–1963).svg',
    wikidata_item_id: 'Q974',
    license: 'Public Domain',
    historical_rationale: "Campo blu oltremare (#007FFF) con grande stella gialla centrale e colonna verticale di sei stelle gialle all'asta rappresentanti le sei province all'indipendenza del 30 giugno 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd_1960.html',
  },
  {
    entity_id: 'KAT_1960',
    match_codes: ['KAT', 'KAT_1960', 'KATANGA'],
    common_name: 'Stato del Katanga (1960–1963)',
    historical_name: 'État du Katanga — Secessione di Moïse Tshombe (11 Luglio 1960 – 21 Gennaio 1963)',
    valid_from: '1960-07-11',
    valid_to: '1963-01-21',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Katanga.svg',
    wikidata_item_id: 'Q752766',
    license: 'Public Domain',
    historical_rationale: "Bandiera secessionista disegnata da Louis Dressen con banda diagonale bianca caricata di tre croci handa rosse su campo rosso e verde, adottata dopo la secessione del Katanga dell'11 luglio 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-kat.html',
  },
  {
    entity_id: 'SKAS_1960',
    match_codes: ['SKAS', 'SKAS_1960', 'SOUTH_KASAI', 'SUD_KASAI'],
    common_name: 'Stato Minerario del Sud Kasai (1960–1961)',
    historical_name: 'État minier du Sud-Kasaï — Secessione di Albert Kalonji (8 Agosto 1960 – 30 Dicembre 1961)',
    valid_from: '1960-08-08',
    valid_to: '1961-12-30',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Kasai.svg',
    wikidata_item_id: 'Q914203',
    license: 'Public Domain',
    historical_rationale: "Bandiera secessionista dello Stato Minerario del Sud Kasai proclamato da Albert Kalonji l'8 agosto 1960 a Élisabethville con capitale a Bakwanga.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-skas.html',
  },
  {
    entity_id: 'NGA_1960',
    match_codes: ['NGA', 'NGA_1960', 'NIGERIA'],
    common_name: 'Federazione della Nigeria (dal 1° Ott 1960)',
    historical_name: 'Federation of Nigeria — Indipendenza nel Commonwealth (1° Ottobre 1960)',
    valid_from: '1960-10-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nigeria.svg',
    wikidata_item_id: 'Q1033',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale verde-bianco-verde 1:2 disegnato da Michael Taiwo Akinkunmi e innalzato a Lagos alla proclamazione dell'indipendenza del 1° ottobre 1960.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ng.html',
  },
  {
    entity_id: 'TOG_1960',
    match_codes: ['TOG', 'TOG_1960', 'TOGO'],
    common_name: 'Repubblica Togolese (dal 27 Apr 1960)',
    historical_name: 'République Togolaise — Indipendenza (27 Aprile 1960)',
    valid_from: '1960-04-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Togo.svg',
    wikidata_item_id: 'Q945',
    license: 'Public Domain',
    historical_rationale: "Cinque strisce verdi e gialle in sezione aurea con cantone rosso e stella bianca adottate il 27 aprile 1960 alla cessazione dell'amministrazione fiduciaria francese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tg.html',
  },
  {
    entity_id: 'CMR_1957',
    match_codes: ['CMR', 'CMR_1957', 'CAMEROON', 'CAMERUN'],
    common_name: 'Repubblica del Camerun (1957–1961, senza stelle)',
    historical_name: 'République du Cameroun (1° Gennaio 1960 – 30 Settembre 1961 · Tricolore privo di stelle)',
    valid_from: '1957-10-26',
    valid_to: '1961-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cameroon_(1957–1961).svg',
    wikidata_item_id: 'Q1009',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale verde-rosso-giallo privo di stelle in vigore dall'autonomia (ott 1957) all'indipendenza (1° gen 1960) fino al 30 settembre 1961 (le due stelle furono aggiunte solo il 1° ott 1961 coll'unione col Camerun Meridionale).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cm-1957.html',
  },
  {
    entity_id: 'GAB_1960',
    match_codes: ['GAB', 'GAB_1960', 'GABON'],
    common_name: 'Repubblica Gabonese (dal 9 Ago 1960)',
    historical_name: 'République Gabonaise — Tricolore Uguale senza Cantone Francese (9 Agosto 1960)',
    valid_from: '1960-08-09',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Gabon.svg',
    wikidata_item_id: 'Q1000',
    license: 'Public Domain',
    historical_rationale: "Bandiera 3:4 adottata il 9 agosto 1960 alla vigilia dell'indipendenza (17 ago) eliminando il Tricolore Francese dal cantone e rendendo uguali in altezza verde, giallo e blu.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ga.html',
  },
  {
    entity_id: 'SEN_1960',
    match_codes: ['SEN', 'SEN_1960', 'SENEGAL'],
    common_name: 'Repubblica del Senegal (dal 20 Ago 1960)',
    historical_name: 'République du Sénégal — Secessione Federazione del Mali (20 Agosto 1960)',
    valid_from: '1960-08-20',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Senegal.svg',
    wikidata_item_id: 'Q1041',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale panafricano verde-giallo-rosso con stella verde centrale a cinque punte adottato il 20 agosto 1960 sostituendo il kanaga della disciolta Federazione del Mali.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sn.html',
  },
  // 1961: SIERRA LEONE, KUWAIT, TANGANICA, CAMERUN FEDERALE, MALI SENZA KANAGA & SECESSIONE SIRIA DALLA RAU
  {
    entity_id: 'SLE_1961',
    match_codes: ['SLE_1961', 'SLE', 'SL', 'SIERRA_LEONE'],
    common_name: 'Sierra Leone (dal 27 Apr 1961)',
    historical_name: 'Sierra Leone (Indipendenza 27 Aprile 1961)',
    valid_from: '1961-04-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sierra_Leone.svg',
    wikidata_item_id: 'Q1044',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale verde-bianco-blu adottato il 27 aprile 1961 all'indipendenza dal Regno Unito.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sl.html',
  },
  {
    entity_id: 'KWT_1961',
    match_codes: ['KWT_1961', 'KWT', 'KW', 'KUW', 'KUWAIT'],
    common_name: 'Stato del Kuwait (dal 7 Set 1961)',
    historical_name: 'State of Kuwait (Bandiera Sovrana — Adottata 7 Settembre 1961)',
    valid_from: '1961-09-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kuwait.svg',
    wikidata_item_id: 'Q817',
    license: 'Public Domain',
    historical_rationale: "Bandiera panaraba con bande orizzontali verde-bianco-rosso e trapezio nero all'asta adottata per legge il 7 settembre 1961 (issata il 24 novembre 1961) dopo l'indipendenza del 19 giugno 1961.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kw.html',
  },
  {
    entity_id: 'TGN_1961',
    match_codes: ['TGN_1961', 'TGN', 'TANGANYIKA', 'TANGANICA'],
    common_name: 'Tanganica (1961–1964)',
    historical_name: 'Tanganyika (Indipendenza 9 Dicembre 1961 – 29 Giugno 1964)',
    valid_from: '1961-12-09',
    valid_to: '1964-06-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tanganyika_(1961–1964).svg',
    wikidata_item_id: 'Q649593',
    license: 'Public Domain',
    historical_rationale: "Bandiera verde con fascia orizzontale nera bordata d'oro adottata il 9 dicembre 1961 all'indipendenza del Tanganica (prima dell'unione con Zanzibar del 1964).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tz-tang.html',
  },
  {
    entity_id: 'CMR_1961',
    match_codes: ['CMR_1961', 'CMR', 'CAMEROON', 'CAMERUN'],
    common_name: 'Repubblica Federale del Camerun (1961–1975)',
    historical_name: 'République Fédérale du Cameroun (1° Ottobre 1961 – 19 Maggio 1975 · Due Stelle Gialle)',
    valid_from: '1961-10-01',
    valid_to: '1975-05-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cameroon_(1961–1975).svg',
    wikidata_item_id: 'Q1009',
    license: 'Public Domain',
    historical_rationale: "Tricolore verde-rosso-giallo con due stelle d'oro sul verde adottato il 1° ottobre 1961 per rappresentare l'unione federale tra Camerun Orientale e Camerun Meridionale ex britannico (sostituito da una sola stella nel 1975).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cm-1961.html',
  },
  {
    entity_id: 'CMR_1975',
    match_codes: ['CMR_1975', 'CMR', 'CAMEROON', 'CAMERUN'],
    common_name: 'Repubblica Unita del Camerun (dal 20 Mag 1975)',
    historical_name: 'République Unie du Cameroun (dal 20 Maggio 1975 · Stella d’Oro Centrale)',
    valid_from: '1975-05-20',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cameroon.svg',
    wikidata_item_id: 'Q102993',
    license: 'Public Domain',
    historical_rationale: "Nel terzo anniversario dello Stato unitario (20 maggio 1975), il Camerun adotta il tricolore verticale verde-rosso-giallo caricato al centro del rosso da un'unica stella d'oro a cinque punte simbolo dell'unità nazionale, in sostituzione delle due stelle federali.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cm.html',
  },
  {
    entity_id: 'MLI_1961',
    match_codes: ['MLI_1961', 'MLI', 'MALI'],
    common_name: 'Repubblica del Mali (dal 1° Mar 1961)',
    historical_name: 'République du Mali (Tricolore senza figura Kanaga — 1° Marzo 1961)',
    valid_from: '1961-03-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mali.svg',
    wikidata_item_id: 'Q912',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale panafricano verde-giallo-rosso adottato dalla Repubblica del Mali il 1° marzo 1961 eliminando la figura antropomorfa kanaga della disciolta Federazione.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ml.html',
  },
  // INDIPENDENZE & CAMBI DI REGIME 1962 (WSM, RWA, BDI, DZA, JAM, TTO, UGA, YAR, UNTEA)
  {
    entity_id: 'WSM_1962',
    match_codes: ['WSM_1962', 'WSM', 'WS', 'SAMOA', 'WESTERN_SAMOA', 'SAMOA_OCCIDENTALI'],
    common_name: 'Stato Indipendente delle Samoa Occidentali (1962)',
    historical_name: 'Independent State of Western Samoa / Malo Saʻoloto Tutoʻatasi o Samoa i Sisifo (1° Gennaio 1962)',
    valid_from: '1962-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Samoa.svg',
    wikidata_item_id: 'Q683',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con cantone blu recante le cinque stelle bianche della Croce del Sud, confermata alla proclamazione dell'indipendenza delle Samoa Occidentali il 1° gennaio 1962.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ws.html',
  },
  {
    entity_id: 'RWA_1962',
    match_codes: ['RWA_1962', 'RWA', 'RW', 'RWANDA', 'RUANDA'],
    common_name: 'Repubblica del Ruanda (1962–2001)',
    historical_name: 'République Rwandaise (Tricolore con "R" nera — 1° Luglio 1962 – 2001)',
    valid_from: '1962-07-01',
    valid_to: '2001-12-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Rwanda_(1961–2001).svg',
    wikidata_item_id: 'Q1037',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale rosso-giallo-verde caricato al centro della lettera \"R\" maiuscola nera (adottato per distinguere la Repubblica del Ruanda dalla bandiera della Guinea), in vigore dall'indipendenza del 1° luglio 1962 fino al dicembre 2001.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/rw-1962.html',
  },
  {
    entity_id: 'BDI_1962',
    match_codes: ['BDI_1962', 'BDI', 'BI', 'BURUNDI'],
    common_name: 'Regno del Burundi (1962–1966)',
    historical_name: 'Royaume du Burundi (Tamburo Reale Karyenda e Sorgo — 1° Luglio 1962 – 1966)',
    valid_from: '1962-07-01',
    valid_to: '1966-11-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burundi_(1962–1966).svg',
    wikidata_item_id: 'Q967',
    license: 'Public Domain',
    historical_rationale: "Decusse bianca su quarti rossi e verdi con disco bianco centrale recante il tamburo dinastico karyenda e una pianta di sorgo (emblemi della monarchia Mwami prima della repubblica e delle tre stelle del 1966–1967).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bi-1962.html',
  },
  {
    entity_id: 'DZA_1962',
    match_codes: ['DZA_1962', 'DZA', 'DZ', 'ALGERIA'],
    common_name: 'Repubblica Democratica Popolare di Algeria (dal 3/5 Lug 1962)',
    historical_name: 'République Algérienne Démocratique et Populaire (Indipendenza 3/5 Luglio 1962)',
    valid_from: '1962-07-03',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Algeria.svg',
    wikidata_item_id: 'Q262',
    license: 'Public Domain',
    historical_rationale: "Partito di verde e di bianco con mezzaluna e stella rossa a cinque punte al centro, proclamato bandiera nazionale sovrana il 3/5 luglio 1962 dopo gli Accordi di Évian.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/dz.html',
  },
  {
    entity_id: 'JAM_1962',
    match_codes: ['JAM_1962', 'JAM', 'JM', 'JAMAICA', 'GIAMAICA'],
    common_name: 'Giamaica (dal 6 Ago 1962)',
    historical_name: 'Dominion of Jamaica (Decusse Oro — Indipendenza 6 Agosto 1962)',
    valid_from: '1962-08-06',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Jamaica.svg',
    wikidata_item_id: 'Q766',
    license: 'Public Domain',
    historical_rationale: "Decusse diagonale gialla su triangoli verdi e neri adottata ufficialmente all'indipendenza della Giamaica il 6 agosto 1962.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jm.html',
  },
  {
    entity_id: 'TTO_1962',
    match_codes: ['TTO_1962', 'TTO', 'TT', 'TRINIDAD', 'TRINIDAD_AND_TOBAGO', 'TRINIDAD_E_TOBAGO'],
    common_name: 'Trinidad e Tobago (dal 31 Ago 1962)',
    historical_name: 'Dominion of Trinidad and Tobago (Indipendenza 31 Agosto 1962)',
    valid_from: '1962-08-31',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Trinidad_and_Tobago.svg',
    wikidata_item_id: 'Q754',
    license: 'Public Domain',
    historical_rationale: "Campo rosso traversato da banda diagonale nera bordata di bianco adottata il 31 agosto 1962 all'indipendenza di Trinidad e Tobago nel Commonwealth.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tt.html',
  },
  {
    entity_id: 'UGA_1962',
    match_codes: ['UGA_1962', 'UGA', 'UG', 'UGANDA'],
    common_name: 'Uganda (dal 9 Ott 1962)',
    historical_name: 'State of Uganda (Gru Coronata grigia — Indipendenza 9 Ottobre 1962)',
    valid_from: '1962-10-09',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Uganda.svg',
    wikidata_item_id: 'Q1036',
    license: 'Public Domain',
    historical_rationale: "Sei fasce orizzontali nero-giallo-rosso ripetute con disco bianco centrale recante la gru coronata (Balearica regulorum), adottata all'indipendenza del 9 ottobre 1962.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ug.html',
  },
  {
    entity_id: 'YAR_1962',
    match_codes: ['YAR_1962', 'YAR', 'NORTH_YEMEN', 'YEMEN_ARAB_REPUBLIC', 'REPUBBLICA_ARABA_DELLO_YEMEN'],
    common_name: 'Repubblica Araba dello Yemen — Yemen del Nord (1962–1990)',
    historical_name: 'Al-Jumhūriyya al-ʿArabiyya al-Yamaniyya (Stella Verde singola — Golpe 26–27 Settembre 1962)',
    valid_from: '1962-09-27',
    valid_to: '1990-05-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Yemen_Arab_Republic.svg',
    wikidata_item_id: 'Q267584',
    license: 'Public Domain',
    historical_rationale: "Tricolore panarabo orizzontale rosso-bianco-nero con una sola stella verde a cinque punte al centro, adottata dalla Repubblica Araba dello Yemen (YAR) dopo il colpo di Stato repubblicano del 26–27 settembre 1962.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-north.html',
  },
  {
    entity_id: 'UNTEA_1962',
    match_codes: ['UNTEA_1962', 'UNTEA'],
    common_name: 'UNTEA — Amministrazione ONU Nuova Guinea Occidentale (1° Ott 1962 – 1° Mag 1963)',
    historical_name: 'United Nations Temporary Executive Authority in West New Guinea (Accordo di New York)',
    valid_from: '1962-10-01',
    valid_to: '1963-04-30',
    flag_status: 'official',
    flag_category: 'transitional',
    file_name: 'Flag_of_the_United_Nations.svg',
    wikidata_item_id: 'Q1065',
    license: 'Public Domain',
    historical_rationale: "Insegna delle Nazioni Unite issata il 1° ottobre 1962 (in co-esposizione con la bandiera olandese fino al 31 dicembre 1962, poi con quella indonesiana fino al 1° maggio 1963) per l'amministrazione transitoria UNTEA.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/id-irian.html',
  },
  // ==========================================================
  // AGGIORNAMENTI VESSILLOLOGICI & INDIPENDENZE 1963 (MYS, KEN, ZAN, IRQ, SYR, EX-FRN)
  // ==========================================================
  {
    entity_id: 'MYS_1963',
    match_codes: ['MAL', 'MYS', 'MYS_1963', 'MALAYSIA', 'FEDERATION_OF_MALAYSIA', 'FEDERAZIONE_DELLA_MALAYSIA'],
    common_name: 'Federazione della Malaysia',
    historical_name: 'Persekutuan Malaysia — Jalur Gemilang (14 Strisce & Stella a 14 Punte · 16 Settembre 1963)',
    valid_from: '1963-09-16',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Malaysia.svg',
    wikidata_item_id: 'Q168935',
    license: 'Public Domain',
    historical_rationale: "Adottata il 16 settembre 1963 all'istituzione della Malaysia (unione degli 11 Stati della Malesia con Singapore, Sarawak e Sabah): 14 strisce orizzontali alternate rosse (#CC0001) e bianche e stella giallo oro (#FFCC00) a 14 punte con mezzaluna su cantone blu (#010066), in proporzioni 1:2.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my.html',
  },
  {
    entity_id: 'KEN_1963',
    match_codes: ['KEN', 'KEN_1963', 'KE', 'KENYA', 'REPUBLIC_OF_KENYA', 'REALM_OF_KENYA'],
    common_name: 'Kenya',
    historical_name: 'Kenya — Scudo Maasai & Lance Incrociate (Indipendenza 12 Dicembre 1963)',
    valid_from: '1963-12-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kenya.svg',
    wikidata_item_id: 'Q102975',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale nero-rosso-verde fimbriato di due sottili filetti bianchi con al centro lo scudo tradizionale Maasai sovrapposto a due lance bianche incrociate (2:3), adottata all'indipendenza del Kenya il 12 dicembre 1963 in sostituzione della Blue Ensign coloniale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ke.html',
  },
  {
    entity_id: 'ZAN_PROT',
    match_codes: ['ZAN_PROT', 'ZANZIBAR_PROTECTORATE'],
    common_name: 'Sultanato di Zanzibar (Protettorato Britannico pre-10 Dic 1963)',
    historical_name: 'Sultanate of Zanzibar — British Protectorate Red Flag (1890 – 9 Dicembre 1963)',
    valid_from: '1890-11-04',
    valid_to: '1963-12-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Zanzibar_Under_British_Rule.svg',
    wikidata_item_id: 'Q146867',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa semplice del Sultanato di Zanzibar sotto protettorato britannico fino all'indipendenza del 10 dicembre 1963 (affiancata alla Union Jack britannica nel riquadro sovrano).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tz-zz.html',
  },
  {
    entity_id: 'ZAN_1963',
    match_codes: ['ZAN', 'ZAN_1963', 'ZANZIBAR', 'SULTANATE_OF_ZANZIBAR', 'SULTANATO_DI_ZANZIBAR'],
    common_name: 'Sultanato di Zanzibar (Indipendenza 10 Dic 1963 – 11 Gen 1964)',
    historical_name: 'Sultanate of Zanzibar — Bandiera Rossa con Disco Verde e Due Chiodi di Garofano (10 Dic 1963 – 11 Gen 1964)',
    valid_from: '1963-12-10',
    valid_to: '1964-01-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Sultanate_of_Zanzibar_(1963).svg',
    wikidata_item_id: 'Q146867',
    license: 'Public Domain',
    historical_rationale: "Campo rosso (#CE1126) con al centro un disco verde (#007A3D) caricato di due chiodi di garofano giallo oro (#FCD116) in proporzioni 2:3: adottata all'indipendenza del Sultanato costituzionale il 10 dicembre 1963 e rimasta in vigore solo fino alla Rivoluzione di Zanzibar del 12 gennaio 1964.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tz-zz.html',
  },
  {
    entity_id: 'IRQ_1963',
    match_codes: ['IRQ', 'IQ', 'IRAQ', 'IRAK', 'IRQ_1963'],
    common_name: "Repubblica dell'Iraq (1963–1991)",
    historical_name: "Al-Jumhūriyyah al-‘Irāqiyyah — Tricolore a Tre Stelle Verdi (31 Luglio 1963)",
    valid_from: '1963-07-31',
    valid_to: '1991-01-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iraq_(1963–1991).svg',
    wikidata_item_id: 'Q163175',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso-bianco-nero con tre stelle verdi a cinque punte nella banda bianca (2:3), adottato il 31 luglio 1963 dal regime post-Qasim per simboleggiare la progettata federazione tripartita Iraq–Egitto–Siria in sostituzione della bandiera verticale del 1959.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/iq_1963.html',
  },
  {
    entity_id: 'SRHOD_1963',
    match_codes: ['SRHOD_1963', 'SRHOD_1924', 'SOUTHERN_RHODESIA'],
    common_name: 'Rhodesia Meridionale (Ripristino Blue Ensign 31 Dic 1963 – 7 Apr 1964)',
    historical_name: 'Self-Governing Colony of Southern Rhodesia — Blue Ensign Ripristinata (Pre-Bandiera Azzurra Apr 1964)',
    valid_from: '1963-12-31',
    valid_to: '1964-04-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Southern_Rhodesia_(1924–1964).svg',
    wikidata_item_id: 'Q750583',
    license: 'Public Domain',
    historical_rationale: "Con lo scioglimento della Federazione di Rhodesia e Nyasaland alla mezzanotte del 31 dicembre 1963, la Colonia Autonoma della Rhodesia Meridionale ripristina la propria Blue Ensign scura (1924–1964; la variante azzurro cielo sarà adottata solo nell'aprile 1964).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zw_sr23.html',
  },
  {
    entity_id: 'NRHOD_1939',
    match_codes: ['NRHOD_1939', 'NORTHERN_RHODESIA'],
    common_name: 'Protettorato della Rhodesia Settentrionale (1939–1964)',
    historical_name: 'Northern Rhodesia Protectorate — Blue Ensign Ripristinata (31 Dic 1963 – 23 Ott 1964)',
    valid_from: '1939-01-01',
    valid_to: '1964-10-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Northern_Rhodesia_(1939–1964).svg',
    wikidata_item_id: 'Q953903',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale della Rhodesia Settentrionale con aquila pescatrice d'oro e fascia ondata (vigente 1939–1953 e ripristinata il 31 dicembre 1963 allo scioglimento della Federazione fino all'indipendenza dello Zambia del 24 ottobre 1964).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zm-col.html',
  },
  {
    entity_id: 'NYAS_1925',
    match_codes: ['NYAS_1925', 'NYASALAND'],
    common_name: 'Protettorato del Nyasaland (1925–1964)',
    historical_name: 'Nyasaland Protectorate — Blue Ensign Ripristinata (31 Dic 1963 – 5 Lug 1964)',
    valid_from: '1914-05-11',
    valid_to: '1964-07-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nyasaland_(1925–1964).svg',
    wikidata_item_id: 'Q193399',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale del Nyasaland con sole nascente d'oro, albero della febbre e fiume Shire (ripristinata allo scioglimento della Federazione il 31 dicembre 1963 fino all'indipendenza del Malawi del 6 luglio 1964).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mw-col.html',
  },
  {
    entity_id: 'TZA_1964',
    match_codes: ['TZA_1964', 'TZA', 'TZ', 'TANZANIA', 'UNITED_REPUBLIC_OF_TANZANIA'],
    common_name: 'Repubblica Unita di Tanzania (dal 30 Giugno 1964)',
    historical_name: 'United Republic of Tanganyika and Zanzibar / United Republic of Tanzania (dal 1964)',
    valid_from: '1964-06-30',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tanzania.svg',
    wikidata_item_id: 'Q102993',
    license: 'Public Domain',
    historical_rationale: "Bandiera della fusione tra Tanganica e Zanzibar adottata ufficialmente il 30 giugno 1964: diagonale nera bordata d'oro che separa il triangolo superiore verde (Tanganica) e inferiore azzurro (Zanzibar/Oceano Indiano).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tz.html',
  },
  {
    entity_id: 'MWI_1964',
    match_codes: ['MWI_1964', 'MWI', 'MW', 'MALAWI', 'STATE_OF_MALAWI'],
    common_name: 'Malawi (6 Luglio 1964 – 2010)',
    historical_name: 'Malawi — Sole Nascente Rosso a 31 Raggi (6 Luglio 1964 – 29 Luglio 2010)',
    valid_from: '1964-07-06',
    valid_to: '2010-07-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Malawi.svg',
    wikidata_item_id: 'Q102967',
    license: 'Public Domain',
    historical_rationale: "Tricolore nero-rosso-verde con sole nascente rosso a 31 raggi nella banda superiore nera adottato all'indipendenza del Malawi il 6 luglio 1964.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mw.html',
  },
  {
    entity_id: 'MLT_1964',
    match_codes: ['MLT_1964', 'MLT', 'MT', 'MALTA', 'STATE_OF_MALTA', 'STATO_DI_MALTA'],
    common_name: 'Stato di Malta (dal 21 Settembre 1964)',
    historical_name: 'State of Malta / Repubblika ta’ Malta — Bicolore Bianco-Rosso con George Cross (dal 1964)',
    valid_from: '1964-09-21',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Malta.svg',
    wikidata_item_id: 'Q131206',
    license: 'Public Domain',
    historical_rationale: "Bicolore verticale bianco e rosso con George Cross d'argento bordata di rosso nel cantone, adottata all'indipendenza dello Stato di Malta il 21 settembre 1964.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mt.html',
  },
  {
    entity_id: 'ZMB_1964',
    match_codes: ['ZMB_1964', 'ZMB', 'ZM', 'ZAMBIA', 'REPUBLIC_OF_ZAMBIA'],
    common_name: 'Repubblica dello Zambia (1964–1996)',
    historical_name: 'Republic of Zambia — Verde Smeraldo Scuro (24 Ottobre 1964 – 1996)',
    valid_from: '1964-10-24',
    valid_to: '1996-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Zambia_(1964–1996).svg',
    wikidata_item_id: 'Q102960',
    license: 'Public Domain',
    historical_rationale: "Bandiera originale dell'indipendenza dello Zambia (24 ottobre 1964) con sfondo verde smeraldo scuro, aquila pescatrice arancione e bande verticali rosso-nero-arancio al battente (pre-schiarimento 1996).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zm.html',
  },
  {
    entity_id: 'COD_1964',
    match_codes: ['COD_1964', 'COD', 'CONGO_LEOPOLDVILLE', 'DEMOCRATIC_REPUBLIC_OF_THE_CONGO'],
    common_name: 'Repubblica Democratica del Congo (Lug 1964 – Nov 1966)',
    historical_name: 'République Démocratique du Congo — Bandiera Blu Cielo, Diagonale Rossa & Stella d’Oro (1964–1966)',
    valid_from: '1964-07-01',
    valid_to: '1966-11-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_the_Congo_(Léopoldville)_(1963–1966).svg',
    wikidata_item_id: 'Q974',
    license: 'Public Domain',
    historical_rationale: "Con la Costituzione di Luluabourg (1° agosto 1964; introdotta dal 1° luglio 1964) la Repubblica Democratica del Congo adotta il campo blu cielo con banda diagonale rossa bordata di giallo e singola stella d'oro in cantone (simbolo dell'unità post-secessionista).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd_1964.html',
  },
  {
    entity_id: 'COD_1966',
    match_codes: ['COD_1966', 'COD', 'CONGO_LEOPOLDVILLE', 'CONGO_KINSHASA', 'DEMOCRATIC_REPUBLIC_OF_THE_CONGO'],
    common_name: 'Repubblica Democratica del Congo (Standard Mobutu · Nov 1966 – 1971)',
    historical_name: 'République Démocratique du Congo (Congo-Kinshasa · Bandiera 1966–1971)',
    valid_from: '1966-11-24',
    valid_to: '1971-10-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Democratic_Republic_of_the_Congo_(1966–1971).svg',
    wikidata_item_id: 'Q974',
    license: 'Public Domain',
    historical_rationale: "Dopo la ridenominazione di Léopoldville in Kinshasa (30 giugno 1966) e il consolidamento del regime di Joseph-Désiré Mobutu, l'insegna della RDC viene standardizzata nel novembre-dicembre 1966 con campo blu brillante, banda diagonale rossa più snella bordata d'oro e stella gialla ridimensionata in cantone fino alla proclamazione dello Zaire (27 ottobre 1971).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd_1966.html',
  },
  {
    entity_id: 'RHO_1964',
    match_codes: ['RHO_1964', 'RHO', 'SOUTHERN_RHODESIA', 'RHODESIA'],
    common_name: 'Rhodesia — Sky Blue Ensign (8 Apr 1964 – 10 Nov 1968)',
    historical_name: 'Rhodesia (Colonia Autonoma / UDI 11 Nov 1965 — Azzurro Cielo fino al Nov 1968)',
    valid_from: '1964-04-08',
    valid_to: '1968-11-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Rhodesia_(1964–1968).svg',
    wikidata_item_id: 'Q217169',
    license: 'Public Domain',
    historical_rationale: "Insegna azzurro cielo adottata l'8 aprile 1964 e mantenuta dal governo UDI di Ian Smith dopo la dichiarazione unilaterale d'indipendenza dell'11 novembre 1965 (la bandiera verde-bianco-verde sarà introdotta solo l'11 novembre 1968).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zw_rh64.html',
  },
  {
    entity_id: 'GMB_1965',
    match_codes: ['GMB', 'GM', 'GAMBIA', 'THE_GAMBIA', 'GMB_1965'],
    common_name: 'The Gambia',
    historical_name: 'The Gambia — Reame del Commonwealth (18 Febbraio 1965)',
    valid_from: '1965-02-18',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_The_Gambia.svg',
    wikidata_item_id: 'Q1005',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso-blu-verde fimbriato di bianco disegnato da Pa Louis Thomasi e issato il 18 febbraio 1965 alla proclamazione d'indipendenza del Gambia (simbolismo del sole/savana, fiume Gambia fimbriato di pace e foreste/agricoltura).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gm.html',
  },
  {
    entity_id: 'MDV_1965',
    match_codes: ['MDV', 'MV', 'MALDIVES', 'MALDIVE', 'MALDIVE_ISLANDS', 'MDV_1965'],
    common_name: 'Sultanato delle Maldive',
    historical_name: 'Sultanate / Republic of the Maldives (26 Luglio 1965 · Repubblica 11 Nov 1968)',
    valid_from: '1965-07-26',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Maldives.svg',
    wikidata_item_id: 'Q826',
    license: 'Public Domain',
    historical_rationale: "Bandiera nazionale adottata il 26 luglio 1965 all'indipendenza del Sultanato delle Maldive e confermata come unica insegna statale alla proclamazione della Repubblica l'11 novembre 1968 (ritirato lo stendardo reale del Sultano con stella): campo rosso con rettangolo verde e mezzaluna bianca.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mv.html',
  },
  // --- 1966 FLAG RESOLVER ENTRIES (Step 43: GUY, BWA, LSO, BRB, BDI_1966) ---
  {
    entity_id: 'GUY_1966',
    match_codes: ['GUY', 'GY', 'GUYANA', 'CO_OPERATIVE_REPUBLIC_OF_GUYANA', 'GUY_1966'],
    common_name: 'Guyana',
    historical_name: 'Guyana (Golden Arrowhead — Indipendenza 26 Maggio 1966)',
    valid_from: '1966-05-26',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guyana.svg',
    wikidata_item_id: 'Q734',
    license: 'Public Domain',
    historical_rationale: "La 'Golden Arrowhead', disegnata dal vessillologo Whitney Smith e adottata il 26 maggio 1966 all'indipendenza dalla Guiana Britannica: campo verde con triangolo isoscele aureo bordato di bianco e triangolo rosso all'asta bordato di nero.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gy.html',
  },
  {
    entity_id: 'BWA_1966',
    match_codes: ['BWA', 'BW', 'BOTSWANA', 'REPUBLIC_OF_BOTSWANA', 'BWA_1966'],
    common_name: 'Repubblica del Botswana',
    historical_name: 'Republic of Botswana (Indipendenza 30 Settembre 1966)',
    valid_from: '1966-09-30',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Botswana.svg',
    wikidata_item_id: 'Q963',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica del Botswana adottata all'indipendenza del Protettorato del Bechuanaland il 30 settembre 1966: campo azzurro ('pula', la pioggia vitale) attraversato da una banda orizzontale nera fimbriata di bianco simbolo di armonia razziale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bw.html',
  },
  {
    entity_id: 'LSO_1966',
    match_codes: ['LSO', 'LS', 'LESOTHO', 'KINGDOM_OF_LESOTHO', 'LSO_1966'],
    common_name: 'Regno del Lesotho (1966–1987)',
    historical_name: 'Kingdom of Lesotho (Cappello Mokorotlo — 4 Ottobre 1966 – 1987)',
    valid_from: '1966-10-04',
    valid_to: '1987-01-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lesotho_(1966–1987).svg',
    wikidata_item_id: 'Q1013',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera nazionale del Regno del Lesotho dall'indipendenza del Basutoland il 4 ottobre 1966 (fino al gennaio 1987): bande verticali verde e rossa all'asta (i colori del Basotho National Party) su campo blu recante il cappello conico tradizionale Basotho (mokorotlo) bianco.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ls-1966.html',
  },
  {
    entity_id: 'BRB_1966',
    match_codes: ['BRB', 'BB', 'BARBADOS', 'BRB_1966'],
    common_name: 'Barbados',
    historical_name: 'Barbados (Tridente Spezzato — Indipendenza 30 Novembre 1966)',
    valid_from: '1966-11-30',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Barbados.svg',
    wikidata_item_id: 'Q244',
    license: 'Public Domain',
    historical_rationale: "Disegnata da Grantley W. Prescod e adottata il 30 novembre 1966 all'indipendenza di Barbados: tribanda verticale ultramarino-oro-ultramarino con la testa nera del tridente spezzato (simbolo della rottura con lo status coloniale britannico).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bb.html',
  },
  {
    entity_id: 'BDI_1966',
    match_codes: ['BDI_1966', 'BDI', 'BI', 'BURUNDI'],
    common_name: 'Repubblica del Burundi (Nov 1966 – Mar 1967)',
    historical_name: 'République du Burundi (Senza Tamburo Karyenda, Solo Sorgo — 29 Nov 1966 – 28 Mar 1967)',
    valid_from: '1966-11-29',
    valid_to: '1967-03-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burundi_(1966–1967).svg',
    wikidata_item_id: 'Q967',
    license: 'Public Domain',
    historical_rationale: "Dopo la proclamazione della Repubblica (28 novembre 1966, cap. Michel Micombero) e un fugace intermezzo di 48 ore con il disco bianco vuoto (28–29 nov), il Burundi adotta dal 29 novembre 1966 al 28 marzo 1967 la versione priva del tamburo reale karyenda ma con la sola pianta di sorgo al centro (le 3 stelle rosse entreranno in vigore solo il 28 giugno 1967).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bi-1966.html',
  },

  // --- 1967 FLAG RESOLVER ENTRIES (Step 44: YMD_1967, BIA_1967, BDI_1967, ATG_1967, LCA_1967, GRD_1967) ---
  {
    entity_id: 'YMD_1967',
    match_codes: ['YMD', 'YD', 'SOUTH_YEMEN', 'SOUTHERN_YEMEN', 'YEMEN_DEL_SUD', 'YMD_1967'],
    common_name: 'Yemen del Sud',
    historical_name: 'Repubblica Popolare dello Yemen Meridionale (Indipendenza 30 Novembre 1967 · NLF)',
    valid_from: '1967-11-30',
    valid_to: '1990-05-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Yemen.svg',
    wikidata_item_id: 'Q199841',
    license: 'Public Domain',
    historical_rationale: "Bandiera nazionale adottata il 30 novembre 1967 all'indipendenza della Repubblica Popolare dello Yemen Meridionale guidata dal Fronte di Liberazione Nazionale (NLF): tricolore panarabo orizzontale rosso-bianco-nero con triangolo azzurro all'asta caricato da una stella rossa a cinque punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye-south.html',
  },
  {
    entity_id: 'BIA_1967',
    match_codes: ['BIA', 'BIAFRA', 'REPUBLIC_OF_BIAFRA', 'BIA_1967'],
    common_name: 'Biafra',
    historical_name: 'Repubblica del Biafra (Secessione 30 Maggio 1967 – Gennaio 1970)',
    valid_from: '1967-05-30',
    valid_to: '1970-01-15',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Biafra.svg',
    wikidata_item_id: 'Q189957',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale rosso-nero-verde con un sole nascente dorato a undici raggi (simboleggianti le undici province dell'ex Regione Orientale) sopra una barra dorata nel campo centrale nero, adottato alla proclamazione della secessione del Biafra il 30 maggio 1967.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ng-biaf.html',
  },
  {
    entity_id: 'BDI_1967',
    match_codes: ['BDI_1967', 'BDI', 'BI', 'BURUNDI'],
    common_name: 'Repubblica del Burundi (dal 28 Giu 1967)',
    historical_name: 'République du Burundi (Tre Stelle Rosse sul Disco Bianco — 28 Giu 1967 – 1982)',
    valid_from: '1967-06-28',
    valid_to: '1982-09-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burundi_(1967–1982).svg',
    wikidata_item_id: 'Q967',
    license: 'Public Domain',
    historical_rationale: "Adottata il 28 giugno 1967 in proporzione 2:3 (anteriore al formato 3:5 del 1982): decusse bianca con triangoli rosso-verde e tre stelle rosse a sei punte bordate di verde nel disco centrale bianco, simboleggianti i tre principi del motto nazionale Unité, Travail, Progrès.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bi.html',
  },
  {
    entity_id: 'ATG_1967',
    match_codes: ['ATG_1967', 'HIST_XX_ANTIGUA_AND_BARBUDA', 'ANTIGUA'],
    common_name: 'Antigua e Barbuda (Stato Associato UK)',
    historical_name: 'Stato Associato di Antigua (West Indies Act · 27 Febbraio 1967 – 31 Ottobre 1981)',
    valid_from: '1967-02-27',
    valid_to: '1981-10-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Antigua_and_Barbuda.svg',
    wikidata_item_id: 'Q781',
    license: 'Public Domain',
    historical_rationale: "Disegnata da Reginald Samuel e issata il 27 febbraio 1967 all'ingresso di Antigua nello status di Stato Associato del Regno Unito (pieno autogoverno interno, difesa/esteri a Londra): sole d'oro nascente dal cielo nero-blu-bianco incorniciato da due triangoli rossi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ag.html',
  },
  {
    entity_id: 'LCA_1967',
    match_codes: ['LCA_1967', 'HIST_XX_SAINT_LUCIA', 'SAINT_LUCIA'],
    common_name: 'Saint Lucia (Stato Associato UK)',
    historical_name: 'Stato Associato di Saint Lucia (West Indies Act · 1° Marzo 1967 – 1979)',
    valid_from: '1967-03-01',
    valid_to: '1979-02-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saint_Lucia_(1967–1979).svg',
    wikidata_item_id: 'Q760',
    license: 'Public Domain',
    historical_rationale: "Adottata il 1° marzo 1967 alla nascita dello Stato Associato di Saint Lucia sotto il West Indies Act (disegnata da Dunstan St. Omer, versione 1967–1979 in blu ceruleo medio con i due Pitons nero-oro bordati di bianco): distinta sia dalla Blue Ensign coloniale pre-1967 sia dalla versione post-indipendenza 1979/2002.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lc-1967.html',
  },
  {
    entity_id: 'GRD_1967',
    match_codes: ['GRD_1967', 'HIST_XX_GRENADA', 'GRENADA'],
    common_name: 'Grenada (Stato Associato UK)',
    historical_name: 'Stato Associato di Grenada (Noce Moscata · 3 Marzo 1967 – 6 Febbraio 1974)',
    valid_from: '1967-03-03',
    valid_to: '1974-02-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Grenada_(1967–1974).svg',
    wikidata_item_id: 'Q769',
    license: 'Public Domain',
    historical_rationale: "Adottata il 3 marzo 1967 all'istituzione dello Stato Associato di Grenada: tricolore orizzontale blu-giallo-verde caricato nell'ovale centrale bianco da un frutto di noce moscata, in uso fino all'indipendenza del 7 febbraio 1974.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gd-1967.html',
  },

  // --- 1968 FLAG RESOLVER ENTRIES (Step 45: NRU_1968, MUS_1968, SWZ_1968, GNQ_1968, RHO_1968) ---
  {
    entity_id: 'NRU_1968',
    match_codes: ['NRU', 'NR', 'NAURU', 'REPUBLIC_OF_NAURU', 'NRU_1968'],
    common_name: 'Repubblica di Nauru',
    historical_name: 'Republic of Nauru (Indipendenza 31 Gennaio 1968 · Stella a 12 Punte)',
    valid_from: '1968-01-31',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nauru.svg',
    wikidata_item_id: 'Q697',
    license: 'Public Domain',
    historical_rationale: "Adottata il 31 gennaio 1968 alla fine dell'amministrazione fiduciaria ONU australiana (1:2): campo blu reale con fascia orizzontale giallo oro (simbolo dell'Equatore) e grande stella bianca a dodici punte nell'angolo inferiore sinistro per le dodici tribù originarie di Nauru.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/nr.html',
  },
  {
    entity_id: 'MUS_1968',
    match_codes: ['MUS', 'MU', 'MAURITIUS', 'MUS_1968'],
    common_name: 'Mauritius',
    historical_name: 'Mauritius (Reame del Commonwealth · Indipendenza 12 Marzo 1968)',
    valid_from: '1968-03-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mauritius.svg',
    wikidata_item_id: 'Q1027',
    license: 'Public Domain',
    historical_rationale: "Adottata il 12 marzo 1968 all'indipendenza dal Regno Unito come Reame del Commonwealth (2:3): quattro bande orizzontali uguali rosso, blu scuro, giallo e verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mu.html',
  },
  {
    entity_id: 'SWZ_1968',
    match_codes: ['SWZ', 'SZ', 'SWAZILAND', 'ESWATINI', 'KINGDOM_OF_SWAZILAND', 'SWZ_1968'],
    common_name: 'Regno dello Swaziland',
    historical_name: 'Kingdom of Swaziland (Indipendenza 6 Settembre 1968 · Versione 1968–2011)',
    valid_from: '1968-09-06',
    valid_to: '2011-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Swaziland_(1968–2011).svg',
    wikidata_item_id: 'Q1050',
    license: 'Public Domain',
    historical_rationale: "Elevata a bandiera nazionale sovrana il 6 settembre 1968 all'indipendenza del Regno dello Swaziland sotto Re Sobhuza II (2:3): bande blu cobalto, giallo oro e cremisi centrale caricata dallo scudo Nguni bianco e nero con due lance e bastone decorato (tinjobo).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sz.html',
  },
  {
    entity_id: 'GNQ_1968',
    match_codes: ['GNQ', 'GQ', 'EQUATORIAL_GUINEA', 'GUINEA_EQUATORIALE', 'GNQ_1968'],
    common_name: 'Repubblica della Guinea Equatoriale',
    historical_name: 'República de Guinea Ecuatorial (Indipendenza 12 Ottobre 1968 · Stemma Albero del Cotone & 6 Stelle)',
    valid_from: '1968-10-12',
    valid_to: '1973-07-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Equatorial_Guinea.svg',
    wikidata_item_id: 'Q983',
    license: 'Public Domain',
    historical_rationale: "Adottata il 12 ottobre 1968 all'indipendenza dalla Spagna (2:3): tricolore verde-bianco-rosso con triangolo azzurro all'asta e stemma centrale con l'albero del cotone, sei stelle gialle a sei punte e motto Unidad, Paz, Justicia.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gq.html',
  },
  {
    entity_id: 'RHO_1968',
    match_codes: ['RHO_1968', 'RHO', 'SOUTHERN_RHODESIA', 'RHODESIA'],
    common_name: 'Rhodesia (Verde-Bianco-Verde 1968–1979)',
    historical_name: 'Rhodesia (Tribanda Verde-Bianco-Verde con Stemma · 11 Novembre 1968 – 1979)',
    valid_from: '1968-11-11',
    valid_to: '1979-09-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Rhodesia_(1968–1979).svg',
    wikidata_item_id: 'Q217169',
    license: 'Public Domain',
    historical_rationale: "Adottata l'11 novembre 1968 al terzo anniversario dell'UDI sostituendo definitivamente la Sky Blue Ensign (RHO_1964): tribanda verticale verde-bianco-verde 1:2 con lo stemma completo della Rhodesia (due antilopi neri sable e motto Sit Nomine Digna) al centro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zw_rh68.html',
  },

  // --- 1970 FLAG RESOLVER ENTRIES (Step 47: COG_1970, SUD_1970, TON_1970, CAM_1970, GRUNK_1970, FJI_1970, OMN_1970) ---
  {
    entity_id: 'COG_1970',
    match_codes: ['COG', 'CG', 'CONGO_BRAZZAVILLE', 'PRC_CONGO', 'COG_1970'],
    common_name: 'Repubblica Popolare del Congo (1970–1991)',
    historical_name: 'République Populaire du Congo (Bandiera Rossa Socialista — 2 Gennaio 1970)',
    valid_from: '1970-01-02',
    valid_to: '1991-06-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_People's_Republic_of_the_Congo.svg",
    wikidata_item_id: 'Q1152087',
    license: 'Public Domain',
    historical_rationale: "Adottata il 2 gennaio 1970 con la costituzione della Repubblica Popolare del Congo sotto Marien Ngouabi (2:3): campo rosso con martello e zappa incrociati d'oro, stella dorata e rami di palma verdi nel cantone.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cg-1970.html',
  },
  {
    entity_id: 'SUD_1970',
    match_codes: ['SUD', 'SDN', 'SD', 'SUDAN', 'DEMOCRATIC_REPUBLIC_OF_SUDAN', 'SUD_1970'],
    common_name: 'Repubblica Democratica del Sudan (dal 20 Mag 1970)',
    historical_name: 'Jumhūriyyat as-Sūdān ad-Dīmuqrāṭiyyah (Tricolore Panarabo — 20 Maggio 1970)',
    valid_from: '1970-05-20',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sudan.svg',
    wikidata_item_id: 'Q1049',
    license: 'Public Domain',
    historical_rationale: "Adottata il 20 maggio 1970 dal governo di Jaafar Nimeiry sostituendo il tricolore blu-giallo-verde del 1956 (1:2): bande orizzontali panarabe rosso (#D21034), bianco (#FFFFFF) e nero (#000000) con triangolo verde (#007229) all'asta.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sd.html',
  },
  {
    entity_id: 'TON_1970',
    match_codes: ['TON', 'TO', 'TONGA', 'KINGDOM_OF_TONGA', 'TON_1970'],
    common_name: 'Regno di Tonga (Sovrano dal 4 Giu 1970)',
    historical_name: 'Kingdom of Tonga (Elevata a Bandiera Sovrana — Indipendenza 4 Giugno 1970)',
    valid_from: '1970-06-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tonga.svg',
    wikidata_item_id: 'Q678',
    license: 'Public Domain',
    historical_rationale: "Alla fine del protettorato britannico il 4 giugno 1970 sotto Re Tāufaʻāhau Tupou IV, lo storico drappo cremisi (1:2) con cantone bianco e croce greca rossa diviene bandiera di Stato pienamente sovrano.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/to.html',
  },
  {
    entity_id: 'CAM_1970',
    match_codes: ['CAM', 'KHM', 'KH', 'CAMBODIA', 'KHMER_REPUBLIC', 'CAM_1970', 'KHM_1970'],
    common_name: 'Repubblica Khmer (9 Ott 1970 – 1975)',
    historical_name: 'République khmère / Cambogia (Adottata il 9 Ottobre 1970)',
    valid_from: '1970-10-09',
    valid_to: '1975-04-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Khmer_Republic.svg',
    wikidata_item_id: 'Q1054192',
    license: 'Public Domain',
    historical_rationale: "Adottata il 9 ottobre 1970 alla proclamazione della Repubblica Khmer dopo il golpe di Lon Nol (2:3): campo blu oltremare con cantone rosso recante Angkor Wat bianco e tre stelle bianche a cinque punte in alto a destra.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-kr.html',
  },
  {
    entity_id: 'GRUNK_1970',
    match_codes: ['GRUNK', 'GRUNK_1970', 'KHMER_ROUGE', 'KHMER_ROSSI'],
    common_name: "GRUNK / Khmer Rossi (Cambogia NE · 1970)",
    historical_name: "Gouvernement Royal d'Union Nationale du Kampuchéa (GRUNK — Bandiera Reale in Esilio 1970)",
    valid_from: '1970-05-05',
    valid_to: '1975-04-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia.svg',
    wikidata_item_id: 'Q2638486',
    license: 'Public Domain',
    historical_rationale: "Nel 1970 la coalizione GRUNK formata a Pechino da Norodom Sihanouk e dai Khmer Rossi rigetta la Repubblica Khmer di Lon Nol e continua a riconoscere l'insegna tradizionale blu-rosso-blu con Angkor Wat (1949/1953) nelle zone nord-orientali conquistate nella Campagna X.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh.html',
  },
  {
    entity_id: 'FJI_1970',
    match_codes: ['FJI', 'FJ', 'FIJI', 'FIGI', 'DOMINION_OF_FIJI', 'FJI_1970'],
    common_name: 'Figi — Dominion of Fiji (Indipendenza 10 Ott 1970)',
    historical_name: 'Dominion of Fiji (Indipendenza 10 Ottobre 1970 · Reame del Commonwealth)',
    valid_from: '1970-10-10',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Fiji.svg',
    wikidata_item_id: 'Q712',
    license: 'Public Domain',
    historical_rationale: "Adottata il 10 ottobre 1970 all'indipendenza della Colonia delle Figi come Reame del Commonwealth (1:2): campo azzurro cielo con Union Jack nel cantone e scudo dello stemma delle Figi al battente.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fj.html',
  },
  {
    entity_id: 'OMN_1970',
    match_codes: ['OMN', 'OM', 'OMAN', 'SULTANATE_OF_OMAN', 'OMN_1970'],
    common_name: "Sultanato dell'Oman (17 Dic 1970 – 1984)",
    historical_name: "Sultanate of Oman — Bandiera Qaboos (17 Dicembre 1970 – 31 Dicembre 1984 · Fascia Centrale Stretta)",
    valid_from: '1970-12-17',
    valid_to: '1984-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Oman_(1970–1995).svg',
    wikidata_item_id: 'Q842',
    license: 'Public Domain',
    historical_rationale: "Adottata il 17 dicembre 1970 dopo il golpe modernizzatore di Qaboos bin Said (23 lug) e in vigore fino alla standardizzazione a bande 1:1:1 del 1985.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/om.html',
  },
  {
    entity_id: 'GRE_1970',
    match_codes: ['GRE', 'GRC', 'GR', 'GREECE', 'GRECIA', 'KINGDOM_OF_GREECE', 'HELLENIC_REPUBLIC', 'GRE_1970'],
    common_name: 'Grecia — Insegna 7:12 Blu Scuro (1970–1978)',
    historical_name: 'Regno di Grecia / Repubblica Ellenica (Decreto Legislativo 48/1970 · in uso fino alla Legge 851/1978)',
    valid_from: '1970-08-18',
    valid_to: '1978-12-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Greece_(1970–1975).svg',
    wikidata_item_id: 'Q209065',
    license: 'Public Domain',
    historical_rationale: "Con il Decreto Legislativo n. 48 del 18 agosto 1970, la Giunta adotta l'insegna blu scuro (7:12) a nove strisce bianco-azzurre con croce greca nel cantone (senza corona reale). Alla proclamazione della Repubblica Ellenica il 1° giugno 1973 (e anche dopo il contro-golpe Ioannidis del 25 novembre 1973) la bandiera resta invariata fino alla riforma del 7 giugno 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr-king.html',
  },
  // SECONDE BANDIERE STORICHE 1936 & ANNI '60-'70 (Consiglio Stati della Tregua, Bahamas, Aden FSA, URSS pre-1937)
  {
    entity_id: 'TRUC_1968',
    match_codes: ['TRUC_1968', 'TRUCIAL_STATES_COUNCIL'],
    common_name: 'Consiglio degli Stati della Tregua (1968–1971)',
    historical_name: 'Trucial States Council — Bandiera Federale dei Sette Emirati (1968–2 Dic 1971)',
    valid_from: '1968-01-01',
    valid_to: '1971-12-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Trucial_States_(1968–1971).svg',
    wikidata_item_id: 'Q1342764',
    license: 'Public Domain',
    historical_rationale: "Bandiera unitaria del Consiglio degli Stati della Tregua (Trucial States Council), introdotta nel 1968 dopo l'annuncio britannico del ritiro dal Golfo Persico: tre bande orizzontali rosso-bianco-rosso (che aggiornano l'antica Trucial Flag No. 1 del 1820) con una stella verde a sette punte al centro rappresentante i sette emirati (Abu Dhabi, Dubai, Sharjah, Ajman, Umm al-Quwain, Ras al-Khaimah e Fujairah) fino alla nascita degli Emirati Arabi Uniti il 2 dicembre 1971.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ae-truc.html',
  },
  // --- 1971 FLAG RESOLVER ENTRIES (Step 48: BGD_1971, BHR_1971, QAT_1971, ARE_1971, RAK_1820, ZAI_1971) ---
  {
    entity_id: 'BGD_1971',
    match_codes: ['BGD', 'BD', 'BANGLADESH', 'PEOPLES_REPUBLIC_OF_BANGLADESH', 'BGD_1971'],
    common_name: 'Repubblica Popolare del Bangladesh (Mar 1971 – 12 Gen 1972 · con Mappa Dorata)',
    historical_name: 'People’s Republic of Bangladesh — Bandiera della Guerra di Liberazione con Mappa Dorata (1971–1972)',
    valid_from: '1971-03-26',
    valid_to: '1972-01-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bangladesh_(1971).svg',
    wikidata_item_id: 'Q42436',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera nazionale del Bangladesh indipendente (3:5): campo verde scuro (#006A4E) con disco rosso (#F42A41) leggermente spostato verso l'asta contenente al centro la sagoma geografica del Paese in giallo oro (#FFD700). Innalzata durante la Guerra di Liberazione del 1971 e mantenuta dopo la resa pakistana a Dacca del 16 dicembre 1971; la mappa dorata verrà rimossa dal disco rosso solo il 13 gennaio 1972.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bd-hist.html',
  },
  {
    entity_id: 'BHR_1971',
    match_codes: ['BHR', 'BH', 'BAHRAIN', 'BAHREIN', 'STATE_OF_BAHRAIN', 'BHR_1971'],
    common_name: 'Stato del Bahrein (15 Ago 1971 – 16 Feb 1972 · 8 Punte Bianche)',
    historical_name: 'Dawlat al-Baḥrayn — Bandiera Sovrana a Otto Punte Bianche (Indipendenza 15 Agosto 1971)',
    valid_from: '1971-08-15',
    valid_to: '1972-02-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bahrain_(1972–2002).svg',
    wikidata_item_id: 'Q398',
    license: 'Public Domain',
    historical_rationale: "Alla fine del protettorato britannico il 15 agosto 1971 sotto l'Emiro Isa bin Salman Al Khalifa, lo Stato del Bahrein adotta il drappo rosso (#CE1126, 3:5) separato all'asta da una fascia bianca verticale tramite una linea seghettata a otto triangoli bianchi (codificata nella transizione 1971–1972 dall'antico disegno a 28 punte del 1932; ridotta a 5 punte solo nel febbraio 2002).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bh-hist.html',
  },
  {
    entity_id: 'QAT_1971',
    match_codes: ['QAT', 'QA', 'QATAR', 'STATE_OF_QATAR', 'QAT_1971'],
    common_name: 'Stato del Qatar (dal 9 Lug / 3 Set 1971 · 11:28)',
    historical_name: 'Dawlat Qaṭar — Bandiera Nazionale Amaranto 11:28 a 9 Punte (1971+)',
    valid_from: '1971-07-09',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Qatar.svg',
    wikidata_item_id: 'Q846',
    license: 'Public Domain',
    historical_rationale: "Confermata il 9 luglio 1971 alla vigilia della piena indipendenza sovrana proclamata il 3 settembre 1971 dall'Emiro Ahmad bin Ali Al Thani: campo amaranto/bordeaux (#8A1538) separato sul lato dell'asta da una fascia verticale bianca tramite una linea seghettata a nove punte bianche, in proporzione ufficiale allungata 11:28.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/qa.html',
  },
  {
    entity_id: 'ARE_1971',
    match_codes: ['ARE', 'UAE', 'AE', 'EAU', 'UNITED_ARAB_EMIRATES', 'EMIRATI_ARABI_UNITI', 'ARE_1971', 'UAE_1971'],
    common_name: 'Emirati Arabi Uniti (dal 2 Dicembre 1971)',
    historical_name: 'Al-Imārāt al-ʿArabiyya al-Muttaḥida — Bandiera Federale (2 Dicembre 1971+)',
    valid_from: '1971-12-02',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_Arab_Emirates.svg',
    wikidata_item_id: 'Q878',
    license: 'Public Domain',
    historical_rationale: "Adottata il 2 dicembre 1971 all'atto della costituzione federale dei sei emirati fondatori (Abu Dhabi, Dubai, Sharjah, Ajman, Umm al-Quwain e Fujairah; esclusa Ras al-Khaimah fino al 10 febbraio 1972): proporzioni 1:2 con banda verticale rossa all'asta (larghezza 1/4) e tre bande orizzontali verde, bianca e nera ai colori panarabi, disegnata da Abdullah Mohammed Al Maainah.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ae.html',
  },
  {
    entity_id: 'RAK_1820',
    match_codes: ['RAK', 'RAS_AL_KHAIMAH', 'RAK_1820'],
    common_name: 'Emirato di Ras al-Khaimah (Emirato Separato al 31 Dic 1971)',
    historical_name: 'Emirate of Ras al-Khaimah — Insegna Qasimi Rossa con Bordo Bianco (fino al 10 Feb 1972)',
    valid_from: '1820-01-08',
    valid_to: '1972-02-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ras_al-Khaimah.svg',
    wikidata_item_id: 'Q170024',
    license: 'Public Domain',
    historical_rationale: "Dopo la scadenza dei trattati di protettorato britannico sugli Stati della Tregua e la nascita degli Emirati Arabi Uniti il 2 dicembre 1971, l'Emirato di Ras al-Khaimah retto dallo Sceicco Saqr bin Mohammad Al Qasimi rifiuta inizialmente l'adesione rimanendo uno Stato emirale separato fino al 10 febbraio 1972 ed esponendo la tradizionale bandiera Qasimi rossa con bordo bianco (1:2).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ae-rk.html',
  },
  {
    entity_id: 'ZAI_1971',
    match_codes: ['ZAI', 'ZAR', 'ZR', 'ZAIRE', 'REPUBLIC_OF_ZAIRE', 'REPUBBLICA_DELLO_ZAIRE', 'ZAI_1971', 'COD'],
    common_name: 'Repubblica dello Zaire (21 Nov 1971 – 17 Mag 1997)',
    historical_name: 'République du Zaïre — Bandiera con Torcia MPR (Authenticité · 27 Ott / 21 Nov 1971)',
    valid_from: '1971-10-27',
    valid_to: '1997-05-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Zaire_(1971–1997).svg',
    wikidata_item_id: 'Q650485',
    license: 'Public Domain',
    historical_rationale: "Con la ridenominazione della Repubblica Democratica del Congo in Repubblica dello Zaire (27 ottobre 1971) nell'ambito della politica dell'Authenticité di Mobutu Sese Seko, il 21 novembre 1971 entra in vigore la nuova bandiera nazionale (2:3): campo interamente verde brillante (#009543) con al centro un disco giallo (#F7D618) recante un avambraccio nero che impugna una torcia accesa dalla fiamma rossa.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zr-1971.html',
  },
  // --- 1972 FLAG RESOLVER ENTRIES (Step 49: EGY_1972, SYR_1972, LBY_1972, BGD_1972, LKA_1972, BHR_1972) ---
  {
    entity_id: 'EGY_1972',
    match_codes: ['EGY', 'EG', 'EGYPT', 'EGITTO', 'EGY_1972', 'FAR_1972'],
    common_name: "Repubblica Araba d'Egitto — Federazione delle Repubbliche Arabe (1972–1984)",
    historical_name: "Jumhūriyya Miṣr al-ʿArabiyya — Bandiera Federale con Falco di Quraysh (1° Gennaio 1972)",
    valid_from: '1972-01-01',
    valid_to: '1984-10-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Egypt_(1972–1984).svg',
    wikidata_item_id: 'Q4118678',
    license: 'Public Domain',
    historical_rationale: "Adottata il 1° gennaio 1972 come vessillo confederale comune della Federazione delle Repubbliche Arabe (Egitto, Siria, Libia): tricolore orizzontale rosso (#CE1126) – bianco (#FFFFFF) – nero (#000000) con al centro il Falco di Quraysh dorato sormontante il cartiglio cufico della Federazione, sostituendo le due stelle verdi della RAU.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg-1972.html',
  },
  {
    entity_id: 'SYR_1972',
    match_codes: ['SYR', 'SY', 'SYRIA', 'SIRIA', 'SYR_1972'],
    common_name: 'Repubblica Araba Siriana — Federazione delle Repubbliche Arabe (1972–1980)',
    historical_name: 'Al-Jumhūriyya al-ʿArabiyya as-Sūriyya — Bandiera con Falco di Quraysh (1° Gennaio 1972)',
    valid_from: '1972-01-01',
    valid_to: '1980-03-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_(1972–1980).svg',
    wikidata_item_id: 'Q461215',
    license: 'Public Domain',
    historical_rationale: "Adottata dalla Siria il 1° gennaio 1972 nell'ambito della Federazione delle Repubbliche Arabe insieme a Egitto e Libia: tricolore panarabo rosso-bianco-nero recante al centro il Falco di Quraysh dorato al posto delle tre stelle verdi baathiste del 1963.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy-1972.html',
  },
  {
    entity_id: 'LBY_1972',
    match_codes: ['LBY', 'LY', 'LIBYA', 'LIBIA', 'LIBYAN_ARAB_REPUBLIC', 'REPUBBLICA_ARABA_LIBICA', 'LBY_1972'],
    common_name: 'Repubblica Araba Libica — Federazione delle Repubbliche Arabe (1972–1977)',
    historical_name: 'Al-Jumhūriyyah al-ʻArabiyyah al-Lībiyyah — Bandiera con Falco di Quraysh (1° Gennaio 1972)',
    valid_from: '1972-01-01',
    valid_to: '1977-11-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Libya_(1972–1977).svg',
    wikidata_item_id: 'Q165352',
    license: 'Public Domain',
    historical_rationale: "Adottata dalla Repubblica Araba Libica il 1° gennaio 1972 per l'adesione alla Federazione delle Repubbliche Arabe: sostituisce il tricolore spoglio del novembre 1969 introducendo al centro della banda bianca il Falco di Quraysh dorato comune con Egitto e Siria.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ly-1972.html',
  },
  {
    entity_id: 'BGD_1972',
    match_codes: ['BGD', 'BD', 'BANGLADESH', 'PEOPLES_REPUBLIC_OF_BANGLADESH', 'BGD_1972'],
    common_name: 'Repubblica Popolare del Bangladesh (dal 13 / 17 Gennaio 1972 · Senza Mappa)',
    historical_name: "People's Republic of Bangladesh — Bandiera Nazionale Definitiva 3:5 (13 / 17 Gennaio 1972)",
    valid_from: '1972-01-13',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bangladesh.svg',
    wikidata_item_id: 'Q42436',
    license: 'Public Domain',
    historical_rationale: "Adottata ufficialmente il 13 / 17 gennaio 1972 in sostituzione della bandiera di liberazione del 1971: rimossa la sagoma dorata del Paese dal disco rosso (#F42A41), mantenuto decentrato verso l'asta a 9/20 della larghezza su campo verde scuro (#006A4E) in proporzioni 3:5.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bd.html',
  },
  {
    entity_id: 'LKA_1972',
    match_codes: ['CEY', 'LK', 'LKA', 'CEYLON', 'SRI_LANKA', 'REPUBLIC_OF_SRI_LANKA', 'LKA_1972'],
    common_name: 'Repubblica dello Sri Lanka (dal 22 Maggio 1972 · Quattro Foglie Bo)',
    historical_name: 'Sri Lanka — Bandiera Repubblicana del Leone con Quattro Foglie di Ficus religiosa (22 Maggio 1972)',
    valid_from: '1972-05-22',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Sri_Lanka.svg',
    wikidata_item_id: 'Q160662',
    license: 'Public Domain',
    historical_rationale: "Con la proclamazione della Repubblica dello Sri Lanka il 22 maggio 1972, il riquadro amaranto con il leone dorato e le due fasce verde e arancione dell'edizione 1951 sostituisce i quattro pinnacoli tradizionali agli angoli con quattro foglie stilizzate dell'albero sacro Bo (Ficus religiosa), in proporzioni 1:2.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lk.html',
  },
  {
    entity_id: 'BHR_1972',
    match_codes: ['BHR', 'BH', 'BAHRAIN', 'BAHREIN', 'STATE_OF_BAHRAIN', 'BHR_1972'],
    common_name: 'Stato del Bahrein (17 Febbraio 1972 – 2002 · Standard 8 Punte Bianche)',
    historical_name: 'Dawlat al-Baḥrayn — Bandiera Ufficiale Standardizzata a Otto Punte (17 Febbraio 1972)',
    valid_from: '1972-02-17',
    valid_to: '2002-02-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bahrain_(1972–2002).svg',
    wikidata_item_id: 'Q398',
    license: 'Public Domain',
    historical_rationale: "Il 17 febbraio 1972 lo Stato sovrano del Bahrein codifica per decreto ufficiale la dentatura verticale bianca sul campo rosso stabilendola tassativamente in otto punte triangolari bianche (vigente fino al 14 febbraio 2002).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bh-hist.html',
  },
  {
    entity_id: 'ADEN_1963',
    match_codes: ['ADEN_1963', 'STATE_OF_ADEN'],
    common_name: 'Stato di Aden — Federazione dell\'Arabia Meridionale (1963–1967)',
    historical_name: 'State of Aden (Federation of South Arabia — 18 Gennaio 1963 – 29 Novembre 1967)',
    valid_from: '1963-01-18',
    valid_to: '1967-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_State_of_Aden_1963–1967.svg',
    wikidata_item_id: 'Q3268236',
    license: 'Public Domain',
    historical_rationale: "Adottata il 18 gennaio 1963 con l'incorporazione dell'ex Colonia della Corona di Aden nello Stato di Aden all'interno della Federazione dell'Arabia Meridionale: due fasce azzurre ondulate (il Mare Arabico e il Porto di Aden), fascia bianca centrale e trapezi rossi all'asta e al battente con stella verde islamica fino all'indipendenza dello Yemen del Sud (30 novembre 1967).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye_fsa.html',
  },
  {
    entity_id: 'FSA_1963',
    match_codes: ['FSA_1963', 'FEDERATION_OF_SOUTH_ARABIA'],
    common_name: 'Federazione dell\'Arabia Meridionale (1963–1967)',
    historical_name: 'Federation of South Arabia (Protettorato Britannico · 1959/1963–1967)',
    valid_from: '1962-04-04',
    valid_to: '1967-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Federation_of_South_Arabia.svg',
    wikidata_item_id: 'Q1465196',
    license: 'Public Domain',
    historical_rationale: "Bandiera federale della Federazione dell'Arabia Meridionale (già Federazione degli Emirati Arabi del Sud dal 1959, estesa ad Aden nel gennaio 1963): fasce orizzontali nero, verde e azzurro separate da filetti dorati con mezzaluna e stella bianca al centro, in vigore fino al crollo federale e all'indipendenza dello Yemen del Sud del 30 novembre 1967.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye_fsa.html',
  },
  {
    entity_id: 'BHS_1964',
    match_codes: ['BHS_1964'],
    common_name: 'Colonia Autonoma delle Bahamas (1964–1973)',
    historical_name: 'Commonwealth / Colony of the Bahama Islands — Blue Ensign (7 Gennaio 1964 – 9 Luglio 1973)',
    valid_from: '1964-01-07',
    valid_to: '1973-07-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Bahamas_(1964–1973).svg',
    wikidata_item_id: 'Q778',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign coloniale delle Bahamas introdotta con la Costituzione di autogoverno interno del 7 gennaio 1964: sostituisce lo stemma coloniale del 1953 con la versione moderna dello stemma del veliero (Caravella Santa María e navi corsare) sormontato dalla Corona di Sant'Edoardo fino all'indipendenza del 10 luglio 1973.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bs-colon.html',
  },
  {
    entity_id: 'RUS_SFSR_1925',
    match_codes: ['RUS_SFSR_1925'],
    common_name: 'RSFS Russa (URSS — Costituzione 1925–1937)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Russa (1918/1925–20 Gen 1937)',
    valid_from: '1918-04-14',
    valid_to: '1937-01-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_RSFSR_1918.svg',
    wikidata_item_id: 'Q2184',
    license: 'Public Domain',
    historical_rationale: "Storica insegna rossa della RSFS Russa sancita dalla Costituzione del 1925: cantone delimitato da filetti d'oro recante il monogramma cirillico stilizzato «РСФСР» in lettere dorate, sostituita dal nuovo disegno del 21 gennaio 1937 dopo la Costituzione sovietica del 1936.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ru_18.html',
  },
  {
    entity_id: 'UKR_SSR_1929',
    match_codes: ['UKR_SSR_1929'],
    common_name: 'RSS Ucraina (URSS — Costituzione 1929–1937)',
    historical_name: 'Repubblica Socialista Sovietica Ucraina (1929–29 Gen 1937)',
    valid_from: '1929-05-15',
    valid_to: '1937-01-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1929–1937).svg',
    wikidata_item_id: 'Q133356',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa della RSS Ucraina adottata dalla Costituzione del 1929 con il cantone bordato d'oro e la sigla dorata «У.С.Р.Р.» priva di falce e martello nel cantone fino alla riforma costituzionale del 30 gennaio 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ua_29.html',
  },
  {
    entity_id: 'BLR_SSR_1927',
    match_codes: ['BLR_SSR_1927'],
    common_name: 'RSS Bielorussa (URSS — Costituzione 1927–1937)',
    historical_name: 'Repubblica Socialista Sovietica Bielorussa (1927–18 Feb 1937)',
    valid_from: '1927-04-11',
    valid_to: '1937-02-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Byelorussian_Soviet_Socialist_Republic_(1927–1937).svg',
    wikidata_item_id: 'Q2895',
    license: 'Public Domain',
    historical_rationale: "Insegna rossa della RSS Bielorussa sancita dalla Costituzione dell'11 aprile 1927 con la sigla dorata «БССР» nel cantone superiore sinistro (prima dell'aggiunta di falce, martello e stella del 19 febbraio 1937).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-by_27.html',
  },
  // BANDIERE UFFICIALI 1973 (Bahamas, Guinea-Bissau UDI, Repubblica dell'Afghanistan transitoria, Guinea Equatoriale Nguema)
  {
    entity_id: 'BHS_1973',
    match_codes: ['BHS', 'BS', 'BAHAMAS', 'COMMONWEALTH_OF_THE_BAHAMAS', 'BHS_1973'],
    common_name: 'Commonwealth delle Bahamas',
    historical_name: 'Commonwealth of the Bahamas (Indipendenza 10 Luglio 1973)',
    valid_from: '1973-07-10',
    valid_to: '2026-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Bahamas.svg',
    wikidata_item_id: 'Q778',
    license: 'Public Domain',
    historical_rationale: "Issata a Nassau alla mezzanotte del 10 luglio 1973 all'indipendenza dal Regno Unito (1:2): tre bande orizzontali acquamarina–oro–acquamarina (acque e spiagge) con triangolo equilatero nero all'asta (forza del popolo).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bs.html',
  },
  {
    entity_id: 'GNB_1973',
    match_codes: ['GNB', 'GW', 'GUINEA_BISSAU', 'GUINEA-BISSAU', 'GNB_1973'],
    common_name: 'Repubblica di Guinea-Bissau',
    historical_name: 'República da Guiné-Bissau (UDI PAIGC 24 Settembre 1973 a Madina do Boé)',
    valid_from: '1973-09-24',
    valid_to: '2026-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guinea-Bissau.svg',
    wikidata_item_id: 'Q1007',
    license: 'Public Domain',
    historical_rationale: "Proclamata bandiera della Repubblica sovrana di Guinea-Bissau il 24 settembre 1973 dall'Assemblea Nazionale Popolare del PAIGC a Madina do Boé (1:2): banda verticale rossa all'asta con stella nera a cinque punte (Stella d'Africa) e bande orizzontali giallo e verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gw.html',
  },
  {
    entity_id: 'AFG_1973',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'REPUBLIC_OF_AFGHANISTAN', 'AFG_1973'],
    common_name: 'Repubblica dell’Afghanistan (Transitoria 1973–1974)',
    historical_name: 'Da Afghānistān Jamhūriyat (Golpe Daoud Khan 17 Lug 1973 – 8 Mag 1974 · Stemma Senza Corona)',
    valid_from: '1973-07-17',
    valid_to: '1974-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1973–1974).svg',
    wikidata_item_id: 'Q1145764',
    license: 'Public Domain',
    historical_rationale: "Bandiera provvisoria della neonata Repubblica dell'Afghanistan dopo il colpo di Stato di Mohammed Daoud Khan del 17 luglio 1973: conserva il tricolore verticale nero-rosso-verde ma elimina la dicitura/anno monarchico e adotta lo stemma repubblicano transitorio privo di corona fino al 9 maggio 1974 (prima del nuovo disegno orizzontale con l'aquila).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1973.html',
  },
  {
    entity_id: 'GNQ_1973',
    match_codes: ['GNQ', 'GQ', 'EQUATORIAL_GUINEA', 'GUINEA_EQUATORIALE', 'GNQ_1973'],
    common_name: 'Repubblica della Guinea Equatoriale (Regime Macías Nguema 1973–1979)',
    historical_name: 'República de Guinea Ecuatorial (Stemma PUNT Macías Nguema · 12 Lug 1973 – 20 Ago 1979)',
    valid_from: '1973-07-12',
    valid_to: '1979-08-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Equatorial_Guinea_(1973–1979).svg',
    wikidata_item_id: 'Q983',
    license: 'Public Domain',
    historical_rationale: "Adottata il 12 luglio 1973 sotto il regime di Francisco Macías Nguema (PUNT): sostituisce lo stemma dell'indipendenza del 1968 con l'emblema di regime raffigurante l'ascia, il gallo e gli strumenti agricoli con il motto «Trabajo, Unidad, Paz, Justicia» fino al rovesciamento del 1979.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gq-1973.html',
  },
  // BANDIERE UFFICIALI 1974 (Grenada, Afghanistan Daoud Khan, Birmania Socialista, Etiopia Derg)
  {
    entity_id: 'GRD_1974',
    match_codes: ['GRD', 'GD', 'GRENADA', 'GRD_1974'],
    common_name: 'Grenada (Indipendenza 7 Febbraio 1974)',
    historical_name: 'Grenada (Commonwealth Realm · PM Eric Gairy · Dal 7 Febbraio 1974)',
    valid_from: '1974-02-07',
    valid_to: '2026-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Grenada.svg',
    wikidata_item_id: 'Q769',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza dal Regno Unito il 7 febbraio 1974 (3:5): cornice rossa (#CE1126) con sei stelle gialle (#FCD116) per le sei parrocchie, campo interno diviso diagonalmente in giallo e verde (#007A5E) con disco rosso centrale caricato di una settima stella (Saint George) e noce moscata sul triangolo verde sinistro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gd.html',
  },
  {
    entity_id: 'AFG_1974',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'REPUBLIC_OF_AFGHANISTAN', 'AFG_1974'],
    common_name: 'Repubblica dell’Afghanistan (Aquila Daoud Khan 1974–1978)',
    historical_name: 'Da Afghānistān Jamhūriyat (Bandiera Orizzontale Repubblicana · 9 Mag 1974 – 27 Apr 1978)',
    valid_from: '1974-05-09',
    valid_to: '1978-04-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1974–1978).svg',
    wikidata_item_id: 'Q1145764',
    license: 'Public Domain',
    historical_rationale: "Adottata ufficialmente il 9 maggio 1974 dalla Repubblica dell'Afghanistan di Mohammed Daoud Khan (2:3): tricolore orizzontale nero (1/4), rosso (1/4) e verde (1/2) caricato nel cantone dall'emblema dorato dell'aquila repubblicana con spighe di grano, raggi solari e data 26 Saratan 1352.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1974.html',
  },
  {
    entity_id: 'BUR_1943',
    match_codes: ['BUR', 'BUR_1943', 'STATE_OF_BURMA'],
    common_name: 'Stato di Birmania (Ba Maw, 1943–1945)',
    historical_name: 'State of Burma — Bama Naingngandaw (1° Ago 1943 – 3 Mag 1945)',
    valid_from: '1943-08-01',
    valid_to: '1945-05-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burma_1943.svg',
    wikidata_item_id: 'Q717056',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale giallo-verde-rosso con disco bianco centrale contenente il pavone a ruota spiegata, adottato dallo Stato di Birmania guidato da Ba Maw sotto egida giapponese il 1° agosto 1943.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mm_1943.html',
  },
  {
    entity_id: 'AZAD_HIND_1943',
    match_codes: ['AZAD_HIND', 'AZAD_HIND_1943', 'INDIAN_LEGION'],
    common_name: "Governo Provvisorio dell'India Libera (Azad Hind)",
    historical_name: 'Arzi Hukumat-e-Azad Hind — Subhas Chandra Bose (21 Ott 1943 – 18 Ago 1945)',
    valid_from: '1943-10-21',
    valid_to: '1945-08-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Indian_Legion.svg',
    wikidata_item_id: 'Q258665',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale zafferano-bianco-verde con tigre rampante in balzo al centro, simbolo del Governo Provvisorio Azad Hind di Subhas Chandra Bose proclamato a Singapore il 21 ottobre 1943.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/in-azad.html',
  },
  {
    entity_id: 'AZR_1945',
    match_codes: ['AZR_1945', 'AZERBAIJAN_PEOPLES_GOV', 'TABRIZ_1945'],
    common_name: "Governo Popolare dell'Azerbaigian (Tabriz)",
    historical_name: "Azərbaycan Milli Hökuməti — Ja'far Pishevari (12 Dic 1945 – 12 Dic 1946)",
    valid_from: '1945-12-12',
    valid_to: '1946-12-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Azerbaijan_People's_Government.svg",
    wikidata_item_id: 'Q793556',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale verde-bianco-rosso con l'emblema del Governo Popolare dell'Azerbaigian proclamato a Tabriz il 12 dicembre 1945 sotto protezione militare sovietica nell'Iran settentrionale (pre-Mahabad, 22 gen 1946).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir-azer.html',
  },
  {
    entity_id: 'BUR_1974',
    match_codes: ['BUR', 'MM', 'MMR', 'BURMA', 'BIRMANIA', 'MYANMAR', 'BUR_1974'],
    common_name: 'Repubblica Socialista dell’Unione della Birmania (1974–2010)',
    historical_name: 'Pyidaungzu Socialist Thamada Myanma Naingngandaw (3 Gennaio 1974 – 20 Ottobre 2010)',
    valid_from: '1974-01-03',
    valid_to: '2010-10-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Myanmar_(1974–2010).svg',
    wikidata_item_id: 'Q836',
    license: 'Public Domain',
    historical_rationale: "Adottata il 3 gennaio 1974 con la Costituzione socialista di U Ne Win (5:9): campo rosso (#DA251D) con cantone blu scuro (#002B7F) raffigurante una ruota dentata bianca sovrapposta a una spiga di riso e circondata da 14 stelle bianche a cinque punte (i 14 Stati e Divisioni).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mm-1974.html',
  },
  {
    entity_id: 'ETH_1974',
    match_codes: ['ETH', 'ET', 'ETHIOPIA', 'ETIOPIA', 'ETH_1974'],
    common_name: 'Etiopia (Giunta Militare del Derg 1974–1975)',
    historical_name: 'Etiopia Post-Imperiale — Leone di Giuda Senza Corona con Punta di Lancia (12 Set 1974 – 11 Set 1975)',
    valid_from: '1974-09-12',
    valid_to: '1975-09-11',
    flag_status: 'official',
    flag_category: 'transitional',
    file_name: 'Flag_of_Ethiopia_(1974–1975).svg',
    wikidata_item_id: 'Q207521',
    license: 'Public Domain',
    historical_rationale: "Versione transitoria adottata dal Derg dopo la deposizione di Hailé Selassié I il 12 settembre 1974 (2:3): conserva il tricolore verde-giallo-rosso ma rimuove la corona imperiale dalla testa del Leone di Giuda e sostituisce la croce sull'asta con una punta di lancia fino al 12 settembre 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/et-derg.html',
  },
  // ==========================================
  // BANDIERE 1975 (Step 52 — 14 Vessilli Verbatim Wikimedia Commons)
  // ==========================================
  {
    entity_id: 'ETH_1975',
    match_codes: ['ETH', 'ET', 'ETHIOPIA', 'ETIOPIA', 'ETH_1975'],
    common_name: 'Etiopia (Derg Militare Socialista · 1975–1987)',
    historical_name: 'Etiopia Socialista Provvisoria — Tricolore Orizzontale Senza Leone (12 Set 1975 – 11 Set 1987)',
    valid_from: '1975-09-12',
    valid_to: '1987-09-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ethiopia_(1975–1987).svg',
    wikidata_item_id: 'Q207521',
    license: 'Public Domain',
    historical_rationale: "Nel settembre 1975 il Derg abolisce definitivamente il Leone di Giuda monarchico dal centro del tricolore verde-giallo-rosso (2:3), lasciando il drappo semplice per l'uso civile e nazionale fino al 1987.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/et-1975.html',
  },
  {
    entity_id: 'MOZ_1975',
    match_codes: ['MOZ', 'MZ', 'MOZAMBIQUE', 'MOZAMBICO', 'MOZ_1975'],
    common_name: 'Repubblica Popolare del Mozambico',
    historical_name: 'República Popular de Moçambique (25 Giugno 1975 – 30 Aprile 1983)',
    valid_from: '1975-06-25',
    valid_to: '1983-04-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mozambique_(1975–1983).svg',
    wikidata_item_id: 'Q1029140',
    license: 'Public Domain',
    historical_rationale: "Bandiera originale a quattro raggi diagonali (verde, rosso, nero, giallo separati da raggi bianchi) con ruota dentata, zappa, AK-47, libro aperto e stella rossa nel cantone superiore sinistro, adottata all'indipendenza del 25 giugno 1975 e in vigore fino al maggio 1983.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mz-1975.html',
  },
  {
    entity_id: 'CPV_1975',
    match_codes: ['CPV', 'CV', 'CAPE_VERDE', 'CAPO_VERDE', 'CPV_1975'],
    common_name: 'Repubblica di Capo Verde',
    historical_name: 'República de Cabo Verde — Modello PAIGC (5 Luglio 1975 – 21 Settembre 1992)',
    valid_from: '1975-07-05',
    valid_to: '1992-09-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cape_Verde_(1975–1992).svg',
    wikidata_item_id: 'Q102993',
    license: 'Public Domain',
    historical_rationale: "Modello storico PAIGC adottato all'indipendenza del 5 luglio 1975 (2:3): banda verticale rossa all'asta (1/3) con stella nera incorniciata da due spighe di mais dorate e conchiglia gialla, e bande orizzontali giallo-verde al battente.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cv-1975.html',
  },
  {
    entity_id: 'COM_1975',
    match_codes: ['COM', 'KM', 'COMOROS', 'COMORE', 'COM_1975'],
    common_name: 'Stato Comoriano (Comore)',
    historical_name: 'État Comorien — Regime Ali Soilih (12 Novembre 1975 – 30 Settembre 1978)',
    valid_from: '1975-11-12',
    valid_to: '1978-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Comoros_(1975–1978).svg',
    wikidata_item_id: 'Q103064',
    license: 'Public Domain',
    historical_rationale: "Adottata il 12 novembre 1975 sotto il regime di Ali Soilih dopo la proclamazione d'indipendenza del 6 luglio 1975: drappo rosso e verde con crescente bianco e quattro stelle a cinque punte nell'angolo superiore sinistro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/km-1975.html',
  },
  {
    entity_id: 'STP_1975',
    match_codes: ['STP', 'ST', 'SAO_TOME', 'SAO_TOME_AND_PRINCIPE', 'STP_1975'],
    common_name: 'Repubblica Democratica di São Tomé e Príncipe',
    historical_name: 'República Democrática de São Tomé e Príncipe (Adottata 5 Novembre 1975)',
    valid_from: '1975-11-05',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_São_Tomé_and_Príncipe.svg',
    wikidata_item_id: 'Q103069',
    license: 'Public Domain',
    historical_rationale: "Adottata il 5 novembre 1975 dopo l'indipendenza del 12 luglio 1975 (1:2): bande orizzontali verde-giallo-verde (2:3:2), triangolo isoscele rosso all'asta e due stelle nere sulla fascia centrale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/st.html',
  },
  {
    entity_id: 'PNG_1975',
    match_codes: ['PNG', 'PG', 'PAPUA_NEW_GUINEA', 'PAPUA_NUOVA_GUINEA', 'PNG_1975'],
    common_name: 'Stato Indipendente di Papua Nuova Guinea',
    historical_name: 'Independent State of Papua New Guinea (1° Luglio / 16 Settembre 1975+)',
    valid_from: '1975-07-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Papua_New_Guinea.svg',
    wikidata_item_id: 'Q105495',
    license: 'Public Domain',
    historical_rationale: "Divisa diagonalmente in nero (Croce del Sud bianca a cinque stelle) e rosso (uccello del paradiso di Raggiana dorato in volo, 3:4), adottata ufficialmente il 1° luglio 1975 per l'indipendenza del 16 settembre 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pg.html',
  },
  {
    entity_id: 'AGO_1975',
    match_codes: ['AGO', 'AO', 'ANGOLA', 'MPLA', 'AGO_1975'],
    common_name: "Repubblica Popolare d'Angola (MPLA)",
    historical_name: 'República Popular de Angola — Indipendenza 11 Novembre 1975+',
    valid_from: '1975-11-11',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Angola.svg',
    wikidata_item_id: 'Q103063',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale rosso e nero con mezza ruota dentata, machete e stella giallo oro al centro, issata a Luanda dall'MPLA l'11 novembre 1975 alla proclamazione della Repubblica Popolare d'Angola.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ao.html',
  },
  {
    entity_id: 'AGO_FNLA_1975',
    match_codes: ['AGO_FNLA', 'FNLA', 'AGO_FNLA_1975'],
    common_name: "FNLA (Fronte Nazionale di Liberazione dell'Angola)",
    historical_name: 'Frente Nacional de Libertação de Angola — Controllo Nord Uíge/Zaire (1975)',
    valid_from: '1975-11-11',
    valid_to: '1976-02-29',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Bandeira_da_FNLA.svg',
    wikidata_item_id: 'Q1464964',
    license: 'Public Domain',
    historical_rationale: "Vessillo del Fronte Nazionale di Liberazione dell'Angola (Holden Roberto) sostenuto dallo Zaire nelle province settentrionali di Uíge e Zaire durante la guerra civile angolana del 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ao%7Dfnla.html',
  },
  {
    entity_id: 'AGO_UNITA_1975',
    match_codes: ['AGO_UNITA', 'UNITA', 'AGO_UNITA_1975'],
    common_name: 'UNITA (Governo Rivale di Huambo & Operazione Savannah)',
    historical_name: 'União Nacional para a Independência Total de Angola — Huambo & Sud Angola (1975)',
    valid_from: '1975-11-11',
    valid_to: '1976-02-29',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_UNITA.svg',
    wikidata_item_id: 'Q1155059',
    license: 'Public Domain',
    historical_rationale: "Vessillo rosso-verde con il galletto nero dell'UNITA di Jonas Savimbi, forza al governo rivale di Huambo assieme alle colonne sudafricane dell'Operazione Savannah nell'autunno-inverno 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ao%7Dunita.html',
  },
  {
    entity_id: 'SUR_1975',
    match_codes: ['SUR', 'SR', 'SURINAME', 'SUR_1975'],
    common_name: 'Repubblica del Suriname',
    historical_name: 'Republiek Suriname — Indipendenza 25 Novembre 1975+',
    valid_from: '1975-11-25',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Suriname.svg',
    wikidata_item_id: 'Q102975',
    license: 'Public Domain',
    historical_rationale: "Cinque bande orizzontali verde-bianco-rosso-bianco-verde (2:1:4:1:2) con grande stella gialla a cinque punte al centro, adottata all'indipendenza dai Paesi Bassi il 25 novembre 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sr.html',
  },
  {
    entity_id: 'LAO_1975',
    match_codes: ['LAO', 'LAOS', 'LA', 'LPDR', 'LAO_1975'],
    common_name: 'Repubblica Democratica Popolare del Laos',
    historical_name: 'Sathalanalat Paxathipatai Paxaxon Lao — Pathet Lao (2 Dicembre 1975+)',
    valid_from: '1975-12-02',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Laos.svg',
    wikidata_item_id: 'Q131227',
    license: 'Public Domain',
    historical_rationale: "Tre bande orizzontali rosso-blu scuro-rosso (1:2:1) con disco bianco pieno centrale (2:3), adottata il 2 dicembre 1975 alla proclamazione della Repubblica Democratica Popolare del Laos in sostituzione dello stendardo reale dell'elefante bianco.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/la.html',
  },
  {
    entity_id: 'SVN_1975',
    match_codes: ['SVN', 'GRP', 'PRG', 'VIET_CONG', 'SOUTH_VIETNAM', 'SVN_1975'],
    common_name: 'Vietnam del Sud — Governo Rivoluzionario Provvisorio (GRP)',
    historical_name: 'Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam (30 Apr 1975 – 1° Lug 1976)',
    valid_from: '1975-04-30',
    valid_to: '1976-07-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_National_Liberation_Front_of_South_Vietnam,_Flag_of_South_Vietnam_(1975–1976).svg',
    wikidata_item_id: 'Q215616',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale rosso e azzurro chiaro con stella gialla a cinque punte centrale, vessillo del Governo Rivoluzionario Provvisorio (GRP / FNL) insediato a Saigon / Città di Ho Chi Minh dal 30 aprile 1975 fino alla riunificazione del 2 luglio 1976.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vn-prgrs.html',
  },
  {
    entity_id: 'CAM_1975',
    match_codes: ['CAM', 'KHM', 'KH', 'CAMBODIA', 'KAMPUCHEA', 'KHMER_ROUGE', 'CAM_1975'],
    common_name: 'Kampuchea — Regime dei Khmer Rossi',
    historical_name: 'Kampuchea (Khmer Rossi / Angkar · 17 Aprile 1975 – 6 Gennaio 1979)',
    valid_from: '1975-04-17',
    valid_to: '1979-01-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Democratic_Kampuchea.svg',
    wikidata_item_id: 'Q236194',
    license: 'Public Domain',
    historical_rationale: "Campo interamente rosso con sagoma gialla stilizzata di Angkor Wat a tre torri, vessillo del regime dei Khmer Rossi dopo la caduta di Phnom Penh (17 aprile 1975) poi sancito dalla Costituzione della Kampuchea Democratica (5 gennaio 1976).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-dk.html',
  },
  {
    entity_id: 'TLS_1975',
    match_codes: ['TLS', 'TL', 'EAST_TIMOR', 'TIMOR_LESTE', 'FRETILIN', 'TLS_1975'],
    common_name: 'Repubblica Democratica di Timor Est (FRETILIN)',
    historical_name: 'República Democrática de Timor-Leste — UDI FRETILIN (28 Novembre 1975)',
    valid_from: '1975-11-28',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_East_Timor.svg',
    wikidata_item_id: 'Q103066',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa (1:2) con doppio triangolo nero e giallo all'asta caricato di una stella bianca a cinque punte, issata a Dili dal FRETILIN alla proclamazione unilaterale d'indipendenza del 28 novembre 1975 e mantenuta dalla resistenza nelle zone montuose interne anche dopo l'annessione indonesiana non riconosciuta del 17 luglio 1976.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tl.html',
  },
  {
    entity_id: 'SYC_1976',
    match_codes: ['SYC', 'SEY', 'SC', 'SEYCHELLES', 'SYC_1976'],
    common_name: 'Repubblica delle Seychelles',
    historical_name: 'Republic of Seychelles — Croce di Sant’Andrea Originale (29 Giu 1976 – 28 Giu 1977)',
    valid_from: '1976-06-29',
    valid_to: '1977-06-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Seychelles_(1976–1977).svg',
    wikidata_item_id: 'Q102977',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera sovrana delle Seychelles (proporzioni 1:2) divisa diagonalmente da una decusse bianca in triangoli blu (alto/basso) e rossi (destra/sinistra), in vigore dall'indipendenza del 29 giugno 1976 fino al colpo di Stato del giugno 1977 (sostituita nel 1977 dalla bandiera ondulata e nel 1996 dai cinque raggi).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sc-1976.html',
  },
  {
    entity_id: 'RASD_1976',
    match_codes: ['RASD', 'SADR', 'SAHRAWI', 'WESTERN_SAHARA', 'POLISARIO', 'RASD_1976'],
    common_name: 'Repubblica Araba Sahrawi Democratica (RASD)',
    historical_name: 'República Árabe Saharaui Democrática — Fronte Polisario (27 Febbraio 1976+)',
    valid_from: '1976-02-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Sahrawi_Arab_Democratic_Republic.svg',
    wikidata_item_id: 'Q131231',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale panarabo nero-bianco-verde (1:2) con triangolo rosso isoscele all'asta e mezzaluna/stella rosse al centro, adottata alla proclamazione della RASD da parte del Fronte Polisario a Bir Lehlou il 27 febbraio 1976 dopo il ritiro spagnolo.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eh.html',
  },
  // --- 1977 FLAG RESOLVER ENTRIES (Step 54: DJI_1977, LBY_1977, SYC_1977, SPA_1977, EPLF_1977) ---
  {
    entity_id: 'DJI_1977',
    match_codes: ['DJI', 'DJ', 'DJIBOUTI', 'GIBUTI', 'REPUBLIC_OF_DJIBOUTI', 'DJI_1977'],
    common_name: 'Repubblica di Gibuti',
    historical_name: 'République de Djibouti / Jumhūrīyat Jībūtī (Indipendenza 27 Giugno 1977+)',
    valid_from: '1977-06-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Djibouti.svg',
    wikidata_item_id: 'Q102975',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza del 27 giugno 1977 (proporzioni 21:38): bicolore orizzontale azzurro cielo (Issa/somali) e verde (Afar) con triangolo isoscele bianco all'asta caricato della stella rossa a cinque punte dell'unità.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/dj.html',
  },
  {
    entity_id: 'LBY_1977',
    match_codes: ['LBY', 'LY', 'LIBYA', 'LIBIA', 'JAMAHIRIYA', 'LBY_1977', 'LBY_GREEN'],
    common_name: 'Gran Jamahiriya Araba Libica Popolare Socialista',
    historical_name: 'Al-Jamāhīriyyah al-ʻArabiyyah al-Lībiyyah ash-Shaʻbiyyah al-Ishtirākiyyah (Nov 1977 – 2011)',
    valid_from: '1977-11-11',
    valid_to: '2011-02-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Libya_(1977–2011).svg',
    wikidata_item_id: 'Q189763',
    license: 'Public Domain',
    historical_rationale: "Campo rettangolare interamente verde (#239E46, 1:2) adottato nel novembre 1977 in seguito alla rottura con l'Egitto di Sadat e alla proclamazione della Jamahiriya a Sebha (2 marzo 1977). Egitto e Siria conservano invece il tricolore con il Falco di Quraysh.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ly-1977.html',
  },
  {
    entity_id: 'SYC_1977',
    match_codes: ['SYC', 'SEY', 'SC', 'SEYCHELLES', 'SYC_1977'],
    common_name: 'Repubblica delle Seychelles (Regime René 1977–1996)',
    historical_name: 'Republic of Seychelles — Bandiera a Onda Bianca di France-Albert René (29 Giu 1977 – 1996)',
    valid_from: '1977-06-29',
    valid_to: '1996-06-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Seychelles_(1977–1996).svg',
    wikidata_item_id: 'Q102977',
    license: 'Public Domain',
    historical_rationale: "Adottata il 29 giugno 1977 dopo il golpe socialista di France-Albert René (5 giugno): fascia orizzontale ondulata bianca tra banda superiore rossa e banda inferiore verde in proporzioni 1:2, ispirata al vessillo dello SPUP.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sc-1977.html',
  },
  {
    entity_id: 'SPA_1977',
    match_codes: ['SPA', 'ESP', 'ES', 'SPAIN', 'SPAGNA', 'REINO_DE_ESPANA', 'SPA_1977'],
    common_name: 'Regno di Spagna (Transizione Democratica 1977–1981)',
    historical_name: 'Reino de España — Stemma Transitorio dell\'Aquila di San Giovanni (21 Gen 1977 – 18 Dic 1981)',
    valid_from: '1977-01-21',
    valid_to: '1981-12-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Spain_(1977–1981).svg',
    wikidata_item_id: 'Q121688',
    license: 'Public Domain',
    historical_rationale: "Regolamento sulle bandiere del 21 gennaio 1977 (RD 1511/1977): aggiorna lo stemma sulla Rojigualda ridisegnando l'Aquila di San Giovanni ad ali aperte con il cartiglio 'Una, Grande, Libre' spostato sopra la testa fino al dicembre 1981.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/es1977.html',
  },
  {
    entity_id: 'EPLF_1977',
    match_codes: ['ERI_EPLF', 'EPLF', 'ELF', 'EPLF_1977', 'ERITREA_EPLF', 'ERITREA_REBELS'],
    common_name: 'Fronti Indipendentisti Eritrei (EPLF / ELF)',
    historical_name: 'Eritrean People\'s Liberation Front — Vessillo dell\'Offensiva Indipendentista Eritrea (1977)',
    valid_from: '1977-01-01',
    valid_to: '1993-05-24',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_EPLF.svg',
    wikidata_item_id: 'Q102985',
    license: 'Public Domain',
    historical_rationale: "Drappo dell'EPLF (precursore diretto della bandiera eritrea del 1993–1995): triangolo rosso isoscele all'asta con corona d'ulivo e stella dorate, triangolo superiore verde e inferiore azzurro chiaro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/er-eplf.html',
  },
  // ── 1978: NUOVI STATI SOVRANI & AGGIORNAMENTI ARALDICI ──────────────────────────────────────
  {
    entity_id: 'SLB_1978',
    match_codes: ['SLB', 'SB', 'SOLOMON_ISLANDS', 'ISOLE_SALOMONE', 'SLB_1978'],
    common_name: 'Isole Salomone (1978+)',
    historical_name: 'Solomon Islands — Bandiera Sovrana Nazionale (Indipendenza 7 Luglio 1978)',
    valid_from: '1978-07-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Solomon_Islands.svg',
    wikidata_item_id: 'Q102993',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza dal Regno Unito (7 luglio 1978): banda diagonale gialla dal battente inferiore all'angolo superiore destro, triangolo blu con cinque stelle bianche (Croce del Sud / cinque province originarie) e triangolo verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sb.html',
  },
  {
    entity_id: 'TVL_1978',
    match_codes: ['TVL', 'TV', 'TUVALU', 'TVL_1978'],
    common_name: 'Tuvalu (1978–1995)',
    historical_name: 'Tuvalu — Blue Ensign Azzurro Cielo a Nove Stelle d’Oro (1° Ottobre 1978 – 1995)',
    valid_from: '1978-10-01',
    valid_to: '1995-09-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tuvalu_(1978–1995).svg',
    wikidata_item_id: 'Q103000',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza dal Regno Unito (1° ottobre 1978): campo azzurro chiaro con Union Jack nel cantone e nove stelle gialle disposte geograficamente come gli atolli dell'arcipelago (precedentemente unite alle Isole Gilbert). Nota anti-anacronismo: codice canonico TVL, distinto da TUV (Tannu Tuva).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tv-1978.html',
  },
  {
    entity_id: 'DMA_1978',
    match_codes: ['DMA', 'DM', 'DOMINICA', 'COMMONWEALTH_OF_DOMINICA', 'DMA_1978'],
    common_name: 'Dominica (1978–1981)',
    historical_name: 'Commonwealth of Dominica — Bandiera Originale 1978–1981 (Croce Giallo-Bianco-Nera)',
    valid_from: '1978-11-03',
    valid_to: '1981-11-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Dominica_(1978–1981).svg',
    wikidata_item_id: 'Q131280',
    license: 'Public Domain',
    historical_rationale: "Versione originale dell'indipendenza (3 novembre 1978 – 2 novembre 1981): campo verde scuro attraversato da croce tricolore nell'ordine giallo-bianco-nero (invertito nel 1981) con disco rosso centrale, pappagallo Sisserou e dieci stelle verdi prive di bordo giallo.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/dm-1978.html',
  },
  {
    entity_id: 'AFG_1978',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'DRA', 'AFG_1978'],
    common_name: 'Repubblica Democratica dell’Afghanistan (1978–1980)',
    historical_name: 'Democratic Republic of Afghanistan — Bandiera Rossa del Regime Khalq (19 Ott 1978 – 20 Apr 1980)',
    valid_from: '1978-04-27',
    valid_to: '1980-04-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1978–1980).svg',
    wikidata_item_id: 'Q840209',
    license: 'Public Domain',
    historical_rationale: "Adottata dal regime marxista del PDPA (ala Khalq) dopo la Rivoluzione di Saur (27–28 aprile 1978, ufficializzata il 19 ottobre 1978): campo interamente rosso con emblema dorato nel cantone (corona di spighe, stella a cinque punte, scritta araba 'Khalq' e nastro commemorativo).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af1978.html',
  },
  {
    entity_id: 'COM_1978',
    match_codes: ['COM', 'KM', 'COMOROS', 'COMORE', 'COM_1978'],
    common_name: 'Repubblica Federale Islamica delle Comore (1978–1992)',
    historical_name: 'République fédérale islamique des Comores — Bandiera Verde con Mezzaluna Diagonale (1° Ott 1978 – 1992)',
    valid_from: '1978-10-01',
    valid_to: '1992-06-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Comoros_(1978–1992).svg',
    wikidata_item_id: 'Q209333',
    license: 'Public Domain',
    historical_rationale: "Adottata dopo il colpo di Stato di Ahmed Abdallah e l'entrata in vigore della Costituzione federale islamica (1° ottobre 1978): campo verde con grande mezzaluna bianca inclinata diagonalmente verso il battente superiore e quattro stelle bianche allineate.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/km-1978.html',
  },
  {
    entity_id: 'GRE_1978',
    match_codes: ['GRE', 'GRC', 'GR', 'GREECE', 'GRECIA', 'HELLENIC_REPUBLIC', 'GRE_1978'],
    common_name: 'Repubblica Ellenica (1978+)',
    historical_name: 'Ελληνική Δημοκρατία — Unica Bandiera Nazionale a 9 Strisce (Legge 851 · 22 Dic 1978)',
    valid_from: '1978-12-22',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Greece.svg',
    wikidata_item_id: 'Q129152',
    license: 'Public Domain',
    historical_rationale: "Con la Legge n. 851 del 22 dicembre 1978 la Terza Repubblica Ellenica ripristina in via esclusiva la tradizionale bandiera azzurro-chiara (proporzioni 2:3) a nove strisce bianco-azzurre con croce greca bianca nel cantone, abolendo definitivamente l'insegna della giunta.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr.html',
  },
  // ── 1979: NUOVI STATI SOVRANI & AGGIORNAMENTI ARALDICI ──────────────────────────────────────
  {
    entity_id: 'LCA_1979',
    match_codes: ['LCA', 'LC', 'SAINT_LUCIA', 'SANTA_LUCIA', 'LCA_1979'],
    common_name: 'Saint Lucia (1979–2002)',
    historical_name: 'Saint Lucia — Bandiera Azzurro Ceruleo (Indipendenza 22 Febbraio 1979 – 2002)',
    valid_from: '1979-02-22',
    valid_to: '2002-02-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saint_Lucia_(1979–2002).svg',
    wikidata_item_id: 'Q165827',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza dal Regno Unito (22 febbraio 1979): campo azzurro ceruleo (#66CCFF) con triangolo isoscele nero bordato di bianco e ampio triangolo equilatero giallo oro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lc-1979.html',
  },
  {
    entity_id: 'KIR_1979',
    match_codes: ['KIR', 'KI', 'KIRIBATI', 'REPUBLIC_OF_KIRIBATI', 'KIR_1979'],
    common_name: 'Repubblica di Kiribati (1979+)',
    historical_name: 'Republic of Kiribati — Bandiera Nazionale Sovrana (Indipendenza 12 Luglio 1979+)',
    valid_from: '1979-07-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kiribati.svg',
    wikidata_item_id: 'Q102975',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza dal Regno Unito (12 luglio 1979): metà superiore rossa con fregata dorata in volo su sole nascente d'oro a 17 raggi e sei onde alternate bianche e blu.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ki.html',
  },
  {
    entity_id: 'VCT_1979',
    match_codes: ['VCT', 'VC', 'SAINT_VINCENT', 'SAINT_VINCENT_AND_THE_GRENADINES', 'VCT_1979'],
    common_name: 'Saint Vincent e Grenadine (1979–1985)',
    historical_name: 'Saint Vincent and the Grenadines — Bandiera Originale con Foglia Breadfruit (27 Ott 1979 – 1985)',
    valid_from: '1979-10-27',
    valid_to: '1985-10-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saint_Vincent_and_the_Grenadines_(1979-1985).svg',
    wikidata_item_id: 'Q165823',
    license: 'Public Domain',
    historical_rationale: "Versione originale dell'indipendenza (27 ottobre 1979 – 20 ottobre 1985): tricolore blu-giallo-verde separato da sottili filetti verticali bianchi con stemma nazionale su grande foglia di albero del pane (pre-bandiera a tre diamanti del 1985).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vc1979.html',
  },
  {
    entity_id: 'CAM_1979',
    match_codes: ['CAM', 'KHM', 'KH', 'CAMBODIA', 'KAMPUCHEA', 'CAM_1979'],
    common_name: 'Repubblica Popolare di Kampuchea (1979–1989)',
    historical_name: "People's Republic of Kampuchea — Angkor Wat a 5 Torri (7 Gen 1979 – 30 Apr 1989)",
    valid_from: '1979-01-07',
    valid_to: '1989-04-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_People's_Republic_of_Kampuchea.svg",
    wikidata_item_id: 'Q628955',
    license: 'Public Domain',
    historical_rationale: "Adottata dopo la caduta di Phnom Penh (7 gennaio 1979) dalla Repubblica Popolare di Kampuchea filo-vietnamita: campo rosso con sagoma dorata di Angkor Wat a cinque torri (distinta dalla bandiera a tre torri della deposta Kampuchea Democratica).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-prk.html',
  },
  {
    entity_id: 'CAM_DK_1975',
    match_codes: ['CAM_DK', 'DEMOCRATIC_KAMPUCHEA', 'CAM_DK_1975'],
    common_name: 'Kampuchea Democratica — Sacche Khmer Rossi (1975–1998)',
    historical_name: 'Kampuchea Democratica / Khmer Rossi — Angkor Wat a 3 Torri (17 Apr 1975 – 1998)',
    valid_from: '1975-04-17',
    valid_to: '1998-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Democratic_Kampuchea.svg',
    wikidata_item_id: 'Q236194',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con Angkor Wat a tre torri mantenuta dalle sacche di guerriglia della Kampuchea Democratica (Khmer Rossi) lungo la frontiera thailandese (seggio ONU conservato al 31 dicembre 1979).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-dk.html',
  },
  {
    entity_id: 'IRN_1979',
    match_codes: ['IRN', 'IR', 'IRAN', 'ISLAMIC_REPUBLIC_OF_IRAN', 'IRN_1979'],
    common_name: 'Repubblica Islamica dell’Iran (Transitoria 1979–1980)',
    historical_name: 'Iran — Tricolore Civile/Transitorio Senza Corona né Emblema 1980 (11 Feb 1979 – 28 Lug 1980)',
    valid_from: '1979-02-11',
    valid_to: '1980-07-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Civil_flag_of_Iran_(1964–1980).svg',
    wikidata_item_id: 'Q165656',
    license: 'Public Domain',
    historical_rationale: "Al 31 dicembre 1979 la Repubblica Islamica dell'Iran non ha ancora adottato l'emblema rosso di Allah né le 22 scritte Allahu Akbar (approvati il 29 luglio 1980): viene esposto il tricolore verde-bianco-rosso privo del Leone e Sole imperiale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir-1979.html',
  },
  {
    entity_id: 'GNQ_1979',
    match_codes: ['GNQ', 'GQ', 'EQUATORIAL_GUINEA', 'GUINEA_EQUATORIALE', 'GNQ_1979'],
    common_name: 'Repubblica della Guinea Equatoriale (1979+)',
    historical_name: 'República de Guinea Ecuatorial — Stemma 1968 Ripristinato (21 Agosto 1979+)',
    valid_from: '1979-08-21',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Equatorial_Guinea.svg',
    wikidata_item_id: 'Q983',
    license: 'Public Domain',
    historical_rationale: "Il 21 agosto 1979, dopo la deposizione di Macías Nguema (3 ago), il nuovo regime di Teodoro Obiang Nguema abolisce lo stemma con il gallo PUNT (GNQ_1973) e ripristina lo stemma originale del 1968 con l'albero del cotone e sei stelle.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gq.html',
  },
  {
    entity_id: 'ZWE_1980',
    match_codes: ['ZWE', 'ZW', 'ZIMBABWE', 'ZWE_1980'],
    common_name: 'Repubblica dello Zimbabwe (1980+)',
    historical_name: 'Republic of Zimbabwe — Bandiera Nazionale dell’Indipendenza (18 Aprile 1980+)',
    valid_from: '1980-04-18',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Zimbabwe.svg',
    wikidata_item_id: 'Q103064',
    license: 'Public Domain',
    historical_rationale: 'Adottata all’indipendenza della Repubblica dello Zimbabwe il 18 aprile 1980: sette bande orizzontali verde-giallo-rosso-nero-rosso-giallo-verde con triangolo bianco bordato di nero al pennone contenente una stella rossa e l’Uccello dello Zimbabwe dorato.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/zw.html',
  },
  {
    entity_id: 'VUT_1980',
    match_codes: ['VUT', 'VU', 'VANUATU', 'VUT_1980'],
    common_name: 'Repubblica di Vanuatu (1980+)',
    historical_name: 'Republic of Vanuatu — Bandiera Nazionale con Zanna di Cinghiale e Felce Namele (18 Feb / 30 Luglio 1980+)',
    valid_from: '1980-07-30',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Vanuatu.svg',
    wikidata_item_id: 'Q184276',
    license: 'Public Domain',
    historical_rationale: 'Adottata ufficialmente il 18 febbraio 1980 e issata all’indipendenza di Port Vila il 30 luglio 1980: rosso e verde divisi da Y nera bordata d’oro racchiudente zanna di cinghiale e fronde incrociate di felce namele.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/vu.html',
  },
  {
    entity_id: 'IRN_1980',
    match_codes: ['IRN', 'IR', 'IRAN', 'ISLAMIC_REPUBLIC_OF_IRAN', 'IRN_1980'],
    common_name: 'Repubblica Islamica dell’Iran (1980+)',
    historical_name: 'Jomhuri-ye Eslami-ye Iran — Tricolore con Emblema Calligrafico Allah e 22 Allahu Akbar (29 Luglio 1980+)',
    valid_from: '1980-07-29',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iran.svg',
    wikidata_item_id: 'Q134252',
    license: 'Public Domain',
    historical_rationale: 'Approvata il 29 luglio 1980 (proporzioni 4:7) in sostituzione del tricolore transitorio: introduce al centro l’emblema rosso a forma di tulipano (parola Allah) e 22 iscrizioni cufiche bianche Allahu Akbar lungo i bordi interni.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir.html',
  },
  {
    entity_id: 'AFG_1980',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'DRA', 'AFG_1980'],
    common_name: 'Repubblica Democratica dell’Afghanistan (1980–1987)',
    historical_name: 'Democratic Republic of Afghanistan — Tricolore Regime Parcham con Stemma Socialista (21 Apr 1980 – Nov 1987)',
    valid_from: '1980-04-21',
    valid_to: '1987-11-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1980–1987).svg',
    wikidata_item_id: 'Q105490',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 21 aprile 1980 dal governo Parcham di Babrak Karmal per sostituire il drappo rosso Khalq (1978–1980), ripristinando il tricolore nero-rosso-verde con nuovo stemma socialista (libro aperto, ruota dentata, stella rossa, minbar e spighe).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/af_1980.html',
  },
  {
    entity_id: 'SYR_1980',
    match_codes: ['SYR', 'SY', 'SYRIA', 'SIRIA', 'SYR_1980'],
    common_name: 'Repubblica Araba Siriana (1980–2024)',
    historical_name: 'Al-Jumhūriyya al-ʿArabiyya as-Sūriyya — Tricolore RAU a Due Stelle Verdi (Legge N. 26 · 30 Marzo 1980 – 2024)',
    valid_from: '1980-03-30',
    valid_to: '2024-12-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_(1980–2024).svg',
    wikidata_item_id: 'Q45136',
    license: 'Public Domain',
    historical_rationale: 'Ripristinata in Siria con la Legge N. 26 del 30 marzo 1980 (ex bandiera RAU 1958–1961 rosso-bianco-nero con due stelle verdi) abbandonando il Falco di Quraysh FAR del 1972 (mentre l’Egitto mantiene il Falco di Quraysh EGY_1972 fino all’ottobre 1984).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy.html',
  },
  // ── 1981: BELIZE, ANTIGUA E BARBUDA, DOMINICA (1981) & SPAGNA COSTITUZIONALE (LEGGE 33/1981) ───────────
  {
    entity_id: 'BLZ_1981',
    match_codes: ['BLZ', 'BZ', 'BELIZE', 'BLZ_1981'],
    common_name: 'Belize (1981–2019)',
    historical_name: 'Belize — Bandiera Sovrana Nazionale (Indipendenza 21 Settembre 1981 – 2019)',
    valid_from: '1981-09-21',
    valid_to: '2019-08-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Belize_(1981–2019).svg',
    wikidata_item_id: 'Q184283',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 21 settembre 1981 all\'indipendenza dal Regno Unito (ex Honduras Britannico): drappo blu reale del PUP con due bande orizzontali rosse (inclusione politica nazionale) e al centro disco bianco con lo stemma dei tagliatori di mogano (Sub Umbra Floreo) nella versione 1981–2019.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/bz.html',
  },
  {
    entity_id: 'ATG_1981',
    match_codes: ['ATG', 'AG', 'ANTIGUA', 'ANTIGUA_AND_BARBUDA', 'ANTIGUA_E_BARBUDA', 'ATG_1981'],
    common_name: 'Antigua e Barbuda (Sovrana 1981+)',
    historical_name: 'Antigua and Barbuda — Bandiera Sovrana Nazionale (Indipendenza 1° Novembre 1981+)',
    valid_from: '1981-11-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Antigua_and_Barbuda.svg',
    wikidata_item_id: 'Q101427',
    license: 'Public Domain',
    historical_rationale: 'Elevata a vessillo di Stato sovrano il 1° novembre 1981 al termine dello status di Stato Associato del Regno Unito: sole dorato nascente su bande nero-blu-bianco incorniciato da due triangoli rossi a V (opera di Reginald Samuel).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ag.html',
  },
  {
    entity_id: 'DMA_1981',
    match_codes: ['DMA', 'DM', 'DOMINICA', 'COMMONWEALTH_OF_DOMINICA', 'DMA_1981'],
    common_name: 'Commonwealth di Dominica (1981–1988)',
    historical_name: 'Commonwealth of Dominica — Bandiera Aggiornata 1981–1988 (Croce Giallo-Nero-Bianca & Stelle Bordate d\'Oro)',
    valid_from: '1981-11-03',
    valid_to: '1988-11-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Dominica_(1981–1988).svg',
    wikidata_item_id: 'Q102967',
    license: 'Public Domain',
    historical_rationale: 'Emendamento del 3 novembre 1981: inverte l\'ordine della banda centrale nera e bianca nella croce tricolore (giallo-nero-bianco), aggiunge la bordatura gialla alle dieci stelle verdi nel disco rosso e orienta il pappagallo Sisserou verso l\'asta (dal 1988 il bordo delle stelle passerà da due versioni fino alla riforma 1990).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/dm-1981.html',
  },
  {
    entity_id: 'SPA_1981',
    match_codes: ['SPA', 'ESP', 'ES', 'SPAIN', 'SPAGNA', 'REINO_DE_ESPANA', 'SPA_1981'],
    common_name: 'Regno di Spagna (Stemma Costituzionale · Legge 33/1981)',
    historical_name: 'Reino de España — Bandiera Nazionale con Stemma Costituzionale Senza Aquila (Legge 33/1981 & R.D. 2964/1981 · 19 Dic 1981+)',
    valid_from: '1981-12-19',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Spain.svg',
    wikidata_item_id: 'Q121688',
    license: 'Public Domain',
    historical_rationale: 'Promulgata con la Legge 33/1981 (5 ott) e regolata dal Regio Decreto 2964/1981 del 18 dicembre 1981 (in vigore dal 19 dic 1981): sostituisce definitivamente lo stemma transitorio con l\'Aquila di San Giovanni (SPA_1977) adottando lo scudo costituzionale coronato affiancato dalle Colonne d\'Ercole con il motto Plus Ultra.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/es.html',
  },
  // ── 1982: ISOLE FALKLAND (BLUE ENSIGN 1948–1999 · RESTAURAZIONE BRITANNICA 14 GIU 1982) ───────────────────
  {
    entity_id: 'UK_FK_1948',
    match_codes: ['UK_FK_1948', 'FK_FALKLAND', 'FALKLAND', 'FALKLAND_ISLANDS'],
    common_name: 'Isole Falkland (Dipendenza Britannica · 1948–1999)',
    historical_name: 'Falkland Islands — Blue Ensign con Stemma Desire e Montone in Disco Bianco (29 Set 1948 – 24 Gen 1999)',
    valid_from: '1948-09-29',
    valid_to: '1999-01-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Falkland_Islands_(1948–1999).svg',
    wikidata_item_id: 'Q189779',
    license: 'Public Domain',
    historical_rationale: 'Concessa il 29 settembre 1948 e in uso fino al 1999 (restaurata a Port Stanley il 14 giugno 1982 dopo la resa argentina): Blue Ensign britannica con Union Jack nel cantone e disco bianco al battente recante il nuovo stemma coloniale del 1948 (veliero Desire, montone delle Falkland e motto Desire the Right).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/fk-1948.html',
  },
  {
    entity_id: 'GIB_1982',
    match_codes: ['GIB_1982', 'GIB', 'GI', 'GIBRALTAR', 'GIBILTERRA'],
    common_name: 'Gibilterra (Bandiera Civica & Ufficiale dal 8 Nov 1982)',
    historical_name: 'Gibraltar — Stendardo Bianco e Rosso con Castello e Chiave d\'Oro (8 Nov 1982+)',
    valid_from: '1982-11-08',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Gibraltar.svg',
    wikidata_item_id: 'Q1410',
    license: 'Public Domain',
    historical_rationale: 'Adottata ufficialmente l\'8 novembre 1982 in sostituzione del Blue Ensign coloniale: stendardo araldico derivato dallo stemma concesso da Isabella di Castiglia nel 1502 (banda superiore bianca con castello rosso a tre torri e fascia inferiore rossa con chiave d\'oro pendente).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gi.html',
  },
  {
    entity_id: 'LIE_1982',
    match_codes: ['LIE_1982', 'LIE', 'LI', 'LIECHTENSTEIN'],
    common_name: 'Principato del Liechtenstein (Corona Principesca 1982+)',
    historical_name: 'Fürstentum Liechtenstein — Bandiera Nazionale con Fürstenhut Ridisegrato (Legge 30 Giu 1982)',
    valid_from: '1982-07-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Liechtenstein.svg',
    wikidata_item_id: 'Q347',
    license: 'Public Domain',
    historical_rationale: 'Legge sulla bandiera del 30 giugno 1982: mantiene il bicolore orizzontale blu-rosso del 1937 aggiornando e standardizzando il profilo araldico della corona principesca d\'oro (Fürstenhut) nel cantone superiore sinistro.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/li.html',
  },
  {
    entity_id: 'BDI_1982',
    match_codes: ['BDI_1982', 'BDI', 'BI', 'BURUNDI'],
    common_name: 'Repubblica del Burundi (Proporzioni 3:5 dal 27 Set 1982)',
    historical_name: 'République du Burundi — Tre Stelle Rosse in Proporzione Ufficiale 3:5 (27/28 Set 1982+)',
    valid_from: '1982-09-28',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burundi.svg',
    wikidata_item_id: 'Q967',
    license: 'Public Domain',
    historical_rationale: 'Con decreto del 27 settembre 1982, il Burundi modifica la proporzione ufficiale della bandiera nazionale a decusse bianca e tre stelle rosse da 2:3 a 3:5 mantenendo invariata l\'araldica.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/bi.html',
  },
  // ── 1983: MOZAMBICO (MOZ_1983), SAINT KITTS E NEVIS (KNA_1983) & CIPRO NORD TRNC (TRNC_1983 = TUR) ─
  {
    entity_id: 'MOZ_1983',
    match_codes: ['MOZ_1983', 'MOZ', 'MZ', 'MOZAMBIQUE', 'MOZAMBICO'],
    common_name: 'Repubblica Popolare del Mozambico (Bandiera 1° Maggio 1983+)',
    historical_name: 'República Popular de Moçambique — Bandiera Nazionale Orizzontale con Libro, Zappa e AK-47 (1° Mag 1983+)',
    valid_from: '1983-05-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mozambique.svg',
    wikidata_item_id: 'Q1029140',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 1° maggio 1983 in sostituzione del drappo a raggi diagonali del 1975: tre bande orizzontali verde-nera-gialla separate da filetti bianchi con triangolo rosso all\'asta recante stella gialla, libro aperto, zappa e fucile AK-47 con baionetta.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/mz.html',
  },
  {
    entity_id: 'KNA_1983',
    match_codes: [
      'KNA_1983',
      'KN_1983',
      'KNA',
      'KN',
      'SAINT_KITTS_AND_NEVIS',
      'SAINT_KITTS',
      'ST_KITTS',
      'HIST_XX_SAINT_KITTS_AND_NEVIS',
    ],
    common_name: 'Federazione di Saint Kitts e Nevis',
    historical_name: 'Federation of Saint Kitts and Nevis (Indipendenza 19 Settembre 1983+)',
    valid_from: '1983-09-19',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saint_Kitts_and_Nevis.svg',
    wikidata_item_id: 'Q102974',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 19 settembre 1983 alla proclamazione dell\'indipendenza dal Regno Unito: triangolo superiore verde e inferiore rosso separati da banda diagonale nera bordata d\'oro con due stelle bianche a cinque punte (disegno di Edrice Lewis, proporzioni 2:3).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kn.html',
  },
  {
    entity_id: 'TRNC_1983',
    match_codes: ['TRNC', 'TRNC_1983', 'NORTHERN_CYPRUS', 'KKTC'],
    common_name: 'Repubblica Turca di Cipro del Nord (TRNC — Bandiera Turca Nov 1983 – Mar 1984)',
    historical_name: 'Kuzey Kıbrıs Türk Cumhuriyeti (15 Nov 1983 – 6 Mar 1984 · Adozione Transitoria Bandiera di Turchia)',
    valid_from: '1983-11-15',
    valid_to: '1984-03-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Turkey.svg',
    wikidata_item_id: 'Q23681',
    license: 'Public Domain',
    historical_rationale: 'Dalla proclamazione unilaterale del 15 novembre 1983 fino al 6 marzo 1984, la Repubblica Turca di Cipro del Nord (riconosciuta solo dalla Turchia, nulla per la Ris. CdS ONU 541) utilizza la bandiera rossa della Repubblica di Turchia prima dell\'adozione della bandiera bianca a strisce rosse il 7 marzo 1984.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cy_trnc.html',
  },
  // ── 1984: BRUNEI (BRN_1984), COREA SUD (ROK_1984), TRNC (TRNC_1984), BURKINA FASO (BFA_1984) & EGITTO (EGY_1984) ──
  {
    entity_id: 'BRN_1984',
    match_codes: ['BRN_1984', 'BRN', 'BN', 'BRUNEI', 'BRUNEI_DARUSSALAM', 'HIST_XX_BRUNEI'],
    common_name: 'Negara Brunei Darussalam (Stato Sovrano Indipendente)',
    historical_name: 'Negara Brunei Darussalam — Piena Indipendenza Sovrana dal 1° Gennaio 1984',
    valid_from: '1984-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brunei.svg',
    wikidata_item_id: 'Q103063',
    license: 'Public Domain',
    historical_rationale: "Alla mezzanotte del 1° gennaio 1984 cessa il trattato di protettorato britannico e il vessillo giallo con fascia diagonale bianco-nera ed emblema di Stato rosso (introdotto nel 1959) diviene la bandiera nazionale dello Stato sovrano del Brunei.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bn.html',
  },
  {
    entity_id: 'ROK_1984',
    match_codes: ['ROK_1984', 'ROK', 'KR', 'KOR', 'SOUTH_KOREA', 'COREA_DEL_SUD'],
    common_name: 'Repubblica di Corea (Corea del Sud · 1984–1997)',
    historical_name: 'Daehan Minguk — Taegeukgi Standardizzato (Decreto Pres. n. 11361 · 21 Febbraio 1984 – 14 Ottobre 1997)',
    valid_from: '1984-02-21',
    valid_to: '1997-10-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Korea_(1984–1997).svg',
    wikidata_item_id: 'Q884',
    license: 'Public Domain',
    historical_rationale: 'Standardizzazione cromatica e geometrica del Taegeukgi adottata il 21 febbraio 1984 con Decreto Presidenziale n. 11361 sotto la Quinta Repubblica di Corea fino al 1997.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kr.html',
  },
  {
    entity_id: 'TRNC_1984',
    match_codes: ['TRNC_1984', 'TRNC', 'NORTHERN_CYPRUS', 'KKTC'],
    common_name: 'Repubblica Turca di Cipro del Nord (TRNC · 7 Mar 1984+)',
    historical_name: 'Kuzey Kıbrıs Türk Cumhuriyeti — Bandiera Bianca con Mezzaluna e Bande Rosse (7 Marzo 1984+)',
    valid_from: '1984-03-07',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkish_Republic_of_Northern_Cyprus.svg',
    wikidata_item_id: 'Q23681',
    license: 'Public Domain',
    historical_rationale: "Approvata dall'Assemblea della TRNC il 7 marzo 1984 (invertendo i colori della bandiera turca su campo bianco con due strisce rosse orizzontali) per distinguere il vessillo nord-cipriota dalla bandiera della Repubblica di Turchia.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cy_trnc.html',
  },
  {
    entity_id: 'BFA_1984',
    match_codes: ['BFA_1984', 'BFA', 'BF', 'HVO', 'BURKINA_FASO', 'AOF_BF'],
    common_name: 'Burkina Faso (4 Agosto 1984+)',
    historical_name: 'Burkina Faso — Bandiera Rivoluzionaria Rosso-Verde con Stella d’Oro (4 Agosto 1984+)',
    valid_from: '1984-08-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burkina_Faso.svg',
    wikidata_item_id: 'Q965',
    license: 'Public Domain',
    historical_rationale: "Adottata il 4 agosto 1984 nel primo anniversario della rivoluzione del capitano Thomas Sankara contestualmente alla ridenominazione ufficiale dell'Alto Volta in Burkina Faso (colori panafricani rosso e verde con stella gialla a cinque punte al centro).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bf.html',
  },
  {
    entity_id: 'EGY_1984',
    match_codes: ['EGY_1984', 'EGY', 'EG', 'EGYPT', 'EGITTO'],
    common_name: "Repubblica Araba d'Egitto (4 Ottobre 1984+)",
    historical_name: "Jumhūriyya Miṣr al-ʿArabiyya — Tricolore con Aquila di Saladino Dorata (4 Ottobre 1984+)",
    valid_from: '1984-10-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Egypt.svg',
    wikidata_item_id: 'Q79',
    license: 'Public Domain',
    historical_rationale: "Introdotta il 4 ottobre 1984 dalla Repubblica Araba d'Egitto sostituendo il Falco di Quraysh della disciolta Federazione delle Repubbliche Arabe (1972–1984) con l'Aquila di Saladino dorata al centro della banda bianca.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg.html',
  },
  // ── 1985: OMAN (OMN_1985), GUERNSEY (UK_GG_1985), FILIPPINE EO 1010 (PHL_1985), GROENLANDIA (GL_1985) & SAINT VINCENT (VCT_1985) ──
  {
    entity_id: 'OMN_1985',
    match_codes: ['OMN_1985', 'OMN', 'OM', 'OMAN', 'SULTANATE_OF_OMAN'],
    common_name: "Sultanato dell'Oman (1985+)",
    historical_name: "Sultanate of Oman — Bande Orizzontali Uguali 1:1:1 (dal 1° Gennaio 1985)",
    valid_from: '1985-01-01',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Oman.svg',
    wikidata_item_id: 'Q165529',
    license: 'Public Domain',
    historical_rationale: "Modifica ufficiale del 1985 (in sostituzione del drappo Qaboos 1970 con banda centrale stretta) che rende uguali in proporzione 1:1:1 le tre bande orizzontali bianca, rossa e verde al battente accanto alla fascia verticale rossa con il khanjar nazionale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/om.html',
  },
  {
    entity_id: 'UK_GG_1985',
    match_codes: ['UK_GG_1985', 'GUERNSEY'],
    common_name: 'Baliato di Guernsey (1985+)',
    historical_name: 'Bailiwick of Guernsey — Croce d’Oro Normanna su San Giorgio (dal 15 Febbraio 1985)',
    valid_from: '1985-02-15',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guernsey.svg',
    wikidata_item_id: 'Q211882',
    license: 'Public Domain',
    historical_rationale: "Adottata dagli Stati di Guernsey il 15 febbraio 1985 aggiungendo la croce potenziata d'oro di Guglielmo il Conquistatore all'interno della croce rossa di San Giorgio per evitare confusione internazionale con l'Inghilterra.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gg.html',
  },
  {
    entity_id: 'PHL_1985',
    match_codes: ['PHL_1985', 'PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'REPUBLIC_OF_THE_PHILIPPINES'],
    common_name: 'Repubblica delle Filippine (EO 1010 · 1985–1986)',
    historical_name: 'Republic of the Philippines — Fascia Azzurro Chiaro (EO 1010 · 25 Feb 1985 – 15 Set 1986)',
    valid_from: '1985-02-25',
    valid_to: '1986-09-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Philippines_(1985–1986).svg',
    wikidata_item_id: 'Q134627',
    license: 'Public Domain',
    historical_rationale: "Ordine Esecutivo n. 1010 firmato da Ferdinand Marcos il 25 febbraio 1985 (poi revocato da Corazon Aquino nel 1986) che schiarì la banda blu della bandiera nazionale da blu scuro a celeste/azzurro chiaro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-hist.html',
  },
  {
    entity_id: 'GL_1985',
    match_codes: ['GL_1985', 'GL', 'GL_GREENLAND', 'GREENLAND', 'GROENLANDIA', 'KALAALLIT_NUNAAT'],
    common_name: 'Groenlandia (Erfalasorput · 21 Giu 1985+)',
    historical_name: 'Kalaallit Nunaat — Erfalasorput (Bandiera Ufficiale dal 21 Giugno 1985)',
    valid_from: '1985-06-21',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Greenland.svg',
    wikidata_item_id: 'Q165502',
    license: 'Public Domain',
    historical_rationale: "Disegnata da Thue Christiansen e issata ufficialmente il 21 giugno 1985 (festa nazionale di Kalaallit Nunaat, pochi mesi dopo l'uscita dalla CEE il 1° febbraio 1985): bicolore bianco-rosso con disco bicolore decentrato all'asta.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gl.html',
  },
  {
    entity_id: 'VCT_1985',
    match_codes: ['VCT_1985', 'VCT', 'VC', 'SAINT_VINCENT', 'SAINT_VINCENT_AND_THE_GRENADINES'],
    common_name: 'Saint Vincent e Grenadine (21 Ott 1985+)',
    historical_name: 'Saint Vincent and the Grenadines — Tre Diamanti Verdi "The Gems" (dal 21 Ottobre 1985)',
    valid_from: '1985-10-21',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saint_Vincent_and_the_Grenadines.svg',
    wikidata_item_id: 'Q185271',
    license: 'Public Domain',
    historical_rationale: "Adottata il 21 ottobre 1985 sostituendo il tricolore con filetti bianchi e foglia dell'albero del pane (1979–1985): bande verticali blu, giallo canadese doppia larghezza con tre rombi verdi a V (\"The Gems of the Antilles\") e verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/vc.html',
  },
  {
    entity_id: 'HAI_1986',
    match_codes: ['HAI_1986', 'HAI', 'HT', 'HTI', 'HAITI'],
    common_name: 'Repubblica di Haiti (25 Feb 1986+)',
    historical_name: "République d'Haïti — Bicolore Blu-Rosso Ripristinato con Stemma (dal 25 Febbraio 1986)",
    valid_from: '1986-02-25',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Haiti.svg',
    wikidata_item_id: 'Q102977',
    license: 'Public Domain',
    historical_rationale: "Dopo la fuga di Jean-Claude Duvalier il 7 febbraio 1986, il 25 febbraio viene ufficialmente ripristinato l'antico bicolore orizzontale blu e rosso con lo stemma nazionale su rettangolo bianco.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ht.html',
  },
  {
    entity_id: 'PHL_1986',
    match_codes: ['PHL_1986', 'PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'REPUBLIC_OF_THE_PHILIPPINES'],
    common_name: 'Repubblica delle Filippine (Blu Navy Post-EDSA · Set 1986+)',
    historical_name: 'Republic of the Philippines — Ripristino Banda Blu Navy (16 Settembre 1986 – 11 Febbraio 1998)',
    valid_from: '1986-09-16',
    valid_to: '1998-02-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Philippines.svg',
    wikidata_item_id: 'Q134627',
    license: 'Public Domain',
    historical_rationale: "Dopo la rivoluzione People Power / EDSA (22–25 feb 1986), la presidente Corazon Aquino revoca l'Ordine Esecutivo 1010 di Marcos ripristinando la tonalità blu navy scuro sulla bandiera nazionale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph.html',
  },
  {
    entity_id: 'MHL_1986',
    match_codes: ['MHL_1986', 'MHL', 'MH', 'MARSHALL_ISLANDS', 'ISOLE_MARSHALL'],
    common_name: 'Repubblica delle Isole Marshall (21 Ott 1986+)',
    historical_name: 'Republic of the Marshall Islands — COFA USA (dal 21 Ottobre 1986)',
    valid_from: '1986-10-21',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Marshall_Islands.svg',
    wikidata_item_id: 'Q165526',
    license: 'Public Domain',
    historical_rationale: "Stato sovrano in libera associazione (COFA) con gli Stati Uniti dal 21 ottobre 1986: campo blu Pacifico traversato dai raggi bianchi e arancioni crescenti e stella bianca a 24 punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mh.html',
  },
  {
    entity_id: 'FSM_1986',
    match_codes: ['FSM_1986', 'FSM', 'FM', 'MICRONESIA', 'FEDERATED_STATES_OF_MICRONESIA'],
    common_name: 'Stati Federati di Micronesia (3 Nov 1986+)',
    historical_name: 'Federated States of Micronesia — COFA USA (dal 3 Novembre 1986)',
    valid_from: '1986-11-03',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Federated_States_of_Micronesia.svg',
    wikidata_item_id: 'Q165528',
    license: 'Public Domain',
    historical_rationale: "Stato sovrano in libera associazione (COFA) con gli Stati Uniti dal 3 novembre 1986: campo celeste ONU con quattro stelle bianche a cinque punte rappresentanti Yap, Chuuk, Pohnpei e Kosrae.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/fm.html',
  },
  {
    entity_id: 'ABW_1986',
    match_codes: ['ABW_1986', 'ABW', 'AW', 'ARUBA'],
    common_name: 'Aruba (Status Aparte · 1° Gen 1986+)',
    historical_name: 'Aruba — Paese Costitutivo Autonomo del Regno dei Paesi Bassi (dal 1° Gennaio 1986)',
    valid_from: '1986-01-01',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Aruba.svg',
    wikidata_item_id: 'Q168663',
    license: 'Public Domain',
    historical_rationale: "Con lo Status Aparte del 1° gennaio 1986 Aruba si separa dalle Antille Olandesi divenendo Paese costitutivo autonomo del Regno dei Paesi Bassi, innalzando la bandiera blu con due strisce gialle e stella rossa a quattro punte.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/aw.html',
  },
  {
    entity_id: 'US_MNP_1986',
    match_codes: ['US_MNP_1986', 'MNP', 'MP', 'CNMI', 'NORTHERN_MARIANA_ISLANDS'],
    common_name: 'Commonwealth delle Isole Marianne Settentrionali (3–4 Nov 1986+)',
    historical_name: 'Commonwealth of the Northern Mariana Islands — Covenant USA (dal 3–4 Novembre 1986)',
    valid_from: '1986-11-03',
    valid_to: 'PRESENT',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Northern_Mariana_Islands.svg',
    wikidata_item_id: 'Q209338',
    license: 'Public Domain',
    historical_rationale: "Con la piena entrata in vigore del Covenant di unione politica con gli USA (3–4 nov 1986) e la separazione dal residuo TTPI (Palau), il Commonwealth delle Marianne Settentrionali adotta in ambito federale il vessillo blu con pietra latte, stella bianca e ghirlanda mwar.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mp.html',
  },
  // ── 1987: LESOTHO (LSO_1987), ETIOPIA PDRE (ETH_1987) & REPUBBLICA DELL'AFGHANISTAN (AFG_1987) ──
  {
    entity_id: 'LSO_1987',
    match_codes: ['LSO_1987', 'LSO', 'LS', 'LESOTHO', 'KINGDOM_OF_LESOTHO'],
    common_name: 'Regno del Lesotho (1987–2006)',
    historical_name: 'Kingdom of Lesotho — Fascia Diagonale Blu con Scudo Basotho (20 Gennaio 1987 – 3 Ottobre 2006)',
    valid_from: '1987-01-20',
    valid_to: '2006-10-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lesotho_(1987–2006).svg',
    wikidata_item_id: 'Q1013',
    license: 'Public Domain',
    historical_rationale: "A un anno dal colpo di Stato militare del Gen. Justin Lekhanya (20 gen 1986), il Regno del Lesotho adotta il 20 gennaio 1987 il nuovo drappo diagonale bianco-blu-verde caricato dello scudo Basotho, lance incrociate e knobkerrie (proporzioni 2:3).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ls-1987.html',
  },
  {
    entity_id: 'ETH_1987',
    match_codes: ['ETH_1987', 'ETH', 'ET', 'ETHIOPIA', 'ETIOPIA', 'PDRE'],
    common_name: "Repubblica Democratica Popolare d'Etiopia — PDRE (1987–1991)",
    historical_name: "People's Democratic Republic of Ethiopia — Stemma Statale con Stella Rossa e Axum (12 Settembre 1987 – 28 Maggio 1991)",
    valid_from: '1987-09-12',
    valid_to: '1991-05-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ethiopia_(1987–1991).svg',
    wikidata_item_id: 'Q207521',
    license: 'Public Domain',
    historical_rationale: "Con la proclamazione della Repubblica Democratica Popolare d'Etiopia (PDRE) il 12 settembre 1987 sotto la presidenza di Mengistu Haile Mariam, il tricolore verde-giallo-rosso (1:2) riceve al centro lo stemma circolare socialista con stella rossa, ingranaggio e obelisco di Axum.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/et-1987.html',
  },
  {
    entity_id: 'AFG_1987',
    match_codes: ['AFG_1987', 'AFG', 'AF', 'AFGHANISTAN', 'REPUBLIC_OF_AFGHANISTAN'],
    common_name: "Repubblica dell'Afghanistan (1987–1992)",
    historical_name: 'Republic of Afghanistan — Costituzione Loya Jirga Senza Stella Rossa e Libro (30 Novembre 1987 – 27 Aprile 1992)',
    valid_from: '1987-11-30',
    valid_to: '1992-04-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1987–1992).svg',
    wikidata_item_id: 'Q105490',
    license: 'Public Domain',
    historical_rationale: "Il 30 novembre 1987 la Loya Jirga approva la Costituzione di riconciliazione nazionale rinominando il Paese Repubblica dell'Afghanistan (Pres. Mohammad Najibullah) e rimuovendo la stella rossa e il libro aperto dallo stemma nel cantone del tricolore nero-rosso-verde (1:2).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af_1987.html',
  },
  // ── 1988: STATO DI PALESTINA (PSE_1988) & COMMONWEALTH DI DOMINICA (DMA_1988) ──
  {
    entity_id: 'PSE_1988',
    match_codes: ['PSE_1988', 'PSE', 'PALESTINE', 'STATE_OF_PALESTINE'],
    common_name: 'Stato di Palestina (Proclamazione di Algeri · 1988+)',
    historical_name: 'State of Palestine — Tricolore Panarabo con Triangolo Rosso (15 Novembre 1988+)',
    valid_from: '1988-11-15',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Palestine.svg',
    wikidata_item_id: 'Q193346',
    license: 'Public Domain',
    historical_rationale: "Proclamazione simbolica dello Stato di Palestina da parte del 19° Consiglio Nazionale Palestinese ad Algeri (15 novembre 1988, Yasser Arafat), riconosciuto da oltre 70 Paesi a fine 1988 mentre Cisgiordania, Gaza e Gerusalemme Est restano sotto occupazione militare israeliana.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ps.html',
  },
  {
    entity_id: 'DMA_1988',
    match_codes: ['DMA', 'DM', 'DOMINICA', 'COMMONWEALTH_OF_DOMINICA', 'DMA_1988'],
    common_name: 'Commonwealth di Dominica (1988–1990)',
    historical_name: 'Commonwealth of Dominica — Aggiornamento Araldico Sisserou & Stelle (3 Novembre 1988 – 2 Novembre 1990)',
    valid_from: '1988-11-03',
    valid_to: '1990-11-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Dominica_(1988–1990).svg',
    wikidata_item_id: 'Q102967',
    license: 'Public Domain',
    historical_rationale: "Revisione araldica del novembre 1988 della bandiera nazionale della Dominica (parrocchetto Sisserou e dieci stelle verdi bordate d'oro sul disco rosso sopra croce giallo-nero-bianca in campo verde, prima della standardizzazione del 1990).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/dm.html',
  },
  // ── 1989: CAMBOGIA (CAM_1989), ROMANIA (ROM_1989) & POLONIA (POL_1989) ──
  {
    entity_id: 'CAM_1989',
    match_codes: ['CAM', 'KHM', 'KH', 'CAMBODIA', 'STATE_OF_CAMBODIA', 'CAM_1989'],
    common_name: 'Stato di Cambogia (1989–1993)',
    historical_name: 'State of Cambodia — Rosso/Blu con Angkor Wat a 5 Torri (30 Aprile 1989 – 24 Settembre 1993)',
    valid_from: '1989-04-30',
    valid_to: '1993-09-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_State_of_Cambodia.svg',
    wikidata_item_id: 'Q628955',
    license: 'Public Domain',
    historical_rationale: "Adottata il 30 aprile 1989 con la riforma costituzionale che trasforma la Repubblica Popolare di Kampuchea nello Stato di Cambogia (Hun Sen): bicolore orizzontale rosso e blu con sagoma dorata di Angkor Wat a cinque torri al centro (proporzioni 2:3); affiancata da UNTAC ONU nel 1992–93 fino alla restaurazione monarchica del settembre 1993.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh-soc.html',
  },
  {
    entity_id: 'ROM_1989',
    match_codes: ['ROM', 'RO', 'ROU', 'ROMANIA', 'ROM_1989'],
    common_name: 'Romania (Post-Rivoluzione Dicembre 1989)',
    historical_name: 'Romania — Tricolore Nazionale Privo dello Stemma Comunista (Decreto 27 Dicembre 1989+)',
    valid_from: '1989-12-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Romania.svg',
    wikidata_item_id: 'Q160260',
    license: 'Public Domain',
    historical_rationale: "A seguito del rovesciamento e dell'esecuzione di Nicolae Ceaușescu (25 dicembre 1989), il Consiglio del Fronte di Salvezza Nazionale (FSN) adotta ufficialmente il 27 dicembre 1989 il tricolore verticale blu-giallo-rosso privo dello stemma della Repubblica Socialista di Romania.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ro.html',
  },
  {
    entity_id: 'POL_1989',
    match_codes: ['POL', 'PL', 'POLAND', 'POLONIA', 'POL_1989', 'RZECZPOSPOLITA_POLSKA'],
    common_name: 'Repubblica di Polonia (1989–Presente)',
    historical_name: 'Rzeczpospolita Polska — Aquila Bianca Coronata Ripristinata (Emendamento 29/31 Dicembre 1989+)',
    valid_from: '1989-12-31',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland_(with_coat_of_arms).svg',
    wikidata_item_id: 'Q212278',
    license: 'Public Domain',
    historical_rationale: "Con l'emendamento costituzionale approvato dal Sejm il 29 dicembre 1989 (in vigore dal 31 dicembre 1989), la Repubblica Popolare di Polonia riprende il nome storico di Repubblica di Polonia (Rzeczpospolita Polska) e ripristina ufficialmente la corona d'oro sull'Aquila Bianca nella bandiera di Stato.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl.html',
  },
  // ── 1990: NAMIBIA, YEMEN, BULGARIA, BENIN, DOMINICA, CROAZIA & REPUBBLICHE URSS ──
  {
    entity_id: 'NAM_1990',
    match_codes: ['NAM', 'NA', 'NAMIBIA', 'REPUBLIC_OF_NAMIBIA', 'NAM_1990'],
    common_name: 'Repubblica di Namibia (1990–Presente)',
    historical_name: 'Republic of Namibia — Bandiera di Indipendenza (21 Marzo 1990+ · Walvis Bay Esclusa fino al 1994)',
    valid_from: '1990-03-21',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Namibia.svg',
    wikidata_item_id: 'Q103003',
    license: 'Public Domain',
    historical_rationale: "Adottata all'indipendenza dal Sudafrica il 21 marzo 1990 (Pres. Sam Nujoma, SWAPO; membro ONU dal 23 aprile 1990). Bande diagonali blu, rossa e verde separate da strisce bianche con sole dorato a dodici raggi nel cantone.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/na.html',
  },
  {
    entity_id: 'YEM_1990',
    match_codes: ['YEM', 'YE', 'YEMEN', 'REPUBLIC_OF_YEMEN', 'YEM_1990'],
    common_name: 'Repubblica dello Yemen (1990–Presente)',
    historical_name: 'Republic of Yemen — Tricolore Panarabo Unificato Senza Stelle né Triangoli (22 Maggio 1990+)',
    valid_from: '1990-05-22',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Yemen.svg',
    wikidata_item_id: 'Q102991',
    license: 'Public Domain',
    historical_rationale: "Con la riunificazione tra Repubblica Araba dello Yemen (YAR) e Repubblica Democratica Popolare dello Yemen (YMD) il 22 maggio 1990, la Repubblica dello Yemen adotta il semplice tricolore orizzontale rosso-bianco-nero privo di stemmi.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye.html',
  },
  {
    entity_id: 'BUL_1990',
    match_codes: ['BUL', 'BG', 'BGR', 'BULGARIA', 'BUL_1990'],
    common_name: 'Repubblica di Bulgaria (1990–Presente)',
    historical_name: 'Republika Bulgaria — Tricolore Bianco-Verde-Rosso Privo dello Stemma NRB (27 Novembre 1990+)',
    valid_from: '1990-11-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bulgaria.svg',
    wikidata_item_id: 'Q101780',
    license: 'Public Domain',
    historical_rationale: "Dopo la trasformazione in Repubblica di Bulgaria (15 novembre 1990), la nuova Costituzione rimuove lo stemma socialista della NRB il 27 novembre 1990 ripristinando il semplice tricolore orizzontale bianco-verde-rosso.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bg.html',
  },
  {
    entity_id: 'BEN_1990',
    match_codes: ['BEN', 'BJ', 'BENIN', 'REPUBLIC_OF_BENIN', 'BEN_1990'],
    common_name: 'Repubblica del Benin (1990–Presente)',
    historical_name: 'République du Bénin — Ripristino del Tricolore Verde-Giallo-Rosso (1° Agosto 1990+)',
    valid_from: '1990-08-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Benin.svg',
    wikidata_item_id: 'Q102935',
    license: 'Public Domain',
    historical_rationale: "Dopo la Conferenza Nazionale del febbraio 1990 e il cambio di nome in Repubblica del Benin (1° marzo 1990), il 1° agosto 1990 viene ufficialmente ripristinato il tricolore panafricano 1959–1975 in sostituzione della bandiera verde con stella rossa del 1975.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bj.html',
  },
  {
    entity_id: 'DMA_1990',
    match_codes: ['DMA', 'DM', 'DOMINICA', 'COMMONWEALTH_OF_DOMINICA', 'DMA_1990'],
    common_name: 'Commonwealth di Dominica (1990–Presente)',
    historical_name: 'Commonwealth of Dominica — Standardizzazione Araldica Emblema Sisserou & Stelle (3 Novembre 1990+)',
    valid_from: '1990-11-03',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Dominica.svg',
    wikidata_item_id: 'Q102967',
    license: 'Public Domain',
    historical_rationale: "Aggiornamento araldico del 3 novembre 1990 della bandiera nazionale della Dominica (stemma centrale con pappagallo Sisserou e dieci stelle verdi bordate d'oro standardizzate rispetto alla versione 1988–1990).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/dm.html',
  },
  {
    entity_id: 'CRO_1990',
    match_codes: ['CRO_1990', 'HR_1990', 'HRV_REP'],
    common_name: 'Repubblica di Croazia (1990+)',
    historical_name: 'Republika Hrvatska — Tricolore con Šahovnica e Corona Storica a 5 Stemmi (21 Dicembre 1990+)',
    valid_from: '1990-12-21',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Croatia.svg',
    wikidata_item_id: 'Q133011',
    license: 'Public Domain',
    historical_rationale: "Adottata ufficialmente il 21 dicembre 1990 (alla vigilia della Costituzione di Natale del 22 dicembre) mentre la Croazia fa ancora parte giuridicamente della RSFJ (nessuna dichiarazione di indipendenza prima del 25 giugno 1991).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr.html',
  },
  {
    entity_id: 'EST_1990',
    match_codes: ['EST_1990', 'EST'],
    common_name: 'Repubblica di Estonia (1990+)',
    historical_name: 'Eesti Vabariik — Ripristino del Tricolore Blu-Nero-Bianco (8 Maggio 1990+)',
    valid_from: '1990-05-08',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Estonia.svg',
    wikidata_item_id: 'Q130442',
    license: 'Public Domain',
    historical_rationale: "L'8 maggio 1990 il Soviet Supremo estone ripristina il nome Repubblica di Estonia e il tricolore nazionale blu-nero-bianco al posto della bandiera della RSS Estone del 1953 (sovranità ancora contesa dentro l'URSS fino all'agosto 1991).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ee.html',
  },
  {
    entity_id: 'LVA_1990',
    match_codes: ['LVA_1990', 'LAT'],
    common_name: 'Repubblica di Lettonia (1990+)',
    historical_name: 'Latvijas Republika — Ripristino della Bandiera Rosso Carmesino-Bianco-Rosso (27 Febbraio 1990+)',
    valid_from: '1990-02-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Latvia.svg',
    wikidata_item_id: 'Q130456',
    license: 'Public Domain',
    historical_rationale: "Il 27 febbraio 1990 la Lettonia ripristina ufficialmente la bandiera storica rosso carmesino-bianco-rosso (1:2) in sostituzione della bandiera sovietica della RSS Lettone del 1953 (dentro l'URSS fino all'agosto 1991).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lv.html',
  },
  {
    entity_id: 'MDA_1990',
    match_codes: ['MDA_1990', 'MDA'],
    common_name: 'Repubblica di Moldavia (1990+)',
    historical_name: 'RSS Moldova — Tricolore Blu-Giallo-Rosso con Stemma Nazionale (27 Aprile / 3 Novembre 1990+)',
    valid_from: '1990-04-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Moldova.svg',
    wikidata_item_id: 'Q163010',
    license: 'Public Domain',
    historical_rationale: "Il 27 aprile 1990 la RSS Moldava adotta il tricolore blu-giallo-rosso, completato dal nuovo stemma nazionale il 3 novembre 1990, mentre Gagauzia (19 ago) e Transnistria (2 set) si proclamano repubbliche separate non riconosciute.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/md.html',
  },
  {
    entity_id: 'ARM_1990',
    match_codes: ['ARM_1990', 'ARM'],
    common_name: 'Repubblica di Armenia (1990+)',
    historical_name: 'Repubblica di Armenia — Ripristino del Tricolore Rosso-Blu-Arancione (24 Agosto 1990+)',
    valid_from: '1990-08-24',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Armenia.svg',
    wikidata_item_id: 'Q130445',
    license: 'Public Domain',
    historical_rationale: "A seguito della Dichiarazione di Sovranità del 23 agosto 1990, il 24 agosto 1990 la Repubblica di Armenia ripristina ufficialmente il tricolore rosso-blu-arancione al posto della bandiera della RSS Armena del 1952 (ancora nell'URSS fino al 1991).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/am.html',
  },
  {
    entity_id: 'GEO_1990',
    match_codes: ['GEO_1990', 'GEO'],
    common_name: 'Repubblica di Georgia (1990–2004)',
    historical_name: 'Repubblica di Georgia — Bandiera Amaranto con Cantone Nero-Bianco (14 Novembre 1990 – 2004)',
    valid_from: '1990-11-14',
    valid_to: '2004-01-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Georgia_(1990–2004).svg',
    wikidata_item_id: 'Q165625',
    license: 'Public Domain',
    historical_rationale: "Il 14 novembre 1990 il Soviet Supremo georgiano guidato da Zviad Gamsakhurdia ripristina la bandiera amaranto con cantone nero-bianco della Prima Repubblica (1918–1921), ancora parte formale dell'URSS fino all'aprile/dicembre 1991.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ge_1990.html',
  },
  // --- 1991 FLAG RESOLVER ENTRIES (Step 68: DIC 1991 — Dissoluzione URSS, Jugoslavia, Iraq, Etiopia, Somaliland) ---
  {
    entity_id: 'IRQ_1991',
    match_codes: ['IRQ_1991', 'IRQ'],
    common_name: "Repubblica d'Iraq (1991–2004)",
    historical_name: "Repubblica d'Iraq — Tricolore con Takbir Allahu Akbar (14 Gennaio 1991 – 2004)",
    valid_from: '1991-01-14',
    valid_to: '2004-06-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iraq_(1991–2004).svg',
    wikidata_item_id: 'Q160602',
    license: 'Public Domain',
    historical_rationale: "Adottata da Saddam Hussein il 14 gennaio 1991 alla vigilia dell'Operazione Desert Storm aggiungendo la scritta calligrafica Allahu Akbar tra le tre stelle verdi del tricolore del 1963.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/iq_1991.html',
  },
  {
    entity_id: 'RUS_1991',
    match_codes: ['RUS_1991', 'RUS_FED'],
    common_name: 'Federazione Russa (1991–1993)',
    historical_name: 'RSFS Russa / Federazione Russa — Tricolore Bianco-Azzurro-Scarlatto 1:2 (22 Agosto 1991 – 11 Dicembre 1993)',
    valid_from: '1991-08-22',
    valid_to: '1993-12-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russia_(1991–1993).svg',
    wikidata_item_id: 'Q160623',
    license: 'Public Domain',
    historical_rationale: "Ripristinato dopo il fallito golpe d'agosto il 22 agosto 1991 nelle proporzioni 1:2 con banda centrale azzurra chiara e banda inferiore scarlatta (sostituito l'11 dicembre 1993 dalla versione 2:3 blu scuro).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru_1991.html',
  },
  {
    entity_id: 'BLR_1991',
    match_codes: ['BLR_1991', 'BLR'],
    common_name: 'Repubblica di Bielorussia (1991–1995)',
    historical_name: 'Repubblica di Bielorussia — Bandiera Bianco-Rosso-Bianco (19 Settembre 1991 – 6 Giugno 1995)',
    valid_from: '1991-09-19',
    valid_to: '1995-06-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Belarus_(1918,_1991–1995).svg',
    wikidata_item_id: 'Q160643',
    license: 'Public Domain',
    historical_rationale: "Adottata dal Soviet Supremo bielorusso il 19 settembre 1991 contestualmente alla ridenominazione in Repubblica di Bielorussia.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/by_1991.html',
  },
  {
    entity_id: 'UKR_1991',
    match_codes: ['UKR_1991', 'UKR'],
    common_name: 'Ucraina (1991+)',
    historical_name: 'Ucraina — Bicolore Blu-Giallo (24 Agosto / 1° Dicembre 1991+)',
    valid_from: '1991-08-24',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ukraine.svg',
    wikidata_item_id: 'Q127974',
    license: 'Public Domain',
    historical_rationale: "Issata sul parlamento di Kiev il 24 agosto 1991 e consolidata dal referendum d'indipendenza del 1° dicembre 1991 (~90% favorevoli).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ua.html',
  },
  {
    entity_id: 'SVN_1991',
    match_codes: ['SVN_1991', 'SVN_REP'],
    common_name: 'Repubblica di Slovenia (1991+)',
    historical_name: 'Republika Slovenija — Tricolore con Stemma del Triglav (24/25 Giugno 1991+)',
    valid_from: '1991-06-24',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Slovenia.svg',
    wikidata_item_id: 'Q131251',
    license: 'Public Domain',
    historical_rationale: "Adottata il 24 giugno 1991 e issata ufficialmente il 25 giugno con la dichiarazione d'indipendenza della Slovenia dalla RSFJ.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/si.html',
  },
  {
    entity_id: 'AZE_1991',
    match_codes: ['AZE_1991', 'AZE'],
    common_name: "Repubblica dell'Azerbaigian (1991+)",
    historical_name: "Repubblica dell'Azerbaigian — Tricolore Azzurro-Rosso-Verde (5 Febbraio 1991+)",
    valid_from: '1991-02-05',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Azerbaijan.svg',
    wikidata_item_id: 'Q83287',
    license: 'Public Domain',
    historical_rationale: "Ripristinata il 5 febbraio 1991 sul modello della Repubblica Democratica di Azerbaigian (1918–1920) e mantenuta con l'indipendenza del 18 ottobre 1991.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/az.html',
  },
  {
    entity_id: 'UZB_1991',
    match_codes: ['UZB_1991', 'UZB'],
    common_name: "Repubblica dell'Uzbekistan (1991+)",
    historical_name: "Repubblica dell'Uzbekistan — Mezzaluna e 12 Stelle (18 Novembre 1991+)",
    valid_from: '1991-11-18',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Uzbekistan.svg',
    wikidata_item_id: 'Q48707',
    license: 'Public Domain',
    historical_rationale: "Adottata ufficialmente il 18 novembre 1991 dopo la dichiarazione d'indipendenza del 31 agosto / 1° settembre 1991.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/uz.html',
  },
  {
    entity_id: 'ETH_1991',
    match_codes: ['ETH_1991', 'ETH'],
    common_name: "Governo di Transizione dell'Etiopia (1991–1996)",
    historical_name: "Etiopia (EPRDF) — Tricolore Semplice Senza Stemma (28 Maggio 1991 – 6 Febbraio 1996)",
    valid_from: '1991-05-28',
    valid_to: '1996-02-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ethiopia_(1991–1996).svg',
    wikidata_item_id: 'Q160638',
    license: 'Public Domain',
    historical_rationale: "Con la caduta di Mengistu e l'ingresso dell'EPRDF ad Addis Abeba (28 maggio 1991) viene abolito lo stemma della PDRE tornando al tricolore verde-giallo-rosso semplice.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/et_1991.html',
  },
  {
    entity_id: 'TJK_1991',
    match_codes: ['TJK_1991', 'TJK'],
    common_name: 'Repubblica del Tagikistan (1991–1992)',
    historical_name: 'Repubblica del Tagikistan — Bandiera di Transizione Senza Falce e Martello (9 Settembre 1991 – 24 Novembre 1992)',
    valid_from: '1991-09-09',
    valid_to: '1992-11-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tajikistan_(1991–1992).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: "Versione transitoria adottata il 9 settembre 1991 rimuovendo falce e martello e mantenendo solo la stella d'oro sopra la doppia banda bianco-verde fino al novembre 1992.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tj_1991.html',
  },
  {
    entity_id: 'SML_1991',
    match_codes: ['SML_1991', 'SML'],
    common_name: 'Repubblica del Somaliland (1991–1996)',
    historical_name: 'Repubblica del Somaliland — Bandiera Bianca con Cerchio Verde e Shahada (18 Maggio 1991 – 14 Ottobre 1996)',
    valid_from: '1991-05-18',
    valid_to: '1996-10-13',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Somaliland_until_1996.svg',
    wikidata_item_id: 'Q185271',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera adottata dalla Repubblica del Somaliland (non riconosciuta internazionalmente) alla conferenza di Burco il 18 maggio 1991; il tricolore verde-bianco-rosso risale solo al 1996.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/so-somal.html',
  },
  {
    entity_id: 'RSK_1991',
    match_codes: ['RSK_1991', 'RSK'],
    common_name: 'Repubblica Serba di Krajina (1991)',
    historical_name: 'Republika Srpska Krajina — Bandiera Statale con Stemma (19 Dicembre 1991)',
    valid_from: '1991-12-19',
    valid_to: '1995-08-07',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'State_Flag_of_Serbian_Krajina_(1991).svg',
    wikidata_item_id: 'Q215763',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'autoproclamata Repubblica Serba di Krajina (19 dicembre 1991, Milan Babić) nei territori croati occupati con il sostegno della JNA.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr_kraj.html',
  },
  {
    entity_id: 'ICH_1991',
    match_codes: ['ICH_1991', 'ICH'],
    common_name: "Repubblica Cecena d'Ichkeria (1991–2000)",
    historical_name: "Repubblica Cecena d'Ichkeria — Bandiera Nazionale Verde con Strisce Bianco-Rosso (Novembre 1991)",
    valid_from: '1991-11-01',
    valid_to: '2000-06-01',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Chechen_Republic_of_Ichkeria.svg',
    wikidata_item_id: 'Q237502',
    license: 'Public Domain',
    historical_rationale: "Adottata sotto la presidenza di Džochar Dudaev con la dichiarazione unilaterale di sovranità e indipendenza cecena del 1°–2 novembre 1991 (non riconosciuta).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru-ce_i.html',
  },
  {
    entity_id: 'PMR_1991',
    match_codes: ['PMR_1991', 'PMR'],
    common_name: 'Repubblica Moldava di Pridnestrovie (Transnistria · 1991)',
    historical_name: 'Transnistria (PMR) — Insegna RSSM 1952 Mantenuta in Secessione (Novembre/Dicembre 1991)',
    valid_from: '1991-11-05',
    valid_to: '2000-07-25',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Moldavian_Soviet_Socialist_Republic.svg',
    wikidata_item_id: 'Q160651',
    license: 'Public Domain',
    historical_rationale: "Proclamata dal leader Igor Smirnov (5 novembre / referendum 1° dicembre 1991) riutilizzando la bandiera sovietica della RSS Moldava del 1952 in opposizione al tricolore di Chișinău.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/md-dn.html',
  },
  {
    entity_id: 'COG_1991',
    match_codes: ['COG_1991', 'COG', 'CG', 'CONGO_BRAZZAVILLE'],
    common_name: 'Repubblica del Congo (1991+)',
    historical_name: 'République du Congo — Ripristino Tricolore Diagonale Verde-Giallo-Rosso (10 Giugno 1991+)',
    valid_from: '1991-06-10',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_the_Congo.svg',
    wikidata_item_id: 'Q971',
    license: 'Public Domain',
    historical_rationale: "Il 10 giugno 1991, con la fine della Repubblica Popolare del Congo, viene ufficialmente ripristinato il tricolore diagonale panafricano verde-giallo-rosso del 1958–1970.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cg.html',
  },
  // === 1992 FLAGS (17 VERBATIM WIKIMEDIA COMMONS SVGs) ===
  {
    entity_id: 'MNG_1992',
    match_codes: ['MNG_1992', 'MON', 'MNG', 'MONGOLIA'],
    common_name: 'Mongolia (1992–2011)',
    historical_name: 'Mongolia — Bandiera con Soyombo Senza Stella Comunista (12 Febbraio 1992 – 2011)',
    valid_from: '1992-02-12',
    valid_to: '2011-07-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mongolia_(1992–2011).svg',
    wikidata_item_id: 'Q102991',
    license: 'Public Domain',
    historical_rationale: 'Con la Costituzione democratica del 12 febbraio 1992 cade il termine "Popolare" e viene rimossa la stella socialista sopra il Soyombo.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn.html',
  },
  {
    entity_id: 'TKM_1992',
    match_codes: ['TKM_1992', 'TKM', 'TURKMENISTAN'],
    common_name: 'Turkmenistan (1992–1997)',
    historical_name: "Turkmenistan — Bandiera Verde 1992–1997 Senza Rami d'Ulivo (19 Febbraio 1992 – 1997)",
    valid_from: '1992-02-19',
    valid_to: '1997-01-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Turkmenistan_(1992–1997).svg',
    wikidata_item_id: 'Q102998',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera nazionale post-sovietica del Turkmenistan (19 feb 1992), ancora priva dei rami d'ulivo della neutralità aggiunti nel 1997.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tm.html',
  },
  {
    entity_id: 'KGZ_1992',
    match_codes: ['KGZ_1992', 'KGZ', 'KYRGYZSTAN'],
    common_name: 'Repubblica del Kirghizistan (1992–2023)',
    historical_name: 'Kirghizistan — Bandiera Rossa con Sole a 40 Raggi Ondulati e Tunduk (3 Marzo 1992 – 2023)',
    valid_from: '1992-03-03',
    valid_to: '2023-12-26',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kyrgyzstan_(1992–2023).svg',
    wikidata_item_id: 'Q165558',
    license: 'Public Domain',
    historical_rationale: 'Adottata dal Consiglio Supremo del Kirghizistan il 3 marzo 1992 in sostituzione della bandiera sovietica KGZ_SSR_1952.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kg.html',
  },
  {
    entity_id: 'ALB_1992',
    match_codes: ['ALB_1992', 'ALB', 'ALBANIA'],
    common_name: "Repubblica d'Albania (1992–2002)",
    historical_name: "Repubblica d'Albania — Aquila Bicipite Senza Stella Rossa (7 Aprile 1992 – 2002)",
    valid_from: '1992-04-07',
    valid_to: '2002-07-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1992–2002).svg',
    wikidata_item_id: 'Q48409',
    license: 'Public Domain',
    historical_rationale: "Il 7 aprile 1992, con la fine del regime monopartitico, la stella gialla bordata viene definitivamente rimossa sopra l'aquila di Skanderbeg.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al.html',
  },
  {
    entity_id: 'FRY_1992',
    match_codes: ['FRY_1992', 'FRY'],
    common_name: 'Repubblica Federale di Jugoslavia (1992–2006)',
    historical_name: 'Repubblica Federale di Jugoslavia (Serbia e Montenegro) — Tricolore Blu-Bianco-Rosso 1:2 Senza Stella (27 Aprile 1992+)',
    valid_from: '1992-04-27',
    valid_to: '2006-06-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Serbia_and_Montenegro_(1992–2006).svg',
    wikidata_item_id: 'Q185602',
    license: 'Public Domain',
    historical_rationale: 'Adottata con la Costituzione della RFJ il 27 aprile 1992 eliminando la stella rossa della defunta RSFJ.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/yu-1992.html',
  },
  {
    entity_id: 'BIH_1992',
    match_codes: ['BIH_1992', 'BIH'],
    common_name: 'Repubblica di Bosnia ed Erzegovina (1992–1998)',
    historical_name: "Repubblica di Bosnia ed Erzegovina — Bandiera Bianca con Scudo dei 6 Gigli d'Oro (4 Maggio 1992 – 3 Febbraio 1998)",
    valid_from: '1992-05-04',
    valid_to: '1998-02-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bosnia_and_Herzegovina_(1992–1998).svg',
    wikidata_item_id: 'Q215368',
    license: 'Public Domain',
    historical_rationale: 'Bandiera sovrana della Repubblica di Bosnia ed Erzegovina con lo stemma della dinastia medievale dei Kotromanić, issata anche alle Nazioni Unite il 22 maggio 1992 e sostituita il 4 febbraio 1998.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba-1992.html',
  },
  {
    entity_id: 'BIH_1998',
    match_codes: ['BIH_1998', 'BIH'],
    common_name: 'Bosnia ed Erzegovina (dal 4 Feb 1998)',
    historical_name: 'Bosnia ed Erzegovina — Bandiera Westendorp Blu/Triangolo Giallo/Stelle Bianche 1:2 (4 Febbraio 1998+)',
    valid_from: '1998-02-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bosnia_and_Herzegovina.svg',
    wikidata_item_id: 'Q160257',
    license: 'Public Domain',
    historical_rationale: 'Imposta dall’Alto Rappresentante Carlos Westendorp il 4 febbraio 1998 in sostituzione della bandiera coi gigli: campo blu (inizialmente azzurro-blu medio ispirato all’ONU, poi standardizzato sul blu europeo #002395), triangolo rettangolo giallo #FECB00 e diagonale di 7 stelle bianche intere e 2 mezze stelle.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba.html',
  },
  {
    entity_id: 'KAZ_1992',
    match_codes: ['KAZ_1992', 'KAZ', 'KAZAKHSTAN'],
    common_name: 'Repubblica del Kazakistan (1992+)',
    historical_name: 'Repubblica del Kazakistan — Bandiera Celeste con Aquila delle Steppe e Sole (4 Giugno 1992+)',
    valid_from: '1992-06-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kazakhstan.svg',
    wikidata_item_id: 'Q165553',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 4 giugno 1992 in sostituzione della bandiera sovietica transitoria KAZ_SSR_1953.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kz.html',
  },
  {
    entity_id: 'MKD_1992',
    match_codes: ['MKD_1992', 'MKD'],
    common_name: 'Repubblica di Macedonia (1992–1995)',
    historical_name: 'Repubblica di Macedonia — Sole di Verghina a 16 Raggi su Campo Rosso (11 Agosto 1992 – 4 Ottobre 1995)',
    valid_from: '1992-08-11',
    valid_to: '1995-10-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Macedonia_(1992–1995).svg',
    wikidata_item_id: 'Q165490',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera della Macedonia indipendente senza stella comunista, recante il Sole di Verghina a 16 raggi (all'origine della disputa con la Grecia fino al 1995).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mk-1992.html',
  },
  {
    entity_id: 'CPV_1992',
    match_codes: ['CPV_1992', 'CPV'],
    common_name: 'Repubblica di Capo Verde (1992+)',
    historical_name: 'Repubblica di Capo Verde — Bandiera Blu con Strisce Bianco-Rosso-Bianco e 10 Stelle (22 Settembre 1992+)',
    valid_from: '1992-09-22',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cape_Verde_(3-2).svg',
    wikidata_item_id: 'Q102967',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 22 settembre 1992 abbandonando i colori panafricani comuni con la Guinea-Bissau (CPV_1975).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cv.html',
  },
  {
    entity_id: 'TJK_1992',
    match_codes: ['TJK_1992', 'TJK'],
    common_name: 'Repubblica del Tagikistan (1992+)',
    historical_name: 'Repubblica del Tagikistan — Tricolore Rosso-Bianco-Verde con Corona e 7 Stelle (24 Novembre 1992+)',
    valid_from: '1992-11-24',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tajikistan.svg',
    wikidata_item_id: 'Q165564',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 24 novembre 1992 durante la sessione di Khujand sostituendo la bandiera transitoria TJK_1991.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/tj.html',
  },
  {
    entity_id: 'AFG_1992',
    match_codes: ['AFG_1992', 'AFG'],
    common_name: "Stato Islamico dell'Afghanistan (1992–2001)",
    historical_name: "Stato Islamico dell'Afghanistan — Bandiera Verde-Bianco-Nero con Stemma d'Oro (2 Dicembre 1992 – 2001)",
    valid_from: '1992-12-02',
    valid_to: '2001-11-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1992–2001).svg',
    wikidata_item_id: 'Q41905',
    license: 'Public Domain',
    historical_rationale: 'Adottata dal governo di Burhanuddin Rabbani dopo la caduta di Najibullah (apr 1992) e formalizzata il 2 dicembre 1992.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1992.html',
  },
  {
    entity_id: 'COM_1992',
    match_codes: ['COM_1992', 'COM'],
    common_name: 'Repubblica Federale Islamica delle Comore (1992–1996)',
    historical_name: 'Comore — Bandiera Verde con Mezzaluna e 4 Stelle (Variante 7 Giugno 1992 – 1996)',
    valid_from: '1992-06-07',
    valid_to: '1996-10-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Comoros_(1992–1996).svg',
    wikidata_item_id: 'Q102974',
    license: 'Public Domain',
    historical_rationale: 'Revisione costituzionale del 7 giugno 1992 che modifica orientamento della mezzaluna e delle 4 stelle.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/km-1992.html',
  },
  {
    entity_id: 'SRPSKA_1992',
    match_codes: ['SRPSKA_1992', 'SRPSKA'],
    common_name: 'Republika Srpska (1992+)',
    historical_name: 'Republika Srpska — Tricolore Serbo Rosso-Blu-Bianco 1:2 (12 Maggio 1992+)',
    valid_from: '1992-05-12',
    valid_to: '9999-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republika_Srpska.svg',
    wikidata_item_id: 'Q193769',
    license: 'Public Domain',
    historical_rationale: "Adottata dall'Assemblea del Popolo Serbo di Bosnia ed Erzegovina il 12 maggio 1992 (entità secessionista guidata da Radovan Karadžić).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba-rs.html',
  },
  {
    entity_id: 'HERCEG_BOSNA_1992',
    match_codes: ['HERCEG_BOSNA_1992', 'HERCEG_BOSNA'],
    common_name: 'Comunità / Rep. Croata di Herceg-Bosna (1991–1996)',
    historical_name: 'Herceg-Bosna (HVO) — Bandiera Croata con Šahovnica Modificata (1991–1996)',
    valid_from: '1991-11-18',
    valid_to: '1996-08-14',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Croatian_Republic_of_Herzeg-Bosnia.svg',
    wikidata_item_id: 'Q622854',
    license: 'Public Domain',
    historical_rationale: 'Insegna della Comunità/Repubblica Croata di Herceg-Bosna e del Consiglio di Difesa Croato (HVO); dopo l’Accordo di Washington (18 mar 1994) continua ad essere usata dalle strutture HVO/cantonali entro la FBiH (co-bandiera BIH) fino allo scioglimento formale post-Dayton (ago 1996).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba-hb.html',
  },
  {
    entity_id: 'NKR_1992',
    match_codes: ['NKR_1992', 'NKR'],
    common_name: 'Repubblica del Nagorno-Karabakh (1992+)',
    historical_name: 'Nagorno-Karabakh (Artsakh) — Tricolore Armeno con Scaglione Bianco (2 Giugno 1992+)',
    valid_from: '1992-06-02',
    valid_to: '2024-01-01',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Artsakh.svg',
    wikidata_item_id: 'Q193764',
    license: 'Public Domain',
    historical_rationale: 'Adottata dal Consiglio Supremo del Nagorno-Karabakh il 2 giugno 1992 dopo la presa di Shusha e del Corridoio di Lachin.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/az-nkr.html',
  },
  {
    entity_id: 'ABK_1992',
    match_codes: ['ABK_1992', 'ABK'],
    common_name: 'Repubblica di Abcasia (1992+)',
    historical_name: 'Abcasia — 7 Strisce Verde-Bianco e Cantone Rosso con Mano Bianca e 7 Stelle (23 Luglio 1992+)',
    valid_from: '1992-07-23',
    valid_to: '9999-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_Abkhazia.svg',
    wikidata_item_id: 'Q185966',
    license: 'Public Domain',
    historical_rationale: "Adottata il 23 luglio 1992 con il ripristino della Costituzione del 1925 alla vigilia della guerra d'Abcasia (fronte sul Gumista al 31 dic 1992).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ge-abkh.html',
  },
  // ── 1993: CZE, SVK, ERI, CAM, RUS (2:3), APZB ──
  {
    entity_id: 'CZE_1993',
    match_codes: ['CZE_1993', 'CZE'],
    common_name: 'Repubblica Ceca (1993+)',
    historical_name: 'Repubblica Ceca — Bicolore Bianco-Rosso con Triangolo Blu 2:3 (1° Gennaio 1993+)',
    valid_from: '1993-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Czech_Republic.svg',
    wikidata_item_id: 'Q127893',
    license: 'Public Domain',
    historical_rationale: 'Adottata dal 1° gennaio 1993 alla dissoluzione della Cecoslovacchia (Divorzio di Velluto), conservando lo storico disegno 2:3.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cz.html',
  },
  {
    entity_id: 'SVK_1993',
    match_codes: ['SVK_1993', 'SVK_REP'],
    common_name: 'Repubblica Slovacca (1993+)',
    historical_name: 'Repubblica Slovacca — Tricolore Bianco-Blu-Rosso con Stemma Nazionale 2:3 (1° Gennaio 1993+)',
    valid_from: '1993-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Slovakia.svg',
    wikidata_item_id: 'Q163007',
    license: 'Public Domain',
    historical_rationale: 'In vigore dal 1° gennaio 1993 con l’indipendenza della Repubblica Slovacca (scudo rosso, trimonte blu, doppia croce bianca bordata di bianco).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/sk.html',
  },
  {
    entity_id: 'ERI_1993',
    match_codes: ['ERI_1993', 'ERI'],
    common_name: 'Stato di Eritrea (1993–1995)',
    historical_name: 'Stato di Eritrea — Versione 2:3 con Ghirlanda d’Ulivo a 30 Foglie (24 Maggio 1993 – 4 Dicembre 1995)',
    valid_from: '1993-05-24',
    valid_to: '1995-12-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Eritrea_(1993–1995).svg',
    wikidata_item_id: 'Q172606',
    license: 'Public Domain',
    historical_rationale: 'Adottata con l’indipendenza formale il 24 maggio 1993 nelle proporzioni iniziali 2:3 (standardizzate a 1:2 solo il 5 dicembre 1995).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/er.html',
  },
  {
    entity_id: 'CAM_1993',
    match_codes: ['CAM_1993', 'CAM', 'KHM', 'KH', 'CAMBODIA'],
    common_name: 'Regno di Cambogia (1993+)',
    historical_name: 'Regno di Cambogia — Blu-Rosso-Blu 1:2:1 con Angkor Wat Bianco (24 Settembre 1993+)',
    valid_from: '1993-09-24',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cambodia.svg',
    wikidata_item_id: 'Q159746',
    license: 'Public Domain',
    historical_rationale: 'Ripristinata il 24 settembre 1993 con la promulgazione della Costituzione monarchica (Re Norodom Sihanouk), sostituendo CAM_1989.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kh.html',
  },
  {
    entity_id: 'RUS_1993',
    match_codes: ['RUS_1993', 'RUS_FED'],
    common_name: 'Federazione Russa (1993+)',
    historical_name: 'Federazione Russa — Tricolore Bianco-Blu (#0039A6)-Rosso 2:3 (Decreto n. 2126 · 11 Dicembre 1993+)',
    valid_from: '1993-12-11',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russia.svg',
    wikidata_item_id: 'Q16611',
    license: 'Public Domain',
    historical_rationale: 'Decreto Presidenziale n. 2126 dell’11 dicembre 1993: sostituisce l’azzurro chiaro 1:2 del 1991 con il blu scuro/medio (#0039A6) e proporzioni 2:3.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru.html',
  },
  {
    entity_id: 'APZB_1993',
    match_codes: ['APZB_1993', 'APZB', 'APWB'],
    common_name: 'Bosnia Occidentale / APZB (1993–1995)',
    historical_name: 'Provincia Autonoma della Bosnia Occidentale (APZB · Velika Kladuša · 27 Settembre 1993)',
    valid_from: '1993-09-27',
    valid_to: '1995-08-07',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Autonomous_Province_of_Western_Bosnia.svg',
    wikidata_item_id: 'Q258101',
    license: 'Public Domain',
    historical_rationale: 'Bandiera dell’entità secessionista proclamata da Fikret Abdić a Velika Kladuša il 27 settembre 1993 nel nord della sacca di Bihać.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ba-wb.html',
  },
  {
    entity_id: 'BRA_1992',
    match_codes: ['BRA', 'BR', 'BRAZIL', 'BRASILE', 'BRA_1992'],
    common_name: 'Repubblica Federativa del Brasile (27 Stelle · 1992+)',
    historical_name: 'República Federativa do Brasil — 27 Stelle (Legge nº 8.421 · 11 Maggio 1992+)',
    valid_from: '1992-05-11',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Brazil.svg',
    wikidata_item_id: 'Q155',
    license: 'Public Domain',
    historical_rationale: 'Legge Federale nº 8.421 dell’11 maggio 1992: aggiorna la sfera celeste da 23 a 27 stelle (26 Stati incl. Tocantins e Distretto Federale).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/br.html',
  },
  {
    entity_id: 'PRK_1992',
    match_codes: ['PRK', 'KP', 'DPRK', 'RPDC', 'NORTH_KOREA', 'COREA_DEL_NORD', 'PRK_1992'],
    common_name: 'Corea del Nord — RPDC (1992–2026)',
    historical_name: 'Chosŏn Minjujuŭi Inmin Konghwaguk — Legge Bandiera 22 Ottobre 1992 (1:2)',
    valid_from: '1992-10-22',
    valid_to: '2026-01-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_North_Korea_(1992–2026).svg',
    wikidata_item_id: 'Q423',
    license: 'Public Domain',
    historical_rationale: 'Legge sulla Bandiera Nazionale del 22 ottobre 1992: standardizza proporzioni 1:2, cerchio bianco e stella rossa a cinque punte (sostituisce PRK_1948).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kp.html',
  },
  {
    entity_id: 'PAR_1990',
    match_codes: ['PAR', 'PY', 'PRY', 'PARAGUAY', 'PAR_1990'],
    common_name: 'Repubblica del Paraguay (1990–2013)',
    historical_name: 'República del Paraguay — Stemma Semplificato (1990–14 Luglio 2013)',
    valid_from: '1990-01-01',
    valid_to: '2013-07-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Paraguay_(1990–2013).svg',
    wikidata_item_id: 'Q733',
    license: 'Public Domain',
    historical_rationale: 'Variante semplificata dello stemma nazionale adottata de facto nel 1990 dopo la fine della dittatura di Stroessner e usata fino al Decreto 11400 del 15 luglio 2013.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/py.html',
  },
  {
    entity_id: 'AND_1993',
    match_codes: ['AND_1993'],
    common_name: 'Principato di Andorra (1993+)',
    historical_name: 'Principat d’Andorra — Costituzione del 1993 / Membro ONU (28 Luglio 1993+)',
    valid_from: '1993-05-04',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Andorra.svg',
    wikidata_item_id: 'Q228',
    license: 'Public Domain',
    historical_rationale: 'Bandiera ufficiale costituzionale di Andorra (proporzioni 7:10) dopo la Costituzione del 1993 e l’ammissione all’ONU del 28 luglio 1993.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ad.html',
  },
  {
    entity_id: 'SAF_1994',
    match_codes: ['SAF_1994', 'SAF', 'ZA', 'ZAF', 'SOUTH_AFRICA', 'SUDAFRICA'],
    common_name: 'Repubblica del Sudafrica (1994+)',
    historical_name: 'Republic of South Africa — Bandiera Post-Apartheid 2:3 (27 Aprile 1994+)',
    valid_from: '1994-04-27',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Africa.svg',
    wikidata_item_id: 'Q258',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 27 aprile 1994 con la Costituzione ad interim (fine apartheid e abolizione dei 4 bantustan TBVC): pall verde bordato di bianco e oro con triangolo nero, rosso in alto e blu in basso (2:3).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/za.html',
  },
  {
    entity_id: 'PLW_1994',
    match_codes: ['PLW_1994', 'PLW', 'PALAU', 'PW'],
    common_name: 'Repubblica di Palau (1994+)',
    historical_name: 'Beluu er a Belau — Bandiera Sovrana 5:8 (Indipendenza 1° Ottobre 1994+)',
    valid_from: '1994-10-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Palau.svg',
    wikidata_item_id: 'Q695',
    license: 'Public Domain',
    historical_rationale: 'Elevata a bandiera nazionale sovrana il 1° ottobre 1994 con l’entrata in vigore del COFA e la fine dell’ultimo mandato fiduciario ONU (TTPI); capitale Koror (non Ngerulmud fino al 2006).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/pw.html',
  },
  {
    entity_id: 'AFG_TALIBAN_1994',
    match_codes: ['AFG_TALIBAN_1994', 'AFG_TALIBAN', 'TALIBAN'],
    common_name: 'Movimento dei Talebani (1994–1997)',
    historical_name: 'Talebani — Bandiera Bianca Pura 2:3 (Autunno 1994 – 26 Ottobre 1997)',
    valid_from: '1994-10-01',
    valid_to: '1997-10-26',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Taliban_(original).svg',
    wikidata_item_id: 'Q424',
    license: 'Public Domain',
    historical_rationale: 'Bandiera bianca semplice utilizzata dal movimento dei Talebani dalla conquista di Kandahar (novembre 1994) fino all’aggiunta della Shahada nera il 27 ottobre 1997.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/af_talib.html',
  },
  {
    entity_id: 'BLR_1995',
    match_codes: ['BLR_1995', 'BLR'],
    common_name: 'Repubblica di Bielorussia (1995–2012)',
    historical_name: 'Repubblica di Bielorussia — Rosso-Verde con Ornamento Rosso su Bianco 1:2 (7 Giugno 1995 – 2012)',
    valid_from: '1995-06-07',
    valid_to: '2012-05-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Belarus_(1995–2012).svg',
    wikidata_item_id: 'Q160643',
    license: 'Public Domain',
    historical_rationale: 'Adottata a seguito del referendum promosso dal Presidente Aljaksandr Lukašėnka il 14 maggio 1995 (in vigore dal 7 giugno 1995): bande orizzontali rosso (2/3) e verde (1/3) con ornamento tradizionale rosso su fondo bianco all’asta (prima della revisione grafica del 2012).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/by.html',
  },
  {
    entity_id: 'MKD_1995',
    match_codes: ['MKD_1995', 'MKD'],
    common_name: 'Repubblica di Macedonia / FYROM (1995+)',
    historical_name: 'Repubblica di Macedonia — Sole Dorato a 8 Raggi su Campo Rosso 1:2 (5 Ottobre 1995+)',
    valid_from: '1995-10-05',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_North_Macedonia.svg',
    wikidata_item_id: 'Q165490',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 5 ottobre 1995 in attuazione dell’Accordo Interinale Grecia–Macedonia di New York (13 settembre 1995), rimuovendo la Stella di Vergina a 16 raggi.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/mk.html',
  },
  {
    entity_id: 'ERI_1995',
    match_codes: ['ERI_1995', 'ERI'],
    common_name: 'Stato di Eritrea (5 Dicembre 1995+)',
    historical_name: 'Stato di Eritrea — Versione Definitiva 1:2 con Triangolo Rosso Allungato (5 Dicembre 1995+)',
    valid_from: '1995-12-05',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Eritrea.svg',
    wikidata_item_id: 'Q172606',
    license: 'Public Domain',
    historical_rationale: 'Aggiornamento proporzionale del 5 dicembre 1995: mantiene i colori e la ghirlanda d’ulivo a 30 foglie ma modifica le proporzioni da 2:3 a 1:2 allungando il triangolo rosso fino al bordo opposto.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/er.html',
  },
  {
    entity_id: 'TVL_1995',
    match_codes: ['TVL_1995', 'TVL', 'TV', 'TUVALU'],
    common_name: 'Tuvalu — Transitoria (1995–1997)',
    historical_name: 'Tuvalu — Bandiera Senza Union Jack con Stemma e 8 Stelle (Tuvalu National Flag Act 22 Dic 1995 – 10 Apr 1997)',
    valid_from: '1995-10-01',
    valid_to: '1997-04-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tuvalu_(1995–1997).svg',
    wikidata_item_id: 'Q103000',
    license: 'Public Domain',
    historical_rationale: 'Dopo una brevissima Blue Ensign provvisoria a 8 stelle (1° ott – 21 dic 1995), il Tuvalu National Flag Act del 22 dicembre 1995 (piena entrata in uso 1° gen 1996) sostituisce la Union Jack con 5 fasce orizzontali rosso-bianco-azzurro-bianco-rosso, triangolo bianco con stemma nazionale e 8 stelle bianche (ripristino del disegno 1978 l’11 apr 1997).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/tv-1995.html',
  },
  {
    entity_id: 'ETH_1996',
    match_codes: ['ETH_1996', 'ETH'],
    common_name: 'Repubblica Federale Democratica d’Etiopia (1996–2009)',
    historical_name: 'FDRE — Tricolore con Disco Azzurro Chiaro e Pentagramma Dorato 1:2 (6 Febbraio 1996 – 2009)',
    valid_from: '1996-02-06',
    valid_to: '2009-08-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ethiopia_(1996–2009).svg',
    wikidata_item_id: 'Q160638',
    license: 'Public Domain',
    historical_rationale: 'Proclamazione n. 16/1996 del 6 febbraio 1996: inserisce sul tricolore verde-giallo-rosso un disco azzurro chiaro con il pentagramma dorato intrecciato a cinque raggi (disco ampliato e scurito nel 2009).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/et.html',
  },
  {
    entity_id: 'SYC_1996',
    match_codes: ['SYC_1996', 'SYC', 'SEY', 'SC', 'SEYCHELLES'],
    common_name: 'Repubblica delle Seychelles (1996+)',
    historical_name: 'Republic of Seychelles — Cinque Raggi Obliqui Blu-Giallo-Rosso-Bianco-Verde 1:2 (18 Giugno 1996+)',
    valid_from: '1996-06-18',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Seychelles.svg',
    wikidata_item_id: 'Q102977',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 18 giugno 1996 in sostituzione della bandiera ondulata del 1977: cinque raggi divergenti dall’angolo inferiore all’asta (blu, giallo, rosso, bianco e verde).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/sc.html',
  },
  {
    entity_id: 'COM_1996',
    match_codes: ['COM_1996', 'COM'],
    common_name: 'Repubblica Federale Islamica delle Comore (1996–2001)',
    historical_name: 'Comore — Verde con Mezzaluna a Destra, 4 Stelle Verticali e Calligrafie Arabe (Ottobre 1996 – 2001)',
    valid_from: '1996-10-06',
    valid_to: '2001-12-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Comoros_(1996–2001).svg',
    wikidata_item_id: 'Q102974',
    license: 'Public Domain',
    historical_rationale: 'Referendum costituzionale e revisione dell’ottobre 1996: mantiene il campo verde con la mezzaluna rivolta a destra e quattro stelle verticali, aggiungendo le calligrafie bianche diagonali Allah e Muhammad (pre-bandiera a 4 strisce del dic 2001).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/km-1996.html',
  },
  {
    entity_id: 'SML_1996',
    match_codes: ['SML_1996', 'SML'],
    common_name: 'Repubblica del Somaliland (1996+)',
    historical_name: 'Repubblica del Somaliland — Tricolore Verde-Bianco-Rosso con Shahada e Stella Nera 1:2 (14 Ottobre 1996+)',
    valid_from: '1996-10-14',
    valid_to: '2099-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Somaliland.svg',
    wikidata_item_id: 'Q185271',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 14 ottobre 1996 in sostituzione del vessillo bianco con cerchio verde del 1991: bande orizzontali verde (#006D29) con Shahada bianca, bianca con stella nera a 5 punte e rossa (#D21034).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/so-somal.html',
  },
  {
    entity_id: 'UNTAES_1996',
    match_codes: ['UNTAES_1996', 'UNTAES'],
    common_name: 'UNTAES (Amministrazione Transitoria ONU · Slavonia Orientale)',
    historical_name: 'United Nations Transitional Administration for Eastern Slavonia, Baranja and Western Sirmium (Ris. 1037 · 15 Gen 1996 – 15 Gen 1998)',
    valid_from: '1996-01-15',
    valid_to: '1998-01-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_Nations.svg',
    wikidata_item_id: 'Q1065',
    license: 'Public Domain',
    historical_rationale: 'Istituita dalla Risoluzione 1037 del Consiglio di Sicurezza ONU il 15 gennaio 1996 in attuazione dell’Accordo di Erdut (trasferimento di sovranità alla Croazia completato il 15 gennaio 1998).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/uno.html',
  },
  {
    entity_id: 'AFDL_1996',
    match_codes: ['AFDL_1996', 'AFDL'],
    common_name: 'AFDL (Zaire Orientale · Prima Guerra del Congo)',
    historical_name: 'Alliance des Forces Démocratiques pour la Libération du Congo-Zaïre (Ott 1996 – 16 Mag 1997 · Bandiera ZAI_1971)',
    valid_from: '1996-10-18',
    valid_to: '1997-05-16',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Zaire.svg',
    wikidata_item_id: 'Q168857',
    license: 'Public Domain',
    historical_rationale: 'Durante la Prima Guerra del Congo (ott 1996 – mag 1997) l’AFDL non adotta ancora la bandiera della RDC (ripristinata solo il 17 maggio 1997 alla caduta di Mobutu); mantiene la bandiera statale zairese come riferimento transitorio anti-anacronismo.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-1971.html',
  },
  // ── 1997 Verbatim Official Flags (step 74 · DIC 1997) ──
  {
    entity_id: 'TKM_1997',
    match_codes: ['TKM_1997', 'TKM', 'TURKMENISTAN'],
    common_name: 'Turkmenistan (1997–2001)',
    historical_name: "Turkmenistan — Bandiera Verde 1997–2001 con Rami d'Ulivo della Neutralità 1:2 (29 Gennaio 1997 – 2001)",
    valid_from: '1997-01-29',
    valid_to: '2001-01-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Turkmenistan_(1997–2001).svg',
    wikidata_item_id: 'Q102998',
    license: 'Public Domain',
    historical_rationale: "Aggiornamento del 29 gennaio 1997: aggiunge due rami d'ulivo dorati incrociati sotto i cinque guls della fascia rossa per celebrare la neutralità permanente riconosciuta dall'ONU (proporzioni 1:2).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tm-1997.html',
  },
  {
    entity_id: 'TVL_1978_RESTORED',
    match_codes: ['TVL', 'TV', 'TUVALU', 'TVL_1978'],
    common_name: 'Tuvalu (Ripristinata 1997+)',
    historical_name: 'Tuvalu — Ripristino Definitivo Blue Ensign a 9 Stelle d’Oro 1:2 (11 Aprile 1997+)',
    valid_from: '1997-04-11',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tuvalu.svg',
    wikidata_item_id: 'Q103000',
    license: 'Public Domain',
    historical_rationale: "L'11 aprile 1997 Tuvalu abolisce la bandiera transitoria priva di Union Jack del 1995–1996 e ripristina definitivamente il disegno del 1978 a campo azzurro cielo, Union Jack nel cantone e 9 stelle gialle.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tv.html',
  },
  {
    entity_id: 'COD_1997',
    match_codes: ['COD_1997', 'COD', 'DRC', 'RDC', 'DEMOCRATIC_REPUBLIC_OF_THE_CONGO'],
    common_name: 'Repubblica Democratica del Congo (1997–2003)',
    historical_name: 'RDC (ex Zaire) — Campo Blu con Stella Grande e 6 Stelle all’Asta 2:3 (17 Maggio 1997 – 2003)',
    valid_from: '1997-05-17',
    valid_to: '2003-02-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Democratic_Republic_of_the_Congo_(1997–2003).svg',
    wikidata_item_id: 'Q974',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 17 maggio 1997 da Laurent-Désiré Kabila con l’ingresso dell’AFDL a Kinshasa e l’abolizione del nome Zaire; si ispira alla bandiera del Congo 1960–1963 (la bandiera azzurra con banda diagonale rossa arriverà solo nel feb 2006).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-1997.html',
  },
  {
    entity_id: 'HKG_1997',
    match_codes: ['HKG_1997', 'HKSAR', 'HKG', 'HK', 'HONG_KONG'],
    common_name: 'Regione Amministrativa Speciale di Hong Kong (1997+)',
    historical_name: 'HKSAR (RPC) — Bauhinia Blakeana Bianca a 5 Petali su Campo Rosso 2:3 (1° Luglio 1997+)',
    valid_from: '1997-07-01',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hong_Kong.svg',
    wikidata_item_id: 'Q165620',
    license: 'Public Domain',
    historical_rationale: 'Innalzata alla mezzanotte del 1° luglio 1997 con il passaggio di sovranità dal Regno Unito alla Repubblica Popolare Cinese secondo il principio “Un Paese, due sistemi”.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hk.html',
  },
  {
    entity_id: 'AFG_TALIBAN_1997',
    match_codes: ['AFG_TALIBAN_1997', 'AFG_TALIBAN', 'TALIBAN'],
    common_name: 'Emirato Islamico dell’Afghanistan (1997–2001)',
    historical_name: 'Emirato Islamico dell’Afghanistan — Bandiera Bianca con Shahada Nera 1:2 (27 Ottobre 1997 – 2001)',
    valid_from: '1997-10-27',
    valid_to: '2001-11-13',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Taliban.svg',
    wikidata_item_id: 'Q424',
    license: 'Public Domain',
    historical_rationale: 'Il 27 ottobre 1997 i Talebani aggiungono la Shahada nera al campo bianco issato dal 1994/1996 (riconosciuti solo da Pakistan, Arabia Saudita ed Emirati Arabi Uniti).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/af_talib.html',
  },
  {
    entity_id: 'COM_ANJ_1997',
    match_codes: ['COM_ANJ'],
    common_name: 'Secessione di Anjouan & Mohéli (1997 · Bandiera Federale Pre-Feb 1998)',
    historical_name: 'Anjouan & Mohéli — Continuità Bandiera Federale COM_1996 (Ago–Dic 1997 · Pre-Feb 1998)',
    valid_from: '1997-08-03',
    valid_to: '1998-02-24',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Comoros_(1996–2001).svg',
    wikidata_item_id: 'Q160257',
    license: 'Public Domain',
    historical_rationale: 'Durante la secessione dell’agosto 1997 la bandiera rossa con mano bianca di Anjouan non è ancora formalizzata (sarà adottata nel febbraio 1998); anti-anacronismo con COM_1996.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/km-anj.html',
  },
  {
    entity_id: 'COM_ANJ_1998',
    match_codes: ['COM_ANJ_1998', 'COM_ANJ'],
    common_name: 'Anjouan / Ndzuwani (1998–2012)',
    historical_name: 'Anjouan (Ndzuwani) — Bandiera Rossa con Mano Destra Bianca e Mezzaluna (25 Febbraio 1998 – 2012)',
    valid_from: '1998-02-25',
    valid_to: '2012-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Anjouan_(1997-2012).svg',
    wikidata_item_id: 'Q113863',
    license: 'Public Domain',
    historical_rationale: 'Adottata ufficialmente il 25 febbraio 1998 dalla leadership secessionista di Anjouan (Ndzuwani): campo rosso caricato di mano destra aperta bianca e mezzaluna bianca.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/km-anj.html',
  },
  {
    entity_id: 'RCD_1998',
    match_codes: ['RCD', 'RCD_1998', 'RCD_ML', 'MLC'],
    common_name: 'RCD / MLC / Ribelli Est RDC (Seconda Guerra del Congo · 1998–2003)',
    historical_name: 'Rassemblement Congolais pour la Démocratie / MLC — Continuità Bandiera RDC COD_1997 (Ago 1998–2003)',
    valid_from: '1998-08-02',
    valid_to: '2003-06-30',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Democratic_Republic_of_the_Congo_(1997–2003).svg',
    wikidata_item_id: 'Q974',
    license: 'Public Domain',
    historical_rationale: 'Durante la Seconda Guerra del Congo (scoppiata il 2 agosto 1998) le fazioni ribelli RCD-Goma (Ruanda), RCD-ML (Uganda) e MLC (Jean-Pierre Bemba / Uganda) contendono la sovranità sulla RDC mantenendo l’insegna statale blu con 7 stelle gialle.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cd-1997.html',
  },
  // ── 1999: ISOLE FALKLAND, GEORGIA DEL SUD, TUNISIA, GIAPPONE & MACAO (MSAR) ───────────────────────────────
  {
    entity_id: 'UK_FK_1999',
    match_codes: ['UK_FK_1999', 'FK_FALKLAND', 'FALKLAND', 'FALKLAND_ISLANDS'],
    common_name: 'Isole Falkland (Blue Ensign · 1999+)',
    historical_name: 'Falkland Islands — Blue Ensign con Stemma Ingrandito Senza Disco Bianco (25 Gennaio 1999+)',
    valid_from: '1999-01-25',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Falkland_Islands.svg',
    wikidata_item_id: 'Q189779',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 25 gennaio 1999: rimuove il disco bianco attorno allo stemma coloniale e lo ingrandisce direttamente sul campo blu scuro (1:2, nave Desire, montone e motto Desire the Right).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/fk.html',
  },
  {
    entity_id: 'UK_GS_1999',
    match_codes: ['UK_GS_1999', 'SGSSI', 'SOUTH_GEORGIA'],
    common_name: 'Georgia del Sud e Isole Sandwich Australi (1999+)',
    historical_name: 'South Georgia and the South Sandwich Islands — Blue Ensign con Stemma Ingrandito (14 Febbraio 1999+)',
    valid_from: '1999-02-14',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Georgia_and_the_South_Sandwich_Islands.svg',
    wikidata_item_id: 'Q35086',
    license: 'Public Domain',
    historical_rationale: 'Adottata il 14 febbraio 1999 (modificata nel 2002 solo per dettagli marginali): rimuove il disco bianco e ingrandisce lo scudo con leone, foca e pinguino sul campo blu scuro (1:2).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gs.html',
  },
  {
    entity_id: 'TUN_1999',
    match_codes: ['TUN_1999', 'TUN', 'TN', 'TUNISIA'],
    common_name: 'Repubblica Tunisina (Standardizzazione 1999+)',
    historical_name: 'Al-Jumhūriyyah at-Tūnisiyyah — Proporzioni Geometriche Codificate (3 Luglio 1999+)',
    valid_from: '1999-07-03',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tunisia.svg',
    wikidata_item_id: 'Q948',
    license: 'Public Domain',
    historical_rationale: 'La legge organica n. 99-56 del 30 giugno 1999 (pubblicata il 3 luglio 1999) codifica con precisione geometrica le proporzioni del disco bianco, della mezzaluna e della stella rossa sul campo rosso (2:3).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/tn.html',
  },
  {
    entity_id: 'JAP_1999',
    match_codes: ['JAP_1999', 'JAP', 'JP', 'JAPAN', 'GIAPPONE', 'NIHON_KOKU'],
    common_name: 'Giappone (Nisshōki — Legge 13 Ago 1999+)',
    historical_name: 'Nihon-koku — Hinomaru / Nisshōki Codificato (Act on National Flag and Anthem, 13 Agosto 1999+)',
    valid_from: '1999-08-13',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Japan.svg',
    wikidata_item_id: 'Q17',
    license: 'Public Domain',
    historical_rationale: 'Con la Legge sulla Bandiera e l’Inno Nazionale del 13 agosto 1999 il Giappone codifica formalmente il Nisshōki / Hinomaru in proporzioni 2:3 con disco solare rosso cremisi (#BC002D) esattamente centrato (sostituendo il vecchio rapporto 7:10 decentrato del 1870).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/jp.html',
  },
  {
    entity_id: 'MAC_1999',
    match_codes: ['MAC_1999', 'MSAR', 'MACAU', 'MAC', 'MO'],
    common_name: 'Regione Amministrativa Speciale di Macao (MSAR · 1999+)',
    historical_name: 'MSAR (RPC) — Fiore di Loto Bianco, Ponte Nobre de Carvalho e 5 Stelle Dorate 2:3 (20 Dicembre 1999+)',
    valid_from: '1999-12-20',
    valid_to: '2099-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Macau.svg',
    wikidata_item_id: 'Q14773',
    license: 'Public Domain',
    historical_rationale: 'Innalzata alla mezzanotte tra il 19 e il 20 dicembre 1999 con il passaggio di sovranità dal Portogallo alla Repubblica Popolare Cinese secondo il principio “Un Paese, due sistemi” (Capo dell’Esecutivo Edmund Ho).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/mo.html',
  },
  {
    entity_id: 'SOS_1992',
    match_codes: ['SOS_1992', 'SOS'],
    common_name: 'Ossezia del Sud (1990/1992+)',
    historical_name: "Repubblica dell'Ossezia del Sud — Tricolore Bianco-Rosso-Giallo (1990/1992+)",
    valid_from: '1990-11-26',
    valid_to: '9999-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Ossetia.svg',
    wikidata_item_id: 'Q215760',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'entità secessionista sud-osseta di Tskhinvali dopo la tregua di Soči/Dagomys del giugno-luglio 1992.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ge-sos.html',
  },
  // --- AUDIT VESSILLOLOGICO COMPLETO 87 STEP (copertura 100% primarie & co-bandiere 1935–1999) ---
  {
    entity_id: 'EAST_HEBEI',
    match_codes: ['EAST_HEBEI', 'EAST_HEBEI_COUNCIL', 'JIDONG', 'HEBEI_ORIENTALE'],
    common_name: "Consiglio Autonomo dell'Hebei Orientale (1935–1938)",
    historical_name: "Consiglio Autonomo Anticomunista dell'Hebei Orientale — Bandiera a Cinque Colori (25 Nov 1935 – 1° Feb 1938)",
    valid_from: '1935-11-25',
    valid_to: '1938-01-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_China_(1912–1928).svg',
    wikidata_item_id: 'Q702104',
    license: 'Public Domain',
    historical_rationale: "Adottata il 25 novembre 1935 a Tongzhou da Yin Rugeng sotto tutela dell'Armata del Kwantung giapponese: ripristina la bandiera a Cinque Colori della prima Repubblica di Cina (rosso, giallo, blu, bianco, nero — 'Cinque Razze Sotto Un'Unione') per marcare la dissociazione dal governo nazionalista di Nanchino fino alla fusione nel Governo Provvisorio di Pechino (1° febbraio 1938).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn_j-eh.html',
  },
  {
    entity_id: 'CHI_PROV_1937',
    match_codes: ['CHI_PROV', 'CHI_PROV_1937', 'PROVISIONAL_GOV_CHINA', 'GOVERNO_PROVVISORIO_PECHINO'],
    common_name: 'Governo Provvisorio della Repubblica di Cina (1937–1940)',
    historical_name: 'Zhonghua Minguo Linshi Zhengfu — Bandiera a Cinque Colori (Pechino, 14 Dic 1937 – 30 Mar 1940)',
    valid_from: '1937-12-14',
    valid_to: '1940-03-29',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_China_(1912–1928).svg',
    wikidata_item_id: 'Q701205',
    license: 'Public Domain',
    historical_rationale: "Istituito a Pechino il 14 dicembre 1937 sotto Wang Kemin con sostegno militare giapponese, il Governo Provvisorio riprende la storica bandiera a Cinque Colori (1912–1928) in opposizione al vessillo blu-bianco-rosso del Kuomintang. Il 30 marzo 1940 confluisce nel Governo Nazionale Riorganizzato di Nanchino guidato da Wang Jingwei.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn_j-pg.html',
  },
  {
    entity_id: 'BOH_1939',
    match_codes: ['BOH_1939', 'BOHEMIA_MORAVIA', 'PROTETTORATO_BOEMIA_MORAVIA'],
    common_name: 'Protettorato di Boemia e Moravia (1939–1945)',
    historical_name: 'Protektorat Böhmen und Mähren — Tricolore Ufficiale (16 Mar 1939 – 8 Mag 1945)',
    valid_from: '1939-03-16',
    valid_to: '1945-05-08',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Protectorate_of_Bohemia_and_Moravia.svg',
    wikidata_item_id: 'Q152762',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale bianco-rosso-blu privo del triangolo blu cecoslovacco, prescritto ufficialmente dopo l'occupazione tedesca del marzo 1939 e l'istituzione del Protettorato di Boemia e Moravia. Esposto sempre subordinatamente al vessillo del Reich Tedesco fino alla liberazione del maggio 1945.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cz-bm.html',
  },
  {
    entity_id: 'KAR_SSR_1940',
    match_codes: ['KAR_SSR_1940', 'KARELO_FINNISH_SSR'],
    common_name: 'RSS Carelo-Finlandese (1940–1953)',
    historical_name: 'Repubblica Socialista Sovietica Carelo-Finlandese — Bandiera Bilingue (31 Mar 1940 – 13 Mar 1953)',
    valid_from: '1940-03-31',
    valid_to: '1953-03-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Karelo-Finnish_Soviet_Socialist_Republic_(1940–1953).svg',
    wikidata_item_id: 'Q186888',
    license: 'Public Domain',
    historical_rationale: "In seguito alla Guerra d'Inverno e al Trattato di Mosca (12 marzo 1940), la Carelia sovietica e i territori ceduti dalla Finlandia vengono uniti il 31 marzo 1940 nella 12ª RSS dell'URSS. La bandiera rossa reca falce e martello e la denominazione bilingue in russo (Карело-Финская ССР) e finlandese (Karjalais-Suomalainen SNT) fino alla riforma del 1953.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kf.html',
  },
  {
    entity_id: 'TJK_SSR_1936',
    match_codes: ['TJK_SSR_1935', 'TJK_SSR_1936'],
    common_name: 'RSS Tagika — Fase Transitoria (Mag 1936 – Dic 1937)',
    historical_name: 'Repubblica Socialista Sovietica Tagika — Iscrizione ÇSS Toçikiston (1936–1937)',
    valid_from: '1936-05-26',
    valid_to: '1937-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1935–1936).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: "Ponte cronologico tra la variante del 1935–1936 e la costituzione bilingue latino-cirillica del 1938: la bandiera rossa della RSS Tagika mantiene le sigle dorate latine in uso nella transizione costituzionale del 1936–1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj.html',
  },
  {
    entity_id: 'BUR_1937_TRANS',
    match_codes: ['BUR_1939', 'BRITISH_BURMA'],
    common_name: 'Birmania Britannica — Transizione post-Raj (1937–1939)',
    historical_name: 'Colony of Burma — Separazione dall’India Britannica (1° Apr 1937 – 5 Feb 1939)',
    valid_from: '1937-04-01',
    valid_to: '1939-02-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Burma_(1939–1941,_1945–1948).svg',
    wikidata_item_id: 'Q237645',
    license: 'Public Domain',
    historical_rationale: "Con il Government of India Act 1935 operativo dal 1° aprile 1937, la Birmania è separata dal Raj britannico come Colonia della Corona distinta. In attesa del decreto definitivo che introdurrà ufficialmente la Blue Ensign col pavone (6 febbraio 1939), viene esposta l'insegna provvisoria coloniale britannica di Birmania.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mm_gb.html',
  },
  {
    entity_id: 'UK_GG_PRE1936',
    match_codes: ['UK_GG_1936', 'GUERNSEY'],
    common_name: 'Baliato di Guernsey — Croce di San Giorgio (pre-1936)',
    historical_name: 'Bailiwick of Guernsey — Croce di San Giorgio (uso storico antecedente alla conferma del 1936)',
    valid_from: '1900-01-01',
    valid_to: '1935-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Guernsey_(1936).svg',
    wikidata_item_id: 'Q25230',
    license: 'Public Domain',
    historical_rationale: "Prima della conferma formale britannica del 1936 (poi integrata con la croce dorata normanna nel 1985), il Baliato di Guernsey utilizzava già stabilmente la croce rossa di San Giorgio in campo bianco.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gg.html',
  },
  {
    entity_id: 'QAT_PRE1936',
    match_codes: ['QAT_1936'],
    common_name: 'Sceiccato del Qatar — Bandiera Amaranto Seghettata (pre-1936)',
    historical_name: 'Sheikhdom of Qatar — Protettorato Britannico (trattato del 1916 · codificazione 1936)',
    valid_from: '1916-11-03',
    valid_to: '1935-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Qatar_(1936–1949).svg',
    wikidata_item_id: 'Q846',
    license: 'Public Domain',
    historical_rationale: "Sotto protettorato britannico dal trattato del 1916, il Qatar impiegava la bandiera bianca e amaranto a linea seghettata già prima della codificazione cromatica e araldica ufficiale del 1936.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/qa-hist.html',
  },
  {
    entity_id: 'PAR_1988',
    match_codes: ['PAR_1988', 'PAR', 'PY', 'PRY', 'PARAGUAY'],
    common_name: 'Paraguay — Transizione (1988–1989)',
    historical_name: 'República del Paraguay — Bandiera Bifronte (15 Maggio 1988 – 31 Dicembre 1989)',
    valid_from: '1988-05-15',
    valid_to: '1989-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Paraguay_(1988–1990).svg',
    wikidata_item_id: 'Q733',
    license: 'Public Domain',
    historical_rationale: "Ponte tra la versione 1954–1988 e la semplificazione dello stemma del 1990: conserva il tricolore rosso-bianco-blu bifronte durante la fine del regime di Stroessner e il golpe democratico del generale Andrés Rodríguez (2–3 febbraio 1989).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/py-hist.html',
  },
  {
    entity_id: 'AGO_UNITA_1992',
    match_codes: ['AGO_UNITA', 'UNITA', 'AGO_UNITA_1992'],
    common_name: 'UNITA — Angola (1992–2002)',
    historical_name: 'União Nacional para a Independência Total de Angola — Ripresa Bellica Post-Elezioni & Protocollo di Lusaka',
    valid_from: '1992-10-01',
    valid_to: '2002-04-04',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_UNITA.svg',
    wikidata_item_id: 'Q1155059',
    license: 'Public Domain',
    historical_rationale: "Dopo la ripresa della guerra civile angolana nell'ottobre 1992 e la presa di Huambo (marzo 1993), l'UNITA di Jonas Savimbi mantiene il proprio vessillo rosso-verde-rosso con gallo nero e sole nascente nelle roccaforti interne di Huambo, Bailundo e Andulo lungo il Protocollo di Lusaka fino all'armistizio definitivo di Luena (4 aprile 2002).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ao%7Dunita.html',
  },
  {
    entity_id: 'RSK_1995_ERDUT',
    match_codes: ['RSK', 'RSK_1995'],
    common_name: 'Slavonia Orientale / Baranja — Pre-UNTAES (Ago 1995 – Gen 1996)',
    historical_name: 'Regione Serba della Slavonia Orientale, Baranja e Sirmio Occidentale (Accordo di Erdut · Pre-UNTAES)',
    valid_from: '1995-08-08',
    valid_to: '1996-01-14',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'State_Flag_of_Serbian_Krajina_(1991).svg',
    wikidata_item_id: 'Q215763',
    license: 'Public Domain',
    historical_rationale: "Dopo l'Operazione Oluja (4–7 agosto 1995) che estingue il nucleo occidentale della RSK, la sola enclave residua di Slavonia Orientale, Baranja e Sirmio Occidentale (Vukovar, Beli Manastir, Ilok) resta amministrata dalle autorità serbe locali fino all'insediamento della missione ONU UNTAES (15 gennaio 1996) prevista dall'Accordo di Erdut del 12 novembre 1995.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr-rsk.html',
  },
  {
    entity_id: 'PRI_1995',
    match_codes: ['PRI_1995', 'PRI_1952', 'PRI', 'PR', 'PUERTO_RICO', 'PORTO_RICO', 'ESTADO_LIBRE_ASOCIADO_DE_PUERTO_RICO', 'COMMONWEALTH_OF_PUERTO_RICO'],
    common_name: 'Porto Rico — Standardizzazione Blu Medio (1995+)',
    historical_name: 'Estado Libre Asociado de Puerto Rico — Bandiera Nazionale (Regolamento 1995+)',
    valid_from: '1996-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Puerto_Rico.svg',
    wikidata_item_id: 'Q1183',
    license: 'Public Domain',
    historical_rationale: "Aggiornamento cromatico del 1995 (Regolamento del Dipartimento di Stato di Porto Rico) della bandiera a cinque bande bianco-rosse con triangolo blu e stella bianca del Commonwealth associato agli Stati Uniti.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/pr.html',
  },
  {
    entity_id: 'ZMB_1996',
    match_codes: ['ZMB_1996', 'ZMB', 'ZM', 'ZAMBIA', 'REPUBLIC_OF_ZAMBIA'],
    common_name: 'Repubblica dello Zambia — Verde Chiaro (1996+)',
    historical_name: 'Republic of Zambia — Standardizzazione Verde Chiaro (1996+)',
    valid_from: '1997-01-01',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Zambia.svg',
    wikidata_item_id: 'Q102960',
    license: 'Public Domain',
    historical_rationale: "Nel 1996 il governo dello Zambia adotta ufficialmente una tonalità di verde più brillante rispetto al verde smeraldo scuro del 1964, mantenendo invariati il cantone al battente con bande rosso-nero-arancio e l'aquila pescatrice africana in volo.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/zm.html',
  },
  {
    entity_id: 'ROK_1997',
    match_codes: ['ROK_1997', 'ROK', 'KR', 'KOR', 'SOUTH_KOREA', 'COREA_DEL_SUD'],
    common_name: 'Repubblica di Corea — Taegeukgi Standardizzato (1997–2011)',
    historical_name: 'Daehan Minguk — Taegeukgi (Decreto Pres. n. 15487 · 15 Ott 1997 – 29 Mag 2011)',
    valid_from: '1997-10-15',
    valid_to: '2011-05-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Korea_(1997–2011).svg',
    wikidata_item_id: 'Q884',
    license: 'Public Domain',
    historical_rationale: "Con il Decreto Presidenziale n. 15487 del 15 ottobre 1997 la Repubblica di Corea perfeziona le specifiche cromatiche del Taegeukgi (rosso e blu su campo bianco con quattro trigrammi neri dell'I Ching), rimasto in vigore fino alla revisione del 2011.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/kr-hist.html',
  },
  {
    entity_id: 'PHL_1998',
    match_codes: ['PHL_1998', 'PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'REPUBLIC_OF_THE_PHILIPPINES'],
    common_name: 'Repubblica delle Filippine — Blu Reale (RA 8491, 1998+)',
    historical_name: 'Republic of the Philippines — Republic Act No. 8491 (12 Febbraio 1998+)',
    valid_from: '1998-02-12',
    valid_to: '9999-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Philippines.svg',
    wikidata_item_id: 'Q134627',
    license: 'Public Domain',
    historical_rationale: "In occasione del centenario della proclamazione d'indipendenza del 1898, il Republic Act No. 8491 (Flag and Heraldic Code, 12 febbraio 1998) codifica definitivamente il blu reale (royal blue) sulla banda superiore, chiudendo decenni di oscillazioni tra blu navy e azzurro chiaro.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph.html',
  },
  {
    entity_id: 'GEO_SSR_1936_TRANS',
    match_codes: ['GEO_SSR_1937'],
    common_name: 'RSS Georgiana — Transizione post-ZSFSR (Dic 1936 – Feb 1937)',
    historical_name: 'Repubblica Socialista Sovietica Georgiana — Elevata a RSS Diretta (Costituzione URSS 5 Dic 1936)',
    valid_from: '1936-12-06',
    valid_to: '1937-02-12',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Georgian_Soviet_Socialist_Republic_(1937–1951).svg',
    wikidata_item_id: 'Q130229',
    license: 'Public Domain',
    historical_rationale: "Con lo scioglimento della RSFS Transcaucasica sancito dalla Costituzione sovietica del 5 dicembre 1936, la Georgia diviene una RSS diretta dell'Unione in attesa della propria costituzione repubblicana e del nuovo stemma/bandiera del 13 febbraio 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ge.html',
  },
  {
    entity_id: 'ARM_SSR_1936_TRANS',
    match_codes: ['ARM_SSR_1937'],
    common_name: 'RSS Armena — Transizione post-ZSFSR (Dic 1936 – Mar 1937)',
    historical_name: 'Repubblica Socialista Sovietica Armena — Elevata a RSS Diretta (Costituzione URSS 5 Dic 1936)',
    valid_from: '1936-12-06',
    valid_to: '1937-03-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Armenian_Soviet_Socialist_Republic_(1936–1940).svg',
    wikidata_item_id: 'Q132856',
    license: 'Public Domain',
    historical_rationale: "Con lo scioglimento della RSFS Transcaucasica il 5 dicembre 1936, l'Armenia è elevata a RSS diretta dell'URSS; la nuova bandiera repubblicana viene formalmente ratificata con la Costituzione armena del 23 marzo 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-am.html',
  },
  {
    entity_id: 'AZE_SSR_1936_TRANS',
    match_codes: ['AZE_SSR_1937'],
    common_name: 'RSS Azera — Transizione post-ZSFSR (Dic 1936 – Mar 1937)',
    historical_name: 'Repubblica Socialista Sovietica Azera — Elevata a RSS Diretta (Costituzione URSS 5 Dic 1936)',
    valid_from: '1936-12-06',
    valid_to: '1937-03-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1937–1940).svg',
    wikidata_item_id: 'Q131337',
    license: 'Public Domain',
    historical_rationale: "Con lo scioglimento della RSFS Transcaucasica il 5 dicembre 1936, l'Azerbaigian entra direttamente tra le 11 RSS dell'Unione Sovietica; la relativa bandiera repubblicana è adottata formalmente il 14 marzo 1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-az.html',
  },
  // --- SCENARIO 31 DICEMBRE 1934 (STEP_DIC_1934 = 87) ---
  {
    entity_id: 'SAAR_1920',
    match_codes: ['SAAR', 'SAAR_1920', 'SAARLAND', 'SAAR_BASIN'],
    common_name: 'Territorio del Bacino della Saar (Mandato SdN, 1920–1935)',
    historical_name: 'Saargebiet — Tricolore Blu-Bianco-Nero della Commissione di Governo SdN (28 Lug 1920 – 1° Mar 1935)',
    valid_from: '1920-07-28',
    valid_to: '1935-02-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saar_1920-1935.svg',
    wikidata_item_id: 'Q165031',
    license: 'Public Domain',
    historical_rationale: "Adottata il 28 luglio 1920 per il Territorio del Bacino della Saar amministrato dalla Società delle Nazioni secondo il Trattato di Versailles: tricolore orizzontale blu (Prussia/Baviera), bianco e nero in uso fino al rientro nel Reich tedesco il 1° marzo 1935 (plebiscito del 13 gennaio 1935).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de-saar.html',
  },
  {
    entity_id: 'GER_1933',
    match_codes: ['GER_1933', 'SCHWARZ_WEISS_ROT'],
    common_name: 'Reich Tedesco — Tricolore Imperiale Co-Ufficiale (1933–1935)',
    historical_name: 'Deutsches Reich — Schwarz-Weiß-Rot (Bandiera Co-Ufficiale 12 Mar 1933 – 15 Set 1935)',
    valid_from: '1933-03-12',
    valid_to: '1935-09-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany_(1867–1918).svg',
    wikidata_item_id: 'Q1206012',
    license: 'Public Domain',
    historical_rationale: "Con decreto del 12 marzo 1933 il Reich tedesco ripristina il tricolore imperiale nero–bianco–rosso come bandiera nazionale co-ufficiale accanto alla bandiera rossa con svastica. La doppia insegna cessa il 15 settembre 1935 con le Leggi di Norimberga.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1933.html',
  },
  {
    entity_id: 'GRE_1924',
    match_codes: ['GRE', 'GRC', 'GR', 'GREECE', 'GRECIA', 'GRE_1924', 'SECOND_HELLENIC_REPUBLIC'],
    common_name: 'Seconda Repubblica Ellenica (1924–1935)',
    historical_name: 'Elliniki Dimokratia — Bandiera Nazionale senza Corona (25 Mar 1924 – 2 Nov 1935)',
    valid_from: '1924-03-25',
    valid_to: '1935-11-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Greece_(1822-1978).svg',
    wikidata_item_id: 'Q165042',
    license: 'Public Domain',
    historical_rationale: "Durante la Seconda Repubblica Ellenica (1924–1935) la bandiera greca è costituita dalla semplice croce bianca in campo azzurro priva di corona reale. La corona dorata viene ripristinata solo col plebiscito e il rientro di Re Giorgio II nel novembre 1935.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr-hist.html',
  },
  {
    entity_id: 'PHL_1907_FLAG_LAW',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE'],
    common_name: 'Governo Insulare delle Isole Filippine (Flag Law 1907–1919)',
    historical_name: 'Insular Government of the Philippine Islands — Bandiera USA a 48 Stelle (Act No. 1696)',
    valid_from: '1912-07-04',
    valid_to: '1919-10-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_United_States_(1912-1959).svg',
    wikidata_item_id: 'Q134627',
    license: 'Public Domain',
    historical_rationale: 'Fino all’abrogazione del Flag Law (Act No. 1696 del 1907) tramite l’Act No. 2871 del 30 ottobre 1919, l’esposizione pubblica della bandiera filippina era vietata: unica insegna ufficiale era la bandiera statunitense a 48 stelle.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-hist.html',
  },
  {
    entity_id: 'PHL_INSULAR_1934',
    match_codes: ['PHL', 'PH', 'PHI', 'PHILIPPINES', 'FILIPPINE'],
    common_name: 'Governo Insulare delle Isole Filippine (1919–1935)',
    historical_name: 'Insular Government of the Philippine Islands — Sovranità USA (Tydings–McDuffie Act 1934)',
    valid_from: '1919-10-30',
    valid_to: '1935-11-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Philippines_(1936–1985,_1986–1998).svg',
    wikidata_item_id: 'Q134627',
    license: 'Public Domain',
    historical_rationale: "Dal 30 ottobre 1919 (Act No. 2871) la bandiera filippina è nuovamente autorizzata accanto alla bandiera statunitense a 48 stelle prevalente sulle sedi ufficiali. Con il Tydings–McDuffie Act (24 marzo 1934) inizia la preparazione costituzionale del Commonwealth, che entrerà in vigore solo il 15 novembre 1935.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ph-hist.html',
  },
  {
    entity_id: 'GER_REICH_1933_1935',
    match_codes: ['GER', 'DE', 'DEUTSCHES_REICH', 'GERMANY', 'NAZI_GERMANY'],
    common_name: 'Reich Tedesco — Regime Co-Ufficiale (1933–1935)',
    historical_name: 'Deutsches Reich — Hakenkreuzflagge co-ufficiale con Schwarz-Weiß-Rot (12 Mar 1933 – 14 Set 1935)',
    valid_from: '1933-03-12',
    valid_to: '1935-09-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany_(1935–1945).svg',
    wikidata_item_id: 'Q7318',
    license: 'Public Domain',
    historical_rationale: "Con decreto del presidente Hindenburg del 12 marzo 1933 il Reich tedesco adotta un regime di doppia bandiera nazionale co-ufficiale: la bandiera rossa con svastica (Hakenkreuzflagge) viene issata accanto al tricolore imperiale nero–bianco–rosso (GER_1933). Diverrà unica bandiera nazionale solo il 15 settembre 1935 con la Reichsflaggengesetz di Norimberga.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1933.html',
  },
  {
    entity_id: 'TUV_1930_1935',
    match_codes: ['TUV', 'TANNU_TUVA', 'TUVA'],
    common_name: 'Repubblica Popolare di Tannu Tuva (1930–1935)',
    historical_name: 'Tyva Arat Respublika — Vessillo pre-riforma 1935 (18 Ott 1930 – 3 Lug 1935)',
    valid_from: '1930-10-18',
    valid_to: '1935-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Tuvan_People's_Republic_(1930-1935).svg",
    wikidata_item_id: 'Q207299',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Repubblica Popolare di Tannu Tuva in vigore al 31 dicembre 1934 (campo rosso con emblema repubblicano del cavaliere e simboli socialisti), precedente alla modifica grafica e iscrizionale adottata ufficialmente il 4 luglio 1935.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tuva.html',
  },
  {
    entity_id: 'UZB_SSR_1931_1934',
    match_codes: ['UZB_SSR_1935'],
    common_name: 'RSS Uzbeka (1931–1934)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka — Vessillo Costituzionale 1931–1934',
    valid_from: '1931-02-23',
    valid_to: '1934-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1931–1935).svg',
    wikidata_item_id: 'Q484578',
    license: 'Public Domain',
    historical_rationale: "Ponte cronologico al 31 dicembre 1934: la bandiera rossa della RSS Uzbeka con sigle dorate in alfabeto latino (OzSSR / Oz.S.S.R.) adottata nel febbraio 1931 precede di un giorno la variante 1935–1937.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz.html',
  },
  {
    entity_id: 'TJK_SSR_1931_1934',
    match_codes: ['TJK_SSR_1935'],
    common_name: 'RSS Tagika (1931–1935)',
    historical_name: 'Repubblica Socialista Sovietica Tagika — Vessillo Latino 1931–1935',
    valid_from: '1931-02-25',
    valid_to: '1935-07-03',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1931–1935).svg',
    wikidata_item_id: 'Q199711',
    license: 'Public Domain',
    historical_rationale: "Bandiera repubblicana della RSS Tagika in vigore al 31 dicembre 1934 con sigle latine dorate (ÇSS Toçikiston), precedente all'aggiornamento grafico del 4 luglio 1935.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj.html',
  },
  // --- SCENARIO 31 DICEMBRE 1933 (STEP_DIC_1933 = 88) ---
  {
    entity_id: 'FPG_1933',
    match_codes: ['FPG', 'FPG_1933', 'FUJIAN_PEOPLES_GOVERNMENT', 'FUJIAN_REPUBLIC'],
    common_name: 'Repubblica Popolare del Fujian (Nov 1933 – Gen 1934)',
    historical_name: 'Governo Rivoluzionario Popolare della Repubblica di Cina (Fuzhou · 20 Nov 1933 – 13 Gen 1934)',
    valid_from: '1933-11-20',
    valid_to: '1934-01-13',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: "Flag_of_Fujian_People's_Government.svg",
    wikidata_item_id: 'Q702819',
    license: 'Public Domain',
    historical_rationale: "Adottata a Fuzhou nel novembre 1933 dalla 19ª Armata della Strada guidata da Li Jishen e Chen Mingshu: bicolore orizzontale rosso–blu scuro caricato al centro da una stella gialla a cinque punte. Cessò col crollo militare di metà gennaio 1934.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-fj.html',
  },
  {
    entity_id: 'ETR_1933',
    match_codes: ['ETR_1933', 'FIRST_ETR', 'KASHGAR_REPUBLIC'],
    common_name: 'Prima Repubblica del Turkestan Orientale (Kashgar · 1933–1934)',
    historical_name: 'Repubblica Islamica del Turkestan Orientale — Kökbayraq (12 Nov 1933 – 6 Feb 1934)',
    valid_from: '1933-11-12',
    valid_to: '1934-02-06',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Kokbayraq_flag.svg',
    wikidata_item_id: 'Q844260',
    license: 'Public Domain',
    historical_rationale: "Storico vessillo Kökbayraq (campo azzurro cielo con mezzaluna e stella bianca a cinque punte) proclamato a Kashgar il 12 novembre 1933 dalla Prima Repubblica del Turkestan Orientale (Khoja Niyaz / Sabit Damulla) fino alla caduta nel febbraio 1934.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-et.html',
  },
  {
    entity_id: 'SDN_LETICIA',
    match_codes: ['SDN_LETICIA', 'SDN_1933', 'LETICIA_LON'],
    common_name: 'Società delle Nazioni — Commissione di Leticia (1933–1934)',
    historical_name: 'Società delle Nazioni — Emblema Storico Ufficiale (Rappresentazione della Commissione di Leticia, 23 Giu 1933 – 19 Giu 1934)',
    valid_from: '1933-06-23',
    valid_to: '1934-06-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_League_of_Nations_(1939–1941).svg',
    wikidata_item_id: 'Q38130',
    license: 'Public Domain',
    historical_rationale: "Tra il 23 giugno 1933 e il 19 giugno 1934 il Trapezio di Leticia fu amministrato da una Commissione internazionale della Società delle Nazioni (Accordo di Ginevra 25 mag 1933). Non disponendo la SdN di una bandiera formale propria nel 1933, è adottato come insegna cartografica il vessillo semi-ufficiale storico dell'emblema SdN (1939–1941).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/int-ln.html',
  },
  {
    entity_id: 'ALB_1928_1934',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'ALB_1928'],
    common_name: "Regno d'Albania (Re Zog I, 1928–1934)",
    historical_name: 'Mbretëria Shqiptare (1° Set 1928 – 27 Giu 1934)',
    valid_from: '1928-09-01',
    valid_to: '1934-06-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1928–1934).svg',
    wikidata_item_id: 'Q149334',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Regno d'Albania di Re Zog I con aquila bicipite nera ed Elmo di Skanderbeg dorato, vigente al 31 dicembre 1933 prima dell'aggiornamento araldico del 28 giugno 1934.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1928.html',
  },
  {
    entity_id: 'AUS_1919_1934',
    match_codes: ['AUS', 'AUT', 'AT', 'AUSTRIA', 'OSTERREICH'],
    common_name: "Repubblica d'Austria (1919–1934)",
    historical_name: 'Republik Österreich — Prima Repubblica (1919 – 30 Apr 1934)',
    valid_from: '1919-10-21',
    valid_to: '1934-04-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Austria_(state)_1919-1934.svg',
    wikidata_item_id: 'Q212085',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Prima Repubblica d'Austria (tricolore rosso-bianco-rosso con aquila repubblicana ad una testa), vigente al 31 dicembre 1933 prima della Costituzione corporativa dello Ständestaat del 1° maggio 1934.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/at_1934.html',
  },
  {
    entity_id: 'MEX_1893',
    match_codes: ['MEX', 'MX', 'MEXICO', 'MESSICO', 'MEX_1893'],
    common_name: 'Stati Uniti Messicani (1893–1916)',
    historical_name: 'Estados Unidos Mexicanos — Stemma del Porfiriato / Pre-Carranza (1893 – 19 Set 1916)',
    valid_from: '1893-01-01',
    valid_to: '1916-09-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mexico_(1893–1916).svg',
    wikidata_item_id: 'Q96',
    license: 'Public Domain',
    historical_rationale: "Tricolore messicano con lo stemma in uso fino al 19 settembre 1916, prima del decreto araldico di Venustiano Carranza del 20 settembre 1916.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mx_1893.html',
  },
  {
    entity_id: 'MEX_1916_1934',
    match_codes: ['MEX', 'MX', 'MEXICO', 'MESSICO'],
    common_name: 'Stati Uniti Messicani (1916–1934)',
    historical_name: 'Estados Unidos Mexicanos — Stemma Carranza (20 Set 1916 – 4 Feb 1934)',
    valid_from: '1916-09-20',
    valid_to: '1934-02-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mexico_(1916–1934).svg',
    wikidata_item_id: 'Q96',
    license: 'Public Domain',
    historical_rationale: "Tricolore messicano con lo stemma adottato nel decreto di Venustiano Carranza (20 settembre 1916), vigente al 31 dicembre 1933 prima della riforma araldica del 5 febbraio 1934.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mx_1934.html',
  },
  {
    entity_id: 'SAU_1932_1934',
    match_codes: ['SAU', 'SA', 'SAUDI_ARABIA', 'ARABIA_SAUDITA', 'SAU_1932'],
    common_name: "Regno dell'Arabia Saudita (1932–1933)",
    historical_name: "Regno dell'Arabia Saudita — Prima Bandiera Unificata (23 Set 1932 – 31 Dic 1933)",
    valid_from: '1932-09-23',
    valid_to: '1933-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Saudi_Arabia_(1932–1934).svg',
    wikidata_item_id: 'Q851',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera ufficiale del Regno dell'Arabia Saudita unificato da Ibn Saud (23 settembre 1932), vigente al 31 dicembre 1933 prima della variante 1934–1938.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa1934.html',
  },
  // --- SCENARIO 31 DICEMBRE 1932 (STEP_DIC_1932 = 89) ---
  {
    entity_id: 'GER_WEIMAR',
    match_codes: ['GER', 'DE', 'DEU', 'GERMANY', 'WEIMAR', 'GER_WEIMAR'],
    common_name: 'Repubblica di Weimar (1919–1933)',
    historical_name: 'Deutsches Reich — Schwarz-Rot-Gold (11 Ago 1919 – 11 Mar 1933)',
    valid_from: '1919-08-11',
    valid_to: '1933-03-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Germany_(3-2).svg',
    wikidata_item_id: 'Q41304',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale nero–rosso–oro della Repubblica di Weimar (Costituzione dell'11 agosto 1919). Al 31 dicembre 1932 è ancora l'unica bandiera nazionale ufficiale del Reich tedesco (nessuna svastica fino al decreto del 12 marzo 1933).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1919.html',
  },
  {
    entity_id: 'IRN_1896',
    match_codes: ['IRN', 'IR', 'IRAN', 'PERSIA', 'PER_IR', 'IRN_1896'],
    common_name: 'Persia Qajar (Pre-Tricolore Costituzionale 1907)',
    historical_name: 'Stato Sublime di Persia — Dinastia Qajar (Mozaffar ad-Din Shah · 1896–6 Ott 1907)',
    valid_from: '1896-05-01',
    valid_to: '1907-10-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Early_20th_Century_Qajar_Flag.svg',
    wikidata_item_id: 'Q794',
    license: 'Public Domain',
    historical_rationale: "Drappo bianco della dinastia Qajar con Leone e Sole (Shir-o-Khorshid) senza bordi rossi, vigente sotto Mozaffar ad-Din Shah fino alle Leggi Fondamentali Supplementari del 7 ottobre 1907 che codificarono il tricolore costituzionale.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir_qajar.html',
  },
  {
    entity_id: 'IRN_1925_1932',
    match_codes: ['IRN', 'IR', 'IRAN', 'PERSIA', 'PER_IR', 'IRN_1907'],
    common_name: 'Stato Sublime / Impero di Persia (1907–1932)',
    historical_name: 'Persia Qajar & Prima Era Pahlavi — Bandiera di Stato (Costituzione 7 Ott 1907 – 1933)',
    valid_from: '1907-10-07',
    valid_to: '1932-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'State_flag_of_Persia_(1907–1933).svg',
    wikidata_item_id: 'Q794',
    license: 'Public Domain',
    historical_rationale: "Tricolore orizzontale verde pallido, bianco e rosa-rosso (1:3) con Leone e Sole d'oro (Shir-o-Khorshid), sancito dall'Art. 5 della Legge Fondamentale Supplementare del 7 ottobre 1907 durante la Rivoluzione Costituzionale Persiana (dinastia Qajar, inclusi il 1909 sotto Ahmad Shah Qajar e i primi anni Pahlavi fino al 1933).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir_1907.html',
  },
  {
    entity_id: 'XIN_1928_1933',
    match_codes: ['XIN', 'XINJIANG', 'SINKIANG'],
    common_name: 'Provincia dello Xinjiang — Gov. Jin Shuren (1928–1933)',
    historical_name: 'Xinjiang (Jin Shuren — Pre-Colpo di Stato Sheng Shicai 12 Apr 1933)',
    valid_from: '1928-07-07',
    valid_to: '1933-04-11',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_China.svg',
    wikidata_item_id: 'Q34800',
    license: 'Public Domain',
    historical_rationale: "Durante il governatorato di Jin Shuren (1928–12 aprile 1933), lo Xinjiang riconosce formalmente il vessillo della Repubblica di Cina prima dell'adozione della stella d'oro a sei punte da parte di Sheng Shicai.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-xj.html',
  },
  {
    entity_id: 'TRG_1912_1932',
    match_codes: ['TRG_1933'],
    common_name: 'Sultanato di Terengganu (1912–1932)',
    historical_name: 'Unfederated Malay States — Sultanate of Terengganu (1912–1933)',
    valid_from: '1912-01-01',
    valid_to: '1932-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Terengganu_(1912_-_1933).svg',
    wikidata_item_id: 'Q189710',
    license: 'Public Domain',
    historical_rationale: "Bandiera storica del Sultanato di Terengganu in vigore al 31 dicembre 1932 prima dell'aggiornamento grafico del 1933.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/my-tr.html',
  },
  // --- SCENARIO 31 DICEMBRE 1921 (STEP_DIC_1921 = 100) ---
  {
    entity_id: 'SOV_1921_RSFSR',
    match_codes: ['SOV', 'USSR', 'SSSR', 'URSS'],
    common_name: 'RSFS Russa (1918–1922 · Pre-URSS)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Russa (14 Apr 1918 – 29 Dic 1922 · Nessuna URSS Ancora Fondata)',
    valid_from: '1918-04-14',
    valid_to: '1922-12-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918–1925).svg',
    wikidata_item_id: 'Q2184',
    license: 'Public Domain',
    historical_rationale: "Al 31 dicembre 1921 l'URSS non esiste ancora (sarà fondata il 30 dicembre 1922): sventola la bandiera costituzionale rossa della RSFS Russa (1918–1925) con sigla dorata РСФСР nel cantone.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ru_18.html',
  },
  {
    entity_id: 'FER_1920',
    match_codes: ['FER', 'FER_1920'],
    common_name: "Repubblica dell'Estremo Oriente — FER (1920–1922)",
    historical_name: "Dal'nevostochnaya Respublika (DVR · 6 Apr 1920 – 15 Nov 1922)",
    valid_from: '1920-04-06',
    valid_to: '1922-11-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Far_Eastern_Republic.svg',
    wikidata_item_id: 'Q242211',
    license: 'CC BY-SA 3.0',
    historical_rationale: "Drappo rosso con cantone blu recante le iniziali cirilliche Д.В.Р. dello Stato cuscinetto filo-sovietico della Siberia Orientale (capitale Čita), assorbito dalla RSFS Russa solo il 15 novembre 1922.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru-dvr.html',
  },
  {
    entity_id: 'LIT_CEN_1920',
    match_codes: ['LIT_CEN', 'LIT_CEN_1920'],
    common_name: 'Repubblica della Lituania Centrale (1920–1922)',
    historical_name: 'Republika Litwy Środkowej / Vidurio Lietuvos Respublika (12 Ott 1920 – 18 Apr 1922)',
    valid_from: '1920-10-12',
    valid_to: '1922-04-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Central_Lithuania.svg',
    wikidata_item_id: 'Q190377',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con Aquila bianca polacca e Vytis lituano affiancati sullo scudo centrale dell'entità cuscinetto filo-polacca di Wilno/Vilnius (Lucjan Żeligowski), annessa dalla Polonia solo tra marzo e aprile 1922.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lt_centr.html',
  },
  {
    entity_id: 'GEO_SSR_1921',
    match_codes: ['GEO_SSR', 'GEO_SSR_1921'],
    common_name: 'RSS di Georgia (1921–1922 · Pre-TSFSR)',
    historical_name: 'Repubblica Socialista Sovietica di Georgia (25 Feb 1921 – 13 Dic 1922)',
    valid_from: '1921-02-25',
    valid_to: '1922-12-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Georgian_Soviet_Socialist_Republic_(1921–1922).svg',
    wikidata_item_id: 'Q130229',
    license: 'CC BY-SA 3.0',
    historical_rationale: "Prima bandiera della RSS di Georgia (campo rosso con sigla dorata ССРГ nel cantone), adottata dopo la sovietizzazione del 25 febbraio 1921 e rimasta in uso fino alla nascita della RSFS Transcaucasica nel 1922.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ge-1921.html',
  },
  {
    entity_id: 'ARM_SSR_1920',
    match_codes: ['ARM_SSR', 'ARM_SSR_1920'],
    common_name: "RSS d'Armenia (1920–1922 · Pre-TSFSR)",
    historical_name: "Repubblica Socialista Sovietica d'Armenia (29 Nov 1920 – 13 Dic 1922)",
    valid_from: '1920-11-29',
    valid_to: '1922-12-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_SSRA.svg',
    wikidata_item_id: 'Q132856',
    license: 'CC BY-SA 2.5',
    historical_rationale: "Bandiera rossa della RSS d'Armenia con sigla dorata ССРА nel cantone riquadrato in oro, impiegata fino alla confluenza nella RSFS Transcaucasica nel dicembre 1922.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/am-1922.html',
  },
  {
    entity_id: 'AZE_SSR_1921',
    match_codes: ['AZE_SSR', 'AZE_SSR_1921'],
    common_name: "RSS d'Azerbaigian (1921–1922 · Pre-TSFSR)",
    historical_name: "Repubblica Socialista Sovietica d'Azerbaigian (19 Mag 1921 – 13 Dic 1922)",
    valid_from: '1921-05-19',
    valid_to: '1922-12-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1921–1922).svg',
    wikidata_item_id: 'Q131337',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa della RSS d'Azerbaigian con cantone verde recante la sigla araba ا.آ.ش.ج, in vigore dalla Costituzione del maggio 1921 fino alla nascita della RSFS Transcaucasica nel dicembre 1922.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/az-1921.html',
  },
  {
    entity_id: 'PRIAMURYE_1921',
    match_codes: ['PRIAMURYE', 'PRIAMURYE_1921'],
    common_name: "Governo Provvisorio dell'Amur (Vladivostok 1921–1922)",
    historical_name: "Governo Provvisorio del Priamur'e — Fazione Bianca Merkulov (26 Mag 1921 – 25 Ott 1922)",
    valid_from: '1921-05-26',
    valid_to: '1922-10-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russia.svg',
    wikidata_item_id: 'Q2366477',
    license: 'Public Domain',
    historical_rationale: "Il Governo Provvisorio bianco dei fratelli Merkulov a Vladivostok e nel Primor'e (appoggiato dall'occupazione giapponese) adottò il tradizionale tricolore bianco-blu-rosso russo fino alla ritirata dell'ottobre 1922.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru-priam.html',
  },
  {
    entity_id: 'IRE_1919_DAIL',
    match_codes: ['IRE', 'IE', 'IRL', 'IRE_1919'],
    common_name: 'Irlanda — Dáil Éireann / Tricolore Repubblicano (1919–1922)',
    historical_name: 'Repubblica Irlandese / Trattato Anglo-Irlandese pre-ratifica (21 Gen 1919 – 5 Dic 1922)',
    valid_from: '1919-01-21',
    valid_to: '1922-12-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ireland.svg',
    wikidata_item_id: 'Q27',
    license: 'Public Domain',
    historical_rationale: "Al 31 dicembre 1921 lo Stato Libero d'Irlanda non è ancora in vigore (Trattato firmato il 6 dic 1921 ma non ancora ratificato dal Dáil): il tricolore verde-bianco-arancione sventola come vessillo del movimento repubblicano irlandese.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ie.html',
  },
  // --- SCENARIO 31 DICEMBRE 1922 (STEP_DIC_1922 = 99) ---
  {
    entity_id: 'SOV_1922_PREFLAG',
    match_codes: ['SOV', 'USSR', 'SSSR', 'URSS'],
    common_name: 'URSS — Pre-Bandiera Federale (Dic 1922 – Nov 1923)',
    historical_name: 'Unione delle Repubbliche Socialiste Sovietiche (30 Dic 1922 – 11 Nov 1923 · Insegna transitoria RSFSR 1918–1925)',
    valid_from: '1922-12-30',
    valid_to: '1923-11-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918–1925).svg',
    wikidata_item_id: 'Q15180',
    license: 'Public Domain',
    historical_rationale: "Al 31 dicembre 1922 (un giorno dopo la fondazione dell'URSS), l'Unione non aveva ancora adottato una bandiera federale propria (la prima insegna unionale verrà adottata solo il 12 novembre 1923): viene quindi impiegata la bandiera costituzionale della RSFS Russa (1918–1925) come insegna transitoria.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-1923.html',
  },
  {
    entity_id: 'TUR_1922_GNA',
    match_codes: ['TUR', 'TR', 'TURKEY', 'TURCHIA'],
    common_name: 'Turchia — GNA di Ankara / Califfato (Pre-Repubblica 1923)',
    historical_name: 'Grande Assemblea Nazionale di Turchia / Califfato (post-abolizione Sultanato 1° Nov 1922 – 28 Ott 1923)',
    valid_from: '1844-01-01',
    valid_to: '1923-10-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ottoman_Empire_(1844–1922).svg',
    wikidata_item_id: 'Q12560',
    license: 'Public Domain',
    historical_rationale: "Dopo l'abolizione del Sultanato ottomano (1° novembre 1922), la Grande Assemblea Nazionale di Ankara e il Califfato di Abdülmecid II conservarono la tradizionale bandiera rossa con mezzaluna e stella del 1844 fino alla proclamazione della Repubblica di Turchia (29 ottobre 1923).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tr.html',
  },
  {
    entity_id: 'EGY_1882',
    match_codes: ['EGY_1882', 'EGY', 'EG', 'EGYPT', 'EGITTO'],
    common_name: "Chedivato d'Egitto — Bandiera Rossa (1882–18 Dic 1914)",
    historical_name: "Chedivato d'Egitto — Bandiera Khediviale a Una Mezzaluna e Una Stella (Pre-Sultanato)",
    valid_from: '1882-01-01',
    valid_to: '1914-12-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Egypt_(1844-1867).svg',
    wikidata_item_id: 'Q189729',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con una sola mezzaluna bianca e una sola stella bianca a cinque punte in uso nel Chedivato d'Egitto (formalmente sotto sovranità ottomana de iure ma occupato de facto dal Regno Unito) fino al 18 dicembre 1914; la bandiera a tre mezzelune e tre stelle (EGY_1914) entrò in vigore con la proclamazione del Sultanato d'Egitto il 19 dicembre 1914.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg_1882.html',
  },
  {
    entity_id: 'EGY_1914',
    match_codes: ['EGY_1914', 'EGY', 'EG', 'EGYPT', 'EGITTO'],
    common_name: "Regno d'Egitto — Bandiera Rossa (1882–1923)",
    historical_name: "Regno d'Egitto — Insegna Rossa a Tre Mezzelune Bianche (usata fino al 9 Dic 1923)",
    valid_from: '1914-12-19',
    valid_to: '1923-12-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Egypt_flag_1882.svg',
    wikidata_item_id: 'Q189729',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con tre mezzelune e stelle bianche a cinque punte in uso nel Regno d'Egitto dopo la dichiarazione unilaterale britannica del 28 febbraio 1922; la celebre bandiera verde con mezzaluna e tre stelle sarà adottata solo con Decreto Reale del 10 dicembre 1923.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/eg_1882.html',
  },
  {
    entity_id: 'MEMEL_1920',
    match_codes: ['MEMEL', 'MEMEL_1920', 'KLAIPEDA', 'MEMELLAND'],
    common_name: 'Territorio di Memel / Klaipėda (1920–1923)',
    historical_name: 'Territorio di Memel (Mandato della Società delle Nazioni · Alto Commissario Francese)',
    valid_from: '1920-02-15',
    valid_to: '1923-01-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Klaipėda_Region.svg',
    wikidata_item_id: 'Q626067',
    license: 'Public Domain',
    historical_rationale: "Bicolore orizzontale giallo-rosso con stemma cittadino del Territorio di Memel/Klaipėda, amministrato da un Alto Commissario francese (Gabriel Jean Petisné) per conto della Società delle Nazioni fino alla rivolta e annessione lituana del gennaio 1923.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/lt-memel.html',
  },
  // --- SCENARIO 31 DICEMBRE 1923 (STEP_DIC_1923 = 98) ---
  {
    entity_id: 'SOV_1923',
    match_codes: ['SOV_1923', 'SOV', 'USSR', 'SSSR', 'URSS'],
    common_name: 'Unione Sovietica (Nov 1923 – Apr 1924)',
    historical_name: 'Unione delle Repubbliche Socialiste Sovietiche — Decreto 12 Nov 1923 (Pre-Costituzione 1924)',
    valid_from: '1923-11-12',
    valid_to: '1924-04-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Soviet_Union_(1924).svg',
    wikidata_item_id: 'Q15180',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa dell'URSS adottata il 12 novembre 1923 con falce e martello dorati e stella rossa bordata d'oro nel cantone, prima della standardizzazione geometrica definitiva del 18 aprile 1924.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-1923.html',
  },
  {
    entity_id: 'FIUME_1920',
    match_codes: ['FIUME', 'FIUME_1920', 'FREE_STATE_OF_FIUME'],
    common_name: 'Stato libero di Fiume (1920–1924)',
    historical_name: 'Stato libero di Fiume / Fiumei Szabadállam / Freistaat Fiume / Slobodna Država Rijeka (12 Nov 1920 – 22 Feb 1924)',
    valid_from: '1919-09-12',
    valid_to: '1924-02-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Free_State_of_Fiume.svg',
    wikidata_item_id: 'Q47488',
    license: 'Public Domain',
    historical_rationale: 'Tricolore orizzontale cremisi-giallo-blu (amaranto #AD0031, giallo oro #FFDE18, blu #006BAD; proporzioni 2:3) dello Stato libero di Fiume (~28 km²: Corpus Separatum + corridoio costiero Preluca–Cantrida; stemma ufficiale con aquila bicipite nera su scudo cremisi: Coat_of_arms_of_the_Free_State_of_Fiume.svg, CC0). Formalmente ancora vigente al 31 dicembre 1923 sotto il governatorato militare italiano di Gaetano Giardino (17 set 1923 – 16 mar 1924; pres. eletto Riccardo Zanella in esilio a Kraljevica dopo il golpe fascista del 3 mar 1922) fino al Trattato di Roma (27 gen / R.D.L. 22 feb 1924 n. 211).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr-rijek.html',
  },
  {
    entity_id: 'GRE_1863',
    match_codes: ['GRE_1863', 'GRE', 'GRC', 'GR', 'GREECE', 'GRECIA'],
    common_name: 'Regno di Grecia (1863–1924)',
    historical_name: 'Regno di Grecia — Bandiera di Stato con Corona Reale (1863 – 24 Mar 1924)',
    valid_from: '1863-10-30',
    valid_to: '1924-03-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'State_Flag_of_Greece_(1863-1924_and_1935-1973).svg',
    wikidata_item_id: 'Q209065',
    license: 'Public Domain',
    historical_rationale: 'Bandiera azzurra con croce bianca e corona reale del Regno di Grecia, ancora in vigore al 31 dicembre 1923 prima della proclamazione della Seconda Repubblica Ellenica (25 marzo 1924).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr_1863.html',
  },
  {
    entity_id: 'MON_1921',
    match_codes: ['MON_1921', 'MON', 'MN', 'MNG', 'MONGOLIA'],
    common_name: 'Mongolia — Bogd Khanato / Governo Rivoluzionario (1921–1924)',
    historical_name: 'Mongolia Esterna — Insegna Pre-Repubblica Popolare (11 Lug 1921 – 25 Nov 1924)',
    valid_from: '1921-07-11',
    valid_to: '1924-11-25',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mongolia_(1921–1924).svg',
    wikidata_item_id: 'Q212422',
    license: 'Public Domain',
    historical_rationale: 'Bandiera rossa del Governo Popolare mongolo sotto sovranità nominale del Bogd Khan (Urga), sostituita il 26 novembre 1924 dalla bandiera della Repubblica Popolare di Mongolia con Soyombo.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn_1921.html',
  },
  // --- SCENARIO 31 DICEMBRE 1920 (STEP_DIC_1920 = 101) ---
  {
    entity_id: 'GEO_1918',
    match_codes: ['GEO_DR', 'GEO_1918', 'DR_GEORGIA'],
    common_name: 'Repubblica Democratica di Georgia (1918–1921)',
    historical_name: 'Sakartvelos Demokratiuli Respublika — Bandiera Nazionale (26 Mag 1918 – 25 Feb 1921)',
    valid_from: '1918-05-26',
    valid_to: '1921-02-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Georgia_(1918–1921).svg',
    wikidata_item_id: 'Q149370',
    license: 'Public Domain',
    historical_rationale: 'Bandiera bordeaux con cantone bicolore nero e bianco della Repubblica Democratica di Georgia, ancora pienamente indipendente al 31 dicembre 1920 (inclusa Batumi evacuata dai britannici nel luglio 1920; sovietizzata solo il 25 febbraio 1921).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ge-1918.html',
  },
  {
    entity_id: 'HAIL_1920',
    match_codes: ['HAIL', 'HAIL_1920', 'JABAL_SHAMMAR'],
    common_name: "Emirato del Jabal Shammar (Ha’il · 1835–1921)",
    historical_name: "Emirato Rashidi di Ha’il — Bandiera Rossa con Mezzaluna e Stella d’Oro",
    valid_from: '1835-01-01',
    valid_to: '1921-11-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Emirate_of_Ha'il.svg",
    wikidata_item_id: 'Q1463532',
    license: 'CC BY-SA 3.0',
    historical_rationale: "Insegna rossa con mezzaluna e stella dorata a otto punte dell’Emirato del Jabal Shammar (dinastia Al Rashid, capitale Ha’il), ancora indipendente al 31 dicembre 1920 fino alla conquista saudita del 2 novembre 1921.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa-jsh.html',
  },
  {
    entity_id: 'GILAN_1920',
    match_codes: ['GILAN', 'GILAN_1920', 'PSSR'],
    common_name: 'Repubblica Socialista Sovietica di Gilan (1920–1921)',
    historical_name: 'RSS Persiana di Gilan — Bandiera Rossa con Iscrizione Kaveh (Rasht)',
    valid_from: '1920-06-05',
    valid_to: '1921-10-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Persian_Socialist_Soviet_Republic.svg',
    wikidata_item_id: 'Q1069546',
    license: 'CC BY-SA 3.0',
    historical_rationale: 'Bandiera rossa con la scritta persiana nera «Kaveh» (کاوه) della Repubblica Socialista Sovietica di Gilan guidata da Mirza Kuchik Khan a Rasht, attiva dal giugno 1920 fino alla liquidazione autunnale del 1921.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ir_gilan.html',
  },
  {
    entity_id: 'AZE_SSR_1920',
    match_codes: ['AZE_SSR', 'AZE_SSR_1920'],
    common_name: "RSS d'Azerbaigian (Apr 1920 – Mag 1921)",
    historical_name: 'Azərbaycan Sovet Sosialist Respublikası — Prima Bandiera Sovietica (1920–1921)',
    valid_from: '1920-04-28',
    valid_to: '1921-05-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1920–1921).svg',
    wikidata_item_id: 'Q131337',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera della Repubblica Socialista Sovietica d’Azerbaigian (campo rosso con mezzaluna e stella bianca nel cantone), adottata dopo la sovietizzazione del 28 aprile 1920 e sostituita il 19 maggio 1921 dal modello con scritta «ASSR» verde.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-az_h.html',
  },
  {
    entity_id: 'CAN_1868',
    match_codes: ['CAN_1868', 'CAN'],
    common_name: 'Dominion del Canada — Red Ensign 1868–1921',
    historical_name: 'Canadian Red Ensign (1868 – 20 Nov 1921 · Stemma Pre-1921)',
    valid_from: '1868-05-26',
    valid_to: '1921-11-20',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Canadian_Red_Ensign_(1868–1921).svg',
    wikidata_item_id: 'Q1617635',
    license: 'Public Domain',
    historical_rationale: 'Canadian Red Ensign pre-1921 con lo scudo composito delle province canadesi originarie, in uso fino al proclama reale di Re Giorgio V del 21 novembre 1921 che introdusse il nuovo stemma con le foglie d’acero.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ca-1868.html',
  },
  {
    entity_id: 'AFG_1919',
    match_codes: ['AFG_1919', 'AFG'],
    common_name: "Emirato dell'Afghanistan (1919–1921)",
    historical_name: "Emirato d’Afghanistan — Bandiera Nera con Stemma Reale (1919–1921)",
    valid_from: '1919-08-19',
    valid_to: '1921-06-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1919–1921).svg',
    wikidata_item_id: 'Q41428',
    license: 'Public Domain',
    historical_rationale: "Drappo nero dell’Emirato dell’Afghanistan con emblema reale bianco inscritto in stella radiante a otto punte, adottato dopo il Trattato di Rawalpindi (1919) e sostituito nel 1921 dalla variante con ottagramma geometrico.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1919.html',
  },
  {
    entity_id: 'NEJD_1913',
    match_codes: ['NEJD_1913', 'SAU'],
    common_name: 'Emirato del Nejd e Hasa (1902–1921)',
    historical_name: 'Emirato del Nejd / Nejd e Hasa — Bandiera Verde con Shahada, Spade Incrociate e Banda Bianca',
    valid_from: '1902-01-15',
    valid_to: '1921-08-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Emirate_of_Nejd_and_Hasa.svg',
    wikidata_item_id: 'Q2586431',
    license: 'CC BY-SA 3.0',
    historical_rationale: 'Bandiera verde con Shahada bianca, due spade incrociate e striscia bianca al battente dell’Emirato del Nejd e Hasa guidato da Ibn Saud al 31 dicembre 1920, prima dell’assunzione del titolo di Sultanato del Nejd (agosto 1921).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa-hist.html',
  },
  {
    entity_id: 'LIE_1852',
    match_codes: ['LIE_1852', 'LIE'],
    common_name: 'Principato del Liechtenstein (1852–1921)',
    historical_name: 'Fürstentum Liechtenstein — Bicolore Verticale Rosso-Blu (1852 – 4 Ott 1921)',
    valid_from: '1852-01-01',
    valid_to: '1921-10-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Liechtenstein_(1852–1921).svg',
    wikidata_item_id: 'Q160602',
    license: 'Public Domain',
    historical_rationale: 'Bandiera bicolore a bande verticali rossa e blu del Principato del Liechtenstein in vigore fino alla Costituzione del 5 ottobre 1921, che introdusse le bande orizzontali blu sopra e rosso sotto.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/li-1852.html',
  },
  {
    entity_id: 'KUW_1914',
    match_codes: ['KUW_1914'],
    common_name: 'Sceiccato del Kuwait (1914–1921)',
    historical_name: 'Kuwait — Bandiera Rossa con Scritta Araba كويت (1914–1921)',
    valid_from: '1914-12-14',
    valid_to: '1921-02-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Kuwait_(1914-1921).svg',
    wikidata_item_id: 'Q165629',
    license: 'CC BY-SA 4.0',
    historical_rationale: 'Bandiera rossa recante il nome arabo «Kuwait» (كويت) in bianco, adottata nel 1914 sotto protettorato britannico per evitare confusioni con la bandiera ottomana e usata fino all’aggiunta della Shahada nel 1921.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kw_hist.html',
  },
  {
    entity_id: 'CHI_1920_CANTON',
    match_codes: ['CHI', 'CHI_1920_CANTON'],
    common_name: 'Governo di Canton — Protezione Costituzionale (1917–1921)',
    historical_name: 'Zhonghua Minguo (Governo di Canton pre-5 Mag 1921 — Bandiera a Cinque Colori)',
    valid_from: '1917-09-01',
    valid_to: '1921-05-04',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_China_(1912–1928).svg',
    wikidata_item_id: 'Q13426199',
    license: 'Public Domain',
    historical_rationale: 'Bandiera a cinque colori impiegata dal movimento di Protezione Costituzionale a Canton al 31 dicembre 1920: Sun Yat-sen adotterà ufficialmente «Cielo Blu, Sole Bianco e Terra Interamente Rossa» solo il 5 maggio 1921.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1912.html',
  },
  {
    entity_id: 'BUKHARA_1921',
    match_codes: ['BUKHARA', 'BUKHARA_1921', 'BPSR'],
    common_name: 'Repubblica Sovietica Popolare di Bukhara (1920–1924)',
    historical_name: 'Bukharan People’s Soviet Republic — BPSR (8 Ott 1920 – 19 Set 1924)',
    valid_from: '1920-10-08',
    valid_to: '1924-09-19',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Bukharan_People's_Soviet_Republic.svg",
    wikidata_item_id: 'Q1001916',
    license: 'Public Domain',
    historical_rationale: "Bandiera bicolore verde-rossa con mezzaluna, stella e iscrizione dorata della Repubblica Sovietica Popolare di Bukhara, ancora entità separata dall'URSS fino alla delimitazione nazionale dell'ottobre 1924.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-bu.html',
  },
  {
    entity_id: 'KHOREZM_1923',
    match_codes: ['KHOREZM', 'KHOREZM_1923', 'KHSSR'],
    common_name: 'Repubblica Socialista Sovietica di Khorezm (1923–1924)',
    historical_name: 'Khorezm Socialist Soviet Republic — KhSSR (Ott 1923 – Ott 1924)',
    valid_from: '1920-04-26',
    valid_to: '1924-10-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Khiva_1920-1923.svg',
    wikidata_item_id: 'Q1062004',
    license: 'Public Domain',
    historical_rationale: "Vessillo della Repubblica Sovietica di Khorezm (elevata a RSS nell'ottobre 1923), rimasta separata dall'URSS fino alla delimitazione nazionale dell'Asia Centrale nell'ottobre 1924.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-kh.html',
  },
  {
    entity_id: 'IRQ_1921',
    match_codes: ['IRQ_1921', 'IRQ', 'IQ', 'IRAQ'],
    common_name: "Regno d'Iraq (1921–1924)",
    historical_name: "Regno Hascemita d'Iraq — Bandiera Pre-22 Mar 1924 (23 Ago 1921 – 21 Mar 1924)",
    valid_from: '1921-08-23',
    valid_to: '1924-03-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Arab_Federation.svg',
    wikidata_item_id: 'Q149805',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera del Regno d'Iraq sotto mandato britannico (tricolore hascemita nero-bianco-verde con triangolo rosso liscio privo di stelle, identico al disegno successivamente riutilizzato dalla Federazione Araba del 1958), in vigore dal 23 agosto 1921 fino all'introduzione del modello a due stelle eptagonali nel 1924.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/iq_1921.html',
  },
  // --- SCENARIO 31 OTTOBRE 1918 (STEP_OTT_1918 = 104) ---
  {
    entity_id: 'AHE_1869',
    match_codes: ['AHE', 'AUSTRIA_HUNGARY', 'AHE_1869', 'KUK', 'IMPERO_AUSTRO_UNGARICO'],
    common_name: 'Impero Austro-Ungarico (1869–1918)',
    historical_name: 'Österreich-Ungarn — Insegna Civile Duale (6 Mar 1869 – 31 Ott 1918)',
    valid_from: '1869-03-06',
    valid_to: '1918-10-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Austria-Hungary_(1869-1918).svg',
    license: 'Public Domain',
    historical_rationale: 'Insegna duale austro-ungarica ancora rappresentativa della Monarchia asburgica alla vigilia dell’Armistizio di Villa Giusti (3 novembre 1918) e della rinuncia di Carlo I (11 novembre 1918).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ah-civil.html',
  },
  {
    entity_id: 'HABSBURG_1804',
    match_codes: ['HABSBURG_1804', 'CISLEITHANIA'],
    common_name: 'Monarchia Asburgica — Bandiera Imperiale (1804–1918)',
    historical_name: 'Kaisertum Österreich / Cisleitania — Nero-Oro Asburgico (1804 – 11 Nov 1918)',
    valid_from: '1804-08-11',
    valid_to: '1918-11-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Habsburg_Monarchy.svg',
    license: 'Public Domain',
    historical_rationale: 'Storico bicolore nero-giallo della dinastia asburgica e della Cisleitania austriaca rimasto formalmente in vigore fino alla fine della monarchia l’11 novembre 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/at_emp.html',
  },
  {
    entity_id: 'AZE_1918_JUN',
    match_codes: ['AZE_DR', 'AZE_1918_JUN', 'DR_AZERBAIJAN'],
    common_name: 'Repubblica Democratica d’Azerbaigian — 1ª Bandiera Rossa (Giu–Nov 1918)',
    historical_name: 'Repubblica Democratica d’Azerbaigian — Campo Rosso con Mezzaluna e Stella a 8 Punte (21 Giu – 8 Nov 1918)',
    valid_from: '1918-06-21',
    valid_to: '1918-11-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Democratic_Republic_of_Azerbaijan_(1918).svg',
    license: 'CC BY-SA 3.0',
    historical_rationale: 'Prima bandiera ufficiale della Repubblica Democratica d’Azerbaigian (campo rosso con mezzaluna bianca e stella bianca a otto punte), in vigore dal 21 giugno fino all’8 novembre 1918; il celebre tricolore azzurro-rosso-verde sarà adottato solo il 9 novembre 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/az-1918.html',
  },
  {
    entity_id: 'SHS_1918',
    match_codes: ['SHS', 'SHS_1918', 'STATE_OF_SHS', 'STATO_SHS'],
    common_name: 'Stato degli Sloveni, Croati e Serbi (29 Ott – 1° Dic 1918)',
    historical_name: 'Država Slovenaca, Hrvata i Srba — Zagabria (29 Ott – 1° Dic 1918)',
    valid_from: '1918-10-29',
    valid_to: '1918-12-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_State_of_Slovenes,_Croats_and_Serbs.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore provvisorio dello Stato SHS proclamato a Zagabria il 29 ottobre 1918 (prima dell’unione con il Regno di Serbia nel Regno SCS il 1° dicembre 1918).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hr-1918.html',
  },
  {
    entity_id: 'SER_1882',
    match_codes: ['SER', 'SER_1882', 'KINGDOM_OF_SERBIA', 'REGNO_DI_SERBIA'],
    common_name: 'Regno di Serbia (1882–1918)',
    historical_name: 'Kraljevina Srbija — Tricolore Nazionale (1882 – 30 Nov 1918)',
    valid_from: '1882-03-06',
    valid_to: '1918-11-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Civil_Flag_of_Serbia.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore rosso-blu-bianco del Regno di Serbia (Re Pietro I / Principe Reggente Alessandro), in vigore fino alla nascita del Regno SCS il 1° dicembre 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/rs-1882.html',
  },
  {
    entity_id: 'UKR_HETMAN_1918',
    match_codes: ['UKR_HETMAN', 'UKR_HETMAN_1918', 'HETMANATE', 'UKRAINIAN_STATE'],
    common_name: 'Stato Ucraino — Etmanato (1918)',
    historical_name: 'Ukraïnska Deržava — Etmanato di Pavlo Skoropadskyi (29 Apr – 14 Dic 1918)',
    valid_from: '1918-04-29',
    valid_to: '1918-12-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ukrainian_State.svg',
    license: 'Public Domain',
    historical_rationale: 'Bicolore azzurro sopra giallo adottato dallo Stato Ucraino (Etmanato filo-tedesco di Pavlo Skoropadskyi) dal 29 aprile fino alla restaurazione dell’UNR il 14 dicembre 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ua-1918.html',
  },
  {
    entity_id: 'HUN_1915_KINGDOM',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'HUN_1915_KINGDOM'],
    common_name: 'Regno d’Ungheria — Rivoluzione delle Astrie (1915 – 15 Nov 1918)',
    historical_name: 'Magyar Királyság — Tricolore con Stemma Coronato (6 Nov 1915 – 15 Nov 1918)',
    valid_from: '1915-11-06',
    valid_to: '1918-11-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary_(1915-1918,_1919-1946).svg',
    license: 'Public Domain',
    historical_rationale: 'Al 31 ottobre 1918 (giorno della Rivoluzione delle Astrie e nomina di Mihály Károlyi a PM) il Regno d’Ungheria non ha ancora proclamato la Repubblica Popolare (16 novembre 1918): resta formalmente in vigore il tricolore con stemma coronato.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu-1915.html',
  },
  {
    entity_id: 'POL_REGENCY_1918',
    match_codes: ['POL', 'PL', 'POLAND', 'POL_REGENCY_1918'],
    common_name: 'Regno di Polonia — Consiglio Provvisorio / Reggenza (Nov 1916–Nov 1918)',
    historical_name: 'Królestwo Polskie — Bicolore Bianco-Rosso (5 Nov 1916 – 10 Nov 1918)',
    valid_from: '1916-11-05',
    valid_to: '1918-11-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland.svg',
    license: 'Public Domain',
    historical_rationale: 'Bicolore bianco-rosso della Polonia proclamata dal Consiglio di Reggenza (7 ottobre 1918) e assunta dalla Commissione di Liquidazione di Cracovia (31 ottobre 1918), prima del rientro di Piłsudski il 10 novembre.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl-1918.html',
  },
  // --- SCENARIO 31 DICEMBRE 1918 (STEP_DIC_1918 = 103) ---
  {
    entity_id: 'GER_1871',
    match_codes: ['GER', 'DE', 'GERMANY', 'GER_1871', 'GERMAN_EMPIRE'],
    common_name: 'Impero Tedesco / Repubblica Provvisoria (1871–1919)',
    historical_name: 'Deutsches Reich — Tricolore Nero-Bianco-Rosso (16 Apr 1871 – 10 Ago 1919)',
    valid_from: '1871-04-16',
    valid_to: '1919-08-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_German_Empire.svg',
    license: 'Public Domain',
    historical_rationale: 'Al 31 dicembre 1918, anche dopo la proclamazione della repubblica di Ebert (9 novembre 1918), non è stata ancora promulgata la Costituzione di Weimar (11 agosto 1919): resta formalmente in vigore il tricolore imperiale nero-bianco-rosso.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/de1871.html',
  },
  {
    entity_id: 'AFG_1901',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'AFG_1901'],
    common_name: 'Emirato dell’Afghanistan (1901–1919)',
    historical_name: 'Emirato dell’Afghanistan — Emiro Habibullah Khan (1901 – 18 Ago 1919)',
    valid_from: '1901-10-03',
    valid_to: '1919-08-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1901–1919).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera nera con stemma bianco del mihrab/minbar tra ghirlande dell’Emirato dell’Afghanistan sotto Habibullah Khan, ancora privo dell’indipendenza estera (Trattato di Rawalpindi solo l’8 agosto 1919).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1901.html',
  },
  {
    entity_id: 'HUN_1918',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'HUN_1918'],
    common_name: 'Repubblica Popolare d’Ungheria (1918–1919)',
    historical_name: 'Magyar Népköztársaság — Governo Károlyi (16 Nov 1918 – 20 Mar 1919)',
    valid_from: '1918-11-16',
    valid_to: '1919-03-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary_(1918–1919).svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore rosso-bianco-verde con lo stemma di Kossuth privo della corona reale di Santo Stefano adottato dalla prima Repubblica Popolare d’Ungheria guidata da Mihály Károlyi dopo la Rivoluzione dei Crisantemi.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu-1918.html',
  },
  {
    entity_id: 'POL_1918',
    match_codes: ['POL', 'PL', 'POLAND', 'POL_1918'],
    common_name: 'Seconda Repubblica di Polonia (1918–1919)',
    historical_name: 'Rzeczpospolita Polska — Bicolore Bianco-Rosso 5:8 (11 Nov 1918 – 31 Lug 1919)',
    valid_from: '1918-11-11',
    valid_to: '1919-07-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland.svg',
    license: 'Public Domain',
    historical_rationale: 'Bicolore nazionale polacco bianco-rosso in uso dalla rinascita dello Stato polacco (11 novembre 1918, Józef Piłsudski) prima della codifica legislativa del 1° agosto 1919.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl-1919.html',
  },
  {
    entity_id: 'AUS_1918',
    match_codes: ['AUS', 'AT', 'AUSTRIA', 'AUS_1918'],
    common_name: 'Repubblica d’Austria Tedesca (1918–1919)',
    historical_name: 'Republik Deutschösterreich — Bicolore/Tricolore Rosso-Bianco-Rosso (12 Nov 1918 – 20 Ott 1919)',
    valid_from: '1918-11-12',
    valid_to: '1919-10-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Austria.svg',
    license: 'Public Domain',
    historical_rationale: 'Fascia rosso-bianco-rossa ripristinata dalla Repubblica d’Austria Tedesca proclamata il 12 novembre 1918 (Cancelliere Karl Renner), prima del Trattato di Saint-Germain e del cambio di denominazione ufficiale.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/at_1918.html',
  },
  {
    entity_id: 'ISL_1918',
    match_codes: ['ICE', 'ISL', 'ICELAND', 'ISL_1918'],
    common_name: 'Regno d’Islanda (1918–1944)',
    historical_name: 'Konungsríkið Ísland — Unione Personale con la Danimarca (1° Dic 1918 – 16 Giu 1944)',
    valid_from: '1918-12-01',
    valid_to: '1944-06-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Iceland_(1918–1944).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera del Regno d’Islanda in unione personale con la corona danese (Cristiano X), divenuto Stato sovrano con l’Atto d’Unione entrato in vigore il 1° dicembre 1918, prima della Repubblica del 1944.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/is_1918.html',
  },
  {
    entity_id: 'UKR_UNR_1918',
    match_codes: ['UKR_UNR', 'UKR_UNR_1918', 'UNR', 'UPR'],
    common_name: 'Repubblica Popolare Ucraina — UNR (1918–1920)',
    historical_name: 'Ukraïnska Narodna Respublika — Direttorio Vynnyčenko / Petljura (Dic 1918)',
    valid_from: '1918-01-22',
    valid_to: '1920-11-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ukraine.svg',
    license: 'Public Domain',
    historical_rationale: 'Bicolore nazionale blu-giallo della Repubblica Popolare Ucraina (UNR), restaurata a Kiev nel dicembre 1918 dopo il crollo dell’Etmanato filo-tedesco di Pavlo Skoropadsky.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ua-1918.html',
  },
  {
    entity_id: 'ZUNR_1918',
    match_codes: ['ZUNR', 'ZUNR_1918', 'WUPR'],
    common_name: 'Repubblica Popolare dell’Ucraina Occidentale — ZUNR (1918–1919)',
    historical_name: 'Zakhidno-Ukraïnska Narodna Respublika — Galizia Orientale (1° Nov 1918 – Lug 1919)',
    valid_from: '1918-11-01',
    valid_to: '1919-07-18',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_West_Ukrainian_People's_Republic.svg",
    license: 'Public Domain',
    historical_rationale: 'Bicolore azzurro cielo e giallo della Repubblica Popolare dell’Ucraina Occidentale (ZUNR, Yevhen Petrushevych), proclamata in Galizia orientale il 1° novembre 1918 e impegnata nella guerra contro la Polonia per Lwów.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ua-wupr.html',
  },
  {
    entity_id: 'MON_1911',
    match_codes: ['MON', 'MNG', 'MONGOLIA', 'MON_1911'],
    common_name: 'Bogd Khanato di Mongolia (1911–1921)',
    historical_name: 'Mongolia Esterna Autonoma — Bogd Khan (29 Dic 1911 – 1921)',
    valid_from: '1911-12-29',
    valid_to: '1921-07-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mongolia_(1911-1921).svg',
    license: 'Public Domain',
    historical_rationale: 'Stendardo giallo-cremisi a tre code con simbolo Soyombo del Bogd Khanato di Mongolia Esterna autonoma (non ancora rioccupata dal governo cinese Beiyang fino al novembre 1919).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn-1911.html',
  },
  {
    entity_id: 'DON_1918',
    match_codes: ['DON_REP', 'DON_1918', 'DON_REPUBLIC'],
    common_name: 'Repubblica del Don — Grande Armata del Don (1918–1920)',
    historical_name: 'Vsevelikoe Vojsko Donskoe — Atamano Pëtr Krasnov (4 Mag 1918 – 1920)',
    valid_from: '1918-05-04',
    valid_to: '1920-03-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Don_Cossacks.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore blu-giallo-rosso della Grande Armata del Don proclamata a Novočerkassk sotto l’atamano Pëtr Krasnov, distinta dall’Armata dei Volontari di Denikin fino alla fusione formale nell’AFSR l’8 gennaio 1919.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru-don.html',
  },
  // --- SCENARIO 31 DICEMBRE 1919 (STEP_DIC_1919 = 102) ---
  {
    entity_id: 'CZE_1918',
    match_codes: ['CZE', 'CS', 'CZ', 'CZECHOSLOVAKIA', 'CZE_1918'],
    common_name: 'Cecoslovacchia (Bicolore Boemo 1918–1920)',
    historical_name: 'Repubblica Cecoslovacca — Bicolore Bianco-Rosso di Boemia (28 Ott 1918 – 29 Mar 1920)',
    valid_from: '1918-10-28',
    valid_to: '1920-03-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bohemia.svg',
    license: 'Public Domain',
    historical_rationale: 'Fino al 30 marzo 1920 la Cecoslovacchia utilizza ufficialmente il bicolore bianco-rosso della Boemia privo del triangolo blu (introdotto solo con la legge n. 252/1920 Sb.).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cs-1918.html',
  },
  {
    entity_id: 'FIN_1918',
    match_codes: ['FIN', 'FI', 'FINLAND', 'FIN_1918'],
    common_name: 'Finlandia (Croce Azzurra 1918–1920)',
    historical_name: 'Repubblica / Regno di Finlandia — Bandiera Nazionale Azzurra (29 Mag 1918 – 17 Feb 1920)',
    valid_from: '1918-05-29',
    valid_to: '1920-02-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Finland_(1918-1920).svg',
    license: 'Public Domain',
    historical_rationale: 'Croce nordica azzurro chiaro su campo bianco in vigore dal 29 maggio 1918 al 17 febbraio 1920 prima della standardizzazione cromatica blu scuro.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/fi_1918.html',
  },
  {
    entity_id: 'ARM_DR_1918',
    match_codes: ['ARM_DR', 'ARM_DR_1918', 'FIRST_REPUBLIC_ARMENIA'],
    common_name: 'Prima Repubblica d’Armenia (1918–1920)',
    historical_name: 'Repubblica d’Armenia — Tricolore Rosso-Blu-Arancione (1918 – 2 Dic 1920)',
    valid_from: '1918-05-28',
    valid_to: '1920-12-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Armenia_(1918–1922).svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore della Prima Repubblica d’Armenia indipendente (Erevan, Alexander Khatisian) prima della sovietizzazione del 29 novembre–2 dicembre 1920.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/am-1918.html',
  },
  {
    entity_id: 'AZE_DR_1918',
    match_codes: ['AZE_DR', 'AZE_DR_1918', 'DR_AZERBAIJAN'],
    common_name: 'Repubblica Democratica d’Azerbaigian (1918–1920)',
    historical_name: 'Repubblica Democratica d’Azerbaigian — Tricolore Azzurro-Rosso-Verde (9 Nov 1918 – 28 Apr 1920)',
    valid_from: '1918-11-09',
    valid_to: '1920-04-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Azerbaijan_(1918–1920).svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore azzurro-rosso-verde con mezzaluna e stella a otto punte adottato il 9 novembre 1918 fino all’invasione dell’XI Armata sovietica il 28 aprile 1920.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/az-1918.html',
  },
  {
    entity_id: 'BUKHARA_EMIR',
    match_codes: ['BUKHARA_EMIR', 'EMIRATE_OF_BUKHARA'],
    common_name: 'Emirato di Bukhara (1919)',
    historical_name: 'Emirato di Bukhara — Stendardo dell’Emiro Alim Khan (pre-Set 1920)',
    valid_from: '1885-01-01',
    valid_to: '1920-09-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Emirate_of_Bukhara.svg',
    license: 'Public Domain',
    historical_rationale: 'Stendardo verde e oro con mezzaluna, stella e mano di Fatima dell’Emirato di Bukhara (Mohammed Alim Khan) ancora indipendente fino alla caduta del settembre 1920.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/uz-bukh.html',
  },
  {
    entity_id: 'KHIVA_PRE1910',
    match_codes: ['KHIVA', 'KHANATE_OF_KHIVA'],
    common_name: 'Khanato di Khiva (Protettorato Russo · Pre-1910)',
    historical_name: 'Khanato di Khiva — Corasmia (Dinastia Qongirat, Muhammad Rahim Khan II)',
    valid_from: '1873-01-01',
    valid_to: '1909-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Khanate_of_Khiva.svg',
    license: 'CC0',
    historical_rationale: "Rappresentazione araldica tradizionale del Khanato di Khiva (protettorato dell'Impero Russo dal Trattato di Gandemian del 1873); il vessillo storico codificato nero con bordo turchese, mezzaluna e stella dorate è documentato soprattutto negli anni 1910–1920 fino alla deposizione del 2 febbraio 1920.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/uz-khiv.html',
  },
  {
    entity_id: 'KHIVA_1917',
    match_codes: ['KHIVA', 'KHIVA_1917', 'KHANATE_OF_KHIVA'],
    common_name: 'Khanato di Khiva (1914–1920)',
    historical_name: 'Khanato di Khiva — Corasmia (pre-Feb 1920)',
    valid_from: '1910-01-01',
    valid_to: '1920-02-02',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Khanate_of_Khiva.svg',
    license: 'CC0',
    historical_rationale: 'Vessillo nero con bordo turchese, mezzaluna e stella dorate del Khanato di Khiva (Junaid Khan / Sayid Abdullah) prima della deposizione del 2 febbraio 1920.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/uz-khiv.html',
  },
  {
    entity_id: 'SIA_1916',
    match_codes: ['SIA', 'TH', 'THA', 'SIAM', 'THAILAND', 'SIA_1916'],
    common_name: 'Regno del Siam — Elefante Bianco (1912–27 Set 1917)',
    historical_name: 'Bandiera di Stato del Regno del Siam — Elefante Bianco in Paramenti Reali (Pre-Trairanga 28 Set 1917)',
    valid_from: '1912-01-01',
    valid_to: '1917-09-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'State_Flag_of_Thailand_(1916).svg',
    wikidata_item_id: 'Q165827',
    license: 'Public Domain',
    historical_rationale: 'Bandiera di Stato siamese rossa con elefante bianco in paramenti reali su piedistallo (Rama VI), rimasta in vigore fino al 27 settembre 1917 prima dell’introduzione della bandiera Trairanga a cinque strisce il 28 settembre 1917.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/th_hist.html',
  },
  {
    entity_id: 'RUS_EMP_1896',
    match_codes: ['RUS_EMP_1896', 'RUS_EMP', 'RUSSIAN_EMPIRE'],
    common_name: 'Impero Russo — Tricolore Nazionale (1896–1917)',
    historical_name: 'Impero Russo — Tricolore Bianco-Blu-Rosso Senza Cantone Giallo (Pre-Settembre 1914)',
    valid_from: '1896-05-11',
    valid_to: '1914-09-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russia.svg',
    wikidata_item_id: 'Q34266',
    license: 'Public Domain',
    historical_rationale: "Tricolore nazionale ufficiale bianco-blu-rosso (proporzioni 2:3) dell'Impero Russo, adottato stabilmente nel 1896 prima dell'autorizzazione del cantone giallo con l'aquila bicipite Romanov per uso patriottico privato (8 settembre 1914, RUS_EMP_1914).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru_hist.html',
  },
  {
    entity_id: 'RUS_EMP_1914',
    match_codes: ['RUS_EMP', 'RUS_EMP_1914', 'RUSSIAN_EMPIRE'],
    common_name: 'Impero Russo — Tricolore Patriottico (1914–Mar 1917)',
    historical_name: 'Impero Russo — Bandiera Patriottica Privata/Civile con Aquila Romanov (Zar Nicola II)',
    valid_from: '1914-09-08',
    valid_to: '1917-03-14',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russian_Empire_for_private_use_(1914–1917)_2.svg',
    wikidata_item_id: 'Q34266',
    license: 'Public Domain',
    historical_rationale: 'Tricolore bianco-blu-rosso con cantone giallo recante l’aquila bicipite imperiale Romanov, autorizzato dallo Zar Nicola II nel settembre 1914 per uso patriottico e civile e rimasto in uso fino alla Rivoluzione di Febbraio (abdicazione 15 marzo 1917 N.S.).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru_hist.html',
  },
  {
    entity_id: 'HEJAZ_1916',
    match_codes: ['HEJAZ_1916', 'HEJAZ'],
    common_name: 'Regno del Hejaz — Bandiera Rossa Provvisoria (1916–1917)',
    historical_name: 'Regno Hascemita del Hejaz — Drappo Rosso Cremisi Pre-Quadricolore (Giu 1916–Feb 1917)',
    valid_from: '1916-06-10',
    valid_to: '1917-02-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Red_flag.svg',
    wikidata_item_id: 'Q215880',
    license: 'Public Domain',
    historical_rationale: 'Insegna rossa semplice issata dallo Sceriffo Hussein bin Ali allo scoppio della Rivolta Araba (10 giugno 1916) e come bandiera provvisoria del Regno del Hejaz fino all’adozione della bandiera quadricolore panaraba nel 1917 (fonte: Wikipedia List of Saudi Arabian flags).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa-hejaz.html',
  },
  {
    entity_id: 'KORCE_1916',
    match_codes: ['KORCE_1916', 'KORCE', 'KORITSA'],
    common_name: 'Repubblica Autonoma Albanese di Korçë (1916–1918)',
    historical_name: 'Provincia / Repubblica Autonoma di Korçë (Coriza) — Protettorato Francese',
    valid_from: '1916-12-10',
    valid_to: '1918-02-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Koritsa.svg',
    wikidata_item_id: 'Q2298055',
    license: 'Public Domain',
    historical_rationale: 'Bandiera dell’amministrazione autonoma albanese di Korçë (Coriza), proclamata il 10 dicembre 1916 sotto protettorato militare francese: aquila bicipite nera su campo rosso con fiocco tricolore francese all’asta (infobox ufficiale Wikipedia / FOTW).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_w1914.html#kor',
  },
  {
    entity_id: 'RUS_PROV_1917',
    match_codes: ['RUS_PROV', 'RUS_PROV_1917', 'RUSSIAN_PROVISIONAL_GOVERNMENT'],
    common_name: 'Russia — Governo Provvisorio (Mar–Nov 1917)',
    historical_name: 'Governo Provvisorio Russo — Tricolore Bianco-Blu-Rosso (Privo di Emblemi Romanov)',
    valid_from: '1917-03-15',
    valid_to: '1917-11-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russia_(1896–1918).svg',
    wikidata_item_id: 'Q239543',
    license: 'Public Domain',
    historical_rationale: 'Tricolore nazionale bianco-blu-rosso confermato dal Governo Provvisorio del Principe L’vov dopo la Rivoluzione di Febbraio e l’abdicazione di Nicola II (15–16 marzo 1917 N.S.), rimossi gli emblemi dinastici dei Romanov (nessuna bandiera rossa sovietica fino a novembre).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru_hist.html',
  },
  {
    entity_id: 'GRE_ND_1917',
    match_codes: ['GRE_ND', 'GRE_ND_1917', 'VENIZELOS', 'NATIONAL_DEFENCE'],
    common_name: 'Grecia — Difesa Nazionale di Salonicco (1916–Giu 1917)',
    historical_name: 'Governo Provvisorio di Difesa Nazionale (Salonicco — E. Venizelos)',
    valid_from: '1916-09-29',
    valid_to: '1917-06-26',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Greece_(1828-1978).svg',
    wikidata_item_id: 'Q1414957',
    license: 'Public Domain',
    historical_rationale: 'Croce bianca in campo azzurro priva della corona reale adottata dal Governo Provvisorio di Difesa Nazionale di Eleftherios Venizelos a Salonicco durante lo Scisma Nazionale greco, in contrapposizione al vessillo monarchico coronato di Re Costantino I ad Atene.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr_hist.html',
  },
  {
    entity_id: 'ARAB_REVOLT_1917',
    match_codes: ['SYR_OETA', 'ARAB_REVOLT_1917', 'HEJAZ'],
    common_name: 'Bandiera della Rivolta Araba (Hejaz & OETA Est 1917–1919)',
    historical_name: 'Regno del Hejaz & OETA Est / Amministrazione Araba di Siria (1917–1919)',
    valid_from: '1917-03-01',
    valid_to: '1919-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Arab_Revolt.svg',
    license: 'Public Domain',
    historical_rationale: 'Ordine cromatico originario della Rivolta Araba (nero-verde-bianco con triangolo rosso) usato dal Regno del Hejaz e dall’amministrazione araba di Faysal a Damasco (OETA Est) fino al 1920.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ps-revo.html',
  },
  {
    entity_id: 'QING_1889',
    match_codes: ['QING', 'QING_1889', 'QING_EMPIRE', 'IMPERO_QING'],
    common_name: 'Impero Qing (1889–Feb 1912)',
    historical_name: '大清帝國 — Bandiera Imperiale Gialla con Drago Azzurro (1889 – 11 Feb 1912)',
    valid_from: '1889-01-01',
    valid_to: '1912-02-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_China_(1889–1912).svg',
    wikidata_item_id: 'Q8733',
    license: 'Public Domain',
    historical_rationale: "Bandiera rettangolare gialla con il drago azzurro che insegue la perla fiammeggiante della dinastia Qing (1889–1912), rimasta formalmente in vigore a Pechino fino all'abdicazione di Puyi (12 febbraio 1912).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1889.html',
  },
  {
    entity_id: 'XINHAI_1911',
    match_codes: ['XINHAI', 'XINHAI_1911', 'WUCHANG_1911'],
    common_name: 'Province Rivoluzionarie Xinhai — 18 Stelle (Ott 1911 – Gen 1912)',
    historical_name: '鐵血十八星旗 — Stendardo a 18 Stelle della Rivolta di Wuchang (10 Ott 1911)',
    valid_from: '1911-10-10',
    valid_to: '1912-01-09',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: '鐵血十八星旗.svg',
    wikidata_item_id: 'Q1062853',
    license: 'Public Domain',
    historical_rationale: "Bandiera di ferro e sangue a 18 stelle (Iron-Blood 18-Star Flag) issata durante la Rivolta di Wuchang (10 ottobre 1911) dalle province meridionali e centrali in secessione dai Qing prima dell'adozione unificata della bandiera a cinque strisce nel gennaio 1912.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1911.html',
  },
  {
    entity_id: 'CAPE_COL_1876',
    match_codes: ['CAPE_COL', 'CAPE_COL_1876', 'CAPE_COLONY'],
    common_name: 'Colonia del Capo (1876–1910)',
    historical_name: 'Colony of the Cape of Good Hope — Blue Ensign (1876 – 30 Mag 1910)',
    valid_from: '1876-01-01',
    valid_to: '1910-05-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Cape_Colony_(1876–1910).svg',
    wikidata_item_id: 'Q43429',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica caricata con lo stemma della Colonia del Capo (ancora e figure allegoriche della Buona Speranza), in vigore dal 1876 fino alla fondazione dell'Unione Sudafricana (31 maggio 1910).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/za-cape.html',
  },
  {
    entity_id: 'NATAL_COL_1875',
    match_codes: ['NATAL_COL', 'NATAL_COL_1875', 'NATAL_COLONY'],
    common_name: 'Colonia di Natal (1875–1910)',
    historical_name: 'Colony of Natal — Blue Ensign (1875 – 30 Mag 1910)',
    valid_from: '1875-01-01',
    valid_to: '1910-05-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Natal_Colony_(1875–1910).svg',
    wikidata_item_id: 'Q1049852',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica caricata con il distintivo della Colonia di Natal raffigurante due gnu neri in corsa, in uso fino al 30 maggio 1910.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/za-natal.html',
  },
  {
    entity_id: 'TVL_COL_1904',
    match_codes: ['TRANSVAAL', 'TVL_COL_1904', 'TRANSVAAL_COLONY'],
    common_name: 'Colonia del Transvaal (1904–1910)',
    historical_name: 'Transvaal Colony — Blue Ensign (1904 – 30 Mag 1910)',
    valid_from: '1904-01-01',
    valid_to: '1910-05-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Transvaal_Colony_(1904–1910).svg',
    wikidata_item_id: 'Q1345721',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica caricata con il medaglione del leone sul veld della Colonia del Transvaal, adottata nel 1904 dopo la seconda guerra boera e in vigore fino al 30 maggio 1910.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/za-tvl.html',
  },
  {
    entity_id: 'ORC_1904',
    match_codes: ['ORANGE_COL', 'ORC_1904', 'ORANGE_RIVER_COLONY'],
    common_name: 'Colonia del Fiume Orange (1904–1910)',
    historical_name: 'Orange River Colony — Blue Ensign (1904 – 30 Mag 1910)',
    valid_from: '1904-01-01',
    valid_to: '1910-05-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Orange_River_Colony.svg',
    wikidata_item_id: 'Q1365359',
    license: 'Public Domain',
    historical_rationale: "Blue Ensign britannica caricata con il disco dello springbok della Colonia del Fiume Orange, in uso dal 1904 fino alla nascita dell'Unione Sudafricana (31 maggio 1910).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/za-orc.html',
  },
  {
    entity_id: 'SAF_1910',
    match_codes: ['SAF_1910', 'SAF', 'ZA', 'ZAF', 'SOUTH_AFRICA'],
    common_name: 'Unione Sudafricana (1910–1912)',
    historical_name: 'Union of South Africa — Red Ensign (31 Mag 1910 – 1912)',
    valid_from: '1910-05-31',
    valid_to: '1911-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Red_Ensign_of_South_Africa_(1910–1912).svg',
    wikidata_item_id: 'Q193619',
    license: 'Public Domain',
    historical_rationale: "Prima variante della Red Ensign dell'Unione Sudafricana (senza disco bianco attorno allo stemma), in uso dalla fondazione dell'Unione il 31 maggio 1910 fino all'introduzione del disco bianco nel 1912.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/za-1910.html',
  },
  {
    entity_id: 'SIA_1855',
    match_codes: ['SIA_1855', 'SIA', 'TH', 'THA', 'SIAM', 'THAILAND'],
    common_name: 'Regno del Siam — Elefante Bianco (1855–1916)',
    historical_name: 'ธงช้างเผือก — Bandiera Rossa con Elefante Bianco (1855–1916)',
    valid_from: '1855-01-01',
    valid_to: '1911-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Siam_(1855).svg',
    wikidata_item_id: 'Q869',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa del Regno del Siam con l'elefante bianco non bardato rivolta all'asta (versione 1855), in uso prima della variante di Stato del 1912/1916 e della Trairanga del settembre 1917.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/th-1855.html',
  },
  {
    entity_id: 'SLV_1875',
    match_codes: ['SLV_1875', 'SLV', 'SV', 'EL_SALVADOR'],
    common_name: 'Repubblica di El Salvador (1875–Mag 1912)',
    historical_name: 'República de El Salvador — Bandiera a Strisce e 14 Stelle (1875 – 16 Mag 1912)',
    valid_from: '1875-01-01',
    valid_to: '1912-05-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_El_Salvador_(1875–1912).svg',
    wikidata_item_id: 'Q792',
    license: 'Public Domain',
    historical_rationale: "Bandiera a nove strisce bianco-azzurre con cantone rosso a 14 stelle della Repubblica di El Salvador, sostituita dal tricolore centroamericano solo il 17 maggio 1912.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sv-1875.html',
  },
  {
    entity_id: 'CRETE_1898',
    match_codes: ['CRETE', 'CRETE_1898', 'CRETAN_STATE', 'STATO_CRETESE'],
    common_name: 'Stato Cretese (1898–1913)',
    historical_name: 'Κρητική Πολιτεία — Bandiera dello Stato Cretese Autonomo (9 Dic 1898 – 30 Nov 1913)',
    valid_from: '1898-12-09',
    valid_to: '1913-11-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Cretan_State.svg',
    wikidata_item_id: 'Q624535',
    license: 'Public Domain',
    historical_rationale: "Bandiera dello Stato Cretese (croce bianca su campo azzurro con stella bianca su cantone rosso, adottata nel 1898): resta formalmente in vigore al 31 dicembre 1912 nonostante l'unione di fatto proclamata da Atene nell'ottobre 1912; l'Enosis formale sarà celebrata il 1° dicembre 1913.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/gr-crete.html',
  },
  {
    entity_id: 'MAR_1666',
    match_codes: ['MAR_1666', 'MAR', 'MOR', 'MOROCCO', 'MAROCCO'],
    common_name: 'Sultanato del Marocco — Dinastia Alawide (1666–1915)',
    historical_name: 'Empire Chérifien — Bandiera Rossa Piena Alawide (Pre-Dahir 17 Nov 1915)',
    valid_from: '1666-01-01',
    valid_to: '1915-11-16',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Morocco_(1666–1915).svg',
    wikidata_item_id: 'Q1028',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso pieno della dinastia alawide in vigore sia prima sia nei primi anni dei protettorati francese (Trattato di Fès, 30 marzo 1912) e spagnolo (27 novembre 1912). Anti-anacronismo: la stella verde a cinque punte (Sigillo di Salomone) verrà introdotta solo con il Dahir del 17 novembre 1915.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma-hist.html',
  },
  {
    entity_id: 'ALB_1912',
    match_codes: ['ALB_1912', 'ALB', 'ALBANIA'],
    common_name: "Governo Provvisorio d'Albania (1912–Mar 1914)",
    historical_name: "Albania Indipendente — Aquila Bicipite Nera su Rosso (Pre-Wied 7 Mar 1914)",
    valid_from: '1912-11-28',
    valid_to: '1914-03-06',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Provisional_Government_of_Albania_(1912–1914).svg',
    wikidata_item_id: 'Q1850819',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con aquila bicipite nera del Governo Provvisorio di Valona (Ismail Qemali, 28 novembre 1912 – 6 marzo 1914), priva dello scudo e del pavone del Principe Guglielmo di Wied (giunto a Durazzo solo il 7 marzo 1914).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1912.html',
  },
  {
    entity_id: 'ALB_1914',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'ALB_1914'],
    common_name: 'Principato d’Albania (1914–1920)',
    historical_name: 'Principato d’Albania — Aquila con Stella Bianca (1914 – 20 Gen 1920)',
    valid_from: '1914-03-07',
    valid_to: '1920-01-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1914–1920).svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera rossa con aquila bicipite nera e stella bianca a cinque punte in vigore fino al Congresso di Lushnjë (21 gennaio 1920).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1914.html',
  },
  {
    entity_id: 'HUN_1919',
    match_codes: ['HUN', 'HU', 'HUNGARY', 'HUN_1919'],
    common_name: 'Ungheria (Governo Provvisorio 1919)',
    historical_name: 'Repubblica / Governo Provvisorio d’Ungheria — Tricolore Semplice (Ago 1919 – Feb 1920)',
    valid_from: '1919-08-01',
    valid_to: '1920-02-29',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hungary.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore rosso-bianco-verde privo di corona e stemma reale usato dal governo provvisorio di Károly Huszár dopo la caduta della Repubblica Sovietica e prima della Reggenza di Horthy (1° mar 1920).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/hu-1919.html',
  },
  {
    entity_id: 'RUS_WHITE_1919',
    match_codes: ['RUS_WHITE', 'WHITE_RUSSIA', 'AFSR', 'KOLCHAK', 'DENIKIN'],
    common_name: 'Russia Bianca (Armata dei Volontari / Komuch / Gov. Siberiano / AFSR · 1917–1920)',
    historical_name: 'Stato Russo — Tricolore Bianco-Blu-Rosso (Movimento Bianco 1917–1920)',
    valid_from: '1917-12-01',
    valid_to: '1920-11-16',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Russia.svg',
    license: 'Public Domain',
    historical_rationale: 'Storico tricolore nazionale bianco-blu-rosso adottato dai governi bianchi di Kolčak (Siberia), Denikin (AFSR nel Sud) e Miller (Nord Arkhangelsk/Murmansk) durante la Guerra Civile Russa del 1919.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru-1918.html',
  },
  // --- SCENARIO 31 MARZO 1918 (STEP_MAR_1918 = 106) ---
  {
    entity_id: 'SOV_1917',
    match_codes: ['SOV', 'RSFSR', 'SOV_1917'],
    common_name: 'RSFS Russa — Drappo Rosso Rivoluzionario (1917 – 13 Apr 1918)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Russa — Bandiera Rossa Semplice (Pre-Decreto 14 Apr 1918)',
    valid_from: '1917-11-07',
    valid_to: '1918-04-13',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Socialist_red_flag.svg',
    license: 'Public Domain',
    historical_rationale: 'Fino al decreto del VTsIK del 14 aprile 1918 (e alla Costituzione del 10 luglio 1918) la Russia sovietica impiega il drappo rosso rivoluzionario semplice privo della sigla dorata РСФСР.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-1918.html',
  },
  {
    entity_id: 'FIN_RED_1918',
    match_codes: ['FIN_RED', 'FIN_RED_1918', 'RED_FINLAND'],
    common_name: 'Repubblica Socialista dei Lavoratori di Finlandia (1918)',
    historical_name: 'Suomen sosialistinen työväentasavalta — Bandiera Rossa (28 Gen – 5 Mag 1918)',
    valid_from: '1918-01-28',
    valid_to: '1918-05-05',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Socialist_red_flag.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera rossa semplice della Repubblica Socialista dei Lavoratori di Finlandia (Helsinki, Turku, Vyborg e Tampere assediata) durante la Guerra Civile Finlandese prima della sconfitta definitiva a maggio 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/fi-red.html',
  },
  {
    entity_id: 'FIN_1917',
    match_codes: ['FIN', 'FI', 'FINLAND', 'FIN_1917'],
    common_name: 'Finlandia — Bandiera del Leone d’Oro (Dic 1917 – Mag 1918)',
    historical_name: 'Repubblica / Senato di Vaasa — Bandiera Rossa con Leone di Finlandia (6 Dic 1917 – 28 Mag 1918)',
    valid_from: '1917-12-06',
    valid_to: '1918-05-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Finland_(1917–1918).svg',
    license: 'Public Domain',
    historical_rationale: 'Drappo rosso con il leone coronato d’oro adottato dalla Finlandia indipendente nel dicembre 1917 e mantenuto dal Senato di Vaasa (Mannerheim) fino all’adozione della croce nordica blu il 29 maggio 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/fi_1917.html',
  },
  {
    entity_id: 'UKR_UNR_1918_MAR',
    match_codes: ['UKR_UNR', 'UNR', 'UPR', 'UKR_UNR_1918_MAR'],
    common_name: 'Repubblica Popolare Ucraina — UNR (Nov 1917 – Apr 1918)',
    historical_name: 'Ukrajins’ka Narodna Respublika — Bicolore Nazionale Azzurro-Giallo (20 Nov 1917 – 28 Apr 1918)',
    valid_from: '1917-11-20',
    valid_to: '1918-04-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Ukraine_(1917–1921).svg',
    license: 'Public Domain',
    historical_rationale: 'Bicolore nazionale azzurro e giallo della Repubblica Popolare Ucraina (Rada Centrale) vigente dopo il Quarto Universale (22 gen 1918) e Brest-Litovsk (9 feb) fino al colpo di Stato dell’Etmanato (29 apr 1918); la legge del 22 mar codificò anche l’uso civile giallo-azzurro.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ua_1918.html',
  },
  {
    entity_id: 'MDR_1918',
    match_codes: ['MDA_DR', 'MDR_1918', 'MOLDAVIAN_DEMOCRATIC_REPUBLIC'],
    common_name: 'Repubblica Democratica Moldava (Bessarabia · 1917–1918)',
    historical_name: 'Republica Democratică Moldovenească — Tricolore con Stemma (15 Dic 1917 – 9 Apr 1918 N.S.)',
    valid_from: '1917-12-15',
    valid_to: '1918-04-09',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Moldavian_Democratic_Republic.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore blu-giallo-rosso con emblema moldavo (testa di uro) della Repubblica Democratica Moldava proclamata indipendente il 6 febbraio 1918 N.S.; il voto di unione con la Romania cadrà il 9 aprile 1918 N.S. (27 mar O.S.).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/md_1917.html',
  },
  {
    entity_id: 'BLR_BNR_1918',
    match_codes: ['BLR_BNR', 'BLR_BNR_1918', 'BNR'],
    common_name: 'Repubblica Popolare Bielorussa — BNR (25 Mar 1918)',
    historical_name: 'Belaruskaja Narodnaja Respublika — Tricolore Bianco-Rosso-Bianco (Sotto Occupazione GER)',
    valid_from: '1918-03-25',
    valid_to: '1919-01-05',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Belarus_(1918,_1991–1995).svg',
    license: 'Public Domain',
    historical_rationale: 'Storico tricolore orizzontale bianco-rosso-bianco adottato dalla Repubblica Popolare Bielorussa (BNR) proclamata a Minsk il 25 marzo 1918 con la Terza Carta Costituente sotto occupazione tedesca.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/by_1918.html',
  },
  {
    entity_id: 'LIT_VYTIS_1918',
    match_codes: ['LIT_VYTIS', 'LIT_VYTIS_1918'],
    common_name: 'Lituania — Insegna Transitoria Vytis (Feb – Apr 1918)',
    historical_name: 'Lietuvos Taryba — Drappo Rosso con Cavaliere Vytis (Pre-25 Apr 1918)',
    valid_from: '1918-02-16',
    valid_to: '1918-04-24',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Lithuania_(state).svg',
    license: 'Public Domain',
    historical_rationale: 'Insegna storica rossa con il cavaliere bianco Vytis utilizzata come riferimento transitorio dalla proclamazione del 16 febbraio 1918 fino alla conferma ufficiale del tricolore giallo-verde-rosso da parte della Taryba il 25 aprile 1918.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/lt-1918.html',
  },
  {
    entity_id: 'TCDF_1918',
    match_codes: ['TCDF', 'TCDF_1918', 'TRANSCAUCASIAN_COMMISSARIAT'],
    common_name: 'Commissariato / Sejm Transcaucasico (1917–1918)',
    historical_name: 'Repubblica / Sejm Transcaucasico — Tricolore Giallo-Nero-Rosso (Pre-26 Mag 1918)',
    valid_from: '1917-11-28',
    valid_to: '1918-05-26',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Transcaucasian_Federation.svg',
    license: 'Public Domain',
    historical_rationale: 'Tricolore attribuito al Commissariato e alla Repubblica Federativa Transcaucasica (Tbilisi, Sejm riunito dal 23 febbraio 1918) prima della scissione nelle tre repubbliche indipendenti di Georgia, Armenia e Azerbaigian (26–28 maggio 1918).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/xa-tcdf.html',
  },
  // --- SCENARIO 31 DICEMBRE 1917 (STEP_DIC_1917 = 107) ---
  {
    entity_id: 'CRIMEA_PR_1917',
    match_codes: ['CRIMEA_PR', 'CRIMEA_PR_1917', 'CRIMEAN_PEOPLES_REPUBLIC'],
    common_name: 'Repubblica Popolare di Crimea — Kök Bayraq (1917–1918)',
    historical_name: 'Qırım Halq Cumhuriyeti — Bandiera Azzurra Tataro-Crimeana (26 Dic 1917 – Gen 1918)',
    valid_from: '1917-12-26',
    valid_to: '1918-01-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_Crimean_People's_Republic_1917.svg",
    license: 'Public Domain',
    historical_rationale: 'Bandiera azzurra celeste (Kök Bayraq) adottata dal Kurultay dei Tatari di Crimea alla proclamazione della Repubblica Popolare di Crimea il 26 dicembre 1917 (presidente Noman Çelebicihan).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/ua-kr17.html',
  },
  {
    entity_id: 'ALASH_1917',
    match_codes: ['ALASH', 'ALASH_1917', 'ALASH_AUTONOMY', 'ALASH_ORDA'],
    common_name: 'Autonomia di Alash / Alash Orda (1917–1920)',
    historical_name: 'Autonomia di Alash — Bandiera Ufficiale (Orenburg, 13 Dic 1917)',
    valid_from: '1917-12-13',
    valid_to: '1920-08-26',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Alash_Autonomy.svg',
    license: 'Public Domain',
    historical_rationale: 'Insegna storica dell’Autonomia di Alash (Alash Orda, guidata da Alikhan Bukeikhanov) proclamata al Secondo Congresso Pan-Kazako di Orenburg il 13 dicembre 1917 (N.S.).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/kz-alash.html',
  },
  {
    entity_id: 'KOKAND_1917',
    match_codes: ['KOKAND', 'KOKAND_1917', 'TURKESTAN_AUTONOMY'],
    common_name: 'Autonomia di Kokand / Turkestan (1917–1918)',
    historical_name: 'Turkestan Autonomo di Kokand — Bicolore Rosso-Blu con Mezzaluna e Stella',
    valid_from: '1917-12-10',
    valid_to: '1918-02-22',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Turkestan_(Kokand)_Autonomy.svg',
    license: 'Public Domain',
    historical_rationale: 'Bandiera rossa e blu con mezzaluna e stella bianca dell’Autonomia del Turkestan (Kokand, guidata da Mustafa Shokay) proclamata nella Valle di Fergana intorno al 10 dicembre 1917 contro il Soviet di Tashkent.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/uz-kokan.html',
  },
  // --- SCENARIO 31 DICEMBRE 1924 (STEP_DIC_1924 = 97) ---
  {
    entity_id: 'HEJAZ_1917',
    match_codes: ['HEJAZ', 'HEJAZ_1917', 'KINGDOM_OF_HEJAZ'],
    common_name: 'Regno Hascemita del Hejaz (1920–1925)',
    historical_name: 'Regno del Hejaz — Bandiera Panaraba 1920 (Nero/Bianco/Verde)',
    valid_from: '1920-01-01',
    valid_to: '1925-12-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Hejaz_1920.svg',
    wikidata_item_id: 'Q149155',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale del Regno Hascemita del Hejaz adottata nel 1920 (strisce nero-bianco-verde con triangolo rosso all'asta, sostituendo l'ordine nero-verde-bianco del 1917–1920), usata nel 1923–1925 fino alla caduta di Medina e Gedda.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa_hej.html',
  },
  {
    entity_id: 'ALB_1920',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'ALB_1920'],
    common_name: "Principato d'Albania (1920–1925)",
    historical_name: "Principato d'Albania — Bandiera Nazionale (21 Gen 1920 – 20 Gen 1925)",
    valid_from: '1920-01-21',
    valid_to: '1925-01-20',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1920–1926).svg',
    wikidata_item_id: 'Q149147',
    license: 'Public Domain',
    historical_rationale: "Bandiera del Principato d'Albania adottata dal Congresso di Lushnjë e in vigore fino alla proclamazione della Repubblica Albanese del 21 gennaio 1925.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1920.html',
  },
  {
    entity_id: 'RUS_SFSR_1918',
    match_codes: ['RUS_SFSR_1918'],
    common_name: 'RSFS Russa (1918–1925)',
    historical_name: 'Repubblica Socialista Federativa Sovietica Russa — Costituzione 1918 (14 Apr 1918 – 10 Mag 1925)',
    valid_from: '1918-04-14',
    valid_to: '1925-05-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918–1925).svg',
    wikidata_item_id: 'Q149181',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera costituzionale della RSFS Russa (1918 – 10 maggio 1925), esposta sull'intera RSFSR inclusa la Gubernija di Gomel' prima della riforma dell'11 maggio 1925.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ru_18.html',
  },
  // --- SCENARIO 31 DICEMBRE 1925 (STEP_DIC_1925 = 96) ---
  {
    entity_id: 'RIF_1921',
    match_codes: ['RIF', 'RIF_1921', 'REPUBLIC_OF_THE_RIF'],
    common_name: 'Repubblica del Rif (1921–1926)',
    historical_name: 'Repubblica Confederata delle Tribù del Rif — Abd el-Krim (1921 – 27 Mag 1926)',
    valid_from: '1921-09-18',
    valid_to: '1926-05-27',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Republic_of_the_Rif.svg',
    wikidata_item_id: 'Q623134',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso con losanga bianca, mezzaluna e stella verde a sei punte della Repubblica del Rif guidata da Abd el-Krim fino alla resa del 27 maggio 1926.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ma_rif.html',
  },
  {
    entity_id: 'WADAI_PRE1909',
    match_codes: ['WADAI', 'OUADDAI', 'OUADDAÏ', 'WADDAI', 'WADAI_EMPIRE'],
    common_name: 'Sultanato del Wadai (Pre-2 Giu 1909)',
    historical_name: 'Mamlakat Waddaï — Sultanato del Wadai (Abéché)',
    valid_from: '1635-01-01',
    valid_to: '1909-06-02',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Wadai_no_standardized_flag_documented',
    license: 'Public Domain',
    historical_rationale: "Il Sultanato del Wadai (con capitale Abéché, conquistata dalla Francia il 2 giugno 1909) non disponeva di una bandiera statale moderna standardizzata documentata; in coerenza col divieto di bandiere inventate viene esposto un segnaposto tipografico identificativo.",
    fotw_url: 'https://en.wikipedia.org/wiki/Wadai_Empire',
  },
  {
    entity_id: 'ASIR_1908_REVOLT',
    match_codes: ['ASIR', 'IDRISID_EMIRATE_OF_ASIR'],
    common_name: "Emirato Idrisita dell'Asir (Rivolta 1908)",
    historical_name: "Insurrezione Idrisita dell'Asir (Muhammad ibn Ali al-Idrisi — Pre-Consolidamento 1909)",
    valid_from: '1908-01-01',
    valid_to: '1908-12-31',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Emirate_of_Asir.svg',
    wikidata_item_id: 'Q2378061',
    license: 'Public Domain',
    historical_rationale: "Vessillo idrisita associato al movimento di Muhammad ibn Ali al-Idrisi lungo la costa dell'Asir durante la fase iniziale della ribellione anti-ottomana del 1908, consolidatosi formalmente nell'Emirato indipendente dell'Asir nel 1909.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa-asir.html',
  },
  {
    entity_id: 'ASIR_1909',
    match_codes: ['ASIR', 'ASIR_1909', 'IDRISID_EMIRATE_OF_ASIR'],
    common_name: "Emirato Idrisita dell'Asir (1909–1926)",
    historical_name: "Emirato Idrisita dell'Asir — Sabya / Jizan (Indipendente fino al 21 Ott 1926)",
    valid_from: '1909-01-01',
    valid_to: '1926-10-21',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Emirate_of_Asir.svg',
    wikidata_item_id: 'Q2378061',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'Emirato idrisita dell'Asir, entità indipendente lungo la Tihama del Mar Rosso fino al Trattato di protettorato di La Mecca del 21 ottobre 1926.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa-asir.html',
  },
  {
    entity_id: 'NEJD_1921',
    match_codes: ['NEJD_1921', 'SAU', 'SA', 'NEJD', 'SULTANATE_OF_NEJD'],
    common_name: 'Sultanato del Nejd (1921–1926)',
    historical_name: 'Sultanato del Nejd e sue Dipendenze (+ Hejaz de facto Dic 1925)',
    valid_from: '1921-01-01',
    valid_to: '1926-01-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nejd_(1921).svg',
    wikidata_item_id: 'Q2429584',
    license: 'Public Domain',
    historical_rationale: "Bandiera ufficiale del Sultanato del Nejd di Ibn Saud (drappo verde con Shahada bianca e spada ricurva sottostante, 1921 – 7 gennaio 1926), sostituisce l'erroneo file mappa Sultanate_of_Nejd_1921.svg.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa_1921.html',
  },
  {
    entity_id: 'AFG_1921',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'AFG_1921'],
    common_name: "Emirato dell'Afghanistan (1921–1926)",
    historical_name: "Emirato dell'Afghanistan — Bandiera Nera con Ottagramma (1921 – 8 Giu 1926)",
    valid_from: '1921-01-01',
    valid_to: '1926-06-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1921–1926).svg',
    wikidata_item_id: 'Q149150',
    license: 'Public Domain',
    historical_rationale: "Bandiera nera dell'Emirato dell'Afghanistan di Amanullah Khan con emblema centrale racchiuso in cornice a ottagramma, in vigore fino alla proclamazione del Regno il 9 giugno 1926.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af_1921.html',
  },
  {
    entity_id: 'ALB_1925',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'ALB_1925'],
    common_name: "Repubblica Albanese (1925–1926)",
    historical_name: 'Republika Shqiptare — Aquila Bicipite senza Elmo (21 Gen 1925 – 11 Lug 1926)',
    valid_from: '1925-01-21',
    valid_to: '1926-07-11',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Albanian_Republic_(1925–1928).svg',
    wikidata_item_id: 'Q149147',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica Albanese proclamata nel gennaio 1925 sotto la presidenza di Ahmet Zogu, priva dell'elmo di Skanderbeg (introdotto col Regno nel settembre 1928).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1925.html',
  },
  {
    entity_id: 'TUV_1921',
    match_codes: ['TUV', 'TANNU_TUVA', 'TUVA', 'TUV_1921'],
    common_name: 'Repubblica Popolare di Tannu Tuva (1921–1926)',
    historical_name: 'Tannu Tuva — Vessillo Storico Pre-Costituzione 1926 (1921 – 23 Nov 1926)',
    valid_from: '1921-08-14',
    valid_to: '1926-11-23',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Tannu_Tuva_(1921-1926).svg',
    wikidata_item_id: 'Q149210',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica Popolare di Tannu Tuva precedente all'adozione della costituzione e della nuova insegna del 24 novembre 1926.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ru-ty_21.html',
  },
  {
    entity_id: 'TKM_SSR_1925',
    match_codes: ['TKM_SSR_1925'],
    common_name: 'RSS Turkmena — Bandiera di Transizione (1925)',
    historical_name: 'Repubblica Socialista Sovietica Turkmena — Ammessa 13 Mag 1925 (Pre-Ott 1926)',
    valid_from: '1924-10-27',
    valid_to: '1926-10-05',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Proposed_flag_of_Turkmen_SSR_-_1925.svg',
    wikidata_item_id: 'Q149178',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa di transizione della RSS Turkmena ammessa formalmente nell'URSS il 13 maggio 1925, precedente all'introduzione dell'emblema circolare a motivi di tappeto del 6 ottobre 1926.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tm_25.html',
  },
  // --- SCENARIO 31 DICEMBRE 1926 (STEP_DIC_1926 = 95) ---
  {
    entity_id: 'BLR_SSR_1919',
    match_codes: ['BLR_SSR_1919', 'BLR_SSR'],
    common_name: 'RSS Bielorussa (1919–1927)',
    historical_name: 'Repubblica Socialista Sovietica Bielorussa — Bandiera Costituzionale (1919 – 10 Apr 1927)',
    valid_from: '1919-02-03',
    valid_to: '1927-04-10',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Byelorussian_Soviet_Socialist_Republic_(1919–1927).svg',
    wikidata_item_id: 'Q149159',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa con sigla dorata ССРБ della RSS Bielorussa in vigore dal 1919 fino all'11 aprile 1927; sventola anche su Gomel' e Rečyca dopo il secondo allargamento del 6 dicembre 1926.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-by_19.html',
  },
  {
    entity_id: 'UZB_SSR_1925',
    match_codes: ['UZB_SSR_1925'],
    common_name: 'RSS Uzbeka (1925–1927 · Incl. RSSA Tagika)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka — Bandiera Costituzionale (22 Lug 1925 – 30 Mar 1927)',
    valid_from: '1924-10-27',
    valid_to: '1927-03-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1925–1927).svg',
    wikidata_item_id: 'Q149180',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera costituzionale della RSS Uzbeka (in vigore dal 22 luglio 1925 al 30 marzo 1927), adottata sull'intera repubblica inclusa la RSSA Tagika prima della riforma grafica del 31 marzo 1927.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz_25.html',
  },
  {
    entity_id: 'YEM_1923',
    match_codes: ['YEM_1923', 'YEM', 'YE', 'YEMEN', 'KINGDOM_OF_YEMEN'],
    common_name: 'Regno Mutawakkilita dello Yemen (1923–1927)',
    historical_name: 'Regno Mutawakkilita dello Yemen — Drappo Rosso con Shahada (1918/1923–1927)',
    valid_from: '1918-11-01',
    valid_to: '1926-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Mutawakkilite_Kingdom_of_Yemen_(1918-1927).svg',
    wikidata_item_id: 'Q215847',
    license: 'Public Domain',
    historical_rationale: "Drappo rosso del Regno Mutawakkilita dello Yemen con iscrizione calligrafica bianca della Shahada, in uso prima dell'introduzione della spada e delle cinque stelle nel 1927.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ye_hist.html',
  },
  // --- SCENARIO 31 DICEMBRE 1927 (STEP_DIC_1927 = 94) ---
  {
    entity_id: 'EMP_CHINA_1915',
    match_codes: ['BEIYANG', 'EMP_CHINA_1915'],
    common_name: 'Impero di Cina — Era Hongxian (1915–1916)',
    historical_name: 'Zhonghua Diguo — Stendardo Imperiale di Yuan Shikai (12 Dic 1915 – 22 Mar 1916)',
    valid_from: '1915-12-12',
    valid_to: '1916-03-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Empire_of_China_(1915–1916).svg',
    wikidata_item_id: 'Q1184775',
    license: 'Public Domain',
    historical_rationale: "Stendardo dell'Impero di Cina (croce di Sant'Andrea rossa sui quattro colori imperiali) decretato da Yuan Shikai nel dicembre 1915 per l'era Hongxian, in transizione di fine anno accanto al vessillo repubblicano a cinque strisce.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1916.html',
  },
  {
    entity_id: 'BEIYANG_1912',
    match_codes: ['BEIYANG', 'BEIYANG_1912', 'CHI_BEIYANG'],
    common_name: 'Repubblica di Cina — Governo Beiyang (1912–1928)',
    historical_name: 'Bandiera a Cinque Colori (Pechino · Zhili, Shandong, Rehe, Manciuria)',
    valid_from: '1912-01-10',
    valid_to: '1928-12-28',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_China_(1912–1928).svg',
    wikidata_item_id: 'Q13426199',
    license: 'Public Domain',
    historical_rationale: 'Bandiera nazionale a cinque strisce orizzontali (rosso, giallo, blu, bianco, nero) del Governo Beiyang di Pechino guidato dal Generalissimo Zhang Zuolin al 31 dicembre 1927 (sostituita in Manciuria solo il 29 dicembre 1928).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1912.html',
  },
  {
    entity_id: 'CHI_KMT_1925',
    match_codes: ['CHI', 'ROC', 'CHINA', 'REPUBLIC_OF_CHINA', 'KUOMINTANG'],
    common_name: 'Repubblica di Cina — Governo di Canton / KMT (1921–1928)',
    historical_name: 'Cielo Blu, Sole Bianco e Terra Interamente Rossa (Canton 5 Mag 1921 · Nanchino 18 Apr 1927)',
    valid_from: '1921-05-05',
    valid_to: '1928-10-07',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Republic_of_China.svg',
    wikidata_item_id: 'Q13426199',
    license: 'Public Domain',
    historical_rationale: 'Bandiera del Governo Nazionale del Kuomintang adottata nel 1925 ed estesa nel 1927 a Nanchino, Shanghai, Hankou, Jiujiang e all’intera Cina meridionale (pre-riunificazione formale del 1928).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/tw.html',
  },
  {
    entity_id: 'XIN_1912_1928',
    match_codes: ['XIN', 'XINJIANG', 'SINKIANG'],
    common_name: 'Provincia dello Xinjiang — Yang Zengxin (1912–1928)',
    historical_name: 'Xinjiang (Bandiera a Cinque Colori · Pre-Assassinio 7 Lug 1928)',
    valid_from: '1912-01-10',
    valid_to: '1928-07-06',
    flag_status: 'de_facto',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_China_(1912–1928).svg',
    wikidata_item_id: 'Q34800',
    license: 'Public Domain',
    historical_rationale: 'Sotto il governatore autonomo Yang Zengxin (fino al 7 luglio 1928), lo Xinjiang mantiene formalmente la bandiera a cinque colori della Repubblica di Cina (Beiyang).',
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-1912.html',
  },
  {
    entity_id: 'SAF_1912',
    match_codes: ['SAF', 'ZA', 'ZAF', 'SOUTH_AFRICA', 'SUDAFRICA', 'SAF_1912'],
    common_name: 'Unione Sudafricana — Red Ensign (1912–1928)',
    historical_name: 'South African Red Ensign (Flag Act Nov 1927 · Pre-31 Mag 1928)',
    valid_from: '1912-01-01',
    valid_to: '1928-05-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_South_Africa_(1912–1928).svg',
    wikidata_item_id: 'Q193619',
    license: 'Public Domain',
    historical_rationale: 'Bandiera in vigore nell’Unione Sudafricana al 31 dicembre 1927: nonostante l’approvazione del Flag Act nel novembre 1927, la bandiera Oranje, Blanje, Blou fu issata solo il 31 maggio 1928.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/za_1912.html',
  },
  {
    entity_id: 'ALB_1926',
    match_codes: ['ALB', 'AL', 'ALBANIA', 'ALB_1926'],
    common_name: "Repubblica d'Albania (1926–1928)",
    historical_name: 'Republika Shqiptare — Aquila Bicipite senza Elmo di Skanderbeg',
    valid_from: '1926-07-12',
    valid_to: '1928-08-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Albania_(1926–1928).svg',
    wikidata_item_id: 'Q149334',
    license: 'Public Domain',
    historical_rationale: "Insegna ufficiale della Repubblica d'Albania (Presidente Ahmet Zogu, II Trattato di Tirana 22 nov 1927), priva dell'elmo dorato di Skanderbeg introdotto con la monarchia il 1° settembre 1928.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/al_1925.html',
  },
  {
    entity_id: 'AFG_1926',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'AFG_1926'],
    common_name: "Regno dell'Afghanistan (1926–1928)",
    historical_name: 'Bandiera Nera con Stemma Centrale Bianco (Re Amanullah Khan)',
    valid_from: '1926-06-09',
    valid_to: '1928-09-01',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1926–1928).svg',
    wikidata_item_id: 'Q180758',
    license: 'Public Domain',
    historical_rationale: "Bandiera nera del Regno dell'Afghanistan sotto Re Amanullah Khan al 31 dicembre 1927 (il tricolore verticale nero–rosso–verde fu adottato solo nel settembre 1928).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1926.html',
  },
  {
    entity_id: 'POL_1919',
    match_codes: ['POL', 'PL', 'POLAND', 'POLONIA', 'POL_1919'],
    common_name: 'Seconda Repubblica di Polonia (1919–1928)',
    historical_name: 'Rzeczpospolita Polska — Bandiera Statale con Aquila 1919–1928',
    valid_from: '1919-08-01',
    valid_to: '1928-03-27',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Poland_(with_coat_of_arms,_1919-1928).svg',
    wikidata_item_id: 'Q207272',
    license: 'Public Domain',
    historical_rationale: 'Bandiera statale polacca con stemma dell’Aquila Bianca del 1919, vigente al 31 dicembre 1927 prima della riforma grafica del 28 marzo 1928.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/pl-1919.html',
  },
  {
    entity_id: 'JOR_1921',
    match_codes: ['JOR_1921', 'JOR', 'TRANSJORDAN'],
    common_name: 'Emirato di Transgiordania (1921–1928)',
    historical_name: 'Mandato Britannico — Bandiera della Rivolta Araba senza Stella',
    valid_from: '1921-04-11',
    valid_to: '1928-04-15',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Arab_Revolt.svg',
    wikidata_item_id: 'Q149818',
    license: 'Public Domain',
    historical_rationale: "Bandiera dell'Emirato di Transgiordania prima dell'aggiunta della stella bianca a sette punte il 16 aprile 1928.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/jo-1921.html',
  },
  {
    entity_id: 'ARARAT_MT_1927',
    match_codes: ['ARARAT_MT_1927'],
    common_name: 'Repubblica di Ararat — Variante Vette e Sole (1927)',
    historical_name: 'Komara Agiriyê — Tricolore con Emblema del Monte Ararat (28 Ott 1927)',
    valid_from: '1927-10-28',
    valid_to: '1930-09-17',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Republic_of_Ararat.svg',
    wikidata_item_id: 'Q622854',
    license: 'Public Domain',
    historical_rationale: "Bandiera della Repubblica curda di Ararat proclamata il 28 ottobre 1927 dalla lega Xoybûn, con le due vette del massiccio dell'Ararat e sole nascente.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tr-arara.html',
  },
  // --- SCENARIO 31 DICEMBRE 1928 (STEP_DIC_1928 = 93) ---
  {
    entity_id: 'AFG_1928',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'AFG_1928'],
    common_name: "Regno dell'Afghanistan (Amanullah Khan, 1928–1929)",
    historical_name: 'Tricolore Verticale di Re Amanullah Khan (2 Set 1928 – 17 Gen 1929)',
    valid_from: '1928-09-02',
    valid_to: '1929-01-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1928–1929).svg',
    wikidata_item_id: 'Q180758',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale nero–rosso–verde adottato da Re Amanullah Khan nel settembre 1928 durante le riforme modernizzatrici e vigente al 31 dicembre 1928 (prima dell'abdicazione del 14 gennaio 1929).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1928.html',
  },
  {
    entity_id: 'UKR_SSR_1919',
    match_codes: ['UKR_SSR_1919', 'UKR_SSR'],
    common_name: 'RSS Ucraina (1919–1929)',
    historical_name: 'Repubblica Socialista Sovietica Ucraina — Bandiera Costituzionale (10 Mar 1919 – 14 Mag 1929)',
    valid_from: '1919-03-10',
    valid_to: '1929-05-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1919–1929).svg',
    wikidata_item_id: 'Q215719',
    license: 'Public Domain',
    historical_rationale: "Bandiera costituzionale della RSS Ucraina (capitale Charkov) vigente al 31 dicembre 1928, prima dell'emendamento costituzionale del 15 maggio 1929.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-ua23.html',
  },
  {
    entity_id: 'UZB_SSR_1927',
    match_codes: ['UZB_SSR_1927'],
    common_name: 'RSS Uzbeka (1927–1929 · Incl. RSSA Tagika)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka — Costituzione 1927 (31 Mar 1927 – 8 Mag 1929)',
    valid_from: '1927-03-31',
    valid_to: '1929-05-08',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic(1927-1929).png',
    wikidata_item_id: 'Q215719',
    license: 'Public Domain',
    historical_rationale: "Seconda bandiera della RSS Uzbeka (Art. 113 Costituzione 1927, valida fino al 9 maggio 1929), applicata anche alla RSSA Tagika ancora inclusa nella RSS Uzbeka al 31 dicembre 1928 (URSS a 6 SSR).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz25.html',
  },
  // --- SCENARIO 31 DICEMBRE 1929 (STEP_DIC_1929 = 92) ---
  {
    entity_id: 'ARARAT_1927',
    match_codes: ['ARARAT', 'ARARAT_1927', 'REPUBLIC_OF_ARARAT'],
    common_name: 'Repubblica Curda di Ararat (1927–1930)',
    historical_name: 'Komara Agiriyê / Xoybûn — Bandiera Ala Rengîn (Ott 1927 – Set 1930)',
    valid_from: '1927-10-28',
    valid_to: '1930-09-17',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_Kurdistan.svg',
    wikidata_item_id: 'Q622854',
    license: 'Public Domain',
    historical_rationale: "Tricolore curdo rosso–bianco–verde con sole dorato a 21 raggi (Ala Rengîn) adottato dal comitato Xoybûn nel 1927 e issato sul massiccio dell'Ararat (Ağrı) fino alla repressione turca del settembre 1930.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/tr-arara.html',
  },
  {
    entity_id: 'VEN_1905',
    match_codes: ['VEN', 'VE', 'VENEZUELA', 'VEN_1905'],
    common_name: 'Stati Uniti del Venezuela (1905–1930)',
    historical_name: 'Estados Unidos de Venezuela — 7 Stelle in Cerchio (6 attorno a 1, 1905 – 14 Lug 1930)',
    valid_from: '1905-03-28',
    valid_to: '1930-07-14',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Venezuela_(1905–1930).svg',
    wikidata_item_id: 'Q165493',
    license: 'Public Domain',
    historical_rationale: "Tricolore venezuelano con sette stelle bianche disposte in cerchio (sei intorno a una centrale) in vigore fino alla legge del 15 luglio 1930 che dispose le stelle ad arco.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ve-1905.html',
  },
  {
    entity_id: 'MON_1924',
    match_codes: ['MON', 'MN', 'MNG', 'MONGOLIA', 'MON_1924'],
    common_name: 'Repubblica Popolare Mongola (1924–1930)',
    historical_name: 'Bügd Nairamdakh Mongol Ard Uls — Primo Vessillo Soyombo (1924–1930)',
    valid_from: '1924-11-26',
    valid_to: '1929-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Mongolia_(1924–1940).svg',
    wikidata_item_id: 'Q212422',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera costituzionale della Repubblica Popolare Mongola (campo rosso con emblema Soyombo su fior di loto), adottata il 26 novembre 1924 e sostituita nel 1930.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/mn-1924.html',
  },
  {
    entity_id: 'TUV_1926',
    match_codes: ['TUV', 'TANNU_TUVA', 'TUVA', 'TUV_1926'],
    common_name: 'Repubblica Popolare di Tannu Tuva (1926–1930)',
    historical_name: 'Tyva Arat Respublika — Vessillo 1926–1930 (Pre-Riforma Ott 1930)',
    valid_from: '1926-11-24',
    valid_to: '1930-10-17',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: "Flag_of_the_Tuvan_People's_Republic_(1926-1930).svg",
    wikidata_item_id: 'Q207299',
    license: 'Public Domain',
    historical_rationale: "Bandiera di Stato della Repubblica Popolare di Tannu Tuva adottata dalla Costituzione del 24 novembre 1926 e sostituita il 18 ottobre 1930.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tuva.html',
  },
  // --- SCENARIO 31 DICEMBRE 1930 (STEP_DIC_1930 = 91) ---
  {
    entity_id: 'SPR_1785',
    match_codes: ['SPR', 'SPR_1785', 'KINGDOM_OF_SPAIN', 'REINO_DE_ESPANA'],
    common_name: 'Regno di Spagna (1785–1931)',
    historical_name: 'Reino de España — Bandiera Reale Rosso-Giallo-Rosso (Alfonso XIII, fino al 13 Apr 1931)',
    valid_from: '1785-05-28',
    valid_to: '1931-04-13',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Spain_(1785–1873,_1875–1931).svg',
    wikidata_item_id: 'Q160260',
    license: 'Public Domain',
    historical_rationale: 'Insegna nazionale e reale del Regno di Spagna sotto Re Alfonso XIII (dictablanda del Gen. Dámaso Berenguer) in vigore fino alla proclamazione della Seconda Repubblica Spagnola il 14 aprile 1931.',
    fotw_url: 'https://www.crwflags.com/fotw/flags/es-1875.html',
  },
  {
    entity_id: 'SENUSSI',
    match_codes: ['SENUSSI', 'SENUSSIA', 'KUFRA', 'CYRENAICA_SENUSSI'],
    common_name: 'Ordine Senussita — Sede di Kufra & Resistenza Cirenaica (1895–1931)',
    historical_name: 'Senussia / Sede Spirituale di Kufra & Emirato Cirenaico (fino al 20 Gen 1931)',
    valid_from: '1895-01-01',
    valid_to: '1931-01-20',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_Cyrenaica.svg',
    wikidata_item_id: 'Q180758',
    license: 'Public Domain',
    historical_rationale: "Drappo nero con mezzaluna e stella bianca dell'Ordine Senussita, la cui sede spirituale e politica fu trasferita nell'oasi di Kufra nel 1895 (al-Mahdi al-Senussi e poi Ahmed Sharif as-Senussi), protagonista dal 1911 della resistenza in Cirenaica fino alla caduta di Kufra il 19–20 gennaio 1931.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/ly-cyren.html',
  },
  {
    entity_id: 'CCP_CHI_1927',
    match_codes: ['CCP_CHI', 'CCP', 'CCP_CHI_1927'],
    common_name: 'Partito Comunista Cinese / Armata Rossa (1927–1931)',
    historical_name: 'Base Rurale dello Jiangxi — Prima Campagna di Accerchiamento (Pre-Ruijin 7 Nov 1931)',
    valid_from: '1927-08-01',
    valid_to: '1931-11-06',
    flag_status: 'de_facto',
    flag_category: 'state_war',
    file_name: 'Flag_of_the_Chinese_Communist_Party.svg',
    wikidata_item_id: 'Q17427',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa del Partito Comunista Cinese impiegata nelle basi rurali sovietiche (Jiangxi) prima della proclamazione formale della Repubblica Sovietica Cinese a Ruijin il 7 novembre 1931.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-ccp.html',
  },
  {
    entity_id: 'AFG_1929',
    match_codes: ['AFG', 'AF', 'AFGHANISTAN', 'AFG_1929'],
    common_name: "Regno dell'Afghanistan (1929–1931)",
    historical_name: 'Da Afghānistān Shāhī Dawlat — Re Mohammed Nadir Shah (Nov 1929 – Ott 1931)',
    valid_from: '1929-11-01',
    valid_to: '1931-10-30',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Afghanistan_(1929–1931).svg',
    wikidata_item_id: 'Q160257',
    license: 'Public Domain',
    historical_rationale: "Tricolore verticale nero–rosso–verde con sigillo ottagonale bianco introdotto da Mohammed Nadir Shah dopo la conquista di Kabul (ottobre 1929) e sostituito dal nuovo emblema costituzionale il 31 ottobre 1931.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/af-1929.html',
  },
  {
    entity_id: 'UZB_SSR_1929',
    match_codes: ['UZB_SSR_1929'],
    common_name: 'RSS Uzbeka (1929–1931)',
    historical_name: 'Repubblica Socialista Sovietica Uzbeka — Vessillo 1929–1931',
    valid_from: '1929-05-09',
    valid_to: '1931-02-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Uzbek_Soviet_Socialist_Republic_(1929–1931).svg',
    wikidata_item_id: 'Q842209',
    license: 'Public Domain',
    historical_rationale: "Bandiera costituzionale rossa della RSS Uzbeka con sigle dorate in arabo, latino e cirillico, in vigore dal 9 maggio 1929 al 22 febbraio 1931.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-uz_29.html',
  },
  {
    entity_id: 'TJK_SSR_1929',
    match_codes: ['TJK_SSR_1929'],
    common_name: 'RSS Tagika (1929–1931)',
    historical_name: 'Repubblica Socialista Sovietica Tagika — Prima Bandiera SSR (Ott 1929 – Feb 1931)',
    valid_from: '1929-10-16',
    valid_to: '1931-02-24',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_the_Tajik_Soviet_Socialist_Republic_(1929–1931).svg',
    wikidata_item_id: 'Q856091',
    license: 'Public Domain',
    historical_rationale: "Prima bandiera della Repubblica Socialista Sovietica Tagika (elevata a settima SSR dell'Unione il 16 ottobre 1929), sostituita il 25 febbraio 1931.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/su-tj_29.html',
  },
  // --- SCENARIO 31 DICEMBRE 1931 (STEP_DIC_1931 = 90) ---
  {
    entity_id: 'CCP_CHI_1931',
    match_codes: ['CCP_CHI', 'CCP', 'CCP_CHI_1931', 'CHINESE_SOVIET_REPUBLIC'],
    common_name: 'Repubblica Sovietica Cinese (1931–1934)',
    historical_name: 'Zhonghua Suwei’ai Gongheguo — Bandiera del I Congresso (Ruijin, 7 Nov 1931)',
    valid_from: '1931-11-07',
    valid_to: '1934-01-31',
    flag_status: 'official',
    flag_category: 'state_war',
    file_name: 'National_Flag_of_Chinese_Soviet_Republic.svg',
    wikidata_item_id: 'Q736936',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa adottata al I Congresso Nazionale dei Soviet a Ruijin (Jiangxi, 7 novembre 1931) con al centro l'emblema di Stato della Repubblica Sovietica Cinese (globo terrestre con falce e martello, spighe di grano, stella a cinque punte e caratteri cinesi).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/cn-sov.html',
  },
  {
    entity_id: 'SAU_HEJAZ_NEJD',
    match_codes: ['SAU', 'SA', 'SAU_HEJAZ_NEJD', 'HEJAZ_NEJD', 'SAUDI_ARABIA'],
    common_name: 'Regno del Hejaz e del Nejd (1926–1932)',
    historical_name: 'Regno del Hejaz e del Nejd e sue Dipendenze — Pre-Unificazione Saudita',
    valid_from: '1926-01-08',
    valid_to: '1932-09-22',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Nejd_(1926).svg',
    wikidata_item_id: 'Q1493024',
    license: 'Public Domain',
    historical_rationale: "Insegna verde con Shahada, spada bianca e fascia verticale bianca all'asta del Regno del Hejaz e del Nejd fino al decreto di unificazione e ridenominazione in Regno dell'Arabia Saudita del 23 settembre 1932.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sa-1926.html',
  },
  {
    entity_id: 'SYR_MANDATE_1925',
    match_codes: ['SYR_MANDATE_1925', 'SYR_1925'],
    common_name: 'Stato di Siria — Mandato Francese (1925–1931)',
    historical_name: 'État de Syrie — Mandat Français du Levant (1925–1931)',
    valid_from: '1922-06-28',
    valid_to: '1931-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Syria_French_mandate.svg',
    wikidata_item_id: 'Q858',
    license: 'Public Domain',
    historical_rationale: "Bandiera verde–bianco–verde con tricolore francese nel cantone dello Stato di Siria sotto Mandato francese fino all'innalzamento del tricolore a tre stelle rosse nel 1932.",
    fotw_url: 'https://www.crwflags.com/fotw/flags/sy-1925.html',
  },
  {
    entity_id: 'BHR_1820',
    match_codes: ['BHR_1820', 'BHR_1931'],
    common_name: 'Sceiccato del Bahrein (1820–1931)',
    historical_name: 'Sheikhdom of Bahrain — Plain White Hoist (1820–1931)',
    valid_from: '1820-01-01',
    valid_to: '1931-12-31',
    flag_status: 'official',
    flag_category: 'state_and_national',
    file_name: 'Flag_of_Bahrain_(1820–1932).svg',
    wikidata_item_id: 'Q398',
    license: 'Public Domain',
    historical_rationale: "Bandiera rossa del Bahrein con banda verticale bianca liscia all'asta (in vigore dal Trattato marittimo del 1820 fino all'introduzione del bordo dentellato nel 1932).",
    fotw_url: 'https://www.crwflags.com/fotw/flags/bh-hist.html',
  },
];

/**
 * Normalizes input key (entity ID, country code, or nation name)
 */
function normalizeKey(str: string): string {
  return (str || '')
    .toUpperCase()
    .trim()
    .replace(/[^A-Z0-9_]/g, '_');
}

/**
 * Core Resolver: Resolves the authoritative historical flag for an entity at a given calendar date or step index.
 * Enforces strict validity window checking, anti-anachronism rules, and Wikimedia Commons direct SVG extraction.
 */
export function resolveHistoricalFlag(
  entityOrCode: string,
  dateOrStep: string | number = '1939-09-01'
): HistoricalFlagMetadata | null {
  const targetDate: string =
    typeof dateOrStep === 'number'
      ? getStepExactDate(dateOrStep)
      : (dateOrStep || '1939-09-01').trim();

  const normTarget = normalizeKey(entityOrCode);

  // Filter candidates matching entity code or alias
  const candidates = HISTORICAL_FLAG_REGISTRY.filter((f) => {
    if (f.entity_id.toUpperCase() === normTarget) return true;
    return f.match_codes.some((c) => normalizeKey(c) === normTarget);
  });

  if (candidates.length === 0) {
    return null;
  }

  // Find the exact candidate whose validity window covers targetDate
  const match = candidates.find((c) => isDateInWindow(targetDate, c.valid_from, c.valid_to));
  if (!match) {
    return null;
  }

  const directSvgUrl = buildWikimediaCommonsSvgUrl(match.file_name);
  const commonsPage = buildWikimediaCommonsPageUrl(match.file_name);

  return {
    entity_id: match.entity_id,
    common_name: match.common_name,
    historical_name_at_date: match.historical_name,
    query_date: targetDate,
    flag_status: match.flag_status,
    flag_category: match.flag_category,
    validity_window: {
      valid_from: match.valid_from,
      valid_to: match.valid_to,
    },
    asset: {
      file_name: match.file_name,
      source_repository: 'Wikimedia Commons',
      direct_svg_url: directSvgUrl,
      commons_page: commonsPage,
      license: match.license,
    },
    historical_rationale: match.historical_rationale,
    flags_of_the_world_ref: match.fotw_url,
    wikidata_item_id: match.wikidata_item_id,
  };
}

/**
 * Convenience helper to get flag metadata for a step index
 */
export function getFlagMetadataForStep(
  ownerCode: string,
  step: number
): HistoricalFlagMetadata | null {
  return resolveHistoricalFlag(ownerCode, step);
}

/**
 * Guardrail verification: Validates that a flag metadata object has no anachronisms
 */
export function validateFlagAgainstAnachronism(
  metadata: HistoricalFlagMetadata,
  targetDate: string
): { isValid: boolean; reason?: string } {
  if (!isDateInWindow(targetDate, metadata.validity_window.valid_from, metadata.validity_window.valid_to)) {
    return {
      isValid: false,
      reason: `Flag ${metadata.asset.file_name} is valid only between ${metadata.validity_window.valid_from} and ${metadata.validity_window.valid_to}, but was queried for ${targetDate}`,
    };
  }

  // Guardrail 1: USA 48 stars during WWII (no 50 stars before 1959)
  if (metadata.entity_id === 'USA_48' && targetDate >= '1959-07-04') {
    return {
      isValid: false,
      reason: 'USA 48-star flag is anachronistic after July 4, 1959',
    };
  }

  // Guardrail 2: Italian Monarchy vs Republic (June 19, 1946 threshold)
  if (metadata.entity_id === 'ITA_MONARCHY' && targetDate >= '1946-06-19') {
    return {
      isValid: false,
      reason: 'Sabaudian monarchy flag is anachronistic after the Presidential Decree of June 19, 1946',
    };
  }
  if (metadata.entity_id === 'IT_1947' && targetDate < '1946-06-19') {
    return {
      isValid: false,
      reason: 'Republican tricolore without Savoya shield is anachronistic before June 19, 1946',
    };
  }

  // Guardrail 3: German C-Pennant only post-May 8, 1945
  if (metadata.entity_id === 'GER_ALLIED_CONTROL' && targetDate < '1945-05-09') {
    return {
      isValid: false,
      reason: 'Allied Control Council C-Pennant is invalid before the German capitulation on May 8, 1945',
    };
  }

  // Guardrail 4: Austria Second Republic (broken chains from May 1, 1945) vs Ständestaat
  if (metadata.entity_id === 'AUS_STANDESTAAT' && targetDate >= '1938-03-13') {
    return {
      isValid: false,
      reason: 'Austrofascist Ständestaat double-headed eagle flag is anachronistic after the Anschluss / in the 1945–1947 Second Republic',
    };
  }
  if (metadata.entity_id === 'AUS_SECOND_REP' && targetDate < '1945-05-01') {
    return {
      isValid: false,
      reason: 'Second Austrian Republic broken-chains state flag is invalid before May 1, 1945',
    };
  }

  // Guardrail 5: Hungary Second Republic (Kossuth arms Feb 1, 1946) vs Kingdom St. Stephen Crown
  if (metadata.entity_id === 'HUN_KINGDOM' && targetDate >= '1946-02-01') {
    return {
      isValid: false,
      reason: 'Kingdom of Hungary crown coat of arms is anachronistic after the proclamation of the Second Republic on February 1, 1946',
    };
  }

  // Guardrail 6: Romania RPR proclamation (Dec 30, 1947) & Bulgaria Dimitrov Constitution (Dec 4, 1947)
  if (metadata.entity_id === 'ROM_KINGDOM' && targetDate >= '1947-12-30') {
    return {
      isValid: false,
      reason: 'Kingdom of Romania royal insignia is anachronistic after King Michael I abdicated on December 30, 1947',
    };
  }
  if (metadata.entity_id === 'BUL_PR_1946' && targetDate >= '1947-12-04') {
    return {
      isValid: false,
      reason: 'Transitional 1946 Bulgarian flag was superseded by the Dimitrov Constitution (Art. 96) on December 4, 1947',
    };
  }

  // Guardrail 7: Mongolia Soyombo tricolor only from July 10, 1945
  if (metadata.entity_id === 'MON_1945' && targetDate < '1945-07-10') {
    return {
      isValid: false,
      reason: 'Mongolian Soyombo red-blue-red tricolor was adopted on July 10, 1945',
    };
  }

  // Guardrail 8: 1948 newly independent states & April 1948 Romanian Constitution flag
  if (metadata.entity_id === 'BUR_1948' && targetDate < '1948-01-04') {
    return {
      isValid: false,
      reason: 'Union of Burma flag is anachronistic before Burmese independence on January 4, 1948',
    };
  }
  if (metadata.entity_id === 'CEY_1948' && targetDate < '1948-02-04') {
    return {
      isValid: false,
      reason: 'Dominion of Ceylon Lion flag is anachronistic before independence on February 4, 1948',
    };
  }
  if (metadata.entity_id === 'ISR_1948' && targetDate < '1948-05-14') {
    return {
      isValid: false,
      reason: 'State of Israel flag is anachronistic before the Israeli Declaration of Independence on May 14, 1948',
    };
  }
  if (metadata.entity_id === 'ROM_RPR_1947' && targetDate >= '1948-04-13') {
    return {
      isValid: false,
      reason: 'Transitional plain RPR tricolor was superseded by the April 13, 1948 Constitution state flag with RPR emblem',
    };
  }

  // Guardrail 9: Late-1948 entities (ROK, PRK, All-Palestine, NSS, NJT) must never appear before proclamation
  if (metadata.entity_id === 'ROK_1948' && targetDate < '1948-08-15') {
    return {
      isValid: false,
      reason: 'Republic of Korea flag is anachronistic before South Korean independence on August 15, 1948',
    };
  }
  if (metadata.entity_id === 'PRK_1948' && (targetDate < '1948-09-08' || targetDate >= '1992-10-22')) {
    return {
      isValid: false,
      reason: 'PRK_1948 applies from September 8, 1948 through October 21, 1992 (superseded by PRK_1992)',
    };
  }
  if (metadata.entity_id === 'PRK_1992' && targetDate < '1992-10-22') {
    return {
      isValid: false,
      reason: 'PRK_1992 standardized 1:2 flag took effect on October 22, 1992',
    };
  }
  if (metadata.entity_id === 'APG_1948' && targetDate < '1948-09-22') {
    return {
      isValid: false,
      reason: 'All-Palestine Government flag is anachronistic before Gaza proclamation on September 22, 1948',
    };
  }
  if (metadata.entity_id === 'NSS_1948' && targetDate < '1948-08-30') {
    return {
      isValid: false,
      reason: 'Negara Sumatera Selatan flag is anachronistic before August 30, 1948',
    };
  }
  if (metadata.entity_id === 'NJT_1948' && targetDate < '1948-11-26') {
    return {
      isValid: false,
      reason: 'Negara Jawa Timur flag is anachronistic before November 26, 1948',
    };
  }

  // Guardrail 10: Mid-1949 entities (BRD/RFT May 23, 1949 & State of Vietnam June 1949)
  if (metadata.entity_id === 'BRD_1949' && targetDate < '1949-05-23') {
    return {
      isValid: false,
      reason: 'Federal Republic of Germany (BRD) flag is anachronistic before the Grundgesetz of May 23, 1949',
    };
  }
  if (metadata.entity_id === 'SVN_1949' && targetDate < '1949-06-02') {
    return {
      isValid: false,
      reason: 'State of Vietnam flag is anachronistic before the June 1949 State of Vietnam establishment',
    };
  }

  // Guardrail 11: H2 1949 entities (PRC, DDR without emblem, HUN People's Republic, RIS, Laos, Cambodia, ROK 1949)
  if (metadata.entity_id === 'PRC_1949' && targetDate < '1949-10-01') {
    return {
      isValid: false,
      reason: 'PRC Five-Star Red Flag is anachronistic before October 1, 1949 proclamation in Beijing',
    };
  }
  if (metadata.entity_id === 'DDR_1949' && targetDate < '1949-10-07') {
    return {
      isValid: false,
      reason: 'DDR flag is anachronistic before October 7, 1949 founding of East Germany',
    };
  }
  if (metadata.entity_id === 'DDR_1949' && targetDate >= '1959-10-01') {
    return {
      isValid: false,
      reason: 'Plain black-red-gold DDR flag ended on October 1, 1959 when hammer-and-compass emblem was added',
    };
  }
  if (metadata.entity_id === 'DDR_1959' && (targetDate < '1959-10-01' || targetDate > '1990-10-02')) {
    return {
      isValid: false,
      reason: 'DDR hammer-and-compass flag applies strictly from the October 1, 1959 flag law until October 2, 1990',
    };
  }
  if (metadata.entity_id === 'HUN_1949' && targetDate < '1949-08-20') {
    return {
      isValid: false,
      reason: 'Hungarian People\'s Republic (Rákosi emblem) flag is anachronistic before August 20, 1949 Constitution',
    };
  }
  if (metadata.entity_id === 'RIS_1949' && targetDate < '1949-12-27') {
    return {
      isValid: false,
      reason: 'United States of Indonesia (RIS) sovereignty flag metadata applies from December 27, 1949 transfer',
    };
  }
  if (metadata.entity_id === 'LAO_1949' && targetDate < '1949-07-19') {
    return {
      isValid: false,
      reason: 'Kingdom of Laos Associated State flag is anachronistic before July 19, 1949 Franco-Lao Convention',
    };
  }
  if (metadata.entity_id === 'CAM_1949' && targetDate < '1949-11-08') {
    return {
      isValid: false,
      reason: 'Kingdom of Cambodia Associated State flag is anachronistic before November 8, 1949 treaty',
    };
  }
  if (metadata.entity_id === 'ROK_1949' && targetDate < '1949-10-15') {
    return {
      isValid: false,
      reason: '1949 standardized ROK Taegeukgi is anachronistic before October 15, 1949 adoption',
    };
  }

  // Guardrail 12: H1 1950 entities (India Republic Jan 26, AFIS Somalia Apr 1, RMS Ambon Apr 25, Malaya 11-stripe May 26)
  if (metadata.entity_id === 'IND_REP_1950' && targetDate < '1950-01-26') {
    return {
      isValid: false,
      reason: 'Republic of India flag status applies from January 26, 1950 Constitution',
    };
  }
  if (metadata.entity_id === 'AFIS_1950' && (targetDate < '1950-04-01' || targetDate > '1960-06-30')) {
    return {
      isValid: false,
      reason: 'AFIS Somaliland UN trusteeship flag is valid only between April 1, 1950 and June 30, 1960',
    };
  }
  if (metadata.entity_id === 'RMS_1950' && targetDate < '1950-04-25') {
    return {
      isValid: false,
      reason: 'Republic of South Moluccas (RMS) Benang Raja flag is anachronistic before April 25, 1950 proclamation',
    };
  }
  if (metadata.entity_id === 'MAL_FED_1950' && (targetDate < '1950-05-26' || targetDate > '1963-09-15')) {
    return {
      isValid: false,
      reason: 'Federation of Malaya 11-stripe / 11-point star flag is valid only from May 26, 1950 to September 15, 1963 (before 14-stripe Malaysia flag)',
    };
  }

  // Guardrail 13: H2 1950 entities (UNC Korea July 7, Unitary Republic of Indonesia Aug 17 abolishing RIS/NST/NIT)
  if (metadata.entity_id === 'UNC_1950' && targetDate < '1950-07-07') {
    return {
      isValid: false,
      reason: 'United Nations Command (UNC) Korea insignia is anachronistic before UNSC Resolution 84 of July 7, 1950',
    };
  }
  if (metadata.entity_id === 'IDN_UNITARY_1950' && targetDate < '1950-08-17') {
    return {
      isValid: false,
      reason: 'Unitary Republic of Indonesia status is anachronistic before the August 17, 1950 dissolution of the RIS federation',
    };
  }
  if ((metadata.entity_id === 'RIS_1949' || metadata.entity_id === 'NST_1947' || metadata.entity_id === 'NIT_1946') && targetDate >= '1950-08-17') {
    return {
      isValid: false,
      reason: 'RIS and federal Negara flags (NST, NIT) were dissolved into the unitary Republic of Indonesia on August 17, 1950',
    };
  }

  // Guardrail 14: H1 1951 updates (Dominion of Ceylon minorities stripes Mar 2, 1951; Tibet 17-Point Agreement PRC sovereignty May 23, 1951)
  if (metadata.entity_id === 'CEY_1951' && targetDate < '1951-03-02') {
    return {
      isValid: false,
      reason: 'Dominion of Ceylon flag with green and saffron minority stripes was adopted only on March 2, 1951',
    };
  }
  if (metadata.entity_id === 'CEY_1948' && targetDate >= '1951-03-02') {
    return {
      isValid: false,
      reason: '1948 Ceylon Lion flag without green/saffron stripes was superseded on March 2, 1951',
    };
  }
  if (metadata.entity_id === 'TIB_GANDEN' && targetDate >= '1951-05-23') {
    return {
      isValid: false,
      reason: 'As a sovereign national flag, Snow Lion flag was superseded by PRC sovereignty under the May 23, 1951 Seventeen-Point Agreement (Snow Lion remains regional Kashag emblem only)',
    };
  }
  if (metadata.entity_id === 'TIB_PRC_1951' && targetDate < '1951-05-23') {
    return {
      isValid: false,
      reason: 'PRC Five-Star Red Flag sovereignty over Tibet is anachronistic before the Seventeen-Point Agreement of May 23, 1951',
    };
  }

  // Guardrail 15: H2 1951 updates (United Kingdom of Libya independence Dec 24, 1951)
  if (metadata.entity_id === 'LBY_1951' && targetDate < '1951-12-24') {
    return {
      isValid: false,
      reason: 'United Kingdom of Libya trband flag is anachronistic before Libyan independence on December 24, 1951',
    };
  }

  // Guardrail 16: 1952 updates (Japan full sovereignty Apr 28, Puerto Rico Commonwealth Jul 24-25, Autonomous Eritrea Sep 15, Romania RPR red-star coat of arms Sep 24)
  if (metadata.entity_id === 'JAP_SOVEREIGN_1952' && targetDate < '1952-04-28') {
    return {
      isValid: false,
      reason: 'Post-occupation fully sovereign Japanese Hinomaru status is anachronistic before the San Francisco Peace Treaty entered into force on April 28, 1952',
    };
  }
  if (metadata.entity_id === 'JAP_SCAP' && targetDate >= '1952-04-28') {
    return {
      isValid: false,
      reason: 'SCAP Allied Occupation flag status ended when the San Francisco Peace Treaty entered into force on April 28, 1952',
    };
  }
  if (metadata.entity_id === 'PRI_1952' && targetDate < '1952-07-24') {
    return {
      isValid: false,
      reason: 'Commonwealth of Puerto Rico official dark-blue triangle flag is anachronistic before July 24–25, 1952',
    };
  }
  if (metadata.entity_id === 'ERI_1952' && (targetDate < '1952-09-15' || targetDate > '1962-11-14')) {
    return {
      isValid: false,
      reason: 'Autonomous Eritrea UN-blue olive-wreath flag applies only between September 15, 1952 and November 14, 1962 (abolished upon Ethiopian annexation on November 15, 1962)',
    };
  }
  if (metadata.entity_id === 'ROM_RPR_1952' && targetDate < '1952-09-24') {
    return {
      isValid: false,
      reason: 'Romanian People\'s Republic coat of arms with red star was adopted only with the September 24, 1952 Constitution',
    };
  }
  if (metadata.entity_id === 'ROM_RPR_1948' && targetDate >= '1952-09-24') {
    return {
      isValid: false,
      reason: '1948 Romanian RPR flag without the red star was superseded by the September 24, 1952 Constitution flag',
    };
  }

  // Guardrail 17: 1953 updates (Rhodesia & Nyasaland Sep 7, Egypt Liberation Jun 18, Cambodia full sovereignty Nov 9, no 2-green-star UAR flag before Feb 22, 1958)
  if (metadata.entity_id === 'FRN_1953' && targetDate < '1953-09-07') {
    return {
      isValid: false,
      reason: 'Federation of Rhodesia and Nyasaland Blue Ensign is anachronistic before its adoption on September 7, 1953',
    };
  }
  if (metadata.entity_id === 'FO_1940' && targetDate < '1940-04-25') {
    return {
      isValid: false,
      reason: 'Faroe Islands Merkið official recognition is anachronistic before British Admiralty authorization on April 25, 1940',
    };
  }
  if (metadata.entity_id === 'AX_1954' && targetDate < '1954-04-03') {
    return {
      isValid: false,
      reason: 'Åland Islands official Nordic cross flag is anachronistic before its adoption on April 3, 1954',
    };
  }
  if (metadata.entity_id === 'DANZIG_1920' && (targetDate < '1920-11-15' || targetDate >= '1939-09-01')) {
    return {
      isValid: false,
      reason: 'Free City of Danzig (Freie Stadt Danzig) flag is valid only between November 15, 1920 and August 31, 1939 (annexed into Germany on September 1, 1939)',
    };
  }
  if (metadata.entity_id === 'POL_SECOND_REP' && (targetDate < '1928-03-28' || targetDate >= '1945-01-01')) {
    return {
      isValid: false,
      reason: 'Second Polish Republic crowned-eagle state flag applies from March 28, 1928 through 1944, superseded domestically from January 1, 1945 by the Provisional Government uncrowned emblem',
    };
  }
  if (metadata.entity_id === 'POL_POSTWAR' && (targetDate < '1945-01-01' || targetDate > '1980-01-31')) {
    return {
      isValid: false,
      reason: 'Postwar Polish People\'s Republic uncrowned-eagle vermilion flag is anachronistic before 1945 or after the January 31, 1980 heraldic law reform',
    };
  }
  if (metadata.entity_id === 'POL_1980' && (targetDate < '1980-02-01' || targetDate > '1990-02-22')) {
    return {
      isValid: false,
      reason: 'Poland January 31, 1980 CIELUV-crimson uncrowned-eagle state flag applies from February 1, 1980 to February 22, 1990',
    };
  }
  if (metadata.entity_id === 'EGY_LIB_1953' && targetDate < '1953-06-18') {
    return {
      isValid: false,
      reason: 'Republic of Egypt Liberation Flag (Alam al-Tahrir) is anachronistic as state ensign before the Republic proclamation on June 18, 1953',
    };
  }
  if (metadata.entity_id === 'CAM_SOVEREIGN_1953' && targetDate < '1953-11-09') {
    return {
      isValid: false,
      reason: 'Kingdom of Cambodia full sovereign flag status applies from November 9, 1953 transfer of powers',
    };
  }
  if (
    (metadata.entity_id.includes('UAR') || metadata.asset.file_name.includes('United_Arab_Republic')) &&
    targetDate < '1958-02-22'
  ) {
    return {
      isValid: false,
      reason: 'Two-green-star United Arab Republic flag is anachronistic before February 22, 1958',
    };
  }

  // Guardrail 18: 1954 updates (London Memorandum TLT dissolved Oct 26, Australia Flags Act Apr 14, DRV broad-star flag kept until Nov 30, 1955)
  if ((metadata.entity_id === 'AMG_TRIESTE' || metadata.entity_id === 'VUJA_TLT_B') && targetDate >= '1954-10-26') {
    return {
      isValid: false,
      reason: 'Free Territory of Trieste (AMG Zona A / VUJA Zona B) was dissolved on October 26, 1954 under the London Memorandum',
    };
  }
  if (metadata.entity_id === 'AST_FLAGS_ACT_1954' && targetDate < '1954-04-14') {
    return {
      isValid: false,
      reason: 'Australia Flags Act 1953 legal status took effect only on April 14, 1954',
    };
  }
  if ((metadata.entity_id === 'VIE_1955' || metadata.asset.file_name === 'Flag_of_Vietnam.svg') && targetDate < '1955-11-30') {
    return {
      isValid: false,
      reason: 'Post-1955 narrow-star DRV/Vietnam flag is anachronistic before November 30, 1955 (1945-1955 broad-star design applies in 1954)',
    };
  }
  if (metadata.entity_id === 'VIE_DRV' && targetDate >= '1955-11-30') {
    return {
      isValid: false,
      reason: '1945–1955 broad-star DRV flag was superseded on November 30, 1955 by the straight-edged five-pointed star Flag_of_Vietnam.svg',
    };
  }

  // Guardrail 19: Iceland (17 Jun 1944 Republic shade shift) & Peru (31 Mar 1950 Decree-Law 11323)
  if (metadata.entity_id === 'ICE_KINGDOM' && targetDate >= '1944-06-17') {
    return {
      isValid: false,
      reason: 'Kingdom of Iceland light-blue flag (1918–1944) was superseded by Law No. 34/1944 upon the proclamation of the Republic on June 17, 1944',
    };
  }
  if (metadata.entity_id === 'ICE_REP' && targetDate < '1944-06-17') {
    return {
      isValid: false,
      reason: 'Republic of Iceland dark-blue flag is anachronistic before the Republic proclamation on June 17, 1944',
    };
  }
  if (metadata.entity_id === 'PRU' && targetDate >= '1950-03-31') {
    return {
      isValid: false,
      reason: 'Peru 1825–1950 National Flag with Coat of Arms was superseded by Decree-Law No. 11323 on March 31, 1950',
    };
  }
  if (metadata.entity_id === 'PRU_1950' && targetDate < '1950-03-31') {
    return {
      isValid: false,
      reason: 'Peru post-1950 plain Bandera Nacional (Decree-Law No. 11323) is anachronistic before March 31, 1950',
    };
  }
  if (metadata.entity_id === 'VEN_1930' && targetDate >= '1954-02-17') {
    return {
      isValid: false,
      reason: 'Pre-1954 Venezuelan national flag without Coat of Arms was superseded by the Ley de Bandera, Escudo e Himno Nacional on February 17, 1954',
    };
  }
  if (metadata.entity_id === 'VEN_1954' && targetDate < '1954-02-17') {
    return {
      isValid: false,
      reason: 'Post-1954 Venezuelan flag with República de Venezuela Coat of Arms is anachronistic before February 17, 1954',
    };
  }

  // Guardrail 20: Unione Sovietica (Statuto 19 agosto 1955) e Paraguay (15 luglio 1954)
  if (metadata.entity_id === 'SOV_1936' && targetDate >= '1955-08-19') {
    return {
      isValid: false,
      reason: 'Pre-August 1955 Soviet 1936 Constitution flag design is superseded by the August 19, 1955 Statute flag',
    };
  }
  if (metadata.entity_id === 'SOV_1955' && (targetDate < '1955-08-19' || targetDate > '1980-08-14')) {
    return {
      isValid: false,
      reason: 'Soviet August 19, 1955 Statute flag is anachronistic outside August 19, 1955 – August 14, 1980',
    };
  }
  if (metadata.entity_id === 'SOV_1980' && targetDate < '1980-08-15') {
    return {
      isValid: false,
      reason: 'Soviet August 15, 1980 Statute flag is anachronistic before August 15, 1980',
    };
  }
  if (metadata.entity_id === 'PAR_1842' && targetDate >= '1954-07-15') {
    return {
      isValid: false,
      reason: 'Paraguay 1842–1954 flag emblem was superseded on July 15, 1954',
    };
  }
  if (metadata.entity_id === 'PAR_1954' && (targetDate < '1954-07-15' || targetDate > '1988-05-14')) {
    return {
      isValid: false,
      reason: 'Paraguay 1954–1988 flag emblem is anachronistic outside July 15, 1954 – May 14, 1988',
    };
  }

  // Guardrail 21: Indipendenze e modifiche araldiche del 1956 (Sudan, Marocco, Tunisia, Pakistan Repubblica Islamica, Ungheria post-1956)
  if (metadata.entity_id === 'SUD_1956' && (targetDate < '1956-01-01' || targetDate > '1970-05-19')) {
    return {
      isValid: false,
      reason: 'Republic of Sudan 1956–1970 blue-yellow-green tricolor is anachronistic outside January 1, 1956 – May 19, 1970',
    };
  }
  if (metadata.entity_id === 'MAR_1956' && targetDate < '1956-03-02') {
    return {
      isValid: false,
      reason: 'Restored sovereign Moroccan national flag status is anachronistic before the March 2, 1956 joint declaration',
    };
  }
  if (metadata.entity_id === 'TUN_1956' && targetDate < '1956-03-20') {
    return {
      isValid: false,
      reason: 'Sovereign Kingdom of Tunisia flag status is anachronistic before the March 20, 1956 independence protocol',
    };
  }
  if (metadata.entity_id === 'HUN_1949' && targetDate >= '1956-10-23') {
    return {
      isValid: false,
      reason: 'Hungarian 1949 Rákosi-emblem flag was abolished during the October 23, 1956 Revolution and never restored under Kádár',
    };
  }
  if (metadata.entity_id === 'HUN_1956' && targetDate < '1956-10-23') {
    return {
      isValid: false,
      reason: 'Post-October 1956 Hungarian plain tricolor without Rákosi emblem is anachronistic before October 23, 1956',
    };
  }
  if (metadata.entity_id === 'PAK' && targetDate >= '1956-03-23') {
    return {
      isValid: false,
      reason: 'Dominion of Pakistan constitutional status ended when the Islamic Republic of Pakistan Constitution took effect on March 23, 1956',
    };
  }
  if (metadata.entity_id === 'PAK_1956' && targetDate < '1956-03-23') {
    return {
      isValid: false,
      reason: 'Islamic Republic of Pakistan status is anachronistic before the March 23, 1956 Constitution',
    };
  }

  // Guardrail 22: Aggiornamenti vessillologici 1957 (Ghana 6 mar, Malesia sovrana 31 ago, Ungheria Legge II 23 mag, Canada foglie rosse 8 ott; Egitto ancora pre-RAU 1958)
  if (metadata.entity_id === 'GHA_1957' && (targetDate < '1957-03-06' || targetDate > '1964-01-01')) {
    return {
      isValid: false,
      reason: 'Ghana 1957 panafrican tricolor with black star is anachronistic outside March 6, 1957 – January 1, 1964',
    };
  }
  if (metadata.entity_id === 'CAN_1921' && targetDate >= '1957-10-08') {
    return {
      isValid: false,
      reason: 'Canadian Red Ensign with green maple leaves was superseded on October 8, 1957 by the red-leaf Canadian Red Ensign',
    };
  }
  if (metadata.entity_id === 'CAN_1957' && (targetDate < '1957-10-08' || targetDate >= '1965-02-15')) {
    return {
      isValid: false,
      reason: 'Canadian Red Ensign with red maple leaves is valid only between October 8, 1957 and February 14, 1965',
    };
  }
  if ((metadata.entity_id === 'EGY' || metadata.entity_id === 'EGY_LIB_1953') && targetDate >= '1958-02-22') {
    return {
      isValid: false,
      reason: 'Pre-UAR Egyptian 1922 green flag / 1953 Liberation flag ended upon the United Arab Republic union on February 22, 1958',
    };
  }

  // Guardrail 23: Approfondimento vessillologico 1936 (URSS 1924 vs 5 dic 1936, Liechtenstein senza corona vs 24 giu 1937, Arabia Saudita 1934 vs 15 mar 1938, Spagna 1936 vs 2 feb 1938, Mengjiang mag 1936 vs nov 1937, Turchia Legge 29 mag 1936)
  if (metadata.entity_id === 'SOV_1924' && targetDate >= '1936-12-05') {
    return {
      isValid: false,
      reason: 'Soviet 1924 state flag was superseded on December 5, 1936 by the 1936 Constitution flag',
    };
  }
  if (metadata.entity_id === 'SOV_1936' && targetDate < '1936-12-05') {
    return {
      isValid: false,
      reason: 'Soviet 1936 Constitution flag is anachronistic before December 5, 1936',
    };
  }
  if (metadata.entity_id === 'LIE_1921' && targetDate >= '1937-06-24') {
    return {
      isValid: false,
      reason: 'Crownless 1921–1937 Liechtenstein flag was superseded on June 24, 1937 when the golden crown was added',
    };
  }
  if (metadata.entity_id === 'LIE' && targetDate < '1937-06-24') {
    return {
      isValid: false,
      reason: 'Crowned Liechtenstein flag is anachronistic before June 24, 1937 (1936 Berlin Olympics discovery)',
    };
  }
  if (metadata.entity_id === 'SAU_1932_1934' && targetDate < '1932-09-23') {
    return {
      isValid: false,
      reason: 'SAU_1932_1934 Kingdom of Saudi Arabia flag was adopted on Sep 23, 1932 (Hejaz and Nejd prior)',
    };
  }
  if (metadata.entity_id === 'SAU_HEJAZ_NEJD' && targetDate >= '1932-09-23') {
    return {
      isValid: false,
      reason: 'SAU_HEJAZ_NEJD flag was superseded on Sep 23, 1932 by unified Kingdom of Saudi Arabia',
    };
  }
  if (metadata.entity_id === 'MAN_1932' && targetDate < '1932-03-01') {
    return {
      isValid: false,
      reason: 'Manchukuo did not exist before March 1, 1932 (Japanese military occupation prior)',
    };
  }
  if ((metadata.entity_id === 'SYR_MANDATE_1932' || metadata.entity_id === 'BHR_1932') && targetDate < '1932-01-01') {
    return {
      isValid: false,
      reason: `${metadata.entity_id} took effect in 1932`,
    };
  }
  if (metadata.entity_id === 'SAU_1934' && targetDate >= '1938-03-15') {
    return {
      isValid: false,
      reason: 'Saudi Arabia 1934–1938 variant was superseded on March 15, 1938',
    };
  }
  if (metadata.entity_id === 'SAU' && targetDate < '1938-03-15') {
    return {
      isValid: false,
      reason: 'Saudi Arabia 1938–1973 standardized flag is anachronistic before March 15, 1938',
    };
  }
  if (metadata.entity_id === 'SPA_1936' && (targetDate < '1936-08-29' || targetDate >= '1938-02-02')) {
    return {
      isValid: false,
      reason: 'Burgos Bando Nacional 1936–1938 flag is valid only from August 29, 1936 to February 1, 1938',
    };
  }
  if (metadata.entity_id === 'SPA' && targetDate < '1938-02-02') {
    return {
      isValid: false,
      reason: 'Francoist Eagle of Saint John flag is anachronistic before February 2, 1938 (Burgos Decree)',
    };
  }
  if (metadata.entity_id === 'MEJ_1936' && targetDate >= '1937-11-22') {
    return {
      isValid: false,
      reason: 'Mongol Military Government 1936–1937 blue canton flag was superseded on November 22, 1937',
    };
  }
  if (metadata.entity_id === 'TUR_1923' && targetDate >= '1936-05-29') {
    return {
      isValid: false,
      reason: 'Pre-Law 2994 Turkish crescent flag was superseded on May 29, 1936',
    };
  }
  if (metadata.entity_id === 'TUR' && targetDate < '1936-05-29') {
    return {
      isValid: false,
      reason: 'Turkish Flag Law No. 2994 (May 29, 1936) geometric specification is anachronistic before May 29, 1936',
    };
  }

  // Guardrail 24: Aggiornamenti vessillologici 1958 e vincoli anti-anacronismo 1959
  if (metadata.entity_id === 'GUI_1958' && targetDate < '1958-10-02') {
    return {
      isValid: false,
      reason: 'Republic of Guinea flag is anachronistic before Guinean independence on October 2, 1958',
    };
  }
  if (metadata.entity_id === 'WIF_1958' && (targetDate < '1958-01-03' || targetDate > '1962-05-31')) {
    return {
      isValid: false,
      reason: 'West Indies Federation flag is valid only between January 3, 1958 and May 31, 1962',
    };
  }
  if (metadata.entity_id === 'MAD_1958' && targetDate < '1958-10-14') {
    return {
      isValid: false,
      reason: 'Malagasy Republic flag is anachronistic before October 14, 1958',
    };
  }
  if (metadata.entity_id === 'COG_1958' && targetDate < '1958-08-18') {
    return {
      isValid: false,
      reason: 'Republic of the Congo diagonal tricolor is anachronistic before August 18, 1958',
    };
  }
  if (metadata.entity_id === 'CAF_1958' && targetDate < '1958-12-01') {
    return {
      isValid: false,
      reason: 'Central African Republic flag is anachronistic before December 1, 1958',
    };
  }
  if (metadata.entity_id === 'SYR' && targetDate >= '1958-02-22' && targetDate <= '1961-09-27') {
    return {
      isValid: false,
      reason: 'Three-red-star Syrian Republic flag was suspended during the United Arab Republic union (1958–1961)',
    };
  }
  if (
    (metadata.entity_id.includes('IRQ_1959') || metadata.asset?.file_name?.includes('1959–1963')) &&
    targetDate < '1959-07-14'
  ) {
    return {
      isValid: false,
      reason: "Iraq's 1959 Qasim vertical flag with eight-pointed star was adopted only on July 14, 1959 (anachronistic in 1958)",
    };
  }

  // Guardrail 25: British Raj (Red Ensign & Viceroy 1885–1947) vs Dominions of India/Pakistan (15 Aug 1947)
  if ((metadata.entity_id === 'RAJ_BRITISH' || metadata.entity_id === 'RAJ_VICEROY') && targetDate >= '1947-08-15') {
    return {
      isValid: false,
      reason: 'British Raj Star of India ensign and Viceroy standard ended upon the Partition and Independence of India and Pakistan on August 14–15, 1947',
    };
  }
  if ((metadata.entity_id === 'IND' || metadata.entity_id === 'IND_REP_1950') && targetDate < '1947-08-15') {
    return {
      isValid: false,
      reason: 'Dominion / Republic of India Tiranga became state flag upon independence on August 15, 1947 (prior state was the British Raj)',
    };
  }
  if ((metadata.entity_id === 'PAK' || metadata.entity_id === 'PAK_1956') && targetDate < '1947-08-14') {
    return {
      isValid: false,
      reason: 'Dominion / Islamic Republic of Pakistan flag became effective upon independence on August 14, 1947',
    };
  }

  // Guardrail 26: Colonie UK/BEL/FRA Trust, Cina Sovietica/PLA, Bandiere di Guerra (RSI/JAP/GER) & RSS Sovietiche
  if (metadata.entity_id === 'BUR_1939' && (targetDate < '1939-02-06' || targetDate >= '1948-01-04')) {
    return {
      isValid: false,
      reason: 'British Burma Blue Ensign is valid only between February 6, 1939 and January 3, 1948',
    };
  }
  if (metadata.entity_id === 'CEY_1875' && targetDate >= '1948-02-04') {
    return {
      isValid: false,
      reason: 'Colonial Ceylon Blue Ensign ended upon independence on February 4, 1948',
    };
  }
  if (metadata.entity_id === 'GHA_COLONIAL' && targetDate >= '1957-03-06') {
    return {
      isValid: false,
      reason: 'Gold Coast Blue Ensign ended upon Ghanaian independence on March 6, 1957',
    };
  }
  if (metadata.entity_id === 'JAM_1906' && targetDate >= '1958-01-01') {
    return {
      isValid: false,
      reason: '1906 Colonial Jamaica Blue Ensign ended upon West Indies Federation accession in January 1958',
    };
  }
  if (metadata.entity_id === 'MLT_1943' && targetDate < '1943-12-28') {
    return {
      isValid: false,
      reason: 'Malta Blue Ensign with George Cross is anachronistic before December 28, 1943',
    };
  }
  if (metadata.entity_id === 'TOG_1957' && (targetDate < '1957-01-01' || targetDate >= '1960-04-27')) {
    return {
      isValid: false,
      reason: 'French Togoland autonomous flag with French canton was adopted in 1957 (anachronistic before 1957)',
    };
  }
  if (metadata.entity_id === 'CSR_1931' && targetDate > '1937-09-22') {
    return {
      isValid: false,
      reason: 'Chinese Soviet Republic flag ended after dissolution into the Second United Front on September 22, 1937',
    };
  }
  if (metadata.entity_id === 'PLA_1949' && targetDate < '1949-06-15') {
    return {
      isValid: false,
      reason: "Chinese People's Liberation Army flag was officially adopted on June 15, 1949",
    };
  }
  if (metadata.entity_id === 'JAP_NAVY' && targetDate > '1945-09-02') {
    return {
      isValid: false,
      reason: 'Imperial Japanese Navy war ensign was abolished after Japan surrendered on September 2, 1945',
    };
  }
  if (metadata.entity_id === 'GER_WAR' && (targetDate < '1938-05-01' || targetDate > '1945-05-08')) {
    return {
      isValid: false,
      reason: '1938–1945 Reichskriegsflagge is valid only between 1938 and the May 8, 1945 German capitulation',
    };
  }
  if (metadata.entity_id === 'RSI_CIVIL' && (targetDate < '1943-09-08' || targetDate > '1945-04-25')) {
    return {
      isValid: false,
      reason: 'RSI civil tricolore applies only during September 1943 – April 1945',
    };
  }
  if ((metadata.entity_id === 'KFSSR_1940' || metadata.entity_id === 'KFSSR_1953') && (targetDate < '1940-03-31' || targetDate > '1956-07-16')) {
    return {
      isValid: false,
      reason: 'Karelo-Finnish SSR existed only between March 31, 1940 and July 16, 1956',
    };
  }
  if (metadata.entity_id === 'UKR_SSR_1949' && targetDate < '1949-11-21') {
    return {
      isValid: false,
      reason: 'Ukrainian SSR blue-striped flag was adopted on November 21, 1949',
    };
  }
  if (metadata.entity_id === 'BLR_SSR_1951' && targetDate < '1951-12-25') {
    return {
      isValid: false,
      reason: 'Byelorussian SSR green-and-ornament flag was adopted on December 25, 1951',
    };
  }
  if (metadata.entity_id === 'RUS_SFSR_1954' && targetDate < '1954-01-09') {
    return {
      isValid: false,
      reason: 'RSFSR vertical-blue-stripe flag was adopted on January 9, 1954',
    };
  }

  // Guardrail 27: Vessillologia Balcanica — Albania (1939/1943), Banovina & NDH Croazia, Serbia Nedić, Montenegro, Lubiana OZAK
  if (metadata.entity_id === 'ALB_1939' && (targetDate < '1939-04-07' || targetDate > '1943-09-07')) {
    return {
      isValid: false,
      reason: 'Italian Personal Union Albanian flag with fasces applies only between April 7, 1939 and September 7, 1943',
    };
  }
  if (metadata.entity_id === 'ALB_1943' && (targetDate < '1943-09-08' || targetDate > '1944-11-28')) {
    return {
      isValid: false,
      reason: 'German-occupied Albanian Regency flag applies only between September 8, 1943 and November 28, 1944',
    };
  }
  if (metadata.entity_id === 'CRO_BANOVINA_1939' && (targetDate < '1939-08-26' || targetDate >= '1941-04-06')) {
    return {
      isValid: false,
      reason: 'Banovina of Croatia flag applies only between August 26, 1939 and April 5, 1941',
    };
  }
  if (metadata.entity_id === 'CRO_WAR_1941' && (targetDate < '1941-04-06' || targetDate > '1945-05-08')) {
    return {
      isValid: false,
      reason: 'NDH War/State flags apply only between April 6, 1941 and May 8, 1945',
    };
  }
  if (metadata.entity_id === 'SER_1941' && (targetDate < '1941-08-29' || targetDate > '1944-10-20')) {
    return {
      isValid: false,
      reason: "Milan Nedić's Government of National Salvation flag applies only between August 29, 1941 and October 20, 1944",
    };
  }
  if (metadata.entity_id === 'BIH_1908' && (targetDate < '1908-10-05' || targetDate > '1918-10-29')) {
    return {
      isValid: false,
      reason: 'Austro-Hungarian Condominium of Bosnia and Herzegovina provincial flag (BIH_1908) applies only between October 5, 1908 and October 29, 1918',
    };
  }
  if (metadata.entity_id === 'MNE_1905' && (targetDate < '1905-12-19' || targetDate >= '1910-08-28')) {
    return {
      isValid: false,
      reason: 'Principality of Montenegro State Flag (MNE_1905) applies only between December 19, 1905 and August 27, 1910 (before Kingdom proclamation on August 28, 1910)',
    };
  }
  if (metadata.entity_id === 'MNE_1910' && (targetDate < '1910-08-28' || targetDate > '1918-11-26')) {
    return {
      isValid: false,
      reason: 'Kingdom of Montenegro State Flag (MNE_1910) applies only between August 28, 1910 and November 26, 1918',
    };
  }
  if (metadata.entity_id === 'MNE_1941' && (targetDate < '1941-04-06' || targetDate > '1944-12-31')) {
    return {
      isValid: false,
      reason: 'Wartime Montenegro tricolor (Italian Governorate / German occupation) applies only between April 6, 1941 and late 1944',
    };
  }
  if (metadata.entity_id === 'SLO_LAIBACH_1943' && (targetDate < '1943-09-08' || targetDate > '1945-05-08')) {
    return {
      isValid: false,
      reason: 'Province of Ljubljana OZAK / Slovene Home Guard flag applies only between September 8, 1943 and May 8, 1945',
    };
  }
  // Guardrail 28: Federated Malay States (1895–Mar 1946) vs Federation of Malaya (1948+) + Terengganu 1933–1947 + Brunei 1906–1959
  if (metadata.entity_id === 'FMS_1895' && (targetDate < '1895-07-01' || targetDate > '1946-03-31')) {
    return {
      isValid: false,
      reason: 'Federated Malay States (FMS_1895) flag applies only between July 1, 1895 and March 31, 1946 (before Malayan Union / 1948 Federation)',
    };
  }
  if (metadata.entity_id === 'TRG_1933' && (targetDate < '1933-01-01' || targetDate > '1947-12-31')) {
    return {
      isValid: false,
      reason: 'Terengganu (1933–1947) flag variant applies only between 1933 and 1947',
    };
  }
  if (metadata.entity_id === 'BRU_1906' && (targetDate < '1906-01-01' || targetDate > '1959-09-28')) {
    return {
      isValid: false,
      reason: 'Pre-emblem Brunei flag (1906–1959) applies only before September 29, 1959',
    };
  }
  // Guardrail 29: Impero Britannico in Medio Oriente (Aden Apr 1937, Qu'aiti 2 Ott 1939, Kuwait 1921/1940, Qatar 1936/Ago 1949, Trucial No.1 1820–1968)
  if (metadata.entity_id === 'ADEN_1937' && (targetDate < '1937-04-01' || targetDate >= '1963-01-18')) {
    return {
      isValid: false,
      reason: 'Crown Colony of Aden Blue Ensign was adopted after separation from British India on April 1, 1937',
    };
  }
  if (metadata.entity_id === 'ADEN_QUAITI_1880' && targetDate >= '1939-10-02') {
    return {
      isValid: false,
      reason: "Qu'aiti 1880–1939 banner was replaced by the Three-Towers tricolour on October 2, 1939",
    };
  }
  if (metadata.entity_id === 'ADEN_QUAITI_1939' && targetDate < '1939-10-02') {
    return {
      isValid: false,
      reason: "Qu'aiti Three-Towers tricolour was adopted only on October 2, 1939",
    };
  }
  if (metadata.entity_id === 'KUW_1921' && targetDate >= '1940-06-01') {
    return {
      isValid: false,
      reason: 'Kuwait 1921–1940 plain crimson flag was superseded in 1940 by the Shahada/scalloped-edge banner',
    };
  }
  if (metadata.entity_id === 'KUW_1940' && (targetDate < '1940-01-01' || targetDate >= '1961-09-07')) {
    return {
      isValid: false,
      reason: 'Kuwait 1940–1961 flag with scalloped edge and Shahada is anachronistic before 1940',
    };
  }
  if (metadata.entity_id === 'QAT_1936' && targetDate >= '1949-08-20') {
    return {
      isValid: false,
      reason: 'Qatar 1936–1949 diamond-inscribed variant was superseded in August 1949',
    };
  }
  if (metadata.entity_id === 'QAT_1949' && targetDate < '1949-08-20') {
    return {
      isValid: false,
      reason: 'Qatar 1949–1971 maroon 11:30 standard applies only from August 1949',
    };
  }
  if (metadata.entity_id === 'TRUC_1820' && targetDate >= '1969-01-01') {
    return {
      isValid: false,
      reason: 'Trucial Flag No. 1 (1820–1968) was superseded by the Trucial States Council flag in 1968',
    };
  }
  if (metadata.entity_id === 'TRUC_1968' && (targetDate < '1968-01-01' || targetDate >= '1971-12-02')) {
    return {
      isValid: false,
      reason: 'Trucial States Council 7-pointed green star flag applies strictly between 1968 and December 1, 1971',
    };
  }
  if (metadata.entity_id === 'BHS_1964' && (targetDate < '1964-01-07' || targetDate >= '1973-07-10')) {
    return {
      isValid: false,
      reason: 'Bahamas 1964–1973 internal self-government Blue Ensign applies only from January 7, 1964 to July 9, 1973',
    };
  }
  if (metadata.entity_id === 'ADEN_1963' && (targetDate < '1963-01-18' || targetDate >= '1967-11-30')) {
    return {
      isValid: false,
      reason: 'State of Aden 1963–1967 flag applies only between January 18, 1963 and November 29, 1967',
    };
  }
  // Guardrail 30: Bandiere e transizioni araldiche 1959 (USA 49/50 stelle, Singapore, Mali Fed, 7 Repubbliche Comunità Francese, Galles, Brunei, scioglimento Kashag Tibet)
  if (metadata.entity_id === 'USA_49_1959' && (targetDate < '1959-07-04' || targetDate >= '1960-07-04')) {
    return {
      isValid: false,
      reason: 'USA 49-star flag was officially valid only between July 4, 1959 and July 3, 1960',
    };
  }
  if (metadata.entity_id === 'USA_50_1960' && targetDate < '1960-07-04') {
    return {
      isValid: false,
      reason: 'USA 50-star flag (EO 10834) took legal official effect only on July 4, 1960',
    };
  }
  if (metadata.entity_id === 'US_AS_1960' && targetDate < '1960-04-27') {
    return {
      isValid: false,
      reason: 'American Samoa territorial flag was adopted only on April 27, 1960',
    };
  }
  if (metadata.entity_id === 'SGP_1959' && targetDate < '1959-12-03') {
    return {
      isValid: false,
      reason: 'State of Singapore crescent-and-stars flag (Majulah Singapura) was adopted only on December 3, 1959',
    };
  }
  if (metadata.entity_id === 'MLI_FED_1959' && (targetDate < '1959-04-04' || targetDate >= '1961-03-01')) {
    return {
      isValid: false,
      reason: 'Mali Federation kanaga flag applies only from April 4, 1959 to February 28, 1961',
    };
  }
  if (metadata.entity_id === 'MRT_1959' && (targetDate < '1959-04-01' || targetDate > '2017-08-15')) {
    return {
      isValid: false,
      reason: 'Mauritania 1959–2017 green crescent flag was adopted only on April 1, 1959',
    };
  }
  if (metadata.entity_id === 'GAB_1959' && (targetDate < '1959-06-29' || targetDate >= '1960-08-09')) {
    return {
      isValid: false,
      reason: 'Gabon 1959–1960 flag with French tricolour canton applies only from June 29, 1959 to August 8, 1960',
    };
  }
  if (metadata.entity_id === 'TCD_1959' && targetDate < '1959-11-06') {
    return {
      isValid: false,
      reason: 'Chad vertical tricolor was adopted only on November 6, 1959',
    };
  }
  if (metadata.entity_id === 'BEN_1959' && targetDate < '1959-11-16') {
    return {
      isValid: false,
      reason: 'Dahomey (Benin) flag was adopted only on November 16, 1959',
    };
  }
  if (metadata.entity_id === 'NER_1959' && targetDate < '1959-11-23') {
    return {
      isValid: false,
      reason: 'Niger orange-white-green flag with solar disc was adopted only on November 23, 1959',
    };
  }
  if (metadata.entity_id === 'CIV_1959' && targetDate < '1959-12-03') {
    return {
      isValid: false,
      reason: "Côte d'Ivoire orange-white-green vertical tricolor was adopted only on December 3, 1959",
    };
  }
  if (metadata.entity_id === 'HVO_1959' && (targetDate < '1959-12-09' || targetDate >= '1984-08-04')) {
    return {
      isValid: false,
      reason: 'Upper Volta black-white-red tricolor was adopted only on December 9, 1959',
    };
  }
  if (metadata.entity_id === 'UK_WALES_1959' && targetDate < '1959-02-23') {
    return {
      isValid: false,
      reason: 'Modern Red Dragon flag of Wales without royal badge motto was adopted only on February 23, 1959',
    };
  }
  if (metadata.entity_id === 'BRU_1959' && targetDate < '1959-09-29') {
    return {
      isValid: false,
      reason: 'Brunei flag with red state crest was introduced with the Constitution of September 29, 1959',
    };
  }
  if (metadata.entity_id === 'TIB_SNOW_LION_AUTONOMY' && targetDate > '1959-03-28') {
    return {
      isValid: false,
      reason: 'Official regional Kashag Snow Lion flag usage ceased after the PRC State Council Order of March 28, 1959',
    };
  }

  // Guardrail 31: Copertura completa URSS & tutte le 16 Repubbliche Socialiste Sovietiche (ZSFSR 1922–1936, Caucaso, Asia Centrale, Kazakistan 1937–1940, Repubbliche postbelliche)
  if (metadata.entity_id === 'TSFSR_1922' && targetDate > '1936-12-05') {
    return {
      isValid: false,
      reason: 'Transcaucasian SFSR was dissolved into Georgian, Armenian, and Azerbaijan SSRs on December 5, 1936',
    };
  }
  if (metadata.entity_id === 'GEO_SSR_1937' && targetDate < '1936-12-06') {
    return {
      isValid: false,
      reason: 'Separate Georgian SSR flag under the 1936 Constitution applies only after TSFSR dissolution (Dec 1936)',
    };
  }
  if (metadata.entity_id === 'GEO_SSR_1951' && targetDate < '1951-04-11') {
    return {
      isValid: false,
      reason: 'Georgian SSR blue-sun-and-stripe flag was adopted on April 11, 1951',
    };
  }
  if (metadata.entity_id === 'ARM_SSR_1937' && (targetDate < '1936-12-06' || targetDate >= '1940-09-06')) {
    return {
      isValid: false,
      reason: 'Armenian SSR 1937–1940 flag applies only between December 1936 and September 5, 1940',
    };
  }
  if (metadata.entity_id === 'ARM_SSR_1940' && (targetDate < '1940-09-06' || targetDate >= '1952-12-17')) {
    return {
      isValid: false,
      reason: 'Armenian SSR 1940–1952 flag applies only between September 6, 1940 and December 16, 1952',
    };
  }
  if (metadata.entity_id === 'ARM_SSR_1952' && targetDate < '1952-12-17') {
    return {
      isValid: false,
      reason: 'Armenian SSR blue-stripe flag was adopted only on December 17, 1952',
    };
  }
  if (metadata.entity_id === 'AZE_SSR_1937' && (targetDate < '1936-12-06' || targetDate >= '1940-03-20')) {
    return {
      isValid: false,
      reason: 'Azerbaijan SSR 1937–1940 Latin-script flag applies only between December 1936 and March 19, 1940',
    };
  }
  if (metadata.entity_id === 'AZE_SSR_1940' && (targetDate < '1940-03-20' || targetDate >= '1952-10-07')) {
    return {
      isValid: false,
      reason: 'Azerbaijan SSR 1940–1952 Cyrillic flag applies only between March 20, 1940 and October 6, 1952',
    };
  }
  if (metadata.entity_id === 'AZE_SSR_1952' && targetDate < '1952-10-07') {
    return {
      isValid: false,
      reason: 'Azerbaijan SSR blue-band flag was adopted only on October 7, 1952',
    };
  }
  if (metadata.entity_id === 'KAZ_SSR_1937' && (targetDate < '1936-12-06' || targetDate >= '1940-11-10')) {
    return {
      isValid: false,
      reason: 'Kazakh SSR 1937–1940 Latin-Cyrillic flag applies only between December 1936 and November 9, 1940',
    };
  }
  if (metadata.entity_id === 'KAZ_SSR_1940' && (targetDate < '1940-11-10' || targetDate >= '1953-01-24')) {
    return {
      isValid: false,
      reason: 'Kazakh SSR 1940–1953 Cyrillic flag applies only between November 10, 1940 and January 23, 1953',
    };
  }
  if (metadata.entity_id === 'KAZ_SSR_1953' && targetDate < '1953-01-24') {
    return {
      isValid: false,
      reason: 'Kazakh SSR blue-stripe flag was adopted only on January 24, 1953',
    };
  }
  if (metadata.entity_id === 'UZB_SSR_1935' && targetDate >= '1937-02-14') {
    return {
      isValid: false,
      reason: 'Uzbek SSR 1935–1937 flag was superseded on February 14, 1937',
    };
  }
  if (metadata.entity_id === 'UZB_SSR_1937' && (targetDate < '1937-02-14' || targetDate >= '1941-01-16')) {
    return {
      isValid: false,
      reason: 'Uzbek SSR 1937–1941 flag applies only between February 14, 1937 and January 15, 1941',
    };
  }
  if (metadata.entity_id === 'UZB_SSR_1941' && (targetDate < '1941-01-16' || targetDate >= '1952-08-29')) {
    return {
      isValid: false,
      reason: 'Uzbek SSR 1941–1952 Cyrillic flag applies only between January 16, 1941 and August 28, 1952',
    };
  }
  if (metadata.entity_id === 'UZB_SSR_1952' && targetDate < '1952-08-29') {
    return {
      isValid: false,
      reason: 'Uzbek SSR sky-blue fimbriated flag was adopted only on August 29, 1952',
    };
  }
  if (metadata.entity_id === 'TKM_SSR_1926' && targetDate >= '1937-03-02') {
    return {
      isValid: false,
      reason: 'Turkmen SSR 1926–1937 flag was superseded on March 2, 1937',
    };
  }
  if (metadata.entity_id === 'TKM_SSR_1937' && (targetDate < '1937-03-02' || targetDate >= '1940-07-19')) {
    return {
      isValid: false,
      reason: 'Turkmen SSR 1937–1940 Latin-script flag applies only between March 2, 1937 and July 18, 1940',
    };
  }
  if (metadata.entity_id === 'TKM_SSR_1940' && (targetDate < '1940-07-19' || targetDate >= '1953-08-01')) {
    return {
      isValid: false,
      reason: 'Turkmen SSR 1940–1953 Cyrillic flag applies only between July 19, 1940 and July 31, 1953',
    };
  }
  if (metadata.entity_id === 'TKM_SSR_1953' && (targetDate < '1953-08-01' || targetDate >= '1974-09-23')) {
    return {
      isValid: false,
      reason: 'Turkmen SSR 1953 twin-blue-bar flag applies strictly between August 1, 1953 and September 22, 1974',
    };
  }
  if (metadata.entity_id === 'TKM_SSR_1974' && targetDate < '1974-09-23') {
    return {
      isValid: false,
      reason: 'Turkmen SSR 1974 refined flag regulation was adopted only on September 23, 1974',
    };
  }
  if (metadata.entity_id === 'TJK_SSR_1935' && targetDate >= '1936-05-26') {
    return {
      isValid: false,
      reason: 'Tajik SSR 1935–1936 flag was superseded on May 26, 1936',
    };
  }
  if (metadata.entity_id === 'TJK_SSR_1938' && (targetDate < '1938-01-01' || targetDate >= '1940-09-28')) {
    return {
      isValid: false,
      reason: 'Tajik SSR 1938–1940 flag applies only between 1938 and September 27, 1940',
    };
  }
  if (metadata.entity_id === 'TJK_SSR_1940' && (targetDate < '1940-09-28' || targetDate >= '1953-03-20')) {
    return {
      isValid: false,
      reason: 'Tajik SSR 1940–1953 Cyrillic flag applies only between September 28, 1940 and March 19, 1953',
    };
  }
  if (metadata.entity_id === 'TJK_SSR_1953' && targetDate < '1953-03-20') {
    return {
      isValid: false,
      reason: 'Tajik SSR white-and-green striped flag was adopted only on March 20, 1953',
    };
  }
  if (metadata.entity_id === 'KGZ_SSR_1937' && (targetDate < '1936-12-06' || targetDate >= '1940-09-01')) {
    return {
      isValid: false,
      reason: 'Kirghiz SSR 1937–1940 Latin-script flag applies only between December 1936 and August 31, 1940',
    };
  }
  if (metadata.entity_id === 'KGZ_SSR_1940' && (targetDate < '1940-09-01' || targetDate >= '1952-12-22')) {
    return {
      isValid: false,
      reason: 'Kirghiz SSR 1940–1952 Cyrillic flag applies only between September 1940 and December 21, 1952',
    };
  }
  if (metadata.entity_id === 'KGZ_SSR_1952' && targetDate < '1952-12-22') {
    return {
      isValid: false,
      reason: 'Kirghiz SSR white-fimbriated blue band flag was adopted only on December 22, 1952',
    };
  }
  if (metadata.entity_id === 'MDA_SSR_1941' && (targetDate < '1940-06-22' || targetDate >= '1952-01-31')) {
    return {
      isValid: false,
      reason: 'Moldavian SSR 1941–1952 flag applies only from August 1940 to January 30, 1952',
    };
  }
  if (metadata.entity_id === 'MDA_SSR_1952' && targetDate < '1952-01-31') {
    return {
      isValid: false,
      reason: 'Moldavian SSR green-band flag was adopted on January 31, 1952',
    };
  }
  if ((metadata.entity_id === 'EST_SSR_1940' || metadata.entity_id === 'LVA_SSR_1940' || metadata.entity_id === 'LTU_SSR_1940') && targetDate < '1940-08-01') {
    return {
      isValid: false,
      reason: 'Baltic SSR flags are anachronistic before the August 1940 Soviet incorporation',
    };
  }
  if (metadata.entity_id === 'EST_SSR_1953' && targetDate < '1953-02-06') {
    return {
      isValid: false,
      reason: 'Estonian SSR sea-waves flag was adopted on February 6, 1953',
    };
  }
  if (metadata.entity_id === 'LVA_SSR_1953' && targetDate < '1953-01-17') {
    return {
      isValid: false,
      reason: 'Latvian SSR Daugava-waves flag was adopted on January 17, 1953',
    };
  }
  if (metadata.entity_id === 'LTU_SSR_1953' && targetDate < '1953-07-15') {
    return {
      isValid: false,
      reason: 'Lithuanian SSR white-and-green striped flag was adopted on July 15, 1953',
    };
  }

  // Guardrail 32: L'Anno dell'Africa, Cipro, Crisi del Congo & Araldica 1960 (anti-anacronismo 1959 vs 1960 vs 1961)
  if (metadata.entity_id === 'CYP_1960' && (targetDate < '1960-08-16' || targetDate >= '2006-08-20')) {
    return {
      isValid: false,
      reason: 'Republic of Cyprus 1960–2006 copper-map flag took effect only at independence on August 16, 1960',
    };
  }
  if (metadata.entity_id === 'CYP_1922' && targetDate >= '1960-08-16') {
    return {
      isValid: false,
      reason: 'Crown Colony of Cyprus Blue Ensign ended at independence on August 16, 1960',
    };
  }
  if (metadata.entity_id === 'SOM_1960' && targetDate < '1960-07-01') {
    return {
      isValid: false,
      reason: 'Unified Somali Republic sovereign flag applies only from July 1, 1960 merger',
    };
  }
  if (metadata.entity_id === 'CONGO_BEL' && (targetDate < '1908-11-15' || targetDate >= '1960-06-30')) {
    return {
      isValid: false,
      reason: 'Belgian Congo Golden Star territorial ensign ended at independence on June 30, 1960',
    };
  }
  if (metadata.entity_id === 'COD_1960' && (targetDate < '1960-06-30' || targetDate > '1964-06-30')) {
    return {
      isValid: false,
      reason: 'Congo-Léopoldville 6-star blue flag (1960–1964) applies only from June 30, 1960 to June 30, 1964 (before July/Aug 1964 new flag)',
    };
  }
  if (metadata.entity_id === 'KAT_1960' && (targetDate < '1960-07-11' || targetDate > '1963-01-21')) {
    return {
      isValid: false,
      reason: 'State of Katanga secessionist flag applies only between July 11, 1960 and January 21, 1963',
    };
  }
  if (metadata.entity_id === 'SKAS_1960' && (targetDate < '1960-08-08' || targetDate > '1961-12-30')) {
    return {
      isValid: false,
      reason: 'Mining State of South Kasai flag applies only between August 8, 1960 and December 30, 1961',
    };
  }
  if (metadata.entity_id === 'NGA_1960' && targetDate < '1960-10-01') {
    return {
      isValid: false,
      reason: 'Federation of Nigeria green-white-green sovereign flag took effect on October 1, 1960',
    };
  }
  if (metadata.entity_id === 'TOG_1960' && targetDate < '1960-04-27') {
    return {
      isValid: false,
      reason: 'Republic of Togo five-stripe sovereign flag was adopted at independence on April 27, 1960',
    };
  }
  if (metadata.entity_id === 'CMR_1957' && (targetDate < '1957-10-26' || targetDate >= '1961-10-01')) {
    return {
      isValid: false,
      reason: 'Starless Cameroon tricolore applies before the October 1, 1961 union with Southern Cameroons',
    };
  }
  if (metadata.entity_id === 'GAB_1960' && targetDate < '1960-08-09') {
    return {
      isValid: false,
      reason: 'Gabon tricolor without French canton was adopted only on August 9, 1960',
    };
  }
  if (metadata.entity_id === 'GAB_1959' && targetDate >= '1960-08-09') {
    return {
      isValid: false,
      reason: 'Gabon 1959 French-canton flag was superseded on August 9, 1960',
    };
  }
  if (metadata.entity_id === 'SEN_1960' && targetDate < '1960-08-20') {
    return {
      isValid: false,
      reason: 'Senegal green-star tricolor was adopted after leaving the Mali Federation on August 20, 1960',
    };
  }
  if (metadata.entity_id === 'CAMEROONS_UK_1922' && (targetDate < '1922-07-20' || targetDate >= '1961-10-01')) {
    return {
      isValid: false,
      reason: 'British Cameroons Blue Ensign applies only between the League of Nations mandate (July 20, 1922) and final 1961 integration (September 30, 1961)',
    };
  }
  // Guardrail 31: Nuove Bandiere & Indipendenze 1961 (Sierra Leone, Kuwait, Tanganica, Camerun Federale, Mali senza kanaga, Secessione Siriana dalla RAU)
  if (metadata.entity_id === 'SLE_1961' && targetDate < '1961-04-27') {
    return {
      isValid: false,
      reason: 'Sierra Leone sovereign green-white-blue flag took effect on April 27, 1961',
    };
  }
  if (metadata.entity_id === 'SLE_1916' && targetDate >= '1961-04-27') {
    return {
      isValid: false,
      reason: 'Sierra Leone colonial Blue Ensign was superseded at independence on April 27, 1961',
    };
  }
  if (metadata.entity_id === 'KWT_1961' && targetDate < '1961-09-07') {
    return {
      isValid: false,
      reason: 'State of Kuwait four-colour Pan-Arab flag was legally adopted only on September 7, 1961',
    };
  }
  if (metadata.entity_id === 'TGN_1961' && (targetDate < '1961-12-09' || targetDate >= '1964-06-30')) {
    return {
      isValid: false,
      reason: 'Tanganyika green-gold-black independence flag applies only between December 9, 1961 and June 29, 1964 (pre-Tanzania union flag)',
    };
  }
  if (metadata.entity_id === 'CMR_1961' && (targetDate < '1961-10-01' || targetDate >= '1975-05-20')) {
    return {
      isValid: false,
      reason: 'Federal Republic of Cameroon two-star flag applies only from October 1, 1961 to May 19, 1975',
    };
  }
  if (metadata.entity_id === 'MLI_1961' && targetDate < '1961-03-01') {
    return {
      isValid: false,
      reason: 'Republic of Mali tricolore without kanaga figure was adopted only on March 1, 1961',
    };
  }
  if (metadata.entity_id === 'SYR_1961' && (targetDate < '1961-09-28' || targetDate >= '1963-03-08')) {
    return {
      isValid: false,
      reason: 'Restored Syrian Arab Republic 3-red-star independence flag applies from September 28, 1961 to March 7, 1963',
    };
  }
  // Guardrail 32: Nuove Bandiere & Indipendenze 1962 (WSM, RWA, BDI, DZA, JAM, TTO, YAR, UNTEA, UGA)
  if (metadata.entity_id === 'WSM_1962' && targetDate < '1962-01-01') {
    return { isValid: false, reason: 'Western Samoa sovereign flag took effect on independence day, January 1, 1962' };
  }
  if (metadata.entity_id === 'RWA_1962' && (targetDate < '1962-07-01' || targetDate >= '2001-12-31')) {
    return { isValid: false, reason: 'Republic of Rwanda "R" tricolor flag applies from independence on July 1, 1962 to December 30, 2001' };
  }
  if (metadata.entity_id === 'BDI_1962' && (targetDate < '1962-07-01' || targetDate >= '1966-11-28')) {
    return { isValid: false, reason: 'Kingdom of Burundi karyenda-drum flag applies only between July 1, 1962 and November 27, 1966 (pre-3-star republican flag)' };
  }
  if (metadata.entity_id === 'DZA_1962' && targetDate < '1962-07-03') {
    return { isValid: false, reason: 'Algerian sovereign national flag took legal effect upon independence on July 3–5, 1962' };
  }
  if (metadata.entity_id === 'JAM_1962' && targetDate < '1962-08-06') {
    return { isValid: false, reason: 'Jamaica gold-saltire independence flag took effect on August 6, 1962' };
  }
  if (metadata.entity_id === 'TTO_1962' && targetDate < '1962-08-31') {
    return { isValid: false, reason: 'Trinidad and Tobago independence flag took effect on August 31, 1962' };
  }
  if (metadata.entity_id === 'YAR_1962' && (targetDate < '1962-09-27' || targetDate >= '1990-05-22')) {
    return { isValid: false, reason: 'Yemen Arab Republic single-green-star tricolor took effect on September 27, 1962 (unification May 22, 1990)' };
  }
  if (metadata.entity_id === 'UNTEA_1962' && (targetDate < '1962-10-01' || targetDate >= '1963-05-01')) {
    return { isValid: false, reason: 'UNTEA UN administration of West New Guinea applies strictly from October 1, 1962 to April 30, 1963' };
  }
  if (metadata.entity_id === 'UGA_1962' && targetDate < '1962-10-09') {
    return { isValid: false, reason: 'Uganda independence flag took effect on October 9, 1962' };
  }
  // Guardrail 33: Nuove Bandiere & Dissoluzioni 1963 (Malaysia, Kenya, Zanzibar, Iraq, Siria, ex-FRN & Anti-1964)
  if (metadata.entity_id === 'FRN_1953' && targetDate >= '1963-12-31') {
    return { isValid: false, reason: 'Federation of Rhodesia and Nyasaland dissolved on December 31, 1963' };
  }
  if (metadata.entity_id === 'MYS_1963' && targetDate < '1963-09-16') {
    return { isValid: false, reason: '14-stripe Malaysia Jalur Gemilang flag took effect only on September 16, 1963' };
  }
  if (metadata.entity_id === 'KEN_1963' && targetDate < '1963-12-12') {
    return { isValid: false, reason: 'Kenya Maasai-shield independence flag took effect on December 12, 1963' };
  }
  if (metadata.entity_id === 'ZAN_1963' && (targetDate < '1963-12-10' || targetDate > '1964-01-11')) {
    return { isValid: false, reason: 'Sultanate of Zanzibar two-clove independence flag applies strictly from Dec 10, 1963 to Jan 11, 1964 (pre-revolution)' };
  }
  if (metadata.entity_id === 'IRQ_1963' && (targetDate < '1963-07-31' || targetDate > '1991-01-13')) {
    return { isValid: false, reason: 'Iraq 3-green-star tricolor took effect on July 31, 1963 (1963–1991)' };
  }
  if (metadata.entity_id === 'SYR_1963' && (targetDate < '1963-03-08' || targetDate > '1971-12-31')) {
    return { isValid: false, reason: 'Syria 3-green-star Baathist tricolor took effect on March 8, 1963 (1963–1971)' };
  }
  if (metadata.entity_id === 'SRHOD_1963' && (targetDate < '1963-12-31' || targetDate >= '1964-04-08')) {
    return { isValid: false, reason: 'Restored Southern Rhodesia dark Blue Ensign applies strictly Dec 31, 1963 – Apr 7, 1964 (before sky-blue Apr 1964 flag)' };
  }
  // Guardrail 34: Nuove Bandiere & Indipendenze 1964 (Tanzania, Malawi, Malta, Zambia, Congo RDC 1964, Rhodesia Azzurra & Anti-1965)
  if (metadata.entity_id === 'TZA_1964' && targetDate < '1964-06-30') {
    return { isValid: false, reason: 'United Republic of Tanzania flag took effect on June 30, 1964 (after union of Tanganyika and Zanzibar)' };
  }
  if (metadata.entity_id === 'MWI_1964' && (targetDate < '1964-07-06' || targetDate >= '2010-07-29')) {
    return { isValid: false, reason: 'Malawi rising-sun independence flag took effect on July 6, 1964 (1964–2010)' };
  }
  if (metadata.entity_id === 'MLT_1964' && targetDate < '1964-09-21') {
    return { isValid: false, reason: 'State of Malta white-red George Cross flag took effect on September 21, 1964' };
  }
  if (metadata.entity_id === 'ZMB_1964' && (targetDate < '1964-10-24' || targetDate > '1996-12-31')) {
    return { isValid: false, reason: 'Republic of Zambia dark green independence flag applies Oct 24, 1964 – 1996' };
  }
  if (metadata.entity_id === 'COD_1964' && (targetDate < '1964-07-01' || targetDate >= '1966-11-24')) {
    return { isValid: false, reason: 'Democratic Republic of the Congo sky-blue diagonal flag applies July 1964 – Nov 1966' };
  }
  if (metadata.entity_id === 'RHO_1964' && (targetDate < '1964-04-08' || targetDate >= '1968-11-11')) {
    return { isValid: false, reason: 'Rhodesia sky-blue ensign applies Apr 8, 1964 – Nov 10, 1968 (before 1968 green-white-green flag)' };
  }
  if (metadata.entity_id === 'CAN_1965' && targetDate < '1965-02-15') {
    return { isValid: false, reason: 'Canadian Maple Leaf flag took effect on February 15, 1965 (Red Ensign CAN_1957 applies through DIC 1964)' };
  }
  // Guardrail 35: Nuove Bandiere & Indipendenze 1965 (Gambia, Maldive, Singapore sovrana & Anti-1968 Rhodesia verde-bianco-verde)
  if (metadata.entity_id === 'GMB_1965' && targetDate < '1965-02-18') {
    return { isValid: false, reason: 'The Gambia tricolor flag took effect on February 18, 1965 (British Colonial Blue Ensign applies beforehand)' };
  }
  if (metadata.entity_id === 'MDV_1965' && targetDate < '1965-07-26') {
    return { isValid: false, reason: 'Maldives national flag without hoist black-white stripes took effect on July 26, 1965' };
  }
  if (metadata.entity_id === 'SGP_1965' && targetDate < '1965-08-09') {
    return { isValid: false, reason: 'Sovereign Republic of Singapore flag tier (SGP_1965) took effect on August 9, 1965 (use SGP_1959 before separation)' };
  }
  if (metadata.entity_id === 'RHO_1968' && targetDate < '1968-11-11') {
    return { isValid: false, reason: 'Rhodesia green-white-green flag took effect on November 11, 1968 (use Sky Blue Ensign RHO_1964 in 1965)' };
  }
  // Guardrail 36: Nuove Bandiere & Indipendenze 1966 (Guyana, Botswana, Lesotho, Barbados, Ghana NLC 1964 vs 1966 & Burundi 1966 senza 3 stelle)
  if (metadata.entity_id === 'GUY_1966' && targetDate < '1966-05-26') {
    return { isValid: false, reason: 'Guyana Golden Arrowhead flag took effect upon independence on May 26, 1966 (use British Guiana Blue Ensign beforehand)' };
  }
  if (metadata.entity_id === 'BWA_1966' && targetDate < '1966-09-30') {
    return { isValid: false, reason: 'Botswana national flag took effect upon independence from Bechuanaland on September 30, 1966' };
  }
  if (metadata.entity_id === 'LSO_1966' && (targetDate < '1966-10-04' || targetDate >= '1987-01-20')) {
    return { isValid: false, reason: 'Kingdom of Lesotho 1966–1987 mokorotlo flag took effect on October 4, 1966' };
  }
  if (metadata.entity_id === 'BRB_1966' && targetDate < '1966-11-30') {
    return { isValid: false, reason: 'Barbados Broken Trident flag took effect upon independence on November 30, 1966' };
  }
  if (metadata.entity_id === 'GHA_1964' && (targetDate < '1964-01-01' || targetDate >= '1966-02-28')) {
    return { isValid: false, reason: 'Ghana 1964–1966 CPP white-striped flag applied strictly Jan 1, 1964 – Feb 27, 1966' };
  }
  if (metadata.entity_id === 'GHA_1966' && targetDate < '1966-02-28') {
    return { isValid: false, reason: 'Ghana NLC restoration of the 1957 gold stripe took effect on February 28, 1966' };
  }
  if (metadata.entity_id === 'BDI_1966' && (targetDate < '1966-11-29' || targetDate >= '1967-03-29')) {
    return { isValid: false, reason: 'Burundi republican sorghum flag without karyenda drum (BDI_1966) applies Nov 29, 1966 – Mar 28, 1967' };
  }
  if (metadata.entity_id === 'BDI_1967' && targetDate < '1967-06-28') {
    return { isValid: false, reason: 'Burundi 3-red-star republican flag (1967) is anachronistic in DIC 1966 (use BDI_1966 without stars)' };
  }
  // Guardrail 37: Nuove Bandiere 1967 (Yemen del Sud, Biafra, Burundi 3 stelle 28 Giu, Stati Associati Caraibici & Anti-1968)
  if (metadata.entity_id === 'YMD_1967' && targetDate < '1967-11-30') {
    return { isValid: false, reason: 'People\'s Republic of Southern Yemen flag (YMD_1967) took effect on November 30, 1967 (use ADEN/UK beforehand)' };
  }
  if (metadata.entity_id === 'BIA_1967' && (targetDate < '1967-05-30' || targetDate > '1970-01-15')) {
    return { isValid: false, reason: 'Republic of Biafra flag (BIA_1967) applies strictly from secession on May 30, 1967 to January 15, 1970' };
  }
  if (metadata.entity_id === 'ATG_1967' && targetDate < '1967-02-27') {
    return { isValid: false, reason: 'Associated State of Antigua flag (ATG_1967) was adopted on February 27, 1967' };
  }
  if (metadata.entity_id === 'LCA_1967' && (targetDate < '1967-03-01' || targetDate >= '1979-02-22')) {
    return { isValid: false, reason: 'Associated State of Saint Lucia 1967–1979 flag (LCA_1967) took effect on March 1, 1967' };
  }
  if (metadata.entity_id === 'GRD_1967' && (targetDate < '1967-03-03' || targetDate >= '1974-02-07')) {
    return { isValid: false, reason: 'Associated State of Grenada nutmeg flag (GRD_1967) applies March 3, 1967 – February 6, 1974' };
  }
  if (['MUS_1968', 'SWZ_1968', 'GNQ_1968', 'NRU_1968'].includes(metadata.entity_id) && targetDate < '1968-01-01') {
    return { isValid: false, reason: `${metadata.entity_id} independence flag belongs to 1968 and is anachronistic at or before DIC 1967` };
  }
  // Guardrail 38: Nuove Bandiere & Indipendenze 1968 (Nauru, Mauritius, Swaziland, Guinea Equatoriale, Rhodesia 11 Nov 1968 & Anti-1969)
  if (metadata.entity_id === 'NRU_1968' && targetDate < '1968-01-31') {
    return { isValid: false, reason: 'Republic of Nauru 12-star flag took effect upon independence on January 31, 1968' };
  }
  if (metadata.entity_id === 'MUS_1968' && targetDate < '1968-03-12') {
    return { isValid: false, reason: 'Mauritius four-band independence flag took effect on March 12, 1968' };
  }
  if (metadata.entity_id === 'SWZ_1968' && targetDate < '1968-09-06') {
    return { isValid: false, reason: 'Kingdom of Swaziland 1968 independence flag took effect on September 6, 1968' };
  }
  if (metadata.entity_id === 'GNQ_1968' && targetDate < '1968-10-12') {
    return { isValid: false, reason: 'Republic of Equatorial Guinea flag took effect upon independence from Spain on October 12, 1968' };
  }
  if (metadata.entity_id === 'LBY_1951' && targetDate >= '1969-11-07') {
    return { isValid: false, reason: 'Kingdom of Libya 1951–1969 flag was replaced by the plain red-white-black Libyan Arab Republic tricolor on November 7, 1969' };
  }
  if (metadata.entity_id === 'LBY_1969' && (targetDate < '1969-11-07' || targetDate > '1971-12-31')) {
    return { isValid: false, reason: 'Libyan Arab Republic 1969–1972 plain tricolor took effect only on November 7, 1969 (Kingdom of Libya applies through 1968)' };
  }
  if (metadata.entity_id === 'SUD_1970' && targetDate < '1970-05-20') {
    return { isValid: false, reason: 'Sudan pan-Arab tricolor with green triangle was adopted only on May 20, 1970 (1956 blue-yellow-green flag still applies at DIC 1969)' };
  }
  if (metadata.entity_id === 'COG_1970' && targetDate < '1970-01-01') {
    return { isValid: false, reason: "People's Republic of the Congo red flag took effect only on January 1–2, 1970" };
  }
  if (['TON_1970', 'FJI_1970'].includes(metadata.entity_id) && targetDate < '1970-06-04') {
    return { isValid: false, reason: `${metadata.entity_id} 1970 independence flag is anachronistic in DIC 1969 (no sovereign states gained independence in 1969)` };
  }
  // Guardrail 41: Transizioni Vessillologiche 1970 & Anti-1971/1972 (SUD_1970, CAM_1970, FJI_1970, OMN_1970, TON_1970, COG_1970 + NO BGD/BHR/QAT/ARE/ZAI/FAR)
  if (metadata.entity_id === 'CAM_SOVEREIGN_1953' && targetDate >= '1970-10-09') {
    return { isValid: false, reason: 'Kingdom of Cambodia 1953–1970 royal flag was replaced on October 9, 1970 by the Khmer Republic flag (CAM_1970)' };
  }
  if (metadata.entity_id === 'CAM_1970' && (targetDate < '1970-10-09' || targetDate >= '1975-04-17')) {
    return { isValid: false, reason: 'Khmer Republic flag (CAM_1970) took effect on October 9, 1970' };
  }
  if (metadata.entity_id === 'FJI_1970' && targetDate < '1970-10-10') {
    return { isValid: false, reason: 'Dominion of Fiji independence flag (FJI_1970) took effect only on October 10, 1970' };
  }
  if (metadata.entity_id === 'OMN_1856' && targetDate >= '1970-12-17') {
    return { isValid: false, reason: 'Muscat and Oman solid red flag (OMN_1856) was replaced on December 17, 1970 by Sultanate of Oman OMN_1970' };
  }
  if (metadata.entity_id === 'OMN_1970' && (targetDate < '1970-12-17' || targetDate >= '1985-01-01')) {
    return { isValid: false, reason: 'Sultanate of Oman 1970–1984 narrow-red-stripe flag applies strictly Dec 17, 1970 – Dec 31, 1984 (OMN_1985 equal bands from Jan 1, 1985)' };
  }
  if (metadata.entity_id === 'COG_1958' && targetDate >= '1970-01-02') {
    return { isValid: false, reason: 'Republic of the Congo 1958–1970 diagonal tricolor was replaced on January 2, 1970 by the red PRC flag (COG_1970)' };
  }
  if (metadata.entity_id === 'COG_1970' && (targetDate < '1970-01-02' || targetDate >= '1991-06-10')) {
    return { isValid: false, reason: "People's Republic of the Congo red flag (COG_1970) applies strictly January 2, 1970 – June 9, 1991" };
  }
  if (metadata.entity_id === 'GRE_KINGDOM' && targetDate >= '1970-08-18') {
    return { isValid: false, reason: 'Kingdom of Greece crowned flag (GRE_KINGDOM) was replaced on August 18, 1970 by Legislative Decree 48/1970 (GRE_1970)' };
  }
  if (metadata.entity_id === 'GRE_1970' && (targetDate < '1970-08-18' || targetDate >= '1978-12-22')) {
    return { isValid: false, reason: 'Greek dark-blue 7:12 ensign (GRE_1970) was in use from August 18, 1970 until Law 851 took effect on December 22, 1978 (GRE_1978)' };
  }
  if (metadata.entity_id === 'BGD_1971' && targetDate < '1971-03-26') {
    return { isValid: false, reason: 'Anti-1971 Guardrail: Bangladesh flag cannot appear before March 26, 1971 (still East Pakistan in Dec 1970)' };
  }
  if (metadata.entity_id === 'BHR_1971' && targetDate < '1971-08-15') {
    return { isValid: false, reason: 'Anti-1971 Guardrail: Bahrain became independent only on August 15, 1971' };
  }
  if (metadata.entity_id === 'QAT_1971' && targetDate < '1971-09-03') {
    return { isValid: false, reason: 'Anti-1971 Guardrail: Qatar became independent only on September 3, 1971' };
  }
  if ((metadata.entity_id === 'ARE_1971' || metadata.entity_id === 'UAE_1971') && targetDate < '1971-12-02') {
    return { isValid: false, reason: 'Anti-1971 Guardrail: UAE independence flag belongs to December 2, 1971 (Trucial States in Dec 1970)' };
  }
  if ((metadata.entity_id === 'ZAI_1971' || metadata.entity_id === 'ZAR_1971') && targetDate < '1971-10-27') {
    return { isValid: false, reason: 'Anti-1971 Guardrail: Zaire renaming and torch flag began only on October 27, 1971' };
  }
  if (['FAR_1972', 'EGY_1972', 'SYR_1972', 'LBY_1972'].includes(metadata.entity_id) && targetDate < '1972-01-01') {
    return { isValid: false, reason: 'Anti-1972 Guardrail: Hawk of Quraysh Federation of Arab Republics flag took effect only on January 1, 1972' };
  }
  // Guardrail 42: Anti-1972 rigoroso al 31 Dicembre 1971 (NO Bangladesh senza mappa prima del 13 Gen 1972, NO Sri Lanka prima del 22 Mag 1972, NO fine BGD_1971 o RAK_1820 nel Dic 1971)
  if (metadata.entity_id === 'BGD_1972' && targetDate < '1972-01-13') {
    return { isValid: false, reason: 'Anti-1972 Guardrail: Mapless Bangladesh flag was adopted only on January 13, 1972 (1971 Liberation flag still had the golden map on Dec 31, 1971)' };
  }
  if (metadata.entity_id === 'BGD_1971' && targetDate >= '1972-01-13') {
    return { isValid: false, reason: 'Bangladesh golden-map 1971 flag was replaced on January 13, 1972 by the mapless flag' };
  }
  if (metadata.entity_id === 'LKA_1972' && targetDate < '1972-05-22') {
    return { isValid: false, reason: 'Anti-1972 Guardrail: Ceylon became Sri Lanka only on May 22, 1972' };
  }
  if (metadata.entity_id === 'RAK_1820' && targetDate >= '1972-02-10') {
    return { isValid: false, reason: 'Ras al-Khaimah acceded to the UAE Federal Flag on February 10, 1972' };
  }
  if (metadata.entity_id === 'BHR_1972' && targetDate < '1972-02-17') {
    return { isValid: false, reason: 'Bahrain standardized 8-point decree flag applies from February 17, 1972' };
  }
  // Guardrail 43: Anti-1973 rigoroso al 31 Dicembre 1972 (NO Bahamas/Guinea-Bissau 1973, NO repubbliche Grecia/Afghanistan 1973, NO Camerun 1 stella 1975)
  if ((metadata.entity_id === 'BHS_1973' || metadata.entity_id === 'BHS_INDEP') && targetDate < '1973-07-10') {
    return { isValid: false, reason: 'Anti-1973 Guardrail: Bahamas became independent only on July 10, 1973' };
  }
  if (metadata.entity_id === 'GNB_1973' && targetDate < '1973-09-24') {
    return { isValid: false, reason: 'Anti-1973 Guardrail: Guinea-Bissau unilaterally proclaimed independence only on September 24, 1973' };
  }
  if ((metadata.entity_id === 'AFG_1973' || metadata.entity_id === 'AFG_1974') && targetDate < '1973-07-17') {
    return { isValid: false, reason: 'Anti-1973 Guardrail: Kingdom of Afghanistan still existed until July 17, 1973' };
  }
  if (metadata.entity_id === 'GRE_1973' && targetDate < '1973-06-01') {
    return { isValid: false, reason: 'Anti-1973 Guardrail: Greek monarchy was abolished only on June 1, 1973' };
  }
  if (metadata.entity_id === 'CMR_1975' && targetDate < '1975-05-20') {
    return { isValid: false, reason: 'Anti-1973 Guardrail: Cameroon 2-star flag remained in force until May 20, 1975' };
  }
  // Guardrail 44: Anti-1974 rigoroso al 31 Dicembre 1973 (NO AFG 1974 aquila prima del 9 mag 1974, NO BHS_1964 dopo ind. 10 lug 1973, NO GNQ_1968 dopo stemma Nguema 12 lug 1973)
  if (metadata.entity_id === 'VEN_1930' && targetDate < '1930-07-15') {
    return { isValid: false, reason: 'Anti-1930 Guardrail: Venezuela 7-star arc flag adopted July 15, 1930 (use VEN_1905 prior)' };
  }
  if (metadata.entity_id === 'TUV_1930_1935' && targetDate < '1930-10-18') {
    return { isValid: false, reason: 'Anti-1930 Guardrail: Tannu Tuva 1930 flag adopted October 18, 1930 (use TUV_1926 prior)' };
  }
  if (metadata.entity_id === 'SPR' && targetDate < '1931-04-14') {
    return { isValid: false, reason: 'Anti-1931 Guardrail: Second Spanish Republic tricolor adopted on April 14/27, 1931 (Kingdom of Spain SPR_1785 on Dec 31, 1930)' };
  }
  if (metadata.entity_id === 'CCP_CHI_1931' && targetDate < '1931-11-07') {
    return { isValid: false, reason: 'Anti-1931 Guardrail: Chinese Soviet Republic flag adopted at Ruijin on November 7, 1931 (use CCP_CHI_1927 prior)' };
  }
  if (metadata.entity_id === 'AFG_KINGDOM' && targetDate < '1931-10-31') {
    return { isValid: false, reason: 'Anti-1931 Guardrail: Afghanistan 1931–1973 seal adopted October 31, 1931 (use AFG_1929 prior)' };
  }
  if (metadata.entity_id === 'AFG_KINGDOM' && targetDate >= '1973-07-17') {
    return { isValid: false, reason: 'Kingdom of Afghanistan ended on July 17, 1973 (Daoud Khan Republic)' };
  }
  if (metadata.entity_id === 'AFG_1974' && targetDate < '1974-05-09') {
    return { isValid: false, reason: 'Anti-1974 Guardrail: Afghanistan horizontal eagle flag (Daoud Khan) was adopted only on May 9, 1974 (crownless 1973 tricolor on Dec 31, 1973)' };
  }
  if (metadata.entity_id === 'AFG_1973' && (targetDate < '1973-07-17' || targetDate >= '1974-05-09')) {
    return { isValid: false, reason: 'Afghanistan 1973–1974 crownless republican tricolor applies strictly from July 17, 1973 through May 8, 1974' };
  }
  if (metadata.entity_id === 'GNQ_1968' && targetDate >= '1973-07-12') {
    return { isValid: false, reason: 'Equatorial Guinea 1968 cotton-tree arms flag was replaced by the Macías Nguema regime emblem on July 12, 1973' };
  }
  if (metadata.entity_id === 'GNQ_1973' && (targetDate < '1973-07-12' || targetDate > '1979-08-20')) {
    return { isValid: false, reason: 'Equatorial Guinea 1973–1979 Macías Nguema emblem flag applies strictly from July 12, 1973 to August 20, 1979' };
  }
  if (metadata.entity_id === 'BHS_1964' && targetDate >= '1973-07-10') {
    return { isValid: false, reason: 'Bahamas 1964 colonial Blue Ensign ended at independence on July 10, 1973' };
  }
  // Guardrail 45: Transizioni Vessillologiche 1974 & Anti-1975/1984 (GRD_1974, BUR_1974, AFG_1974, ETH_1974, NO TRNC 1984 / ETH 1975)
  if (metadata.entity_id === 'GRD_1967' && targetDate >= '1974-02-07') {
    return { isValid: false, reason: 'Associated State of Grenada nutmeg flag ended upon independence on February 7, 1974' };
  }
  if (metadata.entity_id === 'GRD_1974' && targetDate < '1974-02-07') {
    return { isValid: false, reason: 'Anti-1974 Guardrail: Sovereign Grenada 1974 flag took effect only on February 7, 1974' };
  }
  if (metadata.entity_id === 'BUR_1948' && targetDate >= '1974-01-03') {
    return { isValid: false, reason: 'Union of Burma 1948 star-canton flag was replaced on January 3, 1974 by the Socialist Republic flag (BUR_1974)' };
  }
  if (metadata.entity_id === 'BUR_1974' && (targetDate < '1974-01-03' || targetDate >= '2010-10-21')) {
    return { isValid: false, reason: 'Anti-1974 Guardrail: Socialist Republic of Burma cogwheel-rice-14-star flag took effect on January 3, 1974' };
  }
  if (metadata.entity_id === 'ETH' && targetDate >= '1974-09-12') {
    return { isValid: false, reason: 'Imperial Ethiopia crowned Lion of Judah flag ended with the Derg deposition of Haile Selassie on September 12, 1974' };
  }
  if (metadata.entity_id === 'ETH_1974' && (targetDate < '1974-09-12' || targetDate >= '1975-09-12')) {
    return { isValid: false, reason: 'Derg transitional Ethiopia crownless-lion spear flag applies strictly September 12, 1974 – September 11, 1975' };
  }
  if (metadata.entity_id === 'ETH_1975' && targetDate < '1975-09-12') {
    return { isValid: false, reason: 'Anti-1975 Guardrail: Ethiopia lionless flag (1975–1987) took effect only on September 12, 1975' };
  }
  if (metadata.entity_id === 'TRNC_1984' && targetDate < '1984-03-07') {
    return { isValid: false, reason: 'Anti-1984 Guardrail: Modern white TRNC flag was adopted only on March 7, 1984 (Turkish flag applies in occupied Northern Cyprus in 1974)' };
  }
  // Guardrail 39: Brasile 21 -> 22 stelle (21 Apr 1960 · Guanabara/Brasília) -> 23 stelle (28 Mag 1968 · Lei 5.443 Acre)
  if (metadata.entity_id === 'BRA_1889' && targetDate >= '1960-04-21') {
    return { isValid: false, reason: 'Brazil 21-star 1889–1960 flag was superseded by the 22-star Guanabara flag on April 21, 1960 (Decree 48.124)' };
  }
  if (metadata.entity_id === 'BRA_1960' && (targetDate < '1960-04-21' || targetDate >= '1968-05-28')) {
    return { isValid: false, reason: 'Brazil 22-star flag (Guanabara/Brasília) applies strictly from April 21, 1960 through May 27, 1968' };
  }
  if (metadata.entity_id === 'BRA_1968' && (targetDate < '1968-05-28' || targetDate >= '1992-05-11')) {
    return { isValid: false, reason: 'Brazil 23-star flag (Acre · Law No. 5.443) applies from May 28, 1968 through May 10, 1992 (superseded by BRA_1992 27-star flag)' };
  }
  if (metadata.entity_id === 'BRA_1992' && targetDate < '1992-05-11') {
    return { isValid: false, reason: 'Brazil 27-star flag (Law No. 8.421) took effect on May 11, 1992' };
  }
  if (metadata.entity_id === 'PAR_1990' && targetDate < '1990-01-01') {
    return { isValid: false, reason: 'Paraguay 1990–2013 flag applies from 1990 onward' };
  }
  // Guardrail 40: Audit Riforme Vessillologiche & Copertura Cronologica 1938–1968 (MEX 1968, BHU 1956, NEP 1962, IRN 1964, HAI 1964, ROM 1965, COD 1966, BUL 1967, TUV 1941/43, HAT, SLO)
  if (metadata.entity_id === 'MEX_1934' && targetDate >= '1968-09-16') {
    return { isValid: false, reason: 'Mexico 1934–1968 coat-of-arms flag was superseded on September 16, 1968 by the Francisco Eppens Helguera redesign' };
  }
  if (metadata.entity_id === 'MEX_1968' && targetDate < '1968-09-16') {
    return { isValid: false, reason: 'Mexico modern 1968 flag (Decree Díaz Ordaz) took effect only on September 16, 1968' };
  }
  if (metadata.entity_id === 'BHU_WANGCHUCK' && targetDate > '1956-12-31') {
    return { isValid: false, reason: 'Bhutan early 1949–1956 flag was superseded by King Jigme Dorji Wangchuck 1956 white-Druk redesign' };
  }
  if (metadata.entity_id === 'BHU_1956' && (targetDate < '1956-01-01' || targetDate > '1968-12-31')) {
    return { isValid: false, reason: 'Bhutan 1956–1968 red/yellow white-Druk flag is anachronistic outside 1956–1968 (superseded by 1969 orange redesign)' };
  }
  if (metadata.entity_id === 'BHU_1969' && targetDate < '1969-01-01') {
    return { isValid: false, reason: 'Bhutan 1969 orange-saffron 2:3 flag redesign applies only from 1969 onward' };
  }
  if (metadata.entity_id === 'NEP_RANA' && targetDate >= '1962-12-16') {
    return { isValid: false, reason: 'Nepal faced Sun & Moon 1928–1962 flag was replaced on December 16, 1962 under the Panchayat Constitution' };
  }
  if (metadata.entity_id === 'NEP_1962' && targetDate < '1962-12-16') {
    return { isValid: false, reason: 'Nepal 1962 modern geometric flag without human faces applies only from December 16, 1962' };
  }
  if (metadata.entity_id === 'IRN' && targetDate >= '1964-08-02') {
    return { isValid: false, reason: 'Imperial State of Iran 1933–1964 1:3 flag was superseded in 1964 by the 4:7 standardization' };
  }
  if (metadata.entity_id === 'IRN_1964' && (targetDate < '1964-08-02' || targetDate > '1979-02-11')) {
    return { isValid: false, reason: 'Imperial State of Iran 1964–1979 4:7 Lion and Sun flag applies only from 1964 to February 1979' };
  }
  if (metadata.entity_id === 'HAI_1859' && targetDate >= '1964-06-21') {
    return { isValid: false, reason: 'Haiti horizontal blue-and-red 1859–1964 flag was abolished by Duvalier on June 21, 1964' };
  }
  if (metadata.entity_id === 'HAI_1964' && (targetDate < '1964-06-21' || targetDate > '1986-02-25')) {
    return { isValid: false, reason: 'Haiti Duvalier black-and-red vertical flag took effect strictly on June 21, 1964 (until Feb 1986)' };
  }
  if (metadata.entity_id === 'ROM_RSR_1965' && (targetDate < '1965-08-21' || targetDate > '1989-12-27')) {
    return { isValid: false, reason: 'Socialist Republic of Romania (RSR) coat-of-arms flag took effect on August 21, 1965' };
  }
  if (metadata.entity_id === 'BUL_NRB_1947' && targetDate >= '1967-05-19') {
    return { isValid: false, reason: "People's Republic of Bulgaria 1947–1967 emblem was updated in 1967" };
  }
  if (metadata.entity_id === 'BUL_NRB_1967' && (targetDate < '1967-05-19' || targetDate > '1971-05-17')) {
    return { isValid: false, reason: "People's Republic of Bulgaria 1967–1971 coat-of-arms variant applies strictly 1967–1971" };
  }
  if (metadata.entity_id === 'COD_1966' && (targetDate < '1966-11-24' || targetDate > '1971-10-27')) {
    return { isValid: false, reason: 'Congo-Kinshasa 1966–1971 Mobutu flag applies strictly from November 1966 to October 27, 1971' };
  }
  if (metadata.entity_id === 'TUV_1935' && targetDate >= '1941-06-25') {
    return { isValid: false, reason: 'Tannu Tuva 1935–1941 pictorial emblem flag was replaced on June 25, 1941 by the Latin TAR banner' };
  }
  if (metadata.entity_id === 'TUV_1941' && (targetDate < '1941-06-25' || targetDate >= '1943-09-08')) {
    return { isValid: false, reason: 'Tannu Tuva 1941–1943 Latin TAR banner applies strictly from June 25, 1941 to September 7, 1943' };
  }
  if (metadata.entity_id === 'TUV_1943' && (targetDate < '1943-09-08' || targetDate > '1944-10-11')) {
    return { isValid: false, reason: 'Tannu Tuva 1943–1944 Cyrillic ТАР banner applies strictly from September 8, 1943 to USSR annexation (Oct 11, 1944)' };
  }
  if (metadata.entity_id === 'HAT_1938' && (targetDate < '1938-09-02' || targetDate > '1939-06-29')) {
    return { isValid: false, reason: 'Hatay State existed only between September 2, 1938 and June 29, 1939' };
  }
  if (metadata.entity_id === 'SLO_1939' && (targetDate < '1939-03-14' || targetDate > '1945-05-08')) {
    return { isValid: false, reason: 'First Slovak Republic flag applies strictly between March 14, 1939 and May 8, 1945' };
  }
  // Guardrail 46: Transizioni Vessillologiche & Nuovi Stati 1975 (MOZ, CPV, COM, STP, PNG, AGO/FNLA/UNITA, SUR, LAO, SVN GRP, CAM DK, TLS)
  if (metadata.entity_id === 'MOZ_1975' && (targetDate < '1975-06-25' || targetDate >= '1983-05-01')) {
    return { isValid: false, reason: 'People’s Republic of Mozambique 1975 diagonal-ray flag applies strictly June 25, 1975 – April 30, 1983 (not colonial era nor post-1983 horizontal flag)' };
  }
  if (metadata.entity_id === 'CPV_1975' && (targetDate < '1975-07-05' || targetDate >= '1992-09-22')) {
    return { isValid: false, reason: 'Cape Verde 1975–1992 PAIGC flag applies strictly July 5, 1975 – September 21, 1992 (not post-1992 blue circle-of-stars flag)' };
  }
  if (metadata.entity_id === 'COM_1975' && (targetDate < '1975-11-12' || targetDate >= '1978-10-01')) {
    return { isValid: false, reason: 'Comoros 1975–1978 Ali Soilih flag applies strictly November 12, 1975 – September 30, 1978' };
  }
  if (metadata.entity_id === 'STP_1975' && targetDate < '1975-11-05') {
    return { isValid: false, reason: 'São Tomé and Príncipe national flag was officially adopted on November 5, 1975' };
  }
  if (metadata.entity_id === 'PNG_1975' && targetDate < '1975-07-01') {
    return { isValid: false, reason: 'Papua New Guinea sovereign flag took effect on July 1 / September 16, 1975' };
  }
  if (metadata.entity_id === 'AGO_1975' && targetDate < '1975-11-11') {
    return { isValid: false, reason: 'People’s Republic of Angola flag took effect on Independence Day, November 11, 1975' };
  }
  if (metadata.entity_id === 'AGO_FNLA_1975' && targetDate < '1975-11-11') {
    return { isValid: false, reason: 'FNLA Angolan civil war rival control flag applies from November 11, 1975' };
  }
  if (metadata.entity_id === 'AGO_UNITA_1975' && targetDate < '1975-11-11') {
    return { isValid: false, reason: 'UNITA Huambo rival control flag applies from November 11, 1975' };
  }
  if (metadata.entity_id === 'SUR_1975' && targetDate < '1975-11-25') {
    return { isValid: false, reason: 'Republic of Suriname independence flag took effect on November 25, 1975' };
  }
  if (metadata.entity_id === 'LAO_1949' && targetDate >= '1975-12-02') {
    return { isValid: false, reason: 'Kingdom of Laos royal white-elephant flag ended on December 2, 1975 with Lao PDR proclamation' };
  }
  if (metadata.entity_id === 'LAO_1975' && targetDate < '1975-12-02') {
    return { isValid: false, reason: 'Lao People’s Democratic Republic flag took effect only on December 2, 1975' };
  }
  if (metadata.entity_id === 'SVN_1949' && targetDate >= '1975-04-30') {
    return { isValid: false, reason: 'Republic of Vietnam (Saigon) yellow three-stripe flag ended on April 30, 1975' };
  }
  if (metadata.entity_id === 'SVN_1975' && (targetDate < '1975-04-30' || targetDate >= '1976-07-02')) {
    return { isValid: false, reason: 'PRG South Vietnam flag applies strictly April 30, 1975 – July 1, 1976 (prior to formal SRV unification)' };
  }
  if (metadata.entity_id === 'CAM_1970' && targetDate >= '1975-04-17') {
    return { isValid: false, reason: 'Khmer Republic flag ended upon fall of Phnom Penh on April 17, 1975' };
  }
  if (metadata.entity_id === 'CAM_1975' && targetDate < '1975-04-17') {
    return { isValid: false, reason: 'Khmer Rouge Democratic Kampuchea red-and-gold Angkor flag applies only from April 17, 1975' };
  }
  if (metadata.entity_id === 'TLS_1975' && targetDate < '1975-11-28') {
    return { isValid: false, reason: 'FRETILIN East Timor flag was first hoisted upon UDI on November 28, 1975' };
  }
  // Guardrail 47: Transizioni Vessillologiche & Anti-Anacronismi 1976/1977 (SYC_1976, RASD_1976, SVN_1975 fine 2 Lug 1976, Anti-LBY_1977/SYC_1977)
  if (metadata.entity_id === 'SYC_1976' && (targetDate < '1976-06-29' || targetDate >= '1977-06-29')) {
    return { isValid: false, reason: 'Seychelles 1976–1977 St. Andrew’s cross flag applies strictly June 29, 1976 – June 28, 1977 (colonial prior to Jun 1976; René wave flag from Jun 1977)' };
  }
  if ((metadata.entity_id === 'SYC_1977' || metadata.entity_id === 'SYC_1996') && targetDate < '1977-06-29') {
    return { isValid: false, reason: 'Seychelles 1977 wave and 1996 five-ray flags are anachronistic at or before DIC 1976 (1976 St. Andrew’s cross applies)' };
  }
  if (metadata.entity_id === 'RASD_1976' && targetDate < '1976-02-27') {
    return { isValid: false, reason: 'Sahrawi Arab Democratic Republic (RASD) flag was adopted only on February 27, 1976 at Bir Lehlou' };
  }
  if ((metadata.entity_id === 'LBY_1977' || metadata.entity_id === 'LBY_GREEN') && targetDate < '1977-11-11') {
    return { isValid: false, reason: 'Libya all-green Jamahiriya flag was adopted only in November 1977 (FAR Hawk of Quraish LBY_1972 still applies at DIC 1976)' };
  }
  // Guardrail 48: Transizioni Vessillologiche & Anti-Anacronismi 1977/1978 (DJI_1977, LBY_1977, SYC_1977, SPA_1977, EPLF_1977)
  if (metadata.entity_id === 'LBY_1972' && targetDate >= '1977-11-11') {
    return { isValid: false, reason: 'Libya abandoned the FAR Hawk of Quraish flag in November 1977 for the all-green Jamahiriya flag (LBY_1977)' };
  }
  if (metadata.entity_id === 'SPA_1945' && targetDate >= '1977-01-21') {
    return { isValid: false, reason: 'Spain 1945 Francoist coat-of-arms flag was superseded by the January 21, 1977 transitional design (SPA_1977)' };
  }
  if (metadata.entity_id === 'SPA_1977' && (targetDate < '1977-01-21' || targetDate >= '1981-12-19')) {
    return { isValid: false, reason: 'Spain 1977–1981 transitional eagle flag applies strictly Jan 21, 1977 – Dec 18, 1981' };
  }
  if (metadata.entity_id === 'CAM_1863' && targetDate >= '1948-10-29') {
    return { isValid: false, reason: 'Cambodia 1863–1948 royal outline variant was superseded on October 29, 1948' };
  }
  if (metadata.entity_id === 'CAM_1948' && (targetDate < '1948-10-29' || targetDate >= '1949-11-08')) {
    return { isValid: false, reason: 'Cambodia 1948 transitional flag applies strictly Oct 29, 1948 – Nov 7, 1949' };
  }
  if (metadata.entity_id === 'DJI_1977' && targetDate < '1977-06-27') {
    return { isValid: false, reason: 'Djibouti independence flag applies only from June 27, 1977 (TFAI French colonial territory prior)' };
  }
  if ((metadata.entity_id === 'AFG_1978' || metadata.entity_id === 'SLB_1978' || metadata.entity_id === 'TVL_1978' || metadata.entity_id === 'DMA_1978') && targetDate < '1978-04-27') {
    return { isValid: false, reason: '1978 flags (Saur Revolution AFG, Solomon Islands, Tuvalu, Dominica) are strictly anachronistic at DIC 1977' };
  }
  // Guardrail 49: Transizioni Vessillologiche & Anti-Anacronismi 1978/1979 (SLB_1978, TVL_1978, DMA_1978, AFG_1978, COM_1978, GRE_1978)
  if (metadata.entity_id === 'SLB_1978' && targetDate < '1978-07-07') {
    return { isValid: false, reason: 'Solomon Islands sovereign flag applies only from independence on July 7, 1978' };
  }
  if (metadata.entity_id === 'TVL_1978' && (targetDate < '1978-10-01' || targetDate >= '1995-10-01')) {
    return { isValid: false, reason: 'Tuvalu 1978–1995 9-star light blue flag applies strictly Oct 1, 1978 – Sep 30, 1995' };
  }
  if (metadata.entity_id === 'DMA_1978' && (targetDate < '1978-11-03' || targetDate >= '1981-11-03')) {
    return { isValid: false, reason: 'Dominica 1978–1981 original yellow-white-black cross flag applies strictly Nov 3, 1978 – Nov 2, 1981' };
  }
  if (metadata.entity_id === 'AFG_1978' && (targetDate < '1978-04-27' || targetDate >= '1980-04-21')) {
    return { isValid: false, reason: 'Afghanistan Khalq red flag applies strictly Apr 27, 1978 – Apr 21, 1980 (Saur Revolution)' };
  }
  if (metadata.entity_id === 'COM_1978' && (targetDate < '1978-10-01' || targetDate >= '1992-06-07')) {
    return { isValid: false, reason: 'Comoros green diagonal-crescent Federal Islamic Republic flag applies strictly Oct 1, 1978 – Jun 6, 1992' };
  }
  if (metadata.entity_id === 'GRE_1978' && targetDate < '1978-12-22') {
    return { isValid: false, reason: 'Greece Law 851 restored 9-stripe national flag applies strictly from December 22, 1978' };
  }
  if (metadata.entity_id === 'AFG_1974' && targetDate >= '1978-04-28') {
    return { isValid: false, reason: 'Daoud Khan eagle flag (AFG_1974) was abolished by the Saur Revolution on April 27–28, 1978' };
  }
  if (metadata.entity_id === 'COM_1975' && targetDate >= '1978-10-01') {
    return { isValid: false, reason: 'Ali Soilih Comoros flag (COM_1975) was replaced on October 1, 1978 (COM_1978)' };
  }
  if (metadata.entity_id === 'GRE_1970' && targetDate >= '1978-12-22') {
    return { isValid: false, reason: 'Greece 1970 dark-blue ensign was replaced on December 22, 1978 by Law 851 (GRE_1978)' };
  }
  // Guardrail 50: Transizioni Vessillologiche & Anti-Anacronismi 1979/1980 (LCA_1979, KIR_1979, VCT_1979, CAM_1979, IRN_1979, GNQ_1979)
  if (metadata.entity_id === 'LCA_1979' && (targetDate < '1979-02-22' || targetDate >= '2002-02-22')) {
    return { isValid: false, reason: 'Saint Lucia cerulean independence flag (1979–2002) applies only from February 22, 1979' };
  }
  if (metadata.entity_id === 'KIR_1979' && targetDate < '1979-07-12') {
    return { isValid: false, reason: 'Kiribati sovereign flag applies only from independence on July 12, 1979' };
  }
  if (metadata.entity_id === 'VCT_1979' && (targetDate < '1979-10-27' || targetDate >= '1985-10-21')) {
    return { isValid: false, reason: 'Saint Vincent 1979–1985 breadfruit-leaf flag applies strictly Oct 27, 1979 – Oct 20, 1985' };
  }
  if (metadata.entity_id === 'CAM_1979' && (targetDate < '1979-01-07' || targetDate >= '1989-05-01')) {
    return { isValid: false, reason: "People's Republic of Kampuchea 5-tower Angkor Wat flag applies strictly Jan 7, 1979 – Apr 30, 1989" };
  }
  if (metadata.entity_id === 'IRN_1979' && (targetDate < '1979-02-11' || targetDate >= '1980-07-29')) {
    return { isValid: false, reason: 'Iran 1979–1980 transitional tricolor without imperial emblem or July 1980 Allah emblem applies strictly Feb 11, 1979 – Jul 28, 1980' };
  }
  if (metadata.entity_id === 'GNQ_1979' && targetDate < '1979-08-21') {
    return { isValid: false, reason: 'Equatorial Guinea restored 1968 coat-of-arms flag applies from August 21, 1979 post-Nguema coup' };
  }
  if (metadata.entity_id === 'IRN_1964' && targetDate >= '1979-02-11') {
    return { isValid: false, reason: 'Imperial Iran Lion & Sun flag (IRN_1964) fell on February 11, 1979' };
  }
  if (metadata.entity_id === 'GNQ_1973' && targetDate >= '1979-08-21') {
    return { isValid: false, reason: 'Macías Nguema PUNT emblem flag (GNQ_1973) was abolished on August 21, 1979' };
  }
  if (metadata.entity_id === 'RHO_1968' && targetDate >= '1979-12-12') {
    return { isValid: false, reason: 'Rhodesia UDI green-white-green flag ended upon Lancaster House British direct rule (Dec 12, 1979)' };
  }
  if ((metadata.entity_id === 'IRN_1980' || metadata.entity_id === 'AFG_1980' || metadata.entity_id === 'ZWE_1980' || metadata.entity_id === 'VUT_1980' || metadata.entity_id === 'SYR_1980') && targetDate <= '1979-12-31') {
    return { isValid: false, reason: '1980 flags (Zimbabwe, Vanuatu, IRN_1980, AFG_1980, SYR_1980) are anachronistic at Dec 31, 1979' };
  }
  // Guardrail 51: Transizioni Vessillologiche & Anti-Anacronismi 1980/1981 (ZWE_1980, VUT_1980, IRN_1980, AFG_1980, SYR_1980)
  if (metadata.entity_id === 'ZWE_1980' && targetDate < '1980-04-18') {
    return { isValid: false, reason: 'Zimbabwe independence flag applies only from April 18, 1980' };
  }
  if (metadata.entity_id === 'VUT_1980' && targetDate < '1980-07-30') {
    return { isValid: false, reason: 'Vanuatu independence flag applies only from July 30, 1980 (New Hebrides condominium prior)' };
  }
  if (metadata.entity_id === 'IRN_1980' && targetDate < '1980-07-29') {
    return { isValid: false, reason: 'Islamic Republic of Iran emblem + Allahu Akbar script flag took effect only on July 29, 1980' };
  }
  if (metadata.entity_id === 'AFG_1980' && (targetDate < '1980-04-21' || targetDate >= '1987-11-30')) {
    return { isValid: false, reason: 'Afghanistan Parcham 1980–1987 tricolor flag applies strictly Apr 21, 1980 – Nov 29, 1987' };
  }
  if (metadata.entity_id === 'SYR_1980' && targetDate < '1980-03-30') {
    return { isValid: false, reason: 'Syria Law 26 two-green-star flag took effect on March 30, 1980 (SYR_1972 applies prior)' };
  }
  if (metadata.entity_id === 'SYR_1972' && targetDate >= '1980-03-30') {
    return { isValid: false, reason: 'Syria 1972 FAR Hawk flag was replaced on March 30, 1980 by Law No. 26 (two green stars)' };
  }
  if ((metadata.entity_id === 'BLZ_1981' || metadata.entity_id === 'ATG_1981' || metadata.entity_id === 'DMA_1981' || metadata.entity_id === 'EGY_1984') && targetDate <= '1980-12-31') {
    return { isValid: false, reason: 'Post-1980 flags (Belize Sep 1981, Antigua Nov 1981, Dominica Nov 1981 border flip, Egypt Eagle 1984) are anachronistic at Dec 31, 1980' };
  }
  if (metadata.entity_id === 'SAU_1973' && targetDate < '1973-03-15') {
    return { isValid: false, reason: 'Saudi Arabia standardized 1973 flag without white hoist stripe took effect on March 15, 1973' };
  }
  if (metadata.entity_id === 'BEN_1975' && (targetDate < '1975-12-01' || targetDate >= '1990-08-01')) {
    return { isValid: false, reason: "People's Republic of Benin green red-star flag applies strictly Dec 1, 1975 – Jul 31, 1990" };
  }
  if (metadata.entity_id === 'FIN_STATE_1978' && targetDate < '1978-06-01') {
    return { isValid: false, reason: 'Finland Flag Act 380/1978 simplified state coat of arms applies from June 1, 1978' };
  }
  if (metadata.entity_id === 'FROLINAT_1966' && targetDate < '1966-06-22') {
    return { isValid: false, reason: 'FROLINAT was founded only on June 22, 1966 in Nyala (Darfur, Sudan)' };
  }
  // Guardrail 52: Transizioni Vessillologiche & Anti-Anacronismi 1981/1982 (BLZ_1981, ATG_1981, DMA_1981, SPA_1981, UK_JE_1981, EGY_1984)
  if (metadata.entity_id === 'BLZ_1981' && (targetDate < '1981-09-21' || targetDate >= '2019-09-01')) {
    return { isValid: false, reason: 'Belize 1981–2019 sovereign flag applies strictly Sep 21, 1981 – Aug 31, 2019' };
  }
  if (metadata.entity_id === 'ATG_1981' && targetDate < '1981-11-01') {
    return { isValid: false, reason: 'Antigua and Barbuda sovereign state flag applies only from November 1, 1981' };
  }
  if (metadata.entity_id === 'DMA_1981' && (targetDate < '1981-11-03' || targetDate >= '1988-11-03')) {
    return { isValid: false, reason: 'Dominica 1981–1988 yellow-black-white cross flag applies strictly Nov 3, 1981 – Nov 2, 1988' };
  }
  if (metadata.entity_id === 'SPA_1981' && targetDate < '1981-12-19') {
    return { isValid: false, reason: 'Spain Law 33/1981 & RD 2964/1981 constitutional coat-of-arms flag without Eagle of St. John applies only from December 19, 1981' };
  }
  if (metadata.entity_id === 'UK_JE_1981' && targetDate < '1981-04-07') {
    return { isValid: false, reason: 'Bailiwick of Jersey Plantagenet-crest flag applies only from April 7, 1981 (UK_JE_PRE81 applies prior)' };
  }
  if (metadata.entity_id === 'UK_JE_PRE81' && targetDate >= '1981-04-07') {
    return { isValid: false, reason: 'Bailiwick of Jersey plain saltire flag (UK_JE_PRE81) expired on April 6, 1981 when the Plantagenet-crest flag (UK_JE_1981) took effect' };
  }
  if (metadata.entity_id === 'EGY_1984' && targetDate < '1984-10-04') {
    return { isValid: false, reason: 'Egypt Eagle of Saladin flag was adopted only on October 4, 1984 (EGY_1972 FAR Hawk still applies through 1981–1982)' };
  }
  // Guardrail 53: Transizioni & Anti-Anacronismi 1982 / 1983–84 (UK_FK_1948, MOZ_1983, KN_1983, TRNC_1984, BFA_1984)
  if (metadata.entity_id === 'UK_FK_1948' && (targetDate < '1948-09-29' || targetDate >= '1999-01-25')) {
    return { isValid: false, reason: 'Falkland Islands 1948–1999 Blue Ensign applies strictly Sep 29, 1948 – Jan 24, 1999' };
  }
  if (metadata.entity_id === 'MOZ_1983' && targetDate < '1983-05-01') {
    return { isValid: false, reason: 'Mozambique modern AK-47/book emblem flag applies only from May 1, 1983 (MOZ_1975 cogwheel-arch flag applies through 1982)' };
  }
  if ((metadata.entity_id === 'KNA_1983' || metadata.entity_id === 'KN_1983') && targetDate < '1983-09-19') {
    return { isValid: false, reason: 'Saint Kitts and Nevis sovereign independence flag applies only from September 19, 1983' };
  }
  if (metadata.entity_id === 'BFA_1984' && targetDate < '1984-08-04') {
    return { isValid: false, reason: 'Burkina Faso flag applies only from August 4, 1984 (Upper Volta HVO still applies in 1982)' };
  }
  if (metadata.entity_id === 'GIB_1982' && targetDate < '1982-11-08') {
    return { isValid: false, reason: 'Gibraltar castle-and-key white/red banner applies only from November 8, 1982 (GIB Blue Ensign applies prior)' };
  }
  if (metadata.entity_id === 'LIE_1982' && targetDate < '1982-07-01') {
    return { isValid: false, reason: 'Liechtenstein updated 1982 Fürstenhut design applies only from mid-1982 (LIE applies 1937–June 1982)' };
  }
  if (metadata.entity_id === 'BDI_1982' && targetDate < '1982-09-28') {
    return { isValid: false, reason: 'Burundi 3:5 flag aspect-ratio update applies only from September 27–28, 1982 (BDI_1967 2:3 applies prior)' };
  }
  // Guardrail 54: Transizioni & Anti-Anacronismi 1983 / 1984 (MOZ_1983, KNA_1983, TRNC_1983 vs TRNC_1984, BRN_1984, BFA_1984, EGY_1984)
  if (metadata.entity_id === 'MOZ_1975' && targetDate >= '1983-05-01') {
    return { isValid: false, reason: 'Mozambique 1975 diagonal-ray flag expired on April 30, 1983 (MOZ_1983 took effect May 1, 1983)' };
  }
  if (metadata.entity_id === 'TRNC_1983' && (targetDate < '1983-11-15' || targetDate >= '1984-03-07')) {
    return { isValid: false, reason: 'TRNC provisional Turkish flag applies strictly from Nov 15, 1983 to Mar 6, 1984 (before white TRNC_1984 flag)' };
  }
  if (metadata.entity_id === 'BRN_1984' && targetDate < '1984-01-01') {
    return { isValid: false, reason: 'Independent Sultanate of Brunei sovereign status took effect at midnight Jan 1, 1984 (British protectorate on Dec 31, 1983)' };
  }
  // Guardrail 55: Transizioni & Anti-Anacronismi 1984 / Pre-1985 (BRU_1959, ROK_1949->ROK_1984, TRNC_1984, BFA_1984, EGY_1972->EGY_1984, VCT_1985)
  if (metadata.entity_id === 'BRU_1959' && targetDate >= '1984-01-01') {
    return { isValid: false, reason: 'Brunei British protectorate status expired on December 31, 1983 (sovereign BRN_1984 took effect Jan 1, 1984)' };
  }
  if (metadata.entity_id === 'ROK_1949' && targetDate >= '1984-02-21') {
    return { isValid: false, reason: 'South Korea 1949 Taegeukgi variant expired on Feb 20, 1984 (ROK_1984 Presidential Decree 11361 applies from Feb 21, 1984)' };
  }
  if (metadata.entity_id === 'ROK_1984' && (targetDate < '1984-02-21' || targetDate >= '1997-10-15')) {
    return { isValid: false, reason: 'South Korea 1984–1997 standardized Taegeukgi applies strictly from Feb 21, 1984 to Oct 14, 1997' };
  }
  if (metadata.entity_id === 'TRNC_1984' && targetDate < '1984-03-07') {
    return { isValid: false, reason: 'TRNC white crescent-and-stripes flag applies only from March 7, 1984 (TRNC_1983 Turkish flag applies Nov 15, 1983 – Mar 6, 1984)' };
  }
  if (metadata.entity_id === 'EGY_1972' && targetDate >= '1984-10-04') {
    return { isValid: false, reason: 'Egypt 1972 FAR Hawk flag expired on October 3, 1984 (EGY_1984 Eagle of Saladin took effect Oct 4, 1984)' };
  }
  if (metadata.entity_id === 'VCT_1985' && targetDate < '1985-10-21') {
    return { isValid: false, reason: 'Saint Vincent and the Grenadines three-diamond flag applies only from Oct 21, 1985 (VCT_1979 breadfruit-leaf flag applies through 1984)' };
  }
  // Guardrail 56: Transizioni & Anti-Anacronismi 1985 (OMN_1985, UK_GG_1985, PHL_1985, GL_1985, VCT_1979->VCT_1985)
  if (metadata.entity_id === 'OMN_1985' && targetDate < '1985-01-01') {
    return { isValid: false, reason: 'Oman equal-width horizontal stripes flag (OMN_1985) took effect only in 1985 (OMN_1970 applies prior)' };
  }
  if (metadata.entity_id === 'UK_GG_1985' && targetDate < '1985-02-15') {
    return { isValid: false, reason: 'Bailiwick of Guernsey gold Norman cross flag (UK_GG_1985) took effect on Feb 15, 1985 (UK_GG_1936 applies prior)' };
  }
  if (metadata.entity_id === 'UK_GG_1936' && targetDate >= '1985-02-15') {
    return { isValid: false, reason: 'Bailiwick of Guernsey plain St. George cross flag expired on Feb 14, 1985 (UK_GG_1985 applies from Feb 15, 1985)' };
  }
  if (metadata.entity_id === 'PHL_1985' && (targetDate < '1985-02-25' || targetDate >= '1986-09-16')) {
    return { isValid: false, reason: 'Philippines light-blue EO 1010 flag applies strictly Feb 25, 1985 – Sep 15, 1986' };
  }
  if (metadata.entity_id === 'PHL_REP' && targetDate >= '1985-02-26') {
    return { isValid: false, reason: 'Philippines dark-blue 1946 flag was temporarily replaced by light-blue EO 1010 (PHL_1985) on Feb 25, 1985' };
  }
  if (metadata.entity_id === 'GL_1985' && targetDate < '1985-06-21') {
    return { isValid: false, reason: 'Greenland Erfalasorput flag (GL_1985) was adopted only on June 21, 1985' };
  }
  if (metadata.entity_id === 'VCT_1979' && targetDate >= '1985-10-21') {
    return { isValid: false, reason: 'Saint Vincent and the Grenadines 1979 breadfruit-leaf flag expired on Oct 20, 1985 (VCT_1985 three diamonds took effect Oct 21, 1985)' };
  }
  // Guardrail 57: Transizioni & Anti-Anacronismi 1986 + Anti-1987 (HAI_1986, PHL_1986, MHL_1986, FSM_1986, ABW_1986, US_MNP_1986, LSO_1987, AFG_1987)
  if (metadata.entity_id === 'HAI_1986' && targetDate < '1986-02-25') {
    return { isValid: false, reason: 'Haiti restored horizontal blue-red coat-of-arms flag took effect on Feb 25, 1986 after Jean-Claude Duvalier fell' };
  }
  if (metadata.entity_id === 'HAI_1964' && targetDate >= '1986-02-25') {
    return { isValid: false, reason: 'Duvalier black-red vertical Haiti flag expired on Feb 24–25, 1986' };
  }
  if (metadata.entity_id === 'PHL_1986' && targetDate < '1986-09-16') {
    return { isValid: false, reason: 'Philippines restored dark navy-blue post-EDSA flag applies from Sep 16, 1986 (PHL_1985 applies Feb 25, 1985 – Sep 15, 1986)' };
  }
  if (metadata.entity_id === 'MHL_1986' && targetDate < '1986-10-21') {
    return { isValid: false, reason: 'Marshall Islands sovereign COFA status began on Oct 21, 1986 (TTPI prior)' };
  }
  if (metadata.entity_id === 'FSM_1986' && targetDate < '1986-11-03') {
    return { isValid: false, reason: 'Federated States of Micronesia sovereign COFA status began on Nov 3, 1986 (TTPI prior)' };
  }
  if (metadata.entity_id === 'ABW_1986' && targetDate < '1986-01-01') {
    return { isValid: false, reason: 'Aruba Status Aparte separation from Netherlands Antilles took effect on Jan 1, 1986' };
  }
  if (metadata.entity_id === 'US_MNP_1986' && targetDate < '1986-11-03') {
    return { isValid: false, reason: 'CNMI full US Covenant & separation from residual TTPI (Palau) entered force on Nov 3–4, 1986' };
  }
  if (metadata.entity_id === 'LSO_1987' && targetDate < '1987-01-20') {
    return { isValid: false, reason: 'Lesotho 1987 military coup diagonal flag took effect only on Jan 20, 1987 (LSO_1966 still applies at Dec 31, 1986)' };
  }
  if (metadata.entity_id === 'AFG_1987' && targetDate < '1987-11-30') {
    return { isValid: false, reason: 'Afghanistan November 1987 Constitution flag applies only from Nov 30, 1987 (AFG_1980 still applies at Dec 31, 1986)' };
  }

  // Guardrail 58: Transizioni & Continuità 1987 (LSO_1987, ETH_1987, AFG_1987, FJI_1970 & BFA_1984 invariate)
  if (metadata.entity_id === 'ETH_1987' && targetDate < '1987-09-12') {
    return { isValid: false, reason: 'PDRE Ethiopia state emblem flag (ETH_1987) took effect on Sep 12, 1987 (ETH_1975 applies prior)' };
  }
  if (metadata.entity_id === 'ETH_1975' && targetDate >= '1987-09-12') {
    return { isValid: false, reason: 'ETH_1975 plain tricolor was superseded by PDRE ETH_1987 on Sep 12, 1987' };
  }
  if (metadata.entity_id === 'LSO_1966' && targetDate >= '1987-01-20') {
    return { isValid: false, reason: 'LSO_1966 mokorotlo flag was replaced by diagonal LSO_1987 on Jan 20, 1987' };
  }
  if (metadata.entity_id === 'AFG_1980' && targetDate >= '1987-11-30') {
    return { isValid: false, reason: 'AFG_1980 red-star coat of arms was replaced by AFG_1987 on Nov 30, 1987' };
  }

  // Guardrail 59: Transizioni & Continuità 1988 (PSE_1988, LTU_SSR_1988, DMA_1988, BUR_1974 & AFG_1987 invariate)
  if (metadata.entity_id === 'PSE_1988' && targetDate < '1988-11-15') {
    return { isValid: false, reason: 'State of Palestine proclamation flag (PSE_1988) dates from Algiers PNC declaration on Nov 15, 1988' };
  }
  if (metadata.entity_id === 'LTU_SSR_1988' && targetDate < '1988-11-18') {
    return { isValid: false, reason: 'Lithuanian SSR restored national tricolor (LTU_SSR_1988) on Nov 18, 1988 (LTU_SSR_1953 applies prior)' };
  }
  if (metadata.entity_id === 'LTU_SSR_1953' && targetDate >= '1988-11-18') {
    return { isValid: false, reason: 'LTU_SSR_1953 Soviet emblem flag was superseded by restored tricolor LTU_SSR_1988 on Nov 18, 1988' };
  }
  if (metadata.entity_id === 'DMA_1988' && (targetDate < '1988-11-03' || targetDate >= '1990-11-03')) {
    return { isValid: false, reason: 'DMA_1988 heraldic revision applies Nov 3, 1988 – Nov 2, 1990' };
  }

  // Guardrail 60: Transizioni & Continuità 1989 (CAM_1989, ROM_1989, POL_1989; BUR_1974 e IRQ_1963 invariate)
  if (metadata.entity_id === 'CAM_1989' && targetDate < '1989-04-30') {
    return { isValid: false, reason: 'State of Cambodia flag (CAM_1989) was adopted on Apr 30, 1989 (CAM_1979 applies prior)' };
  }
  if (metadata.entity_id === 'CAM_1979' && targetDate >= '1989-04-30') {
    return { isValid: false, reason: 'CAM_1979 PRK flag was replaced by bicolour CAM_1989 on Apr 30, 1989' };
  }
  if (metadata.entity_id === 'ROM_1989' && targetDate < '1989-12-27') {
    return { isValid: false, reason: 'ROM_1989 plain tricolor post-Ceausescu flag was formally adopted on Dec 27, 1989 (ROM_RSR_1965 applies prior)' };
  }
  if (metadata.entity_id === 'ROM_RSR_1965' && targetDate >= '1989-12-27') {
    return { isValid: false, reason: 'ROM_RSR_1965 socialist coat-of-arms flag was abolished by FSN on Dec 27, 1989' };
  }
  if (metadata.entity_id === 'POL_1989' && targetDate < '1989-12-31') {
    return { isValid: false, reason: 'POL_1989 Republic of Poland crowned eagle flag took effect on Dec 31, 1989 (POL_1980 applies prior)' };
  }
  if (metadata.entity_id === 'POL_1980' && targetDate >= '1989-12-31') {
    return { isValid: false, reason: 'POL_1980 PRL uncrowned eagle flag was superseded by POL_1989 on Dec 31, 1989' };
  }

  // Guardrail 61: Transizioni & Continuità 1990 (NAM_1990, YEM_1990, BUL_1990, BEN_1990, DMA_1990, CRO_1990, EST/LVA/MDA/ARM/GEO_1990; DDR/YAR/YMD chiuse; IRQ_1963 & RUS_SFSR_1954 invariate)
  if (metadata.entity_id === 'NAM_1990' && targetDate < '1990-03-21') {
    return { isValid: false, reason: 'Namibia independence flag (NAM_1990) took effect on Mar 21, 1990' };
  }
  if (metadata.entity_id === 'YEM_1990' && targetDate < '1990-05-22') {
    return { isValid: false, reason: 'Unified Republic of Yemen flag (YEM_1990) took effect on May 22, 1990' };
  }
  if (metadata.entity_id === 'BUL_1990' && targetDate < '1990-11-27') {
    return { isValid: false, reason: 'BUL_1990 flag without NRB coat of arms was adopted on Nov 27, 1990 (BUL_NRB_1971 applies prior)' };
  }
  if (metadata.entity_id === 'BUL_NRB_1971' && targetDate >= '1990-11-27') {
    return { isValid: false, reason: 'BUL_NRB_1971 was superseded by plain tricolor BUL_1990 on Nov 27, 1990' };
  }
  if (metadata.entity_id === 'BEN_1990' && targetDate < '1990-08-01') {
    return { isValid: false, reason: 'BEN_1990 restored tricolor took effect on Aug 1, 1990 (BEN_1975 applies prior)' };
  }
  if (metadata.entity_id === 'DMA_1990' && targetDate < '1990-11-03') {
    return { isValid: false, reason: 'DMA_1990 heraldic revision took effect on Nov 3, 1990 (DMA_1988 applies prior)' };
  }
  if (metadata.entity_id === 'CRO_1990' && targetDate < '1990-12-21') {
    return { isValid: false, reason: 'CRO_1990 flag with crowned coat of arms was adopted on Dec 21, 1990 (YUG_CRO_1947 applies prior)' };
  }
  if (metadata.entity_id === 'YUG_CRO_1947' && targetDate >= '1990-12-21') {
    return { isValid: false, reason: 'YUG_CRO_1947 was superseded by CRO_1990 on Dec 21, 1990' };
  }
  if (metadata.entity_id === 'EST_1990' && targetDate < '1990-05-08') {
    return { isValid: false, reason: 'EST_1990 restored blue-black-white tricolor took effect on May 8, 1990' };
  }
  if (metadata.entity_id === 'LVA_1990' && targetDate < '1990-02-27') {
    return { isValid: false, reason: 'LVA_1990 restored carmine-white-carmine flag took effect on Feb 27, 1990' };
  }
  if (metadata.entity_id === 'MDA_1990' && targetDate < '1990-04-27') {
    return { isValid: false, reason: 'MDA_1990 blue-yellow-red tricolor took effect on Apr 27, 1990' };
  }
  if (metadata.entity_id === 'ARM_1990' && targetDate < '1990-08-24') {
    return { isValid: false, reason: 'ARM_1990 restored red-blue-orange tricolor took effect on Aug 24, 1990' };
  }
  if (metadata.entity_id === 'GEO_1990' && targetDate < '1990-11-14') {
    return { isValid: false, reason: 'GEO_1990 restored wine-red flag took effect on Nov 14, 1990' };
  }
  if (metadata.entity_id === 'IRQ_1963' && targetDate >= '1991-01-14') {
    return { isValid: false, reason: 'IRQ_1963 without Allahu Akbar script was superseded on Jan 14, 1991' };
  }

  // Guardrail 62: Transizioni & Continuità 1991 (IRQ_1991, RUS_1991 1:2, BLR_1991, UKR_1991, SVN_1991, AZE_1991, UZB_1991, ETH_1991, TJK_1991, SML_1991, RSK_1991, ICH_1991, PMR_1991; continuità KAZ/KGZ/TKM/MKD/ALB)
  if (metadata.entity_id === 'IRQ_1991' && targetDate < '1991-01-14') {
    return { isValid: false, reason: 'IRQ_1991 with Allahu Akbar script was adopted on Jan 14, 1991 (IRQ_1963 applies prior)' };
  }
  if (metadata.entity_id === 'RUS_1991' && targetDate < '1991-08-22') {
    return { isValid: false, reason: 'RUS_1991 white-azure-scarlet 1:2 tricolor was restored on Aug 22, 1991 (RUS_SFSR_1954 applies prior)' };
  }
  if (metadata.entity_id === 'RUS_1991' && targetDate > '1993-12-11') {
    return { isValid: false, reason: 'RUS_1991 (1:2 azure) was replaced by the 2:3 dark-blue flag on Dec 11, 1993' };
  }
  if (metadata.entity_id === 'BLR_1991' && targetDate < '1991-09-19') {
    return { isValid: false, reason: 'BLR_1991 white-red-white flag was adopted on Sep 19, 1991' };
  }
  if (metadata.entity_id === 'UKR_1991' && targetDate < '1991-08-24') {
    return { isValid: false, reason: 'UKR_1991 blue-yellow flag took effect with independence on Aug 24, 1991' };
  }
  if (metadata.entity_id === 'SVN_1991' && targetDate < '1991-06-24') {
    return { isValid: false, reason: 'SVN_1991 flag with Triglav coat of arms was adopted on Jun 24, 1991' };
  }
  if (metadata.entity_id === 'AZE_1991' && targetDate < '1991-02-05') {
    return { isValid: false, reason: 'AZE_1991 tricolor was restored on Feb 5, 1991' };
  }
  if (metadata.entity_id === 'UZB_1991' && targetDate < '1991-11-18') {
    return { isValid: false, reason: 'UZB_1991 flag was adopted on Nov 18, 1991' };
  }
  if (metadata.entity_id === 'ETH_1991' && targetDate < '1991-05-28') {
    return { isValid: false, reason: 'ETH_1991 plain tricolor replaced ETH_1987 on May 28, 1991' };
  }
  if (metadata.entity_id === 'ETH_1987' && targetDate >= '1991-05-28') {
    return { isValid: false, reason: 'ETH_1987 PDRE emblem flag was superseded by ETH_1991 on May 28, 1991' };
  }
  if (metadata.entity_id === 'TJK_1991' && targetDate < '1991-09-09') {
    return { isValid: false, reason: 'TJK_1991 transitional flag without hammer and sickle was adopted on Sep 9, 1991' };
  }
  if (metadata.entity_id === 'TJK_SSR_1953' && targetDate > '1991-09-09') {
    return { isValid: false, reason: 'TJK_SSR_1953 was superseded by TJK_1991 on Sep 9, 1991' };
  }
  if (metadata.entity_id === 'SML_1991' && targetDate < '1991-05-18') {
    return { isValid: false, reason: 'SML_1991 white Somaliland flag was adopted on May 18, 1991' };
  }
  if (metadata.entity_id === 'RSK_1991' && targetDate < '1991-12-19') {
    return { isValid: false, reason: 'RSK_1991 was adopted on Dec 19, 1991 with the proclamation of the Republic of Serbian Krajina' };
  }
  if (metadata.entity_id === 'ICH_1991' && targetDate < '1991-11-01') {
    return { isValid: false, reason: 'ICH_1991 Ichkeria flag was adopted on Nov 1, 1991' };
  }
  if (metadata.entity_id === 'PMR_1991' && targetDate < '1991-11-05') {
    return { isValid: false, reason: 'PMR_1991 Transnistrian Moldovan Republic flag took effect on Nov 5, 1991' };
  }
  if (metadata.entity_id === 'COG_1991' && targetDate < '1991-06-10') {
    return { isValid: false, reason: 'COG_1991 restored Republic of the Congo diagonal tricolor took effect on Jun 10, 1991 (COG_1970 applies prior)' };
  }

  // Guardrail 63: Transizioni & Continuità 1992 (17 nuove bandiere verbatim + blocco bandiere obsolete post-adozione 1992)
  if (metadata.entity_id === 'MNG_1992' && targetDate < '1992-02-12') {
    return { isValid: false, reason: 'MNG_1992 without communist star took effect on Feb 12, 1992 (MON_1945 applies prior)' };
  }
  if (metadata.entity_id === 'MON_1945' && targetDate >= '1992-02-12') {
    return { isValid: false, reason: 'MON_1945 was superseded by MNG_1992 on Feb 12, 1992' };
  }
  if (metadata.entity_id === 'TKM_1992' && targetDate < '1992-02-19') {
    return { isValid: false, reason: 'TKM_1992 (without olive branches) was adopted on Feb 19, 1992 (TKM_SSR_1974 applies prior)' };
  }
  if (metadata.entity_id === 'TKM_SSR_1974' && targetDate >= '1992-02-19') {
    return { isValid: false, reason: 'TKM_SSR_1974 was superseded by TKM_1992 on Feb 19, 1992' };
  }
  if (metadata.entity_id === 'KGZ_1992' && targetDate < '1992-03-03') {
    return { isValid: false, reason: 'KGZ_1992 was adopted on Mar 3, 1992 (KGZ_SSR_1952 applies prior)' };
  }
  if (metadata.entity_id === 'KGZ_SSR_1952' && targetDate >= '1992-03-03') {
    return { isValid: false, reason: 'KGZ_SSR_1952 was superseded by KGZ_1992 on Mar 3, 1992' };
  }
  if (metadata.entity_id === 'ALB_1992' && targetDate < '1992-04-07') {
    return { isValid: false, reason: 'ALB_1992 without red star was adopted on Apr 7, 1992 (ALB_1946 applies prior)' };
  }
  if (metadata.entity_id === 'ALB_1946' && targetDate >= '1992-04-07') {
    return { isValid: false, reason: 'ALB_1946 with star was superseded by ALB_1992 on Apr 7, 1992' };
  }
  if (metadata.entity_id === 'FRY_1992' && targetDate < '1992-04-27') {
    return { isValid: false, reason: 'FRY_1992 plain tricolor without red star took effect with the FRY Constitution on Apr 27, 1992' };
  }
  if (metadata.entity_id === 'BIH_1992' && targetDate < '1992-05-04') {
    return { isValid: false, reason: 'BIH_1992 fleur-de-lis flag was adopted on May 4, 1992' };
  }

  // Guardrail 64: Transizioni & Continuità 1993 (CZE_1993, SVK_1993, ERI_1993, CAM_1993, RUS_1993 2:3, APZB_1993)
  if (metadata.entity_id === 'CZE_1993' && targetDate < '1993-01-01') {
    return { isValid: false, reason: 'CZE_1993 Czech Republic flag began on Jan 1, 1993 after dissolution of Czechoslovakia' };
  }
  if (metadata.entity_id === 'SVK_1993' && targetDate < '1993-01-01') {
    return { isValid: false, reason: 'SVK_1993 Slovak Republic flag took effect on Jan 1, 1993' };
  }
  if (metadata.entity_id === 'ERI_1993' && targetDate < '1993-05-24') {
    return { isValid: false, reason: 'ERI_1993 2:3 Eritrean flag took effect on independence day May 24, 1993 (EPLF applies prior)' };
  }
  if (metadata.entity_id === 'ERI_1993' && targetDate >= '1995-12-05') {
    return { isValid: false, reason: 'ERI_1993 2:3 was replaced by the 1:2 flag on Dec 5, 1995' };
  }
  if (metadata.entity_id === 'CAM_1993' && targetDate < '1993-09-24') {
    return { isValid: false, reason: 'CAM_1993 Kingdom of Cambodia flag was restored on Sep 24, 1993 (CAM_1989 applies prior)' };
  }
  if (metadata.entity_id === 'CAM_1989' && targetDate >= '1993-09-24') {
    return { isValid: false, reason: 'CAM_1989 State of Cambodia flag was superseded by CAM_1993 on Sep 24, 1993' };
  }

  // Guardrail 65: Transizioni & Continuità 1994 (SAF_1994, PLW_1994, AFG_TALIBAN_1994; blocco SAF 1928 dal 27 apr 1994)
  if (metadata.entity_id === 'SAF_1994' && targetDate < '1994-04-27') {
    return { isValid: false, reason: 'SAF_1994 post-apartheid flag took effect on April 27, 1994 (SAF 1928 Prinsenvlag applies prior)' };
  }
  if (metadata.entity_id === 'SAF' && targetDate >= '1994-04-27') {
    return { isValid: false, reason: 'SAF 1928 Prinsenvlag was abolished on April 27, 1994 (superseded by SAF_1994)' };
  }
  if (metadata.entity_id === 'PLW_1994' && targetDate < '1994-10-01') {
    return { isValid: false, reason: 'PLW_1994 sovereign Republic of Palau flag took effect on October 1, 1994 (TTPI USA prior)' };
  }
  if (metadata.entity_id === 'AFG_TALIBAN_1994' && targetDate < '1994-10-01') {
    return { isValid: false, reason: 'AFG_TALIBAN_1994 white flag applies from autumn 1994 onward' };
  }
  if (metadata.entity_id === 'AFG_TALIBAN_1994' && targetDate >= '1997-10-27') {
    return { isValid: false, reason: 'Plain white Taliban flag gained the Shahada on October 27, 1997' };
  }

  // Guardrail 66: Transizioni & Continuità 1995 (BLR_1995, MKD_1995, ERI_1995, TVL_1995; blocchi anti-anacronismo sulle versioni pre-1995)
  if (metadata.entity_id === 'BLR_1995' && targetDate < '1995-06-07') {
    return { isValid: false, reason: 'BLR_1995 red-green flag took effect on June 7, 1995 (BLR_1991 applies prior)' };
  }
  if (metadata.entity_id === 'BLR_1991' && targetDate >= '1995-06-07') {
    return { isValid: false, reason: 'BLR_1991 white-red-white flag was replaced on June 7, 1995 by BLR_1995' };
  }
  if (metadata.entity_id === 'MKD_1995' && targetDate < '1995-10-05') {
    return { isValid: false, reason: 'MKD_1995 8-ray sun flag took effect on October 5, 1995 (MKD_1992 Vergina Sun applies prior)' };
  }
  if (metadata.entity_id === 'MKD_1992' && targetDate >= '1995-10-05') {
    return { isValid: false, reason: 'MKD_1992 Vergina Sun flag was replaced on October 5, 1995 by MKD_1995' };
  }
  if (metadata.entity_id === 'ERI_1995' && targetDate < '1995-12-05') {
    return { isValid: false, reason: 'ERI_1995 1:2 flag took effect on December 5, 1995 (ERI_1993 2:3 applies prior)' };
  }
  if (metadata.entity_id === 'ERI_1993' && targetDate >= '1995-12-05') {
    return { isValid: false, reason: 'ERI_1993 2:3 flag was replaced on December 5, 1995 by ERI_1995 1:2' };
  }
  if (metadata.entity_id === 'TVL_1995' && targetDate < '1995-10-01') {
    return { isValid: false, reason: 'TVL_1995 transitional flag did not apply prior to October 1995 (TVL_1978 applies prior)' };
  }

  // Guardrail 67: Transizioni & Continuità 1996 (ETH_1996, SYC_1996, COM_1996, SML_1996, UNTAES_1996, AFDL_1996; blocchi sulle versioni pre-1996)
  if (metadata.entity_id === 'ETH_1996' && targetDate < '1996-02-06') {
    return { isValid: false, reason: 'ETH_1996 blue-disc pentagram flag took effect on Feb 6, 1996 (ETH_1991 applies prior)' };
  }
  if (metadata.entity_id === 'ETH_1991' && targetDate >= '1996-02-06') {
    return { isValid: false, reason: 'ETH_1991 plain tricolor was replaced on Feb 6, 1996 by ETH_1996' };
  }
  if (metadata.entity_id === 'SYC_1996' && targetDate < '1996-06-18') {
    return { isValid: false, reason: 'SYC_1996 five-ray flag took effect on Jun 18, 1996 (SYC_1977 applies prior)' };
  }
  if (metadata.entity_id === 'SYC_1977' && targetDate >= '1996-06-18') {
    return { isValid: false, reason: 'SYC_1977 wavy flag was replaced on Jun 18, 1996 by SYC_1996' };
  }
  if (metadata.entity_id === 'COM_1996' && targetDate < '1996-10-06') {
    return { isValid: false, reason: 'COM_1996 calligraphy flag took effect in October 1996 (COM_1992 applies prior)' };
  }
  if (metadata.entity_id === 'COM_1992' && targetDate >= '1996-10-06') {
    return { isValid: false, reason: 'COM_1992 flag was replaced in October 1996 by COM_1996' };
  }
  if (metadata.entity_id === 'SML_1996' && targetDate < '1996-10-14') {
    return { isValid: false, reason: 'SML_1996 tricolor flag took effect on Oct 14, 1996 (SML_1991 applies prior)' };
  }
  if (metadata.entity_id === 'SML_1991' && targetDate >= '1996-10-14') {
    return { isValid: false, reason: 'SML_1991 white flag was replaced on Oct 14, 1996 by SML_1996' };
  }
  if (metadata.entity_id === 'UNTAES_1996' && (targetDate < '1996-01-15' || targetDate > '1998-01-15')) {
    return { isValid: false, reason: 'UNTAES transitional administration operated from Jan 15, 1996 to Jan 15, 1998' };
  }
  if (metadata.entity_id === 'AFDL_1996' && (targetDate < '1996-10-18' || targetDate >= '1997-05-17')) {
    return { isValid: false, reason: 'AFDL First Congo War phase ran Oct 1996 to May 16, 1997 (pre-DRC restoration)' };
  }
  // Guardrail 68: Transizioni & Continuità 1997 (TKM_1997, TVL_1978_RESTORED, COD_1997, HKG_1997, AFG_TALIBAN_1997)
  if (metadata.entity_id === 'TKM_1997' && targetDate < '1997-01-29') {
    return { isValid: false, reason: 'TKM_1997 olive-branch flag took effect on Jan 29, 1997 (TKM_1992 applies prior)' };
  }
  if (metadata.entity_id === 'TKM_1992' && targetDate >= '1997-01-29') {
    return { isValid: false, reason: 'TKM_1992 flag was replaced on Jan 29, 1997 by TKM_1997' };
  }
  if (metadata.entity_id === 'TVL_1995' && targetDate >= '1997-04-11') {
    return { isValid: false, reason: 'TVL_1995 flag was abolished on Apr 11, 1997 when the 1978 Union Jack design was restored' };
  }
  if (metadata.entity_id === 'COD_1997' && targetDate < '1997-05-17') {
    return { isValid: false, reason: 'COD_1997 DRC flag was adopted on May 17, 1997 (ZAI_1971 applies prior)' };
  }
  if (metadata.entity_id === 'HKG_1997' && targetDate < '1997-07-01') {
    return { isValid: false, reason: 'HKG_1997 HKSAR flag took effect at midnight on Jul 1, 1997 (British Hong Kong prior)' };
  }
  if (metadata.entity_id === 'AFG_TALIBAN_1997' && targetDate < '1997-10-27') {
    return { isValid: false, reason: 'AFG_TALIBAN_1997 Shahada flag was adopted on Oct 27, 1997 (plain white AFG_TALIBAN_1994 prior)' };
  }
  if (metadata.entity_id === 'AFG_TALIBAN_1994' && targetDate >= '1997-10-27') {
    return { isValid: false, reason: 'AFG_TALIBAN_1994 plain white flag was updated with the black Shahada on Oct 27, 1997' };
  }
  // Guardrail 69: Transizioni & Continuità 1998 (BIH_1998, COM_ANJ_1998, RCD_1998, PUNTLAND -> SOM_1960 anti-2009)
  if (metadata.entity_id === 'BIH_1998' && targetDate < '1998-02-04') {
    return { isValid: false, reason: 'BIH_1998 Westendorp flag was imposed on Feb 4, 1998 (BIH_1992 applies prior)' };
  }
  if (metadata.entity_id === 'BIH_1992' && targetDate >= '1998-02-04') {
    return { isValid: false, reason: 'BIH_1992 fleur-de-lis flag was replaced on Feb 4, 1998 by BIH_1998' };
  }
  if (metadata.entity_id === 'COM_ANJ_1998' && targetDate < '1998-02-25') {
    return { isValid: false, reason: 'COM_ANJ_1998 red hand-and-crescent flag was adopted on Feb 25, 1998 (COM_ANJ_1997 applies prior)' };
  }
  if (metadata.entity_id === 'COM_ANJ_1997' && targetDate >= '1998-02-25') {
    return { isValid: false, reason: 'COM_ANJ_1997 transitional COM_1996 flag was replaced on Feb 25, 1998 by COM_ANJ_1998' };
  }
  if (metadata.entity_id === 'RCD_1998' && targetDate < '1998-08-02') {
    return { isValid: false, reason: 'RCD rebellion (Second Congo War) erupted on Aug 2, 1998' };
  }
  // Guardrail 70: Transizioni & Continuità 1999 (MAC_1999, UK_FK_1999, UK_GS_1999, TUN_1999, JAP_1999, UNTAET/UNMIK -> UN_1947, anti-2000)
  if (metadata.entity_id === 'UK_FK_1999' && targetDate < '1999-01-25') {
    return { isValid: false, reason: 'UK_FK_1999 enlarged-arms Blue Ensign was adopted on Jan 25, 1999 (UK_FK_1948 applies prior)' };
  }
  if (metadata.entity_id === 'UK_FK_1948' && targetDate >= '1999-01-25') {
    return { isValid: false, reason: 'UK_FK_1948 white-disc Blue Ensign was superseded on Jan 25, 1999 by UK_FK_1999' };
  }
  if (metadata.entity_id === 'UK_GS_1999' && targetDate < '1999-02-14') {
    return { isValid: false, reason: 'UK_GS_1999 enlarged-arms Blue Ensign was adopted on Feb 14, 1999' };
  }
  if (metadata.entity_id === 'TUN_1999' && targetDate < '1999-07-03') {
    return { isValid: false, reason: 'TUN_1999 organic-law standardized flag took effect on Jul 3, 1999 (TUN_1956 applies prior)' };
  }
  if (metadata.entity_id === 'JAP_1999' && targetDate < '1999-08-13') {
    return { isValid: false, reason: 'JAP_1999 Act on National Flag and Anthem took effect on Aug 13, 1999 (JAP_SOVEREIGN_1952 applies prior)' };
  }
  if (metadata.entity_id === 'JAP_SOVEREIGN_1952' && targetDate >= '1999-08-13') {
    return { isValid: false, reason: 'JAP_SOVEREIGN_1952 (1870–1999) was superseded on Aug 13, 1999 by JAP_1999' };
  }
  if (metadata.entity_id === 'MAC_1999' && targetDate < '1999-12-20') {
    return { isValid: false, reason: 'MAC_1999 MSAR lotus flag took effect at midnight on Dec 20, 1999 (Portuguese Macau prior)' };
  }
  if (metadata.entity_id === 'RUS_1993' && targetDate < '1993-12-11') {
    return { isValid: false, reason: 'RUS_1993 2:3 dark-blue tricolor took effect with Decree 2126 on Dec 11, 1993 (RUS_1991 applies prior)' };
  }
  if (metadata.entity_id === 'APZB_1993' && targetDate < '1993-09-27') {
    return { isValid: false, reason: 'APZB_1993 Western Bosnia flag took effect on Sep 27, 1993' };
  }
  if (metadata.entity_id === 'SRPSKA_1992' && targetDate < '1992-05-12') {
    return { isValid: false, reason: 'SRPSKA_1992 plain Serbian tricolor was adopted on May 12, 1992' };
  }
  if (metadata.entity_id === 'NKR_1992' && targetDate < '1992-06-02') {
    return { isValid: false, reason: 'NKR_1992 Artsakh flag was adopted on Jun 2, 1992' };
  }
  if (metadata.entity_id === 'KAZ_1992' && targetDate < '1992-06-04') {
    return { isValid: false, reason: 'KAZ_1992 sky-blue eagle flag was adopted on Jun 4, 1992 (KAZ_SSR_1953 applies prior)' };
  }
  if (metadata.entity_id === 'KAZ_SSR_1953' && targetDate >= '1992-06-04') {
    return { isValid: false, reason: 'KAZ_SSR_1953 was superseded by KAZ_1992 on Jun 4, 1992' };
  }
  if (metadata.entity_id === 'COM_1992' && targetDate < '1992-06-07') {
    return { isValid: false, reason: 'COM_1992 flag took effect on Jun 7, 1992 (COM_1978 applies prior)' };
  }
  if (metadata.entity_id === 'COM_1978' && targetDate >= '1992-06-07') {
    return { isValid: false, reason: 'COM_1978 was superseded by COM_1992 on Jun 7, 1992' };
  }
  if (metadata.entity_id === 'ABK_1992' && targetDate < '1992-07-23') {
    return { isValid: false, reason: 'ABK_1992 green-white striped flag was adopted on Jul 23, 1992' };
  }
  if (metadata.entity_id === 'MKD_1992' && targetDate < '1992-08-11') {
    return { isValid: false, reason: 'MKD_1992 Vergina Sun flag was adopted on Aug 11, 1992 (YUG_MKD_1946 applies prior)' };
  }
  if (metadata.entity_id === 'YUG_MKD_1946' && targetDate >= '1992-08-11') {
    return { isValid: false, reason: 'YUG_MKD_1946 with red star was superseded by MKD_1992 on Aug 11, 1992' };
  }
  if (metadata.entity_id === 'CPV_1992' && targetDate < '1992-09-22') {
    return { isValid: false, reason: 'CPV_1992 blue flag with 10 stars was adopted on Sep 22, 1992 (CPV_1975 applies prior)' };
  }
  if (metadata.entity_id === 'CPV_1975' && targetDate >= '1992-09-22') {
    return { isValid: false, reason: 'CPV_1975 PAIGC flag was superseded by CPV_1992 on Sep 22, 1992' };
  }
  if (metadata.entity_id === 'TJK_1992' && targetDate < '1992-11-24') {
    return { isValid: false, reason: 'TJK_1992 crown-and-stars flag was adopted on Nov 24, 1992 (TJK_1991 applies prior)' };
  }
  if (metadata.entity_id === 'TJK_1991' && targetDate >= '1992-11-24') {
    return { isValid: false, reason: 'TJK_1991 transitional flag was superseded by TJK_1992 on Nov 24, 1992' };
  }
  if (metadata.entity_id === 'AFG_1992' && targetDate < '1992-12-02') {
    return { isValid: false, reason: 'AFG_1992 Islamic State flag was formalized on Dec 2, 1992 (AFG_1987 applies prior)' };
  }
  if (metadata.entity_id === 'AFG_1987' && targetDate >= '1992-12-02') {
    return { isValid: false, reason: 'AFG_1987 was superseded by AFG_1992 on Dec 2, 1992' };
  }
  // Guardrail anti-anacronismo MAR 1918 (Step 106: 1918-03-31)
  if (metadata.entity_id === 'RUS_SFSR_1918' && targetDate < '1918-04-14') {
    return { isValid: false, reason: 'RUS_SFSR_1918 flag with gold RSFSR letters was adopted on Apr 14, 1918 (plain red SOV_1917 applies prior)' };
  }
  if (metadata.entity_id === 'FIN_1918' && targetDate < '1918-05-29') {
    return { isValid: false, reason: 'FIN_1918 blue Nordic cross flag was adopted on May 29, 1918 (FIN_1917 red lion flag applies prior)' };
  }
  if (metadata.entity_id === 'LIT_1918' && targetDate < '1918-04-25') {
    return { isValid: false, reason: 'LIT_1918 yellow-green-red tricolor was confirmed on Apr 25, 1918 (LIT_VYTIS_1918 applies prior)' };
  }
  if (metadata.entity_id === 'UKR_HETMAN_1918' && targetDate < '1918-04-29') {
    return { isValid: false, reason: 'UKR_HETMAN_1918 Hetmanate flag began on Apr 29, 1918 (UKR_UNR_1918_MAR applies prior)' };
  }
  if (metadata.entity_id === 'DON_1918' && targetDate < '1918-05-04') {
    return { isValid: false, reason: 'DON_1918 Don Cossacks tricolor began on May 4, 1918' };
  }
  if (metadata.entity_id === 'GEO_1918' && targetDate < '1918-05-26') {
    return { isValid: false, reason: 'GEO_1918 Democratic Republic of Georgia flag began on May 26, 1918 (TCDF_1918 applies prior)' };
  }
  if (metadata.entity_id === 'ARM_DR_1918' && targetDate < '1918-05-28') {
    return { isValid: false, reason: 'ARM_DR_1918 First Republic of Armenia flag began on May 28, 1918 (TCDF_1918 applies prior)' };
  }
  if (metadata.entity_id === 'AZE_1918_JUN' && targetDate < '1918-06-21') {
    return { isValid: false, reason: 'AZE_1918_JUN red crescent-star flag began on Jun 21, 1918 (TCDF_1918 applies prior)' };
  }
  // Guardrail anti-anacronismo DIC 1909 vs DIC 1910
  if (metadata.entity_id === 'POR_REPUBLIC' && targetDate < '1910-10-05') {
    return { isValid: false, reason: 'POR_REPUBLIC green-red flag was only introduced after the Oct 5, 1910 revolution (POR_1830 royal blue-white flag applies prior)' };
  }
  if (metadata.entity_id === 'POR_1830' && targetDate >= '1910-10-05') {
    return { isValid: false, reason: 'POR_1830 monarchic blue-white flag was abolished by the Oct 5, 1910 revolution' };
  }
  if (metadata.entity_id === 'KOR_1897' && targetDate >= '1910-08-29') {
    return { isValid: false, reason: 'KOR_1897 Korean Empire Taegeukgi was suppressed upon Japanese annexation on Aug 29, 1910' };
  }

  return { isValid: true };
}

/**
 * Exports JSON payload compliant with Section 5 of the Skill specification
 */
export function exportFlagPayloadJson(metadata: HistoricalFlagMetadata): string {
  return JSON.stringify(metadata, null, 2);
}
