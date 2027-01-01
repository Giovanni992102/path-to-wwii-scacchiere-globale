/**
 * ARCHIVIO CARTOGRAFICO E GEOSTORICO COMPLETO DEI PAESI SCANDINAVI (1936-1940)
 *
 * Audit e dossier provincia per provincia ad altissima risoluzione per:
 * 1. Regno di Danimarca e Dipendenze (Kongeriget Danmark - 11 NUTS-3 + Fær Øer + Islanda + Groenlandia)
 * 2. Regno di Svezia (Konungariket Sverige - 21 Län NUTS-3)
 * 3. Regno di Norvegia (Kongeriket Norge - 13 Fylker NUTS-3 compresi Jan Mayen e Svalbard)
 * 4. Repubblica di Finlandia (Suomen tasavalta - 19 Maakunnat NUTS-3 + 8 Distretti storici pre-Trattato di Mosca)
 *
 * Totale: 75 Distretti Geostorici Scandinavi e Territori d'Oltremare Verificati al 100%.
 */

import { ToponymMatch } from '../types';

export interface ScandinavianDistrictDef {
  nuts: string;
  country: 'DEN' | 'SWE' | 'NOR' | 'FIN' | 'ISL';
  name: string;
  nativeName?: string;
  capitalOrCenter?: string;
  historicalRegion: string;
  keys: string[];
  preAdminTitle: string;
  preNote: string;
  postName?: string;
  postAdminTitle?: string;
  postNote?: string;
  postOwner?: string;
  transitionStep?: number; // Step al quale si attiva la transizione (es. step 6 = giu 1940 post-Weserübung / Trattato di Mosca)
  phase3Step?: number;
  phase3Name?: string;
  phase3AdminTitle?: string;
  phase3Note?: string;
  phase3Owner?: string;
}

