import { FactionType, ResolvedTerritory } from '../types';

export interface CubaProvinceInfo {
  id: string;
  name: string;
  modernName: string;
  historicalProvince: string;
  capital: string;
  historicalName: string;
  wwiiRole: string;
  postWarNote: string;
  step56Note: string;
  step57Note: string;
  step58Note: string;
}

export const CUBA_PROVINCES_META: Record<string, CubaProvinceInfo> = {
  CU01: {
    id: 'CU01',
    name: 'Pinar del Río',
    modernName: 'Pinar del Río',
    historicalProvince: 'Provincia de Pinar del Río',
    capital: 'Pinar del Río',
    historicalName: 'Provincia de Pinar del Río (Vuelta Abajo)',
    wwiiRole:
      'Regione occidentale di Vuelta Abajo (tabacco pregiato, rame di Matahambre). Dal 1942 ospita l\'aeroporto strategico USA di San Julián (Guane) impiegato dalla US Navy / USAAF per pattugliare lo Stretto dello Yucatán contro gli U-Boot tedeschi.',
    postWarNote:
      'Provincia di Pinar del Río sotto i governi Auténticos (Grau San Martín e Prío Socarrás) e quindi sotto controllo militare di Batista dal golpe del 10 marzo 1952.',
    step56Note:
      'Dicembre 1956: sotto controllo del governo Batista all\'Avana, con cellule clandestine civiche del Movimento 26 Luglio attive tra Pinar del Río e Artemisa.',
    step57Note:
      'Dicembre 1957: mentre nell\'Oriente divampa la Sierra Maestra, nella provincia occidentale di Pinar del Río il regime di Batista mantiene il pieno presidio militare della base di San Julián e delle arterie verso la capitale.',
    step58Note:
      '31 Dicembre 1958: insieme a L\'Avana e Matanzas resta sotto controllo formale del governo Batista a poche ore dalla fuga del 1° gennaio 1959, pur con colonne partigiane di Dermidio Escalona attive nella Sierra de los Órganos.',
  },
  CU15: {
    id: 'CU15',
    name: 'Artemisa',
    modernName: 'Artemisa',
    historicalProvince: 'Provincia de Pinar del Río / La Habana (Settore Artemisa–Mariel)',
    capital: 'Artemisa',
    historicalName: 'Settore di Artemisa, Mariel e San Antonio de los Baños',
    wwiiRole:
      'Fascia strategica occidentale tra Pinar del Río e L\'Avana: dal 1942 ospita il grande aeroporto militare USA di San Antonio de los Baños (Batista Field) e il porto di Mariel per il pattugliamento aeronavale dei Caraibi settentrionali.',
    postWarNote:
      'Polo agricolo zuccheriero e base aerea militare di San Antonio de los Baños; forte tradizione di lotta politica da cui proviene larga parte del nucleo originario dei combattenti della Moncada (1953).',
    step56Note:
      'Dicembre 1956: Artemisa (terra d\'origine di molti caduti della Moncada del 1953) è sotto stretta vigilanza militare batistiana a ridosso dell\'Avana e della base aerea di San Antonio de los Baños.',
    step57Note:
      'Dicembre 1957: presidi militari rafforzati lungo l\'asse Mariel–Artemisa–San Antonio de los Baños a protezione della capitale dopo l\'assalto al Palazzo Presidenziale (marzo 1957).',
    step58Note:
      '31 Dicembre 1958: ultimo scudo occidentale dell\'esercito governativo attorno alla base aerea di San Antonio de los Baños e al porto del Mariel prima del collasso di Batista all\'alba del 1° gennaio 1959.',
  },
  CU03: {
    id: 'CU03',
    name: 'La Habana',
    modernName: 'La Habana',
    historicalProvince: 'Provincia de La Habana (Capital Nacional)',
    capital: 'La Habana',
    historicalName: 'La Habana (Capitale della República de Cuba & Camp Columbia)',
    wwiiRole:
      'Sede del Governo e della Presidenza della Repubblica, del quartier generale militare di Camp Columbia (Marianao) e del principale porto mercantile dei Caraibi; nel luglio 1940 ospita la Conferenza Panamericana dell\'Avana e dal dicembre 1941 il Comando Navale alleato nei Caraibi.',
    postWarNote:
      'Cuore politico dei governi Auténticos (1944–1952) e teatro del colpo di Stato militare del 10 marzo 1952 guidato da Fulgencio Batista a Camp Columbia.',
    step56Note:
      'Dicembre 1956: centro del potere della dittatura Batista all\'Avana; dopo lo sbarco del Granma in Oriente, scioperi e azioni clandestine del Directorio Revolucionario e dell\'M-26-7 scuotono la capitale.',
    step57Note:
      'Dicembre 1957: dopo il fallito assalto al Palazzo Presidenziale (13 marzo 1957, caduta di José Antonio Echeverría a Radio Reloj), Batista mantiene una rigida presa poliziesca sull\'Avana.',
    step58Note:
      '31 Dicembre 1958: capitale e sede del comando di Batista (Palacio Presidencial e Camp Columbia) nelle ultime ore prima della fuga notturna verso Santo Domingo del 1° gennaio 1959.',
  },
  CU16: {
    id: 'CU16',
    name: 'Mayabeque',
    modernName: 'Mayabeque',
    historicalProvince: 'Provincia de La Habana (Havana Orientale / Güines)',
    capital: 'San José de las Lajas / Güines',
    historicalName: 'Settore Rurale Orientale de La Habana (Güines & Jaruco)',
    wwiiRole:
      'Cintura agricola e zuccheriera orientale della Provincia dell\'Avana (centrali zuccherifici di Hershey/Camilo Cienfuegos, Güines e Madruga), cruciale per i rifornimenti e la Carretera Central verso Matanzas.',
    postWarNote:
      'Distretto agricolo-industriale integrato nella Provincia de La Habana tra riformismo sindacale zuccheriero e regime autoritario di Batista dopo il marzo 1952.',
    step56Note:
      'Dicembre 1956: controllo militare governativo lungo la Carretera Central e gli zuccherifici dell\'Havana orientale.',
    step57Note:
      'Dicembre 1957: agitazioni operaie e sabotaggi clandestini negli zuccherifici della fascia di Güines–Madruga sotto sorveglianza dell\'esercito di Batista.',
    step58Note:
      '31 Dicembre 1958: sotto controllo formale del presidio dell\'Avana lungo l\'arteria ferroviaria verso Matanzas alla vigilia immediata del 1° gennaio 1959.',
  },
  CU99: {
    id: 'CU99',
    name: 'Isla de Pinos (Isla de la Juventud)',
    modernName: 'Isla de la Juventud',
    historicalProvince: 'Provincia de La Habana (Municipio Especial de Isla de Pinos)',
    capital: 'Nueva Gerona',
    historicalName: 'Isla de Pinos (Nueva Gerona & Presidio Modelo)',
    wwiiRole:
      'Isola caraibica a sud di L\'Avana (sovranità cubana confermata dal Trattato Hay-Quesada del 1925), sede del grande penitenziario panoptico del Presidio Modelo e avamposto di vigilanza aeronavale sul Golfo del Messico.',
    postWarNote:
      'Dal ottobre 1953 al maggio 1955 il Presidio Modelo di Nueva Gerona ospita Fidel Castro e i superstiti dell\'assalto alla Moncada prima dell\'amnistia del maggio 1955.',
    step56Note:
      'Dicembre 1956: presidio insulare governativo di Nueva Gerona dopo la liberazione e l\'esilio messicano dei prigionieri della Moncada nel 1955.',
    step57Note:
      'Dicembre 1957: isola sotto fermo controllo navale e carcerario del regime di Batista (centinaia di oppositori politici detenuti al Presidio Modelo).',
    step58Note:
      '31 Dicembre 1958: guarnigione isolata di Nueva Gerona ancora in mano alle forze di Batista fino alla caduta del regime il 1° gennaio 1959.',
  },
  CU04: {
    id: 'CU04',
    name: 'Matanzas',
    modernName: 'Matanzas',
    historicalProvince: 'Provincia de Matanzas',
    capital: 'Matanzas',
    historicalName: 'Provincia de Matanzas (Bahía de Matanzas & Cárdenas)',
    wwiiRole:
      'Grande provincia zuccheriera e porto atlantico esportatore (Matanzas e Cárdenas) lungo lo Stretto della Florida; sede di convogli di zucchero strategico e pattugliamenti marittimi alleati dal dicembre 1941.',
    postWarNote:
      'Culla industriale zuccheriera e tessile con forti mobilitazioni studentesche e operaie tra la Costituzione del 1940 e la resistenza al golpe di Batista del 1952.',
    step56Note:
      'Dicembre 1956: sotto controllo del governo Batista; il 29 aprile 1956 il fallito assalto alla caserma Goicuría a Matanzas segna l\'inizio dell\'opposizione armata urbana.',
    step57Note:
      'Dicembre 1957: retrovia lealista di Batista lungo i centrali zuccherieri di Cárdenas e Colón e l\'accesso alla Ciénaga de Zapata.',
    step58Note:
      '31 Dicembre 1958: ultimo retroterra strategico occidentale di Batista tra L\'Avana e Las Villas, con le forze ribelli ormai affacciate al confine di Santa Clara.',
  },
  CU06: {
    id: 'CU06',
    name: 'Cienfuegos',
    modernName: 'Cienfuegos',
    historicalProvince: 'Provincia de Santa Clara / Las Villas (Settore Cienfuegos)',
    capital: 'Cienfuegos',
    historicalName: 'Provincia de Las Villas — Settore Navale di Cienfuegos',
    wwiiRole:
      'Porto naturale profondo sulla costa meridionale caraibica (Bahía de Jagua), scalo di esportazione saccarifera e base meridionale della Marina de Guerra Constitucional cubana nella lotta antisommergibile.',
    postWarNote:
      'Cuore portuale e navale meridionale della provincia storica di Las Villas (ribattezzata da Santa Clara con la Costituzione del 1940).',
    step56Note:
      'Dicembre 1956: sotto presidio navale di Cayo Loco (Marina cubana) leale al governo di Batista all\'Avana.',
    step57Note:
      'Dicembre 1957: teatro della celebre insurrezione del 5 settembre 1957 alla base navale di Cayo Loco, guidata da ufficiali navali e militanti dell\'M-26-7 e schiacciata dall\'aviazione e dai blindati di Batista.',
    step58Note:
      '31 Dicembre 1958: settore sud-occidentale di Las Villas sotto assedio ribelle durante la caduta di Santa Clara e l\'avanzata del Directorio 13 de Marzo / M-26-7 dall\'Escambray.',
  },
  CU05: {
    id: 'CU05',
    name: 'Villa Clara (Santa Clara)',
    modernName: 'Villa Clara',
    historicalProvince: 'Provincia de Santa Clara / Las Villas (Capoluogo Santa Clara)',
    capital: 'Santa Clara',
    historicalName: 'Provincia de Las Villas — Santa Clara (Cuore Centrale)',
    wwiiRole:
      'Capoluogo storico di Santa Clara / Las Villas (nome sancito dalla Costituzione del 1940), nodo ferroviario e stradale centrale lungo la Carretera Central tra Occidente e Oriente dell\'isola.',
    postWarNote:
      'Cuore geografico ed economico di Cuba centrale, punto di saldatura ferroviaria (Ferrocarriles Consolidados) e polo universitario (UCLV) avverso al regime del 10 marzo 1952.',
    step56Note:
      'Dicembre 1956: nodo ferroviario centrale controllato dall\'esercito di Batista a presidio dei collegamenti verso l\'Oriente insorto.',
    step57Note:
      'Dicembre 1957: primi nuclei guerriglieri sui monti dell\'Escambray mentre Santa Clara resta caposaldo militare governativo di Las Villas.',
    step58Note:
      '31 Dicembre 1958 (Battaglia di Santa Clara — 75% Las Villas ribelle): tra il 29 e il 31 dicembre 1958 la Colonna 8 "Ciro Redondo" di Ernesto "Che" Guevara deraglia e cattura il treno blindato governativo a Santa Clara, spezzando in due l\'isola alla vigilia della caduta di Batista.',
  },
  CU07: {
    id: 'CU07',
    name: 'Sancti Spíritus',
    modernName: 'Sancti Spíritus',
    historicalProvince: 'Provincia de Santa Clara / Las Villas (Yaguajay & Escambray)',
    capital: 'Sancti Spíritus',
    historicalName: 'Provincia de Las Villas — Settore di Sancti Spíritus, Yaguajay & Trinidad',
    wwiiRole:
      'Fascia orientale della provincia storica di Santa Clara / Las Villas (Sancti Spíritus, Trinidad, Yaguajay), fondamentale per l\'allevamento, il tabacco e le comunicazioni verso la pianura di Camagüey.',
    postWarNote:
      'Tra la valle di Trinidad-Escambray e la costa nord di Yaguajay, area nevralgica per l\'insediamento guerrigliero anti-batistiano dal 1957–1958.',
    step56Note:
      'Dicembre 1956: settore orientale di Las Villas sotto amministrazione provinciale lealista e presidio lungo la Carretera Central.',
    step57Note:
      'Dicembre 1957: formazione dei primi focolai armati sui monti dell\'Escambray (Directorio Revolucionario e Segundo Frente del Escambray) attorno a Trinidad e Fomento.',
    step58Note:
      '31 Dicembre 1958 (Battaglia di Yaguajay): il 30 dicembre 1958 la Colonna 2 "Antonio Maceo" comandata da Camilo Cienfuegos espugna la caserma di Yaguajay dopo undici giorni d\'assedio, aprendo insieme al Fronte dell\'Escambray la spallata finale in Las Villas.',
  },
  CU08: {
    id: 'CU08',
    name: 'Ciego de Ávila',
    modernName: 'Ciego de Ávila',
    historicalProvince: 'Provincia de Camagüey (Trocha de Júcaro a Morón)',
    capital: 'Ciego de Ávila',
    historicalName: 'Provincia de Camagüey — Settore Occidentale di Ciego de Ávila',
    wwiiRole:
      'Pianura saccarifera lungo l\'antica Trocha militare tra Júcaro e Morón (parte occidentale della provincia di Camagüey); centrale logistica di transito ferroviario e rifornimento alimentare.',
    postWarNote:
      'Distretto ad altissima produzione saccarifera della Provincia di Camagüey, percorso dalla Carretera Central verso Las Villas.',
    step56Note:
      'Dicembre 1956: sotto controllo del governo Batista lungo l\'asse della Carretera Central.',
    step57Note:
      'Dicembre 1957: controllo militare governativo sugli zuccherifici e nodi ferroviari di Ciego de Ávila–Morón.',
    step58Note:
      '31 Dicembre 1958: corridoio conteso fra la colonna ribelle di Che Guevara avanzata attraverso i pantani meridionali verso Las Villas e le guarnigioni di Camagüey in ripiegamento.',
  },
  CU09: {
    id: 'CU09',
    name: 'Camagüey',
    modernName: 'Camagüey',
    historicalProvince: 'Provincia de Camagüey (Capoluogo Camagüey)',
    capital: 'Camagüey',
    historicalName: 'Provincia de Camagüey (Pianura Centrale & Base Aerea USA)',
    wwiiRole:
      'Vasta provincia zootecnica e zuccheriera centro-orientale; dal 1942 ospita una rilevante base aerea dell\'USAAF (Ignacio Agramonte) e scalo vitale della Pan American Airways sulle rotte atlantiche.',
    postWarNote:
      'Perno ferroviario e zootecnico tra l\'Avana e l\'Oriente, sotto comando militare di Batista dopo il golpe del marzo 1952.',
    step56Note:
      'Dicembre 1956: importante guarnigione dell\'Esercito di Cuba lungo la ferrovia centrale a sbarramento della provincia ribelle di Oriente.',
    step57Note:
      'Dicembre 1957: retrovia principale delle truppe batistiane inviate verso il fronte della Sierra Maestra e operazioni clandestine locali.',
    step58Note:
      '31 Dicembre 1958: presidiata dal reggimento di Camagüey ma ormai isolata ad ovest da Las Villas (Santa Clara/Yaguajay) e ad est dalle forze ribelli dell\'Oriente.',
  },
  CU10: {
    id: 'CU10',
    name: 'Las Tunas',
    modernName: 'Las Tunas',
    historicalProvince: 'Provincia de Oriente (Settore Occidentale — Victoria de las Tunas)',
    capital: 'Victoria de las Tunas',
    historicalName: 'Provincia de Oriente — Settore di Victoria de las Tunas',
    wwiiRole:
      'Porta occidentale storica della Provincia de Oriente (Victoria de las Tunas e Puerto Padre), cuore delle grandi centrali zuccheriere di Chaparra e Delicias sul corridoio verso Camagüey.',
    postWarNote:
      'Distretto occidentale dell\'Oriente cubano, snodo ferroviario di raccordo verso Holguín e Bayamo.',
    step56Note:
      'Dicembre 1956: sorvegliata dalle forze dell\'Esercito di Batista lungo la Carretera Central per bloccare l\'espansione dell\'M-26-7 dall\'Oriente.',
    step57Note:
      'Dicembre 1957: incursioni e sabotaggi del Movimento 26 Luglio nelle zone zuccheriere di Jobabo e Puerto Padre in appoggio alla Sierra Maestra.',
    step58Note:
      '31 Dicembre 1958: larga parte delle campagne e vie di comunicazione della fascia di Tunas è sotto controllo delle colonne ribelli dell\'Oriente (M-26-7).',
  },
  CU11: {
    id: 'CU11',
    name: 'Holguín',
    modernName: 'Holguín',
    historicalProvince: 'Provincia de Oriente (Settore Nord — Holguín, Banes & Nicaro)',
    capital: 'Holguín',
    historicalName: 'Provincia de Oriente — Settore Nord (Holguín, Nipe & Nicaro)',
    wwiiRole:
      'Settore settentrionale dell\'Oriente di enorme valore bellico alleato: la Baia di Nipe (Antilla/Preston) esporta zucchero e dal 1943 entra in produzione il gigantesco complesso statale USA di **Nicaro** (Mayarí) per l\'estrazione del **nichel** strategico bellico.',
    postWarNote:
      'Centro minerario strategico del nichel (Nicaro e Moa) e secondo polo urbano dell\'Oriente; teatro nel 1956 della sanguinosa repressione batistiana delle "Pascuas Sangrientas" contro i sindacalisti.',
    step56Note:
      'Dicembre 1956: nella regione nord-orientale dell\'Oriente (Holguín–Mayarí–Banes) la dittatura Batista scatena la feroce repressione delle "Pascuas Sangrientas" (23–26 dic 1956) contro i nuclei rivoluzionari e operai.',
    step57Note:
      'Dicembre 1957: fermento guerrigliero nella Sierra Cristal e nelle miniere della costa di Mayarí/Nipe; l\'impianto USA del nichel di Nicaro prosegue l\'estrazione.',
    step58Note:
      '31 Dicembre 1958: il **Segundo Frente Oriental "Frank País"** di Raúl Castro e la Colonna 14 controllano quasi per intero i rilievi della Sierra Cristal e l\'entroterra di Mayarí–Sagua de Tánamo (90% Oriente M-26-7), stringendo la città di Holguín.',
  },
  CU12: {
    id: 'CU12',
    name: 'Granma (Bayamo / Manzanillo)',
    modernName: 'Granma',
    historicalProvince: 'Provincia de Oriente (Sierra Maestra Occidentale — Bayamo & Manzanillo)',
    capital: 'Bayamo / Manzanillo',
    historicalName: 'Provincia de Oriente — Sierra Maestra & Valle del Cauto (Bayamo / Manzanillo)',
    wwiiRole:
      'Bacino del fiume Cauto e litorale del Golfo di Guacanayabo (Manzanillo, Niquero, Bayamo) nella Provincia de Oriente; zona risicola, zuccheriera e mineraria.',
    postWarNote:
      'Culla storica della Rivoluzione Cubana sulle vette della Sierra Maestra occidentale (Pico Turquino, La Plata) e pianura del Cauto.',
    step56Note:
      '2 – 31 Dicembre 1956 (**Sbarco del Granma**): il 2 dicembre 1956 gli 82 rivoluzionari dello yacht *Granma* guidati da Fidel Castro sbarcano a **Playa Las Coloradas** (Niquero); dopo lo scontro di Alegría de Pío (5 dic) i superstiti risalgono la **Sierra Maestra** avviando la lotta armata dell\'M-26-7.',
    step57Note:
      'Dicembre 1957: **Comandancia General della Sierra Maestra** a La Plata (Fidel Castro) e battaglie vittoriose nella valle di Bayamo–Estrada Palma; l\'Esercito Ribelle consolida il proprio santuario montano inexpugnabile.',
    step58Note:
      '31 Dicembre 1958 (90% Oriente M-26-7): dopo aver respinto l\'Operazione *Verano* a Santo Domingo/El Jigüe (lug–ago 1958), le forze di Fidel Castro espugnano **Guisa** (nov), Jiguaní e avanzano attorno a Bayamo e Manzanillo verso Santiago.',
  },
  CU13: {
    id: 'CU13',
    name: 'Santiago de Cuba',
    modernName: 'Santiago de Cuba',
    historicalProvince: 'Provincia de Oriente (Capoluogo Santiago de Cuba)',
    capital: 'Santiago de Cuba',
    historicalName: 'Provincia de Oriente — Santiago de Cuba (Cuartel Moncada & Sierra Maestra Est)',
    wwiiRole:
      'Seconda città dell\'isola e capoluogo storico della **Provincia de Oriente** (baia fortificata e miniere di ferro/manganese di Daiquirí e El Cobre vitali per l\'acciaio bellico alleato nella Seconda Guerra Mondiale).',
    postWarNote:
      'Il **26 luglio 1953** Fidel Castro guida l\'assalto alla **Caserma Moncada** di Santiago de Cuba, dando nome e simbolo al Movimento 26 Luglio.',
    step56Note:
      'Dicembre 1956: il **30 novembre 1956** Frank País guida l\'insurrezione armata di Santiago de Cuba a sostegno dello sbarco del *Granma*; la città diventa il cuore della resistenza clandestina dell\'M-26-7.',
    step57Note:
      'Dicembre 1957: il **28 maggio 1957** l\'Esercito Ribelle conquista la guarnigione costiera di **El Uvero** lungo i contrafforti della Sierra Maestra, segnando la svolta offensiva dell\'M-26-7 nell\'Oriente.',
    step58Note:
      '31 Dicembre 1958 (**Assedio di Santiago de Cuba — 90% Oriente M-26-7**): dopo la caduta di Palma Soriano, San Luis e El Cobre, le colonne di Fidel Castro circondano completamente Santiago de Cuba alla vigilia della resa finale del 1° gennaio 1959.',
  },
  CU14: {
    id: 'CU14',
    name: 'Guantánamo',
    modernName: 'Guantánamo',
    historicalProvince: 'Provincia de Oriente (Settore Est — Guantánamo & Baracoa)',
    capital: 'Guantánamo',
    historicalName: 'Provincia de Oriente — Settore Orientale di Guantánamo & Baracoa',
    wwiiRole:
      'Estremità orientale di Cuba affacciata sul Paso de los Vientos (Guantánamo, Baracoa, Maisí); circonda l\'enclave statunitense di **Guantanamo Bay Naval Base (`US_GUANTANAMO`)** pur restando territorio agricolo-montano sovrano della Repubblica di Cuba.',
    postWarNote:
      'Area strategica tra la cordigliera di Baracoa e i valichi verso la base USA di Guantánamo Bay sotto sovranità cubana.',
    step56Note:
      'Dicembre 1956: provincia dell\'estremo oriente sotto presidio batistiano a presidio delle strade montane verso Santiago e dei confini dell\'enclave navale USA di Guantánamo.',
    step57Note:
      'Dicembre 1957: prime azioni di guerriglia sui massicci orientali dell\'Oriente tra Guantánamo e Baracoa a fianco dell\'avanzata dell\'M-26-7.',
    step58Note:
      '31 Dicembre 1958 (**Segundo Frente Oriental "Frank País"**): Raúl Castro controlla quasi interamente il territorio provinciale di Guantánamo–Baracoa (90% Oriente in mano ribelle) attorno al perimetro esterno della base navale statunitense di Guantánamo (`USA`).',
  },
};

