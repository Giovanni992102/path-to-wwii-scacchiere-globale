/**
 * GRANDI LINEE DIFENSIVE E BASI NAVALI STRATEGICHE (1936-1940)
 * Geometrie vettoriali e punti chiave per l'accuratezza cartografica e tattica.
 */

export interface FortificationLine {
  id: string;
  name: string;
  nation: string;
  builder: string;
  description: string;
  type: 'heavy' | 'medium' | 'field';
  color: string;
  coordinates: [number, number][]; // [lon, lat]
  keyForts: { name: string; coords: [number, number]; desc: string }[];
  activeSteps: number[]; // Step indices when the line was garrisoned / relevant
}

export interface DynamicBaseStatus {
  displayName?: string;
  nation: string;
  historicalName?: string;
  theater?: 'Atlantic' | 'Mediterranean' | 'Pacific' | 'Baltic' | 'Indian';
  description: string;
  fillColor: string;
  strokeColor: string;
}

export interface NavalBase {
  id: string;
  name: string;
  historicalName: string;
  nation: string;
  coords: [number, number]; // [lon, lat]
  type: 'fleet_hq' | 'major_base' | 'fortress_chokepoint';
  theater: 'Atlantic' | 'Mediterranean' | 'Pacific' | 'Baltic' | 'Indian';
  description: string;
  getDynamicStatus?: (step: number) => DynamicBaseStatus;
}

export const HISTORICAL_FORTIFICATION_LINES: FortificationLine[] = [
  {
    id: 'maginot_line',
    name: 'Linea Maginot (Ligne Maginot)',
    nation: 'Francia',
    builder: 'André Maginot / Repubblica Francese',
    description:
      'Imponente complesso di fortificazioni in calcestruzzo armato e acciaio costruito tra il 1929 e il 1938 per sbarrare l\'invasione dal confine tedesco. Dotata di torrette a scomparsa, gallerie elettrificate e casematte sotterranee.',
    type: 'heavy',
    color: '#4c6a9c',
    coordinates: [
      [5.78, 49.52], // Longuyon / Fermont
      [6.12, 49.42], // Thionville / Hackenberg
      [6.42, 49.35], // Veckring / Mont des Welches
      [6.75, 49.12], // Saint-Avold / Laudrefang
      [7.28, 49.02], // Bitche / Simserhof
      [7.65, 48.98], // Lembach / Hochwald
      [7.98, 48.95], // Schoenenbourg
      [8.05, 48.88], // Lauterbourg / Valle del Reno
      [7.75, 48.55], // Strasburgo (Sbarramento del Reno)
      [7.55, 47.95], // Colmar / Neuf-Brisach
      [7.52, 47.58], // Huningue / Basilea
    ],
    keyForts: [
      { name: 'Ouvrage Hackenberg', coords: [6.36, 49.34], desc: 'Il più grande forte della Linea Maginot (19 blocchi, 1.040 uomini di guarnigione).' },
      { name: 'Ouvrage Simserhof', coords: [7.32, 49.06], desc: 'Fortezza d\'artiglieria a protezione del corridoio di Bitche.' },
      { name: 'Ouvrage Fermont', coords: [5.73, 49.47], desc: 'Grosso sbarramento d\'arresto del settore fortificato della Crusnes.' },
      { name: 'Ouvrage Schoenenbourg', coords: [7.91, 48.97], desc: 'Forte d\'artiglieria protagonista di intensi duelli di fuoco nel 1940.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7],
  },
  {
    id: 'siegfried_line',
    name: 'Linea Sigfrido (Westwall)',
    nation: 'Germania',
    builder: 'Organizzazione Todt / Terzo Reich',
    description:
      'Sistema difensivo tedesco contrapposto alla Maginot esteso per 630 km da Kleve a Weil am Rhein. Comprendeva oltre 18.000 bunker, postazioni di artiglieria e campi di "denti di drago" (Höckerlinie) anticarro.',
    type: 'heavy',
    color: '#8b8f94',
    coordinates: [
      [6.05, 51.78], // Kleve
      [6.15, 51.25], // Mönchengladbach
      [6.18, 50.78], // Aachen (Aquisgrana)
      [6.45, 50.45], // Eifel / Hürtgenwald
      [6.55, 49.95], // Bitburg
      [6.75, 49.65], // Trier (Treviri)
      [6.98, 49.25], // Saarbrücken (Saarland)
      [7.55, 49.18], // Pirmasens
      [7.85, 49.08], // Bienwald / Bad Bergzabern
      [8.15, 48.75], // Karlsruhe / Rastatt
      [8.02, 48.45], // Kehl (di fronte a Strasburgo)
      [7.85, 48.05], // Friburgo
      [7.62, 47.59], // Weil am Rhein / Confine Svizzero
    ],
    keyForts: [
      { name: 'Bastione di Aquisgrana (Aachen)', coords: [6.12, 50.77], desc: 'Nodo settentrionale fortificato con campi di denti di drago e bunker Regelbau.' },
      { name: 'Sbarramento della Saar (Pirmasens)', coords: [7.60, 49.20], desc: 'Settore centrale ad altissima densità difensiva lungo il Reno.' },
    ],
    activeSteps: [1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'ostwall_line',
    name: 'Festungsfront Oder-Warthe-Bogen (Ostwall)',
    nation: 'Germania',
    builder: 'Wehrmacht / Heeresbauamt (1934-1938)',
    description:
      'Imponente linea fortificata tedesca orientale concepita per sbarrare le direttrici d\'invasione verso Berlino tra i fiumi Oder e Warthe. Comprendeva decine di Panzerwerke sotterranei a più livelli collegati da oltre 30 km di gallerie con ferrovia elettrica a scartamento ridotto.',
    type: 'heavy',
    color: '#707478',
    coordinates: [
      [15.58, 52.88], // Schwerin an der Warthe (Skwierzyna)
      [15.52, 52.68], // Bentschen (Zbąszyń)
      [15.48, 52.45], // Meseritz (Międzyrzecz / Pz.W. 717)
      [15.50, 52.32], // Hochwalde (Kursko / Laghi di Kęszyca)
      [15.42, 52.18], // Liebenau (Lubrza)
      [15.40, 52.02], // Züllichau (Sulechów / Fiume Oder)
    ],
    keyForts: [
      { name: 'Panzerwerk 717 (Werkgruppe Scharnhorst)', coords: [15.48, 52.42], desc: 'Complesso corazzato ipogeo a tre piani con cupole d\'acciaio da 200 mm, mitragliatrici binate e lanciafiamme M19.' },
      { name: 'Burschener Schleife', coords: [15.50, 52.47], desc: 'Sistema idraulico strategico con chiuse mobili e canali allagabili per creare fossati anticarro invalicabili.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'heilsberg_line',
    name: 'Heilsberg-Dreieck (Triangolo di Heilsberg)',
    nation: 'Germania',
    builder: 'Wehrmacht / Wehrkreis I (Ostpreußen, 1932-1937)',
    description:
      'Cintura difensiva fortificata in calcestruzzo armato e acciaio costruita nella Prussia Orientale per proteggere Königsberg e la foce del Pregel da avanzate polacche e sovietiche da sud ed est. Oltre 500 casematte e fossati anticarro integrati.',
    type: 'medium',
    color: '#7d828a',
    coordinates: [
      [19.85, 54.42], // Braunsberg (Braniewo / Frisches Haff)
      [20.25, 54.28], // Zinten (Kornevo)
      [20.58, 54.18], // Heilsberg (Lidzbark Warmiński / Fiume Alle)
      [20.95, 54.22], // Bartenstein (Bartoszyce)
      [21.32, 54.38], // Gerdauen (Zheleznodorozhny)
      [21.65, 54.62], // Tapiau (Gvardeysk / Fiume Pregel)
    ],
    keyForts: [
      { name: 'Stützpunkt Heilsberg', coords: [20.58, 54.18], desc: 'Centro d\'arresto dell\'artiglieria pesante alla confluenza delle valli dell\'Alle e del Simser.' },
      { name: 'Sperrwerk Braunsberg', coords: [19.85, 54.42], desc: 'Sbarramento costiero di bunker e sbarre d\'acciaio a protezione dell\'accesso marittimo alla Laguna della Vistola.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'mannerheim_line',
    name: 'Linea Mannerheim (Mannerheim-linja)',
    nation: 'Finlandia',
    builder: 'Maresciallo Carl Gustaf Mannerheim / Finlandia',
    description:
      'Complesso difensivo finlandese sull\'Istmo Careliano tra il Golfo di Finlandia e il Lago Ladoga. Nella Guerra d\'Inverno (1939-1940) respinse per oltre due mesi le soverchianti divisioni dell\'Armata Rossa.',
    type: 'heavy',
    color: '#86b0d9',
    coordinates: [
      [28.75, 60.45], // Baia di Viipuri / Gulf of Finland
      [29.05, 60.52], // Summa / Lähde sector
      [29.45, 60.58], // Muolaa / Lago Äyräpäänjärvi
      [29.85, 60.62], // Fiume Vuoksi
      [30.25, 60.65], // Kiviniemi
      [30.55, 60.62], // Taipale / Sponda occidentale del Lago Ladoga
    ],
    keyForts: [
      { name: 'Forte Summa (Settore Lähde)', coords: [29.12, 60.54], desc: 'Epicentro delle più violente offensive sovietiche durante la Guerra d\'Inverno.' },
      { name: 'Forte Taipale', coords: [30.48, 60.61], desc: 'Pilastro orientale della linea sul Lago Ladoga; resistette intatto fino alla pace.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6],
  },
  {
    id: 'metaxas_line',
    name: 'Linea Metaxas (Grammi Metaxa)',
    nation: 'Grecia',
    builder: 'Generale Ioannis Metaxas / Regno di Grecia',
    description:
      'Catena di 21 forti e fortificazioni sotterranee scavate nelle montagne della Macedonia e Tracia lungo il confine bulgaro, con il celebre Forte Roupel a guardia della gola dello Strimone.',
    type: 'medium',
    color: '#5b8bb8',
    coordinates: [
      [23.25, 41.35], // Monte Beles (Kerkini)
      [23.38, 41.33], // Passo di Rupel (Gola dello Strimone)
      [23.75, 41.28], // Monti Vrontous / Perithori
      [24.15, 41.32], // Paranesti
      [24.75, 41.40], // Monti Rodopi
      [25.35, 41.38], // Komotini / Nymfaia
    ],
    keyForts: [
      { name: 'Fort Roupel', coords: [23.37, 41.34], desc: 'Fortezza leggendaria a controllo del varco della Valle dello Strimone.' },
      { name: 'Forte Nymfaia', coords: [25.42, 41.36], desc: 'Sbarramento fortificato della Tracia orientale verso la Bulgaria.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8],
  },
  {
    id: 'stalin_line',
    name: 'Linea Stalin (Stalin-Linie)',
    nation: 'URSS',
    builder: 'Armata Rossa / Unione Sovietica',
    description:
      'Vasta linea di Distretti Fortificati (UR) costruita lungo il confine occidentale sovietico degli anni \'20-\'30 dal Mar Baltico al Mar Nero (Pskov, Polotsk, Minsk, Slutsk, Korosten, Kiev, Letichev, Tiraspol).',
    type: 'heavy',
    color: '#b04540',
    coordinates: [
      [28.32, 57.82], // Pskov UR
      [28.48, 56.55], // Sebezh UR
      [28.75, 55.48], // Polotsk UR
      [27.55, 53.95], // Minsk UR
      [27.60, 53.02], // Slutsk UR
      [28.05, 51.52], // Mozyr UR
      [28.65, 50.95], // Korosten UR
      [30.45, 50.45], // Kiev UR
      [28.25, 49.32], // Letichev UR
      [28.65, 48.05], // Mogilev-Podolsky UR
      [29.62, 46.85], // Tiraspol UR (sul Dnestr)
    ],
    keyForts: [
      { name: 'Distretto Fortificato di Minsk', coords: [27.42, 53.92], desc: 'Oltre 300 bunker in cemento a protezione della direttrice verso Mosca.' },
      { name: 'Distretto Fortificato di Kiev (KiUR)', coords: [30.38, 50.48], desc: 'Cintura fortificata sul fiume Dnepr a difesa della capitale ucraina.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8],
  },
  {
    id: 'molotov_line',
    name: 'Linea Molotov (Liniya Molotova)',
    nation: 'URSS',
    builder: 'Generale Dmitrij Karbyšev / Boris Šapošnikov / URSS',
    description:
      'Imponente linea di Distretti Fortificati (UR) costruita a partire dalla primavera 1940 lungo la nuova frontiera occidentale sovietica scaturita dal Patto Molotov-Ribbentrop, dal Mar Baltico ai Carpazi (Telšiai, Kaunas, Grodno, Osowiec, Zambrów, Brest-Litovsk, Rawa Ruska, Przemyśl). Dotata di casematte pesanti in cemento armato con cannoni da 76 mm e postazioni anticarro da 45 mm DOT.',
    type: 'heavy',
    color: '#a3332e',
    coordinates: [
      [21.15, 55.70], // Memel / Klaipeda border (Telšiai UR)
      [22.25, 55.15], // Tauragė UR
      [23.90, 54.90], // Kaunas / Alytus UR (fiume Nemunas)
      [23.85, 53.68], // Grodno UR
      [22.65, 53.48], // Osowiec UR
      [22.25, 52.98], // Zambrów UR
      [23.68, 52.09], // Brest-Litovsk UR (fiume Bug)
      [23.55, 51.55], // Włodawa UR
      [24.15, 50.75], // Strumiłowa / Sokal UR
      [23.60, 50.25], // Rawa Ruska UR
      [22.78, 49.78], // Przemyśl UR (fiume San)
    ],
    keyForts: [
      { name: 'Distretto Fortificato di Brest (Brest UR)', coords: [23.66, 52.08], desc: 'Bunker pesanti e sbarramenti d\'arresto sulla riva orientale del fiume Bug attorno alla fortezza.' },
      { name: 'Distretto Fortificato di Przemyśl', coords: [22.77, 49.78], desc: 'Casematte e postazioni d\'artiglieria a protezione del varco tra la Galizia e i Carpazi sul fiume San.' },
      { name: 'Distretto Fortificato di Osowiec e Grodno', coords: [23.10, 53.55], desc: 'Opere sotterranee e bunker in calcestruzzo a sbarramento della direttrice verso Minsk.' },
    ],
    activeSteps: [6, 7, 81, 8], // Iniziata nella primavera 1940
  },
  {
    id: 'vallo_alpino',
    name: 'Vallo Alpino del Littorio',
    nation: 'Italia',
    builder: 'Regno d\'Italia (Guardia alla Frontiera)',
    description:
      'Sistema di fortificazioni permanenti lungo tutto l\'arco alpino italiano dal confine francese a quello svizzero e jugoslavo, a difesa dei valichi montani e delle valli d\'accesso.',
    type: 'medium',
    color: '#6f7a3f',
    coordinates: [
      [7.52, 43.78], // Ventimiglia / Frontiera Francese
      [7.15, 44.25], // Colle di Tenda
      [6.95, 44.85], // Monginevro / Bardonecchia
      [6.98, 45.22], // Moncenisio
      [6.88, 45.68], // Piccolo San Bernardo
      [8.15, 46.25], // Sempione
      [9.85, 46.55], // Passo dello Spluga
      [11.55, 46.98], // Brennero
      [12.35, 46.72], // Monte Croce di Comelico
      [13.68, 46.52], // Tarvisio
      [14.25, 45.78], // Postumia (Confine Italo-Jugoslavo)
      [14.35, 45.35], // Fiume / Carnaro
    ],
    keyForts: [
      { name: 'Forte Bramafam & Chaberton', coords: [6.75, 44.96], desc: 'Batterie corazzate a 3.130 metri di quota dominanti Briançon.' },
      { name: 'Sbarramento Passo Monte Croce', coords: [12.42, 46.68], desc: 'Opere sotterranee blindate per il blocco delle direttrici verso il Friuli.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'benes_line',
    name: 'Linea Beneš (Československé opevnění)',
    nation: 'Cecoslovacchia',
    builder: 'Ředitelství opevňovacích prací (ROP) / Repubblica Cecoslovacca (1935-1938)',
    description:
      'Imponente sistema difensivo permanente in cemento armato e acciaio costruito lungo le frontiere con la Germania e l\'Austria per sbarrare le direttrici d\'invasione della Wehrmacht. Ispirato alle dottrine della Linea Maginot francese, comprendeva imponenti fortezze d\'artiglieria ipogee (dělostřelecké tvrze) come Stachelberg, Bouda, Hůrka, Hanička, Dobrošov e Smolkov, collegate a migliaia di casematte pesanti (pěchotní sruby) e postazioni leggere d\'arresto (řopíky vz. 37). Totalmente presidiata durante la mobilitazione generale del settembre 1938, fu ceduta intatta senza combattere in base agli Accordi di Monaco.',
    type: 'heavy',
    color: '#d4883b',
    coordinates: [
      [12.35, 50.15], // Cheb / Egerland
      [12.85, 50.40], // Monti Metalliferi (Krušné hory / Boží Dar)
      [13.60, 50.60], // Most / Teplice
      [14.15, 50.78], // Děčín / Fiume Elba
      [15.05, 50.80], // Liberec / Jizerské hory
      [15.91, 50.63], // Trutnov / Forte Stachelberg (Riesengebirge)
      [16.20, 50.40], // Náchod / Forte Dobrošov
      [16.51, 50.19], // Rokytnice / Forte Hanička (Orlické hory)
      [16.68, 50.07], // Králíky / Forti Bouda & Hůrka
      [17.30, 50.28], // Jeseník / Altvatergebirge
      [17.90, 49.94], // Opava / Forte Smolkov
      [18.30, 49.90], // Bohumín / Ostrava (Porta Moravica)
    ],
    keyForts: [
      { name: 'Dělostřelecká tvrz Stachelberg (Trutnov)', coords: [15.91, 50.63], desc: 'La più grande fortezza d\'artiglieria del complesso cecoslovacco, con 12 blocchi ipogei e oltre 34 sale sotterranee a protezione del varco di Žacléř.' },
      { name: 'Dělostřelecká tvrz Dobrošov (Náchod)', coords: [16.20, 50.40], desc: 'Fortezza strategica dominante la sella di Náchod verso la Slesia prussiana, con casematte e torrette corazzate a scomparsa.' },
      { name: 'Dělostřelecká tvrz Bouda (Králíky)', coords: [16.68, 50.07], desc: 'Fortezza d\'arresto completata al 100% prima della crisi di Monaco, con ferrovia ipogea a scartamento ridotto e casematte d\'acciaio.' },
      { name: 'Dělostřelecká tvrz Hůrka (Králíky)', coords: [16.78, 50.09], desc: 'Caposaldo pesante a guardia del corridoio di Králíky, dotato di magazzini munizioni e pozzi montacarichi blindati.' },
      { name: 'Dělostřelecká tvrz Hanička (Rokytnice)', coords: [16.51, 50.19], desc: 'Complesso fortificato d\'artiglieria nei monti Orlické, con cupole per obici da 100 mm a sbarramento della frontiera settentrionale.' },
      { name: 'Dělostřelecká tvrz Smolkov (Opava)', coords: [18.10, 49.90], desc: 'Bastione difensivo in Slesia a sbarramento della pianura di Opava e degli accessi industriali di Moravská Ostrava.' },
    ],
    activeSteps: [0, 1, 2], // Smantellata / ceduta al Reich col Patto di Monaco (ottobre 1938)
  },
  {
    id: 'ghq_line',
    name: 'Linea GHQ (General Headquarters Line)',
    nation: 'Regno Unito',
    builder: 'Generale Sir Edmund Ironside / War Office',
    description:
      'Spina dorsale del dispositivo anti-invasione britannico eretto nell\'estate 1940 dopo la caduta della Francia (Operazione Leone Marino). Lunga centinaia di miglia da Somerset all\'estuario del Tamigi e nello Yorkshire, contava migliaia di casematte (pillbox), fossati anticarro e ponti predisposti per la demolizione.',
    type: 'field',
    color: '#3d7848',
    coordinates: [
      [-2.95, 51.15], // Somerset Levels / Highbridge
      [-2.45, 51.25], // Frome / Wiltshire Stop Line
      [-1.95, 51.35], // Devizes / Kennet and Avon Canal
      [-1.40, 51.40], // Newbury / Berkshire
      [-0.95, 51.45], // Reading
      [-0.72, 51.28], // Aldershot / Farnham
      [-0.58, 51.23], // Guildford Gap / Hog's Back
      [-0.20, 51.24], // Reigate / Surrey Hills
      [0.25, 51.20],  // Edenbridge / Medway Line
      [0.55, 51.38],  // Rochester / Chatham (Fiume Medway)
      [0.85, 51.42],  // Isle of Sheppey / Estuario del Tamigi
    ],
    keyForts: [
      { name: 'Sbarramento del Guildford Gap', coords: [-0.58, 51.23], desc: 'Chiusura strategica tra le North Downs per impedire ai panzer l\'avanzata verso Londra.' },
      { name: 'Linea d\'Arresto del Medway', coords: [0.52, 51.35], desc: 'Bunker e fossati a protezione degli accessi meridionali all\'arsenale di Chatham e a Londra.' },
      { name: 'Wiltshire Stop Line (Kennet & Avon)', coords: [-1.98, 51.35], desc: 'Linea di pillbox scaglionata lungo il canale navigabile per tagliare fuori il South West.' },
    ],
    activeSteps: [6, 7, 81, 8, 9, 10, 11, 82], // Eretta nel giugno 1940 e presidiata durante la difesa della Gran Bretagna
  },

  // --- BENELUX (Belgio, Paesi Bassi, Lussemburgo) ---
  {
    id: 'eben_emael_pfl',
    name: 'Posizione Fortificata di Liegi & Fort d\'Eben-Emael (PFL / Canale Alberto)',
    nation: 'Belgio',
    builder: 'Genio Militare Belga (Génie Militaire)',
    description:
      'Imponente cintura difensiva a sbarramento della valle della Mosa e della congiunzione col Canale Alberto. Il suo perno, il modernissimo Fort d\'Eben-Emael con cupole corazzate rotanti d\'artiglieria e gallerie sotterranee, fu espugnato il 10-11 maggio 1940 dai paracadutisti tedeschi (Sturmabteilung Koch) atterrati con alianti DFS 230 ed equipaggiati con cariche cave, aprendo la via dell\'invasione.',
    type: 'heavy',
    color: '#8d77a3',
    coordinates: [
      [5.57, 50.64], // Liegi (PFL 1 e 2)
      [5.68, 50.79], // Fort d'Eben-Emael / Kanne
      [5.62, 50.93], // Canale Alberto / Lanaken
      [5.78, 51.05], // Maaseik (Sbarramento della Mosa)
    ],
    keyForts: [
      { name: 'Fort d\'Eben-Emael', coords: [5.674, 50.797], desc: 'La fortezza più moderna d\'Europa, neutralizzata in poche ore con cariche cave dai pionieri aviotrasportati tedeschi.' },
      { name: 'Fort de Battice', coords: [5.82, 50.65], desc: 'Grande fortezza d\'artiglieria del settore est di Liegi, resistette per dodici giorni sotto pesanti bombardamenti Stuka.' },
      { name: 'Fort d\'Aubin-Neufchâteau', coords: [5.78, 50.73], desc: 'Opera fortificata a protezione del corridoio tra Liegi e la frontiera olandese.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6],
  },
  {
    id: 'kw_stelling',
    name: 'Linea KW / Linea Dyle (Koningshooikt — Wavre)',
    nation: 'Belgio / Alleati',
    builder: 'Esercito Belga & Comando Supremo Alleato (BEF / 1ère Armée)',
    description:
      'Spina dorsale della difesa del Belgio centrale e perno della manovra Dyle-Breda del generale Gamelin. Comprendeva centinaia di bunker in cemento armato, fossati anticarro e le caratteristiche barriere mobili d\'acciaio Cointet (elementi Cointet) stese da Koningshooikt (Anversa) attraverso Mechelen, Leuven, Wavre fino a Namur e al varco di Gembloux.',
    type: 'heavy',
    color: '#a08db3',
    coordinates: [
      [4.53, 51.13], // Koningshooikt (Anversa)
      [4.48, 51.02], // Mechelen
      [4.70, 50.88], // Leuven (Settore BEF)
      [4.61, 50.71], // Wavre
      [4.69, 50.56], // Gembloux Gap
      [4.87, 50.46], // Namur (Posizione Fortificata di Namur)
    ],
    keyForts: [
      { name: 'Bastione di Koningshooikt', coords: [4.53, 51.13], desc: 'Cerniera di raccordo tra la linea KW e la Ridotta Nazionale di Anversa.' },
      { name: 'Settore Dyle di Lovanio (Leuven)', coords: [4.70, 50.88], desc: 'Trinceramento difeso con successo dalla 3ª Divisione di Fanteria britannica di Bernard Montgomery.' },
      { name: 'Varco di Gembloux (Gembloux Gap)', coords: [4.69, 50.56], desc: 'Pianura non coperta da ostacoli naturali, difesa dai carri Somua francesi contro le Panzer-Divisionen a Hannut.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6],
  },
  {
    id: 'grebbelinie',
    name: 'Grebbelinie (Linea della Grebbe)',
    nation: 'Paesi Bassi',
    builder: 'Koninklijke Landmacht (Genio Militare Olandese)',
    description:
      'Linea difensiva avanzata olandese imperniata sull\'inondazione controllata delle valli della Grebbe e dell\'Eem tra l\'IJsselmeer e il Reno. Teatro dell\'epica battaglia del colle Grebbeberg (11-13 maggio 1940), dove i fanti olandesi resistettero per tre giorni prima di essere sopraffatti dall\'assalto del reggimento SS Germania.',
    type: 'medium',
    color: '#b57f3f',
    coordinates: [
      [5.38, 52.25], // Spakenburg / IJsselmeer
      [5.40, 52.16], // Amersfoort
      [5.55, 52.05], // Veenendaal
      [5.58, 51.95], // Grebbeberg / Rhenen (Reno)
    ],
    keyForts: [
      { name: 'Grebbeberg (Rhenen)', coords: [5.58, 51.95], desc: 'Colle fortificato chiave lungo il Basso Reno, perno della resistenza olandese contro le truppe scelte tedesche.' },
      { name: 'Sbarramento di Amersfoort', coords: [5.40, 52.16], desc: 'Postazioni di casematte e chiuse idrauliche per l\'allagamento a nord della linea.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6],
  },
  {
    id: 'waterlinie',
    name: 'Nieuwe Hollandse Waterlinie (Nuova Linea d\'Acqua d\'Olanda)',
    nation: 'Paesi Bassi',
    builder: 'Genio Militare Olandese',
    description:
      'Storica linea maestra di difesa concepita per isolare la Vesting Holland (Amsterdam, Rotterdam, Den Haag, Utrecht) trasformandola in un\'isola inaccessibile. Mediante chiuse idrauliche, le campagne venivano inondate con 40-50 cm d\'acqua: troppo poco per navigare con barche, troppo profondo per carri e fanteria.',
    type: 'heavy',
    color: '#9e6e33',
    coordinates: [
      [5.05, 52.32], // Muiden / Forte Pampus
      [5.09, 52.20], // Weesp / Vreeland
      [5.12, 52.09], // Forti di Utrecht
      [4.95, 51.85], // Gorinchem (Fiume Waal)
      [4.68, 51.72], // Biesbosch / Moerdijk
    ],
    keyForts: [
      { name: 'Forte Pampus e Muiden', coords: [5.07, 52.33], desc: 'Forte marittimo a protezione dell\'accesso a sud dell\'IJsselmeer e di Amsterdam.' },
      { name: 'Forti di Utrecht (Vesting Utrecht)', coords: [5.12, 52.09], desc: 'Complesso di 16 opere fortificate anulari a sbarramento della ferrovia e delle strade maestre.' },
      { name: 'Ponti di Moerdijk', coords: [4.68, 51.72], desc: 'I giganteschi ponti sulla Hollands Diep, presi con un colpo di mano dai paracadutisti tedeschi il 10 maggio 1940.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6],
  },
  {
    id: 'afsluitdijk_kornwerderzand',
    name: 'Stelling Kornwerderzand & Wonsstelling (Afsluitdijk)',
    nation: 'Paesi Bassi',
    builder: 'Koninklijke Landmacht / Genio Militare Olandese',
    description:
      'Imponenti casematte in calcestruzzo armato con cupole d\'acciaio poste al chilometro 4 della grande diga dell\'Afsluitdijk. Tra il 12 e il 14 maggio 1940, la guarnigione olandese guidata dal capitano Boers respinse con successo tutti gli attacchi della 1ª Divisione di Cavalleria tedesca, infliggendo pesanti perdite e mantenendo inviolata la posizione fino alla resa nazionale.',
    type: 'heavy',
    color: '#8b7d6b',
    coordinates: [
      [5.43, 53.07], // Wons / Wonsstelling (Testa di ponte in Frisia)
      [5.33, 53.07], // Kornwerderzand (Casematte principali sulla diga)
      [5.25, 53.04], // Breezanddijk
      [5.06, 52.93], // Den Oever (Testata dell\'Olanda Settentrionale)
    ],
    keyForts: [
      { name: 'Casematte di Kornwerderzand', coords: [5.33, 53.07], desc: 'L\'unica fortificazione olandese che resistette vittoriosamente a tutti gli assalti della Wehrmacht nel 1940.' },
      { name: 'Wonsstelling', coords: [5.43, 53.07], desc: 'Linea campale avanzata a semicerchio posta a difesa della testa di ponte della Frisia.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6],
  },
  {
    id: 'schuster_linn',
    name: 'Schuster-Linn (Linea Schuster del Lussemburgo)',
    nation: 'Lussemburgo',
    builder: 'Governo del Granducato di Lussemburgo / Ing. Schuster',
    description:
      'Catena di sbarramenti stradali, porte blindate in acciaio scorrevoli e blocchi di cemento allestita lungo i confini con la Germania e la Francia per tutelare la neutralità disarmata del Granducato. All\'alba del 10 maggio 1940 le porte d\'acciaio furono chiuse, ma vennero sfondate o aggirate dai reparti d\'assalto tedeschi e dai sabotatori della divisione Brandenburg.',
    type: 'field',
    color: '#a38c92',
    coordinates: [
      [6.14, 50.13], // Clervaux / Fiume Our
      [6.26, 49.91], // Vianden
      [6.36, 49.80], // Echternach (Fiume Sauer / Sûre)
      [6.53, 49.68], // Wasserbillig (Confluenza con la Mosella)
      [6.37, 49.47], // Schengen (Triplice frontiera con Francia e Germania)
    ],
    keyForts: [
      { name: 'Porta Blindata di Wasserbillig', coords: [6.53, 49.68], desc: 'Sbarramento principale sul ponte della Mosella di fronte a Treviri.' },
      { name: 'Sbarramento di Vianden', coords: [6.26, 49.91], desc: 'Chiusura confinaria della valle dell\'Our contro i blindati leggeri.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6],
  },

  // --- SVIZZERA (Schweizer Réduit & Limmatstellung) ---
  {
    id: 'reduit_national_ch',
    name: 'Ridotto Nazionale Svizzero (Schweizer Réduit / Réduit national)',
    nation: 'Svizzera',
    builder: 'Generale Henri Guisan / Esercito Svizzero (Armée suisse)',
    description:
      'Il grandioso dispositivo di difesa alpino concepito dal Generale Henri Guisan nell\'estate del 1940 per dissuadere l\'invasione congiunta italo-tedesca (Operazione Tannenbaum). Il piano prevedeva di cedere l\'Altopiano (Mittelland) e di concentrare l\'intero esercito e le riserve nelle roccaforti scavate nel granito delle Alpi, imperniate sui tre complessi fortificati del San Gottardo (Festung Gotthard), di Saint-Maurice (Festung Saint-Maurice) e di Sargans (Festung Sargans), tenendo sotto tiro i valichi e le gallerie transalpine già minate.',
    type: 'heavy',
    color: '#a83232',
    coordinates: [
      [7.00, 46.22], // Saint-Maurice / Bassa valle del Rodano
      [7.62, 46.40], // Gemmipass / Kandersteg
      [8.56, 46.55], // San Gottardo (Airolo / Passo del San Gottardo)
      [8.67, 46.66], // Andermatt / Passo dell'Oberalp
      [9.10, 46.77], // Disentis / Valle del Reno Anteriore
      [9.44, 47.05], // Sargans / Valle del Reno
    ],
    keyForts: [
      { name: 'Festung Saint-Maurice', coords: [7.00, 46.22], desc: 'Forti Cindey, Dailly e Savatan: sbarramento della gola del Rodano e cardine occidentale del Ridotto a guardia dell\'accesso al Vallese.' },
      { name: 'Festung Gotthard', coords: [8.56, 46.55], desc: 'Forti Hospiz, Sasso da Pigna, San Carlo e Gütsch: cuore nevralgico della difesa alpina svizzera con batterie corazzate scavate nella roccia.' },
      { name: 'Festung Sargans', coords: [9.44, 47.05], desc: 'Forti Magletsch, Schollberg e Kastels: perno orientale del Ridotto a sbarramento della valle del Reno contro le divisioni del Terzo Reich.' },
      { name: 'Fortezza di Crestawald', coords: [9.42, 46.57], desc: 'Opera fortificata a sbarramento del Passo del San Bernardino verso il Grigioni e il Ticino.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'limmatstellung_ch',
    name: 'Linea della Limmat (Limmatstellung)',
    nation: 'Svizzera',
    builder: 'Generale Henri Guisan / Esercito Svizzero',
    description:
      'Linea difensiva campale e fortificata approntata a partire dall\'autunno 1939 dall\'esercito svizzero lungo il corso dei fiumi Aare e Limmat, del Lago di Zurigo e del Linth per contenere un attacco corazzato tedesco proveniente dal Reno e proteggere i centri industriali della Svizzera settentrionale, prima dell\'arretramento generale nel Ridotto Alpino.',
    type: 'medium',
    color: '#8b4513',
    coordinates: [
      [8.21, 47.48], // Brugg / confluenza Aare-Limmat
      [8.31, 47.48], // Baden
      [8.42, 47.41], // Dietikon
      [8.54, 47.37], // Zurigo / Lago di Zurigo
      [8.82, 47.22], // Rapperswil / Diga del lago
      [9.00, 47.14], // Piana della Linth / Walensee
      [9.44, 47.05], // Sargans
    ],
    keyForts: [
      { name: 'Sbarramento dell\'Aare a Brugg', coords: [8.21, 47.48], desc: 'Fossati anticarro e casematte d\'arresto alla confluenza dei fiumi Aare, Reuss e Limmat.' },
      { name: 'Posizione fortificata di Dietikon-Zurigo', coords: [8.42, 47.41], desc: 'Centinaia di bunker in calcestruzzo a protezione della periferia e delle arterie ferroviarie zurighesi.' },
      { name: 'Sbarramento della Piana della Linth', coords: [8.96, 47.19], desc: 'Casematte e canali allagabili tra il Lago di Zurigo e il Walensee per bloccare l\'avanzata verso le Prealpi.' },
    ],
    activeSteps: [5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },

  // --- REGNO D'ITALIA (Vallo Alpino del Littorio) ---
  {
    id: 'vallo_alpino_occidentale',
    name: 'Vallo Alpino Occidentale (Frontiera delle Alpi)',
    nation: 'Regno d\'Italia',
    builder: 'Genio Militare / Regio Esercito Italiano',
    description:
      'Imponente sistema difensivo permanente scavato nel granito lungo i 500 km di frontiera alpina con la Francia, dal Piccolo San Bernardo fino a Ventimiglia. Articolato in Centri di Resistenza, capisaldi in caverna e batterie corazzate d\'alta quota. Perno leggendario fu la Batteria dello Chaberton a 3.130 metri (la "Fortezza delle Nubi"), forte di 8 torri corazzate girevoli armate di cannoni da 149/35, che duellò il 21 giugno 1940 contro i mortai pesanti francesi prima dell\'armistizio di Villa Incisa.',
    type: 'heavy',
    color: '#556b2f',
    coordinates: [
      [6.88, 45.68], // Piccolo San Bernardo / Thuile
      [6.90, 45.26], // Moncenisio / Malamot / Varisello
      [6.70, 45.08], // Bardonecchia / Forte Bramafam
      [6.75, 44.96], // Monte Chaberton (3.130 m) / Claviere
      [6.73, 44.93], // Colle del Monginevro
      [6.90, 44.42], // Colle della Maddalena / Larche
      [7.56, 44.15], // Colle di Tenda
      [7.52, 43.87], // Val Roia / Olivetta San Michele
      [7.53, 43.78], // Ventimiglia / Balzi Rossi
    ],
    keyForts: [
      { name: 'Batteria dello Chaberton (3.130 m)', coords: [6.75, 44.96], desc: 'La "Fortezza delle Nubi": la batteria corazzata più alta d\'Europa (8 torri girevoli con cannoni da 149/35) a dominare Briançon e la valle della Durance.' },
      { name: 'Forte Bramafam e Sbarramento di Bardonecchia', coords: [6.70, 45.08], desc: 'Caposaldo di comando e sbarramento ferroviario della galleria del Frejus e del Colle della Scala.' },
      { name: 'Sbarramento del Moncenisio', coords: [6.90, 45.26], desc: 'Batterie in caverna del Forte Malamot, Ronce e Varisello a protezione della discesa verso la Val di Susa.' },
      { name: 'Sbarramento di Ventimiglia e Balzi Rossi', coords: [7.53, 43.78], desc: 'Casematte e fossati anticarro a controllo della costa ligure e della via Aurelia.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'vallo_alpino_orientale',
    name: 'Vallo Alpino Orientale (Frontiera Giulia e del Carnaro)',
    nation: 'Regno d\'Italia',
    builder: 'Genio Militare / Regio Esercito Italiano',
    description:
      'Linea difensiva permanente in caverna estesa lungo la frontiera italo-jugoslava dal Passo del Predil e Tarvisio fino a Fiume e al Golfo del Quarnaro. Costituita da opere sotterranee in calcestruzzo armato, cupole d\'acciaio e sbarramenti a protezione delle Grotte di Postumia, del Monte Nevoso e delle valli dell\'Isonzo.',
    type: 'medium',
    color: '#4f5d34',
    coordinates: [
      [13.62, 46.52], // Tarvisio / Coccau
      [13.57, 46.42], // Passo del Predil
      [13.73, 46.18], // Tolmino / Canale d'Isonzo
      [14.14, 45.93], // Circhina / Hotedršica
      [14.21, 45.77], // Postumia Grotte / Bivio San Pietro
      [14.45, 45.58], // Monte Nevoso (Snežnik)
      [14.44, 45.33], // Fiume (Rijeka) / Abbazia
    ],
    keyForts: [
      { name: 'Sbarramento di Sella Predil', coords: [13.57, 46.42], desc: 'Opere corazzate d\'arresto tra la Val Canale e la conca di Plezzo.' },
      { name: 'Sbarramento di Postumia', coords: [14.21, 45.77], desc: 'Bunker d\'arresto sulla strada maestra e sulla ferrovia Trieste-Lubiana.' },
      { name: 'Piazza di Fiume e Monte Calvario', coords: [14.44, 45.33], desc: 'Cintura fortificata a protezione dell\'enclave del Carnaro e del porto mercantile.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'maginot_alpine',
    name: 'Linea Maginot Alpina (Secteurs Fortifiés des Alpes)',
    nation: 'Francia',
    builder: 'Armée des Alpes (Général René Olry) / Repubblica Francese',
    description:
      'Complesso fortificato alpino scaglionato tra la Savoia, il Delfinato e le Alpi Marittime fino al Mediterraneo (Mentone). Munito di formidabili opere in caverna (ouvrages), respinse con successo l\'offensiva del Regio Esercito nel giugno 1940.',
    type: 'heavy',
    color: '#3f5d8a',
    coordinates: [
      [6.95, 45.68], // Bourg-Saint-Maurice / Piccolo San Bernardo
      [6.72, 45.20], // Modane / Maurienne (Ouvrage Saint-Gobain)
      [6.63, 44.90], // Briançon / Monginevro / Janus (di fronte allo Chaberton)
      [6.85, 44.45], // Ubaye / Tournoux / Saint-Ours
      [7.05, 44.18], // Tinée / Isola
      [7.28, 43.90], // Vésubie / Gordolon
      [7.48, 43.88], // Sospel / Bevera (Ouvrage Saint-Roch)
      [7.44, 43.76], // Mont Agel / Peille
      [7.51, 43.76], // Roquebrune-Cap-Martin (Ouvrage Cap Martin / Golfo di Mentone)
    ],
    keyForts: [
      { name: 'Ouvrage du Janus (Briançon)', coords: [6.71, 44.93], desc: 'Opera d\'alta quota del settore del Delfinato a 2.540 m; neutralizzò le torri dello Chaberton con mortai d\'assedio Schneider da 280 mm.' },
      { name: 'Ouvrage Saint-Gobain (Modane)', coords: [6.72, 45.20], desc: 'Grosso sbarramento in caverna a protezione della ferrovia internazionale del Moncenisio/Frejus.' },
      { name: 'Ouvrage Saint-Roch (Sospel)', coords: [7.45, 43.88], desc: 'Fortezza corazzata a quattro blocchi a controllo del colle di Braus e della valle della Bevera.' },
      { name: 'Ouvrage de Mont Agel (Peille)', coords: [7.42, 43.77], desc: 'Perno d\'artiglieria pesante del settore Alpi Marittime a 1.140 m a dominare il Principato di Monaco e la costa ligure.' },
      { name: 'Ouvrage Cap Martin (Menton)', coords: [7.48, 43.75], desc: 'Opera costiera avanzata a Roquebrune-Cap-Martin; bloccò l\'avanzata della divisione Cosseria lungo la litoranea dei Balzi Rossi.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7],
  },
  {
    id: 'rupnik_line',
    name: 'Linea Rupnik (Rupnikova linija)',
    nation: 'Jugoslavia',
    builder: 'Generale Leon Rupnik / Regno di Jugoslavia',
    description:
      'Complesso fortificato di sbarramento montano e casematte in cemento armato costruito dal Regno di Jugoslavia a partire dal 1937 lungo la frontiera di Rapallo per contrastare una possibile invasione dal Vallo Alpino italiano. Si estendeva dal Monte Tricorno (Triglav) attraverso Žiri e le valli della Carniola fino a Fiume.',
    type: 'medium',
    color: '#d4883b',
    coordinates: [
      [13.84, 46.38], // Triglav / Valle dell'Isonzo
      [14.02, 46.20], // Bohinj / Soriška Planina
      [14.11, 46.12], // Blegoš
      [14.11, 46.05], // Žiri
      [14.19, 45.96], // Logatec
      [14.28, 45.85], // Rakek / Cerknica
      [14.38, 45.62], // Sviščaki / Snežnik
      [14.42, 45.45], // Klana / Kastav (sopra Fiume)
    ],
    keyForts: [
      { name: 'Forte Blegoš', coords: [14.11, 46.12], desc: 'Opera corazzata sotterranea a quota 1.562 m con osservatorio panoramico a controllo delle valli di Poljane e Selca.' },
      { name: 'Sbarramento di Žiri', coords: [14.11, 46.05], desc: 'Fitta rete di bunker d\'arresto anticarro e nidi di mitragliatrici a protezione del corridoio verso Lubiana.' },
      { name: 'Sbarramento di Logatec / Hotedršica', coords: [14.19, 45.96], desc: 'Casematte e trincee blindate a presidio della strada maestra Lubiana-Trieste.' },
      { name: 'Fortificazioni di Klana', coords: [14.38, 45.45], desc: 'Sbarramento meridionale a ridosso dell\'enclave italiana di Fiume.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8],
  },
  {
    id: 'carol_line',
    name: 'Linea Carol II (Linia Carol al II-lea)',
    nation: 'Romania',
    builder: 'Re Carol II / Maresciallo Ion Antonescu / Regno di Romania',
    description:
      'Cintura difensiva fortificata edificata tra il 1939 e il 1940 lungo la frontiera occidentale della Romania per bloccare una potenziale invasione ungherese verso la Transilvania. Comprendeva oltre 320 casematte in calcestruzzo armato, fossati anticarro allagati e sbarramenti fluviali da Satu Mare a Timișoara (settore settentrionale ceduto all\'Ungheria nell\'agosto 1940 col Secondo Arbitrato di Vienna).',
    type: 'medium',
    color: '#3488aa',
    coordinates: [
      [22.88, 47.79], // Satu Mare (Valle del Someș)
      [22.47, 47.68], // Carei
      [21.93, 47.05], // Oradea (Crișul Repede)
      [21.60, 46.75], // Salonta
      [21.31, 46.18], // Arad (Fiume Mureș)
      [21.23, 45.75], // Timișoara (Banato romeno)
    ],
    keyForts: [
      { name: 'Piazzaforte di Satu Mare', coords: [22.88, 47.79], desc: 'Blocco settentrionale di casematte a guardia dell\'accesso alla valle del Someș.' },
      { name: 'Sbarramento d\'Arresto di Oradea', coords: [21.93, 47.05], desc: 'Complesso di bunker d\'artiglieria e fossati anticarro a difesa del principale asse ferroviario transilvano.' },
      { name: 'Forte Mureș / Arad', coords: [21.31, 46.18], desc: 'Sbarramento fortificato fluviale sulla sponda del fiume Mureș.' },
    ],
    activeSteps: [3, 4, 5, 80, 6],
  },
  {
    id: 'sarny_fortified_area',
    name: 'Settore Fortificato di Sarny (Rejon Umocniony Sarny)',
    nation: 'Polonia',
    builder: 'Korpus Ochrony Pogranicza (KOP) / Rzeczpospolita Polska',
    description:
      'Baluardo difensivo avanzato eretto tra il 1936 e il 1939 lungo il fiume Słucz e le paludi della Volinia e del Polesie per sbarrare il varco strategico verso l\'interno della Polonia. Costituito da circa 170 bunker in calcestruzzo armato pesante con cupole d\'acciaio corazzate e casematte d\'artiglieria. Dal 17 al 20 settembre 1939 i battaglioni del KOP opposero una disperata ed eroica resistenza all\'avanzata della 60ª Divisione Fucilieri dell\'Armata Rossa.',
    type: 'heavy',
    color: '#d97736',
    coordinates: [
      [26.60, 51.52], // Dąbrowica
      [26.65, 51.33], // Sarny
      [26.72, 51.15], // Tynne
      [26.78, 51.02], // Berducha
      [26.75, 50.85], // Berezne
      [27.05, 50.62], // Korzec
    ],
    keyForts: [
      { name: 'Schron Bojowy Tynne (Bunker Tynne)', coords: [26.72, 51.15], desc: 'Caposaldo pesante del Reggimento KOP "Sarny" guidato dal tenente Jan Bołbott, che resistette fino all\'ultimo uomo contro l\'Armata Rossa venendo fatto saltare con le cariche da demolizione.' },
      { name: 'Piazzaforte Ferroviaria di Sarny', coords: [26.62, 51.33], desc: 'Nodo di scambio ferroviario blindato con postazioni anticarro, trincee comunicanti e comando del settore fortificato.' },
      { name: 'Caposaldo Berducha', coords: [26.78, 51.02], desc: 'Complesso di casematte corazzate a sbarramento delle vie di penetrazione fluviale lungo il corso dello Słucz.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5],
  },
  {
    id: 'twierdza_brzesc',
    name: 'Fortezza di Brześć (Twierdza Brześć nad Bugiem)',
    nation: 'Polonia',
    builder: 'Rzeczpospolita Polska / Gen. Konstanty Plisowski',
    description:
      'Monumentale piazzaforte ottocentesca modernizzata dall\'esercito polacco alla confluenza del Muchawiec nel Bug. Dotata di una vasta cittadella centrale e quattro forti corazzati. Dal 14 al 17 settembre 1939 resistette strenuamente all\'assalto del XIX Corpo d\'Armata corazzato di Heinz Guderian, prima che la guarnigione evacuasse a sud e la città fosse consegnata ai sovietici del generale Krivoshein nella storica parata congiunta nazi-sovietica del 22 settembre.',
    type: 'heavy',
    color: '#bf3b3b',
    coordinates: [
      [23.64, 52.12], // Fort Kobryński
      [23.66, 52.08], // Cytadela Centrale
      [23.63, 52.06], // Fort Terespolski
      [23.67, 52.05], // Fort Wołyński
    ],
    keyForts: [
      { name: 'Cytadela Brzeska', coords: [23.66, 52.08], desc: 'Cuore della fortezza difeso dal generale Konstanty Plisowski contro gli attacchi combinati della 20ª Divisione Motorizzata e della 10ª Panzerdivision.' },
      { name: 'Fort Kobryński', coords: [23.65, 52.11], desc: 'Settore settentrionale teatro di sanguinosi combattimenti ravvicinati contro i genieri d\'assalto della Wehrmacht nel settembre 1939.' },
      { name: 'Fort Terespolski', coords: [23.62, 52.07], desc: 'Testa di ponte occidentale sul Bug che permise l\'evacuazione notturna dei difensori polacchi rimasti.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5],
  },
  {
    id: 'mareth_line',
    name: 'Linea Mareth (Ligne Mareth)',
    nation: 'Francia / Tunisia',
    builder: 'Général Georges Catroux / Armée de Terre (1936-1939)',
    description:
      'Imponente complesso difensivo fortificato in calcestruzzo armato eretto dalla Francia nel sud della Tunisia per sbarrare un\'eventuale invasione corazzata fascista proveniente dalla Libia italiana (Quarta Sponda). Conosciuta come la "Maginot del Deserto", si snodava per 45 km dal Golfo di Gabès attraverso l\'Uadi Zigzaou e la gola di Ksar El Hallouf fino ai monti del Dahar.',
    type: 'heavy',
    color: '#4c6a9c',
    coordinates: [
      [10.35, 33.68], // Golfo di Gabès / Mareth Plage
      [10.28, 33.60], // Mareth (Centro di comando)
      [10.22, 33.52], // Wadi Zigzaou
      [10.15, 33.42], // Ksar El Hallouf
      [10.05, 33.35], // Altopiano del Dahar (Beni Kheddache)
    ],
    keyForts: [
      { name: 'Caposaldo di Ksar El Hallouf', coords: [10.15, 33.42], desc: 'Opera fortificata pesante in caverna e calcestruzzo a sbarramento della gola montana verso Médenine.' },
      { name: 'Bastione dell\'Uadi Zigzaou', coords: [10.22, 33.52], desc: 'Profondo letto fluviale secco trasformato in imponente fossato anticarro con casematte d\'artiglieria a tiro incrociato.' },
      { name: 'Ridotta Costiera di Mareth', coords: [10.35, 33.68], desc: 'Postazioni corazzate e sbarramenti di mine a protezione del fianco marittimo della linea sul Golfo di Gabès.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'frontier_wire_libya',
    name: 'Reticolato di Frontiera Italo-Egiziano & Ridotta Capuzzo (Frontier Wire)',
    nation: 'Regno d\'Italia / Libia',
    builder: 'Generale Rodolfo Graziani / Regio Esercito Italiano (1931-1934 / 1939-1940)',
    description:
      'Imponente barriera fortificata e reticolato di filo spinato continuo steso dall\'Italia per oltre 270 km lungo la frontiera tra la Libia Italiana (Cirenaica) e il Regno d\'Egitto, dal Mar Mediterraneo (Bardia/Ridotta Capuzzo) fino all\'Oasi di Giarabub. Costellato di capisaldi blindati, ridotte d\'artiglieria e postazioni campali, fu l\'epicentro dei primi scontri tra il Regio Esercito e le forze corazzate del Western Desert Force britannico (7th Armoured Division / "Desert Rats") nel giugno 1940 e base di partenza dell\'avanzata su Sidi Barrani nel settembre 1940.',
    type: 'medium',
    color: '#6f7a3f',
    coordinates: [
      [25.09, 31.60], // Bardia (Sbocco a mare)
      [25.05, 31.58], // Ridotta Capuzzo
      [25.04, 31.42], // Musaid / Passo di Halfaya
      [25.03, 30.82], // Fort Maddalena
      [24.95, 30.25], // Pozzo di Bir Sheferzen
      [24.85, 29.75], // Oasi di Giarabub
    ],
    keyForts: [
      { name: 'Ridotta Capuzzo', coords: [25.05, 31.58], desc: 'Celebre piazzaforte quadrangolare italo-libica con mura merlate, torrette per mitragliatrici e cannoni, contesa duramente a partire dall\'11 giugno 1940 dall\'11th Hussars britannico.' },
      { name: 'Forte Maddalena', coords: [25.03, 30.82], desc: 'Presidio fortificato avanzato della Guardia alla Frontiera e dei battaglioni sahariani nel deserto cirenaico.' },
      { name: 'Piazzaforte dell\'Oasi di Giarabub', coords: [24.85, 29.75], desc: 'Roccaforte meridionale della Cirenaica dotata di trincee e postazioni d\'artiglieria, santuario della confraternita dei Senussi e sede dell\'eroica resistenza del maggiore Castagna.' },
    ],
    activeSteps: [0, 1, 2, 3, 4, 5, 80, 6, 7, 81, 8, 9],
  },

  // ================= SCANDINAVIA (1936-1940) =================
  {
    id: 'oscarsborg_fortress',
    name: 'Fortezza di Oscarsborg (Drøbaksundet)',
    nation: 'Norvegia',
    builder: 'Regno di Norvegia (Colonnello Birger Eriksen)',
    description:
      'Fortezza marittima strategica posta nella strozzatura di Drøbak sull\'Oslofjord. Il 9 aprile 1940 aprì il fuoco a bruciapelo con i cannoni Krupp da 28 cm ("Moses" e "Aron") e siluri sottomarini, affondando l\'incrociatore pesante tedesco Blücher e salvando il Re e le riserve auree della Banca di Norvegia.',
    type: 'heavy',
    color: '#708a9e',
    coordinates: [
      [10.60, 59.72],
      [10.63, 59.68],
      [10.62, 59.66],
      [10.61, 59.64],
    ],
    keyForts: [
      { name: 'Oscarsborg Hovedfort (Kaholmen)', coords: [10.61, 59.67], desc: 'Batteria principale con cannoni pesanti da 28 cm Krupp e stazione lanciasiluri ipogea sommersa.' },
      { name: 'Kopås batteri', coords: [10.64, 59.68], desc: 'Batteria d\'appoggio rapido da 15 cm a protezione del passaggio est.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'boden_fortress',
    name: 'Fortezza di Boden (Boden fästning — Il Baluardo del Ferro)',
    nation: 'Svezia',
    builder: 'Regno di Svezia (Ingegneria Reale Svedese)',
    description:
      'Colossale complesso difensivo ipogeo scavato nel granito del Norrbotten, armato di torrette corazzate Bofors a scomparsa per proteggere le strategiche miniere di minerale di ferro di Kiruna e Gällivare e la ferrovia Malmbanan.',
    type: 'heavy',
    color: '#3b6b82',
    coordinates: [
      [21.65, 65.85],
      [21.72, 65.82],
      [21.75, 65.78],
      [21.68, 65.75],
      [21.58, 65.78],
      [21.65, 65.85],
    ],
    keyForts: [
      { name: 'Rödbergsfortet', coords: [21.68, 65.82], desc: 'Il più grande forte ipogeo d\'artiglieria pesante in caverna granitica armato di cannoni da 15 cm.' },
      { name: 'Degerbergsfortet', coords: [21.64, 65.84], desc: 'Forte corazzato a sbarramento della ferrovia verso Luleå e la costa.' },
    ],
    activeSteps: [0, 77, 78, 1, 2, 79, 3, 4, 5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'hegra_fortress',
    name: 'Fortezza di Hegra (Ingstadkleiven fort)',
    nation: 'Norvegia',
    builder: 'Maggiore Hans Reidar Holtermann / Norvegia',
    description:
      'Fortezza montana nel Trøndelag a presidio della linea ferroviaria verso la Svezia. Nell\'aprile-maggio 1940, 250 volontari norvegesi resistettero a un feroce assedio tedesco e a continui raid della Luftwaffe fino al 5 maggio 1940.',
    type: 'medium',
    color: '#5b7385',
    coordinates: [
      [11.12, 63.45],
      [11.18, 63.46],
      [11.22, 63.47],
    ],
    keyForts: [
      { name: 'Ingstadkleiven Hovedverk', coords: [11.16, 63.46], desc: 'Opere sotterranee armate di cannoni Armstrong da 10,5 cm e 7,5 cm su affusto a scomparsa.' },
    ],
    activeSteps: [5], // Campagna di Norvegia 1940
  },
  {
    id: 'skanelinjen',
    name: 'Linea di Scania (Skånelinjen / Per Albin-linjen)',
    nation: 'Svezia',
    builder: 'Generale Archibald Douglas / Primo Ministro Per Albin Hansson',
    description:
      'Linea difensiva costiera di oltre 1.000 bunker in cemento armato, sbarramenti anticarro e nidi di mitragliatrici costruita tra il 1939 e il 1940 lungo tutta la costa della Scania per sventare qualsiasi sbarco d\'invasione tedesca.',
    type: 'medium',
    color: '#4a6f87',
    coordinates: [
      [12.52, 56.28], // Kullen
      [12.68, 56.05], // Helsingborg (Øresund)
      [12.85, 55.85], // Landskrona
      [12.98, 55.60], // Malmö
      [12.85, 55.40], // Falsterbo / Skanör
      [13.15, 55.37], // Trelleborg
      [13.82, 55.42], // Ystad
      [14.35, 55.55], // Simrishamn
      [14.30, 55.95], // Åhus
    ],
    keyForts: [
      { name: 'Batteri Helsingborg', coords: [12.68, 56.05], desc: 'Batterie pesanti d\'artiglieria a sbarramento della strozzatura dell\'Øresund verso la Danimarca occupata.' },
      { name: 'Skanör-Falsterbo Kustspärr', coords: [12.85, 55.40], desc: 'Sbarramento bunker e campi minati sulla punta sud-occidentale della Scania.' },
    ],
    activeSteps: [5, 80, 6, 7, 81, 8, 9, 10, 11, 82],
  },
  {
    id: 'salpa_line',
    name: 'Linea Salpa (Suomen Salpalinja — Il Baluardo Nazionale)',
    nation: 'Finlandia',
    builder: 'Maresciallo Carl Gustaf Emil Mannerheim / Generale Edvard Hanell',
    description:
      'Colossale linea difensiva permanente di oltre 1.200 km costruita a partire dalla primavera 1940 lungo il nuovo confine orientale scaturito dal Trattato di Mosca. Dotata di 728 bunker pesanti in cemento armato e oltre 350 km di sbarramenti anticarro costituiti da quattro file di massi granitici a dente di drago (kiviesterivi).',
    type: 'heavy',
    color: '#7f8a72',
    coordinates: [
      [27.60, 60.50], // Virolahti (Golfo di Finlandia)
      [27.52, 60.75], // Miehikkälä
      [27.75, 60.95], // Luumäki (Lago Kivijärvi)
      [28.25, 61.20], // Lappeenranta (Lago Saimaa)
      [28.75, 61.50], // Imatra / Ruokolahti
      [29.35, 61.85], // Punkaharju / Puruvesi
      [29.80, 62.45], // Joensuu
      [30.15, 63.30], // Lieksa (Lago Pielinen)
      [29.50, 64.15], // Kuhmo
      [29.25, 65.00], // Suomussalmi
      [29.10, 66.00], // Kuusamo
      [28.50, 66.75], // Kemijärvi
      [26.50, 69.25], // Inari / Jäämeri
    ],
    keyForts: [
      { name: 'Bunker Pesanti di Miehikkälä', coords: [27.52, 60.75], desc: 'Casematte corazzate con cannoni anticarro da 45 mm, postazioni mitragliatrici Maxim e ricoveri truppa sotterranei per 40 uomini.' },
      { name: 'Sbarramento Granitico di Luumäki', coords: [27.75, 60.95], desc: 'Quattro file ininterrotte di monoliti granitici da 3 tonnellate ciascuno posizionati per bloccare i carri armati pesanti sovietici.' },
      { name: 'Caposaldo di Joensuu & Pielisjoki', coords: [29.80, 62.45], desc: 'Opere d\'arresto fluviali e bunker d\'artiglieria a protezione del corridoio della Carelia Settentrionale.' },
    ],
    activeSteps: [6, 7, 81, 8, 9, 10, 11, 82], // Costruita a partire dalla primavera 1940 e presidiata
  },
  {
    id: 'mozhaysk_line',
    name: 'Linea di Difesa di Možajsk / Cintura di Mosca (MZO)',
    nation: 'URSS',
    builder: 'Comando Fronte Occidentale (Žukov) & Popolazione di Mosca (GKO)',
    description:
      'Imponente sistema fortificato campale su più fasce difensive allestito nell\'autunno-inverno 1941 per sbarrare l\'avanzata delle armate corazzate tedesche (Operazione Tifone) verso Mosca. Comprendeva la Linea di Možajsk (Volokolamsk - Možajsk - Malojaroslavec - Kaluga), centinaia di bunker in cemento armato, trincee anticarro e la Zona di Difesa di Mosca (MZO). Respinse l\'Operazione Tifone e fu la base di lancio della controffensiva sovietica del 5 dicembre 1941.',
    type: 'heavy',
    color: '#d9534f',
    coordinates: [
      [35.95, 56.03], // Volokolamsk
      [36.02, 55.50], // Možajsk / Borodino
      [36.50, 55.01], // Malojaroslavec
      [36.25, 54.52], // Kaluga (Fiume Oka)
      [37.60, 54.20], // Tula (Perno meridionale difeso dal Gen. Boldin)
    ],
    keyForts: [
      { name: 'Caposaldo di Možajsk & Campo di Borodino', coords: [36.02, 55.50], desc: 'Settore dell\'eroica resistenza della 32ª Divisione fucilieri di Polosuchin contro la 10ª Panzerdivision.' },
      { name: 'Baluardo Corazzato di Tula', coords: [37.60, 54.20], desc: 'Roccaforte operaia e anticarro che bloccò l\'accerchiamento meridionale del 2º Gruppo Corazzato di Guderian.' },
      { name: 'Sbarramento di Volokolamsk', coords: [35.95, 56.03], desc: 'Trincee e cannoni anticarro della 316ª Divisione di Panfilov lungo l\'autostrada per Mosca.' },
    ],
    activeSteps: [9, 10, 11, 82],
  },
  {
    id: 'kaur_leningrad_line',
    name: 'Distretto Fortificato Careliano & Cintura di Leningrado (KaUR / Pulkovo)',
    nation: 'URSS',
    builder: 'Comando Fronte di Leningrado / Flotta del Baltico / Popolazione Civile',
    description:
      'Cintura difensiva titanica a protezione di Leningrado assediata (settembre 1941). A nord il Settore Fortificato Careliano (KaUR) bloccò l\'avanzata finlandese sulla vecchia frontiera del 1939; a sud la Linea dell\'Ižora, Kronštadt e le difese d\'artiglieria navale di Pulkovo respinsero il Gruppo d\'Armate Nord tedesco.',
    type: 'heavy',
    color: '#b04540',
    coordinates: [
      [29.85, 60.35], // Beloostrov / Sestroreck (KaUR sul Golfo di Finlandia)
      [30.15, 60.28], // Lembolovo (Settore centrale KaUR)
      [30.45, 60.25], // Fiume Neva / Sponda del Ladoga
      [30.30, 59.78], // Alture di Pulkovo (Cintura meridionale)
      [30.60, 59.75], // Distretto Fortificato di Ižora / Kolpino
    ],
    keyForts: [
      { name: 'Caposaldo KaUR di Sestroreck', coords: [29.95, 60.28], desc: 'Bunker pesanti e torrette corazzate a sbarramento della ferrovia e della strada costiera contro le forze finlandesi.' },
      { name: 'Alture di Pulkovo', coords: [30.32, 59.77], desc: 'Baluardo strategico dell\'artiglieria navale della Flotta del Baltico che impedì ai cannoni d\'assedio tedeschi di conquistare la città.' },
      { name: 'Forte Krasnaja Gorka', coords: [29.35, 59.97], desc: 'Gigantesche batterie costiere da 305 mm a protezione della sacca di Oranienbaum sul Golfo di Finlandia.' },
    ],
    activeSteps: [9, 10, 11, 82],
  },
  {
    id: 'el_alamein_line',
    name: 'Linea di El Alamein & Cresta di Alam el Halfa (Stretta di Qattara)',
    nation: 'Regno Unito / Commonwealth',
    builder: '8th Army (Gen. Claude Auchinleck / Ten. Gen. Bernard Montgomery)',
    description:
      'L\'unica posizione difensiva nel Deserto Occidentale egiziano non aggirabile a sud dai mezzi corazzati grazie all\'invalicabile Depressione di Qattara. Lunga 60 km dal Mar Mediterraneo (stazione di El Alamein e Tell el Eisa) attraverso la cresta di Ruweisat e la cresta fortificata di Alam el Halfa fino a Qaret el Himeimat: con i suoi immensi "Giardini del Diavolo" (campi minati), "box" fortificati e sbarramenti anticarro, arrestò la Panzerarmee Afrika di Rommel nel luglio-agosto 1942 a soli 100 km da Alessandria.',
    type: 'heavy',
    color: '#3d7848',
    coordinates: [
      [28.95, 30.84], // El Alamein / Tell el Eisa (Mediterraneo)
      [29.02, 30.65], // Cresta di Miteiriya & Ruweisat Ridge
      [29.18, 30.62], // Cresta di Alam el Halfa (Quota 132)
      [29.08, 30.48], // Bab el Qattara / Depressione di Deir elinda
      [28.98, 30.35], // Qaret el Himeimat (Bordo della Depressione di Qattara)
    ],
    keyForts: [
      { name: 'Box di El Alamein & Tell el Eisa', coords: [28.95, 30.84], desc: 'Perno costiero fortificato presidiato dalla 1ª Divisione Sudafricana e dalla 9ª Divisione Australiana lungo la ferrovia per Alessandria.' },
      { name: 'Cresta di Ruweisat (Ruweisat Ridge)', coords: [29.02, 30.65], desc: 'Dorsale rocciosa centrale al cuore dei feroci scontri della Prima Battaglia di El Alamein (luglio 1942) tra carri dell\'Asse, divisioni indiane e neozelandesi.' },
      { name: 'Cresta Fortificata di Alam el Halfa', coords: [29.18, 30.62], desc: 'Perno difensivo arretrato presidiato dalla 44ª Divisione britannica e dai carri Grant interrati che infranse l\'ultimo assalto corazzato di Rommel (30 agosto - 5 settembre 1942).' },
    ],
    activeSteps: [10],
  },
  {
    id: 'stalingrad_volga_line',
    name: 'Anello Difensivo di Stalingrado & Fronte del Volga (Stalingradskij Obvod)',
    nation: 'URSS',
    builder: 'Fronte di Stalingrado (62ª e 64ª Armata) & Comitato di Difesa Urbano (A. S. Čujanov)',
    description:
      'Complesso di quattro anelli fortificati concentrici (Esterno, Medio, Interno e Urbano — Obvody "O", "S", "V", "G") per oltre 2.500 km di trincee, fossati anticarro e capisaldi industriali edificati tra il Don e il Volga. Il 23 agosto 1942 il XIV Corpo Panzer tedesco raggiunse il Volga a Rynok a nord della città, mentre a fine agosto la 4ª Armata Panzer di Hoth sfondò ad Abganerovo da sud. Sotto la vigenza dell\'Ordine N. 227 di Stalin ("Né un passo indietro!"), la 62ª Armata sovietica (guidata dal Ten. Gen. Anton Lopatin e, dalla battaglia urbana di settembre, dal Gen. Vasilij Čujkov) e la 64ª Armata del Gen. Šumilov difendono i perimetri d\'accesso e i colossi industriali lungo la sponda del Volga.',
    type: 'heavy',
    color: '#d9534f',
    coordinates: [
      [44.62, 48.83], // Rynok / Spartakovka (Riva del Volga a nord)
      [44.58, 48.79], // Fabbrica di Trattori Dzeržinskij (STZ) & Barrikady
      [44.54, 48.74], // Collina di Mamajev Kurgan (Quota 102,0)
      [44.51, 48.70], // Stazione Centrale, Casa di Pavlov & Imbarcadero sul Volga
      [44.43, 48.59], // Silo Granario & Beketovka
      [44.55, 48.51], // Krasnoarmejsk (Sbocco del futuro canale Volga-Don a sud)
    ],
    keyForts: [
      { name: 'Caposaldo di Rynok & Spartakovka (Corridoio Settentrionale)', coords: [44.62, 48.83], desc: 'Punto di contatto dove la 16ª Panzer-Division raggiunse il Volga il 23 agosto 1942; difeso all\'estremo dal 1077º Reggimento contraereo (giovani volontarie sovietiche che spararono ad alzo zero contro i panzer) e dagli operai armati della STZ.' },
      { name: 'Complesso Industriale STZ, Barrikady & Krasnyj Oktjabr\'', coords: [44.58, 48.79], desc: 'I colossali stabilimenti di trattori (STZ, produttori dei carri T-34), officine per cannoni (Barrikady) e acciaierie (Ottobre Rosso) fortificati per la difesa a oltranza.' },
      { name: 'Mamajev Kurgan (Quota 102,0)', coords: [44.54, 48.74], desc: 'Collina strategica dominante l\'intera città, la stazione ferroviaria e gli attraversamenti sul Volga, contesa metro per metro in sanguinosi assalti all\'arma bianca.' },
      { name: 'Imbarcadero Centrale e Traghetti sul Volga', coords: [44.52, 48.71], desc: 'Cordone ombelicale della difesa sovietica garantito dalla Flottiglia Militare del Volga (Contramm. Rogachev), indispensabile per il traghettamento continuo di munizioni, viveri e rinforzi sotto costante bombardamento aereo e d\'artiglieria.' },
      { name: 'Silo Granario & Beketovka (Caposaldo Sud della 64ª Armata)', coords: [44.43, 48.59], desc: 'Mastodontica torre granaria in cemento armato e perno difensivo meridionale retto dalla 64ª Armata del Gen. Šumilov contro la 4ª Armata Panzer di Hoth.' },
    ],
    activeSteps: [10],
  },
  {
    id: 'atlantic_wall_1942',
    name: 'Vallo Atlantico (Atlantikwall — Direttiva del Führer N. 40)',
    nation: 'Germania',
    builder: 'Organizzazione Todt & OB West (Feldm. Gerd von Rundstedt)',
    description:
      'Colossale sistema di fortificazioni costiere lungo le coste dell\'Europa occupata decretato da Hitler con la Direttiva N. 40 del 23 marzo 1942 dopo i raid dei Commandos britannici (Saint-Nazaire, Operazione Chariot, 28 marzo 1942). Articolato in Festungen portuali (porti-fortezza e bunker per U-Boot) e batterie pesanti sul Passo di Calais (Batteria Todt, Lindemann), respinse con gravi perdite alleate il grande sbarco anglo-canadese a Dieppe del 19 agosto 1942 (Operazione Jubilee).',
    type: 'heavy',
    color: '#707478',
    coordinates: [
      [3.22, 51.33],  // Zeebrugge / Ostenda
      [1.85, 50.95],  // Calais / Cap Gris-Nez (Batterie Todt & Lindemann)
      [1.61, 50.72],  // Boulogne-sur-Mer
      [1.08, 49.93],  // Dieppe (Teatro dell'Operazione Jubilee, 19 agosto 1942)
      [0.11, 49.49],  // Festung Le Havre
      [-1.62, 49.64], // Festung Cherbourg
      [-2.02, 48.65], // Festung Saint-Malo & Isole del Canale
      [-4.48, 48.39], // Festung Brest
      [-3.36, 47.75], // Festung Lorient
      [-2.21, 47.27], // Festung Saint-Nazaire (Teatro dell'Operazione Chariot, 28 marzo 1942)
    ],
    keyForts: [
      { name: 'Batterie Todt & Lindemann (Cap Gris-Nez / Calais)', coords: [1.58, 50.87], desc: 'Gigantesche casematte corazzate con cannoni navali da 380 mm e 406 mm puntate sullo Stretto di Dover.' },
      { name: 'Caposaldo Costiero di Dieppe (Widerstandsnest)', coords: [1.08, 49.93], desc: 'Falesie fortificate e bunker in cemento che il 19 agosto 1942 infransero il raid anfibio della 2ª Divisione Canadese (Operazione Jubilee).' },
      { name: 'Festung Saint-Nazaire & Chiusa Normandie', coords: [-2.21, 47.27], desc: 'Base U-Boot e grande bacino di carenaggio (Forme Joubert) assaltato dal cacciatorpediniere britannico HMS Campbeltown il 28 marzo 1942.' },
    ],
    activeSteps: [10, 11, 12, 13, 14, 82, 83],
  },
  {
    id: 'stalingrad_kessel_line',
    name: 'Perimetro della Sacca di Stalingrado (Kessel della 6ª Armata Tedesca)',
    nation: 'Germania / Asse',
    builder: '6. Armee (Generaloberst Friedrich Paulus) & 4. Panzerarmee',
    description:
      'Perimetro difensivo circolare lungo circa 170 km stretto d\'assedio da sette armate sovietiche (Fronti del Don e di Stalingrado) dopo la chiusura della tenaglia dell\'Operazione Uranus a Kalač-na-Donu (23 novembre 1942). Nel Kessel rimasero intrappolati oltre 250.000 soldati dell\'Asse (20 divisioni tedesche e 2 romene), riforniti solo parzialmente dal precario ponte aereo della Luftwaffe (aeroporti di Pitomnik e Gumrak).',
    type: 'heavy',
    color: '#333333',
    coordinates: [
      [43.60, 48.70], // Marinovka (vertice occidentale)
      [43.85, 48.85], // Vertyachy / Baburkin
      [44.20, 48.95], // Rynok / Spartakovka
      [44.55, 48.75], // Volga / Stalingrado centro
      [44.40, 48.50], // Beketovka / Tsybenko
      [43.90, 48.55], // Karpovka / Kravtsov
      [43.60, 48.70], // Marinovka
    ],
    keyForts: [
      { name: 'Aeroporto Principale di Pitomnik', coords: [44.18, 48.74], desc: 'Principale scalo d\'atterraggio per i rifornimenti aerei della Luftwaffe e l\'evacuazione dei feriti del Kessel.' },
      { name: 'Aeroporto Ausiliario di Gumrak', coords: [44.35, 48.78], desc: 'Base di riserva per gli Heinkel He 111 e Ju 52 e quartier generale avanzato della 6ª Armata.' },
      { name: 'Perno Difensivo di Marinovka', coords: [43.60, 48.70], desc: 'Settore occidentale della sacca presidiato dal 3º e 29º reggimento motorizzato contro il Fronte del Don sovietico.' },
    ],
    activeSteps: [11, 82],
  },
  {
    id: 'el_agheila_line',
    name: 'Linea Difensiva di El Agheila — Mersa el Brega (Stretta della Sirtica)',
    nation: 'Italia / Germania (Asse)',
    builder: 'Deutsch-Italienische Panzerarmee (Generalfeldmarschall Erwin Rommel)',
    description:
      'Stretta difensiva naturale e fortificata tra il Golfo della Sirte e le saline impraticabili (Sebcha di Chebira e Mugtaa) all\'estremità occidentale della Cirenaica. Dopo la ritirata da El Alamein e l\'abbandono di Tobruk e Bengasi (novembre 1942), Rommel attesta le provate divisioni dell\'Asse ("Ariete", "Trieste", "Littorio", 15ª e 21ª Panzer) su questa linea per sbarrare l\'avanzata dell\'8ª Armata di Montgomery verso Tripoli.',
    type: 'field',
    color: '#d9a74a',
    coordinates: [
      [19.57, 30.42], // Mersa el Brega (costa mediterranea)
      [19.26, 30.25], // El Agheila
      [19.05, 30.08], // Sebcha Mugtaa
      [18.80, 29.85], // Depressione desertica meridionale
    ],
    keyForts: [
      { name: 'Caposaldo Costiero di Mersa el Brega', coords: [19.57, 30.42], desc: 'Perno settentrionale fortificato a controllo della Via Balbia con estesi campi minati ("Devil\'s gardens").' },
      { name: 'Perno Difensivo di El Agheila', coords: [19.26, 30.25], desc: 'Quartier generale tattico e sbarramento carraio delle divisioni corazzate italo-tedesche.' },
      { name: 'Chiusura delle Saline (Sebcha di Chebira)', coords: [19.05, 30.08], desc: 'Bacini di sabbie mobili e depressioni salmastre che proteggevano il fianco meridionale dell\'Asse.' },
    ],
    activeSteps: [11],
  },
  {
    id: 'etna_quadrilateral_line',
    name: 'Quadrilatero Difensivo dell\'Etna (Linea San Fratello - Troina - Randazzo - Acireale - Catania)',
    nation: 'Italia / Germania (Asse)',
    builder: 'XIV. Panzerkorps (Gen. Hans-Valentin Hube) & 6ª Armata Italiana (Gen. Alfredo Guzzoni)',
    description:
      'Cintura fortificata naturale e di trincee campali scaglionata sulle pendici laviche dell\'Etna e lungo i rilievi dei Monti Nebrodi. Presidiata dalla Divisione corazzata paracadutisti Hermann Göring, dalla 15. Panzergrenadier, dalla 29. Panzergrenadier e dalla Divisione Livorno per bloccare l\'avanzata della 7ª Armata di Patton a nord (Troina/San Fratello) e dell\'8ª Armata di Montgomery a sud (Piana di Catania / Ponte Primosole), proteggendo la via di evacuazione verso lo Stretto di Messina.',
    type: 'field',
    color: '#d9534f',
    coordinates: [
      [14.60, 38.01], // San Fratello (costa tirrenica)
      [14.59, 37.78], // Troina
      [14.90, 37.91], // Randazzo (nodo settentrionale Etna)
      [15.16, 37.61], // Acireale (costa jonica)
      [15.08, 37.45], // Piana di Catania / Fiume Simeto (Ponte Primosole)
    ],
    keyForts: [
      { name: 'Rocca di Troina', coords: [14.59, 37.78], desc: 'Baluardo montano aspramente difeso dalla 15. Panzergrenadier contro la 1ª Divisione USA.' },
      { name: 'Nodo Stradale di Randazzo', coords: [14.90, 37.91], desc: 'Perno centrale di ritirata alle falde nord dell\'Etna.' },
      { name: 'Sbarramento del Ponte Primosole', coords: [15.08, 37.45], desc: 'Ponte sul Simeto a sud di Catania difeso dai paracadutisti tedeschi contro i parà britannici.' },
      { name: 'Batterie Costiere dello Stretto di Messina', coords: [15.55, 38.20], desc: 'Potente concentrazione di contraerea e artiglieria costiera a copertura dei traghetti di evacuazione.' },
    ],
    activeSteps: [12],
  },
  {
    id: 'gotenkopf_kuban_line',
    name: 'Gotenkopf-Stellung (Testa di Ponte del Kuban\' & Penisola di Taman\')',
    nation: 'Germania (Wehrmacht)',
    builder: '17. Armee (General der Gebirgstruppe Rudolf Konrad / Erwin Jaenecke)',
    description:
      'Linea fortificata ("Gotenkopf") trincerata lungo la penisola di Taman\' tra il Mar d\'Azov e il Mar Nero a est dello Stretto di Kerč\'. Costituita da una fitta trama di campi minati, fossati anticarro e capisaldi nei centri di Novorossijsk, Krymskaja e Temrjuk; permise alla 17ª Armata di resistere per mesi alle offensive sovietiche nel Caucaso fino all\'evacuazione in Crimea (Operazione Krimhild).',
    type: 'field',
    color: '#8b8f94',
    coordinates: [
      [37.38, 45.32], // Temrjuk (Mar d\'Azov)
      [37.78, 44.92], // Krymskaja
      [37.78, 44.72], // Novorossijsk (porto del Mar Nero)
    ],
    keyForts: [
      { name: 'Porto e Piazzaforte di Novorossijsk', coords: [37.78, 44.72], desc: 'Base navale del Mar Nero contesa casa per casa tra fanti di marina sovietici della "Malaja Zemlja" e Wehrmacht.' },
      { name: 'Snodo di Krymskaja', coords: [37.78, 44.92], desc: 'Perno logistico e ferroviario fortificato della Gotenkopf-Stellung.' },
      { name: 'Presidio Costiero di Temrjuk', coords: [37.38, 45.32], desc: 'Ancoraggio settentrionale della linea fortificata sul delta del Kuban\' e Mar d\'Azov.' },
    ],
    activeSteps: [12, 13],
  },
  {
    id: 'kursk_salient_defenses',
    name: 'Cinture Difensive del Saliente di Kursk (Fronte Centrale & Voronež)',
    nation: 'Unione Sovietica (Armata Rossa)',
    builder: 'Fronti Centrale, Voronež e della Steppa (Žukov, Rokossovskij, Vatutin)',
    description:
      'La più formidabile concentrazione difensiva campale della storia militare: 8 cinture fortificate scaglionate fino a 300 km in profondità, con oltre 500.000 mine anticarro e antiuomo (densità fino a 2.000 per km di fronte), trincee per 10.000 km e zone di sbarramento d\'artiglieria PAK-front sulle quali si è infranta la manovra tedesca Zitadelle a Prochorovka.',
    type: 'field',
    color: '#d9534f',
    coordinates: [
      [35.30, 52.30], // Settore settentrionale (fianco di Ponyri / Maloarchangel\'sk)
      [36.19, 51.73], // Kursk centro del saliente
      [36.83, 51.04], // Prochorovka
      [36.58, 50.60], // Settore meridionale (Belgorod / Tomarovka)
    ],
    keyForts: [
      { name: 'Nodo Fortificato di Ponyri', coords: [36.30, 52.32], desc: '"La Stalingrado di Kursk" a nord: caposaldo ferroviario dove la 9ª Armata di Model fu arrestata.' },
      { name: 'Campo di Battaglia Corazzato di Prochorovka', coords: [36.83, 51.04], desc: 'Scontro titanico del 12 luglio tra 1. SS-Panzerkorps e la 5ª Armata Corazzata delle Guardie di Rotmistrov.' },
      { name: 'Perno Difensivo di Obojan\'', coords: [36.28, 51.21], desc: 'Sbarramento anticarro che impedì alla 4ª Armata Panzer di raggiungere Kursk da sud.' },
    ],
    activeSteps: [12],
  },
  {
    id: 'volturno_line_1943',
    name: 'Linea del Volturno (Volturno-Stellung & Linea Viktor)',
    nation: 'Germania (Wehrmacht)',
    builder: 'Generalfeldmarschall Albert Kesselring / 10. Armee (Gen. von Vietinghoff)',
    description:
      'Prima linea difensiva campale allestita dalla Wehrmacht a sud di Roma per sbarrare l\'avanzata alleata dopo lo sbarco a Salerno e l\'insurrezione di Napoli. Corre dalla foce del fiume Volturno sul Tirreno attraverso Capua, le gole montane del Matese e Termoli sull\'Adriatico.',
    type: 'field',
    color: '#8b8f94',
    coordinates: [
      [13.95, 41.03], // Foce del Volturno (Castel Volturno)
      [14.21, 41.11], // Capua
      [14.37, 41.35], // Matese / Piedimonte d'Alife
      [14.99, 41.99], // Termoli (Adriatico)
    ],
    keyForts: [
      { name: 'Sbarramento Fluviale di Capua', coords: [14.21, 41.11], desc: 'Ponti minati e capisaldi d\'artiglieria a blocco della Via Appia e della ferrovia per Roma.' },
      { name: 'Bastione Montano del Matese', coords: [14.37, 41.35], desc: 'Trincee d\'alta quota e postazioni per mitragliatrici MG-42 dominanti la valle del Volturno.' },
      { name: 'Caposaldo Costiero di Termoli', coords: [14.99, 41.99], desc: 'Ancoraggio adriatico della linea, teatro di feroci contrattacchi della 16. Panzer-Division contro i commando britannici.' },
    ],
    activeSteps: [13],
  },
  {
    id: 'panther_wotan_line_1943',
    name: 'Ostwall — Linea Panther-Wotan sul Dniepr',
    nation: 'Germania (Wehrmacht)',
    builder: 'Generalfeldmarschall Erich von Manstein / Heeresgruppe Süd & Mitte',
    description:
      'Imponente barriera difensiva strategica voluta da Hitler lungo il grande corso del fiume Dniepr e la riva della Moločna per arrestare l\'offensiva generale dell\'Armata Rossa dopo la sconfitta di Kursk. Nonostante la poderosa barriera naturale dell\'alto argine destro, a fine settembre 1943 le avanguardie sovietiche sfondano la linea creando oltre 20 teste di ponte sulla riva occidentale.',
    type: 'field',
    color: '#a89d34',
    coordinates: [
      [31.05, 51.50], // Černigov / Desna
      [30.52, 50.45], // Kiev / Dniepr
      [31.46, 49.75], // Kanev / Bukrin
      [33.42, 49.07], // Kremenčuk
      [35.15, 47.85], // Zaporož'e
      [35.37, 46.85], // Linea Wotan (fiume Moločna / Melitopol')
    ],
    keyForts: [
      { name: 'Testa di Ponte di Bukrin', coords: [31.46, 49.75], desc: 'Spettacolare traversata d\'assalto del Dniepr a sud di Kiev con zattere e gommoni sotto il fuoco tedesco.' },
      { name: 'Piazzaforte Fluviale di Kremenčuk', coords: [33.42, 49.07], desc: 'Nodo logistico e ferroviario dell\'ansa del Dniepr espugnato dalle forze del generale Konev a fine settembre.' },
      { name: 'Sbarramento Wotan di Melitopol\'', coords: [35.37, 46.85], desc: 'Linea fortificata sul fiume Moločna a protezione dell\'accesso terrestre alla Crimea.' },
    ],
    activeSteps: [13],
  },
  {
    id: 'albert_trasimeno_line_1944',
    name: 'Linea Albert / Trasimeno (Albert-Linie)',
    nation: 'Germania (Wehrmacht) / RSI',
    builder: 'Generalfeldmarschall Albert Kesselring / 14. Armee & 10. Armee',
    description:
      'Linea difensiva campale allestita dalla Wehrmacht a fine giugno 1944 dopo la caduta di Roma per ritardare l\'avanzata alleata e guadagnare tempo vitale per il consolidamento della Linea Gotica. Corre dal litorale tirrenico di Cecina attraverso le colline di Siena, Chiusi e il Lago Trasimeno fino ad Ancona sull\'Adriatico.',
    type: 'field',
    color: '#8b8f94',
    coordinates: [
      [10.52, 43.31], // Foce del Cecina (Tirreno)
      [11.05, 43.10], // Colline a sud-ovest di Siena / Chiusdino
      [11.94, 43.01], // Chiusi / Valdichiana
      [12.10, 43.13], // Lago Trasimeno (Castiglione del Lago - Passignano)
      [12.60, 43.35], // Dorsale Appenninica / Gubbio
      [13.51, 43.61], // Ancona / Monte Conero (Adriatico)
    ],
    keyForts: [
      { name: 'Sbarramento del Lago Trasimeno', coords: [12.13, 43.15], desc: 'Posizioni d\'arresto del XIV. Panzerkorps che inchiodarono la British 8th Army e la 6th South African Armoured Division.' },
      { name: 'Caposaldo di Chiusi', coords: [11.94, 43.01], desc: 'Baluardo collinare difeso con estremo accanimento dal 1. Fallschirmjäger-Regiment contro gli Alleati.' },
      { name: 'Piazzaforte Costiera di Ancona', coords: [13.51, 43.61], desc: 'Ancoraggio adriatico e porto strategico minato dalla Wehrmacht a sbarramento del 2° Corpo d\'Armata Polacco del gen. Władysław Anders.' },
    ],
    activeSteps: [14],
  },
  {
    id: 'vkt_line_finland_1944',
    name: 'Linea VKT (Viipuri–Kuparsaari–Taipale)',
    nation: 'Finlandia',
    builder: 'Maresciallo Carl Gustaf Emil Mannerheim / Suomen maavoimat',
    description:
      'Linea difensiva principale allestita dall\'esercito finlandese sull\'istmo di Carelia dopo la rottura delle linee anteriori e la perdita di Viipuri (20 giugno 1944). Si snoda dalla baia di Viipuri attraverso Kuparsaari lungo il sistema fluviale del Vuoksi fino a Taipale sul Lago Ladoga, teatro della decisiva battaglia difensiva di Tali-Ihantala.',
    type: 'field',
    color: '#4c6a9c',
    coordinates: [
      [28.75, 60.71], // Viipuri (Vyborg)
      [29.25, 60.65], // Kuparsaari
      [29.80, 60.60], // Fiume Vuoksi (Vuosalmi)
      [30.50, 60.62], // Taipale / Lago Ladoga
    ],
    keyForts: [
      { name: 'Sbarramento di Ihantala', coords: [28.84, 60.79], desc: 'Settore a nord di Viipuri dove la massiccia concentrazione dell\'artiglieria finlandese fermò le divisioni corazzate sovietiche nella battaglia di Tali-Ihantala.' },
      { name: 'Testa di Ponte di Vuosalmi', coords: [29.80, 60.60], desc: 'Tratto conteso del fiume Vuoksi difeso dalla 2ª Divisione finlandese e dalla divisione corazzata del generale Ruben Lagus.' },
    ],
    activeSteps: [14],
  },
  {
    id: 'gothic_line_1944',
    name: 'Linea Gotica (Gotenstellung / Linea Verde)',
    nation: 'Germania (Wehrmacht) / RSI',
    builder: 'Generalfeldmarschall Albert Kesselring / Organizzazione Todt',
    description:
      'Ultima colossale linea difensiva campale e permanente allestita dalla Wehrmacht in Italia, estesa per oltre 300 km lungo la dorsale dell\'Appennino tosco-emiliano dal Mar Tirreno (Massa, Carrara, Montignoso) attraverso le Alpi Apuane, la Garfagnana, il Passo della Futa e l\'Appennino romagnolo fino a Pesaro e Rimini sull\'Adriatico. Fortificata dall\'Organizzazione Todt con migliaia di bunker in calcestruzzo, torrette di carro armato Panther interrate (Panzerturm), trincee coperte e reticolati anticarro; teatro dell\'offensiva alleata Operazione Olive a fine agosto 1944.',
    type: 'heavy',
    color: '#8b8f94',
    coordinates: [
      [10.14, 44.04], // Foce del Cinquale / Massa (Tirreno)
      [10.40, 44.15], // Castelnuovo di Garfagnana / Alpi Apuane
      [11.00, 44.05], // San Marcello Pistoiese / Porretta Terme
      [11.27, 44.09], // Passo della Futa / Giogo di Scarperia (Statale 65)
      [11.60, 44.18], // Firenzuola / Valle del Santerno
      [12.00, 43.95], // Passo dei Mandrioli / Bagno di Romagna
      [12.60, 43.85], // Valle del Foglia / Montecchio
      [12.91, 43.91], // Pesaro / Foglia (Adriatico)
    ],
    keyForts: [
      { name: 'Panzerturm della Valle del Foglia', coords: [12.60, 43.85], desc: 'Torrette corazzate di carro Panther interrate in casematte di cemento armato a sbarramento della valle del Foglia verso Pesaro.' },
      { name: 'Complesso Fortificato del Passo della Futa', coords: [11.27, 44.09], desc: 'Pilastro centrale della linea a guardia del valico appenninico principale verso Bologna, munito di reticolati, fossati anticarro e nidi di mitragliatrici.' },
      { name: 'Caposaldo Costiero di Pesaro', coords: [12.91, 43.91], desc: 'Terminale adriatico pesantemente minato investito dall\'8ª Armata britannica e dal 2° Corpo Polacco nell\'Operazione Olive.' },
      { name: 'Sbarramento del Cinquale e Alpi Apuane', coords: [10.14, 44.04], desc: 'Baluardo costiero tirrenico e postazioni d\'artiglieria scavate nelle vette di marmo apuane a difesa di Massa e Carrara.' },
    ],
    activeSteps: [14, 15, 16],
  },
  {
    id: 'shuri_line_okinawa_1945',
    name: 'Linea Shuri (Okinawa — Baluardo della 32ª Armata Giapponese)',
    nation: 'Giappone (Dai Nippon Teikoku / 32ª Armata IJA)',
    builder: 'Ten. Gen. Mitsuru Ushijima / Ten. Gen. Isamu Chō / Col. Hiromichi Yahara',
    description:
      'Formidabile sistema fortificato sotterraneo e montano scavato nel calcare corallino del sud di Okinawa, imperniato sul Castello di Shuri e sui crinali di Kakazu, Sugar Loaf e Conical Hill. Dotato di chilometri di gallerie sotterranee, bunker in cemento armato collegati e casematte d\'artiglieria scavate in roccia viva capaci di resistere ai bombardamenti aeronavali americani.',
    type: 'heavy',
    color: '#b03030',
    coordinates: [
      [127.67, 26.26], // Machinato / Kakazu Ridge
      [127.71, 26.24], // Sugar Loaf / Naha nord
      [127.73, 26.22], // Shuri Castle (Quartier Generale)
      [127.76, 26.21], // Conical Hill / Yonabaru (Baia di Nakagusuku)
    ],
    keyForts: [
      { name: 'Complesso Ipogeo del Castello di Shuri', coords: [127.73, 26.22], desc: 'Quartier generale sotterraneo della 32ª Armata scavato a decine di metri sotto le antiche mura del castello reale delle Ryūkyū.' },
      { name: 'Crinale di Kakazu (Kakazu Ridge)', coords: [127.67, 26.26], desc: 'Bastione roccioso avanzato a nido d\'aquila dove i difensori giapponesi respinsero ripetuti assalti della 96ª Divisione di Fanteria USA con un massiccio volume di fuoco di mortai pesanti.' },
      { name: 'Collina Sugar Loaf', coords: [127.71, 26.24], desc: 'Poggio isolato difeso da postazioni incrociate di mitragliatrici che cambiò mano oltre dieci volte durante l\'assalto della 6ª Divisione Marines.' },
    ],
    activeSteps: [17],
  },
  {
    id: 'berlin_defense_ring_1945',
    name: 'Perimetro Difensivo di Berlino (Verteidigungsbereich Berlin)',
    nation: 'Germania (Wehrmacht / Waffen-SS / Volkssturm)',
    builder: 'Generale Helmuth Weidling / Gauleiter Joseph Goebbels / Organizzazione Todt',
    description:
      'Cintura difensiva concentrica allestita attorno alla capitale del Reich, articolata sull\'anello esterno dei laghi e canali di Havel e Spree, sulla ferrovia circolare urbana (S-Bahn Ring) e sulla cittadella centrale del Settore Z (Regierungsviertel con la Cancelleria del Reich e il Reichstag). Presidiata da reparti regolari, formazioni Waffen-SS straniere (Charlemagne, Nordland), Volkssturm e Hitlerjugend muniti di Panzerfaust e cannoni FlaK da 88 e 128 mm delle gigantesche Torri Flakturm.',
    type: 'heavy',
    color: '#63666a',
    coordinates: [
      [13.25, 52.55], // Spandau / Havel nord
      [13.40, 52.58], // Pankow
      [13.52, 52.52], // Lichtenberg
      [13.45, 52.45], // Tempelhof / Neukölln
      [13.25, 52.48], // Schöneberg / Grunewald
      [13.25, 52.55], // Chiusura anello a Spandau
    ],
    keyForts: [
      { name: 'Flakturm Zoo (Torre Antiaerea del Giardino Zoologico)', coords: [13.33, 52.51], desc: 'Colossale fortezza in cemento armato con 4 torrette binate da 128 mm e rifugi corazzati per 15.000 civili, invulnerabile all\'artiglieria sovietica fino alla resa.' },
      { name: 'Flakturm Humboldthain', coords: [13.38, 52.54], desc: 'Torre FlaK nel nord di Berlino che fornì fuoco d\'appoggio pesante fino agli ultimi giorni della battaglia urbana.' },
      { name: 'Baluardo del Reichstag e Piazza Königsplatz', coords: [13.37, 52.51], desc: 'Edificio storico fortificato a fortezza con finestre murate, trincee anticarro e reticolati, teatro dell\'epico assalto della 150ª Divisione Fucilieri sovietica.' },
      { name: 'Führerbunker della Reichskanzlei', coords: [13.38, 52.51], desc: 'Bunker sotterraneo a due livelli sotto il giardino della Nuova Cancelleria del Reich, ultimo rifugio e luogo del suicidio di Adolf Hitler (30 aprile 1945).' },
    ],
    activeSteps: [17],
  },
  {
    id: 'festung_breslau_perimeter_1945',
    name: 'Cintura Trincerata di Festung Breslau',
    nation: 'Germania (Wehrmacht / Volkssturm)',
    builder: 'Generalleutnant Hermann Niehoff / Gauleiter Karl Hanke',
    description:
      'Perimetro difensivo circolare fortificato attorno alla città di Breslavia (Bassa Slesia), tagliata fuori e assediata dall\'Armata Rossa dal 15 febbraio al 6 maggio 1945. Barricate di macerie, bunker urbani, casematte improvvisate lungo l\'Oder e pista d\'atterraggio d\'emergenza ricavata radendo al suolo la Kaiserstraße.',
    type: 'medium',
    color: '#808080',
    coordinates: [
      [16.95, 51.15],
      [17.10, 51.15],
      [17.12, 51.05],
      [16.95, 51.05],
      [16.95, 51.15],
    ],
    keyForts: [
      { name: 'Pista Aerea Corazzata della Kaiserstraße', coords: [17.06, 51.11], desc: 'Striscia d\'atterraggio d\'emergenza di 1 km ricavata dai genieri demolendo a colpi di dinamite centinaia di palazzi storici sotto il fuoco d\'artiglieria sovietico.' },
      { name: 'Capisaldi della Festungsfront Oder', coords: [17.03, 51.11], desc: 'Nidi di mitragliatrici pesanti e postazioni anticarro allestiti sui ponti e lungo le sponde del fiume Oder a sbarramento delle colonne corazzate sovietiche.' },
    ],
    activeSteps: [17],
  },
  {
    id: 'oder_neisse_line_1945',
    name: 'Linea Oder-Neisse (Confine Tedesco-Polacco post-Potsdam)',
    nation: 'Polonia / Repubblica di Polonia & Consiglio di Controllo Alleato',
    builder: 'Conferenza di Potsdam (Accordi di Truman, Stalin e Attlee — Agosto 1945)',
    description:
      'Nuova frontiera di demarcazione tra Germania occupata e Polonia stabilita alla Conferenza di Potsdam: corre lungo i fiumi Oder e Neisse Lusaziano dal Mar Baltico a nord di Stettino fino al confine cecoslovacco. Tutti i territori a est (Pomerania orientale, Slesia e Brandeburgo orientale) passano sotto amministrazione civile polacca.',
    type: 'heavy',
    color: '#d44242',
    coordinates: [
      [14.28, 53.92],
      [14.43, 53.55],
      [14.38, 53.02],
      [14.24, 52.85],
      [14.45, 52.62],
      [14.61, 52.33],
      [14.73, 52.05],
      [14.71, 51.75],
      [14.98, 51.52],
      [15.02, 51.15],
      [14.82, 50.88],
    ],
    keyForts: [
      { name: 'Snodo di Świnoujście / Usedom', coords: [14.28, 53.92], desc: 'Sbocco marittimo fortificato sul Baltico e laguna di Stettino presidiato dalla guardia di frontiera polacca.' },
      { name: 'Confluenza Oder-Neisse a Ratzdorf', coords: [14.73, 52.05], desc: "Punto nevralgico di confluenza tra l'Oder e la Neisse Lusaziana a delimitazione della zona di occupazione sovietica e dei territori polacchi." },
      { name: 'Triplice Frontiera di Zittau', coords: [14.82, 50.88], desc: "Caposaldo meridionale della linea di confine all'intersezione tra Germania, Polonia e Cecoslovacchia." },
    ],
    activeSteps: [18, 84, 85, 19, 20],
  },
  {
    id: 'morgan_line_1945',
    name: 'Linea Morgan (Demarcazione della Venezia Giulia — Belgrado 9 & Duino 20 Giugno 1945)',
    nation: 'Governo Militare Alleato (AMG) & Jugoslavia (VUJA)',
    builder: 'Ten. Gen. Sir William Morgan & Magg. Gen. Vladimir Stojković',
    description:
      'Linea di demarcazione provvisoria concordata a Belgrado (9 giugno 1945) e definita tecnicamente a Duino il 20 giugno 1945: separa la Zona A sotto amministrazione militare anglo-americana (AMG-VG: Trieste, fascia costiera fino a Duino, Monfalcone, Gorizia e l\'enclave di Pola) dalla Zona B sotto amministrazione militare dell\'Esercito Jugoslavo (VUJA: Capodistria, Buie, Istria interna e Carsica).',
    type: 'medium',
    color: '#0088cc',
    coordinates: [
      [13.60, 45.77],
      [13.68, 45.72],
      [13.82, 45.68],
      [13.88, 45.63],
      [13.85, 45.58],
      [13.72, 45.57],
    ],
    keyForts: [
      { name: 'Posto di Blocco di San Giovanni di Duino', coords: [13.60, 45.77], desc: 'Varco di confine e controllo congiunto della polizia militare alleata lungo la Strada Statale 14 costiera.' },
      { name: 'Check-Point di Opicina / Villa Opicina', coords: [13.82, 45.68], desc: 'Presidio anglo-americano e jugoslavo lungo la ferrovia Transalpina e le alture sovrastanti la città di Trieste.' },
    ],
    activeSteps: [18, 84, 85],
  },
  {
    id: 'ftt_trieste_line_1947',
    name: 'Confine del Territorio Libero di Trieste (Zona A / Zona B — Regime Provvisorio 1947–1948)',
    nation: 'AMG FTT (Zona A) & VUJA (Zona B)',
    builder: 'Trattato di Pace di Parigi del 10 Febbraio 1947 (In vigore 15 Settembre 1947 — Allegato VII)',
    description:
      'Linea di demarcazione interna del Territorio Libero di Trieste tra la Zona A anglo-americana (AMG-FTT: Trieste, Duino, Muggia) e la Zona B jugoslava (VUJA: Capodistria, Isola, Pirano, Buie, Umago). A causa del veto incrociato al Consiglio di Sicurezza ONU sulla nomina del Governatore, lo Statuto Permanente (Allegato VI) non entra mai in vigore e permane il Regime Provvisorio dell\'Allegato VII, con la Dichiarazione Tripartita occidentale del 20 marzo 1948 per il ritorno all\'Italia respinta da Belgrado e Mosca.',
    type: 'medium',
    color: '#00a3cc',
    coordinates: [
      [13.60, 45.77],
      [13.81, 45.67],
      [13.86, 45.61],
      [13.79, 45.56],
      [13.66, 45.55],
    ],
    keyForts: [
      { name: 'Valico di Rabuiese / Škofije', coords: [13.81, 45.58], desc: 'Posto di frontiera tra Zona A anglo-americana (Muggia) e Zona B jugoslava (Capodistria).' },
      { name: 'Presidio di Duino / San Giovanni', coords: [13.60, 45.77], desc: 'Confine occidentale del TLT con la Repubblica Italiana.' },
    ],
    activeSteps: [19, 20, 21, 22, 23, 24],
  },
  {
    id: 'korea_38th_parallel_1945',
    name: '38° Parallelo Nord (Linea di Demarcazione Sovietico-Americana in Corea)',
    nation: 'Unione Sovietica (25ª Armata) / Stati Uniti (USAMGIK)',
    builder: 'Accordi di Yalta e Potsdam / Generale John R. Hodge & Generale Ivan Čistjakov',
    description:
      "Linea di demarcazione orizzontale lungo il 38° parallelo stabilita nell'agosto 1945 e irrigidita nel 1947: assegna la penisola coreana a nord del parallelo alla zona sovietica (Pyongyang) e a sud al Governo Militare Statunitense (USAMGIK — Seul).",
    type: 'heavy',
    color: '#e67e22',
    coordinates: [
      [125.3, 38.0],
      [126.0, 38.0],
      [126.7, 38.0],
      [127.4, 38.0],
      [128.1, 38.0],
      [128.8, 38.0],
    ],
    keyForts: [
      { name: 'Snodo di Kaesong (Sud 38°)', coords: [126.55, 37.97], desc: "Antica capitale reale coreana situata a sud del 38° parallelo, presidiata dall'US Army." },
      { name: 'Fronte dell\'Imjin / Yeoncheon (Nord 38°)', coords: [127.05, 38.08], desc: "Fascia fluviale fortificata a nord del parallelo pattugliata dai reparti di frontiera dell'Armata Rossa." },
    ],
    activeSteps: [18, 84, 85, 19, 20, 21, 22, 23, 24],
  },
  {
    id: 'van_mook_line_1947',
    name: 'Linea Van Mook / Linea di Status Quo dell\'Accordo di Renville (Giava — 1947–1948)',
    nation: 'Regno dei Paesi Bassi (KNIL) vs Repubblica d\'Indonesia (TNI)',
    builder: 'Luogotenente Governatore Generale Hubertus van Mook (Operatie Product & Accordo di Renville)',
    description:
      'Linea di cessate il fuoco proclamata unilateralmente dai Paesi Bassi il 29 agosto 1947 al termine dell\'Operatie Product e formalizzata il 17 gennaio 1948 con l\'Accordo di Renville a bordo della USS Renville: confina la Repubblica d\'Indonesia a Giava centrale (Yogyakarta/Solo), Banten e agli altipiani di Sumatra.',
    type: 'field',
    color: '#d9534f',
    coordinates: [
      [106.75, -6.30], // Sud di Batavia/Buitenzorg
      [108.56, -6.72], // Cirebon
      [110.42, -7.02], // Sud di Semarang
      [112.70, -7.30], // Fronte di Surabaya / Mojokerto
      [113.80, -7.90], // Estremità Giava Orientale
    ],
    keyForts: [
      { name: 'Settore Semarang–Ambarawa', coords: [110.42, -7.15], desc: 'Cuneo olandese rivolto verso la capitale repubblicana di Yogyakarta.' },
      { name: 'Sacca Repubblicana di Malang / Giava Est', coords: [112.63, -7.98], desc: 'Linea di arresto dell\'offensiva KNIL davanti al cessate il fuoco imposto dall\'ONU.' },
    ],
    activeSteps: [19, 20, 21],
  },
  {
    id: 'radcliffe_kashmir_line_1947',
    name: 'Linea Radcliffe (Partizione del Raj Britannico nel Punjab — 17 Agosto 1947)',
    nation: 'Dominion dell\'India vs Dominion del Pakistan',
    builder: 'Boundary Commission (Sir Cyril Radcliffe)',
    description:
      'Linea di confine tracciata nell\'agosto 1947 per spartire le province storiche del Punjab e del Bengala tra l\'Unione Indiana e il Dominion del Pakistan, teatro del grande esodo di profughi dell\'agosto-settembre 1947 e corridoio d\'accesso conteso verso il Jammu e Kashmir.',
    type: 'heavy',
    color: '#4ea864',
    coordinates: [
      [75.15, 32.35], // Gurdaspur / Pathankot
      [74.55, 31.60], // Settore Wagah (tra Amritsar e Lahore)
      [74.18, 30.88], // Kasur / Ferozepur
      [73.50, 30.05], // Bahawalpur / Confine del Sutlej
    ],
    keyForts: [
      { name: 'Settore di Wagah (Amritsar–Lahore)', coords: [74.57, 31.60], desc: 'Asse ferroviario e stradale centrale del Punjab diviso nell\'agosto 1947.' },
      { name: 'Corridoio di Gurdaspur–Pathankot', coords: [75.40, 32.15], desc: 'Unico collegamento terrestre assegnato all\'India verso il principato di Jammu e Kashmir.' },
    ],
    activeSteps: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
  },
  {
    id: 'dekemvriana_athens_perimeter_1944',
    name: 'Perimetro dei Dekemvriana (Battaglia di Atene — Scobie vs ELAS, Dicembre 1944)',
    nation: 'Regno di Grecia & Forze Britanniche (Arkforce / Gen. Scobie) vs EAM-ELAS',
    builder: 'Lt-Gen. Ronald Scobie & Comando Supremo ELAS',
    description:
      'Linea del fronte urbano durante i 37 giorni della battaglia di Atene (Dekemvriana, 3 dicembre 1944 – 11 gennaio 1945): le truppe britanniche e la Guardia Nazionale greca mantengono un ristretto perimetro dal centro di Syntagma fino al Pireo e al Falero accerchiato dall\'ELAS.',
    type: 'field',
    color: '#d9534f',
    coordinates: [
      [23.62, 37.94], // Pireo
      [23.70, 37.97], // Falero / Makriyannis
      [23.74, 37.98], // Syntagma / Acropoli
      [23.81, 38.06], // Kifisia / Monte Penteli
    ],
    keyForts: [
      { name: 'Piazza Syntagma & Quartier Generale Scobie', coords: [23.735, 37.975], desc: 'Fulcro difensivo britannico e del governo Papandreou nel cuore di Atene durante i combattimenti strada per strada.' },
      { name: 'Corridoio Portuale Pireo–Falero', coords: [23.65, 37.94], desc: 'Unica arteria di afflusso dei rinforzi britannici inviati da Churchill dal fronte italiano.' },
    ],
    activeSteps: [16],
  },
  {
    id: 'grammos_vitsi_civil_war_front_1947',
    name: 'Fronte Montano Grammos–Vitsi & Pindo (Guerra Civile Greca — 1947–1948 / Operazione Koronis)',
    nation: 'Esercito Democratico di Grecia (DSE) vs Esercito Nazionale Ellenico & Missione USA',
    builder: 'Markos Vafiadis (DSE) / Comando Militare Ellenico & Gen. James Van Fleet (JUSMAPG)',
    description:
      'Principale fascia fortificata alpina dei bastioni di "Grecia Libera" difesi dall\'Esercito Democratico di Grecia (DSE) lungo i massicci del Monte Grammos, dei Monti Vitsi e del Pindo settentrionale; dal 14 giugno 1948 teatro della grande offensiva governativa "Operazione Koronis".',
    type: 'field',
    color: '#c9302c',
    coordinates: [
      [20.75, 40.06], // Konitsa / Pindo
      [20.84, 40.35], // Massiccio del Monte Grammos
      [21.08, 40.58], // Passo verso Kastoria
      [21.25, 40.76], // Monti Vitsi (Vernon)
      [21.05, 40.88], // Bacino di Prespa (confine Jugoslavia/Albania)
    ],
    keyForts: [
      { name: 'Monte Grammos — QG Markos Vafiadis (2.520 m)', coords: [20.84, 40.35], desc: 'Roccaforte alpina principale e centro logistico-sanitario del DSE lungo la frontiera albanese, investito il 14 giugno 1948 dall\'Operazione Koronis.' },
      { name: 'Monti Vitsi & Passo di Florina', coords: [21.25, 40.76], desc: 'Bastione fortificato settentrionale protetto dai laghi Prespa e dalle linee di rifornimento jugoslave.' },
      { name: 'Sbarramento Governativo di Konitsa', coords: [20.75, 40.05], desc: 'Capisaldo avanzato dell\'Esercito Nazionale in Epiro a guardia dell\'ingresso verso Ioannina.' },
    ],
    activeSteps: [19, 20, 21, 22, 23],
  },
  {
    id: 'arab_israeli_first_truce_line_1948',
    name: 'Linea della Prima Tregua ONU in Palestina & Corridoio della "Burma Road" (11 Giugno – 8 Luglio 1948)',
    nation: 'Stato di Israele (IDF) vs Legione Araba Transgiordana, Egitto, Iraq, Siria & ALA',
    builder: 'Mediatore ONU Conte Folke Bernadotte / Comandi IDF e Lega Araba',
    description:
      'Linea del fronte stabilizzata con la Prima Tregua ONU (11 giugno 1948): corre dalla Galilea (dove Nazareth resta all\'ALA e Mishmar HaEmek/Malkiya bloccano siriani e libanesi) lungo il "Triangolo" iracheno (Jenin-Tulkarm) e il saliente transgiordano di Latrun (aggirato a sud dalla "Burma Road" israeliana verso Gerusalemme Ovest) fino al ponte di Isdud e alla linea egiziana Majdal–Faluja–Beersheba che isola i kibbutz del Negev settentrionale.',
    type: 'field',
    color: '#2b7bb9',
    coordinates: [
      [35.10, 32.92], // Acri / Galilea Occidentale
      [35.30, 32.70], // Fronte di Nazareth (ALA) / Jezreel
      [35.05, 32.32], // Tulkarm (Corpo Iracheno / Pianura di Sharon)
      [34.98, 31.84], // Saliente di Latrun & Burma Road
      [35.22, 31.78], // Gerusalemme divisa (Città Nuova vs Città Vecchia)
      [34.88, 31.61], // Linea Majdal–Faluja–Beit Jibrin
      [34.63, 31.75], // Ponte di Isdud (Massima avanzata egiziana)
    ],
    keyForts: [
      { name: 'Forte Tegart di Latrun & "Burma Road"', coords: [34.98, 31.84], desc: 'Bastione della Legione Araba che blocca la rotabile per Gerusalemme, aggirato a inizio giugno 1948 dalla pista militare israeliana della "Burma Road".' },
      { name: 'Gerusalemme Divisa & Enclave del Monte Scopus', coords: [35.23, 31.78], desc: 'Fronte urbano tra Gerusalemme Ovest israeliana e la Città Vecchia/Gerusalemme Est presidiata dalla Legione Araba di Glubb Pasha.' },
      { name: 'Ponte di Isdud & Isolamento del Negev (Negba)', coords: [34.65, 31.72], desc: 'Punto d\'arresto della colonna costiera egiziana del Gen. al-Mwawi e sbarramento lungo la direttrice Majdal–Faluja.' },
    ],
    activeSteps: [21],
  },
  {
    id: 'arab_israeli_dec1948_frontline',
    name: 'Fronte Arabo-Israeliano Post-Yoav, Hiram & Horev (Sacca di Faluja & Linea Verde Gerusalemme — 31 Dic 1948)',
    nation: 'Stato di Israele (IDF) vs Tutto-Palestina/Egitto (Gaza & Faluja) e Transgiordania (Cisgiordania)',
    builder: 'IDF · Legione Araba Transgiordana · Esercito Egiziano',
    description:
      'Linee del fronte al 31 dicembre 1948 dopo le offensive israeliane Dani, Dekel, Yoav, Hiram e Horev: tutta la Galilea e Beersheba sono in mano israeliana, il Governo di Tutto-Palestina presidia Gaza sotto tutela egiziana mentre una brigata egiziana resiste nella sacca di Faluja e Eilat/Umm Rashrash non è ancora raggiunta.',
    type: 'field',
    color: '#2b7bb9',
    coordinates: [
      [35.35, 33.15], // Alta Galilea / Saliente confinario libanese post-Hiram
      [35.61, 33.01], // Settore siriano di Mishmar HaYarden
      [35.28, 32.45], // Margine Triangolo Iracheno (Jenin-Tulkarm)
      [34.98, 31.84], // Saliente transgiordano di Latrun (con Lydda/Ramle a Israele)
      [35.22, 31.78], // Linea Verde Gerusalemme (30 novembre 1948)
      [34.77, 31.61], // Sacca egiziana assediata di Faluja
      [34.46, 31.50], // Fronte di Gaza / Rafah (Op. Horev)
      [34.43, 30.88], // Asluj / Auja al-Hafir (Negev)
    ],
    keyForts: [
      { name: 'Sacca Assediata di Faluja (Brigata Egiziana)', coords: [34.77, 31.61], desc: 'Guarnigione egiziana circondata dall\'ottobre 1948 che resiste fino al febbraio 1949.' },
      { name: 'Corridoio di Gaza & Fronte di Rafah (Tutto-Palestina)', coords: [34.46, 31.50], desc: 'Sede del Governo di Tutto-Palestina sotto pressione militare dell\'Operazione Horev al 31 dic 1948.' },
      { name: 'Linea Verde di Gerusalemme (30 Nov 1948) & Latrun', coords: [35.22, 31.78], desc: 'Partizione urbana Dayan–el-Tell mentre Latrun e la Cisgiordania aderiscono alla Transgiordania (Conferenza di Gerico).' },
    ],
    activeSteps: [22],
  },
  {
    id: 'arab_israeli_green_line_1949',
    name: 'Linea Verde degli Armistizi di Rodi (Israele–Egitto/Libano/Giordania — 30 Giugno 1949)',
    nation: 'Stato di Israele (IDF) vs Egitto (Gaza), Giordania (Cisgiordania) & Siria (Fronte Aperto)',
    builder: 'Accordi di Rodi (Feb–Apr 1949 · Mediatore ONU Ralph Bunche)',
    description:
      'Linee armistiziali consolidate al 30 giugno 1949: evacuata la sacca di Faluja e raggiunta Umm Rashrash/Eilat (Operazione Uvda, 10 marzo), l\'Egitto delimita la Striscia di Gaza (24 febbraio) con Auja/Nitzana DMZ; il Libano riporta la frontiera alla linea mandataria dopo lo sgombero israeliano dal Libano meridionale (23 marzo); la Giordania cede il Piccolo Triangolo/Wadi Ara (3 aprile) e fissa la divisione di Gerusalemme. Il fronte siriano resta invece privo di armistizio fino al 20 luglio 1949 (la Siria presidia ancora Mishmar HaYarden e al-Hamma/Samakh).',
    type: 'heavy',
    color: '#2ecc71',
    coordinates: [
      [35.11, 33.09], // Rosh HaNikra (confine Libano-Israele)
      [35.56, 33.24], // Metula / Alta Galilea
      [35.61, 33.01], // Testa di ponte siriana di Mishmar HaYarden (ancora aperta)
      [35.42, 32.51], // Valle del Giordano / Beit She'an
      [35.02, 32.39], // Piccolo Triangolo / Wadi Ara (ceduto a Israele)
      [34.98, 31.84], // Settore di Latrun (Giordania / No Man's Land)
      [35.22, 31.78], // Linea Verde di Gerusalemme
      [34.91, 31.38], // Margine meridionale di Hebron / Arad
      [34.55, 31.59], // Confine Nord Striscia di Gaza (Beit Hanoun)
      [34.23, 31.28], // Rafah / Auja DMZ
      [34.95, 29.56], // Eilat / Umm Rashrash sul Mar Rosso
    ],
    keyForts: [
      { name: 'Testa di Ponte Siriana di Mishmar HaYarden', coords: [35.61, 33.01], desc: 'Settore siriano ancora occupato al 30 giugno 1949 in attesa dell\'armistizio (siglato il 20 luglio 1949).' },
      { name: 'Wadi Ara / Piccolo Triangolo (Trasferito a Israele)', coords: [35.14, 32.51], desc: 'Fascia da Umm al-Fahm a Tayibe e Qalansawe ceduta dalla Giordania a Israele nell\'Armistizio del 3 aprile 1949.' },
      { name: 'Umm Rashrash / Eilat & Zona Demilitarizzata al-Auja', coords: [34.95, 29.56], desc: 'Sbocco israeliano sul Mar Rosso raggiunto nell\'Operazione Uvda (10 marzo 1949).' },
    ],
    activeSteps: [23],
  },
  {
    id: 'indochina_rc4_viet_bac_1948',
    name: 'Corridoio Strategico Route Coloniale 4 & Fronte del Việt Bắc / Pays Taï (Guerra d\'Indocina)',
    nation: 'Unione Francese (CEFEO) & Fédération Taï vs Repubblica Democratica del Vietnam (Việt Minh)',
    builder: 'CEFEO (Gen. Raoul Salan / Gen. Roger Blaizot)',
    description:
      'Catena di capisaldi fortificati francesi lungo il confine sino-tonchinese (Lạng Sơn – Thất Khê – Đông Khê – Cao Bằng sulla RC4 e avamposto di Phủ Thông Hóa sulla RC3bis), saldata a ovest dal cuscinetto della Fédération Taï (Lai Châu–Sơn La–Điện Biên Phủ) contro il santuario montano del Việt Bắc.',
    type: 'field',
    color: '#c0392b',
    coordinates: [
      [106.76, 21.85], // Lạng Sơn
      [106.47, 22.25], // Thất Khê
      [106.44, 22.43], // Đông Khê
      [106.26, 22.66], // Cao Bằng
      [105.87, 22.27], // Phủ Thông Hóa (RC3bis)
      [103.97, 22.49], // Lào Cai
      [103.15, 22.06], // Lai Châu (Fédération Taï)
    ],
    keyForts: [
      { name: 'Forte di Phủ Thông Hóa (RC3bis)', coords: [105.87, 22.27], desc: 'Avamposto della 3ª REI difeso il 25–26 luglio 1948 contro i battaglioni regolari del Việt Minh.' },
      { name: 'Capisaldi della RC4 (Cao Bằng – Đông Khê – Lạng Sơn)', coords: [106.44, 22.43], desc: 'Asse di sbarramento confinario sottoposto ad imboscate continue da parte del Liên khu I (primo assalto su Đông Khê 25–27 mag 1950 respinto dal 3e BCCP; linea ancora CEFEO al 30 giugno 1950).' },
      { name: 'Lai Châu (Capitale Fédération Taï)', coords: [103.15, 22.06], desc: 'Capoluogo della Fédération Taï guidata da Đèo Văn Long nell\'Unione Francese (1948).' },
    ],
    activeSteps: [20, 21, 22, 23, 24, 25],
  },
  {
    id: 'arab_israeli_armistice_complete_1949',
    name: 'Linea Verde degli Armistizi Completi (Israele–Siria 20 Luglio 1949 & DMZ al 31 Dicembre 1949)',
    nation: 'Stato di Israele (IDF) vs Siria, Giordania, Libano & Egitto',
    builder: 'Accordi Armistiziali di Rodi & Mahanaim / Commissione Mista ONU (Ralph Bunche)',
    description:
      'Con la firma il 20 luglio 1949 dell\'ultimo accordo d\'armistizio tra Israele e Siria (Mahanaim / Rosh Pina), la Siria evacua Mishmar HaYarden e le strisce ad ovest del confine mandatario del 1923, trasformate in tre Zone Demilitarizzate (DMZ settentrionale, centrale presso il lago Hula/Giordano e meridionale a Ein Gev/al-Hamma). L\'intera Linea Verde stabilizza il cessate il fuoco arabo-israeliano; in dicembre Israele proclama Gerusalemme Ovest propria capitale.',
    type: 'heavy',
    color: '#2ecc71',
    coordinates: [
      [35.11, 33.09], // Rosh HaNikra (confine Libano-Israele)
      [35.67, 33.24], // Dan / Banias (DMZ Nord siriano-israeliana)
      [35.63, 33.01], // Mishmar HaYarden evac. -> DMZ Centrale
      [35.65, 32.73], // Ein Gev / al-Hamma (DMZ Sud)
      [35.56, 32.63], // Yarmuk / Valle del Giordano
      [35.42, 32.51], // Beit She'an
      [35.02, 32.39], // Wadi Ara / Piccolo Triangolo
      [34.98, 31.84], // Latrun / No Man's Land
      [35.22, 31.78], // Gerusalemme (Ovest ISR / Est JOR)
      [34.91, 31.38], // Hebron / Arad
      [34.55, 31.59], // Striscia di Gaza (Beit Hanoun)
      [34.23, 31.28], // Rafah / Auja-Nitzana DMZ
      [34.95, 29.56], // Eilat / Mar Rosso
    ],
    keyForts: [
      { name: 'DMZ di Mishmar HaYarden & Lago Tiberiade (20 Lug 1949)', coords: [35.63, 33.01], desc: 'Settore evacuato dall\'esercito siriano in base all\'armistizio del 20 luglio 1949.' },
      { name: 'Gerusalemme Divisa (Ovest Capitale Israele · Est Giordania)', coords: [35.22, 31.78], desc: 'Israele proclama Gerusalemme Ovest capitale nel dicembre 1949 mentre la Giordania amministra Gerusalemme Est.' },
      { name: 'DMZ di Auja / Nitzana & Striscia di Gaza', coords: [34.42, 30.88], desc: 'Zona smilitarizzata al confine meridionale egiziano-israeliano e perimetro di Gaza.' },
    ],
    activeSteps: [24, 25, 26, 27, 28, 29, 30, 31],
  },
  {
    id: 'taiwan_strait_front_1949',
    name: 'Fronte dello Stretto di Taiwan & Capisaldi Insulari ROC (Dicembre 1949)',
    nation: 'Repubblica di Cina / KMT (Taipei) vs Repubblica Popolare Cinese / EPL (Pechino)',
    builder: 'Chiang Kai-shek, Sun Li-jen & Hu Lien (Difesa di Kinmen/Taiwan) vs 3ª Armata da Campagna EPL',
    description:
      'Dopo la proclamazione della RPC (1° ottobre), la vittoria nazionalista a Guningtou/Kinmen (25–27 ottobre) e il trasferimento della capitale della Repubblica di Cina a Taipei (7 dicembre 1949), il fronte cinese si stabilizza lungo la fascia costiera da Zhoushan a Kinmen, Matsu e Hainan contro la terraferma controllata dall\'EPL.',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [122.20, 30.00], // Arcipelago di Zhoushan / Dachen (ROC)
      [120.00, 26.20], // Isole Matsu (ROC)
      [119.45, 25.00], // Wuqiu (ROC)
      [118.38, 24.45], // Kinmen / Quemoy (Guningtou 25-27 Ott 1949)
      [119.57, 23.57], // Isole Penghu (Pescadores)
      [113.80, 22.05], // Arcipelago di Wanshan (ROC davanti al Guangdong)
      [110.35, 20.02], // Stretto di Qiongzhou / Isola di Hainan (ROC)
    ],
    keyForts: [
      { name: 'Kinmen / Guningtou (Respinto Sbarco EPL 25–27 Ott 1949)', coords: [118.38, 24.45], desc: 'Vittoria difensiva della ROC che blinda Quemoy e le isole del Fujian.' },
      { name: 'Arcipelago di Zhoushan & Isole Dachen (Zhejiang — ROC)', coords: [122.20, 30.00], desc: 'Caposaldo aeronavale della Marina ROC al largo di Ningbo.' },
      { name: 'Stretto di Qiongzhou & Isola di Hainan (ROC)', coords: [110.35, 20.02], desc: 'Presidio strategico nazionalista nel Mar Cinese Meridionale fino alla primavera 1950.' },
    ],
    activeSteps: [24],
  },
  {
    id: 'inner_german_border_1949',
    name: 'Confine Intertedesco RFT–RDT & Cortina di Ferro (Ottobre–Dicembre 1949)',
    nation: 'Repubblica Federale Tedesca (Bonn / Trizona) vs Repubblica Democratica Tedesca (Berlino Est / URSS)',
    builder: 'Confine Interzonale Tedesco (7 Ottobre 1949)',
    description:
      'Con la proclamazione della Repubblica Democratica Tedesca (RDT / DDR) il 7 ottobre 1949 in risposta alla nascita della RFT, la linea di demarcazione dall\'estuario dell\'Elba/Lubecca attraverso lo Harz e la Turingia fino a Hof in Baviera diventa il confine politico tra le due Germanie nella Guerra Fredda.',
    type: 'medium',
    color: '#c0392b',
    coordinates: [
      [10.89, 53.95], // Priwall / Baia di Lubecca
      [10.91, 53.37], // Lauenburg / Boizenburg sull'Elba
      [10.61, 51.80], // Settore dello Harz / Brocken
      [9.92, 50.98],  // Eisenach / Wartha-Herleshausen
      [11.88, 50.35], // Triplice confine Sassonia–Turingia–Baviera (Hof / Töpen)
    ],
    keyForts: [
      { name: 'Corridoio Ferroviario & Autostradale Helmstedt–Marienborn', coords: [11.06, 52.21], desc: 'Principale valico tra RFT e RDT verso il ponte terrestre di Berlino Ovest.' },
      { name: 'Settore di Eisenach / Wartha–Herleshausen', coords: [10.18, 50.99], desc: 'Passaggio strategico tra Assia (Zona USA/RFT) e Turingia (RDT).' },
    ],
    activeSteps: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
  },
  {
    id: 'korean_war_han_river_front_june1950',
    name: 'Fronte della Guerra di Corea al 6° Giorno (Riva Sud del Fiume Han – Suwon – Wonju/Samcheok, 30 Giugno 1950)',
    nation: 'Repubblica Popolare Democratica di Corea (KPA) vs Repubblica di Corea (ROK — Linea di Ritirata)',
    builder: 'Offensiva KPA del 25 Giugno 1950 (Caduta di Seul il 28 Giugno)',
    description:
      'Linea del fronte al 30 giugno 1950 (sesto giorno di guerra, due giorni dopo la caduta di Seul): le avanguardie nordcoreane controllano l\'intero settore di Incheon, Seul e Yeongdeungpo a sud del fiume Han e avanzano oltre Chuncheon e Gangneung, mentre la Corea del Sud tiene la fascia meridionale del Gyeonggi-do (Suwon, Pyeongtaek, Anseong) e il sud del Gangwon-do (Wonju, Yeongwol).',
    type: 'field',
    color: '#c0392b',
    coordinates: [
      [126.62, 37.45], // Incheon / Gimpo (caduta 29-30 giu)
      [126.95, 37.48], // Yeongdeungpo / Riva sud Fiume Han
      [127.15, 37.30], // Nord di Suwon / Pyeongtaek (fronte Gyeonggi sud)
      [127.85, 37.38], // Settore di Wonju / Yeongwol
      [129.16, 37.44], // Costa orientale tra Gangneung e Samcheok
    ],
    keyForts: [
      { name: 'Teste di Ponte KPA sul Fiume Han (Seul / Yeongdeungpo)', coords: [126.91, 37.52], desc: 'Attraversamento nordcoreano del 30 giugno 1950 dopo la caduta di Seul.' },
      { name: 'Fascia Meridionale Suwon–Pyeongtaek–Anseong (ROK)', coords: [127.02, 37.18], desc: 'Ultima fascia del Gyeonggi-do tenuta dalle forze sudcoreane il 30 giugno.' },
      { name: 'Settore Montano di Wonju & Yeongwol (ROK 15%)', coords: [127.95, 37.34], desc: 'Estremità meridionale del Gangwon-do rimasta alla ROK.' },
    ],
    activeSteps: [25],
  },
  {
    id: 'taiwan_strait_seventh_fleet_1950',
    name: 'Fronte dello Stretto di Taiwan & Pattugliamento 7ª Flotta USA (Giugno 1950 — Taiwan, Kinmen, Matsu e Dachen)',
    nation: 'Repubblica di Cina / KMT (Taipei) & 7ª Flotta USA vs Repubblica Popolare Cinese (EPL)',
    builder: 'Direttiva del Presidente Harry S. Truman (27 Giugno 1950)',
    description:
      'Dopo la caduta di Hainan (1° maggio), l\'evacuazione segreta di Zhoushan (16–19 maggio) e la presa delle isole Wanshan (25 maggio) da parte dell\'EPL, la ROC mantiene soltanto Taiwan, Penghu, Kinmen, Matsu, Wuqiu e le isole Dachen; il 27 giugno 1950 la Settima Flotta USA entra nello Stretto di Taiwan.',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [121.90, 28.45], // Isole Dachen & Yijiangshan (ROC al largo del Zhejiang)
      [120.00, 26.20], // Isole Matsu (ROC)
      [119.45, 25.00], // Wuqiu (ROC)
      [118.38, 24.45], // Kinmen / Quemoy (ROC)
      [119.57, 23.57], // Isole Penghu / Taiwan
    ],
    keyForts: [
      { name: 'Isole Dachen & Yijiangshan (Zhejiang 0,5% ROC)', coords: [121.90, 28.45], desc: 'Uniche isole residue alla ROC nel Zhejiang dopo l\'evacuazione di Zhoushan.' },
      { name: 'Kinmen / Quemoy, Matsu & Wuqiu (Fujian 1% ROC)', coords: [118.38, 24.45], desc: 'Enclave insulari fortificate difese dalla Repubblica di Cina.' },
    ],
    activeSteps: [25, 26, 27, 28, 29, 30, 31],
  },
  {
    id: 'korean_war_imjin_38th_front_dec1950',
    name: 'Fronte della Guerra di Corea al 31 Dicembre 1950 (Ongjin – Kaesong – Fiume Imjin – Nord Uijeongbu)',
    nation: 'Comando ONU (UNC) & Corea del Sud (ROK) vs Volontari del Popolo Cinese (PVA) & Corea del Nord (RPDC)',
    builder: 'Linea Difensiva 8ª Armata USA / ROK dopo l\'Evacuazione di Hungnam (24 Dicembre 1950)',
    description:
      'Al 31 dicembre 1950, completato il ritiro navale ONU da Hungnam (24 dic) e alla vigilia della Terza Offensiva Cinese di Capodanno, le forze PVA-RPDC controllano tutta la Corea del Nord, la penisola di Ongjin e Kaesong a nord del fiume Imjin; l\'ONU e la ROK difendono ancora Incheon/Ganghwa, Seul, la fascia meridionale del Gyeonggi-do (Uijeongbu/Imjin) e l\'85% del Gangwon-do meridionale.',
    type: 'heavy',
    color: '#c0392b',
    coordinates: [
      [125.32, 37.93], // Penisola di Ongjin (RPDC-PVA 60% del settore Incheon)
      [126.48, 37.75], // Canale nord dell'Isola di Ganghwa (confine ROK-UNC / RPDC-PVA)
      [126.78, 37.90], // Fiume Imjin a sud di Kaesong (Yeoncheon RPDC-PVA / Munsan ROK-UNC)
      [127.06, 37.82], // A nord di Uijeongbu
      [127.70, 38.05], // Hwacheon / Yanggu (border sud 38°)
      [128.62, 38.07], // Costa orientale tra Yangyang e Sokcho
    ],
    keyForts: [
      { name: 'Settore Fiume Imjin / Kaesong–Munsan', coords: [126.78, 37.90], desc: 'Linea d\'arresto sul basso Imjin prima dell\'Offensiva Cinese di Capodanno (Seul cade il 4 gen 1951).' },
      { name: 'Corridoio di Uijeongbu (Difesa di Seul ROK-UNC)', coords: [127.06, 37.75], desc: 'Caposaldo avanzato dell\'8ª Armata USA e della ROK a difesa della capitale Seul al 31 dic 1950.' },
      { name: 'Testa di Ponte & Porto di Incheon / Ganghwa (ROK-UNC 40%)', coords: [126.62, 37.47], desc: 'Porto strategico e isola di Ganghwa saldamente presidiati dalle forze ONU.' },
    ],
    activeSteps: [26],
  },
  {
    id: 'indochina_de_lattre_line_1950',
    name: 'Linea Fortificata de Lattre attorno al Delta del Fiume Rosso (Dicembre 1950)',
    nation: 'Unione Francese (CEFEO — Gen. Jean de Lattre de Tassigny) & Stato del Vietnam vs RDV (Việt Minh)',
    builder: 'Gén. Jean de Lattre de Tassigny (Nominato il 17 Dicembre 1950)',
    description:
      'Dopo il crollo francese della Route Coloniale 4 (Cao Bằng – Lạng Sơn – Lào Cai) e lo sgombero di Hòa Bình nell\'autunno 1950, il nuovo comandante francese Gen. Jean de Lattre de Tassigny (giunto il 17 dicembre) consolida il perimetro fortificato attorno a Hà Nội, Vĩnh Yên, Bắc Ninh e Hải Phòng per respingere la prevista offensiva delle divisioni regolari di Võ Nguyên Giáp sul Delta.',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [105.50, 21.14], // Sơn Tây
      [105.60, 21.31], // Vĩnh Yên (caposaldo nord-occidentale)
      [106.07, 21.19], // Bắc Ninh / Đáp Cầu
      [106.52, 21.08], // Đông Triều / Uông Bí
      [106.79, 20.95], // Hồng Gai / Baia di Hạ Long (ancoraggio marittimo)
    ],
    keyForts: [
      { name: 'Caposaldo di Vĩnh Yên & Sơn Tây', coords: [105.60, 21.31], desc: 'Settore nord-occidentale del perimetro del Delta pronto a fronteggiare le divisioni 308 e 312 Việt Minh.' },
      { name: 'Sbarramento di Đông Triều & Porto di Hải Phòng', coords: [106.68, 20.84], desc: 'Retrovia marittima e cintura di bunker in calcestruzzo sul Fiume Rosso.' },
    ],
    activeSteps: [26],
  },
  {
    id: 'chamdo_salween_tibet_front_1950',
    name: 'Linea del Fiume Salween / Chamdo — Arresto dell\'Avanzata EPL (Ott–Dic 1950)',
    nation: 'Repubblica Popolare Cinese (18ª Armata EPL) vs Governo del Tibet (Lhasa)',
    builder: 'Battaglia di Chamdo (6–19 Ottobre 1950)',
    description:
      'Al termine dell\'offensiva dell\'ottobre 1950 sull\'alto Yangtze e su Qamdo/Chamdo, l\'Esercito Popolare di Liberazione controlla l\'intero Kham orientale fino alla linea del Salween, mentre il Tibet centrale e occidentale (Lhasa, Ü-Tsang, Shigatse, Ngari) resta ancora indipendente sotto il XIV Dalai Lama al 31 dicembre 1950.',
    type: 'field',
    color: '#e67e22',
    coordinates: [
      [96.35, 31.65], // Settore Riwoche / Bacino Salween settentrionale
      [97.17, 31.14], // Qamdo / Chamdo (caduta 19 ott 1950)
      [98.60, 29.68], // Markam / Confine Kham–Yunnan
    ],
    keyForts: [
      { name: 'Qamdo / Chamdo (Sede della Battaglia del 6–19 Ott 1950)', coords: [97.17, 31.14], desc: 'Capoluogo del Kham orientale conquistato dalla 18ª Armata EPL.' },
    ],
    activeSteps: [26],
  },
  {
    id: 'korean_war_kansas_wyoming_line_jun1951',
    name: 'Linea Fortificata Kansas / Wyoming oltre il 38° Parallelo (30 Giugno 1951)',
    nation: 'Comando ONU (UNC — Gen. Ridgway) & Corea del Sud (ROK) vs PVA & Corea del Nord (RPDC)',
    builder: '8ª Armata USA / ROK dopo le Controffensive Thunderbolt, Killer, Ripper & Arresto Offensiva di Primavera (Giu 1951)',
    description:
      'Al 30 giugno 1951 (giorno dell\'offerta radiofonica di negoziati di Ridgway, prima dei colloqui di Kaesong del 10 luglio), il fronte coreano è attestato lungo la Linea Kansas/Wyoming: estuario dell\'Han e basso Imjin (Incheon/Ganghwa ROK-UNC, Ongjin RPDC-PVA, Kaesong/Jangdan RPDC-PVA), Yeoncheon ROK-UNC, Triangolo di Ferro (Cheorwon), Hwacheon, Yanggu, Inje e Sokcho/Goseong oltre il 38° parallelo.',
    type: 'heavy',
    color: '#2b7bb9',
    coordinates: [
      [126.48, 37.75], // Canale Nord Ganghwa / Estuario Han (ROK-UNC vs Ongjin RPDC-PVA)
      [126.72, 37.86], // Basso Imjin a sud di Kaesong/Jangdan (RPDC-PVA)
      [127.07, 38.10], // Yeoncheon (ROK-UNC)
      [127.21, 38.24], // Triangolo di Ferro — Cheorwon (ROK-UNC)
      [127.71, 38.18], // Bacino di Hwacheon (ROK-UNC)
      [128.10, 38.22], // Yanggu & Inje (ROK-UNC)
      [128.48, 38.45], // Sokcho / Goseong a sud del fiume Nam (20% Gangwon Nord ROK-UNC)
    ],
    keyForts: [
      { name: 'Triangolo di Ferro (Cheorwon — Linea Wyoming / Kansas)', coords: [127.21, 38.24], desc: 'Saliente strategico a nord del 38° parallelo conquistato dalle forze ONU a giugno 1951.' },
      { name: 'Fiume Imjin & Kaesong (Offerta Radiofonica 30 Giu)', coords: [126.68, 37.94], desc: 'Kaesong resta RPDC-PVA a sud del 38°; negoziati ancora non aperti fino al 10 luglio.' },
      { name: 'Settore Hwacheon – Yanggu – Sokcho/Goseong', coords: [128.15, 38.24], desc: 'Fascia montana e costiera orientale a nord del 38° parallelo presidiata da ROK-UNC.' },
    ],
    activeSteps: [27],
  },
  {
    id: 'indochina_de_lattre_line_jun1951',
    name: 'Linea Fortificata de Lattre Consolidata attorno al Delta del Fiume Rosso (Giugno 1951)',
    nation: 'Unione Francese (CEFEO — Gen. de Lattre) & Stato del Vietnam vs RDV (Việt Minh)',
    builder: 'Gén. Jean de Lattre de Tassigny (Dopo le Battaglie di Vĩnh Yên, Mạo Khê & Fiume Đáy, Gen–Giu 1951)',
    description:
      'Dopo aver respinto tra gennaio e giugno 1951 le tre grandi offensive convenzionali di Võ Nguyên Giáp a Vĩnh Yên, Mạo Khê e sul Fiume Đáy / Ninh Bình, la cinta di oltre 900 fortini in calcestruzzo protegge stabilmente il Delta del Fiume Rosso (Hà Nội, Hải Phòng, Bắc Ninh, Hải Dương, Hưng Yên, Thái Bình, Nam Định, Ninh Bình, Vĩnh Phúc), mentre Việt Bắc e Annam Nord restano 100% Việt Minh.',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [105.50, 21.14], // Sơn Tây
      [105.60, 21.31], // Vĩnh Yên (Vittoria gen 1951)
      [106.07, 21.19], // Bắc Ninh
      [106.58, 21.06], // Mạo Khê / Đông Triều (Vittoria mar 1951)
      [106.68, 20.84], // Hải Phòng
      [105.97, 20.25], // Ninh Bình / Fiume Đáy (Vittoria mag–giu 1951)
    ],
    keyForts: [
      { name: 'Vĩnh Yên & Mạo Khê (Settori Nord Delta)', coords: [105.60, 21.31], desc: 'Perni settentrionali dove le divisioni regolari Việt Minh vengono respinte nel gen–mar 1951.' },
      { name: 'Fiume Đáy & Ninh Bình (Settore Sud Delta)', coords: [105.97, 20.25], desc: 'Teatro dell\'offensiva di maggio–giugno 1951 contenuta dalle forze franco-vietnamite.' },
    ],
    activeSteps: [27],
  },
  {
    id: 'korean_war_panmunjom_mdl_dec1951',
    name: 'Linea di Demarcazione Militare (MDL) di Panmunjom & Guerra di Trincea 1951–1952 (Old Baldy, White Horse, Triangle Hill)',
    nation: 'Comando ONU (UNC — Ridgway / Clark / Van Fleet) & Corea del Sud (ROK) vs PVA & Corea del Nord (RPDC)',
    builder: 'Accordo di Panmunjom sulla MDL Provvisoria (27 Novembre 1951 — Trincee fino al 31 Dicembre 1952)',
    description:
      'Tra il 27 novembre 1951 e il 31 dicembre 1952 il fronte coreano rimane congelato in una dura guerra di trincea lungo la Linea di Demarcazione Militare (MDL) di Panmunjom: aspri combattimenti locali su Old Baldy, White Horse e Triangle Hill nell\'autunno 1952 non producono alcun mutamento provinciale ADM1 (Kaesong e Ongjin restano RPDC-PVA, il 90% del Gyeonggi-do e il 25% del Gangwon settentrionale restano ROK-UNC). I negoziati restano bloccati sui prigionieri di guerra e nessun armistizio sarà firmato fino al 27 luglio 1953.',
    type: 'heavy',
    color: '#2b7bb9',
    coordinates: [
      [126.48, 37.75], // Canale Nord Ganghwa / Estuario Han (ROK-UNC vs Ongjin RPDC-PVA)
      [126.68, 37.96], // Panmunjom / Sud-est di Kaesong (RPDC-PVA)
      [127.05, 38.16], // Linea Jamestown a nord di Yeoncheon (Old Baldy / White Horse)
      [127.23, 38.28], // Triangolo di Ferro — Cheorwon / Kimhwa / Triangle Hill
      [128.00, 38.31], // Bloody Ridge & Heartbreak Ridge a nord di Yanggu
      [128.14, 38.29], // Conca del Punchbowl (Haean) a nord di Inje
      [128.46, 38.52], // Fascia costiera orientale fino a Goseong / Kosong (25% Gangwon Nord ROK-UNC)
    ],
    keyForts: [
      { name: 'Panmunjom & Settore di Kaesong (Colloqui Sospesi / Nessun Armistizio 1952)', coords: [126.68, 37.96], desc: 'Sede dei negoziati d\'armistizio bloccati sulla questione del rimpatrio dei prigionieri fino al 1953.' },
      { name: 'Quote Old Baldy, White Horse & Triangle Hill (Settore Ovest/Centro)', coords: [127.21, 38.24], desc: 'Caposaldi collinari contesi in sanguinose battaglie di posizione nell\'autunno 1952 lungo la MDL.' },
      { name: 'Saliente di Punchbowl (Haean), Heartbreak Ridge & Goseong', coords: [128.10, 38.30], desc: 'Saliente ROK-UNC nel Gangwon settentrionale oltre il 38° parallelo senza variazioni ADM1 nel 1952.' },
    ],
    activeSteps: [28, 29],
  },
  {
    id: 'indochina_hoa_binh_salient_dec1951',
    name: 'Saliente Fortificato di Hòa Bình, Corridoio del Fiume Nero & Linea de Lattre (14 Novembre – 31 Dicembre 1951)',
    nation: 'Unione Francese (CEFEO — Gen. de Lattre / Gen. Salan) & Stato del Vietnam vs RDV (Việt Minh — Giáp)',
    builder: 'Operazione Lotus (14 Novembre 1951 — Gén. Jean de Lattre de Tassigny & Gén. Raoul Salan)',
    description:
      'Il 14 novembre 1951 le forze dell\'Unione Francese avanzano oltre la Linea de Lattre riconquistando Hòa Bình, il corridoio del Fiume Nero (Đà) da Trung Hà/Ba Vì e la Route Coloniale 6. Al 31 dicembre 1951 le divisioni 304, 308 e 312 di Võ Nguyên Giáp investono i capisaldi lungo il Fiume Nero e la RC6, ma Hòa Bình resta presidiata dalle truppe franco-vietnamite (verrà evacuata solo nel febbraio 1952).',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [105.34, 20.81], // Hòa Bình (Saliente avanzato CEFEO/SVN sul Fiume Nero)
      [105.38, 21.08], // Massiccio del Ba Vì / Tu Vũ sul Fiume Nero
      [105.50, 21.14], // Sơn Tây / Linea de Lattre
      [105.85, 21.03], // Hà Nội
      [106.68, 20.84], // Hải Phòng
      [105.97, 20.25], // Ninh Bình / Fiume Đáy
    ],
    keyForts: [
      { name: 'Campo Trincerato di Hòa Bình (14 Nov – 31 Dic 1951)', coords: [105.34, 20.81], desc: 'Città del Paese Mường riconquistata e presidiata da CEFEO/SVN al 31 dicembre 1951 sotto contrattacco Việt Minh.' },
      { name: 'Corridoio del Fiume Nero (Đà), Ba Vì & RC6', coords: [105.38, 21.08], desc: 'Arteria fluviale e stradale difesa dai capisaldi francesi contro le divisioni 308 e 312 di Giáp.' },
    ],
    activeSteps: [28],
  },
  {
    id: 'indochina_na_san_airhead_de_lattre_dec1952',
    name: 'Linea de Lattre, Campo Trincerato Aerotrasportato di Nà Sản & Sacca di Lai Châu (Dicembre 1952)',
    nation: 'Unione Francese (CEFEO — Gen. Salan) & Stato del Vietnam vs RDV (Việt Minh — Campagna del Nord-Ovest)',
    builder: 'CEFEO — Campo Trincerato di Nà Sản (Ott–Dic 1952) & Difesa del Delta dopo Evacuazione Hòa Bình',
    description:
      'Al 31 dicembre 1952 il Việt Minh controlla Hòa Bình (evacuata dai francesi il 22–24 febbraio 1952), Nghĩa Lộ (18 ott), Sơn La (22 nov) ed espugna la conca di Điện Biên Phủ (30 novembre 1952) senza però aver invaso il Laos. L\'Unione Francese e lo Stato del Vietnam presidiano la cintura fortificata de Lattre attorno al Delta del Fiume Rosso (Hà Nội – Hải Phòng – Fiume Đáy) insieme alle due sacche aerotrasportate isolate nel Nord-Ovest: il campo trincerato di Nà Sản nel Sơn La (5% francese dopo la vittoriosa difesa del 30 nov – 2 dic 1952) e la fascia settentrionale di Lai Châu – Phong Thổ (25% francese).',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [103.15, 22.06], // Lai Châu / Phong Thổ (25% CEFEO/Fédération Taï isolato a nord)
      [104.04, 21.22], // Campo trincerato aerotrasportato di Nà Sản (5% CEFEO nel Sơn La)
      [105.50, 21.14], // Sơn Tây (Linea de Lattre dopo sgombero Hòa Bình & Operazione Lorraine)
      [105.85, 21.03], // Hà Nội (Cuore del Delta)
      [106.68, 20.84], // Hải Phòng
      [105.97, 20.25], // Ninh Bình / Fiume Đáy
    ],
    keyForts: [
      { name: 'Campo Trincerato Aerotrasportato di Nà Sản (Sơn La · 5% CEFEO)', coords: [104.04, 21.22], desc: 'Riccio aerotrasportato tenuto dai francesi (Col. Jean Gilles) dopo la vittoria difensiva del 30 nov – 2 dic 1952 contro il Việt Minh.' },
      { name: 'Ridotto Settentrionale di Lai Châu & Phong Thổ (25% CEFEO/Taï)', coords: [103.15, 22.06], desc: 'Ultima fascia settentrionale franco-tai dopo la conquista Việt Minh di Điện Biên Phủ (30 nov 1952).' },
      { name: 'Cintura Fortificata del Delta del Fiume Rosso (Linea de Lattre)', coords: [105.85, 21.03], desc: 'Perimetro difensivo tra Hà Nội, Hải Phòng e il Fiume Đáy dopo l\'evacuazione di Hòa Bình (feb) e l\'Operazione Lorraine (ott–nov 1952).' },
    ],
    activeSteps: [29],
  },
  {
    id: 'korean_dmz_armistice_1953',
    name: 'Zona Demilitarizzata Coreana (DMZ · Armistizio di Panmunjom)',
    nation: 'Corea (DMZ ONU / RPDC)',
    builder: 'Comando ONU (UNC), Corea del Nord (KPA) & Volontari Popolari Cinesi (PVA) — 27 Luglio 1953',
    description:
      'Sancita dall\'Armistizio di Panmunjom firmato il 27 luglio 1953 dopo la battaglia finale sul saliente di Kumsong, la Zona Demilitarizzata (DMZ) larga 4 km stabilizza la divisione tra Repubblica di Corea (ROK) e Repubblica Popolare Democratica di Corea (PRK): partendo dall\'estuario del Fiume Imjin lascia Kaesong, Ongjin, Haeju e Sariwon a nord (PRK) e attraversa in diagonale verso nord-est Chorwon, l\'area a sud di Kumsong e le alture oltre il 38° parallelo fino a Sokcho/Kosong sul Mar del Giappone.',
    type: 'heavy',
    color: '#f59e0b',
    coordinates: [
      [126.58, 37.78], // Estuario Fiume Imjin / Baia di Ganghwa
      [126.68, 37.95], // Panmunjom (a sud-est di Kaesong)
      [127.18, 38.24], // Settore di Chorwon / Triangolo di Ferro
      [127.60, 38.30], // Saliente di Kumsong (rettificato nel lug 1953)
      [128.14, 38.34], // Punchbowl / Settore di Inje–Yanggu
      [128.36, 38.62], // Goseong / Costa orientale oltre il 38° parallelo
    ],
    keyForts: [
      { name: 'Panmunjom · Joint Security Area (JSA)', coords: [126.68, 37.95], desc: 'Sede della firma dell\'Armistizio di Corea il 27 luglio 1953 e della Commissione Militare di Armistizio (MAC).' },
      { name: 'Settore di Kumsong & Chorwon (DMZ Centrale)', coords: [127.60, 38.30], desc: 'Teatro dell\'ultima offensiva cinese del luglio 1953 prima del congelamento nella DMZ.' },
      { name: 'Settore Orientale oltre il 38° Parallelo (Kosong)', coords: [128.36, 38.62], desc: 'Territori settentrionali del Gangwon sudcoreano inclusi a sud della DMZ armistiziale.' },
    ],
    activeSteps: [30, 31, 32, 33, 34, 35],
  },
  {
    id: 'indochina_dien_bien_phu_castor_laos_dec1953',
    name: 'Campo Trincerato di Điện Biên Phủ (Op. Castor) & Offensiva Laos',
    nation: 'Unione Francese / Việt Minh',
    builder: 'CEFEO (Piano Navarre — Gen. Gilles / Col. de Castries) vs. Việt Minh & Pathet Lao (Gen. Giáp)',
    description:
      'Al 31 dicembre 1953, sgomberati dai francesi sia Nà Sản nel Sơn La (agosto) sia Lai Châu (dicembre), il Việt Minh domina quasi tutto il Nord-Ovest vietnamita e insieme al Pathet Lao ha invaso Phongsaly, Houaphanh e Khammouane (Thakhek) in Laos. Il 20 novembre 1953 l\'Operazione Castor ha tuttavia rioccupato la conca di Điện Biên Phủ trasformandola in campo trincerato aerotrasportato francese ancora pienamente attivo e non ancora caduto (la battaglia decisiva inizierà solo nel marzo 1954), mentre la Linea de Lattre difende il Delta del Fiume Rosso.',
    type: 'heavy',
    color: '#3498db',
    coordinates: [
      [103.02, 21.39], // Campo trincerato di Điện Biên Phủ (Operazione Castor, attivo)
      [104.05, 20.42], // Sam Neua / Houaphanh (Việt Minh & Pathet Lao in Laos)
      [105.00, 17.40], // Thakhek / Khammouane (Incursione sul Medio Laos, dic 1953)
      [105.50, 21.14], // Sơn Tây / Linea de Lattre
      [105.85, 21.03], // Hà Nội (Delta del Fiume Rosso)
      [106.68, 20.84], // Hải Phòng
    ],
    keyForts: [
      { name: 'Campo Trincerato di Điện Biên Phủ (Op. Castor, 20 Nov 1953)', coords: [103.02, 21.39], desc: 'Base aerotrasportata CEFEO/Col. de Castries rioccupata il 20 nov 1953: al 31 dicembre 1953 è ancora attiva e non caduta.' },
      { name: 'Fronte Laos (Houaphanh · Phongsaly · Thakhek)', coords: [104.05, 20.42], desc: 'Settore orientale e settentrionale del Laos penetrato da Việt Minh e Pathet Lao nel 1953.' },
      { name: 'Perimetro Fortificato del Delta (Linea de Lattre)', coords: [105.85, 21.03], desc: 'Ridotto principale franco-vietnamita tra Hà Nội, Hải Phòng e il Fiume Đáy.' },
    ],
    activeSteps: [30],
  },
  {
    id: 'vietnam_17th_parallel_dmz_1954',
    name: 'Linea di Demarcazione al 17° Parallelo (Bến Hải DMZ) & Enclave 300 Giorni di Hải Phòng',
    nation: 'Repubblica Democratica del Vietnam (RDV) vs Stato del Vietnam (SVN) & Unione Francese',
    builder: 'Accordi di Ginevra (20–21 Luglio 1954) & ICSC (India–Canada–Polonia)',
    description:
      'Dopo la caduta di Điện Biên Phủ (7 maggio 1954), gli Accordi di Ginevra dividono provvisoriamente il Vietnam lungo il fiume Bến Hải al 17° parallelo (Vĩnh Linh a nord RDV, Đông Hà a sud SVN) separando i territori con una DMZ presidiata dall\'ICSC. Al 31 dicembre 1954 il perimetro portuaria di Hải Phòng e Hồng Gai permane ancora sotto raggruppamento franco-vietnamita (SVN) per la clausola dei 300 giorni fino al 16 maggio 1955.',
    type: 'heavy',
    color: '#e67e22',
    coordinates: [
      [106.56, 17.00], // Confine Laos / Distretto di Vĩnh Linh (17° Parallelo)
      [107.05, 16.95], // Ponte Hiền Lương sul fiume Bến Hải (DMZ)
      [107.18, 17.02], // Sbocco Cửa Tùng al Mar Cinese Meridionale
      [106.68, 20.84], // Perimetro 300 giorni di Hải Phòng (SVN / CEFEO)
      [107.08, 20.95], // Corridoio costiero di Hồng Gai / Quảng Ninh
    ],
    keyForts: [
      { name: 'DMZ del Fiume Bến Hải (17° Parallelo · Vĩnh Linh vs Đông Hà)', coords: [107.05, 16.95], desc: 'Linea di partizione militare sancita dagli Accordi di Ginevra (20–21 lug 1954).' },
      { name: 'Enclave dei 300 Giorni di Hải Phòng–Hồng Gai (SVN / CEFEO)', coords: [106.68, 20.84], desc: 'Testa di ponte d\'evacuazione Operazione Passage to Freedom attiva sino al 16 mag 1955.' },
    ],
    activeSteps: [31],
  },
  {
    id: 'algeria_aures_kabylie_insurgency_1954',
    name: 'Fronte Insurrezionale Aurès–Cabilia ("Toussaint Rouge", 1° Novembre 1954)',
    nation: 'Francia (Quarta Repubblica · Algérie française) vs FLN / ALN',
    builder: 'Primi Maquis del FLN (Aurès & Cabilia) · Operazioni dell\'Esercito Francese (Nov–Dic 1954)',
    description:
      'Attivato nella notte del 1° novembre 1954 ("Toussaint Rouge") dall\'Aurès (Batna, Khenchela, Arris) alla Cabilia (Tizi Ouzou, Béjaïa), segna lo scoppio della Guerra d\'Algeria con il rafforzamento delle colonne militari francesi inviate dal governo Mendès France.',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [4.05, 36.71], // Tizi Ouzou (Grande Cabilia)
      [5.08, 36.75], // Béjaïa / Valle del Soummam
      [6.17, 35.55], // Batna / Massiccio dell'Aurès
      [7.14, 35.43], // Khenchela (Frontiera orientale algerina)
    ],
    keyForts: [
      { name: 'Massiccio dell\'Aurès (Batna · Khenchela — Zona I FLN)', coords: [6.17, 35.55], desc: 'Focolaio principale dell\'insurrezione armata del 1° novembre 1954.' },
      { name: 'Cabilia (Tizi Ouzou · Béjaïa — Zona III FLN)', coords: [4.05, 36.71], desc: 'Settore montuoso cabile di resistenza anticoloniale dal novembre 1954.' },
    ],
    activeSteps: [31, 32, 33, 34, 35],
  },
  {
    id: 'vietnam_17th_parallel_dmz_1955',
    name: 'Linea di Partizione del 17° Parallelo (Fiume Bến Hải — DMZ Nord/Sud Vietnam)',
    nation: 'Repubblica Democratica del Vietnam (RDV) vs Repubblica del Vietnam (SVN)',
    builder: 'Accordi di Ginevra · Sgombero di Hải Phòng Completato il 16 Maggio 1955',
    description:
      'Completato il ritiro delle ultime truppe francesi da Hải Phòng il 16 maggio 1955, la Repubblica Democratica del Vietnam controlla il 100% del territorio a nord del 17° parallelo, mentre a sud del fiume Bến Hải Ngô Đình Diệm proclama la Repubblica del Vietnam il 26 ottobre 1955.',
    type: 'heavy',
    color: '#e67e22',
    coordinates: [
      [106.56, 17.00], // Confine Laos / Distretto di Vĩnh Linh (17° Parallelo)
      [107.05, 16.95], // Ponte Hiền Lương sul fiume Bến Hải (DMZ)
      [107.18, 17.02], // Sbocco Cửa Tùng al Mar Cinese Meridionale
    ],
    keyForts: [
      { name: 'DMZ del Fiume Bến Hải (17° Parallelo · Vĩnh Linh vs Đông Hà)', coords: [107.05, 16.95], desc: 'Confine di fatto tra RDV (100% Nord dopo sgombero Hải Phòng) e nuova Repubblica del Vietnam (26 ott 1955).' },
    ],
    activeSteps: [32, 33, 34, 35],
  },
  {
    id: 'cyprus_eoka_insurgency_1955',
    name: 'Insurrezione Anti-Coloniale EOKA a Cipro (1° Apr 1955 · Emergenza 26 Nov)',
    nation: 'Impero Britannico (Colonia della Corona di Cipro) vs EOKA',
    builder: 'Campagna Armata EOKA (Georgios Grivas) · Operazioni Militari Britanniche (Sir John Harding)',
    description:
      'Dal 1° aprile 1955 la guerriglia greco-cipriota dell\'EOKA conduce sabotaggi e imboscate contro basi e presidi britannici per l\'Enosis (unione con la Grecia), spingendo il governatore Sir John Harding a proclamare lo stato d\'emergenza il 26 novembre 1955.',
    type: 'field',
    color: '#e11d48',
    coordinates: [
      [33.38, 35.19], // Nicosia
      [32.88, 34.93], // Monti Troodos (roccaforte EOKA)
      [33.04, 34.68], // Limassol
      [33.94, 35.12], // Famagosta
    ],
    keyForts: [
      { name: 'Nicosia (Comando Emergenza Sir John Harding)', coords: [33.38, 35.19], desc: 'Stato d\'emergenza proclamato il 26 novembre 1955.' },
      { name: 'Massiccio del Troodos (Basi Guerriglia EOKA)', coords: [32.88, 34.93], desc: 'Rifugio montuoso dei combattenti di Georgios Grivas ("Digenis").' },
    ],
    activeSteps: [32, 33, 34, 35],
  },
  {
    id: 'sudan_torit_civil_war_1955',
    name: 'Insurrezione del Sudan Meridionale (Ammutinamento di Torit, 18 Agosto 1955)',
    nation: 'Condominio Anglo-Egiziano / Governo di Khartoum vs Insorti del Sud Sudan',
    builder: 'Ammutinamento dell\'Equatorial Corps (Torit) · Inizio Prima Guerra Civile Sudanese',
    description:
      'Il 18 agosto 1955 l\'ammutinamento delle unità meridionali dell\'Equatorial Corps a Torit incendia Equatoria, Bahr el Ghazal e Upper Nile, aprendo la Prima Guerra Civile Sudanese alla vigilia dell\'indipendenza del 1° gennaio 1956.',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [32.57, 4.41],  // Torit (Equatoria Orientale)
      [31.58, 4.85],  // Juba
      [28.00, 7.70],  // Wau (Bahr el Ghazal)
      [31.65, 9.53],  // Malakal (Upper Nile)
    ],
    keyForts: [
      { name: 'Torit (Focolaio Ammutinamento 18 Ago 1955)', coords: [32.57, 4.41], desc: 'Casermaggio dell\'Equatorial Corps dove ha inizio la Prima Guerra Civile Sudanese.' },
      { name: 'Juba (Capoluogo di Equatoria)', coords: [31.58, 4.85], desc: 'Principale snodo fluviale e amministrativo del Sudan meridionale.' },
    ],
    activeSteps: [32, 33, 34, 35],
  },
  {
    id: 'suez_sinai_unef_occupation_line_1956',
    name: 'Crisi di Suez — Fascia Cuscinetto UNEF & Occupazione Israeliana di Sinai/Gaza (Dic 1956)',
    nation: 'Egitto / Caschi Blu ONU (UNEF) vs Israele (Occupazione Sinai & Gaza)',
    builder: 'Operazione Kadesh (IDF) · Forza di Pace ONU (UNEF dopo Evacuazione UK/FRA 22 Dic 1956)',
    description:
      'Dopo l\'evacuazione anglo-francese di Port Said (22 dicembre 1956) sotto la vigilanza dei Caschi Blu dell\'UNEF, Israele mantiene al 31 dicembre 1956 l\'occupazione militare della Striscia di Gaza e di oltre l\'80% della Penisola del Sinai fino al Passo del Mitla, al Sinai centro-orientale e a Sharm el-Sheikh (evacuazione completata tra gennaio e marzo 1957).',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [34.46, 31.50], // Striscia di Gaza
      [33.80, 31.13], // El Arish (Nord Sinai)
      [32.95, 30.00], // Zona cuscinetto Passo del Mitla / Est Canale
      [34.33, 27.91], // Sharm el-Sheikh (Stretto di Tiran)
    ],
    keyForts: [
      { name: 'Port Said & Zona del Canale (UNEF ONU)', coords: [32.30, 31.26], desc: 'Evacuata da UK/Francia il 22 dic 1956; presidio ONU UNEF.' },
      { name: 'El Arish & Passo del Mitla (Fronte IDF nel Sinai)', coords: [33.80, 31.13], desc: 'Oltre l\'80% del Sinai ancora sotto occupazione israeliana al 31 dic 1956.' },
      { name: 'Sharm el-Sheikh / Stretto di Tiran', coords: [34.33, 27.91], desc: 'Caposaldo meridionale israeliano sul Mar Rosso fino al marzo 1957.' },
    ],
    activeSteps: [33],
  },
  {
    id: 'algeria_morice_line_1957',
    name: 'Linea Morice (Barrage Elettrificato Algero-Tunisino, Set 1957) & Assedio di Sidi Ifni',
    nation: 'Francia (Algeria) · Spagna (AOS) vs. FLN / ALN',
    builder: 'Ministro André Morice (Genio Militare Francese, Set 1957) & Esercito di Liberazione Marocchino (Nov–Dic 1957)',
    description:
      'Completata nel settembre 1957 tra Bône (Annaba), Souk Ahras, Tébessa e Negrine, la Linea Morice (reticolati elettrificati, campi minati e radar da 320 km) isola l\'ALN algerina dalle retrovie nella neonata Repubblica di Tunisia. Sulla sponda atlantica, dal 23 novembre 1957 Sidi Ifni resiste assediata lungo un perimetro difensivo spagnolo.',
    type: 'heavy',
    color: '#2563eb',
    coordinates: [
      [7.76, 36.90], // Bône / Annaba (estremo nord Linea Morice)
      [7.95, 36.28], // Souk Ahras
      [8.12, 35.40], // Tébessa
      [7.52, 34.49], // Negrine / Chott el-Gharsa (sud Barrage Est)
    ],
    keyForts: [
      { name: 'Bône / Annaba (Caposaldo Nord Linea Morice)', coords: [7.76, 36.90], desc: 'Sbarramento elettrificato costiero e radar lungo la frontiera tunisina.' },
      { name: 'Souk Ahras — Tébessa (Settore Centrale Barrage Est)', coords: [8.12, 35.40], desc: 'Fascia minata ed elettrificata che blocca i convogli ALN dalla Tunisia.' },
    ],
    activeSteps: [34, 35, 36, 37, 38],
  },
  {
    id: 'taiwan_strait_kinmen_matsu_1958',
    name: 'Fronte dello Stretto di Taiwan (Crisi di Kinmen / Quemoy & Matsu, Ago–Dic 1958)',
    nation: 'Repubblica Popolare Cinese (EPL) vs Repubblica di Cina (ROC / 7ª Flotta USA)',
    builder: 'Artiglieria EPL su Xiamen–Weitou (23 Ago 1958) · Difesa Fortificata ROC di Kinmen e Matsu',
    description:
      'Dal 23 agosto 1958 l\'Esercito Popolare di Liberazione scaglia oltre 470.000 proiettili contro le isole costiere fortificate di Kinmen (Quemoy) e Matsu nella Seconda Crisi dello Stretto di Taiwan; grazie ai rifornimenti scortati dalla 7ª Flotta USA e alla superiorità aerea ROC sui cieli dello Stretto, Taiwan mantiene il 100% delle isole al 31 dicembre 1958.',
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [118.08, 24.48], // Xiamen (Batterie costiere EPL Fujian)
      [118.38, 24.44], // Grande & Piccola Kinmen (Presidio ROC)
      [119.93, 26.16], // Arcipelago Matsu / Nangan (Presidio ROC)
    ],
    keyForts: [
      { name: 'Kinmen / Quemoy & Lieyu (Caposaldi Insulari ROC)', coords: [118.38, 24.44], desc: 'Guarnigione nazionalista sotto bombardamento EPL dal 23 agosto 1958 (0 perdite territoriali ROC).' },
      { name: 'Arcipelago di Matsu / Fujian Costiero', coords: [119.93, 26.16], desc: 'Avamposto settentrionale ROC nello Stretto di Taiwan di fronte alle batterie di Fuzhou/Xiamen.' },
    ],
    activeSteps: [35],
  },
  {
    id: 'cuba_sierra_maestra_sanctuary_1956_1957',
    name: 'Fronte Guerrigliero M-26-7 della Sierra Maestra (Granma · La Plata · El Uvero, 1956–1957)',
    nation: 'Ejército Rebelde / Movimento 26 Luglio (Fidel Castro, Che Guevara, Raúl Castro)',
    builder: 'Colonne Ribelli sulla Cordigliera della Sierra Maestra (Oriente)',
    description:
      'Dopo lo sbarco dello yacht Granma a Playa Las Coloradas (2 dicembre 1956), i superstiti organizzano il santuario guerrigliero inespugnabile della Sierra Maestra (Comandancia General a La Plata e vittoria di El Uvero del 28 maggio 1957), trasformando i crinali meridionali dell\'Oriente nel focolaio armato della Rivoluzione Cubana.',
    type: 'field',
    color: '#ef4444',
    coordinates: [
      [-77.41, 19.93], // Playa Las Coloradas (Sbarco Granma, 2 Dic 1956)
      [-76.89, 20.02], // La Plata / Pico Turquino (Comandancia General)
      [-76.40, 19.97], // El Uvero (Vittoria M-26-7, 28 Mag 1957)
    ],
    keyForts: [
      { name: 'Playa Las Coloradas (Granma, 2 Dic 1956)', coords: [-77.41, 19.93], desc: 'Punto di sbarco degli 82 rivoluzionari guidati da Fidel Castro.' },
      { name: 'La Plata & El Uvero (Comandancia Sierra Maestra)', coords: [-76.89, 20.02], desc: 'Quartier generale montano di Fidel Castro consolidato dopo El Uvero (28 mag 1957).' },
    ],
    activeSteps: [33, 34],
  },
  {
    id: 'cuba_santa_clara_sierra_maestra_1958',
    name: 'Offensiva Finale della Rivoluzione Cubana (Santa Clara · Yaguajay · Santiago, 31 Dic 1958)',
    nation: 'Esercito Ribelle (M-26-7: Castro, Guevara, Cienfuegos) vs Esercito di Batista (CUB)',
    builder: 'Colonne Ribelli nella Sierra Maestra, Sierra del Escambray e Oriente (Dic 1958)',
    description:
      'Alla sera del 31 dicembre 1958 — poche ore prima della fuga di Fulgencio Batista all\'Avana all\'alba del 1° gennaio 1959 — le colonne del Movimento 26 Luglio comandate da Fidel Castro stringono l\'assedio attorno a Santiago de Cuba nell\'Oriente (90% liberato), mentre Ernesto "Che" Guevara travolge il treno blindato a Santa Clara e Camilo Cienfuegos espugna Yaguajay in Las Villas.',
    type: 'field',
    color: '#f59e0b',
    coordinates: [
      [-79.96, 22.41], // Santa Clara (Battaglia di Las Villas — Che Guevara)
      [-79.24, 22.33], // Yaguajay (Camilo Cienfuegos)
      [-76.62, 20.38], // Bayamo / Corridoio Oriente (Guisa–Palma Soriano)
      [-75.83, 20.02], // Santiago de Cuba (Assediata al 31 dic 1958)
    ],
    keyForts: [
      { name: 'Santa Clara & Treno Blindato (Las Villas, Che Guevara)', coords: [-79.96, 22.41], desc: 'Battaglia decisiva del 28–31 dic 1958 che spezza in due i collegamenti dell\'esercito di Batista.' },
      { name: 'Santiago de Cuba & Sierra Maestra (Oriente — Fidel Castro)', coords: [-75.83, 20.02], desc: 'L\'Oriente è al 90% in mano ribelle alla vigilia del crollo del regime del 1° gen 1959.' },
    ],
    activeSteps: [35],
  },
  {
    id: 'laos_ho_chi_minh_trail_1959',
    name: 'Fronte del Pathet Lao, Corridoio del Sentiero di Ho Chi Minh (Gruppo 559) & Guerriglia Sud Vietnam (Mag–Dic 1959)',
    nation: 'Vietnam del Nord (RDV / Gruppo 559) & Pathet Lao vs Regno del Laos & Repubblica del Vietnam',
    builder: 'Gruppo 559 & Gruppo 959 di Hanoi (Maggio–Luglio 1959) · Nuclei Guerriglieri Altipiani Centrali & Delta Mekong',
    description:
      'Dopo l\'arresto di Souphanouvong (28 luglio 1959), il Pathet Lao appoggiato da Hanoi riapre la guerra civile in Phongsaly, Houaphanh e Piana delle Giare. Parallelamente il Gruppo 559 nordvietnamita apre dal maggio 1959 il Sentiero di Ho Chi Minh lungo il Laos orientale rifornendo la guerriglia rurale Viet Cong negli Altipiani Centrali e nel Delta del Mekong.',
    type: 'field',
    color: '#ef4444',
    coordinates: [
      [102.11, 21.68], // Phongsaly (Pathet Lao / RDV)
      [104.05, 20.42], // Sam Neua / Houaphanh (Pathet Lao / Gruppo 959)
      [103.15, 19.45], // Xiangkhouang / Piana delle Giare
      [105.65, 16.55], // Corridoio Sentiero Ho Chi Minh (Savannakhet / Laos Orientale)
      [106.83, 14.80], // Attapeu / Tri-border verso Altipiani Centrali (Kon Tum / Gia Lai)
      [108.00, 13.98], // Pleiku / Gia Lai (Altipiani Centrali Vietnam del Sud)
      [106.37, 10.24], // Bến Tre / Delta del Mekong (Guerriglia rurale fine 1959)
    ],
    keyForts: [
      { name: 'Phongsaly & Sam Neua / Houaphanh (Riconquista Pathet Lao, Lug 1959)', coords: [104.05, 20.42], desc: 'Province settentrionali laotiane riprese da Pathet Lao e Gruppo 959 dopo l\'arresto di Souphanouvong.' },
      { name: 'Sentiero di Ho Chi Minh — Gruppo 559 (Mag 1959)', coords: [106.00, 16.20], desc: 'Corridoio logistico nella Cordigliera Annamita tra Laos orientale e Altipiani Centrali del Vietnam del Sud.' },
      { name: 'Delta del Mekong (Bến Tre / Cà Mau / Đồng Tháp)', coords: [106.37, 10.24], desc: 'Focolaio dell\'insurrezione armata rurale Viet Cong contro la Legge 10/59 alla fine del 1959 (pre-FNL 1960).' },
    ],
    activeSteps: [36],
  },
  {
    id: 'sino_indian_border_clashes_1959',
    name: 'Fronte Confinario Sino-Indiano (Aksai Chin / Passo Kongka & Linea McMahon / Longju, Ago–Ott 1959)',
    nation: 'Repubblica Popolare Cinese (EPL) vs Repubblica dell\'India',
    builder: 'EPL (Rivolta di Lhasa Mar 1959 · Strada Xinjiang–Tibet Aksai Chin) vs Pattuglie di Frontiera Indiane',
    description:
      'In seguito alla Rivolta di Lhasa (10–21 mar), alla fuga del XIV Dalai Lama in India e all\'abolizione del Kashag (28 mar 1959), scoppiano i primi scontri armati lungo la frontiera himalayana a Longju sulla Linea McMahon (25 agosto 1959) e al Passo Kongka nel Ladakh / Aksai Chin (20–21 ottobre 1959).',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [79.04, 34.33], // Passo Kongka / Aksai Chin (20–21 Ott 1959)
      [81.20, 32.10], // Asse Xinjiang–Tibet G219 (Ngari / Tibet Occidentale)
      [91.17, 29.65], // Lhasa (Abolizione Kashag 28 Mar 1959 · EPL)
      [93.38, 28.45], // Longju / Linea McMahon NEFA (25 Ago 1959)
    ],
    keyForts: [
      { name: 'Passo Kongka / Aksai Chin (Scontri 20–21 Ott 1959)', coords: [79.04, 34.33], desc: 'Scontro tra pattuglie indiane ed EPL che consolida il controllo de facto della RPC sull\'Aksai Chin.' },
      { name: 'Lhasa (Scioglimento Kashag, 28 Mar 1959)', coords: [91.17, 29.65], desc: 'Soppressione del governo tradizionale tibetano e pieno controllo diretto RPC su Xizang.' },
      { name: 'Longju / Linea McMahon — NEFA (Scontro 25 Ago 1959)', coords: [93.38, 28.45], desc: 'Primo scontro armato sulla frontiera himalayana orientale dopo l\'esilio del Dalai Lama.' },
    ],
    activeSteps: [36, 37, 38],
  },
  {
    id: 'congo_crisis_onuc_front_1960',
    name: 'Fronte della Crisi del Congo (Secessioni Katanga/Sud Kasai · Rivale Stanleyville & ONUC, Lug–Dic 1960)',
    nation: 'Repubblica del Congo & ONUC vs. Stato del Katanga, Sud Kasai & Stanleyville',
    builder: 'Caschi Blu ONUC · ANC (Mobutu) · Gendarmeria Katanghese (Tshombe) · Governo Rivale di Stanleyville (Gizenga)',
    description:
      'Dall\'11 luglio al 31 dicembre 1960 l\'ex Congo Belga si frammenta lungo quattro poli contrapposti: il governo centrale a Léopoldville (Kasa-Vubu / Mobutu, con Lumumba detenuto a Thysville), le secessioni minerarie di Katanga (Élisabethville) e Sud Kasai (Bakwanga) e il governo rivale legittimista proclamato da Antoine Gizenga a Stanleyville il 12 dicembre.',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [15.31, -4.32], // Léopoldville
      [23.59, -6.15], // Bakwanga (Sud Kasai)
      [27.47, -11.66], // Élisabethville (Katanga)
      [25.92, -2.95], // Kindu (Kivu)
      [25.19, 0.52], // Stanleyville (Province Orientale)
    ],
    keyForts: [
      { name: 'Léopoldville / Thysville (Governo Centrale & ONUC)', coords: [15.31, -4.32], desc: 'Sede del governo Kasa-Vubu / Mobutu e del quartier generale ONUC; Lumumba è detenuto a Thysville dal 1° dic.' },
      { name: 'Élisabethville (Secessione del Katanga — 11 Lug 1960)', coords: [27.47, -11.66], desc: 'Capitale separatista di Moïse Tshombe sostenuta da Union Minière e ufficiali belgi.' },
      { name: 'Stanleyville (Governo Rivale Gizenga — 12 Dic 1960)', coords: [25.19, 0.52], desc: 'Roccaforte orientale lumumbista estesa a Province Orientale e Kivu.' },
    ],
    activeSteps: [37],
  },
  {
    id: 'laos_vientiane_viet_cong_fnl_1960',
    name: 'Fronte Laos (Piana delle Giare / Vientiane) & Fondazione FNL / Viet Cong a Tây Ninh (Dic 1960)',
    nation: 'Pathet Lao, Neutralisti di Kong Le, FNL/Viet Cong & RDV vs. Regno del Laos & Repubblica del Vietnam',
    builder: 'Gruppo 559 RDV · Kong Le & Pathet Lao (LAXI) · Fronte Nazionale di Liberazione (VN37, 20 Dic 1960)',
    description:
      'Dopo la Battaglia di Vientiane (13–16 dicembre 1960), la coalizione tra Kong Le e il Pathet Lao consolida la Piana delle Giare (Xiangkhouang, rifornita da ponte aereo URSS/RDV). Nel Vietnam del Sud la rivolta rurale di Bến Tre (Đồng Khởi) culmina il 20 dicembre 1960 nella fondazione dell\'FNL / Viet Cong nella provincia di Tây Ninh (VN37).',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [102.63, 17.97], // Vientiane
      [103.15, 19.45], // Xiangkhouang / Piana delle Giare (LAXI -> VIE)
      [105.65, 16.55], // Corridoio Sentiero Ho Chi Minh
      [106.10, 11.31], // Tây Ninh (VN37 — Fondazione FNL 20 Dic 1960)
      [106.37, 10.24], // Bến Tre / Delta del Mekong (Đồng Khởi)
    ],
    keyForts: [
      { name: 'Piana delle Giare / Xiangkhouang (LAXI)', coords: [103.15, 19.45], desc: 'Altopiano conquistato dalla coalizione Kong Le – Pathet Lao nel dicembre 1960.' },
      { name: 'Vientiane (Battaglia 13–16 Dic 1960)', coords: [102.63, 17.97], desc: 'Capitale riconquistata dalla destra di Phoumi Nosavan / Principe Boun Oum.' },
      { name: 'Tây Ninh (Fondazione FNL / Viet Cong, 20 Dic 1960)', coords: [106.10, 11.31], desc: 'Luogo di fondazione del Fronte Nazionale di Liberazione del Vietnam del Sud (Nguyễn Hữu Thọ).' },
    ],
    activeSteps: [37],
  },
  {
    id: 'berlin_wall_1961',
    name: 'Muro di Berlino (Berliner Mauer — Chiusura Settoriale 12–13 Ago 1961)',
    nation: 'Repubblica Democratica Tedesca (RDT / DDR) & URSS vs. Berlino Ovest (BRD / Alleati)',
    builder: 'NVA, Volkspolizei & Kampfgruppen der Arbeiterklasse (Direttiva Walter Ulbricht, 12–13 Ago 1961)',
    description:
      'Nella notte tra il 12 e il 13 agosto 1961 le autorità della RDT sigillano con filo spinato e blocchi di cemento l’intero perimetro di 155 km attorno a Berlino Ovest ("Barriera di Protezione Antifascista"), trasformando West-Berlin in un’enclave murata nel Brandeburgo fino al 1989.',
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [13.21, 52.59], // Frohnau / Settore Nord
      [13.38, 52.52], // Porta di Brandeburgo / Bernauer Straße
      [13.39, 52.51], // Checkpoint Charlie (Friedrichstraße)
      [13.44, 52.49], // Kreuzberg / Oberbaumbrücke
      [13.18, 52.41], // Wannsee / Glienicker Brücke (Potsdam)
    ],
    keyForts: [
      { name: 'Porta di Brandeburgo / Bernauer Straße', coords: [13.38, 52.52], desc: 'Sbarramento simbolico centrale tra Ost-Berlin e West-Berlin eretto il 13 agosto 1961.' },
      { name: 'Checkpoint Charlie (Friedrichstraße)', coords: [13.39, 52.51], desc: 'Valico settoriale alleato teatro del confronto tra carri armati USA e URSS il 27–28 ottobre 1961.' },
      { name: 'Ponte di Glienicke (Glienicker Brücke)', coords: [13.09, 52.41], desc: 'Valico sigillato tra Berlino Ovest e Potsdam (Brandeburgo).' },
    ],
    activeSteps: [38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'angola_northern_insurgency_front_1961',
    name: "Fronte della Guerra d'Indipendenza in Angola (Uíge · Zaire · Bengo · Luanda, 1961)",
    nation: 'Portogallo (Forças Armadas) vs. UPA / FNLA & MPLA',
    builder: 'Guerriglia UPA/FNLA nelle foreste dei Dembos e dell’Uíge vs. Controffensiva Portoghese a Nambuangongo (1961)',
    description:
      "Dopo gli assalti di Luanda (4 feb, MPLA) e la rivolta rurale nel nord (15 mar 1961, UPA/FNLA), il Portogallo riconquista entro ottobre i centri abitati come Nambuangongo ma prosegue la guerra di guerriglia in Uíge e Zaire.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [13.23, -8.84], // Luanda (4 Febbraio 1961)
      [14.18, -7.90], // Nambuangongo / Dembos (Bengo)
      [15.05, -7.62], // Carmona / Uíge
      [14.24, -6.26], // São Salvador do Congo / Zaire
    ],
    keyForts: [
      { name: 'Luanda (Assalti alle Prigioni — 4 Feb 1961)', coords: [13.23, -8.84], desc: 'Prima azione armata urbana del MPLA.' },
      { name: 'Nambuangongo / Uíge (Fronte Settentrionale 1961)', coords: [15.05, -7.62], desc: 'Epicentro della rivolta UPA del 15 marzo e della campagna portoghese di rioccupazione.' },
    ],
    activeSteps: [38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'katanga_onuc_front_1961',
    name: 'Fronte ONUC–Katanga (Operazioni Morthor & Unokat · Riunificazione Nord/Sud-Kasai in COD, 1961)',
    nation: 'Repubblica del Congo (Adoula) & Caschi Blu ONUC vs. Stato del Katanga (Tshombe)',
    builder: 'Caschi Blu ONUC & ANC (Léopoldville) vs. Gendarmeria Katanghese (Élisabethville)',
    description:
      'Entro dicembre 1961 il Governo Adoula riassorbe Stanleyville, Kivu e Sud-Kasai, concentrando lo scontro militare attorno al Katanga secessionista (operazioni ONUC Rumpunch, Morthor e Unokat a Élisabethville e Kamina).',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [25.00, -8.74], // Kamina Base (ONUC / Katanga)
      [26.74, -10.99], // Jadotville / Likasi
      [27.47, -11.66], // Élisabethville (Morthor & Unokat)
    ],
    keyForts: [
      { name: 'Élisabethville (Morthor Set & Unokat Dic 1961)', coords: [27.47, -11.66], desc: 'Scontri diretti tra Caschi Blu ONUC e Gendarmeria Katanghese di Tshombe.' },
      { name: 'Base di Kamina', coords: [25.00, -8.74], desc: 'Snodo aereo e logistico conteso nel Katanga settentrionale.' },
    ],
    activeSteps: [38],
  },
  {
    id: 'laos_plain_of_jars_pathet_lao_1961',
    name: 'Fronte del Laos (Piana delle Giare, Khammouane & Savannakhet — Pathet Lao / Sentiero Ho Chi Minh, 1961)',
    nation: 'Pathet Lao, Kong Le & RDV vs. Regno del Laos (Vientiane)',
    builder: 'Pathet Lao · Gruppo 959 & Gruppo 559 RDV',
    description:
      'Nel corso del 1961 la coalizione Pathet Lao–Kong Le espande il proprio controllo su Phongsaly, Houaphanh, la Piana delle Giare e l’asse montano orientale di Khammouane e Savannakhet lungo il Sentiero di Ho Chi Minh.',
    type: 'field',
    color: '#b91c1c',
    coordinates: [
      [103.15, 19.45], // Xiangkhouang / Piana delle Giare
      [104.83, 17.40], // Khammouane (Corridoio Orientale)
      [105.90, 16.55], // Savannakhet Orientale / Tchepone
    ],
    keyForts: [
      { name: 'Piana delle Giare / Xiangkhouang (LAXI)', coords: [103.15, 19.45], desc: 'Roccaforte strategica consolidata nel 1961 prima della Conferenza di Ginevra.' },
      { name: 'Corridoio Tchepone / Savannakhet Orientale', coords: [105.90, 16.55], desc: 'Snodo chiave del Sentiero di Ho Chi Minh lungo la Cordigliera Annamita.' },
    ],
    activeSteps: [38],
  },
  {
    id: 'sino_indian_aksai_chin_front_1962',
    name: 'Fronte Sino-Indiano — Settore Occidentale Aksai Chin / Ladakh (Ott–Nov 1962)',
    nation: 'Repubblica Popolare Cinese (EPL) vs. Repubblica dell’India',
    builder: 'Esercito Popolare di Liberazione (RPC) — Valle di Galwan, Pangong & LAC Aksai Chin',
    description:
      'Tra il 20 ottobre e il 21 novembre 1962 l’EPL conquista le postazioni avanzate indiane e consolida stabilmente l’intero Aksai Chin lungo la dorsale occidentale del Ladakh.',
    type: 'field',
    color: '#ef4444',
    coordinates: [
      [78.40, 34.75], // Valle di Galwan
      [79.00, 35.10], // Aksai Chin Centrale
      [79.55, 34.30], // Settore Lago Pangong
    ],
    keyForts: [
      { name: 'Valle di Galwan & Aksai Chin (LAC)', coords: [79.00, 35.10], desc: 'Consolidato stabilmente sotto controllo RPC (21 nov 1962).' },
    ],
    activeSteps: [39],
  },
  {
    id: 'sino_indian_nefa_front_1962',
    name: 'Fronte Sino-Indiano — Settore Orientale NEFA / Linea McMahon (Ott–Dic 1962)',
    nation: 'Repubblica Popolare Cinese (EPL) vs. Repubblica dell’India',
    builder: 'Offensiva EPL fino a Bomdila & Ritiro Unilaterale a Nord della Linea McMahon (Dic 1962)',
    description:
      'Dopo lo sfondamento oltre la Linea McMahon verso Tawang, Bomdila e Walong (ottobre–novembre 1962), entro dicembre 1962 le forze cinesi ripiegano unilateralmente a nord della linea restituendo la NEFA all’India.',
    type: 'field',
    color: '#f97316',
    coordinates: [
      [91.86, 27.58], // Tawang
      [92.42, 27.27], // Bomdila
      [97.02, 28.13], // Settore Walong
    ],
    keyForts: [
      { name: 'Tawang / Bomdila — Linea McMahon (NEFA)', coords: [91.86, 27.58], desc: 'Restituita all’amministrazione indiana dopo il ritiro cinese di dicembre 1962.' },
    ],
    activeSteps: [39],
  },
  {
    id: 'yemen_civil_war_front_1962',
    name: 'Fronte della Guerra Civile nello Yemen del Nord (YAR Repubblicana vs. Realisti Imam al-Badr, 1962)',
    nation: 'Repubblica Araba dello Yemen (`YAR` + RAU) vs. Realisti Monarchici (`YEM` + Arabia Saudita)',
    builder: "Asse Sana'a–Al Hudaydah–Ta'izz (`YAR`) contro Roccaforti Montane Sa'dah–Hajjah–Ma'rib (`YEM`)",
    description:
      "Dopo il golpe repubblicano del 26–27 settembre 1962 a Sana'a, la YAR sostenuta da truppe egiziane/RAU controlla le città e la Tihamah mentre le tribù monarchiche dell'Imam al-Badr resistono nelle province montuose settentrionali e orientali.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [43.76, 16.94], // Sa'dah (Realisti YEM)
      [44.21, 15.35], // Sana'a (Capitale YAR)
      [44.02, 13.58], // Ta'izz (YAR)
    ],
    keyForts: [
      { name: "Sana'a (Rivoluzione 26–27 Set 1962)", coords: [44.21, 15.35], desc: 'Capitale della Repubblica Araba dello Yemen (YAR).' },
      { name: "Sa'dah & Hajjah (Settore Realista YEM)", coords: [43.76, 16.94], desc: 'Roccaforte delle tribù realiste dell’Imam Muhammad al-Badr.' },
    ],
    activeSteps: [39],
  },
  {
    id: 'katanga_grand_slam_front_1962',
    name: 'Operazione Grand Slam ONUC in Katanga (28–31 Dicembre 1962)',
    nation: 'ONUC & Repubblica del Congo (`COD`) vs. Stato del Katanga (`KAT`)',
    builder: 'Caschi Blu ONUC su Élisabethville vs. Ridotto Tshombe a Jadotville/Kolwezi',
    description:
      "Dal 28 al 30 dicembre 1962 l'ONUC lancia l'Operazione Grand Slam conquistando Élisabethville, ma al 31 dicembre Tshombe non si è ancora arreso ripiegando su Jadotville e Kolwezi (resa finale gen 1963).",
    type: 'field',
    color: '#d97706',
    coordinates: [
      [25.47, -10.71], // Kolwezi
      [26.74, -10.99], // Jadotville / Likasi
      [27.47, -11.66], // Élisabethville (Grand Slam)
    ],
    keyForts: [
      { name: 'Élisabethville (Presa ONUC 29–30 Dic 1962)', coords: [27.47, -11.66], desc: 'Conquistata dai Caschi Blu nell’Operazione Grand Slam.' },
      { name: 'Jadotville & Kolwezi (Ultima Ritirata KAT)', coords: [25.47, -10.71], desc: 'Ultimo ridotto delle forze di Tshombe al 31 dicembre 1962.' },
    ],
    activeSteps: [39],
  },
  {
    id: 'cuba_missile_crisis_quarantine_1962',
    name: 'Crisi dei Missili di Cuba — Quarantena Navale USA & Siti R-12/R-14 (Ott 1962)',
    nation: 'Stati Uniti (`USA`) vs. Unione Sovietica (`SOV`) & Cuba (`CUB`)',
    builder: 'Blocco Navale US Navy (EXCOMM) attorno a Cuba · Ritiro Missili R-12 / Il-28 (Nov 1962)',
    description:
      "Durante la Crisi d'Ottobre (16–28 ottobre 1962) la US Navy impone la quarantena attorno a Cuba per fermare i convogli sovietici verso i siti missilistici di San Cristóbal; entro novembre i missili vengono ritirati lasciando invariata la base USA di Guantánamo.",
    type: 'field',
    color: '#6b7e9c',
    coordinates: [
      [-83.05, 22.72], // San Cristóbal (R-12)
      [-82.36, 23.11], // La Habana
      [-75.15, 19.91], // Baia di Guantánamo (USA)
    ],
    keyForts: [
      { name: 'San Cristóbal (Pinar del Río — Siti R-12)', coords: [-83.05, 22.72], desc: 'Principale sito di lancio missili R-12 sovietici evacuati in novembre.' },
      { name: 'Base Navale USA di Guantánamo', coords: [-75.15, 19.91], desc: 'Piazzaforte statunitense invariata durante e dopo la crisi.' },
    ],
    activeSteps: [39],
  },
  {
    id: 'borneo_konfrontasi_front_1963',
    name: 'Fronte del Borneo (Konfrontasi Indonesia–Malaysia, Apr–Dic 1963)',
    nation: 'Indonesia (`IDN`) vs. Federazione della Malaysia (`MAL`) & Regno Unito (`UK`)',
    builder: 'Incursioni di frontiera KKO/TNI & TNKU lungo il confine Kalimantan–Sarawak/Sabah',
    description:
      "Dopo la rivolta del Brunei e la nascita della Malaysia (16 settembre 1963), l'Indonesia di Sukarno avvia la campagna Konfrontasi con incursioni armate lungo il confine montuoso tra Kalimantan e gli Stati del Sarawak e del Sabah.",
    type: 'field',
    color: '#d97706',
    coordinates: [
      [109.96, 1.38],  // Tebedu (Sarawak, raid 12 apr 1963)
      [111.50, 1.05],  // Lubok Antu / Batang Lupar
      [115.68, 4.35],  // Long Bawan / Lawas
      [117.75, 4.38],  // Kalabakan (Sabah, raid 29 dic 1963)
    ],
    keyForts: [
      { name: 'Tebedu (Sarawak — 1ª Incursione Konfrontasi 12 Apr 1963)', coords: [109.96, 1.38], desc: 'Prima incursione armata indonesiana in Sarawak.' },
      { name: 'Kalabakan (Sabah — Scontro 29 Dic 1963)', coords: [117.75, 4.38], desc: 'Attacco indonesiano contro il presidio malaysiano a fine 1963.' },
    ],
    activeSteps: [40, 41, 42],
  },
  {
    id: 'guinea_bissau_paigc_front_1963',
    name: 'Fronte di Liberazione PAIGC in Guinea Portoghese (Gen–Dic 1963)',
    nation: 'Portogallo (`POR`) vs. PAIGC di Amílcar Cabral',
    builder: 'Attacco a Tite (23 Gen 1963) & Zone Liberate a Sud del Rio Corubal',
    description:
      "Il 23 gennaio 1963 il PAIGC attacca la caserma portoghese di Tite aprendo la guerra d'indipendenza nella Guinea-Bissau; entro dicembre 1963 i guerriglieri consolidano ampie sacche nelle foreste meridionali e su Como.",
    type: 'field',
    color: '#c2410c',
    coordinates: [
      [-15.40, 11.78], // Tite (attacco PAIGC 23 gen 1963)
      [-15.10, 11.42], // Cacine / Como
      [-14.65, 11.68], // Boé / confine sud-orientale
    ],
    keyForts: [
      { name: 'Tite (23 Gennaio 1963 — Inizio Lotta Armata PAIGC)', coords: [-15.40, 11.78], desc: 'Prima azione militare del PAIGC contro il presidio portoghese.' },
      { name: 'Isola di Como (Roccaforte Guerriglia PAIGC 1963)', coords: [-15.10, 11.42], desc: 'Settore meridionale controllato dalla guerriglia indipendentista.' },
    ],
    activeSteps: [40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
  },
  {
    id: 'kenya_shifta_nfd_front_1963',
    name: 'Fronte della Guerra Shifta nel Northern Frontier District (Nov–Dic 1963)',
    nation: 'Kenya (`KEN`) vs. Insorti Somalo-Kenioti (`NFDLA`)',
    builder: 'Guerriglia secessionista pan-somala lungo il confine Kenya–Somalia (Wajir–Garissa–Mandera)',
    description:
      "Alla vigilia e all'indomani dell'indipendenza del Kenya (12 dicembre 1963), gli insorti del Northern Frontier District (Provincia Nord-Orientale) combattono le forze keniote per la riunificazione alla Somalia.",
    type: 'field',
    color: '#ca8a04',
    coordinates: [
      [41.85, 3.94],   // Mandera
      [40.06, 1.75],   // Wajir
      [39.64, -0.45],  // Garissa (fiume Tana)
    ],
    keyForts: [
      { name: 'Wajir (Settore NFD — Stato d\'Emergenza Dic 1963)', coords: [40.06, 1.75], desc: 'Epicentro degli scontri nella Provincia Nord-Orientale.' },
      { name: 'Mandera (Triangolo di Confine Kenya–Somalia–Etiopia)', coords: [41.85, 3.94], desc: 'Corridoio di infiltrazione lungo la frontiera nord-orientale.' },
    ],
    activeSteps: [40, 41, 42, 43],
  },
  {
    id: 'kwilu_mulele_insurgency_1963',
    name: 'Fronte della Ribellione del Kwilu di Pierre Mulele (Autunno–Dic 1963)',
    nation: 'Repubblica del Congo (`COD`) vs. Partigiani Simba/Mulele',
    builder: 'Basi maoiste nei distretti del Kwilu (Gungu / Idiofa — Provincia di Léopoldville)',
    description:
      "Mentre il Katanga viene reintegrato a gennaio 1963, nel Congo sud-occidentale Pierre Mulele organizza nella seconda metà del 1963 i primi maquis rurali nel Kwilu contro il governo centrale di Adoula.",
    type: 'field',
    color: '#b91c1c',
    coordinates: [
      [18.81, -5.03],  // Kikwit
      [19.32, -5.80],  // Gungu
      [19.60, -4.97],  // Idiofa
    ],
    keyForts: [
      { name: 'Gungu & Idiofa (Maquis del Kwilu 1963)', coords: [19.32, -5.80], desc: 'Prime basi della rivolta rurale mulelista in Congo.' },
    ],
    activeSteps: [40, 41, 42, 43],
  },
  {
    id: 'vietnam_vc_expansion_front_1963',
    name: 'Espansione Guerriglia FNL/Viet Cong nel Delta del Mekong (Gen–Dic 1963)',
    nation: 'Repubblica del Vietnam (`SVN`) vs. FNL / Viet Cong (`NLF`)',
    builder: 'Da Ấp Bắc (2 Gen 1963) al collasso degli Strategic Hamlets dopo il golpe anti-Diệm',
    description:
      "Dopo la vittoria tattica di Ấp Bắc (2 gennaio 1963) e la paralisi politica della crisi buddista e del golpe dell'1–2 novembre contro Ngô Đình Diệm, il Viet Cong amplia il controllo sulle campagne del Delta del Mekong.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [106.19, 10.44], // Ấp Bắc (Mỹ Tho)
      [105.78, 10.03], // Cần Thơ (Delta del Mekong)
      [106.35, 9.93],  // Bến Tre / Bãi Cà Mau
    ],
    keyForts: [
      { name: 'Ấp Bắc (2 Gennaio 1963)', coords: [106.19, 10.44], desc: 'Battaglia dimostrativa vinta dalle unità regolari Viet Cong.' },
      { name: 'Cần Thơ (Settore IV Corpo d\'Armata ARVN)', coords: [105.78, 10.03], desc: 'Cuore del Delta del Mekong contestato a fine 1963.' },
    ],
    activeSteps: [40, 41, 42, 43, 44, 45, 46],
  },
  {
    id: 'yemen_civil_war_front_1963',
    name: 'Fronte della Guerra Civile nello Yemen del Nord (1963)',
    nation: 'Repubblica Araba dello Yemen (`YAR`) & Egitto (`UAR`) vs. Realisti (`al-Badr` / `SAU`)',
    builder: 'Offensiva Repubblicana Egiziana & Stallo Montano attorno a Sana\'a–Sa\'da–Harib',
    description:
      "Nel 1963 la guerra civile yemenita si consolida: la Repubblica Araba dello Yemen sostenuta dal corpo di spedizione egiziano tiene Sana'a, Taiz e Hodeida mentre le tribù realiste resistono sui monti settentrionali e orientali nonostante la missione d'osservazione ONU UNYOM.",
    type: 'field',
    color: '#e11d48',
    coordinates: [
      [43.76, 16.94],  // Sa'da (roccaforte nord)
      [44.21, 15.35],  // Sana'a
      [45.36, 14.93],  // Harib (offensiva Ramadan 1963)
    ],
    keyForts: [
      { name: 'Sana\'a (Presidio Congiunto YAR–UAR)', coords: [44.21, 15.35], desc: 'Capitale repubblicana difesa dall\'esercito egiziano.' },
      { name: 'Harib & Monti di Sa\'da (Fronte Realista)', coords: [45.36, 14.93], desc: 'Settore orientale e settentrionale contestato tra YAR/UAR e tribù realiste.' },
    ],
    activeSteps: [40, 41, 42, 43],
  },
  // ============================================================================
  // LINEE & FRONTI 1964 (STEP 41: DIC 1964)
  // ============================================================================
  {
    id: 'congo_simba_rebellion_front_1964',
    name: 'Fronte della Rivolta Simba & Controffensiva Dragon Rouge in RDC (1964)',
    nation: 'Repubblica Democratica del Congo (`COD` · Belgio/USA) vs. Ribelli Simba (`Gbenye` / `Soumialot`)',
    builder: 'Offensiva Simba su Stanleyville–Kindu vs. Operazione Dragon Rouge (24 Nov 1964)',
    description:
      "Nella seconda metà del 1964 i ribelli Simba dilagano nell'est congolese proclamando una repubblica rivale a Stanleyville; il 24 novembre 1964 i paracadutisti belgi e le colonne ANC/mercenari riconquistano Stanleyville e Kindu respingendo le sacche Simba verso Ituri, Haut-Uele e Sud-Kivu (Fizi).",
    type: 'field',
    color: '#b91c1c',
    coordinates: [
      [25.19, 0.52],   // Stanleyville (Dragon Rouge 24 nov 1964)
      [25.92, -2.94],  // Kindu
      [28.83, -2.51],  // Bukavu (resistenza ANC ago 1964)
      [28.94, -4.30],  // Fizi / Baraka (sacca Sud-Kivu)
    ],
    keyForts: [
      { name: 'Stanleyville (Operazione Dragon Rouge — 24 Nov 1964)', coords: [25.19, 0.52], desc: 'Lancio paracadutisti belgi su aerei C-130 USA e riconquista governativa ANC.' },
      { name: 'Fizi / Baraka (Sacca Simba del Sud-Kivu)', coords: [28.94, -4.30], desc: 'Ridotto montuoso sul Lago Tanganica dopo la perdita di Stanleyville.' },
    ],
    activeSteps: [41, 42],
  },
  {
    id: 'mozambique_frelimo_north_front_1964',
    name: 'Fronte FRELIMO in Mozambico Settentrionale (Cabo Delgado & Niassa, 25 Set 1964)',
    nation: 'Portogallo (`POR`) vs. FRELIMO (Eduardo Mondlane · Samora Machel)',
    builder: 'Attacco a Chai (25 Set 1964) & Infiltrazioni dal Confine sul Rovuma (Tanzania)',
    description:
      "Il 25 settembre 1964 il FRELIMO attacca il posto amministrativo di Chai nel distretto di Cabo Delgado e avvia azioni di guerriglia nel Niassa operando dalle basi posteriori nella neo-nata Tanzania, aprendo il terzo fronte africano per il Portogallo.",
    type: 'field',
    color: '#c2410c',
    coordinates: [
      [35.24, -12.78], // Lichinga / Vila Cabral (Niassa)
      [38.45, -11.40], // Valle del Rovuma / Mueda
      [39.85, -11.83], // Chai / Macomia (Cabo Delgado)
    ],
    keyForts: [
      { name: 'Chai (25 Settembre 1964 — Primo Attacco FRELIMO)', coords: [39.85, -11.83], desc: 'Inizio ufficiale della Guerra d’Indipendenza del Mozambico.' },
      { name: 'Altopiano dei Makonde / Mueda (Cabo Delgado)', coords: [39.55, -11.67], desc: 'Principale area d’infiltrazione nord-orientale dal confine del Rovuma.' },
    ],
    activeSteps: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'cyprus_green_line_unficyp_1964',
    name: 'Linea Verde di Nicosia & Enclavi Turco-Cipriote UNFICYP (1964)',
    nation: 'Repubblica di Cipro (`CYP`) · Forza ONU UNFICYP vs. Enclavi Turco-Cipriote (`TMT`)',
    builder: 'Zona Cuscinetto UNFICYP (Ris. 186, Mar 1964) & Capisaldi di Kokkina–St. Hilarion',
    description:
      "In seguito alla crisi intercomunitaria di Nicosia (dic 1963), i caschi blu dell'UNFICYP presidiano da marzo 1964 la Linea Verde nella capitale mentre le comunità turco-cipriote presidiano enclavi armate fortificate a Kokkina (bombardata dall'aviazione turca nell'agosto 1964), Lefka, Boğaz/St. Hilarion e Nicosia Nord.",
    type: 'medium',
    color: '#0284c7',
    coordinates: [
      [32.60, 35.18],  // Kokkina / Erenköy (enclave costiera)
      [33.28, 35.31],  // Castello Sant'Ilarione / Passo di Kyrenia
      [33.36, 35.18],  // Linea Verde di Nicosia
      [33.94, 35.12],  // Settore Famagosta
    ],
    keyForts: [
      { name: 'Kokkina / Erenköy (Crisi Aerea Turca Ago 1964)', coords: [32.60, 35.18], desc: 'Enclave costiera difesa durante l’offensiva di Tillyria.' },
      { name: 'Nicosia — Linea Verde UNFICYP', coords: [33.36, 35.18], desc: 'Demarcazione intercomunitaria presidiata dall’ONU da marzo 1964.' },
    ],
    activeSteps: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'ho_chi_minh_trail_barrel_roll_1964',
    name: 'Corridoio Sentiero di Ho Chi Minh, Piana delle Giare & Operazione Barrel Roll (1964)',
    nation: 'Vietnam del Nord (`VIE`) & Pathet Lao vs. USA / ARVN / Forze Reali Laos (`LAO`)',
    builder: 'Potenziamento Logistico Gruppo 559 & Bombardamenti USA «Barrel Roll» (Dic 1964)',
    description:
      "Nel 1964 Hanoi trasforma il Sentiero di Ho Chi Minh attraverso il Laos orientale in una rete stradale camionabile strategica verso il Vietnam del Sud; in risposta agli scontri nel Laos centrale (Operazione Triangolo lug 1964), il 14 dicembre gli Stati Uniti avviano l'Operazione Barrel Roll.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [103.22, 19.45], // Piana delle Giare (Xiangkhouang)
      [105.17, 17.80], // Passo di Mụ Giạ / Khammouane
      [106.25, 16.65], // Tchepone (Savannakhet)
      [107.60, 14.35], // Tri-border Altipiani Centrali
    ],
    keyForts: [
      { name: 'Piana delle Giare (Settore Pathet Lao / Barrel Roll)', coords: [103.22, 19.45], desc: 'Altopiano conteso colpito dai raid USA da dicembre 1964.' },
      { name: 'Tchepone (Snodo Principale Sentiero Ho Chi Minh)', coords: [106.25, 16.65], desc: 'Asse logistico chiave verso il Vietnam del Sud.' },
    ],
    activeSteps: [41, 42, 43, 44, 45, 46, 47],
  },
  // ============================================================================
  // LINEE & FRONTI 1965 (STEP 42: DIC 1965)
  // ============================================================================
  {
    id: 'vietnam_rolling_thunder_1965',
    name: 'Campagna Aerea USA «Rolling Thunder» & Difesa Aerea RDV (1965)',
    nation: 'USAF & Task Force 77 US Navy (`USA`) vs. Vietnam del Nord (`VIE`)',
    builder: 'Direttive «Rolling Thunder» (2 Mar 1965) & Rete Difesa SAM SA-2 di Hanoi–Haiphong',
    description:
      "Dal 2 marzo 1965 l'aviazione e l'aviazione imbarcata statunitensi conducono bombardamenti sistematici progressivi contro ponti, depositi e vie logistiche del Vietnam del Nord lungo l'asse Vĩnh Linh–Vinh–Thanh Hóa–Hải Phòng–Quảng Ninh, fronteggiati da batterie antiaeree e missili SA-2 intorno a Hà Nội.",
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [107.08, 17.07], // Vĩnh Linh / 17° Parallelo
      [106.62, 17.47], // Đồng Hới (Quảng Bình)
      [105.68, 18.67], // Vinh (Nghệ An)
      [105.79, 19.84], // Ponte Hàm Rồng (Thanh Hóa)
      [106.68, 20.84], // Hải Phòng
      [107.08, 20.95], // Hồng Gai / Quảng Ninh
    ],
    keyForts: [
      { name: 'Ponte del Drago / Hàm Rồng (Thanh Hóa)', coords: [105.79, 19.84], desc: 'Snodo ferroviario chiave difeso con successo contro decine di raid dal 3 aprile 1965.' },
      { name: 'Hà Nội — Anello Difensivo Missili SA-2', coords: [105.85, 21.03], desc: 'Prima batteria terra-aria sovietica SA-2 operativa dal luglio 1965.' },
    ],
    activeSteps: [42, 43, 44],
  },
  {
    id: 'vietnam_us_enclaves_ia_drang_1965',
    name: 'Enclavi Terrestri USA/Alleati in Vietnam del Sud & Fronte Ia Drang (1965)',
    nation: 'USA (>184.300 effettivi · ROK · AUS · NZL) & ARVN (`SVN`) vs. FNL/Viet Cong & PAVN (`VIE`)',
    builder: 'Sbarchi USMC Đà Nẵng/Chu Lai (Mar–Mag) & 1st Cavalry a An Khê / Ia Drang (Set–Nov 1965)',
    description:
      "Entro dicembre 1965 il comando MACV presidia l'arco costiero e gli snodi strategici di Đà Nẵng, Chu Lai (Operazione Starlite), Quy Nhơn, An Khê, Cam Ranh Bay, Biên Hòa e Saigon, proiettando la 1ª Divisione Cavalleria Aeromobile negli Altipiani Centrali fino alla battaglia della Valle di Ia Drang.",
    type: 'medium',
    color: '#2563eb',
    coordinates: [
      [108.22, 16.07], // Đà Nẵng (USMC Mar 1965)
      [108.84, 15.32], // Chu Lai / Vạn Tường (Starlite Ago 1965)
      [109.22, 13.78], // Quy Nhơn (ROK Tiger)
      [108.66, 13.95], // An Khê (Camp Radcliff)
      [107.72, 13.56], // Valle di Ia Drang (Nov 1965)
      [109.20, 11.91], // Baia di Cam Ranh
      [106.82, 10.95], // Biên Hòa
      [106.66, 10.76], // Saigon (MACV HQ)
    ],
    keyForts: [
      { name: 'Đà Nẵng (Sbarco USMC 8 Mar 1965)', coords: [108.22, 16.07], desc: 'Prima testa di ponte di truppe terrestri USA nel Vietnam del Sud.' },
      { name: 'Valle di Ia Drang / LZ X-Ray (14–18 Nov 1965)', coords: [107.72, 13.56], desc: 'Primo scontro diretto su vasta scala USA vs PAVN regolare.' },
    ],
    activeSteps: [42, 43, 44, 45, 46],
  },
  {
    id: 'indo_pak_war_ceasefire_1965',
    name: 'Linea del Cessate il Fuoco Seconda Guerra Indo-Pakistana (23 Set 1965 · Pre-Tashkent)',
    nation: 'Repubblica dell’India (`IND`) vs. Repubblica Islamica del Pakistan (`PAK`)',
    builder: 'Risoluzione ONU 211 (20 Set) — Posizioni Sul Terreno al 31 Dic 1965 Pre-Tashkent',
    description:
      "Al 31 dicembre 1965 indiani e pakistani restano schierati sulle linee d'armistizio del 23 settembre prima del ritiro negoziato a Tashkent nel gen-feb 1966: l'India presidia Haji Pir/Tithwal, Sialkot/Chawinda e il Canale Ichogil di Lahore, mentre il Pakistan presidia Chumb, la sacca di Khem Karan e avamposti del Rajasthan.",
    type: 'heavy',
    color: '#d97706',
    coordinates: [
      [74.11, 33.98],  // Passo Haji Pir
      [74.41, 32.82],  // Chumb / Akhnoor
      [74.71, 32.34],  // Chawinda / Sialkot
      [74.51, 31.55],  // Canale Ichogil / Lahore
      [74.56, 31.15],  // Khem Karan / Asal Uttar
      [70.25, 25.74],  // Settore Munabao / Rajasthan
    ],
    keyForts: [
      { name: 'Haji Pir (Occupazione Indiana in Kashmir)', coords: [74.11, 33.98], desc: 'Passo strategico mantenuto dall’India fino a Tashkent 1966.' },
      { name: 'Canale Ichogil / Barki–Dograi (Settore Lahore)', coords: [74.51, 31.55], desc: 'Limite raggiunto dall’avanzata indiana in Punjab.' },
    ],
    activeSteps: [42],
  },
  {
    id: 'dominican_republic_power_pack_1965',
    name: 'Perimetro di Sicurezza «Operation Power Pack» & IAPF a Santo Domingo (1965)',
    nation: 'Stati Uniti (`USA`) & Forza Interamericana OAS (`IAPF`) vs. Costituzionalisti (`DOM`)',
    builder: '82nd Airborne / US Marines (28 Apr 1965) & Corridoio di Sicurezza OSA a Santo Domingo',
    description:
      "Dopo lo scoppio della guerra civile dominicana del 24 aprile 1965 e lo sbarco statunitense del 28 aprile, il corridoio internazionale di sicurezza (ISZ) presidiato da truppe USA e dalla Forza Interamericana IAPF separa le fazioni attorno a Ciudad Nueva fino alle elezioni del 1966.",
    type: 'field',
    color: '#0ea5e9',
    coordinates: [
      [-69.98, 18.49], // San Isidro Air Base / Corridoio Est
      [-69.89, 18.47], // Ciudad Nueva / Zona Costituzionalista
      [-69.93, 18.48], // Zona di Sicurezza Internazionale (ISZ)
    ],
    keyForts: [
      { name: 'Zona di Sicurezza Internazionale OSA/USA (Santo Domingo)', coords: [-69.93, 18.48], desc: 'Corridoio armato gestito da USA e contingenti IAPF nel 1965.' },
    ],
    activeSteps: [42],
  },
  // ============================================================================
  // LINEE & FRONTI 1966 (STEP 43: DIC 1966)
  // ============================================================================
  {
    id: 'namibia_swapo_ovamboland_1966',
    name: 'Fronte Guerriglia SWAPO / Ovamboland in Africa del Sud-Ovest (Namibia, 26 Ago 1966)',
    nation: 'Sudafrica (`SAF` de facto) vs. SWAPO / PLAN (Mandato Revocato ONU Ris. 2145)',
    builder: 'Scontro di Omugulugwombashe (26 Ago 1966) & Fascia Settentrionale Ovamboland–Caprivi',
    description:
      "Dal 26 agosto 1966 (attacco sudafricano al campo di Omugulugwombashe nell'Ovamboland) si apre la guerra d'indipendenza della Namibia lungo il confine settentrionale con l'Angola e la Striscia di Caprivi; il 27 ottobre l'ONU revoca il Mandato con Ris. 2145 ma Pretoria mantiene l'occupazione de facto.",
    type: 'field',
    color: '#d97706',
    coordinates: [
      [14.68, -17.77], // Omugulugwombashe (Ovamboland)
      [15.69, -17.78], // Oshakati / Ondangwa
      [19.76, -17.91], // Rundu (Kavango)
      [24.28, -17.50], // Katima Mulilo (Caprivi)
    ],
    keyForts: [
      { name: 'Omugulugwombashe (26 Agosto 1966)', coords: [14.68, -17.77], desc: 'Prima battaglia aperta tra PLAN/SWAPO e forze sudafricane.' },
      { name: 'Katima Mulilo / Striscia di Caprivi', coords: [24.28, -17.50], desc: 'Corridoio strategico nord-orientale controllato da Pretoria.' },
    ],
    activeSteps: [43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'rhodesia_bush_war_chinhoyi_1966',
    name: 'Fronte della Guerra della Boscaglia in Rhodesia (Valle dello Zambesi / Chinhoyi, Apr 1966)',
    nation: 'Rhodesia UDI (RHO · Ian Smith) vs. ZANLA / ZIPRA',
    builder: 'Battaglia di Chinhoyi (28 Apr 1966) & Infiltrazioni lungo la Valle dello Zambesi',
    description:
      "Dopo la Dichiarazione Unilaterale d'Indipendenza del 1965 e lo scontro di Chinhoyi (Sinoia, 28 aprile 1966), la valle del fiume Zambesi al confine con lo Zambia diviene il fronte attivo della guerra di guerriglia indipendentista contro il regime non riconosciuto di Ian Smith (colpito il 16 dic dalla Ris. ONU 232).",
    type: 'field',
    color: '#b45309',
    coordinates: [
      [25.83, -17.93], // Cascate Vittoria / confine Zambesi
      [28.80, -16.52], // Kariba / Valle dello Zambesi
      [30.19, -17.36], // Chinhoyi (Sinoia, 28 Apr 1966)
      [31.05, -17.83], // Salisbury (Harare)
    ],
    keyForts: [
      { name: 'Chinhoyi / Sinoia (28 Aprile 1966)', coords: [30.19, -17.36], desc: 'Primo scontro armato della Guerra della Boscaglia.' },
      { name: 'Settore Lago Kariba — Confine dello Zambesi', coords: [28.80, -16.52], desc: 'Linea d’infiltrazione lungo il confine con lo Zambia.' },
    ],
    activeSteps: [43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'aden_south_arabia_insurgency_1966',
    name: 'Fronte dell’Emergenza di Aden & Arabia Meridionale (NLF / FLOSY · 1966)',
    nation: 'Impero Britannico (`UK` · Federazione Arabia Meridionale) vs. NLF & FLOSY',
    builder: 'Guerriglia Urbana a Crater/Sheikh Othman & Monti del Radfan (Pre-Indipendenza Nov 1967)',
    description:
      "Dopo il Libro Bianco britannico di febbraio 1966 che fissa il futuro ritiro al 1968, intensificano gli attacchi armati del NLF e del FLOSY nei quartieri di Aden (Crater, Sheikh Othman) e nel Radfan/Hadhramaut mentre l'intero territorio resta ancora sotto sovranità britannica al 31 dicembre 1966.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [45.03, 12.78],  // Aden (Crater / Sheikh Othman)
      [44.85, 13.45],  // Monti del Radfan / Lahej
      [45.38, 13.12],  // Zinjibar / Abyan
    ],
    keyForts: [
      { name: 'Aden — Crater & Sheikh Othman (Emergenza NLF/FLOSY)', coords: [45.03, 12.78], desc: 'Centro della guerriglia urbana anti-britannica nel 1966.' },
      { name: 'Monti del Radfan (Protettorato Occidentale / UK)', coords: [44.85, 13.45], desc: 'Settore montano presidiato dalle forze britanniche e locali.' },
    ],
    activeSteps: [43],
  },
  // ============================================================================
  // LINEE & FRONTI 1967 (STEP 44: DIC 1967)
  // ============================================================================
  {
    id: 'suez_canal_war_of_attrition_1967',
    name: 'Fronte del Canale di Suez & Inizio Guerra d’Attrito (Giu–Dic 1967)',
    nation: 'Israele (`ISR` · Riva Est del Sinai) vs. Repubblica Araba Unita (`UAR` · Riva Ovest)',
    builder: 'Chiusura del Canale (Flotta Gialla) & Duelli d’Artiglieria Post-Guerra dei Sei Giorni',
    description:
      "Dall'8 giugno 1967 l'IDF presidia la sponda orientale del Canale di Suez da Kantara Nord a Port Taufiq di fronte alle linee fortificate della RAU lungo Porto Said, Ismailia e Suez; l'affondamento dell'INS Eilat il 21 ottobre e i duelli di artiglieria aprono la Guerra d'Attrito mentre 15 mercantili restano bloccati nel Grande Lago Amaro.",
    type: 'heavy',
    color: '#2563eb',
    coordinates: [
      [32.33, 31.26], // Porto Said / Kantara
      [32.28, 30.60], // Ismailia
      [32.35, 30.33], // Grande Lago Amaro (Flotta Gialla)
      [32.55, 29.97], // Suez / Port Taufiq
    ],
    keyForts: [
      { name: 'Porto Said / Kantara Est (Settore Nord Suez)', coords: [32.33, 31.26], desc: 'Linea di contatto del cessate il fuoco e affondamento INS Eilat (21 Ott 1967).' },
      { name: 'Grande Lago Amaro (Flotta Gialla Bloccata)', coords: [32.35, 30.33], desc: '15 navi internazionali immobilizzate nel canale chiuso dal 6 giugno 1967.' },
      { name: 'Suez / Port Taufiq (Settore Sud)', coords: [32.55, 29.97], desc: 'Caposaldo meridionale lungo il Canale bloccato.' },
    ],
    activeSteps: [44, 45],
  },
  {
    id: 'golan_purple_line_1967',
    name: 'Linea Viola delle Alture del Golan (SYR_GOL · UNTSO 1967)',
    nation: 'Israele (ISR) vs. Repubblica Araba Siriana (SYR)',
    builder: 'Linea di Cessate il Fuoco ONU dell’11 Giugno 1967 dal Monte Hermon al Fiume Yarmouk',
    description:
      "Dopo l'offensiva del 9–10 giugno 1967, Israele controlla ~70% del Governatorato di Quneitra incluse le pendici occidentali del Monte Hermon e il caposaldo di Quneitra lungo la Linea Viola presidiata dagli osservatori UNTSO.",
    type: 'heavy',
    color: '#0284c7',
    coordinates: [
      [35.78, 33.41], // Monte Hermon (pendici occidentali)
      [35.82, 33.12], // Quneitra
      [35.85, 32.84], // Rafid / Golan meridionale
      [35.70, 32.70], // Al-Hamma / Yarmouk
    ],
    keyForts: [
      { name: 'Quneitra (Caposaldo Linea Viola UNTSO)', coords: [35.82, 33.12], desc: 'Capoluogo del Golan occupato da Israele il 10 giugno 1967.' },
      { name: 'Monte Hermon (Quota Strategica Nord)', coords: [35.78, 33.41], desc: 'Osservatorio settentrionale sulla piana di Damasco.' },
    ],
    activeSteps: [44, 45, 46, 47, 48, 49],
  },
  {
    id: 'biafra_nigerian_civil_war_front_1967',
    name: 'Fronte della Guerra Civile Nigeriana — Sacca Secessionista del Biafra (Mag–Dic 1967)',
    nation: 'Repubblica Federale della Nigeria (`NGA`) vs. Repubblica del Biafra (`BIA`)',
    builder: 'Perimetro Difensivo Biafrano Post-Caduta di Enugu (4 Ott) & Blocco di Bonny/Calabar',
    description:
      "Dopo la secessione del 30 maggio 1967, le offensive federali conquistano Nsukka, l'isola di Bonny (lug), respingono l'incursione biafrana a Ore (set) ed espugnano Enugu (4 ott) e Calabar (18 ott). Al 31 dicembre 1967 il Biafra tiene il ridotto centrale attorno alla nuova capitale Umuahia, Owerri, Onitsha e Port Harcourt.",
    type: 'heavy',
    color: '#16a34a',
    coordinates: [
      [6.79, 6.14],  // Onitsha (sul Niger)
      [7.49, 5.53],  // Umuahia (capitale `BIA` da ott 1967)
      [7.03, 5.48],  // Owerri
      [7.01, 4.78],  // Port Harcourt (ancora `BIA` a dic 1967)
      [7.45, 5.11],  // Aba
    ],
    keyForts: [
      { name: 'Umuahia (Capitale del Biafra da Ottobre 1967)', coords: [7.49, 5.53], desc: 'Sede del governo di Ojukwu dopo la perdita di Enugu.' },
      { name: 'Port Harcourt (Principale Città Costiera ancora `BIA`)', coords: [7.01, 4.78], desc: 'Resta sotto controllo biafrano fino al maggio 1968 nonostante il blocco di Bonny.' },
      { name: 'Onitsha (Caposaldo sul Fiume Niger)', coords: [6.79, 6.14], desc: 'Testa di ponte chiave contro la 2ª Divisione federale di Murtala Mohammed.' },
    ],
    activeSteps: [44],
  },
  {
    id: 'sanaa_royalist_siege_1967',
    name: 'Assedio dei Settanta Giorni a Sana’a & Fine Intervento Egiziano (`YAR`, Dic 1967)',
    nation: 'Repubblica Araba dello Yemen (`YAR`) vs. Forze Realiste (`al-Badr` · `SAU`)',
    builder: 'Perimetro Difensivo Repubblicano attorno a Sana’a dopo il Golpe al-Eryani e il Ritiro RAU',
    description:
      "Dopo l'accordo di Khartoum (ago 1967), il golpe contro al-Sallal (5 nov) e l'evacuazione finale del corpo di spedizione egiziano a dicembre, le forze tribali realiste circondano Sana'a avviando l'Assedio dei Settanta Giorni mentre lo Yemen Meridionale diviene indipendente come `YMD` (30 nov).",
    type: 'field',
    color: '#e11d48',
    coordinates: [
      [44.21, 15.35], // Sana'a (circondata)
      [44.10, 15.65], // Settore Amran / al-Hayma
      [44.52, 15.48], // Jabal Nuqum / Arhab
      [44.36, 14.99], // Corridoio sud verso Taiz
    ],
    keyForts: [
      { name: 'Sana’a (Assedio Realista dei Settanta Giorni — Dic 1967)', coords: [44.21, 15.35], desc: 'Difesa repubblicana senza copertura egiziana lungo la cerchia montuosa.' },
      { name: 'Jabal Nuqum & Passo di Amran', coords: [44.10, 15.65], desc: 'Alture d’artiglieria attorno alla capitale yemenita.' },
    ],
    activeSteps: [44],
  },
  // ============================================================================
  // LINEE & FRONTI 1968 (STEP 45: DIC 1968)
  // ============================================================================
  {
    id: 'czechoslovakia_soviet_central_group_1968',
    name: 'Dispiegamento Gruppo Centrale delle Forze URSS in Cecoslovacchia (CZE · Post-Danubio 1968)',
    nation: 'Unione Sovietica (SOV · Gruppo Centrale delle Forze) in Cecoslovacchia (CZE)',
    builder: 'Invasione Operazione Danubio (20–21 Ago) & Trattato Bilaterale Permanente del 16 Ott 1968',
    description:
      "Dopo l'invasione del Patto di Varsavia del 20–21 agosto 1968 contro la Primavera di Praga, il trattato del 16 ottobre legittima lo stazionamento permanente di cinque divisioni sovietiche (Milovice, Bruntál, Sliač, Bratislava) nella ČSSR.",
    type: 'heavy',
    color: '#b91c1c',
    coordinates: [
      [14.43, 50.07], // Praga
      [14.89, 50.23], // Milovice (QG Gruppo Centrale URSS)
      [16.61, 49.19], // Brno / Moravia
      [19.14, 48.64], // Sliač / Slovacchia Centrale
      [17.11, 48.15], // Bratislava
    ],
    keyForts: [
      { name: 'Milovice (Quartier Generale CGF URSS dal 16 Ott 1968)', coords: [14.89, 50.23], desc: 'Comando permanente del Gruppo Centrale delle Forze sovietiche in Boemia.' },
      { name: 'Praga (Occupazione Patto di Varsavia 20–21 Ago 1968)', coords: [14.43, 50.07], desc: 'Cuore dell’Operazione Danubio e del processo di «normalizzazione».' },
      { name: 'Sliač & Bratislava (Guarnigioni Sovietiche in Slovacchia)', coords: [19.14, 48.64], desc: 'Dislocazione militare permanente sovietica in Slovacchia.' },
    ],
    activeSteps: [45, 46, 47, 48, 49, 50],
  },
  {
    id: 'biafra_landlocked_enclave_uli_1968',
    name: 'Sacca Interna del Biafra (`NG_AB`–`NG_IM`–`NG_AN` · Umuahia–Uli Post-Caduta Port Harcourt, 1968)',
    nation: 'Repubblica Federale della Nigeria (`NGA`) vs. Enclave Secessionista del Biafra (`BIA`)',
    builder: 'Perimetro Terrestre Accerchiato dopo la Perdita di Onitsha (Mar), Port Harcourt (Mag), Aba & Owerri (Set)',
    description:
      "Al 31 dicembre 1968 la riconquista federale di Port Harcourt (19 mag), Aba e Owerri (set) ha privato il Biafra dello sbocco al mare (`NG_RI` Rivers, `NG_BY` Bayelsa, `NG_AK` Akwa Ibom & `NG_EB` Ebonyi tornate `NGA`), comprimendo la Repubblica di Ojukwu nell'enclave interna Umuahia–Orlu–Nnewi–Awka rifornita unicamente dal ponte aereo notturno sulla pista di Uli.",
    type: 'heavy',
    color: '#15803d',
    coordinates: [
      [6.87, 5.78], // Uli Airstrip (pista vitale ponte aereo)
      [7.08, 6.21], // Awka (fronte settentrionale enclave)
      [7.49, 5.53], // Umuahia (capitale `BIA`)
      [7.35, 5.83], // Okigwe
      [7.04, 5.80], // Orlu
      [6.87, 5.78], // Uli
    ],
    keyForts: [
      { name: 'Umuahia (Capitale dell’Enclave Accerchiata del Biafra)', coords: [7.49, 5.53], desc: 'Ridotto interno igbo al 31 dicembre 1968 privo di sbocco costiero.' },
      { name: 'Pista Aerea di Uli (Code Name «Annabelle»)', coords: [6.87, 5.78], desc: 'Tratto stradale convertito in aeroporto notturno vitale per il Biafra.' },
    ],
    activeSteps: [45],
  },
  {
    id: 'vietnam_post_tet_border_front_1968',
    name: 'Fronte Post-Têt in Vietnam (`SVN` · Stop Bombardamenti su `VIE` 1° Nov · Pressione Frontiera & U Minh)',
    nation: 'Stati Uniti (`USA` ~536k) & RVN (`SVN`) vs. NVA / FNL (`VIE` · Fine Rolling Thunder 1° Nov)',
    builder: '100% Capoluoghi tenuti da RVN/USA Post-Têt · Sgombero Khe Sanh (Lug) · Raid su Sentiero Ho Chi Minh',
    description:
      "Dopo il fallimento insurrezionale dell'Offensiva del Têt (gen–feb) e della Mini-Têt (mag), ARVN e MACV (~536.000 USA) presidiano il 100% dei capoluoghi provinciali confinando VC/NVA alla fascia di frontiera, alla valle di A Shau e alla foresta di U Minh; dal 1° novembre 1968 cessano totalmente i bombardamenti su `VIE`.",
    type: 'field',
    color: '#0369a1',
    coordinates: [
      [106.73, 16.65], // Khe Sanh / DMZ
      [107.22, 16.22], // Valle di A Shau / Huế ovest
      [107.75, 14.40], // Dak To / Kon Tum (frontiera Laos)
      [106.12, 11.31], // Tây Ninh (frontiera Cambogia)
      [105.05, 9.45],  // Foresta di U Minh (Delta del Mekong)
    ],
    keyForts: [
      { name: 'Valle di A Shau & DMZ (I Corps Post-Khe Sanh)', coords: [107.22, 16.22], desc: 'Corridoio d’infiltrazione nordvietnamita dopo il ripiegamento da Huế e Khe Sanh.' },
      { name: 'Foresta di U Minh (Delta Meridionale)', coords: [105.05, 9.45], desc: 'Santuario rurale residuo Viet Cong dopo il fallimento del Têt nei centri urbani.' },
    ],
    activeSteps: [45],
  },
  {
    id: 'suez_bar_lev_line_attrition_1969',
    name: 'Linea Bar-Lev & Guerra d\'Attrito sul Canale di Suez (Mar–Dic 1969)',
    nation: 'Israele (`ISR`) vs. Repubblica Araba Unita (`UAR`)',
    builder: 'Fortificazioni IDF a Est del Canale (Linea Bar-Lev) · Duelli d\'Artiglieria & Incursioni Aeree sul Delta',
    description:
      "L'8 marzo 1969 l'Egitto di Gamal Abdel Nasser apre ufficialmente la Guerra d'Attrito contro le fortificazioni israeliane della Linea Bar-Lev lungo il Canale di Suez; il 9 marzo cade il Capo di Stato Maggiore egiziano Abdel Moneim Riad mentre Israele risponde con raid aerei in profondità (*Operazione Boxer*).",
    type: 'heavy',
    color: '#d97706',
    coordinates: [
      [32.30, 31.26],
      [32.34, 30.88],
      [32.28, 30.58],
      [32.38, 30.25],
      [32.55, 29.97],
    ],
    keyForts: [
      { name: 'Ismailia (Settore Centrale · Morte Gen. Riad 9 Mar 1969)', coords: [32.28, 30.58], desc: 'Epicentro dei duelli d\'artiglieria tra sponda egiziana e capisaldi Bar-Lev.' },
      { name: 'Port Taufiq / Suez (Settore Sud)', coords: [32.55, 29.97], desc: 'Terminale meridionale del Canale sbarrato dal 1967.' },
    ],
    activeSteps: [46],
  },
  {
    id: 'sino_soviet_ussuri_xinjiang_1969',
    name: 'Fronte di Crisi Sino-Sovietico: Ussuri (Zhenbao / Damanskij) & Xinjiang (Tielieketi, 1969)',
    nation: 'URSS (`SOV` Distretti Estremo Oriente / Kazakistan) vs. RPC (`CCP_CHI` EPL)',
    builder: 'Scontri di Frontiera del 2 & 15 Marzo (Ussuri) e del 13 Agosto 1969 (Žalanaškol / Tielieketi)',
    description:
      "Culmine armato dello scisma sino-sovietico: combattimenti con carri T-62 e artiglieria sull'isola fluviale di Zhenbao/Damanskij nel fiume Ussuri (2 e 15 mar) seguiti dallo scontro corazzato di Tielieketi/Žalanaškol sul confine dello Xinjiang (13 ago), disinnescati solo dall'incontro Kossygin–Zhou Enlai dell'11 settembre 1969.",
    type: 'field',
    color: '#b91c1c',
    coordinates: [
      [82.86, 45.48],
      [133.85, 46.48],
      [134.10, 48.45],
    ],
    keyForts: [
      { name: 'Isola Zhenbao / Damanskij (Fiume Ussuri · 2 & 15 Mar 1969)', coords: [133.85, 46.48], desc: 'Teatro degli scontri d\'artiglieria e corazzati tra EPL cinese e guardie di frontiera sovietiche.' },
      { name: 'Passo di Tielieketi / Žalanaškol (Xinjiang–Kazakistan · 13 Ago 1969)', coords: [82.86, 45.48], desc: 'Scontro di frontiera in Asia Centrale tra reparti KGB sovietici e pattuglie EPL.' },
    ],
    activeSteps: [46],
  },
  {
    id: 'northern_ireland_operation_banner_1969',
    name: 'Irlanda del Nord: The Troubles, Peace Lines & Operazione Banner (Ago 1969)',
    nation: 'Regno Unito (`UK` — Esercito Britannico) vs. Conflitto Intercomunitario Nordirlandese',
    builder: 'Schieramento Militare Britannico a Derry e Belfast (14 Ago 1969) dopo la Battaglia del Bogside',
    description:
      "Dopo gli scontri di Derry/Londonderry (Battaglia del Bogside, 12–14 ago) e Belfast, il 14 agosto 1969 il governo britannico avvia l'Operazione Banner schierando permanentemente l'Esercito Britannico e erigendo le prime *Peace Lines* fra i quartieri cattolici e protestanti.",
    type: 'field',
    color: '#2563eb',
    coordinates: [
      [-7.32, 54.99],
      [-6.65, 54.75],
      [-5.93, 54.60],
    ],
    keyForts: [
      { name: 'Derry / Londonderry — Quartiere del Bogside (12–14 Ago 1969)', coords: [-7.32, 54.99], desc: 'Scontri per i diritti civili che provocano il dispiegamento dell\'esercito.' },
      { name: 'Belfast — West Belfast Peace Lines (Operazione Banner)', coords: [-5.93, 54.60], desc: 'Barriere di separazione tra Falls Road e Shankill Road presidiate dall\'esercito britannico.' },
    ],
    activeSteps: [46, 47, 48, 49, 50],
  },
  {
    id: 'lebanon_fatahland_cairo_agreement_1969',
    name: 'Libano Meridionale & Monte Hermon — Zona OLP / «Fatahland» (Accordo del Cairo, 3 Nov 1969)',
    nation: 'Repubblica Libanese (`LEB`) / OLP-Fatah vs. Israele (`ISR`)',
    builder: 'Corridoio Militare Palestinese nell\'Arkub & Monte Hermon Occidentale (Accordo del Cairo 3 Nov 1969)',
    description:
      "Sottoscritto il 3 novembre 1969 tra il gen. libanese Émile Bustani e Yasser Arafat con la mediazione egiziana, l'Accordo del Cairo riconosce la libertà operativa dei fedayyin palestinesi nell'estremo sud-est libanese (regione dell'Arkub / «Fatahland») lungo le pendici del Monte Hermon.",
    type: 'field',
    color: '#16a34a',
    coordinates: [
      [35.20, 33.27],
      [35.62, 33.36],
      [35.79, 33.42],
    ],
    keyForts: [
      { name: 'Arkub / Hasbaya («Fatahland» — Accordo del Cairo 3 Nov 1969)', coords: [35.68, 33.39], desc: 'Base operativa avanzata palestinese nel Libano meridionale verso l\'alta Galilea.' },
    ],
    activeSteps: [46, 47, 48, 49, 50],
  },
  {
    id: 'biafra_final_pocket_owerri_uli_1969',
    name: 'Sacca Finale del Biafra (`NG_IM`–`NG_AN` · Owerri–Orlu–Uli dopo Caduta Umuahia 22 Apr 1969)',
    nation: 'Repubblica Federale della Nigeria (`NGA`) vs. Repubblica del Biafra (`BIA`)',
    builder: 'Ultimo Perimetro Biafrano Stretti d\'Assedio alla Vigilia di Operation Tail-Wind (Dic 1969)',
    description:
      "Espugnata Umuahia il 22 aprile 1969 dalle divisioni federali di Yakubu Gowon (`NG_AB` torna `NGA`), il Biafra — pur avendo riconquistato temporaneamente Owerri in aprile — resiste al 31 dicembre 1969 in una sacca ridotta attorno a Owerri, Orlu, Awka e alla pista aerea di Uli (`NG_IM` e `NG_AN`).",
    type: 'heavy',
    color: '#15803d',
    coordinates: [
      [6.87, 5.78],
      [7.08, 6.21],
      [7.15, 5.95],
      [7.03, 5.48],
      [6.87, 5.78],
    ],
    keyForts: [
      { name: 'Owerri (Capitale Provvisoria Finale · Riconquistata da BIA Apr 1969)', coords: [7.03, 5.48], desc: 'Centro di comando residuo del Biafra prima del collasso di gennaio 1970.' },
      { name: 'Pista Aerea di Uli («Annabelle»)', coords: [6.87, 5.78], desc: 'Ultimo collegamento aereo notturno della sacca assediata.' },
    ],
    activeSteps: [46],
  },
  {
    id: 'vietnam_vietnamization_prg_1969',
    name: 'Fronte della Vietnamizzazione (`SVN` ~475k USA) & Basi GRP/PRG del Vietnam del Sud (8 Giu 1969)',
    nation: 'Stati Uniti (`USA` ~475k) & RVN (`SVN`) vs. GRP/PRG & NVA (`VIE`)',
    builder: 'Hamburger Hill (Mag 1969) · Proclamazione GRP/PRG (8 Giu) · Operazione Menu Cambogia (Mar)',
    description:
      "Nel 1969 l'amministrazione Nixon riduce le forze USA da 543.000 a ~475.000 uomini avviando la «Vietnamizzazione» e bombardando segretamente i santuari in Cambogia (*Operazione Menu*, mar 1969), mentre FNL e alleati proclamano l'8 giugno il Governo Rivoluzionario Provvisorio del Vietnam del Sud (GRP/PRG) e ad Hà Nội muore Hồ Chí Minh (2 set).",
    type: 'field',
    color: '#0369a1',
    coordinates: [
      [106.73, 16.65],
      [107.22, 16.22],
      [107.75, 14.40],
      [106.12, 11.31],
      [105.05, 9.45],
    ],
    keyForts: [
      { name: 'Collina 937 / Ap Bia («Hamburger Hill» · Valle di A Shau, Mag 1969)', coords: [107.17, 16.25], desc: 'Battaglia simbolica prima della svolta verso il disimpegno terrestre USA.' },
      { name: 'Santuari Confine Cambogiano (Tây Ninh / GRP-PRG 8 Giu 1969)', coords: [106.12, 11.31], desc: 'Zone rurali rivendicate dal neo-proclamato Governo Rivoluzionario Provvisorio.' },
    ],
    activeSteps: [46],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1970 (STEP 47 — DIC 1970)
  // ============================================================================
  {
    id: 'cambodia_civil_war_campaign_x_1970',
    name: 'Cambogia: Fronte Guerra Civile (Repubblica Khmer Lon Nol ↔ GRUNK / PAVN, 1970)',
    nation: 'Repubblica Khmer (CAM) vs. GRUNK / Khmer Rossi & PAVN (Campagna X)',
    builder: 'Golpe Lon Nol (18 Mar) · Incursione USA/ARVN (Apr–Giu) · Repubblica Khmer (9 Ott 1970)',
    description:
      "Dopo il golpe di Lon Nol (18 marzo), l'incursione USA/ARVN (30 aprile – 30 giugno) e la proclamazione della Repubblica Khmer (9 ottobre 1970), la coalizione GRUNK (Sihanouk/Khmer Rossi) sostenuta dal Vietnam del Nord controlla il Nord-Est e gran parte delle province rurali intorno a Siem Reap e al Mekong settentrionale.",
    type: 'field',
    color: '#d97706',
    coordinates: [
      [103.50, 13.80],
      [104.20, 13.35],
      [104.90, 12.70],
      [105.45, 12.00],
      [106.05, 11.10],
    ],
    keyForts: [
      { name: 'Siem Reap / Angkor Wat (GRUNK)', coords: [103.86, 13.36], desc: 'Settore settentrionale passato sotto controllo GRUNK/PAVN nel giugno 1970.' },
      { name: 'Snoul / Snuol (Incursione USA/ARVN Apr–Giu 1970)', coords: [106.42, 12.07], desc: 'Teatro dell\'offensiva alleata contro i santuari COSVN al confine orientale.' },
      { name: 'Phnom Penh (Capitale Repubblica Khmer)', coords: [104.92, 11.55], desc: 'Bastione assediato del generale Lon Nol al 31 dicembre 1970.' },
    ],
    activeSteps: [47, 48, 49, 50],
  },
  {
    id: 'suez_rogers_ceasefire_bar_lev_1970',
    name: 'Canale di Suez: Linea Bar-Lev & Cessate il Fuoco Piano Rogers (7–8 Ago 1970)',
    nation: 'Israele (IDF · Bar-Lev) vs. Repubblica Araba Unita / Egitto (Difesa SAM-2/SAM-3)',
    builder: 'Piano Rogers (7–8 Ago 1970) · Cintura Missilistica RAU/URSS a Ovest del Canale',
    description:
      "Il cessate il fuoco del Piano Rogers (7–8 agosto 1970) congela la Guerra d'Attrito sul Canale di Suez: l'IDF resta trincerata sulla Linea Bar-Lev a est, mentre l'Egitto consolida una densa cintura missilistica SAM-2/SAM-3 con consiglieri sovietici lungo la riva occidentale.",
    type: 'heavy',
    color: '#ca8a04',
    coordinates: [
      [32.30, 31.26],
      [32.35, 30.80],
      [32.28, 30.60],
      [32.42, 30.25],
      [32.56, 29.96],
    ],
    keyForts: [
      { name: 'Ismailia (Cintura SAM-2/SAM-3 RAU)', coords: [32.28, 30.60], desc: 'Batterie missilistiche egiziane avanzate a ridosso del Canale nell\'agosto 1970.' },
      { name: 'Porto Tawfiq / Sinai Occidentale (IDF)', coords: [32.58, 29.96], desc: 'Caposaldo meridionale della Linea Bar-Lev nel dicembre 1970.' },
    ],
    activeSteps: [47, 48, 49],
  },
  {
    id: 'jordan_black_september_ajloun_jerash_1970',
    name: 'Giordania: Confine Irbid–Ar-Ramtha & Enclave OLP Ajloun–Jerash (Settembre Nero 1970)',
    nation: 'Regno di Giordania (JAF) vs. Fedayin OLP & Settore Confine Siriano',
    builder: 'Battaglia di Irbid/Ar-Ramtha (16–22 Set 1970) & Accerchiamento di Ajloun–Jerash',
    description:
      "Dopo la vittoria dell'Esercito Giordano su OLP e brigate corazzate siriane ad Ar-Ramtha/Irbid (16–22 settembre) e gli accordi del Cairo/Amman, al 31 dicembre 1970 i fedayin restano confinati nella sacca montuosa accerchiata di Ajloun–Jerash nel nord del Paese.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [35.60, 32.68],
      [35.85, 32.55],
      [36.00, 32.56],
      [35.75, 32.33],
      [35.89, 32.28],
    ],
    keyForts: [
      { name: 'Ar-Ramtha / Irbid', coords: [35.92, 32.56], desc: 'Linea su cui la 40ª Brigata giordana e la RJAF respinsero i carri siriani nel settembre 1970.' },
      { name: 'Ajloun – Jerash (Sacca OLP)', coords: [35.80, 32.31], desc: 'Ultima enclave dei fedayin in Giordania a fine 1970.' },
    ],
    activeSteps: [47],
  },
  {
    id: 'oman_dhofar_pfloag_front_1970',
    name: 'Oman: Fronte della Ribellione del Dhofar (Sultanato di Qaboos vs. PFLOAG, 1970)',
    nation: "Sultanato dell'Oman (Qaboos · SAF/SAS UK) vs. Guerriglia PFLOAG (Appoggio PDRY)",
    builder: 'Colpo di Stato Qaboos (23 Lug 1970) · Campagna nel Jebel Qara & Base Salalah',
    description:
      "Dopo il colpo di Stato di palazzo di Qaboos bin Said (23 luglio 1970), il Sultanato dell'Oman con supporto di consulenti britannici (SAS/RAF) affronta sulle montagne del Dhofar la guerriglia marxista del PFLOAG rifornita dallo Yemen del Sud (PDRY).",
    type: 'field',
    color: '#b91c1c',
    coordinates: [
      [53.10, 16.70],
      [53.80, 17.05],
      [54.10, 17.02],
      [54.70, 17.04],
    ],
    keyForts: [
      { name: 'Salalah (Base SAF & RAF)', coords: [54.10, 17.02], desc: 'Perimetro difensivo costiero del Dhofar sostenuto dall\'aviazione britannica.' },
      { name: 'Jebel Qara / Hauf (Fronte PFLOAG)', coords: [53.20, 16.75], desc: 'Roccaforte montana della guerriglia lungo il confine con il PDRY.' },
    ],
    activeSteps: [47, 48, 49, 50],
  },
  {
    id: 'vietnam_vietnamization_334k_1970',
    name: 'Vietnam del Sud: Vietnamizzazione al 31 Dic 1970 (Riduzione USA a ~334.600 Uomini)',
    nation: 'Vietnam del Sud (ARVN) & USA (MACV ~334.600) vs. PAVN / Viet Cong (PRG)',
    builder: 'Ridimensionamento Contingente USA (~334.600 al 31 Dic 1970) & Operazioni Confine Cambogia',
    description:
      "Entro il 31 dicembre 1970 il ritiro statunitense riduce il contingente americano nel Vietnam del Sud a circa 334.600 effettivi rispetto al picco del 1968–69, trasferendo alle divisioni ARVN il presidio degli altopiani, del confine cambogiano e del Delta del Mekong.",
    type: 'field',
    color: '#0369a1',
    coordinates: [
      [107.18, 16.82],
      [107.60, 15.10],
      [106.50, 12.20],
      [105.75, 10.05],
    ],
    keyForts: [
      { name: 'Tây Ninh / Confine Cambogiano', coords: [106.10, 11.31], desc: 'Settore di transizione alle unità ARVN dopo le operazioni congiunte in Cambogia.' },
      { name: 'Cần Thơ (IV Corpo ARVN)', coords: [105.78, 10.03], desc: 'Controllo territoriale sudvietnamita nel Delta del Mekong al dicembre 1970.' },
    ],
    activeSteps: [47],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1971 (STEP 48 — DIC 1971)
  // ============================================================================
  {
    id: 'indopak_western_front_ceasefire_1971',
    name: 'Fronte Occidentale Indo-Pakistano: Cessate il Fuoco 17 Dic 1971 & Occupazioni Reciproche',
    nation: 'India (IND) vs. Pakistan (PAK)',
    builder: 'Linea di Cessate il Fuoco 17 Dic 1971 (Turtuk/Kargil IND · Chumb PAK · Shakargarh IND · Hussainiwala PAK · Tharparkar IND)',
    description:
      "Al cessate il fuoco del 17 dicembre 1971 lungo il fronte occidentale, entrambe le forze restano su ampi territori occupati oltre il confine prebellico: l'India presidia ~13.000 kmq nel Sindh (Tharparkar, Chachro, Umerkot), il saliente di Shakargarh nel Punjab e Turtuk/Kargil in Kashmir, mentre il Pakistan trattiene il saliente di Chumb e l'enclave di Hussainiwala (nessun ritiro fino al dicembre 1972).",
    type: 'heavy',
    color: '#ea580c',
    coordinates: [
      [74.42, 34.48],
      [74.43, 32.81],
      [75.16, 32.27],
      [74.62, 30.95],
      [70.25, 25.35],
    ],
    keyForts: [
      { name: 'Turtuk / Kargil (Occupazione Indiana in Ladakh-Baltistan)', coords: [76.82, 34.84], desc: 'Conquistate dall\'India sul fronte del Kashmir settentrionale fino al 17 dic 1971.' },
      { name: 'Chumb (Saliente Occupato dal Pakistan)', coords: [74.43, 32.81], desc: 'Settore oltre la Cease-Fire Line conquistato dalle forze pakistane.' },
      { name: 'Shakargarh / Basantar (Occupazione Indiana)', coords: [75.16, 32.27], desc: 'Ampia sacca nel Punjab pakistano occupata dall\'Esercito Indiano.' },
      { name: 'Tharparkar / Chachro / Umerkot (Occupazione Indiana ~13.000 kmq)', coords: [70.25, 25.35], desc: 'Profonda avanzata indiana nel Sindh dopo Longewala ancora attiva il 31 dic 1971.' },
    ],
    activeSteps: [48],
  },
  {
    id: 'bangladesh_liberation_surrender_1971',
    name: 'Teatro Orientale: Resa di Dacca (16 Dic 1971) & Presenza Militare Indiana Temporanea in Bangladesh',
    nation: 'Repubblica Popolare del Bangladesh (BGD · Mukti Bahini) & Forze Alleate Indiane (IND) vs. Ex Comando Orientale PAK',
    builder: 'Atto di Resa Incondizionata a Ramna Race Course (16 Dic 1971 · 93.000 Prigionieri Pakistani)',
    description:
      "Con la firma dell'Atto di Resa il 16 dicembre 1971 a Dacca da parte del gen. pakistano A.A.K. Niazi al ten. gen. indiano Jagjit Singh Aurora, l'ex Pakistan Orientale diviene Repubblica Popolare del Bangladesh. Un contingente dell'Esercito Indiano resta temporaneamente sul territorio insieme ai Mukti Bahini (ritiro completato solo nel marzo 1972).",
    type: 'heavy',
    color: '#15803d',
    coordinates: [
      [88.60, 25.62],
      [90.41, 23.81],
      [91.83, 22.35],
    ],
    keyForts: [
      { name: 'Dacca / Ramna Race Course (Resa del 16 Dic 1971)', coords: [90.41, 23.81], desc: 'Capitolazione di 93.000 militari e civili pakistani; Mujibur Rahman ancora detenuto in Pakistan fino all\'8 gen 1972.' },
      { name: 'Chittagong (Porto Liberato)', coords: [91.83, 22.35], desc: 'Principale porto orientale consolidato dalle forze congiunte IND–Mukti Bahini.' },
    ],
    activeSteps: [48],
  },
  {
    id: 'hormuz_iran_islands_occupation_1971',
    name: 'Stretto di Hormuz: Occupazione Iraniana di Abu Musa e Isole Tunb (30 Nov 1971)',
    nation: 'Stato Imperiale dell\'Iran (IRN) vs. Emirati di Sharjah / EAU (ARE) & Ras al-Khaimah (RAK)',
    builder: 'Sbarco Aeronavale Iraniano alla Vigilia della Fine del Protettorato Britannico (30 Nov 1971)',
    description:
      "Il 30 novembre 1971, alla vigilia della nascita degli Emirati Arabi Uniti, le forze navali imperiali iraniane occupano le isole strategiche di Grande Tunb e Piccola Tunb (rivendicate da Ras al-Khaimah) e sbarcano nella parte settentrionale di Abu Musa in base a un accordo contestato con Sharjah.",
    type: 'medium',
    color: '#0d9488',
    coordinates: [
      [55.02, 25.87],
      [55.14, 26.24],
      [55.28, 26.26],
    ],
    keyForts: [
      { name: 'Isola di Abu Musa (Sbarco IRN 30 Nov 1971)', coords: [55.02, 25.87], desc: 'Sovranità contesa tra Iran (Hormozgan) e Sharjah / Emirati Arabi Uniti.' },
      { name: 'Grande e Piccola Tunb (Occupazione IRN 30 Nov 1971)', coords: [55.28, 26.26], desc: 'Occupate con scontri armati da forze iraniane contro la polizia di Ras al-Khaimah.' },
    ],
    activeSteps: [48, 49, 50],
  },
  {
    id: 'laos_lam_son_719_pathet_lao_1971',
    name: 'Laos: Sentiero di Ho Chi Minh, Operazione Lam Son 719 (Feb–Mar 1971) & Fronte Pathet Lao',
    nation: 'Regno del Laos (LAO) & ARVN / Aviazione USA vs. PAVN (VIE) & Pathet Lao (LASV)',
    builder: 'Incursione ARVN lungo la Strada 9 fino a Tchepone (8 Feb – 25 Mar 1971) & Controllo Orientale PAVN',
    description:
      "Nel febbraio-marzo 1971 l'Operazione Lam Son 719 vede l'ARVN sudvietnamita con massiccio appoggio aereo USA penetrare nel Laos meridionale lungo la Strada 9 verso Tchepone (Xepone) per recidere il Sentiero di Ho Chi Minh; la controffensiva nordvietnamita respinge l'offensiva e consolida il controllo Pathet Lao/PAVN sull'est e sul nord del Paese.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [103.20, 19.45],
      [105.05, 17.40],
      [106.21, 16.69],
      [106.65, 16.63],
    ],
    keyForts: [
      { name: 'Tchepone / Xepone (Obiettivo Lam Son 719 · Mar 1971)', coords: [106.21, 16.69], desc: 'Snodo chiave sul Sentiero di Ho Chi Minh riconquistato dalla PAVN il 25 marzo 1971.' },
      { name: 'Piana delle Giare (Offensiva Invernale PAVN–Pathet Lao)', coords: [103.20, 19.45], desc: 'Area contesa nel Laos settentrionale al dicembre 1971.' },
    ],
    activeSteps: [48, 49, 50],
  },
  {
    id: 'sudan_anyanya_south_civil_war_1971',
    name: 'Sudan Meridionale: Fronte Anya-Nya / SSLM (Prima Guerra Civile ancora in Corso al 31 Dic 1971)',
    nation: 'Repubblica Democratica del Sudan (SUD · Khartoum) vs. Ribelli Anya-Nya / SSLM (Sud Sudan)',
    builder: 'Operazioni di Guerriglia in Equatoria, Alto Nilo & Bahr el-Ghazal prima dell\'Accordo di Addis Abeba (Feb 1972)',
    description:
      "Al 31 dicembre 1971 la Prima Guerra Civile Sudanese fra il governo Nimeiry (scampato al golpe filocomunista del 19–22 luglio) e i ribelli separatisti Anya-Nya di Joseph Lagu nel Sud Sudan rimane pienamente attiva; i negoziati di pace di Addis Abeba non si chiuderanno fino al 27 febbraio 1972.",
    type: 'field',
    color: '#b45309',
    coordinates: [
      [28.00, 7.70],
      [31.58, 4.85],
      [33.10, 6.20],
    ],
    keyForts: [
      { name: 'Juba / Equatoria (Settore Anya-Nya SSLM)', coords: [31.58, 4.85], desc: 'Principale presidio meridionale in un Sud Sudan ancora teatro di guerra civile nel 1971.' },
    ],
    activeSteps: [48],
  },
  {
    id: 'vietnam_vietnamization_156k_1971',
    name: 'Vietnam del Sud: Vietnamizzazione al 31 Dic 1971 (Riduzione USA a ~156.800 Uomini)',
    nation: 'Vietnam del Sud (SVN · ARVN) & USA (MACV ~156.800) vs. PAVN / PRG (VIE)',
    builder: 'Ritiro USA da ~334.600 (1970) a ~156.800 (31 Dic 1971) & Presidio Rurale ARVN',
    description:
      "Nel corso del 1971 il programma di Vietnamizzazione riduce ulteriormente il contingente statunitense nel Vietnam del Sud a circa 156.800 uomini al 31 dicembre 1971, lasciando alle divisioni ARVN (reduci dall'Operazione Lam Son 719 in Laos) il controllo delle linee di frontiera settentrionali e del Delta del Mekong.",
    type: 'field',
    color: '#0369a1',
    coordinates: [
      [107.18, 16.82],
      [107.60, 15.10],
      [106.50, 12.20],
      [105.75, 10.05],
    ],
    keyForts: [
      { name: 'DMZ / Khe Sanh (Supporto Logistico ARVN)', coords: [106.73, 16.65], desc: 'Area di schieramento avanzato al 17° parallelo alla vigilia del 1972.' },
      { name: 'Saigon / Delta del Mekong (ARVN)', coords: [106.66, 10.76], desc: 'Presidio territoriale sudvietnamita con ridotto supporto terrestre USA a fine 1971.' },
    ],
    activeSteps: [48],
  },
  {
    id: 'simla_loc_kashmir_1972',
    name: 'Kashmir: Linea di Controllo (LoC) — Accordo di Simla (2 Lug / 11 Dic 1972) & Ritiro Confine Occidentale',
    nation: 'Repubblica dell’India (IND) vs. Repubblica Islamica del Pakistan (PAK)',
    builder: 'Demarcazione LoC Suwachetgarh–Kargil–Turtuk (11 Dic) & Sgombero Sindh–Shakargarh–Hussainiwala (20 Dic 1972)',
    description:
      "In attuazione dell'Accordo di Simla (2 luglio 1972), l'11 dicembre 1972 India e Pakistan formalizzano nel Jammu e Kashmir la nuova Linea di Controllo (LoC) in sostituzione della linea ONU del 1949 (l'India conserva Turtuk e Kargil, il Pakistan mantiene Chumb). Il 20 dicembre 1972 si completa il reciproco ritiro lungo il confine internazionale (Sindh, Shakargarh e Hussainiwala).",
    type: 'medium',
    color: '#ea580c',
    coordinates: [
      [74.43, 32.81],
      [74.20, 34.08],
      [76.15, 34.55],
      [76.82, 34.84],
    ],
    keyForts: [
      { name: 'Settore Chumb (Consolidato PAK · LoC 11 Dic 1972)', coords: [74.43, 32.81], desc: 'Saliente sud-occidentale incorporato sul versante pakistano della LoC.' },
      { name: 'Turtuk / Kargil (Consolidato IND · LoC 11 Dic 1972)', coords: [76.82, 34.84], desc: 'Villaggi della valle dello Shyok e alture di Kargil consolidati dall’India lungo la LoC.' },
    ],
    activeSteps: [49, 50],
  },
  {
    id: 'vietnam_easter_offensive_linebacker2_1972',
    name: 'Vietnam: Offensiva di Pasqua (Quảng Trị Nord, An Lộc, Kon Tum) & Linebacker II (Dic 1972)',
    nation: 'Repubblica Democratica del Vietnam (VIE · PAVN/GRP) vs. Vietnam del Sud (SVN · ARVN) & USA (~24.200)',
    builder: 'Sfondo PAVN su Quảng Trị/Đông Hà, Lộc Ninh & Raid Aerei USA Linebacker I–II (18–29 Dic 1972)',
    description:
      "Dopo l'Offensiva di Pasqua (30 mar–ott 1972), il Vietnam del Nord e il GRP mantengono il controllo stabile di Quảng Trị Nord (Đông Hà / Khe Sanh), di Lộc Ninh e di vaste aree rurali mentre le truppe USA calano a circa 24.200 uomini. Tra il 18 e il 29 dicembre i bombardieri USA conducono l'Operazione Linebacker II su Hà Nội e Hải Phòng, sospesa il 30 dicembre in assenza di firma degli Accordi di Parigi.",
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [105.85, 21.03],
      [106.73, 16.65],
      [107.18, 16.82],
      [108.00, 14.35],
      [106.59, 11.65],
    ],
    keyForts: [
      { name: 'Hà Nội / Hải Phòng (Linebacker II 18–29 Dic 1972)', coords: [105.85, 21.03], desc: 'Obiettivi strategici dei B-52 e della difesa SAM-2 nordvietnamita.' },
      { name: 'Quảng Trị Nord / Đông Hà (Permanenza NVA–GRP)', coords: [107.18, 16.82], desc: 'Metà settentrionale della provincia conquistata nella primavera 1972 e tenuta al 31 dic.' },
      { name: 'An Lộc / Lộc Ninh (Confine Cambogiano)', coords: [106.59, 11.65], desc: 'Resistenza ARVN ad An Lộc; Lộc Ninh resta base avanzata GRP.' },
    ],
    activeSteps: [49],
  },
  {
    id: 'northern_ireland_direct_rule_motorman_1972',
    name: 'Irlanda del Nord: Governo Diretto Britannico (30 Mar) & Operazione Motorman (31 Lug 1972)',
    nation: 'Regno Unito (UK · British Army / RUC) vs. IRA Provvisoria & Paramilitari Unionisti',
    builder: 'Sospensione Parlamento di Stormont, Segretario William Whitelaw & Smantellamento No-Go Areas',
    description:
      "Dopo il Bloody Sunday di Derry (30 gen 1972), il 30 marzo Londra sospende il Parlamento e il governo di Stormont instaurando il Governo Diretto (Direct Rule); il 31 luglio, dopo il Bloody Friday a Belfast, l'Esercito Britannico lancia l'Operazione Motorman smantellando con blindati e 21.000 uomini le roccaforti repubblicane Free Derry e West Belfast.",
    type: 'field',
    color: '#2563eb',
    coordinates: [
      [-7.32, 54.99],
      [-6.65, 54.62],
      [-5.93, 54.60],
    ],
    keyForts: [
      { name: 'Derry / Bogside (Bloody Sunday & Motorman 31 Lug 1972)', coords: [-7.32, 54.99], desc: 'Fine dell’enclave Free Derry con sgombero delle barricate IRA.' },
      { name: 'Belfast / Stormont (Direct Rule dal 30 Mar 1972)', coords: [-5.93, 54.60], desc: 'Sospensione del parlamento autonomo e cessazione effettiva della co-bandiera locale.' },
    ],
    activeSteps: [49],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1973 (STEP 50 — DIC 1973)
  // ============================================================================
  {
    id: 'yom_kippur_suez_west_bank_1973',
    name: 'Canale di Suez: Saliente IDF Sponda Occidentale (Km 101 / Adabiya) & Teste di Ponte Egiziane (Dic 1973)',
    nation: 'Israele (IDF · Deversoir / Km 101 / Adabiya) vs. Egitto (II & III Armata · UNEF II)',
    builder: 'Attraversamento Op. Badr (6 Ott) & Controffensiva IDF Abirey-Halev (16–24 Ott) · Ris. ONU 338/340',
    description:
      'Al 31 dicembre 1973 — prima dell’Accordo Sinai I del 18 gennaio 1974 — le forze israeliane presidiano la sponda occidentale del Canale tra Ismailia Sud, il Km 101 sulla Cairo–Suez e Adabiya accerchiando Suez e la III Armata egiziana, mentre due teste di ponte egiziane resistono sulla riva orientale del Sinai sotto sorveglianza UNEF II.',
    type: 'heavy',
    color: '#dc2626',
    coordinates: [
      [32.28, 30.58], // Ismailia Sud / Grande Lago Amaro
      [32.33, 30.40], // Testa di ponte Deversoir
      [32.16, 30.14], // Km 101 Cairo-Suez
      [32.47, 29.87], // Porto di Adabiya (Accerchiamento III Armata)
      [32.63, 29.97], // Sponda Est Suez (III Armata)
    ],
    keyForts: [
      { name: 'Deversoir / Ismailia Sud (Varco IDF 16 Ott 1973)', coords: [32.33, 30.40], desc: 'Testa di ponte israeliana sul Grande Lago Amaro tra II e III Armata egiziana.' },
      { name: 'Km 101 (Colloqui Tregua & Saliente IDF Cairo–Suez)', coords: [32.16, 30.14], desc: 'Punto più avanzato israeliano e sede dei negoziati militari sotto egida UNEF II.' },
      { name: 'Adabiya / Suez (Accerchiamento III Armata Egiziana)', coords: [32.47, 29.87], desc: 'Blocco meridionale sul Golfo di Suez congelato fino al disimpegno Sinai I (gen 1974).' },
    ],
    activeSteps: [50],
  },
  {
    id: 'yom_kippur_golan_bashan_1973',
    name: 'Fronte Siriano: Alture del Golan & Saliente IDF del Bashan verso Damasco (Dic 1973)',
    nation: 'Israele (IDF · Golan & Bashan) vs. Repubblica Araba Siriana (Damasco · Corpo Iracheno-Giordano)',
    builder: 'Battaglia della Valle delle Lacrime & Avanzata IDF nel Bashan (Sa’sa’–Monte Hermon, Ott 1973)',
    description:
      'Dopo i feroci combattimenti della Guerra del Kippur sul Golan (6–24 ott 1973), al 31 dicembre l’IDF occupa integralmente Quneitra e il Golan spingendosi nel saliente del Bashan (circa 400–500 kmq fino alle porte di Sa’sa’ e sulla vetta del Monte Hermon) prima del disimpegno del 31 maggio 1974.',
    type: 'heavy',
    color: '#b91c1c',
    coordinates: [
      [35.85, 33.41], // Monte Hermon (vetta)
      [36.02, 33.28], // Settore Mazraat Beit Jinn / Sa'sa' (Bashan)
      [35.95, 33.05], // Tell Shams / Saliente Est Quneitra
      [35.79, 32.85], // Alture Golan sud
    ],
    keyForts: [
      { name: 'Monte Hermon (Riconquista IDF 21–22 Ott 1973)', coords: [35.85, 33.41], desc: 'Osservatorio strategico dominante Golan e conca di Damasco.' },
      { name: 'Sa’sa’ / Tell Shams (Punta Saliente del Bashan)', coords: [36.02, 33.28], desc: 'Limite orientale dell’avanzata IDF congelata fino al maggio 1974.' },
    ],
    activeSteps: [50],
  },
  {
    id: 'vietnam_paris_leopard_skin_1973',
    name: 'Vietnam: Fronte «Pelle di Leopardo» Post-Accordi di Parigi & Ritiro USA (27 Gen / 29 Mar 1973)',
    nation: 'Vietnam del Sud (SVN · ARVN senza Truppe USA) vs. RDV & GRP (VIE · Đông Hà & Lộc Ninh)',
    builder: 'Accordi di Pace di Parigi (27 Gen), Ritiro Totale USA (29 Mar) & Guerra delle Bandiere',
    description:
      'Firmati gli Accordi di Parigi il 27 gennaio e completato il ritiro delle truppe terrestri USA il 29 marzo 1973, la tregua lascia una mappa frammentata a pelle di leopardo: Quảng Trị Nord con Đông Hà (sede provvisoria GRP) e Lộc Ninh (Bình Phước) restano al Nord/GRP mentre Saigon presidia città e coste.',
    type: 'field',
    color: '#ea580c',
    coordinates: [
      [107.18, 16.82], // Đông Hà (Quảng Trị Nord - GRP)
      [107.60, 15.85], // Altopiani occidentali
      [107.98, 14.35], // Kon Tum
      [106.59, 11.83], // Lộc Ninh (Bình Phước - GRP)
      [106.66, 10.76], // Saigon (SVN)
    ],
    keyForts: [
      { name: 'Đông Hà / Cam Lộ (Sede Provvisoria GRP Set 1973)', coords: [107.18, 16.82], desc: 'Centro amministrativo del Governo Rivoluzionario Provvisorio dopo Parigi.' },
      { name: 'Lộc Ninh / Bình Phước Nord (Roccaforte GRP)', coords: [106.59, 11.83], desc: 'Caposaldo meridionale GRP/NVA sul confine cambogiano.' },
    ],
    activeSteps: [50],
  },
  {
    id: 'guinea_bissau_udi_paigc_1973',
    name: 'Guinea-Bissau: Linea di Contatto UDI PAIGC (Madina do Boé) vs. Enclave Costiera Portoghese (Dic 1973)',
    nation: 'Repubblica di Guinea-Bissau (GNB · PAIGC UDI 24 Set 1973) vs. Portogallo (POR · Bissau & Cacheu)',
    builder: 'Proclamazione UDI a Madina do Boé (24 Set) & Difesa Portoghese di Bissau–Mansôa–Cacheu',
    description:
      'Dopo la dichiarazione unilaterale d’indipendenza del 24 settembre 1973 a Madina do Boé (42° membro OUA dal 19 nov), la Repubblica di Guinea-Bissau (GNB) controlla le regioni orientali e meridionali (Gabú, Boé, Bafatá, Tombali, Quinara), fronteggiando la fascia costiera e il corridoio Mansôa–Bissau–Cacheu ancora tenuti dal Portogallo.',
    type: 'field',
    color: '#ca8a04',
    coordinates: [
      [-15.52, 12.43], // Frontiera Oio / Farim
      [-15.38, 12.18], // Settore Mansôa–Oio
      [-15.24, 11.90], // Estuario del Rio Geba
      [-14.21, 11.75], // Madina do Boé (UDI PAIGC)
    ],
    keyForts: [
      { name: 'Bissau / Mansôa (Caposaldo Costiero POR 1973)', coords: [-15.59, 11.86], desc: 'Enclave fortificata costiera dell’Estado Novo portoghese prima dell’apr 1974.' },
      { name: 'Madina do Boé (Capitale UDI GNB · 24 Set 1973)', coords: [-14.21, 11.75], desc: 'Sede della proclamazione d’indipendenza della Repubblica di Guinea-Bissau.' },
    ],
    activeSteps: [50],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1974 (STEP 51 — DIC 1974)
  // ============================================================================
  {
    id: 'cyprus_attila_green_line_1974',
    name: 'Cipro: Linea Verde / Linea Attila (UNFICYP) & Partizione Settentrionale Turca (Ago–Dic 1974)',
    nation: 'Turchia / Amm. Autonoma Turco-Cipriota (TUR) vs. Repubblica di Cipro (CYP) & Caschi Blu UNFICYP',
    builder: 'Operazione Attila (20 Lug / 14–16 Ago 1974) · Cessate il Fuoco ONU & Zona Cuscinetto UNFICYP',
    description:
      'Al 31 dicembre 1974 l’isola di Cipro è divisa lungo la Linea Verde / Linea Attila presidiata dai caschi blu ONU (UNFICYP) da Morphou/Kato Pyrgos attraverso Nicosia fino a Famagosta-Dhekelia: il 36,2% settentrionale (Kyrenia, Nicosia Nord, ~85% Famagosta inclusa Varosha) è sotto controllo turco.',
    type: 'heavy',
    color: '#b91c1c',
    coordinates: [
      [32.73, 35.16], // Enclave Kokkina / Kato Pyrgos
      [32.92, 35.15], // Settore Morphou / Lefka
      [33.36, 35.18], // Nicosia (Linea Verde)
      [33.65, 35.09], // Piana della Mesaoria (Pyla / Dhekelia nord)
      [33.95, 35.11], // Varosha / Famagosta sud
    ],
    keyForts: [
      { name: 'Nicosia (Linea Verde UNFICYP · Città Divisa)', coords: [33.36, 35.18], desc: 'Settore centrale della Zona Cuscinetto ONU tra Nicosia Nord occupata e Nicosia Sud costituzionale.' },
      { name: 'Varosha / Famagosta (Quartiere Recintato Ago 1974)', coords: [33.95, 35.11], desc: 'Limite sud-orientale dell’avanzata turca nell’Operazione Attila II.' },
      { name: 'Kyrenia / Passo del Pentadaktylos (Sbarco 20 Lug)', coords: [33.32, 35.34], desc: 'Testa di sbarco iniziale dell’Operazione Attila sulla costa settentrionale.' },
    ],
    activeSteps: [51, 52, 53, 54, 55],
  },
  {
    id: 'sinai_i_unef_ii_disengagement_1974',
    name: 'Sinai I: Zona Cuscinetto UNEF II a Est di Suez (Post-Disimpegno 4 Mar 1974)',
    nation: 'Egitto (EGY · Entrambe le Sponde di Suez & Fascia Est 10–15 km) vs. Israele (IDF · ~85% Sinai & Mitla/Gidi)',
    builder: 'Accordo di Disimpegno Sinai I (18 Gen – 4 Mar 1974 · Caschi Blu ONU UNEF II)',
    description:
      'Completato il disimpegno Sinai I il 4 marzo 1974, Israele ha evacuato l’intera sponda occidentale di Suez arretrando a circa 20 km dal Canale; i caschi blu UNEF II presidiano la fascia cuscinetto tra la riva orientale egiziana e le linee IDF sui passi di Mitla e Gidi.',
    type: 'field',
    color: '#2563eb',
    coordinates: [
      [32.48, 31.02], // Settore settentrionale Qantara / Pelusio
      [32.55, 30.60], // Fascia UNEF II a est di Ismailia
      [32.72, 30.20], // Approccio passi Gidi & Mitla
      [32.80, 29.88], // Golfo di Suez (Sud Sinai I)
    ],
    keyForts: [
      { name: 'Zona Cuscinetto UNEF II (Est di Ismailia)', coords: [32.55, 30.60], desc: 'Fascia presidiata dalle Nazioni Unite tra la riva egiziana e i passi israeliani.' },
      { name: 'Passi di Mitla & Gidi (Linea IDF 1974)', coords: [32.88, 30.08], desc: 'Posizioni difensive israeliane nel Sinai mantenute dopo il disimpegno Sinai I.' },
    ],
    activeSteps: [51],
  },
  {
    id: 'golan_undof_disengagement_zone_1974',
    name: 'Golan: Zona Smilitarizzata UNDOF & Quneitra Restituita alla Siria (26 Giu 1974)',
    nation: 'Siria (SYR · Rif Dimashq & Quneitra) vs. Israele (IDF · Alture del Golan 1967) & ONU UNDOF',
    builder: 'Accordo di Disimpegno Siriano-Israeliano (31 Mag – 26 Giu 1974 · Ris. ONU 350)',
    description:
      'Con il ritiro IDF dal saliente del Bashan completato il 26 giugno 1974, i caschi blu ONU UNDOF presidiano la fascia smilitarizzata da Quneitra al Monte Hermon separando Siria e forze israeliane sul Golan del 1967.',
    type: 'field',
    color: '#0284c7',
    coordinates: [
      [35.84, 33.40], // Monte Hermon (Settore UNDOF Nord)
      [35.83, 33.12], // Quneitra (Restituita alla Siria in fascia UNDOF)
      [35.86, 32.85], // Al-Rafid (Settore UNDOF Sud)
    ],
    keyForts: [
      { name: 'Quneitra (Restituita alla Siria · UNDOF 26 Giu 1974)', coords: [35.83, 33.12], desc: 'Città restituita all’amministrazione civile siriana nella zona smilitarizzata ONU.' },
    ],
    activeSteps: [51, 52, 53, 54, 55],
  },
  {
    id: 'kurdish_iraqi_war_front_1974',
    name: 'Kurdistan Iracheno: Fronte della Seconda Guerra Curdo-Irachena (Mar–Dic 1974)',
    nation: 'Repubblica dell’Iraq (IRQ) vs. Peshmerga KDP (Mustafa Barzani · Supporto Iran)',
    builder: 'Offensiva Irachena 1974 lungo Assi Amadiya–Rawanduz–Qaladiza',
    description:
      'Dalla primavera al dicembre 1974 l’esercito iracheno avanza nei governatorati di Dohuk, Erbil e Sulaymaniyah riconquistando i principali centri vallivi e respingendo i Peshmerga del KDP verso le creste degli Zagros lungo la frontiera iraniana.',
    type: 'field',
    color: '#eab308',
    coordinates: [
      [43.48, 37.09], // Amadiya (Dohuk)
      [44.52, 36.61], // Rawanduz / Corridoio Hamilton (Erbil)
      [45.13, 36.18], // Qaladiza (Sulaymaniyah)
      [45.82, 35.62], // Penjwin / Confine Iraniano
    ],
    keyForts: [
      { name: 'Rawanduz / Asse Montano KDP (1974)', coords: [44.52, 36.61], desc: 'Settore montano riconquistato dall’offensiva meccanizzata irachena nell’estate 1974.' },
    ],
    activeSteps: [51],
  },
  {
    id: 'vietnam_phuoc_long_siege_1974',
    name: 'Vietnam del Sud: Offensiva NVA/VC su Phước Long & Assedio di Phước Bình (13–31 Dic 1974)',
    nation: 'NVA / Viet Cong (VIE · Lộc Ninh) vs. Vietnam del Sud ARVN (SVN)',
    builder: 'Campagna di Phước Long (Đồng Xoài 26 Dic · Assedio Phước Bình al 31 Dic 1974)',
    description:
      'Il 13 dicembre 1974 NVA e Viet Cong attaccano da Lộc Ninh nella provincia di Bình Phước conquistando Đồng Xoài (26 dic) e stringendo d’assedio Phước Bình (ancora contesa al 31 dic prima della caduta del 6 gennaio 1975).',
    type: 'field',
    color: '#ea580c',
    coordinates: [
      [107.18, 16.82], // Đông Hà (GRP)
      [107.80, 14.40], // Altopiani Centrali
      [106.59, 11.83], // Lộc Ninh (GRP)
      [106.98, 11.83], // Phước Bình (Assediata al 31 Dic 1974)
      [106.89, 11.53], // Đồng Xoài (Presa 26 Dic 1974)
    ],
    keyForts: [
      { name: 'Phước Bình / Phước Long (Assedio NVA Dic 1974)', coords: [106.98, 11.83], desc: 'Capoluogo provinciale circondato a fine dicembre 1974 (cadrà il 6 gen 1975).' },
    ],
    activeSteps: [51],
  },
  {
    id: 'etiopia_guerra_fronte_nord_1936',
    name: "Guerra d'Etiopia: Fronte Settentrionale del Tigrè (Adua · Axum · Tembien · Macallè, Ott 1935–Gen 1936)",
    nation: "Regno d'Italia (ITA) vs. Impero d'Etiopia (ETH)",
    builder: 'Linea di Contatto Mareb–Takkazé–Scelicòt (Mar. Pietro Badoglio vs Ras Kassa, Ras Seyoum & Ras Mulugeta)',
    description:
      "Dopo l'avanzata dall'Eritrea dell'ottobre–novembre 1935 con la presa di Adigrat, Adua, Axum e Macallè (8 novembre 1935), nel gennaio 1936 il fronte settentrionale si attesta tra lo Scirè (Passo Dembeguina), il Tembien (Passo Uarieu / Abbi Addi) e i bastioni dell'Endertà a sud di Macallè.",
    type: 'field',
    color: '#c2410c',
    coordinates: [
      [38.45, 14.32], // Valle Mareb / Dembeguina
      [38.66, 13.98], // A sud di Axum
      [39.02, 13.84], // Passo Uarieu / Tembien
      [39.28, 13.42], // Scelicòt / a sud di Macallè
      [39.95, 13.44], // Margine Dancalia / Afar
    ],
    keyForts: [
      { name: 'Macallè / Mekelle (Occupata l’8 Nov 1935)', coords: [39.47, 13.50], desc: 'Capoluogo del Tigrè orientale tenuto dalle divisioni italiane come cardine del fronte nord.' },
      { name: 'Passo Uarieu / Abbi Addi (Tembien, 20–24 Gen 1936)', coords: [39.00, 13.62], desc: 'Settore della Prima Battaglia del Tembien tra le armate di Ras Kassa/Ras Seyoum e i reparti italiani.' },
      { name: 'Adua & Axum (Occupate il 6–15 Ott 1935)', coords: [38.90, 14.16], desc: 'Prime piazze occupate oltre il Mareb nella prima fase dell’offensiva dall’Eritrea.' },
    ],
    activeSteps: [0],
  },
  {
    id: 'etiopia_guerra_fronte_sud_1936',
    name: "Guerra d'Etiopia: Fronte Meridionale dell'Ogaden & Ganale Doria (Ual-Ual · Gorrahei · Dolo, Gen 1936)",
    nation: "Regno d'Italia (ITA · Gen. Rodolfo Graziani) vs. Impero d'Etiopia (ETH · Ras Desta & Degiacc Nasibu)",
    builder: 'Linea Avanzata della Somalia Italiana lungo Fafan, Uebi Scebeli e Ganale Doria',
    description:
      "Sul fronte meridionale le colonne motorizzate del Gen. Rodolfo Graziani tengono da novembre 1935 il basso Ogaden da Ual-Ual e Gorrahei fino a Mustahil e Dolo, sfondando lungo il Ganale Doria verso Neghelli (20 gennaio 1936) mentre l'armata etiopica di Degiacc Nasibu presidia Gabredarre e Degahbur.",
    type: 'field',
    color: '#ea580c',
    coordinates: [
      [45.55, 7.22], // Ual-Ual / Uarder
      [44.24, 6.68], // Gorrahei (fronte vs Gabredarre)
      [43.95, 5.55], // Basso Uebi Scebeli / Callafo
      [42.30, 4.42], // Dolo / Giuba
      [41.20, 4.55], // Asse Ganale Doria verso Neghelli
    ],
    keyForts: [
      { name: 'Ual-Ual / Warder (Caposaldo Fronte Ogaden)', coords: [45.34, 6.97], desc: 'Perno orientale dello schieramento italiano nell’Ogaden dopo l’incidente del dicembre 1934.' },
      { name: 'Gorrahei (Occupata il 5 Nov 1935)', coords: [44.33, 6.60], desc: 'Caposaldo centrale sull’asse del Fafan di fronte alle difese etiopiche di Gabredarre.' },
      { name: 'Dolo – Ganale Doria (Offensiva su Neghelli, Gen 1936)', coords: [42.08, 4.18], desc: 'Base di partenza della colonna motorizzata di Graziani verso Neghelli (20 gennaio 1936).' },
    ],
    activeSteps: [0],
  },
  {
    id: 'pakistan_balochistan_insurgency_1973',
    name: 'Pakistan: Fronte dell’Insurrezione Armata del Belucistan (Quetta · Kalat · Marri–Mengal, 1973)',
    nation: 'Repubblica Islamica del Pakistan (PAK · Esercito Pakistano) vs. Ribelli Nazionalisti Beluci',
    builder: 'Scioglimento Governo NAP Belucistan (15 Feb 1973) & Operazioni nei Distretti Montani di Kalat e Sibi',
    description:
      'In seguito alla destituzione del governo provinciale NAP di Ataullah Mengal (feb 1973), le tribù beluci guidate dal BPLF di Khair Bakhsh Marri e dai capi Mengal avviano una vasta guerriglia sui monti intorno a Quetta, Sibi, Kalat e Khuzdar contro l’Esercito Pakistano (sostenuto da elicotteri iraniani).',
    type: 'field',
    color: '#b45309',
    coordinates: [
      [67.00, 30.18], // Quetta
      [67.85, 29.55], // Sibi / Settore Marri
      [66.59, 29.02], // Kalat
      [66.62, 27.80], // Khuzdar / Wadh (Settore Mengal)
    ],
    keyForts: [
      { name: 'Settore Montano Kohlu–Sibi (BPLF Marri)', coords: [68.25, 29.75], desc: 'Epicentro degli scontri tra guerriglia Marri ed esercito pakistano nel 1973.' },
      { name: 'Kalat & Khuzdar (Settore Mengal)', coords: [66.60, 28.40], desc: 'Zona di operazioni nell’altopiano del Belucistan centrale.' },
    ],
    activeSteps: [50],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1975 (STEP 52 — DIC 1975)
  // ============================================================================
  {
    id: 'angola_queve_north_civil_war_front_1975',
    name: 'Angola: Fronte del Fiume Queve (MPLA/Cuba vs UNITA/Operazione Savannah) & Nord Quifangondo',
    nation: 'Repubblica Popolare d’Angola MPLA + Cuba (AGO) vs. UNITA/Sudafrica (AGO_UNITA) & FNLA/Zaire (AGO_FNLA)',
    builder: 'Difesa MPLA/Cuba sul Fiume Queve (Ebo) & Linea Settentrionale Dande/Uíge (Nov–Dic 1975)',
    description:
      'Al 31 dicembre 1975 le truppe MPLA e cubane (Operazione Carlota) bloccano le colonne corazzate sudafricane/UNITA lungo la linea del fiume Queve a Ebo–Cela (a sud di Luanda) e tengono l’FNLA/Zaire a nord di Quifangondo tra Bengo, Zaire e Uíge.',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [13.45, -8.35], // Settore Nord Dande / Quifangondo (vs FNLA)
      [14.70, -8.65], // Uíge Sud / Camabatela
      [13.85, -10.85], // Foce e medio corso del Queve (Cuanza Sul)
      [14.70, -11.05], // Ebo / Cela (Sbarramento vs Operazione Savannah)
      [15.80, -11.40], // Altopiano verso Bié/Malanje
    ],
    keyForts: [
      { name: 'Quifangondo / Rio Bengo (10 Nov 1975)', coords: [13.38, -8.76], desc: 'Vittoria decisiva MPLA/Cuba alle porte di Luanda contro FNLA e Zaire.' },
      { name: 'Fiume Queve / Ebo (23 Nov 1975)', coords: [14.70, -11.05], desc: 'Linea d’arresto delle colonne corazzate sudafricane dell’Operazione Savannah.' },
    ],
    activeSteps: [52],
  },
  {
    id: 'sinai_two_unef_buffer_1975',
    name: 'Sinai II: Ritiro IDF a Est di Mitla/Gidi & Restituzione Pozzi Abu Rudeis all’Egitto (4 Set 1975)',
    nation: 'Egitto (EGY · Canale Riaperto & Ras Sudr/Abu Rudeis) vs. Israele (IDF · 2/3 Est Sinai) & UNEF II',
    builder: 'Accordo di Disimpegno Sinai II (4 Settembre 1975 · UNEF II sui Passi di Mitla & Gidi)',
    description:
      'Con il Sinai II (4 set 1975), Israele evacua i passi strategici di Mitla e Gidi (affidati alla zona cuscinetto ampliata UNEF II) e restituisce entro fine 1975 i giacimenti di Ras Sudr, Abu Zenima e Abu Rudeis sul Golfo di Suez all’amministrazione civile egiziana.',
    type: 'field',
    color: '#2563eb',
    coordinates: [
      [32.65, 31.12], // Baluza / Settore UNEF II Nord
      [33.12, 30.25], // Passo di Gidi (Zona UNEF II)
      [33.05, 29.92], // Passo di Mitla (Zona UNEF II)
      [33.25, 29.25], // Limite orientale corridoio Ras Sudr – Abu Rudeis
      [33.22, 28.88], // Abu Rudeis (Restituito a EGY)
    ],
    keyForts: [
      { name: 'Abu Rudeis & Ras Sudr (Restituiti a EGY)', coords: [33.20, 28.90], desc: 'Campi petroliferi sul Golfo di Suez tornati all’Egitto nell’autunno 1975.' },
      { name: 'Passi di Mitla & Gidi (UNEF II)', coords: [33.08, 30.08], desc: 'Passi strategici presidiati dai Caschi Blu ONU fra le linee egiziane e l’IDF.' },
    ],
    activeSteps: [52, 53, 54, 55],
  },
  {
    id: 'beirut_green_line_civil_war_1975',
    name: 'Libano: Linea Verde di Beirut — Partizione Urbana della Guerra Civile (Apr–Dic 1975)',
    nation: 'Fronte Libanese Cristiano (Beirut Est) vs. Movimento Nazionale Libanese & OLP (Beirut Ovest)',
    builder: 'Linea di Demarcazione Via Damasco / Piazza dei Martiri – Ain el-Rammaneh (13 Apr 1975+)',
    description:
      'Dall’aprile 1975 la Guerra Civile Libanese divide fisicamente la capitale Beirut lungo l’asse nord-sud della Linea Verde (Porto / Piazza dei Martiri – Chiah / Ain el-Rammaneh), separando i settori cristiano e musulmano-palestinese.',
    type: 'field',
    color: '#f59e0b',
    coordinates: [
      [35.51, 33.90], // Porto di Beirut / Zona degli Hotel
      [35.51, 33.89], // Piazza dei Martiri / Via Damasco
      [35.52, 33.87], // Museo / Tayouneh
      [35.53, 33.85], // Ain el-Rammaneh / Chiah
    ],
    keyForts: [
      { name: 'Beirut — Linea Verde (1975)', coords: [35.51, 33.89], desc: 'Fronte urbano tra Beirut Est (Fronte Libanese) e Beirut Ovest (LNM/OLP).' },
    ],
    activeSteps: [52, 53, 54, 55],
  },
  {
    id: 'east_timor_operasi_seroja_line_1975',
    name: 'Timor Est: Linea d’Avanzata Indonesiana «Operasi Seroja» vs Entroterra FRETILIN (Dic 1975)',
    nation: 'Indonesia (IDN · Díli, Baucau, Oecusse) vs. FRETILIN / FALINTIL (TLS · Entroterra Montuoso)',
    builder: 'Operazione Seroja (Sbarchi su Díli 7 Dic & Baucau 10 Dic 1975)',
    description:
      'Al 31 dicembre 1975 le forze indonesiane controllano la fascia costiera settentrionale (Díli, Baucau, Liquiçá, Atauro), la frontiera di Balibo e l’enclave di Oecusse, mentre il FRETILIN resiste nelle montagne interne prima dell’annessione formale del luglio 1976.',
    type: 'field',
    color: '#991b1b',
    coordinates: [
      [125.04, -8.98], // Balibo / Bobonaro
      [125.34, -8.62], // Liquiçá sud
      [125.58, -8.64], // Cresta sud di Díli
      [126.46, -8.54], // Settore Baucau
    ],
    keyForts: [
      { name: 'Díli (Occupata IDN · 7 Dic 1975)', coords: [125.57, -8.56], desc: 'Testa di ponte principale dell’invasione indonesiana Operasi Seroja.' },
    ],
    activeSteps: [52, 53, 54, 55],
  },
  {
    id: 'western_sahara_madrid_partition_1975',
    name: 'Sahara Occidentale: Linea di Spartizione Saguia el-Hamra (MAR) / Río de Oro (MRT) (Dic 1975)',
    nation: 'Marocco (MAR · El Aaiún) & Mauritania (MRT · Dakhla) vs. Guerriglia Fronte Polisario',
    builder: 'Accordi Tripartiti di Madrid (14 Novembre 1975 · Sgombero Spagna fino Feb 1976)',
    description:
      'Confine di spartizione amministrativa concordato a Madrid il 14 novembre 1975 vicino al 24° parallelo (a nord di Dakhla/Argoub), che assegna Saguia el-Hamra al Marocco e Tiris al-Gharbiyya (Río de Oro) alla Mauritania contro il Fronte Polisario.',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [-15.95, 24.00], // Costa atlantica a nord di Dakhla
      [-14.20, 24.00], // Interno Tiris / Awsard nord
      [-12.00, 24.50], // Confine verso Zouérat / Mauritania
    ],
    keyForts: [
      { name: 'El Aaiún (MAR · Dic 1975)', coords: [-13.20, 27.15], desc: 'Capoluogo della Saguia el-Hamra occupato dalle forze marocchine dopo la Marcia Verde.' },
      { name: 'Dakhla / Villa Cisneros (MRT · Dic 1975)', coords: [-15.93, 23.70], desc: 'Centro principale del Río de Oro occupato dalla Mauritania nel dicembre 1975.' },
    ],
    activeSteps: [52],
  },
  {
    id: 'vietnam_17th_parallel_admin_border_1975',
    name: 'Vietnam: Confine Amministrativo al 17° Parallelo tra RDV (Nord) e GRP (Sud · Pre-Lug 1976)',
    nation: 'Repubblica Democratica del Vietnam (VIE) & Governo Rivoluzionario Provvisorio (SVN)',
    builder: 'Amministrazione Comunista Distinta fino alla Riunificazione Formale del 2 Luglio 1976',
    description:
      'Nonostante la vittoria militare totale del 30 aprile 1975 a Saigon, al 31 dicembre 1975 il Vietnam del Nord (VIE) e il Governo Rivoluzionario Provvisorio del Vietnam del Sud (GRP / SVN) mantengono formalmente distinte le due amministrazioni al 17° parallelo fino al 2 luglio 1976.',
    type: 'field',
    color: '#16a34a',
    coordinates: [
      [106.56, 17.02], // Confine Laos / Lao Bảo nord
      [107.05, 17.00], // Fiume Bến Hải (17° Parallelo)
      [107.11, 17.01], // Cửa Tùng (Mar Cinese Meridionale)
    ],
    keyForts: [
      { name: '17° Parallelo — Bến Hải (Pre-Riunificazione Lug 1976)', coords: [107.05, 17.00], desc: 'Linea amministrativa ancora esistente al 31 dicembre 1975 tra Nord (VIE) e Sud (GRP).' },
    ],
    activeSteps: [52],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1976 (STEP 53 — DIC 1976)
  // ============================================================================
  {
    id: 'western_sahara_rabat_partition_1976',
    name: 'Sahara Occidentale: Spartizione di Rabat (14 Apr 1976 · MAR 2/3 Nord / MRT 1/3 Sud) & Enclave RASD',
    nation: 'Marocco (MAR) & Mauritania (MRT) vs. Repubblica Araba Sahrawi Democratica (RASD · Fronte Polisario)',
    builder: 'Convenzione di Rabat (14 Aprile 1976 · Linea da nord di Dakhla al 24°N verso Zouérat) & ZONA LIBERA POLISARIO',
    description:
      'Dopo il ritiro spagnolo (26 feb) e la proclamazione della RASD (27 feb 1976), la Convenzione di Rabat (14 apr 1976) assegna al Marocco i due terzi settentrionali inclusa Villa Cisneros/Dakhla e Argoub (HIST_XX_RIO_DE_ORO_NORTH), lasciando alla Mauritania Tiris al-Gharbiyya a sud mentre il Polisario controlla il settore interno orientale (Bir Lehlou / Tifariti).',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [-16.25, 22.85], // Costa atlantica a sud di Dakhla / Argoub (Confine Rabat 14 Apr 1976)
      [-14.30, 23.80], // Interno Tiris (Linea Marocco–Mauritania)
      [-11.80, 24.40], // Confine mauritano verso Fderîck / Zouérat
      [-10.40, 25.55], // Fascia orientale contesa dal Polisario
      [-9.30, 26.80],  // Settore Bir Lehlou / Tifariti (RASD)
    ],
    keyForts: [
      { name: 'Bir Lehlou (Proclamazione RASD · 27 Feb 1976)', coords: [-9.65, 26.10], desc: 'Località del Sahara Occidentale orientale dove il Polisario proclama la RASD il 27 febbraio 1976.' },
      { name: 'Dakhla / El Argoub (Convenzione Rabat · MAR 14 Apr 1976)', coords: [-15.93, 23.70], desc: 'Passata al Marocco nella rettifica di confine di Rabat dell’aprile 1976.' },
    ],
    activeSteps: [53, 54, 55],
  },
  {
    id: 'lebanon_syrian_adf_litani_red_line_1976',
    name: 'Libano: Linea Rossa del Fiume Litani & Dispiegamento Forza Araba di Dissuasione Siriana (FAD, Ott 1976)',
    nation: 'Forza Araba di Dissuasione a Guida Siriana (SYR · Beqa‘, Nord, Monte Libano) vs. Libano del Sud pre-Litani',
    builder: 'Vertici di Riad & Il Cairo (18–25 Ott 1976) · Intesa «Red Line» sul Fiume Litani',
    description:
      'Con il dispiegamento della Forza Araba di Dissuasione (FAD) nell’autunno 1976, la Siria presidia la Valle della Beqa‘, il Nord Libano e il Monte Libano intorno a Beirut divisa dalla Linea Verde, arrestandosi lungo la «Linea Rossa» sul fiume Litani rispetto alla fascia meridionale (`LBJA`/`LBNA`).',
    type: 'heavy',
    color: '#991b1b',
    coordinates: [
      [35.24, 33.33], // Foce del Litani / Qasmiyeh (Costa Sud Libano)
      [35.50, 33.31], // Ansa del Litani / Beaufort
      [35.65, 33.42], // Marjayoun / Hasbaya (Verso Monte Hermon)
      [35.85, 33.52], // Limite meridionale Beqa‘ Siriana / FAD
    ],
    keyForts: [
      { name: 'Fiume Litani (Linea Rossa · Ott 1976)', coords: [35.48, 33.32], desc: 'Limite meridionale concordato per il dispiegamento militare siriano della FAD in Libano.' },
      { name: 'Chtaura / Valle della Beqa‘ (Comando FAD Siriana)', coords: [35.85, 33.82], desc: 'Asse logistico principale delle truppe siriane in Libano dal giugno 1976.' },
    ],
    activeSteps: [53, 54, 55],
  },
  {
    id: 'angola_unita_bush_insurgency_1976',
    name: 'Angola: Ritiro Sudafricano al Cunene (27 Mar 1976) & Sacca Guerrigliera UNITA nel Sud-Est',
    nation: 'Repubblica Popolare d’Angola MPLA + Cuba (AGO · Tutte le 18 Province) vs. Guerriglia UNITA nel Cuando-Cubango',
    builder: 'Offensiva Finale FAPLA–Cuba (Feb–Mar 1976) & Ripiegamento UNITA nella Boscaglia Sud-Orientale',
    description:
      'Dopo la riconquista governativa di Huambo (8 feb 1976) e l’evacuazione delle forze sudafricane oltre il confine della Namibia (27 mar 1976), l’MPLA controlla tutte le 18 province ADM1 dell’Angola mentre l’UNITA conduce la guerriglia mobile dalle foreste di Cuando-Cubango e Moxico.',
    type: 'field',
    color: '#ea580c',
    coordinates: [
      [14.20, -17.35], // Frontiera del Cunene / Ruacaná (Ritiro SAF 27 Mar)
      [17.70, -14.66], // Menongue (Cuando-Cubango)
      [19.91, -11.79], // Luena / corridoio Benguela-Moxico
      [21.10, -15.50], // Savana sud-orientale / Boscaglia UNITA
    ],
    keyForts: [
      { name: 'Huambo (Riconquistata dall’MPLA · 8 Feb 1976)', coords: [15.74, -12.78], desc: 'Ex roccaforte UNITA passata al governo MPLA durante l’offensiva invernale.' },
      { name: 'Ruacaná / Fiume Cunene (Ritiro SAF · 27 Mar 1976)', coords: [14.22, -17.39], desc: 'Punto finale del ritiro sudafricano al termine dell’Operazione Savannah.' },
    ],
    activeSteps: [53, 54, 55],
  },
  // ============================================================================
  // LINEE DIFENSIVE & FRONTI ATTIVI NEL 1977 (STEP 54 — DIC 1977)
  // ============================================================================
  {
    id: 'ogaden_war_harar_diredawa_front_1977',
    name: 'Ogaden: Massima Avanzata Somala a Jijiga & Assedio di Harar e Dire Dawa (Dic 1977)',
    nation: 'Somalia (SOM · ETSO, ETSO_SOUTH_IT, ETOR_EAST_OGADEN) vs. Etiopia Derg (ETH · Harar ETHA & Dire Dawa ETDD)',
    builder: 'Offensiva Esercito Nazionale Somalo & WSLF (Lug–Nov 1977) · Difesa Etiopica ad Harar & Dire Dawa',
    description:
      'Al 31 dicembre 1977 le forze somale presidiano l’Ogaden fino al Passo di Marda e Jijiga (`ETSO`, `ETSO_SOUTH_IT`, `ETOR_EAST_OGADEN`), arrestate davanti alle piazzeforti assediate di Harar (`ETHA`) e Dire Dawa (`ETDD`) mentre prende avvio il ponte aereo sovietico-cubano (prima della controffensiva del feb–mar 1978).',
    type: 'heavy',
    color: '#0284c7',
    coordinates: [
      [41.80, 9.65], // Dire Dawa / Ferrovia Gibuti (Difesa ETH)
      [42.12, 9.35], // Alle porte di Harar (Linea Passo Marda / Babile)
      [42.45, 8.95], // Confine Harar–Ogaden orientale
      [41.40, 6.80], // Bacino dell'Uebi Scebeli / Bale-Sidamo meridionale
      [39.80, 4.90], // Settore Dolo / Fronte meridionale dell'Ogaden
    ],
    keyForts: [
      { name: 'Jijiga & Passo di Marda (Occupati SOM · Set 1977)', coords: [42.80, 9.35], desc: 'Cardine somalo dell’Ogaden catturato nel settembre 1977 prima della spinta su Harar.' },
      { name: 'Harar & Dire Dawa (Enclavi Assediate ETH · Dic 1977)', coords: [42.12, 9.31], desc: 'Ultime roccaforti orientali etiopiche che resistono all’assedio somalo al 31 dicembre 1977.' },
    ],
    activeSteps: [54],
  },
  {
    id: 'eritrea_eplf_asmara_massawa_siege_1977',
    name: 'Eritrea: Perimetro d’Assedio EPLF attorno ad Asmara, Massawa & Assab (Dic 1977)',
    nation: 'EPLF Eritrea (ERI_EPLF · ~92,8% Territorio) vs. Enclavi Assediate Etiopia Derg (ETH · Asmara & Assab)',
    builder: 'Offensiva Eritreana 1977 (Liberazione Cheren & Nacfa) · Ridotti Costieri e d’Altopiano ETH',
    description:
      'Dopo la caduta di Nacfa, Afabet, Cheren e Decamhare nel 1977, l’EPLF (`ERI_EPLF`, `EPLF_1977`) controlla circa il 93% dell’Eritrea cingendo d’assedio la capitale eritrea Asmara–Massawa (`HIST_XX_ERITREA_ASMARA_ENCLAVE`) e il porto di Assab sul Mar Rosso (`HIST_XX_ERITREA_ASSAB_ENCLAVE`).',
    type: 'heavy',
    color: '#d97706',
    coordinates: [
      [38.68, 15.22], // Arco ovest-sud di Asmara (verso Adi Quala / Mendefera)
      [38.98, 15.18], // Settore sud Decamhare (EPLF)
      [39.38, 15.48], // Cinture d'assedio attorno al porto di Massawa
      [39.15, 15.65], // Arco nord-est verso la costa / Asmara
    ],
    keyForts: [
      { name: 'Cheren (Liberata EPLF · 8 Lug 1977)', coords: [38.45, 15.78], desc: 'Principale nodo montano conquistato dall’EPLF prima della stretta su Asmara.' },
      { name: 'Asmara & Massawa (Enclave ETH Assediata · Dic 1977)', coords: [38.92, 15.33], desc: 'Caposaldo eritreo tenuto da Etiopia sotto assedio e rifornito dal ponte aereo.' },
      { name: 'Assab (Porto Strategico ETH · Dic 1977)', coords: [42.73, 13.01], desc: 'Principale scalo marittimo del Derg sul Mar Rosso meridionale.' },
    ],
    activeSteps: [54],
  },
  {
    id: 'cambodia_vietnam_parrots_beak_border_1977',
    name: 'Fronte Cambogia–Vietnam: Becco del Pappagallo (Svay Rieng) & Rottura del 31 Dicembre 1977',
    nation: 'Kampuchea Democratica (CAM · Sovranità Ancora Mantenuta) vs. Repubblica Socialista del Vietnam (VIE)',
    builder: 'Scontri di Frontiera del 1977 · Incursioni Limitate PAVN a Svay Rieng (KH20) Pre-Ritiro Gen 1978',
    description:
      'Al 31 dicembre 1977 le tensioni tra Kampuchea Democratica e Vietnam culminano nei combattimenti intorno al saliente del «Becco del Pappagallo» (`KH20` Svay Rieng vs `VN44`/`VN45`/`VN37`/`VN47`) e nella rottura diplomatica ufficiale di Phnom Penh (l’invasione su larga scala avverrà solo a fine 1978).',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [104.48, 10.42], // Confine Hà Tiên / Kiên Giang (VN47 - Kampot)
      [105.12, 10.90], // Settore An Giang / Châu Đốc (VN44 - Takéo/Kandal)
      [106.05, 11.08], // Saliente del Becco del Pappagallo (Svay Rieng KH20 / Long An)
      [106.15, 11.55], // Settore Tây Ninh / Konpong Cham (VN37)
    ],
    keyForts: [
      { name: 'Svay Rieng / Becco del Pappagallo (CAM · KH20)', coords: [105.80, 11.08], desc: 'Saliente di frontiera teatro dei principali scontri del nov–dic 1977 prima della rottura diplomatica.' },
    ],
    activeSteps: [54],
  },
  // ══ DIC 1978 (Step 55) ══
  {
    id: 'eritrea_nakfa_sahel_eplf_redoubt_1978',
    name: 'Fronte del Sahel Eritreo: Roccaforte EPLF di Nakfa (Post-Controffensiva Etiope 1978)',
    nation: 'EPLF (`ERI_EPLF` · Roccaforte Nakfa/Sahel) vs. Etiopia Derg (`ETH` · Asmara, Massaua & Keren Riconquistate)',
    builder: 'Trincee & Complesso Montuoso di Nakfa (`HIST_XX_ERITREA_NAKFA_SAHEL` · Dopo Keren 27 Nov 1978)',
    description:
      'Dopo la controffensiva etiopica del maggio–novembre 1978 che libera Asmara, Massaua e riconquista Keren (26–27 nov), l’EPLF compie una ritirata strategica arroccandosi lungo le creste fortificate del Sahel settentrionale attorno a Nakfa.',
    type: 'field',
    color: '#d97706',
    coordinates: [
      [37.90, 16.35], // Barka settentrionale / Confine Sudan
      [38.35, 16.55], // Passo / Altopiano di Afabet-Nakfa
      [38.70, 16.75], // Settore di Nakfa
      [39.05, 16.95], // Verso Karora / Mar Rosso
    ],
    keyForts: [
      { name: 'Nakfa (Roccaforte EPLF · Sahel Dic 1978)', coords: [38.48, 16.66], desc: 'Quartier generale sotterraneo e sistema trincerato dell’EPLF nel Sahel settentrionale.' },
    ],
    activeSteps: [55],
  },
  {
    id: 'cambodia_vietnam_mekong_offensive_dec1978',
    name: 'Fronte d’Invasione Vietnamita della Cambogia (25–31 Dicembre 1978 · Asse Kratié–Mekong)',
    nation: 'Repubblica Socialista del Vietnam (`VIE`) & FUNSK vs. Kampuchea Democratica (`CAM` · Pre-Caduta Phnom Penh 7 Gen 1979)',
    builder: 'Offensiva PAVN & FUNSK (25–31 Dic 1978) — Kratié Presa 30 Dic, Phnom Penh Ancora `CAM`',
    description:
      'Tra il 25 e il 31 dicembre 1978 le colonne meccanizzate vietnamite sfondano nel nord-est e nel Becco di Pappagallo occupando Ratanakiri (`KH16`), Mondulkiri (`KH11`), Stung Treng (`KH19`), Kratié (`KH10`, 30 dic), Svay Rieng (`KH20`) e Tboung Khmum (`KH25`) lungo il Mekong, a una settimana dalla caduta di Phnom Penh (7 gen 1979).',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [105.97, 13.52], // Stung Treng / Mekong (KH19)
      [106.02, 12.49], // Kratié (KH10 - espugnata 30 dic 1978)
      [105.66, 11.91], // Tboung Khmum / Chup verso Kampong Cham (KH25)
      [105.80, 11.08], // Svay Rieng / Becco di Pappagallo (KH20)
    ],
    keyForts: [
      { name: 'Kratié (Caduta al PAVN il 30 Dic 1978 · KH10)', coords: [106.02, 12.49], desc: 'Capoluogo sul Mekong espugnato dalle divisioni vietnamite alla vigilia della spinta finale su Kampong Cham.' },
    ],
    activeSteps: [55],
  },
  {
    id: 'lebanon_litani_unifil_sla_security_belt_1978',
    name: 'Libano Meridionale: Fascia di Sicurezza SLA (Saad Haddad) & Linea UNIFIL (Post-Op. Litani 1978)',
    nation: 'Fascia di Confine SLA Filo-Israeliana / Caschi Blu ONU UNIFIL (Ris. 425) a Sud del Litani (`LBJA`/`LBNA` -> `LEB`)',
    builder: 'Operazione Litani (14 Mar – 13 Giu 1978) · UNIFIL (19 Mar) & Enclave SLA di Marjeyoun/Bint Jbeil',
    description:
      'Al termine dell’Operazione Litani (13 giugno 1978), Israele cede la fascia confinaria meridionale larga 5–10 km alla milizia SLA di Saad Haddad, separata dalle basi OLP (Tiro) e dalla FAD siriana a nord del Litani mediante la zona d’interposizione ONU UNIFIL.',
    type: 'field',
    color: '#38bdf8',
    coordinates: [
      [35.13, 33.10], // Ras al-Naqoura (Costa Sud Libano)
      [35.43, 33.12], // Bint Jbeil
      [35.59, 33.36], // Marjeyoun / Castello di Beaufort (Litani)
      [35.69, 33.39], // Settore Hasbaya / Monte Hermon
    ],
    keyForts: [
      { name: 'Marjeyoun / Fascia SLA & HQ UNIFIL Naqoura (1978)', coords: [35.59, 33.36], desc: 'Asse tra la zona di interposizione UNIFIL e il settore meridionale controllato dalla milizia SLA di Saad Haddad.' },
    ],
    activeSteps: [55, 56, 57, 58],
  },
  // ══ DIC 1979 (Step 56) ══
  {
    id: 'sinai_interim_line_el_arish_ras_muhammad_1979',
    name: 'Linea di Ritiro Fase I del Sinai: El Arish – Ras Muhammad (Trattato di Pace 1979)',
    nation: 'Egitto (`EGY` · 2/3 Ovest & Centro Evacuati Mag–Nov 1979) vs. Israele (`ISR` · 1/3 Est Oltre la Linea)',
    builder: 'Trattato di Pace Egiziano-Israeliano (26 Mar 1979) — Evacuazioni di El Arish (25 Mag) & Monte Sinai (19 Nov)',
    description:
      'In attuazione delle fasi iniziali del Trattato di Pace del 26 marzo 1979, l’IDF arretra dal Sinai occidentale e centrale fino alla linea obliqua El Arish – Ras Muhammad lasciando all’Egitto `EGSIN` e `EGJS` mentre mantiene il settore orientale `EGSIN_EAST` / `EGJS_EAST` (Yamit, Dahab, Sharm el-Sheikh) fino all’aprile 1982.',
    type: 'field',
    color: '#22c55e',
    coordinates: [
      [33.85, 31.14], // El Arish (Costa Mediterranea)
      [33.99, 29.85], // Altopiano centrale del Sinai
      [34.13, 28.75], // Settore orientale Santa Caterina–Dahab
      [34.25, 27.74], // Ras Muhammad (Estremo Sud Sinai)
    ],
    keyForts: [
      { name: 'El Arish (Restituita a `EGY` · 25 Mag 1979)', coords: [33.80, 31.13], desc: 'Capoluogo nord-sinaitico consegnato all’amministrazione egiziana nella prima tappa di ritiro IDF.' },
      { name: 'Santa Caterina / Monte Sinai (`EGY` · 19 Nov 1979)', coords: [33.97, 28.56], desc: 'Evacuata con sei mesi di anticipo da Israele per la storica visita di Anwar Sadat.' },
      { name: 'Yamit / Settore Orientale `EGSIN_EAST` (`ISR`)', coords: [34.16, 31.26], desc: 'Insediamento israeliano nel terzo orientale del Sinai presidiato dall’IDF fino all’apr 1982.' },
    ],
    activeSteps: [56, 57, 58],
  },
  {
    id: 'cambodia_thai_border_khmer_rouge_pockets_1979',
    name: 'Frontiera Cambogiano-Thailandese: Sacche Khmer Rossi a Pailin (`KH24`) & Oddar Meanchey (`KH22`)',
    nation: 'Repubblica Popolare di Kampuchea (`CAM` + `VIE`) vs. Sacche Kampuchea Democratica (`CAM_DK` · Seggio ONU)',
    builder: 'Offensiva RPK/PAVN della Stagione Secca (1979) & Basi di Confine Khmer Rossi nei Monti Cardamomi / Dangrek',
    description:
      'Dopo la presa di Phnom Penh (7 gennaio 1979), l’esercito vietnamita consolida la Repubblica Popolare di Kampuchea (`CAM`), mentre i resti dei Khmer Rossi (`CAM_DK`, bandiera `CAM_1975`) resistono nelle enclavi montuose lungo il confine thailandese di Pailin (`KH24`) e Oddar Meanchey (`KH22`).',
    type: 'field',
    color: '#ef4444',
    coordinates: [
      [102.60, 12.85], // Pailin / Monti Cardamomi (KH24)
      [102.50, 13.70], // Phnom Malai / Poipet sud
      [103.52, 14.17], // Settore Monti Dangrek / Oddar Meanchey (KH22)
    ],
    keyForts: [
      { name: 'Pailin (`KH24` — Roccaforte `CAM_DK`)', coords: [102.61, 12.85], desc: 'Caposaldo dei Khmer Rossi nei Cardamomi al confine con la Thailandia.' },
    ],
    activeSteps: [56, 57, 58, 59, 60, 61],
  },
  {
    id: 'afghanistan_soviet_intervention_corridors_dec1979',
    name: 'Assi di Intervento Sovietico in Afghanistan: Corridoio Termez–Salang–Kabul & Bagram',
    nation: 'Unione Sovietica (`SOV` · 40ª Armata & VDV) a sostegno della R.D. dell’Afghanistan (`AFG` · Babrak Karmal)',
    builder: 'Ponte Aereo su Bagram/Kabul (24–27 Dic 1979) · Passaggio Amu Darya (Termez) & Operazione Storm-333',
    description:
      'Tra il 24 e il 27 dicembre 1979 la 103ª Divisione Aviotrasportata sbarca a Kabul e Bagram mentre la 108ª Divisione Motorizzata e la 5ª della Guardia attraversano l’Amu Darya da Termez e Kushka lungo il Tunnel del Salang e la direttrice di Herat.',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [67.42, 37.22], // Ponte Termez / Amu Darya
      [69.04, 35.31], // Tunnel del Salang (Hindu Kush)
      [69.26, 34.95], // Base Aerea di Bagram
      [69.12, 34.45], // Palazzo Tajbeg / Kabul (Op. Storm-333)
    ],
    keyForts: [
      { name: 'Palazzo Tajbeg / Kabul (Op. Storm-333 · 27 Dic 1979)', coords: [69.12, 34.45], desc: 'Residenza assaltata dagli Spetsnaz KGB il 27 dic 1979 con l’uccisione di Hafizullah Amin.' },
    ],
    activeSteps: [56, 57, 58, 59, 60, 61, 62, 63, 64],
  },
  {
    id: 'sino_vietnamese_northern_border_line_1979',
    name: 'Frontiera Settentrionale Sino-Vietnamita: Lào Cai – Cao Bằng – Lạng Sơn (Post-Guerra Feb–Mar 1979)',
    nation: 'Repubblica Socialista del Vietnam (`VIE`) — Massima Allerta Difensiva Confine Settentrionale vs. `CCP_CHI`',
    builder: 'Linea Fortificata Montuosa del Tonchino Settentrionale (`VN01`–`VN04`, `VN09`, `VN13`) Post-Ritiro EPL 16 Mar 1979',
    description:
      'Teatro dei duri scontri della Guerra Sino-Vietnamita (17 febbraio – 16 marzo 1979) a Lạng Sơn (`VN09`), Cao Bằng (`VN04`), Hà Giang (`VN03`) e Lào Cai (`VN02`): dopo il ritiro cinese di marzo, il confine internazionale resta integralmente immutato sotto sorveglianza militare permanente di Hanoi.',
    type: 'heavy',
    color: '#b91c1c',
    coordinates: [
      [103.97, 22.48], // Lào Cai (VN02)
      [104.98, 22.82], // Hà Giang (VN03)
      [106.26, 22.66], // Cao Bằng (VN04)
      [106.76, 21.85], // Lạng Sơn (VN09)
      [107.97, 21.52], // Móng Cái / Quảng Ninh (VN13)
    ],
    keyForts: [
      { name: 'Lạng Sơn (`VN09` — Porta Sud Sino-Vietnamita)', coords: [106.76, 21.85], desc: 'Fulcro delle battaglie del marzo 1979 al termine delle quali l’EPL si ritira oltre il Passo dell’Amicizia.' },
    ],
    activeSteps: [56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68],
  },
  // ══ DIC 1980 (Step 57) ══
  {
    id: 'iran_iraq_frontline_khuzestan_zagros_1980',
    name: 'Fronte della Guerra Iran–Iraq: Khorramshahr (`IRQ`) – Assedio di Abadan (`IRN`) – Qasr-e Shirin',
    nation: 'Repubblica dell’Iraq (`IRQ` · Settori Occupati Occidentali) vs. Repubblica Islamica dell’Iran (`IRN` · Abadan, Ahvaz, Zagros)',
    builder: 'Massima Avanzata Irachena dell’Invasione del 22 Settembre 1980 (`IRN_KHZ_WEST`, `IRN_ILM_WEST`, `IRN_KMS_WEST`)',
    description:
      'Al 31 dicembre 1980 il fronte della Guerra Iran–Iraq corre da Qasr-e Shirin (`IRN_KMS_WEST`) attraverso Mehran e Dehloran (`IRN_ILM_WEST`) fino al Khuzestan occidentale (`IRN_KHZ_WEST`, Bostan, Hoveyzeh e Khorramshahr caduta il 10 nov), mentre l’Isola di Abadan (`IRN_KHZ`) resiste sotto assedio iracheno dal 6 nov.',
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [45.58, 34.51], // Qasr-e Shirin (IRN_KMS_WEST)
      [46.16, 33.12], // Mehran (IRN_ILM_WEST)
      [47.26, 32.69], // Dehloran (IRN_ILM_WEST)
      [48.03, 31.72], // Bostan / Settore Susangerd (IRN_KHZ_WEST)
      [48.18, 30.44], // Khorramshahr (IRN_KHZ_WEST) & Fronte Abadan (IRN_KHZ)
    ],
    keyForts: [
      { name: 'Khorramshahr (`IRN_KHZ_WEST` · Caduta a `IRQ` 10 Nov 1980)', coords: [48.18, 30.44], desc: 'Porto sul Karun e Shatt al-Arab espugnato dalle forze irachene dopo aspra battaglia urbana.' },
      { name: 'Isola di Abadan (`IRN_KHZ` · Assediata fino a Set 1981, Poi Liberata da `IRN`)', coords: [48.30, 30.34], desc: 'Raffineria e isola sul Karun sottoposte ad assedio dal nov 1980 e liberate il 27–29 set 1981 (Op. Samen-ol-A’emeh); Khorramshahr resta sotto occupazione irachena fino al mag 1982.' },
    ],
    activeSteps: [57, 58],
  },
  {
    id: 'western_sahara_moroccan_berm_phase1_1980',
    name: 'Sahara Occidentale — Primo Muro di Sabbia Marocchino («Berm» Fase I · Triangolo Utile)',
    nation: 'Regno del Marocco (`MAR` · Forze Armate Reali FAR) vs. Fronte Polisario / RASD (`RASD`)',
    builder: 'Avvio Costruzione Berm / Vallo Difensivo di Sabbia e Mine (Agosto 1980 — Protezione Bou Craa / Smara / El Aaiún)',
    description:
      'Dall’agosto 1980 il Marocco inizia la costruzione del primo sistema fortificato difensivo («Berm» Fase I) tra i monti Ouarkziz, Smara, le miniere di fosfati di Bou Craa ed El Aaiún (`ES_SAHARA_NORTE` / `ES_RIO_DE_ORO_NORTH`) per contenere le incursioni mobili del Fronte Polisario.',
    type: 'field',
    color: '#b45309',
    coordinates: [
      [-10.20, 28.40], // Valle del Draa / Ouarkziz
      [-11.67, 26.74], // Settore Smara
      [-12.85, 26.32], // Miniere di Bou Craa
      [-13.20, 27.15], // Verso El Aaiún / Costa Atlantica
    ],
    keyForts: [
      { name: 'Bou Craa & Smara (Cintura Berm Fase I · Ago 1980)', coords: [-11.67, 26.74], desc: 'Primo tratto del vallo sabbioso e campominato costruito dalle FAR marocchine attorno al «Triangolo Utile».' },
    ],
    activeSteps: [57, 58, 59],
  },
  {
    id: 'chad_aouzou_strip_libyan_line_1973_1980',
    name: 'Striscia di Aouzou (`TD_AOUZOU`) — Linea Occupazione Libica Mussolini–Laval (1973–1980)',
    nation: 'Gran Jamahiriya / Repubblica Araba Libica (`LBY`) vs. Fazioni Ciadiane (`TCD` / `TCD_FAN`)',
    builder: 'Occupazione Militare Libica dell’Oasi di Aozou (1973) & Basi Logistiche verso il BET',
    description:
      'Confine settentrionale conteso corrispondente alla linea Mussolini–Laval (1935) fra Tummo e 24°E / 18°45′N, presidiato stabilmente dalla Libia (`LBY`) dal 1973 come piattaforma avanzata verso Bardaï e Faya-Largeau.',
    type: 'field',
    color: '#16a34a',
    coordinates: [
      [14.98, 22.35], // Ingresso occidentale da Tummo sul Tibesti
      [17.42, 21.40], // A sud di Aozou (21.82N) / nord di Bardaï (21.35N)
      [20.75, 20.06], // Nord di Ounianga Kebir (Ennedi)
      [23.95, 18.77], // Vertice sudorientale al confine del Sudan
    ],
    keyForts: [
      { name: 'Oasi di Aozou (`TD_AOUZOU` · Presidio `LBY`)', coords: [17.42, 21.82], desc: 'Caposaldo centrale dell’occupazione libica e pista aerea avanzata dal 1973.' },
    ],
    activeSteps: [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63],
  },
  // ══ DIC 1982 (Step 59) ══
  {
    id: 'lebanon_idf_shouf_qaraoun_line_1982',
    name: 'Libano — Linea IDF nello Shouf, Autostrada di Damasco (Bhamdoun) & Lago Qaraoun (Pace in Galilea)',
    nation: 'Israele (`ISR` · IDF & SLA a Sud/Shouf) vs. Siria (`SYR` · Beqaa Centro-Nord) & Libano (`LEB` / MNF Beirut)',
    builder: 'Fronte Settentrionale dell’Invasione Israeliana del 6 Giugno 1982 (Al 31 Dic 1982, Pre-Ritiro Awali Set 1983)',
    description:
      'Al 31 dicembre 1982 le forze armate di Israele (`ISR`) presidiano tutto il Libano meridionale (`LBJA`, `LBNA`), i Monti dello Shouf (`LBJL`), l’autostrada Beirut–Damasco fino a Bhamdoun e la Beqaa meridionale fino al lago Qaraoun, fronteggiando la Siria (`SYR`) nella Beqaa centro-settentrionale e con la MNF schierata a Beirut riunificata.',
    type: 'heavy',
    color: '#3b82f6',
    coordinates: [
      [35.48, 33.74], // Costa Khalde / Sud di Beirut
      [35.65, 33.79], // Settore Aley / Bhamdoun (Autostrada Damasco)
      [35.70, 33.57], // Lago Qaraoun (Beqaa Meridionale)
      [35.85, 33.44], // Verso Rashaya / Monte Hermon
    ],
    keyForts: [
      { name: 'Bhamdoun & Shouf (`LBJL` · Linea Avanzata IDF · Dic 1982)', coords: [35.65, 33.79], desc: 'Settore avanzato israeliano lungo i Monti dello Shouf e l’autostrada Beirut–Damasco prima del ripiegamento sull’Awali del settembre 1983.' },
      { name: 'Lago Qaraoun (`LBBI` Sud · Fronte IDF vs. Siria)', coords: [35.70, 33.57], desc: 'Limite settentrionale della fascia israeliana nella valle meridionale della Beqaa.' },
    ],
    activeSteps: [59],
  },
  {
    id: 'iran_iraq_basra_shalamcheh_front_1982',
    name: 'Fronte Iran–Iraq Oltre Confine: Shalamcheh – Lago dei Pesci – Est di Bassora (`IQBA` · Op. Ramadan)',
    nation: 'Repubblica Islamica dell’Iran (`IRN` · Dopo Khorramshahr 24 Mag) vs. Repubblica dell’Iraq (`IRQ` · Difesa Bassora)',
    builder: 'Linea Trincerata Irachena a Est di Bassora dopo la Contro-Invasione Iraniana del 13 Luglio 1982',
    description:
      'Dopo la liberazione di Khorramshahr (24 mag 1982) e il ritiro iracheno dal Khuzestan, il 13 luglio 1982 l’Iran lancia l’Operazione Ramadan penetrando in territorio iracheno (`IQBA`) lungo lo Shatt al-Arab a est di Bassora (settore di Shalamcheh / Lago dei Pesci), stabilizzando un fronte trincerato fisso.',
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [48.03, 30.82], // Settore Nord-Est Bassora / Isola Majnoon
      [48.02, 30.52], // Lago dei Pesci / Settore Shalamcheh (Est di Bassora)
      [48.18, 30.44], // Khorramshahr (Riconquistata da IRN 24 Mag 1982)
    ],
    keyForts: [
      { name: 'Shalamcheh / Lago dei Pesci (`IQBA` · Offensiva `IRN` Lug 1982)', coords: [48.02, 30.52], desc: 'Direttrice della contro-invasione iraniana Operazione Ramadan fermata dalle fortificazioni allagate davanti a Bassora.' },
      { name: 'Khorramshahr (`IRN_KHZ_WEST` · Liberata da `IRN` 24 Mag 1982)', coords: [48.18, 30.44], desc: 'Porto iraniano riconquistato con l’Operazione Beit ol-Moqaddas ponendo fine all’occupazione irachena del Khuzestan.' },
    ],
    activeSteps: [59, 60, 61, 62, 63, 64],
  },
  {
    id: 'chad_operation_tacaud_red_line_1978_1979',
    name: 'Ciad — Linea Rossa del 15° Parallelo (Salal – Ati – Abéché · Opération Tacaud)',
    nation: 'Forze Francesi Opération Tacaud (`FRA`) & `TCD` vs. FROLINAT / FAP (`TCD_FROLINAT`)',
    builder: 'Schieramento di Contenimento Franco-Ciadiano tra il Lago Ciad, Ati e l’Ouaddaï (Apr 1978 – Mag 1980)',
    description:
      'Linea difensiva lungo il 15° parallelo dove i reparti paracadutisti e l’aviazione Jaguar di Opération Tacaud arrestano l’avanzata FROLINAT/FAP proveniente da Faya-Largeau nelle battaglie di Salal (`TD_BG`) e Ati (`TD_BA`) del maggio 1978.',
    type: 'field',
    color: '#2563eb',
    coordinates: [
      [15.31, 14.12], // Mao (Kanem)
      [17.20, 14.62], // Salal (Bahr el Gazel)
      [18.34, 13.21], // Ati (Batha)
      [20.83, 13.83], // Abéché (Ouaddaï)
      [20.92, 14.53], // Biltine (Wadi Fira)
    ],
    keyForts: [
      { name: 'Ati (`TD_BA` — Battaglia 19–21 Mag 1978)', coords: [18.34, 13.21], desc: 'Perno centrale dove Opération Tacaud e FAT spezzarono l’offensiva FROLINAT su N’Djamena.' },
    ],
    activeSteps: [55, 56],
  },
  // ══ DIC 1983 (Step 60) ══
  {
    id: 'lebanon_idf_awali_river_line_1983',
    name: 'Libano — Nuova Linea Difensiva IDF sul Fiume Awali (Ritiro dallo Shouf · 4 Set 1983)',
    nation: 'Israele (`ISR` · IDF & SLA a Sud dell’Awali) vs. Milizie PSP/Siria nello Shouf & Libano/MNF a Beirut (`LEB`)',
    builder: 'Linea Fortificata sul Fiume Awali a Nord di Sidone dopo l’Evacuazione Unilaterale dallo Shouf (3–4 Set 1983)',
    description:
      'Tra il 3 e il 4 settembre 1983 l’IDF evacua i Monti dello Shouf (innescando la Guerra della Montagna) e si attesta sulla nuova linea fortificata del fiume Awali a nord di Sidone, continuando ad occupare Libano Sud (`LBJA`), Nabatieh (`LBNA`) e Beqaa meridionale.',
    type: 'heavy',
    color: '#3b82f6',
    coordinates: [
      [35.39, 33.59], // Foce del Fiume Awali (Nord di Sidone)
      [35.58, 33.57], // Jezzine / Valle dell’Awali
      [35.70, 33.57], // Lago Qaraoun (Beqaa Meridionale)
      [35.85, 33.44], // Verso Monte Hermon
    ],
    keyForts: [
      { name: 'Fiume Awali — Nord di Sidone (`LBJA` · Linea IDF 4 Set 1983)', coords: [35.39, 33.59], desc: 'Limite settentrionale della fascia occupata israeliana dopo il ritiro dallo Shouf.' },
    ],
    activeSteps: [60, 61],
  },
  {
    id: 'chad_operation_manta_15th_parallel_1983',
    name: 'Ciad — Linea Rossa Francese al 15° Parallelo («Operazione Manta» · Ago 1983)',
    nation: 'Repubblica del Ciad (`TCD` · Hissène Habré) & Francia (`FRA`) vs. GUNT (`TCD_FROLINAT`) & Libia (`LBY`) a Faya-Largeau / BET',
    builder: 'Schieramento Militare Francese lungo la Linea Mao–Moussoro–Biltine–Abéché (Agosto 1983)',
    description:
      'Dopo la conquista libico-GUNT di Faya-Largeau (`TD_BO`), nell’agosto 1983 l’Operazione Manta fissa la linea rossa lungo il 15° parallelo nord dividendo de facto il Ciad fra BET occupato a nord e Repubblica del Ciad a sud.',
    type: 'heavy',
    color: '#2563eb',
    coordinates: [
      [15.31, 14.12], // Mao (Kanem)
      [16.49, 13.64], // Moussoro (Bahr el Gazel)
      [18.34, 14.50], // Asse 15° Parallelo (Nord Batha)
      [20.78, 15.80], // Oum Chalouba / Arada (Nord Wadi Fira)
      [22.40, 14.90], // Frontiera Darfur (Est Biltine)
    ],
    keyForts: [
      { name: 'Moussoro & Salal (`TD_BG` · Sbarramento Op. Manta)', coords: [16.49, 13.64], desc: 'Perno occidentale della linea rossa francese lungo il 15° parallelo.' },
      { name: 'Oum Chalouba / Biltine (`TD_WF` · Sbarramento Orientale)', coords: [20.78, 15.80], desc: 'Settore orientale della fascia di contenimento contro l’Ennedi occupato.' },
    ],
    activeSteps: [60],
  },
  {
    id: 'western_sahara_moroccan_berm_smara_1983',
    name: 'Sahara Occidentale — Muro Marocchino («Berm») Esteso a Smara & Amgala (1983)',
    nation: 'Regno del Marocco (`MAR` · FAR) vs. Fronte Polisario / RASD (`RASD`)',
    builder: 'Prolungamento del Vallo Difensivo di Sabbia e Campi Minati verso Smara e Amgala (1983)',
    description:
      'Nel 1983 il Marocco completa il nuovo tracciato del Berm inglobando stabilmente Smara e Amgala (`ES_SAHARA_NORTE` / `ES_RIO_DE_ORO_NORTH`) per proteggere la fascia fosfatiera occidentale dalle incursioni del Polisario provenienti da Bir Lehlou (`RASD`).',
    type: 'field',
    color: '#b45309',
    coordinates: [
      [-10.20, 28.40], // Ouarkziz
      [-11.20, 26.95], // Est di Smara
      [-11.51, 26.44], // Amgala
      [-12.85, 26.15], // Verso Bou Craa / Boujdour
    ],
    keyForts: [
      { name: 'Smara & Amgala (`ES_SAHARA_NORTE` · Berm 1983)', coords: [-11.51, 26.44], desc: 'Settore inglobato nel secondo ampliamento del Muro Marocchino.' },
    ],
    activeSteps: [60],
  },
  {
    id: 'iran_iraq_kurdistan_salients_1983',
    name: 'Fronte Iran–Iraq nel Kurdistan Iracheno: Haj Omran (`IQAR`) & Valle di Panjwin (`IQSU` · 1983)',
    nation: 'Repubblica Islamica dell’Iran (`IRN` · Fajr-2 / Fajr-4) vs. Repubblica dell’Iraq (`IRQ` · Difesa Zagros)',
    builder: 'Salienti Montani Conquistati dall’Iran nel Luglio e Ottobre–Novembre 1983 & Settore Chimico di Panjwin',
    description:
      'Mentre Bassora resta bloccata nella guerra di trincea (pre-Majnoon 1984), nel 1983 il fronte si attiva sullo Zagros settentrionale con la cattura iraniana di Haj Omran (`IQAR`, lug) e della valle di Panjwin (`IQSU`, ott–nov).',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [45.05, 36.67], // Passo di Haj Omran (Erbil Est)
      [45.95, 35.62], // Valle di Panjwin (Sulaymaniyah Est)
    ],
    keyForts: [
      { name: 'Haj Omran (`IQAR` · Fajr-2 Lug 1983)', coords: [45.05, 36.67], desc: 'Saliente montano orientale dell’Erbil catturato dalle forze iraniane.' },
      { name: 'Valle di Panjwin (`IQSU` · Fajr-4 Ott–Nov 1983)', coords: [45.95, 35.62], desc: 'Settore montano dello Sulaymaniyah dove l’Iraq impiegò per la prima volta armi chimiche su vasta scala.' },
    ],
    activeSteps: [60, 61, 62, 63, 64],
  },
  // ══ DIC 1984 (Step 61) ══
  {
    id: 'beirut_green_line_restored_feb1984',
    name: 'Beirut — Ripristino della Linea Verde (6 Feb 1984 · Beirut Ovest Amal/PSP vs Est Forze Libanesi)',
    nation: 'Amal / PSP (Beirut Ovest) vs. Forze Libanesi / Esercito Libanese (`LEB` · Beirut Est · MNF Evacuata)',
    builder: 'Frattura Urbana Riattivata il 6 Febbraio 1984 con il Ritiro della Forza Multinazionale MNF (Feb–Mar)',
    description:
      'Dopo l’assunzione del controllo di Beirut Ovest da parte di Amal e PSP (6 feb 1984) e il completo ritiro della MNF, la Linea Verde torna a dividere nettamente Beirut Est da Beirut Ovest mentre il 5 marzo viene abrogato l’Accordo del 17 Maggio.',
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [35.505, 33.902], // Porto di Beirut
      [35.507, 33.888], // Piazza dei Martiri / Sodeco
      [35.512, 33.868], // Galleria Semaan / Sobborghi Sud
    ],
    keyForts: [
      { name: 'Linea Verde Beirut (`LBBA` · Ristabilita 6 Feb 1984)', coords: [35.507, 33.888], desc: 'Linea di demarcazione fra Beirut Ovest (Amal/PSP) e Beirut Est (Forze Libanesi) dopo il ritiro MNF.' },
    ],
    activeSteps: [61, 62, 63, 64, 65, 66],
  },
  {
    id: 'iran_iraq_majnoon_kheibar_front_1984',
    name: 'Fronte Iran–Iraq: Isole Majnoon & Paludi di Hawizeh (`IQBA` · Operazione Kheibar Feb–Mar 1984)',
    nation: 'Repubblica Islamica dell’Iran (`IRN` · Controllo Isole Majnoon) vs. Repubblica dell’Iraq (`IRQ` · Contrattacchi Chimici)',
    builder: 'Testa di Ponte Iraniana dell’Operazione Kheibar (24 Feb – 19 Mar 1984) nelle Paludi di Hawizeh (`IQBA`)',
    description:
      'Nell’Operazione Kheibar (feb–mar 1984), l’Iran attraversa le paludi di Hawizeh conquistando le ricche Isole petrolifere di Majnoon dentro il governatorato di Bassora (`IQBA`) e resistendo a massicci contrattacchi chimici iracheni per tutto il 1984.',
    type: 'heavy',
    color: '#dc2626',
    coordinates: [
      [47.55, 31.18], // Isole Majnoon Nord (Paludi di Hawizeh)
      [47.58, 30.98], // Isole Majnoon Sud / Qurna Est
      [47.92, 30.92], // Raccordo verso Shatt al-Arab
    ],
    keyForts: [
      { name: 'Isole Majnoon (`IQBA` · Catturate da `IRN` Mar 1984)', coords: [47.55, 31.10], desc: 'Giacimenti petroliferi palustri tenuti dalle truppe iraniane dopo l’Operazione Kheibar.' },
    ],
    activeSteps: [61, 62, 63, 64],
  },
  {
    id: 'chad_16th_parallel_partition_1984',
    name: 'Ciad — Linea del 16° Parallelo (Post-Ritiro Manta 10 Nov · Permanenza Occulta Libica nel BET)',
    nation: 'Repubblica del Ciad (`TCD` · Hissène Habré Sud 16° N) vs. GUNT (`TCD_FROLINAT`) & Libia Occulta (`LBY`) Nord 16° N',
    builder: 'Linea di Partizione de facto lungo il 16° Parallelo dopo l’Accordo Franco-Libico del 17 Settembre 1984',
    description:
      'Nonostante l’accordo di disimpegno del 17 settembre e l’evacuazione francese completata il 10 novembre 1984, la Libia mantiene truppe nel BET perpetuando la partizione lungo il 16° parallelo tra nord libico-GUNT e sud di Hissène Habré.',
    type: 'heavy',
    color: '#2563eb',
    coordinates: [
      [15.20, 16.00], // Nord Kanem / 16° Parallelo Ovest
      [17.50, 16.00], // Sud Koro Toro (16° N)
      [19.50, 16.00], // Nord Oum Chalouba (16° N)
      [21.80, 16.00], // Nord Ennedi / Confine Sudan (16° N)
    ],
    keyForts: [
      { name: 'Koro Toro / 16° Parallelo (`TD_BO` / `TD_BG` · Nov 1984)', coords: [18.50, 16.05], desc: 'Sbarramento di contatto tra zona ciadiana governativa e nord tenuto clandestinamente da Libia e GUNT.' },
    ],
    activeSteps: [61, 62],
  },
  {
    id: 'western_sahara_moroccan_berm_wall3_4_1984',
    name: 'Sahara Occidentale — 3° & 4° Muro Marocchino («Berm» verso Confine Mauritano · 1984)',
    nation: 'Regno del Marocco (`MAR` · FAR) vs. Fronte Polisario / RASD (`RASD`)',
    builder: 'Terzo e Quarto Vallo Difensivo del Berm da Amgala verso Haouza, Jdiriya e Confine Mauritano (1984)',
    description:
      'Nel 1984 il Marocco completa la terza e quarta fase del Berm difensivo spingendosi a est fino ad Haouza, Jdiriya e vicino alla frontiera mauritana, confinando la RASD nella fascia desertica orientale oltre il 4° muro.',
    type: 'field',
    color: '#b45309',
    coordinates: [
      [-10.40, 27.60], // Jdiriya / Farsia (Nord-Est)
      [-10.95, 27.10], // Haouza
      [-11.51, 26.44], // Amgala
      [-12.60, 25.40], // Verso Guelta Zemmour / Confine Mauritano
    ],
    keyForts: [
      { name: 'Haouza & Jdiriya (`ES_SAHARA_NORTE` · Berm 3/4 · 1984)', coords: [-10.95, 27.10], desc: 'Caposaldo nord-orientale incluso nel 3°–4° prolungamento del muro marocchino nel 1984.' },
    ],
    activeSteps: [61],
  },
  {
    id: 'eritrea_eplf_nakfa_mersa_teklai_1984',
    name: 'Eritrea — Sfondamento EPLF di Nakfa & Conquista di Mersa Teklai sul Mar Rosso (Mar 1984)',
    nation: 'Eritrean People’s Liberation Front (`ERI_EPLF`) vs. Etiopia del Derg / WPE (`ETH`)',
    builder: 'Sfondamento del Fronte del Sahel Settentrionale da Nakfa alla Costa del Mar Rosso (Marzo 1984)',
    description:
      'Nel marzo 1984 le forze eritree dell’EPLF spezzano il fronte del Comando etiopico Wukaw a nord di Nakfa conquistando lo sbocco costiero strategico di Mersa Teklai sul Mar Rosso.',
    type: 'field',
    color: '#f59e0b',
    coordinates: [
      [38.48, 16.66], // Roccaforte di Nakfa
      [38.68, 17.12], // Alghena / Passo Orientale
      [38.80, 17.50], // Mersa Teklai (Costa Mar Rosso)
    ],
    keyForts: [
      { name: 'Mersa Teklai (`HIST_XX_ERITREA_NAKFA_SAHEL` · Mar 1984)', coords: [38.80, 17.50], desc: 'Porto sul Mar Rosso espugnato dall’EPLF dopo il crollo del Comando Wukaw etiopico.' },
    ],
    activeSteps: [61],
  },
  {
    id: 'afghanistan_panjshir_7th_offensive_1984',
    name: 'Afghanistan — 7ª Offensiva Sovietica nella Valle del Panjshir (`AF_PAR` · Apr–Mag 1984)',
    nation: '40ª Armata dell’URSS (`SOV`) & DRA (`AFG`) vs. Mujaheddin Jamiat-e Islami (Ahmad Shah Massoud)',
    builder: 'Penetrazione Corazzata ed Eliportata Sovietica nel Fondovalle del Panjshir (Aprile–Maggio 1984)',
    description:
      'Tra aprile e maggio 1984 la 40ª Armata dell’URSS conduce la Settima Offensiva del Panjshir presidiando temporaneamente il fondovalle fino a Bazarak mentre i reparti di Massoud ripiegano nelle valli laterali.',
    type: 'field',
    color: '#dc2626',
    coordinates: [
      [69.26, 34.95], // Bagram / Charikar (Parwan)
      [69.43, 35.14], // Gulbahar (Ingresso Gola Panjshir)
      [69.55, 35.30], // Bazarak (Fondovalle Panjshir)
    ],
    keyForts: [
      { name: 'Bazarak / Gola del Panjshir (`AF_PAR` · Apr–Mag 1984)', coords: [69.55, 35.30], desc: 'Teatro della 7ª offensiva sovietica contro le postazioni montane di Massoud.' },
    ],
    activeSteps: [61],
  },
  // ══ DIC 1985 (Step 62) ══
  {
    id: 'lebanon_idf_sla_security_zone_1985',
    name: 'Libano — Fascia di Sicurezza Meridionale IDF / SLA (Post-Ritiro da Sidone, Tiro & Nabatiye Feb–Giu 1985)',
    nation: 'Israele (`ISR` / SLA Antoine Lahad lungo il Confine Sud & Jezzine) vs. Libano (`LEB` · Amal / Hezbollah)',
    builder: 'Linea Settentrionale della Fascia di Sicurezza Israeliana dopo l’Evacuazione dalla Linea dell’Awali (Feb–Giu 1985)',
    description:
      'Tra febbraio e giugno 1985 l’IDF evacua Sidone, Tiro e Nabatiye (`LBJA` e `LBNA` tornano sotto sovranità `LEB`), attestandosi con la milizia alleata SLA lungo una stretta Fascia di Sicurezza meridionale tra Naqoura, Bint Jbeil, Marjayoun e l’enclave di Jezzine.',
    type: 'heavy',
    color: '#3b82f6',
    coordinates: [
      [35.13, 33.12], // Naqoura / Costa Mediterranea Sud
      [35.43, 33.15], // Bint Jbeil / Settore Centrale
      [35.59, 33.36], // Marjayoun / Beaufort
      [35.58, 33.54], // Enclave SLA di Jezzine
    ],
    keyForts: [
      { name: 'Marjayoun & Jezzine (Fascia di Sicurezza SLA/IDF · 1985)', coords: [35.59, 33.36], desc: 'Quartier generale dell’SLA di Antoine Lahad lungo il nuovo perimetro ridotto dopo il ritiro da Sidone e Tiro.' },
    ],
    activeSteps: [62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76],
  },
  {
    id: 'mali_burkina_agacher_christmas_war_1985',
    name: 'Mali & Burkina Faso — Fronte della Guerra di Natale nella Striscia di Agacher (25–30 Dic 1985)',
    nation: 'Repubblica del Mali (`MLI` · `AOF_ML`) vs. Burkina Faso (`HVO` · `AOF_BF`)',
    builder: 'Settore Conteso della Striscia di Agacher tra Douna, Sikasso/Koro e Dori (Cessate il Fuoco ANAD 30 Dic 1985)',
    description:
      'Tra il 25 e il 30 dicembre 1985 reparti corazzati del Mali e del Burkina Faso si scontrano per cinque giorni lungo la contesa Striscia di Agacher fino al cessate il fuoco ANAD del 30 dicembre in attesa della sentenza CIG del 1986.',
    type: 'field',
    color: '#f59e0b',
    coordinates: [
      [-1.10, 14.95], // Settore Occidentale Agacher (Douna / Béli)
      [-0.45, 14.85], // Settore Centrale Agacher
      [0.10, 14.65],  // Settore Orientale verso Niger / Dori
    ],
    keyForts: [
      { name: 'Striscia di Agacher (`AOF_ML` / `AOF_BF` · Dic 1985)', coords: [-0.45, 14.85], desc: 'Fascia contesa lungo il Béli al centro della Guerra di Natale del 25–30 dicembre 1985.' },
    ],
    activeSteps: [62],
  },
  {
    id: 'uganda_nra_western_front_1985',
    name: 'Uganda — Fronte NRA nell’Ovest e Sud-Ovest alle Porte di Kampala (Dic 1985)',
    nation: 'National Resistance Army NRA (Yoweri Museveni · Ovest/Sud-Ovest) vs. Giunta UNLA Gen. Tito Okello (`UGA` · Kampala)',
    builder: 'Arco d’Avanzata NRA tra Fort Portal, Kasese, Mbarara e Masaka verso il Fiume Katonga (Pre-26 Gen 1986)',
    description:
      'Dopo il golpe di Tito Okello del 27 luglio 1985, l’NRA consolida il controllo dell’Uganda occidentale e sud-occidentale (Mbarara e Masaka cadono entro dicembre) attestandosi lungo la linea del Katonga prima dell’assalto finale a Kampala nel gennaio 1986.',
    type: 'field',
    color: '#10b981',
    coordinates: [
      [30.27, 0.65],  // Fort Portal
      [30.65, -0.61], // Mbarara
      [31.73, -0.33], // Masaka
      [32.05, 0.02],  // Ponte sul Fiume Katonga (Fronte verso Kampala)
    ],
    keyForts: [
      { name: 'Masaka & Fiume Katonga (NRA · Dic 1985)', coords: [31.73, -0.33], desc: 'Caposaldo avanzato dell’NRA di Museveni a sud-ovest di Kampala ancora tenuta da Okello.' },
    ],
    activeSteps: [62],
  },
  {
    id: 'sahara_moroccan_4th_5th_berm_1985',
    name: 'Sahara Occidentale — 4° & 5° Muro Marocchino («Berm» · Mahbes, Amgala & Guelta Zemmur · 1985)',
    nation: 'Regno del Marocco (`MAR` · FAR) vs. Fronte Polisario / RASD (`RASD`)',
    builder: 'Quarto Vallo (Mahbes/Farsia Gen 1985) e Quinto Vallo (Amgala/Guelta Zemmur Autunno 1985)',
    description:
      'Nel gennaio 1985 il Marocco chiude il settore nord-orientale a Mahbes e Farsia (4° muro) e nell’autunno 1985 estende il 5° Berm verso Amgala e Guelta Zemmur verso il confine mauritano, confinando ulteriormente la RASD ad est.',
    type: 'field',
    color: '#b45309',
    coordinates: [
      [-9.05, 27.42],  // Mahbes / Confine Algerino (4° Berm)
      [-9.82, 27.01],  // Farsia
      [-11.51, 26.44], // Amgala (5° Berm)
      [-12.37, 25.14], // Guelta Zemmur
      [-13.05, 23.60], // Raccordo Centro-Sud verso Mauritania
    ],
    keyForts: [
      { name: 'Mahbes & Guelta Zemmur (`ES_SAHARA_NORTE` · Berm 4/5 · 1985)', coords: [-12.37, 25.14], desc: 'Estensione 1985 del muro sabbioso marocchino fino al confine algerino e mauritano.' },
    ],
    activeSteps: [62, 63],
  },
  {
    id: 'cambodia_k5_border_barrier_1985',
    name: 'Cambogia — Sgombero Basi CGDK & Barriera di Confine Piano K5 (`KH24` Pailin – `KH22` Oddar Meanchey)',
    nation: 'Repubblica Popolare di Kampuchea (`CAM` · Hun Sen) & Vietnam (`VIE`) lungo la Frontiera Thailandese',
    builder: 'Offensiva della Stagione Secca 1984–1985 (Ampil, Phnom Malai, Tatum) & Barriera Fortificata Piano K5',
    description:
      'Dopo aver espugnato le principali roccaforti KPNLF e Khmer Rossi tra gennaio e marzo 1985, l’esercito vietnamita e la RPK presidiano Pailin (`KH24`) e Oddar Meanchey (`KH22`) erigendo la linea fortificata del Piano K5 al confine thailandese.',
    type: 'heavy',
    color: '#dc2626',
    coordinates: [
      [102.60, 12.85], // Pailin (KH24)
      [102.50, 13.70], // Phnom Malai / Poipet
      [102.98, 14.08], // Ampil
      [103.85, 14.22], // Tatum / Oddar Meanchey (KH22)
    ],
    keyForts: [
      { name: 'Phnom Malai & Tatum (`KH24` / `KH22` · Presidio `CAM` 1985)', coords: [102.50, 13.70], desc: 'Ex basi di confine del CGDK liberate dalle forze RPK e vietnamite nella primavera 1985.' },
    ],
    activeSteps: [62, 63, 64, 65],
  },
  {
    id: 'angola_lomba_river_mavinga_front_1985',
    name: 'Angola — Fronte del Fiume Lomba / Mavinga (`AOCCU` · Set–Ott 1985)',
    nation: 'UNITA & Sudafrica (`SAF` / SAAF) vs. FAPLA Angola (`AGO` · Operação Congresso II)',
    builder: 'Linea Fluviale del Lomba a Nord di Mavinga nel Cuando Cubango Sud-Orientale',
    description:
      'Tra settembre e ottobre 1985 le forze UNITA sostenute dall’aviazione e dall’artiglieria sudafricana arrestano sull’asse del fiume Lomba la colonna meccanizzata governativa FAPLA diretta contro Mavinga e Jamba.',
    type: 'field',
    color: '#ea580c',
    coordinates: [
      [19.16, -14.66], // Cuito Cuanavale (Base Avanzata FAPLA)
      [20.36, -15.79], // Fiume Lomba / Nord di Mavinga (AOCCU)
      [21.15, -16.80], // Settore di Jamba (UNITA)
    ],
    keyForts: [
      { name: 'Fiume Lomba — Settore Mavinga (`AOCCU` · Set–Ott 1985)', coords: [20.36, -15.79], desc: 'Teatro della decisiva battaglia d’arresto contro Operação Congresso II.' },
    ],
    activeSteps: [62, 63],
  },
  {
    id: 'eritrea_barentu_nakfa_front_1985',
    name: 'Eritrea — Fronte di Barentu (`ETH`) vs. Cittadella Fortificata di Nakfa (`ERI_EPLF` · 1985)',
    nation: 'Etiopia (`ETH` · Riconquista Barentu/Tessenei) vs. EPLF (`ERI_EPLF` · Sahel Settentrionale)',
    builder: 'Trincee Montane dell’EPLF a Nakfa dopo la Controffensiva Etiope nell’Ovest (Ago–Dic 1985)',
    description:
      'Nell’estate 1985 l’esercito etiopico riconquista Barentu e Tessenei nel Bassopiano Occidentale, mentre l’EPLF respinge l’Operazione Bahre Negash difendendo la roccaforte montana di Nakfa nel Sahel.',
    type: 'heavy',
    color: '#f59e0b',
    coordinates: [
      [37.59, 15.11], // Barentu (Riconquistata da ETH Ago 1985)
      [38.45, 15.78], // Keren (Presidio ETH)
      [38.48, 16.66], // Roccaforte di Nakfa (ERI_EPLF)
    ],
    keyForts: [
      { name: 'Nakfa (`HIST_XX_ERITREA_NAKFA_SAHEL` · `ERI_EPLF` 1985)', coords: [38.48, 16.66], desc: 'Bastione montano imprendibile dell’EPLF nel Sahel settentrionale.' },
    ],
    activeSteps: [62, 63, 64],
  },
  // ══ DIC 1986 (Step 63) ══
  {
    id: 'iran_alfaw_bridgehead_1986',
    name: 'Testa di Ponte Iraniana di al-Faw (`IQBA` · Operazione Val-Fajr 8 · 9–11 Feb 1986)',
    nation: 'Repubblica Islamica dell’Iran (`IRN` · Occupazione Militare di al-Faw) vs. Repubblica dell’Iraq (`IRQ` · Bassora)',
    builder: 'Perimetro Fortificato Iraniano sulla Penisola di al-Faw Oltre lo Shatt al-Arab (Feb–Dic 1986)',
    description:
      'Tra il 9 e l’11 febbraio 1986 l’Iran varca lo Shatt al-Arab conquistando la penisola di al-Faw nel sud del governatorato iracheno di Bassora (`IQBA`), recidendo lo sbocco marittimo diretto dell’Iraq sul Golfo Persico fino al 1988.',
    type: 'heavy',
    color: '#dc2626',
    coordinates: [
      [48.05, 30.08], // Khor Abdallah / Raccordo Occidentale al-Faw
      [48.28, 30.04], // Settore Difensivo Nord della Penisola
      [48.50, 29.95], // Cittadina di al-Faw
      [48.55, 29.88], // Punta dello Shatt al-Arab / Golfo Persico
    ],
    keyForts: [
      { name: 'Penisola di al-Faw (`IQBA` · Val-Fajr 8 Feb 1986)', coords: [48.46, 29.97], desc: 'Testa di ponte iraniana in territorio iracheno (co-bandiera IRN su IQBA).' },
    ],
    activeSteps: [63, 64],
  },
  {
    id: 'chernobyl_30km_exclusion_zone_1986',
    name: 'Zona di Esclusione di Černobyl’ (Raggio 30 km · Kiev & Gomel · 26 Apr 1986)',
    nation: 'Unione delle Repubbliche Socialiste Sovietiche (`SOV` · RSS Ucraina & RSS Bielorussa)',
    builder: 'Perimetro Sanitario e Militare di Esclusione attorno al Reattore 4 di Černobyl’ / Prypjat’ (Apr–Nov 1986)',
    description:
      'Zona contaminata ed evacuata di 30 km attorno alla centrale nucleare V.I. Lenin di Černobyl’ a cavallo tra Oblast’ di Kiev (`SOV_ADM1_UKR_82_Kyiv_Oblast`) e Oblast’ di Gomel (`SOV_ADM1_BLR_100_Gomel`) dopo l’esplosione del 26 aprile 1986.',
    type: 'heavy',
    color: '#eab308',
    coordinates: [
      [30.099, 51.659], // Nord (Settore Gomel / Bragin)
      [30.525, 51.524], // Nord-Est (Dniepr)
      [30.525, 51.254], // Sud-Est
      [30.099, 51.119], // Sud (Settore Ivankiv / Kyiv Oblast)
      [29.673, 51.254], // Sud-Ovest (Polesske)
      [29.673, 51.524], // Nord-Ovest (Prypjat’ / Chojniki)
      [30.099, 51.659], // Chiusura Perimetro 30 km
    ],
    keyForts: [
      { name: 'Centrale di Černobyl’ & Prypjat’ (Reattore 4 · 26 Apr 1986)', coords: [30.099, 51.389], desc: 'Epicentro del disastro nucleare e del sarcofago completato a novembre 1986.' },
    ],
    activeSteps: [63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76],
  },
  {
    id: 'chad_epervier_tibesti_front_1986',
    name: 'Ciad — Opération Épervier (16° Parallelo) & Fronte del Tibesti Anti-Libico (Ott–Dic 1986)',
    nation: 'Repubblica del Ciad (`TCD` · FANT Hissène Habré), Tibesti (`TD_TI`) & Francia (`FRA`) vs. Occupazione Libica Faya/Fada (`TCD_FROLINAT` / `LBY`)',
    builder: 'Linea di Deterrenza Francese Épervier (14 Feb 1986) & Rivolta nel Tibesti attorno a Bardaï e Zouar (Pre-1987 Toyota War)',
    description:
      'Schierata dal 14 febbraio 1986 (raid su Ouadi Doum 16 feb), l’Opération Épervier protegge il 16° parallelo mentre da ottobre a dicembre le forze del Tibesti (`TD_TI`) rompono con Gheddafi combattendo accanto ad Habré; Faya-Largeau (`TD_BO`) e Fada (`TD_EO`) restano però ancora occupate dalla Libia al 31 dicembre 1986.',
    type: 'heavy',
    color: '#2563eb',
    coordinates: [
      [15.20, 16.00], // Nord Kanem / 16° Parallelo Ovest
      [18.50, 16.00], // Koro Toro (16° Parallelo)
      [21.80, 16.00], // Biltine / Ennedi Sud (16° Parallelo)
      [17.00, 21.35], // Raccordo Rifornimento Aereo Épervier verso Bardaï (Tibesti)
    ],
    keyForts: [
      { name: 'Bardaï & Zouar (`TD_TI` · Riscossa Tibesti Ott–Dic 1986)', coords: [17.00, 21.35], desc: 'Settore del Tibesti schierato con N’Djamena contro le guarnigioni libiche mentre Faya-Largeau resta ancora `LBY`.' },
    ],
    activeSteps: [63],
  },
  {
    id: 'uganda_northern_acholi_insurgency_1986',
    name: 'Uganda — Arco d’Insurrezione Settentrionale Acholi (UPDA & Alice Lakwena · Est–Aut 1986)',
    nation: 'Uganda (`UGA` · NRA di Yoweri Museveni a Kampala) vs. Ribelli Settentrionali UPDA / Holy Spirit Movement',
    builder: 'Fronte Ribelle Settentrionale tra Gulu, Kitgum e Lira dopo la Caduta di Kampala (26 Gen 1986)',
    description:
      'Conquistata Kampala dall’NRA il 26 gennaio 1986 (Pres. Yoweri Museveni 29 gen), i resti dell’UNLA fondano l’UPDA lanciando dal maggio–agosto 1986 un’estesa insurrezione nel Nord Acholi affiancata dal movimento di Alice Lakwena.',
    type: 'field',
    color: '#f59e0b',
    coordinates: [
      [32.30, 2.77], // Gulu
      [32.88, 3.28], // Kitgum
      [32.90, 2.25], // Lira
    ],
    keyForts: [
      { name: 'Gulu & Kitgum (Insurrezione Nord Acholi · 1986)', coords: [32.30, 2.77], desc: 'Epicentro della guerriglia UPDA e Holy Spirit Movement contro il nuovo governo NRA di Kampala.' },
    ],
    activeSteps: [63, 64, 65, 66, 67, 68],
  },
  {
    id: 'afghanistan_zhawar_stinger_belt_1986',
    name: 'Afghanistan — Settore Zhawar & Corridoio Antiaereo FIM-92 Stinger (Khost / Paktia – Kunar · 1986)',
    nation: 'Mujaheddin (Haqqani / Ahmad Shah Massoud) vs. 40ª Armata URSS (`SOV`) & DRA (`AFG` Najibullah)',
    builder: 'Battaglia di Zhawar (Aprile 1986) & Schieramento Missili Portatili Stinger sui Valichi Orientali (Autunno 1986)',
    description:
      'Dopo l’offensiva sovietico-afghana su Zhawar (apr 1986) e l’ascesa di Najibullah (4 mag), dall’autunno 1986 l’impiego dei missili FIM-92 Stinger lungo il confine orientale colpisce gravemente elicotteri e caccia dell’Armata Rossa.',
    type: 'field',
    color: '#ea580c',
    coordinates: [
      [69.82, 33.15], // Zhawar / Khost (Paktia)
      [70.45, 34.43], // Asse Jalalabad / Tora Bora
      [71.15, 34.87], // Asadabad / Valle del Kunar
    ],
    keyForts: [
      { name: 'Zhawar (`AF_KHO` / `AF_PKA` · Apr & Stinger Autunno 1986)', coords: [69.82, 33.15], desc: 'Complesso fortificato Mujaheddin al centro dei combattimenti del 1986 e dello scudo Stinger.' },
    ],
    activeSteps: [63],
  },
  // --- 1987 (Step 64) ---
  {
    id: 'chad_aouzou_post_toyota_war_ceasefire_1987',
    name: 'Fronte Post-"Guerra delle Toyota" & Fascia di Aouzou (11 Set 1987)',
    nation: 'Ciad (FANT) / Libia (Aouzou)',
    builder: 'Forze Armate Nazionali Ciadiane (FANT) & Esercito Libico',
    description: 'Dopo la riconquista ciadiana di Fada (2 gen), Ouadi Doum (22 mar) e Faya-Largeau (27 mar) e il raid ciadiano su Maaten al-Sarra (5 set), il cessate il fuoco OUA dell\'11 settembre 1987 lascia l\'intero Borkou-Ennedi-Tibesti sotto sovranità di N\'Djamena, confinando la presenza libica alla sola Fascia di Aouzou (TD_AOUZOU).',
    type: 'heavy',
    color: '#eab308',
    coordinates: [
      [15.05, 22.02], // Confine occ. Aouzou / Tibesti
      [17.42, 21.84], // Oasi di Aouzou
      [19.11, 21.30], // Aouzou / Ennedi nord
      [21.45, 20.65], // Settore orientale verso Maaten al-Sarra
    ],
    keyForts: [
      { name: 'Aouzou (TD_AOUZOU · Presidio Libico al 31 Dic 1987)', coords: [17.42, 21.84], desc: 'Unico lembo territoriale ciadiano ancora occupato dalla Libia dopo il cessate il fuoco dell\'11 settembre 1987.' },
      { name: 'Ouadi Doum & Faya-Largeau (TD_BO · Liberate Mar 1987)', coords: [19.11, 17.92], desc: 'Ex roccaforti libiche nel BET settentrionale riconquistate dalle colonne mobili FANT nella Guerra delle Toyota.' },
    ],
    activeSteps: [64, 65, 66, 67, 68, 69, 70],
  },
  {
    id: 'sahara_moroccan_6th_berm_guerguerat_1987',
    name: 'Sesto Tratto del Muro Marocchino — Mahbes–Guerguerat (Feb–Apr 1987)',
    nation: 'Marocco (FAR) / Fronte Polisario (RASD)',
    builder: 'Forze Armate Reali Marocchine',
    description: "Completamento nell'aprile 1987 del sesto e ultimo grande muro difensivo di sabbia (~2.700 km totali) da Mahbes/Al Farcia/Hawza attraverso Guelta Zemmur, Oum Dreyga, Baggari, Awsard e Techla fino a Guerguerat sull'Atlantico, separando il controllo marocchino a ovest dalla Zona Libera della RASD a est (Bir Lehlou, Tifariti, Mehaires, Mijek, Agwanit, Dougaj, Zug).",
    type: 'heavy',
    color: '#dc2626',
    coordinates: [
      [-8.6302, 27.2086], [-8.72, 27.18], [-9.35, 26.86], [-9.92, 26.76],
      [-10.5, 26.84], [-11.08, 26.86], [-11.35, 26.62], [-11.55, 26.25],
      [-11.96, 25.98], [-12.0513, 25.5876], [-12.06, 25.55], [-12.22, 25.05],
      [-12.48, 24.55], [-13.06, 24.1], [-13.38, 23.82], [-13.72, 23.4],
      [-13.7773, 23.2911], [-13.92, 23.02], [-14.18, 22.45], [-14.38, 21.95],
      [-14.62, 21.55], [-14.88, 21.41], [-15.8, 21.39], [-16.75, 21.38],
      [-17.01, 21.367],
    ],
    keyForts: [
      { name: 'Mahbes / Al Farcia (Settore NE)', coords: [-9.05, 27.41], desc: 'Caposaldo marocchino presso il triplice confine Marocco–Algeria–Sahara Occidentale.' },
      { name: 'Guelta Zemmur / Oum Dreyga', coords: [-12.37, 25.14], desc: 'Settore centrale del muro marocchino lungo la linea a ovest di Mijek.' },
      { name: 'Awsard / Techla / Guerguerat (6° Berm)', coords: [-16.96, 21.42], desc: 'Terminale sud-occidentale del sesto vallo di sabbia parallelo al confine mauritano (21°20′N).' },
    ],
    activeSteps: [64, 65, 66, 67],
  },
  {
    id: 'sahara_minurso_ceasefire_berm_1991',
    name: 'Linea del Cessate il Fuoco ONU — MINURSO / 6° Berm (6 Set 1991)',
    nation: 'ONU (MINURSO) · Marocco vs. RASD',
    builder: 'Risoluzione CdS ONU 690 (29 Apr 1991) — Linea del Berm',
    description: "6 Settembre 1991: entra in vigore il cessate il fuoco supervisionato dalla missione ONU MINURSO che congela la linea del 6° Muro Marocchino (~2.700 km, da Mahbes a Guerguerat). A ovest resta il controllo de facto del Regno del Marocco (Laâyoune, Smara, Bou Craa, Al Farcia, Hawza, Guelta Zemmur, Oum Dreyga, Dakhla, Awsard, Techla, Bir Gandouz); a est la Zona Libera della RASD (Bir Lehlou, Tifariti, Mehaires, Mijek, Agwanit, Dougaj, Zug).",
    type: 'heavy',
    color: '#eab308',
    coordinates: [
      [-8.6302, 27.2086], [-8.72, 27.18], [-9.35, 26.86], [-9.92, 26.76],
      [-10.5, 26.84], [-11.08, 26.86], [-11.35, 26.62], [-11.55, 26.25],
      [-11.96, 25.98], [-12.0513, 25.5876], [-12.06, 25.55], [-12.22, 25.05],
      [-12.48, 24.55], [-13.06, 24.1], [-13.38, 23.82], [-13.72, 23.4],
      [-13.7773, 23.2911], [-13.92, 23.02], [-14.18, 22.45], [-14.38, 21.95],
      [-14.62, 21.55], [-14.88, 21.41], [-15.8, 21.39], [-16.75, 21.38],
      [-17.01, 21.367],
    ],
    keyForts: [
      { name: 'Bir Lehlou / Tifariti / Mehaires (RASD)', coords: [-9.58, 26.35], desc: 'Sede provvisoria della RASD a est del 6° Berm sotto monitoraggio MINURSO.' },
      { name: 'Mijek (Zona Libera RASD)', coords: [-12.83, 23.45], desc: 'Settore centrale sahrawi lungo il confine mauritano.' },
      { name: 'Guerguerat / Corridoio Mauritano', coords: [-16.96, 21.42], desc: 'Estremità sud-occidentale della linea del cessate il fuoco ONU.' },
    ],
    activeSteps: [68, 69, 70, 71],
  },
  {
    id: 'angola_cuito_cuanavale_siege_1987',
    name: 'Assedio di Cuito Cuanavale & Settore del Fiume Lomba (Ago–Dic 1987)',
    nation: 'Angola (FAPLA + Cuba) / UNITA + Sudafrica (SADF)',
    builder: 'FAPLA / Contingente Cubano / UNITA-SADF',
    description: 'Dopo il fallimento dell\'offensiva FAPLA Operação Saudando Outubro sul fiume Lomba (sett–ott 1987), le forze congiunte UNITA e SADF stringono d\'assedio la base strategica di Cuito Cuanavale (Cuando Cubango) difeso da FAPLA e contingenti cubani.',
    type: 'heavy',
    color: '#ef4444',
    coordinates: [
      [18.85, -14.85], // Menongue (base arretrata FAPLA)
      [19.17, -15.16], // Cuito Cuanavale (assediata Nov–Dic 1987)
      [19.92, -15.72], // Fiume Lomba (teatro scontri Set–Ott 1987)
      [20.36, -15.79], // Mavinga (roccaforte UNITA/SADF)
    ],
    keyForts: [
      { name: 'Cuito Cuanavale (AOCCU · Assedio Nov–Dic 1987)', coords: [19.17, -15.16], desc: 'Snodo aeroportuale difeso da FAPLA e forze cubane contro l\'assedio congiunto UNITA-SADF.' },
    ],
    activeSteps: [64],
  },
  {
    id: 'palestine_first_intifada_uprising_1987',
    name: 'Prima Intifada — Gaza, Cisgiordania e Gerusalemme Est (8–31 Dic 1987)',
    nation: 'Israele (Amministrazione Militare) / Popolazione Palestinese',
    builder: 'IDF & Comitati Popolari Palestinesi',
    description: 'Scoppiata l\'8–9 dicembre 1987 nel campo profughi di Jabalia (Striscia di Gaza) e propagatasi rapidamente in tutta la Cisgiordania (Nablus, Hebron, Ramallah) e a Gerusalemme Est tra scioperi, lanci di pietre e coprifuoco militare.',
    type: 'field',
    color: '#f59e0b',
    coordinates: [
      [34.48, 31.53], // Jabalia / Striscia di Gaza
      [35.10, 31.53], // Hebron (Al-Khalil)
      [35.24, 31.78], // Gerusalemme Est
      [35.26, 32.22], // Nablus (Cisgiordania settentrionale)
    ],
    keyForts: [
      { name: 'Jabalia & Gaza (PAL_GAZ · Innesco 8–9 Dic 1987)', coords: [34.48, 31.53], desc: 'Epicentro iniziale della Prima Intifada palestinese e nascita di Hamas (14 dicembre 1987).' },
    ],
    activeSteps: [64, 65, 66, 67, 68, 69, 70],
  },
  {
    id: 'sri_lanka_ipkf_jaffna_eastern_zone_1987',
    name: 'Zona Operativa IPKF — Jaffna, Trincomalee & Batticaloa (Lug–Dic 1987)',
    nation: 'India (IPKF) & Sri Lanka (CEY) / LTTE',
    builder: 'Indian Peace Keeping Force (IPKF) & Esercito dello Sri Lanka',
    description: 'In attuazione dell\'Accordo Indo-Sri Lankese del 29 luglio 1987, la forza di pace indiana IPKF si dispiega nel Nord e nell\'Est dell\'isola, combattendo da ottobre le Tigri Tamil (LTTE) nella battaglia di Jaffna (Operazione Pawan).',
    type: 'medium',
    color: '#f97316',
    coordinates: [
      [80.02, 9.66], // Penisola di Jaffna (Operazione Pawan)
      [80.49, 8.75], // Vavuniya (corridoio settentrionale)
      [81.23, 8.58], // Trincomalee (Porto e Settore Est)
      [81.70, 7.71], // Batticaloa (Provincia Orientale)
    ],
    keyForts: [
      { name: 'Jaffna (CEY · Operazione Pawan IPKF Ott–Dic 1987)', coords: [80.02, 9.66], desc: 'Roccaforte LTTE presa dall\'IPKF indiana nell\'ottobre–novembre 1987 tra pesanti combattimenti urbani.' },
    ],
    activeSteps: [64, 65, 66],
  },
  {
    id: 'afghanistan_operation_magistral_khost_1987',
    name: 'Asse Operazione Magistral — Gardez–Passo Sate Kandow–Khost (Nov–Dic 1987)',
    nation: 'URSS (40ª Armata) & Rep. dell\'Afghanistan / Mujaheddin',
    builder: '40ª Armata Sovietica & Esercito Afghano',
    description: 'Grande offensiva sovietico-afghana lanciata il 19 novembre 1987 per sbloccare l\'assedio di Khost lungo il passo montano Sate Kandow (Paktia–Khost); le colonne meccanizzate raggiungono Khost il 30 dicembre 1987 prima del successivo ripiegamento.',
    type: 'heavy',
    color: '#ea580c',
    coordinates: [
      [69.18, 34.53], // Kabul (hub 40ª Armata)
      [69.23, 33.60], // Gardez (base di partenza Paktia)
      [69.62, 33.39], // Passo Sate Kandow (quota ~2.800 m)
      [69.92, 33.34], // Khost (raggiunta il 30 dic 1987)
    ],
    keyForts: [
      { name: 'Passo Sate Kandow – Khost (AF_KHO · 30 Dic 1987)', coords: [69.92, 33.34], desc: 'Corridoio stradale riaperto dall\'ultima grande offensiva combinata sovietico-afghana prima dei colloqui di ritiro del 1988.' },
    ],
    activeSteps: [64],
  },
  // --- 1988 (Step 65) ---
  {
    id: 'iran_iraq_uniimog_ceasefire_line_1988',
    name: 'Linea di Cessate il Fuoco UNIIMOG Iran–Iraq (20 Ago 1988)',
    nation: 'Iraq (IRQ) & Iran (IRN) · Osservatori ONU UNIIMOG',
    builder: 'Missione ONU UNIIMOG (Risoluzione 598 CdS)',
    description: 'Dopo le vittoriose offensive irachene di primavera (al-Faw 17–18 apr, Shalamcheh mag, Majnoon 25 giu), dal 20 agosto 1988 i caschi blu UNIIMOG presidiano la linea di cessate il fuoco lungo lo Shatt al-Arab e i monti Zagros (IQBA al 100% Iraq).',
    type: 'heavy',
    color: '#10b981',
    coordinates: [
      [48.55, 29.88], // Foce dello Shatt al-Arab / Al-Faw (IRQ)
      [48.18, 30.43], // Khorramshahr / Shalamcheh
      [47.70, 31.10], // Isole Majnoon / Paludi Hawizeh
      [46.05, 34.40], // Settore Mehran / Qasr-e Shirin
      [45.80, 35.40], // Settore Kurdistan / Penjwin
    ],
    keyForts: [
      { name: 'Al-Faw & Shalamcheh (IQBA 100% IRQ · UNIIMOG Ago 1988)', coords: [48.46, 29.97], desc: 'Penisola riconquistata dall\'Iraq il 17–18 aprile 1988 e posta sotto cessate il fuoco ONU dal 20 agosto.' },
    ],
    activeSteps: [65, 66],
  },
  {
    id: 'afghanistan_soviet_phase1_withdrawal_corridor_1988',
    name: 'Corridoi Residui 40ª Armata URSS — Salang, Kabul, Herat & Mazar (Post-Fase 1 Ago–Dic 1988)',
    nation: 'URSS (40ª Armata · 50% Ritirata) & Rep. Afghanistan (AFG) vs. Mujaheddin',
    builder: '40ª Armata Sovietica (Gen. Boris Gromov)',
    description: 'Entro il 15 agosto 1988 l\'URSS completa la prima metà del ritiro previsto dagli Accordi di Ginevra evacuando Jalalabad, Kandahar, Gardez/Khost, Kunduz e Ghazni; fino al 15 febbraio 1989 conserva solo i corridoi di Kabul–Salang–Termez e Herat–Shindand–Kushka.',
    type: 'medium',
    color: '#dc2626',
    coordinates: [
      [69.18, 34.53], // Kabul
      [69.04, 35.31], // Tunnel del Salang (Parwan/Baghlan)
      [67.11, 36.71], // Mazar-i-Sharif / Hairatan (verso Termez)
      [62.20, 34.34], // Herat (verso Kushka)
    ],
    keyForts: [
      { name: 'Passo del Salang & Kabul (Presidio Residuo SOV Dic 1988)', coords: [69.04, 35.31], desc: 'Asse vitale sovietico ancora presidiato al 31 dicembre 1988 fino al completamento del ritiro il 15 febbraio 1989.' },
    ],
    activeSteps: [65],
  },
  {
    id: 'nagorno_karabakh_mvd_emergency_zone_1988',
    name: 'Zona d\'Emergenza MVD — Nagorno-Karabakh, Sumgait & Sisma Spitak (1988)',
    nation: 'URSS (Truppe Interne MVD · NKAO · RSS Armena / RSS Azera)',
    builder: 'Ministero dell\'Interno URSS (MVD) & Comitato Volsky',
    description: 'Dalla risoluzione del Soviet NKAO (20 feb 1988) e dai pogrom di Sumgait/Kirovabad, l\'area fra Stepanakert, Lachin, Yerevan e Baku è presidiata da truppe interne sovietiche (MVD) mentre il nord dell\'Armenia è devastato dal terremoto di Spitak del 7 dicembre.',
    type: 'field',
    color: '#ef4444',
    coordinates: [
      [44.27, 40.84], // Spitak / Leninakan (Sisma 7 Dic 1988)
      [44.51, 40.18], // Yerevan
      [46.55, 39.64], // Corridoio di Lachin
      [46.76, 39.82], // Stepanakert (NKAO)
      [49.67, 40.59], // Sumgait / Baku
    ],
    keyForts: [
      { name: 'Stepanakert (NKAO · Stato d\'Emergenza MVD 1988)', coords: [46.76, 39.82], desc: 'Capoluogo dell\'Oblast\' Autonomo del Nagorno-Karabakh al centro della crisi costituzionale armeno-azera.' },
      { name: 'Spitak & Leninakan (Sisma 7 Dic 1988)', coords: [44.27, 40.84], desc: 'Epicentro del terremoto armeno del 7 dicembre 1988 con soccorsi internazionali.' },
    ],
    activeSteps: [65, 66, 67, 68],
  },
  {
    id: 'angola_post_sadf_withdrawal_jamba_front_1988',
    name: 'Ritiro SADF dall\'Angola (Ago 1988) & Linea FAPLA–Cuba vs UNITA',
    nation: 'Angola (FAPLA + Cuba) vs. UNITA (Jamba · Post-Ritiro SADF)',
    builder: 'FAPLA / FAR Cubana & UNITA (Accordi di New York 22 Dic 1988)',
    description: 'Dopo l\'avanzata cubano-angolana sul fiume Cunene (Calueque 27 giu) e il ritiro completo della SADF sudafricana dall\'Angola ad agosto 1988 (AOCCU/AOCNN), i combattimenti proseguono tra FAPLA e UNITA (arroccata a Jamba nel Cuando Cubango) mentre New York fissa la pace regionale il 22 dicembre.',
    type: 'field',
    color: '#38bdf8',
    coordinates: [
      [19.17, -15.16], // Cuito Cuanavale (FAPLA / Cuba)
      [15.73, -17.07], // Ngiva / Calueque (evacuata SADF Ago 1988)
      [20.36, -15.76], // Mavinga (UNITA)
      [22.63, -17.46], // Jamba (Quartier generale UNITA)
    ],
    keyForts: [
      { name: 'Calueque / Cunene (Evacuata dalla SADF Ago 1988)', coords: [14.55, -17.28], desc: 'Complesso strategico al confine namibiano lasciato dalle truppe sudafricane prima degli Accordi di New York.' },
    ],
    activeSteps: [65, 66, 67],
  },
  {
    id: 'eritrea_afabet_tigray_1988',
    name: 'Fronte di Afabet (EPLF Mar 1988) & Offensiva TPLF nel Tigray',
    nation: 'EPLF (Eritrea) & TPLF (Tigray) vs. PDRE Etiopia (Mengistu)',
    builder: 'Forze EPLF & TPLF dopo la Distruzione del Comando Nadew',
    description: 'Dopo lo storico trionfo dell\'EPLF ad Afabet (17–20 marzo 1988), i ribelli eritrei minacciano Keren e Massaua mentre nel Tigray il TPLF espugna Axum, Adwa, Adigrat e Shire (Mekelle resta enclave etiopica PDRE fino al febbraio 1989).',
    type: 'heavy',
    color: '#f59e0b',
    coordinates: [
      [38.47, 16.66], // Nakfa (roccaforte EPLF)
      [38.77, 16.20], // Afabet (vittoria 17–20 Mar 1988)
      [38.45, 15.78], // Keren (sotto pressione EPLF)
      [38.72, 14.13], // Axum / Shire (avanzata TPLF Tigray)
    ],
    keyForts: [
      { name: 'Afabet (Vittoria EPLF 17–20 Mar 1988)', coords: [38.77, 16.20], desc: 'Sede del Comando Nadew annientato dall\'EPLF nella più grande vittoria campale della guerra eritrea.' },
    ],
    activeSteps: [65, 66, 67],
  },
  {
    id: 'spratly_johnson_south_reef_prc_outposts_1988',
    name: 'Arco Marittimo Isole Spratly — Avamposti RPC Post-Johnson South Reef (14 Mar 1988)',
    nation: 'Repubblica Popolare Cinese (PRC / PLAN) vs. Vietnam (VIE · Cam Ranh)',
    builder: 'Marina dell\'Esercito Popolare di Liberazione (RPC)',
    description: 'Dopo lo scontro navale cino-vietnamita del 14 marzo 1988 presso Johnson South Reef (Gạc Ma), Pechino fortifica sei atolli nell\'arcipelago conteso delle Isole Spratly lungo le rotte del Mar Cinese Meridionale.',
    type: 'medium',
    color: '#ef4444',
    coordinates: [
      [112.89, 9.55],  // Fiery Cross Reef (Yongshu Jiao · osservatorio RPC)
      [114.29, 9.72],  // Johnson South Reef (Gạc Ma · 14 Mar 1988)
      [114.48, 9.89],  // Hughes / Chigua Reef
      [114.52, 10.92], // Subi Reef (Zhubi Jiao)
    ],
    keyForts: [
      { name: 'Johnson South Reef / Gạc Ma (14 Mar 1988)', coords: [114.29, 9.72], desc: 'Teatro dello scontro navale del 14 marzo 1988 tra fregate cinesi e unità vietnamite.' },
    ],
    activeSteps: [65, 66, 67, 68],
  },
  // ── 1989 (Step 66 · DIC 1989): Nuove linee e fronti al 31 dicembre 1989 ──
  {
    id: 'berlin_wall_opened_nov1989',
    name: 'Muro di Berlino Aperto (9 Novembre 1989)',
    nation: 'Germania Est / Berlino Ovest',
    builder: 'RDT / Movimento Civico di Berlino',
    description: 'Apertura dei valichi del Muro di Berlino nella notte del 9 novembre 1989 e riapertura della Porta di Brandeburgo il 22 dicembre 1989.',
    type: 'heavy',
    color: '#f5b041',
    coordinates: [
      [13.31, 52.59], // Reinickendorf / Bornholmer Straße
      [13.38, 52.52], // Porta di Brandeburgo / Checkpoint Charlie
      [13.44, 52.50], // Oberbaumbrücke / Kreuzberg
      [13.30, 52.42], // Glienicker Brücke / Potsdam
    ],
    keyForts: [
      { name: 'Porta di Brandeburgo (Riaperta 22 Dic 1989)', coords: [13.38, 52.52], desc: 'Simbolo della caduta del Muro di Berlino (9 novembre 1989).' },
    ],
    activeSteps: [66],
  },
  {
    id: 'afghanistan_jalalabad_civil_war_front_1989',
    name: 'Fronte di Jalalabad — Guerra Civile Post-Ritiro URSS (1989)',
    nation: 'Afghanistan',
    builder: 'Repubblica dell Afghanistan vs. Coalizione Mujaheddin',
    description: 'Assedio e difesa di Jalalabad (mar–lug 1989) dopo il ritiro completo della 40ª Armata URSS.',
    type: 'medium',
    color: '#d35400',
    coordinates: [
      [70.20, 34.48], // Settore occidentale verso Kabul
      [70.45, 34.43], // Jalalabad (Difesa Najibullah)
      [70.85, 34.25], // Passo di Khyber / Torkham
    ],
    keyForts: [
      { name: 'Jalalabad (Vittoria Difensiva Najibullah)', coords: [70.45, 34.43], desc: 'Prima grande battaglia convenzionale dopo il ritiro sovietico del 15 febbraio 1989.' },
    ],
    activeSteps: [66, 67, 68],
  },
  {
    id: 'ethiopia_eprdf_tigray_wollo_front_1989',
    name: 'Fronte EPRDF/TPLF — Tigray Evacuato & Avanzata Wollo (1989)',
    nation: 'Etiopia',
    builder: 'EPRDF / TPLF vs. PDRE Etiopia',
    description: 'Linea del fronte dopo la Battaglia di Shire (15–19 feb 1989) e l evacuazione PDRE dell intero Tigray.',
    type: 'field',
    color: '#e74c3c',
    coordinates: [
      [38.28, 14.10], // Shire (Tigray occidentale)
      [39.47, 13.50], // Macallè (Evacuata dalla PDRE)
      [39.63, 11.83], // Fronte verso il Wollo settentrionale
    ],
    keyForts: [
      { name: 'Shire (Disfatta PDRE 15–19 Feb 1989)', coords: [38.28, 14.10], desc: 'Svolta militare che porta all evacuazione governativa dell intero Tigray.' },
    ],
    activeSteps: [66, 67],
  },
  {
    id: 'cambodia_pailin_khmer_rouge_front_1989',
    name: 'Fronte di Pailin — Riconquista Khmer Rossi (22 Ott 1989)',
    nation: 'Cambogia',
    builder: 'Khmer Rossi (CAM_DK) vs. Stato di Cambogia',
    description: 'Linea del fronte al confine thailandese dopo la riconquista di Pailin (KH24) il 22 ottobre 1989.',
    type: 'field',
    color: '#c0392b',
    coordinates: [
      [102.52, 13.05], // Confine thai settentrionale / Phnom Malai
      [102.61, 12.85], // Pailin (CAM_DK 22 Ott 1989)
      [102.98, 12.68], // Verso Battambang
    ],
    keyForts: [
      { name: 'Pailin (CAM_DK · 22 Ott 1989)', coords: [102.61, 12.85], desc: 'Riconquistata dai Khmer Rossi meno di un mese dopo il ritiro totale vietnamita.' },
    ],
    activeSteps: [66, 67, 68, 69, 70, 71, 72],
  },
  {
    id: 'panama_operation_just_cause_corridor_1989',
    name: 'Corridoio Operation Just Cause (Panama · Dic 1989)',
    nation: 'Panama / USA',
    builder: 'Forze Armate USA (Operation Just Cause)',
    description: 'Intervento militare USA del 20–31 dicembre 1989 (Colón – Canale – Città di Panama; Noriega nella Nunziatura Vaticana).',
    type: 'medium',
    color: '#2980b9',
    coordinates: [
      [-79.90, 9.35], // Colón / Caraibi
      [-79.68, 9.12], // Asse del Canale di Panama
      [-79.52, 8.98], // Città di Panama / Nunziatura Vaticana
    ],
    keyForts: [
      { name: 'Città di Panama (Nunziatura Vaticana)', coords: [-79.52, 8.98], desc: 'Sede del rifugio di Noriega al 31 dicembre 1989 (resa il 3 gennaio 1990).' },
    ],
    activeSteps: [66],
  },
  {
    id: 'kuwait_iraqi_defensive_belt_desert_shield_1990',
    name: 'Linea Saddam (Kuwait–Arabia Saudita) & Schermo Difensivo Desert Shield (1990)',
    nation: 'Iraq / Coalizione',
    builder: 'Esercito Iracheno (Trincee e Campi Minati) / Coalizione Desert Shield',
    description: 'Cintura difensiva irachena lungo la frontiera meridionale del Kuwait occupato e dispositivo puramente difensivo della Coalizione internazionale in Arabia Saudita al 31 dicembre 1990 (nessuna offensiva Desert Storm prima del 17 gennaio 1991).',
    type: 'heavy',
    color: '#c0392b',
    coordinates: [
      [46.55, 29.10],
      [47.40, 29.02],
      [48.10, 28.54],
      [48.45, 28.52],
    ],
    keyForts: [
      { name: 'Wadi al-Batin / Hafar al-Batin', coords: [46.55, 29.10], desc: 'Settore occidentale dello schieramento difensivo Desert Shield.' },
      { name: 'Khafji / Golfo Persico', coords: [48.45, 28.52], desc: 'Estremità costiera della frontiera Kuwait–Arabia Saudita (dicembre 1990).' },
    ],
    activeSteps: [67],
  },
  {
    id: 'eritrea_massawa_asmara_siege_line_1990',
    name: 'Fronte Massaua–Asmara dopo Operazione Fenkil (Eritrea · Feb–Dic 1990)',
    nation: 'EPLF / Etiopia',
    builder: "Eritrean People's Liberation Front (EPLF)",
    description: 'Dopo la conquista EPLF di Massaua (8–10 febbraio 1990), la linea del fronte sulle scarpate verso Ghinda isola via terra la guarnigione etiopica di Asmara (rifornita solo per ponte aereo fino al maggio 1991).',
    type: 'medium',
    color: '#e67e22',
    coordinates: [
      [38.80, 15.80],
      [39.10, 15.45],
      [39.32, 15.20],
    ],
    keyForts: [
      { name: 'Massaua (Liberata EPLF)', coords: [39.47, 15.61], desc: "Porto conquistato con l'Operazione Fenkil a febbraio 1990." },
      { name: 'Asmara (Enclave ETH)', coords: [38.93, 15.33], desc: 'Guarnigione della PDRE assediata fino al maggio 1991.' },
    ],
    activeSteps: [67],
  },
  {
    id: 'liberia_monrovia_ecomog_perimeter_1990',
    name: 'Perimetro Difensivo ECOMOG / IGNU attorno a Monrovia (Liberia · 1990)',
    nation: 'ECOMOG / Liberia',
    builder: 'ECOMOG (ECOWAS) vs. NPFL / INPFL',
    description: "Zona tampone difesa dalla forza multinazionale africana ECOMOG attorno a Monrovia e al governo ad interim IGNU di Amos Sawyer, circondata dal territorio controllato dall'NPFL di Charles Taylor.",
    type: 'field',
    color: '#2980b9',
    coordinates: [
      [-10.88, 6.38],
      [-10.68, 6.36],
      [-10.64, 6.22],
      [-10.82, 6.24],
    ],
    keyForts: [
      { name: 'Freeport di Monrovia (ECOMOG)', coords: [-10.80, 6.31], desc: "Base operativa della forza ECOMOG e sede dell'IGNU." },
    ],
    activeSteps: [67, 68, 69, 70, 71, 72, 73, 74],
  },
  {
    id: 'croatia_sao_krajina_knin_barricades_1990',
    name: 'Barricate della Rivoluzione dei Tronchi & SAO Krajina (Croazia · Dic 1990)',
    nation: 'RSFJ / SAO Krajina',
    builder: 'Milizie Serbo-Croate (SDS · Knin)',
    description: 'Blocchi stradali e posti di guardia istituiti tra agosto e dicembre 1990 attorno a Knin e nella Lika settentrionale dopo la proclamazione della SAO Krajina (21 dicembre 1990, non riconosciuta; RSFJ giuridicamente intatta).',
    type: 'field',
    color: '#b45309',
    coordinates: [
      [15.65, 44.32],
      [16.19, 44.04],
      [16.35, 43.82],
    ],
    keyForts: [
      { name: 'Knin (SAO Krajina)', coords: [16.19, 44.04], desc: 'Centro della proclamazione del 21 dicembre 1990.' },
    ],
    activeSteps: [67],
  },
  {
    id: 'sri_lanka_eelam_war_ii_jaffna_front_1990',
    name: 'Fronte di Eelam War II — Penisola di Jaffna & Vanni (Sri Lanka · Post-IPKF 1990)',
    nation: 'Sri Lanka / LTTE',
    builder: 'LTTE vs. Forze Armate dello Sri Lanka',
    description: "Riacceso nel giugno 1990 dopo il ritiro totale dell'IPKF indiano (24 marzo 1990), il fronte di Elephant Pass separa la penisola di Jaffna controllata dall'LTTE dalle forze governative.",
    type: 'medium',
    color: '#d97706',
    coordinates: [
      [80.02, 9.54],
      [80.40, 9.54],
      [80.58, 9.35],
    ],
    keyForts: [
      { name: 'Elephant Pass', coords: [80.40, 9.54], desc: 'Stretto istmo strategico di accesso alla penisola di Jaffna.' },
    ],
    activeSteps: [67, 68, 69, 70, 71],
  },
  {
    id: 'rwanda_kagitumba_rpf_northern_front_1990',
    name: 'Fronte Settentrionale RPF (Kagitumba / Byumba · Ruanda · Ott–Dic 1990)',
    nation: 'RPF / Ruanda',
    builder: 'Fronte Patriottico Ruandese (RPF) vs. FAR & Op. Noroît',
    description: "Linea delle operazioni nel Ruanda settentrionale dopo l'invasione dell'RPF dall'Uganda il 1° ottobre 1990 e l'intervento difensivo francese Op. Noroît.",
    type: 'field',
    color: '#15803d',
    coordinates: [
      [30.05, -1.35],
      [30.28, -1.20],
      [30.46, -1.06],
    ],
    keyForts: [
      { name: 'Kagitumba (Confine Uganda)', coords: [30.46, -1.06], desc: "Punto d'ingresso dell'offensiva RPF del 1° ottobre 1990." },
    ],
    activeSteps: [67, 68, 69, 70],
  },
  {
    id: "unikom_kuwait_iraq_dmz_1991",
    name: "Zona Demilitarizzata UNIKOM (Confine Kuwait–Iraq · Ris. 687)",
    nation: "ONU / Kuwait / Iraq",
    builder: "United Nations Iraq-Kuwait Observation Mission (UNIKOM)",
    description: "Fascia demilitarizzata istituita dalla Risoluzione ONU 687 dopo la liberazione del Kuwait (26–27 feb 1991) lungo l'intero confine settentrionale kuwaitiano.",
    type: "medium",
    color: "#38bdf8",
    coordinates: [[46.55, 29.1], [47.15, 29.55], [47.55, 30.08], [48.1, 29.95]],
    keyForts: [
      { name: "Umm Qasr / Al-Abdali", coords: [47.7, 30.06], desc: "Settore costiero presidiato dagli osservatori UNIKOM." },
    ],
    activeSteps: [68, 69, 70, 71],
  },
  {
    id: "iraq_provide_comfort_36n_nfz_1991",
    name: "No-Fly Zone 36°N (Operazione Provide Comfort · Kurdistan Iracheno)",
    nation: "Coalizione / Kurdistan Iracheno",
    builder: "Coalizione USA-UK-FRA (Aprile 1991)",
    description: "Linea del 36° parallelo nord che tutela l'autonomia curda de facto nei governatorati di Dohuk, Erbil e Sulaymaniyah (nessuna NFZ sud 32°N pre-1992).",
    type: "heavy",
    color: "#0ea5e9",
    coordinates: [[41.2, 36.0], [43.15, 36.0], [44.5, 36.0], [46.0, 36.0]],
    keyForts: [
      { name: "Erbil (Settore 36°N)", coords: [44.01, 36.19], desc: "Cuore della zona protetta curda sotto ombrello aereo Provide Comfort." },
    ],
    activeSteps: [68, 69, 70, 71, 72, 73, 74, 75, 76],
  },
  {
    id: "croatia_rsk_frontline_1991",
    name: "Linea del Fronte Croazia–RSK (Dalmatia–Lika–Kordun–Banija–Okučani · 1991)",
    nation: "Croazia / RSK / JNA",
    builder: "Esercito Croato (HV) vs. Repubblica Serba di Krajina / JNA",
    description: "Fronte attivo continuo al 31 dicembre 1991 dalla Dalmazia interna (Drniš–Knin–Benkovac–Obrovac) attraverso Lika (Korenica–Donji Lapac), Kordun (Slunj–Vojnić) e Banija (Glina–Petrinja–Kostajnica–Jasenovac) fino alla sacca di Okučani.",
    type: "heavy",
    color: "#dc2626",
    coordinates: [
      [16.2741, 43.6969], [16.22, 43.74], [16.05, 43.79], [15.89, 43.84],
      [15.735, 43.873], [15.65, 43.92], [15.51, 43.99], [15.49, 44.1],
      [15.58, 44.2], [15.54, 44.31], [15.5375, 44.3201], [15.57, 44.43],
      [15.55, 44.6], [15.54, 44.78], [15.4572, 44.9327], [15.47, 45.14],
      [15.55, 45.32], [15.62, 45.41], [15.835, 45.445], [16.05, 45.45],
      [16.24, 45.475], [16.34, 45.43], [16.47, 45.34], [16.7, 45.31],
      [16.86, 45.3], [16.95, 45.29], [17.162, 45.291], [17.27, 45.295],
      [17.3, 45.22], [17.3026, 45.1756], [17.3045, 45.175],
    ],
    keyForts: [
      { name: "Knin (Capitale RSK)", coords: [16.2, 44.04], desc: "Sede della Repubblica Serba di Krajina proclamata il 19 dic 1991." },
      { name: "Petrinja / Glina (Banija)", coords: [16.28, 45.44], desc: "Settore settentrionale del fronte della Krajina lungo la Kupa." },
      { name: "Okučani", coords: [17.2, 45.26], desc: "Sacca RSK in Slavonia occidentale dopo la controffensiva Orkan 91." },
    ],
    activeSteps: [68, 69, 70, 71],
  },
  {
    id: "croatia_rsk_baranja_front_1991",
    name: "Linea della Drava (Baranja / Osijek · RSK vs. Croazia · 1991)",
    nation: "Croazia / RSK / JNA",
    builder: "Esercito Croato (HV) vs. JNA / RSK (Baranja)",
    description: "Settore settentrionale della Slavonia lungo il fiume Drava: la Baranja (Beli Manastir, Darda) resta occupata da JNA/RSK mentre Osijek resta saldamente in mano croata.",
    type: "heavy",
    color: "#dc2626",
    coordinates: [
      [18.2912, 45.7545], [18.3, 45.75], [18.42, 45.69], [18.54, 45.62],
      [18.68, 45.575], [18.83, 45.555], [18.96, 45.545], [19.0081, 45.5406],
      [19.0099, 45.5399],
    ],
    keyForts: [
      { name: "Osijek (Linea sulla Drava)", coords: [18.69, 45.55], desc: "Capoluogo slavone difeso dall'HV sul lato meridionale della Drava." },
    ],
    activeSteps: [68, 69, 70, 71, 72],
  },
  {
    id: "croatia_rsk_eastern_slavonia_front_1991",
    name: "Linea della Slavonia Orientale (Vukovar–Vinkovci–Ilok · 1991)",
    nation: "Croazia / RSK / JNA",
    builder: "Esercito Croato (HV) vs. JNA / RSK (Slavonia Orientale)",
    description: "Fronte orientale dopo la caduta di Vukovar (18 nov 1991), Borovo, Tovarnik e Ilok; la linea si stabilizza a est di Vinkovci e Županja.",
    type: "heavy",
    color: "#dc2626",
    coordinates: [
      [18.8847, 45.4639], [18.9, 45.39], [18.91, 45.28], [18.96, 45.16],
      [19.0107, 44.856],
    ],
    keyForts: [
      { name: "Vukovar", coords: [19.0, 45.35], desc: "Caduta il 18 novembre 1991 dopo 87 giorni d'assedio." },
    ],
    activeSteps: [68, 69, 70, 71, 72],
  },
  {
    id: "transnistria_dniester_line_1991",
    name: "Linea del Dnestr (Transnistria / PMR vs. Moldavia · Dic 1991)",
    nation: "Moldavia / PMR",
    builder: "Forze di Chișinău vs. Guardia Transnistriana (Igor Smirnov)",
    description: "Linea di tensione lungo il fiume Dnestr dopo il referendum PMR (1° dic) e i primi scontri armati di Dubăsari (13 dic 1991).",
    type: "field",
    color: "#b91c1c",
    coordinates: [[28.5226, 48.1179], [28.6003, 48.0747], [28.686, 48.027], [28.787, 47.987], [28.834, 47.942], [28.967, 47.719], [29.0207, 47.5292], [29.046, 47.405], [28.991, 47.377], [29.08, 47.29], [29.13, 47.23], [29.183, 47.16], [29.187, 47.115], [29.115, 47.087], [29.303, 47.0], [29.469, 46.951], [29.581, 46.823], [29.562, 46.797], [29.5055, 46.7903], [29.559, 46.776], [29.666, 46.676], [29.717, 46.658], [29.803, 46.605], [29.81, 46.588], [29.788, 46.579], [29.8754, 46.5552], [29.879, 46.5474], [29.935, 46.494]],
    keyForts: [
      { name: "Dubăsari", coords: [29.16, 47.27], desc: "Teatro dei primi scontri armati del 13 dicembre 1991." },
    ],
    activeSteps: [68, 69, 70, 71, 72, 73, 74, 75, 76],
  },
  {
    id: "nagorno_karabakh_frontline_1991",
    name: "Fronte del Nagorno-Karabakh (Post-Abolizione NKAO · Dic 1991)",
    nation: "Azerbaigian / Armenia / NKAO",
    builder: "Milizie Armene Locali vs. Forze Azere",
    description: "Perimetro di scontro intorno a Stepanakert dopo il referendum armeno (10 dic 1991). Shusha, Khojaly e Lachin restano ancora sotto controllo azero.",
    type: "field",
    color: "#f97316",
    coordinates: [[46.55, 40.25], [46.76, 39.82], [47.0, 39.65], [46.78, 39.5]],
    keyForts: [
      { name: "Stepanakert", coords: [46.76, 39.82], desc: "Capoluogo sottoposto a bombardamenti a fine dicembre 1991." },
    ],
    activeSteps: [68],
  },
  {
    id: "somaliland_somalia_border_1991",
    name: "Confine De Facto Somaliland–Somalia (Ex Somalia Britannica · 1991)",
    nation: "Somaliland / Somalia",
    builder: "Repubblica del Somaliland (SNM · 18 Mag 1991)",
    description: "Linea di separazione tra la neoproclamata Repubblica del Somaliland (non riconosciuta) e il resto della Somalia dilaniato dalla guerra civile.",
    type: "field",
    color: "#10b981",
    coordinates: [[43.0, 10.0], [44.5, 9.0], [47.0, 8.0], [48.95, 9.0], [48.95, 11.2]],
    keyForts: [
      { name: "Burco / Hargeisa", coords: [45.53, 9.52], desc: "Sede della proclamazione d'indipendenza del 18 maggio 1991." },
    ],
    activeSteps: [68, 69, 70, 71],
  },
  {
    id: "sierra_leone_ruf_eastern_front_1991",
    name: "Fronte Orientale RUF (Kailahun–Pujehun · Sierra Leone 1991)",
    nation: "Sierra Leone / RUF",
    builder: "Revolutionary United Front (23 Mar 1991)",
    description: "Settore orientale della Sierra Leone lungo la frontiera liberiana interessato dalle incursioni armate del RUF di Foday Sankoh.",
    type: "field",
    color: "#eab308",
    coordinates: [[-10.3, 8.48], [-10.57, 8.28], [-11.05, 7.88], [-11.72, 7.35]],
    keyForts: [
      { name: "Kailahun", coords: [-10.57, 8.28], desc: "Prima area colpita dall'offensiva RUF del 23 marzo 1991." },
    ],
    activeSteps: [68, 69, 70, 71],
  },
  // === STEP 69 (31 DICEMBRE 1992) ===
  {
    id: "bosnia_war_frontline_1992",
    name: "Fronte Guerra di Bosnia (VRS / ARBiH / HVO · Dic 1992)",
    nation: "Bosnia ed Erzegovina / SRPSKA / Herceg-Bosna",
    builder: "Fronte Posavina–Doboj–Jajce–Erzegovina–Drina (1992)",
    description: "Linea del fronte principale al 31 dicembre 1992: la VRS (SRPSKA) controlla ~65,5% della Bosnia (Banja Luka, Bos. Brod, Derventa, Odžak, Bos. Šamac, corridoio di Brčko, Jajce caduta 29 ott, Drina, Pale, Trebinje); ARBiH ~21,5% (Bosnia centrale, Bihać, Sarajevo, Srebrenica–Cerska, Žepa, Goražde); HVO ~13,0% (Erzegovina occidentale, Orašje, Lašva/Vitez, Kiseljak, Žepče, Vareš).",
    type: "heavy",
    color: "#9333ea",
    coordinates: [
      [17.28, 44.34], [17.46, 44.18], [17.64, 44.28], [17.85, 44.44],
      [18.14, 44.58], [18.28, 44.78], [18.52, 44.84], [18.81, 44.87],
      [18.96, 44.70], [18.84, 44.52], [18.78, 44.28], [18.66, 44.04],
      [18.49, 43.82], [18.30, 43.65], [18.12, 43.46], [17.98, 43.28],
      [17.86, 43.08], [17.98, 42.90], [18.18, 42.68],
    ],
    keyForts: [
      { name: "Brčko (Corridoio Posavina)", coords: [18.81, 44.87], desc: "Snodo vitale aperto dalla VRS con l'Operazione Koridor 92; Orašje resta enclave HVO a nord." },
      { name: "Jajce (VRS · 29 Ott 1992)", coords: [17.27, 44.34], desc: "Caduta alla VRS il 29 ottobre 1992, saldando il fronte bosniaco occidentale." },
    ],
    activeSteps: [69],
  },
  {
    id: "sarajevo_siege_ring_1992",
    name: "Assedio di Sarajevo (Dic 1992)",
    nation: "Bosnia ed Erzegovina (ARBiH) vs. VRS",
    builder: "Anello d'assedio VRS attorno a Sarajevo (Apr–Dic 1992)",
    description: "Anello d'assedio VRS attorno a Sarajevo al 31 dicembre 1992: la capitale è difesa dall'ARBiH (1° Corpo) circondata da Ilidža, Vogošća, Grbavica, Lukavica e Pale (prima dello scavo del tunnel di Butmir nel luglio 1993).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [18.30, 43.86], [18.35, 43.91], [18.44, 43.90], [18.47, 43.84],
      [18.41, 43.80], [18.33, 43.81], [18.30, 43.86],
    ],
    keyForts: [
      { name: "Sarajevo (Assediata)", coords: [18.41, 43.85], desc: "Capitale bosniaca difesa dall'ARBiH sotto assedio VRS." },
      { name: "Pale (Sede SRPSKA)", coords: [18.57, 43.82], desc: "Quartier generale politico-militare della Republika Srpska." },
    ],
    activeSteps: [69, 70, 71],
  },
  {
    id: "bihac_pocket_front_1992",
    name: "Sacca Isolata di Bihać (5° Corpo ARBiH · Dic 1992)",
    nation: "Bosnia ed Erzegovina (ARBiH) vs. VRS & RSK",
    builder: "Sacca Bihać–Cazin–Velika Kladuša (1992)",
    description: "Intera sacca nord-occidentale sotto controllo unitario dell'ARBiH (5° Corpo) al 31 dicembre 1992, stretta tra RSK e VRS (nessuna secessione APWB di Velika Kladuša prima del 27 settembre 1993).",
    type: "medium",
    color: "#22c55e",
    coordinates: [
      [15.96, 45.20], [16.12, 45.06], [16.24, 44.94], [16.06, 44.82],
      [15.88, 44.74], [15.72, 44.88],
    ],
    keyForts: [
      { name: "Bihać (5° Corpo ARBiH)", coords: [15.87, 44.82], desc: "Caposaldo della sacca occidentale difesa dal 5° Corpo." },
    ],
    activeSteps: [69],
  },
  {
    id: "nagorno_karabakh_lachin_front_1992",
    name: "Corridoio di Lachin & Fronte Nagorno-Karabakh (Dic 1992)",
    nation: "NKR / Armenia / Azerbaigian",
    builder: "Forze Armene / NKR vs. Azerbaigian (Mag–Dic 1992)",
    description: "Dopo la presa di Shusha (8–9 mag) e l'apertura del Corridoio di Lachin (18 mag), la NKR si collega all'Armenia. Kelbajar, Aghdam, Fizuli e nord Mardakert restano sotto controllo AZE al 31 dic 1992.",
    type: "heavy",
    color: "#d97706",
    coordinates: [
      [46.20, 39.68], [46.55, 39.64], [46.75, 39.76], [46.79, 39.91],
      [46.92, 39.90], [47.11, 39.79], [47.03, 39.52], [46.72, 39.52],
    ],
    keyForts: [
      { name: "Corridoio di Lachin", coords: [46.55, 39.64], desc: "Collegamento terrestre aperto il 18 maggio 1992 tra Armenia e Stepanakert." },
      { name: "Shusha", coords: [46.75, 39.76], desc: "Roccaforte montana conquistata dalle forze armene l'8–9 maggio 1992." },
    ],
    activeSteps: [69],
  },
  {
    id: "abkhazia_gumista_front_1992",
    name: "Linea del Fiume Gumista (Abcasia — Sukhumi Ancora GEO · Dic 1992)",
    nation: "Abcasia (ABK) / Georgia (GEO)",
    builder: "Fronte ABK vs. Forze Georgiane (Ott–Dic 1992)",
    description: "Dopo la caduta di Gagra (2–6 ott 1992), il fronte si blocca sul fiume Gumista immediatamente a nord-ovest di Sukhumi (che resta saldamente georgiana fino al 27 set 1993).",
    type: "field",
    color: "#059669",
    coordinates: [
      [40.96, 42.99], [40.98, 43.12], [41.02, 43.28], [41.07, 43.46],
    ],
    keyForts: [
      { name: "Sukhumi (Ancora GEO)", coords: [41.02, 43.00], desc: "Difesa dalle truppe georgiane a est del fiume Gumista al 31 dic 1992." },
    ],
    activeSteps: [69],
  },
  {
    id: "iraq_southern_watch_32n_1992",
    name: "No-Fly Zone Meridionale Iraq 32°N (Op. Southern Watch · 27 Ago 1992)",
    nation: "Coalizione USA/UK/FRA vs. Iraq",
    builder: "USCENTCOM — Risoluzione ONU 688 / Southern Watch",
    description: "Zona di interdizione aerea a sud del 32° parallelo istituita il 27 agosto 1992 a protezione della popolazione sciita nelle paludi del basso Iraq.",
    type: "field",
    color: "#0284c7",
    coordinates: [
      [43.6, 32.0], [45.0, 32.0], [46.5, 32.0], [47.7, 32.0],
    ],
    keyForts: [
      { name: "Bassora / Paludi Meridionali", coords: [47.78, 30.50], desc: "Cuore del settore meridionale sotto monitoraggio aereo della Coalizione." },
    ],
    activeSteps: [69, 70, 71, 72],
  },
  {
    id: "somalia_unitaf_corridors_1992",
    name: "Corridoi Umanitari UNITAF / Restore Hope (Somalia · Dic 1992)",
    nation: "UNITAF / ONU (Ris. 794)",
    builder: "Forza Multinazionale UNITAF (9 Dic 1992)",
    description: "Corridoi umanitari aperti dai Marines USA e dai contingenti internazionali dopo lo sbarco del 9 dicembre 1992 da Mogadiscio verso Baidoa, Bardera e Kismayo.",
    type: "field",
    color: "#2563eb",
    coordinates: [
      [45.34, 2.04], [43.64, 3.11], [42.28, 2.34], [42.55, -0.36],
    ],
    keyForts: [
      { name: "Mogadiscio (Sbarco 9 Dic)", coords: [45.34, 2.04], desc: "Porto e aeroporto messi in sicurezza per gli aiuti alimentari ONU." },
      { name: "Baidoa", coords: [43.64, 3.11], desc: "Snodo interno della lotta alla carestia nel sud della Somalia." },
    ],
    activeSteps: [69],
  },
  {
    id: "tajikistan_rasht_gbao_front_1992",
    name: "Fronte Guerra Civile Tagikistan (Rasht / Garm & Pamir · Dic 1992)",
    nation: "Tagikistan / Opposizione UTO",
    builder: "Fronte Popolare (Rahmonov) vs. Opposizione (Dic 1992)",
    description: "Dopo la riconquista governativa di Dušanbe (10 dic 1992), le forze dell'opposizione islamico-democratica si attestano nella valle di Rasht/Garm e nel GBAO (Pamir).",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [69.7, 38.7], [70.3, 39.0], [71.1, 39.1], [71.5, 38.4], [71.55, 37.49],
    ],
    keyForts: [
      { name: "Garm / Valle di Rasht", coords: [70.37, 39.00], desc: "Bastione montano dell'opposizione dopo il ritiro da Dušanbe." },
    ],
    activeSteps: [69, 70, 71],
  },
  // === STEP 70 (31 DICEMBRE 1993) ===
  {
    id: "bosnia_war_frontline_1993",
    name: "Fronte Guerra di Bosnia 4-Way (VRS / ARBiH / HRHB / APZB · Dic 1993)",
    nation: "Bosnia ed Erzegovina / SRPSKA / HRHB / APZB",
    builder: "Fronte Croato-Bosniaco & VRS (Mostar–Lašva–Sarajevo–Bihać–Drina)",
    description: "Al 31 dicembre 1993 la guerra croato-bosniaca e la secessione APZB frammentano la Bosnia in quattro entità: VRS ~65,9% (incl. Cerska mar 1993 e Brčko), ARBiH ~20,6% (incl. Vareš nov 1993, Mostar Est, Travnik, Bihać sud), HRHB ~12,8% (Mostar Ovest, Vitez, Kiseljak, Žepče, Orašje), APZB ~0,8% (Velika Kladuša).",
    type: "heavy",
    color: "#9333ea",
    coordinates: [
      [17.28, 44.34], [17.66, 44.23], [17.92, 44.45], [18.15, 44.62],
      [18.30, 44.78], [18.52, 44.84], [18.81, 44.87], [18.96, 44.70],
      [18.78, 44.28], [18.66, 44.04], [18.49, 43.82], [18.12, 43.46],
      [17.81, 43.34], [17.98, 42.90], [18.18, 42.68],
    ],
    keyForts: [
      { name: "Mostar (Stari Most 9 Nov)", coords: [17.81, 43.34], desc: "Città divisa tra HVO (ovest) e ARBiH (est)." },
      { name: "Velika Kladuša (APZB)", coords: [15.81, 45.18], desc: "Capitale della provincia secessionista di Fikret Abdić (27 set 1993)." },
    ],
    activeSteps: [70],
  },
  {
    id: "nagorno_karabakh_1993_buffer_front",
    name: "Fronte Nagorno-Karabakh & Distretti Azeri (Tregua Biškek 12 Mag 1994)",
    nation: "NKR / Armenia vs. Azerbaigian",
    builder: "Offensiva Armena 1993 · Horadiz AZE 5 Gen 1994 · Protocollo Biškek",
    description: "Oltre a NKAO e Lachin, le forze armene controllano Kelbajar, Aghdam, Fizuli nord, Jabrayil, Qubadli e Zangilan (~13–14% di AZE). Horadiz riconquistata dall'Azerbaigian il 5 gen 1994; tregua di Biškek dal 12 maggio.",
    type: "heavy",
    color: "#ea580c",
    coordinates: [
      [45.65, 40.28], [46.02, 40.36], [46.46, 40.30], [46.92, 40.16],
      [47.12, 40.04], [47.30, 39.62], [47.34, 39.32],
    ],
    keyForts: [
      { name: "Aghdam (23 Lug 1993)", coords: [46.93, 39.99], desc: "Città conquistata dalle forze armene nell'estate 1993." },
      { name: "Kelbajar (3 Apr 1993)", coords: [46.04, 40.11], desc: "Primo dei sei distretti esterni occupati nel 1993." },
    ],
    activeSteps: [70, 71, 72, 73, 74, 75, 76],
  },
  {
    id: "abkhazia_inguri_front_1993",
    name: "Linea del Fiume Inguri (Abcasia — Accordo di Mosca 14 Mag 1994 · CSI)",
    nation: "Abcasia (ABK) / Georgia (GEO)",
    builder: "Cessate il Fuoco sull'Inguri (Ott 1993 · Peacekeeping CSI Mag 1994)",
    description: "Dopo la caduta di Sukhumi (27 set 1993), le forze abcaze controllano l'Abcasia fino al fiume Inguri; dal 14 mag 1994 peacekeeping CSI.",
    type: "heavy",
    color: "#059669",
    coordinates: [
      [41.55, 42.42], [41.72, 42.54], [41.90, 42.66], [42.06, 42.82], [41.88, 43.02],
    ],
    keyForts: [
      { name: "Sukhumi (ABK · 27 Set)", coords: [41.02, 43.00], desc: "Capitale abcasia espugnata dai separatisti nel settembre 1993." },
    ],
    activeSteps: [70, 71, 72, 73, 74, 75, 76],
  },
  {
    id: "angola_unita_huambo_front_1993",
    name: "Fronte Guerra Civile Angola — Huambo UNITA vs. Kuito MPLA (Dic 1993)",
    nation: "Angola (MPLA) / UNITA",
    builder: "Ripresa Guerra Civile · Presa di Huambo (6 Mar 1993)",
    description: "L'UNITA controlla Huambo e circa due terzi dell'interno angolano; l'MPLA mantiene Luanda, Cabinda, la costa e resiste a Kuito assediata.",
    type: "medium",
    color: "#15803d",
    coordinates: [
      [14.20, -6.50], [14.80, -8.80], [14.60, -11.50], [15.10, -13.00], [16.95, -12.38], [16.00, -15.80],
    ],
    keyForts: [
      { name: "Huambo (UNITA · 6 Mar)", coords: [15.73, -12.77], desc: "Espugnata dall'UNITA dopo 55 giorni d'assedio." },
      { name: "Kuito (Assediata MPLA)", coords: [16.94, -12.38], desc: "Roccaforte governativa resistita a un lunghissimo assedio." },
    ],
    activeSteps: [70],
  },
  // --- STEP 71: DICEMBRE 1994 ---
  {
    id: "chechnya_grozny_assault_dec1994",
    name: "Prima Guerra Cecena — Anello d'Assalto su Groznyj (31 Dic 1994)",
    nation: "Federazione Russa (RUS_FED) vs. Ichkeria (ICH)",
    builder: "Offensiva Federale Russa (11–31 Dic 1994)",
    description: "Avanzata corazzata russa convergente su Groznyj da nord, est e ovest nella notte di Capodanno 1994–95; la città NON è ancora caduta al 31 dicembre 1994.",
    type: "heavy",
    color: "#dc2626",
    coordinates: [
      [45.12, 43.45], [45.45, 43.52], [45.88, 43.48], [46.15, 43.30], [45.95, 43.08], [45.45, 43.12],
    ],
    keyForts: [
      { name: "Groznyj (Assalto 31 Dic)", coords: [45.69, 43.32], desc: "Capitale cecena difesa dai combattenti di Dudaev e Maschadov." },
    ],
    activeSteps: [71],
  },
  {
    id: "bosnia_washington_kupres_front_1994",
    name: "Fronte Bosnia 1994 — FBiH (Post-Washington & Kupres) vs. VRS (Tregua Carter)",
    nation: "FBiH (BIH + HVO) vs. Republika Srpska (VRS)",
    builder: "Accordo di Washington (18 Mar) · Op. Cincar (3 Nov) · Tregua Carter (31 Dic 1994)",
    description: "Linea del fronte bosniaca al 31 dicembre 1994 dopo la riconquista di Kupres (HVO+ARBiH, 3 nov) e il ripristino dell'APZB a Velika Kladuša (Op. Pauk, nov–dic).",
    type: "heavy",
    color: "#2563eb",
    coordinates: [
      [15.81, 45.18], [16.32, 44.52], [17.08, 44.18], [17.27, 43.99],
      [17.66, 44.23], [18.15, 44.62], [18.81, 44.87], [18.78, 44.28],
      [18.49, 43.82], [17.98, 42.90], [18.18, 42.68],
    ],
    keyForts: [
      { name: "Kupres (FBiH · 3 Nov 1994)", coords: [17.27, 43.99], desc: "Altopiano riconquistato da HVO+ARBiH (Op. Cincar)." },
      { name: "Velika Kladuša (APZB · Dic)", coords: [15.81, 45.18], desc: "Sacca restaurata da Operazione Pauk." },
    ],
    activeSteps: [71],
  },
  {
    id: "afghanistan_taliban_kandahar_front_1994",
    name: "Fronte dei Talebani — Kandahar & Zabul (Nov–Dic 1994)",
    nation: "Talebani (AFG_TALIBAN) vs. Stato Islamico dell'Afghanistan (AFG)",
    builder: "Offensiva del Mullah Omar (Ott–Dic 1994)",
    description: "Prima fascia di avanzata talebana tra Spin Boldak, Kandahar e Qalat (Zabul); Herat, Helmand e Kabul restano fuori dal controllo talebano al 31 dic 1994.",
    type: "medium",
    color: "#78716c",
    coordinates: [
      [64.75, 31.35], [65.30, 31.95], [66.25, 32.15], [67.35, 32.35], [67.55, 31.85], [66.40, 30.98],
    ],
    keyForts: [
      { name: "Kandahar (5 Nov 1994)", coords: [65.71, 31.62], desc: "Roccaforte originaria dei Talebani (bandiera bianca)." },
      { name: "Spin Boldak (Ott 1994)", coords: [66.40, 31.01], desc: "Valico frontaliero espugnato nell'ottobre 1994." },
    ],
    activeSteps: [71],
  },
  {
    id: "gaza_jericho_anp_perimeter_1994",
    name: "Perimetro Autonomia ANP Gaza–Gerico (Accordo del Cairo · 4 Mag 1994)",
    nation: "Autorità Nazionale Palestinese (PSE) / Israele (ISR)",
    builder: "Accordo Gaza–Gerico (4 Maggio 1994 · Pre-Oslo II 1995)",
    description: "Confine dell'autogoverno iniziale dell'ANP nella Striscia di Gaza (e nell'enclave di Gerico in Cisgiordania); Israele mantiene il controllo militare esterno e il resto della Cisgiordania.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [34.22, 31.32], [34.39, 31.22], [34.56, 31.54], [34.48, 31.60],
    ],
    keyForts: [
      { name: "Gaza (ANP · 1° Lug 1994)", coords: [34.47, 31.50], desc: "Rientro di Yasser Arafat nella Striscia di Gaza." },
      { name: "Gerico (Enclave ANP)", coords: [35.46, 31.87], desc: "Enclave autonoma in Cisgiordania (pre-Oslo II)." },
    ],
    activeSteps: [71],
  },
  // --- STEP 72: DICEMBRE 1995 ---
  {
    id: "bosnia_dayton_iebl_1995",
    name: "IEBL di Dayton — FBiH (~51%) vs. Republika Srpska (~49%) · IFOR (20 Dic 1995)",
    nation: "Bosnia ed Erzegovina (FBiH / RS) · NATO IFOR",
    builder: "Accordi di Dayton (21 Nov / Parigi 14 Dic 1995)",
    description: "Inter-Entity Boundary Line (IEBL) tra Federazione di Bosnia ed Erzegovina (FBiH ~51%, incl. Goražde, Kupres, Bihać, Jajce, Drvar, Sanski Most) e Republika Srpska (RS ~49%, incl. Srebrenica, Žepa, Banja Luka, Mrkonjić Grad). Brčko sospeso ad arbitrato.",
    type: "heavy",
    color: "#2563eb",
    coordinates: [
      [16.30, 45.00], [16.19, 44.97], [16.35, 44.82], [16.56, 44.86],
      [16.77, 44.79], [16.88, 44.54], [16.48, 44.53], [16.44, 44.49],
      [16.88, 44.24], [17.08, 44.06], [17.23, 44.06], [17.29, 44.12],
      [17.19, 44.33], [17.23, 44.45], [17.65, 44.35], [17.95, 44.60],
      [18.61, 44.86], [18.88, 44.68], [18.78, 44.28], [18.49, 43.82],
      [18.98, 43.67], [18.18, 42.68],
    ],
    keyForts: [
      { name: "Brčko (Arbitrato Sospeso)", coords: [18.81, 44.87], desc: "Status rinviato a futuro arbitrato internazionale (Distretto solo 1999–2000)." },
      { name: "Srebrenica (RS · 11 Lug 1995)", coords: [19.30, 44.11], desc: "Caduta alla VRS nel luglio 1995, assegnata alla RS a Dayton." },
    ],
    activeSteps: [72],
  },
  {
    id: "chechnya_mountain_front_1995",
    name: "Fronte Pedemontano Ceceno (Pianure RUS_FED vs. Rilievi ICH · 1995)",
    nation: "Federazione Russa (RUS_FED) vs. Ichkeria (ICH)",
    builder: "Prima Guerra Cecena — Post-Caduta di Groznyj (Mar–Dic 1995)",
    description: "Linea di separazione lungo il piedimonte caucasico tra le pianure/città occupate dalle forze federali russe (Groznyj, Argun, Gudermes, Shali) e le gole montuose meridionali tenute dai separatisti di Dudaev (Vedeno, Shatoy, Itum-Kale).",
    type: "heavy",
    color: "#dc2626",
    coordinates: [
      [44.95, 43.05], [45.45, 43.05], [45.80, 43.06], [46.08, 43.08], [46.45, 43.13],
    ],
    keyForts: [
      { name: "Groznyj (RUS_FED · Gen–Mar)", coords: [45.69, 43.32], desc: "Rovine della capitale conquistate dalle truppe federali." },
      { name: "Vedeno / Shatoy (ICH)", coords: [46.10, 42.97], desc: "Roccaforti montane meridionali dei separatisti ceceni." },
    ],
    activeSteps: [72],
  },
  {
    id: "afghanistan_taliban_herat_kabul_1995",
    name: "Fronte Talebano — Herat, Farah & Assedio di Kabul (Dic 1995)",
    nation: "Talebani (AFG_TALIBAN) vs. Stato Islamico dell'Afghanistan (AFG)",
    builder: "Espansione Talebana 1995 (Caduta di Herat 5 Set)",
    description: "Fronte di contatto al 31 dicembre 1995 tra il blocco meridionale/occidentale controllato dai Talebani (inclusa Herat e Shindand) e il governo Rabbani/Massoud che difende ancora Kabul.",
    type: "medium",
    color: "#78716c",
    coordinates: [
      [60.90, 35.25], [62.50, 35.00], [64.40, 33.90], [66.60, 34.10],
      [68.40, 34.25], [69.05, 34.42], [69.75, 34.15],
    ],
    keyForts: [
      { name: "Herat (Talebani · 5 Set)", coords: [62.20, 34.34], desc: "Principale conquista occidentale dei Talebani nel 1995." },
      { name: "Kabul (Ancora AFG)", coords: [69.17, 34.53], desc: "Assediata da sud/ovest ma difesa da Rabbani e Massoud." },
    ],
    activeSteps: [72],
  },
  {
    id: "palestine_oslo_ii_area_a_1995",
    name: "Perimetro Oslo II — Area A (6 Città ANP + Gaza/Gerico · Hebron Esclusa)",
    nation: "Autorità Nazionale Palestinese (PSE) / Israele (ISR)",
    builder: "Accordo Oslo II (28 Settembre 1995)",
    description: "Estensione dell'autonomia civile e di sicurezza dell'ANP alle 6 città cisgiordane trasferite entro il 27 dicembre 1995 (Jenin, Tulkarem, Nablus, Qalqilya, Betlemme, Ramallah); Hebron resta ancora sotto controllo ISR.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [35.30, 32.46], [35.03, 32.31], [35.26, 32.22], [34.97, 32.19], [35.20, 31.90], [35.20, 31.70],
    ],
    keyForts: [
      { name: "Ramallah (27 Dic 1995)", coords: [35.20, 31.90], desc: "Sesta e ultima città Area A trasferita nel 1995." },
      { name: "Hebron (Ancora ISR)", coords: [35.10, 31.53], desc: "Resta sotto controllo militare israeliano (Protocollo gen 1997)." },
    ],
    activeSteps: [72, 73, 74, 75, 76],
  },
  {
    id: "sri_lanka_vanni_post_riviresa_1995",
    name: "Fronte del Vanni — Post-Operation Riviresa (Jaffna Ripresa Dic 1995)",
    nation: "Sri Lanka (CEY) vs. LTTE",
    builder: "Operation Riviresa (Ott–Dic 1995 · Eelam War III)",
    description: "Dopo la riconquista governativa di Jaffna (2–5 dic 1995), il fronte si arretra nella regione forestale del Vanni (Kilinochchi e Mullaitivu).",
    type: "medium",
    color: "#d97706",
    coordinates: [
      [79.98, 9.25], [80.35, 9.20], [80.78, 9.15],
    ],
    keyForts: [
      { name: "Jaffna (CEY · 5 Dic 1995)", coords: [80.02, 9.66], desc: "Riconquistata dalle forze armate dello Sri Lanka." },
      { name: "Kilinochchi / Vanni (LTTE)", coords: [80.40, 9.38], desc: "Nuova base forestale del movimento LTTE." },
    ],
    activeSteps: [72],
  },
  {
    id: "cenepa_momep_dmz_1995",
    name: "Zona Smilitarizzata MOMEP — Guerra del Cenepa (Ecuador–Perù · 1995)",
    nation: "Ecuador (ECU) / Perù (PRU) · MOMEP",
    builder: "Dichiarazione di Itamaraty (17 Feb 1995)",
    description: "Fascia smilitarizzata di osservazione nella Cordillera del Cóndor (~78 km non demarcati attorno a Tiwinza e Base Sur) istituita dopo il breve conflitto del gennaio–febbraio 1995 (pace definitiva 1998).",
    type: "field",
    color: "#eab308",
    coordinates: [
      [-78.42, -3.65], [-78.27, -3.45], [-78.15, -3.20],
    ],
    keyForts: [
      { name: "Tiwinza / Base Sur", coords: [-78.27, -3.45], desc: "Epicentro degli scontri nella valle del fiume Cenepa." },
    ],
    activeSteps: [72, 73, 74],
  },
  // ==========================================
  // STEP 73 — 31 DICEMBRE 1996 (9 NUOVE LINEE / FRONTE)
  // ==========================================
  {
    id: "afghanistan_taliban_shomali_north_front_1996",
    name: "Fronte Shomali / Salang — Emirato Talebano vs. Alleanza del Nord (1996)",
    nation: "Talebani (AFG_TALIBAN) vs. Alleanza del Nord (AFG)",
    builder: "Caduta di Kabul (27 Set 1996) · Difesa Massoud/Rabbani & Dostum",
    description: "Dopo la conquista talebana di Jalalabad (11 set) e Kabul (26–27 set 1996), la linea del fronte si stabilizza nella piana di Shomali (Parwan) e lungo i passi verso il Panjshir, l'Hazarajat e Mazar-i-Sharif.",
    type: "field",
    color: "#d6d3d1",
    coordinates: [
      [63.20, 35.10], [65.30, 34.95], [67.05, 35.25], [68.85, 35.10], [69.45, 34.95], [70.60, 35.25],
    ],
    keyForts: [
      { name: "Kabul (Caduta 27 Set 1996 · AFG_TALIBAN)", coords: [69.18, 34.53], desc: "Proclamato l'Emirato Islamico dell'Afghanistan (non riconosciuto)." },
      { name: "Piana di Shomali / Bagram (Fronte Attivo)", coords: [69.27, 34.95], desc: "Prima linea tra Talebani e reparti di Ahmad Shah Massoud." },
      { name: "Mazar-i-Sharif (Alleanza del Nord / Dostum)", coords: [67.11, 36.71], desc: "Ancora saldamente tenuta dal gen. Dostum al 31 dic 1996." },
    ],
    activeSteps: [73],
  },
  {
    id: "zaire_first_congo_war_afdl_front_1996",
    name: "Fronte della Prima Guerra del Congo — Corridoio Orientale AFDL (Ott–Dic 1996)",
    nation: "AFDL (Kabila + RPA/UPDF) vs. Repubblica dello Zaire (Mobutu)",
    builder: "Offensiva AFDL lungo i Grandi Laghi (~800 km)",
    description: "Tra ottobre e dicembre 1996 l'AFDL conquista Uvira, Bukavu, Goma (1° nov) e Bunia (dic); Kindu, Kisangani e Lubumbashi restano ancora saldamente in mano allo Zaire di Mobutu.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [28.55, -4.60], [28.25, -2.80], [28.30, -1.20], [28.60, 0.30], [29.55, 1.45], [30.10, 2.95],
    ],
    keyForts: [
      { name: "Uvira & Bukavu (AFDL · Ott 1996)", coords: [28.86, -2.51], desc: "Prime capitali regionali del Sud-Kivu cadute all'AFDL." },
      { name: "Goma (AFDL · 1° Nov 1996)", coords: [29.23, -1.68], desc: "Quartier generale orientale e smantellamento campi rifugiati." },
      { name: "Bunia / Ituri (AFDL · Fine Dic 1996)", coords: [30.25, 1.56], desc: "Limite settentrionale del corridoio orientale AFDL nel 1996." },
    ],
    activeSteps: [73],
  },
  {
    id: "iraq_southern_watch_33n_1996",
    name: "No-Fly Zone Meridionale Iraq Estesa al 33°N (Desert Strike · Set 1996)",
    nation: "USA / Regno Unito (Op. Southern Watch) vs. Iraq (IRQ)",
    builder: "Estensione dal 32° al 33° Parallelo Nord (3–4 Set 1996)",
    description: "In risposta all'incursione irachena a Erbil (31 ago), Stati Uniti e Regno Unito estendono l'interdizione aerea meridionale fino al 33° parallelo nord, alle porte di Baghdad.",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [38.90, 33.00], [42.00, 33.00], [44.40, 33.00], [46.20, 33.00],
    ],
    keyForts: [
      { name: "Limite 33°N (Porte Sud di Baghdad)", coords: [44.40, 33.00], desc: "Nuovo confine settentrionale della NFZ meridionale dal 3–4 set 1996." },
    ],
    activeSteps: [73, 74, 75, 76],
  },
  {
    id: "iraq_kurdistan_kdp_puk_line_1996",
    name: "Linea di Separazione Curda KDP–PUK (Post-Erbil · Autunno 1996)",
    nation: "KDP (Erbil / Dohuk) vs. PUK (Sulaymaniyah)",
    builder: "Scissione del Kurdistan Iracheno (31 Ago – Ott 1996)",
    description: "Dopo l'intervento iracheno chiamato dal KDP a Erbil (31 ago) e la riconquista PUK di Sulaymaniyah (set–ott), la regione curda è divisa de facto in due amministrazioni rivali sotto la NFZ 36°N.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [44.10, 35.65], [44.65, 36.05], [45.05, 36.50],
    ],
    keyForts: [
      { name: "Erbil (KDP · 31 Ago 1996)", coords: [44.01, 36.19], desc: "Controllata dal KDP di Masoud Barzani dopo il ritiro delle truppe irachene." },
      { name: "Sulaymaniyah (PUK · Set–Ott 1996)", coords: [45.44, 35.56], desc: "Riconquistata dal PUK di Jalal Talabani." },
    ],
    activeSteps: [73, 74, 75, 76],
  },
  {
    id: "croatia_untaes_zone_1996",
    name: "Zona Transitoria ONU UNTAES — Slavonia Orientale & Baranja (Ris. 1037 · 1996)",
    nation: "UNTAES (ONU) · Croazia (HRV_REP) ↔ Autorità Serbe Locali",
    builder: "Risoluzione CdS ONU 1037 (15 Gen 1996)",
    description: "Fascia danubiana di Vukovar, Ilok e Beli Manastir posta sotto amministrazione transitoria ONU fino al trasferimento definitivo alla Croazia del 15 gennaio 1998.",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [18.45, 45.80], [18.70, 45.55], [18.92, 45.35], [19.15, 45.18], [19.37, 45.20],
    ],
    keyForts: [
      { name: "Vukovar (QG UNTAES · Gen. Klein)", coords: [19.00, 45.35], desc: "Sede dell'amministrazione transitoria ONU." },
    ],
    activeSteps: [73, 74],
  },
  {
    id: "bosnia_dayton_iebl_sfor_1996",
    name: "IEBL di Dayton — Sarajevo Riunificata & NATO SFOR (20 Dic 1996)",
    nation: "NATO (SFOR) · FBiH (BIH) vs. Republika Srpska (SRPSKA)",
    builder: "Adeguamenti Dayton Feb–Mar 1996 & Subentro SFOR (20 Dic 1996)",
    description: "Linea inter-entità (IEBL) dopo il passaggio dei sobborghi serbi di Sarajevo alla FBiH e di Mrkonjić Grad alla RS (Brčko ancora sospeso ad arbitrato). Dal 20 dicembre la missione NATO SFOR sostituisce IFOR.",
    type: "field",
    color: "#60a5fa",
    coordinates: [
      [16.30, 45.00], [16.19, 44.97], [16.35, 44.82], [16.56, 44.86],
      [16.77, 44.79], [16.88, 44.54], [16.48, 44.53], [16.44, 44.49],
      [16.88, 44.24], [17.08, 44.06], [17.23, 44.06], [17.29, 44.12],
      [17.19, 44.33], [17.23, 44.45], [17.65, 44.35], [18.10, 44.55],
      [18.80, 44.88], [18.95, 44.35], [18.60, 43.90], [18.30, 43.55],
      [18.45, 42.90],
    ],
    keyForts: [
      { name: "Sarajevo (Riunificata Feb–Mar 1996 · FBiH)", coords: [18.41, 43.86], desc: "Grbavica, Ilidža, Vogošća, Ilijaš e Hadžići passano alla FBiH." },
      { name: "Brčko (Arbitrato Sospeso)", coords: [18.81, 44.87], desc: "Temporaneamente gestita da RS in attesa del lodo arbitrale." },
    ],
    activeSteps: [73, 74, 75, 76],
  },
  {
    id: "cambodia_anlong_veng_kr_front_1996",
    name: "Ridotto Residuo Khmer Rossi ad Anlong Veng (Post-Defezione Pailin Ago 1996)",
    nation: "Regno di Cambogia (CAM) vs. Khmer Rossi Residui (CAM_DK)",
    builder: "Scissione di Ieng Sary a Pailin (Ago 1996)",
    description: "Con il passaggio di Pailin e Phnom Malai a Phnom Penh (ago–set 1996), la fazione irriducibile di Pol Pot e Ta Mok resta confinata sulle alture di Anlong Veng (Oddar Meanchey).",
    type: "field",
    color: "#991b1b",
    coordinates: [
      [103.50, 14.20], [104.10, 14.25], [104.70, 14.15],
    ],
    keyForts: [
      { name: "Anlong Veng (Pol Pot / Ta Mok)", coords: [104.08, 14.23], desc: "Ultima roccaforte dei Khmer Rossi dopo la perdita di Pailin." },
    ],
    activeSteps: [73, 74],
  },
  {
    id: "sri_lanka_vanni_sath_jaya_1996",
    name: "Fronte del Vanni — Post-Operation Sath Jaya (Kilinochchi 29 Set 1996)",
    nation: "Sri Lanka (CEY) vs. LTTE (Vanni)",
    builder: "Caduta Mullaitivu (Lug) & Riconquista Kilinochchi (29 Set 1996)",
    description: "Colombo consolida la penisola di Jaffna e riprende Kilinochchi, mentre le Tigri Tamil mantengono il controllo di Mullaitivu e delle giungle interne del Vanni.",
    type: "field",
    color: "#f97316",
    coordinates: [
      [80.05, 9.20], [80.42, 9.35], [80.80, 9.26],
    ],
    keyForts: [
      { name: "Kilinochchi (CEY · 29 Set 1996)", coords: [80.40, 9.38], desc: "Riconquistata nell'Operation Sath Jaya." },
      { name: "Mullaitivu (LTTE · Lug 1996)", coords: [80.81, 9.27], desc: "Base governativa caduta in mano alle Tigri Tamil." },
    ],
    activeSteps: [73],
  },
  {
    id: "taiwan_strait_third_crisis_1996",
    name: "Terza Crisi dello Stretto di Taiwan — Test Missilistici & Portaerei USA (Mar 1996)",
    nation: "Cina RPC (PRC) ↔ Taiwan / ROC (CHI) & US 7th Fleet",
    builder: "Esercitazioni EPL (Mar 1996) · 1ª Elezione Diretta ROC (23 Mar)",
    description: "Al culmine delle esercitazioni missilistiche cinesi nel marzo 1996 attorno a Keelung e Kaohsiung, gli Stati Uniti schierano due gruppi portaerei nello Stretto garantendo lo svolgimento della prima elezione presidenziale diretta a Taiwan.",
    type: "field",
    color: "#3b82f6",
    coordinates: [
      [119.50, 25.35], [119.30, 23.80], [119.80, 22.30],
    ],
    keyForts: [
      { name: "Taipei (Lee Teng-hui · 23 Mar 1996)", coords: [121.56, 25.03], desc: "Prima elezione presidenziale diretta nella storia della ROC." },
    ],
    activeSteps: [73],
  },
  // ==========================================
  // STEP 74 — 31 DICEMBRE 1997 (7 NUOVE LINEE / FRONTE)
  // ==========================================
  {
    id: "afghanistan_mazar_shomali_front_1997",
    name: "Fronte Mazar-i-Sharif / Kunduz / Shomali — Talebani vs. Alleanza del Nord (1997)",
    nation: "Talebani (AFG_TALIBAN) vs. Alleanza del Nord (AFG)",
    builder: "Contrattacco a Mazar-i-Sharif (Mag 1997) & Scontri Piana di Shomali",
    description: "Dopo il breve ingresso e la sanguinosa espulsione dei Talebani da Mazar-i-Sharif (24–28 mag), l'Alleanza del Nord (Dostum, Massoud, Rabbani, Hazarajat) mantiene ~30–35% del Paese mentre i Talebani controllano Kabul, Herat, Kandahar e Jalalabad (bandiera Shahada dal 27 ott).",
    type: "field",
    color: "#111827",
    coordinates: [
      [63.20, 35.10], [65.30, 34.95], [67.05, 35.25], [68.85, 35.10], [69.45, 34.95], [70.60, 35.25],
    ],
    keyForts: [
      { name: "Mazar-i-Sharif (Alleanza del Nord · Mag–Dic 1997)", coords: [67.11, 36.71], desc: "Respinti i Talebani a maggio; rientro di Dostum a settembre." },
      { name: "Kabul (AFG_TALIBAN_1997 · Shahada 27 Ott)", coords: [69.18, 34.53], desc: "Riconosciuta solo da PAK, SAU ed ARE." },
    ],
    activeSteps: [74],
  },
  {
    id: "hebron_protocol_h1_h2_1997",
    name: "Protocollo di Hebron — Divisione H1 (ANP ~80%) / H2 (ISR ~20%)",
    nation: "ANP (PSE) ↔ Israele (ISR)",
    builder: "Protocollo di Hebron (15–17 Gennaio 1997)",
    description: "Linea di separazione interna nella città di Hebron (Al-Khalil): H1 (~80%) passa all'Autorità Nazionale Palestinese; H2 (~20%, Città Vecchia, Tomba dei Patriarchi e insediamenti) resta sotto controllo militare israeliano.",
    type: "field",
    color: "#22c55e",
    coordinates: [
      [35.08, 31.54], [35.10, 31.53], [35.12, 31.52],
    ],
    keyForts: [
      { name: "Hebron H1 / H2 (15–17 Gen 1997)", coords: [35.10, 31.53], desc: "Città divisa tra amministrazione ANP (H1) e sicurezza IDF (H2)." },
    ],
    activeSteps: [74],
  },
  {
    id: "comoros_anjouan_moheli_secession_1997",
    name: "Crisi Separatista delle Comore — Anjouan & Mohéli vs. Moroni (Ago 1997)",
    nation: "Anjouan & Mohéli (COM_ANJ) vs. Comore (COM)",
    builder: "Secessioni Unilaterali (3 & 11 Agosto 1997)",
    description: "Dopo la secessione unilaterale di Anjouan (3 ago) e Mohéli (11 ago) e il fallito sbarco governativo di settembre, il governo di Moroni controlla solo Grande Comore (bandiera COM_1996 ancora vigente pre-feb 1998).",
    type: "field",
    color: "#ea580c",
    coordinates: [
      [43.45, -11.95], [43.75, -12.10], [44.22, -12.18],
    ],
    keyForts: [
      { name: "Mutsamudu (Anjouan · 3 Ago 1997)", coords: [44.40, -12.17], desc: "Centro della secessione comoriana." },
      { name: "Fomboni (Mohéli · 11 Ago 1997)", coords: [43.74, -12.28], desc: "Seconda isola ribelle dell'arcipelago." },
    ],
    activeSteps: [74],
  },
  {
    id: "sierra_leone_afrc_ecomog_1997",
    name: "Fronte Sierra Leone — Giunta AFRC/RUF (Freetown) vs. ECOMOG (Lungi)",
    nation: "Giunta AFRC/RUF (SLE) vs. ECOMOG (ECOWAS)",
    builder: "Colpo di Stato del 25 Maggio 1997",
    description: "Dopo il golpe del magg. Johnny Paul Koroma, la giunta AFRC/RUF controlla Freetown e gran parte dell'entroterra sotto embargo ONU/ECOWAS, mentre l'ECOMOG difende l'aeroporto di Lungi e il confine guineano.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [-13.28, 8.62], [-13.10, 8.58], [-12.60, 8.85], [-11.50, 9.20],
    ],
    keyForts: [
      { name: "Freetown (AFRC/RUF)", coords: [-13.23, 8.48], desc: "Capitale sotto giunta Koroma." },
      { name: "Lungi (ECOMOG)", coords: [-13.20, 8.62], desc: "Testa di ponte ECOWAS a nord dell'estuario." },
    ],
    activeSteps: [74],
  },
  {
    id: "sri_lanka_jaya_sikurui_a9_1997",
    name: "Fronte del Vanni — Operation Jaya Sikurui sull'Arteria A9 (Mag–Dic 1997)",
    nation: "Sri Lanka (CEY) vs. LTTE",
    builder: "Offensiva Governativa su Strada A9 (1997)",
    description: "Logorante offensiva governativa per riaprire il corridoio stradale A9 attraverso il Vanni verso Jaffna; pesanti combattimenti senza sfondamento decisivo al 31 dic 1997.",
    type: "field",
    color: "#f97316",
    coordinates: [
      [80.10, 8.95], [80.49, 8.95], [80.82, 9.10],
    ],
    keyForts: [
      { name: "Vavuniya / Arteria A9 (Jaya Sikurui)", coords: [80.49, 8.95], desc: "Linea di attacco governativa nel Vanni." },
    ],
    activeSteps: [74],
  },
  {
    id: "albania_operation_alba_1997",
    name: "Area Operazione Alba — Stabilizzazione Albania Meridionale (Apr–Ago 1997)",
    nation: "Forza Multinazionale Alba (ITA) ↔ Albania (ALB)",
    builder: "Crisi Piramidi Finanziarie & Mandato ONU (15 Apr–12 Ago 1997)",
    description: "Asse di schieramento della missione multinazionale a guida italiana da Durazzo/Tirana verso Valona, Argirocastro e Saranda per ristabilire l'ordine e consentire le elezioni di giugno–luglio.",
    type: "field",
    color: "#0ea5e9",
    coordinates: [
      [19.45, 41.32], [19.49, 40.47], [20.14, 40.07], [20.00, 39.87],
    ],
    keyForts: [
      { name: "Valona (Epicentro Rivolta)", coords: [19.49, 40.47], desc: "Principale snodo controllato dai comitati armati nel sud." },
    ],
    activeSteps: [74],
  },
  {
    id: "congo_brazzaville_1997",
    name: "Asse Guerra Civile Congo-Brazzaville (Pointe-Noire ↔ Brazzaville · 1997)",
    nation: "Cobras (Sassou Nguesso) + Angola (AGO) vs. Cocoyes (Lissouba)",
    builder: "Seconda Guerra Civile Congolese (5 Giu–15 Ott 1997)",
    description: "Intervento militare angolano da Cabinda su Pointe-Noire e battaglia finale per Brazzaville (15 ott), con il ritorno al potere di Denis Sassou Nguesso (25 ott).",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [11.86, -4.77], [13.50, -4.45], [15.27, -4.27],
    ],
    keyForts: [
      { name: "Brazzaville (Presa 15 Ott 1997)", coords: [15.27, -4.27], desc: "Capitale conquistata dai Cobras sostenuti dall'Angola." },
      { name: "Pointe-Noire (Intervento AGO)", coords: [11.86, -4.77], desc: "Porto petrolifero occupato da truppe angolane." },
    ],
    activeSteps: [74],
  },
  {
    id: "kosovo_war_uck_kvm_front_1998",
    name: "Guerra del Kosovo — Sacche UÇK & Missione OSCE KVM (Mar–Dic 1998)",
    nation: "RFJ / Serbia (`FRY` · VJ/MUP) vs. Esercito di Liberazione del Kosovo (`UÇK` / `KLA`)",
    builder: "Offensiva Estiva Serba & Accordo Holbrooke–Milošević (13 Ott 1998)",
    description: "Dopo l'attacco a Prekaz (5–7 mar 1998), la guerriglia degenera in guerra aperta. Al 31 dic la RFJ controlla Priština e le principali direttrici stradali mentre l'UÇK mantiene sacche rurali (Drenica, Podujevo, Dukagjini, Nerodime); scontri a Podujevo a fine dicembre. Osservatori disarmati OSCE KVM e sorveglianza aerea NATO Eagle Eye (pre-Račak gen 1999 & pre-Allied Force mar 1999).",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [20.28, 42.52], [20.66, 42.45], [20.85, 42.68], [21.19, 42.91], [21.02, 42.42], [20.72, 42.38],
    ],
    keyForts: [
      { name: "Prekaz / Drenica (5–7 Mar 1998)", coords: [20.90, 42.75], desc: "Epicentro dell'esplosione della Guerra del Kosovo." },
      { name: "Podujevo (Scontri Dic 1998)", coords: [21.19, 42.91], desc: "Gravi scontri a fine dicembre lungo la direttrice verso la Serbia." },
      { name: "Priština (Controllo RFJ · HQ OSCE KVM)", coords: [21.16, 42.66], desc: "Sede della missione disarmata di verifica OSCE KVM." },
    ],
    activeSteps: [75],
  },
  {
    id: "drc_second_congo_war_front_1998",
    name: "Seconda Guerra del Congo — Fronte RCD / RPA / UPDF vs. RDC & SADC (Ago–Dic 1998)",
    nation: "Ribelli `RCD` (+ Ruanda `RPA` / Uganda `UPDF`) vs. Governo `COD` (+ `AGO`, `ZWE`, `NAM`, `TCD`)",
    builder: "Insurrezione del 2 Agosto 1998 & Intervento SADC",
    description: "Linea del fronte che spacca la Repubblica Democratica del Congo dopo la caduta di Goma, Bukavu, Kisangani (23 ago), Bunia, Kindu (ott) e del Katanga nord-orientale (Kalemie, Kabalo). Il ponte aereo su Kitona viene fermato alle porte di Kinshasa ad agosto; prime teste di ponte MLC nel nord Équateur (Gbadolite cade solo nel lug 1999).",
    type: "field",
    color: "#d97706",
    coordinates: [
      [21.50, 2.80], [23.80, 1.50], [24.60, 0.20], [25.10, -2.50], [25.60, -5.50], [26.80, -7.80], [29.20, -8.20], [30.60, -8.30],
    ],
    keyForts: [
      { name: "Goma (Quartier Generale RCD · 2 Ago 1998)", coords: [29.22, -1.68], desc: "Centro politico-militare della ribellione RCD sostenuta da Kigali." },
      { name: "Kisangani (Caduta 23 Ago 1998)", coords: [25.20, 0.52], desc: "Snodo strategico sul fiume Congo preso da RCD/RPA/UPDF." },
      { name: "Kalemie (Katanga NE · RCD)", coords: [29.19, -5.94], desc: "Porto sul Lago Tanganica in mano ribelle." },
      { name: "Kindu (Caduta Ott 1998)", coords: [25.92, -2.95], desc: "Capoluogo del Maniema conquistato ad ottobre." },
    ],
    activeSteps: [75],
  },
  {
    id: "eritrea_ethiopia_badme_zalambessa_front_1998",
    name: "Guerra di Confine Eritrea–Etiopia — Fronti di Badme, Zalambessa & Bure (Mag–Dic 1998)",
    nation: "Stato di Eritrea (`ERI`) vs. Repubblica Federale Democratica d'Etiopia (`ETH`)",
    builder: "Scontri di Badme (6–12 Mag 1998) & Stallo di Trincea",
    description: "Dopo gli scontri per Badme (6–12 mag) e i raid aerei su Macallè e Asmara (5 giu), il fronte si congela in trincea lungo Badme, Zalambessa e Bure con l'Eritrea che detiene Badme e Zalambessa al 31 dic 1998 (pre-Operation Sunset feb 1999).",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [37.82, 14.72], [38.60, 14.55], [39.38, 14.52], [40.90, 13.60], [42.18, 12.60],
    ],
    keyForts: [
      { name: "Badme (Eritrea · Mag–Dic 1998)", coords: [37.82, 14.72], desc: "Cittadina contesa tenuta dall'Eritrea fino al feb 1999." },
      { name: "Zalambessa (Fronte Centrale)", coords: [39.38, 14.52], desc: "Settore di trincea sull'altopiano tigrino." },
      { name: "Bure (Direttrice Assab)", coords: [42.18, 12.60], desc: "Fronte orientale a difesa del porto di Assab." },
    ],
    activeSteps: [75],
  },
  {
    id: "afghanistan_taliban_ne_front_1998",
    name: "Fronte Nord-Orientale Afghanistan — Talebani (~85%) vs. Alleanza del Nord (Ago–Dic 1998)",
    nation: "Emirato Islamico dell'Afghanistan (`AFG_TALIBAN`) vs. Fronte Unito / Alleanza del Nord (`AFG`)",
    builder: "Caduta di Mazar-i-Sharif (8 Ago) e Bamyan (13 Set 1998)",
    description: "Dopo le conquiste talebane del nord e dell'Hazarajat, il Fronte Unito (seggio ONU) è ridotto alla roccaforte nord-orientale tra Panjshir, Taloqan (riconquistata da Massoud in ottobre) e Badakhshan.",
    type: "field",
    color: "#15803d",
    coordinates: [
      [68.78, 36.73], [69.25, 36.74], [69.40, 35.85], [69.20, 35.15], [69.70, 34.95], [70.60, 35.30],
    ],
    keyForts: [
      { name: "Taloqan (Ripresa da Massoud Ott 1998)", coords: [69.53, 36.74], desc: "Roccaforte strategica del Takhar contesa ad agosto–ottobre." },
      { name: "Panjshir (HQ Alleanza del Nord)", coords: [69.79, 35.44], desc: "Valle fortificata di Ahmad Shah Massoud." },
    ],
    activeSteps: [75],
  },
  {
    id: "sierra_leone_ruf_advance_1998",
    name: "Sierra Leone — Controffensiva RUF/AFRC su Kono, Makeni & Porte di Freetown (Dic 1998)",
    nation: "Governo Sierra Leone (`SLE` · Kabbah) & `ECOMOG` vs. `RUF` / `AFRC`",
    builder: "Controffensiva RUF Dicembre 1998 (Pre-Assalto 6 Gen 1999)",
    description: "Cacciata la giunta da Freetown (feb 1998), a dicembre i ribelli RUF/AFRC riconquistano Koidu (Kono) e Makeni avanzando fino alla periferia orientale di Freetown (assalto al centro il 6 gen 1999).",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [-10.97, 8.64], [-11.50, 8.75], [-12.04, 8.88], [-12.60, 8.60], [-13.10, 8.45],
    ],
    keyForts: [
      { name: "Koidu / Kono (Distretto Diamanti)", coords: [-10.97, 8.64], desc: "Area mineraria ripresa dal RUF a dicembre 1998." },
      { name: "Makeni (Caduta Dic 1998)", coords: [-12.04, 8.88], desc: "Snodo centrale sulla via verso la capitale." },
    ],
    activeSteps: [75],
  },
  {
    id: "angola_lusaka_collapse_front_1998",
    name: "Angola — Collasso Protocollo di Lusaka & Altopiano Centrale (Dic 1998)",
    nation: "Governo Angola (`AGO` · MPLA) vs. `UNITA` (Jonas Savimbi)",
    builder: "Ripresa Guerra Civile Aperta (Dicembre 1998)",
    description: "Con il crollo definitivo del Protocollo di Lusaka, riprendono pesanti combattimenti nell'altopiano centrale attorno a Kuito e Huambo mentre l'UNITA mantiene Bailundo e Andulo.",
    type: "field",
    color: "#ea580c",
    coordinates: [
      [15.65, -12.20], [16.25, -12.05], [16.95, -11.95], [17.10, -12.40], [16.85, -12.65],
    ],
    keyForts: [
      { name: "Bailundo (Roccaforte UNITA)", coords: [15.86, -12.20], desc: "Quartier generale politico-militare di Savimbi." },
      { name: "Kuito (Combattimenti Dic 1998)", coords: [16.94, -12.38], desc: "Capoluogo del Bié nuovamente sotto fuoco." },
    ],
    activeSteps: [75],
  },
  {
    id: "guinea_bissau_civil_war_front_1998",
    name: "Guinea-Bissau — Perimetro di Bissau (Rivolta Gen. Mané vs. Vieira · Giu–Dic 1998)",
    nation: "Pres. Vieira (`GNB` + Senegal/Guinea) vs. Giunta Militare Gen. Ansumane Mané",
    builder: "Scoppio Guerra Civile (7 Giu 1998) & Tregua di Abuja (1° Nov)",
    description: "La rivolta militare del gen. Mané divide Bissau e il Paese; nonostante la tregua firmata ad Abuja il 1° novembre, il territorio resta frammentato sul terreno.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [-15.72, 11.92], [-15.58, 11.93], [-15.46, 11.84], [-15.55, 11.77],
    ],
    keyForts: [
      { name: "Bissau (Fronte Urbano)", coords: [-15.59, 11.86], desc: "Capitale divisa tra forze lealiste/senegalesi e ribelli." },
    ],
    activeSteps: [75],
  },
  {
    id: "colombia_zona_distension_1998",
    name: "Colombia — Zona de Distensión (San Vicente del Caguán · 7 Nov 1998)",
    nation: "Repubblica di Colombia (`COL` · Pres. Pastrana) / Area Smilitarizzata Colloqui `FARC`",
    builder: "Decreto Governativo 7 Novembre 1998 (~42.000 km²)",
    description: "Area smilitarizzata istituita tra Caquetá e Meta attorno a San Vicente del Caguán per avviare i colloqui di pace con le FARC-EP.",
    type: "heavy",
    color: "#0ea5e9",
    coordinates: [
      [-74.95, 2.75], [-73.70, 2.70], [-73.45, 1.85], [-74.30, 1.55], [-75.15, 2.05], [-74.95, 2.75],
    ],
    keyForts: [
      { name: "San Vicente del Caguán", coords: [-74.77, 2.11], desc: "Sede dei colloqui di pace e fulcro della Zona de Distensión." },
    ],
    activeSteps: [75],
  },
  {
    id: "sri_lanka_vanni_kilinochchi_1998",
    name: "Sri Lanka — Fronte del Vanni Post-Jaya Sikurui (Kilinochchi / Mankulam · Dic 1998)",
    nation: "Governo Sri Lanka (`CEY` · SLA) vs. `LTTE`",
    builder: "Riconquista LTTE di Kilinochchi (Set) & Fine Jaya Sikurui (Dic 1998)",
    description: "A fine settembre 1998 l'LTTE riprende Kilinochchi mentre l'esercito occupa Mankulam; a dicembre Colombo chiude Operation Jaya Sikurui mantenendo Jaffna.",
    type: "field",
    color: "#a855f7",
    coordinates: [
      [80.15, 9.35], [80.40, 9.38], [80.70, 9.25], [80.60, 9.10], [80.40, 9.12],
    ],
    keyForts: [
      { name: "Kilinochchi (LTTE · Fine Set 1998)", coords: [80.40, 9.38], desc: "Riconquistata dalle Tigri Tamil nell'operazione Unceasing Waves II." },
      { name: "Mankulam (SLA)", coords: [80.45, 9.13], desc: "Nodo stradale sulla A9 conquistato dall'esercito governativo." },
    ],
    activeSteps: [75],
  },
  // ── STEP 76 (31 DIC 1999) — FRONTI CHIUSURA XX SECOLO ──────────────────────
  {
    id: "kosovo_ibar_mitrovica_1999",
    name: "Linea del Fiume Ibar — Mitrovica Nord (UNMIK / KFOR)",
    nation: "UNMIK / NATO KFOR vs. Enclave Serba Nord (RFJ de jure)",
    builder: "Risoluzione ONU 1244 (10 Giu 1999) & Accordo di Kumanovo",
    description: "Dopo i 78 giorni di Operation Allied Force e il ritiro VJ/MUP, il Kosovo è amministrato da UNMIK con forza KFOR. Il ponte sull'Ibar a Mitrovica resta il punto più teso di separazione de facto con il nord serbo.",
    type: "field",
    color: "#60a5fa",
    coordinates: [
      [20.52, 42.93], [20.72, 42.89], [20.87, 42.89], [21.02, 42.96], [21.14, 43.05],
    ],
    keyForts: [
      { name: "Mitrovica — Ponte sull'Ibar (Dic 1999)", coords: [20.87, 42.89], desc: "Separazione de facto tra la comunità albanese a sud e la maggioranza serba a nord." },
      { name: "Priština / Aeroporto di Slatina", coords: [21.04, 42.57], desc: "Sede UNMIK (Bernard Kouchner) e arrivo dei paracadutisti russi l'11–12 giu." },
    ],
    activeSteps: [76],
  },
  {
    id: "chechnya_grozny_siege_1999",
    name: "Assedio e Battaglia di Grozny — Fronte Cecenia Meridionale (Dic 1999)",
    nation: "Federazione Russa vs. Repubblica Cecena di Ichkeria (ICH)",
    builder: "Seconda Guerra Cecena (1° Ott – 31 Dic 1999)",
    description: "Le forze federali russe hanno ripreso il nord del Terek, Gudermes, Argun e Shali. Al 31 dicembre 1999 infuria la sanguinosa Battaglia di Grozny (cadrà solo a inizio febbraio 2000), mentre ICH resiste nei rilievi meridionali.",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [45.10, 43.18], [45.45, 43.25], [45.69, 43.32], [46.02, 43.24], [46.45, 43.16],
    ],
    keyForts: [
      { name: "Grozny (Battaglia Urbana in Corso · 31 Dic 1999)", coords: [45.69, 43.32], desc: "Assediata dai federali russi; ancora non caduta (cadrà a inizio feb 2000)." },
      { name: "Vedeno / Shatoy (Rilievi ICH)", coords: [46.10, 42.97], desc: "Valli montuose meridionali ancora difese dai separatisti ceceni." },
    ],
    activeSteps: [76],
  },
  {
    id: "drc_lusaka_four_way_1999",
    name: "Fronte 4-Way RDC — Accordo di Lusaka & MONUC (Dic 1999)",
    nation: "COD (Kabila/SADC) vs. RCD-Goma (RWA), RCD-ML (UGA) & MLC (UGA)",
    builder: "Accordo di Lusaka (10 Lug 1999) & Ris. ONU 1279 (30 Nov)",
    description: "Linea di cessate il fuoco che cristallizza la spaccatura della RDC tra governo Kinshasa, RCD-Goma (Goma/Bukavu/Kindu/Kisangani/NE Katanga), RCD-ML (Bunia/Ituri) e MLC (nord Équateur/Gbadolite).",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [18.70, 1.65], [20.50, 1.85], [22.80, 1.72], [24.20, 0.25], [24.55, -2.10], [25.10, -5.05], [26.80, -7.85], [29.40, -8.35],
    ],
    keyForts: [
      { name: "Gbadolite (MLC · Presa Lug 1999)", coords: [21.00, 4.28], desc: "Quartier generale di Jean-Pierre Bemba nel nord dell'Équateur." },
      { name: "Kisangani (RCD-Goma · Scontri RPA–UPDF Ago 1999)", coords: [25.19, 0.52], desc: "Teatro di scontri diretti tra gli eserciti di Ruanda e Uganda ad agosto." },
      { name: "Bunia / Ituri (RCD-ML)", coords: [30.25, 1.56], desc: "Nuova base nord-orientale della fazione RCD-ML sostenuta dall'Uganda." },
    ],
    activeSteps: [76],
  },
  {
    id: "timor_east_untaet_1999",
    name: "Confine Timor Est — Amministrazione Transitoria UNTAET / INTERFET",
    nation: "UNTAET / INTERFET (AST) vs. Timor Occidentale (IDN)",
    builder: "Referendum 30 Ago 1999 · Ris. ONU 1272 (25 Ott 1999)",
    description: "Presidio lungo la linea di frontiera tra Timor Est sotto amministrazione transitoria ONU (UNTAET, Dili) e il Timor Occidentale indonesiano (Kupang/Atambua).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [124.95, -9.45], [125.10, -9.05], [125.18, -8.90], [124.97, -8.95],
    ],
    keyForts: [
      { name: "Dili (QG UNTAET / INTERFET)", coords: [125.57, -8.56], desc: "Capitale dell'amministrazione transitoria ONU fino al 20 maggio 2002." },
    ],
    activeSteps: [76],
  },
  {
    id: "kargil_loc_restored_1999",
    name: "Linea di Controllo (LoC) — Settore Kargil Ripristinato (Lug 1999)",
    nation: "India (Operation Vijay) vs. Pakistan",
    builder: "Guerra di Kargil (Mag – 26 Lug 1999)",
    description: "Dopo i combattimenti alpini a Kargil, Dras e Batalik, il 26 luglio 1999 viene integralmente ripristinata la precedente Linea di Controllo senza modifiche territoriali permanenti.",
    type: "medium",
    color: "#f97316",
    coordinates: [
      [75.40, 34.42], [75.78, 34.48], [76.13, 34.56], [76.45, 34.58], [76.85, 34.62],
    ],
    keyForts: [
      { name: "Kargil / Tololing / Tiger Hill", coords: [76.13, 34.56], desc: "Cime alpine riconquistate dall'India nell'Operation Vijay." },
    ],
    activeSteps: [76],
  },
  {
    id: "eritrea_ethiopia_badme_1999",
    name: "Fronte Eritrea–Etiopia Post-Operation Sunset (Badme ETH / Zalambessa ERI)",
    nation: "Etiopia (ETH) vs. Eritrea (ERI)",
    builder: "Operation Sunset (23–26 Feb 1999)",
    description: "Al 31 dicembre 1999 l'Etiopia controlla nuovamente Badme mentre l'Eritrea conserva Zalambessa e le difese sul fronte di Bure (offensiva finale solo nel maggio 2000).",
    type: "medium",
    color: "#eab308",
    coordinates: [
      [37.80, 14.73], [38.30, 14.62], [38.90, 14.52], [39.38, 14.51], [42.20, 12.60],
    ],
    keyForts: [
      { name: "Badme (Ripresa da ETH · Feb 1999)", coords: [37.80, 14.73], desc: "Riconquistata dall'Etiopia durante l'Operation Sunset." },
      { name: "Zalambessa (Ancora ERI · Dic 1999)", coords: [39.38, 14.51], desc: "Conservata dall'Eritrea fino all'offensiva etiope del maggio 2000." },
    ],
    activeSteps: [76],
  },
  {
    id: "angola_bailundo_jamba_1999",
    name: "Offensiva Governativa FAA — Caduta Roccaforti UNITA (Ott–Dic 1999)",
    nation: "Angola (FAA / MPLA) vs. UNITA",
    builder: "Campagna FAA Altopiano Centrale & Cuando Cubango (1999)",
    description: "Le forze governative angolane espugnano Bailundo e Andulo (ott) e il quartier generale storico di Jamba (fine dic), costringendo l'UNITA alla guerriglia mobile.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [15.86, -12.19], [16.70, -11.48], [18.50, -13.60], [20.40, -15.60], [22.62, -17.39],
    ],
    keyForts: [
      { name: "Bailundo & Andulo (Cadute Ott 1999)", coords: [15.86, -12.19], desc: "Storiche capitali politiche e logistiche UNITA nell'altopiano centrale." },
      { name: "Jamba (Caduta Fine Dic 1999)", coords: [22.62, -17.39], desc: "Ex quartier generale storico di Jonas Savimbi nel Cuando Cubango." },
    ],
    activeSteps: [76],
  },
  {
    id: "lebanon_security_zone_post_jezzine_1999",
    name: "Fascia di Sicurezza Libano Meridionale (Post-Evacuazione Jezzine Giu 1999)",
    nation: "Israele / SLA vs. Esercito Libanese / Hezbollah",
    builder: "Evacuazione SLA di Jezzine (1–3 Giu 1999)",
    description: "Evacuata l'enclave cristiana di Jezzine (LBJA -> LEB), Israele e SLA mantengono ancora la principale Fascia di Sicurezza meridionale (LBNA) fino al ritiro del maggio 2000.",
    type: "medium",
    color: "#0ea5e9",
    coordinates: [
      [35.12, 33.24], [35.35, 33.36], [35.58, 33.42], [35.79, 33.36],
    ],
    keyForts: [
      { name: "Jezzine (Ripresa LEB · Giu 1999)", coords: [35.58, 33.54], desc: "Evacuata dall'SLA il 1°–3 giugno 1999." },
      { name: "Marjayoun / Khiam (Ancora ISR/SLA)", coords: [35.59, 33.36], desc: "Nucleo residuo della Fascia di Sicurezza fino al maggio 2000." },
    ],
    activeSteps: [76],
  },
  {
    id: "sri_lanka_vanni_1999",
    name: "Fronte Vanni — Offensiva LTTE Unceasing Waves III (Nov 1999)",
    nation: "Sri Lanka (SLA) vs. LTTE",
    builder: "Unceasing Waves III (Nov 1999)",
    description: "Le Tigri Tamil travolgono Oddusuddan, Mankulam e Puliyankulam minacciando Elephant Pass (cadrà solo nell'aprile 2000; Jaffna resta governativa).",
    type: "field",
    color: "#a855f7",
    coordinates: [
      [80.18, 9.48], [80.40, 9.54], [80.68, 9.42], [80.58, 9.10], [80.32, 9.02],
    ],
    keyForts: [
      { name: "Elephant Pass (Ancora SLA · Dic 1999)", coords: [80.41, 9.54], desc: "Base strategica assediata; cadrà solo nell'aprile 2000." },
    ],
    activeSteps: [76],
  },
  {
    id: "afghanistan_front_1999",
    name: "Linea Talebani (~85–90%) vs. Alleanza del Nord (NE Afghanistan 1999)",
    nation: "Emirato Islamico (AFG_TALIBAN) vs. Alleanza del Nord (AFG)",
    builder: "Fronte Piana di Shomali & Panjshir (1999)",
    description: "I Talebani consolidano ~85–90% del territorio inclusa gran parte della piana di Shomali; l'Alleanza del Nord resiste in Panjshir, Badakhshan, Takhar e Kapisa.",
    type: "field",
    color: "#64748b",
    coordinates: [
      [69.10, 35.10], [69.45, 35.25], [69.55, 35.75], [69.52, 36.73], [70.20, 37.10],
    ],
    keyForts: [
      { name: "Panjshir (Massoud)", coords: [69.85, 35.43], desc: "Roccaforte inespugnata del Fronte Unito / Alleanza del Nord." },
    ],
    activeSteps: [76],
  },
  // ---------------- SCENARIO DIC 1936 (Step 77) ----------------
  {
    id: "spain_civil_war_front_1936",
    name: "Fronte della Guerra Civile Spagnola (Dic 1936)",
    nation: "SPA / SPR",
    builder: "Linee del Fronte Peninsular (31 Dicembre 1936)",
    description:
      "Linea approssimata che separa il Bando Nacional (ovest, Burgos, Badajoz, Toledo, Siviglia, Granada, Aragona occidentale) dalla Seconda Repubblica (Catalogna, Levante/Valencia, Madrid assediata, Málaga ancora SPR).",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [-1.78, 43.35], [-2.52, 42.95], [-1.95, 42.15], [-0.45, 42.10],
      [-0.55, 41.35], [-0.75, 40.35], [-2.30, 40.60], [-3.74, 40.42],
      [-4.05, 39.85], [-5.10, 38.90], [-4.50, 38.10], [-3.90, 37.35],
      [-3.55, 36.75],
    ],
    keyForts: [
      { name: "Madrid (Casa de Campo / Ciudad Univ.)", coords: [-3.73, 40.44], desc: "Fronte urbano dell’assedio di Madrid (nov–dic 1936)." },
      { name: "Alcázar di Toledo", coords: [-4.02, 39.86], desc: "Liberato dai nazionalisti il 27 settembre 1936." },
      { name: "Badajoz", coords: [-6.97, 38.88], desc: "Espugnata il 14 ago 1936: saldatura dei fronti nord e sud." },
    ],
    activeSteps: [77],
  },
  {
    id: "spain_frente_norte_1936",
    name: "Frente Norte Isolato (Euzkadi · Santander · Asturie)",
    nation: "SPR / Euzkadi",
    builder: "Repubblica Spagnola / Governo Autonomo di Euzkadi",
    description:
      "Fascia repubblicana isolata dalla Francia dopo la caduta di Irún e San Sebastián (settembre 1936); comprende Vizcaya (Bilbao), Santander e quasi tutte le Asturie (esclusa l’enclave assediata di Oviedo).",
    type: "field",
    color: "#2563eb",
    coordinates: [
      [-2.35, 43.30], [-2.70, 43.00], [-3.65, 42.95], [-4.75, 43.05], [-5.85, 43.25], [-6.65, 43.45],
    ],
    keyForts: [
      { name: "Bilbao (Euzkadi · Ikurriña)", coords: [-2.93, 43.26], desc: "Capitale del Governo Autonomo Basco (1° ott 1936); cade solo il 19 giu 1937." },
      { name: "Oviedo (Enclave Assediata SPA)", coords: [-5.85, 43.36], desc: "Rifornita dal corridoio aperto da León nell’ottobre 1936." },
    ],
    activeSteps: [77],
  },
  {
    id: "rhineland_demilitarized_jan1936",
    name: "Zona Smilitarizzata della Renania (Pre-7 Mar 1936)",
    nation: "Versailles / Locarno",
    builder: "Trattati di Versailles (1919) e Locarno (1925)",
    description:
      "Al 31 gennaio 1936 la riva sinistra del Reno e una fascia di 50 km sulla riva destra restano formalmente smilitarizzate (rimilitarizzazione tedesca il 7 marzo 1936).",
    type: "medium",
    color: "#eab308",
    coordinates: [
      [6.15, 51.75], [6.65, 51.40], [7.20, 50.90], [7.85, 50.25], [8.55, 49.45], [8.35, 48.55], [7.95, 47.65],
    ],
    keyForts: [
      { name: "Colonia (Reno)", coords: [6.96, 50.94], desc: "Ingresso della Wehrmacht il 7 marzo 1936 (su DIC 1936 rimossa)." },
    ],
    activeSteps: [92, 91, 90, 89, 88, 87, 86, 0],
  },
  {
    id: "aoi_arbegnoch_guerrilla_1936",
    name: "Sacche di Guerriglia Arbegnoch (AOI · Dic 1936)",
    nation: "ETH (Resistenza)",
    builder: "Patrioti Etiopi (Arbegnoch / Ras Desta Damtew)",
    description:
      "Nonostante il controllo italiano su capoluoghi e arterie dell’AOI (6 Governatorati), vaste zone rurali del Sidamo, Bale e Goggiam restano teatro di attiva resistenza armata al 31 dicembre 1936.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [37.20, 10.60], [38.20, 10.30], [39.60, 7.30], [38.50, 6.40], [40.20, 6.50],
    ],
    keyForts: [
      { name: "Sidamo (Ras Desta Damtew)", coords: [38.48, 6.85], desc: "Armata patriota ancora attiva al 31 dicembre 1936." },
    ],
    activeSteps: [77],
  },
  {
    id: "suez_canal_zone_1936",
    name: "Zona Militare Britannica del Canale di Suez (Trattato 26 Ago 1936)",
    nation: "UK / EGY",
    builder: "Trattato Anglo-Egiziano (26 Agosto 1936)",
    description:
      "Dopo il Trattato Anglo-Egiziano, le forze britanniche si concentrano esclusivamente in questo perimetro strategico lungo il Canale di Suez (Porto Said – Ismailia – Suez).",
    type: "medium",
    color: "#0284c7",
    coordinates: [
      [32.30, 31.26], [32.32, 30.86], [32.27, 30.59], [32.42, 30.28], [32.55, 29.97],
    ],
    keyForts: [
      { name: "Ismailia (QG Suez)", coords: [32.27, 30.59], desc: "Quartier generale della Zona del Canale britannica." },
    ],
    activeSteps: [77, 78],
  },
  // --- SCENARIO DIC 1937 (STEP 78) ---
  {
    id: "spain_civil_war_front_1937",
    name: "Fronte della Guerra Civile Spagnola (31 Dic 1937 · No Frente Norte)",
    nation: "SPA / SPR",
    builder: "Bando Nacional vs Seconda Repubblica Spagnola",
    description:
      "Dopo la liquidazione integrale del Frente Norte (ott 1937) e la caduta di Málaga (feb), il fronte corre continuo dai Pirenei lungo l’Aragona e il saliente assediato di Teruel fino alla Sierra de Guadarrama, Madrid, Estremadura, Córdoba, Granada e la costa ad est di Málaga.",
    type: "field",
    color: "#d97706",
    coordinates: [
      [0.35, 42.65], [0.05, 41.95], [-0.45, 41.30], [-1.11, 40.34], [-1.85, 40.35],
      [-2.85, 40.75], [-3.73, 40.44], [-4.35, 39.85], [-5.25, 39.05], [-4.85, 38.00],
      [-4.10, 37.35], [-3.55, 36.75],
    ],
    keyForts: [
      { name: "Teruel (Battaglia Urbana in Corso)", coords: [-1.11, 40.34], desc: "Offensiva invernale repubblicana del 15–31 dic 1937; sacche nazionaliste ancora assediate nel centro." },
      { name: "Madrid (Fronte del Centro)", coords: [-3.73, 40.44], desc: "Saldamente repubblicana dopo Jarama, Guadalajara e Brunete." },
      { name: "Málaga (SPA · 8 Feb 1937)", coords: [-4.42, 36.72], desc: "Conquistata dal Bando Nacional e dal CTV italiano." },
    ],
    activeSteps: [78],
  },
  {
    id: "china_north_front_1937",
    name: "Fronte Seconda Guerra Sino-Giapponese — Cina del Nord (31 Dic 1937)",
    nation: "JAP / CHI_PROV / MEJ vs CHI / CCP_CHI",
    builder: "Armata della Cina del Nord Giapponese vs Repubblica di Cina & 8ª Armata",
    description:
      "Al 31 dicembre 1937 il fronte settentrionale corre dal Mengjiang (Hohhot/Baotou) allo Shanxi (Taiyuan caduta l’8 nov), Hebei meridionale (Shijiazhuang) e Shandong lungo il Fiume Giallo fino a Jinan (27 dic), lasciando Qingdao ad est ancora sotto controllo cinese.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [110.15, 40.65], [111.55, 39.55], [112.55, 37.87], [114.48, 37.05], [115.90, 36.75],
      [117.00, 36.65], [117.75, 36.90], [118.60, 37.15],
    ],
    keyForts: [
      { name: "Taiyuan (Caduta 8 Nov 1937)", coords: [112.55, 37.87], desc: "Capoluogo dello Shanxi occupato; resistenza rurale Jin-Cha-Ji." },
      { name: "Jinan (Caduta 27 Dic 1937)", coords: [117.00, 36.65], desc: "Qingdao più ad est resta ancora cinese fino al 10 gen 1938." },
    ],
    activeSteps: [78],
  },
  {
    id: "china_yangtze_front_1937",
    name: "Fronte Basso Yangtze (Shanghai – Nanchino – Hangzhou · 31 Dic 1937)",
    nation: "JAP vs CHI",
    builder: "Armata della Cina Centrale Giapponese vs Repubblica di Cina",
    description:
      "Dopo Shanghai (nov), Nanchino (13 dic) e Hangzhou (24 dic), il perimetro nipponico sul basso Yangtze si arresta a ovest di Nanchino e a nord dello Zhejiang meridionale, lasciando liberi Wuhan e Canton.",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [118.35, 32.35], [118.80, 32.06], [119.35, 31.35], [119.85, 30.75], [120.15, 30.27],
      [120.85, 30.05],
    ],
    keyForts: [
      { name: "Nanchino (13 Dic 1937)", coords: [118.80, 32.06], desc: "Capitale KMT caduta; massacro in corso al 31 dic 1937." },
      { name: "Hangzhou (24 Dic 1937)", coords: [120.15, 30.27], desc: "Zhejiang settentrionale occupato; sud ancora CHI." },
    ],
    activeSteps: [78],
  },
  {
    id: "aoi_arbegnoch_guerrilla_1937",
    name: "Resistenza Arbegnoch negli Altopiani Centrali (AOI · Dic 1937)",
    nation: "ETH (Resistenza)",
    builder: "Patrioti Etiopi (Arbegnoch)",
    description:
      "Nonostante Yekatit 12 (feb), la fucilazione di Ras Desta Damtew (24 feb) e il cambio di Viceré (Amedeo d’Aosta, nov), persistono focolai Arbegnoch nello Scioa/Goggiam e nel Bale.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [37.10, 10.75], [38.30, 10.45], [39.25, 9.65], [39.95, 7.60],
    ],
    keyForts: [
      { name: "Goggiam (Arbegnoch)", coords: [37.75, 10.35], desc: "Resistenza partigiana ancora attiva al 31 dic 1937." },
    ],
    activeSteps: [78],
  },
  {
    id: "palestine_arab_revolt_1937",
    name: "Grande Rivolta Araba & Piano Peel (Palestina · Autunno 1937)",
    nation: "UK (Mandato) vs Rivolta Araba",
    builder: "Autorità Mandatarie Britanniche",
    description:
      "Dopo la pubblicazione del Piano Peel (7 luglio 1937) e l’omicidio di Lewis Andrews a Nazaret (26 set), la rivolta si riaccende soprattutto in Galilea e sulle alture centrali.",
    type: "field",
    color: "#ca8a04",
    coordinates: [
      [35.10, 33.05], [35.30, 32.70], [35.25, 32.25], [35.22, 31.78],
    ],
    keyForts: [
      { name: "Gerusalemme (Piano Peel)", coords: [35.22, 31.78], desc: "Corridoio britannico proposto dal Piano Peel (non attuato)." },
    ],
    activeSteps: [78],
  },
  // --- SCENARIO DIC 1938 (STEP 79) ---
  {
    id: "spain_catalonia_front_1938",
    name: "Offensiva di Catalogna — Fronte Segre / Basso Ebro (31 Dic 1938)",
    nation: "SPA vs SPR",
    builder: "Bando Nacional & CTV vs Seconda Repubblica (Sacca Catalana)",
    description:
      "Dopo la fine della Battaglia dell’Ebro (16 nov 1938), dal 23 dicembre le colonne franchiste sfondano sul Segre e il basso Ebro (Lérida occidentale / NO Tarragona). Tarragona (15 gen) e Barcellona (26 gen 1939) restano ancora repubblicane.",
    type: "field",
    color: "#d97706",
    coordinates: [
      [0.95, 42.65], [0.85, 42.10], [0.78, 41.65], [0.65, 41.20], [0.55, 40.80], [0.70, 40.55],
    ],
    keyForts: [
      { name: "Lérida / Segre (Offensiva in Corso)", coords: [0.62, 41.62], desc: "Sfondamento franchista del 23–31 dicembre 1938." },
      { name: "Vinaròs (15 Apr 1938)", coords: [0.47, 40.47], desc: "Spaccatura della Repubblica Spagnola in due sacche." },
    ],
    activeSteps: [79],
  },
  {
    id: "spain_center_south_front_1938",
    name: "Fronte Centro-Meridionale della Repubblica Spagnola (31 Dic 1938)",
    nation: "SPA vs SPR",
    builder: "Bando Nacional vs Seconda Repubblica (Zona Centro-Levante)",
    description:
      "Dopo la presa di Castellón (14 giu) e la riduzione di La Serena (lug), la sacca centro-meridionale (Madrid, Valencia, Alicante, Murcia, Almería) è separata dalla Catalogna.",
    type: "field",
    color: "#b45309",
    coordinates: [
      [-0.04, 40.00], [-0.85, 40.15], [-1.70, 40.35], [-2.85, 40.75], [-3.73, 40.44],
      [-4.35, 39.85], [-5.45, 38.90], [-4.85, 38.00], [-4.10, 37.35], [-3.55, 36.75],
    ],
    keyForts: [
      { name: "Teruel (Riconquistata SPA · 22 Feb)", coords: [-1.11, 40.34], desc: "Saldamento del fronte d’Aragona." },
      { name: "Madrid (Ancora SPR)", coords: [-3.73, 40.44], desc: "Resiste fino al marzo 1939." },
    ],
    activeSteps: [79],
  },
  {
    id: "china_front_dec1938",
    name: "Fronte Seconda Guerra Sino-Giapponese (31 Dic 1938)",
    nation: "JAP / WJ_CHI vs CHI / CCP_CHI",
    builder: "Impero del Giappone vs Repubblica di Cina (Chongqing)",
    description:
      "Fronte saldato lungo Xuzhou (19 mag) e allagamento del Fiume Giallo (Huayuankou, 9 giu); cadute Wuhan (25–27 ott) e Canton (21 ott). Changsha e Hainan restano ancora cinesi.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [111.50, 40.10], [112.10, 37.90], [113.79, 34.91], [113.20, 32.50], [114.30, 30.59],
      [116.00, 29.70], [118.40, 29.85], [120.15, 30.27],
    ],
    keyForts: [
      { name: "Huayuankou (9 Giu 1938)", coords: [113.79, 34.91], desc: "Deviazione del Fiume Giallo verso sud." },
      { name: "Wuhan (25–27 Ott 1938)", coords: [114.30, 30.59], desc: "Capitale KMT spostata interamente a Chongqing." },
    ],
    activeSteps: [79],
  },
  {
    id: "first_vienna_award_border_1938",
    name: "Nuova Frontiera Ungheria–Cecoslovacchia (Primo Arbitrato di Vienna · 2 Nov 1938)",
    nation: "HUN / CZE",
    builder: "Arbitrato Italo-Tedesco di Vienna (2 Nov / 5–10 Nov 1938)",
    description:
      "Linea di cessione del Felvidék meridionale (Komárno, Nové Zámky, Levice, Lučenec, Rimavská Sobota, Rožňava, Košice) e della Rutenia sud-occidentale (Užhorod, Mukačevo, Berehovo) all’Ungheria. Chust e Bratislava restano in CZE.",
    type: "medium",
    color: "#16a34a",
    coordinates: [
      [17.30, 48.22], [18.16, 48.08], [18.61, 48.26], [19.67, 48.36], [20.53, 48.70],
      [21.26, 48.76], [22.29, 48.66], [22.71, 48.49],
    ],
    keyForts: [
      { name: "Košice / Kassa (HUN)", coords: [21.26, 48.72], desc: "Ingresso di Horthy (nov 1938)." },
      { name: "Chust (Cap. Carpato-Ucraina CZE)", coords: [23.30, 48.17], desc: "Resta cecoslovacca fino al marzo 1939." },
    ],
    activeSteps: [79],
  },
  {
    id: "chaco_final_border_1938",
    name: "Frontiera Definitiva del Chaco Boreal (Lodo 10 Ott 1938)",
    nation: "PRY / BOL",
    builder: "Trattato di Buenos Aires (21 Lug) & Lodo Arbitrale (10 Ott 1938)",
    description:
      "Demarcazione finale post-Guerra del Chaco: circa tre quarti al Paraguay, fascia nord-occidentale con Puerto Suárez alla Bolivia.",
    type: "medium",
    color: "#eab308",
    coordinates: [
      [-62.65, -22.25], [-61.80, -20.85], [-60.35, -19.85], [-58.15, -20.15],
    ],
    keyForts: [
      { name: "Puerto Suárez (BOL)", coords: [-57.80, -18.97], desc: "Accesso fluviale boliviano al fiume Paraguay." },
    ],
    activeSteps: [2, 79],
  },
  {
    id: "winter_war_karelia_1939",
    name: "Fronte della Carelia — Linea Mannerheim / Summa (31 Dic 1939)",
    nation: "FIN vs SOV",
    builder: "Guerra d'Inverno (30 Nov – 31 Dic 1939 · Nessuna cessione pre-Mar 1940)",
    description:
      "Al 31 dicembre 1939 la Linea Mannerheim (settore Summa, 16–22 dic) e Viipuri resistono all'offensiva della 7ª Armata sovietica.",
    type: "heavy",
    color: "#38bdf8",
    coordinates: [
      [28.60, 60.20], [29.02, 60.51], [29.65, 60.68], [30.25, 60.85], [30.65, 61.15],
    ],
    keyForts: [
      { name: "Summa (FIN)", coords: [29.02, 60.51], desc: "Settore cardine della Linea Mannerheim, retto fino al feb 1940." },
      { name: "Viipuri (FIN)", coords: [28.75, 60.71], desc: "Ancora saldamente finlandese al 31 dic 1939." },
    ],
    activeSteps: [80],
  },
  {
    id: "winter_war_north_1939",
    name: "Fronte Artico & Suomussalmi (Guerra d'Inverno · 31 Dic 1939)",
    nation: "FIN vs SOV",
    builder: "Guerra d'Inverno (Suomussalmi, Salla, Petsamo)",
    description:
      "Fronte settentrionale finlandese-sovietico al 31 dicembre 1939: accerchiamento motti a Suomussalmi e avanzata sovietica a Petsamo (senza cessione formale).",
    type: "medium",
    color: "#0ea5e9",
    coordinates: [
      [28.90, 64.88], [28.67, 66.83], [29.90, 68.20], [31.22, 69.55],
    ],
    keyForts: [
      { name: "Suomussalmi (FIN)", coords: [28.90, 64.88], desc: "163ª e 44ª Div. URSS accerchiate sulla strada di Raate." },
      { name: "Petsamo (FIN/occ. URSS)", coords: [31.22, 69.55], desc: "Avanzata della 14ª Armata sovietica dal 30 nov 1939." },
    ],
    activeSteps: [80],
  },
  {
    id: "poland_molotov_ribbentrop_1939",
    name: "Linea di Demarcazione Tedesco-Sovietica (Bug / San · 31 Dic 1939)",
    nation: "GER / SOV",
    builder: "Trattato di Amicizia e Frontiera GER–URSS (28 Set 1939)",
    description:
      "Frontiera di spartizione definitiva della Polonia tra Reich Tedesco (Governatorato Generale a 4 distretti) e Unione Sovietica (RSS Bielorussa e Ucraina, 1–2 nov 1939).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [23.50, 54.00], [23.25, 53.05], [23.68, 52.09], [23.95, 50.90], [22.80, 49.75], [22.70, 49.05],
    ],
    keyForts: [
      { name: "Brest-Litovsk", coords: [23.68, 52.09], desc: "Punto d'incontro tra Wehrmacht e Armata Rossa sul Bug." },
      { name: "Przemyśl", coords: [22.77, 49.78], desc: "Città divisa sul fiume San tra GG e RSS Ucraina." },
    ],
    activeSteps: [80],
  },
  {
    id: "china_nanning_1939",
    name: "Fronte del Guangxi Meridionale — Nanning / Kunlunguan (31 Dic 1939)",
    nation: "JAP vs CHI",
    builder: "21ª Armata Giapponese vs 5ª Armata Cinese",
    description:
      "Linea del fronte meridionale cinese al 31 dicembre 1939: testa di ponte nipponica a Nanning (occupata il 24 nov) e contrattacco cinese al Passo di Kunlun.",
    type: "medium",
    color: "#f97316",
    coordinates: [
      [107.60, 21.85], [108.37, 22.82], [108.70, 23.15], [109.25, 22.30],
    ],
    keyForts: [
      { name: "Nanning (occ. JAP)", coords: [108.37, 22.82], desc: "Occupata il 24 novembre 1939 dopo lo sbarco a Qinzhou." },
      { name: "Passo di Kunlun (CHI)", coords: [108.70, 23.15], desc: "Contrattacco della 5ª Armata cinese in corso al 31 dic 1939." },
    ],
    activeSteps: [80],
  },
  {
    id: "greco_albanian_front_dec_1940",
    name: "Fronte Greco-Albanese (Himarë – Tepelenë – Klisura – Ocrida · 31 Dic 1940)",
    nation: "GRE vs ITA",
    builder: "Controffensiva Greca in Albania Meridionale (14 Nov – 31 Dic 1940)",
    description:
      "Linea del fronte stabilizzata al 31 dicembre 1940 dopo la caduta di Korçë, Pogradec, Sarandë, Gjirokastër e Himarë in mano ellenica.",
    type: "heavy",
    color: "#38bdf8",
    coordinates: [
      [19.75, 40.10], [20.02, 40.30], [20.19, 40.31], [20.42, 40.55], [20.65, 40.90],
    ],
    keyForts: [
      { name: "Korçë (GRE)", coords: [20.78, 40.62], desc: "Conquistata dalla Grecia il 22 nov 1940." },
      { name: "Gjirokastër (GRE)", coords: [20.14, 40.08], desc: "Conquistata dalla Grecia l'8 dic 1940." },
      { name: "Himarë (GRE)", coords: [19.75, 40.10], desc: "Presa ~22 dic 1940; Vlorë resta italiana." },
    ],
    activeSteps: [81],
  },
  {
    id: "compass_bardia_front_dec_1940",
    name: "Perimetro d'Assedio di Bardia — Operazione Compass (31 Dic 1940)",
    nation: "UK/EGY vs ITA",
    builder: "Western Desert Force vs 10ª Armata Italiana",
    description:
      "Dopo la liberazione dell'Egitto occidentale (Sidi Barrani, Sollum, Halfaya, Forte Capuzzo), Bardia resta assediata ma ancora italiana al 31 dicembre 1940 (cade il 3–5 gen 1941).",
    type: "medium",
    color: "#f59e0b",
    coordinates: [
      [25.00, 31.83], [25.05, 31.76], [25.08, 31.69], [25.15, 31.64], [25.18, 31.58],
    ],
    keyForts: [
      { name: "Bardia (ITA assediata)", coords: [25.09, 31.76], desc: "Ancora in mano italiana al 31 dic 1940." },
      { name: "Forte Capuzzo (UK)", coords: [25.05, 31.58], desc: "Preso nella seconda metà di dicembre 1940." },
    ],
    activeSteps: [81],
  },
  {
    id: "mekong_thai_indochina_dec_1940",
    name: "Linea di Scaramucce sul Mekong (Thailandia – Indocina di Vichy · Dic 1940)",
    nation: "SIA vs VIC",
    builder: "Tensione di frontiera pre-Ko Chang (Nov–Dic 1940)",
    description:
      "Scontri locali e incursioni aeree lungo il Mekong tra Thailandia (Phibun) e Indocina francese (Amm. Decoux) alla vigilia della guerra franco-thailandese di gennaio 1941.",
    type: "field",
    color: "#f97316",
    coordinates: [
      [101.20, 17.85], [102.63, 17.97], [104.78, 16.55], [105.82, 15.12],
    ],
    keyForts: [
      { name: "Nong Khai / Vientiane", coords: [102.63, 17.97], desc: "Settore di scaramucce lungo il Mekong." },
    ],
    activeSteps: [81],
  },
  {
    id: "france_ligne_demarcation_1940",
    name: "Ligne de démarcation (Armistizio di Compiègne · Giu 1940 – Nov 1942)",
    nation: "GER vs VIC",
    builder: "Commission d'Armistice de Wiesbaden (22 Giugno 1940)",
    description:
      "Confine interno di ~1.200 km che divideva la Francia metropolitana tra Zone Occupée (amministrazione militare tedesca) e Zone Libre (État Français di Vichy), tracciato lungo 92 comuni ufficiali (IGN/BAN) dal confine svizzero (Bellegarde/Valserine) ai Pirenei (Arnéguy) fino all'Operazione Anton (11 Novembre 1942).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [5.973, 46.149], [5.95734, 46.14497], [5.90718, 46.14228], [5.8261, 46.1086],
      [5.86188, 46.20555], [5.98, 46.35365], [6.06787, 46.47925], [6.023, 46.522],
      [5.95426, 46.58013], [5.90835, 46.74506], [5.70594, 46.86771], [5.60488, 46.96694],
      [5.48876, 47.02166], [5.40778, 46.96736], [5.38857, 46.93854], [5.13797, 46.92674],
      [5.0258, 46.8975], [4.82553, 46.7717], [4.71248, 46.71432], [4.47425, 46.74501],
      [4.26917, 46.57561], [4.1136, 46.42566], [4.02482, 46.48055], [3.97348, 46.44019],
      [3.93736, 46.46402], [3.86341, 46.48417], [3.81671, 46.43144], [3.74164, 46.46603],
      [3.68311, 46.48465], [3.57602, 46.52508], [3.5268, 46.48725], [3.38481, 46.51734],
      [3.31776, 46.55951], [3.24302, 46.67118], [3.04783, 46.90811], [2.94861, 46.90006],
      [2.89611, 46.91591], [2.73447, 46.95417], [2.64591, 46.98396], [2.50587, 46.98646],
      [2.45341, 47.00452], [2.37568, 47.03443], [2.30101, 47.01251], [2.27499, 47.03426],
      [2.19205, 47.07058], [2.15451, 47.1359], [2.08204, 47.20822], [1.93963, 47.26096],
      [1.92474, 47.28497], [1.57073, 47.28007], [1.35658, 47.25636], [1.14329, 47.34334],
      [1.07131, 47.33829], [0.99219, 47.30121], [0.83054, 47.03138], [0.788, 46.9212],
      [0.81261, 46.83666], [0.8184, 46.77381], [0.6493, 46.55758], [0.54394, 46.48313],
      [0.53821, 46.27349], [0.54707, 46.11614], [0.48985, 46.09835], [0.42879, 46.00119],
      [0.4538, 45.89702], [0.42708, 45.82296], [0.39654, 45.73544], [0.34676, 45.67034],
      [0.40637, 45.5027], [0.38648, 45.46905], [0.31983, 45.23997], [0.25001, 45.12668],
      [0.17061, 45.0138], [0.0124, 44.85116], [-0.00225, 44.85835], [-0.08171, 44.69554],
      [-0.22677, 44.53569], [-0.20743, 44.4375], [-0.24688, 44.26168], [-0.2941, 44.03677],
      [-0.46018, 43.89136], [-0.51979, 43.76327], [-0.56288, 43.6518], [-0.63359, 43.58395],
      [-0.68216, 43.54679], [-0.76335, 43.49312], [-0.92013, 43.47118], [-0.93262, 43.41508],
      [-1.03303, 43.31714], [-1.09568, 43.2247], [-1.22474, 43.16046], [-1.28094, 43.10366],
    ],
    keyForts: [
      { name: "Bellegarde-sur-Valserine", coords: [5.8261, 46.1086], desc: "Posto di controllo orientale tra Pays de Gex (Zone Occupée/Interdite) e Ain (Zone Libre)." },
      { name: "Moulins (Pont Régemortes)", coords: [3.31776, 46.55951], desc: "Varco principale sulla strada Parigi–Vichy attraverso il fiume Allier." },
      { name: "Vierzon", coords: [2.08204, 47.20822], desc: "Nodo ferroviario strategico lungo il fiume Cher (Cher Nord occupato vs Sud libero)." },
      { name: "Langon", coords: [-0.22677, 44.53569], desc: "Snodo della Garonna tra Gironde occidentale (Bordeaux occupata) e Bazadais (Zone Libre)." },
      { name: "Orthez", coords: [-0.76335, 43.49312], desc: "Posto di blocco sui Pirenei occidentali tra la costa basca occupata e il Béarn libero." },
    ],
    activeSteps: [6, 7, 81, 8, 9, 10],
  },
  {
    id: "little_saturn_don_kalmykia_dec_1942",
    name: "Fronte di Piccolo Saturno (Medio Don – Tormošin – Kotel'nikovo – Elista · Dic 1942)",
    nation: "SOV vs GER/ITA/ROM",
    builder: "Controffensive sovietiche del 16–31 Dicembre 1942",
    description:
      "Linea raggiunta dall'Armata Rossa al 31 dicembre 1942 dopo lo sfondamento sul medio Don (ARMIR e 3ª Armata romena), la respinta di Wintergewitter e la liberazione di Kotel'nikovo (29 dic), Tormošin ed Elista (31 dic). Millerovo resta accerchiata e contesa.",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [39.85, 50.65], [40.25, 49.95], [40.55, 49.30], [41.25, 48.55],
      [42.10, 48.10], [42.65, 47.65], [43.15, 47.55], [43.75, 47.10], [44.27, 46.31],
    ],
    keyForts: [
      { name: "Kantemirovka / Bogučar", coords: [40.25, 49.95], desc: "Settore di sfondamento contro l'ARMIR." },
      { name: "Kotel'nikovo", coords: [43.15, 47.55], desc: "Liberata il 29 dicembre 1942 dopo il fallimento di Wintergewitter." },
      { name: "Elista", coords: [44.27, 46.31], desc: "Capoluogo della Calmucchia ripreso tra il 31 dic 1942 e il 1° gen 1943." },
    ],
    activeSteps: [82],
  },
  {
    id: "caucasus_front_dec_1942",
    name: "Fronte del Caucaso Settentrionale (Novorossijsk – Elbrus – Mozdok · Dic 1942)",
    nation: "GER vs SOV",
    builder: "Massima linea tedesca prima del ritiro (27–30 Dic 1942)",
    description:
      "Al 31 dicembre 1942 Hitler ha appena autorizzato il ritiro del Gruppo d'Armate A, ma Novorossijsk, Krasnodar, Majkop, Stavropol', Nal'čik e Mozdok sono ancora controllate dalla Wehrmacht.",
    type: "medium",
    color: "#f97316",
    coordinates: [
      [37.77, 44.72], [39.07, 44.10], [40.20, 43.95], [42.44, 43.35],
      [43.62, 43.48], [44.65, 43.74],
    ],
    keyForts: [
      { name: "Novorossijsk", coords: [37.77, 44.72], desc: "Porto del Mar Nero ancora in gran parte in mano tedesca." },
      { name: "Mozdok / Terek", coords: [44.65, 43.74], desc: "Punto più orientale dell'avanzata tedesca sul fiume Terek." },
    ],
    activeSteps: [82],
  },
  {
    id: "buerat_sirte_line_dec_1942",
    name: "Linea di Buerat / Ovest di Sirte (Tripolitania Orientale · Dic 1942)",
    nation: "ITA/GER vs UK",
    builder: "Panzerarmee Afrika (Ripiegamento da El Agheila · Dic 1942)",
    description:
      "Posizione difensiva assunta dalle forze italo-tedesche dopo l'abbandono di El Agheila a metà dicembre 1942. Tripoli resta italiana fino al 23 gennaio 1943.",
    type: "medium",
    color: "#f59e0b",
    coordinates: [
      [15.72, 31.40], [15.55, 30.85], [15.35, 30.25], [15.10, 29.75],
    ],
    keyForts: [
      { name: "Buerat el-Hsun", coords: [15.72, 31.40], desc: "Caposaldo costiero difeso dall'Asse fino a metà gennaio 1943." },
    ],
    activeSteps: [82],
  },
  {
    id: "tunisia_dorsal_longstop_dec_1942",
    name: "Linea della Dorsale & Longstop Hill (Tunisia · Dic 1942)",
    nation: "GER/ITA vs UK/USA/FRA",
    builder: "5. Panzerarmee vs 1ª Armata UK / II Corpo USA / XIX Corpo FRA",
    description:
      "Linea del fronte stabilizzata al 31 dicembre 1942 tra la testa di ponte costiera dell'Asse (Biserta, Tunisi, Sousse, Sfax, Gabès) e l'entroterra occidentale controllato dagli Alleati dopo la battaglia di Longstop Hill (22–25 dic).",
    type: "medium",
    color: "#ef4444",
    coordinates: [
      [9.42, 37.25], [9.62, 36.69], [9.45, 36.15], [9.35, 35.55],
      [9.20, 34.80], [9.55, 34.15], [9.95, 33.75],
    ],
    keyForts: [
      { name: "Longstop Hill (Medjez)", coords: [9.62, 36.69], desc: "Quota chiave difesa dall'Asse tra il 22 e il 25 dicembre 1942." },
    ],
    activeSteps: [82],
  },
  {
    id: "buna_gona_papua_dec_1942",
    name: "Testa di Ponte di Buna–Sanananda (Papua · Dic 1942)",
    nation: "JAP vs AST/USA",
    builder: "Ultima linea costiera giapponese dopo la caduta di Gona (9 Dic 1942)",
    description:
      "Dopo la presa australiana di Gona (9 dicembre), le forze USA e australiane assediano le residue difese giapponesi a Buna (cadrà il 2 gennaio 1943) e Sanananda (22 gennaio 1943).",
    type: "field",
    color: "#f97316",
    coordinates: [
      [148.19, -8.61], [148.27, -8.65], [148.40, -8.68],
    ],
    keyForts: [
      { name: "Buna", coords: [148.40, -8.68], desc: "Caposaldo giapponese ancora in lotta al 31 dicembre 1942." },
    ],
    activeSteps: [82],
  },
  {
    id: "gustav_winter_line_dec_1943",
    name: "Linea Gustav / Winter Line (Garigliano – Cassino – Sangro – Ortona · Dic 1943)",
    nation: "GER/RSI vs Alleati/ITA",
    builder: "Feldm. Albert Kesselring (10. Armee — Oto-Dic 1943)",
    description:
      "Principale cintura fortificata tedesca attraverso l'Appennino italiano al 31 dicembre 1943: corre dalla foce del Garigliano, a sud di Cassino (ancora in mano tedesca), lungo il fiume Sangro fino a Ortona (espugnata dai canadesi il 20–28 dic).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [13.76, 41.22], [13.84, 41.48], [14.08, 41.68], [14.28, 41.98], [14.40, 42.35],
    ],
    keyForts: [
      { name: "Cassino", coords: [13.84, 41.48], desc: "Caposaldo centrale ancora tedesco (bombardamento solo 15 feb 1944)." },
      { name: "Ortona", coords: [14.40, 42.35], desc: "Città adriatica espugnata dai canadesi il 20–28 dicembre 1943." },
    ],
    activeSteps: [83],
  },
  {
    id: "eastern_front_zhytomyr_dnieper_dec_1943",
    name: "Fronte Orientale (Nevel' – Est Vitebsk/Mogilëv – Mozyr' – Žitomir – Čerkasy – Cherson · Dic 1943)",
    nation: "SOV vs GER/ROM",
    builder: "Assetto del Fronte Orientale dopo Kiev e Žitomir (31 Dic 1943)",
    description:
      "Linea raggiunta dall'Armata Rossa al 31 dicembre 1943 dopo la liberazione di Gomel' (26 nov), Kiev (6 nov), Čerkasy (14 dic) e Žitomir (31 dic). Bielorussia occidentale, Ucraina occidentale, Nikopol' e Odessa restano dell'Asse.",
    type: "medium",
    color: "#ef4444",
    coordinates: [
      [29.93, 56.02], [30.75, 55.15], [30.90, 53.90], [29.27, 52.05],
      [28.64, 50.95], [28.66, 50.25], [30.05, 49.45], [32.06, 49.44],
      [33.40, 48.20], [34.40, 47.55], [32.62, 46.63],
    ],
    keyForts: [
      { name: "Žitomir", coords: [28.66, 50.25], desc: "Liberata dal 1° Fronte Ucraino proprio il 31 dicembre 1943." },
      { name: "Nikopol' (testa di ponte GER)", coords: [34.40, 47.55], desc: "Saliente tedesco sulla riva sinistra del Dnieper (cade feb 1944)." },
    ],
    activeSteps: [83],
  },
  {
    id: "crimea_perekop_kerch_dec_1943",
    name: "Isolamento della Crimea (Istmo di Perekop & Testa di Ponte di Kerč' · Dic 1943)",
    nation: "GER/ROM vs SOV",
    builder: "17. Armee tedesca isolata via terra (Nov–Dic 1943)",
    description:
      "Crimea e Sebastopoli restano ancora in mano tedesca/romena ma completamente isolate via terra dopo l'avanzata sovietica sul basso Dnieper, con una piccola testa di ponte sovietica a Kerč'.",
    type: "medium",
    color: "#f97316",
    coordinates: [
      [33.70, 46.15], [34.65, 45.95], [36.45, 45.35],
    ],
    keyForts: [
      { name: "Istmo di Perekop", coords: [33.70, 46.15], desc: "Blocco terrestre della Crimea tedesca (liberata apr–mag 1944)." },
    ],
    activeSteps: [83],
  },
  {
    id: "new_britain_bougainville_dec_1943",
    name: "Teste di Ponte Alleate — Nuova Britannia & Bougainville (Dic 1943)",
    nation: "USA/AST vs JAP",
    builder: "Operazione Cartwheel (Nov–Dic 1943)",
    description:
      "Posizioni alleate a Cape Gloucester (26 dic), Arawe (15 dic) e Cape Torokina / Bougainville (1° nov 1943), mentre la grande base giapponese di Rabaul resta presidiata ma isolata.",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [148.42, -5.45], [149.03, -6.16], [152.17, -4.20], [155.03, -6.24],
    ],
    keyForts: [
      { name: "Cape Gloucester", coords: [148.42, -5.45], desc: "Sbarco USA del 26 dicembre 1943." },
      { name: "Cape Torokina", coords: [155.03, -6.24], desc: "Testa di ponte USA a Bougainville dal 1° novembre 1943." },
    ],
    activeSteps: [83],
  },
  // ── SCENARIO DIC 1945 (STEP 84): LINEA DEL 16° PARALLELO & FRONTE AZERBAIGIAN / URSS ──
  {
    id: "indochina_16th_parallel_dec_1945",
    name: "Linea del 16° Parallelo in Indocina (Set–Dic 1945)",
    nation: "DRV/KMT (Nord) vs SEAC/FRA (Sud)",
    builder: "Conferenza di Potsdam (Disarmo Giapponese — Set 1945)",
    description:
      "Demarcazione provvisoria lungo il 16° parallelo nord tra il Vietnam settentrionale (Repubblica Democratica del Vietnam di Hồ Chí Minh e presidio cinese KMT di disarmo) e il meridione (forze britanniche SEAC e Corpo di Spedizione francese Leclerc a Saigon).",
    type: "medium",
    color: "#38bdf8",
    coordinates: [
      [105.75, 16.00], [106.85, 16.00], [107.60, 16.00], [108.30, 16.00],
    ],
    keyForts: [
      { name: "Đà Nẵng / Tourane", coords: [108.22, 16.05], desc: "Immediatamente a nord del 16° parallelo." },
      { name: "Savannakhet / Mekong", coords: [104.75, 16.55], desc: "Snodo occidentale lungo il confine lao-vietnamita." },
    ],
    activeSteps: [84],
  },
  {
    id: "iran_azerbaijan_soviet_line_dec_1945",
    name: "Linea del Governo Popolare dell'Azerbaigian & Zona URSS (Iran Nord — Dic 1945)",
    nation: "AZR_1945 / URSS vs IRN",
    builder: "Partito Democratico dell'Azerbaigian (12 Dic 1945) & Presidio Armata Rossa",
    description:
      "Fronte meridionale del Governo Popolare dell'Azerbaigian (Tabriz, Ardabil, Zanjan) sotto protezione sovietica nell'Iran settentrionale. La Repubblica curda di Mahabad non è ancora proclamata al 31 dicembre 1945 (22 gen 1946).",
    type: "medium",
    color: "#2E7D5B",
    coordinates: [
      [45.10, 36.25], [46.50, 36.35], [48.50, 36.15], [49.40, 36.85], [49.85, 37.45],
    ],
    keyForts: [
      { name: "Tabriz", coords: [46.29, 38.08], desc: "Capitale del Governo Popolare dell'Azerbaigian (12 dic 1945)." },
      { name: "Zanjan", coords: [48.48, 36.67], desc: "Presidio meridionale del governo di Pishevari." },
    ],
    activeSteps: [84],
  },
  // ── SCENARIO DIC 1946 (STEP 85): SAAR, MANCIURIA & 1ª GUERRA D'INDOCINA ──
  {
    id: "saar_customs_barrier_dec_1946",
    name: "Barriera Doganale Francese attorno alla Saar (22 Dic 1946)",
    nation: "Francia (GPRF / Quarta Repubblica)",
    builder: "Governo Francese — Separazione Economica dalla Zona d'Occupazione",
    description:
      "Il 22 dicembre 1946 la Francia erige una barriera doganale attorno al bacino carbonifero e siderurgico della Saar, separandola economicamente dal resto della zona francese (la Costituzione del Protettorato entrerà in vigore nel dicembre 1947).",
    type: "medium",
    color: "#3b82f6",
    coordinates: [
      [6.36, 49.48], [6.65, 49.60], [7.05, 49.62], [7.38, 49.44], [7.36, 49.18], [6.95, 49.12], [6.58, 49.26], [6.36, 49.48],
    ],
    keyForts: [
      { name: "Saarbrücken", coords: [6.99, 49.24], desc: "Capoluogo del bacino della Saar." },
    ],
    activeSteps: [85],
  },
  {
    id: "manchuria_kmt_ccp_front_dec_1946",
    name: "Fronte della Manciuria — KMT vs PCC dopo il Ritiro URSS (Dic 1946)",
    nation: "CHI (KMT) vs CCP_CHI (PCC)",
    builder: "Guerra Civile Cinese — Fiume Songhua (Changchun/Jilin vs Harbin)",
    description:
      "Dopo l'evacuazione sovietica del 3 maggio 1946, il fronte manciuriano corre a nord di Changchun e Jilin (KMT) di fronte alle basi comuniste di Harbin e dell'Heilongjiang (PCC).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [121.8, 45.2], [124.2, 45.0], [126.0, 44.7], [128.4, 44.4], [130.6, 44.2],
    ],
    keyForts: [
      { name: "Changchun (KMT)", coords: [125.32, 43.88], desc: "Avamposto settentrionale nazionalista." },
      { name: "Harbin (PCC)", coords: [126.63, 45.75], desc: "Roccaforte comunista di Lin Biao." },
    ],
    activeSteps: [85],
  },
  {
    id: "indochina_hanoi_haiphong_war_dec_1946",
    name: "Fronte Hanoi–Haiphong — Scoppio Prima Guerra d'Indocina (Dic 1946)",
    nation: "VIE (DRV) vs FRA (CEFEO)",
    builder: "Bombardamento di Haiphong (23 Nov) & Battaglia di Hanoi (19 Dic 1946)",
    description:
      "Prima linea dello scontro aperto tra le forze francesi sbarcate ad Haiphong e il Việt Minh arroccato ad Hanoi e in ripiegamento verso le montagne del Việt Bắc.",
    type: "heavy",
    color: "#38bdf8",
    coordinates: [
      [105.50, 21.30], [105.84, 21.03], [106.25, 20.92], [106.68, 20.85],
    ],
    keyForts: [
      { name: "Hà Nội", coords: [105.84, 21.03], desc: "Combattimenti urbani dal 19 dicembre 1946." },
      { name: "Hải Phòng", coords: [106.68, 20.85], desc: "Porto occupato dai francesi dopo il 23 novembre 1946." },
    ],
    activeSteps: [85],
  },
  {
    id: "ethiopia_north_front_dec_1935",
    name: "Fronte Settentrionale — Guerra d'Etiopia (Adwa / Makallé / Tembien · Dic 1935)",
    nation: "ITA vs ETH",
    builder: "Invasione Italiana (3 Ott) & Controffensiva Etiope di Natale (Dic 1935)",
    description:
      "Linea del fronte nel Tigrai tra le posizioni italiane (Adwa, Adigrat, Aksum, Makallé) e la controffensiva imperiale etiope nel Tembien e nello Shire (passo Dembeguina).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [
      [38.30, 14.12], [38.72, 14.13], [38.90, 14.16], [39.15, 13.70], [39.47, 13.50], [39.75, 13.35],
    ],
    keyForts: [
      { name: "Adwa / Aksum", coords: [38.89, 14.16], desc: "Occupate il 6 e 15 ottobre 1935." },
      { name: "Makallé (Mekelle)", coords: [39.47, 13.50], desc: "Presidio italiano dall’8 novembre 1935." },
    ],
    activeSteps: [86],
  },
  {
    id: "ethiopia_ogaden_front_dec_1935",
    name: "Fronte Meridionale dell'Ogaden (Gorrahai · Dic 1935)",
    nation: "ITA vs ETH",
    builder: "Colonne del Gen. Rodolfo Graziani (Fronte Somalo)",
    description:
      "Linea avanzata italiana nel basso Ogaden dopo la conquista di Gorrahai (inizio novembre 1935) verso Gabredarre; Harar, Jijiga e Neghelli restano etiopi.",
    type: "heavy",
    color: "#f97316",
    coordinates: [
      [41.80, 4.95], [43.20, 5.85], [44.27, 6.75], [45.25, 7.15],
    ],
    keyForts: [
      { name: "Gorrahai", coords: [44.27, 6.75], desc: "Caposaldo etiope caduto a inizio novembre 1935." },
    ],
    activeSteps: [86],
  },
  {
    id: "chaco_boreal_ceasefire_dec_1935",
    name: "Linea di Cessate il Fuoco del Chaco Boreal (14 Giugno 1935)",
    nation: "PAR vs BOL",
    builder: "Protocollo di Buenos Aires (12–14 Giugno 1935)",
    description:
      "Linea di sospensione delle ostilità tra le posizioni avanzate paraguayane ai piedi delle Ande / fiume Parapití (Villa Montes) e i capisaldi boliviani occidentali; trattato di pace definitivo solo nel 1938.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [-63.48, -21.95], [-63.46, -21.26], [-63.20, -20.15], [-62.35, -19.25], [-59.90, -19.10],
    ],
    keyForts: [
      { name: "Villa Montes / Parapití", coords: [-63.46, -21.26], desc: "Estremo limite dell’avanzata paraguayana al 14 giugno 1935." },
    ],
    activeSteps: [86],
  },
  {
    id: "long_march_guizhou_dec_1934",
    name: "Direttrice della Lunga Marcia — Ruijin → Guizhou (Ott–Dic 1934)",
    nation: "CCP_CHI vs CHI",
    builder: "Prima Armata del PCC (Bo Gu / Otto Braun / Mao Zedong)",
    description:
      "Ripiegamento strategico comunista dopo l'abbandono dello Jiangxi (ott 1934) e la caduta di Ruijin (10 nov) verso il fiume Wu e Zunyi nel Guizhou (Conferenza di Zunyi solo a metà gen 1935).",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [116.03, 25.88], [113.60, 25.60], [110.95, 25.92], [108.95, 27.15], [106.92, 27.73],
    ],
    keyForts: [
      { name: "Ruijin (caduta 10 nov 1934)", coords: [116.03, 25.88], desc: "Ex capitale del Soviet dello Jiangxi." },
      { name: "Zunyi (obiettivo gen 1935)", coords: [106.92, 27.73], desc: "La Conferenza si terrà solo a metà gennaio 1935." },
    ],
    activeSteps: [87],
  },
  {
    id: "chaco_active_front_dec_1934",
    name: "Fronte Attivo della Guerra del Chaco — Offensiva Paraguayana (Dic 1934)",
    nation: "PAR vs BOL",
    builder: "Esercito del Paraguay (Gen. José Félix Estigarribia)",
    description:
      "Fronte mobile attivo dopo le vittorie paraguayane di Ballivián, El Carmen e Yrendagüé/Picuiba (nov–dic 1934); nessun cessate il fuoco prima del giugno 1935.",
    type: "field",
    color: "#f97316",
    coordinates: [
      [-62.45, -22.35], [-62.05, -21.70], [-61.80, -20.65], [-62.10, -19.85],
    ],
    keyForts: [
      { name: "Ballivián / El Carmen", coords: [-62.05, -21.70], desc: "Battaglie decisive del novembre 1934." },
    ],
    activeSteps: [87],
  },
  {
    id: "walwal_ogaden_crisis_dec_1934",
    name: "Crisi Diplomatica dell'Incidente di Walwal / Ual-Ual (5 Dic 1934)",
    nation: "ETH vs ITA",
    builder: "Pozzi contesi dell'Ogaden (Pre-Guerra d'Etiopia)",
    description:
      "Area dello scontro armato del 5 dicembre 1934 tra presidio italiano della Somalia Italiana e scorta etiope. Grave tensione diplomatica, ma NESSUNA invasione italiana aperta al 31 dicembre 1934.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [44.65, 6.20], [45.28, 6.97], [46.05, 7.55],
    ],
    keyForts: [
      { name: "Walwal (Ual-Ual)", coords: [45.28, 6.97], desc: "Incidente del 5 dicembre 1934 (invasione solo 3 ott 1935)." },
    ],
    activeSteps: [87],
  },
  {
    id: "tanggu_truce_dmz_dec_1933",
    name: "Zona Smilitarizzata della Tregua di Tanggu (31 Mag 1933)",
    nation: "CHI / JAP",
    builder: "Armistizio di Tanggu (Pre-Consiglio Hebei Orientale 1935)",
    description:
      "Fascia smilitarizzata nel nord-est dell'Hebei a sud della Grande Muraglia fino a Beiping e Tianjin (31 maggio 1933).",
    type: "field",
    color: "#eab308",
    coordinates: [
      [116.30, 40.45], [117.45, 40.20], [118.45, 39.85], [119.75, 39.95],
    ],
    keyForts: [
      { name: "Shanhaiguan", coords: [119.75, 39.95], desc: "Valico orientale della Grande Muraglia occupato a gennaio 1933." },
      { name: "Tanggu", coords: [117.65, 39.02], desc: "Sede dell'armistizio sino-giapponese del 31 maggio 1933." },
    ],
    activeSteps: [88],
  },
  {
    id: "jiangxi_encirclement_dec_1933",
    name: "Quinta Campagna di Accerchiamento — Soviet di Ruijin (Dic 1933)",
    nation: "CHI vs CCP_CHI",
    builder: "Sistema dei Fortini KMT (Pre-Lunga Marcia Ott 1934)",
    description:
      "Perimetro difensivo della Repubblica Sovietica Cinese attorno a Ruijin al 31 dicembre 1933 sotto la pressione della Quinta Campagna di Accerchiamento nazionalista.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [115.20, 26.85], [116.35, 26.80], [116.80, 25.55], [115.70, 25.05], [114.95, 25.95], [115.20, 26.85],
    ],
    keyForts: [
      { name: "Ruijin (Capitale RSC)", coords: [116.03, 25.88], desc: "Ancora intatta al 31 dicembre 1933 (evacuazione ott 1934)." },
    ],
    activeSteps: [88],
  },
  {
    id: "chaco_campo_via_truce_dec_1933",
    name: "Fronte di Campo Vía & Tregua Natalizia nel Chaco (Dic 1933)",
    nation: "PAR vs BOL",
    builder: "Offensiva Paraguayana (Gen. Estigarribia)",
    description:
      "Linea avanzata paraguayana nel Chaco Boreal dopo la vittoria di Campo Vía (10–11 dic 1933) congelata dalla breve tregua natalizia (~19 dic).",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [-61.55, -20.55], [-60.95, -21.40], [-60.35, -21.95], [-59.95, -22.60],
    ],
    keyForts: [
      { name: "Campo Vía", coords: [-60.35, -21.95], desc: "Accerchiamento di due divisioni boliviane (10–11 dic 1933)." },
    ],
    activeSteps: [88],
  },
  {
    id: "haiti_us_occupation_dec_1933",
    name: "Occupazione Militare USA di Haiti (1915 – 15 Ago 1934)",
    nation: "USA / HAI",
    builder: "Presidio Marines USA a Port-au-Prince",
    description:
      "Al 31 dicembre 1933 la Repubblica di Haiti è ancora soggetta all'occupazione militare statunitense (chiusura definitiva il 15 agosto 1934).",
    type: "field",
    color: "#3b82f6",
    coordinates: [
      [-73.20, 18.25], [-72.34, 18.54], [-71.85, 19.15],
    ],
    keyForts: [
      { name: "Port-au-Prince", coords: [-72.34, 18.54], desc: "Ultimo presidio militare USA nei Caraibi dopo l'evacuazione del Nicaragua (2 gen 1933)." },
    ],
    activeSteps: [92, 91, 90, 89, 88],
  },
  {
    id: "shanghai_dmz_truce_1932",
    name: "Zona Smilitarizzata di Shanghai (Tregua 5 Mag 1932)",
    nation: "CHI / JAP",
    builder: "Accordo di Tregua di Shanghai (Zhabei / Wusong)",
    description:
      "Perimetro smilitarizzato attorno a Shanghai cinese concordato il 5 maggio 1932 dopo gli scontri di gennaio–marzo.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [121.22, 31.38], [121.52, 31.36], [121.62, 31.15], [121.30, 31.12], [121.22, 31.38],
    ],
    keyForts: [
      { name: "Zhabei / Wusong", coords: [121.48, 31.28], desc: "Quartieri cinesi epicentro della resistenza della 19ª Armata." },
    ],
    activeSteps: [89],
  },
  {
    id: "kham_jinsha_truce_1932",
    name: "Linea di Tregua Sino-Tibetana sul Fiume Jinsha (Kham, 1932)",
    nation: "CHI vs TIB",
    builder: "Tregua d'Agosto–Ottobre 1932 (Sichuan / Qinghai)",
    description:
      "Linea di controllo de facto congelata lungo l'alto corso dello Yangtze (fiume Jinsha) dopo le offensive del Sichuan e del Qinghai.",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [98.60, 33.05], [98.25, 31.85], [98.95, 30.65], [99.10, 29.25],
    ],
    keyForts: [
      { name: "Yushu", coords: [97.00, 33.00], desc: "Consolidata dal Qinghai (Ma Bufang) nell'estate 1932." },
    ],
    activeSteps: [89],
  },
  {
    id: "chaco_boqueron_saavedra_1932",
    name: "Fronte di Boquerón / Saavedra / Nanawa (Chaco Non Dichiarato, Dic 1932)",
    nation: "PAR vs BOL",
    builder: "Offensiva Paraguayana (Gen. Estigarribia)",
    description:
      "Linea raggiunta dall'avanzata paraguayana dopo la riconquista di Boquerón (29 set 1932) davanti a Saavedra/Kilómetro Siete e Nanawa (nessuna dichiarazione formale di guerra ancora).",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [-60.85, -20.90], [-60.53, -21.70], [-59.95, -22.65], [-59.25, -23.35],
    ],
    keyForts: [
      { name: "Fortín Boquerón", coords: [-60.53, -21.70], desc: "Riconquistato dal Paraguay il 29 settembre 1932." },
    ],
    activeSteps: [89],
  },
  {
    id: "nicaragua_us_occupation_dec_1932",
    name: "Occupazione Militare USA del Nicaragua (Ultime Ore — Ritiro 2 Gen 1933)",
    nation: "USA / NIC",
    builder: "Marines USA (1927 – 2 Gennaio 1933)",
    description:
      "Al 31 dicembre 1932 gli ultimi contingenti di Marines statunitensi sono ancora presenti in Nicaragua (evacuazione definitiva due giorni dopo, il 2 gennaio 1933).",
    type: "field",
    color: "#3b82f6",
    coordinates: [
      [-87.10, 12.60], [-86.25, 12.14], [-85.55, 11.55],
    ],
    keyForts: [
      { name: "Managua", coords: [-86.25, 12.14], desc: "Juan Bautista Sacasa eletto presidente; ritiro USA il 2 gen 1933." },
    ],
    activeSteps: [92, 91, 90, 89],
  },
  {
    id: "manchuria_mukden_jinzhou_harbin_front_1931",
    name: "Fronte dell'Armata del Kwantung in Manciuria (Incidente di Mukden · Dic 1931)",
    nation: "JAP vs CHI",
    builder: "Armata del Kwantung (Mukden / Changchun / Jilin / Qiqihar)",
    description:
      "Al 31 dicembre 1931 il Giappone occupa Mukden, Changchun, Jilin e Qiqihar (NO Manciukuò ancora!). Jinzhou (cade il 3 gen 1932), Harbin (5 feb 1932) e Rehe restano ancora in mano cinese.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [121.05, 40.95], [122.15, 41.80], [123.50, 42.90], [124.20, 44.50], [125.45, 45.25], [126.90, 44.60], [128.80, 43.90],
    ],
    keyForts: [
      { name: "Jinzhou (Ancora CHI)", coords: [121.13, 41.11], desc: "Ultimo caposaldo cinese nel Liaoning sud-occidentale (cadrà il 3 gen 1932)." },
      { name: "Harbin (Ancora CHI)", coords: [126.64, 45.75], desc: "Metropoli settentrionale ancora sotto controllo cinese (cadrà il 5 feb 1932)." },
    ],
    activeSteps: [90],
  },
  {
    id: "ruijin_chinese_soviet_republic_1931",
    name: "Perimetro della Repubblica Sovietica Cinese (Ruijin, 7 Nov 1931)",
    nation: "CCP_CHI vs CHI",
    builder: "Armata Rossa Cinese (I Congresso Nazionale dei Soviet)",
    description:
      "Base sovietica centrale proclamata a Ruijin (Jiangxi meridionale) il 7 novembre 1931 dopo la sconfitta delle prime tre campagne di accerchiamento del KMT.",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [115.05, 26.25], [115.70, 26.85], [116.55, 26.35], [116.35, 25.35], [115.45, 25.40], [115.05, 26.25],
    ],
    keyForts: [
      { name: "Ruijin", coords: [116.02, 25.88], desc: "Capitale della Repubblica Sovietica Cinese (Presidente Mao Zedong)." },
    ],
    activeSteps: [90],
  },
  {
    id: "kumul_hami_rebellion_1931",
    name: "Rivolta di Kumul / Hami nello Xinjiang (1931)",
    nation: "XIN (Ribelli Uiguri & Hui)",
    builder: "Rivolta di Kumul & Cavalleria di Ma Zhongying",
    description:
      "Dalla primavera 1931 l'abolizione del Khanato di Kumul scatena la rivolta attorno a Hami contro il governatore Jin Shuren (Ürümqi). Nessuna 1ª ETR a Kashgar ancora (nov 1933).",
    type: "field",
    color: "#f97316",
    coordinates: [
      [91.80, 43.25], [93.52, 42.83], [94.80, 42.45],
    ],
    keyForts: [
      { name: "Hami / Kumul", coords: [93.52, 42.83], desc: "Epicentro della ribellione contro Jin Shuren." },
    ],
    activeSteps: [90],
  },
  {
    id: "libya_egypt_border_fence_kufra_1931",
    name: "Reticolato Confine Libia–Egitto & Presa di Kufra (1931)",
    nation: "ITA",
    builder: "Gen. Rodolfo Graziani (Cirenaica Italiana)",
    description:
      "Tra primavera ed estate 1931 l'Italia erige il reticolato di filo spinato lungo il confine egiziano per isolare la resistenza senussita; a gennaio cade Kufra e l'11 settembre è catturato Omar al-Mukhtar.",
    type: "medium",
    color: "#6b7280",
    coordinates: [
      [25.15, 31.58], [25.00, 30.20], [25.00, 29.00], [23.30, 24.20],
    ],
    keyForts: [
      { name: "Oasi di Kufra", coords: [23.30, 24.20], desc: "Occupata dalle colonne italiane il 19–20 gennaio 1931." },
    ],
    activeSteps: [90],
  },
  {
    id: "kham_tibet_sichuan_clashes_1931",
    name: "Linea di Scontri nello Kham (Tibet vs Qinghai/Sichuan, 1931)",
    nation: "TIB vs CHI",
    builder: "Frontiera Contesa Pre-Tregua del 1932",
    description:
      "Scontri di confine ancora attivi nel 1931 tra truppe tibetane e forze del Sichuan/Qinghai nell'altopiano dello Kham (nessuna tregua sul Jinsha fino al 1932).",
    type: "field",
    color: "#d97706",
    coordinates: [
      [96.80, 32.80], [97.90, 31.90], [98.40, 30.80], [98.70, 29.60],
    ],
    keyForts: [
      { name: "Chamdo / Confine Kham", coords: [97.18, 31.14], desc: "Settore avanzato tibetano al confine orientale." },
    ],
    activeSteps: [90],
  },
  // --- LINEE STORICHE 31 DICEMBRE 1930 (STEP_DIC_1930 = 91) ---
  {
    id: "jiangxi_first_encirclement_1930",
    name: "Prima Campagna di Accerchiamento nello Jiangxi (Dic 1930 · Pre-Ruijin)",
    nation: "CCP_CHI vs CHI",
    builder: "Armata Rossa Cinese (Mao Zedong / Zhu De) vs KMT",
    description:
      "Al 31 dicembre 1930 la base rurale del PCC nello Jiangxi meridionale respinge la Prima Campagna di Accerchiamento nazionalista (e affronta l'Incidente di Futian). La Repubblica Sovietica Cinese di Ruijin nascerà solo il 7 nov 1931.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [115.10, 26.85], [116.10, 26.95], [116.50, 26.15], [115.70, 25.55], [114.95, 26.05], [115.10, 26.85],
    ],
    keyForts: [
      { name: "Ningdu / Donggu (Jiangxi)", coords: [116.01, 26.47], desc: "Epicentro della difesa dell'Armata Rossa nella 1ª Campagna." },
    ],
    activeSteps: [91],
  },
  {
    id: "kufra_senussi_holdout_fezzan_1930",
    name: "Roccaforte Senussita di Kufra vs Fezzan Riconquistato (Dic 1930)",
    nation: "SENUSSI vs ITA",
    builder: "Ordine Senussita (Kufra) vs Regio Esercito (Graziani)",
    description:
      "Dopo la riconquista italiana del Fezzan (gen–feb 1930), l'oasi di Kufra (LYKF) resiste ancora saldamente in mano all'Ordine Senussita al 31 dicembre 1930 (cadrà soltanto il 19–20 gennaio 1931).",
    type: "field",
    color: "#1f2937",
    coordinates: [
      [21.60, 25.80], [23.30, 25.95], [24.85, 24.85], [24.45, 22.90], [22.25, 22.80], [21.60, 25.80],
    ],
    keyForts: [
      { name: "Kufra (Al-Jawf)", coords: [23.30, 24.20], desc: "Ultima roccaforte senussita libera fino al 19–20 gennaio 1931." },
    ],
    activeSteps: [91],
  },
  {
    id: "nghe_tinh_soviets_annam_1930",
    name: "Soviet Contadini di Nghệ-Tĩnh (Annam · Dic 1930)",
    nation: "F_IND (Insurrezione)",
    builder: "Comitati Contadini di Nghệ An e Hà Tĩnh",
    description:
      "Dopo la repressione di Yên Bái (feb 1930), i Soviet di Nghệ-Tĩnh restano attivi nell'Annam centro-settentrionale (Vinh / Hà Tĩnh) contro l'amministrazione coloniale francese.",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [104.85, 19.35], [105.70, 18.67], [106.10, 18.10],
    ],
    keyForts: [
      { name: "Vinh / Nghệ An", coords: [105.68, 18.67], desc: "Cuore della rivolta contadina del 1930–1931." },
    ],
    activeSteps: [91],
  },
  {
    id: "saya_san_tharrawaddy_burma_1930",
    name: "Insurrezione di Saya San in Birmania (Tharrawaddy · 22 Dic 1930)",
    nation: "RAJ (Birmania)",
    builder: "Movimento Galon / Saya San",
    description:
      "Il 22 dicembre 1930 esplode nel distretto rurale di Tharrawaddy la vasta rivolta anticoloniale birmana guidata da Saya San contro il British Raj.",
    type: "field",
    color: "#d97706",
    coordinates: [
      [95.30, 18.15], [95.80, 17.65], [96.25, 17.10],
    ],
    keyForts: [
      { name: "Tharrawaddy", coords: [95.79, 17.65], desc: "Focolaio iniziale dell'insurrezione birmana (22 dic 1930)." },
    ],
    activeSteps: [91],
  },
  {
    id: "kham_tibet_sichuan_1930",
    name: "Scontri di Confine nello Kham (Tibet vs Sichuan · 1930)",
    nation: "TIB vs CHI",
    builder: "Frontiera Contesa Sino-Tibetana",
    description:
      "Scontri locali lungo il confine orientale tibetano nello Kham nel corso del 1930.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [96.80, 32.80], [97.90, 31.90], [98.40, 30.80], [98.70, 29.60],
    ],
    keyForts: [
      { name: "Chamdo", coords: [97.18, 31.14], desc: "Caposaldo orientale del Tibet nello Kham." },
    ],
    activeSteps: [91],
  },
  // --- LINEE STORICHE 31 DICEMBRE 1929 (STEP_DIC_1929 = 92) ---
  {
    id: "rhineland_zone3_french_occupation_1929",
    name: "3ª Zona d'Occupazione Francese della Renania (Magonza & Palatinato · Dic 1929)",
    nation: "FRA / GER",
    builder: "Esercito Francese (Armée du Rhin · fino al 30 Giu 1930)",
    description:
      "Dopo lo sgombero della 2ª Zona renana (Coblenza 30 nov, Wiesbaden ~12 dic 1929), al 31 dicembre 1929 resta ancora attiva la 3ª Zona francese su Magonza e il Palatinato (DEB3*), evacuata solo il 30 giugno 1930.",
    type: "medium",
    color: "#3b82f6",
    coordinates: [
      [7.15, 49.45], [7.80, 49.75], [8.27, 50.00], [8.48, 49.48], [8.22, 49.02], [7.35, 49.15],
    ],
    keyForts: [
      { name: "Mainz / Magonza (3ª Zona FRA)", coords: [8.27, 50.00], desc: "Ultimo presidio francese in Renania (fino al 30 giu 1930)." },
      { name: "Koblenz / Coblenza (Evacuata 30 Nov)", coords: [7.60, 50.36], desc: "2ª Zona già sgomberata dalla Francia." },
    ],
    activeSteps: [92],
  },
  {
    id: "sino_soviet_cer_conflict_manzhouli_1929",
    name: "Conflitto Sino-Sovietico sulla CER & Protocollo di Chabarovsk (1929)",
    nation: "SOV vs CHI",
    builder: "Armata Speciale dell'Estremo Oriente (Bljucher) vs Zhang Xueliang",
    description:
      "Dopo le incursioni sovietiche su Manzhouli, Hailar/Jalainur e Fuyuan (ott–nov 1929), il Protocollo di Chabarovsk (22 dic 1929) ripristina la gestione congiunta della Ferrovia Orientale Cinese lasciando la Manciuria al 100% cinese.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [117.45, 49.60], [119.77, 49.22], [123.00, 48.00], [126.64, 45.75], [131.15, 44.40], [134.28, 48.37],
    ],
    keyForts: [
      { name: "Manzhouli / Jalainur", coords: [117.45, 49.60], desc: "Nodi ferroviari occupati temporaneamente dall'URSS (nov 1929)." },
      { name: "Chabarovsk", coords: [135.07, 48.48], desc: "Firma del Protocollo del 22 dicembre 1929." },
    ],
    activeSteps: [92],
  },
  {
    id: "ararat_kurdish_republic_agri_1929",
    name: "Repubblica Curda di Ararat — Zona Attiva (Monte Ağrı · Dic 1929)",
    nation: "ARARAT vs TUR",
    builder: "Movimento Xoybûn (Ibrahim Heski / Ihsan Nuri Pasha)",
    description:
      "Al 31 dicembre 1929 la Repubblica di Ararat controlla de facto il massiccio del Monte Ağrı (TRA21). Sarà definitivamente repressa dall'esercito turco solo nel settembre 1930.",
    type: "field",
    color: "#d97706",
    coordinates: [
      [43.45, 39.85], [44.30, 40.05], [44.80, 39.65], [44.20, 39.25], [43.40, 39.45], [43.45, 39.85],
    ],
    keyForts: [
      { name: "Monte Ararat / Kurdava", coords: [44.30, 39.70], desc: "Roccaforte curda attiva fino al settembre 1930." },
    ],
    activeSteps: [94, 93, 92],
  },
  {
    id: "libya_fezzan_kufra_senussi_front_1929",
    name: "Fronte Libico al 29° Parallelo (Fezzan & Kufra Liberi · Dic 1929)",
    nation: "SENUSSI vs ITA",
    builder: "Resistenza Senussita vs Governatorato Badoglio",
    description:
      "Al 31 dicembre 1929 l'Italia controlla le coste e l'oasi di Giofra, ma l'intero Fezzan (Murzuq, Sabha, Ghat) e l'oasi di Kufra restano ancora liberi sotto l'Ordine Senussita (Fezzan riconquistato gen–feb 1930, Kufra gen 1931).",
    type: "field",
    color: "#1f2937",
    coordinates: [
      [9.50, 29.00], [15.95, 29.12], [19.50, 28.00], [22.00, 27.50], [25.00, 27.00],
    ],
    keyForts: [
      { name: "Murzuq / Fezzan", coords: [13.91, 25.91], desc: "Riconquista italiana solo tra gennaio e febbraio 1930." },
      { name: "Kufra (Al-Jawf)", coords: [23.30, 24.20], desc: "Libera fino al 19–20 gennaio 1931." },
    ],
    activeSteps: [92],
  },
  {
    id: "gutian_jiangxi_fujian_ccp_base_1929",
    name: "Base Rurale PCC — Conferenza di Gutian (Jiangxi Sud / Fujian Occ. · Dic 1929)",
    nation: "CCP_CHI vs CHI",
    builder: "IV Armata Rossa Cinese (Mao Zedong / Zhu De)",
    description:
      "Evacuate le montagne di Jinggangshan a inizio 1929, a fine dicembre Mao Zedong e Zhu De tengono la Conferenza di Gutian stabilendo la supremazia politica del Partito sull'Armata Rossa (pre-Ruijin nov 1931).",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [115.20, 26.20], [116.10, 26.15], [117.02, 25.22], [116.10, 24.85], [115.20, 25.40], [115.20, 26.20],
    ],
    keyForts: [
      { name: "Gutian (Fujian Occ.)", coords: [116.82, 25.23], desc: "Sede della storica Conferenza di fine dicembre 1929." },
    ],
    activeSteps: [92],
  },
  // --- LINEE STORICHE 31 DICEMBRE 1928 (STEP_DIC_1928 = 93) ---
  {
    id: "rhineland_zones2_3_allied_occupation_1928",
    name: "2ª & 3ª Zona d'Occupazione Alleata della Renania (Coblenza, Wiesbaden, Magonza · Dic 1928)",
    nation: "FRA / UK / GER",
    builder: "Armée du Rhin (FRA) & BAOR (UK)",
    description:
      "Al 31 dicembre 1928 sono ENTRAMBE ancora attive sia la 2ª Zona renana (Coblenza/Treviri FRA, Wiesbaden UK — evacuate nov–dic 1929) sia la 3ª Zona francese (Magonza e Palatinato — evacuata il 30 giu 1930).",
    type: "medium",
    color: "#3b82f6",
    coordinates: [
      [6.45, 50.65], [7.60, 50.36], [8.24, 50.08], [8.48, 49.48], [8.22, 49.02], [7.15, 49.25], [6.45, 50.65],
    ],
    keyForts: [
      { name: "Koblenz (2ª Zona FRA)", coords: [7.60, 50.36], desc: "Sgomberata solo il 30 nov 1929." },
      { name: "Wiesbaden (2ª Zona UK / BAOR)", coords: [8.24, 50.08], desc: "Sgomberata solo a metà dic 1929." },
      { name: "Mainz (3ª Zona FRA)", coords: [8.27, 50.00], desc: "Ultimo presidio in Renania fino al 30 giu 1930." },
    ],
    activeSteps: [93],
  },
  {
    id: "shandong_jinan_incident_jap_1928",
    name: "Corridoio Occupato dal Giappone nello Shandong (Incidente di Jinan · 1928–1929)",
    nation: "JAP vs CHI",
    builder: "Esercito Imperiale Giapponese (6ª Divisione)",
    description:
      "Dopo gli scontri del maggio 1928, il Giappone occupa temporaneamente Jinan e il corridoio ferroviario Jiaoji fino a Qingdao (evacuazione nel maggio 1929).",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [116.85, 36.70], [117.00, 36.65], [118.10, 36.82], [119.15, 36.71], [120.38, 36.07],
    ],
    keyForts: [
      { name: "Jinan (Occupata JAP)", coords: [117.00, 36.65], desc: "Presidio temporaneo fino al maggio 1929." },
    ],
    activeSteps: [93],
  },
  {
    id: "jinggangshan_ccp_mountain_base_1928",
    name: "Rocca Montana PCC di Jinggangshan (Confine Hunan–Jiangxi · Dic 1928)",
    nation: "CCP_CHI vs CHI",
    builder: "IV Armata Rossa Cinese (Mao Zedong / Zhu De)",
    description:
      "Base rivoluzionaria del PCC stabilita da Mao Zedong e Zhu De sul confine Hunan–Jiangxi nell'aprile 1928 (evacuazione verso lo Jiangxi meridionale/Ruijin a inizio 1929).",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [113.85, 26.85], [114.45, 26.90], [114.55, 26.30], [113.90, 26.25], [113.85, 26.85],
    ],
    keyForts: [
      { name: "Ciping / Jinggangshan", coords: [114.17, 26.57], desc: "Quartier generale della IV Armata Rossa nel 1928." },
    ],
    activeSteps: [93],
  },
  {
    id: "chaco_fortin_vanguardia_crisis_1928",
    name: "Frontiera del Chaco Boreal — Crisi Fortín Vanguardia / Boquerón (Dic 1928)",
    nation: "PAR vs BOL",
    builder: "Posti Avanzati Boliviani e Paraguayani",
    description:
      "Dopo l'attacco paraguayano a Fortín Vanguardia (5 dic) e la rappresaglia boliviana a Fortín Boquerón (~14 dic), la frontiera del Chaco Boreal entra in crisi diplomatica aperta (nessuna guerra dichiarata fino al 1932).",
    type: "field",
    color: "#ea580c",
    coordinates: [
      [-58.15, -19.20], [-58.85, -19.65], [-59.45, -20.50], [-59.84, -21.94],
    ],
    keyForts: [
      { name: "Fortín Vanguardia (5 Dic)", coords: [-58.85, -19.65], desc: "Distrutto da reparto paraguayano il 5 dicembre 1928." },
      { name: "Fortín Boquerón (~14 Dic)", coords: [-59.84, -21.94], desc: "Rappresaglia militare boliviana." },
    ],
    activeSteps: [93],
  },
  {
    id: "libya_29th_parallel_fezzan_1928",
    name: "Linea Italiana del 29° Parallelo in Libia (Fezzan & Kufra Liberi · Dic 1928)",
    nation: "ITA vs SENUSSI",
    builder: "Truppe Coloniali Italiane vs Resistenza Senussita",
    description:
      "Con le operazioni del 1928 l'Italia raggiunge il 29° parallelo (Sirtica, Giofra, Zella), saldando Tripolitania e Cirenaica. L'intero Fezzan (5 province) e Kufra restano liberi.",
    type: "field",
    color: "#1f2937",
    coordinates: [
      [9.50, 29.00], [15.95, 29.12], [17.55, 28.55], [21.50, 28.00], [25.00, 27.50],
    ],
    keyForts: [
      { name: "Giofra / Hon (Occupata 1928)", coords: [15.95, 29.12], desc: "Caposaldo dell'avanzata al 29° parallelo." },
      { name: "Murzuq & Kufra (Liberi)", coords: [23.30, 24.20], desc: "Riconquistati solo nel 1930/1931." },
    ],
    activeSteps: [93],
  },
  // --- LINEE STORICHE 31 DICEMBRE 1927 (STEP_DIC_1927 = 94) ---
  {
    id: "china_nanjing_vs_beiyang_front_1927",
    name: "Frattura Cina 1927: Governo Nazionale KMT (Nanchino) vs Governo Beiyang (Pechino)",
    nation: "CHI vs BEIYANG",
    builder: "Fronte della Spedizione del Nord (Sospesa tra Nanchino e Pechino)",
    description:
      "Al 31 dicembre 1927 la Cina è spaccata lungo la linea Shandong–Hebei–Henan–Shanxi: a nord il Governo Beiyang (Zhang Zuolin, bandiera a 5 colori BEIYANG_1912); a sud e lungo lo Yangtze il Governo Nazionale KMT (Nanchino).",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [110.50, 40.30], [114.20, 36.10], [117.10, 34.30], [119.30, 34.60], [120.40, 35.90],
    ],
    keyForts: [
      { name: "Pechino (Capitale Beiyang)", coords: [116.40, 39.90], desc: "Ancora chiamata Pechino (Beiping solo nel giu 1928)." },
      { name: "Nanchino (Capitale KMT)", coords: [118.79, 32.06], desc: "Sede del Governo Nazionale dal 18 aprile 1927." },
    ],
    activeSteps: [94],
  },
  {
    id: "jinggangshan_nanchang_ccp_1927",
    name: "Guerra Civile Cinese — Arco Nanchang / Jinggangshan (PCC · 1927)",
    nation: "CCP_CHI vs CHI",
    builder: "Armata Rossa Cinese (Mao Zedong / Zhu De)",
    description:
      "Dopo la Rivolta di Nanchang (1° ago) e il Raccolto d'Autunno (set), il PCC stabilisce ad ottobre 1927 la prima base rurale montuosa sui monti Jinggangshan (confine Hunan–Jiangxi).",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [115.86, 28.68], [114.95, 27.60], [114.17, 26.57], [114.55, 26.30],
    ],
    keyForts: [
      { name: "Nanchang (1° Ago 1927)", coords: [115.86, 28.68], desc: "Scoppio dell'insurrezione armata del PCC." },
      { name: "Jinggangshan (Ott 1927)", coords: [114.17, 26.57], desc: "Prima base rurale di Mao Zedong." },
    ],
    activeSteps: [94],
  },
  {
    id: "labrador_privy_council_border_1927",
    name: "Confine del Labrador — Sentenza Privy Council (1° Mar 1927)",
    nation: "NFLD vs CAN",
    builder: "Comitato Giudiziario del Privy Council (Londra)",
    description:
      "Il 1° marzo 1927 il Privy Council assegna l'intero bacino idrografico interno del Labrador al Dominion di Terranova (CA_NL = NFLD) respingendo le rivendicazioni del Québec.",
    type: "medium",
    color: "#38bdf8",
    coordinates: [
      [-64.50, 60.20], [-66.50, 55.00], [-65.50, 52.00], [-57.10, 51.40],
    ],
    keyForts: [
      { name: "Labrador Interno (NFLD)", coords: [-60.32, 53.30], desc: "Assegnato al Dominion di Terranova nel 1927." },
    ],
    activeSteps: [94],
  },
  {
    id: "rhineland_zones2_3_allied_occupation_1927",
    name: "2ª & 3ª Zona d'Occupazione Alleata della Renania (Dic 1927)",
    nation: "FRA / UK / BEL / GER",
    builder: "Armée du Rhin & BAOR (Colonia già evacuata 1926)",
    description:
      "Al 31 dicembre 1927 restano occupate la 2ª Zona (Coblenza/Treviri FRA+BEL, Wiesbaden UK) e la 3ª Zona (Magonza/Palatinato FRA).",
    type: "medium",
    color: "#3b82f6",
    coordinates: [
      [6.45, 50.65], [7.60, 50.36], [8.24, 50.08], [8.48, 49.48], [8.22, 49.02], [7.15, 49.25], [6.45, 50.65],
    ],
    keyForts: [
      { name: "Coblenza & Wiesbaden (2ª Zona)", coords: [7.60, 50.36], desc: "Evacuate solo nel nov–dic 1929." },
    ],
    activeSteps: [94],
  },
  {
    id: "libya_coastal_hold_vs_interior_1927",
    name: "Controllo Costiero Italiano in Libia (7 Province SENUSSI Libere · Dic 1927)",
    nation: "ITA vs SENUSSI",
    builder: "Tripolitania e Cirenaica Italiane vs Resistenza Senussita",
    description:
      "Prima dell'avanzata del 1928 sul 29° parallelo, l'Italia controlla soltanto la fascia settentrionale costiera: Giofra (LYJU), l'intero Fezzan e Kufra (7 province) restano liberi.",
    type: "field",
    color: "#1f2937",
    coordinates: [
      [9.50, 30.80], [15.10, 31.15], [18.50, 30.30], [22.00, 29.80], [25.00, 29.50],
    ],
    keyForts: [
      { name: "Giofra / LYJU (Libera nel 1927)", coords: [15.95, 29.12], desc: "Occupata dagli italiani solo nel 1928." },
    ],
    activeSteps: [94],
  },
  // ── 95: SCENARIO 31 DICEMBRE 1926 (6 LINEE TATTICHE — ZERO ARARAT!) ──
  {
    id: "china_northern_expedition_yangtze_front_1926",
    name: "Fronte Spedizione del Nord (Wuhan–Nanchang–Fuzhou vs Sun Chuanfang · Dic 1926)",
    nation: "CHI vs BEIYANG",
    builder: "Governo Nazionale KMT (Primo Fronte Unito) vs Lega delle Cinque Province & Beiyang",
    description:
      "Linea del fronte al 31 dicembre 1926 dopo la presa KMT di Wuhan (10 ott), Nanchang (nov) e Fuzhou (dic); Sun Chuanfang tiene ancora Shanghai, Nanchino, Zhejiang e Anhui.",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [111.30, 32.10], [114.30, 31.60], [116.20, 30.10], [117.80, 28.40], [120.00, 27.10],
    ],
    keyForts: [
      { name: "Wuhan (10 Ott 1926)", coords: [114.30, 30.59], desc: "Nuova sede designata del Governo Nazionale KMT." },
      { name: "Shanghai / Nanchino (Sun Chuanfang)", coords: [121.47, 31.23], desc: "Cadono al KMT solo feb–mar 1927." },
    ],
    activeSteps: [95],
  },
  {
    id: "rhineland_zone1_evacuated_zones2_3_1926",
    name: "Renania 2ª & 3ª Zona Occupate (1ª Zona Colonia Evacuata 31 Gen 1926)",
    nation: "FRA/UK/BEL vs GER",
    builder: "Trattato di Versailles & Trattati di Locarno",
    description:
      "Dopo l'evacuazione britannico-belga della 1ª Zona (Colonia, 31 gen 1926), restano occupate soltanto la 2ª Zona (Coblenza/Wiesbaden) e la 3ª Zona (Magonza/Palatinato); l'intera Renania rimane DMZ.",
    type: "field",
    color: "#3b82f6",
    coordinates: [
      [6.45, 50.65], [7.60, 50.36], [8.24, 50.08], [8.48, 49.48], [8.22, 49.02], [7.15, 49.25], [6.45, 50.65],
    ],
    keyForts: [
      { name: "Coblenza & Wiesbaden (2ª Zona)", coords: [7.60, 50.36], desc: "Ancora presidiate (evacuazione 1929)." },
    ],
    activeSteps: [95],
  },
  {
    id: "great_syrian_revolt_active_1926",
    name: "Grande Rivolta Siriana Attiva (Suwayda / Ghuta / Damasco · Dic 1926)",
    nation: "FRA vs Insorti Siriani",
    builder: "Mandato Francese della Siria vs Movimento Druso-Nazionalista",
    description:
      "Nonostante la ripresa francese di Suwayda ad aprile, focolai della Grande Rivolta Siriana restano attivi tra Ghuta, Damasco e Jabal al-Druze fino alla metà del 1927.",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [35.80, 32.60], [36.56, 32.71], [36.45, 33.48], [36.05, 33.65],
    ],
    keyForts: [
      { name: "Suwayda / Damasco", coords: [36.28, 33.51], desc: "Teatro principale della rivolta 1925–1927." },
    ],
    activeSteps: [95],
  },
  {
    id: "soviet_arctic_sector_decree_1926",
    name: "Settore Artico Sovietico (Decreto CEC 15 Apr 1926)",
    nation: "SOV",
    builder: "Presidium del Comitato Esecutivo Centrale dell'URSS",
    description:
      "Rivendicazione sovietica su tutte le terre e isole comprese tra la costa settentrionale dell'URSS e il Polo Nord nei meridiani 32°04'35\"E e 168°49'30\"W.",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [32.08, 69.50], [32.08, 78.50], [80.00, 81.50], [140.00, 80.50], [179.00, 72.00],
    ],
    keyForts: [
      { name: "Meridiano 32°04'35\"E", coords: [32.08, 71.00], desc: "Limite occidentale del settore artico URSS." },
    ],
    activeSteps: [95],
  },
  {
    id: "labrador_disputed_boundary_1926",
    name: "Confine Interno del Labrador Conteso (Québec vs Terranova · Pre-1° Mar 1927)",
    nation: "CAN vs NFLD",
    builder: "Disputa Inter-Dominion davanti al Privy Council di Londra",
    description:
      "Al 31 dicembre 1926 l'entroterra del Labrador è ancora giuridicamente conteso tra Québec (Canada) e Dominion di Terranova; la sentenza arriverà il 1° marzo 1927.",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [-67.10, 54.80], [-65.50, 52.00], [-60.50, 52.00], [-57.10, 51.40],
    ],
    keyForts: [
      { name: "Entroterra Conteso", coords: [-62.50, 53.30], desc: "Assegnato a Terranova dal Privy Council il 1° mar 1927." },
    ],
    activeSteps: [95],
  },
  {
    id: "libya_coastal_hold_vs_interior_1926",
    name: "Controllo Costiero Italiano in Libia (7 Province SENUSSI Libere · Dic 1926)",
    nation: "ITA vs SENUSSI",
    builder: "Tripolitania e Cirenaica Italiane vs Resistenza Senussita",
    description:
      "Controllo italiano limitato alla fascia costiera settentrionale: Giofra (LYJU), Fezzan e Kufra (7 province) restano liberi sotto la resistenza senussita.",
    type: "field",
    color: "#1f2937",
    coordinates: [
      [9.50, 30.80], [15.10, 31.15], [18.50, 30.30], [22.00, 29.80], [25.00, 29.50],
    ],
    keyForts: [
      { name: "Giofra / LYJU (Libera nel 1926)", coords: [15.95, 29.12], desc: "Occupata dagli italiani solo nel 1928." },
    ],
    activeSteps: [95],
  },
  // ── 96: SCENARIO 31 DICEMBRE 1925 (6 LINEE TATTICHE) ──
  {
    id: "rhineland_all_3_zones_occupied_ruhr_evacuated_1925",
    name: "Renania Tutte e 3 le Zone Occupate (Colonia Inclusa · Ruhr Evacuata Lug–Ago 1925)",
    nation: "UK/FRA/BEL vs GER",
    builder: "Trattato di Versailles & Piano Dawes",
    description:
      "Dopo l'evacuazione della Ruhr e di Düsseldorf/Duisburg (lug–ago 1925), tutte e tre le zone renane di Versailles restano ancora occupate, inclusa la 1ª Zona (Colonia, evacuata il 31 gen 1926).",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [6.10, 51.35], [7.25, 51.05], [7.60, 50.36], [8.24, 50.08], [8.48, 49.48], [8.22, 49.02], [7.15, 49.25], [6.10, 51.35],
    ],
    keyForts: [
      { name: "Colonia (1ª Zona · Ancora UK/BEL)", coords: [6.96, 50.94], desc: "Evacuata solo il 31 gennaio 1926." },
    ],
    activeSteps: [96],
  },
  {
    id: "rif_republic_alhucemas_besieged_1925",
    name: "Repubblica del Rif Accerchiata (Post-Alhucemas Set 1925)",
    nation: "SPR/FRA vs RIF",
    builder: "Offensiva Congiunta Franco-Spagnola vs Abd el-Krim",
    description:
      "Dopo lo sbarco spagnolo di Alhucemas (8 set) e la presa di Ajdir (2 ott), la Repubblica del Rif resiste ancora nelle zone montuose interne fino al 27 maggio 1926.",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [-5.10, 35.10], [-4.30, 35.25], [-3.75, 35.15], [-3.10, 34.80], [-4.40, 34.65],
    ],
    keyForts: [
      { name: "Alhucemas / Ajdir", coords: [-3.90, 35.20], desc: "Sbarco spagnolo dell'8 settembre 1925." },
    ],
    activeSteps: [96],
  },
  {
    id: "great_syrian_revolt_peak_1925",
    name: "Grande Rivolta Siriana al Culmine (Jabal al-Druze / Damasco Ott 1925)",
    nation: "FRA vs Insorti Siriani",
    builder: "Mandato Francese della Siria vs Movimento Druso-Nazionalista",
    description:
      "Al 31 dicembre 1925 la Grande Rivolta Siriana divampa tra Jabal al-Druze, Ghuta e Damasco (bombardata dall'artiglieria francese il 18–20 ottobre).",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [35.75, 32.55], [36.56, 32.71], [36.45, 33.50], [36.00, 33.70],
    ],
    keyForts: [
      { name: "Damasco (18–20 Ott 1925)", coords: [36.28, 33.51], desc: "Bombardamento francese della capitale siriana." },
    ],
    activeSteps: [96],
  },
  {
    id: "hejaz_nejd_medina_jeddah_fall_1925",
    name: "Conquista de facto del Hejaz (Medina 5 Dic & Gedda 17 Dic · Asir Indip.)",
    nation: "SAU (Nejd) vs Hejaz / ASIR",
    builder: "Sultanato del Nejd di Ibn Saud",
    description:
      "Dopo la presa di Medina e Gedda il Hejaz cade sotto controllo de facto del Nejd (titolo Re del Hejaz solo l'8 gen 1926); l'Emirato idrisita dell'Asir resta indipendente a sud.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [39.61, 24.47], [39.17, 21.54], [40.40, 19.60], [42.63, 17.15],
    ],
    keyForts: [
      { name: "Gedda (17 Dic 1925)", coords: [39.17, 21.54], desc: "Caduta ultima roccaforte hascemita." },
    ],
    activeSteps: [96],
  },
  {
    id: "china_canton_kmt_base_pre_expedition_1925",
    name: "Base KMT di Canton (Pre-Spedizione del Nord 1926)",
    nation: "CHI vs BEIYANG",
    builder: "Governo Nazionale KMT (1° Lug 1925)",
    description:
      "Confine settentrionale della base rivoluzionaria KMT–PCC nel Guangdong/Guangxi al 31 dicembre 1925: la Spedizione del Nord partirà soltanto il 9 luglio 1926.",
    type: "field",
    color: "#3b82f6",
    coordinates: [
      [108.50, 24.90], [111.50, 25.30], [113.80, 25.00], [116.80, 24.40],
    ],
    keyForts: [
      { name: "Canton (1° Lug 1925)", coords: [113.26, 23.13], desc: "Sede del Governo Nazionale KMT." },
    ],
    activeSteps: [96],
  },
  {
    id: "oltre_giuba_and_somaliland_1925",
    name: "Oltre Giuba (Colonia Separata 29 Giu 1925) & Operazioni De Vecchi",
    nation: "ITA vs Sultanati Somali",
    builder: "Regno d'Italia — Corno d'Africa",
    description:
      "Cessione britannica dell'Oltre Giuba (Chisimaio, colonia italiana separata fino al 30 giu 1926) e campagne di sottomissione dei sultanati di Obbia e Migiurtinia (ott 1925).",
    type: "field",
    color: "#0ea5e9",
    coordinates: [
      [41.00, 2.20], [42.55, -0.36], [45.34, 2.04], [48.52, 5.35], [50.80, 10.50],
    ],
    keyForts: [
      { name: "Chisimaio / Oltre Giuba", coords: [42.55, -0.36], desc: "Ceduta dal Kenya UK il 29 giugno 1925." },
    ],
    activeSteps: [96],
  },
  // ── 97: SCENARIO 31 DICEMBRE 1924 (6 LINEE TATTICHE) ──
  {
    id: "ruhr_and_all_rhineland_zones_occupied_1924",
    name: "Ruhr, Düsseldorf & Tutte e 3 le Zone Renane Ancora Occupate (Dic 1924)",
    nation: "FRA/BEL/UK vs GER",
    builder: "Trattato di Versailles & Occupazione della Ruhr (1923–1925)",
    description:
      "Nonostante il Piano Dawes, al 31 dicembre 1924 Francia e Belgio occupano ancora Ruhr (Essen/Bochum/Dortmund) e Düsseldorf/Duisburg, oltre a tutte e tre le zone renane.",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [6.10, 51.60], [7.60, 51.60], [7.80, 51.20], [7.60, 50.36], [8.24, 50.08], [8.48, 49.48], [8.22, 49.02], [7.15, 49.25], [6.10, 51.60],
    ],
    keyForts: [
      { name: "Essen (Ruhr)", coords: [7.01, 51.45], desc: "Evacuata solo il 31 lug 1925." },
      { name: "Colonia (1ª Zona)", coords: [6.96, 50.94], desc: "Evacuata solo il 31 gen 1926." },
    ],
    activeSteps: [97],
  },
  {
    id: "hejaz_split_mecca_nejd_vs_medina_jeddah_1924",
    name: "Hejaz Spaccato (Nejd a La Mecca/Ta'if vs Re Ali a Medina/Gedda · Dic 1924)",
    nation: "SAU (Nejd) vs HEJAZ",
    builder: "Seconda Guerra Saudita–Hascemita",
    description:
      "Dopo la presa di Ta'if (5 set) e La Mecca (13 ott), il Hejaz è spaccato tra Sultanato del Nejd e il Regno hascemita di Re Ali che conserva Medina, Gedda, Yanbu, Ma'an e Aqaba.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [38.50, 22.90], [39.83, 22.40], [41.20, 21.60], [41.00, 19.80],
    ],
    keyForts: [
      { name: "La Mecca (Nejd · 13 Ott)", coords: [39.83, 21.39], desc: "Presa dalle milizie Ikhwan." },
      { name: "Medina (Hejaz)", coords: [39.61, 24.47], desc: "Cade solo il 5 dic 1925." },
    ],
    activeSteps: [97],
  },
  {
    id: "rif_republic_max_expansion_xauen_1924",
    name: "Massima Espansione della Repubblica del Rif (Post-Xauen Nov 1924)",
    nation: "RIF vs SPR",
    builder: "Abd el-Krim — Ritiro Spagnolo dall'Entroterra",
    description:
      "Dopo lo sgombero spagnolo di Xauen (Chefchaouen) nel novembre 1924, la Repubblica del Rif raggiunge la massima estensione montuosa nel nord del Marocco.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [-5.45, 35.10], [-4.30, 35.35], [-3.30, 35.10], [-2.80, 34.70], [-4.90, 34.55],
    ],
    keyForts: [
      { name: "Xauen / Chefchaouen", coords: [-5.26, 35.17], desc: "Evacuata dagli spagnoli nel nov 1924." },
    ],
    activeSteps: [97],
  },
  {
    id: "sakhalin_north_japanese_occupation_1924",
    name: "Occupazione Giapponese di Sakhalin Settentrionale (Pre-Mag 1925)",
    nation: "JAP vs SOV",
    builder: "Intervento Giapponese in Siberia (1920–1925)",
    description:
      "Al 31 dicembre 1924 il Giappone occupa ancora la metà settentrionale di Sakhalin a nord del 50° parallelo (evacuata il 15 maggio 1925 dopo il Trattato di Pechino).",
    type: "field",
    color: "#f97316",
    coordinates: [
      [142.00, 50.00], [144.20, 50.00], [143.20, 54.20], [141.90, 53.30],
    ],
    keyForts: [
      { name: "Aleksandrovsk-Sachalinskij", coords: [142.16, 50.90], desc: "Restituita all'URSS il 15 mag 1925." },
    ],
    activeSteps: [97],
  },
  {
    id: "central_asia_national_delimitation_1924",
    name: "Delimitazione Nazionale dell'Asia Centrale (27 Ott 1924)",
    nation: "SOV",
    builder: "CEC URSS — Fine Bukhara, Khorezm & Turkestan ASSR",
    description:
      "Ricomposizione etno-nazionale che sostituisce Turkestan ASSR, Bukhara e Khorezm con RSS Uzbeka (incl. RSSA Tagika), RSS Turkmena e O.A. Kara-Kirghisa (ratifica unionale 13 mag 1925).",
    type: "field",
    color: "#b91c1c",
    coordinates: [
      [54.00, 41.50], [60.00, 42.50], [66.50, 43.00], [72.50, 41.00], [70.00, 38.00], [62.00, 36.50],
    ],
    keyForts: [
      { name: "Bukhara / Samarcanda", coords: [64.42, 39.77], desc: "Nucleo della nuova RSS Uzbeka." },
    ],
    activeSteps: [97],
  },
  {
    id: "mosul_brussels_line_1924",
    name: "Linea di Bruxelles su Mosul (29 Ott 1924)",
    nation: "UK/IRQ vs TUR",
    builder: "Consiglio della Società delle Nazioni",
    description:
      "Frontiera provvisoria tracciata dal Consiglio SdN mantenendo il vilayet conteso di Mosul sotto amministrazione britannico-irachena in attesa del lodo definitivo (dic 1925).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [41.30, 37.10], [42.60, 37.35], [44.00, 37.25], [44.80, 36.90],
    ],
    keyForts: [
      { name: "Mosul", coords: [43.13, 36.34], desc: "Contesa fino al Trattato di Ankara (giu 1926)." },
    ],
    activeSteps: [97],
  },
  // ── 98: SCENARIO 31 DICEMBRE 1923 (6 LINEE TATTICHE) ──
  {
    id: "ruhr_and_all_rhineland_zones_occupied_1923",
    name: "Ruhr (11 Gen 1923), Düsseldorf & 3 Zone Renane Occupate",
    nation: "FRA/BEL/UK vs GER",
    builder: "Occupazione Franco-Belga della Ruhr & Trattato di Versailles",
    description:
      "L'11 gennaio 1923 Francia e Belgio occupano Essen, Bochum e Dortmund saldandosi con Düsseldorf/Duisburg e le tre zone renane già presidiate.",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [6.10, 51.60], [7.60, 51.60], [7.80, 51.20], [7.60, 50.36], [8.24, 50.08], [8.48, 49.48], [8.22, 49.02], [7.15, 49.25], [6.10, 51.60],
    ],
    keyForts: [
      { name: "Essen (Ruhr · 11 Gen 1923)", coords: [7.01, 51.45], desc: "Cuore industriale occupato fino a lug 1925." },
    ],
    activeSteps: [98],
  },
  {
    id: "central_asia_bukhara_khorezm_pre_delimitation_1923",
    name: "Asia Centrale Pre-Delimitazione: BPSR (Bukhara) & KhSSR (Khorezm)",
    nation: "BUKHARA / KHOREZM / SOV",
    builder: "Assetto Pre-Ottobre 1924",
    description:
      "Al 31 dicembre 1923 Bukhara (BPSR) e Khorezm (KhSSR) restano repubbliche sovietiche separate dalla RSFS Russa (RSSA del Turkestan e Kirghisa).",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [58.50, 42.40], [60.60, 41.30], [64.40, 39.77], [68.78, 38.56], [70.50, 37.50], [65.00, 37.20],
    ],
    keyForts: [
      { name: "Bukhara (BPSR)", coords: [64.42, 39.77], desc: "Delimitata nell'ott 1924." },
      { name: "Khiva (KhSSR)", coords: [60.36, 41.38], desc: "Elevata a RSS nell'ott 1923." },
    ],
    activeSteps: [98],
  },
  {
    id: "lausanne_anatolia_thrace_mosul_front_1923",
    name: "Assetto di Losanna & Disputa di Mosul (Pre-Linea di Bruxelles)",
    nation: "TUR vs UK/IRQ",
    builder: "Trattato di Losanna (24 Lug 1923 · in vigore Ago 1924)",
    description:
      "Confini anatolici e traci confermati a Losanna; il vilayet di Mosul resta fortemente conteso tra Turchia e amministrazione britannico-irachena.",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [26.55, 41.67], [29.00, 41.00], [36.20, 36.80], [41.30, 37.10], [44.80, 36.90],
    ],
    keyForts: [
      { name: "Mosul (Contesa)", coords: [43.13, 36.34], desc: "Nessuna Linea di Bruxelles fino all'ott 1924." },
    ],
    activeSteps: [98],
  },
  {
    id: "rif_front_spain_holds_xauen_1923",
    name: "Fronte del Rif (Spagna Tiene Ancora Xauen · Dic 1923)",
    nation: "RIF vs SPR",
    builder: "Guerra del Rif (Fase Pre-Ritiro Autunno 1924)",
    description:
      "La Repubblica del Rif controlla le montagne centrali mentre la Spagna (Directorio Militar Primo de Rivera) mantiene la costa e Xauen.",
    type: "field",
    color: "#dc2626",
    coordinates: [
      [-5.20, 35.15], [-4.10, 35.25], [-3.20, 35.05], [-3.00, 34.70], [-4.80, 34.75],
    ],
    keyForts: [
      { name: "Ajdir (Rif)", coords: [-3.91, 35.20], desc: "Sede di Abd el-Krim." },
    ],
    activeSteps: [98],
  },
  {
    id: "sakhalin_north_japanese_occupation_1923",
    name: "Occupazione Giapponese di Sakhalin Settentrionale (Pre-Mag 1925)",
    nation: "JAP vs SOV",
    builder: "Intervento Giapponese in Siberia (1920–1925)",
    description:
      "Al 31 dicembre 1923 il Giappone occupa ancora tutta Sakhalin a nord del 50° parallelo (evacuata il 15 mag 1925).",
    type: "field",
    color: "#f97316",
    coordinates: [
      [142.00, 50.00], [144.20, 50.00], [143.20, 54.20], [141.90, 53.30],
    ],
    keyForts: [
      { name: "Aleksandrovsk-Sachalinskij", coords: [142.16, 50.90], desc: "Restituita all'URSS nel mag 1925." },
    ],
    activeSteps: [98],
  },
  {
    id: "mexico_delahuerta_rebellion_front_1923",
    name: "Fronte della Rivolta di Adolfo de la Huerta (Dic 1923)",
    nation: "MEX (Obregón vs. de la Huerta)",
    builder: "Insurrezione Militare del Dicembre 1923",
    description:
      "Fascia meridionale e costiera del Messico (Jalisco, Oaxaca, Veracruz, Tabasco, Yucatán) sollevata da de la Huerta contro il governo di Álvaro Obregón.",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [-103.35, 20.66], [-96.72, 17.07], [-96.13, 19.17], [-92.93, 17.99], [-89.62, 20.97],
    ],
    keyForts: [
      { name: "Veracruz (QG Ribelli)", coords: [-96.13, 19.17], desc: "Principale porto della rivolta dic 1923." },
    ],
    activeSteps: [98],
  },
  {
    id: "rhineland_occupied_pre_ruhr_1922",
    name: "Renania Occupata & Teste di Ponte Düsseldorf–Duisburg (Ruhr Libera · Dic 1922)",
    nation: "FRA / UK / BEL vs. GER",
    builder: "Trattato di Versailles & Sanzioni di Londra (Mar 1921)",
    description:
      "Al 31 dicembre 1922 solo le tre zone renane e Düsseldorf/Duisburg sono presidiate dagli Alleati; il bacino della Ruhr (Essen, Bochum, Dortmund) resta sotto pieno controllo tedesco fino all'11 gennaio 1923.",
    type: "field",
    color: "#60a5fa",
    coordinates: [
      [6.76, 51.43], [6.78, 51.23], [6.96, 50.94], [7.60, 50.36], [8.27, 49.99], [8.46, 49.49],
    ],
    keyForts: [
      { name: "Düsseldorf / Duisburg", coords: [6.78, 51.23], desc: "Occupate mar 1921; Ruhr ancora libera!" },
    ],
    activeSteps: [99],
  },
  {
    id: "mudanya_armistice_thrace_straits_1922",
    name: "Linea d'Armistizio di Mudanya & Zona degli Stretti Occupata (Dic 1922)",
    nation: "TUR (GNA) vs. Alleati (UK / FRA / ITA)",
    builder: "Armistizio di Mudanya (11 Ott 1922)",
    description:
      "La Tracia Orientale è tornata alla GNA di Ankara, ma Costantinopoli e gli Stretti/Dardanelli (Çanakkale) restano ancora presidiati dalle forze alleate fino all'ottobre 1923.",
    type: "medium",
    color: "#f97316",
    coordinates: [
      [26.35, 41.67], [27.50, 41.30], [28.98, 41.01], [29.10, 40.38], [26.41, 40.15],
    ],
    keyForts: [
      { name: "Costantinopoli (Occupata)", coords: [28.98, 41.01], desc: "Califfato di Abdülmecid II · Occupazione alleata." },
    ],
    activeSteps: [99],
  },
  {
    id: "irish_partition_civil_war_front_1922",
    name: "Confine Irlanda del Nord (Opt-out 7 Dic) & Guerra Civile Irlandese (Dic 1922)",
    nation: "IRE (Stato Libero) vs. UK / IRA Anti-Trattato",
    builder: "Trattato Anglo-Irlandese (6 Dic 1922)",
    description:
      "Separazione tra lo Stato Libero d'Irlanda (26 contee, guerra civile in corso, fuori SdN) e l'Irlanda del Nord (6 contee rimaste nel Regno Unito).",
    type: "field",
    color: "#22c55e",
    coordinates: [
      [-8.16, 54.65], [-7.55, 54.15], [-6.85, 54.25], [-6.25, 54.05],
    ],
    keyForts: [
      { name: "Dublino (Governo Cosgrave)", coords: [-6.26, 53.35], desc: "Guerra civile attiva fino a mag 1923." },
    ],
    activeSteps: [99],
  },
  {
    id: "central_asia_bukhara_khorezm_1922",
    name: "Frontiera Esterna Bukhara (BPSR) & Khorezm (KhPSR) (Dic 1922)",
    nation: "BUKHARA / KHOREZM vs. URSS (RSFS Russa)",
    builder: "Assetto Pre-Delimitazione Asia Centrale (1922–1924)",
    description:
      "Confine tra le repubbliche sovietiche popolari formalmente esterne all'URSS (Bukhara e Khorezm pre-KhSSR) e la RSFS Russa (RSSA del Turkestan).",
    type: "field",
    color: "#ef4444",
    coordinates: [
      [58.50, 42.30], [60.63, 41.55], [63.50, 40.50], [66.50, 39.20], [69.00, 38.20], [71.50, 37.50],
    ],
    keyForts: [
      { name: "Bukhara (BPSR)", coords: [64.42, 39.77], desc: "Separata dall'URSS fino a ott 1924." },
    ],
    activeSteps: [99],
  },
  {
    id: "uqayr_neutral_zones_arabia_1922",
    name: "Protocollo di Uqayr — Zone Neutrali Arabia / Iraq / Kuwait (2 Dic 1922)",
    nation: "SAU (Nejd) vs. IRQ / KWT (UK)",
    builder: "Trattato di Uqayr (2 Dic 1922)",
    description:
      "Delimitazione della frontiera nord-orientale del Sultanato del Nejd con la creazione delle due Zone Neutrali saudita-irachena e saudita-kuwaitiana.",
    type: "field",
    color: "#eab308",
    coordinates: [
      [44.50, 29.85], [46.50, 29.10], [47.75, 28.90], [48.45, 28.55],
    ],
    keyForts: [
      { name: "Al-Uqayr", coords: [50.21, 25.66], desc: "Sede della conferenza del 2 dic 1922." },
    ],
    activeSteps: [99],
  },
  {
    id: "sakhalin_north_ayan_white_remnant_1922",
    name: "Frontiera di Sakhalin Settentrionale (50° Parallelo · Dic 1922)",
    nation: "JAP vs. SOV (RSFS Russa)",
    builder: "Occupazione Militare Giapponese (1920–1925)",
    description:
      "Dopo il ritiro giapponese da Vladivostok (ott 1922) e l'assorbimento della FER (15 nov), il Giappone continua ad occupare Sakhalin Settentrionale a nord del 50° parallelo.",
    type: "medium",
    color: "#f43f5e",
    coordinates: [
      [142.00, 50.00], [144.20, 50.00], [143.20, 54.20], [141.90, 53.30],
    ],
    keyForts: [
      { name: "Aleksandrovsk-Sachalinskij", coords: [142.16, 50.90], desc: "Restituita all'URSS nel mag 1925." },
    ],
    activeSteps: [99],
  },
  {
    id: "greco_turkish_sakarya_afyon_eskisehir_front_1921",
    name: "Fronte Greco-Turco: Linea Afyon–Kütahya–Eskişehir (Post-Sakarya · Dic 1921)",
    nation: "GRE vs. TUR (GNA Ankara)",
    builder: "Stallo Invernale dopo la Battaglia del Sakarya (Set 1921)",
    description: "Smirne, l'Anatolia occidentale e la Tracia Orientale sono ancora occupate dalla Grecia; il fronte è stabilizzato da Afyonkarahisar a Eskişehir.",
    type: "heavy",
    color: "#38bdf8",
    coordinates: [[30.55, 38.75], [29.98, 39.42], [30.52, 39.78], [29.97, 40.14], [29.75, 40.65]],
    keyForts: [{ name: "Eskişehir / Afyon", coords: [30.52, 39.78], desc: "Linee difensive greche (dic 1921)." }],
    activeSteps: [100],
  },
  {
    id: "treaty_of_riga_central_lithuania_front_1921",
    name: "Confine di Riga & Lituania Centrale (Wilno · Dic 1921)",
    nation: "POL / LIT_CEN vs. SOV / UKR_SSR / BLR_SSR",
    builder: "Trattato di Riga (18 Mar 1921) & Linea Żeligowski",
    description: "Confine orientale polacco appena ratificato a Riga e fascia cuscinetto separata della Lituania Centrale attorno a Wilno.",
    type: "field",
    color: "#f59e0b",
    coordinates: [[26.80, 55.60], [27.30, 54.40], [26.80, 52.80], [26.60, 51.20], [26.20, 49.00]],
    keyForts: [{ name: "Wilno (LIT_CEN)", coords: [25.28, 54.69], desc: "Annessa POL solo nel mar–apr 1922." }],
    activeSteps: [100],
  },
  {
    id: "rhineland_dusseldorf_upper_silesia_1921",
    name: "Sanzioni Renane (Düsseldorf–Duisburg) & Ruhr Libera (Dic 1921)",
    nation: "FRA / UK / BEL vs. GER",
    builder: "Sanzioni di Londra (8 Mar 1921)",
    description: "Teste di ponte franco-belghe a Düsseldorf e Duisburg (8 mar 1921) più le tre zone renane; Ruhr interna libera fino a gen 1923.",
    type: "field",
    color: "#60a5fa",
    coordinates: [[6.76, 51.43], [6.78, 51.23], [6.96, 50.94], [7.60, 50.36], [8.27, 49.99], [8.46, 49.49]],
    keyForts: [{ name: "Düsseldorf / Duisburg", coords: [6.78, 51.23], desc: "Occupate 8 mar 1921; Ruhr libera." }],
    activeSteps: [100],
  },
  {
    id: "fer_priamurye_khabarovsk_sakhalin_front_1921",
    name: "Fronte FER vs. Priamur'e (Chabarovsk) & Sakhalin JAP (Dic 1921)",
    nation: "FER vs. PRIAMURYE / JAP",
    builder: "Controffensiva Bianca Dicembre 1921",
    description: "Linea del fronte sull'Amur dopo l'avanzata bianca su Chabarovsk (~22 dic 1921) con occupazione giapponese del Primor'e e di Sakhalin Nord.",
    type: "medium",
    color: "#f43f5e",
    coordinates: [[134.80, 48.60], [135.07, 48.48], [134.20, 46.80], [132.50, 44.50], [131.90, 43.12]],
    keyForts: [{ name: "Chabarovsk", coords: [135.07, 48.48], desc: "Ripresa dalla FER nel feb 1922." }],
    activeSteps: [100],
  },
  {
    id: "rif_annual_front_morocco_1921",
    name: "Fronte del Rif (Post-Annual · Dic 1921)",
    nation: "RIF (Abd el-Krim) vs. SPR",
    builder: "Proclamazione Repubblica del Rif (18 Set 1921)",
    description: "Controllo montano rifano nel Marocco spagnolo dopo il disastro di Annual (22 lug 1921).",
    type: "field",
    color: "#ef4444",
    coordinates: [[-5.35, 35.15], [-4.45, 35.10], [-3.93, 35.12], [-3.20, 35.15]],
    keyForts: [{ name: "Ajdir (QG Rif)", coords: [-3.93, 35.20], desc: "Capitale di Abd el-Krim." }],
    activeSteps: [100],
  },
  {
    id: "ireland_partition_truce_line_1921",
    name: "Confine Irlanda del Nord (3 Mag) & Tregua Pre-Ratifica (Dic 1921)",
    nation: "UK vs. Dáil Éireann (Trattato 6 Dic Non Ratificato)",
    builder: "Government of Ireland Act 1920 & Tregua 11 Lug 1921",
    description: "Frontiera tra le 6 contee dell'Irlanda del Nord e le 26 contee meridionali in attesa della ratifica del Trattato Anglo-Irlandese.",
    type: "field",
    color: "#22c55e",
    coordinates: [[-8.16, 54.65], [-7.55, 54.15], [-6.85, 54.25], [-6.25, 54.05]],
    keyForts: [{ name: "Belfast / Dublino", coords: [-6.26, 53.35], desc: "Ratifica Dáil solo 7 gen 1922." }],
    activeSteps: [100],
  },
  // ── 6 LINEE / FRONTI ATTIVI SCENARIO 31 DICEMBRE 1920 (STEP 101) ──
  {
    id: "polish_soviet_armistice_line_1920",
    name: "Linea Armistiziale Polacco-Sovietica & Lituania Centrale (18 Ott 1920)",
    nation: "POL / LIT_CEN vs. SOV / UKR_SSR / BLR_SSR",
    builder: "Armistizio del 12/18 Ottobre 1920 (Pre-Riga Mar 1921)",
    description: "Cessate il fuoco tra Polonia e RSFS Russa lungo il confine orientale provvisorio con la sacca di Wilno (Lituania Centrale).",
    type: "field",
    color: "#f59e0b",
    coordinates: [[26.80, 55.60], [27.30, 54.40], [26.80, 52.80], [26.60, 51.20], [26.20, 49.00]],
    keyForts: [{ name: "Wilno (LIT_CEN)", coords: [25.28, 54.69], desc: "Colpo Żeligowski (ott 1920)." }],
    activeSteps: [101],
  },
  {
    id: "greco_turkish_pre_1921_front_1920",
    name: "Fronte Greco-Turco Pre-Offensiva 1921 (10 Prov. GRE · Dic 1920)",
    nation: "GRE vs. TUR (GNA Ankara)",
    builder: "Offensiva Greca Estate 1920",
    description: "La Grecia controlla Smirne, Balıkesir, Bursa, Uşak e Tracia Orientale; Afyon, Kütahya ed Eskişehir restano ancora in mano turca.",
    type: "heavy",
    color: "#38bdf8",
    coordinates: [[28.90, 40.30], [29.15, 39.75], [29.35, 39.10], [29.40, 38.45], [28.70, 37.85]],
    keyForts: [{ name: "Uşak / Bursa", coords: [29.40, 38.68], desc: "Afyon–Eskişehir ancora TUR (dic 1920)." }],
    activeSteps: [101],
  },
  {
    id: "cilicia_antep_franco_turkish_front_1920",
    name: "Fronte Franco-Turco in Cilicia & Assedio di Antep (Dic 1920)",
    nation: "FRA vs. TUR (GNA Ankara)",
    builder: "Guerra Franco-Turca (1920)",
    description: "Presidio francese attivo su Adana, Mersin e Tarsus; assedio di Antep (Aintab) ancora in corso fino a feb 1921.",
    type: "field",
    color: "#60a5fa",
    coordinates: [[34.62, 36.80], [35.33, 37.00], [36.25, 37.07], [37.38, 37.07]],
    keyForts: [{ name: "Antep (Aintab)", coords: [37.38, 37.07], desc: "Cadrà solo nel feb 1921." }],
    activeSteps: [101],
  },
  {
    id: "rhineland_versailles_zones_only_1920",
    name: "Zone d'Occupazione Renane di Versailles (Ruhr & Düsseldorf LIBERE!)",
    nation: "FRA / UK / BEL vs. GER",
    builder: "Trattato di Versailles (10 Gen 1920)",
    description: "Tre zone renane alleate attive; Düsseldorf, Duisburg e Ruhr interna sono ancora libere fino all'8 marzo 1921.",
    type: "field",
    color: "#93c5fd",
    coordinates: [[6.96, 50.94], [7.60, 50.36], [8.27, 49.99], [8.46, 49.49]],
    keyForts: [{ name: "Colonia / Coblenza / Magonza", coords: [7.60, 50.36], desc: "Nessuna occupazione a nord di Colonia." }],
    activeSteps: [101],
  },
  {
    id: "jabal_shammar_nejd_frontier_1920",
    name: "Frontiera Jabal Shammar (Ha’il) – Emirato del Nejd (Dic 1920)",
    nation: "HAIL (Al Rashid) vs. SAU (Ibn Saud)",
    builder: "Equilibrio Pre-Conquista 1921",
    description: "L'Emirato del Jabal Shammar conserva ancora Ha'il e il Wadi Sirhan fino alla caduta del 2 novembre 1921.",
    type: "field",
    color: "#f97316",
    coordinates: [[38.00, 30.80], [40.20, 29.00], [42.60, 27.60], [44.20, 26.80]],
    keyForts: [{ name: "Ha’il", coords: [41.69, 27.52], desc: "Conquistata da Ibn Saud il 2 nov 1921." }],
    activeSteps: [101],
  },
  {
    id: "fer_japan_primorye_front_1920",
    name: "Fronte FER (Chabarovsk) – Occupazione Giapponese Primor'e (Dic 1920)",
    nation: "FER vs. JAP",
    builder: "Evacuazione Transbaikalia & Presidio Vladivostok",
    description: "La FER controlla Čita e Chabarovsk; il Giappone occupa ancora il Primor'e meridionale e Sakhalin Nord (pre-golpe Merkulov mag 1921).",
    type: "medium",
    color: "#f43f5e",
    coordinates: [[134.80, 46.20], [133.20, 45.20], [132.10, 43.90], [131.90, 43.12]],
    keyForts: [{ name: "Vladivostok (JAP)", coords: [131.89, 43.12], desc: "Occupazione militare giapponese." }],
    activeSteps: [101],
  },
  // ── SCENARIO 31 DICEMBRE 1919 (STEP_DIC_1919 = 102) ──
  {
    id: "russian_civil_war_south_front_1919",
    name: "Fronte Meridionale Guerra Civile Russa (AFSR Denikin — Odessa/Rostov/Tsaritsyn)",
    nation: "Armata Rossa (SOV) vs. Movimento Bianco (RUS_WHITE · AFSR)",
    builder: "Ripiegamento AFSR dopo Orël/Voronež — Rostov, Tsaritsyn, Odessa e Crimea ancora bianche",
    description: "Al 31 dicembre 1919 le Forze Armate della Russia Meridionale (Denikin) tengono ancora Odessa, Crimea, Rostov sul Don, Tsaritsyn (cade 3 gen 1920) e il Caucaso settentrionale.",
    type: "field",
    color: "#e2e8f0",
    coordinates: [[30.72, 46.48], [33.52, 45.80], [37.50, 47.00], [39.70, 47.24], [44.51, 48.71]],
    keyForts: [{ name: "Rostov / Tsaritsyn", coords: [39.70, 47.24], desc: "Tsaritsyn cadrà solo il 3 gen 1920." }],
    activeSteps: [102],
  },
  {
    id: "russian_civil_war_north_front_1919",
    name: "Fronte del Nord — Governo Bianco del Gen. Miller (Arkhangelsk / Murmansk)",
    nation: "Movimento Bianco del Nord (RUS_WHITE) vs. 6ª Armata Rossa (SOV)",
    builder: "Linea post-evacuazione britannica (ott 1919) attorno ad Arkhangelsk e Kola",
    description: "Il Gen. Evgenij Miller presidia ancora Arkhangelsk e Murmansk fino al collasso del febbraio 1920.",
    type: "field",
    color: "#cbd5e1",
    coordinates: [[33.08, 68.97], [34.50, 66.50], [38.00, 64.80], [40.52, 64.54]],
    keyForts: [{ name: "Arkhangelsk", coords: [40.52, 64.54], desc: "Governo Bianco del Nord (Miller)." }],
    activeSteps: [102],
  },
  {
    id: "russian_civil_war_siberia_front_1919",
    name: "Grande Marcia Siberiana — Ritirata di Kolčak dopo Omsk (1919)",
    nation: "Armata Rossa (SOV) vs. Stato Russo di Kolčak (RUS_WHITE)",
    builder: "Asse ferroviario transiberiano oltre Omsk verso Irkutsk",
    description: "Dopo la caduta di Omsk (14 nov 1919), Kolčak ripiega verso Irkutsk (esecuzione solo 7 feb 1920); Siberia orientale ancora bianca con intervento giapponese.",
    type: "field",
    color: "#94a3b8",
    coordinates: [[73.37, 54.99], [84.95, 56.49], [92.87, 56.01], [104.30, 52.29]],
    keyForts: [{ name: "Irkutsk", coords: [104.30, 52.29], desc: "Crisi finale del governo Kolčak." }],
    activeSteps: [102],
  },
  {
    id: "polish_soviet_beresina_front_1919",
    name: "Fronte Polacco-Sovietico (Wilno–Minsk–Beresina · Dic 1919)",
    nation: "Seconda Repubblica di Polonia (POL) vs. RSFS Russa (SOV)",
    builder: "Avanzata orientale polacca oltre Minsk fino alla linea della Beresina",
    description: "La Polonia controlla Wilno (NO Lituania Centrale fino a ott 1920) e Minsk; la Latgale (Daugavpils) resta ancora bolscevica.",
    type: "field",
    color: "#f59e0b",
    coordinates: [[26.52, 55.87], [28.30, 54.50], [28.50, 53.30], [28.80, 51.80], [26.80, 50.00]],
    keyForts: [{ name: "Minsk (POL)", coords: [27.56, 53.90], desc: "Conquistata l'8 ago 1919." }],
    activeSteps: [102],
  },
  {
    id: "smyrna_greek_zone_front_1919",
    name: "Linea di Occupazione Greca di Smirne (1919)",
    nation: "Regno di Grecia (GRE) vs. Movimento Nazionale Turco (TUR)",
    builder: "Perimetro di Smirne (İzmir), Aydın e Manisa dopo lo sbarco del 15 maggio 1919",
    description: "Solo le 3 province core attorno a Smirne sono greche al 31 dic 1919 (Tracia Orientale e Bursa restano ancora ottomane).",
    type: "field",
    color: "#38bdf8",
    coordinates: [[27.00, 39.20], [27.85, 38.90], [28.20, 38.30], [28.00, 37.65]],
    keyForts: [{ name: "Smirne (İzmir)", coords: [27.14, 38.42], desc: "Sbarco greco del 15 mag 1919." }],
    activeSteps: [102],
  },
  {
    id: "rhineland_pre_versailles_zones_1919",
    name: "Zone d'Occupazione Renane (Armistizio · Pre-Entrata in Vigore di Versailles)",
    nation: "Alleati (UK / FRA / BEL / USA) vs. Repubblica di Weimar (GER)",
    builder: "Teste di ponte di Colonia, Coblenza e Magonza — Versailles NON ancora vigente",
    description: "Al 31 dicembre 1919 il Trattato di Versailles è firmato ma non vigente: Corridoio, Danzica, Memel, Saar, Schleswig e Alta Slesia restano ancora GER.",
    type: "field",
    color: "#93c5fd",
    coordinates: [[6.96, 50.94], [7.60, 50.36], [8.27, 49.99], [8.46, 49.49]],
    keyForts: [{ name: "Colonia / Coblenza", coords: [7.60, 50.36], desc: "Pre-Versailles (10 gen 1920)." }],
    activeSteps: [102],
  },
  // ── SCENARIO 31 DICEMBRE 1918 (STEP_DIC_1918 = 103) ──
  {
    id: "russian_civil_war_east_urals_1918",
    name: "Fronte degli Urali — Offensiva di Kolčak su Perm' (Dic 1918)",
    nation: "Esercito Siberiano (RUS_WHITE · Kolčak) vs. Armata Rossa (SOV)",
    builder: "Linea degli Urali dopo la caduta di Perm' (24 dic 1918)",
    description: "Al 31 dicembre 1918 l'Amm. Kolčak ha appena preso Perm' e minaccia Vjatka e Kazan'; Ufa e Orenburg restano ancora sul fronte orientale.",
    type: "field",
    color: "#e2e8f0",
    coordinates: [[56.25, 58.01], [56.04, 54.74], [55.10, 51.77], [51.90, 51.20]],
    keyForts: [{ name: "Perm'", coords: [56.25, 58.01], desc: "Conquistata da Kolčak il 24 dic 1918." }],
    activeSteps: [103],
  },
  {
    id: "russian_civil_war_don_volga_1918",
    name: "Fronte del Don e di Caricyn (Krasnov / Denikin vs. Armata Rossa)",
    nation: "Repubblica del Don (DON_REP) & Volontari (RUS_WHITE) vs. RSFS Russa (SOV)",
    builder: "Assedio cosacco di Caricyn sul Volga e baluardo bianco del Kuban'",
    description: "La Repubblica del Don (Krasnov) assedia Caricyn (ancora difesa dai Rossi) mentre Denikin consolida Ekaterinodar prima della fusione AFSR (8 gen 1919).",
    type: "field",
    color: "#dc2626",
    coordinates: [[39.70, 47.24], [41.50, 48.20], [44.51, 48.71], [46.00, 47.20]],
    keyForts: [{ name: "Caricyn (Tsaritsyn)", coords: [44.51, 48.71], desc: "Ancora difesa dall'Armata Rossa." }],
    activeSteps: [103],
  },
  {
    id: "russian_civil_war_north_1918",
    name: "Fronte del Nord Russia — Intervento Alleato (Arkhangelsk / Murmansk)",
    nation: "UK / USA / FRA & Governo Čajkovskij (RUS_WHITE) vs. 6ª Armata Rossa (SOV)",
    builder: "Perimetro artico a sud di Arkhangelsk e lungo la ferrovia di Murmansk",
    description: "Presidio alleato e bianco settentrionale contro le forze bolsceviche lungo la Dvina settentrionale.",
    type: "field",
    color: "#cbd5e1",
    coordinates: [[33.08, 68.97], [34.50, 66.50], [38.00, 64.80], [40.52, 64.54]],
    keyForts: [{ name: "Arkhangelsk / Murmansk", coords: [40.52, 64.54], desc: "Base dell'intervento alleato del Nord." }],
    activeSteps: [103],
  },
  {
    id: "galicia_polish_ukrainian_front_1918",
    name: "Fronte della Guerra Polacco-Ucraina (Lwów — ZUNR)",
    nation: "Seconda Repubblica di Polonia (POL) vs. Ucraina Occidentale (ZUNR)",
    builder: "Assedio di Lwów e corridoio ferroviario polacco verso Przemyśl",
    description: "Al 31 dicembre 1918 i polacchi presidiano Lwów e i 4 powiats occidentali mentre la ZUNR controlla la Galizia orientale rurale.",
    type: "field",
    color: "#60a5fa",
    coordinates: [[22.77, 49.78], [23.60, 49.79], [24.03, 49.84], [24.50, 49.50], [25.60, 49.55]],
    keyForts: [{ name: "Lwów (POL)", coords: [24.03, 49.84], desc: "Tenuta dalla Polonia dal 22 nov 1918." }],
    activeSteps: [103],
  },
  {
    id: "baltic_bolshevik_front_1918",
    name: "Offensiva Bolscevica nel Baltico (Narva–Tartu–Latgale–Minsk)",
    nation: "RSFS Russa (SOV) vs. Estonia / Lettonia / Lituania",
    builder: "Avanzata rossa verso Tallinn, Riga (ancora LAT) e Vilnius (ancora LIT)",
    description: "Fine 1918: Narva, Tartu, Latgale e Minsk sono cadute ai bolscevichi; Riga cadrà il 3 gen 1919 e Vilnius il 5 gen 1919.",
    type: "field",
    color: "#f87171",
    coordinates: [[28.18, 59.38], [26.72, 58.38], [26.52, 55.87], [27.56, 53.90]],
    keyForts: [{ name: "Narva / Tartu / Minsk", coords: [27.56, 53.90], desc: "NO RSS Bielorussa fino al 1° gen 1919." }],
    activeSteps: [103],
  },
  {
    id: "rhineland_armistice_line_1918",
    name: "Linea d'Armistizio Renana (Compiègne · Pre-Conferenza di Parigi)",
    nation: "Alleati (UK / BEL / USA / FRA) vs. Germania (GER_1871)",
    builder: "Teste di ponte di Colonia (UK), Coblenza (USA) e Magonza (FRA)",
    description: "Occupazione alleata della riva sinistra del Reno ai sensi dell'armistizio dell'11 novembre 1918; nessun trattato di pace ancora redatto.",
    type: "field",
    color: "#93c5fd",
    coordinates: [[6.96, 50.94], [7.60, 50.36], [8.27, 49.99], [8.46, 49.49]],
    keyForts: [{ name: "Colonia / Coblenza / Magonza", coords: [7.60, 50.36], desc: "Armistizio di Compiègne (11 nov 1918)." }],
    activeSteps: [103],
  },
  // ── SCENARIO 31 OTTOBRE 1918 (STEP_OTT_1918 = 104) ──
  {
    id: "western_front_hundred_days_oct1918",
    name: "Fronte Occidentale — Offensiva dei Cento Giorni (31 Ott 1918)",
    nation: "Alleati (FRA / UK / BEL / USA) vs. Impero Tedesco (GER_1871)",
    builder: "Bruges–Valenciennes–Mézières–Verdun–Pont-à-Mousson (Nancy FRA; Bruxelles, Anversa, Lussemburgo e Alsazia GER)",
    description: "Dopo Amiens e lo sfondamento della Linea Hindenburg, Lille, Ostenda e Bruges sono liberate (e Nancy resta sempre FRA), ma la guerra continua fino all'11 novembre 1918.",
    type: "field",
    color: "#38bdf8",
    coordinates: [[3.22, 51.21], [3.52, 50.36], [4.72, 49.77], [5.48, 49.28], [6.05, 48.95], [6.95, 48.50]],
    keyForts: [{ name: "Lille / Ostenda / Sedan", coords: [3.52, 50.36], desc: "NO armistizio di Compiègne!" }],
    activeSteps: [104],
  },
  {
    id: "italian_front_vittorio_veneto_oct1918",
    name: "Fronte Italiano — Battaglia di Vittorio Veneto in Corso (31 Ott 1918)",
    nation: "Regno d'Italia (ITA) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Adamello–Ledro–Pasubio–Asiago Nord–Grappa–Feltre–Vittorio Veneto–Pordenone–Tagliamento–Adriatico",
    description: "Sfondamento del Piave, Vittorio Veneto (29–30 ott), San Donà/Portogruaro (30–31 ott) e Pordenone (30 ott): Asiago Nord (1–2 nov), Belluno (1° nov), Udine (2 nov), Trento, Trieste, Gorizia e Istria restano ancora austro-ungariche (Villa Giusti solo il 3 nov!).",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [10.453, 46.529], [10.562, 46.462], [10.583, 46.310], [10.565, 46.165],
      [10.650, 46.020], [10.728, 45.908], [10.805, 45.862], [10.975, 45.775],
      [11.178, 45.788], [11.275, 45.825], [11.390, 45.848], [11.505, 45.862],
      [11.575, 45.866], [11.660, 45.890], [11.795, 45.886], [11.885, 45.902],
      [11.980, 45.975], [12.145, 46.040], [12.350, 46.090], [12.600, 46.110],
      [12.815, 46.050], [12.915, 45.880], [12.990, 45.740], [13.095, 45.640],
    ],
    keyForts: [{ name: "Vittorio Veneto / Tagliamento", coords: [12.35, 46.09], desc: "Asiago Nord/Belluno/Udine/Trento/Trieste ancora AHE!" }],
    activeSteps: [104],
  },
  {
    id: "balkan_morava_belgrade_eve_oct1918",
    name: "Fronte Balcanico — Vigilia della Liberazione di Belgrado (31 Ott 1918)",
    nation: "Regno di Serbia (SER) & Francia vs. Austria-Ungheria (AHE)",
    builder: "Risalita della Morava dopo la presa di Niš (12 ott) fino alle porte di Belgrado",
    description: "Belgrado è ancora sotto guarnigione austro-ungarica al 31 ott 1918; verrà liberata dai serbi domani, 1° novembre 1918.",
    type: "field",
    color: "#60a5fa",
    coordinates: [[19.45, 41.32], [19.80, 42.90], [20.46, 44.65], [21.30, 44.70]],
    keyForts: [{ name: "Belgrado (Vigilia 1° Nov)", coords: [20.46, 44.65], desc: "Ancora AHE al 31 ott." }],
    activeSteps: [104],
  },
  {
    id: "ober_ost_brest_litovsk_line_oct1918",
    name: "Linea di Occupazione Ober Ost (Brest-Litovsk Ancora Vigente)",
    nation: "Impero Tedesco (GER) & Etmanato Ucraino vs. RSFS Russa (SOV)",
    builder: "Estonia, Lettonia, Lituania, Bielorussia, Ucraina e Crimea ancora presidiate da Germania",
    description: "Al 31 ottobre 1918 Brest-Litovsk non è ancora annullato (13 nov): la presenza militare tedesca regge Baltici, Minsk, Kiev e Sebastopoli.",
    type: "field",
    color: "#94a3b8",
    coordinates: [[28.18, 59.38], [28.00, 56.50], [30.30, 53.90], [33.50, 51.00], [39.10, 47.40]],
    keyForts: [{ name: "Minsk / Kiev (GER)", coords: [30.30, 53.90], desc: "Ober Ost / Etmanato." }],
    activeSteps: [104],
  },
  {
    id: "russian_civil_war_volga_urals_oct1918",
    name: "Fronte Orientale Russo — RSFS Russa vs. Direttorio Ufa/Omsk",
    nation: "Armata Rossa (SOV) vs. Governo Provvisorio Panrusso (Direttorio)",
    builder: "Perm', Kazan' e Samara riconquistate dai Rossi vs Urali e Siberia (Pre-Kolčak 18 Nov!)",
    description: "L'Armata Rossa tiene Perm', Kazan', Samara e Tsaritsyn mentre il Direttorio si trasferisce da Ufa a Omsk.",
    type: "field",
    color: "#dc2626",
    coordinates: [[56.80, 58.10], [54.00, 55.20], [52.00, 52.80], [49.00, 50.50]],
    keyForts: [{ name: "Samara / Perm' (SOV)", coords: [54.00, 55.20], desc: "NO Kolčak fino al 18 nov!" }],
    activeSteps: [104],
  },
  {
    id: "middle_east_mudros_line_oct1918",
    name: "Linea dell'Armistizio di Mudros (Aleppo Liberata · Alessandretta/Alta Mesopotamia/Mosul Ancora TUR)",
    nation: "Alleati (UK / FRA) & SYR_OETA vs. Impero Ottomano (TUR)",
    builder: "Haritan–Muslimiyah–Sharqat–Kirkuk (Alessandretta, Raqqa, Deir ez-Zor & Vilayet di Mosul ancora ottomani!)",
    description: "Al 31 ottobre 1918 l'avanzata alleata e araba si attesta a nord di Aleppo e a Kirkuk; Alessandretta (9–10 nov), l'Alta Mesopotamia (Deir ez-Zor dic 1918) e il vilayet di Mosul restano ancora sotto controllo ottomano.",
    type: "field",
    color: "#10b981",
    coordinates: [[36.02, 36.22], [37.15, 36.32], [38.30, 35.15], [40.95, 34.45], [43.22, 35.50], [44.40, 35.47]],
    keyForts: [{ name: "Aleppo / Sharqat", coords: [37.15, 36.32], desc: "Alessandretta, Alta Mesopotamia e Mosul ancora TUR!" }],
    activeSteps: [104],
  },
  // ── SCENARIO 31 DICEMBRE 1906 (STEP_DIC_1906 = 122 · 6 LINEE D'OPERAZIONE / CONFINI BELLE ÉPOQUE 1906) ──
  {
    id: "siam_indochina_pre1907_border_dic1906",
    name: "Frontiera Siam–Indocina Pre-23 Mar 1907 (Battambang/Siem Reap/Sisophon SIA & Trat F_IND)",
    nation: "Regno del Siam (SIA · Rama V) vs. Indocina Francese (F_IND · Trat TH23 Occupata 1904–1907)",
    builder: "Trat (Occupata FRA) – Battambang – Siem Reap – Angkor – Sisophon (Ancora Siam!)",
    description: "Al 31 dicembre 1906 Battambang (KH2), Siem Reap (KH17), Sisophon (KH1), Oddar Meanchey (KH22), Pailin (KH24) e i 4 sultanati malesi settentrionali appartengono ancora al Regno del Siam, mentre la provincia costiera di Trat (TH23) resta occupata dalla Francia (restituita il 23 marzo 1907 in cambio della Cambogia interna).",
    type: "heavy",
    color: "#3b82f6",
    coordinates: [[102.52, 12.24], [102.98, 13.10], [103.86, 13.36], [104.70, 14.35]],
    keyForts: [
      { name: "Trat (Occupazione FRA 1904–1907)", coords: [102.52, 12.24], desc: "Restituita al Siam col Trattato del 23 marzo 1907." },
      { name: "Battambang & Siem Reap (Ancora SIA)", coords: [103.20, 13.10], desc: "Cedute alla Cambogia francese solo il 23 marzo 1907." },
    ],
    activeSteps: [122],
  },
  {
    id: "sinai_rafah_taba_line_dic1906",
    name: "Linea di Confine del Sinai Rafah–Taba (Accordo Anglo-Ottomano 1° Ott 1906)",
    nation: "Chedivato d'Egitto (EGY · Occupazione UK) vs. Impero Ottomano (TUR · Vilayet Siria/Hejaz)",
    builder: "Rafah – Kuntilla – Ras al-Naqb – Taba / Golfo di Aqaba",
    description: "Dopo la crisi di Taba della primavera 1906, l'accordo anglo-ottomano del 1° ottobre 1906 fissa la frontiera amministrativa del Sinai da Rafah sul Mediterraneo al Golfo di Aqaba.",
    type: "heavy",
    color: "#0ea5e9",
    coordinates: [[34.24, 31.29], [34.48, 30.65], [34.71, 30.00], [34.90, 29.49]],
    keyForts: [{ name: "Taba / Golfo di Aqaba (1° Ott 1906)", coords: [34.90, 29.49], desc: "Caposaldo meridionale della nuova frontiera del Sinai." }],
    activeSteps: [122],
  },
  {
    id: "rawdat_muhanna_nejd_hail_front_dic1906",
    name: "Fronte del Nejd — Rawdat Muhanna / Al-Qassim (Ibn Saud vs. Al Rashid, Apr 1906)",
    nation: "Emirato del Nejd (SAU · Ibn Saud) vs. Emirato del Jabal Shammar (HAIL · Al Rashid)",
    builder: "Riad – Buraydah (Al-Qassim) – Rawdat Muhanna – Ha'il",
    description: "Nella battaglia di Rawdat Muhanna (~12 aprile 1906) Ibn Saud sconfigge e uccide Abd al-Aziz ibn Rashid, consolidando il controllo saudita su Al-Qassim (SA05) e Riad (SA01) senza ancora toccare Al-Hasa (ottomana fino al 1913).",
    type: "field",
    color: "#16a34a",
    coordinates: [[46.72, 24.71], [45.05, 25.55], [44.20, 26.35], [43.97, 26.33], [41.70, 27.52]],
    keyForts: [{ name: "Rawdat Muhanna (~12 Apr 1906)", coords: [44.20, 26.35], desc: "Vittoria decisiva di Ibn Saud in Al-Qassim." }],
    activeSteps: [122],
  },
  {
    id: "bosnia_sanjak_ahe_garrisons_dic1906",
    name: "Presidi Austro-Ungarici in Bosnia (BIH_1878) & Sangiaccato di Novi Pazar (de iure TUR)",
    nation: "Impero Austro-Ungarico (AHE) · Sovranità Nominale Ottomana (TUR · Pre-Annessione 1908)",
    builder: "Sarajevo – Višegrad – Pljevlja – Novi Pazar (Trattato di Berlino 1878)",
    description: "Al 31 dicembre 1906 la Bosnia-Erzegovina resta formalmente ottomana de iure sotto occupazione AHE (BIH_1878) e il Sangiaccato di Novi Pazar ospita guarnigioni militari austro-ungariche (evacuate solo nell'ottobre 1908).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[19.22, 44.75], [19.35, 43.80], [19.36, 43.35], [20.52, 43.14], [19.26, 42.44]],
    keyForts: [{ name: "Sangiaccato di Novi Pazar (Guarnigioni AHE)", coords: [20.52, 43.14], desc: "Presenza militare AHE attiva dal 1878 al 1908." }],
    activeSteps: [122],
  },
  {
    id: "morocco_algeciras_ports_dic1906",
    name: "Porti dell'Atto Generale di Algeciras in Marocco (7 Apr 1906 · Pre-Occupazione FRA 1907)",
    nation: "Sultanato del Marocco (MAR · Abd al-Aziz) · Polizia Portuale Franco-Spagnola (NO Occupazione)",
    builder: "Tangeri – Larache – Rabat – Casablanca – Mazagan – Safi – Mogador",
    description: "L'Atto Generale di Algeciras del 7 aprile 1906 conferma la sovranità del Sultano Abd al-Aziz concedendo solo supervisione di polizia franco-spagnola in 8 porti: NESSUNA occupazione militare francese di Oujda o Casablanca fino al 1907.",
    type: "field",
    color: "#2563eb",
    coordinates: [[-5.81, 35.76], [-6.15, 35.19], [-6.84, 34.02], [-7.59, 33.57], [-9.77, 31.51]],
    keyForts: [{ name: "Tangeri / Atto di Algeciras (7 Apr 1906)", coords: [-5.81, 35.76], desc: "Sovranità marocchina confermata — pre-occupazione FRA 1907." }],
    activeSteps: [122],
  },
  {
    id: "cuba_us_second_occupation_dic1906",
    name: "Seconda Occupazione Militare USA di Cuba (Gov. Provvisorio Charles E. Magoon, Ott 1906)",
    nation: "Stati Uniti d'America (USA_45) · Governo Provvisorio di Cuba (CUB)",
    builder: "L'Avana – Matanzas – Santiago – Guantánamo (Emendamento Platt)",
    description: "A seguito della crisi insurrezionale di agosto–settembre 1906, gli Stati Uniti assumono il governo provvisorio di Cuba (Taft → Charles Edward Magoon, fino al 28 gennaio 1909).",
    type: "field",
    color: "#f59e0b",
    coordinates: [[-82.37, 23.11], [-81.58, 23.04], [-78.98, 21.84], [-75.83, 20.02], [-75.15, 19.91]],
    keyForts: [{ name: "L'Avana (Gov. C. E. Magoon)", coords: [-82.37, 23.11], desc: "Amministrazione provvisoria USA sotto bandiera a 45 stelle." }],
    activeSteps: [122],
  },
  // ── SCENARIO 31 DICEMBRE 1907 (STEP_DIC_1907 = 121 · 6 LINEE D'OPERAZIONE / CONFINI BELLE ÉPOQUE 1907) ──
  {
    id: "franco_siamese_treaty_1907_border_dic1907",
    name: "Frontiera Franco-Siamese post-23 Mar 1907 (Battambang, Siem Reap & Sisophon -> Indocina FRA)",
    nation: "Indocina Francese (F_IND · Protettorato Cambogia CAM_1863) vs. Regno del Siam (SIA)",
    builder: "Sisophon – Battambang – Siem Reap – Angkor (Trattato 23 Mar 1907 · 4 Stati Malesi Ancora SIA!)",
    description: "Col Trattato Franco-Siamese del 23 marzo 1907 il Siam cede Battambang (KH2), Siem Reap (KH17) e Sisophon (KH1) alla Cambogia Francese in cambio di Trat e Dan Sai, conservando ancora Kedah, Perlis, Kelantan e Terengganu fino al 10 marzo 1909.",
    type: "heavy",
    color: "#3b82f6",
    coordinates: [[102.35, 13.70], [102.98, 13.59], [103.86, 13.36], [104.50, 14.20]],
    keyForts: [{ name: "Battambang & Siem Reap (23 Mar 1907)", coords: [103.20, 13.10], desc: "Trasferiti dal Siam alla Cambogia Francese (co-flag CAM_1863)." }],
    activeSteps: [121],
  },
  {
    id: "bosnia_sanjak_ahe_garrisons_dic1907",
    name: "Occupazione AHE della Bosnia (BIH_1878) & Guarnigioni AHE nel Sangiaccato di Novi Pazar",
    nation: "Impero Austro-Ungarico (AHE) · Sovranità Nominale Ottomana (TUR · Pre-Annessione Ott 1908!)",
    builder: "Sarajevo – Drina – Višegrad – Pljevlja – Novi Pazar (Trattato di Berlino 1878)",
    description: "Al 31 dicembre 1907 la Bosnia-Erzegovina è formalmente ancora ottomana de iure ma occupata dall'AHE (BIH_1878); nel Sangiaccato di Novi Pazar convivono amministrazione civile ottomana (TUR) e guarnigioni militari austro-ungariche (evacuate solo nell'ottobre 1908).",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[19.22, 44.75], [19.35, 43.80], [19.36, 43.35], [20.52, 43.14], [19.26, 42.44]],
    keyForts: [{ name: "Sangiaccato di Novi Pazar (Guarnigioni AHE)", coords: [20.52, 43.14], desc: "Presenza militare AHE attiva fino all'ottobre 1908!" }],
    activeSteps: [121],
  },
  {
    id: "anglo_russian_convention_persia_dic1907",
    name: "Zone d'Influenza della Convenzione Anglo-Russa in Persia (31 Ago 1907 · Triplice Intesa)",
    nation: "Impero Russo (RUS_EMP · Nord) · Zona Neutrale · Impero Britannico (UK · Sud-Est)",
    builder: "Qasr-e Shirin – Esfahan – Yazd – Kerman – Birjand (NO Truppe Russe a Tabriz!)",
    description: "La Convenzione Anglo-Russa del 31 agosto 1907 completa la Triplice Intesa tracciando tre sfere d'influenza diplomatiche in Persia, senza tuttavia implicare ancora alcuna occupazione militare russa in Azerbaigian (solo aprile 1909).",
    type: "field",
    color: "#22c55e",
    coordinates: [[45.58, 34.51], [51.67, 32.65], [54.36, 31.89], [59.22, 32.87], [60.86, 29.49]],
    keyForts: [{ name: "Esfahan / Linea Convenzione 31 Ago 1907", coords: [51.67, 32.65], desc: "Delimitazione diplomatica pre-Piccola Tirannia e pre-APOC!" }],
    activeSteps: [121],
  },
  {
    id: "morocco_french_occupation_1907_dic1907",
    name: "Occupazione Militare Francese in Marocco (Oujda 29 Mar & Chaouia/Casablanca Ago 1907)",
    nation: "Terza Repubblica Francese (FRA) vs. Sultanato del Marocco (Abd al-Aziz / Abd al-Hafid)",
    builder: "Oujda – Fès – Casablanca / Chaouia – Marrakech (Guerra Civile Dinastica 1907)",
    description: "Nel 1907 la Francia occupa militarmente Oujda (29 mar) e Casablanca/Chaouia (ago) durante la crisi dinastica tra Abd al-Aziz e Abd al-Hafid, mentre la Spagna resta limitata ai soli presidi storici (nessuna Guerra di Melilla fino al 1909).",
    type: "field",
    color: "#2563eb",
    coordinates: [[-1.91, 34.68], [-5.00, 34.03], [-7.59, 33.57], [-7.98, 31.63]],
    keyForts: [{ name: "Casablanca / Chaouia & Oujda (1907)", coords: [-7.59, 33.57], desc: "Presidi militari francesi instaurati nel 1907." }],
    activeSteps: [121],
  },
  {
    id: "congo_free_state_wadai_frontier_dic1907",
    name: "Stato Libero del Congo (CONGO_FREE) & Fronte del Sultanato del Wadai (Pre-1909)",
    nation: "Stato Libero del Congo (Leopoldo II · Boma) · Congo Francese (Pre-AEF) vs. Wadai",
    builder: "Boma – Léopoldville – Bangui – Fort-Lamy – Abéché (Wadai Indipendente)",
    description: "Al 31 dicembre 1907 lo Stato Libero del Congo è ancora dominio personale sovrano di Re Leopoldo II (non annesso al Belgio fino al 15 nov 1908), mentre il Sultanato di Wadai resiste indipendente a est del Ciad francese.",
    type: "field",
    color: "#1d4ed8",
    coordinates: [[13.05, -5.85], [15.31, -4.32], [18.56, 4.39], [15.05, 12.13], [20.83, 13.83]],
    keyForts: [{ name: "Boma (CONGO_FREE · NO BEL!)", coords: [13.05, -5.85], desc: "Capitale dello Stato Libero del Congo fino al 14 nov 1908." }],
    activeSteps: [121],
  },
  {
    id: "ottoman_absolutist_balkans_caucasus_dic1907",
    name: "Frontiera Ottomana Pre-Giovani Turchi & Principato Tributario di Bulgaria",
    nation: "Impero Ottomano (TUR · Abdul Hamid II / Mehmed Ferid Pascià) · Principato di Bulgaria (BUL)",
    builder: "Sofia – Edirne – Costantinopoli – Erzurum – Kars (Assolutismo Pre-Lug 1908)",
    description: "Alla vigilia del 1908 l'Impero Ottomano mantiene l'intero assetto assolutista hamidiano: Bulgaria ancora tributaria (pre-indipendenza 5 ott 1908), Macedonia, Albania e Tracia integre, senza ancora la Rivoluzione dei Giovani Turchi.",
    type: "field",
    color: "#dc2626",
    coordinates: [[23.32, 42.70], [26.56, 41.67], [28.97, 41.01], [41.27, 39.90]],
    keyForts: [{ name: "Costantinopoli (Abdul Hamid II)", coords: [28.97, 41.01], desc: "Assolutismo pre-Giovani Turchi (lug 1908)." }],
    activeSteps: [121],
  },
  // ── SCENARIO 31 DICEMBRE 1908 (STEP_DIC_1908 = 120 · 6 LINEE D'OPERAZIONE / CONFINI BELLE ÉPOQUE 1908) ──
  {
    id: "bosnian_crisis_sanjak_border_dic1908",
    name: "Crisi Bosniaca & Sangiaccato di Novi Pazar Evacuato (5–6 Ott 1908 · Annessione Non Riconosciuta!)",
    nation: "Impero Austro-Ungarico (AHE · BIH_1908) vs. Serbia (SER), Montenegro (MNE) & Impero Ottomano (TUR)",
    builder: "Drina – Sarajevo – Novi Pazar – Belgrado (Annessione Bosnia AHE & Rientro TUR nel Sangiaccato)",
    description: "Il 5–6 ottobre 1908 l'Austria-Ungheria annette unilateralmente la Bosnia-Erzegovina (bandiera rosso-gialla BIH_1908, non ancora riconosciuta al 31 dic 1908!) evacuando le proprie guarnigioni dal Sangiaccato di Novi Pazar, che torna sotto controllo diretto ottomano tra Serbia e Montenegro.",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[19.22, 44.75], [19.35, 43.80], [19.95, 43.35], [20.52, 43.14], [19.26, 42.44]],
    keyForts: [{ name: "Sarajevo / Drina / Novi Pazar (Crisi Ott 1908)", coords: [19.35, 43.80], desc: "Bosnia annessa de facto ad AHE (BIH_1908); Sangiaccato evacuato -> TUR!" }],
    activeSteps: [120],
  },
  {
    id: "siam_malay_pre_bangkok_border_dic1908",
    name: "Confine Siam–Malesia Britannica Pre-Trattato di Bangkok (Kedah, Perlis, Kelantan & Terengganu ANCORA SIA!)",
    nation: "Regno del Siam (SIA · Re Chulalongkorn / Rama V · SIA_1855) vs. Malesia Britannica (UK)",
    builder: "Perlis – Kedah – Perak – Kelantan – Terengganu (Pre-Cessione 10 Mar 1909!)",
    description: "Al 31 dicembre 1908 (prima del Trattato Anglo-Siamese di Bangkok del 10 marzo 1909) i quattro sultanati malesi settentrionali di Kedah (MY02), Perlis (MY09), Kelantan (MY03) e Terengganu (MY11) restano ancora sotto alta sovranità del Regno del Siam.",
    type: "heavy",
    color: "#f59e0b",
    coordinates: [[100.35, 5.15], [101.20, 5.30], [102.00, 4.75], [103.40, 4.20]],
    keyForts: [{ name: "Kedah / Kelantan / Terengganu (SIA al 31 Dic 1908)", coords: [101.70, 5.05], desc: "Ceduti alla Malesia Britannica solo il 10 marzo 1909!" }],
    activeSteps: [120],
  },
  {
    id: "hejaz_railway_damascus_medina_dic1908",
    name: "Ferrovia Ottomana del Hejaz Damasco – Ma'an – Medina (Inaugurata 1° Settembre 1908)",
    nation: "Impero Ottomano (TUR · Sultano Abdülhamid II · Gran Visir Mehmed Kâmil Pascià)",
    builder: "Damasco – Der'a – Amman – Ma'an – Tabuk – Medina (1.300 km · 1° Set 1908)",
    description: "Inaugurata il 1° settembre 1908, la Ferrovia del Hejaz consolida la proiezione militare e amministrativa ottomana lungo l'intera dorsale siro-arabica fino a Medina, nell'anno della Rivoluzione dei Giovani Turchi.",
    type: "field",
    color: "#dc2626",
    coordinates: [[36.29, 33.51], [35.93, 31.95], [35.73, 30.19], [36.57, 28.38], [37.92, 26.62], [39.61, 24.47]],
    keyForts: [{ name: "Stazione di Medina (1° Set 1908)", coords: [39.61, 24.47], desc: "Capolinea meridionale inaugurato il 1° settembre 1908." }],
    activeSteps: [120],
  },
  {
    id: "persian_civil_war_tabriz_tehran_dic1908",
    name: "Guerra Civile Costituzionale Persiana — Assedio di Tabriz & Piccola Tirannia (NO Truppa Russa!)",
    nation: "Costituzionalisti di Tabriz (Sattar Khan) vs. Mohammad Ali Shah Qajar (Teheran)",
    builder: "Tabriz – Qazvin – Teheran (Bombardamento Majlis 23 Giu 1908 · NO Occupazione Russa fino ad Apr 1909!)",
    description: "Dopo il bombardamento del Majlis (23 giugno 1908), i costituzionalisti resistono assediati a Tabriz contro le truppe realiste dello Scià: al 31 dicembre 1908 non vi è ancora alcuna occupazione militare russa in Azerbaigian (interverrà solo nell'aprile 1909).",
    type: "field",
    color: "#22c55e",
    coordinates: [[46.29, 38.08], [48.48, 36.67], [50.00, 36.27], [51.39, 35.69]],
    keyForts: [{ name: "Tabriz Assediata (Senza RUS_EMP!)", coords: [46.29, 38.08], desc: "Difesa costituzionalista di Sattar Khan; truppe russe solo da apr 1909." }],
    activeSteps: [120],
  },
  {
    id: "congo_belga_wadai_frontier_dic1908",
    name: "Congo Belga (15 Nov 1908) & Frontiera del Sultanato di Wadai Ancora Indipendente",
    nation: "Regno del Belgio (BEL · CONGO_BEL · Leopoldo II) · Congo Francese (Pre-AEF) vs. Wadai",
    builder: "Boma – Léopoldville – Bangui – Fort-Lamy – Abéché (Wadai Libero fino al Giu 1909!)",
    description: "Il 15 novembre 1908 nasce il Congo Belga sotto la sovranità parlamentare del Belgio (Re Leopoldo II vivo); a nord il Congo Francese non è ancora riorganizzato in AEF e il Sultanato di Wadai (Abéché) resiste ancora indipendente.",
    type: "field",
    color: "#2563eb",
    coordinates: [[13.05, -5.85], [15.31, -4.32], [18.56, 4.39], [15.05, 12.13], [20.83, 13.83]],
    keyForts: [{ name: "Boma (15 Nov 1908) & Abéché (Wadai Indip.)", coords: [15.31, -4.32], desc: "Congo Belga istituito il 15 nov 1908; Wadai cade solo nel giu 1909." }],
    activeSteps: [120],
  },
  {
    id: "cuba_us_provisional_gov_dic1908",
    name: "Cuba — Seconda Occupazione Militare & Governo Provvisorio USA (Fino al 28 Gen 1909!)",
    nation: "Stati Uniti d'America (USA_46 · Theodore Roosevelt · Gov. Magoon) · Repubblica di Cuba (CUB)",
    builder: "Key West – L'Avana – Cienfuegos – Santiago di Cuba (Emendamento Platt · 1906–1909)",
    description: "Al 31 dicembre 1908 Cuba è ancora presidiata dal Governo Provvisorio Militare statunitense di Charles Edward Magoon (co-flag USA): il passaggio di poteri al Presidente eletto José Miguel Gómez avverrà solo il 28 gennaio 1909.",
    type: "field",
    color: "#3b82f6",
    coordinates: [[-81.78, 24.55], [-82.37, 23.11], [-80.44, 22.15], [-75.82, 20.02]],
    keyForts: [{ name: "L'Avana (Gov. Provvisorio USA Magoon)", coords: [-82.37, 23.11], desc: "Occupazione USA attiva fino al 28 gennaio 1909!" }],
    activeSteps: [120],
  },
  // ── SCENARIO 31 DICEMBRE 1909 (STEP_DIC_1909 = 119 · 6 LINEE D'OPERAZIONE / CONFINI BELLE ÉPOQUE EDOARDIANA 1909) ──
  {
    id: "korean_empire_protectorate_dic1909",
    name: "Impero di Corea — Daehan Jeguk (Protettorato Giapponese · Pre-Annessione Ago 1910!)",
    nation: "Impero di Corea (KOR_EMP · Imperatore Sunjong · KOR_1897) · Residente Gen. JAP (Sone Arasuke)",
    builder: "Pusan – Hanseong (Seul) – Pyongyang – Harbin (Assassinio Itō Hirobumi 26 Ott 1909)",
    description: "Al 31 dicembre 1909 l'Impero di Corea esiste ancora formalmente sotto protettorato giapponese (bandiera Taegeukgi KOR_1897 + co-flag JAP); l'assassinio del Principe Itō Hirobumi alla stazione di Harbin il 26 ottobre accelera il piano di annessione che si compirà solo il 29 agosto 1910.",
    type: "field",
    color: "#3b82f6",
    coordinates: [[129.07, 35.18], [126.98, 37.57], [125.76, 39.03], [126.64, 45.75]],
    keyForts: [{ name: "Hanseong / Seul & Harbin (26 Ott 1909)", coords: [126.98, 37.57], desc: "Impero di Corea ancora esistente (annessione Chōsen solo 29 ago 1910!)." }],
    activeSteps: [119],
  },
  {
    id: "south_africa_pre_union_dic1909",
    name: "Sudafrica Britannico Pre-Unione (4 Colonie UK · South Africa Act 20 Set 1909 — Effettivo 31 Mag 1910!)",
    nation: "Impero Britannico (UK · Re Edoardo VII) vs. Deutsch-Südwestafrika (GER · Windhoek)",
    builder: "Città del Capo – Bloemfontein – Pretoria – Durban (Pre-Unione Sudafricana!)",
    description: "Al 31 dicembre 1909 l'Unione Sudafricana non è ancora nata: Colonia del Capo (con l'exclave portuale di Walvis Bay), Natal, Transvaal e Orange River Colony restano 4 colonie britanniche separate fino al 31 maggio 1910, affiancate dall'Africa del Sud-Ovest Tedesca (GER).",
    type: "heavy",
    color: "#dc2626",
    coordinates: [[18.42, -33.92], [26.21, -29.12], [28.19, -25.75], [31.02, -29.86]],
    keyForts: [{ name: "Capo / Bloemfontein / Pretoria (Pre-Unione UK)", coords: [26.21, -29.12], desc: "Unione Sudafricana solo dal 31 maggio 1910!" }],
    activeSteps: [119],
  },
  {
    id: "melilla_war_rif_dic1909",
    name: "Guerra di Melilla & Fronte del Rif Orientale (Lug–Nov 1909 · Barranco del Lobo)",
    nation: "Regno di Spagna (Alfonso XIII / Moret) vs. Tribù del Rif (Sultanato del Marocco MAR_1666)",
    builder: "Melilla – Monte Gurugú – Nador – Zeluan (Presidio FRA solo Chaouia & Oujda)",
    description: "Tra luglio e novembre 1909 la campagna spagnola attorno a Melilla (scontro del Barranco del Lobo, 27 lug, e conseguente Semana Trágica a Barcellona) estende il perimetro difensivo spagnolo nel Rif orientale; il Marocco resta sovrano de jure sotto Abd al-Hafid.",
    type: "field",
    color: "#eab308",
    coordinates: [[-2.94, 35.29], [-2.97, 35.21], [-2.93, 35.17], [-2.94, 35.07]],
    keyForts: [{ name: "Melilla / Gurugú (1909)", coords: [-2.94, 35.29], desc: "Guerra di Melilla 1909 — NO Fès, NO Agadir!" }],
    activeSteps: [119],
  },
  {
    id: "french_congo_wadai_abeche_dic1909",
    name: "Congo Francese — Occupazione di Abéché / Sultanato di Wadai (Giu 1909 · Pre-AEF 15 Gen 1910!)",
    nation: "Congo Francese (FRA · Brazzaville · Pre-AEF) vs. Sultanato di Wadai",
    builder: "Fort-Lamy – Ati – Abéché (Presa 2 Giu 1909 · Decreto AEF solo 15 Gen 1910!)",
    description: "Il 2 giugno 1909 le truppe francesi occupano Abéché, capitale del Sultanato di Wadai nel Ciad orientale; al 31 dicembre 1909 i territori restano inquadrati nel Congo Francese (la riorganizzazione in Africa Equatoriale Francese AEF scatterà il 15 gennaio 1910).",
    type: "field",
    color: "#2563eb",
    coordinates: [[15.05, 12.13], [18.34, 13.21], [20.83, 13.83]],
    keyForts: [{ name: "Abéché (Presa 2 Giu 1909)", coords: [20.83, 13.83], desc: "Congo Francese — pre-AEF!" }],
    activeSteps: [119],
  },
  {
    id: "kham_lhasa_advance_dic1909",
    name: "Avanzata Qing nel Kham & Rientro del XIII Dalai Lama a Lhasa (25 Dic 1909 · Pre-Feb 1910!)",
    nation: "Impero Qing (QING · Zhao Erfeng) · XIII Dalai Lama Rientrato a Lhasa",
    builder: "Chengdu – Batang – Chamdo – Lhasa (Impero Qing 100% Intatto!)",
    description: "Il 25 dicembre 1909 il XIII Dalai Lama rientra a Lhasa dopo l'esilio del 1904 mentre le colonne imperiali Qing di Zhao Erfeng avanzano attraverso il Kham verso il Tibet centrale (entreranno a Lhasa nel febbraio 1910). L'Impero Qing è intatto al 100%.",
    type: "field",
    color: "#f59e0b",
    coordinates: [[104.06, 30.67], [99.11, 30.00], [97.17, 31.14], [91.11, 29.65]],
    keyForts: [{ name: "Chamdo & Lhasa (Dic 1909)", coords: [97.17, 31.14], desc: "XIII Dalai Lama ancora a Lhasa al 31 dic 1909!" }],
    activeSteps: [119],
  },
  {
    id: "ottoman_balkan_post_bosnia_dic1909",
    name: "Frontiera Ottomana Balcanica 1909 (Post-Riconoscimento Bosnia & Indipendenza Bulgaria)",
    nation: "Impero Ottomano (TUR · Mehmed V / Hüseyin Hilmi Pascià) vs. AHE / SER / BUL / GRE",
    builder: "Adriatico – Scutari – Kosovo – Macedonia – Tracia – Epiro (100% Intatta)",
    description: "Dopo l'Incidente del 31 Marzo e l'ascesa di Mehmed V (27 apr 1909), la Sublime Porta riconosce formalmente l'annessione austro-ungarica della Bosnia (feb) e l'indipendenza del Regno di Bulgaria (apr), conservando intatti Albania, Kosovo, Macedonia, Epiro, Tracia, Dodecaneso e Libia.",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[19.20, 42.60], [20.74, 42.21], [21.16, 42.66], [22.80, 42.10], [25.60, 41.90], [21.00, 39.15]],
    keyForts: [{ name: "Salonicco / Edirne / Costantinopoli", coords: [22.94, 40.64], desc: "Gran Visir Hüseyin Hilmi Pascià al 31 dic 1909." }],
    activeSteps: [119],
  },
  // ── SCENARIO 31 DICEMBRE 1910 (STEP_DIC_1910 = 118 · 6 LINEE D'OPERAZIONE / CONFINI BELLE ÉPOQUE 1910) ──
  {
    id: "qing_lhasa_expedition_dic1910",
    name: "Spedizione Militare Qing a Lhasa (Feb 1910 — Tibet, Mongolia Esterna & Urjanchaj Intatti!)",
    nation: "Impero Qing (QING · Zhao Erfeng) · XIII Dalai Lama in Esilio a Darjeeling",
    builder: "Chengdu – Chamdo – Lhasa (Impero Qing 100% Intatto · Pre-Rivoluzione Xinhai 1911!)",
    description: "Nel febbraio 1910 le truppe Qing entrano a Lhasa consolidando il controllo imperiale diretto sul Tibet mentre il XIII Dalai Lama ripara nell'India Britannica. Cina propria, Manciuria, Xinjiang, Tibet, Mongolia Esterna e Urjanchaj (Tuva) sono ancora al 100% sotto la bandiera del Drago Qing.",
    type: "field",
    color: "#f59e0b",
    coordinates: [[104.06, 30.67], [97.17, 31.14], [91.11, 29.65]],
    keyForts: [{ name: "Lhasa (Ingresso Qing Feb 1910)", coords: [91.11, 29.65], desc: "NO Xinhai, NO indipendenza Mongolia/Tibet nel 1910!" }],
    activeSteps: [118],
  },
  {
    id: "ottoman_balkan_border_dic1910",
    name: "Frontiera Ottomana Balcanica 1910 (100% Intatta · Rivolta Albanese del Kosovo)",
    nation: "Impero Ottomano (TUR · Mehmed V / İbrahim Hakkı Pascià) vs. MNE / SER / BUL / GRE",
    builder: "Adriatico – Scutari – Kosovo (Rivolta 1910) – Macedonia – Tracia – Epiro",
    description: "Al 31 dicembre 1910 l'Impero Ottomano conserva intatti tutti i Balcani ottomani, la Libia (22 province, nessuna guerra italo-turca!), il Dodecaneso, l'Al-Hasa e lo Yemen; nella primavera-estate 1910 truppe ottomane reprimono la rivolta albanese in Kosovo.",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[19.20, 42.60], [20.74, 42.21], [21.16, 42.66], [22.80, 42.10], [25.60, 41.90], [21.00, 39.15]],
    keyForts: [{ name: "Pristina / Salonicco / Edirne", coords: [21.16, 42.66], desc: "Impero Ottomano 100% integro al 31 dic 1910." }],
    activeSteps: [118],
  },
  {
    id: "morocco_pre_fes_garrisons_dic1910",
    name: "Presidi Francesi Limitati in Marocco (Solo Chaouia/Casablanca & Oujda — Pre-Fès & Pre-Agadir!)",
    nation: "Sultanato del Marocco Indipendente (MAR_1666) · Presidi FRA (MA02/MA06) & SPR (Rif Orientale)",
    builder: "Casablanca (Chaouia) · Oujda · Melilla (NO Fès, NO Rabat, NO Larache, NO Panther!)",
    description: "Al 31 dicembre 1910 il Marocco è ancora formalmente indipendente sotto il Sultano Abd al-Hafid: la Francia presidia solo la Chaouia/Casablanca e Oujda; l'occupazione di Fès (mag 1911), Larache (giu 1911) e la Crisi di Agadir (lug 1911) non sono ancora avvenute!",
    type: "field",
    color: "#3b82f6",
    coordinates: [[-7.59, 33.57], [-7.00, 33.20], [-2.93, 35.29], [-1.91, 34.68]],
    keyForts: [{ name: "Casablanca & Oujda", coords: [-7.59, 33.57], desc: "Fès (MA03) e Rabat (MA04) libere al 31 dic 1910!" }],
    activeSteps: [118],
  },
  {
    id: "mexican_revolution_chihuahua_dic1910",
    name: "Focolai della Rivoluzione Messicana nel Nord (20 Nov 1910 · Porfirio Díaz Ancora Presidente!)",
    nation: "Insorti Maderisti (Orozco / Pancho Villa) vs. Esercito Federale Messicano (Porfirio Díaz)",
    builder: "San Isidro – Ciudad Guerrero – Chihuahua (Plan de San Luis Potosí · 20 Nov 1910)",
    description: "Il 20 novembre 1910 scoppia l'insurrezione armata indetta da Francisco I. Madero con focolai guerriglieri nel Chihuahua (Pascual Orozco e Pancho Villa), ma al 31 dicembre 1910 Porfirio Díaz è ancora Presidente in carica (si dimetterà solo il 25 maggio 1911).",
    type: "field",
    color: "#16a34a",
    coordinates: [[-107.49, 28.55], [-106.09, 28.63], [-106.48, 31.69]],
    keyForts: [{ name: "Chihuahua (20 Nov 1910)", coords: [-106.09, 28.63], desc: "Porfirio Díaz ancora Presidente!" }],
    activeSteps: [118],
  },
  {
    id: "aef_wadai_dorote_dic1910",
    name: "Frontiera del Wadai / Doroté (AEF 15 Gen 1910 — Nessun Neukamerun Ceduto!)",
    nation: "Africa Equatoriale Francese (AEF / FRA · Brazzaville) vs. Sultanato di Wadai",
    builder: "Abéché – Doroté (Battaglia 9 Nov 1910 · AEF 100% Intatta Pre-Accordo 1911)",
    description: "Istituita il 15 gennaio 1910 dal precedente Congo Francese, l'AEF (Gabon, Medio Congo, Ubangi-Sciari, Ciad) affronta duri scontri sul confine orientale ciadiano (battaglia di Doroté, nov 1910); nessuna striscia di Neukamerun è stata ceduta alla Germania.",
    type: "field",
    color: "#2563eb",
    coordinates: [[15.05, 12.13], [20.83, 13.83], [22.15, 13.75]],
    keyForts: [{ name: "Abéché / Doroté (Nov 1910)", coords: [20.83, 13.83], desc: "AEF appena creata (15 gen 1910)." }],
    activeSteps: [118],
  },
  {
    id: "europe_peace_forts_dic1910",
    name: "Frontiera Franco-Tedesca Belle Époque (Tempo di Pace 1910 · Pre-Costituzione Alsazia-Lorena!)",
    nation: "Terza Repubblica Francese (Briand) / Impero Tedesco (Bethmann Hollweg)",
    builder: "Verdun – Toul – Épinal – Belfort (Colloqui di Potsdam Nov 1910)",
    description: "Frontiera fortificata in tempo di pace al 31 dicembre 1910: il Reichsland Alsazia-Lorena NON dispone ancora della costituzione del 31 maggio 1911; a novembre Guglielmo II e Nicola II si incontrano a Potsdam.",
    type: "heavy",
    color: "#60a5fa",
    coordinates: [[5.38, 49.16], [5.89, 48.67], [6.45, 48.17], [6.86, 47.64]],
    keyForts: [{ name: "Verdun / Metz (Pace 1910)", coords: [5.38, 49.16], desc: "Nessuna crisi di Agadir nel 1910!" }],
    activeSteps: [118],
  },
  // ── SCENARIO 31 DICEMBRE 1911 (STEP_DIC_1911 = 117 · 6 LINEE D'OPERAZIONE / CRISI 1911) ──
  {
    id: "xinhai_yangtze_front_dic1911",
    name: "Fronte della Rivoluzione Xinhai (Qing Nord vs. Province Rivoluzionarie)",
    nation: "Impero Qing (Pechino) vs. Province Rivoluzionarie Xinhai (Nanchino / Wuchang)",
    builder: "Xi'an – Wuhan – Nanchino – Shanghai (Negoziati di Pace in Corso!)",
    description: "Spaccatura militare lungo lo Yangtze al 31 dicembre 1911: Puyi ancora formalmente sul trono a Pechino, Sun Yat-sen eletto il 29 dicembre ma non ancora insediato.",
    type: "field",
    color: "#f59e0b",
    coordinates: [[108.94, 34.34], [114.30, 30.59], [118.80, 32.06], [121.47, 31.23]],
    keyForts: [{ name: "Wuchang / Nanchino", coords: [114.30, 30.59], desc: "Epicentro rivoluzione 10 ott 1911." }],
    activeSteps: [117],
  },
  {
    id: "italo_turkish_tripoli_dic1911",
    name: "Teste di Ponte Italiane in Libia (Tripoli / Homs / Bengasi / Derna / Tobruk)",
    nation: "Regno d'Italia (ITA) vs. Impero Ottomano (TUR) & Senussia",
    builder: "Sciara Sciat (23 Ott) – Ain Zara · Bengasi – Derna – Tobruk",
    description: "Dopo il decreto unilaterale di annessione (5 nov 1911), il controllo italiano resta ristretto a 5 teste di ponte costiere; Misurata, Zuara, Fezzan e Dodecaneso restano ottomani!",
    type: "field",
    color: "#22c55e",
    coordinates: [[13.19, 32.88], [14.27, 32.65], [20.07, 32.12], [22.64, 32.76], [23.96, 32.08]],
    keyForts: [{ name: "Tripoli / Sciara Sciat", coords: [13.19, 32.88], desc: "NO Misurata / NO Zuara nel 1911!" }],
    activeSteps: [117],
  },
  {
    id: "agadir_morocco_crisis_dic1911",
    name: "Crisi di Agadir & Occupazione Militare in Marocco (Pre-Trattato di Fès!)",
    nation: "Sultanato del Marocco (MAR_1666) · Presidi FRA / SPR · Cannoniera Panther",
    builder: "Larache – Fès – Casablanca – Agadir (Conv. Franco-Tedesca 4 Nov 1911)",
    description: "La Francia occupa Fès (mag) e la Spagna Larache/Alcazarquivir (giu), ma il Trattato di Fès sarà firmato solo il 30 marzo 1912.",
    type: "field",
    color: "#3b82f6",
    coordinates: [[-6.15, 35.19], [-5.00, 34.03], [-7.59, 33.57], [-9.60, 30.42]],
    keyForts: [{ name: "Agadir (SMS Panther)", coords: [-9.60, 30.42], desc: "1° luglio 1911." }],
    activeSteps: [117],
  },
  {
    id: "persia_shuster_north_dic1911",
    name: "Avanzata Russa in Persia Settentrionale (Crisi di Shuster)",
    nation: "Impero Russo (RUS_EMP) vs. Impero di Persia (II Majlis)",
    builder: "Tabriz – Rasht – Qazvin (Nov–Dic 1911)",
    description: "In seguito all'ultimatum russo per l'espulsione di Morgan Shuster, truppe zariste avanzano nel nord persiano mentre viene sciolto il II Majlis (~24 dic 1911).",
    type: "field",
    color: "#10b981",
    coordinates: [[46.29, 38.08], [49.59, 37.27], [50.00, 36.27]],
    keyForts: [{ name: "Tabriz / Qazvin", coords: [46.29, 38.08], desc: "Pressione russa in Persia." }],
    activeSteps: [117],
  },
  {
    id: "ottoman_balkan_border_dic1911",
    name: "Frontiera Ottomana Balcanica Pre-1912 (100% Intatta!)",
    nation: "Impero Ottomano (TUR) vs. MNE / SER / BUL / GRE",
    builder: "Adriatico – Novi Pazar – Rodopi – Epiro (Pre-Guerre Balcaniche)",
    description: "Confine integro prima della nascita della Lega Balcanica (1912): Albania, Kosovo, Macedonia, Pirin, Salonicco, Tracia e Dodecaneso interamente ottomani.",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[19.20, 42.60], [20.50, 43.10], [22.80, 42.10], [25.60, 41.90], [21.00, 39.15]],
    keyForts: [{ name: "Salonicco / Edirne / Scutari", coords: [22.94, 40.64], desc: "Tutte ottomane al 31 dic 1911." }],
    activeSteps: [117],
  },
  {
    id: "europe_peace_forts_dic1911",
    name: "Frontiera Franco-Tedesca & Costituzione Alsazia-Lorena (1911)",
    nation: "Francia (FRA) / Impero Tedesco (GER)",
    builder: "Verdun – Toul – Épinal – Belfort (Tempo di Pace 1911)",
    description: "Frontiera fortificata in tempo di pace dopo la soluzione diplomatica della Crisi di Agadir (4 nov 1911).",
    type: "heavy",
    color: "#60a5fa",
    coordinates: [[5.38, 49.16], [5.89, 48.67], [6.45, 48.17], [6.86, 47.64]],
    keyForts: [{ name: "Metz / Verdun (Pace 1911)", coords: [5.38, 49.16], desc: "Landtag Alsazia-Lorena 31 mag 1911." }],
    activeSteps: [117],
  },
  // ── SCENARIO 31 DICEMBRE 1912 (STEP_DIC_1912 = 116 · 6 LINEE D'ASSEDIO / FRONTI PRIMA GUERRA BALCANICA & OUCHY) ──
  {
    id: "catalca_line_dic1912",
    name: "Linea Fortificata di Çatalca (Armistizio 3 Dic 1912 — Senza Grecia!)",
    nation: "Impero Ottomano (TUR) vs. Regno di Bulgaria (BUL)",
    builder: "Fronte di difesa di Costantinopoli (Armistizio Çatalca 3 Dic 1912)",
    description: "Linea trincerata di Çatalca tra Mar Nero e Mar di Marmara dove l'avanzata bulgara verso Costantinopoli viene arrestata nel novembre 1912. L'armistizio del 3 dicembre NON è firmato dalla Grecia!",
    type: "heavy",
    color: "#ef4444",
    coordinates: [[28.48, 41.36], [28.46, 41.15], [28.42, 41.00]],
    keyForts: [{ name: "Çatalca (Armistizio 3 Dic 1912)", coords: [28.46, 41.15], desc: "Difesa finale di Costantinopoli." }],
    activeSteps: [116],
  },
  {
    id: "edirne_siege_dic1912",
    name: "Assedio di Edirne / Adrianopoli (Ancora TUR fino al 26 Mar 1913!)",
    nation: "Impero Ottomano (TUR) vs. Bulgaria & Serbia",
    builder: "Cintura fortificata di Şükrü Pascià (accerchiata ott 1912 – mar 1913)",
    description: "Piazzaforte ottomana interamente circondata dalle forze bulgare e serbe al 31 dicembre 1912, ancora resistente (cadrà il 26 marzo 1913).",
    type: "heavy",
    color: "#f59e0b",
    coordinates: [[26.42, 41.76], [26.70, 41.76], [26.72, 41.58], [26.40, 41.58], [26.42, 41.76]],
    keyForts: [{ name: "Edirne (Assediata)", coords: [26.56, 41.68], desc: "Cade solo il 26 marzo 1913!" }],
    activeSteps: [116],
  },
  {
    id: "bulair_gallipoli_line_dic1912",
    name: "Linea di Bulair / Istmo di Gallipoli (TUR vs. BUL)",
    nation: "Impero Ottomano (TUR) vs. Regno di Bulgaria (BUL)",
    builder: "Istmo di Bolayır / Dardanelli (1912)",
    description: "Sbarramento ottomano a difesa della penisola di Gallipoli contro la pressione bulgara dal golfo di Saros.",
    type: "heavy",
    color: "#dc2626",
    coordinates: [[26.70, 40.58], [26.78, 40.52], [26.86, 40.47]],
    keyForts: [{ name: "Bulair (TUR)", coords: [26.76, 40.53], desc: "Penisola di Gallipoli ancora ottomana." }],
    activeSteps: [116],
  },
  {
    id: "ioannina_siege_dic1912",
    name: "Assedio di Giannina / Ioannina (Grecia in Guerra — Ancora TUR!)",
    nation: "Impero Ottomano (TUR) vs. Regno di Grecia (GRE)",
    builder: "Campo trincerato di Bizani (Essad Pascià)",
    description: "La Grecia NON firma l'Armistizio di Çatalca e prosegue l'assedio di Giannina (cadrà il 6 marzo 1913).",
    type: "heavy",
    color: "#38bdf8",
    coordinates: [[20.73, 39.75], [20.98, 39.75], [20.98, 39.55], [20.73, 39.55], [20.73, 39.75]],
    keyForts: [{ name: "Bizani / Giannina", coords: [20.85, 39.66], desc: "Ancora ottomana al 31 dic 1912!" }],
    activeSteps: [116],
  },
  {
    id: "scutari_siege_dic1912",
    name: "Assedio di Scutari / Shkodër (MNE vs. Guarnigione Ottomana)",
    nation: "Impero Ottomano (TUR) vs. Regno del Montenegro (MNE)",
    builder: "Taraboš – Brdica – Scutari (ott 1912 – apr 1913)",
    description: "Città fortezza ottomana assediata dal Montenegro (e truppe serbe); resisterà fino al 22–23 aprile 1913.",
    type: "field",
    color: "#a855f7",
    coordinates: [[19.38, 42.14], [19.62, 42.14], [19.62, 41.98], [19.38, 41.98], [19.38, 42.14]],
    keyForts: [{ name: "Scutari (Assediata)", coords: [19.51, 42.07], desc: "Cade solo il 22–23 aprile 1913!" }],
    activeSteps: [116],
  },
  {
    id: "libya_coastal_line_dic1912",
    name: "Limite del Controllo Costiero Italiano in Libia (Post-Ouchy 18 Ott 1912)",
    nation: "Libia Italiana (ITA) vs. Resistenza Arabo-Senussita (Entroterra)",
    builder: "Zuara – Tripoli – Homs – Misurata · Bengasi – Derna – Tobruk",
    description: "Dopo il Trattato di Ouchy il controllo effettivo italiano resta confinato alla fascia costiera; Gharyan, Ghadames, Fezzan e interno cirenaico restano senussiti.",
    type: "field",
    color: "#22c55e",
    coordinates: [[12.08, 32.88], [13.19, 32.82], [14.27, 32.60], [15.09, 32.35]],
    keyForts: [{ name: "Tripoli / Homs (1912)", coords: [13.19, 32.88], desc: "NO Fezzan / NO Ghadames nel 1912!" }],
    activeSteps: [116],
  },
  // ── SCENARIO 31 DICEMBRE 1913 (STEP_DIC_1913 = 115 · 6 LINEE / CONFINI POST-BUCAREST & FRAMMENTAZIONE 1913) ──
  {
    id: "balkan_treaty_bucharest_1913",
    name: "Nuovi Confini Post-Trattato di Bucarest & Costantinopoli (1913)",
    nation: "SER / GRE / BUL / ROM / TUR (Post-Guerre Balcaniche)",
    builder: "Macedonia Vardar–Pirin–Tracia Occidentale–Edirne (Ago–Set 1913)",
    description: "Frontiere definitive fissate dai trattati di Bucarest (10 ago), Costantinopoli (29 set) e Atene (14 nov): Edirne e Tracia Orientale recuperate dagli Ottomani, Tracia Occidentale alla Bulgaria, Dobrugia Meridionale alla Romania.",
    type: "heavy",
    color: "#f59e0b",
    coordinates: [[21.43, 41.99], [23.35, 41.40], [26.20, 41.68], [26.55, 41.00]],
    keyForts: [{ name: "Edirne / Tracia Or. (TUR)", coords: [26.56, 41.68], desc: "Recuperata lug–set 1913." }],
    activeSteps: [115],
  },
  {
    id: "northern_epirus_line_dic1913",
    name: "Occupazione Greca dell'Epiro Settentrionale (Post-Protocollo Firenze 17 Dic)",
    nation: "Regno di Grecia (GRE) vs. Principato d'Albania (ALB_1912)",
    builder: "Gjirokastër (Argirocastro) – Korçë (Coriza)",
    description: "Il Protocollo di Firenze assegna la regione all'Albania, ma le truppe elleniche restano ancora schierate al 31 dicembre 1913.",
    type: "field",
    color: "#38bdf8",
    coordinates: [[20.00, 39.85], [20.14, 40.08], [20.78, 40.62], [21.00, 40.75]],
    keyForts: [{ name: "Argirocastro / Coriza", coords: [20.14, 40.08], desc: "Occupazione GRE al 31 dic 1913." }],
    activeSteps: [115],
  },
  {
    id: "fezzan_miani_column_dic1913",
    name: "Avanzata Colonna Miani nel Fezzan Settentrionale (Fine 1913)",
    nation: "Libia Italiana (ITA · Giolitti) vs. Senussia (Fezzan Merid.)",
    builder: "Socna – Brak – Sebha (Murzuk & Ghat Ancora NON Occupate!)",
    description: "Limite dell'avanzata italiana a fine dicembre 1913; Murzuk (mar 1914) e Ghat (ago 1914) restano fuori dal controllo italiano.",
    type: "field",
    color: "#22c55e",
    coordinates: [[11.00, 28.50], [14.27, 27.55], [14.43, 27.03], [16.50, 28.00]],
    keyForts: [{ name: "Sebha / Brak (Fine 1913)", coords: [14.43, 27.03], desc: "Pre-Murzuk mar 1914." }],
    activeSteps: [115],
  },
  {
    id: "nigeria_split_border_dic1913",
    name: "Confine tra Nigeria Settentrionale e Meridionale (Vigilia Unificazione!)",
    nation: "Prot. Nigeria Sett. (NGA_NORTH_1900) vs. Nigeria Merid. (NGA_SOUTH_1900)",
    builder: "Ilorin – Lokoja – Makurdi (Amalgamazione il 1° Gen 1914!)",
    description: "Ultimo giorno di separazione amministrativa tra le due colonie britanniche in Nigeria prima dell'unificazione di Lord Lugard (1° gennaio 1914).",
    type: "field",
    color: "#eab308",
    coordinates: [[2.80, 9.10], [4.55, 8.50], [6.74, 7.80], [9.50, 7.10]],
    keyForts: [{ name: "Lokoja (Confine 1913)", coords: [6.74, 7.80], desc: "Unificata domani, 1° gen 1914!" }],
    activeSteps: [115],
  },
  {
    id: "mexican_revolution_1913",
    name: "Fronte della Rivoluzione Messicana (Costituzionalisti vs. Huerta)",
    nation: "Carranza / Villa (Nord) vs. Victoriano Huerta (Città del Messico)",
    builder: "Chihuahua – Torreón – Monterrey (NO Veracruz USA!)",
    description: "Guerra civile messicana scoppiata dopo la Decena Trágica (feb 1913); nessuna occupazione statunitense di Veracruz (avverrà il 21 apr 1914).",
    type: "field",
    color: "#f97316",
    coordinates: [[-106.07, 28.63], [-103.41, 25.54], [-100.32, 25.67]],
    keyForts: [{ name: "Torreón (1913)", coords: [-103.41, 25.54], desc: "Presa da Pancho Villa ott 1913." }],
    activeSteps: [115],
  },
  {
    id: "europe_peace_forts_dic1913",
    name: "Sbarramento Séré de Rivières & Piazzeforti Russe (Pace 1913)",
    nation: "Terza Repubblica Francese (FRA) / Impero Tedesco (GER)",
    builder: "Verdun – Toul – Épinal – Belfort (Crisi Zabern Dic 1913)",
    description: "Confine fortificato franco-tedesco in piena pace; nessun piano bellico attivato.",
    type: "heavy",
    color: "#60a5fa",
    coordinates: [[5.38, 49.16], [5.89, 48.67], [6.45, 48.17], [6.86, 47.64]],
    keyForts: [{ name: "Verdun (Pace 1913)", coords: [5.38, 49.16], desc: "Frontiera 1871–1914." }],
    activeSteps: [115],
  },
  // ── SCENARIO BASELINE 28 GIUGNO 1914 (STEP_GIU_1914 = 114 · 7 SISTEMI FORTIFICATI / CRISI DI PACE — ZERO FRONTI WWI!) ──
  {
    id: "sere_de_rivieres_jun1914",
    name: "Sistema Fortificato Séré de Rivières (Tempo di Pace — 28 Giu 1914)",
    nation: "Terza Repubblica Francese (FRA · Triplice Intesa)",
    builder: "Verdun – Toul – Épinal – Belfort (Frontiera Pre-Bellica 1871–1914)",
    description: "Cintura permanente di forti staccati eretta dalla Francia dopo il 1871 lungo il confine con la Lorena e l'Alsazia tedesche; nessuna guerra in corso.",
    type: "heavy",
    color: "#3b82f6",
    coordinates: [[5.38, 49.16], [5.89, 48.67], [6.45, 48.17], [6.86, 47.64]],
    keyForts: [{ name: "Verdun / Belfort (Pace)", coords: [5.38, 49.16], desc: "Confine pre-bellico franco-tedesco." }],
    activeSteps: [114],
  },
  {
    id: "festungsfront_elsass_lothringen_jun1914",
    name: "Festungsfront Elsass-Lothringen (Metz – Straßburg — 28 Giu 1914)",
    nation: "Impero Tedesco (GER_1871 · Triplice Alleanza)",
    builder: "Thionville – Metz – Molsheim – Strasburgo (Moltke il Giovane)",
    description: "Sistema difensivo imperiale tedesco del Reichsland Elsaß-Lothringen; il Piano Schlieffen non è ancora stato attivato.",
    type: "heavy",
    color: "#64748b",
    coordinates: [[6.17, 49.36], [6.18, 49.12], [7.35, 48.55], [7.75, 48.58]],
    keyForts: [{ name: "Metz / Straßburg", coords: [6.18, 49.12], desc: "Piazzeforti imperiali." }],
    activeSteps: [114],
  },
  {
    id: "belgian_fortified_belt_jun1914",
    name: "Cintura Fortificata del Belgio Neutrale (Liegi – Namur – Anversa)",
    nation: "Regno del Belgio (Neutrale · Trattato di Londra 1839)",
    builder: "Anversa (Ridotto Nazionale) – Namur – Liegi (Re Alberto I)",
    description: "Forti circolari corazzati costruiti dal Gen. Brialmont a difesa della neutralità permanente del Belgio; nessuna invasione in corso.",
    type: "heavy",
    color: "#eab308",
    coordinates: [[4.40, 51.22], [4.86, 50.46], [5.57, 50.63]],
    keyForts: [{ name: "Liegi / Namur / Anversa", coords: [5.57, 50.63], desc: "Neutralità permanente 1839." }],
    activeSteps: [114],
  },
  {
    id: "russian_vistula_fortresses_jun1914",
    name: "Piazzeforti Russe della Vistola (Polonia del Congresso — 28 Giu 1914)",
    nation: "Impero Russo (RUS_EMP_1896 · Triplice Intesa)",
    builder: "Modlin (Novogeorgievsk) – Varsavia – Ivangorod – Brest-Litovsk",
    description: "Rete difensiva zarista nella Polonia del Congresso alla vigilia della Crisi di Luglio; nessuna offensiva né fronte orientale attivo.",
    type: "heavy",
    color: "#60a5fa",
    coordinates: [[20.68, 52.44], [21.01, 52.23], [21.84, 51.57], [23.69, 52.09]],
    keyForts: [{ name: "Varsavia / Modlin", coords: [21.01, 52.23], desc: "Confine occidentale russo in pace." }],
    activeSteps: [114],
  },
  {
    id: "ahe_galicia_przemysl_jun1914",
    name: "Fortezza di Przemyśl & Sbarramento Galiziano (AHE — Pace)",
    nation: "Impero Austro-Ungarico (AHE_1869 · Triplice Alleanza)",
    builder: "Cracovia – Przemyśl – Lwów (Galizia Austro-Ungarica)",
    description: "Cintura fortificata asburgica in Galizia, saldamente austro-ungarica in tempo di pace; nessun assedio né avanzata russa.",
    type: "heavy",
    color: "#f59e0b",
    coordinates: [[19.94, 50.06], [22.77, 49.78], [24.03, 49.84]],
    keyForts: [{ name: "Przemyśl (Pace)", coords: [22.77, 49.78], desc: "100% austro-ungarica al 28 giu 1914." }],
    activeSteps: [114],
  },
  {
    id: "alpine_barrier_jun1914",
    name: "Sbarramento Alpino Austro-Italiano (Trentino – Carnia – Isonzo)",
    nation: "Impero Austro-Ungarico (AHE) / Regno d'Italia (ITA — Triplice Alleanza)",
    builder: "Stelvio – Trento – Altopiani – Cadore – Gorizia (Tempo di Pace)",
    description: "Fortificazioni alpine costruite lungo la frontiera del 1866 tra i due alleati rivali della Triplice Alleanza in tempo di pace.",
    type: "heavy",
    color: "#22c55e",
    coordinates: [[10.45, 46.53], [11.12, 46.07], [12.14, 46.54], [13.62, 45.94]],
    keyForts: [{ name: "Trento / Gorizia (AHE)", coords: [11.12, 46.07], desc: "Confine pre-bellico 1866–1915." }],
    activeSteps: [114],
  },
  {
    id: "veracruz_us_occupation_jun1914",
    name: "Blocco Navale & Presidio USA di Veracruz (21 Apr – 23 Nov 1914)",
    nation: "Stati Uniti d'America (USA) vs. Messico (Victoriano Huerta)",
    builder: "Porto di Veracruz & Baia di Antón Lizardo (US Navy / Marines)",
    description: "Unico presidio militare attivo di una grande potenza nelle Americhe al 28 giugno 1914, in seguito all'Incidente di Tampico.",
    type: "field",
    color: "#f97316",
    coordinates: [[-96.20, 19.30], [-96.13, 19.20], [-96.02, 19.07]],
    keyForts: [{ name: "Veracruz (Occupazione USA)", coords: [-96.13, 19.20], desc: "21 apr – 23 nov 1914." }],
    activeSteps: [114],
  },
  // ── SCENARIO 31 DICEMBRE 1914 (STEP_DIC_1914 = 113 · 8 LINEE DI FRONTE — NO ISONZO, NO GALLIPOLI!) ──
  {
    id: "western_front_marne_ypres1_dic1914",
    name: "Fronte Occidentale — Trincee Post-Marna & 1ª Ypres (31 Dic 1914)",
    nation: "Alleati (FRA / UK / BEL) vs. Impero Tedesco (GER_1871 · Falkenhayn)",
    builder: "Yser–Ypres (1ª Battaglia)–Lille–Saint-Quentin–Reims–Verdun–Saint-Mihiel–Thann/Vosgi",
    description: "Fronte cristallizzato dopo la Marna (5–12 set), la Corsa al Mare, Anversa (9–10 ott) e la 1ª Ypres (NO gas cloro 1915!).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.72, 51.14], [2.88, 50.85], [2.82, 50.42], [2.74, 50.00], [2.84, 49.55],
      [3.35, 49.42], [4.02, 49.32], [4.58, 49.24], [5.38, 49.18], [5.56, 48.89],
      [6.42, 48.72], [7.08, 47.92], [7.18, 47.50],
    ],
    keyForts: [{ name: "Yser / Ypres I", coords: [2.88, 50.85], desc: "NO gas cloro fino ad apr 1915." }],
    activeSteps: [113],
  },
  {
    id: "eastern_front_prussia_bzura_dic1914",
    name: "Fronte Orientale — Prussia Orientale & Bzura–Rawka (31 Dic 1914)",
    nation: "Impero Tedesco (OHL Falkenhayn) vs. Impero Russo (Stavka Baranoviči)",
    builder: "Frontiera Prussia Orientale–Płock–Bzura–Łódź (6 Dic)–Rawka–Częstochowa",
    description: "Dopo Tannenberg e Łódź (6 dic), GER tiene la Polonia occidentale; Liepāja, Varsavia e Lublino restano russe.",
    type: "field",
    color: "#64748b",
    coordinates: [[22.65, 54.45], [21.95, 53.55], [20.15, 52.65], [20.15, 52.10], [20.22, 51.55], [19.85, 50.65]],
    keyForts: [{ name: "Łódź / Bzura–Rawka", coords: [19.46, 51.77], desc: "Liepāja ancora RUS fino a mag 1915." }],
    activeSteps: [113],
  },
  {
    id: "carpathian_galicia_front_dic1914",
    name: "Fronte Carpatico–Galiziano — Limanowa–Tarnów–Cernauti (31 Dic 1914)",
    nation: "Impero Russo vs. Impero Austro-Ungarico (Berchtold · Conrad)",
    builder: "Limanowa–Tarnów–Gorlice–Carpazi–Bucovina (Cernauti RUS)",
    description: "Avanzata russa arrestata vicino Cracovia a Limanowa–Łapanów (dic 1914); Lwów (3 set) e Bucovina in mano russa.",
    type: "field",
    color: "#22c55e",
    coordinates: [[19.95, 50.05], [20.42, 49.70], [21.00, 49.85], [22.15, 49.35], [23.85, 48.90], [25.94, 48.29]],
    keyForts: [{ name: "Limanowa / Lwów (RUS)", coords: [24.03, 49.84], desc: "Pre-Gorlice–Tarnów mag 1915." }],
    activeSteps: [113],
  },
  {
    id: "przemysl_siege_pocket_dic1914",
    name: "Assedio di Przemyśl — Sacca Austro-Ungarica (31 Dic 1914)",
    nation: "Impero Austro-Ungarico (Assediata) vs. Impero Russo",
    builder: "Anello di fortificazioni attorno a Przemyśl (Cade 22 Mar 1915!)",
    description: "Circondata entro la Galizia occupata dai russi, la piazzaforte di Przemyśl resiste ancora sotto bandiera asburgica.",
    type: "heavy",
    color: "#eab308",
    coordinates: [[22.58, 49.86], [22.92, 49.88], [22.95, 49.68], [22.62, 49.68], [22.58, 49.86]],
    keyForts: [{ name: "Przemyśl (AHE Assediata)", coords: [22.77, 49.78], desc: "Resa solo il 22 marzo 1915." }],
    activeSteps: [113],
  },
  {
    id: "serbia_danube_drina_free_dic1914",
    name: "Fronte Balcanico — Danubio / Drina (Serbia Libera! · 31 Dic 1914)",
    nation: "Regno di Serbia & Montenegro vs. Austria-Ungheria",
    builder: "Drina–Sava–Belgrado (Ripresa 15 Dic dopo Kolubara!)–Danubio",
    description: "Dopo Cer (ago) e Kolubara (dic), la Serbia ha interamente cacciato le armate austro-ungariche dal territorio nazionale.",
    type: "field",
    color: "#0ea5e9",
    coordinates: [[18.55, 42.60], [19.22, 43.80], [19.35, 44.75], [20.46, 44.82], [22.55, 44.55]],
    keyForts: [{ name: "Belgrado (SER Libera 15 Dic)", coords: [20.46, 44.82], desc: "Post-vittoria di Kolubara." }],
    activeSteps: [113],
  },
  {
    id: "caucasus_sarikamis_dic1914",
    name: "Fronte del Caucaso — Battaglia di Sarıkamış in Corso (31 Dic 1914)",
    nation: "Impero Russo vs. Impero Ottomano (Enver Pascià)",
    builder: "Batum–Ardahan–Sarıkamış–Kars (Van Ancora TUR!)",
    description: "Offensiva invernale ottomana avviata il 22 dic verso Sarıkamış e Kars ancora in pieno svolgimento; collasso a gennaio 1915.",
    type: "field",
    color: "#f97316",
    coordinates: [[41.62, 41.64], [42.65, 41.12], [42.58, 40.32], [43.10, 40.60], [43.65, 39.70]],
    keyForts: [{ name: "Sarıkamış (In Corso 22 Dic+)", coords: [42.58, 40.32], desc: "Van ancora ottomana!" }],
    activeSteps: [113],
  },
  {
    id: "mesopotamia_basra_qurna_dic1914",
    name: "Fronte di Mesopotamia — Basra & Qurna UK (31 Dic 1914)",
    nation: "Impero Britannico (IEF D) vs. Impero Ottomano",
    builder: "Fao–Basra (22–23 Nov)–Qurna (9 Dic) · Amara/Kut/Baghdad TUR!",
    description: "Prime teste di ponte britanniche nello Shatt al-Arab a protezione del petrolio persiano; nessun attacco ottomano a Suez.",
    type: "field",
    color: "#dc2626",
    coordinates: [[48.48, 29.97], [47.78, 30.51], [47.43, 31.01]],
    keyForts: [{ name: "Qurna (9 Dic 1914)", coords: [47.43, 31.01], desc: "Amara cade solo il 3 giu 1915." }],
    activeSteps: [113],
  },
  {
    id: "libya_fezzan_evac_dic1914",
    name: "Fronte Libico — Evacuazione del Fezzan (31 Dic 1914)",
    nation: "Libia Italiana (Neutrale) vs. Ordine Senussita",
    builder: "Tripolitania Sett. / Costa ITA vs. Fezzan (Murzuk/Sebha/Ghat) Evacuato",
    description: "Ripiegamento dei presidi italiani dal Fezzan verso la costa (pre-Qasr Bu Hadi apr 1915!).",
    type: "field",
    color: "#a855f7",
    coordinates: [[11.00, 31.20], [13.50, 31.00], [16.58, 31.20], [20.06, 31.65], [23.85, 31.40]],
    keyForts: [{ name: "Fezzan Evacuato (Fine 1914)", coords: [14.43, 27.03], desc: "Pre-Qasr Bu Hadi 29 apr 1915." }],
    activeSteps: [113],
  },
  // ── SCENARIO 31 MAGGIO 1915 (STEP_MAG_1915 = 112 · 8 LINEE DI FRONTE) ──
  {
    id: "western_front_ypres_artois_mag1915",
    name: "Fronte Occidentale — 2ª Ypres & 2ª Artois (31 Mag 1915)",
    nation: "Alleati (FRA / UK / BEL) vs. Impero Tedesco (GER_1871 · Falkenhayn)",
    builder: "Nieuwpoort–Ypres (Gas Cloro)–Artois/Carency–Péronne–Noyon–Verdun–Saint-Mihiel–Vosgi",
    description: "Appena chiusa la 2ª Battaglia di Ypres (22 apr–25 mag, primo gas al cloro) e in corso la 2ª Artois (9 mag+ verso Vimy).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.72, 51.14], [2.87, 51.02], [2.82, 50.45], [2.72, 50.00], [2.82, 49.55],
      [3.32, 49.42], [3.95, 49.36], [4.55, 49.24], [5.38, 49.18], [5.56, 48.89],
      [6.40, 48.72], [7.08, 47.92], [7.18, 47.50],
    ],
    keyForts: [{ name: "Ypres / Carency (2ª Artois)", coords: [2.88, 50.85], desc: "Gas al cloro 22 apr 1915." }],
    activeSteps: [112],
  },
  {
    id: "italian_front_opening_mag1915",
    name: "Fronte Italiano — Primi 8 Giorni (24–31 Mag 1915)",
    nation: "Regno d'Italia (Solo vs AHE! · Salandra / Cadorna) vs. AHE",
    builder: "Stelvio–Ala–Cortina–Caporetto–Cormons–Cervignano (Monfalcone & Gorizia AHE!)",
    description: "Prime avanzate italiane nei primi otto giorni di guerra contro la sola Austria-Ungheria (in pace con TUR e GER!). Monfalcone (9 giu) e Gorizia ancora AHE.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [10.45, 46.53], [11.00, 45.76], [12.14, 46.54], [13.58, 46.25], [13.43, 45.95], [13.38, 45.72],
    ],
    keyForts: [{ name: "Caporetto (ITA) / Gorizia (AHE!)", coords: [13.62, 45.94], desc: "Monfalcone ancora AHE." }],
    activeSteps: [112],
  },
  {
    id: "eastern_front_gorlice_tarnow_mag1915",
    name: "Fronte Orientale — Gorlice–Tarnów & Przemyśl Assediata (31 Mag 1915)",
    nation: "Impero Tedesco / AHE vs. Impero Russo (Stavka Baranoviči · Nikolaj)",
    builder: "Liepāja (7 Mag)–Neman–Ovest Varsavia–Kielce–Tarnów–Rzeszów–Przemyśl (RUS!)–Dnestr–Bucovina",
    description: "Sfondamento austro-tedesco di Gorlice–Tarnów (2 mag), ma Przemyśl (cade 3 giu!), Lwów (22 giu!), Varsavia, Lublino, Vilnius e Riga restano ancora russi!",
    type: "field",
    color: "#1f6f4a",
    coordinates: [
      [21.01, 56.51], [21.35, 55.15], [20.55, 52.85], [19.85, 51.65], [20.62, 50.87],
      [21.05, 50.01], [22.00, 50.04], [22.77, 49.78], [24.20, 48.95], [25.60, 48.35],
    ],
    keyForts: [{ name: "Przemyśl (Ancora RUS · Cade 3 Giu!)", coords: [22.77, 49.78], desc: "Svolta Gorlice–Tarnów." }],
    activeSteps: [112],
  },
  {
    id: "balkan_danube_serbia_free_mag1915",
    name: "Fronte Balcanico — Serbia & Montenegro 100% Liberi (31 Mag 1915)",
    nation: "Regno di Serbia (SER) / Montenegro (MNE) vs. AHE",
    builder: "Sava–Danubio–Belgrado (Libera!)–Drina (BUL/ROM/GRE Neutrali!)",
    description: "Entrambi i regni sono integralmente liberi nei propri confini dopo aver respinto le invasioni asburgiche del 1914. Nessuna guerra bulgara fino al 14 ott 1915!",
    type: "field",
    color: "#4f46e5",
    coordinates: [[18.55, 42.60], [19.22, 43.80], [19.35, 44.75], [20.46, 44.82], [22.55, 44.55]],
    keyForts: [{ name: "Belgrado (SER Libera!)", coords: [20.46, 44.82], desc: "Pre-invasione ott 1915." }],
    activeSteps: [112],
  },
  {
    id: "gallipoli_helles_anzac_mag1915",
    name: "Fronte di Gallipoli — Capo Helles & Anzac Cove (31 Mag 1915)",
    nation: "Impero Britannico / ANZAC / Francia vs. Impero Ottomano (TUR)",
    builder: "Capo Helles & Anzac Cove (Sbarchi 25 Apr · NO Suvla Bay!)",
    description: "Due ristrette teste di ponte costiere: nessuno sbarco ancora a Suvla Bay (agosto 1915).",
    type: "field",
    color: "#f97316",
    coordinates: [[26.15, 40.06], [26.25, 40.15], [26.28, 40.24]],
    keyForts: [{ name: "Anzac Cove & Capo Helles", coords: [26.28, 40.24], desc: "NO Suvla fino ad ago 1915." }],
    activeSteps: [112],
  },
  {
    id: "caucasus_van_front_mag1915",
    name: "Fronte del Caucaso — Van Presa dai Russi (31 Mag 1915)",
    nation: "Impero Russo (RUS_EMP) vs. Impero Ottomano (TUR)",
    builder: "Batum–Ardahan–Kars–Sarıkamış–Van (~19 Mag)",
    description: "Dopo Sarıkamış e la presa di Van (~19 mag), Erzurum, Trebisonda ed Erzincan restano saldamente ottomane.",
    type: "field",
    color: "#22c55e",
    coordinates: [[41.62, 41.64], [42.65, 40.82], [42.58, 40.32], [43.38, 38.50]],
    keyForts: [{ name: "Van (RUS · ~19 Mag 1915)", coords: [43.38, 38.50], desc: "Erzurum ancora TUR." }],
    activeSteps: [112],
  },
  {
    id: "mesopotamia_basra_suez_mag1915",
    name: "Fronte Mesopotamia & Suez — Solo Basra UK (31 Mag 1915)",
    nation: "Impero Britannico (UK / EGY) vs. Impero Ottomano (TUR)",
    builder: "Canale di Suez (Sinai TUR) — Qurna / Basra (Amara Cade 3 Giu!)",
    description: "I britannici tengono SOLO Basra/Qurna/Shaiba; Amara (3 giu!), Nasiriyah, Kut e Baghdad sono tutte ancora ottomane.",
    type: "field",
    color: "#eab308",
    coordinates: [[32.35, 31.25], [32.32, 30.58], [32.55, 29.96], [47.43, 31.01], [47.78, 30.51]],
    keyForts: [{ name: "Basra / Qurna (Amara TUR!)", coords: [47.43, 31.01], desc: "Amara cade il 3 giu 1915." }],
    activeSteps: [112],
  },
  {
    id: "africa_windhoek_kamerun_aot_mag1915",
    name: "Fronti Africa — Windhoek (SAF), Garoua/Yaoundé & AOT (GER) (31 Mag 1915)",
    nation: "Unione Sudafricana / UK / FRA vs. Impero Tedesco",
    builder: "Windhoek (12 Mag)–Otavi/Khorab (GER) — Douala–Garoua/Yaoundé (GER) — AOT Intatta",
    description: "Windhoek presa il 12 mag ma sacche tedesche resistono fino a Khorab (9 lug); Garoua (10 giu!), Yaoundé e l'intera AOT restano tedesche.",
    type: "field",
    color: "#dc2626",
    coordinates: [[17.08, -22.56], [17.75, -19.25], [9.70, 4.05], [13.40, 9.30], [39.28, -6.79]],
    keyForts: [{ name: "Windhoek (SAF) · Garoua (GER!)", coords: [17.08, -22.56], desc: "Khorab 9 lug · Garoua 10 giu." }],
    activeSteps: [112],
  },
  // ── SCENARIO 31 DICEMBRE 1915 (STEP_DIC_1915 = 111 · 8 LINEE DI FRONTE) ──
  {
    id: "western_front_autumn_dic1915",
    name: "Fronte Occidentale — Post-Champagne & Loos (31 Dic 1915)",
    nation: "Alleati (FRA / UK / BEL) vs. Impero Tedesco (GER_1871 · Falkenhayn)",
    builder: "Nieuwpoort–Ypres–Loos–Péronne–Noyon–Champagne–Verdun (Douaumont/Vaux FRA)–Saint-Mihiel–Vosgi",
    description: "Linea statica al termine delle offensive d'autunno 1915: NO Verdun (Douaumont e Vaux ancora francesi!), NO Somme. Haig guida il BEF (19 dic), Briand è PM (29 ott).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.72, 51.14], [2.87, 51.02], [2.82, 50.45], [2.72, 50.00], [2.82, 49.55],
      [3.32, 49.42], [3.95, 49.36], [4.55, 49.24], [5.38, 49.18], [5.56, 48.89],
      [6.40, 48.72], [7.08, 47.92], [7.18, 47.50],
    ],
    keyForts: [{ name: "Loos / Verdun (NO Battaglia!)", coords: [5.38, 49.18], desc: "Douaumont e Vaux ancora FRA." }],
    activeSteps: [111],
  },
  {
    id: "italian_front_4th_isonzo_dic1915",
    name: "Fronte Italiano — 4ª Isonzo / Pre-Gorizia (31 Dic 1915)",
    nation: "Regno d'Italia (Salandra / Cadorna · Pace con GER!) vs. AHE",
    builder: "Stelvio–Val di Ledro–Asiago–Cadore–Carnia–Gradisca–Monfalcone (Gorizia Ancora AHE!)",
    description: "Dopo quattro battaglie dell'Isonzo, Gorizia resta ancora austro-ungarica (presa solo l'8–9 ago 1916). Italia in guerra con AHE, TUR e BUL ma ancora in pace con GER!",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [10.45, 46.53], [10.72, 45.88], [11.45, 45.88], [12.18, 46.55],
      [13.25, 46.53], [13.52, 46.15], [13.52, 45.92], [13.54, 45.80],
    ],
    keyForts: [{ name: "Gorizia (Ancora AHE!)", coords: [13.62, 45.94], desc: "Pre-agosto 1916." }],
    activeSteps: [111],
  },
  {
    id: "eastern_front_great_retreat_dic1915",
    name: "Fronte Orientale — Post-Grande Ritirata Russa (31 Dic 1915)",
    nation: "Impero Tedesco / AHE vs. Impero Russo (Stavka Mogilëv · Goremykin)",
    builder: "Riga Ovest–Dvina–Daugavpils–Baranoviči–Pinsk–Ovest di Lutsk–Strypa / Tarnopol",
    description: "Cadute Polonia del Congresso (NO Regno di Polonia!), Lituania, Curlandia, Brest-Litovsk, Przemyśl, Lwów e Bucovina. La Russia conserva Riga, Estonia, Minsk e la striscia di Tarnopol/Strypa.",
    type: "field",
    color: "#1f6f4a",
    coordinates: [
      [23.58, 56.98], [25.15, 56.45], [26.38, 54.82], [26.02, 53.05],
      [25.95, 52.18], [25.45, 51.35], [25.42, 50.42], [25.48, 49.55], [25.72, 48.65],
    ],
    keyForts: [{ name: "Riga / Tarnopol-Strypa", coords: [25.59, 49.55], desc: "Pre-Offensiva Brusilov (giu 1916)." }],
    activeSteps: [111],
  },
  {
    id: "balkan_salonika_front_dic1915",
    name: "Fronte Balcanico — Montenegro, Albania & Salonicco (31 Dic 1915)",
    nation: "Montenegro (MNE) / Ritirata Serba / Intesa vs. AHE / BUL",
    builder: "Cettigne (MNE Indip.!)–Confine Albania–Bitola (BUL)–Confine Greco–Salonicco",
    description: "Serbia occupata da AHE e BUL (entrata 14 ott); Montenegro ancora indipendente! Intesa trincerata a Salonicco in Grecia neutrale (NO GRE_ND, Bulgaria ferma alla frontiera!).",
    type: "field",
    color: "#0ea5e9",
    coordinates: [[18.92, 42.39], [19.80, 42.05], [20.55, 41.35], [21.33, 40.85], [22.94, 40.64], [24.20, 41.25]],
    keyForts: [{ name: "Cettigne (MNE) / Salonicco", coords: [22.94, 40.64], desc: "MNE ancora indipendente." }],
    activeSteps: [111],
  },
  {
    id: "gallipoli_cape_helles_front_dic1915",
    name: "Fronte di Gallipoli — Capo Helles Ancora UK/FRA (31 Dic 1915)",
    nation: "Impero Britannico / Francia vs. Impero Ottomano (TUR)",
    builder: "Evacuati Anzac/Suvla (19–20 Dic) — Testa di Ponte di Capo Helles",
    description: "Anzac Cove e Suvla Bay sgomberati, ma Capo Helles (TR222) resta ancora occupata da truppe britanniche e francesi fino all'evacuazione finale dell'8–9 gennaio 1916!",
    type: "field",
    color: "#f97316",
    coordinates: [[26.15, 40.06], [26.22, 40.04], [26.28, 40.08]],
    keyForts: [{ name: "Capo Helles (Ancora UK/FRA!)", coords: [26.18, 40.05], desc: "Evacuazione finale 8–9 gen 1916." }],
    activeSteps: [111],
  },
  {
    id: "caucasus_van_front_dic1915",
    name: "Fronte del Caucaso — Van & Kars (Pre-Erzurum, 31 Dic 1915)",
    nation: "Impero Russo (RUS_EMP) vs. Impero Ottomano (TUR)",
    builder: "Batum–Ardahan–Kars–Sarıkamış–Lago di Van (Erzurum/Trebisonda Ancora TUR!)",
    description: "Linea pre-offensiva invernale russa: Erzurum (16 feb 1916), Trebisonda (18 apr), Erzincan, Muş e Bitlis sono tutte ancora ottomane.",
    type: "field",
    color: "#22c55e",
    coordinates: [[41.62, 41.64], [42.65, 40.82], [42.58, 40.32], [43.38, 38.50], [44.20, 38.00]],
    keyForts: [{ name: "Van (RUS) / Erzurum (TUR!)", coords: [43.38, 38.50], desc: "Pre-caduta Erzurum feb 1916." }],
    activeSteps: [111],
  },
  {
    id: "mesopotamia_suez_front_dic1915",
    name: "Fronte Mesopotamia & Suez — Kut Assediata & Sinai TUR (31 Dic 1915)",
    nation: "Impero Britannico (UK / EGY) vs. Impero Ottomano (TUR)",
    builder: "Canale di Suez (Intero Sinai TUR!) — Kut-al-Amara Assediata (7 Dic)",
    description: "Dopo Ctesifonte, Townshend è assediato a Kut-al-Amara (ancora UK fino al 29 apr 1916). Nel Sinai l'intera penisola resta ottomana davanti al Canale di Suez.",
    type: "field",
    color: "#eab308",
    coordinates: [[32.35, 31.25], [32.32, 30.58], [32.55, 29.96], [45.83, 32.51], [46.30, 32.25]],
    keyForts: [{ name: "Kut Assediata / Canale di Suez", coords: [45.83, 32.51], desc: "Kut cade solo il 29 apr 1916." }],
    activeSteps: [111],
  },
  {
    id: "africa_kamerun_sollum_aot_dic1915",
    name: "Fronti Africa — Yaoundé (GER), Sollum (SENUSSI) & AOT Intatta (31 Dic 1915)",
    nation: "Germania / Senussi vs. Alleati (UK / FRA / BEL / SAF)",
    builder: "Sollum (EGMT)–Yaoundé (Cade 1° Gen!)–Tabora–Dar es Salaam (GER)",
    description: "SWA già arresa a SAF (9 lug). Yaoundé (1° gen 1916!), Mora e l'intera Africa Orientale Tedesca restano ancora tedesche; i Senussi tengono Sollum.",
    type: "field",
    color: "#dc2626",
    coordinates: [[25.16, 31.55], [11.52, 3.85], [30.06, -1.94], [32.80, -5.02], [39.28, -6.79]],
    keyForts: [{ name: "Yaoundé / Dar es Salaam (GER)", coords: [39.28, -6.79], desc: "Yaoundé cade 1° gen 1916." }],
    activeSteps: [111],
  },
  // ── SCENARIO 31 AGOSTO 1916 (STEP_AGO_1916 = 110 · 8 LINEE DI FRONTE) ──
  {
    id: "western_front_somme_verdun_ago1916",
    name: "Fronte Occidentale — Somme & Verdun (31 Ago 1916)",
    nation: "Alleati (FRA / UK / BEL) vs. Impero Tedesco (GER_1871)",
    builder: "Nieuwpoort–Ypres–Arras Ovest–Somme–Noyon–Soissons Nord–Reims–Verdun (Douaumont/Vaux GER)–Saint-Mihiel–Vosgi",
    description: "Verdun al culmine tedesco (Douaumont/Vaux ancora GER) e Somme in corso (pre-carri armati 15 set, pre-Alberich). Hindenburg e Ludendorff appena nominati all'OHL (29 ago 1916).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.72, 51.14], [2.87, 51.02], [2.88, 50.69], [2.72, 50.32], [2.65, 50.00],
      [2.78, 49.70], [2.82, 49.55], [3.32, 49.42], [3.95, 49.36], [4.35, 49.24],
      [4.92, 49.20], [5.38, 49.18], [5.56, 48.89], [5.95, 48.92], [6.40, 48.72],
      [6.95, 48.42], [7.08, 47.92], [7.18, 47.50],
    ],
    keyForts: [{ name: "Verdun / Somme (Pre-Alberich)", coords: [5.38, 49.18], desc: "Douaumont e Vaux ancora GER." }],
    activeSteps: [110],
  },
  {
    id: "italian_front_gorizia_ago1916",
    name: "Fronte Italiano — Gorizia & Asiago (31 Ago 1916)",
    nation: "Regno d'Italia (ITA · Boselli / Cadorna) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Val di Ledro–Asiago–Cadore–Carnia–Gorizia (8–9 Ago)–Carso–Duino",
    description: "Gorizia appena conquistata dall'Italia (Sesta Battaglia dell'Isonzo, 8–9 ago); guerra alla Germania dichiarata il 28 agosto 1916. Residuo saliente austriaco sul margine settentrionale di Asiago.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [10.45, 46.53], [10.56, 46.16], [10.72, 45.88], [11.02, 45.78], [11.45, 45.88],
      [11.68, 46.02], [11.98, 46.28], [12.18, 46.55], [12.60, 46.62], [13.25, 46.53],
      [13.56, 46.34], [13.61, 46.15], [13.64, 45.94], [13.58, 45.82], [13.62, 45.76],
    ],
    keyForts: [{ name: "Gorizia (8–9 Ago 1916)", coords: [13.64, 45.94], desc: "Sesta Battaglia dell'Isonzo." }],
    activeSteps: [110],
  },
  {
    id: "eastern_front_brusilov_ago1916",
    name: "Fronte Orientale — Offensiva Brusilov (31 Ago 1916)",
    nation: "Impero Tedesco / AHE vs. Impero Russo (RUS_EMP · Zar Nicola II)",
    builder: "Riga Ovest–Daugavpils Ovest–Baranoviči–Pinsk–Stokhid–Brody–Stanislau–Bucovina",
    description: "Massimo slancio dell'Offensiva Brusilov: Bucovina, Stanislau, Brody e Volinia orientale in mano russa. Impero Russo ancora zarista (PM Stürmer, Rasputin vivo!).",
    type: "field",
    color: "#1f6f4a",
    coordinates: [
      [23.58, 56.98], [24.20, 56.78], [25.15, 56.45], [26.25, 55.88], [26.38, 54.82],
      [26.15, 53.78], [26.02, 53.05], [25.95, 52.18], [25.45, 51.35], [25.18, 50.65],
      [25.12, 50.02], [25.05, 49.45], [24.95, 48.85], [24.75, 48.20], [25.15, 47.42],
    ],
    keyForts: [{ name: "Stanislau / Brody (RUS_EMP)", coords: [24.71, 48.92], desc: "Apice Offensiva Brusilov 1916." }],
    activeSteps: [110],
  },
  {
    id: "transylvania_rom_front_ago1916",
    name: "Fronte di Transilvania — Avanzata Romena a Brașov (31 Ago 1916)",
    nation: "Regno di Romania (ROM) vs. Impero Austro-Ungarico (AHE)",
    builder: "Vatra Dornei–Covasna–Brașov (29 Ago)–Passo Turnu Roșu–Orșova",
    description: "Entrata in guerra il 27 agosto, la Romania avanza in Transilvania occupando Brașov (29 ago) e Covasna; Valacchia, Dobrugia e Cadrilater sono ancora intatti (Bulgaria dichiara guerra solo il 1° set!).",
    type: "field",
    color: "#eab308",
    coordinates: [[25.15, 47.42], [25.95, 46.20], [25.60, 45.65], [24.25, 45.55], [22.40, 44.72]],
    keyForts: [{ name: "Brașov (ROM · 29 Ago 1916)", coords: [25.60, 45.65], desc: "Avanzata iniziale romena." }],
    activeSteps: [110],
  },
  {
    id: "macedonia_front_ago1916",
    name: "Fronte Macedone — Florina, Struma & Drama (31 Ago 1916)",
    nation: "Intesa / Grecia (Atene Neutrale · NO GRE_ND!) vs. Bulgaria / AHE",
    builder: "Valona–Korçë (GRE)–Florina (BUL)–Doiran–Serres (BUL)–Drama (BUL · Kavala GRE!)",
    description: "La Bulgaria occupa Florina, Serres e Drama e detiene ancora Monastir/Bitola; Kavala e Thasos restano ancora greche (~12 set) e Gjirokastër/Korçë sotto presidio militare greco.",
    type: "field",
    color: "#0ea5e9",
    coordinates: [[19.45, 40.75], [20.78, 40.62], [21.41, 40.78], [22.12, 41.06], [22.73, 41.22], [23.55, 41.09], [24.15, 41.15]],
    keyForts: [{ name: "Florina / Drama (BUL) · Kavala (GRE)", coords: [24.15, 41.15], desc: "Pre-caduta Kavala (~12 set) e Monastir (19 nov)." }],
    activeSteps: [110],
  },
  {
    id: "caucasus_persia_front_ago1916",
    name: "Fronte Caucaso & Persia Occ. — Erzincan, Van & Hamadan (31 Ago 1916)",
    nation: "Impero Russo (RUS_EMP) vs. Impero Ottomano (TUR)",
    builder: "Trebisonda Ovest–Erzincan (25 Lug)–Muş–Van–Kermanshah–Hamadan (10 Ago)",
    description: "Avanzata russa consolidata su Trebisonda, Erzurum ed Erzincan; in Persia occidentale il XIII Corpo ottomano ha appena preso Hamadan (10 ago 1916).",
    type: "field",
    color: "#22c55e",
    coordinates: [[39.15, 40.98], [39.48, 39.75], [41.48, 38.73], [43.38, 38.50], [47.06, 34.31], [48.51, 34.80]],
    keyForts: [{ name: "Erzincan (RUS) / Hamadan (TUR)", coords: [48.51, 34.80], desc: "Offensiva ottomana in Persia." }],
    activeSteps: [110],
  },
  {
    id: "mesopotamia_sinai_front_ago1916",
    name: "Fronte Mesopotamia & Sinai — Kut (TUR) & Romani (EGY) (31 Ago 1916)",
    nation: "Impero Britannico (UK / EGY) vs. Impero Ottomano (TUR)",
    builder: "Romani (3–5 Ago · El Arish Ancora TUR!) — Bassora vs Kut-al-Amara (TUR)",
    description: "Nel Sinai i britannici tengono Romani ma El Arish resta ancora ottomana fino al 21 dic 1916; in Mesopotamia Kut-al-Amara è saldamente ottomana (resa 29 apr) e solo Bassora è UK.",
    type: "field",
    color: "#f97316",
    coordinates: [[32.78, 30.98], [33.45, 30.95], [34.25, 29.55], [45.83, 32.51], [46.65, 31.85]],
    keyForts: [{ name: "Romani / Kut-al-Amara", coords: [32.78, 30.98], desc: "El Arish e Kut ancora TUR!" }],
    activeSteps: [110],
  },
  {
    id: "east_africa_intact_front_ago1916",
    name: "Fronte Africa Orientale Tedesca — Tabora & Dar es Salaam (31 Ago 1916)",
    nation: "Belgio / Impero Britannico vs. Africa Orientale Tedesca (GER)",
    builder: "Kigali (BEL)–Tabora (GER)–Morogoro–Dar es Salaam (GER)",
    description: "Al 31 agosto 1916 l'INTERA Africa Orientale Tedesca è ancora tedesca: Dar es Salaam cadrà solo il 3–4 settembre e Tabora il 19 settembre 1916!",
    type: "field",
    color: "#dc2626",
    coordinates: [[30.06, -1.94], [32.80, -5.02], [35.75, -6.18], [37.66, -6.82], [39.28, -6.79]],
    keyForts: [{ name: "Dar es Salaam / Tabora (Ancora GER!)", coords: [39.28, -6.79], desc: "Cadono solo a set 1916." }],
    activeSteps: [110],
  },
  // ── SCENARIO 31 DICEMBRE 1916 (STEP_DIC_1916 = 109 · 8 LINEE DI FRONTE) ──
  {
    id: "western_front_pre_alberich_dic1916",
    name: "Fronte Occidentale — Somme / Verdun Pre-Alberich (31 Dic 1916)",
    nation: "Alleati (FRA / UK / BEL) vs. Impero Tedesco (GER_1871)",
    builder: "Nieuwpoort–Ypres–Arras Ovest–Bapaume–Péronne–Noyon–Soissons Nord–Reims–Verdun–Saint-Mihiel–Vosgi",
    description: "Dopo la chiusura di Somme (18 nov) e Verdun (18 dic 1916), SENZA ancora il ripiegamento tedesco sulla Linea Hindenburg (mar 1917): Bapaume, Péronne, Ham, Roye e Noyon restano tedesche!",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.72, 51.14], [2.87, 51.02], [2.88, 50.69], [2.72, 50.32], [2.65, 50.00],
      [2.78, 49.70], [2.82, 49.55], [3.32, 49.42], [3.95, 49.36], [4.35, 49.24],
      [4.92, 49.20], [5.38, 49.18], [5.56, 48.89], [5.95, 48.92], [6.40, 48.72],
      [6.95, 48.42], [7.08, 47.92], [7.18, 47.50],
    ],
    keyForts: [{ name: "Bapaume / Péronne / Noyon (GER)", coords: [2.82, 49.55], desc: "Pre-Operazione Alberich (mar 1917)." }],
    activeSteps: [109],
  },
  {
    id: "italian_front_isonzo_dic1916",
    name: "Fronte Italiano — Isonzo & Gorizia (31 Dic 1916)",
    nation: "Regno d'Italia (ITA · Boselli / Cadorna) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Val di Ledro–Asiago–Cadore–Carnia–Gorizia–Carso–Duino",
    description: "Linea dell'Isonzo consolidata dopo la conquista di Gorizia (agosto 1916); l'Italia è in guerra anche contro la Germania dal 28 agosto 1916.",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [10.45, 46.53], [10.56, 46.16], [10.72, 45.88], [11.02, 45.78], [11.45, 45.88],
      [11.68, 46.02], [11.98, 46.28], [12.18, 46.55], [12.60, 46.62], [13.25, 46.53],
      [13.56, 46.34], [13.61, 46.15], [13.64, 45.94], [13.58, 45.82], [13.62, 45.76],
    ],
    keyForts: [{ name: "Gorizia (ITA · Ago 1916)", coords: [13.64, 45.94], desc: "Isonzo consolidato." }],
    activeSteps: [109],
  },
  {
    id: "eastern_front_brusilov_dic1916",
    name: "Fronte Orientale — Dvina, Pinsk & Galizia Brusilov (31 Dic 1916)",
    nation: "Impero Tedesco / AHE vs. Impero Russo (RUS_EMP · Zar Nicola II)",
    builder: "Riga Ovest–Daugavpils Ovest–Baranoviči–Pinsk–Stokhid–Brody–Tarnopol Ovest–Bucovina",
    description: "Dopo l'Offensiva Brusilov del 1916, l'Impero Russo ancora zarista mantiene Riga, Estonia, Minsk, Bessarabia, Galizia orientale e Bucovina.",
    type: "field",
    color: "#1f6f4a",
    coordinates: [
      [23.58, 56.98], [24.20, 56.78], [25.15, 56.45], [26.25, 55.88], [26.38, 54.82],
      [26.15, 53.78], [26.02, 53.05], [25.95, 52.18], [25.45, 51.35], [25.18, 50.65],
      [25.12, 50.02], [25.05, 49.45], [24.95, 48.85], [24.75, 48.20], [25.15, 47.42],
    ],
    keyForts: [{ name: "Riga / Tarnopol (RUS_EMP)", coords: [25.59, 49.55], desc: "Linea Brusilov 1916." }],
    activeSteps: [109],
  },
  {
    id: "romanian_braila_front_dic1916",
    name: "Fronte Romeno — Siret, Brăila & Focșani (31 Dic 1916)",
    nation: "Regno di Romania (ROM) / Impero Russo vs. Imperi Centrali",
    builder: "Carpati Orientali–Râmnicu Sărat–Brăila–Delta del Danubio",
    description: "Dopo la caduta di Bucarest (6 dic), Tulcea/Dobrugia (22 dic) e Râmnicu Sărat (27 dic), i romeni e i russi difendono ancora Brăila (RO221, cadrà solo il 5 gen 1917!).",
    type: "field",
    color: "#eab308",
    coordinates: [[25.15, 47.42], [26.32, 46.52], [27.05, 45.42], [27.95, 45.27], [28.75, 45.28], [29.65, 45.32]],
    keyForts: [{ name: "Brăila (Ancora ROM!)", coords: [27.95, 45.27], desc: "Cadrà solo il 5 gen 1917." }],
    activeSteps: [109],
  },
  {
    id: "salonika_front_dic1916",
    name: "Fronte di Salonicco — Korçë, Monastir & Struma (31 Dic 1916)",
    nation: "Difesa Nazionale (GRE_ND) / Alleati / SER vs. Bulgaria / AHE",
    builder: "Valona–Korçë (10 Dic)–Bitola/Monastir (19 Nov)–Doiran–Strimone",
    description: "Fronte macedone consolidato dopo la liberazione di Monastir (19 nov) e la nascita della Repubblica Autonoma Albanese di Korçë (10 dic). Scisma greco aperto.",
    type: "field",
    color: "#0ea5e9",
    coordinates: [[19.45, 40.75], [20.78, 40.62], [21.33, 41.03], [22.12, 41.06], [22.73, 41.22], [23.85, 40.82]],
    keyForts: [{ name: "Monastir / Korçë", coords: [21.33, 41.03], desc: "Scisma Nazionale greco aperto." }],
    activeSteps: [109],
  },
  {
    id: "caucasus_front_dic1916",
    name: "Fronte del Caucaso — Trebisonda, Erzincan & Van (31 Dic 1916)",
    nation: "Impero Russo (RUS_EMP) vs. Impero Ottomano (TUR)",
    builder: "Trebisonda Ovest–Erzincan–Muş–Lago di Van",
    description: "Massima avanzata invernale russa in Anatolia orientale: Trebisonda, Erzurum, Erzincan, Van, Batum e Kars restano saldamente presidiate.",
    type: "field",
    color: "#22c55e",
    coordinates: [[39.15, 40.98], [39.48, 39.75], [41.48, 38.73], [43.38, 38.50], [44.25, 37.85]],
    keyForts: [{ name: "Erzincan / Trebisonda", coords: [39.48, 39.75], desc: "Anatolia Or. occupata RUS_EMP." }],
    activeSteps: [109],
  },
  {
    id: "mesopotamia_persia_front_dic1916",
    name: "Fronte Mesopotamia & Persia Occ. — Kut, Kermanshah & Hamadan (31 Dic 1916)",
    nation: "Impero Britannico (UK) / Russia vs. Impero Ottomano (TUR)",
    builder: "Sud di Kut-al-Amara (Tigri)–Confine Ottomano–Kermanshah–Hamadan",
    description: "I britannici presidiano SOLO Bassora, Amarah, Nasiriyah e Samawah; Kut-al-Amara e Baghdad sono ottomane, e il XIII Corpo turco occupa Kermanshah e Hamadan in Persia occidentale.",
    type: "field",
    color: "#dc2626",
    coordinates: [[45.45, 32.15], [46.15, 32.35], [46.85, 33.45], [47.35, 34.45], [48.75, 34.95]],
    keyForts: [{ name: "Kut-al-Amara (TUR)", coords: [45.83, 32.51], desc: "Cade solo il 24–25 feb 1917!" }],
    activeSteps: [109],
  },
  {
    id: "sinai_el_arish_front_dic1916",
    name: "Fronte del Sinai — El Arish & Magdhaba (31 Dic 1916)",
    nation: "Impero Britannico (UK / EGY) vs. Impero Ottomano (TUR)",
    builder: "El Arish (21 Dic)–Magdhaba (23 Dic)–Confine Sinai",
    description: "Dopo la presa di El Arish (21 dic) e Magdhaba (23 dic 1916), l'avanzata britannica è ferma al confine del Sinai: Rafah (9 gen 1917), Gaza, Gerusalemme e Aqaba restano ottomane!",
    type: "field",
    color: "#f97316",
    coordinates: [[33.85, 31.18], [34.18, 31.22], [34.35, 30.85]],
    keyForts: [{ name: "El Arish (21 Dic 1916)", coords: [33.80, 31.13], desc: "Rafah e Gaza ancora TUR." }],
    activeSteps: [109],
  },
  // ── SCENARIO 30 APRILE 1917 (STEP_APR_1917 = 108 · 8 LINEE DI FRONTE) ──
  {
    id: "western_front_hindenburg_apr1917",
    name: "Fronte Occidentale — Linea Hindenburg / Arras / Nivelle (30 Apr 1917)",
    nation: "Alleati (FRA / UK / CAN / BEL) vs. Impero Tedesco (GER_1871)",
    builder: "Nieuwpoort–Ypres–Arras/Vimy–Bullecourt–St-Quentin Ovest–Chemin des Dames–Reims–Verdun–Saint-Mihiel–Vosgi–Pfetterhouse",
    description: "Dopo l'Operazione Alberich (16 mar–5 apr 1917) l'esercito tedesco ripiega sulla Linea Hindenburg (Siegfriedstellung): Bapaume, Péronne, Noyon, Ham, Roye e Chauny tornano alleate; Vimy (9–12 apr) e l'Offensiva Nivelle (16 apr) sullo Chemin des Dames sono in corso.",
    type: "field",
    color: "#3b82f6",
    coordinates: [
      [2.72, 51.14], [2.87, 51.02], [2.89, 50.85], [2.88, 50.69], [2.78, 50.45],
      [2.78, 50.35], [2.88, 50.28], [2.98, 50.18], [3.16, 49.94], [3.22, 49.79],
      [3.35, 49.60], [3.62, 49.44], [3.95, 49.36], [4.35, 49.24], [4.92, 49.20],
      [5.38, 49.18], [5.56, 48.89], [5.95, 48.92], [6.40, 48.72], [6.95, 48.42],
      [7.08, 47.92], [7.18, 47.50],
    ],
    keyForts: [{ name: "Vimy / Linea Hindenburg", coords: [2.78, 50.35], desc: "Alberich (mar–apr) · Vimy (9–12 apr) · Nivelle (16 apr)." }],
    activeSteps: [108],
  },
  {
    id: "italian_front_isonzo_apr1917",
    name: "Fronte Italiano — Linea dell'Isonzo & Gorizia (30 Apr 1917)",
    nation: "Regno d'Italia (ITA · Boselli / Cadorna) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Adamello–Val di Ledro–Pasubio–Asiago–Dolomiti/Cadore–Carnia–Gorizia–Carso–Duino",
    description: "Pre-10ª Battaglia dell'Isonzo (12 mag) e pre-Caporetto (24 ott 1917): Gorizia (conquistata ago 1916), Friuli (Udine/Pordenone), Belluno, Treviso e Venezia restano 100% italiani!",
    type: "field",
    color: "#16a34a",
    coordinates: [
      [10.45, 46.53], [10.56, 46.16], [10.72, 45.88], [11.02, 45.78], [11.45, 45.88],
      [11.68, 46.02], [11.98, 46.28], [12.18, 46.55], [12.60, 46.62], [13.25, 46.53],
      [13.56, 46.34], [13.61, 46.15], [13.64, 45.94], [13.58, 45.82], [13.62, 45.76],
    ],
    keyForts: [{ name: "Gorizia / Isonzo (ITA)", coords: [13.64, 45.94], desc: "Pre-10ª Isonzo (12 mag) e pre-Caporetto (24 ott 1917)." }],
    activeSteps: [108],
  },
  {
    id: "eastern_front_brusilov_apr1917",
    name: "Fronte Orientale — Riga, Stokhid & Galizia Brusilov (30 Apr 1917)",
    nation: "Impero Tedesco / AHE vs. Russia (Governo Provvisorio · RUS_PROV)",
    builder: "Riga Ovest (Aa)–Daugavpils Ovest–Baranoviči–Pinsk–Stokhid–Brody–Tarnopol Ovest–Stanislaviv–Bucovina",
    description: "Stasi post-invernale sul Fronte Orientale: Riga, le isole estoni, l'Estonia, Minsk, la Bessarabia, la Galizia orientale (Tarnopol) e la Bucovina restano ancora saldamente in mano russa!",
    type: "field",
    color: "#2e8b57",
    coordinates: [
      [23.58, 56.98], [24.20, 56.78], [25.15, 56.45], [26.25, 55.88], [26.38, 54.82],
      [26.15, 53.78], [26.02, 53.05], [25.95, 52.18], [25.45, 51.35], [25.18, 50.65],
      [25.12, 50.02], [25.05, 49.45], [24.95, 48.85], [24.75, 48.20], [25.15, 47.42],
    ],
    keyForts: [{ name: "Riga / Tarnopol (RUS_PROV)", coords: [25.59, 49.55], desc: "Ancora russe fino a lug–set 1917!" }],
    activeSteps: [108],
  },
  {
    id: "romanian_siret_front_apr1917",
    name: "Fronte Romeno — Linea del Siret (30 Apr 1917)",
    nation: "Regno di Romania (ROM) / Russia vs. Imperi Centrali",
    builder: "Carpati Orientali–Focșani–Galați–Delta del Danubio",
    description: "Dopo la caduta di Brăila (5 gen 1917), il fronte si è stabilizzato lungo il fiume Siret: la Romania conserva la Moldavia da Iași; Valacchia, Oltenia e Dobrugia sono occupate.",
    type: "field",
    color: "#eab308",
    coordinates: [[25.15, 47.42], [26.32, 46.52], [26.95, 45.80], [27.32, 45.55], [28.05, 45.43], [29.65, 45.32]],
    keyForts: [{ name: "Focșani / Galați (Siret)", coords: [27.32, 45.55], desc: "Brăila caduta il 5 gen 1917." }],
    activeSteps: [108],
  },
  {
    id: "salonika_front_schism_apr1917",
    name: "Fronte di Salonicco — Scisma Greco (30 Apr 1917)",
    nation: "Difesa Nazionale (GRE_ND) / Alleati / SER vs. Bulgaria / AHE",
    builder: "Valona–Korçë–Bitola–Doiran–Strimone",
    description: "Fronte macedone statico mentre persiste lo Scisma Nazionale greco tra Venizelos a Salonicco (Alleati, senza corona) e Re Costantino I ad Atene (neutrale sotto blocco).",
    type: "field",
    color: "#0ea5e9",
    coordinates: [[19.45, 40.75], [20.78, 40.62], [21.33, 41.03], [22.12, 41.06], [22.73, 41.22], [23.85, 40.82]],
    keyForts: [{ name: "Salonicco / Bitola", coords: [22.94, 40.64], desc: "Scisma Nazionale greco aperto." }],
    activeSteps: [108],
  },
  {
    id: "mesopotamia_samarra_front_apr1917",
    name: "Fronte Mesopotamico — Samarra & Baghdad (30 Apr 1917)",
    nation: "Impero Britannico (UK · Maude) vs. Impero Ottomano (TUR)",
    builder: "Fiume Eufrate (est di Ramadi)–Samarra–Diyala",
    description: "Dopo Kut (24–25 feb), Baghdad (11 mar) e Samarra (23 apr 1917), i britannici controllano la Mesopotamia centrale; Ramadi, Tikrit, Kirkuk e Mosul restano ottomane.",
    type: "field",
    color: "#dc2626",
    coordinates: [[42.95, 33.85], [43.55, 34.35], [44.20, 34.45], [45.10, 34.40]],
    keyForts: [{ name: "Samarra (23 Apr 1917)", coords: [43.87, 34.20], desc: "Tikrit e Ramadi ancora TUR." }],
    activeSteps: [108],
  },
  {
    id: "gaza_palestine_front_apr1917",
    name: "Fronte del Sinai / Gaza (30 Apr 1917)",
    nation: "Impero Britannico (UK) vs. Impero Ottomano (TUR)",
    builder: "Rafa–Sud di Gaza–Nord del Sinai (1ª e 2ª Gaza fallite)",
    description: "Dopo la presa di Rafa (9 gen 1917), le offensive britanniche si arenano davanti a Gaza (26 mar e 17–19 apr): Gaza, Beersheba, Giaffa, Gerusalemme e Aqaba restano tutte ottomane!",
    type: "field",
    color: "#f97316",
    coordinates: [[34.22, 31.32], [34.50, 31.42], [34.78, 31.22]],
    keyForts: [{ name: "Gaza (Ottomana)", coords: [34.47, 31.50], desc: "Gerusalemme cade solo il 9–11 dic!" }],
    activeSteps: [108],
  },
  {
    id: "east_africa_rufiji_lettow_apr1917",
    name: "Africa Orientale — Resistenza di Lettow-Vorbeck (30 Apr 1917)",
    nation: "Schutztruppe (GER) vs. Alleati (UK / BEL / POR)",
    builder: "Lago Nyasa–Songea–Mahenge–Fiume Rufiji–Costa Kilwa",
    description: "La colonna tedesca di Paul von Lettow-Vorbeck resiste ancora nel sud-est dell'Africa Orientale Tedesca (pre-Rovuma 25 nov 1917!).",
    type: "field",
    color: "#475569",
    coordinates: [[34.20, -10.48], [35.65, -10.35], [36.25, -9.55], [36.75, -8.35], [37.75, -7.85], [39.45, -7.85]],
    keyForts: [{ name: "Rufiji / Mahenge", coords: [36.71, -8.68], desc: "Lettow-Vorbeck entra in Mozambico il 25 nov 1917." }],
    activeSteps: [108],
  },
  // ── SCENARIO 31 DICEMBRE 1917 (STEP_DIC_1917 = 107 · 7 LINEE DI FRONTE) ──
  {
    id: "western_front_passchendaele_cambrai_dic1917",
    name: "Fronte Occidentale — Passchendaele, La Malmaison & Cambrai (31 Dic 1917)",
    nation: "Alleati (FRA / UK / BEL / USA AEF) vs. Impero Tedesco (GER_1871)",
    builder: "Nieuwpoort–Passchendaele–Messines–Arras Est–Cambrai Ovest–Saint-Quentin Ovest–Noyon Est–Chemin des Dames–Reims Nord–Verdun–Saint-Mihiel–Vosgi–Pfetterhouse",
    description: "Fronte stabile pre-Operazione Michael (21 mar 1918): Péronne, Bapaume, Albert, Noyon, Montdidier e Soissons restano alleate dopo la ritirata tedesca sulla Linea Hindenburg (mar 1917); Lille, Cambrai, Saint-Quentin, Laon, Saint-Mihiel e Alsazia-Lorena restano tedeschi.",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.753, 51.148], [2.865, 51.033], [2.988, 50.872], [2.935, 50.764],
      [2.881, 50.688], [2.845, 50.525], [2.945, 50.425], [2.985, 50.288],
      [3.040, 50.140], [3.165, 50.030], [3.195, 49.885], [3.225, 49.740],
      [3.275, 49.610], [3.340, 49.515], [3.480, 49.475], [3.780, 49.442],
      [3.902, 49.403], [4.015, 49.342], [4.100, 49.285], [4.320, 49.238],
      [4.580, 49.210], [4.745, 49.180], [4.888, 49.190], [5.035, 49.228],
      [5.140, 49.210], [5.439, 49.216], [5.475, 49.253], [5.630, 49.095],
      [5.595, 49.064], [5.545, 48.889], [5.792, 48.875], [5.845, 48.874],
      [6.055, 48.904], [6.225, 48.890], [6.535, 48.723], [6.695, 48.625],
      [6.842, 48.590], [6.893, 48.498], [7.020, 48.350], [7.160, 47.861],
      [7.155, 47.730], [7.115, 47.628], [7.155, 47.482],
    ],
    keyForts: [
      { name: "Passchendaele / Ypres", coords: [2.988, 50.872], desc: "Conquista alleata nov 1917." },
      { name: "Cambrai (20 Nov – Dic)", coords: [3.165, 50.030], desc: "Primo impiego massiccio dei carri armati." },
      { name: "Chemin des Dames / La Malmaison", coords: [3.480, 49.475], desc: "Rettifica francese ott 1917." },
      { name: "Saint-Mihiel", coords: [5.545, 48.889], desc: "Saliente tedesco dal 1914." },
    ],
    activeSteps: [107],
  },
  {
    id: "italian_front_piave_caporetto_dic1917",
    name: "Fronte Italiano — Linea del Piave Post-Caporetto (31 Dic 1917)",
    nation: "Regno d'Italia (ITA · Rinforzi FRA/UK) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Adamello–Ledro–Pasubio–Asiago–Grappa–Montello–Piave (OSM)–Cortellazzo",
    description: "Dopo la rotta di Caporetto (24 ott), la difesa italiana (Orlando / Diaz) regge sulla linea alpina e sul corso reale del Piave (OpenStreetMap): Asiago Nord, Sinistra Piave, Belluno, Pordenone, Friuli, Trento, Trieste, Istria e Fiume restano austro-ungarici.",
    type: "field",
    color: "#22c55e",
    coordinates: [
      [10.453, 46.529], [10.562, 46.462], [10.583, 46.31], [10.565, 46.165],
      [10.65, 46.02], [10.728, 45.908], [10.805, 45.862], [10.975, 45.775],
      [11.178, 45.788], [11.275, 45.825], [11.39, 45.848], [11.505, 45.862],
      [11.575, 45.866], [11.66, 45.89], [11.795, 45.886], [11.885, 45.902],
      [11.9427, 45.9102], [11.9629, 45.8811], [12.0907, 45.8364], [12.1635, 45.8558],
      [12.1891, 45.8493], [12.2078, 45.8294], [12.2427, 45.8215], [12.2797, 45.7925],
      [12.2945, 45.7929], [12.3308, 45.7674], [12.3468, 45.7687], [12.3815, 45.7541],
      [12.4306, 45.7094], [12.4568, 45.7106], [12.5028, 45.6888], [12.4949, 45.6739],
      [12.5288, 45.6588], [12.5139, 45.6519], [12.5369, 45.6458], [12.5273, 45.6352],
      [12.5586, 45.6291], [12.5745, 45.6153], [12.7299, 45.5526], [12.7278, 45.5289],
      [12.7678, 45.4889],
    ],
    keyForts: [{ name: "Monte Grappa / Piave", coords: [11.795, 45.886], desc: "Resistenza post-Caporetto (dic 1917)." }],
    activeSteps: [107],
  },
  {
    id: "eastern_front_brest_armistice_dic1917",
    name: "Linea d'Armistizio Orientale — Brest-Litovsk & Focșani (31 Dic 1917)",
    nation: "Impero Tedesco / AHE vs. Russia Sovietica, UNR & Romania",
    builder: "Isole Estoni–Riga Est–Daugavpils Ovest–Baranoviči–Pinsk–Kovel–Tarnopol–Bucovina–Focșani",
    description: "Armistizio di Brest-Litovsk (15 dic — NON trattato del 3 mar 1918!) e di Focșani (9 dic): Estonia continentale, Latgale, Minsk, Ucraina e Crimea NON sono ancora occupate dai tedeschi (Faustschlag: 18 feb 1918!).",
    type: "field",
    color: "#94a3b8",
    coordinates: [
      [23.30, 59.10], [23.35, 58.35], [24.55, 57.10], [26.25, 55.90],
      [26.25, 54.40], [26.35, 53.10], [26.40, 52.10], [25.25, 51.20],
      [25.60, 50.10], [26.15, 49.00], [26.35, 48.20], [26.95, 46.80],
      [27.20, 45.70], [28.05, 45.30],
    ],
    keyForts: [
      { name: "Riga / Isole Estoni (GER)", coords: [24.55, 57.10], desc: "Estonia continentale ancora SOV!" },
      { name: "Baranoviči / Pinsk (NO Minsk!)", coords: [26.35, 53.10], desc: "Minsk e Ucraina ancora non occupate!" },
    ],
    activeSteps: [107],
  },
  {
    id: "caucasus_erzincan_armistice_dic1917",
    name: "Fronte Caucasico — Armistizio di Erzincan (31 Dic 1917)",
    nation: "Commissariato Transcaucasico (TCDF) vs. Impero Ottomano (TUR)",
    builder: "Ovest di Trebisonda–Gümüşhane–Erzincan–Muş–Bitlis–Sud di Van",
    description: "Con l'Armistizio di Erzincan (18 dic 1917), Trebisonda, Erzurum, Erzincan, Van, Batum, Kars e Ardahan restano ancora presidiate dall'ex fronte russo / Commissariato Transcaucasico (controffensiva ottomana solo feb–mar 1918!).",
    type: "field",
    color: "#f59e0b",
    coordinates: [[39.00, 41.05], [38.95, 40.35], [39.25, 39.72], [40.85, 39.05], [41.75, 38.55], [42.65, 38.10], [44.20, 38.05]],
    keyForts: [{ name: "Erzincan / Trebisonda (TCDF)", coords: [39.25, 39.72], desc: "Controffensiva TUR solo feb–mar 1918!" }],
    activeSteps: [107],
  },
  {
    id: "palestine_jerusalem_line_dic1917",
    name: "Fronte di Palestina — Giaffa–Gerusalemme (31 Dic 1917)",
    nation: "Impero Britannico (UK · Allenby) vs. Impero Ottomano (TUR)",
    builder: "Nord di Giaffa–Nord di Gerusalemme (NO Gerico fino a feb 1918!)",
    description: "Dopo Beersheba (31 ott), Gaza (7 nov), Giaffa (16 nov) e l'ingresso a Gerusalemme (9–11 dic), il fronte britannico si attesta subito a nord di Giaffa e Gerusalemme; Gerico, Haifa, Amman, Damasco e Aleppo restano ottomane.",
    type: "field",
    color: "#38bdf8",
    coordinates: [[34.76, 32.12], [35.02, 32.04], [35.22, 31.93], [35.38, 31.83]],
    keyForts: [{ name: "Gerusalemme (9–11 Dic)", coords: [35.22, 31.93], desc: "Gerico presa solo a feb 1918!" }],
    activeSteps: [107],
  },
  {
    id: "salonika_macedonian_front_dic1917",
    name: "Fronte di Salonicco Statico (31 Dic 1917)",
    nation: "Alleati / Grecia Riunificata / Serbia (Bitola) vs. Bulgaria / AHE",
    builder: "Valona–Korçë–Bitola–Doiran–Struma",
    description: "Linea statica macedone pre-offensiva del Vardar (15 set 1918); la Grecia riunificata (Venizelos) è entrata in guerra nel giugno 1917.",
    type: "field",
    color: "#eab308",
    coordinates: [[19.48, 40.47], [20.78, 40.62], [21.33, 41.03], [22.70, 41.20], [23.85, 40.78]],
    keyForts: [{ name: "Bitola / Doiran", coords: [21.33, 41.03], desc: "Pre-Vardar (15 set 1918)!" }],
    activeSteps: [107],
  },
  {
    id: "east_africa_rovuma_mozambique_dic1917",
    name: "Africa Orientale — Ritiro oltre il Rovuma (31 Dic 1917)",
    nation: "Schutztruppe (Lettow-Vorbeck) vs. Alleati (UK / BEL / POR)",
    builder: "Fiume Rovuma → penetrazione nel Mozambico settentrionale",
    description: "Il 25 novembre 1917 Paul von Lettow-Vorbeck attraversa il Rovuma ed entra nel Mozambico portoghese: l'intera ex Africa Orientale Tedesca passa sotto occupazione alleata.",
    type: "field",
    color: "#ef4444",
    coordinates: [[35.50, -11.45], [37.50, -11.30], [39.20, -10.95], [40.45, -10.50]],
    keyForts: [{ name: "Rovuma (25 Nov 1917)", coords: [39.20, -10.95], desc: "Lettow-Vorbeck in Mozambico." }],
    activeSteps: [107],
  },
  // ── SCENARIO 31 MARZO 1918 (STEP_MAR_1918 = 106 · 7 LINEE DI FRONTE) ──
  {
    id: "western_front_operation_michael_mar1918",
    name: "Fronte Occidentale — Saliente Operazione Michael (31 Mar 1918)",
    nation: "Impero Tedesco (GER_1871) vs. Alleati (FRA / UK / BEL)",
    builder: "Nieuwpoort–Diksmuide–Ypres–Armentières–La Bassée–Lens–Arras–Albert–Villers-Bretonneux–Montdidier–Noyon–Chemin des Dames–Reims Nord–Verdun–Saint-Mihiel–Pont-à-Mousson–Vosgi–Pfetterhouse (Confine Svizzero)",
    description: "Linea continua georeferenziata dal Mare del Nord (Nieuwpoort) al confine svizzero (Pfetterhouse): Dunkerque, Hazebrouck, Soissons, Château-Thierry, Reims, Verdun, Nancy e Thann restano alleati; saliente Michael (Péronne, Albert, Noyon, Montdidier), Saint-Mihiel e Briey–Longwy sono tedeschi (NO Georgette 9 apr né Blücher 27 mag!).",
    type: "field",
    color: "#38bdf8",
    coordinates: [
      [2.753, 51.148], [2.865, 51.033], [2.912, 50.912], [2.988, 50.872],
      [2.898, 50.764], [2.881, 50.688], [2.750, 50.530], [2.775, 50.528],
      [2.805, 50.457], [2.805, 50.425], [2.878, 50.320], [2.865, 50.288],
      [2.790, 50.206], [2.734, 50.175], [2.710, 50.140], [2.636, 50.125],
      [2.630, 50.015], [2.570, 49.900], [2.520, 49.867], [2.482, 49.774],
      [2.470, 49.688], [2.565, 49.645], [2.852, 49.588], [3.005, 49.575],
      [3.050, 49.566], [3.220, 49.585], [3.320, 49.515], [3.440, 49.475],
      [3.780, 49.442], [3.902, 49.403], [4.015, 49.342], [4.100, 49.285],
      [4.320, 49.238], [4.580, 49.210], [4.745, 49.180], [4.888, 49.190],
      [5.035, 49.228], [5.140, 49.210], [5.439, 49.216], [5.475, 49.253],
      [5.630, 49.095], [5.595, 49.064], [5.545, 48.889], [5.792, 48.875],
      [5.845, 48.874], [6.055, 48.904], [6.225, 48.890], [6.535, 48.723],
      [6.695, 48.625], [6.842, 48.590], [6.893, 48.498], [7.020, 48.350],
      [7.160, 47.861], [7.155, 47.730], [7.115, 47.628], [7.155, 47.482],
    ],
    keyForts: [
      { name: "Ypres / Nieuwpoort", coords: [2.88, 50.85], desc: "Dunkerque e Hazebrouck sempre alleati." },
      { name: "Montdidier / Villers-Bretonneux", coords: [2.52, 49.87], desc: "Punta massima di Operazione Michael (31 mar)." },
      { name: "Saint-Mihiel", coords: [5.545, 48.889], desc: "Saliente tedesco tenuto dal set 1914 al set 1918." },
      { name: "Pfetterhouse (Confine Svizzero)", coords: [7.155, 47.482], desc: "Estremità meridionale del Fronte Occidentale." },
    ],
    activeSteps: [106],
  },
  {
    id: "italian_front_piave_caporetto_mar1918",
    name: "Fronte Italiano — Linea del Piave Post-Caporetto (31 Mar 1918)",
    nation: "Regno d'Italia (ITA) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Adamello–Ledro–Pasubio–Asiago–Grappa–Montello–Piave (OSM)–Cortellazzo",
    description: "Fronte fermo sulla linea alpina e sul corso reale del Piave (OpenStreetMap) prima della Battaglia del Solstizio (15 giu 1918): Altopiano di Asiago Nord, Sinistra Piave, Belluno, Pordenone, Friuli, Trento, Trieste, Istria e Fiume restano austro-ungarici.",
    type: "field",
    color: "#22c55e",
    coordinates: [
      [10.453, 46.529], [10.562, 46.462], [10.583, 46.31], [10.565, 46.165],
      [10.65, 46.02], [10.728, 45.908], [10.805, 45.862], [10.975, 45.775],
      [11.178, 45.788], [11.275, 45.825], [11.39, 45.848], [11.505, 45.862],
      [11.575, 45.866], [11.66, 45.89], [11.795, 45.886], [11.885, 45.902],
      [11.9427, 45.9102], [11.9629, 45.8811], [12.0907, 45.8364], [12.1635, 45.8558],
      [12.1891, 45.8493], [12.2078, 45.8294], [12.2427, 45.8215], [12.2797, 45.7925],
      [12.2945, 45.7929], [12.3308, 45.7674], [12.3468, 45.7687], [12.3815, 45.7541],
      [12.4306, 45.7094], [12.4568, 45.7106], [12.5028, 45.6888], [12.4949, 45.6739],
      [12.5288, 45.6588], [12.5139, 45.6519], [12.5369, 45.6458], [12.5273, 45.6352],
      [12.5586, 45.6291], [12.5745, 45.6153], [12.7299, 45.5526], [12.7278, 45.5289],
      [12.7678, 45.4889],
    ],
    keyForts: [{ name: "Monte Grappa / Piave", coords: [11.795, 45.886], desc: "NO Solstizio fino al 15 giugno 1918!" }],
    activeSteps: [106],
  },
  {
    id: "salonika_macedonian_front_mar1918",
    name: "Fronte di Salonicco Statico (31 Mar 1918)",
    nation: "Alleati / Serbia (Bitola) vs. Bulgaria / AHE",
    builder: "Valona–Korçë–Bitola–Doiran–Struma",
    description: "Linea statica pre-offensiva del Vardar (15 settembre 1918).",
    type: "field",
    color: "#eab308",
    coordinates: [[19.48, 40.47], [20.78, 40.62], [21.33, 41.03], [22.70, 41.20], [23.85, 40.78]],
    keyForts: [{ name: "Bitola / Doiran", coords: [21.33, 41.03], desc: "Pre-Vardar (15 set 1918)!" }],
    activeSteps: [106],
  },
  {
    id: "finnish_civil_war_front_mar1918",
    name: "Fronte della Guerra Civile Finlandese (31 Mar 1918)",
    nation: "Bianchi (Vaasa · FIN_1917) vs. Rossi (Helsinki · FIN_RED)",
    builder: "Pori–Tampere (assediata)–Heinola–Vuoksi / Vyborg",
    description: "Tampere assediata dai Bianchi (cadrà il 6 apr); Helsinki, Turku e Vyborg ancora rosse; Tedeschi alle Åland (NO sbarco a Hanko fino al 3 apr!).",
    type: "field",
    color: "#ef4444",
    coordinates: [[21.79, 61.48], [23.76, 61.50], [25.00, 61.30], [26.03, 61.20], [28.75, 60.95], [30.10, 60.60]],
    keyForts: [{ name: "Tampere (Assediata)", coords: [23.76, 61.50], desc: "Caduta ai Bianchi solo il 6 aprile 1918!" }],
    activeSteps: [106],
  },
  {
    id: "eastern_ukraine_front_mar1918",
    name: "Fronte Austro-Tedesco / UNR vs. Soviet in Ucraina Orientale (31 Mar 1918)",
    nation: "Impero Tedesco / AHE / UNR vs. RSFS Russa (Charkov / Donbas / Crimea)",
    builder: "Gomel'–Sumy–Poltava–Kryvyi Rih–Kherson",
    description: "Dopo il rientro a Kiev (1–2 mar) e Odessa (12–13 mar), Charkov, il Donbas, la Crimea (RSS Tauride) e Rostov restano ancora sovietici!",
    type: "field",
    color: "#f97316",
    coordinates: [[30.98, 52.43], [33.50, 51.00], [34.55, 49.59], [33.39, 47.91], [32.62, 46.64]],
    keyForts: [{ name: "Poltava / Kherson", coords: [34.55, 49.59], desc: "Charkov, Donbas e Crimea ancora SOV!" }],
    activeSteps: [106],
  },
  {
    id: "ottoman_transcaucasian_front_mar1918",
    name: "Fronte Caucasico Ottomano–Transcaucasico (31 Mar 1918)",
    nation: "Impero Ottomano (TUR) vs. Sejm Transcaucasico (TCDF)",
    builder: "Ovest di Batum–Artvin–Erzurum (TUR)–Est di Van",
    description: "Trebisonda (24 feb) ed Erzurum (12 mar) riprese dagli ottomani; Batum, Kars e Ardahan restano ancora presidiate dai transcaucasici (cadranno ad aprile!).",
    type: "field",
    color: "#f59e0b",
    coordinates: [[41.10, 41.35], [41.50, 40.90], [41.90, 40.25], [42.60, 39.60], [43.80, 38.70]],
    keyForts: [{ name: "Erzurum / Batum–Kars", coords: [41.90, 40.25], desc: "Batum e Kars ancora TCDF al 31 mar!" }],
    activeSteps: [106],
  },
  {
    id: "palestine_transjordan_raid_mar1918",
    name: "Linea di Palestina & Prima Incursione in Transgiordania (31 Mar 1918)",
    nation: "Impero Britannico (UK) vs. Impero Ottomano (TUR)",
    builder: "Giaffa–Nord di Gerusalemme–Gerico–Puntata su Amman",
    description: "Prima Incursione Britannica in Transgiordania attorno ad Amman (21 mar – 2 apr); Siria, Libano e Galilea restano ottomane.",
    type: "field",
    color: "#38bdf8",
    coordinates: [[34.76, 32.10], [35.22, 31.92], [35.50, 31.86], [35.93, 31.95]],
    keyForts: [{ name: "Gerico / Amman", coords: [35.93, 31.95], desc: "Incursione britannica in corso (21 mar – 2 apr)." }],
    activeSteps: [106],
  },
  // ── SCENARIO 31 LUGLIO 1918 (STEP_LUG_1918 = 105) ──
  {
    id: "western_front_marne_aisne_jul1918",
    name: "Fronte Occidentale — Post-Kaiserschlacht & Marna (31 Lug 1918)",
    nation: "Alleati (FRA / UK / BEL / USA) vs. Impero Tedesco (GER_1871)",
    builder: "Yser–Amiens–Château-Thierry–Verdun–Vosgi (Soissons, Lille, Ostenda e Bruges ancora GER!)",
    description: "Dopo le Offensive di Primavera e la Seconda Battaglia della Marna, Château-Thierry è liberata (21 lug), ma Soissons cade solo il 2 ago e Amiens solo l'8 ago.",
    type: "field",
    color: "#38bdf8",
    coordinates: [[2.68, 51.13], [2.42, 49.88], [2.85, 49.45], [3.40, 49.04], [4.65, 49.30], [5.48, 49.28], [6.05, 48.95], [6.95, 48.50]],
    keyForts: [{ name: "Château-Thierry / Soissons", coords: [3.40, 49.04], desc: "NO Amiens fino all'8 ago!" }],
    activeSteps: [105],
  },
  {
    id: "italian_front_piave_solstice_jul1918",
    name: "Fronte Italiano — Linea del Piave Post-Solstizio (31 Lug 1918)",
    nation: "Regno d'Italia (ITA) vs. Impero Austro-Ungarico (AHE)",
    builder: "Stelvio–Adamello–Ledro–Pasubio–Asiago–Grappa–Montello–Piave (OSM)–Cortellazzo",
    description: "Respinta la Battaglia del Solstizio (15–23 giu): Altopiano di Asiago Nord, Sinistra Piave, Pordenone, Belluno, Udine, Trento, Trieste, Istria e Fiume restano austro-ungariche (NO Vittorio Veneto!).",
    type: "field",
    color: "#f59e0b",
    coordinates: [
      [10.453, 46.529], [10.562, 46.462], [10.583, 46.31], [10.565, 46.165],
      [10.65, 46.02], [10.728, 45.908], [10.805, 45.862], [10.975, 45.775],
      [11.178, 45.788], [11.275, 45.825], [11.39, 45.848], [11.505, 45.862],
      [11.575, 45.866], [11.66, 45.89], [11.795, 45.886], [11.885, 45.902],
      [11.9427, 45.9102], [11.9629, 45.8811], [12.0907, 45.8364], [12.1635, 45.8558],
      [12.1891, 45.8493], [12.2078, 45.8294], [12.2427, 45.8215], [12.2797, 45.7925],
      [12.2945, 45.7929], [12.3308, 45.7674], [12.3468, 45.7687], [12.3815, 45.7541],
      [12.4306, 45.7094], [12.4568, 45.7106], [12.5028, 45.6888], [12.4949, 45.6739],
      [12.5288, 45.6588], [12.5139, 45.6519], [12.5369, 45.6458], [12.5273, 45.6352],
      [12.5586, 45.6291], [12.5745, 45.6153], [12.7299, 45.5526], [12.7278, 45.5289],
      [12.7678, 45.4889],
    ],
    keyForts: [{ name: "Montello / Piave", coords: [12.1635, 45.8558], desc: "Sinistra Piave, Pordenone e Udine ancora AHE!" }],
    activeSteps: [105],
  },
  {
    id: "salonika_macedonian_front_jul1918",
    name: "Fronte di Salonicco Statico (31 Lug 1918)",
    nation: "Alleati (FRA / SER / GRE / ITA / UK) vs. Imperi Centrali (AHE / BUL)",
    builder: "Valona–Korçë–Bitola (Monastir)–Doiran–Strimone",
    description: "Fronte statico dal 1916–1917: Serbia, Kosovo e Macedonia del Vardar restano occupati da AHE e BUL (offensiva del Vardar solo il 15 set!).",
    type: "field",
    color: "#60a5fa",
    coordinates: [[19.48, 40.47], [20.78, 40.62], [21.33, 41.03], [22.70, 41.20], [23.85, 40.78]],
    keyForts: [{ name: "Bitola / Doiran", coords: [21.33, 41.03], desc: "Pre-Vardar (15 set 1918)!" }],
    activeSteps: [105],
  },
  {
    id: "ober_ost_brest_litovsk_line_jul1918",
    name: "Linea di Occupazione Ober Ost & Etmanato (Brest-Litovsk Vigente)",
    nation: "Impero Tedesco (GER_1871) & Etmanato Ucraino vs. RSFS Russa (SOV)",
    builder: "Narva–Orša–Donbas–Rostov (8 Mag 1918)",
    description: "Massima estensione orientale tedesca: Baltici, Bielorussia, Polonia del Congresso, Ucraina dell'Etmanato, Crimea e Rostov sul Don.",
    type: "field",
    color: "#94a3b8",
    coordinates: [[28.18, 59.38], [28.00, 56.50], [30.30, 53.90], [33.50, 51.00], [39.70, 47.24]],
    keyForts: [{ name: "Orša / Rostov", coords: [30.30, 53.90], desc: "Rostov occupata GER 8 mag!" }],
    activeSteps: [105],
  },
  {
    id: "russian_civil_war_volga_urals_jul1918",
    name: "Fronte Orientale Russo — Komuch & Legione Cecoslovacca",
    nation: "RSFS Russa (SOV) vs. Komuch / Gov. Provv. Siberiano (RUS_WHITE)",
    builder: "Ekaterinburg–Ufa–Simbirsk–Samara–Orenburg (Kazan' & Perm' ancora SOV!)",
    description: "Scoppio della Guerra Civile Russa lungo il Volga e gli Urali: Ekaterinburg presa il 25 lug, Simbirsk il 22 lug; Kazan' cade solo il 6–7 ago.",
    type: "field",
    color: "#ef4444",
    coordinates: [[60.60, 56.84], [55.97, 54.73], [48.40, 54.32], [50.15, 53.20], [55.10, 51.77]],
    keyForts: [{ name: "Samara / Ekaterinburg", coords: [50.15, 53.20], desc: "Kazan' ancora SOV!" }],
    activeSteps: [105],
  },
  {
    id: "middle_east_palestine_mesopotamia_jul1918",
    name: "Linea Medio Oriente Pre-Megiddo (31 Lug 1918)",
    nation: "Impero Britannico (UK) vs. Impero Ottomano (TUR)",
    builder: "Giaffa–nord di Gerusalemme–Gerico & Samarra–Tigri (Damasco/Aleppo/Mosul TUR!)",
    description: "Al 31 luglio 1918 l'avanzata britannica è ferma a nord di Gerusalemme e a Samarra; Siria, Libano, Transgiordania, Kirkuk e Mosul restano ottomani.",
    type: "field",
    color: "#10b981",
    coordinates: [[34.76, 32.10], [35.22, 31.92], [35.50, 31.86], [43.88, 34.20], [44.60, 34.55]],
    keyForts: [{ name: "Gerusalemme / Samarra", coords: [35.22, 31.92], desc: "Pre-Megiddo (set 1918)!" }],
    activeSteps: [105],
  },
];

export const HISTORICAL_NAVAL_BASES: NavalBase[] = [
  // Polonia
  {
    id: 'pinsk_flotilla',
    name: 'Base Fluviale di Pińsk (Flotylla Pińska)',
    historicalName: 'Flotylla Rzeczna Marynarki Wojennej (Pińsk)',
    nation: 'Polonia',
    coords: [26.10, 52.12],
    type: 'major_base',
    theater: 'Baltic',
    description: 'Quartier generale e cantiere navale della Flottiglia Fluviale della Marina Polacca nelle paludi del Polesie. Forte di monitori corazzati fluviali (ORP Kraków, Warszawa, Wilno, Toruń, Pińsk, Horodyszcze), cannoniere e navi officina armate per il controllo strategico del bacino del Prypeć, della Pina e del Canale Reale.',
  },
  // Gran Bretagna & Alleati
  {
    id: 'scapa_flow',
    name: 'Scapa Flow',
    historicalName: 'HMNB Scapa Flow (Isole Orcadi)',
    nation: 'Regno Unito',
    coords: [-3.05, 58.91],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Quartier generale e rada fortificata principale della Home Fleet britannica.',
  },
  {
    id: 'devonport',
    name: 'Devonport (Plymouth)',
    historicalName: 'HMNB Devonport (Western Approaches)',
    nation: 'Regno Unito',
    coords: [-4.18, 50.38],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Il più esteso arsenale navale dell\'Europa occidentale; base di comando per le forze di superficie e di scorta nel contrasto agli U-Boot atlantici.',
  },
  {
    id: 'portsmouth',
    name: 'Portsmouth',
    historicalName: 'HMNB Portsmouth',
    nation: 'Regno Unito',
    coords: [-1.11, 50.80],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Principale arsenale navale e base della Manica della Royal Navy.',
  },
  {
    id: 'rosyth',
    name: 'Rosyth (Firth of Forth)',
    historicalName: 'HMNB Rosyth (Scottish Command)',
    nation: 'Regno Unito',
    coords: [-3.43, 56.02],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Base primaria della Royal Navy nel Mare del Nord con bacini di carenaggio per corazzate e portaerei; bersaglio del primo raid aereo tedesco del 1939.',
  },
  {
    id: 'gibraltar',
    name: 'Gibilterra',
    historicalName: 'Fortezza Navale di Gibilterra (The Rock)',
    nation: 'Regno Unito',
    coords: [-5.353, 36.133],
    type: 'fortress_chokepoint',
    theater: 'Mediterranean',
    description: 'Chokepoint strategico fondamentale: controlla l\'accesso tra Oceano Atlantico e Mediterraneo e sede della Force H.',
  },
  {
    id: 'malta',
    name: 'Malta',
    historicalName: 'Fortezza Navale di Malta (Valletta Grand Harbour)',
    nation: 'Regno Unito',
    coords: [14.52, 35.89],
    type: 'fortress_chokepoint',
    theater: 'Mediterranean',
    description: 'Perno aeronavale insulare britannico al centro del Canale di Sicilia e delle rotte per la Libia.',
  },
  {
    id: 'alexandria',
    name: 'Alessandria d\'Egitto',
    historicalName: 'Base Navale di Alessandria',
    nation: 'Regno Unito',
    coords: [29.89, 31.19],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Base della Mediterranean Fleet e guardiana dell\'accesso al Canale di Suez.',
  },
  {
    id: 'freetown',
    name: 'Freetown (Sierra Leone)',
    historicalName: 'Freetown Convoy Staging Base',
    nation: 'Regno Unito',
    coords: [-13.23, 8.48],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Rada naturale strategica nell\'Africa occidentale, snodo nevralgico obbligato per il raggruppamento dei convogli Alleati (rotta del Capo di Buona Speranza).',
  },
  {
    id: 'simons_town',
    name: 'Simon\'s Town (Sudafrica)',
    historicalName: 'HMNB Simon\'s Town (Cape of Good Hope)',
    nation: 'Regno Unito / Sudafrica',
    coords: [18.43, -34.19],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Base navale oceanica e quartier generale dell\'Africa Station della Royal Navy e dell\'Unione Sudafricana a guardia del Capo di Buona Speranza (Cape Route); cardine imperiale irrinunciabile per la protezione delle linee di navigazione marittima verso il Canale di Suez, l\'India e l\'Oceano Indiano.',
  },
  {
    id: 'trincomalee',
    name: 'Trincomalee (Ceylon)',
    historicalName: 'Trincomalee Royal Naval Dockyard',
    nation: 'Regno Unito',
    coords: [81.23, 8.57],
    type: 'major_base',
    theater: 'Indian',
    description: 'Porto naturale d\'altura a Ceylon e quartier generale dell\'East Indies Fleet della Royal Navy nell\'Oceano Indiano.',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    historicalName: 'Fortezza Navale di Singapore (Sembawang Naval Base)',
    nation: 'Regno Unito',
    coords: [103.82, 1.29],
    type: 'fortress_chokepoint',
    theater: 'Pacific',
    description: 'La "Gibilterra d\'Oriente": base oceanica imperiale per il controllo degli Stretti di Malacca.',
  },
  {
    id: 'halifax',
    name: 'Halifax (Canada)',
    historicalName: 'HMC Dockyard Halifax',
    nation: 'Regno Unito / Canada',
    coords: [-63.58, 44.66],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Punto di partenza principale di tutti i convogli HX e SC diretti in Gran Bretagna attraverso il Nord Atlantico.',
  },

  // Francia
  {
    id: 'brest',
    name: 'Brest',
    historicalName: 'Arsenale Navale di Brest (Bretagna)',
    nation: 'Francia',
    coords: [-4.48, 48.38],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Base oceanica principale della Marine Nationale francese sull\'Atlantico.',
  },
  {
    id: 'toulon',
    name: 'Tolone',
    historicalName: 'Arsenale Navale di Tolone (Toulon)',
    nation: 'Francia',
    coords: [5.93, 43.12],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Cuore della flotta francese nel Mediterraneo e sede delle maggiori corazzate.',
  },
  {
    id: 'cherbourg',
    name: 'Cherbourg',
    historicalName: 'Arsenale Navale di Cherbourg (Cotentin / Normandia)',
    nation: 'Francia',
    coords: [-1.62, 49.64],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Grande porto militare e arsenale fortificato sulla Manica munito di rada artificiale; base per flottiglie di sommergibili e cacciatorpediniere.',
  },
  {
    id: 'lorient',
    name: 'Lorient',
    historicalName: 'Arsenale Navale di Lorient (Bretagna)',
    nation: 'Francia',
    coords: [-3.36, 47.74],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Storico arsenale marittimo alla foce dello Scorff e base navale atlantica (successivamente base sottomarina Keroman della Kriegsmarine).',
  },
  {
    id: 'saint_nazaire_naval',
    name: 'Saint-Nazaire',
    historicalName: 'Base U-Boot & Chiusa Normandie (Saint-Nazaire)',
    nation: 'Francia',
    coords: [-2.21, 47.27],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Grande porto sull\'estuario della Loira con l\'enorme bacino di carenaggio Normandie (Forme Joubert), trasformato dal 1940 in base della 6ª e 7ª Flottiglia U-Boot e Festung atlantica fino all\'11 maggio 1945.',
  },
  {
    id: 'la_pallice_naval',
    name: 'La Rochelle / La Pallice',
    historicalName: 'Porto e Bunker U-Boot di La Pallice (La Rochelle)',
    nation: 'Francia',
    coords: [-1.22, 46.16],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Porto d\'acque profonde e bunker sommergibili della 3ª Flottiglia U-Boot della Kriegsmarine, cuore della Festung La Rochelle assediata fino all\'8 maggio 1945.',
  },
  {
    id: 'dunkerque_naval',
    name: 'Dunkerque',
    historicalName: 'Porto Fortificato di Dunkerque (Passo di Calais)',
    nation: 'Francia',
    coords: [2.37, 51.05],
    type: 'fortress_chokepoint',
    theater: 'Atlantic',
    description: 'Teatro dell\'Operazione Dynamo (1940) e piazzaforte marittima della Festung Dünkirchen sul Mare del Nord, difesa dalla guarnigione tedesca fino al 9 maggio 1945.',
  },
  {
    id: 'mers_el_kebir',
    name: 'Mers-el-Kébir',
    historicalName: 'Base Navale di Mers-el-Kébir (Oran, Algeria)',
    nation: 'Francia',
    coords: [-0.69, 35.74],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Principale base navale d\'altura francese in Nordafrica, sede della Force de Raid (corazzate Dunkerque, Strasbourg, Bretagne, Provence); teatro dell\'Operazione Catapult britannica il 3 luglio 1940.',
  },
  {
    id: 'bizerte',
    name: 'Bizerte',
    historicalName: 'Base Navale e Arsenale di Bizerte (Sidi Abdallah, Tunisia)',
    nation: 'Francia',
    coords: [9.87, 37.27],
    type: 'fortress_chokepoint',
    theater: 'Mediterranean',
    description: 'Piazzaforte navale strategica e lago interno fortificato a presidio del Canale di Sicilia e delle comunicazioni marittime tra Mediterraneo occidentale e orientale.',
  },
  {
    id: 'dakar_naval',
    name: 'Dakar',
    historicalName: 'Base Navale di Dakar (Sénégal / AOF)',
    nation: 'Francia',
    coords: [-17.43, 14.67],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Grande base navale dell\'Africa Occidentale Francese all\'estremità della penisola di Cap-Vert; ormeggio della corazzata Richelieu e teatro della Battaglia di Dakar (Operazione Menace, settembre 1940).',
  },
  {
    id: 'fort_de_france_base',
    name: 'Fort-de-France (Fort Desaix & Fort Saint-Louis)',
    historicalName: 'Base Navale di Fort-de-France (Martinica) — Riserve Auree della Banque de France',
    nation: 'Francia',
    coords: [-61.07, 14.60],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Rada fortificata e base strategica della Marine Nationale nei Caraibi. Nel giugno 1940 accoglie le 286 tonnellate d\'oro della Banca di Francia (trasportate dall\'incrociatore rapido Émile Bertin) e la portaerei Béarn con oltre 106 caccia americani, rimanendo immobilizzata sotto sorveglianza U.S. Navy fino al ralliement al CFLN del 14 luglio 1943.',
  },
  {
    id: 'diego_suarez',
    name: 'Diego-Suarez',
    historicalName: 'Base Navale di Diego-Suarez (Antsiranana, Madagascar)',
    nation: 'Francia',
    coords: [49.29, -12.27],
    type: 'major_base',
    theater: 'Indian',
    description: 'Una delle più vaste e munite baie naturali del mondo, base strategica della Marine Nationale a guardia delle rotte dell\'Oceano Indiano e del Canale di Mozambico.',
  },
  {
    id: 'saigon_naval',
    name: 'Saigon',
    historicalName: 'Arsenale Navale di Saigon (Cocincina / Indocina)',
    nation: 'Francia',
    coords: [106.70, 10.77],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Quartier generale delle Forze Navali francesi in Estremo Oriente (FNEO), dotato di bacino di carenaggio galleggiante sul fiume Saigon.',
  },
  {
    id: 'djibouti_naval',
    name: 'Gibuti',
    historicalName: 'Base Navale e Porto di Gibuti (Côte Française des Somalis)',
    nation: 'Francia',
    coords: [43.14, 11.59],
    type: 'fortress_chokepoint',
    theater: 'Indian',
    description: 'Scalo navale strategico all\'imbocco dello Stretto di Bab-el-Mandeb nel Mar Rosso, testa di ponte coloniale e capolinea della ferrovia per Addis Abeba.',
  },

  // Italia
  {
    id: 'taranto',
    name: 'Taranto',
    historicalName: 'Base Navale di Taranto (Mar Grande & Piccolo)',
    nation: 'Italia',
    coords: [17.23, 40.47],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Base principale della flotta da battaglia della Regia Marina (Squadra Navale).',
  },
  {
    id: 'la_spezia',
    name: 'La Spezia',
    historicalName: 'Regio Arsenale Militare Marittimo di La Spezia',
    nation: 'Italia',
    coords: [9.82, 44.10],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Storico arsenale e quartier generale del Dipartimento Marittimo dell\'Alto Tirreno.',
  },
  {
    id: 'massawa',
    name: 'Massaua',
    historicalName: 'Base Navale di Massaua (AOI / Mar Rosso)',
    nation: 'Italia',
    coords: [39.46, 15.61],
    type: 'major_base',
    theater: 'Indian',
    description: 'Base della Flottiglia del Mar Rosso della Regia Marina a presidio del Corno d\'Africa.',
  },
  {
    id: 'pola_naval',
    name: 'Pola (Istria)',
    historicalName: 'Regio Arsenale e Base Navale di Pola (Alto Adriatico)',
    nation: 'Italia',
    coords: [13.84, 44.87],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Arsenale marittimo, base sommergibili e quartier generale del Comando Militare Marittimo dell\'Alto Adriatico della Regia Marina.',
  },
  {
    id: 'augusta_messina',
    name: 'Augusta e Messina',
    historicalName: 'Piazzaforte Navale di Augusta e Messina (Canale di Sicilia)',
    nation: 'Italia',
    coords: [15.22, 37.23],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Perno strategico della Regia Marina per il controllo dello Stretto di Messina e del Canale di Sicilia sulle rotte dei convogli per la Libia.',
  },
  {
    id: 'leros_aegean',
    name: 'Lero (Isole Italiane dell\'Egeo)',
    historicalName: 'Piazzaforte Aeronavale di Lero (Portolago / Egeo)',
    nation: 'Italia',
    coords: [26.85, 37.13],
    type: 'fortress_chokepoint',
    theater: 'Mediterranean',
    description: 'La più munita base navale insulare dell\'Egeo, con la rada di Portolago protetta da 24 batterie d\'artiglieria, idroscalo e base sommergibili.',
  },
  {
    id: 'tobruk_naval',
    name: 'Tobruk (Cirenaica)',
    historicalName: 'Piazzaforte Militare Marittima di Tobruk (Libia Italiana)',
    nation: 'Italia',
    coords: [23.98, 32.08],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Base navale avanzata della Regia Marina in Nordafrica, sede dell\'incrociatore San Giorgio impiegato come batteria galleggiante contraerea.',
  },

  // Germania
  {
    id: 'wilhelmshaven',
    name: 'Wilhelmshaven',
    historicalName: 'Kriegsmarinewerft Wilhelmshaven',
    nation: 'Germania',
    coords: [8.14, 53.52],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Base navale principale della Kriegsmarine sul Mare del Nord.',
  },
  {
    id: 'kiel',
    name: 'Kiel',
    historicalName: 'Reichsmarine / Kriegsmarine Base Kiel',
    nation: 'Germania',
    coords: [10.15, 54.34],
    type: 'major_base',
    theater: 'Baltic',
    description: 'Sbocco del Canale di Kiel e centro di comando per le operazioni nel Mar Baltico.',
  },
  {
    id: 'helgoland',
    name: 'Helgoland',
    historicalName: 'Seefestung Helgoland (Nordsee-Stützpunkt)',
    nation: 'Germania',
    coords: [7.89, 54.18],
    type: 'fortress_chokepoint',
    theater: 'Atlantic',
    description: 'Piazzalunga insulare fortificata e base sommergibili avanzata nel Mare del Nord (Progetto Hummerschere), dotata di batterie costiere pesanti a protezione dei golfi dell\'Elba e del Weser.',
  },
  {
    id: 'gotenhafen',
    name: 'Gotenhafen (Gdynia)',
    historicalName: 'Kriegsmarine-Hauptstützpunkt Gotenhafen (Ostsee)',
    nation: 'Germania',
    coords: [18.55, 54.52],
    type: 'fleet_hq',
    theater: 'Baltic',
    description: 'Dopo l\'occupazione della Polonia (settembre 1939), trasformata nel principale ancoraggio e centro addestramento della flotta d\'alto mare della Kriegsmarine (porto base delle corazzate Bismarck e Tirpitz).',
  },
  {
    id: 'swinemunde',
    name: 'Swinemünde',
    historicalName: 'Marinestützpunkt Swinemünde (Pommern)',
    nation: 'Germania',
    coords: [14.28, 53.91],
    type: 'major_base',
    theater: 'Baltic',
    description: 'Base navale, idroscalo e stazione siluri della Kriegsmarine sull\'isola di Usedom a controllo dell\'accesso alla Laguna di Stettino.',
  },

  // Spagna
  {
    id: 'ceuta_naval_base',
    name: 'Base Navale di Ceuta',
    historicalName: 'Base Naval y Plaza de Soberanía de Ceuta (Estrecho)',
    nation: 'Spagna',
    coords: [-5.32, 35.89],
    type: 'fortress_chokepoint',
    theater: 'Mediterranean',
    description: 'Piazzaforte marittima strategica sullo Stretto di Gibilterra (Plaza de Soberanía). Base d\'appoggio e controllo del traffico navale tra Atlantico e Mediterraneo, munita di potenti batterie costiere e punto chiave per il passaggio dell\'Ejército de África verso la penisola nel luglio 1936.',
  },
  {
    id: 'melilla_naval_base',
    name: 'Base Navale e Porto di Melilla',
    historicalName: 'Base Naval y Plaza de Soberanía de Melilla (Rif Oriental)',
    nation: 'Spagna',
    coords: [-2.93, 35.29],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Antica piazzaforte e porto militare spagnolo sul litorale del Rif (Plaza de Soberanía dal 1497). Porto d\'imbarco principale della Legione Spagnola e dei reparti Regulares Indígenas del Kert.',
  },

  // URSS
  {
    id: 'kronstadt',
    name: 'Kronstadt',
    historicalName: 'Base Navale di Kronstadt (Leningrado)',
    nation: 'URSS',
    coords: [29.77, 59.99],
    type: 'fleet_hq',
    theater: 'Baltic',
    description: 'Fortezza navale insulare a difesa di Leningrado e quartier generale della Flotta del Baltico.',
  },
  {
    id: 'sevastopol',
    name: 'Sebastopoli',
    historicalName: 'Base Navale di Sebastopoli (Crimea)',
    nation: 'URSS',
    coords: [33.52, 44.61],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Quartier generale e porto principale della Flotta del Mar Nero sovietica.',
  },
  {
    id: 'polyarny',
    name: 'Poljarnyj / Murmansk',
    historicalName: 'Glavnaya Baza Severnogo Flota (Polyarnyy / Kola Bay)',
    nation: 'URSS',
    coords: [33.45, 69.20],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Quartier generale e base principale della Flotta del Nord sovietica istituita nel 1933/1937 nella Baia di Kola; porto artico libero dai ghiacci tutto l\'anno per sommergibili e cacciatorpediniere.',
  },
  {
    id: 'vladivostok',
    name: 'Vladivostok',
    historicalName: 'Glavnaya Baza Tikhookeanskogo Flota (Zolotoj Rog)',
    nation: 'URSS',
    coords: [131.89, 43.12],
    type: 'fleet_hq',
    theater: 'Pacific',
    description: 'Quartier generale della Flotta del Pacifico sovietica nella Baia del Corno d\'Oro, perno strategico di difesa contro l\'espansionismo della Marina Imperiale Giapponese.',
  },
  {
    id: 'hanko',
    name: 'Hanko (Gangut)',
    historicalName: 'Voenno-Morskaya Baza Khanko (Leased Base 1940)',
    nation: 'URSS',
    coords: [22.95, 59.83],
    type: 'fortress_chokepoint',
    theater: 'Baltic',
    description: 'Base navale concessa in affitto per 30 anni dalla Finlandia all\'URSS col Trattato di pace di Mosca (marzo 1940); controlla con batterie costiere pesanti l\'accesso al Golfo di Finlandia e a Leningrado.',
  },
  {
    id: 'odessa',
    name: 'Odessa',
    historicalName: 'Voenno-Morskaya Baza Odessa',
    nation: 'URSS',
    coords: [30.73, 46.48],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Grande base navale e porto commerciale sul Mar Nero per l\'esportazione del grano e il rifornimento della flotta.',
  },

  // Giappone
  {
    id: 'kure',
    name: 'Kure',
    historicalName: 'Distretto Navale di Kure (Giappone)',
    nation: 'Giappone',
    coords: [132.55, 34.23],
    type: 'fleet_hq',
    theater: 'Pacific',
    description: 'Arsenale e base principale della Marina Imperiale Giapponese, cantiere della corazzata Yamato.',
  },
  {
    id: 'yokosuka',
    name: 'Yokosuka',
    historicalName: 'Distretto Navale di Yokosuka (Baia di Tokyo)',
    nation: 'Giappone',
    coords: [139.66, 35.28],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Grande base navale all\'imbocco della Baia di Tokyo per la flotta combinata.',
  },
  {
    id: 'ryojun_naval',
    name: 'Port Arthur (Ryojun Keibifu)',
    historicalName: 'Distretto Navale di Guardia di Ryojun (Port Arthur — Kwantung)',
    nation: 'Giappone',
    coords: [121.24, 38.80],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Roccaforte navale e bacino di carenaggio strategico all\'estremità meridionale della penisola di Liaodong, quartier generale del Distretto Navale di Guardia (Ryojun Keibifu) a protezione del Mar Giallo e del Golfo di Bohai.',
  },

  // USA
  {
    id: 'pearl_harbor',
    name: 'Pearl Harbor',
    historicalName: 'Pearl Harbor Naval Base (Hawaii)',
    nation: 'USA',
    coords: [-157.97, 21.36],
    type: 'fleet_hq',
    theater: 'Pacific',
    description: 'Quartier generale avanzato della Flotta del Pacifico degli Stati Uniti (US Pacific Fleet).',
  },

  // Paesi Bassi & Belgio (Benelux)
  {
    id: 'den_helder',
    name: 'Den Helder (Willemsoord)',
    historicalName: 'Rijkswerf Willemsoord — Base Principale della Reale Marina Olandese',
    nation: 'Paesi Bassi',
    coords: [4.76, 52.96],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Quartier generale e arsenale principale della Koninklijke Marine nei Paesi Bassi europei. Sede di cantieri di carenaggio, flottiglie di cacciatorpediniere, torpediniere e sommergibili a guardia dell\'imbocco dell\'IJsselmeer e del Mare del Nord.',
  },
  {
    id: 'vlissingen',
    name: 'Vlissingen (Flushing)',
    historicalName: 'Marinebasis Vlissingen & Cantieri De Schelde',
    nation: 'Paesi Bassi',
    coords: [3.57, 51.44],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Base navale strategica e stabilimenti della Koninklijke Maatschappij De Schelde alla foce della Schelda Occidentale; chiave di volta per il controllo delle rotte marittime verso Anversa.',
  },
  {
    id: 'rotterdam_hoek',
    name: 'Rotterdam / Hoek van Holland',
    historicalName: 'Marinecomplex Rotterdam & Nieuwe Waterweg',
    nation: 'Paesi Bassi',
    coords: [4.12, 51.98],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Grande scalo marittimo e base navale ausiliaria all\'imbocco della Nieuwe Waterweg. Nel maggio 1940 i fanti di marina olandesi (Korps Mariniers) vi opposero una leggendaria resistenza ai ponti della Mosa prima del bombardamento della Luftwaffe.',
  },
  {
    id: 'zeebrugge',
    name: 'Zeebrugge & Oostende',
    historicalName: 'Base Navale di Zeebrugge / Corps de Marine Belge',
    nation: 'Belgio',
    coords: [3.21, 51.33],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Principale scalo costiero del Belgio sul Mare del Nord, base di posamine e pattugliatori costieri del Corps de Marine belga; nodo vitale per l\'evacuazione delle truppe alleate verso Dunkerque e l\'Inghilterra nel maggio 1940.',
  },

  // Area Balcanica, Danubiana ed Egea
  {
    id: 'kotor_naval_base',
    name: 'Bocche di Cattaro (Boka Kotorska)',
    historicalName: 'Glavna Pomorska Baza Boka Kotorska — Kraljevska mornarica',
    nation: 'Jugoslavia',
    coords: [18.69, 42.43],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Quartier generale navale e arsenale di Tivat per la Regia Marina Jugoslava (Kraljevska mornarica). Base principale per cacciatorpediniere (Dubrovnik, Beograd, Zagreb, Ljubljana), flottiglie di sommergibili (Hrabri, Nebojša, Smeli, Osvetnik) e idroscalo della Regia Aeronautica Navale a Kumbor.',
  },
  {
    id: 'salamis_naval_base',
    name: 'Salamina (Salamis / Atene)',
    historicalName: 'Vafstathmos Salaminas — Arsenale Principale della Regia Marina Greca',
    nation: 'Grecia',
    coords: [23.53, 37.97],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Principale base navale e arsenale della Vasiliko Naftiko greca nel golfo di Sarònico. Base d\'armamento dell\'incrociatore corazzato Georgios Averof, di 10 moderni cacciatorpediniere (classi Kountouriotis e Vasilefs Georgios) e delle flottiglie sommergibili a difesa dell\'Egeo.',
  },
  {
    id: 'constanta_naval_base',
    name: 'Costanza (Constanța)',
    historicalName: 'Baza Navală Constanța — Marina Regală Română',
    nation: 'Romania',
    coords: [28.66, 44.17],
    type: 'fleet_hq',
    theater: 'Mediterranean',
    description: 'Grande porto commerciale e base strategica principale della Marina Reale Romena sul Mar Nero. Quartier generale della divisione cacciatorpediniere (Regele Ferdinand, Regina Maria, Mărăști, Mărășești), posamine e del sommergibile Delfinul a guardia dei terminali petroliferi di Ploiești.',
  },
  {
    id: 'sazan_naval_base',
    name: 'Isola di Saseno (Sazan / Valona)',
    historicalName: 'Comando Militare Marittimo dell\'Isola di Saseno — Regia Marina',
    nation: 'Italia',
    coords: [19.28, 40.50],
    type: 'fortress_chokepoint',
    theater: 'Mediterranean',
    description: 'Isola fortificata italiana all\'imbocco della baia di Valona a controllo dello Stretto d\'Otranto (Trattato di Rapallo 1920). Munita di potenti batterie costiere antinave in caverna, stazione per torpediniere e idroscalo militare.',
  },
  {
    id: 'sibenik_naval_base',
    name: 'Sebenico (Šibenik)',
    historicalName: 'Pomorska Baza Šibenik — Kraljevska mornarica',
    nation: 'Jugoslavia',
    coords: [15.89, 43.73],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Seconda base navale e centro addestramento della marina jugoslava protetta dal canale di Sant\'Antonio e dai forti veneziani. Base operativa di siluranti, posamine e flottiglie di MAS costieri.',
  },
  {
    id: 'varna_naval_base',
    name: 'Varna',
    historicalName: 'Morska Baza Varna — Voennomorski sili na Balgariya',
    nation: 'Bulgaria',
    coords: [27.91, 43.20],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Principale base costiera della Regia Marina Bulgara sul Mar Nero, sede della flottiglia torpediniere (Drazki, Smeli, Hrabri), stazioni costiere d\'idrovolanti e batterie a guardia del golfo.',
  },

  // ================= BASI NAVALI SCANDINAVE (1936-1940) =================
  {
    id: 'karlskrona_naval_base',
    name: 'Karlskrona',
    historicalName: 'Karlskrona Örlogsbas — Kungliga Flottan',
    nation: 'Svezia',
    coords: [15.58, 56.16],
    type: 'fleet_hq',
    theater: 'Baltic',
    description: 'Quartier generale supremo e arsenale principale della Regia Marina Svedese sin dal 1680. Disposta su 30 isole protetta dalle fortezze di Kungsholmen e Drottningskär; base delle navi da battaglia costiere classe Sverige, cacciatorpediniere e sommergibili.',
  },
  {
    id: 'copenhagen_holmen_base',
    name: 'Copenaghen (Holmen)',
    historicalName: 'Orlogsværftet & Flådestation Holmen — Kongelige Danske Marine',
    nation: 'Danimarca',
    coords: [12.60, 55.68],
    type: 'fleet_hq',
    theater: 'Baltic',
    description: 'Base navale storica e cantiere militare della Regia Marina Danese su sei isole artificiali all\'interno del porto di Copenaghen. Sede della flottiglia sommergibili, torpediniere e della nave guardacoste Niels Juel.',
  },
  {
    id: 'horten_karljohansvern_base',
    name: 'Horten (Karljohansvern)',
    historicalName: 'Karljohansvern Hovedorlogsverft — Den Kongelige Norske Marine',
    nation: 'Norvegia',
    coords: [10.49, 59.43],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Principale base navale e arsenale della Regia Marina Norvegese sull\'Oslofjord, sede delle officine costruttive di torpediniere, posamine (Olav Tryggvason) e sottomarini classe B.',
  },
  {
    id: 'narvik_naval_base',
    name: 'Narvik',
    historicalName: 'Narvik Orlogsstasjon & Malmhavn',
    nation: 'Norvegia',
    coords: [17.43, 68.44],
    type: 'fortress_chokepoint',
    theater: 'Atlantic',
    description: 'Porto minerario oceanico strategico nell\'Ofotfjord artico, scalo insostituibile per l\'esportazione del ferro svedese. Teatro delle storiche battaglie navali dell\'aprile 1940 tra la Royal Navy e la Kriegsmarine, culminate nell\'affondamento delle corazzate costiere norvegesi Eidsvold e Norge e di 10 cacciatorpediniere tedeschi.',
  },
  {
    id: 'bergen_naval_base',
    name: 'Bergen (Marineholmen)',
    historicalName: 'Marineholmen Orlogsstasjon (Kvarven fort)',
    nation: 'Norvegia',
    coords: [5.32, 60.39],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Base navale occidentale della Marina Norvegese protetta dalla fortezza di Kvarven e dal Byfjorden. Occupata nell\'aprile 1940 dopo l\'affondamento dell\'incrociatore tedesco Königsberg ad opera di aerei navali britannici; trasformata dalla Kriegsmarine nella base sommergibili U-Boot-Bunker Bruno.',
  },

  // ================= TEATRO PACIFICO ED ESTREMO ORIENTE =================
  {
    id: 'hong_kong_naval',
    name: 'Hong Kong (HMS Tamar)',
    historicalName: 'HMS Tamar / Hong Kong Royal Naval Station',
    nation: 'Regno Unito',
    coords: [114.16, 22.28],
    type: 'fleet_hq',
    theater: 'Pacific',
    description: 'Base storica della China Station della Royal Navy con bacini di carenaggio, batterie d\'artiglieria costiera e quartier generale delle forze navali britanniche nel Mar Cinese Meridionale.',
  },
  {
    id: 'guam_naval',
    name: 'Guam (Apra Harbor)',
    historicalName: 'Naval Station Guam (Apra Harbor)',
    nation: 'USA',
    coords: [144.65, 13.44],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Avamposto aeronavale strategico della US Navy nelle Isole Marianne, punto di scalo per idrovolanti e stazioni radio transpacifiche.',
  },
  {
    id: 'cavite_manila',
    name: 'Manila / Cavite',
    historicalName: 'Cavite Navy Yard & Corregidor (Manila Bay)',
    nation: 'USA / Filippine',
    coords: [120.91, 14.49],
    type: 'fleet_hq',
    theater: 'Pacific',
    description: 'Principale arsenale e base operativa della US Asiatic Fleet nella Baia di Manila a protezione delle Filippine, sostenuto dalla formidabile fortezza insulare di Corregidor.',
  },
  {
    id: 'base_beta_galapagos',
    name: 'Base Beta (Galápagos / Baltra)',
    historicalName: 'U.S. Army Air Forces / USN — Base Beta (Seymour Army Airfield / Baltra Island)',
    nation: 'USA / Ecuador',
    coords: [-90.28, -0.45],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Base aeronavale strategica statunitense istituita sull\'isola di Baltra (Ecuador) nel 1942 per la protezione dell\'accesso occidentale al Canale di Panama contro incursioni sottomarine e aeronavali dell\'Asse nel Pacifico.',
  },
  {
    id: 'hvalfjordur_base',
    name: 'Hvalfjörður (Base Falcon / Cacapon)',
    historicalName: 'Base Navale di Hvalfjörður (Base Falcon / NOB Cacapon — Islanda)',
    nation: 'Islanda / UK / USA',
    coords: [-21.65, 64.33],
    type: 'fleet_hq',
    theater: 'Atlantic',
    description: 'Profondo fiordo protetto a nord di Reykjavík, convertito nel maggio 1940 nella base navale "Falcon" della Royal Navy e nel luglio 1941 nel Naval Operating Base "Cacapon" dell\'US Navy (Task Force 24). Punto di raduno e rifornimento per i convogli artici (serie PQ/QP verso Murmansk) e bastione della caccia agli U-Boot nel GIUK gap.',
    getDynamicStatus: (step: number) => {
      if (step <= 5) {
        return {
          nation: 'Islanda (Neutrale)',
          historicalName: 'Hvalfjörður — Fiordo Naturale del Regno d\'Islanda (Smilitarizzato)',
          theater: 'Atlantic',
          description: 'Fiordo naturale disarmato del Regno neutrale d\'Islanda sotto re Cristiano X.',
          fillColor: '#b3c7d6',
          strokeColor: '#3a4450',
        };
      }
      if (step <= 8) {
        return {
          nation: 'Regno Unito (Royal Navy Base Falcon)',
          historicalName: 'Royal Navy Base Falcon (Hvalfjörður — Base Navale Convogli)',
          theater: 'Atlantic',
          description: 'Base navale fortificata britannica con reti parasiluri, rifornimento carburante e stazione di scorta convogli per l\'Atlantico del Nord.',
          fillColor: '#8a4b38',
          strokeColor: '#ffbb88',
        };
      }
      if (step >= 18) {
        return {
          nation: 'Islanda (Ex Base Falcon / Cacapon — Smilitarizzata)',
          historicalName: 'Hvalfjörður — Base Navale Smantellata & Restituita alla Repubblica d\'Islanda',
          theater: 'Atlantic',
          description: 'Con la fine della Seconda Guerra Mondiale (1945) e l\'Accordo di Keflavík (1946–1947), l\'ancoraggio della Task Force 24 e della Base Cacapon viene smantellato; i moli e il fiordo tornano all\'uso civile pacifico sotto sovranità islandese.',
          fillColor: '#b3c7d6',
          strokeColor: '#3a4450',
        };
      }
      return {
        nation: 'Stati Uniti (US Navy Task Force 24 / NOB Cacapon)',
        historicalName: 'United States Naval Operating Base Cacapon (Task Force 24 — Hvalfjörður)',
        theater: 'Atlantic',
        description: 'Principale ancoraggio navale dell\'US Navy e della Royal Navy per la protezione dei convogli atlantici e l\'assemblaggio dei convogli artici per la Russia (PQ/QP).',
        fillColor: '#2b4c7e',
        strokeColor: '#88bbff',
      };
    },
  },
  // ================= PORTI E BASI STRATEGICHE GLOBALI (1936–1948) =================
  {
    id: 'haifa_naval',
    name: 'Haifa',
    historicalName: 'Haifa Port & Royal Navy Oil Terminal (IPC)',
    nation: 'Regno Unito',
    coords: [34.99, 32.82],
    type: 'major_base',
    theater: 'Mediterranean',
    description: 'Terminale mediterraneo dell\'oleodotto di Kirkuk (Iraq Petroleum Company) e principale porto petrolifero e navale britannico nel Levante.',
  },
  {
    id: 'aden_naval',
    name: 'Aden',
    historicalName: 'Aden Royal Navy Red Sea & Steamer Point Station',
    nation: 'Regno Unito',
    coords: [45.00, 12.78],
    type: 'fortress_chokepoint',
    theater: 'Indian',
    description: 'Piazzaforte imperiale britannica allo sbocco di Bab el-Mandeb; nodo cruciale di rifornimento carbone/nafta lungo la rotta imperiale Suez–Bombay–Singapore.',
  },
  {
    id: 'antwerpen_naval',
    name: 'Anversa / Antwerpen',
    historicalName: 'Porto di Anversa (Estuario della Schelda)',
    nation: 'Belgio',
    coords: [4.40, 51.23],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Uno dei maggiori porti d\'acque profonde d\'Europa nord-occidentale sull\'estuario della Schelda.',
  },
  {
    id: 'murmansk_naval',
    name: 'Murmansk',
    historicalName: 'Porto Artico di Murmansk (Baia di Kola)',
    nation: 'URSS',
    coords: [33.07, 68.98],
    type: 'major_base',
    theater: 'Atlantic',
    description: 'Unico grande porto russo sul Mare di Barents libero dai ghiacci tutto l\'anno grazie alla Corrente del Golfo, vitale per la Flotta del Nord.',
  },
  {
    id: 'shanghai_naval',
    name: 'Shanghai',
    historicalName: 'Porto di Shanghai & Jiangnan Shipyard',
    nation: 'Repubblica di Cina',
    coords: [121.50, 31.24],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Maggiore porto commerciale e arsenale navale allo sbocco dello Yangtze (Fiume Azzurro).',
  },
  {
    id: 'szczecin_naval',
    name: 'Stettino / Szczecin',
    historicalName: 'Stettiner Haff & Cantieri Vulkan-Werke',
    nation: 'Germania',
    coords: [14.56, 53.44],
    type: 'major_base',
    theater: 'Baltic',
    description: 'Grande porto industriale e cantiere navale sull\'estuario dell\'Oder nel Mar Baltico.',
  },
  {
    id: 'sattahip_naval',
    name: 'Sattahip (Chon Buri)',
    historicalName: 'Base Navale Reale di Sattahip (Thahan Ruea Thai)',
    nation: 'Siam',
    coords: [100.90, 12.66],
    type: 'major_base',
    theater: 'Pacific',
    description: 'Principale base d\'altura e arsenale della Marina Reale nel Golfo del Siam, costruita negli anni \'30 per unità costiere corazzate (classe Thonburi) e sommergibili.',
  },
];

export function getDynamicNavalBaseStatus(base: NavalBase, step: number): DynamicBaseStatus {
  if (step === 89 || step === 88 || step === 87 || step === 86 || step === 77 || step === 78) {
    return getDynamicNavalBaseStatus(base, 0);
  }
  if (step === 79) {
    return getDynamicNavalBaseStatus(base, 2);
  }
  if (step === 80) {
    return getDynamicNavalBaseStatus(base, 5);
  }
  if (step === 81) {
    return getDynamicNavalBaseStatus(base, 7);
  }
  if (step === 82) {
    return getDynamicNavalBaseStatus(base, 11);
  }
  if (step === 83) {
    return getDynamicNavalBaseStatus(base, 13);
  }
  let displayName: string | undefined = base.name;
  let nation = base.nation;
  let historicalName = base.historicalName;
  let description = base.description;
  let theater = base.theater;
  let fillColor = '#102434';
  let strokeColor = '#5aa0c2';

  switch (base.id) {
    case 'sattahip_naval':
      if (step >= 18) {
        displayName = 'Sattahip (Chon Buri)';
        nation = 'Thailandia (Royal Thai Navy)';
        historicalName = 'Base Navale Reale di Sattahip (Postbellica · Ratcha-anachak Thai)';
        strokeColor = '#c49b5a';
        fillColor = '#282012';
        description = 'Dopo la fine del conflitto e i processi per la rete navale Seri Thai / smobilitazione giapponese, Sattahip rimane il fulcro della flotta di superficie e della fanteria di marina thailandese sul Golfo di Thailandia.';
      } else if (step >= 9) {
        displayName = 'Sattahip (Alleanza Asse / Giappone)';
        nation = 'Thailandia (Asse) & IJN';
        historicalName = 'Base Navale di Sattahip (Transito Navale Nipponico · 1941–1945)';
        strokeColor = '#c94c4c';
        fillColor = '#2b1616';
        description = 'In seguito agli sbarchi giapponesi dell\'8 dicembre 1941 e all\'Alleanza del 21 dicembre, Sattahip fornisce ormeggio, scorta costiera e appoggio logistico ai convogli giapponesi nel Golfo di Thailandia fino ai bombardamenti alleati del 1944–45.';
      } else if (step >= 5) {
        displayName = 'Sattahip (Thailandia)';
        nation = 'Thailandia';
        historicalName = 'Base Navale Reale di Sattahip (Guerra Franco-Thailandese)';
        strokeColor = '#c49b5a';
        fillColor = '#282012';
        description = 'Base di partenza e riparo della squadra orientale thailandese (HTMS Thonburi e torpediniere classe Trat) impiegata nelle acque di Ko Chang nel gennaio 1941 contro le forze navali francesi d\'Indocina.';
      } else {
        displayName = 'Sattahip (Siam)';
        nation = 'Siam (Regno del Siam)';
        historicalName = 'Base Navale Reale di Sattahip (Potenziamento Navale 1936–1939)';
        strokeColor = '#c49b5a';
        fillColor = '#282012';
        description = 'Porto militare in espansione del Regno del Siam: accoglie le nuove unità ordinate in Giappone e Italia (navi corazzate costiere classe Thonburi, sommergibili classe Matchanu e torpediniere) nel piano di ammodernamento di Luang Sindhu Songkhramchai.';
      }
      break;

    case 'brest':
      if (step >= 35) {
        nation = 'Francia (Marine Nationale — Cinquième République)';
        historicalName = 'Arsenale Navale & Base Île Longue / Brest (Marine Nationale — Ve République)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Principale porto militare atlantico della Marine Nationale francese nella Quinta Repubblica (e base SNLE di Île Longue nella rada di Brest).';
      } else if (step >= 18) {
        nation = 'Francia (Marine Nationale — Arsenale Restaurato)';
        historicalName = step >= 19 ? 'Arsenale Navale di Brest (Quatrième République)' : 'Arsenale Navale di Brest (GPRF)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo la ricostruzione degli impianti portuali distrutti nell\'assedio del 1944, l\'arsenale militare di Brest torna a ospitare le squadre atlantiche della Marine Nationale.';
      } else if (step >= 16) {
        nation = 'Francia / Alleati (U.S. VIII Corps)';
        historicalName = 'Arsenale Navale di Brest (Liberata il 19 Settembre 1944 — U.S. VIII Corps)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo un duro assedio urbano condotto dal generale Middleton con tre divisioni di fanteria e il gruppo speciale di Rangers, il 19 settembre 1944 il generale Hermann-Bernhard Ramcke capitola. I genieri alleati riabilitano la base navale a supporto della logistica alleata in Europa occidentale.';
      } else if (step === 15) {
        nation = 'Germania (Festung Brest — Assedio U.S. VIII Corps)';
        historicalName = 'Festung Brest (Assedio Alleato — Agosto–19 Settembre 1944)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Al 31 agosto 1944 la guarnigione tedesca del Gen. Hermann-Bernhard Ramcke resiste asserragliata nei bunker di Festung Brest sotto l\'offensiva dell\'U.S. VIII Corps (Gen. Middleton); capitolerà solo il 18–19 settembre 1944.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        historicalName = 'Kriegsmarine U-Boot-Stützpunkt Brest';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Occupata dalla Wehrmacht il 19 giugno 1940; trasformata nella principale base atlantica della 1ª e 9ª Flottiglia U-Boot con imponenti bunker corazzati (U-Boot-Bunker) e rifugio per le navi da battaglia Scharnhorst, Gneisenau e Prinz Eugen.';
      }
      break;

    case 'saint_nazaire_naval':
      if (step >= 19) {
        nation = 'Francia (Marine Nationale / Chantiers de l\'Atlantique)';
        historicalName = 'Porto & Cantieri Navali di Saint-Nazaire (Estuario della Loira)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Grande polo cantieristico e portuale francese sull\'estuario della Loira.';
      } else if (step >= 18) {
        nation = 'Francia (Marine Nationale — Resa Sacca 11 Maggio 1945)';
        historicalName = 'Porto & Base di Saint-Nazaire (Liberata a Bouvron — 11 Maggio 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Ultima piazzaforte tedesca in Francia ad arrendersi (11 maggio 1945, resa del Gen. Hans Junck a Bouvron); estuario della Loira restituito alla Francia e ai grandi cantieri Chantiers de l\'Atlantique.';
      } else if (step >= 6) {
        nation = step >= 15 ? 'Germania (Festung Saint-Nazaire)' : 'Germania (Kriegsmarine)';
        historicalName = step >= 15 ? 'Festung Saint-Nazaire (Sacca Atlantica 1944–45)' : 'Kriegsmarine U-Boot-Stützpunkt Saint-Nazaire';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = step >= 15
          ? 'Dal 10 agosto 1944 alla resa dell\'11 maggio 1945 la piazzaforte di Saint-Nazaire resiste isolata all\'estuario della Loira come la più vasta sacca costiera tedesca in Francia.'
          : 'Base della 6ª e 7ª Flottiglia U-Boot sull\'estuario della Loira; teatro della celebre Operazione Chariot (28 marzo 1942) contro il bacino Normandie.';
      }
      break;

    case 'la_pallice_naval':
      if (step >= 19) {
        nation = 'Francia (Marine Nationale / Porto Atlantico)';
        historicalName = 'Porto d\'Acque Profonde di La Pallice / La Rochelle';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Scalo atlantico francese d\'acque profonde e bacini di La Rochelle–La Pallice.';
      } else if (step >= 18) {
        nation = 'Francia (Marine Nationale — Resa Sacca 8 Maggio 1945)';
        historicalName = 'Porto & Base di La Pallice / La Rochelle (Liberata — 8 Maggio 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Arresasi l\'8 maggio 1945 (Viceamm. Schirlitz) con le infrastrutture portuali preservate, La Pallice torna immediatamente operativa sotto bandiera francese.';
      } else if (step >= 6) {
        nation = step >= 15 ? 'Germania (Festung La Rochelle)' : 'Germania (Kriegsmarine)';
        historicalName = step >= 15 ? 'Festung La Rochelle–La Pallice (Sacca Atlantica 1944–45)' : 'Kriegsmarine U-Boot-Stützpunkt La Pallice';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = step >= 15
          ? 'Sacca atlantica di La Rochelle, Île de Ré e Oléron difesa dal Viceamm. Ernst Schirlitz fino alla capitolazione generale tedesca dell\'8 maggio 1945.'
          : 'Base sottomarina della 3ª Flottiglia U-Boot a La Pallice con bunker in cemento armato costruiti dall\'Organizzazione Todt nel Golfo di Biscaglia.';
      }
      break;

    case 'dunkerque_naval':
      if (step >= 19) {
        nation = 'Francia (Porto Strategico del Mare del Nord)';
        historicalName = 'Porto Marittimo di Dunkerque (Francia)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Principale porto industriale francese sul Mare del Nord ricostruito nel dopoguerra.';
      } else if (step >= 18) {
        nation = 'Francia (Marine Nationale — Resa Sacca 9 Maggio 1945)';
        historicalName = 'Porto di Dunkerque (Liberata — 9 Maggio 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo la capitolazione di Festung Dünkirchen (9 maggio 1945) dinanzi alla Brigata Corazzata cecoslovacca e alle truppe alleate, Dunkerque avvia lo sminamento e la ricostruzione portuale.';
      } else if (step >= 6) {
        nation = step >= 15 ? 'Germania (Festung Dünkirchen)' : 'Germania (Kriegsmarine)';
        historicalName = step >= 15 ? 'Festung Dünkirchen (Sacca sul Mare del Nord 1944–45)' : 'Seeverteidigung Dünkirchen (Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = step >= 15
          ? 'Piazzaforte costiera settentrionale tenuta dal Vizeadm. Friedrich Frisius dal settembre 1944 al 9 maggio 1945 per negare agli Alleati l\'uso dello scalo sullo Stretto di Dover.'
          : 'Conquistata nel giugno 1940 al termine dell\'Operazione Dynamo e fortificata come caposaldo dell\'Atlantikwall sullo Stretto di Dover.';
      }
      break;

    case 'lorient':
      if (step >= 19) {
        nation = 'Francia (Marine Nationale — Base Sottomarina Keroman)';
        historicalName = 'Base Navale e Sottomarina di Lorient-Keroman (Marine Nationale)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Base operativa dei sommergibili della Marine Nationale nei bunker corazzati di Keroman (Base Ingénieur Général Stocker).';
      } else if (step >= 18) {
        nation = 'Francia (Marine Nationale — Resa Sacca 10 Maggio 1945)';
        historicalName = 'Arsenale & Base di Lorient-Keroman (Liberata — 10 Maggio 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 10 maggio 1945 la guarnigione tedesca della Festung Lorient (Gen. Fahrmbacher) si arrende alle truppe franco-americane; i bunker di Keroman passano alla Marine Nationale francese (Base Ingénieur Général Stocker).';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        historicalName = 'Kriegsmarine U-Boot-Stützpunkt Keroman (Lorient)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Occupata nel giugno 1940; sede del comando supremo dei sommergibili (BdU) dell\'ammiraglio Karl Dönitz e del colossale complesso di bunker sottomarini Keroman I, II e III.';
      }
      break;

    case 'cherbourg':
      if (step >= 18) {
        nation = 'Francia (Marine Nationale — Arsenale della Manica)';
        historicalName = 'Port Militaire de Cherbourg (Marine Nationale — Dopoguerra)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Restituito all\'amministrazione marittima francese dopo la fase logistica alleata (SHAEF/ETOUSA), l\'arsenale militare di Cherbourg riprende il presidio della Manica.';
      } else if (step >= 14) {
        nation = 'Stati Uniti / Alleati (1ª Armata USA)';
        historicalName = 'Cherbourg Naval Base (Liberata il 27 Giugno 1944 — First U.S. Army)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 27 giugno 1944, dopo aspri combattimenti casa per casa e l\'espugnazione dei forti costieri, la 1ª Armata USA del generale Omar Bradley ottiene la resa della Festung Cherbourg e del generale Karl-Wilhelm von Schlieben. Il porto d\'acque profonde viene rapidamente ripristinato dai genieri alleati per rifornire la testa di ponte e l\'avanzata in Francia.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        historicalName = 'Seeverteidigung Cherbourg (Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Base navale della Manica occupata dalla Kriegsmarine; scalo per flottiglie di motosiluranti d\'assalto (S-Boot) e pesanti batterie costiere d\'interdizione marittima.';
      }
      break;

    case 'toulon':
      if (step >= 35) {
        nation = 'Francia (Marine Nationale — Flotte de Méditerranée · Ve République)';
        historicalName = 'Grand Arsenal de Toulon (Marine Nationale — Cinquième République)';
        strokeColor = '#1d5bc4';
        fillColor = '#0b2866';
        description = 'Principale base navale mediterranea e sede della squadra d\'alto mare e dei futuri sottomarini nucleari francesi a Tolone.';
      } else if (step >= 18) {
        nation = 'Francia (Marine Nationale — Escadre de la Méditerranée)';
        historicalName = 'Grand Arsenal de Toulon (Marine Nationale — Quatrième République)';
        strokeColor = '#1d5bc4';
        fillColor = '#0b2866';
        description = 'Principale base navale mediterranea della Marine Nationale nel dopoguerra, sede dei lavori di recupero e bonifica della rada dopo l\'autoaffondamento del 1942.';
      } else if (step >= 15) {
        nation = 'Francia / Alleati (1ère Armée Française)';
        historicalName = 'Grand Arsenal de Toulon (Liberazione della Provenza — 26-28 Agosto 1944)';
        strokeColor = '#1d5bc4';
        fillColor = '#0b2866';
        description = 'A seguito dello sbarco dell\'Operazione Dragoon, il 26-28 agosto 1944 la 1ère Armée française del generale Jean de Lattre de Tassigny (3ª Divisione di Fanteria Algerina e 1ª Divisione Corazzata) espugna Tolone catturando la guarnigione tedesca dell\'Ammiraglio Heinrich Ruhfus. La rada e i bacini dell\'arsenale tornano alla Marine Nationale della Francia Libera, fungendo da primario hub logistico per le operazioni alleate nel Mediterraneo.';
      } else if (step >= 11) {
        nation = 'Francia (Flotta Autoaffondata) / Occupazione Asse';
        historicalName = 'Arsenale di Tolone (Autoaffondamento della Flotta Francese — 27 Novembre 1942)';
        strokeColor = '#505357';
        fillColor = '#1c1e20';
        description = 'A seguito dell\'invasione tedesca della Zona libera (Operazione Anton) e dell\'assalto dei panzer del Kampfgruppe von Broich all\'arsenale (Operazione Lila), la Marine Nationale autoaffonda nel porto 77 unità da guerra (3 corazzate, 7 incrociatori, 32 cacciatorpediniere e 16 sommergibili) per impedirne la cattura da parte dell\'Asse.';
      } else if (step >= 6) {
        nation = 'Francia di Vichy';
        historicalName = 'Arsenale Navale di Tolone (Forces de Haute Mer — Vichy)';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
        description = 'Cuore della flotta d\'alto mare della Francia di Vichy nell\'armistizio; sede delle maggiori unità da battaglia (Strasbourg, Dunkerque, Algérie) nella Zona Libera.';
      }
      break;

    case 'mers_el_kebir':
      if (step >= 45) {
        nation = 'Algeria (Base Navale di Mers-el-Kébir · Evacuazione Francese Feb 1968)';
        historicalName = 'Base Navale di Mers-el-Kébir (Restituita all\'Algeria — Febbraio 1968)';
        strokeColor = '#2e8b57';
        fillColor = '#12291c';
        description = 'Nel gennaio–febbraio 1968 la Francia completa anticipatamente lo sgombero della base aeronavale di Mers-el-Kébir consegnandola alla Marina Nazionale Algerina (ANP) del Presidente Houari Boumédiène.';
      } else if (step >= 39) {
        nation = 'Francia (Concessione Militare in Algeria Indipendente)';
        historicalName = 'Base Navale di Mers-el-Kébir (Concessione Francese ex Accordi di Évian · fino al 1968)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Nonostante l\'indipendenza dell\'Algeria (3–5 luglio 1962), gli Accordi di Évian concedono alla Francia l\'uso della base aeronavale strategica di Mers-el-Kébir fino al 1968 (unitamente ai poligoni sahariani di Reggane e In Ekker fino al 1966–1967).';
      } else if (step >= 11) {
        nation = 'Francia / Alleati (Operazione Torch)';
        historicalName = 'Base Navale di Mers-el-Kébir (Controllo Alleato / Torch)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo lo sbarco alleato a Orano (Operazione Torch) e il cessate il fuoco dell\'ammiraglio Darlan, la grande rada e base navale passa al servizio delle operazioni congiunte alleate nel Mediterraneo.';
      } else if (step >= 6) {
        nation = 'Francia di Vichy';
        historicalName = 'Base Navale di Mers-el-Kébir (Vichy / Op. Catapult)';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
        description = 'Base algerina della Marine Nationale rimasta sotto Vichy; teatro del drammatico attacco della Force H britannica il 3 luglio 1940 per impedire la consegna delle corazzate francesi all\'Asse.';
      }
      break;

    case 'bizerte':
      if (step >= 40) {
        nation = 'Repubblica di Tunisia (Marine Nationale Tunisienne · Evacuazione Francese 15 Ott 1963)';
        historicalName = 'Porto e Arsenale di Biserta (Restituito alla Tunisia — 15 Ottobre 1963)';
        strokeColor = '#c53030';
        fillColor = '#291414';
        description = 'Dopo la crisi di Biserta del luglio 1961, il 15 ottobre 1963 la Francia completa l\'evacuazione finale dell\'arsenale e della base aeronavale di Biserta trasferendola alla Repubblica di Tunisia di Habib Bourguiba.';
      } else if (step >= 33) {
        nation = 'Tunisia / Francia (Base Militare Francese a Biserta)';
        historicalName = 'Base Stratégique de Bizerte (Enclave Militare Francese in Tunisia Indipendente)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo l\'indipendenza tunisina del marzo 1956, la Francia conserva la base aeronavale di Biserta fino al sanguinoso scontro dell\'estate 1961 e all\'evacuazione finale nell\'ottobre 1963.';
      } else if (step >= 12) {
        nation = 'Francia / Alleati (Marine Nationale & Royal Navy)';
        historicalName = 'Piazzaforte Navale di Biserta (Liberata dagli Alleati — Maggio 1943)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 7 maggio 1943 le truppe del II Corpo d\'Armata USA entrano a Biserta; la base navale e l\'arsenale del lago interno tornano sotto bandiera alleata e vengono impiegati per allestire l\'Operazione Husky in Sicilia.';
      } else if (step >= 11) {
        nation = 'Germania / Asse (Kriegsmarine & Regia Marina)';
        historicalName = 'Piazzaforte Navale di Biserta (Testa di Ponte dell\'Asse in Tunisia)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Occupata fulmineamente a metà novembre 1942 dalle truppe italo-tedesche del generalleutnant Walther Nehring per costituire la testa di ponte navale e aerea dell\'Asse a protezione del Canale di Sicilia contro l\'avanzata alleata dall\'Algeria.';
      } else if (step >= 6) {
        nation = 'Francia di Vichy';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
        description = 'Piazzaforte navale e lago interno fortificato tunisino sotto l\'amministrazione di Vichy a controllo del Canale di Sicilia.';
      }
      break;

    case 'dakar_naval':
      if (step >= 11) {
        nation = 'Francia / Alleati (Accordo Boisson-Darlan)';
        historicalName = 'Base Navale di Dakar (Ralliement agli Alleati — 23 Novembre 1942)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 23 novembre 1942 il Governatore Boisson schiera l\'AOF con gli Alleati; la base atlantica di Dakar e la corazzata Richelieu vengono messe a disposizione delle rotte navali alleate.';
      } else if (step >= 6) {
        nation = 'Francia di Vichy';
        historicalName = 'Base Navale di Dakar (AOF — Vichy)';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
        description = 'Roccaforte di Vichy nell\'Africa Occidentale Francese con la corazzata Richelieu; respinse vittoriosamente il tentativo di sbarco anglo-gollista nel settembre 1940 (Operazione Menace).';
      }
      break;

    case 'fort_de_france_base':
      if (step >= 19) {
        nation = 'Francia (Marine Nationale — Forces Armées aux Antilles)';
        historicalName = 'Base Navale de Fort-de-France (Fort Saint-Louis — DOM Martinica)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Principale scalo navale francese dei Caraibi nel Dipartimento d\'Oltremare della Martinica a presidio delle Antille e del canale atlantico.';
      } else if (step >= 12) {
        nation = 'Francia / Alleati (CFLN — Henri Hoppenot)';
        historicalName = 'Base Navale di Fort-de-France (Ralliement CFLN — 14 Luglio 1943)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 14 luglio 1943 (Presa della Bastiglia), a seguito dell\'ammutinamento a Fort Desaix e dell\'accordo mediato con gli USA, l\'ammiraglio Robert rassegna i poteri a Henri Hoppenot (CFLN). Le 286 tonnellate d\'oro della Banca di Francia vengono sbloccate per lo sforzo bellico e la flotta (portaerei Béarn, incrociatore Émile Bertin) viene riarmata negli arsenali statunitensi per gli Alleati.';
      } else if (step >= 6) {
        nation = 'Francia di Vichy (Ammiraglio Georges Robert)';
        historicalName = 'Base Navale di Fort-de-France (Vichy — Custodia Oro Banque de France)';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
        description = 'Quartier generale dell\'Alto Commissario Georges Robert fedele a Vichy. La portaerei Béarn (con 106 aerei da combattimento americani), l\'incrociatore rapido Émile Bertin, l\'incrociatore Jeanne d\'Arc e 286 tonnellate d\'oro della Banque de France sono immobilizzati a Fort Desaix e sorvegliati a vista dalla U.S. Navy (Accordi Greenslade-Robert).';
      }
      break;

    case 'gotenhafen':
      displayName = step >= 17 || step < 5 ? 'Gdynia' : 'Gotenhafen (Gdynia)';
      if (step >= 32) {
        nation = 'Repubblica Popolare di Polonia (Marynarka Wojenna · Patto di Varsavia)';
        historicalName = 'Port Wojenny Gdynia (Marynarka Wojenna PRL — Baltico)';
        strokeColor = '#ad7e64';
        fillColor = '#241a15';
        description = 'Principale base navale della Marina Polacca (Marynarka Wojenna) nel Patto di Varsavia e grande porto cantieristico di Danzica–Gdynia sul Mar Baltico.';
      } else if (step >= 18) {
        nation = 'Polonia (Marynarka Wojenna — Porto del Baltico)';
        historicalName = step >= 21 ? 'Port Wojenny Gdynia (Repubblica di Polonia, 1948)' : 'Port Wojenny Gdynia (Ricostruzione Postbellica — Polonia)';
        strokeColor = '#ad7e64';
        fillColor = '#241a15';
        description = step >= 21
          ? 'Principale base navale della Marina Polacca (Marynarka Wojenna) e polo commerciale ricostruito lungo il litorale baltico di Danzica-Gdynia.'
          : 'Restaurata stabilmente come principale porto militare e commerciale della Repubblica di Polonia sul Mar Baltico dopo gli accordi di Potsdam.';
      } else if (step >= 17) {
        nation = 'Polonia / URSS (Liberata — 28 Marzo 1945)';
        historicalName = 'Port Wojenny Gdynia (Liberato — 2° Fronte Bielorusso, 28 Marzo 1945)';
        strokeColor = '#ad7e64';
        fillColor = '#241a15';
        description = 'Liberata il 28 marzo 1945 dalle truppe corazzate del 2° Fronte Bielorusso (Maresciallo Konstantin Rokossovskij) a seguito dell\'Offensiva della Pomerania Orientale; il porto militare e i bacini navali tornano sotto l\'autorità della Repubblica di Polonia e della Marynarka Wojenna.';
      } else if (step < 5) {
        nation = 'Polonia';
        historicalName = 'Port Wojenny Gdynia (Marynarka Wojenna)';
        strokeColor = '#d97736';
        fillColor = '#291810';
        description = 'Principale base navale e porto militare della Polonia sul Mar Baltico; base del cacciatorpediniere Wicher e del posamine Gryf fino all\'invasione del settembre 1939.';
      } else {
        nation = 'Germania (Kriegsmarine)';
        historicalName = 'Kriegsmarine-Hauptstützpunkt Gotenhafen (Ostsee)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Trasformata nel principale ancoraggio, centro addestramento e porto base per la flotta d\'alto mare della Kriegsmarine (Bismarck, Tirpitz, Lützow); capolinea delle evacuazioni di massa dell\'Operazione Hannibal.';
      }
      break;

    case 'pinsk_flotilla':
      if (step >= 15) {
        nation = 'URSS (Flottiglia del Dnepr)';
        historicalName = 'Base Fluviale di Pińsk (Liberata il 14 Luglio 1944 — Dneprovskaya Flotiliya)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Liberata il 14 luglio 1944 durante l\'Operazione Bagration dalla 61ª Armata sovietica e dai battelli d\'assalto della Flottiglia Fluviale del Dnepr, che sbarcano fanti di marina direttamente sulle banchine portuali eliminando il presidio della Wehrmacht.';
      } else if (step >= 9) {
        nation = 'Germania (Wehrmacht)';
        historicalName = 'Pińsk (Flusssicherungsflottille Pripjet — Wehrmacht)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Occupata dalla Wehrmacht nel luglio 1941 dopo l\'autoaffondamento dei battelli della flottiglia fluviale sovietica del Pripjat\'; presidiata dalla Wehrmacht per il pattugliamento anti-guerriglia delle paludi del Polesie.';
      } else if (step >= 5) {
        nation = 'URSS (Pinskaya Voennaya Flotiliya)';
        historicalName = 'Base Fluviale di Pińsk (Flottiglia Sovietica del Pripjat\' — URSS)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Costituita dall\'URSS nel 1939-1940 riarmando i monitori corazzati e i battelli fluviali polacchi catturati dopo l\'occupazione della Polonia orientale.';
      } else {
        nation = 'Polonia';
        strokeColor = '#d97736';
        fillColor = '#291810';
      }
      break;

    case 'constanta_naval_base':
      if (step >= 32) {
        nation = 'Romania (RPR / RSR · Flotta del Mar Nero · Patto di Varsavia)';
        historicalName = step >= 42
          ? 'Portul Militar Constanța (Repubblica Socialista di Romania — Mar Nero)'
          : 'Baza Navală Constanța (Repubblica Popolare Romena · Patto di Varsavia)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Principale base navale e porto petrolifero della Romania sul Mar Nero (dal 1965 Repubblica Socialista di Romania sotto Nicolae Ceaușescu).';
      } else if (step >= 20) {
        nation = 'Romania (RPR / URSS — Flotta del Mar Nero)';
        historicalName = step >= 21 ? 'Baza Navală Constanța (Repubblica Popolare Romena, 1948)' : 'Baza Navală Constanța (Repubblica Popolare Romena — 30 Dicembre 1947)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Con la proclamazione della Repubblica Popolare Romena (30 dicembre 1947), il porto militare di Costanza diviene scalo strategico del blocco sovietico sul Mar Nero e sede della flottiglia navale romena sotto controllo operativo sovietico.';
      } else if (step >= 15) {
        nation = 'Romania / Alleati (Marina Regală Română & Flotta Sovietica)';
        historicalName = 'Baza Navală Constanța (Passaggio agli Alleati — 29-30 Agosto 1944)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'A seguito del colpo di stato di Re Michele I del 23 agosto 1944 e dell\'ingresso della Romania nella coalizione alleata contro la Germania nazista, il 29-30 agosto 1944 i marinai della Marina Romena e le avanguardie della Flotta sovietica del Mar Nero prendono possesso della piazzaforte navale di Costanza cacciando la Kriegsmarine.';
      } else if (step >= 7) {
        nation = 'Romania (Asse / Marina Regală Română)';
        historicalName = 'Baza Navală Constanța (Asse — Marina Regală Română & Kriegsmarine)';
        strokeColor = '#c8a846';
        fillColor = '#292212';
        description = 'Principale base navale dell\'Asse sul Mar Nero occidentale; quartier generale della flotta romena e base per la 30ª Flottiglia U-Boot della Kriegsmarine (U-9, U-18, U-24) e motosiluranti italo-tedesche contro il naviglio sovietico.';
      } else {
        nation = 'Romania';
        strokeColor = '#c8a846';
        fillColor = '#292212';
      }
      break;

    case 'hanko':
      if (step < 6) {
        nation = 'Finlandia';
        historicalName = 'Hankoniemen rannikkotykistö (Finlandia)';
        strokeColor = '#86b0d9';
        fillColor = '#102434';
        description = 'Piazzaforte costiera e promontorio fortificato finlandese a sbarramento del Golfo di Finlandia.';
      } else if (step < 9) {
        nation = 'URSS';
        historicalName = 'Voenno-Morskaya Baza Khanko (Affitto Sovietico)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Base navale ottenuta in affitto per 30 anni dall\'URSS col Trattato di pace di Mosca (marzo 1940); difesa da oltre 25.000 marinai sovietici contro l\'assedio finlandese.';
      } else if (step < 16) {
        nation = 'Finlandia';
        historicalName = 'Hanko (Riconquistata dalla Finlandia - 2 Dicembre 1941)';
        strokeColor = '#86b0d9';
        fillColor = '#102434';
        description = 'Completamente evacuata dalla Marina Sovietica a fine novembre 1941 ed espugnata dalle truppe finlandesi il 2 dicembre 1941 durante la Guerra di Continuazione.';
      } else if (step >= 33) {
        nation = 'Finlandia (Merivoimat — Hanko)';
        historicalName = 'Hanko (Porto Militare e Navale della Repubblica di Finlandia)';
        strokeColor = '#86b0d9';
        fillColor = '#102434';
        description = 'Porto navale e strategico finlandese all\'imbocco del Golfo di Finlandia dopo la restituzione di Porkkala nel gennaio 1956.';
      } else {
        nation = 'Finlandia (Post-Armistizio di Mosca 1944)';
        historicalName = 'Hanko (Sovranità Finlandese — Affitto Sovietico Trasferito a Porkkala-Udd)';
        strokeColor = '#86b0d9';
        fillColor = '#102434';
        description = 'Con l\'Armistizio di Mosca (19 settembre 1944) e il Trattato di Parigi (1947), l\'URSS rinuncia a Hanko e la penisola resta finlandese, in cambio dell\'affitto cinquantennale della base navale di Porkkala-Udd alle porte di Helsinki (1944–1956).';
      }
      break;

    case 'massawa':
      if (step < 8) {
        nation = 'Italia (Regia Marina)';
        historicalName = 'Base Navale di Massaua (AOI / Mar Rosso)';
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
        description = 'Base principale del Comando Navale Africa Orientale Italiana della Regia Marina e della Flottiglia Sommergibili del Mar Rosso.';
      } else if (step < 18) {
        nation = 'Regno Unito (Royal Navy)';
        historicalName = 'Massawa Royal Naval Repair Yard (OETA)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Caduta in mano alle forze britanniche e del Commonwealth l\'8 aprile 1941 dopo l\'autoaffondamento delle navi italiane; riattivata dagli Alleati per la manutenzione navale nel Mar Rosso.';
      } else if (step >= 38) {
        nation = 'Impero d\'Etiopia (Imperial Ethiopian Navy — Provincia d\'Eritrea)';
        historicalName = 'Porto & Base Navale di Massaua (Imperial Ethiopian Navy · Nov 1962+)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = 'Dopo la dissoluzione della federazione e l\'annessione dell\'Eritrea come provincia etiopica (14 novembre 1962), Massaua è il principale porto e quartier generale della Marina Imperiale Etiopica sul Mar Rosso.';
      } else if (step >= 29) {
        nation = 'Etiopia / Eritrea (Imperial Ethiopian Navy — Federazione 1952)';
        historicalName = 'Porto & Base Navale di Massaua (Federazione Etiopia–Eritrea, Set 1952)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = 'Dal 15 settembre 1952, terminata l\'amministrazione britannica, Massaua passa alla Federazione di Etiopia ed Eritrea ospitando dal 1955 il quartier generale della Marina Imperiale Etiopica.';
      } else {
        nation = 'Regno Unito (BMA Eritrea — Royal Navy)';
        historicalName = 'Porto di Massawa (British Military Administration of Eritrea, 1945–1952)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Porto principale dell\'Eritrea sotto Amministrazione Militare Britannica (BMA) fino alla federazione con l\'Etiopia del 15 settembre 1952.';
      }
      break;

    case 'tobruk_naval':
      if (step < 8) {
        nation = 'Italia (Regia Marina)';
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
        description = 'Base navale avanzata della Regia Marina in Nordafrica, protetta dall\'incrociatore San Giorgio impiegato come fortezza galleggiante contraerea.';
      } else if (step < 10) {
        nation = 'Regno Unito / Commonwealth';
        historicalName = 'Piazzaforte Navale di Tobruk (Presidio Alleato)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Presa dagli Alleati nel gennaio 1941; presidiata dai leggendari "Topi di Tobruk" (9ª Divisione Australiana e truppe polacche/britanniche) durante 240 giorni d\'assedio italo-tedesco e liberata nel dicembre 1941 (Operazione Crusader).';
      } else if (step === 10) {
        nation = 'Italia / Asse (Panzerarmee Afrika)';
        historicalName = 'Piazzaforte Navale di Tobruk (Espugnata da Rommel — 21 Giugno 1942)';
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
        description = 'Espugnata il 21 giugno 1942 dalla Panzerarmee Afrika di Erwin Rommel con la cattura di 33.000 prigionieri alleati e immensi depositi di carburante e viveri; trasformata nella principale base logistica navale avanzata dell\'Asse per l\'offensiva su El Alamein.';
      } else if (step < 18) {
        nation = 'Regno Unito / Alleati (British 8th Army)';
        historicalName = 'Piazzaforte Navale di Tobruk (Riconquista Alleata — 13 Novembre 1942)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Riconquistata definitivamente il 13 novembre 1942 dall\'8ª Armata britannica del generale Montgomery dopo la disfatta italo-tedesca di El Alamein; riattivata immediatamente come porto logistico di sbarco rifornimenti per l\'inseguimento della Panzerarmee Afrika verso la Tripolitania.';
      } else if (step >= 47) {
        nation = 'Repubblica Araba Libica (Gheddafi — Basi Straniere Sgomberate Mar–Giu 1970)';
        historicalName = 'Porto di Tobruk & Base Aerea Gamal Abdel Nasser / Ex El Adem (Evacuazione Completa Mar 1970)';
        strokeColor = '#239e46';
        fillColor = '#14291a';
        description = 'Il 28 marzo 1970 il Regno Unito completa l\'evacuazione della base aerea di El Adem (ribattezzata Gamal Abdel Nasser) e del presidio navale di Tobruk; l\'11 giugno 1970 anche gli Stati Uniti lasciano Wheelus Air Base a Tripoli, consolidando la piena sovranità della Repubblica Araba Libica di Muʿammar Gheddafi.';
      } else if (step >= 46) {
        nation = 'Repubblica Araba Libica (Gheddafi — Negoziazione Evacuazione UK)';
        historicalName = 'Porto di Tobruk & Base RAF El Adem (Rivoluzione 1° Set 1969 · Sgombero Concordato)';
        strokeColor = '#239e46';
        fillColor = '#14291a';
        description = 'Dopo la rivoluzione del 1° settembre 1969 guidata da Muʿammar Gheddafi (LBY_1969), il Consiglio del Comando Rivoluzionario ottiene dal Regno Unito (dicembre 1969) l\'accordo per l\'evacuazione entro marzo 1970 della base aerea di El Adem e del presidio navale britannico a Tobruk.';
      } else if (step >= 28) {
        nation = 'Regno Unito di Libia / Presidio UK (Trattato 1953 · RAF El Adem)';
        historicalName = 'Porto di Tobruk & Base Aerea RAF El Adem (Regno di Libia — Re Idris I)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo l\'indipendenza del Regno di Libia (24 dicembre 1951) e il trattato anglo-libico del 1953, il Regno Unito mantiene installazioni militari a Tobruk e alla base RAF di El Adem fino alla rivoluzione del 1969.';
      } else {
        nation = 'Regno Unito (BMA Cyrenaica — Royal Navy)';
        historicalName = 'Porto di Tobruk (British Military Administration of Cyrenaica, 1945–1951)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Base avanzata britannica e scalo della British Military Administration in Cirenaica dopo il 1945 fino all\'indipendenza della Libia nel dicembre 1951.';
      }
      break;

    case 'odessa':
      if (step >= 14) {
        nation = 'URSS (Liberata il 10 Aprile 1944)';
        historicalName = 'Porto di Odessa (Città Eroe Liberata dal 3° Fronte Ucraino)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Liberata il 10 aprile 1944 dall\'Armata Rossa (3° Fronte Ucraino del generale Rodion Malinovskij) nell\'ambito dell\'offensiva Dniepr-Carpazi; il Governatorato di Transnistria collassa e il porto strategico viene reintegrato nella Flotta del Mar Nero per le operazioni verso la Romania.';
      } else if (step >= 9) {
        nation = 'Romania / Asse (Governatorato di Transnistria)';
        historicalName = 'Porto di Odessa (Amministrazione Civile-Militare Romena)';
        strokeColor = '#3488aa';
        fillColor = '#12242b';
        description = 'Caduta in mano all\'esercito romeno e tedesco il 16 ottobre 1941 dopo un eroico assedio sovietico di 73 giorni; trasformata nel centro di comando marittimo della Transnistria romena.';
      } else {
        nation = 'URSS';
        strokeColor = '#d9534f';
        fillColor = '#291212';
      }
      break;

    case 'sevastopol':
      if (step >= 14) {
        nation = 'URSS (Liberata il 9 Maggio 1944)';
        historicalName = 'Glavnaya Baza Chernomorskogo Flota — Sevastopol (Città Eroe Liberata)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Il 9 maggio 1944 l\'Armata Rossa (4° Fronte Ucraino del generale Fëdor Tolbuchin e Armata Costiera Indipendente) espugna la fortezza di Sebastopoli dopo aver espugnato il monte Sapun; il 12 maggio le ultime truppe della 17ª Armata tedesca e romena si arrendono a Capo Chersoneso, completando la liberazione della Crimea.';
      } else if (step >= 37) {
        nation = 'Repubblica Malgascia / Francia (Accordi Franco-Malgasci 1960)';
        historicalName = 'Base Navale di Diego-Suarez (Antsiranana — Base Strategica Marine Nationale in Madagascar)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo l\'indipendenza del Madagascar (26 giugno 1960), gli accordi di difesa franco-malgasci mantengono temporaneamente la presenza militare della Marine Nationale nella grande rada strategica di Diego-Suarez (Antsiranana).';
      } else if (step >= 10) {
        nation = 'Germania / Asse (Kriegsmarine)';
        historicalName = 'Sevastopol\' (Espugnata dall\'11ª Armata di Manstein — 4 Luglio 1942)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Espugnata il 4 luglio 1942 al termine dell\'Operazione Störfang dopo 250 giorni di assedio e il bombardamento dei giganteschi mortai Dora (800 mm) e Karl; presidiata dalla Kriegsmarine e da flottiglie motosiluranti italo-tedesche.';
      } else if (step === 9) {
        nation = 'URSS (Eroica Difesa sotto Assedio)';
        historicalName = 'Fortezza Navale di Sebastopoli (Assedio dell\'11ª Armata di Manstein)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Cinta d\'assedio dalle divisioni tedesche di von Manstein e dalle truppe romene dal 30 ottobre 1941; le fortificazioni Maxim Gorkij I e i marinai della Flotta del Mar Nero resistono strenuamente con rifornimenti via mare.';
      } else {
        nation = 'URSS';
        strokeColor = '#d9534f';
        fillColor = '#291212';
      }
      break;

    case 'singapore':
      if (step >= 48) {
        nation = 'Repubblica di Singapore (RSN & Forza ANZUK · Ritiro Far East Fleet 31 Ott 1971)';
        historicalName = 'Sembawang Naval Base — Repubblica di Singapore (ANZUK · Fine Comando Estremo Oriente UK)';
        strokeColor = '#c53030';
        fillColor = '#291414';
        description = 'Il 31 ottobre 1971 il Regno Unito scioglie ufficialmente il Far East Command ritirando la squadra permanente britannica da Sembawang (sostituito dall\'accordo difensivo ANZUK con Australia, Nuova Zelanda e Regno Unito accanto alla Marina di Singapore).';
      } else if (step >= 42) {
        nation = 'Repubblica di Singapore / Regno Unito (Far East Fleet)';
        historicalName = 'HMNB Singapore — Sembawang (Repubblica di Singapore Sovrana, 9 Ago 1965+)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo l\'indipendenza della Repubblica di Singapore dalla Malesia (9 agosto 1965), i cantieri di Sembawang ospitano la Far East Fleet britannica fino al ritiro programmato del 1971.';
      } else if (step >= 36) {
        nation = 'Regno Unito / Stato di Singapore (Difesa Britannica, 3 Giu 1959)';
        historicalName = 'HMNB Singapore — Sembawang Royal Navy Base (State of Singapore · Far East Fleet)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Principale roccaforte aeronavale della Far East Fleet britannica nello Stato autonomo di Singapore (autogoverno interno di Lee Kuan Yew dal 3 giugno 1959; difesa ed esteri restano sotto la Corona britannica).';
      } else if (step >= 21) {
        nation = 'Regno Unito (Crown Colony of Singapore — Emergenza Malese, Giugno 1948)';
        historicalName = 'HMNB Singapore — Sembawang Royal Navy Base (Emergenza Malese, Giugno 1948)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Principale roccaforte aeronavale della British Far East Fleet nella Colonia della Corona di Singapore; nel giugno 1948 diviene perno logistico e militare britannico con la proclamazione dello Stato d\'Emergenza in Malesia.';
      } else if (step >= 19) {
        nation = 'Regno Unito (Crown Colony of Singapore)';
        historicalName = 'HMNB Singapore — Sembawang Royal Navy Base (British Far East Fleet)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Principale roccaforte aeronavale britannica nel Sud-Est Asiatico nella Colonia della Corona separata di Singapore (bacini di carenaggio King George VI riattivati nel dopoguerra).';
      } else if (step >= 18) {
        nation = 'Regno Unito / SEAC (Admiral Lord Louis Mountbatten)';
        historicalName = 'HMNB Singapore (Resa Giapponese del 12 Settembre 1945 — SEAC HQ)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Liberata nell\'Operazione Zipper / Tiderace: il 12 settembre 1945 il generale Itagaki firma la resa delle armate giapponesi del Sud-Est Asiatico dinanzi all\'Ammiraglio Mountbatten al Municipal Building di Singapore.';
      } else if (step >= 37) {
        nation = 'Repubblica Malgascia / Francia (Accordi Franco-Malgasci 1960)';
        historicalName = 'Base Navale di Diego-Suarez (Antsiranana — Base Strategica Marine Nationale in Madagascar)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo l\'indipendenza del Madagascar (26 giugno 1960), gli accordi di difesa franco-malgasci mantengono temporaneamente la presenza militare della Marine Nationale nella grande rada strategica di Diego-Suarez (Antsiranana).';
      } else if (step >= 10) {
        nation = 'Giappone (Marina Imperiale)';
        historicalName = 'Shōnan-tō Kaigun Kichi (Ex-HMNB Singapore — Conquistata il 15 Febbraio 1942)';
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
        description = 'Caduta il 15 febbraio 1942 dopo la travolgente avanzata della 25ª Armata del Ten. Gen. Tomoyuki Yamashita lungo la Malesia; ribattezzata Shōnan-tō ("Luce del Sud") e divenuta il principale arsenale della Flotta di Spedizione Meridionale della Marina Imperiale Giapponese.';
      }
      break;

    case 'diego_suarez':
      if (step >= 6 && step < 10) {
        nation = 'Francia di Vichy';
        historicalName = 'Base Navale di Diego-Suarez (Madagascar — Vichy)';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
        description = 'Grande rada naturale del Madagascar settentrionale sotto il governatore Vichy Armand Annet, sorvegliata dalla Royal Navy per il timore di un suo utilizzo da parte dei sommergibili giapponesi.';
      } else if (step >= 37) {
        nation = 'Repubblica Malgascia / Francia (Accordi Franco-Malgasci 1960)';
        historicalName = 'Base Navale di Diego-Suarez (Antsiranana — Base Strategica Marine Nationale in Madagascar)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo l\'indipendenza del Madagascar (26 giugno 1960), gli accordi di difesa franco-malgasci mantengono temporaneamente la presenza militare della Marine Nationale nella grande rada strategica di Diego-Suarez (Antsiranana).';
      } else if (step >= 10) {
        nation = step >= 18 ? 'Francia (Marine Nationale — Madagascar)' : 'Regno Unito (Royal Navy — Op. Ironclad)';
        historicalName = step >= 18
          ? 'Base Navale di Diego-Suarez (Union Française — Madagascar)'
          : 'Diego-Suarez (Occupata dalla Royal Navy — Operazione Ironclad, 5-7 Maggio 1942)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = step >= 18
          ? 'Grande porto strategico francese sull\'Oceano Indiano a presidio del Canale del Mozambico nell\'ambito dell\'Unione Francese.'
          : 'Conquistata dalle forze anfibie britanniche (Operazione Ironclad, 5-7 maggio 1942) per negare le basi del Madagascar ai sommergibili della Marina Imperiale Giapponese (che il 30 maggio 1942 vi danneggiarono la corazzata HMS Ramillies con sottomarini tascabili).';
      }
      break;

    case 'saigon_naval':
      if (step >= 32) {
        nation = step >= 42
          ? 'Repubblica del Vietnam (RVN / VNN) & Stati Uniti (U.S. Navy / MACV)'
          : 'Repubblica del Vietnam (Việt Nam Cộng hòa · VNN)';
        historicalName = step >= 47
          ? 'Base Navale di Saigon (Repubblica del Vietnam — Guerra del Vietnam & Vietnamizzazione)'
          : 'Base Navale di Saigon (Repubblica del Vietnam — Marina Sudvietnamita VNN)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = step >= 47
          ? 'Principale scalo fluviale e navale della Repubblica del Vietnam (Vietnam del Sud) e comando navale congiunto VNN/US Navy durante il graduale disimpegno terrestre statunitense (1970–1971).'
          : 'Dopo gli Accordi di Ginevra (1954) e la proclamazione della Repubblica del Vietnam (1955), l\'arsenale di Saigon diviene il quartier generale della Marina della Repubblica del Vietnam e fulcro logistico navale USA nel Mekong.';
      } else if (step >= 18) {
        nation = step >= 23
          ? 'Stato del Vietnam (Quốc gia Việt Nam) & Unione Francese (FNEO)'
          : step >= 21
          ? 'Unione Francese (Marine Nationale / FNEO & CEFEO)'
          : 'Francia (Marine Nationale / CEFEO)';
        historicalName = step >= 27
          ? 'Arsenal de Saïgon (Capitale Stato del Vietnam · Consolidamento Linea de Lattre & MAAG — Giu 1951)'
          : step >= 26
          ? 'Arsenal de Saïgon (Capitale Stato del Vietnam · Accordi di Pau, MAAG USA & Gen. de Lattre — Dic 1950)'
          : step >= 25
          ? 'Arsenal de Saïgon (Capitale Stato del Vietnam · Aiuti USA MAAG & Conferenza di Pau — Giu 1950)'
          : step >= 23
          ? 'Arsenal de Saïgon (Capitale Stato del Vietnam & Comando FNEO — 14 Giugno 1949)'
          : step >= 22
          ? 'Arsenal de Saïgon (FNEO & Flottiglie Dinassaut — Dicembre 1948)'
          : step >= 21
          ? 'Arsenal de Saïgon (FNEO & Flottiglie Dinassaut — Giugno 1948)'
          : step >= 19
          ? 'Arsenal de Saïgon (Marine Nationale — Unione Francese)'
          : 'Base Navale di Saigon (Ritorno Francese & Resa Giapponese — Settembre 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = step >= 27
          ? 'Al 30 giugno 1951 Saigon e la Marina CEFEO sostengono con gli aiuti USA MAAG la difesa del Delta del Fiume Rosso (Linea de Lattre) dopo aver respinto le offensive Việt Minh a Vĩnh Yên, Mạo Khê e sul Fiume Đáy.'
          : step >= 26
          ? 'Al 31 dicembre 1950 Saigon consolida gli Accordi di Pau (nov-dic 1950) sotto il Primo Ministro Trần Văn Hữu e il nuovo Alto Commissario e Comandante Gen. Jean de Lattre de Tassigny (giunto il 17 dicembre): l\'Arsenale alimenta con gli aiuti USA MAAG le flottiglie Dinassaut nel Delta del Mekong e nel Tonchino.'
          : step >= 25
          ? 'Al 30 giugno 1950 Saigon è capitale dello Stato del Vietnam riconosciuto da USA e Regno Unito (PM Trần Văn Hữu): l\'Arsenale riceve i primi rifornimenti militari americani MAAG per le flottiglie fluviali Dinassaut impegnate nel delta contro Đồng Tháp Mười e U Minh.'
          : step >= 23
          ? 'Dal 14 giugno 1949 Saigon è capitale del nuovo Stato del Vietnam di Bảo Đại associato all\'Unione Francese (Accordi dell\'Eliseo e unificazione della Cocincina): l\'Arsenale resta la base principale della Marine Nationale/FNEO contro le zone Việt Minh nel Nam Bộ.'
          : step >= 22
          ? 'Al 31 dicembre 1948 l\'Arsenale di Saigon ospita il comando FNEO e le unità fluviali Dinassaut impegnate nel delta del Mekong contro i santuari Việt Minh del Đồng Tháp Mười e di Rừng U Minh, sotto l\'Alto Commissariato di Léon Pignon.'
          : step >= 21
          ? 'Al 30 giugno 1948 l\'Arsenale di Saigon è il quartier generale delle Forze Navali francesi in Estremo Oriente (FNEO) e delle divisioni navali d\'assalto fluviale (Dinassaut) impegnate contro i santuari Việt Minh del Đồng Tháp Mười e del delta del Mekong.'
          : step >= 19
          ? 'Principale base fluviale e marittima della Marine Nationale in Estremo Oriente a sostegno delle operazioni del CEFEO e delle forze anfibie fluviali (Dinassaut) nel delta del Mekong.'
          : 'Settembre 1945: sbarco delle forze britanniche del SEAC (Gen. Gracey) e dei reparti francesi del Gen. Leclerc, con resa della 38ª Armata e della Marina giapponese a Saigon.';
      } else if (step < 7) {
        nation = 'Francia';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
      } else if (step < 9) {
        nation = 'Francia di Vichy / Accordo con Tokyo';
        strokeColor = '#8d77a3';
        fillColor = '#241a29';
      } else {
        nation = 'Giappone (Marina Imperiale)';
        historicalName = 'Distretto Navale Occupato di Saigon (22ª Flottiglia Aerea IJN)';
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
        description = 'Interamente occupata dalle forze aeronavali giapponesi nel luglio 1941; base strategica di lancio per gli aerosiluranti G3M e G4M che affondarono le corazzate Prince of Wales e Repulse il 10 dicembre 1941.';
      }
      break;

    case 'hong_kong_naval':
      if (step >= 36) {
        nation = 'Regno Unito (Royal Navy — British Forces Hong Kong)';
        historicalName = 'HMS Tamar — Victoria Harbour (Quartier Generale Royal Navy Hong Kong)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo la chiusura dello storico arsenale navale nel 1959, la stazione terrestre HMS Tamar a Victoria Harbour resta il quartier generale della squadra pattugliatori e dragamine della Royal Navy a Hong Kong.';
      } else if (step >= 18) {
        nation = 'Regno Unito (Royal Navy / British Pacific Fleet)';
        historicalName = step >= 19
          ? 'HMS Tamar — Hong Kong Royal Naval Dockyard (Ricostruzione Postbellica)'
          : 'HMS Tamar — Hong Kong (Liberata dalla Royal Navy — 30 Agosto 1945)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Il 30 agosto 1945 la Task Force della British Pacific Fleet guidata dal contrammiraglio Sir Cecil Harcourt entra a Victoria Harbour ripristinando la base storica della Royal Navy.';
      } else if (step < 9) {
        nation = 'Regno Unito';
        historicalName = 'HMS Tamar / Hong Kong Royal Naval Station';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Base storica della China Station della Royal Navy con bacini di carenaggio e difese costiere su Hong Kong Island.';
      } else {
        nation = 'Giappone (Occupazione)';
        historicalName = 'Hong Kong (Occupazione Giapponese — Resa 25 Dicembre 1941)';
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
        description = 'Conquistata dalla 23ª Armata e dalla Marina Imperiale Giapponese il giorno di Natale 1941 ("Black Christmas") dopo 18 giorni di assedio ed eroica difesa della guarnigione britannica, canadese e indiana.';
      }
      break;

    case 'guam_naval':
      if (step < 9) {
        nation = 'USA';
        historicalName = 'Naval Station Guam (Apra Harbor)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Avamposto aeronavale statunitense e stazione idrovolanti Pan American Airways nelle Isole Marianne.';
      } else if (step >= 15) {
        nation = 'USA (Liberata)';
        historicalName = 'Naval Operating Base Guam (Apra Harbor & CINCPAC Forward HQ)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Riconquistata il 10 agosto 1944 dalla 3ª Divisione Marines e 77ª Fanteria USA, trasformata nella gigantesca base aeronavale avanzata della Pacific Fleet e quartier generale avanzato dell\'Ammiraglio Chester Nimitz.';
      } else {
        nation = 'Giappone (Occupazione)';
        historicalName = 'Omiya Jima (Occupata dalle Forze d\'Assalto IJN - 10 Dicembre 1941)';
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
        description = 'Espugnata dalle truppe speciali della Marina e dell\'Armata Imperiale Giapponese il 10 dicembre 1941 dopo un breve scontro con la guarnigione della US Navy e dei Marine.';
      }
      break;

    case 'cavite_manila':
      if (step >= 69) {
        nation = 'Filippine (Piena Sovranità · Subic Bay Evacuata 24 Nov 1992)';
        historicalName = 'Baia di Manila, Cavite & Ex Base Navale USA di Subic Bay (Evacuata 24 Nov 1992)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 24 novembre 1992 gli Stati Uniti completano il ritiro navale da Subic Bay (dopo Clark Air Base nel 1991), chiudendo quasi un secolo di basi militari permanenti USA nelle Filippine.';
      } else if (step >= 48) {
        nation = 'Filippine / Stati Uniti (Cessione Sangley Point 1 Set 1971 · Subic Bay U.S. Navy)';
        historicalName = 'Baia di Manila, Cavite & Base di Sangley Point (Restituita alle Filippine — 1 Set 1971)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 1° settembre 1971 gli Stati Uniti restituiscono formalmente la U.S. Naval Station Sangley Point alla Marina Filippina (la U.S. Navy mantiene i grandi cantieri di Subic Bay a Olongapo).';
      } else if (step >= 19) {
        nation = 'Filippine / Stati Uniti (Subic Bay & Sangley Point Agreement 1947)';
        historicalName = 'Baia di Manila, Cavite & Sangley Point (Repubblica delle Filippine / U.S. Navy)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo l\'indipendenza filippina (4 luglio 1946) e il Military Bases Agreement del marzo 1947, la Repubblica delle Filippine e gli Stati Uniti operano congiuntamente gli scali navali e aeronavali della Baia di Manila (Sangley Point e Cavite).';
      } else if (step >= 18) {
        nation = 'Stati Uniti / Commonwealth delle Filippine (Liberata)';
        historicalName = 'Manila Bay & Cavite Navy Yard (Ripristino USA / MacArthur — 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Sgomberata dai relitti della battaglia di Manila (febbraio-marzo 1945), la rada di Cavite e Corregidor tornano al pieno servizio delle flotte statunitensi e filippine.';
      } else if (step < 9) {
        nation = 'USA / Commonwealth Filippino';
        historicalName = 'Cavite Navy Yard & Corregidor (Manila Bay)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Quartier generale e arsenale della US Asiatic Fleet dell\'ammiraglio Thomas Hart a difesa dell\'ingresso della Baia di Manila.';
      } else if (step === 9) {
        nation = 'USA / Filippine (Sotto Assedio)';
        historicalName = 'Cavite Navy Yard distrutto / Ritiro a Bataan e Corregidor';
        strokeColor = '#d97736';
        fillColor = '#251b1b';
        description = 'Arsenale di Cavite distrutto dai raid aerei giapponesi il 10 dicembre 1941; le forze del Gen. MacArthur dichiarano Manila città aperta (26 dicembre) ripiegando nella penisola di Bataan e nella fortezza dell\'isola di Corregidor.';
      } else {
        nation = 'Giappone (Occupazione)';
        historicalName = 'Baia di Manila & Corregidor (Capitolazione USAFFE — 6 Maggio 1942)';
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
        description = 'Dopo la resa di Bataan (9 aprile 1942) e la capitolazione della fortezza insulare di Corregidor del Ten. Gen. Jonathan Wainwright (6 maggio 1942) alla 14ª Armata del Gen. Masaharu Homma, la Baia di Manila passa sotto il pieno controllo aeronavale giapponese.';
      }
      break;

    case 'kotor_naval_base':
      if (step >= 40) {
        nation = 'Jugoslavia (SFRJ / JRM — Non Allineata)';
        historicalName = 'Pomorska Baza Boka Kotorska (SFRJ — Jugoslovenska Ratna Mornarica)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Principale base e cantiere navale di Tivat nelle Bocche di Cattaro della Marina Militare della Repubblica Socialista Federativa di Jugoslavia (SFRJ).';
      } else if (step >= 21) {
        nation = 'Jugoslavia (FNRJ / JRM — Non Allineata dal 28 Giugno 1948)';
        historicalName = 'Pomorska Baza Boka Kotorska (FNRJ / Jugoslovenska Ratna Mornarica, 1948)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Principale ancoraggio naturale adriatico e cantiere navale di Tivat della Marina Militare Jugoslava (JRM), rimasta autonoma da Mosca dopo la rottura Tito-Stalin del 28 giugno 1948.';
      } else if (step >= 16) {
        nation = 'Jugoslavia (NOVJ — Bocche di Cattaro Liberate)';
        historicalName = 'Base Navale delle Bocche di Cattaro (Liberata — 21 Novembre 1944)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Liberata il 21 novembre 1944 dal 2° Corpo d\'Assalto partigiano; i cantieri navali di Tivat e la rada di Cattaro tornano all\'autorità della Jugoslavia Democratica Federale.';
      } else if (step >= 13) {
        nation = 'Germania (Kriegsmarine & Wehrmacht — Operazione Achse)';
        historicalName = 'Base Navale delle Bocche di Cattaro (Deutsches Marinekommando Kotor)';
        strokeColor = '#4a545c';
        fillColor = '#251b1b';
        description = 'Operazione Achse (settembre 1943): all\'indomani dell\'armistizio di Cassibile, la Wehrmacht e la Kriegsmarine disarmano il presidio italiano e occupano la piazzaforte e l\'idroscalo delle Bocche di Cattaro (Feldkommandantur Cetinje / Kotor).';
      } else if (step >= 8) {
        nation = 'Italia (Regia Marina)';
        historicalName = 'Comando Militare Marittimo delle Bocche di Cattaro (Regia Marina)';
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
        description = 'Occupata nell\'aprile 1941 dalla Regia Marina e annessa all\'Italia come Provincia di Cattaro (Governatorato di Dalmazia); base siluranti e idroscalo militare.';
      }
      break;

    case 'sibenik_naval_base':
      if (step >= 40) {
        nation = 'Jugoslavia (SFRJ / JRM — Non Allineata)';
        historicalName = 'Pomorska Baza Šibenik (SFRJ — Jugoslovenska Ratna Mornarica)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Base adriatica della Marina della Repubblica Socialista Federativa di Jugoslavia (SFRJ) in Dalmazia.';
      } else if (step >= 21) {
        nation = 'Jugoslavia (FNRJ / JRM — Non Allineata dal 28 Giugno 1948)';
        historicalName = 'Pomorska Baza Šibenik (FNRJ / Jugoslovenska Ratna Mornarica, 1948)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Base costiera della Flottiglia Torpediniere e Somergibili della Marina Popolare Jugoslava (JRM) in Dalmazia dopo la rottura con il Cominform.';
      } else if (step >= 16) {
        nation = 'Jugoslavia (NOVJ — Base Navale di Sebenico Liberata)';
        historicalName = 'Pomorska Baza Šibenik (Liberata — 3 Novembre 1944)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Liberata il 3 novembre 1944 dall\'8° Corpo d\'Armata della NOVJ durante la campagna di Dalmazia; diviene base operativa per la Marina partigiana jugoslava (Mornarica NOVJ).';
      } else if (step >= 13) {
        nation = 'Croazia (NDH) & Germania (Kriegsmarine)';
        historicalName = 'Pomorska Baza Šibenik (Hrvatska mornarica & Kriegsmarine)';
        strokeColor = '#7a5c58';
        fillColor = '#2b1414';
        description = 'Settembre 1943: con l\'armistizio italiano, Ante Pavelić dichiara l\'annessione della Dalmazia allo Stato Indipendente di Croazia (NDH); la base navale di Sebenico è presidiata congiuntamente da ustaša e Kriegsmarine.';
      } else if (step >= 8) {
        nation = 'Italia (Regia Marina)';
        historicalName = 'Comando Militare Marittimo di Sebenico (Regia Marina)';
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
        description = 'Aprile 1941: occupata dalla Regia Marina nel Governatorato della Dalmazia; base siluranti e idroscalo militare per il presidio dell\'Adriatico centrale.';
      }
      break;

    case 'salamis_naval_base':
      if (step >= 16) {
        nation = 'Grecia / Regno Unito (Alleati — Base Navale Liberata)';
        historicalName = 'Vafstathmos Salaminas (Liberata — Ottobre 1944)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Ottobre 1944: a seguito dell\'evacuazione della Wehrmacht e dell\'arrivo delle forze alleate, l\'arsenale e la base navale principale di Salamina tornano sotto il controllo della Regia Marina Greca e della Royal Navy.';
      } else if (step >= 8) {
        nation = 'Germania / Asse (Kriegsmarine)';
        historicalName = 'Kriegsmarine-Stützpunkt Salamis (Marinegruppenkommando Süd)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Occupata dalla Wehrmacht e dalla Kriegsmarine nell\'aprile 1941; base per flottiglie di scorta convogli e cacciasommergibili nell\'Egeo.';
      }
      break;

    case 'bergen_naval_base':
    case 'narvik_naval_base':
    case 'horten_karljohansvern_base':
      if (step >= 18) {
        nation = 'Norvegia (Kongelige Norske Marine)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        historicalName = `${base.historicalName} (Restaurata al Regno di Norvegia — Maggio 1945)`;
        description = 'Dopo la capitolazione tedesca in Norvegia l\'8 maggio 1945 (Operazione Doomsday), la base torna sotto la sovranità della Reale Marina Norvegese.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        if (base.id === 'bergen_naval_base') {
          historicalName = 'U-Boot-Stützpunkt Bergen (Kriegsmarine / U-Boot-Bunker Bruno)';
          description = 'Occupata dalla Kriegsmarine nell\'aprile 1940 e trasformata in una delle più importanti basi per sommergibili operanti nel Mare del Nord e nell\'Atlantico settentrionale.';
        } else if (base.id === 'narvik_naval_base') {
          historicalName = 'Seeverteidigung Narvik (Kriegsmarine)';
          description = 'Presidio navale artico tedesco a tutela del porto di carico del minerale di ferro e base d\'appoggio per la caccia ai convogli artici verso la Russia.';
        }
      }
      break;

    case 'den_helder':
      if (step >= 18) {
        nation = 'Paesi Bassi (Koninklijke Marine)';
        historicalName = 'Rijkswerf Willemsoord / Den Helder (Liberata — Maggio 1945)';
        strokeColor = '#d98c36';
        fillColor = '#291c10';
        description = 'Dopo la resa di Wageningen del 5 maggio 1945, la principale base navale olandese torna sotto il comando della Koninklijke Marine.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
      }
      break;

    case 'rotterdam_hoek':
      if (step >= 18) {
        nation = 'Paesi Bassi (Porto Commerciale & Navale Restaurato)';
        historicalName = 'Haven van Rotterdam & Hoek van Holland (Ricostruzione Paesi Bassi)';
        strokeColor = '#d98c36';
        fillColor = '#291c10';
        description = 'Liberato nel maggio 1945 alla resa della Festung Holland, il grande estuario della Mosa avvia lo sminamento e la ricostruzione portuale.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine — Festung Holland)';
        historicalName = 'Marinecomplex Rotterdam & Hoek van Holland (Festung Holland)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Complesso navale della Nieuwe Waterweg presidiato dalla Kriegsmarine; rimane isolato nella Festung Holland fino alla resa del 5 maggio 1945 a Wageningen.';
      }
      break;

    case 'vlissingen':
      if (step >= 16) {
        nation = 'Paesi Bassi / Regno Unito (Alleati — Liberazione della Schelda)';
        historicalName = 'Marinebasis Vlissingen (Liberata — Operazione Infatuate, Nov 1944)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Liberata l\'8 novembre 1944 dai Commandos britannici e dalla 52ª Divisione Lowland (Operazione Infatuate) durante la battaglia dell\'isola di Walcheren; lo sminamento della Schelda permette la riapertura del porto di Anversa.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Base navale occupata dalla Kriegsmarine a sbarramento della Schelda Occidentale e punto di appoggio per batterie costiere pesanti dell\'Atlantikwall.';
      }
      break;

    case 'zeebrugge':
      if (step >= 16) {
        nation = 'Belgio / Alleati (Liberazione delle Fiandre)';
        historicalName = 'Base Navale di Zeebrugge (Liberata — Autunno 1944)';
        strokeColor = '#7e6eb0';
        fillColor = '#1c1829';
        description = 'Liberata nell\'autunno 1944 dalle forze canadesi e britanniche durante la liberazione della costa fiamminga.';
      } else if (step >= 6) {
        nation = 'Germania (Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Base navale belga occupata dalla Kriegsmarine; scalo per flottiglie di dragamine e motosiluranti d\'assalto nel canale della Manica.';
      }
      break;

    case 'copenhagen_holmen_base':
      if (step >= 18) {
        nation = 'Danimarca (Søværnet — Flådestation Holmen Restaurata)';
        historicalName = 'Orlogsværftet & Flådestation Holmen (Liberata — Maggio 1945)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo la resa delle forze tedesche in Danimarca del 5 maggio 1945, la base navale di Holmen torna alla Marina Reale Danese.';
      } else if (step >= 6) {
        nation = 'Danimarca (Presidio Wehrmacht)';
        strokeColor = '#707478';
        fillColor = '#1e1e1e';
      }
      break;

    case 'taranto':
      if (step >= 19) {
        nation = 'Repubblica Italiana (Marina Militare)';
        historicalName = 'Arsenale e Base Navale di Taranto (Marina Militare Italiana — 1947)';
        strokeColor = '#3d8b5a';
        fillColor = '#14291b';
        description = 'Dopo l\'entrata in vigore del Trattato di Pace di Parigi (15 settembre 1947), la base navale di Taranto costituisce il principale polo mediterraneo della Marina Militare della Repubblica Italiana.';
      } else if (step >= 13) {
        nation = 'Regno Unito / Italia (Regno del Sud — Alleati)';
        historicalName = 'Arsenale e Base Navale di Taranto (Occupata dagli Alleati — Op. Slapstick, 9 Settembre 1943)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 9 settembre 1943 la 1ª Divisione Aviotrasportata britannica sbarca nel porto di Taranto senza incontrare resistenza; la base navale passa sotto il controllo alleato mentre le navi da battaglia della Regia Marina salpano per Malta in ottemperanza alle clausole dell\'armistizio.';
      } else {
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
      }
      break;

    case 'la_spezia':
      if (step >= 19) {
        nation = 'Repubblica Italiana (Marina Militare)';
        historicalName = 'Arsenale Marittimo della Spezia (Marina Militare Italiana — 1947)';
        strokeColor = '#3d8b5a';
        fillColor = '#14291b';
        description = 'Arsenale militare alto-tirrenico della Marina Militare Italiana impegnato nello sminamento costiero e nella riorganizzazione postbellica.';
      } else if (step >= 17) {
        nation = 'Italia / Alleati (CLNAI & 92ª Divisione Buffalo USA)';
        historicalName = 'Arsenale e Golfo di La Spezia (Liberato — 24-25 Aprile 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Il 24-25 aprile 1945 le formazioni partigiane della IV Zona Operativa ligure e i reparti della 92ª Divisione "Buffalo" dell\'US Army liberano La Spezia e l\'arsenale navale; le residue forze tedesche e della Xª Flottiglia MAS della RSI si arrendono o fuggono verso nord.';
      } else if (step >= 13) {
        nation = 'Germania (Wehrmacht — Occupazione Op. Achse)';
        historicalName = 'Arsenale di La Spezia (Occupazione Militare Tedesca — 9 Settembre 1943)';
        strokeColor = '#4a545c';
        fillColor = '#1e2124';
        description = 'All\'indomani dell\'annuncio dell\'armistizio, la flotta italiana dell\'ammiraglio Bergamini lascia precipitosamente La Spezia diretta all\'Asinara/Malta; l\'arsenale e la base navale vengono occupati dalla Wehrmacht.';
      } else {
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
      }
      break;

    case 'pola_naval':
      displayName = step >= 19 ? 'Pola / Pula' : 'Pola';
      if (step >= 40) {
        nation = 'Jugoslavia (SFRJ / JRM — Non Allineata)';
        historicalName = 'Vojnopomorska Baza Pula (SFRJ — Marina Militare Jugoslava)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Principale centro di addestramento e base navale istriana della Marina della Repubblica Socialista Federativa di Jugoslavia (SFRJ).';
      } else if (step >= 19) {
        nation = step >= 21 ? 'Jugoslavia (FNRJ / JRM — Non Allineata dal 28 Giugno 1948)' : 'Jugoslavia (JRM — Trattato di Parigi 15 Settembre 1947)';
        historicalName = 'Vojnopomorska Baza Pula (Cessione alla Jugoslavia — Settembre 1947)';
        strokeColor = '#336b56';
        fillColor = '#122b22';
        description = 'Il 15 settembre 1947, in attuazione del Trattato di Pace di Parigi e completato il grande esodo della popolazione italiana (piroscafo Toscana), le forze britanniche evacuano l\'enclave di Pola consegnando la base navale all\'Esercito e alla Marina Jugoslava.';
      } else if (step >= 18) {
        nation = 'Governo Militare Alleato (AMG — Enclave della Linea Morgan)';
        historicalName = 'Base Navale di Pola (Enclave AMG Anglo-Americana — Linea Morgan 1945)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dagli Accordi di Belgrado (9 giugno) e Duino (20 giugno 1945) alla ratifica del Trattato di Pace (15 settembre 1947), il porto e l\'arsenale di Pola costituiscono un\'enclave amministrata dal Governo Militare Alleato (AMG-VG).';
      } else if (step >= 13) {
        nation = 'Germania (OZAK — Occupazione Militare Wehrmacht)';
        historicalName = 'Base Navale di Pola (Operationszone Adriatisches Küstenland)';
        strokeColor = '#4a545c';
        fillColor = '#1e2124';
        description = 'La base navale di Pola in Istria viene occupata dai reparti della Wehrmacht e integrata nell\'Operationszone Adriatisches Küstenland sotto il controllo del Gauleiter Friedrich Rainer.';
      } else {
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
      }
      break;

    case 'leros_aegean':
      if (step >= 19) {
        nation = 'Grecia (Dodecaneso — Trattato di Parigi 1947)';
        historicalName = 'Base Navale di Lakki / Lero (Dodecaneso Unito al Regno di Grecia)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dal 1947 l\'ex base navale italiana di Portolago (Lakki) a Lero e l\'intero Dodecaneso passano alla sovranità del Regno di Grecia per effetto del Trattato di Pace con l\'Italia.';
      } else if (step >= 18) {
        nation = 'Regno Unito (BMA Dodecaneso — Resa di Simi 8 Maggio 1945)';
        historicalName = 'Portolago / Lero (Amministrazione Militare Britannica — BMA Dodecanese)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo la resa delle guarnigioni tedesche del Dodecaneso firmata sull\'isola di Simi l\'8 maggio 1945, la base navale di Lero è retta dall\'Amministrazione Militare Britannica in attesa dell\'unione alla Grecia.';
      } else if (step >= 14) {
        nation = 'Germania (Kriegsmarine & Wehrmacht — Festung Dodekanes)';
        historicalName = 'Base Navale di Portolago a Lero (Occupazione Tedesca — Festung Dodekanes)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Novembre 1943: a seguito della battaglia di Lero (Operazione Leopard), le truppe tedesche riconquistano l\'isola. La base navale di Portolago rimane un caposaldo isolato della Kriegsmarine nell\'Egeo (Festung Dodekanes) fino alla resa finale dell\'8 maggio 1945.';
      } else if (step >= 13) {
        nation = 'Regno Unito / Italia (Resistenza Mista Italo-Britannica nel Dodecaneso)';
        historicalName = 'Base Navale di Portolago a Lero (Battaglia del Dodecaneso, Settembre 1943)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'Dopo la caduta di Rodi a metà settembre, la formidabile base navale fortificata di Portolago a Lero e l\'isola di Samo resistono presidiate da guarnigioni congiunte della Regia Marina italiana (Amm. Luigi Mascherpa) e dell\'esercito britannico sotto i bombardamenti della Luftwaffe.';
      } else {
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
      }
      break;

    case 'sazan_naval_base':
      if (step >= 16) {
        nation = 'Albania (UNÇ — Isola di Saseno Liberata)';
        historicalName = 'Ishulli i Sazanit (Liberato dalle Forze Partigiane Albanesi)';
        strokeColor = '#a64d4d';
        fillColor = '#2b1414';
        description = 'Tardo autunno 1944: a seguito della ritirata del XXI. Gebirgs-Armeekorps tedesco dai Balcani e della liberazione di Valona, l\'isola di Saseno passa sotto il controllo dell\'Esercito di Liberazione Nazionale Albanese (UNÇ).';
      } else if (step >= 13) {
        nation = 'Germania (Wehrmacht — Occupazione Albania)';
        historicalName = 'Isola di Saseno (Occupazione Militare Tedesca dell\'Adriatico)';
        strokeColor = '#4a545c';
        fillColor = '#1e2124';
        description = 'Con l\'armistizio e l\'occupazione tedesca dell\'Albania, l\'avamposto navale di Saseno all\'imbocco della baia di Valona viene presidiato dalla Wehrmacht e dalla Kriegsmarine.';
      } else {
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
      }
      break;

    case 'augusta_messina':
      if (step >= 13) {
        nation = step >= 19
          ? 'Repubblica Italiana (Marina Militare — Augusta/Messina)'
          : 'Regno Unito / Italia (Sicilia — Base Logistica Mediterranea)';
        historicalName = step >= 19
          ? 'Base Navale di Augusta & Stretto di Messina (Repubblica Italiana — 1947)'
          : 'Piazzaforte dello Stretto e Base Navale di Augusta (Base Logistica Alleata)';
        strokeColor = step >= 19 ? '#3d8b5a' : '#3a82c4';
        fillColor = step >= 19 ? '#14291b' : '#152438';
        description = step >= 19
          ? 'Principale base navale siciliana della Marina Militare della Repubblica Italiana a presidio del Mediterraneo centrale.'
          : 'Con l\'evacuazione italo-tedesca di metà agosto 1943 e la cattura di Messina, l\'intera Sicilia e le basi navali dello Stretto e di Augusta operano sotto comando alleato per supportare la campagna d\'Italia.';
      } else if (step === 12) {
        nation = 'Regno Unito / Italia (Asse a Messina, Alleati ad Augusta)';
        historicalName = 'Piazzaforte dello Stretto e Base di Augusta (Occupata dall\'8ª Armata Britannica a Luglio 1943)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = 'A metà luglio 1943 la piazzaforte navale di Augusta viene conquistata intatta dall\'8ª Armata di Montgomery (13 luglio), mentre la base navale di Messina e le batterie dello Stretto restano presidiate dalle forze italo-tedesche per coprire l\'evacuazione in Calabria.';
      } else {
        strokeColor = '#6f7a3f';
        fillColor = '#1e2418';
      }
      break;

    case 'wilhelmshaven':
    case 'kiel':
    case 'helgoland':
      if (step >= 32) {
        nation = 'Repubblica Federale di Germania (Bundesmarine — NATO)';
        historicalName = base.id === 'helgoland'
          ? 'Helgoland (Repubblica Federale di Germania · Restituita dal UK 1° Mar 1952)'
          : base.id === 'kiel'
          ? 'Marinestützpunkt Kiel (Bundesmarine / RFT — Comando Baltico NATO)'
          : 'Marinestützpunkt Wilhelmshaven (Bundesmarine / RFT — Mare del Nord)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = base.id === 'helgoland'
          ? 'Restituita dalla Gran Bretagna alla Repubblica Federale di Germania il 1° marzo 1952 e ricostruita come avamposto marittimo tedesco-occidentale nel Mare del Nord.'
          : 'Principale base navale ricostruita della Bundesmarine nella Repubblica Federale di Germania all\'interno del dispositivo difensivo NATO (1955+).';
      } else if (step >= 18) {
        nation = step >= 21 ? 'Regno Unito (Royal Navy — Zona Britannica / Trizona)' : 'Regno Unito (Royal Navy — Zona d\'Occupazione Britannica)';
        historicalName = `${base.historicalName} (${step >= 21 ? 'Trizona Occidentale 1948' : 'Smantellamento Alleato — Zona Britannica'})`;
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = step >= 21
          ? 'Giugno 1948: porto nella zona d\'occupazione britannica integrata nella Trizona economica occidentale dopo lo smantellamento delle installazioni belliche.'
          : 'Maggio 1945 - 1947: base tedesca occupata dalla Royal Navy nella zona britannica per lo smantellamento degli impianti navali della Kriegsmarine (ad Helgoland detonazione delle fortificazioni nell\'aprile 1947).';
      } else {
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
      }
      break;

    case 'swinemunde':
      displayName = step >= 18 ? 'Świnoujście (ex-Swinemünde)' : 'Swinemünde';
      if (step >= 32) {
        nation = 'Repubblica Popolare di Polonia / Flotta Baltica URSS';
        historicalName = 'Porto Navale di Świnoujście (Polonia / Patto di Varsavia)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Porto strategico polacco sull\'estuario dell\'Oder utilizzato congiuntamente dalla Marynarka Wojenna e dalla Flotta Baltica sovietica.';
      } else if (step >= 18) {
        nation = 'Polonia / URSS (Świnoujście — Accordi di Potsdam)';
        historicalName = step >= 21 ? 'Świnoujście (Flotta Baltica URSS & Polonia — 1948)' : 'Świnoujście / Base Baltica (Amministrazione Polacca & Flotta Sovietica del Baltico)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Dal 1945 il porto di Swinemünde (Świnoujście) alla foce dell\'Oder è trasferito alla Polonia secondo la linea Oder-Neisse e ospita unità della Flotta Baltica sovietica e della marina polacca.';
      } else {
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
      }
      break;

    case 'kure':
    case 'yokosuka':
      if (step >= 29) {
        nation = base.id === 'yokosuka' ? 'Giappone (JMSDF) / Stati Uniti (U.S. Seventh Fleet)' : 'Giappone (Forza Marittima di Autodifesa — JMSDF)';
        historicalName = base.id === 'yokosuka'
          ? 'U.S. Fleet Activities Yokosuka & Base JMSDF (Post-Trattato di San Francisco 1952)'
          : 'Base Navale JMSDF di Kure (Distretto Marittimo di Kure · Sovranità Giapponese 1952+)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = base.id === 'yokosuka'
          ? 'Con l\'entrata in vigore del Trattato di Pace di San Francisco e del Trattato di Sicurezza USA-Giappone (28 aprile 1952), Yokosuka ospita congiuntamente la 7ª Flotta USA e la Forza Marittima di Autodifesa giapponese.'
          : 'Terminata l\'occupazione alleata BCOF il 28 aprile 1952, Kure torna alla piena sovranità giapponese quale sede di distretto regionale della Forza Marittima di Autodifesa (JMSDF).';
      } else if (step >= 18) {
        nation = base.id === 'yokosuka' ? 'Stati Uniti / SCAP (U.S. Navy)' : 'Commonwealth Britannico / SCAP (BCOF)';
        historicalName = base.id === 'yokosuka'
          ? 'U.S. Fleet Activities Yokosuka (Occupazione Alleata SCAP)'
          : 'Base Navale di Kure (British Commonwealth Occupation Force — SCAP)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = base.id === 'yokosuka'
          ? 'Dal settembre 1945 lo storico arsenale di Yokosuka nella Baia di Tokyo diventa la principale base navale avanzata della U.S. Navy nel Giappone occupato (SCAP).'
          : 'Ex arsenale della Marina Imperiale di Kure, posto dal 1945 sotto il presidio delle forze del Commonwealth Britannico (BCOF) e smilitarizzazione SCAP.';
      } else {
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
      }
      break;

    case 'ryojun_naval':
      displayName = step >= 32 ? 'Lüshunkou / Port Arthur (ex-Ryojun)' : step >= 18 ? 'Port Arthur / Lüshun (ex-Ryojun)' : 'Ryojun (Port Arthur)';
      if (step >= 32) {
        nation = 'Repubblica Popolare Cinese (Marina EPL — Flotta del Mare del Nord)';
        historicalName = 'Base Navale di Lüshunkou / Port Arthur (Restituita dall\'URSS 24–26 Maggio 1955)';
        strokeColor = '#c53030';
        fillColor = '#2d1212';
        description = 'Il 24–26 maggio 1955, in attuazione dell\'accordo sino-sovietico di Pechino del 12 ottobre 1954, l\'URSS completa il ritiro militare e restituisce integralmente la base navale di Port Arthur (Lüshunkou) alla Repubblica Popolare Cinese.';
      } else if (step >= 18) {
        nation = 'URSS (Flotta del Pacifico — Accordo Sino-Sovietico 1945)';
        historicalName = 'Voenno-Morskaja Baza Port-Artur (Base Navale Sovietica di Lüshun)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Dall\'agosto 1945 al maggio 1955 la rada fortificata di Port Arthur (Lüshunkou / ex-Ryojun) è sotto controllo della Flotta Sovietica del Pacifico (Trattati Sino-Sovietici 1945/1950 e proroga Corea del 1952 fino all\'accordo di ritiro del 12 ott 1954).';
      } else {
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
      }
      break;

    case 'trincomalee':
      if (step >= 34) {
        nation = 'Dominion di Ceylon (Royal Ceylon Navy — Sgombero UK 15 Ott 1957)';
        historicalName = 'Base Navale di Trincomalee (Royal Ceylon Navy · Cessione Britannica Ott 1957)';
        strokeColor = '#2e8b57';
        fillColor = '#12291c';
        description = 'Il 15 ottobre 1957, sotto il governo di S.W.R.D. Bandaranaike, il Regno Unito trasferisce integralmente la storica base navale di Trincomalee alla Royal Ceylon Navy, chiudendo l\'East Indies Station britannica.';
      } else if (step >= 21) {
        nation = 'Ceylon / Regno Unito (Defence Agreement, 4 Febbraio 1948)';
        historicalName = 'HMNB Trincomalee (East Indies Fleet — Commonwealth Defence Agreement 1948)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Con l\'indipendenza del Dominion di Ceylon (4 febbraio 1948), l\'Accordo di Difesa Anglo-Ceylonese mantiene a Trincomalee il quartier generale e la base navale della Royal Navy East Indies Fleet nell\'Oceano Indiano.';
      } else {
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
      }
      break;

    case 'alexandria':
      if (step >= 48) {
        nation = "Repubblica Araba d'Egitto (EGY — dal 2 Set 1971 · Pres. Anwar al-Sadat)";
        historicalName = "Porto Navale di Alessandria d'Egitto (Marina Egiziana & Flotta Mediterranea URSS · Suez Chiuso)";
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = "Dal 2 settembre 1971 (ridenominazione in Repubblica Araba d'Egitto), Alessandria rimane il perno della Marina Egiziana e degli attracchi logistici della 5ª Eskadra sovietica mentre il Canale di Suez resta chiuso.";
      } else if (step >= 47) {
        nation = 'Repubblica Araba Unita / Egitto (Pres. Anwar al-Sadat · Cessate il Fuoco Piano Rogers)';
        historicalName = 'Porto Navale di Alessandria d\'Egitto (Post-Nasser · 5ª Eskadra Sovietica & Suez Chiuso)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = 'Dopo il cessate il fuoco sul Canale di Suez (Piano Rogers, agosto 1970) e la morte di Nasser (28 settembre 1970), sotto il nuovo presidente Anwar al-Sadat Alessandria resta il perno della flotta RAU e degli attracchi navali sovietici nel Mediterraneo mentre Suez rimane chiuso.';
      } else if (step >= 46) {
        nation = 'Repubblica Araba Unita / Egitto (Guerra d\'Attrito 1969)';
        historicalName = 'Porto Navale di Alessandria d\'Egitto (Flotta RAU & Appoggio Sovietico · Suez Chiuso)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = 'Nel 1969, con il Canale di Suez chiuso e la Guerra d\'Attrito sul fronte del Sinai, Alessandria funge da principale base operativa e porto logistico della Marina Egiziana (RAU) e di rischieramento della Squadra Navale Sovietica del Mediterraneo (5ª Eskadra).';
      } else if (step >= 35) {
        nation = 'Repubblica Araba Unita / Egitto (Marina RAU)';
        historicalName = 'Porto Navale di Alessandria d\'Egitto (Repubblica Araba Unita — Ras el-Tin)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = 'Quartier generale della Marina Militare della Repubblica Araba Unita (RAU) nel Mediterraneo orientale sotto la presidenza di Gamal Abdel Nasser.';
      } else if (step >= 30) {
        nation = 'Repubblica d\'Egitto (Marina Egiziana)';
        historicalName = 'Porto Navale di Alessandria d\'Egitto (Repubblica d\'Egitto — 18 Giu 1953+)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = 'Con la proclamazione della Repubblica d\'Egitto (18 giugno 1953), Alessandria è la principale base navale della Marina Egiziana nel Mediterraneo.';
      } else if (step >= 19) {
        nation = 'Regno d\'Egitto (Regia Marina Egiziana — Evacuazione Britannica Marzo 1947)';
        historicalName = step >= 21
          ? 'Porto Navale di Alessandria d\'Egitto (Base Principale Regia Marina Egiziana, 1948)'
          : 'Porto Navale di Alessandria d\'Egitto (Post-Evacuazione Royal Navy, Marzo 1947)';
        strokeColor = '#3f6e49';
        fillColor = '#16291a';
        description = step >= 21
          ? 'Nel marzo 1947 la Royal Navy completa lo sgombero della base di Ras el-Tin concentrandosi nella Zona del Canale di Suez; dal maggio 1948 Alessandria è la base principale delle operazioni navali egiziane.'
          : 'Nel marzo 1947 le truppe britanniche e i comandi navali della Mediterranean Fleet evacuano Alessandria (caserma Mustapha Pasha e Ras el-Tin), lasciando il porto sotto piena autorità egiziana.';
      } else {
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
      }
      break;

    case 'varna_naval_base':
      if (step >= 32) {
        nation = 'Repubblica Popolare di Bulgaria (VMF · Patto di Varsavia)';
        historicalName = 'Morska Baza Varna (Repubblica Popolare di Bulgaria · Mar Nero)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Principale porto militare della Repubblica Popolare di Bulgaria sul Mar Nero nell\'ambito del Patto di Varsavia.';
      } else if (step >= 19) {
        nation = 'Repubblica Popolare di Bulgaria (VMS / Blocco Sovietico)';
        historicalName = 'Morska Baza Varna (Repubblica Popolare di Bulgaria — Georgi Dimitrov)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Dopo il referendum repubblicano (1946), il Trattato di Parigi (1947) e l\'allineamento al Cominform, la base di Varna ospita la Marina Popolare Bulgara e unità ausiliarie della Flotta Sovietica del Mar Nero.';
      } else if (step >= 15) {
        nation = 'Bulgaria / URSS (Armistizio di Mosca — Settembre 1944)';
        historicalName = 'Morska Baza Varna (Occupazione Flotta Sovietica del Mar Nero, 8 Settembre 1944)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'L\'8 settembre 1944 unità della Flotta del Mar Nero sovietica sbarcano a Varna e il giorno seguente il colpo di stato del Fronte Patriottico porta la Bulgaria nel campo alleato.';
      } else if (step >= 8) {
        nation = 'Bulgaria (Asse — Patto Tripartito)';
        historicalName = 'Morska Baza Varna (Asse — Base Costiera Mar Nero)';
        strokeColor = '#c8a846';
        fillColor = '#262115';
        description = 'Dopo l\'adesione al Patto Tripartito (1° marzo 1941), Varna diviene base di supporto logistico navale e scorta convogli tedeschi e bulgari nel Mar Nero.';
      } else {
        strokeColor = '#86b0d9';
        fillColor = '#102434';
      }
      break;

    case 'haifa_naval':
      if (step >= 21) {
        nation = 'Stato di Israele (Heyl HaYam — Evacuazione Britannica 30 Giugno 1948)';
        historicalName = 'Porto Navale di Haifa (Stato di Israele — Sgombero Finale Royal Navy, 30 Giugno 1948)';
        strokeColor = '#2b7bb9';
        fillColor = '#102438';
        description = 'Dopo la conquista ebraica della città (21-22 aprile 1948) e il mantenimento temporaneo dell\'enclave portuale britannica per l\'imbarco dei reparti in ritirata, il 30 giugno 1948 le ultime forze britanniche lasciano l\'enclave di Haifa che passa alla neonata Marina Israeliana.';
      } else {
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
      }
      break;

    case 'aden_naval':
      strokeColor = '#5aa0c2';
      fillColor = '#102434';
      if (step >= 47) {
        nation = 'Repubblica Democratica Popolare dello Yemen (PDRY — Costituzione 30 Nov 1970)';
        historicalName = 'Porto di Aden (Capitale PDRY · Supporto al PFLOAG nel Dhofar & Accesso Navale URSS)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Con la Costituzione socialista del 30 novembre 1970 il paese diviene Repubblica Democratica Popolare dello Yemen (PDRY); lo storico scalo imperiale di Aden ospita unità sovietiche e funge da retrovia per il fronte PFLOAG nel Dhofar omanita.';
      } else if (step >= 44) {
        nation = 'Repubblica Popolare dello Yemen Meridionale (PRSY — Indipendenza 30 Nov 1967)';
        historicalName = 'Porto di Aden (Capitale Yemen Meridionale — Evacuazione Britannica 29 Nov 1967)';
        strokeColor = '#d9534f';
        fillColor = '#291212';
        description = 'Il 29–30 novembre 1967 le ultime truppe britanniche evacuano Aden e nasce la Repubblica Popolare dello Yemen Meridionale (PRSY), guidata dal Fronte di Liberazione Nazionale (NLF).';
      } else if (step >= 19) {
        nation = 'Regno Unito (Colonia della Corona di Aden — Royal Navy)';
        historicalName = step >= 21 ? 'Aden Naval Station (Hub Mar Rosso / Golfo Persico, 1948)' : 'Aden Naval Station (Rotte Imperiali Postbelliche)';
        description = 'Dopo l\'indipendenza di India, Pakistan e Birmania (1947–48), Aden accresce il proprio peso strategico quale bastione britannico a guardia del Mar Rosso e dei giacimenti del Golfo Persico.';
      }
      break;

    case 'antwerpen_naval':
      if (step >= 15) {
        nation = step >= 18 ? 'Belgio (Porto Liberato — Benelux)' : 'Belgio / Alleati (SHAEF — Principale Porto Logistico Occidentale)';
        historicalName = step >= 18
          ? 'Porto di Anversa / Antwerpen (Regno del Belgio — Unione Doganale Benelux)'
          : 'Port of Antwerp (Liberata 4 Settembre 1944 — Nodo Logistico SHAEF)';
        strokeColor = '#3a82c4';
        fillColor = '#152438';
        description = step >= 18
          ? 'Principale scalo marittimo del Belgio e del Benelux nella ricostruzione economica dell\'Europa occidentale (1945–1948).'
          : 'Catturata intatta dall\'11ª Divisione Corazzata britannica il 4 settembre 1944 e sbloccata dopo la battaglia della Schelda (novembre 1944); diviene il polmone logistico vitale per gli eserciti alleati verso il Reno nonostante i bombardamenti V-1 e V-2.';
      } else if (step >= 6) {
        nation = 'Germania (Militärverwaltung in Belgien)';
        historicalName = 'Hafen Antwerpen (Occupazione Wehrmacht / Kriegsmarine)';
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
        description = 'Sotto occupazione militare tedesca dal maggio 1940 al settembre 1944; i suoi cantieri servono per riparazioni navali e allestimento chiatte nella Manica.';
      } else {
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
      }
      break;

    case 'murmansk_naval':
      strokeColor = '#d9534f';
      fillColor = '#291212';
      if (step >= 32) {
        nation = 'URSS (Flotta del Nord — Severomorsk / Murmansk)';
        historicalName = 'Porto Artico & Quartier Generale Flotta del Nord — Murmansk / Severomorsk';
        description = 'Principale bastione artico strategico della Flotta del Nord sovietica (sommergibili nucleari e scorte artiche) sul Mare di Barents.';
      } else if (step >= 9 && step < 18) {
        nation = 'URSS (Flotta del Nord — Terminale Convogli Artici Lend-Lease)';
        historicalName = 'Porto Artico di Murmansk (Terminale Convogli PQ / JW Alleati)';
        description = 'Terminale chiave dei convogli artici britannici e statunitensi (Lend-Lease) sotto attacco continuo della Luftwaffe e degli U-Boot dal Nord della Norvegia; mai espugnata dai tedeschi nonostante l\'Operazione Silberfuchs.';
      } else if (step >= 18) {
        nation = 'URSS (Flotta del Nord — Bastione Artico Postbellico)';
        historicalName = step >= 21 ? 'Porto Strategico & Base Flotta del Nord — Murmansk (1948)' : 'Porto di Murmansk (Ricostruzione Postbellica URSS)';
      }
      break;

    case 'shanghai_naval':
      if (step >= 23) {
        nation = 'Repubblica Popolare Cinese (Marina dell\'EPL — Flotta del Mare Orientale)';
        historicalName = 'Porto & Base Navale di Shanghai (RPC / Flotta del Mare Orientale — 27 Mag 1949+)';
        strokeColor = '#c53030';
        fillColor = '#2d1212';
        description = 'Conquistata dall\'Esercito Popolare di Liberazione il 27 maggio 1949, Shanghai diviene il maggiore porto industriale della Repubblica Popolare Cinese e base chiave dei cantieri Jiangnan per la Flotta del Mare Orientale dell\'EPL.';
      } else if (step >= 18) {
        nation = 'Repubblica di Cina / U.S. Seventh Fleet';
        historicalName = step >= 21 ? 'Porto di Shanghai (Repubblica di Cina — Crisi Guerra Civile, 1948)' : 'Porto di Shanghai (Resa Giapponese — Presidio Navale KMT & U.S. Navy)';
        strokeColor = '#3d6c96';
        fillColor = '#152438';
        description = step >= 21
          ? 'Principale porto commerciale della Repubblica di Cina nazionalista e ancoraggio avanzato della 7ª Flotta USA alla vigilia dell\'avanzata dell\'EPL verso lo Yangtze.'
          : 'Con la resa giapponese del settembre 1945 Shanghai torna sotto sovranità cinese e ospita il comando avanzato della U.S. Seventh Fleet.';
      } else if (step >= 2) {
        nation = 'Giappone (Impero Giapponese / China Area Fleet)';
        historicalName = 'Base Navale Giapponese di Shanghai (Shina Hōmen Kantai HQ)';
        strokeColor = '#b33d4a';
        fillColor = '#2b1414';
        description = 'Catturata dall\'Impero Giapponese dopo la battaglia di Shanghai (novembre 1937); quartier generale della Flotta d\'Area Cinese della Marina Imperiale Giapponese.';
      } else {
        strokeColor = '#3d6c96';
        fillColor = '#152438';
      }
      break;

    case 'szczecin_naval':
      displayName = step >= 18 ? 'Szczecin (ex-Stettin)' : 'Stettin';
      if (step >= 32) {
        nation = 'Repubblica Popolare di Polonia (Porto Baltico Occidentale)';
        historicalName = 'Port Szczecin (Repubblica Popolare di Polonia)';
        strokeColor = '#ad7e64';
        fillColor = '#241a15';
        description = 'Maggiore porto commerciale e cantieristico occidentale della Repubblica Popolare di Polonia lungo la Linea Oder–Neisse.';
      } else if (step >= 17) {
        nation = step >= 18 ? 'Polonia / URSS (Linea Oder-Neisse — Accordi di Potsdam)' : 'URSS (2° Fronte Bielorusso — 26 Aprile 1945)';
        historicalName = step >= 18 ? 'Port Szczecin (Repubblica di Polonia & Flotta Baltica Sovietica)' : 'Stettin (Espugnata dall\'Armata Rossa — Aprile 1945)';
        strokeColor = '#ad7e64';
        fillColor = '#241a15';
        description = step >= 18
          ? 'Trasferita alla Polonia dagli Accordi di Potsdam (1945) all\'ovest dell\'estuario dell\'Oder, diviene il maggiore porto occidentale della Repubblica di Polonia.'
          : 'Espugnata dalle forze del 2° Fronte Bielorusso sovietico il 26 aprile 1945.';
      } else {
        strokeColor = '#8b8f94';
        fillColor = '#251b1b';
      }
      break;

    case 'kronstadt':
    case 'polyarny':
    case 'vladivostok':
      strokeColor = '#d9534f';
      fillColor = '#291212';
      break;

    case 'base_beta_galapagos':
      if (step >= 10) {
        nation = 'USA / Ecuador';
        historicalName = 'Base Beta — Seymour Army Airfield (Baltra, Galápagos)';
        description = 'Presidio aeronavale della Sixth Air Force e US Navy istituito nel 1942: bombardieri B-17, B-24 e idrovolanti PBY Catalina pattugliano il Pacifico orientale a protezione dell\'accesso occidentale al Canale di Panama contro sommergibili dell\'Asse.';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
      } else {
        nation = 'Ecuador';
        historicalName = 'Isla Seymour Sur / Baltra (Isole Galápagos)';
        description = 'Territorio insulare sovrano dell\'Ecuador nell\'Oceano Pacifico; prima degli accordi panamericani del 1942 non ospita installazioni militari permanenti.';
        strokeColor = '#b59e5b';
        fillColor = '#211e15';
      }
      break;

    case 'hvalfjordur_base':
      if (base.getDynamicStatus) {
        return base.getDynamicStatus(step);
      }
      break;

    case 'ceuta_naval_base':
      if (step === 0) {
        nation = 'Seconda Repubblica Spagnola';
        historicalName = 'Comandancia Militar y Base Naval de Ceuta';
        description = 'Piazzaforte sovrana spagnola sulla riva sud dello Stretto di Gibilterra, guarnita dal II Tercio de la Legión e dai Regulares de Ceuta sotto autorità repubblicana.';
      } else if (step <= 2) {
        nation = 'Spagna Nazionalista (Bando Nacional)';
        historicalName = 'Base Naval de Ceuta (Paso del Estrecho & Convoy de la Victoria)';
        description = 'Insorta nel luglio 1936 sotto il Ten. Col. Yagüe; testa di ponte del Convoy de la Victoria (5 agosto 1936) e perno del passaggio dell\'Ejército de África in Andalusia.';
      } else if (step >= 6 && step <= 13) {
        nation = 'Estado Español (Non Belligeranza)';
        historicalName = step >= 11 ? 'Base Naval de Ceuta (Allerta Stretto Post-Torch)' : 'Base Naval de Ceuta (Batterie Monte Hacho & Tangeri)';
        description = step >= 11
          ? 'Batterie costiere di Monte Hacho in stato di massima allerta davanti ai convogli alleati dell\'Operazione Torch sullo Stretto di Gibilterra.'
          : 'Base d\'appoggio spagnola per l\'occupazione militare di Tangeri (giugno 1940) e caposaldo delle batterie di Monte Hacho nei piani Operación Felix.';
      } else if (step >= 33) {
        nation = 'Estado Español (Plaza de Soberanía de Ceuta)';
        historicalName = 'Base Naval y Plaza de Soberanía de Ceuta (Estrecho de Gibraltar)';
        description = 'Plaza de Soberanía spagnola sullo Stretto di Gibilterra, distinta dal Regno del Marocco indipendente dal 1956.';
      } else if (step >= 18) {
        nation = 'Estado Español (Neutralità Postbellica)';
        historicalName = step >= 19 ? 'Base Naval y Plaza de Soberanía de Ceuta (Estrecho)' : 'Base Naval de Ceuta (Smobilitazione Post-1945)';
        description = 'Porto militare e Plaza de Soberanía spagnola sullo Stretto di Gibilterra nel secondo dopoguerra, distinto giuridicamente dal Protettorato marocchino.';
      }
      strokeColor = '#96999c';
      fillColor = '#1d2124';
      break;

    case 'melilla_naval_base':
      if (step === 0) {
        nation = 'Seconda Repubblica Spagnola';
        historicalName = 'Plaza de Soberanía y Puerto Militar de Melilla';
        description = 'Piazzaforte sovrana nel Rif orientale e terminale ferroviario delle miniere di ferro di Uixán (Minas del Rif) alla vigilia dell\'Alzamiento.';
      } else if (step <= 2) {
        nation = 'Spagna Nazionalista (Bando Nacional)';
        historicalName = 'Melilla (Cuna del Alzamiento 17 Luglio 1936 & Porto del Rif)';
        description = 'Prima guarnigione ad insorgere alle ore 17:00 del 17 luglio 1936; centro logistico d\'imbarco dei Regulares del Kert e del minerale di ferro per l\'industria bellica franchista.';
      } else if (step >= 6 && step <= 13) {
        nation = 'Estado Español (Non Belligeranza)';
        historicalName = step >= 11 ? 'Porto Militare di Melilla (Allerta Moulouya Post-Torch)' : 'Porto Militare e Idroscalo Mar Chica di Melilla';
        description = step >= 11
          ? 'Piazzaforte del Rif orientale in allerta difensiva rispetto agli sbarchi anglo-americani a Orano (Operazione Torch, novembre 1942).'
          : 'Base navale e idroscalo sul Mar d\'Alborán a presidio della frontiera con l\'Algeria di Vichy ed esportazione del ferro del Gurugú.';
      } else if (step >= 33) {
        nation = 'Estado Español (Plaza de Soberanía de Melilla)';
        historicalName = 'Base Naval y Plaza de Soberanía de Melilla (Rif Oriental)';
        description = 'Plaza de Soberanía sovrana spagnola e porto minerario nel Rif orientale, distinta dal Regno del Marocco indipendente dal 1956.';
      } else if (step >= 18) {
        nation = 'Estado Español (Neutralità Postbellica)';
        historicalName = 'Base Naval y Plaza de Soberanía de Melilla (Rif Oriental)';
        description = 'Plaza de Soberanía sovrana spagnola e porto minerario delle Minas del Rif nel secondo dopoguerra (1945–1950).';
      }
      strokeColor = '#96999c';
      fillColor = '#1d2124';
      break;

    case 'karlskrona_naval_base':
      strokeColor = '#96999c';
      fillColor = '#1d2124';
      break;

    case 'halifax':
      if (step >= 18) {
        nation = step >= 23
          ? 'Dominion del Canada (NATO 4 Apr 1949 · Governo St. Laurent)'
          : step >= 22
          ? 'Dominion del Canada (Governo St. Laurent — RCN Atlantic Command)'
          : 'Dominion del Canada (Royal Canadian Navy)';
        historicalName = step >= 23
          ? 'HMC Dockyard Halifax (Perno Canadese NATO & Controllo Nordatlantico con Terranova — Giu 1949)'
          : step >= 22
          ? 'HMC Dockyard Halifax (RCN Atlantic Command & Vigilia NATO — Dicembre 1948)'
          : step >= 19
          ? 'HMC Dockyard Halifax (Smobilitazione Postbellica & Ricostruzione Atlantica)'
          : 'HMC Dockyard Halifax (Smobilitazione Flotta di Scorta Nordatlantica — 1945)';
        description = step >= 23
          ? 'Dopo l\'ingresso di Terranova e Labrador nella Confederazione canadese (31 marzo 1949) e la firma del Trattato del Nord Atlantico (4 aprile 1949), Halifax integra la difesa navale di St. John\'s e le scorte atlantiche della NATO.'
          : step >= 22
          ? 'Principale base navale atlantica del Canada sotto la portaerei leggera HMCS Magnificent (entrata in servizio nel 1948); coordina il controllo nordatlantico verso Terranova (Terms of Union 11 dic) e i negoziati difensivi del Patto Atlantico.'
          : 'Smobilitata la grande flotta di corvette e fregate del 1945, HMC Dockyard Halifax rimane il perno orientale della Royal Canadian Navy e della ricostruzione navale marittima del dopoguerra.';
      }
      strokeColor = '#5aa0c2';
      fillColor = '#102434';
      break;

    case 'pearl_harbor':
      if (step >= 18) {
        nation = 'Stati Uniti d\'America (U.S. Pacific Fleet — CINCPAC)';
        historicalName = step >= 23
          ? 'Pearl Harbor Naval Base (HQ CINCPAC — Deterrenza Pacifica & Crisi Cinese, Giu 1949)'
          : step >= 22
          ? 'Pearl Harbor Naval Base (HQ CINCPAC — Guerra Fredda & Deterrenza nel Pacifico, Dic 1948)'
          : step >= 19
          ? 'Pearl Harbor Naval Base (Quartier Generale U.S. Pacific Fleet — Dopoguerra)'
          : 'Pearl Harbor Naval Base (Vittoria nel Pacifico & Riconversione Postbellica — Settembre 1945)';
        description = step >= 23
          ? 'Al 30 giugno 1949 Pearl Harbor dirige il dispositivo navale USA nel Pacifico dopo la firma del Patto Atlantico, coordinando il rischieramento navale dal Mar Cinese Orientale (evacuazione di Qingdao/Shanghai) verso Giappone, Okinawa e Taiwan.'
          : step >= 22
          ? 'Quartier generale permanente della U.S. Pacific Fleet sotto il nuovo Unified Pacific Command (creato nel 1947), piattaforma logistica per l\'estremo oriente, il supporto a Operazione Sandstone (Enewetak 1948) e l\'evoluzione navale in Cina/Corea.'
          : 'Dopo aver diretto la campagna vittoriosa dal Pacifico centrale al Giappone, i cantieri navali di Pearl Harbor avviano la smobilitazione postbellica pur restando il fulcro della presenza navale statunitense nel Pacifico.';
      } else if (step === 9) {
        historicalName = 'Pearl Harbor Naval Base (Attacco del 7 Dicembre 1941 — Pacific Fleet HQ)';
      }
      strokeColor = '#3a82c4';
      fillColor = '#152438';
      break;

    case 'gibraltar':
      if (step >= 46) {
        nation = 'Regno Unito (GIB — Costituzione 30 Mag & Blocco Terrestre Spagnolo 8 Giu 1969)';
        historicalName = 'Piazzaforte Navale di Gibilterra (Royal Navy · Frontiera Chiusa da Madrid)';
        strokeColor = '#5aa0c2';
        fillColor = '#102434';
        description = 'Dopo la Costituzione del 30 maggio 1969 che garantisce l\'autogoverno interno sotto sovranità britannica, l\'8 giugno 1969 la Spagna chiude integralmente il confine di La Línea; la base aeronavale della Royal Navy rifornisce la Rocca interamente via mare e via aria.';
      } else if (step >= 23) {
        nation = 'Regno Unito (NATO Mediterranean Gateway)';
        historicalName = 'Piazzaforte Navale di Gibilterra (Royal Navy · Controllo Stretto NATO)';
      }
      strokeColor = '#5aa0c2';
      fillColor = '#102434';
      break;
  }

  return {
    displayName,
    nation,
    historicalName,
    theater,
    description,
    fillColor,
    strokeColor,
  };
}