export const SCANDINAVIAN_DISTRICTS_CATALOG: ScandinavianDistrictDef[] = [
  // =========================================================================
  // 1. REGNO DI DANIMARCA & DIPENDENZE (Kongeriget Danmark)
  // =========================================================================

  // --- Hovedstaden (Regione della Capitale) ---
  {
    nuts: 'DK011',
    country: 'DEN',
    name: 'København (Byen København — Capitale)',
    nativeName: 'København',
    capitalOrCenter: 'København',
    historicalRegion: 'Sjælland / Hovedstaden',
    keys: ['dk011', 'kobenhavn', 'copenhagen', 'copenaghen', 'byen_kobenhavn', 'amalienborg', 'kastellet', 'holmen'],
    preAdminTitle: 'Kongeriget Danmark — Hovedstad (Statsminister Thorvald Stauning / Kong Christian X)',
    preNote: 'Capitale del Regno di Danimarca, residenza reale di re Cristiano X al Palazzo di Amalienborg e sede del Folketing al Castello di Christiansborg. Centro nevralgico della politica di neutralità disarmata guidata dal Primo Ministro socialdemocratico Thorvald Stauning e dal Ministro degli Esteri Peter Munch. Ospita la storica fortezza stellata di Kastellet e la principale base navale della Regia Marina Danese (Orlogsværftet / Holmen).',
    postName: 'København (Musterprotektorat — Besat af Wehrmacht)',
    postAdminTitle: 'Besat Danmark — Tysk Protektorat (Reichsbevollmächtigter Cecil von Renthe-Fink)',
    postNote: 'Occupata il 9 aprile 1940 durante l\'Operazione Weserübung-Süd dopo una resistenza simbolica di due ore per evitare il bombardamento aereo terroristico della Luftwaffe sulla popolazione civile. La Danimarca mantenne formalmente la propria sovranità interna, il Re e il governo civile sotto lo status di "protettorato modello" (Musterprotektorat) sorvegliato dal plenipotenziario tedesco Cecil von Renthe-Fink.',
    transitionStep: 6,
  },
  {
    nuts: 'DK012',
    country: 'DEN',
    name: 'Københavns omegn (Circondario di Copenaghen)',
    nativeName: 'Københavns omegn',
    capitalOrCenter: 'Glostrup / Gentofte',
    historicalRegion: 'Sjælland',
    keys: ['dk012', 'kobenhavns_omegn', 'glostrup', 'gentofte', 'hellerup', 'lyngby'],
    preAdminTitle: 'Kongeriget Danmark — Københavns Amt',
    preNote: 'Fascia suburbana e industriale a corona della capitale lungo l\'Øresund. Sede dei cantieri navali e stabilimenti ingegneristici Burmeister & Wain (B&W), leader mondiale pionieristico nella progettazione e costruzione di potenti motori diesel marini a due tempi adottati da sottomarini e mercantili internazionali.',
    postName: 'Københavns omegn (Musterprotektorat)',
    postAdminTitle: 'Besat Danmark — Tysk Værnemagt Overvågning',
    postNote: 'Requisita per la produzione industriale destinata al Reich; i cantieri B&W furono sottoposti a rigido controllo tedesco per la riparazione del naviglio ausiliario della Kriegsmarine.',
    transitionStep: 6,
  },
  {
    nuts: 'DK013',
    country: 'DEN',
    name: 'Nordsjælland (Helsingør & Kronborg — Stretto dell\'Øresund)',
    nativeName: 'Nordsjælland',
    capitalOrCenter: 'Hillerød / Helsingør',
    historicalRegion: 'Sjælland',
    keys: ['dk013', 'nordsjaelland', 'helsingor', 'elsinore', 'kronborg', 'hillerod', 'frederiksborg'],
    preAdminTitle: 'Kongeriget Danmark — Frederiksborg Amt',
    preNote: 'Zelandia settentrionale affacciata sulla strozzatura più stretta dell\'Øresund (soli 4 km di distanza dalla costa svedese di Helsingborg). Dominata dal celeberrimo Castello di Kronborg a Helsingør ("il castello di Amleto"), storica fortezza di riscossione del dazio daziario del Sund (Øresundstolden) e punto strategico primario per la sorveglianza del traffico navale tra Mare del Nord e Mar Baltico.',
    postName: 'Nordsjælland (Helsingør — Kriegsmarine Küstenüberwachung)',
    postAdminTitle: 'Besat Danmark — Deutsche Seesperre Öresund',
    postNote: 'Presidiata dalla Kriegsmarine a partire dal 9 aprile 1940 con stazioni radar, batterie costiere e sbarramenti minati per sigillare l\'Øresund contro incursioni navali o fughe clandestine verso la neutrale Svezia.',
    transitionStep: 6,
  },
  {
    nuts: 'DK014',
    country: 'DEN',
    name: 'Bornholm (Rønne — Avamposto nel Mar Baltico)',
    nativeName: 'Bornholm',
    capitalOrCenter: 'Rønne',
    historicalRegion: 'Bornholms Amt',
    keys: ['dk014', 'bornholm', 'ronne', 'nexø', 'dueodde', 'hammershus'],
    preAdminTitle: 'Kongeriget Danmark — Bornholms Amt (Østersøens Forpost)',
    preNote: 'Isola granitica danese situata in posizione isolata e geostrategicamente cruciale nel Mar Baltico centrale, a est della Danimarca e a sud della costa svedese. Dominata dalle imponenti rovine medievali di Hammershus; economia basata su pesca dell\'aringa, cave di granito e agricoltura.',
    postName: 'Bornholm (Deutsche Funk- und Radarstation)',
    postAdminTitle: 'Besat Danmark — Kriegsmarine Stützpunkt Bornholm',
    postNote: 'Occupata il 10 aprile 1940 dalle truppe tedesche senza spargimento di sangue. Trasformata dal Terzo Reich in una piattaforma strategica d\'ascolto radio, stazione radar e poligono d\'avvistamento per i test dei missili V1 e V2 lanciati da Peenemünde.',
    transitionStep: 6,
  },

  // --- Sjælland (Zelandia Centro-Meridionale) ---
  {
    nuts: 'DK021',
    country: 'DEN',
    name: 'Østsjælland (Roskilde & Køge — Culla Storica)',
    nativeName: 'Østsjælland',
    capitalOrCenter: 'Roskilde',
    historicalRegion: 'Sjælland',
    keys: ['dk021', 'ostsjaelland', 'roskilde', 'koge', 'isefjord'],
    preAdminTitle: 'Kongeriget Danmark — Roskilde Amt (Domkirkebyen)',
    preNote: 'Cuore storico e religioso della Danimarca sull\'Isefjord; la Cattedrale gotica di Roskilde è il pantheon dinastico dei sovrani danesi dal X secolo. Polo commerciale agricolo e zootecnico.',
    postName: 'Østsjælland (Roskilde — Wehrmacht Besatzung)',
    postAdminTitle: 'Besat Danmark — Deutsche Zivil- und Militärverwaltung',
    postNote: 'Zona agricola integrata nel sistema di rifornimento alimentare del fronte interno tedesco durante l\'occupazione.',
    transitionStep: 6,
  },
  {
    nuts: 'DK022',
    country: 'DEN',
    name: 'Vest- og Sydsjælland (Korsør, Slagelse & Masnedøfort)',
    nativeName: 'Vest- og Sydsjælland',
    capitalOrCenter: 'Slagelse / Næstved',
    historicalRegion: 'Sjælland',
    keys: ['dk022', 'vest_og_sydsjaelland', 'slagelse', 'korsor', 'naestved', 'masnedo', 'storebaelt'],
    preAdminTitle: 'Kongeriget Danmark — Sorø og Præstø Amter',
    preNote: 'Zelandia occidentale e meridionale, custode della sponda orientale del Grande Belt (Storebælt) col porto di traghetti ferroviari di Korsør verso Nyborg. A sud include il forte costiero di Masnedø (Masnedøfort) e il ponte ferroviario di Storstrøm (Storstrømsbroen, inaugurato nel 1937, all\'epoca il più lungo d\'Europa) che collega la Zelandia con le isole di Falster e Lolland.',
    postName: 'Vest- og Sydsjælland (Fallschirmjäger-Angriff Storstrømsbroen)',
    postAdminTitle: 'Besat Danmark — Wehrmacht Sicherungsbereich Storebælt',
    postNote: 'Il 9 aprile 1940 il ponte di Storstrøm e il forte di Masnedø furono espugnati dai paracadutisti tedeschi (Fallschirmjäger) nel primo aviolancio tattico di conquista di un ponte della storia militare mondiale.',
    transitionStep: 6,
  },

  // --- Syddanmark (Fionia & Jutland Meridionale) ---
  {
    nuts: 'DK031',
    country: 'DEN',
    name: 'Fyn (Odense & Svendborg — Isola di Fionia)',
    nativeName: 'Fyn',
    capitalOrCenter: 'Odense',
    historicalRegion: 'Fyn / Danmarks Hjerte',
    keys: ['dk031', 'fyn', 'odense', 'svendborg', 'nyborg', 'lillebaelt', 'fionia'],
    preAdminTitle: 'Kongeriget Danmark — Odense og Svendborg Amter (H.C. Andersens By)',
    preNote: 'La seconda isola della Danimarca, definita "il giardino del Regno" e città natale di Hans Christian Andersen a Odense. Cerniera idroviaria e ferroviaria nazionale collegata allo Jutland dal ponte sul Piccolo Belt (Lillebæltsbroen, 1935) e alla Zelandia dai traghetti del Grande Belt a Nyborg.',
    postName: 'Fyn (Odense — Tysk Militärstützpunkt)',
    postAdminTitle: 'Besat Danmark — Deutsche Sicherung Dänische Inseln',
    postNote: 'Occupata il 9 aprile 1940; le vie ferroviarie e i porti di traghetto di Nyborg e Korsør furono strettamente sorvegliati per il transito delle truppe tedesche.',
    transitionStep: 6,
  },
  {
    nuts: 'DK032',
    country: 'DEN',
    name: 'Sydjylland Nord (Ribe, Esbjerg, Kolding & Vejle — A Nord del Kongeå)',
    nativeName: 'Sydjylland Nord',
    capitalOrCenter: 'Esbjerg / Kolding / Vejle',
    historicalRegion: 'Ribe og Vejle Amter',
    keys: ['dk032', 'sydjylland', 'ribe', 'esbjerg', 'varde', 'kolding', 'fredericia', 'vejle', 'vamdrup'],
    preAdminTitle: 'Kongeriget Danmark — Ribe og Vejle Amter (Sempre Danese 1864–1920)',
    preNote: 'Porzione settentrionale dello Sydjylland a nord del confine storico del Kongeå (Ribe, Esbjerg, Varde, Kolding, Fredericia, Vejle e isole di Fanø e Mandø), sempre rimasta al Regno di Danimarca anche prima del plebiscito del 1920.',
    postName: 'Sydjylland Nord (Wehrmacht — Esbjerg / Kolding)',
    postAdminTitle: 'Besat Danmark — Deutsche Sicherung Südjütland Nord',
    postNote: 'Occupata il 9 aprile 1940 durante l’operazione Weserübung; snodo ferroviario di Kolding/Fredericia e porto atlantico di Esbjerg.',
    transitionStep: 6,
  },
  {
    nuts: 'DK_NORDSLESVIG',
    country: 'DEN',
    name: 'Sønderjylland / Nordslesvig (Schleswig Settentrionale — Frontiera 1920)',
    nativeName: 'Sønderjylland',
    capitalOrCenter: 'Aabenraa / Haderslev / Sønderborg',
    historicalRegion: 'Nordslesvig / Sønderjylland',
    keys: ['dk_nordslesvig', 'sonderjylland', 'nordslesvig', 'nordschleswig', 'aabenraa', 'haderslev', 'sonderborg', 'tonder', 'padborg', 'graasten', 'christiansfeld', 'romo'],
    preAdminTitle: 'Kongeriget Danmark — De Sønderjyske Landsdele (Genforeningen 1920)',
    preNote: 'Territorio frontaliero di vitale valore geostorico, restituito alla Danimarca il 15 giugno 1920 in base ai plebisciti dello Schleswig sanciti dal Trattato di Versailles (I Zona). Regione bilingue con forte minoranza tedesca (Deutsche Volksgruppe in Nordschleswig); snodo doganale e ferroviario di Padborg.',
    postName: 'Sønderjylland (Wehrmacht-Grenzübertritt 9. April 1940)',
    postAdminTitle: 'Besat Danmark — Grenzzone Südjütland (Musterprotektorat)',
    postNote: 'All\'alba del 9 aprile 1940 fu il settore dei principali scontri armati dell\'invasione tedesca: i reparti danesi della Guardia Reale e ciclisti opposero coraggiosa resistenza ad Aabenraa, Haderslev e Sønderborg contro i panzer e le fanterie meccanizzate dell\'XI. Armeekorps, registrando 16 caduti prima dell\'ordine di cessate il fuoco governativo.',
    transitionStep: 6,
  },

  // --- Midtjylland (Jutland Centrale) ---
  {
    nuts: 'DK041',
    country: 'DEN',
    name: 'Vestjylland (Esbjerg, Ringkøbing & Holstebro — Costa del Mare del Nord)',
    nativeName: 'Vestjylland',
    capitalOrCenter: 'Ringkøbing / Esbjerg',
    historicalRegion: 'Jylland / Nordsøkysten',
    keys: ['dk041', 'vestjylland', 'esbjerg', 'ringkobing', 'holstebro', 'herning', 'blaavand'],
    preAdminTitle: 'Kongeriget Danmark — Ribe og Ringkøbing Amter (Esbjerg Havn)',
    preNote: 'Litorale occidentale dello Jutland aperto sui venti del Mare del Nord. Il porto marittimo di Esbjerg (creato nel 1868) era la testata marittima strategica dell\'esportazione agroalimentare danese (burro, carne suina e uova) verso il Regno Unito tramite navi frigorifere della DFDS.',
    postName: 'Vestjylland (Esbjerg — Kriegsmarine Stützpunkt & Atlantikwall)',
    postAdminTitle: 'Besat Danmark — Deutsche Sicherung Nordseeküste',
    postNote: 'Con l\'invasione del 9 aprile 1940, la rotta commerciale verso la Gran Bretagna fu recisa istantaneamente. Il porto di Esbjerg fu requisito dalla Kriegsmarine e l\'intera costa divenne la prima linea difensiva del futuro Vallo Atlantico danese.',
    transitionStep: 6,
  },
  {
    nuts: 'DK042',
    country: 'DEN',
    name: 'Østjylland (Aarhus, Randers & Horsens — Capitale dello Jutland)',
    nativeName: 'Østjylland',
    capitalOrCenter: 'Aarhus',
    historicalRegion: 'Jylland',
    keys: ['dk042', 'ostjylland', 'aarhus', 'randers', 'horsens', 'vejle', 'silkeborg', 'skanderborg'],
    preAdminTitle: 'Kongeriget Danmark — Aarhus og Vejle Amter (Jyllands Hovedstad)',
    preNote: 'Seconda area metropolitana della Danimarca per popolazione e potenza industriale, con il grande porto commerciale di Aarhus sul Kattegat, sede universitaria fondata nel 1928, officine meccaniche e snodi della rete ferroviaria DSB dello Jutland.',
    postName: 'Østjylland (Aarhus — Wehrmacht Stabsquartier Jylland)',
    postAdminTitle: 'Besat Danmark — Wehrmacht Führungsstab Jütland',
    postNote: 'Occupata il 9 aprile 1940; divenne il quartier generale di coordinamento della Wehrmacht per le guarnigioni della terraferma dello Jutland.',
    transitionStep: 6,
  },

  // --- Nordjylland (Jutland Settentrionale) ---
  {
    nuts: 'DK050',
    country: 'DEN',
    name: 'Nordjylland (Aalborg & Frederikshavn — Ponte Aereo per la Norvegia)',
    nativeName: 'Nordjylland',
    capitalOrCenter: 'Aalborg',
    historicalRegion: 'Nørrejylland / Vendsyssel & Limfjorden',
    keys: ['dk050', 'nordjylland', 'aalborg', 'frederikshavn', 'skagen', 'hirtshals', 'limfjorden', 'rodslet'],
    preAdminTitle: 'Kongeriget Danmark — Aalborg og Hjørring Amter (Limfjord)',
    preNote: 'Estremità settentrionale della penisola dello Jutland attraversata dal canale marittimo del Limfjord fino al promontorio di Skagen. A Frederikshavn e Hirtshals operano i traghetti diretti per Göteborg (Svezia) e Oslo/Kristiansand (Norvegia). A nord di Aalborg si estendono i moderni aerodromi di Rødslet.',
    postName: 'Nordjylland (Aalborg — Drehscheibe Operation Weserübung)',
    postAdminTitle: 'Besat Danmark — Fliegerhorst Aalborg (Luftwaffe Drehscheibe)',
    postNote: 'Obiettivo n. 1 assoluto della Wehrmacht per l\'invasione del 9 aprile 1940: gli aerodromi di Aalborg furono catturati all\'alba dal 4° Battaglione Paracadutisti (Fallschirmjäger) per fungere da gigantesca piattaforma di rifornimento aereo e scalo caccia della Luftwaffe per l\'attacco alla Norvegia.',
    transitionStep: 6,
  },

  // --- Dipendenze d'Oltremare Danesi (Nord Atlantico & Artico) ---
  {
    nuts: 'FO_FAROE_HIST',
    country: 'DEN',
    name: 'Isole Fær Øer (Færøerne / Føroyar — Tórshavn)',
    nativeName: 'Føroyar',
    capitalOrCenter: 'Tórshavn',
    historicalRegion: 'Nordatlantico / Færø Amt',
    keys: ['fo_faroe_hist', 'fo001', 'faroe', 'faeroe', 'faer_oer', 'foroyar', 'torshavn', 'klaksvik', 'merkid'],
    preAdminTitle: 'Kongeriget Danmark — Færø Amt (Amtmand Carl Aage Hilbert / Løgting)',
    preNote: 'Arcipelago di 18 isole vulcaniche nel Nord Atlantico tra Scozia, Islanda e Norvegia, contea autonoma del Regno di Danimarca sotto sovranità di re Cristiano X. L\'assemblea millenaria del Løgting e l\'amtmand Carl Aage Hilbert guidano la comunità basata sulla pesca oceanica del merluzzo.',
    postName: 'Isole Fær Øer (Occupazione Britannica — Operazione Valentine)',
    postAdminTitle: 'British Military Administration (Lovat Scouts & Royal Navy / Løgting)',
    postNote: 'Il 12 aprile 1940, tre giorni dopo l\'invasione tedesca della Danimarca, la Gran Bretagna lanciò l\'Operazione Valentine: due cacciatorpediniere della Royal Navy e i soldati scozzesi Lovat Scouts occuparono pacificamente Tórshavn per negare l\'arcipelago alla Germania. Fu autorizzata la bandiera marittima faroese Merkið per i pescherecci che rifornivano il Regno Unito sfidando gli U-Boot.',
    postOwner: 'UK',
    transitionStep: 6,
  },
  {
    nuts: 'GL_GREENLAND',
    country: 'DEN',
    name: 'Grønland (Godthåb / Nuuk & Ivittuut — Artico Danese)',
    nativeName: 'Kalaallit Nunaat / Grønland',
    capitalOrCenter: 'Godthåb (Nuuk) / Godhavn (Qeqertarsuaq)',
    historicalRegion: 'Nordatlantico & Mar Glaciale Artico',
    keys: ['gl_greenland', 'greenland', 'groenlandia', 'gronland', 'kalaallit_nunaat', 'godthab', 'nuuk', 'godhavn', 'ivittuut', 'narsarsuaq', 'bluie_west_one'],
    preAdminTitle: 'Kongeriget Danmark — Styrelsen af Kolonierne i Grønland (Godthåb / Nuuk)',
    preNote: 'Colonia e territorio d\'oltremare del Regno di Danimarca retta dai Landsfogeder Aksel Svane (Sydgrønland, Godthåb/Nuuk) ed Eske Brun (Nordgrønland, Godhavn/Qeqertarsuaq) sotto re Cristiano X. Rigorosa neutralità diplomatica; monopolio statale del commercio (KGH) e fondamentale miniera strategica di criolite a Ivittuut (minerale insostituibile come fondente elettrolitico per la produzione di alluminio bellico).',
    postName: 'Grønland (Basi Aeronavali USA & Pattuglia Slitte — Guerra dell\'Artico)',
    postAdminTitle: 'United States Army & US Coast Guard Greenland Patrol (Accordo di Washington 1941 / Danimarca Libera)',
    postNote: 'In seguito all\'occupazione tedesca della Danimarca (aprile 1940), il governatore Eske Brun e l\'ambasciatore a Washington Henrik Kauffmann scelgono l\'autogoverno e invocano la Dottrina Monroe. Il 9 aprile 1941 Kauffmann firma l\'Accordo per la Difesa della Groenlandia: gli USA costruiscono le basi aeronavali Bluie West One e Bluie East Two per i convogli transatlantici e la Nordøstgrønlands Slædepatrulje neutralizza le stazioni meteo clandestine naziste.',
    postOwner: 'USA',
    transitionStep: 8,
  },
  {
    nuts: 'IS001',
    country: 'ISL',
    name: 'Höfuðborgarsvæði (Reykjavík — Capitale d\'Islanda)',
    nativeName: 'Höfuðborgarsvæðið',
    capitalOrCenter: 'Reykjavík',
    historicalRegion: 'Ísland / Suðvesturland',
    keys: ['is001', 'hofudborgarsvaedi', 'reykjavik', 'hafnarfjordur', 'kopavogur', 'iceland', 'islanda'],
    preAdminTitle: 'Konungsríkið Ísland — Hovedstad (Unione Personale Re Christian X / Alþingi)',
    preNote: 'Capitale del Regno d\'Islanda (Konungsríkið Ísland), stato sovrano e indipendente dal 1° dicembre 1918 in unione personale con la Corona di Danimarca sotto re Cristiano X. Sede del parlamento democratico più antico del mondo (Alþingi) e del Primo Ministro Hermann Jónasson. Stato neutrale privo di forze armate.',
    postName: 'Reykjavík (Operazione Fork — Occupazione Britannica)',
    postAdminTitle: 'British Occupation of Iceland (Force Sturges — Royal Marines & 49th West Riding Div)',
    postNote: 'Il 10 maggio 1940, dopo l\'invasione tedesca della Danimarca e della Francia, le truppe britanniche sbarcarono a sorpresa a Reykjavík con l\'Operazione Fork per prevenire un colpo di mano nazista. L\'Alþingi protestò formalmente per la violazione della neutralità ma cooperò de facto; la baia di Hvalfjörður divenne una base navale cruciale per la scorta dei convogli atlantici e artici verso l\'URSS.',
    postOwner: 'UK',
    transitionStep: 6,
    phase3Step: 9,
    phase3Name: 'Höfuðborgarsvæði (Reykjavík — Presidio e Basi USA / Reggenza Sveinn Björnsson)',
    phase3AdminTitle: 'United States Army & Navy Iceland Base Command (Maj. Gen. Charles H. Bonesteel Jr. / Reggenza Sveinn Björnsson)',
    phase3Note: 'Il 7 luglio 1941, su accordo negoziato con il presidente Roosevelt, la 1st Provisional Marine Brigade sbarca a Reykjavík assumendo la difesa militare dell\'isola cinque mesi prima di Pearl Harbor. L\'Alþingi elegge Sveinn Björnsson Reggente d\'Islanda. L\'incredibile espansione edilizia e le commesse militari spazzano via la disoccupazione aprendo l\'era del "Blessað stríðið" (La Benedetta Guerra).',
    phase3Owner: 'USA',
  },
  {
    nuts: 'IS002',
    country: 'ISL',
    name: 'Landsbyggð (Islanda Rurale, Fiordi & Akureyri)',
    nativeName: 'Landsbyggð',
    capitalOrCenter: 'Akureyri / Ísafjörður / Seyðisfjörður',
    historicalRegion: 'Ísland / Landsbyggðin',
    keys: ['is002', 'landsbyggd', 'akureyri', 'isafjordur', 'seydisfjordur', 'keflavik', 'hvalfjordur', 'vestfirdir'],
    preAdminTitle: 'Konungsríkið Ísland — Distretti rurali e fiordi settentrionali',
    preNote: 'Territorio rurale dell\'Islanda che copre i fiordi occidentali (Vestfirðir), la costa settentrionale con la capitale del nord Akureyri e i fiordi orientali. Economia dominata da allevamento di ovini, pesca dell\'aringa ed essiccazione del merluzzo.',
    postName: 'Landsbyggð (Base Navale Falcon a Hvalfjörður & Pattugliamento Nord Atlantico)',
    postAdminTitle: 'Royal Navy Base Falcon (Hvalfjörður) & Northern Patrol (Akureyri / Seyðisfjörður)',
    postNote: 'I fiordi riparati di Hvalfjörður e Seyðisfjörður divennero stazioni di raccolta e bunkeraggio della Royal Navy e poi dell\'US Navy per i convogli artici (serie PQ e QP) diretti a Murmansk e Arcangelo.',
    postOwner: 'UK',
    transitionStep: 6,
    phase3Step: 9,
    phase3Name: 'Landsbyggð (Basi Aeronavali USA — Meeks Field / Keflavík & Base Navale Cacapon a Hvalfjörður)',
    phase3AdminTitle: 'United States Navy Task Force 24 & USAAF Meeks Field (Keflavík / Hvalfjörður)',
    phase3Note: 'L\'US Army Air Forces edifica le gigantesche piste di Meeks Field e Patterson Field a Keflavík nella penisola di Reykjanes per i bombardieri di pattugliamento marittimo B-24 Liberator e i caccia P-38. L\'US Navy attiva la base navale Cacapon a Hvalfjörður (Task Force 24) come punto di raduno e scorta per i convogli atlantici e artici diretti in Russia.',
    phase3Owner: 'USA',
  },

  // =========================================================================
  // 2. REGNO DI SVEZIA (Konungariket Sverige — Neutralità Armata)
  // =========================================================================

  // --- Östra Sverige (Svezia Orientale & Stoccolma) ---
  {
    nuts: 'SE110',
    country: 'SWE',
    name: 'Stockholms län (Stoccolma — Capitale & Arcipelago)',
    nativeName: 'Stockholms län',
    capitalOrCenter: 'Stockholm',
    historicalRegion: 'Uppland & Södermanland / Svealand',
    keys: ['se110', 'stockholm', 'stoccolma', 'stockholms_lan', 'vaxholm', 'siaro', 'samlingsregeringen'],
    preAdminTitle: 'Konungariket Sverige — Huvudstad (Kung Gustaf V / Statsminister Per Albin Hansson)',
    preNote: 'Capitale del Regno di Svezia, residenza di Re Gustavo V Bernadotte e sede del Governo di Coalizione Nazionale (Samlingsregeringen) guidato dal socialdemocratico Per Albin Hansson. Fulcro della politica di rigorosa neutralità armata ed equilibrio diplomatico tra gli Alleati e l\'Asse; crocevia primario dello spionaggio e dell\'intelligence europea. L\'arcipelago di Stoccolma è sbarrato dalla linea di fortezze storiche di Vaxholm e dal moderno Forte di Siarö.',
    transitionStep: 99,
  },
  {
    nuts: 'SE121',
    country: 'SWE',
    name: 'Uppsala län (Culla Accademica & Arcivescovado)',
    nativeName: 'Uppsala län',
    capitalOrCenter: 'Uppsala',
    historicalRegion: 'Uppland / Svealand',
    keys: ['se121', 'uppsala', 'uppsala_lan', 'gamla_uppsala', 'arkestift'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Uppsala län (Ärkestiftet)',
    preNote: 'Cuore storico, culturale e spirituale della Svezia: sede dell\'università più antica della Scandinavia (fondata nel 1477), dell\'Arcivescovo primate della Chiesa di Svezia (Erling Eidem) e della storica Gamla Uppsala.',
    transitionStep: 99,
  },
  {
    nuts: 'SE122',
    country: 'SWE',
    name: 'Södermanlands län (Eskilstuna — La Città dell\'Acciaio)',
    nativeName: 'Södermanlands län',
    capitalOrCenter: 'Nyköping / Eskilstuna',
    historicalRegion: 'Södermanland / Svealand',
    keys: ['se122', 'sodermanland', 'sodermanlands_lan', 'eskilstuna', 'nykoping', 'gevarsfaktori', 'stalstaden'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Södermanlands län',
    preNote: 'Polo metallurgico e dell\'acciaio di altissima precisione imperniato su Eskilstuna ("Stålstaden", la città dell\'acciaio). Sede della fabbrica statale d\'armi Carl Gustafs Stads Gevärsfaktori, fornitrice dei fucili d\'ordinanza Mauser svedesi m/96 e m/38 e delle pistole per la difesa nazionale.',
    transitionStep: 99,
  },
  {
    nuts: 'SE123',
    country: 'SWE',
    name: 'Östergötlands län (Linköping — Culla dell\'Aviazione SAAB)',
    nativeName: 'Östergötlands län',
    capitalOrCenter: 'Linköping / Norrköping',
    historicalRegion: 'Östergötland / Götaland',
    keys: ['se123', 'ostergotland', 'ostergotlands_lan', 'linkoping', 'norrkoping', 'saab', 'flygvapnet', 'motala'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Östergötlands län',
    preNote: 'Fondata nel 1937 a Linköping la Svenska Aeroplan Aktiebolaget (SAAB) per dotare la Regia Aeronautica Militare Svedese (Flygvapnet) di caccia e bombardieri di progettazione nazionale (come il ricognitore SAAB 17). Include Norrköping, la "Manchester svedese" per le sue industrie tessili sul Motala ström.',
    transitionStep: 99,
  },
  {
    nuts: 'SE124',
    country: 'SWE',
    name: 'Örebro län (Snodo Industriale della Svealand)',
    nativeName: 'Örebro län',
    capitalOrCenter: 'Örebro',
    historicalRegion: 'Närke & Västmanland / Svealand',
    keys: ['se124', 'orebro', 'orebro_lan', 'hjalmaren', 'narke'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Örebro län',
    preNote: 'Provincia industriale e calzaturiera situata sulle pianure tra i grandi laghi Hjälmaren e Vättern, nodo ferroviario cardine della rete SJ per il transito tra la costa occidentale e Stoccolma.',
    transitionStep: 99,
  },
  {
    nuts: 'SE125',
    country: 'SWE',
    name: 'Västmanlands län (Västerås — Il Colosso Elettromeccanico ASEA)',
    nativeName: 'Västmanlands län',
    capitalOrCenter: 'Västerås',
    historicalRegion: 'Västmanland / Svealand',
    keys: ['se125', 'vastmanland', 'vastmanlands_lan', 'vasteras', 'asea', 'malaren'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Västmanlands län',
    preNote: 'Sulla sponda del lago Mälaren, Västerås è la capitale dell\'ingegneria elettromeccanica pesante con la sede centrale della multinazionale ASEA (Allmänna Svenska Elektriska Aktiebolaget, futura ABB), produttrice di generatori, turbine, locomotive elettriche e sistemi di trasmissione per la rete elettrica nazionale.',
    transitionStep: 99,
  },

  // --- Södra Sverige (Svezia Meridionale & Småland) ---
  {
    nuts: 'SE211',
    country: 'SWE',
    name: 'Jönköpings län (Huskvarna Vapenfabrik & I Fiammiferi di Jönköping)',
    nativeName: 'Jönköpings län',
    capitalOrCenter: 'Jönköping',
    historicalRegion: 'Småland / Götaland',
    keys: ['se211', 'jonkoping', 'jonkopings_lan', 'huskvarna', 'husqvarna', 'vattern', 'swedish_match'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Jönköpings län',
    preNote: 'All\'estremità meridionale del lago Vättern; celebre nel mondo per l\'industria globale dei fiammiferi di sicurezza (Svenska Tändsticks AB / trust Kreuger) e per la secolare fabbrica d\'armi Husqvarna Vapenfabriks AB, produttrice delle mitragliatrici Kulspruta m/36 e m/37 e dei fucili dell\'esercito svedese.',
    transitionStep: 99,
  },
  {
    nuts: 'SE212',
    country: 'SWE',
    name: 'Kronobergs län (Växjö — Il Regno del Vetro dello Småland)',
    nativeName: 'Kronobergs län',
    capitalOrCenter: 'Växjö',
    historicalRegion: 'Småland / Glasriket',
    keys: ['se212', 'kronoberg', 'kronobergs_lan', 'vaxjo', 'glasriket', 'kosta', 'orrefors'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Kronobergs län',
    preNote: 'Cuore delle foreste dello Småland meridionale e culla del "Regno del Vetro" (Glasriket) con le famose vetrerie d\'arte Kosta e Orrefors. Regione a vocazione forestale, del legno e dell\'agricoltura comunitaria.',
    transitionStep: 99,
  },
  {
    nuts: 'SE213',
    country: 'SWE',
    name: 'Kalmar län (Castello di Kalmar & Stretto di Öland)',
    nativeName: 'Kalmar län',
    capitalOrCenter: 'Kalmar',
    historicalRegion: 'Småland & Öland / Götaland',
    keys: ['se213', 'kalmar', 'kalmar_lan', 'oskarshamn', 'oland', 'borgholm', 'kalmarsund'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Kalmar län',
    preNote: 'Porto affacciato sullo stretto di Kalmarsund dominato dal maestoso Castello rinascimentale di Kalmar (culla dell\'Unione di Kalmar del 1397). Include l\'isola lunga e calcarea di Öland con le sue riserve zootecniche e i cantieri navali di Oskarshamn.',
    transitionStep: 99,
  },
  {
    nuts: 'SE214',
    country: 'SWE',
    name: 'Gotlands län (Visby & Tingstäde fästning — Portaerei del Baltico)',
    nativeName: 'Gotlands län',
    capitalOrCenter: 'Visby',
    historicalRegion: 'Gotland / Östersjön',
    keys: ['se214', 'gotland', 'gotlands_lan', 'visby', 'tingstade', 'slite', 'farosund', 'p18'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Gotlands län (Militärkommando Gotland)',
    preNote: 'Isola maggiore del Baltico e caposaldo insulare strategico inespugnabile: considerata una "portaerei inaffondabile" nel cuore del mar Baltico a guardia delle rotte per Stoccolma e il Golfo di Finlandia. Fortificata a partire dal 1936 con la Fortezza di Tingstäde (bunker e batterie d\'artiglieria ipogea scavati nella roccia calcarea), la base navale di Fårösund e il Reggimento fanteria di Gotland (I 18 / P 18).',
    transitionStep: 99,
  },
  {
    nuts: 'SE221',
    country: 'SWE',
    name: 'Blekinge län (Karlskrona — Principale Base della Flotta Svedese)',
    nativeName: 'Blekinge län',
    capitalOrCenter: 'Karlskrona',
    historicalRegion: 'Blekinge / Götaland',
    keys: ['se221', 'blekinge', 'blekinge_lan', 'karlskrona', 'orlogsbasen', 'kungsholmen', 'flottan'],
    preAdminTitle: 'Konungariket Sverige — Karlskrona Örlogsbas (Kungliga Flottan)',
    preNote: 'Fondata nel 1680 da re Carlo XI, Karlskrona è il quartier generale supremo e la base navale principale della Regia Marina Svedese (Kungliga Flottan). Città barocca disposta su oltre 30 isole, difesa dalle fortezze marittime storiche di Kungsholmen e Drottningskär; ospita il cantiere navale militare (Örlogsvarvet) per la costruzione delle navi da battaglia costiere classe Sverige (Sverige, Drottning Victoria, Gustav V) e sottomarini.',
    transitionStep: 99,
  },
  {
    nuts: 'SE224',
    country: 'SWE',
    name: 'Skåne län (Malmö, Helsingborg & La Skånelinjen)',
    nativeName: 'Skåne län',
    capitalOrCenter: 'Malmö / Kristianstad / Lund',
    historicalRegion: 'Skåne / Götaland',
    keys: ['se224', 'skane', 'skane_lan', 'malmo', 'helsingborg', 'lund', 'kristianstad', 'skanelinjen', 'oresund'],
    preAdminTitle: 'Konungariket Sverige — Malmöhus och Kristianstads län',
    preNote: 'La provincia più meridionale e popolosa della Svezia, granaio cerealicolo e polo manifatturiero affacciato sull\'Øresund a pochi chilometri da Copenaghen. Sede dei grandi cantieri navali Kockums a Malmö (sommergibili ed esploratori) e dell\'antica Università di Lund. A seguito dell\'invasione tedesca della Danimarca nel 1940, la costa di Skåne fu blindata con la "Linea Per Albin" (Skånelinjen): oltre 1.063 bunker costieri in cemento armato, trincee anticarro e nidi di mitragliatrici per respingere un temuto sbarco della Wehrmacht.',
    transitionStep: 99,
  },
  {
    nuts: 'SE231',
    country: 'SWE',
    name: 'Hallands län (Halmstad & La Costa del Kattegat)',
    nativeName: 'Hallands län',
    capitalOrCenter: 'Halmstad',
    historicalRegion: 'Halland / Götaland',
    keys: ['se231', 'halland', 'hallands_lan', 'halmstad', 'varberg', 'falkenberg', 'kattegat'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Hallands län',
    preNote: 'Litorale costiero occidentale lungo il Kattegat, costellato di porti pescherecci e stazioni balneari (Varberg, Falkenberg, Halmstad); settore di vigilanza marittima della costa occidentale (Marindistrikt Väst).',
    transitionStep: 99,
  },
  {
    nuts: 'SE232',
    country: 'SWE',
    name: 'Västra Götalands län (Göteborg — Lo Sbocco sull\'Atlantico & SKF)',
    nativeName: 'Västra Götalands län',
    capitalOrCenter: 'Göteborg',
    historicalRegion: 'Västergötland & Bohuslän / Götaland',
    keys: ['se232', 'vastra_gotaland', 'vastra_gotalands_lan', 'goteborg', 'gothenburg', 'skf', 'volvo', 'gotaverken', 'eriksberg', 'oscar_ii_fort'],
    preAdminTitle: 'Konungariket Sverige — Göteborgs och Bohus län (Porten mot Väster)',
    preNote: 'La "Porta della Svezia verso l\'Occidente": Göteborg è il più grande porto del paese e l\'unico non bloccabile dagli stretti danesi, con accesso diretto al Mare del Nord e all\'Atlantico. Cuore pulsante dell\'industria mondiale dei cuscinetti a sfera (SKF, componente meccanico insostituibile per motori aerei, carri armati e navi sia degli Alleati che dell\'Asse), dei colossi cantieristici Götaverken ed Eriksberg e delle automobili Volvo. Ingresso del fiordo protetto dal Forte Oscar II (Oscar II fort) armato di cannoni pesanti Bofors in cupole d\'acciaio.',
    transitionStep: 99,
  },

  // --- Norra Sverige (Svezia Settentrionale, Norrland & I Giacimenti di Ferro) ---
  {
    nuts: 'SE311',
    country: 'SWE',
    name: 'Värmlands län (Karlstad & Le Fabbriche d\'Armi Bofors a Karlskoga)',
    nativeName: 'Värmlands län',
    capitalOrCenter: 'Karlstad',
    historicalRegion: 'Värmland / Svealand',
    keys: ['se311', 'varmland', 'varmlands_lan', 'karlstad', 'bofors', 'karlskoga', 'vanern', 'luftvarnskanon'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Värmlands län (AB Bofors)',
    preNote: 'Provincia lacustre e boschiva affacciata sul grande lago Vänern e confinante a ovest con la Norvegia. A Karlskoga ha sede il celeberrimo colosso metallurgico e dell\'armamento AB Bofors, creatore del cannone antiaereo da 40 mm Bofors L/60, universalmente riconosciuto come la migliore arma contraerea della Seconda Guerra Mondiale e acquistato su licenza da Regno Unito, Stati Uniti, Polonia e dozzine di paesi.',
    transitionStep: 99,
  },
  {
    nuts: 'SE312',
    country: 'SWE',
    name: 'Dalarnas län (Falun, Borlänge & Le Miniere di Rame)',
    nativeName: 'Dalarnas län',
    capitalOrCenter: 'Falun',
    historicalRegion: 'Dalarna / Svealand',
    keys: ['se312', 'dalarna', 'dalarnas_lan', 'falun', 'borlange', 'kopparberg', 'domnarvet', 'siljan'],
    preAdminTitle: 'Konungariket Sverige — Kopparbergs län (Stora Kopparberg)',
    preNote: 'Cuore folkloristico e delle tradizioni popolari svedesi attorno al lago Siljan. A Falun opera la millenaria miniera di rame Stora Kopparberg (la più antica società per azioni al mondo); a Borlänge sorgono le acciaierie di Domnarvets Jernverk, fornitrici di lamiere navali e travi industriali.',
    transitionStep: 99,
  },
  {
    nuts: 'SE313',
    country: 'SWE',
    name: 'Gävleborgs län (Gävle & Sandviken — Acciai Speciali del Baltico)',
    nativeName: 'Gävleborgs län',
    capitalOrCenter: 'Gävle',
    historicalRegion: 'Gästrikland & Hälsingland / Norrland',
    keys: ['se313', 'gavleborg', 'gavleborgs_lan', 'gavle', 'sandviken', 'sandvik', 'bottenhavet'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Gävleborgs län',
    preNote: 'Porta d\'accesso meridionale al Norrland sul Golfo di Botnia; porto esportatore di cellulosa di Gävle e polo siderurgico degli acciai inossidabili Sandvik Jernverks AB a Sandviken.',
    transitionStep: 99,
  },
  {
    nuts: 'SE321',
    country: 'SWE',
    name: 'Västernorrlands län (Sundsvall — L\'Impero del Legno & Hemsö Fästning)',
    nativeName: 'Västernorrlands län',
    capitalOrCenter: 'Härnösand / Sundsvall',
    historicalRegion: 'Medelpad & Ångermanland / Norrland',
    keys: ['se321', 'vasternorrland', 'vasternorrlands_lan', 'sundsvall', 'harnosand', 'sca', 'hemso', 'angermanalven'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Västernorrlands län',
    preNote: 'Sundsvall, detta "la città delle segherie", era il perno del colosso forestale e cartario SCA (Svenska Cellulosa AB). Alla foce dell\'Ångermanälven fu costruita la Fortezza di Hemsö (Hemsö fästning), baluardo d\'artiglieria pesante in caverna per impedire sbarchi navali nemici.',
    transitionStep: 99,
  },
  {
    nuts: 'SE322',
    country: 'SWE',
    name: 'Jämtlands län (Östersund — La Sella Montana per Trondheim)',
    nativeName: 'Jämtlands län',
    capitalOrCenter: 'Östersund',
    historicalRegion: 'Jämtland & Härjedalen / Norrland',
    keys: ['se322', 'jamtland', 'jamtlands_lan', 'ostersund', 'are', 'storsjon', 'storlien'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Jämtlands län',
    preNote: 'Vasto territorio montuoso altopianese che presidia il corridoio stradale e ferroviario di Storlien verso Trondheim (Norvegia). Base del Reggimento dei Cacciatori dello Jämtland (I 5) e della squadriglia da caccia F 4 Frösön a protezione del fianco occidentale.',
    transitionStep: 99,
  },
  {
    nuts: 'SE331',
    country: 'SWE',
    name: 'Västerbottens län (Umeå & Le Miniere d\'Oro di Boliden)',
    nativeName: 'Västerbottens län',
    capitalOrCenter: 'Umeå',
    historicalRegion: 'Västerbotten & Lappland / Norrland',
    keys: ['se331', 'vasterbotten', 'vasterbottens_lan', 'umea', 'skelleftea', 'boliden', 'ronnskar'],
    preAdminTitle: 'Konungariket Sverige — Länsstyrelsen i Västerbottens län (Boliden Gruv AB)',
    preNote: 'Regione mineraria e forestale sul Golfo di Botnia; a Skellefteå e Boliden si trova il ricco complesso minerario della Boliden AB che estraeva oro, argento, rame, pirite e arsenico, raffinati nella grande fonderia costiera di Rönnskär.',
    transitionStep: 99,
  },
  {
    nuts: 'SE332',
    country: 'SWE',
    name: 'Norrbottens län (Kiruna, Gällivare & La Fortezza di Boden — Il Minerale di Ferro)',
    nativeName: 'Norrbottens län',
    capitalOrCenter: 'Luleå',
    historicalRegion: 'Norrbotten & Lappland / Malmfälten',
    keys: ['se332', 'norrbotten', 'norrbottens_lan', 'kiruna', 'gallivare', 'boden', 'lulea', 'malmfalten', 'lkab', 'kiirunavaara', 'malmbanan', 'boden_fastning'],
    preAdminTitle: 'Konungariket Sverige — Malmfälten & Boden fästning (LKAB Gruvor)',
    preNote: 'Il distretto minerario e militare più strategico d\'Europa: a Kiruna (Kiirunavaara) e Gällivare (Malmberget) si trovano i giacimenti di minerale di ferro a cielo aperto con la più alta concentrazione di ferro al mondo (oltre il 60-70%), gestiti dalla statale LKAB. Questo ferro riforniva oltre il 40% del fabbisogno vitale dell\'industria siderurgica e bellica del Terzo Reich. Il minerale veniva trasportato lungo la ferrovia elettrificata Malmbanan verso il porto baltico di Luleå (ghiacciato d\'inverno) e verso il porto atlantico perennemente libero dai ghiacci di Narvik in Norvegia. A protezione di questo tesoro nazionale sorgeva la formidabile Fortezza di Boden (Boden fästning), scavata nel granito e armata di torrette corazzate a scomparsa Bofors da 150 mm.',
    transitionStep: 99,
  },

  // =========================================================================
  // 3. REGNO DI NORVEGIA (Kongeriket Norge)
  // =========================================================================

  // --- Østlandet (Norvegia Orientale & Oslofjord) ---
  {
    nuts: 'NO081',
    country: 'NOR',
    name: 'Oslo (Hovedstad — Capitale del Regno)',
    nativeName: 'Oslo',
    capitalOrCenter: 'Oslo',
    historicalRegion: 'Østlandet',
    keys: ['no081', 'oslo', 'kristiania', 'slottet', 'stortinget', 'akershus'],
    preAdminTitle: 'Kongeriket Norge — Hovedstad (Kong Haakon VII / Johan Nygaardsvold)',
    preNote: 'Capitale del Regno di Norvegia affacciata in fondo all\'Oslofjord, residenza reale di re Haakon VII (nato principe Carlo di Danimarca, salito al trono nel 1905) e sede del Parlamento (Storting) e del governo laburista di Johan Nygaardsvold. Storica fortezza medievale di Akershus sul porto.',
    postName: 'Oslo (Reichskommissariat Norwegen — Sede di Josef Terboven)',
    postAdminTitle: 'Reichskommissariat Norwegen (Gauleiter Josef Terboven & Vidkun Quisling)',
    postNote: 'Occupata il 9 aprile 1940 dalle truppe aerotrasportate della Wehrmacht giunte all\'aeroporto di Fornebu. Divenne la sede centrale del Terzo Reich in Scandinavia retta dal brutale Reichskommissar Josef Terboven e dal capo del partito collaborazionista filonazista Nasjonal Samling, Vidkun Quisling.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO082',
    country: 'NOR',
    name: 'Viken (Drøbak Sound & Oscarsborg festning — L\'Affondamento del Blücher)',
    nativeName: 'Viken',
    capitalOrCenter: 'Drammen / Moss / Fredrikstad',
    historicalRegion: 'Akershus, Buskerud & Østfold / Østlandet',
    keys: ['no082', 'viken', 'akershus', 'buskerud', 'ostfold', 'drobak', 'oscarsborg', 'drammen', 'fredrikstad', 'bluecher', 'blucher'],
    preAdminTitle: 'Kongeriket Norge — Akershus og Østfold Fylker (Oscarsborg festning)',
    preNote: 'Provincia che abbraccia l\'Oslofjord su entrambe le sponde. Nello stretto di Drøbak sorge la secolare Fortezza di Oscarsborg (Oscarsborg festning), dotata di tre cannoni Krupp da 28 cm ("Moses", "Aron" e "Josva") e di una batteria lanciasiluri sottomarina guidata dal colonnello Birger Eriksen.',
    postName: 'Viken (Drøbaksundet — La Battaglia di Oscarsborg)',
    postAdminTitle: 'Reichskommissariat Norwegen — Wehrmacht Sicherung Oslofjord',
    postNote: 'Nella notte del 9 aprile 1940, la forza navale tedesca d\'invasione guidata dall\'incrociatore pesante nuovo di zecca Blücher forzò lo stretto per catturare il Re a Oslo: il colonnello Eriksen aprì il fuoco a bruciapelo colpendo il Blücher con granate pesanti e due siluri Whitehead che lo colarono a picco con oltre 830 marinai e soldati tedeschi. Questo gesto eroico ritardò di ore la presa della capitale, permettendo al Re, al governo e alle riserve auree dello Stato di fuggire verso nord.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO020',
    country: 'NOR',
    name: 'Innlandet (Hamar, Elverum & Il "No del Re" — Kongens nei)',
    nativeName: 'Innlandet',
    capitalOrCenter: 'Hamar / Lillehammer',
    historicalRegion: 'Hedmark & Oppland / Østlandet',
    keys: ['no020', 'innlandet', 'hedmark', 'oppland', 'hamar', 'elverum', 'lillehammer', 'kongsvinger', 'kongens_nei', 'nybergsund'],
    preAdminTitle: 'Kongeriket Norge — Hedmark og Oppland Fylker',
    preNote: 'Vasta regione interna montuosa e forestale che racchiude il lago Mjøsa e la fortezza di frontiera di Kongsvinger a sbarramento della strada verso la Svezia.',
    postName: 'Innlandet (Elverum — Kongens nei & Nybergsund Bombardement)',
    postAdminTitle: 'Reichskommissariat Norwegen — Terboven Zivilverwaltung',
    postNote: 'Il 10 aprile 1940 a Elverum, Re Haakon VII respinse con sdegno l\'ultimatum dell\'emissario tedesco Curt Bräuer che gli intimava di nominare Primo Ministro il traditore Vidkun Quisling (il celebre "No del Re", Kongens nei). Il giorno successivo la Luftwaffe rase al suolo Nybergsund tentando di assassinare il sovrano, che riuscì a mettersi in salvo nei boschi innevati.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO091',
    country: 'NOR',
    name: 'Vestfold og Telemark (Horten Orlogsbase & L\'Acqua Pesante di Rjukan)',
    nativeName: 'Vestfold og Telemark',
    capitalOrCenter: 'Tønsberg / Skien',
    historicalRegion: 'Vestfold & Telemark',
    keys: ['no091', 'vestfold_og_telemark', 'vestfold', 'telemark', 'horten', 'karljohansvern', 'tonsberg', 'skien', 'rjukan', 'vemork', 'tungtvann', 'heavy_water'],
    preAdminTitle: 'Kongeriket Norge — Karljohansvern Orlogsbase & Norsk Hydro Rjukan',
    preNote: 'Sulla costa occidentale dell\'Oslofjord a Horten si trova Karljohansvern, la base navale principale e arsenale della Reale Marina Norvegese (Sjøforsvaret). Nel profondo dell\'interno montuoso a Rjukan (Vemork) sorge la centrale idroelettrica della Norsk Hydro, l\'unico stabilimento al mondo in grado di produrre acqua pesante (ossido di deuterio) come sottoprodotto dell\'idrolisi dell\'azoto.',
    postName: 'Vestfold og Telemark (Vemork — Il Segreto dell\'Atomica Tedesca)',
    postAdminTitle: 'Reichskommissariat Norwegen — Schweres Wasser Projekt Vemork',
    postNote: 'Con l\'occupazione del maggio 1940, gli scienziati del progetto nucleare tedesco (Uranprojekt / Werner Heisenberg) ordinarono alla Norsk Hydro di moltiplicare la produzione di acqua pesante a Vemork per utilizzarla come moderatore nel reattore a uranio, rendendo lo stabilimento l\'obiettivo più segreto e sorvegliato della guerra clandestina alleata.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO092',
    country: 'NOR',
    name: 'Agder (Kristiansand — Odderøya kystfort sullo Skagerrak)',
    nativeName: 'Agder',
    capitalOrCenter: 'Kristiansand / Arendal',
    historicalRegion: 'Sørlandet',
    keys: ['no092', 'agder', 'kristiansand', 'arendal', 'odderoya', 'skagerrak', 'marvika'],
    preAdminTitle: 'Kongeriket Norge — Vest-Agder og Aust-Agder Fylker (Odderøya fort)',
    preNote: 'Punta meridionale della Norvegia protesa verso lo stretto dello Skagerrak; il porto fortificato di Kristiansand è presidiato dalla Fortezza di Odderøya (Odderøya kystfort) e dalla base di idrovolanti e sommergibili di Marvika.',
    postName: 'Agder (Kristiansand — Affondamento dell\'Incrociatore Karlsruhe)',
    postAdminTitle: 'Reichskommissariat Norwegen — Kriegsmarine Stützpunkt Kristiansand',
    postNote: 'Il 9 aprile 1940 la guarnigione di Odderøya ingaggiò un violento duello d\'artiglieria costiera contro la forza navale d\'invasione tedesca guidata dall\'incrociatore leggero Karlsruhe. La città cadde in mano tedesca, ma poco dopo la partenza da Kristiansand il Karlsruhe fu silurato e affondato dal sommergibile britannico HMS Truant.',
    postOwner: 'GER',
    transitionStep: 6,
  },

  // --- Vestlandet (Norvegia Occidentale & I Fiordi) ---
  {
    nuts: 'NO0A1',
    country: 'NOR',
    name: 'Rogaland (Stavanger — Flyvestation Sola sullo Jæren)',
    nativeName: 'Rogaland',
    capitalOrCenter: 'Stavanger / Haugesund',
    historicalRegion: 'Vestlandet',
    keys: ['no0a1', 'rogaland', 'stavanger', 'haugesund', 'sola', 'jaeren', 'boknafjorden'],
    preAdminTitle: 'Kongeriket Norge — Rogaland Fylke (Sola Lufthavn)',
    preNote: 'Provincia sud-occidentale affacciata sulle pianure costiere dello Jæren e sul Boknafjorden. Sede del porto commerciale e conserviero di Stavanger e del modernissimo aeroporto di Sola (inaugurato nel 1937 con le prime piste in cemento armato d\'Europa).',
    postName: 'Rogaland (Sola — Luftwaffe Hauptfliegerhorst)',
    postAdminTitle: 'Reichskommissariat Norwegen — Fliegerhorst Sola-Stavanger',
    postNote: 'Il 9 aprile 1940 la base aerea di Sola fu conquistata dai paracadutisti tedeschi (Fallschirmjäger), divenendo immediatamente la principale base aerea della Luftwaffe in Norvegia per i bombardieri Heinkel He 111 e Junkers Ju 88 a contrasto della Home Fleet britannica nel Mare del Nord.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO0A2',
    country: 'NOR',
    name: 'Vestland (Bergen & Sognefjorden — Kvarven fort & Marineholmen)',
    nativeName: 'Vestland',
    capitalOrCenter: 'Bergen',
    historicalRegion: 'Hordaland & Sogn og Fjordane / Vestlandet',
    keys: ['no0a2', 'vestland', 'hordaland', 'sogn_og_fjordane', 'bergen', 'kvarven', 'marineholmen', 'byfjorden', 'sognefjorden'],
    preAdminTitle: 'Kongeriket Norge — Bergen By og Hordaland Fylke (Kvarven fort)',
    preNote: 'Seconda città del Regno di Norvegia, storico emporio anseatico di Bryggen e porto marittimo circondato da sette montagne. Difesa dall\'ingresso del Byfjorden dalla Fortezza di Kvarven (Kvarven fort); ospita la base navale di Marineholmen. A nord si insinua il maestoso Sognefjorden, il fiordo più lungo e profondo del paese.',
    postName: 'Vestland (Bergen — U-Boot-Bunker Bruno & Küstenschutz)',
    postAdminTitle: 'Reichskommissariat Norwegen — Kriegsmarine Stützpunkt Bergen',
    postNote: 'Il 9 aprile 1940 la fortezza di Kvarven danneggiò l\'incrociatore leggero tedesco Königsberg prima di essere espugnata. Il giorno successivo, aerei bombardieri in picchiata Blackburn Skua della Royal Navy attaccarono il porto di Bergen affondando il Königsberg (prima grande nave da guerra affondata da aerei in combattimento navale). Divenne poi sede dei bunker sommergibili "Bruno" per gli U-Boot.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO0A3',
    country: 'NOR',
    name: 'Møre og Romsdal (Åndalsnes, Molde & La Fuga dell\'Oro Statale)',
    nativeName: 'Møre og Romsdal',
    capitalOrCenter: 'Molde / Ålesund / Kristiansund',
    historicalRegion: 'Vestlandet',
    keys: ['no0a3', 'more_og_romsdal', 'aandalsnes', 'andalsnes', 'molde', 'alesund', 'kristiansund', 'gulltransporten', 'hms_glasgow'],
    preAdminTitle: 'Kongeriket Norge — Møre og Romsdal Fylke',
    preNote: 'Costa frastagliata dei fiordi nord-occidentali con i porti pescherecci d\'altura di Ålesund e Kristiansund e il capolinea ferroviario vallivo di Åndalsnes sul Romsdalsfjorden.',
    postName: 'Møre og Romsdal (Molde & Åndalsnes — Evacuazione Alleata)',
    postAdminTitle: 'Reichskommissariat Norwegen — Wehrmacht Sicherungsbereich',
    postNote: 'Nell\'aprile 1940 Åndalsnes fu la testa di sbarco del corpo di spedizione britannico ("Sickleforce"); da Molde, rasa al suolo dai bombardieri tedeschi, Re Haakon VII e il principe Olav furono evacuati il 29 aprile sull\'incrociatore britannico HMS Glasgow insieme a oltre 50 tonnellate di lingotti d\'oro della Banca di Norvegia (la leggendaria Gulltransporten).',
    postOwner: 'GER',
    transitionStep: 6,
  },

  // --- Trøndelag & Nord-Norge (Norvegia Centro-Settentrionale & Artica) ---
  {
    nuts: 'NO060',
    country: 'NOR',
    name: 'Trøndelag (Trondheim, Cattedrale di Nidaros & Forte di Hegra)',
    nativeName: 'Trøndelag',
    capitalOrCenter: 'Trondheim',
    historicalRegion: 'Trøndelag',
    keys: ['no060', 'trondelag', 'trondheim', 'nidaros', 'hegra', 'hegra_festning', 'steinkjer', 'namsos', 'dora_1', 'holtermann'],
    preAdminTitle: 'Kongeriket Norge — Sør- og Nord-Trøndelag Fylker (Nidarosdomen)',
    preNote: 'Cuore storico e geografico della Norvegia con l\'antica capitale Trondheim e la Cattedrale di Nidaros, sede delle incoronazioni reali. Lungo la ferrovia verso la Svezia sorge la Fortezza montana di Hegra (Ingstadkleiven fort).',
    postName: 'Trøndelag (Trondheim — Base Sommergibili Dora I & Assedio di Hegra)',
    postAdminTitle: 'Reichskommissariat Norwegen — Kriegsmarine U-Boot-Stützpunkt Dora',
    postNote: 'Catturata dalla Wehrmacht il 9 aprile 1940; tuttavia il Forte di Hegra, sotto il comando del maggiore Hans Reidar Holtermann e con soli 250 volontari (inclusa un\'infermiera), resistette eroicamente a continui bombardamenti d\'artiglieria e attacchi aerei della Luftwaffe fino al 5 maggio 1940, ben oltre la resa delle forze alleate nella regione. Divenne poi la colossale base di U-Boot tedeschi "Dora I".',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO071',
    country: 'NOR',
    name: 'Nordland (Narvik — Il Porto del Ferro & La Prima Vittoria Alleata)',
    nativeName: 'Nordland',
    capitalOrCenter: 'Bodø / Narvik',
    historicalRegion: 'Nord-Norge / Ofoten & Lofoten',
    keys: ['no071', 'nordland', 'narvik', 'bodo', 'mo_i_rana', 'lofoten', 'ofotfjorden', 'fleischer', 'dietl', 'malmhavn', 'warspite'],
    preAdminTitle: 'Kongeriket Norge — Nordland Fylke (Narvik Malmhavn & Ofotbanen)',
    preNote: 'Stretta striscia montuosa artica che include l\'arcipelago delle Isole Lofoten e il fiordo di Ofotfjorden in cui si affaccia Narvik. Narvik è il porto minerario strategico n. 1 del Nord Europa: sempre libero dai ghiacci grazie alla Corrente del Golfo, era il capolinea della ferrovia Ofotbanen che imbarcava il prezioso minerale di ferro estratto nelle miniere svedesi di Kiruna.',
    postName: 'Nordland (Narvik — Le Battaglie Navali & La Vittoria di Fleischer)',
    postAdminTitle: 'Reichskommissariat Norwegen — Stützpunkt Narvik',
    postNote: 'Teatro delle leggendarie Battaglie di Narvik (aprile-giugno 1940): la Royal Navy, guidata dalla corazzata HMS Warspite, distrusse l\'intera flottiglia di 10 cacciatorpediniere della Kriegsmarine nell\'Ofotfjord. A terra, la 6ª Divisione norvegese del generale Carl Gustav Fleischer, affiancata da Chasseurs Alpins francesi, dalla Brigata autonoma polacca di Podhale e guardie britanniche, riconquistò Narvik il 28 maggio infliggendo al generale Eduard Dietl la primissima sconfitta terrestre della Wehrmacht nella Seconda Guerra Mondiale.',
    postOwner: 'GER',
    transitionStep: 6,
  },
  {
    nuts: 'NO074',
    country: 'NOR',
    name: 'Troms og Finnmark (Tromsø — Capitale dell\'Esilio & Kirkenes Artica)',
    nativeName: 'Troms og Finnmark',
    capitalOrCenter: 'Tromsø / Vadsø / Vardø',
    historicalRegion: 'Nord-Norge / Lapland & Barentshavet',
    keys: ['no074', 'troms_og_finnmark', 'troms', 'finnmark', 'tromso', 'harstad', 'kirkenes', 'vadso', 'vardo', 'sydvaranger', 'nordkapp'],
    preAdminTitle: 'Kongeriket Norge — Troms og Finnmark Fylker (Ishavsbyen Tromsø)',
    preNote: 'L\'immensa regione artica norvegese fino a Capo Nord (Nordkapp) e al confine orientale con la Finlandia e l\'URSS. Include la base peschereccia polare di Tromsø ("la Parigi del Nord") e il porto minerario di Kirkenes (miniere di ferro Sydvaranger a cielo aperto).',
    postName: 'Troms og Finnmark (Tromsø — Sede del Governo di Haakon VII fino al 7 giugno 1940)',
    postAdminTitle: 'Regjeringen i Tromsø (apr-giu 1940) / Poi Reichskommissariat Gebirgsjäger',
    postNote: 'Dal 1° maggio al 7 giugno 1940 Tromsø fu la capitale provvisoria della Norvegia libera, sede di Re Haakon VII e del gabinetto Nygaardsvold. Con il collasso del fronte francese, il 7 giugno il Re e il governo si imbarcarono sull\'incrociatore britannico HMS Devonport alla volta di Londra per proseguire la resistenza come governo in esilio e mobilitare la gigantesca flotta mercantile norvegese (Nortraship, oltre 1.000 navi cargo per lo sforzo bellico alleato).',
    postOwner: 'GER',
    transitionStep: 6,
  },

  // --- Territori Polari d'Oltremare ---
  {
    nuts: 'NO0B1',
    country: 'NOR',
    name: 'Jan Mayen (Isola Vulcanica Artica — Stazione Meteo)',
    nativeName: 'Jan Mayen',
    capitalOrCenter: 'Olonkinbyen',
    historicalRegion: 'Artico / Grønlandshavet',
    keys: ['no0b1', 'jan_mayen', 'beerenberg', 'ishavet'],
    preAdminTitle: 'Kongeriket Norge — Jan Mayen (Norsk Meteorologisk Institutt)',
    preNote: 'Isola vulcanica desolata e rocciosa nell\'Oceano Artico tra Norvegia e Groenlandia, dominata dal ghiacciaio del vulcano Beerenberg. Sede strategica di una stazione meteorologica norvegese vitale per le previsioni nel Nord Atlantico.',
    postName: 'Jan Mayen (Stazione Meteo della Norvegia Libera)',
    postAdminTitle: 'Norges Frie Styrker — Secret Arctic Weather Station',
    postNote: 'Nonostante i tentativi tedeschi di sbarco, l\'isola fu presidiata da un distaccamento di sciatori e operatori radio delle forze della Norvegia Libera, continuando a trasmettere bollettini meteorologici segreti alla Royal Navy per tutta la guerra.',
    transitionStep: 99,
  },
  {
    nuts: 'NO0B2',
    country: 'NOR',
    name: 'Svalbard (Spitsbergen, Longyearbyen & Barentsburg — Miniere di Carbone)',
    nativeName: 'Svalbard',
    capitalOrCenter: 'Longyearbyen',
    historicalRegion: 'Artico / Ishavet (Trattato di Parigi 1920)',
    keys: ['no0b2', 'svalbard', 'spitsbergen', 'longyearbyen', 'barentsburg', 'sysselmannen', 'kullgruver', 'artico'],
    preAdminTitle: 'Kongeriket Norge — Svalbard (Sysselmannen på Svalbard / Wolmer Marlow)',
    preNote: 'Arcipelago artico regolato dal Trattato delle Svalbard del 1920 (sovranità norvegese con smilitarizzazione). Centro estrattivo carbonifero con le miniere norvegesi della Store Norske a Longyearbyen e le concessioni sovietiche dell\'Arktikugol a Barentsburg, con circa 2.000 minatori sovietici e 900 norvegesi. Rigorosa neutralità diplomatica.',
    postName: 'Svalbard (Guarnigione della Norvegia Libera — Operazioni Fritham & Gearbox)',
    postAdminTitle: 'Den Norske Garnison på Svalbard (Barentsburg / Longyearbyen — Norske Hær & Royal Navy)',
    postNote: 'Dopo l\'evacuazione civile alleata dell\'Operazione Gauntlet (agosto 1941) e il sabotaggio delle miniere, nel 1942 le forze della Norvegia Libera rioccupano l\'arcipelago (Operazioni Fritham e Gearbox). Fortificate a Barentsburg con batterie contraeree e cannoni costieri, resistono ai raid della Kriegsmarine (inclusa la sortita della corazzata Tirpitz nel settembre 1943) e difendono le rotte dei convogli artici verso l\'URSS.',
    postOwner: 'NOR',
    transitionStep: 9,
  },

  // =========================================================================
  // 4. REPUBBLICA DI FINLANDIA (Suomen tasavalta — Il Baluardo del Nord)
  // =========================================================================

  // --- Uusimaa & Etelä-Suomi (Finlandia Meridionale) ---
  {
    nuts: 'FI1B1',
    country: 'FIN',
    name: 'Helsinki-Uusimaa (Suomen tasavalta — Capitale & Suomenlinna)',
    nativeName: 'Uusimaa / Nyland',
    capitalOrCenter: 'Helsinki / Helsingfors',
    historicalRegion: 'Etelä-Suomi / Uusimaa',
    keys: ['fi1b1', 'helsinki', 'helsingfors', 'uusimaa', 'suomenlinna', 'eduskunta', 'päämaja', 'suomi'],
    preAdminTitle: 'Suomen tasavalta — Pääkaupunki (Presidentti Kyösti Kallio / Marsalkka Mannerheim)',
    preNote: 'Capitale della Repubblica di Finlandia affacciata sul Golfo di Finlandia, sede dell\'Eduskunta (Parlamento), del Presidente Kyösti Kallio e del Primo Ministro Risto Ryti. Sull\'isola all\'imboccatura del porto sorge la secolare fortezza marittima di Suomenlinna (Sveaborg). Il 30 novembre 1939 fu bombardata a sorpresa dall\'aviazione sovietica segnando l\'inizio della Guerra d\'Inverno.',
    postName: 'Helsinki-Uusimaa (Suomen tasavalta — Post-Moskovan rauha 1940)',
    postAdminTitle: 'Suomen tasavalta — Valtioneuvosto (Presidentti Risto Ryti / Marsalkka Mannerheim)',
    postNote: 'Con il Trattato di pace di Mosca del 12 marzo 1940, la Finlandia dovette affittare all\'URSS per 30 anni la vicina penisola e base navale strategica di Hanko all\'estremità occidentale di Uusimaa, creando un\'enclave militare sovietica fortificata a soli 100 km dalla capitale.',
    transitionStep: 6,
  },
  {
    nuts: 'FI1C1',
    country: 'FIN',
    name: 'Varsinais-Suomi (Turku / Åbo — L\'Antica Capitale & I Cantieri Crichton-Vulcan)',
    nativeName: 'Varsinais-Suomi / Egentliga Finland',
    capitalOrCenter: 'Turku / Åbo',
    historicalRegion: 'Länsi-Suomi / Varsinais-Suomi',
    keys: ['fi1c1', 'varsinais_suomi', 'turku', 'aabo', 'crichton_vulcan', 'panssarilaiva', 'ilmarinen', 'vainamoinen'],
    preAdminTitle: 'Suomen tasavalta — Turun ja Porin lääni (Åbo)',
    preNote: 'Antica capitale storica e porto invernale sempre accessibile; sede dei cantieri navali Crichton-Vulcan di Turku, costruttori delle due corazzate costiere guardacoste della Marina Finlandese (Väinämöinen e Ilmarinen) e dei cinque sottomarini della classe Vetehinen e Vesikko.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1C2',
    country: 'FIN',
    name: 'Kanta-Häme (Hämeenlinna — Il Castello di Häme & Tradizione Militare)',
    nativeName: 'Kanta-Häme / Egentliga Tavastland',
    capitalOrCenter: 'Hämeenlinna / Tavastehus',
    historicalRegion: 'Häme / Tavastland',
    keys: ['fi1c2', 'kanta_hame', 'hameenlinna', 'hame', 'tavastland', 'parolannummi'],
    preAdminTitle: 'Suomen tasavalta — Hämeen lääni',
    preNote: 'Regione storica della Tavastia dominata dal castello medievale in mattoni rossi di Hämeenlinna. A Parolannummi ha sede il principale campo d\'addestramento corazzato e delle truppe d\'élite dell\'Esercito Finlandese.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1C3',
    country: 'FIN',
    name: 'Päijät-Häme (Lahti — Il Grande Trasmettitore & Snodo del Päijänne)',
    nativeName: 'Päijät-Häme / Päijänne-Tavastland',
    capitalOrCenter: 'Lahti',
    historicalRegion: 'Häme',
    keys: ['fi1c3', 'paijat_hame', 'lahti', 'radiomaki', 'vesijarvi', 'paijanne'],
    preAdminTitle: 'Suomen tasavalta — Hämeen lääni (Lahden Radioasema)',
    preNote: 'Situata tra la dorsale del Salpausselkä e il lago Vesijärvi; a Lahti sorgeva la celebre stazione radiofonica di Radiomäki con le sue due torri d\'acciaio da 150 metri, utilizzata per trasmissioni radiofoniche internazionali e d\'allerta aerea durante la guerra.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1C4',
    country: 'FIN',
    name: 'Kymenlaakso (Kotka, Kouvola & La Linea Salpa)',
    nativeName: 'Kymenlaakso / Kymmenedalen',
    capitalOrCenter: 'Kouvola / Kotka / Hamina',
    historicalRegion: 'Kymenlaakso',
    keys: ['fi1c4', 'kymenlaakso', 'kotka', 'kouvola', 'hamina', 'kymijoki', 'salpalinja', 'salpa_line'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (länsiosa)',
    preNote: 'Valle del fiume Kymi con il grande porto esportatore di legname e cartiere di Kotka e la storica fortezza circolare di Hamina. Dopo la perdita della Carelia nel marzo 1940, Kymenlaakso divenne il perno meridionale su cui il Maresciallo Mannerheim fece erigere la poderosa Linea Salpa (Salpalinja): una muraglia di oltre 1.200 km di bunker pesanti in granito e cemento armato e 350 km di sbarramenti anticarro con denti di drago rocciosi.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1C5',
    country: 'FIN',
    name: 'Etelä-Karjala (Lappeenranta, Imatra & Le Rapide del Vuoksi)',
    nativeName: 'Etelä-Karjala / Södra Karelen',
    capitalOrCenter: 'Lappeenranta / Imatra',
    historicalRegion: 'Karjala / Karelia',
    keys: ['fi1c5', 'etela_karjala', 'lappeenranta', 'imatra', 'vuoksi', 'saimaa', 'imstrankoski'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (pohjoisosa)',
    preNote: 'Carelia Meridionale rimasta in territorio finlandese dopo il Trattato di Mosca del 1940, affacciata sul lago Saimaa e sulle cascate d\'Imatrankoski (la più grande centrale idroelettrica della Finlandia sul fiume Vuoksi). Settore primario della Linea Salpa.',
    transitionStep: 99,
  },

  // --- Savo & Karjala (Finlandia Orientale & I Laghi) ---
  {
    nuts: 'FI1D1',
    country: 'FIN',
    name: 'Etelä-Savo (Mikkeli — Päämaja, Quartier Generale di Mannerheim)',
    nativeName: 'Etelä-Savo / Södra Savolax',
    capitalOrCenter: 'Mikkeli / Savonlinna',
    historicalRegion: 'Savo / Savolax',
    keys: ['fi1d1', 'etela_savo', 'mikkeli', 'savonlinna', 'olavinlinna', 'paamaja', 'mannerheim'],
    preAdminTitle: 'Suomen tasavalta — Mikkelin lääni (Puolustusvoimien Päämaja)',
    preNote: 'Mikkeli è la città simbolo della storia militare finlandese: qui il Maresciallo Carl Gustaf Emil Mannerheim stabilì il Quartier Generale Supremo delle Forze Armate (Päämaja) per tutta la durata della Guerra d\'Inverno e della Seconda Guerra Mondiale. Comprende anche Savonlinna con la celebre fortezza medievale di Olavinlinna costruita nel 1475 sulle rapide per respingere le invasioni moscovite.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1D2',
    country: 'FIN',
    name: 'Pohjois-Savo (Kuopio & Varkaus — Cuore Metallurgico della Savo)',
    nativeName: 'Pohjois-Savo / Norra Savolax',
    capitalOrCenter: 'Kuopio / Varkaus',
    historicalRegion: 'Savo',
    keys: ['fi1d2', 'pohjois_savo', 'kuopio', 'varkaus', 'puijo', 'kallavesi'],
    preAdminTitle: 'Suomen tasavalta — Kuopion lääni',
    preNote: 'Regione al centro del labirinto lacustre del Kallavesi dominata dalla collina di Puijo a Kuopio. A Varkaus si concentrano grandi officine meccaniche e cartiere Ahlström, vitali per la logistica e la riparazione di macchinari pesanti.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1D3',
    country: 'FIN',
    name: 'Pohjois-Karjala (Joensuu & Ilomantsi — La Frontiera della Taiga)',
    nativeName: 'Pohjois-Karjala / Norra Karelen',
    capitalOrCenter: 'Joensuu',
    historicalRegion: 'Karjala / Karelia',
    keys: ['fi1d3', 'pohjois_karjala', 'joensuu', 'ilomantsi', 'lieksa', 'pielinen', 'koli'],
    preAdminTitle: 'Suomen tasavalta — Kuopion lääni (itäosa / Raja-Karjala)',
    preNote: 'Carelia Settentrionale, terra di foreste vergini di taiga, laghi (Pielinen) e canti popolari del Kalevala. Settore di confine dove i battaglioni autonomi finlandesi su sci respinsero i tentativi d\'avanzata dell\'Armata Rossa attraverso le fitte foreste verso Joensuu.',
    transitionStep: 99,
  },

  // --- Pohjanmaa (Ostrobotnia & Golfo di Botnia) ---
  {
    nuts: 'FI1D5',
    country: 'FIN',
    name: 'Keski-Pohjanmaa (Kokkola / Gamlakarleby — Cantieristica del Quarken)',
    nativeName: 'Keski-Pohjanmaa / Mellersta Österbotten',
    capitalOrCenter: 'Kokkola / Gamlakarleby',
    historicalRegion: 'Pohjanmaa / Österbotten',
    keys: ['fi1d5', 'keski_pohjanmaa', 'kokkola', 'gamlakarleby', 'kannus'],
    preAdminTitle: 'Suomen tasavalta — Vaasan lääni (pohjoisosa)',
    preNote: 'Provincia costiera bilingue sul Golfo di Botnia con una secolare tradizione marinara, di cantieristica navale in legno e commercio di catrame vegetale.',
    transitionStep: 99,
  },
  {
    nuts: 'FI193',
    country: 'FIN',
    name: 'Keski-Suomi (Jyväskylä — L\'Arsenale Meccanico e Aeronautico di Tourula)',
    nativeName: 'Keski-Suomi / Mellersta Finland',
    capitalOrCenter: 'Jyväskylä',
    historicalRegion: 'Keski-Suomi',
    keys: ['fi193', 'keski_suomi', 'jyvaskyla', 'valtion_kivaaritehdas', 'valtion_lentokonetehdas', 'tourula', 'tikkakoski'],
    preAdminTitle: 'Suomen tasavalta — Vaasan ja Hämeen läänit (Valtion asetehtaat)',
    preNote: 'Il cuore protetto della produzione bellica finlandese: a Jyväskylä e Tourula sorgevano la Fabbrica Nazionale di Fucili (Valtion Kivääritehdas / VKT, produttrice del fucile M/39 "Ukko-Pekka" e della pistola L-35 Lahti), la Fabbrica Nazionale Aeronautica (Valtion Lentokonetehdas / VL) e a Tikkakoski la fabbrica di mitragliette Oy Tikkakoski Ab, creatrice della formidabile pistola mitragliatrice Suomi KP/-31.',
    transitionStep: 99,
  },
  {
    nuts: 'FI194',
    country: 'FIN',
    name: 'Etelä-Pohjanmaa (Seinäjoki — La Roccaforte delle Guardie Bianche)',
    nativeName: 'Etelä-Pohjanmaa / Södra Österbotten',
    capitalOrCenter: 'Seinäjoki',
    historicalRegion: 'Pohjanmaa / Österbotten',
    keys: ['fi194', 'etela_pohjanmaa', 'seinajoki', 'lapua', 'suojeluskunta', 'lakeus'],
    preAdminTitle: 'Suomen tasavalta — Vaasan lääni (itäosa)',
    preNote: 'Le sconfinate pianure agricole (lakeus) dell\'Ostrobotnia Meridionale; terra di agricoltori indipendenti e culla delle Guardie Bianche (Suojeluskunta) nella Guerra Civile del 1918. A Lapua ha sede la storica fabbrica statale di munizioni Lapua (Lapuan Patruunatehdas), fornitrice di miliardi di proiettili per l\'esercito.',
    transitionStep: 99,
  },
  {
    nuts: 'FI195',
    country: 'FIN',
    name: 'Pohjanmaa (Vaasa / Vasa — Il Collegamento Vitale con la Svezia)',
    nativeName: 'Pohjanmaa / Österbotten',
    capitalOrCenter: 'Vaasa / Vasa',
    historicalRegion: 'Pohjanmaa / Österbotten',
    keys: ['fi195', 'pohjanmaa', 'vaasa', 'vasa', 'kvarken', 'valkoinen_suomi', 'jakobstad', 'pietarsaari'],
    preAdminTitle: 'Suomen tasavalta — Vaasan lääni (Valkoisen Suomen Pääkaupunki 1918)',
    preNote: 'Regione costiera a maggioranza svedofona nel punto più stretto del Golfo di Botnia (stretto del Kvarken / Merenkurkku, a soli 80 km da Umeå). Durante la Guerra d\'Inverno il porto di Vaasa fu la rotta di rifornimento marittima più vitale con la neutrale Svezia, attraverso cui transitarono volontari scandinavi, munizioni e aiuti umanitari.',
    transitionStep: 99,
  },
  {
    nuts: 'FI196',
    country: 'FIN',
    name: 'Satakunta (Pori & Rauma — Cantieri e Metallurgia)',
    nativeName: 'Satakunta',
    capitalOrCenter: 'Pori / Rauma',
    historicalRegion: 'Satakunta',
    keys: ['fi196', 'satakunta', 'pori', 'rauma', 'kokemaenjoki'],
    preAdminTitle: 'Suomen tasavalta — Turun ja Porin lääni (pohjoisosa)',
    preNote: 'Provincia della costa sud-occidentale alla foce del fiume Kokemäenjoki; porti industriali di Pori e Rauma con cantieri navali, fonderie e manifatture meccaniche.',
    transitionStep: 99,
  },
  {
    nuts: 'FI197',
    country: 'FIN',
    name: 'Pirkanmaa (Tampere — La Manchester della Finlandia & Armi Tampella)',
    nativeName: 'Pirkanmaa',
    capitalOrCenter: 'Tampere',
    historicalRegion: 'Häme & Satakunta',
    keys: ['fi197', 'pirkanmaa', 'tampere', 'tammerfors', 'tammerkoski', 'tampella', 'lokomo'],
    preAdminTitle: 'Suomen tasavalta — Hämeen lääni (Tampereen teollisuusalue)',
    preNote: 'Capitale industriale e manifatturiera della Finlandia attraversata dalle rapide del Tammerkoski. Centro della metallurgia pesante e dell\'industria della difesa: a Tampere le officine Tampella producevano i celebri mortai da 81 mm e 120 mm (Krh/38, progettati dal geniale Hans Ekrath) considerati i migliori al mondo, mentre le officine Lokomo fondevano piastre corazzate per vagoni blindati e proiettili d\'artiglieria.',
    transitionStep: 99,
  },

  // --- Pohjois-Suomi & Lappi (Finlandia Settentrionale & Lapponia) ---
  {
    nuts: 'FI1D7',
    country: 'FIN',
    name: 'Lappi (Rovaniemi & La Jäämerentie — La Strada dell\'Oceano Artico)',
    nativeName: 'Lappi / Lappland',
    capitalOrCenter: 'Rovaniemi',
    historicalRegion: 'Lappi / Lapland',
    keys: ['fi1d7', 'lappi', 'rovaniemi', 'kemijarvi', 'sodankyla', 'ivalo', 'jaamerentie', 'sami'],
    preAdminTitle: 'Suomen tasavalta — Lapin lääni (perustettu 1938)',
    preNote: 'Creata come provincia autonoma nel 1938 staccandola da Oulu; Rovaniemi era la testa della leggendaria Strada dell\'Oceano Artico (Jäämerentie), un\'arteria di 531 km non asfaltata che attraversava tundra e foreste fino al porto di Liinahamari a Petsamo, unica via terrestre di collegamento col mondo libero quando il Baltico era bloccato.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1D8',
    country: 'FIN',
    name: 'Kainuu (Kajaani, Suomussalmi & La Strada di Raate — La Leggenda dei Motti)',
    nativeName: 'Kainuu',
    capitalOrCenter: 'Kajaani',
    historicalRegion: 'Kainuu / Oulun lääni',
    keys: ['fi1d8', 'kainuu', 'kajaani', 'suomussalmi', 'raatteen_tie', 'raate_road', 'siilasvuo', 'motti', 'oulujarvi', 'kuhmo'],
    preAdminTitle: 'Suomen tasavalta — Oulun lääni (Kainuun kihlakunta)',
    preNote: 'Teatro di una delle più sbalorditive vittorie della storia militare mondiale: nella Battaglia di Suomussalmi e lungo la Strada di Raate (dicembre 1939 - gennaio 1940), la 9ª Divisione finlandese del colonnello Hjalmar Siilasvuo, combattendo a -40 °C con sci e mimetiche bianche, accerchiò e distrusse due intere divisioni dell\'Armata Rossa (la 163ª e la 44ª Divisione Fucilieri dotata di carri e artiglierie pesanti) spezzandole in sacche isolate ("motti") e annientandole una ad una.',
    transitionStep: 99,
  },
  {
    nuts: 'FI1D9',
    country: 'FIN',
    name: 'Pohjois-Pohjanmaa (Oulu & Raahe — La Vita della Nazione)',
    nativeName: 'Pohjois-Pohjanmaa / Norra Österbotten',
    capitalOrCenter: 'Oulu / Uleåborg',
    historicalRegion: 'Pohjanmaa',
    keys: ['fi1d9', 'pohjois_pohjanmaa', 'oulu', 'uleaborg', 'raahe', 'oulujoki'],
    preAdminTitle: 'Suomen tasavalta — Oulun lääni (Oulun kaupunki)',
    preNote: 'Grande metropoli portuale del nord alla foce del fiume Oulujoki. Il settore geografico più stretto tra il confine sovietico e il Golfo di Botnia (soli 130 km): l\'Armata Rossa tentò di sfondare verso Oulu per tagliare la Finlandia in due tronconi e isolarla dalla Svezia, ma fu fermata a Suomussalmi.',
    transitionStep: 99,
  },

  // --- Åland (Isole Åland — Regione Demilitarizzata) ---
  {
    nuts: 'FI200',
    country: 'FIN',
    name: 'Ahvenanmaa / Åland (Mariehamn — Zona Demilitarizzata di Ginevra 1921)',
    nativeName: 'Åland / Ahvenanmaa',
    capitalOrCenter: 'Mariehamn / Maarianhamina',
    historicalRegion: 'Åland / Ahvenanmaan itsehallintoalue',
    keys: ['fi200', 'aland', 'ahvenanmaa', 'mariehamn', 'demilitarisoitu', 'geneve_1921', 'landskapet_aland'],
    preAdminTitle: 'Suomen tasavalta — Ahvenanmaan itsehallintoalue (Landskapet Åland)',
    preNote: 'Arcipelago autonomo di lingua svedese all\'ingresso del Golfo di Botnia, status speciale garantito dalla Convenzione della Società delle Nazioni di Ginevra del 1921: zona permanentemente smilitarizzata e neutrale, con divieto di installare guarnigioni o fortificazioni permanenti; patria della più grande flotta di grandi velieri mercantili a quattro alberi al mondo (la flotta di Gustaf Erikson a Mariehamn).',
    transitionStep: 99,
  },

  // --- Territori Storici Ceduti della Carelia e Salla (1920-1940) ---
  {
    nuts: 'FIN_HIST_259_Vyborgsky_District',
    country: 'FIN',
    name: 'Viipurin lääni (Viipuri, Koivisto & Terijoki — Istmo Careliano)',
    nativeName: 'Viipuri',
    capitalOrCenter: 'Viipuri / Wiborg',
    historicalRegion: 'Karjalankannas / Istmo Careliano',
    keys: ['fin_hist_259_vyborgsky_district', 'viipuri', 'vyborg', 'koivisto', 'terijoki', 'mannerheim_linja', 'summa', 'lahde'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (Mannerheim-linjan pääpuolustusasema)',
    preNote: 'Seconda città della Finlandia, porto marittimo storico sul Golfo di Finlandia e cuore dell\'Istmo Careliano. Settore cardine della Linea Mannerheim (Summa, Lähde, Muolaa) dove l\'esercito finlandese respinse per due mesi gli assalti di centinaia di migliaia di soldati e carri sovietici.',
    postName: 'Vyborg & Karelo-Finskaya SSR (Ceduta con il Trattato di Mosca)',
    postAdminTitle: 'Karelo-Finskaya SSR (12ª Repubblica dell\'URSS — Otto Kuusinen)',
    postNote: 'Ceduta all\'URSS con il Trattato di pace di Mosca del 12 marzo 1940. L\'intera popolazione finlandese (oltre 400.000 persone in tutta la Carelia) fu evacuata in territorio nazionale, rifiutando di restare sotto il regime sovietico.',
    postOwner: 'SOV',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_262_Petsamo_District',
    country: 'FIN',
    name: 'Petsamo (Petsamon lääni / Liinahamari — Lo Sbocco Artico)',
    nativeName: 'Petsamo',
    capitalOrCenter: 'Petsamo / Liinahamari / Parkkina',
    historicalRegion: 'Jäämeri / Petsamon lääni',
    keys: ['fin_hist_262_petsamo_district', 'petsamo', 'liinahamari', 'kolosjoki', 'pechenga', 'jaameri'],
    preAdminTitle: 'Suomen tasavalta — Petsamon lääni (Tarton rauha 1920 / Jäämeren satama)',
    preNote: 'Unico sbocco artico della Finlandia sul Mare di Barents, ottenuto col Trattato di Tartu del 1920. Il porto di Liinahamari era perennemente libero dai ghiacci e collegato alle ricchissime miniere di nichel di Kolosjoki, gestite dalla consociata canadese-britannica Mond Nickel / Inco.',
    postName: 'Petsamo (Liinahamari & Kolosjoki — Rybačij Ov. Ceduta)',
    postAdminTitle: 'Suomen tasavalta — Petsamon lääni (Post–Mosca 1940)',
    postNote: 'Trattato di Mosca (12 marzo 1940): la Finlandia conserva Liinahamari e il bacino di nichel di Kolosjoki, cedendo all\'URSS la metà occidentale della penisola dei Pescatori (Kalastajasaarento / Rybačij).',
    phase3Step: 9,
    phase3Name: 'Petsamo (Liinahamari — Zona Operativa Silberfuchs)',
    phase3AdminTitle: 'Suomen tasavalta — Petsamon lääni (Jatkosota / 20. Gebirgs-Armee)',
    phase3Note: 'Jatkosota (1941–1944): corridoio strategico del nichel di Kolosjoki presidiato dall\'Armata di Lapponia tedesca (Gebirgskorps Norwegen di Eduard Dietl / Lothar Rendulic) verso la linea della Zapadnaja Lica.',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_262_KALASTAJASAARENTO',
    country: 'FIN',
    name: 'Kalastajasaarento Ovest (Vaitolahti / Pummanki — Rybačij Occidentale)',
    nativeName: 'Kalastajasaarento / Länsi-Rybačij',
    capitalOrCenter: 'Vaitolahti / Pummanki',
    historicalRegion: 'Jäämeri / Petsamon lääni',
    keys: ['fin_hist_262_kalastajasaarento', 'kalastajasaarento', 'vaitolahti', 'pummanki', 'kervanto', 'fin_rybachy'],
    preAdminTitle: 'Suomen tasavalta — Petsamon lääni (Tarton rauha 1920)',
    preNote: 'Metà occidentale della Penisola dei Pescatori (Kalastajasaarento / Rybačij) e penisola di Srednyj fino al confine geodetico del Trattato di Tartu (1920), con i villaggi pescherecci di Vaitolahti, Kervanto e Pummanki.',
    transitionStep: 99,
  },
  {
    nuts: 'FIN_HIST_HANKO',
    country: 'FIN',
    name: 'Penisola di Hanko (Hangö udd — Costa Occidentale dell\'Uusimaa)',
    nativeName: 'Hanko / Hangö',
    capitalOrCenter: 'Hanko',
    historicalRegion: 'Uusimaa / Nyland',
    keys: ['fin_hist_hanko', 'hanko', 'hango', 'hango_udd', 'fin_hanko'],
    preAdminTitle: 'Suomen tasavalta — Uudenmaan lääni (Hanko)',
    preNote: 'Città portuale e fortezza costiera di Russarö all\'imbocco del Golfo di Finlandia; ceduta in affitto trentennale all\'URSS nel marzo 1940 e recuperata dalla Finlandia con l\'evacuazione sovietica del 2 dicembre 1941.',
    transitionStep: 99,
  },
  {
    nuts: 'FIN_HIST_SUURSAARI',
    country: 'FIN',
    name: 'Suursaari (Hogland), Tytärsaari, Lavansaari & Seiskari (Isole Esterne)',
    nativeName: 'Suursaari / Tytärsaari / Lavansaari',
    capitalOrCenter: 'Suurkylä (Suursaari)',
    historicalRegion: 'Suomenlahden ulkosaaret / Viipurin lääni',
    keys: ['fin_hist_suursaari', 'suursaari', 'hogland', 'tytarsaari', 'lavansaari', 'seiskari', 'fin_suursaari'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (Suomenlahden ulkosaaret)',
    preNote: 'Arcipelago delle isole esterne del Golfo di Finlandia (Suursaari/Hogland, Tytärsaari, Lavansaari, Seiskari e Peninsaari), smilitarizzate dal Trattato di Tartu (1920) sotto sovranità finlandese.',
    transitionStep: 99,
  },
  {
    nuts: 'FIN_HIST_PORKKALA',
    country: 'FIN',
    name: 'Penisola di Porkkala (Porkkalanniemi — Degerby & Kirkkonummi)',
    nativeName: 'Porkkala / Porkala',
    capitalOrCenter: 'Kirkkonummi / Degerby',
    historicalRegion: 'Uusimaa / Nyland',
    keys: ['fin_hist_porkkala', 'porkkala', 'porkkalanniemi', 'degerby', 'fin_porkkala'],
    preAdminTitle: 'Suomen tasavalta — Uudenmaan lääni (Porkkala)',
    preNote: 'Promontorio agricolo e costiero a 30 km a sud-ovest di Helsinki, parte integrante della provincia finlandese di Uusimaa fino all\'Armistizio di Mosca del settembre 1944.',
    transitionStep: 99,
  },
  {
    nuts: 'FIN_HIST_270_Pitk_ranta_District',
    country: 'FIN',
    name: 'Laatokan Karjala — Pitkäranta e Salmi (Carelia Ladogana Orientale)',
    nativeName: 'Pitkäranta / Salmi',
    capitalOrCenter: 'Pitkäranta',
    historicalRegion: 'Laatokan Karjala / Kollaa',
    keys: ['fin_hist_270_pitk_ranta_district', 'pitkaranta', 'salmi', 'kollaa', 'kollaa_kestaa', 'impilahti'],
    preAdminTitle: 'Suomen tasavalta — Laatokan Karjala (Kollaan rintama)',
    preNote: 'Sponda nord-orientale del Lago Ladoga, retrovia e teatro della leggendaria Battaglia del fiume Kollaa dove il tenente Aarne Juutilainen ("Il Terrore del Marocco") e il celebre cecchino Simo Häyhä ("La Morte Bianca", 505 centri confermati) respinsero ripetutamente le divisioni nemiche coniando il motto nazionale "Kollaa regge!" (Kollaa kestää!).',
    postName: 'Pitkäranta (Karelo-Finskaya SSR — URSS)',
    postAdminTitle: 'Karelo-Finskaya SSR — Distretto di Pitkäranta',
    postNote: 'Ceduta all\'URSS nel marzo 1940 in applicazione del Trattato di Mosca.',
    postOwner: 'SOV',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_274_K_kisalmi_District',
    country: 'FIN',
    name: 'Viipurin lääni — Käkisalmi (Kexholm / Istmo Careliano Orientale)',
    nativeName: 'Käkisalmi / Kexholm',
    capitalOrCenter: 'Käkisalmi',
    historicalRegion: 'Karjalankannas / Vuoksi & Taipale',
    keys: ['fin_hist_274_k_kisalmi_district', 'kakisalmi', 'kexholm', 'taipale', 'suvanto', 'priozersk'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (Taipaleen puolustuslohko)',
    preNote: 'Città e fortezza storica sulla sponda occidentale del Lago Ladoga alla foce del fiume Vuoksi. Settore orientale della Linea Mannerheim a Taipale e Suvanto, teatro di durissimi combattimenti d\'arresto dell\'Armata Rossa.',
    postName: 'Priozersk / Käkisalmi (Karelo-Finskaya SSR)',
    postAdminTitle: 'Karelo-Finskaya SSR — Distretto di Priozersk',
    postNote: 'Ceduta all\'Unione Sovietica nel marzo 1940; ribattezzata in epoca russa Priozersk.',
    postOwner: 'SOV',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_282_Koutero_District',
    country: 'FIN',
    name: 'Salla–Kuusamo Orientale (Alakurtti, Kuolajärvi & Paanajärvi)',
    nativeName: 'Itä-Salla, Alakurtti ja Paanajärvi',
    capitalOrCenter: 'Märkäjärvi / Alakurtti / Paanajärvi',
    historicalRegion: 'Salla-Kuusamo / Lappi & Koillismaa',
    keys: ['fin_hist_282_koutero_district', 'salla', 'alakurtti', 'kuolajarvi', 'markajarvi', 'paanajarvi', 'kuusamo_east', 'koutero'],
    preAdminTitle: 'Suomen tasavalta — Lapin ja Oulun lääni (Salla-Kuusamo)',
    preNote: 'Saliente montuoso e forestale comprendente Salla orientale (Kuolajärvi, Alakurtti, Vuorijärvi) e l\'estremità orientale di Kuusamo fino al lago Paanajärvi. Teatro di aspri combattimenti invernali (Svenska Frivilligkåren, febbraio 1940) contro l\'offensiva sovietica verso Kemijärvi.',
    postName: 'Alakurtti e Paanajärvi (Ceduta all\'URSS — RSS Carelo-Finlandese)',
    postAdminTitle: 'Karelo-Finskaya SSR / Murmanskaya oblast (dal 1953)',
    postNote: 'Territorio ceduto all\'URSS col Trattato di Mosca (marzo 1940) e riconfermato nel 1944; incorporato nella RSS Carelo-Finlandese (settore Alakurtti trasferito poi all\'Oblast\' di Murmansk nel 1953).',
    postOwner: 'SOV',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_283_Lahdenpohja_District',
    country: 'FIN',
    name: 'Laatokan Karjala — Lahdenpohja e Jaakkima (Carelia Ladogana Occidentale)',
    nativeName: 'Lahdenpohja / Jaakkima',
    capitalOrCenter: 'Lahdenpohja',
    historicalRegion: 'Laatokan Karjala',
    keys: ['fin_hist_283_lahdenpohja_district', 'lahdenpohja', 'jaakkima', 'lumivaara', 'kurkijoki'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (Laatokan länsiranta)',
    preNote: 'Porto e baia interna riparata sul Lago Ladoga, polo di segherie e lavorazione del compensato, sede della scuola d\'artiglieria costiera di Jaakkima.',
    postName: 'Lahdenpohja (Karelo-Finskaya SSR)',
    postAdminTitle: 'Karelo-Finskaya SSR — Distretto di Lahdenpohja',
    postNote: 'Ceduta all\'URSS nel marzo 1940 col Trattato di Mosca.',
    postOwner: 'SOV',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_289_Sortavala_District',
    country: 'FIN',
    name: 'Laatokan Karjala — Sortavala e Valamo (Carelia Ladogana Centrale)',
    nativeName: 'Sortavala / Valamo',
    capitalOrCenter: 'Sortavala',
    historicalRegion: 'Laatokan Karjala',
    keys: ['fin_hist_289_sortavala_district', 'sortavala', 'valamo', 'valaam', 'ruskeala', 'helyla', 'kirjavalahti'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (Laatokan Karjalan pääkaupunki)',
    preNote: 'Capitale culturale ed educativa della Carelia Ladogana sul fiordo di Kirjavalahti; rinomato seminario magistrale e polo delle cave di marmo di Ruskeala. Nel lago prospiciente si trova l\'arcipelago e lo storico monastero fortificato di Valamo (Valamon luostari), dotato di batterie costiere.',
    postName: 'Sortavala e Valamo (Karelo-Finskaya SSR)',
    postAdminTitle: 'Karelo-Finskaya SSR — Distretto di Sortavala',
    postNote: 'Ceduta all\'URSS col Trattato di Mosca del 12 marzo 1940; i monaci di Valamo evacuarono le preziose reliquie e campane fondando il monastero di Uusi Valamo a Heinävesi in Finlandia.',
    postOwner: 'SOV',
    transitionStep: 6,
  },
  {
    nuts: 'FIN_HIST_290_Suoj_rvi_District',
    country: 'FIN',
    name: 'Raja-Karjala — Suojärvi e Korpiselkä (Carelia di Frontiera)',
    nativeName: 'Suojärvi / Korpiselkä',
    capitalOrCenter: 'Suojärvi',
    historicalRegion: 'Raja-Karjala',
    keys: ['fin_hist_290_suoj_rvi_district', 'suojarvi', 'korpiselka', 'tolvajarvi', 'raja_karjala', 'suojarven_rata'],
    preAdminTitle: 'Suomen tasavalta — Viipurin lääni (Tolvajärven taistelualue)',
    preNote: 'Carelia di Frontiera (Raja-Karjala) dai laghi e foreste di Suojärvi e Korpiselkä (confine storico di Tartu 1920 con la sola Porosozero/Porajärvi rimasta sovietica). A Tolvajärvi (dicembre 1939) il col. Paavo Talvela ottenne la prima grande controffensiva vittoriosa della Guerra d\'Inverno.',
    postName: 'Suojärvi (RSS Carelo-Finlandese — Karelo-Finskaya SSR)',
    postAdminTitle: 'Karelo-Finskaya SSR — Distretto di Suojärvi',
    postNote: 'Ceduta all\'URSS nel marzo 1940 col Trattato di Mosca e riconfermata nel settembre 1944.',
    postOwner: 'SOV',
    transitionStep: 6,
  },
];

/**
 * Risolutore toponomastico dinamico per tutti i distretti e province della Scandinavia.
 */
export function resolveScandinavianToponym(
  id: string,
  rawName: string,
  normKey: string,
  owner: string,
  yearStep: number = 0
): { name: string; adminTitle?: string; note?: string } | null {
  const normId = String(id || '').trim().toUpperCase();
  const rawLower = String(rawName || '').toLowerCase();
  const nKey = normKey || rawLower.replace(/[^a-z0-9]/g, '_');

  // Ricerca prioritaria per codice NUTS / ID esatto (case-insensitive per includere FIN_HIST_*)
  let def = SCANDINAVIAN_DISTRICTS_CATALOG.find(d => d.nuts.toUpperCase() === normId);

  // Ricerca secondaria per chiavi toponomastiche con isolamento per paese e confini di parola (evita es. 'hamar' dentro 'liinahamari')
  if (!def) {
    const inferredCountry =
      normId.startsWith('FI') || owner === 'FIN'
        ? 'FIN'
        : normId.startsWith('NO') || owner === 'NOR'
        ? 'NOR'
        : normId.startsWith('SE') || owner === 'SWE'
        ? 'SWE'
        : normId.startsWith('DK') || owner === 'DEN'
        ? 'DEN'
        : normId.startsWith('IS') || owner === 'ICE'
        ? 'ICE'
        : null;
    const escapeRx = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    def = SCANDINAVIAN_DISTRICTS_CATALOG.find(d => {
      if (inferredCountry && d.country !== inferredCountry) return false;
      return d.keys.some(k => {
        if (nKey === k || rawLower === k) return true;
        if (k.length < 4) return false;
        const rx = new RegExp(`(?:^|[^a-z0-9äöåæøé])${escapeRx(k)}(?:$|[^a-z0-9äöåæøé])`, 'i');
        return rx.test(rawLower) || rx.test(nKey);
      });
    });
  }

  if (!def) return null;

  // Se il territorio è passato sotto controllo sovietico (SOV), lascia che prevalgano le descrizioni cronologiche di georesolver.ts (1940-1954)
  if (owner === 'SOV' && def.country === 'FIN') {
    return null;
  }

  // Post-WWII (Step >= 18): elimina ogni residuo di occupazione nazista/Wehrmacht in Danimarca e Norvegia
  if (yearStep >= 18 && (def.country === 'DEN' || def.country === 'NOR')) {
    const city = def.nativeName || def.capitalOrCenter || def.name.split(' (')[0];
    return def.country === 'DEN'
      ? {
          name: `${city} (Danimarca Liberata — Kongeriget Danmark)`,
          adminTitle: yearStep >= 19
            ? 'Kongeriget Danmark (Kong Frederik IX — København)'
            : 'Kongeriget Danmark (Kong Christian X — København)',
          note: yearStep >= 19
            ? 'Settembre 1947: territorio del Regno di Danimarca pienamente sovrano nel dopoguerra (ricostruzione e Piano Marshall).'
            : 'Settembre 1945: Danimarca liberata dopo la capitolazione tedesca del 5 maggio 1945.',
        }
      : {
          name: `${city} (Norvegia Liberata — Kongeriket Norge)`,
          adminTitle: 'Kongeriket Norge (Kong Haakon VII — Oslo)',
          note: yearStep >= 19
            ? 'Settembre 1947: territorio del Regno di Norvegia sovrano nella ricostruzione postbellica (Governo Gerhardsen).'
            : 'Settembre 1945: Norvegia liberata dopo la resa tedesca dell\'8 maggio 1945 e il ritorno di Re Haakon VII.',
        };
  }

  // Evoluzione post-1943 dell'Islanda (Referendum maggio 1944, Repubblica 17 giugno 1944, Dopoguerra 1945 e Accordo di Keflavík 1946–47)
  if (def.nuts === 'IS001' && yearStep >= 14) {
    if (yearStep >= 19) {
      return {
        name: 'Höfuðborgarsvæði (Reykjavík — Repubblica d\'Islanda Sovrana / Membro ONU)',
        adminTitle: 'Lýðveldið Ísland — Presidente Sveinn Björnsson · PM Stefán Jóhann Stefánsson (1947)',
        note: 'Settembre 1947: capitale della Repubblica d\'Islanda, membro dell\'ONU dal novembre 1946; ritiro delle forze armate statunitensi completato nell\'aprile 1947 dopo l\'Accordo di Keflavík (7 ottobre 1946) e negoziati sul Piano Marshall.',
      };
    }
    if (yearStep === 18) {
      return {
        name: 'Höfuðborgarsvæði (Reykjavík — Repubblica d\'Islanda / Fine Ostilità & Nýsköpun)',
        adminTitle: 'Lýðveldið Ísland — Presidente Sveinn Björnsson · PM Ólafur Thors (Nýsköpunarstjórn)',
        note: 'Settembre 1945: a guerra finita decade la clausola bellica del 1941; il governo islandese avvia la smilitarizzazione e respinge la richiesta statunitense di basi permanenti novantanovennali.',
      };
    }
    if (yearStep >= 15) {
      return {
        name: 'Höfuðborgarsvæði (Reykjavík — Repubblica d\'Islanda / Lýðveldið Ísland)',
        adminTitle: 'Lýðveldið Ísland — 1° Presidente Sveinn Björnsson · PM Ólafur Thors',
        note: 'Proclamata il 17 giugno 1944 a Þingvellir la Repubblica d\'Islanda (Lýðveldið Ísland) con Sveinn Björnsson 1° Presidente: stato sovrano neutrale che mantiene fino alla vittoria in Europa l\'accordo difensivo provvisorio con gli Stati Uniti.',
      };
    }
    return {
      name: 'Höfuðborgarsvæði (Reykjavík — Vigilia della Repubblica & Difesa USA / Overlord)',
      adminTitle: 'Iceland Base Command (USA) & Reggenza Sveinn Björnsson — Transizione Costituzionale',
      note: '6 giugno 1944: dopo il plebiscito del 20–23 maggio (97,3% per la Repubblica) l\'Alþingi prepara la proclamazione del 17 giugno a Þingvellir mentre la guarnigione USA sostiene Overlord nel Nord Atlantico.',
    };
  }
  if (def.nuts === 'IS002' && yearStep >= 14) {
    if (yearStep >= 19) {
      return {
        name: 'Landsbyggð (Lýðveldið Ísland — Aeroporto Civile di Keflavík & Ricostruzione Peschereccia)',
        adminTitle: 'Lýðveldið Ísland — Sovranità Civile su Keflavík & Hvalfjörður Smilitarizzato (Accordo 1946–47)',
        note: 'Settembre 1947: in base all\'Accordo di Keflavík (7 ottobre 1946), il personale militare USA si è ritirato entro aprile 1947; Keflavík passa alla sovranità civile islandese (assistenza tecnica civile AOA) e Hvalfjörður è smilitarizzato.',
      };
    }
    if (yearStep === 18) {
      return {
        name: 'Landsbyggð (Lýðveldið Ísland — Smobilitazione di Hvalfjörður & Negoziato su Keflavík)',
        adminTitle: 'Lýðveldið Ísland — Distretti Rurali & Smilitarizzazione di Hvalfjörður (Settembre 1945)',
        note: 'Settembre 1945: la base navale di Hvalfjörður (NOB Cacapon) è smobilitata dopo la vittoria alleata; i porti pescherecci si modernizzano mentre l\'Alþingi respinge concessioni militari a lungo termine su Meeks Field.',
      };
    }
    if (yearStep >= 15) {
      return {
        name: 'Landsbyggð (Lýðveldið Ísland — Base Aeronavale Provvisoria USA a Keflavík / Hvalfjörður)',
        adminTitle: 'Lýðveldið Ísland — Sovranità Repubblicana · Concessione Bellica Provvisoria USA',
        note: 'Dopo la nascita della Repubblica (17 giugno 1944), Hvalfjörður e Keflavík rientrano nella piena sovranità islandese pur ospitando i reparti USA fino al termine della guerra in Europa.',
      };
    }
    return {
      name: 'Landsbyggð (Meeks Field Keflavík & Hvalfjörður — Supporto a Overlord / Pre-Repubblica)',
      adminTitle: 'United States Iceland Base Command — Keflavík / Hvalfjörður (Reggenza Sveinn Björnsson)',
      note: 'Giugno 1944: i bombardieri e i ricognitori di Meeks Field (Keflavík) e la Task Force 24 a Hvalfjörður proteggono il Nord Atlantico per Overlord all\'indomani del plebiscito repubblicano del 20–23 maggio.',
    };
  }

  // Gestione dinamica temporale phase 3 (step >= 9: dic 1941 - lug 1943+ USA in Islanda)
  if (def.phase3Step !== undefined && yearStep >= def.phase3Step && def.phase3Name) {
    return {
      name: def.phase3Name,
      adminTitle: def.phase3AdminTitle || def.postAdminTitle || def.preAdminTitle,
      note: def.phase3Note || def.postNote || def.preNote,
    };
  }

  // Gestione dinamica temporale post-transizione (step >= 6: giu 1940 post-Weserübung / Mosca)
  const isPost = def.transitionStep !== undefined && yearStep >= def.transitionStep;

  if (isPost && def.postName) {
    return {
      name: def.postName,
      adminTitle: def.postAdminTitle || def.preAdminTitle,
      note: def.postNote || def.preNote,
    };
  }

  return {
    name: def.name,
    adminTitle: def.preAdminTitle,
    note: def.preNote,
  };
}

/**
 * Popola il dizionario storico con tutti i toponimi scandinavi.
 */
export function populateScandinavianToponyms(dict: Record<string, Record<string, ToponymMatch>>): void {
  for (const item of SCANDINAVIAN_DISTRICTS_CATALOG) {
    const owner = item.country;
    if (!dict[owner]) dict[owner] = {};

    const match: ToponymMatch = {
      historicalName: item.name,
      adminTitle: item.preAdminTitle,
      historicalNote: item.preNote,
    };

    for (const key of item.keys) {
      dict[owner][key] = match;
    }

    // Aggiungi anche nel dizionario tedesco per territori occupati post-aprile/giugno 1940
    if (item.postName && item.postOwner === 'GER') {
      if (!dict['GER']) dict['GER'] = {};
      dict['GER'][item.keys[0]] = {
        historicalName: item.postName,
        adminTitle: item.postAdminTitle,
        historicalNote: item.postNote,
      };
    }
  }
}