const _cubNormMap = new Map<string, CubaProvinceInfo>();
for (const item of Object.values(CUBA_PROVINCES_META)) {
  _cubNormMap.set(item.id.toUpperCase(), item);
  _cubNormMap.set(item.name.toLowerCase().replace(/[^a-z0-9]/g, '_'), item);
  _cubNormMap.set(item.modernName.toLowerCase().replace(/[^a-z0-9]/g, '_'), item);
}

export function resolveCubaProvince(
  idOrKey: string,
  s: number = 0,
  rawName?: string
): ResolvedTerritory | null {
  const cleanId = String(idOrKey || '').trim().toUpperCase().replace('-', '');
  let meta: CubaProvinceInfo | undefined = CUBA_PROVINCES_META[cleanId] || _cubNormMap.get(cleanId);
  if (!meta && rawName) {
    const nrm = rawName.toLowerCase().replace(/[^a-z0-9]/g, '_');
    meta = _cubNormMap.get(nrm);
  }
  if (!meta) return null;

  const step = Math.max(0, Math.round(s));
  const isM26RebelControlled =
    step === 35 && ['CU05', 'CU07', 'CU10', 'CU11', 'CU12', 'CU13', 'CU14'].includes(meta.id);
  const owner = isM26RebelControlled ? 'M26_7' : 'CUB';
  const fac: FactionType =
    step >= 38 ? 'Comintern' : step >= 36 ? 'Neutrale' : step >= 9 ? (isM26RebelControlled ? 'Neutrale' : 'Alleati') : 'Neutrale';

  let name = meta.historicalName;
  let adminEntity = 'República de Cuba';
  let note = '';

  if (step >= 39) {
    const isPinarOccidental = meta.id === 'CU01';
    const isHavanaMatanzas = meta.id === 'CU03' || meta.id === 'CU04';
    name = isPinarOccidental
      ? `${meta.historicalName} · Siti Missili R-12 (San Cristóbal — Crisi d'Ottobre 1962)`
      : isHavanaMatanzas
      ? `${meta.historicalName} · Crisi dei Missili di Cuba (Ott 1962 · Quarantena USA)`
      : `${meta.historicalName} · Repubblica di Cuba (Post-Crisi dei Missili, Dic 1962)`;
    adminEntity =
      "Repubblica di Cuba — PM Fidel Castro · Pres. Osvaldo Dorticós (Crisi dei Missili 16–28 Ott 1962 · Base USA di Guantánamo esclusa)";
    note = isPinarOccidental
      ? `${meta.historicalProvince} (${meta.capital}): Settore principale di schieramento dei missili balistici sovietici R-12 a San Cristóbal nell'Operazione Anadyr; a seguito della Crisi dei Missili di Cuba (16–28 ottobre 1962) e del compromesso Kennedy–Chruščёv, tutti i 42 missili R-12 e i bombardieri Il-28 vengono smantellati ed evacuati entro novembre in cambio dell'impegno USA a non invadere Cuba.`
      : `${meta.historicalProvince} (${meta.capital}): Al 31 dicembre 1962 Cuba esce dalla Crisi dei Missili d'Ottobre (16–28 ott · quarantena navale USA) con i missili strategici e i bombardieri Il-28 evacuati dall'URSS sotto verifica aerea statunitense e lo status quo della Base USA della Baia di Guantánamo invariato.`;
  } else if (step >= 38) {
    const isMatanzasGirón = meta.id === 'CU04';
    name = isMatanzasGirón
      ? `${meta.historicalName} · Baia dei Porci / Playa Girón (17–19 Apr 1961 · Cuba Socialista)`
      : `${meta.historicalName} · Repubblica di Cuba (Dichiarazione Socialista 1961)`;
    adminEntity =
      'Repubblica di Cuba — PM Fidel Castro · Pres. Osvaldo Dorticós (Vittoria Baia dei Porci 19 Apr & Dichiarazione Socialista/Marxista-Leninista 1961 · Guantánamo USA esclusa)';
    note = isMatanzasGirón
      ? `${meta.historicalProvince} (${meta.capital}): Tra il 17 e il 19 aprile 1961 la Brigata 2506 di esuli cubani armata dalla CIA sbarca a Playa Larga e Playa Girón nella Baia dei Porci (provincia di Matanzas), venendo respinta e annientata in 72 ore dalle FAR e dalle milizie di Fidel Castro. Il 16 aprile Castro proclama il carattere socialista della Rivoluzione e il 2 dicembre 1961 si dichiara marxista-leninista.`
      : `${meta.historicalProvince} (${meta.capital}): Al 31 dicembre 1961 Cuba è saldamente governata dal Governo Rivoluzionario di Fidel Castro dopo la sconfitta dell'invasione alla Baia dei Porci (Matanzas, 17–19 aprile) e la svolta socialista-sovietica dell'anno (base USA di Guantánamo esclusa).`;
  } else if (step >= 36) {
    name = `${meta.historicalName} · Governo Rivoluzionario di Cuba (Trionfo della Rivoluzione, 1°–8 Gen 1959)`;
    adminEntity =
      'Governo Rivoluzionario di Cuba — Primo Ministro Fidel Castro (dal 16 Feb 1959) & Presidente Osvaldo Dorticós (da Lug 1959 · Bandiera M-26-7 & Repubblica di Cuba · Guantánamo USA esclusa)';
    note = `${meta.historicalProvince} (${meta.capital}): Trionfo della Rivoluzione Cubana (1°–8 gennaio 1959): dopo la fuga notturna di Fulgencio Batista all'alba del 1° gennaio 1959 da L'Avana, le colonne ribelli del Movimento del 26 di Luglio (Camilo Cienfuegos, Ernesto "Che" Guevara e Fidel Castro) occupano Santiago de Cuba, Santa Clara e L'Avana (2–8 gennaio 1959). Cessa definitivamente il regime batistiano: il 100% delle province cubane passa al nuovo Governo Rivoluzionario di Cuba (Fidel Castro Primo Ministro dal 16 febbraio 1959; riforma agraria di maggio), ad eccezione della sola base navale statunitense della Baia di Guantánamo (controlata dagli USA per il trattato del 1903/1934).`;
  } else if (step >= 35) {
    const isOriente = ['CU10', 'CU11', 'CU12', 'CU13', 'CU14'].includes(meta.id);
    const isLasVillasRebel = ['CU05', 'CU07'].includes(meta.id);
    const isCienfuegosBesieged = meta.id === 'CU06';
    const suffix = isOriente
      ? ' · Oriente 90% M-26-7 (Esercito Ribelle, 31 Dic 1958)'
      : isLasVillasRebel
      ? ' · Las Villas Liberata (M-26-7: Santa Clara / Yaguajay)'
      : isCienfuegosBesieged
      ? ' · Porto di Cienfuegos Assediato dall\'Escambray (Governo Batista)'
      : ' · Governo Batista (Vigilia Caduta 1° Gen 1959)';
    name = `${meta.historicalName}${suffix}`;
    adminEntity = isOriente
      ? 'Ejército Rebelde (M-26-7) — Fronte Rivoluzionario Oriente (Fidel & Raúl Castro · 31 Dic 1958)'
      : isLasVillasRebel
      ? 'Ejército Rebelde (M-26-7) & Directorio — Fronte Las Villas (Che Guevara & Camilo Cienfuegos · 31 Dic 1958)'
      : "República de Cuba — Gen. Fulgencio Batista all'Avana (Ultime ore del regime · 31 Dic 1958)";
    note = meta.step58Note;
  } else if (step >= 34) {
    name = `${meta.historicalName} · 1957 (Regime Batista / M-26-7)`;
    adminEntity = 'República de Cuba — Gen. Fulgencio Batista (Crisi Rivoluzionaria · Dic 1957)';
    note = meta.step57Note;
  } else if (step >= 33) {
    name = `${meta.historicalName} · Dic 1956 (Sbarco del Granma)`;
    adminEntity = 'República de Cuba — Gen. Fulgencio Batista (Inizio Guerriglia Sierra Maestra · Dic 1956)';
    note = meta.step56Note;
  } else if (step >= 30) {
    adminEntity = 'República de Cuba — Dittatura del Gen. Fulgencio Batista (Sospensione Costituzione 1940)';
    note = `${meta.historicalProvince} (${meta.capital}): ${meta.postWarNote} Sotto la dittatura di Fulgencio Batista dopo il golpe del 10 marzo 1952 e il fallito assalto alla Moncada (26 luglio 1953), cresce la repressione poliziesca fino all'amnistia del maggio 1955.`;
  } else if (step >= 29) {
    adminEntity = 'República de Cuba — Governo Militare del Gen. Fulgencio Batista (Golpe 10 Mar 1952)';
    note = `${meta.historicalProvince} (${meta.capital}): il 10 marzo 1952 il colpo di Stato militare del Gen. Fulgencio Batista a Camp Columbia depone il presidente Carlos Prío Socarrás e sospende la Costituzione del 1940, instaurando un regime autoritario sul territorio di ${meta.name}.`;
  } else if (step >= 18) {
    adminEntity =
      step >= 22
        ? 'República de Cuba — Presidente Carlos Prío Socarrás (Partido Auténtico)'
        : 'República de Cuba — Presidente Ramón Grau San Martín (Partido Auténtico)';
    note = `${meta.historicalProvince} (${meta.capital}): nell'età dei governi costituzionali del Partido Auténtico (${step >= 22 ? 'Pres. Carlos Prío Socarrás' : 'Pres. Ramón Grau San Martín'}) sotto la Costituzione del 1940, ${meta.name} consolida l'economia zuccheriera, mineraria e infrastrutturale della Repubblica di Cuba nel dopoguerra.`;
  } else if (step >= 9) {
    adminEntity =
      step >= 15
        ? 'República de Cuba (Alleati) — Presidente Ramón Grau San Martín (dal 10 Ott 1944)'
        : 'República de Cuba (Alleati) — Presidente Gen. Fulgencio Batista (Dichiarazione di Guerra Asse, Dic 1941)';
    note = `${meta.historicalProvince} (${meta.capital}): ${meta.wwiiRole} Dal dicembre 1941 Cuba combatte con gli Alleati nella Battaglia dei Caraibi (pattugliamento antisommergibile e fornitura strategica di zucchero, nichel e manganese).`;
  } else if (step >= 6) {
    adminEntity = 'República de Cuba — Presidente Fulgencio Batista (Costituzione Democratica 1940)';
    note = `${meta.historicalProvince} (${meta.capital}): nell'ottobre 1940 entra in vigore la Costituzione progressista del 1940 con Fulgencio Batista eletto Presidente; l'economia di ${meta.name} partecipa alla cooperazione commerciale ed emisferica con gli Stati Uniti.`;
  } else if (step >= 1) {
    adminEntity = 'República de Cuba — Presidente Federico Laredo Brú (Egemone Militare Col. Batista)';
    note = `${meta.historicalProvince} (${meta.capital}): durante la presidenza di Federico Laredo Brú e la fase preparatoria dell'Assemblea Costituente del 1939, ${meta.name} mantiene la neutralità politica mentre consolida la propria struttura agricola, zuccheriera e portuale.`;
  } else {
    adminEntity = 'República de Cuba — Pres. Prov. José A. Barnet / Miguel Mariano Gómez (Esercito Col. Batista)';
    note = `${meta.historicalProvince} (${meta.capital}): gennaio 1936, elezioni presidenziali di Miguel Mariano Gómez nella transizione costituzionale dopo l'abrogazione dell'Emendamento Platt (1934), sotto l'influenza politica dell'Esercito guidato dal Col. Fulgencio Batista.`;
  }

  return {
    o: owner,
    name,
    historicalContext: note,
    note,
    fac,
    adminEntity,
  };
}
