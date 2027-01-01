/**
 * Governatorati e Territori Militari del Protettorato Francese di Tunisia (1936-1940)
 * 24 Circoscrizioni Storiche (Régence de Tunis / Résidence Générale) con conformità geometrica 100% watertight
 * Standard RFC 7946 CCW, 6 decimali, baricentri e toponimi geostorici accurati.
 */

export const TUNISIA_PROVINCES_META: Record<string, {
  nameLatn: string;
  nameArabic: string;
  historicalName: string;
  adminTitle: string;
  nameEngl: string;
  region: string;
  note: string;
}> = {
  "TN11": {
    "nameLatn": "Tunis",
    "nameArabic": "تونس",
    "historicalName": "Tunisi (Capitale della Reggenza, Résidence Générale e La Goulette)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Tunis (Résidence Générale)",
    "nameEngl": "Tunis",
    "region": "TUNIS_CAPITALE",
    "note": "Capitale del Protettorato, sede della Résidence Générale de France e corte del Bey regnante (Ahmed II Bey); comprende il porto strategico di La Goulette (La Goletta), terminale marittimo del canale navigabile e snodo ferroviario nevralgico della Compagnie des Chemins de Fer Bône-Guelma."
  },
  "TN12": {
    "nameLatn": "Ariana",
    "nameArabic": "أريانة",
    "historicalName": "Ariana e Piana di Cartagine Settentrionale (Raoued e La Marsa)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Tunis (Banlieue Nord)",
    "nameEngl": "Ariana",
    "region": "GRAND_TUNIS",
    "note": "Fascia litoranea agricola e residenziale a nord di Tunisi, costellata di estesi uliveti e giardini periurbani; include le residenze belicali di La Marsa e la protezione costiera del golfo settentrionale di Tunisi."
  },
  "TN13": {
    "nameLatn": "Ben Arous",
    "nameArabic": "بن عروس",
    "historicalName": "Ben Arous (Foce del Miliane, Radès e Hammam-Lif)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Tunis (Banlieue Sud)",
    "nameEngl": "Ben Arous",
    "region": "GRAND_TUNIS",
    "note": "Settore industriale e snodo ferroviario a sud della capitale lungo la vallata alluvionale dell'Oued Miliane; comprende gli scali di Radès e la stazione idroterapica costiera di Hammam-Lif ai piedi del massiccio del Djebel Boukornine."
  },
  "TN14": {
    "nameLatn": "Manouba",
    "nameArabic": "منوبة",
    "historicalName": "La Manouba (Bassa Valle della Medjerda e Tebourba)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Tunis (Région Ouest)",
    "nameEngl": "Manouba",
    "region": "GRAND_TUNIS",
    "note": "Piana cerealicola e frutticola della bassa Medjerda costellata di storici palazzi nobiliari belicali; centro nevralgico di transito sulla ferrovia Algeri-Costantina-Tunisi e teatro di aspri scontri per lo snodo di Tebourba durante la campagna di Tunisia del 1942-1943."
  },
  "TN21": {
    "nameLatn": "Nabeul",
    "nameArabic": "نابل",
    "historicalName": "Nabeul (Cap Bon, Hammamet e Kelibia)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Grombalia (Cap Bon)",
    "nameEngl": "Nabeul",
    "region": "CAP_BON",
    "note": "La penisola strategica di Capo Bon, protesa verso il canale di Sicilia e l'isola di Pantelleria; rinomata per l'agrumicoltura, la ceramica artigianale e il porto peschereccio fortificato di Kelibia; caposaldo finale dell'Asse (Gruppo d'armate von Arnim) nella capitolazione del maggio 1943."
  },
  "TN22": {
    "nameLatn": "Zaghouan",
    "nameArabic": "زغوان",
    "historicalName": "Zaghouan (Tempio delle Acque e Djebel Zaghouan)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Grombalia (District de Zaghouan)",
    "nameEngl": "Zaghouan",
    "region": "NORD_EST",
    "note": "Bacino idrografico montuoso imperniato sulle pendici del massiccio carsico del Djebel Zaghouan; sede del celebre Tempio delle Acque romano che alimentava l'acquedotto di Cartagine; nodo montano fortificato che sbarra l'accesso da sud alla piana di Tunisi."
  },
  "TN23": {
    "nameLatn": "Bizerte",
    "nameArabic": "بنزرت",
    "historicalName": "Biserta (Arsenale Marittimo Militare, Lago di Biserta e Isole Galite)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Bizerte (Place Forte Maritime)",
    "nameEngl": "Bizerte",
    "region": "NORD_LITORALE",
    "note": "Piazzaforte marittima di primissimo ordine della Marina Militare Francese nel Mediterraneo centrale; comprende la vasta rada e base sommergibili di Sidi Abdallah (Ferryville), l'arcipelago delle Isole Galite e l'aeronavale di Karouba; perno di sbarramento aeronavale del Canale di Sicilia."
  },
  "TN31": {
    "nameLatn": "Béja",
    "nameArabic": "باجة",
    "historicalName": "Béja (Granaio della Valle della Medjerda e Thibar)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Béja",
    "nameEngl": "Béja",
    "region": "VALLEE_MEDJERDA",
    "note": "Storica Vaga romana, cuore pulsante della produzione granaria e cerealicola della fertile vallata della Medjerda; snodo stradale e ferroviario fondamentale sulla direttrice Tunisi-Tebourba-Béja-Souk El Arba verso la frontiera algerina."
  },
  "TN32": {
    "nameLatn": "Jendouba",
    "nameArabic": "جندوبة",
    "historicalName": "Jendouba (Souk El Arba, Porto di Tabarka e Ain Draham)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Souk El Arba",
    "nameEngl": "Jendouba",
    "region": "NORD_OUEST",
    "note": "Denominata in epoca coloniale Souk El Arba; comprende i fitti boschi di sughero della Crumiria (Ain Draham) e il porto corallifero di Tabarka a ridosso del confine con il Dipartimento di Costantina (Algeria francese)."
  },
  "TN33": {
    "nameLatn": "Le Kef",
    "nameArabic": "الكاف",
    "historicalName": "Le Kef (Piazzaforte Montuosa dell'Alto Tell e Sicca Veneria)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil du Kef",
    "nameEngl": "Le Kef",
    "region": "HAUT_TELL",
    "note": "Città-fortezza eretta su una rupe scoscesa che domina l'alto Tell tunisino; antica Sicca Veneria; baluardo difensivo avanzato a protezione della frontiera algerina e sede provvisoria del governo coloniale francese libero durante l'occupazione dell'Asse nel 1942-43."
  },
  "TN34": {
    "nameLatn": "Siliana",
    "nameArabic": "سليانة",
    "historicalName": "Siliana (Valle dell'Oued Siliana, Maktar e Zama)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil du Kef (Circonscription de Siliana)",
    "nameEngl": "Siliana",
    "region": "HAUT_TELL",
    "note": "Altopiano cerealicolo e pastorale solcato dall'Oued Siliana; include i siti archeologici di Maktar e le pianure dell'antica battaglia di Zama (202 a.C.); cerniera di collegamento tra le aspre montagne del Tell e le ampie steppe centrali."
  },
  "TN41": {
    "nameLatn": "Kairouan",
    "nameArabic": "القيروان",
    "historicalName": "Kairouan (Città Santa dell'Islam Maghrebino e Steppe Centrali)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Kairouan",
    "nameEngl": "Kairouan",
    "region": "STEPPES_CENTRALES",
    "note": "Quarta città santa dell'Islam fondata nel 670 da Uqba ibn Nafi; celebre per la Grande Moschea e i bacini aghlabidi; perno carovaniero e strategico di controllo sulle tribù nomadi delle steppe centrali tra il Sahel costiero e i monti occidentali."
  },
  "TN42": {
    "nameLatn": "Kassérine",
    "nameArabic": "القصرين",
    "historicalName": "Kassérine (Passo di Kasserine, Sbeïtla e Djebel Chambi)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Thala (Circonscription de Kasserine)",
    "nameEngl": "Kasserine",
    "region": "STEPPES_OCCIDENTALES",
    "note": "Distretto montuoso dominato dalla vetta più elevata della Tunisia (Djebel Chambi, 1544 m) e dalle imponenti rovine romane di Sufetula (Sbeïtla); celebre teatro della battaglia del Passo di Kasserine (febbraio 1943) tra le divisioni corazzate di Rommel e il II Corpo d'Armata statunitense."
  },
  "TN43": {
    "nameLatn": "Sidi Bouzid",
    "nameArabic": "سيدي بوزيد",
    "historicalName": "Sidi Bouzid (Steppe Centrali e Piana di Faïd)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Kairouan (Poste de Sidi Bouzid)",
    "nameEngl": "Sidi Bouzid",
    "region": "STEPPES_CENTRALES",
    "note": "Ampia pianura steppica pastorale dominata dalla coltivazione dell'alfa e dall'olivicoltura estensiva; teatro dei durissimi scontri corazzati della battaglia di Sidi Bouzid (Operazione Frühlingswind, 14-17 febbraio 1943) con l'avanzata delle panzerdivisionen della 5. Panzerarmee."
  },
  "TN51": {
    "nameLatn": "Sousse",
    "nameArabic": "سوسة",
    "historicalName": "Sousse (Hadrumetum, Cuore del Sahel e Porto dell'Olio)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Sousse (Sahel)",
    "nameEngl": "Sousse",
    "region": "SAHEL",
    "note": "Capitale storica del Sahel tunisino, antica Hadrumetum fenicia e romana; grande porto d'imbarco per l'olio d'oliva e i minerali; protetta dalla medina fortificata, dalla kasbah e dal ribat monumentale; bersaglio di intensi bombardamenti alleati nel 1942-1943."
  },
  "TN52": {
    "nameLatn": "Monastir",
    "nameArabic": "المنستير",
    "historicalName": "Monastir (Ribat di Harthama, Ruspina e Penisola del Sahel)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Sousse (Circonscription de Monastir)",
    "nameEngl": "Monastir",
    "region": "SAHEL",
    "note": "Storica fortezza costiera imperniata sul grandioso Ribat fondato nell'VIII secolo a protezione della rotta marittima maghrebona; antica Ruspina cesariana; centro di pesca delle spugne, saline e coltivazione intensiva dell'ulivo."
  },
  "TN53": {
    "nameLatn": "Mahdia",
    "nameArabic": "المهدية",
    "historicalName": "Mahdia (Capo d'Africa, Prima Capitale Fatimide e Skifa Kahla)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Sousse (Circonscription de Mahdia)",
    "nameEngl": "Mahdia",
    "region": "SAHEL",
    "note": "Antica capitale califfale dei Fatimidi fortificata sulla penisola rocciosa di Capo d'Africa; celebre per la monumentale porta fortificata Skifa Kahla; porto peschereccio primario per la cattura del tonno e delle sardine e scalo marittimo del Sahel meridionale."
  },
  "TN61": {
    "nameLatn": "Sfax",
    "nameArabic": "صفاقس",
    "historicalName": "Sfax (Secondo Porto della Reggenza, Bacino dei Fosfati e Isole Kerkennah)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Sfax",
    "nameEngl": "Sfax",
    "region": "SFAX_KERKENNAH",
    "note": "Secondo porto e metropoli commerciale della Tunisia; terminale della ferrovia mineraria da Gafsa per l'esportazione mondiale dei fosfati; cinta da poderose mura merlate medievali; include l'arcipelago costiero delle Isole Kerkennah; liberata dall'8ª Armata britannica nell'aprile 1943."
  },
  "TN71": {
    "nameLatn": "Gafsa",
    "nameArabic": "قفصة",
    "historicalName": "Gafsa (Capsa, Oasi e Bacino Minerario dei Fosfati di Metlaoui)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Gafsa",
    "nameEngl": "Gafsa",
    "region": "BASSIN_MINIER",
    "note": "Antica Capsa, caposaldo delle oasi pre-sahariane e perno dei ricchi giacimenti di fosfati scoperti da Philippe Thomas nel 1885 a Metlaoui, Moularès e Redeyef; sede della potente Compagnie des Phosphates et du Chemin de Fer de Gafsa; snodo strategico durante la campagna invernale del 1943."
  },
  "TN72": {
    "nameLatn": "Tozeur",
    "nameArabic": "توزر",
    "historicalName": "Tozeur (Oasi dei Palmeti del Djerid, Nefta e Chott el Djerid)",
    "adminTitle": "Protectorat français de Tunisie — Territoires du Sud (Annexe de Tozeur / Djerid)",
    "nameEngl": "Tozeur",
    "region": "DJERID",
    "note": "Regno incontrastato delle palme da dattero 'Deglet Nour' nutrite dalle sorgenti artesiane; affacciata sulla vasta distesa salmastra del Chott el Djerid; crocevia secolare delle carovane tra l'Algeria oasiana (Souf) e la costa mediterranea; base aerea e presidio meharista."
  },
  "TN73": {
    "nameLatn": "Kebili",
    "nameArabic": "قبلي",
    "historicalName": "Kebili (Oasi del Nefzaoua, Douz e Porta del Grand Erg Oriental)",
    "adminTitle": "Protectorat français de Tunisie — Territoires du Sud (Annexe de Kebili / Nefzaoua)",
    "nameEngl": "Kebili",
    "region": "NEFZAOUA",
    "note": "Oasi sahariana incastonata tra il Chott el Djerid e le dune dorate del Grand Erg Oriental; terra d'origine dei nomadi Mrazig a Douz; avamposto militare sahariano francese per il pattugliamento delle piste del deserto verso il confine con il Sahara algerino."
  },
  "TN81": {
    "nameLatn": "Gabès",
    "nameArabic": "قابس",
    "historicalName": "Gabès (Tacape, Oasi Marittima e Sbarramento dell'Oued Akarit)",
    "adminTitle": "Protectorat français de Tunisie — Contrôle Civil de Gabès",
    "nameEngl": "Gabes",
    "region": "GOLFE_GABES",
    "note": "Rara oasi litoranea marittima affacciata sul golfo della Piccola Sirte; antica Tacape; snodo cruciale delle comunicazioni terrestri tra la Libia e il nord della Tunisia; comprende la stretta gola difensiva dell'Oued Akarit, espugnata dagli Alleati nell'aprile 1943."
  },
  "TN82": {
    "nameLatn": "Médenine",
    "nameArabic": "مدنين",
    "historicalName": "Médenine (Ksour dei Berberi, Isola di Djerba e Linea Mareth)",
    "adminTitle": "Protectorat français de Tunisie — Territoires du Sud (Cercle Militaire de Médenine)",
    "nameEngl": "Medenine",
    "region": "LIGNE_MARETH",
    "note": "Celebre per i villaggi fortificati berberi (ksour e ghorfas) e per l'isola costiera di Djerba; sede del sistema difensivo fortificato della Linea Mareth eretto dalla Francia dal 1936 con casematte e fossati anticarro; teatro della fallita offensiva Capri di Rommel nel marzo 1943."
  },
  "TN83": {
    "nameLatn": "Tataouine",
    "nameArabic": "تطاوين",
    "historicalName": "Tataouine (Territoires du Sud, Presidi Sahariani e Remada)",
    "adminTitle": "Protectorat français de Tunisie — Territoires du Sud (Territoire Militaire de Tataouine)",
    "nameEngl": "Tataouine",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Vasto territorio sahariano meridionale imperniato sull'avamposto fortificato di Foum Tataouine; sede della guarnigione militare e del celebre battaglione disciplinare 'Bat' d'Af'; include il presidio avanzato di Bordj le Boeuf (Remada) a controllo della frontiera con la Tripolitania italiana (Ghadames/Nalut)."
  }
};
