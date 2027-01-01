/**
 * Dipartimenti e Territori del Sud dell'Algeria Francese (1936-1940)
 * 58 Wilayas / Distretti Storici con conformità geometrica 100% watertight
 * Standard RFC 7946 CCW, 6 decimali, baricentri e toponimi geostorici accurati.
 */

export const ALGERIA_PROVINCES_META: Record<string, {
  nameLatn: string;
  nameArabic: string;
  historicalName: string;
  adminTitle: string;
  nameEngl: string;
  region: string;
  note: string;
}> = {
  "DZ01": {
    "nameLatn": "Adrar",
    "nameArabic": "أدرار",
    "historicalName": "Adrar e Oasi del Touat (Reggane e Timimoun)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Annexe du Touat)",
    "nameEngl": "Adrar",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Vasto distretto sahariano del Touat imperniato sul sistema irriguo secolare delle foggaras; perno della pista transahariana Reggane-Bidon 5 verso Gao e il Niger; strategico presidio militare francese del Sahara centrale e punto di sosta per le colonne mehariste."
  },
  "DZ02": {
    "nameLatn": "Chlef",
    "nameArabic": "الشلف",
    "historicalName": "Chlef (Orléansville e Valle del medio Chélif)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement d'Orléansville)",
    "nameEngl": "Chlef (Orléansville)",
    "region": "DEPARTEMENT_ALGER",
    "note": "Cuore agricolo della fertile vallata alluvionale dello Chélif, tra i massicci montuosi del Dahra e dell'Ouarsenis; fondata dai francesi nel 1843 col nome di Orléansville; nevralgico snodo ferroviario e stradale sulla direttrice strategica Algeri-Orano."
  },
  "DZ03": {
    "nameLatn": "Laghouat",
    "nameArabic": "الأغواط",
    "historicalName": "Laghouat (Oasi dei Palmeti e Porta dell'Atlante Sahariano)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Ghardaïa — Annexe de Laghouat)",
    "nameEngl": "Laghouat",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Storica città-oasi fortificata eretta sul contrafforte meridionale dell'Atlante Sahariano (Monti degli Amour); celebre 'Porta del Deserto'; presidio militare fortificato e caposaldo per il controllo delle tribù nomadi e delle carovaniere sahariane."
  },
  "DZ04": {
    "nameLatn": "Oum El Bouaghi",
    "nameArabic": "أم البواقي",
    "historicalName": "Oum El Bouaghi (Canrobert e Altopiani Costantiniani)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement d'Oum El Bouaghi / Canrobert)",
    "nameEngl": "Oum El Bouaghi",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Distretto degli altopiani cerealicoli costantiniani, punteggiato da ampi chott salmastri; ridenominato Canrobert in epoca coloniale in onore del maresciallo di Francia; centro strategico per la produzione granaria e il rifornimento delle truppe del XIX Corpo d'Armata."
  },
  "DZ05": {
    "nameLatn": "Batna",
    "nameArabic": "باتنة",
    "historicalName": "Batna e Massiccio dell'Aurès (Lambèse e Timgad)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Batna)",
    "nameEngl": "Batna",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Caposaldo militare imperniato a ridosso delle aspre gole e delle vette boscose del massiccio dell'Aurès; fondata nel 1844 come accampamento di controllo; include le rovine romane di Timgad e Lambèse (sede della III Legione Augusta e della colonia penale militare)."
  },
  "DZ06": {
    "nameLatn": "Béjaïa",
    "nameArabic": "بجاية",
    "historicalName": "Béjaïa (Bougie — Rada Naturale e Golfo della Cabilia)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Bougie)",
    "nameEngl": "Béjaïa (Bougie)",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Storico porto marittimo della Piccola Cabilia affacciato sul profondo golfo omonimo e dominato da Cap Carbon; centro di esportazione di minerali di ferro, fosfati e olio d'oliva; porto militare strategico dotato di batterie costiere francesi."
  },
  "DZ07": {
    "nameLatn": "Biskra",
    "nameArabic": "بسكرة",
    "historicalName": "Biskra (Regina dello Ziban e Gola di El Kantara)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Touggourt — Annexe de Biskra)",
    "nameEngl": "Biskra",
    "region": "TERRITOIRES_DU_SUD",
    "note": "La 'Regina delle Oasi dello Ziban', celebre per i centomila palmeti e le famose sorgenti termali; posta all'uscita delle spettacolari Gole di El Kantara ('la Porta d'Oro del Sahara'); capolinea ferroviario settentrionale delle linee sahariane e base delle truppe indigene tirailleurs."
  },
  "DZ08": {
    "nameLatn": "Béchar",
    "nameArabic": "بشار",
    "historicalName": "Béchar (Colomb-Béchar — Snodo Ferroviario Mer-Niger)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire d'Aïn Sefra — Annexe de Colomb-Béchar)",
    "nameEngl": "Béchar (Colomb-Béchar)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Nevralgico caposaldo militare fondato nel 1903 al confine sahariano con il Marocco; capolinea meridionale della ferrovia strategica Méditerranée-Niger (Mer-Niger); bacino carbonifero di Kenadsa e perno delle operazioni desertiche della Legione Straniera."
  },
  "DZ09": {
    "nameLatn": "Blida",
    "nameArabic": "البليدة",
    "historicalName": "Blida e Piana della Mitidja (Base Aerea Militare 140)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Blida)",
    "nameEngl": "Blida",
    "region": "DEPARTEMENT_ALGER",
    "note": "La 'Città delle Rose' ai piedi dell'Atlante Telliano; centro agricolo e vinicolo della fertile pianura della Mitidja; sede della Base Aérienne 140 della Regia Aeronautica Francese (Armée de l'Air), polo addestrativo e di difesa per l'intero bacino di Algeri."
  },
  "DZ10": {
    "nameLatn": "Bouira",
    "nameArabic": "البويرة",
    "historicalName": "Bouira (Bordj Bouira e Versante Sud del Djurdjura)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Bouira)",
    "nameEngl": "Bouira",
    "region": "DEPARTEMENT_ALGER",
    "note": "Fortilizio militare e snodo stradale strategico collocato nella conca tra il maestoso massiccio del Djurdjura e i monti dei Bibans; passaggio obbligato sulla direttrice di collegamento tra Algeri, la Cabilia e gli altipiani orientali."
  },
  "DZ11": {
    "nameLatn": "Tamanrasset",
    "nameArabic": "تمنراست",
    "historicalName": "Tamanrasset (Fort Laperrine e Massiccio dell'Hoggar)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Annexe du Hoggar)",
    "nameEngl": "Tamanrasset (Fort Laperrine)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Capoluogo dell'estremo Sahara meridionale dominato dalle vette vulcaniche dell'Hoggar (Atakor, Assekrem); sede del presidio militare di Fort Laperrine (dedicato al generale sahariano) e dell'eremo di Charles de Foucauld; controllo dei Tuareg Kel Ahaggar e della pista verso il Niger."
  },
  "DZ12": {
    "nameLatn": "Tébessa",
    "nameArabic": "تبسة",
    "historicalName": "Tébessa (Théveste — Frontiera Tunisina e Miniere dell'Ouenza)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Tébessa)",
    "nameEngl": "Tébessa",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Rocca romana e bizantina fortificata di Théveste, a presidio della frontiera orientale con il Protettorato di Tunisia; snodo di transito per il Passo di Kasserine; centro logistico per i ricchi bacini minerari di ferro dell'Ouenza e fosfati di Djebel Kouif."
  },
  "DZ13": {
    "nameLatn": "Tlemcen",
    "nameArabic": "تلمسان",
    "historicalName": "Tlemcen (Capitale Zianide e Frontiera Marocchina)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Tlemcen)",
    "nameEngl": "Tlemcen",
    "region": "DEPARTEMENT_ORAN",
    "note": "Antica metropoli imperiale del regno zianide e centro culturale islamico di prim'ordine (la 'Granada d'Africa'); situata a ridosso della frontiera con il Protettorato francese in Marocco (Oujda); polo di guarnigione militare e manifattura tessile."
  },
  "DZ14": {
    "nameLatn": "Tiaret",
    "nameArabic": "تيارت",
    "historicalName": "Tiaret (Altopiano del Sersou e Haras Nazionale di Chaouchaoua)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Tiaret)",
    "nameEngl": "Tiaret",
    "region": "DEPARTEMENT_ORAN",
    "note": "Granaio dell'Orania interna imperniato sull'altopiano cerealicolo del Sersou; sede del celebre allevamento ippico militare di Chaouchaoua (fondato nel 1877 per i cavalli barbi della cavalleria spahis e della Legione); strategico comando territoriale."
  },
  "DZ15": {
    "nameLatn": "Tizi Ouzou",
    "nameArabic": "تيزي وزو",
    "historicalName": "Tizi Ouzou (Cuore della Grande Cabilia e Massiccio del Djurdjura)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Tizi Ouzou)",
    "nameEngl": "Tizi Ouzou",
    "region": "DEPARTEMENT_ALGER",
    "note": "Cuore montano e capitale politica della Grande Cabilia berbera (Imazighen); fortezza collinare costruita su un antico presidio ottomano ai piedi del Djurdjura; distretto popoloso e fiero, bacino di reclutamento dei tirailleurs algériens dell'Armée d'Afrique."
  },
  "DZ16": {
    "nameLatn": "Alger",
    "nameArabic": "الجزائر",
    "historicalName": "Algeri (Capitale del Gouvernement Général, Arsenale e Porto Navale)",
    "adminTitle": "Algérie française — Chef-lieu du Gouvernement Général de l'Algérie et de la Préfecture d'Alger",
    "nameEngl": "Algiers (Alger)",
    "region": "DEPARTEMENT_ALGER",
    "note": "Metropoli capitale e quartier generale del Gouvernement Général de l'Algérie (Palais d'Hiver); secondo porto per importanza strategica della Francia oltremare; base del XIX Corpo d'Armata, nodo radiotelegrafico imperiale e futuro perno dell'Operazione Torch (novembre 1942)."
  },
  "DZ17": {
    "nameLatn": "Djelfa",
    "nameArabic": "الجلفة",
    "historicalName": "Djelfa (Altopiano degli Ouled Naïl e Atlante Sahariano)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Ghardaïa — Annexe de Djelfa)",
    "nameEngl": "Djelfa",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Posto militare fondato nel 1852 all'incrocio delle carovaniere degli altipiani stepposi e pastorali degli Ouled Naïl; quota 1.100 m; stazione terminale della linea a scartamento ridotto da Blida; utilizzato durante il regime di Vichy come campo di internamento."
  },
  "DZ18": {
    "nameLatn": "Jijel",
    "nameArabic": "جيجل",
    "historicalName": "Jijel (Djidjelli — Costa Corniche e Piccola Cabilia)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Djidjelli)",
    "nameEngl": "Jijel (Djidjelli)",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Antico porto fenicio e corsaro adagiato su una magnifica rada naturale della costa della Piccola Cabilia; centro primario per l'estrazione e lavorazione del sughero dai boschi dell'entroterra montano e punto di appoggio navale."
  },
  "DZ19": {
    "nameLatn": "Sétif",
    "nameArabic": "سطيف",
    "historicalName": "Sétif (Sitifis — Alti Piani Cerealicoli e Fortificazioni)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Sétif)",
    "nameEngl": "Sétif",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Grande metropoli cerealicola degli Alti Piani ad oltre mille metri d'altitudine; nodo nevralgico della linea ferroviaria transalgerina tra Algeri e Costantina; imponente piazzaforte militare con caserme, silos granari d'emergenza e depositi dell'Intendenza."
  },
  "DZ20": {
    "nameLatn": "Saïda",
    "nameArabic": "سعيدة",
    "historicalName": "Saïda (Porta del Sud Oranese e Sorgenti Termali)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Saïda)",
    "nameEngl": "Saïda",
    "region": "DEPARTEMENT_ORAN",
    "note": "Roccaforte eretta dal generale Bugeaud ai piedi dei Monti di Daïa, nota come 'la Porta del Sud Oranese'; snodo strategico di passaggio verso gli altipiani stepposi e il Chott Ech Chergui; base dei distaccamenti mobili di cavalleria spahis."
  },
  "DZ21": {
    "nameLatn": "Skikda",
    "nameArabic": "سكيكدة",
    "historicalName": "Skikda (Philippeville — Sbocco Marittimo di Costantina e Baia di Stora)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Philippeville)",
    "nameEngl": "Skikda (Philippeville)",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Fondata nel 1838 per volere del re Luigi Filippo col nome di Philippeville sulle rovine di Rusicade; moderno e profondo scalo marittimo artificiale a servizio di Costantina; terminale petrolifero, minerario e scalo di sbarco convogli alleati."
  },
  "DZ22": {
    "nameLatn": "Sidi Bel Abbès",
    "nameArabic": "سيدي بلعباس",
    "historicalName": "Sidi Bel Abbès (Casa Madre della Légion Étrangère — Quartier Viénot)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Sidi Bel Abbès)",
    "nameEngl": "Sidi Bel Abbès",
    "region": "DEPARTEMENT_ORAN",
    "note": "Culla e sede storica suprema del 1er Régiment Étranger della Legione Straniera francese (Quartier Viénot); pianificata a scacchiera militare con possenti bastioni; centro nevralgico della disciplina militare e addestramento legionario in terra d'Africa."
  },
  "DZ23": {
    "nameLatn": "Annaba",
    "nameArabic": "عنابة",
    "historicalName": "Annaba (Bône — Porto del Minerale di Ferro e Base Aerea di Les Salines)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Bône)",
    "nameEngl": "Annaba (Bône)",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "L'antica Hippo Regius (Ippona) di Sant'Agostino, ribattezzata Bône; terzo porto commerciale d'Algeria e sbocco obbligato dei ricchi giacimenti di ferro dell'Ouenza; sede dell'aeroscalo militare di Les Salines e punto d'imbarco convoys verso l'Europa."
  },
  "DZ24": {
    "nameLatn": "Guelma",
    "nameArabic": "قالمة",
    "historicalName": "Guelma (Calama — Valle della Seybouse e Terme di Hammam Meskhoutine)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Guelma)",
    "nameEngl": "Guelma",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Fiorente distretto agricolo nella verde vallata della Seybouse sorto sull'antica Calama romana; celebre per le spettacolari cascate calcaree e sorgenti calde di Hammam Meskhoutine; comando di tappa e presidio d'ordine interno."
  },
  "DZ25": {
    "nameLatn": "Constantine",
    "nameArabic": "قسنطينة",
    "historicalName": "Costantina (Capitale dell'Algeria Orientale, Gole del Rhummel e XIX Corps)",
    "adminTitle": "Algérie française — Préfecture du Département de Constantine (Siège du XIXe Corps d'Armée)",
    "nameEngl": "Constantine",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "La leggendaria 'Città dei Ponti' e della roccia sospesa sul precipizio del Rhummel; capitale storica dell'omonimo dipartimento orientale e sede del comando del XIX Corpo d'Armata francese; fortezza naturale ritenuta inespugnabile e perno difensivo d'Oriente."
  },
  "DZ26": {
    "nameLatn": "Médéa",
    "nameArabic": "المدية",
    "historicalName": "Médéa (Capitale del Titteri, Gole della Chiffa e Altopiano)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Médéa)",
    "nameEngl": "Médéa",
    "region": "DEPARTEMENT_ALGER",
    "note": "Antica capitale del Beylik del Titteri, arroccata a mille metri d'altitudine a guardia delle vertiginose Gole della Chiffa; polo agricolo delle coltivazioni frutticole e vinicole; caposaldo militare per la sorveglianza delle comunicazioni verso il Sud."
  },
  "DZ27": {
    "nameLatn": "Mostaganem",
    "nameArabic": "مستغانم",
    "historicalName": "Mostaganem (Golfo di Arzew e Basso Bacino dello Chélif)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Mostaganem)",
    "nameEngl": "Mostaganem",
    "region": "DEPARTEMENT_ORAN",
    "note": "Porto marittimo affacciato sull'estremità orientale del Golfo di Arzew; distretto delle floride concessioni agricole costiere (vigneti, tabacco e cotone) e capolinea della navigazione costiera oranese; base difensiva marittima dotata di batterie d'artiglieria."
  },
  "DZ28": {
    "nameLatn": "M'Sila",
    "nameArabic": "المسيلة",
    "historicalName": "M'Sila (Conca dell'Hodna e Qal'a dei Beni Hammad)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de M'Sila)",
    "nameEngl": "M'Sila",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Bacino endoreico stepposo dominato dal vasto Chott el Hodna; sito storico della Qal'a dei Beni Hammad; perno dell'allevamento ovino estensivo e delle carovaniere che collegavano Sétif con Biskra e il Sahara."
  },
  "DZ29": {
    "nameLatn": "Mascara",
    "nameArabic": "معسكر",
    "historicalName": "Mascara (Roccaforte dell'Emiro Abdelkader e Vigneti dell'Habra)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Mascara)",
    "nameEngl": "Mascara",
    "region": "DEPARTEMENT_ORAN",
    "note": "Capitale della resistenza algerina dell'Emiro Abdelkader nel 1832-1841; trasformata in fiorente distretto viticolo ed olivicolo dell'Orania interna; sede della diga dell'Oued Fergoug e nodo stradale tra Orano, Mostaganem e Saïda."
  },
  "DZ30": {
    "nameLatn": "Ouargla",
    "nameArabic": "ورقلة",
    "historicalName": "Ouargla (Sultanato Storico dell'Uadi Mya e Cuore delle Grandi Oasi)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Annexe de Ouargla)",
    "nameEngl": "Ouargla",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Grande oasi millenaria del Sahara settentrionale circondata da mezzo milione di palme; storico capoluogo del Territoire des Oasis; base di coordinamento per le Compagnie Sahariane Méharistes e porta d'accesso verso Fort Lallemand e il Grande Erg Orientale."
  },
  "DZ31": {
    "nameLatn": "Oran",
    "nameArabic": "وهران",
    "historicalName": "Orano e Base Navale di Mers-el-Kébir (Base Aerea di La Sénia)",
    "adminTitle": "Algérie française — Préfecture du Département d'Oran (Base Navale Stratégique de Mers-el-Kébir)",
    "nameEngl": "Oran",
    "region": "DEPARTEMENT_ORAN",
    "note": "Seconda metropoli dell'Algeria e formidabile piazzaforte militare; include l'inviolabile rada fortificata di Mers-el-Kébir (sede del tragico attacco britannico 'Catapult' del 3 luglio 1940) e l'aerodromo di La Sénia; snodo del convogliamento transoceanico."
  },
  "DZ32": {
    "nameLatn": "El Bayadh",
    "nameArabic": "البيض",
    "historicalName": "El Bayadh (Géryville — Altopiani dell'Atlante Sahariano)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire d'Aïn Sefra — Annexe de Géryville)",
    "nameEngl": "El Bayadh (Géryville)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Fondata nel 1852 col nome di Géryville ad oltre 1.300 metri di quota sui Monti di Ksour; caposaldo sahariano deputato al controllo dei nomadi Ouled Sidi Cheikh e delle piste pastorali dell'alfa tra l'altopiano e il deserto."
  },
  "DZ33": {
    "nameLatn": "Illizi",
    "nameArabic": "إليزي",
    "historicalName": "Illizi (Fort Polignac — Tassili n'Ajjer e Frontiera con la Libia)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Annexe de Fort Polignac)",
    "nameEngl": "Illizi (Fort Polignac)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Fortilizio militare sahariano eretto nel 1908 al confine orientale con la Libia italiana (Circondario di Ghat); presidio del favoloso altopiano di arenaria del Tassili n'Ajjer e snodo di sorveglianza delle piste carovaniere verso il Fezzan."
  },
  "DZ34": {
    "nameLatn": "Bordj Bou Arréridj",
    "nameArabic": "برج بوعريريج",
    "historicalName": "Bordj Bou Arréridj (Porta delle Bibans e Pianura della Medjana)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Bordj Bou Arréridj)",
    "nameEngl": "Bordj Bou Arréridj",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Forte militare ottomano riattrezzato dai francesi a guardia della celebre gola montuosa delle 'Portes de Fer' (Bibans); snodo ferroviario delle Hautes Plaines e centro di smistamento agricolo della piana della Medjana."
  },
  "DZ35": {
    "nameLatn": "Boumerdès",
    "nameArabic": "بومرداس",
    "historicalName": "Boumerdès (Rocher Noir e Piana Costiera di Ménerville)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Ménerville / Rocher Noir)",
    "nameEngl": "Boumerdès",
    "region": "DEPARTEMENT_ALGER",
    "note": "Fascia litoranea costiera immediatamente ad est di Algeri, imperniata sullo snodo ferroviario di Ménerville (Thénia); distretto viticolo, orticolo e forestale a presidio del contrafforte occidentale della Cabilia."
  },
  "DZ36": {
    "nameLatn": "El Tarf",
    "nameArabic": "الطارف",
    "historicalName": "El Tarf (La Calle — Frontiera Costiera Tunisina e Laghi della Numidia)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de La Calle)",
    "nameEngl": "El Tarf (La Calle)",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Distretto costiero dell'estremo oriente algerino a ridosso della frontiera tunisina di Tabarka; porto storico di La Calle (antico insediamento della Compagnia Reale d'Africa per la pesca del corallo); circondato da dense foreste di querce da sughero e riserve umide."
  },
  "DZ37": {
    "nameLatn": "Tindouf",
    "nameArabic": "تندوف",
    "historicalName": "Tindouf (Bivacco del Drâa — Punto Triplo Algeria-Marocco-Sahara Spagnolo)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire d'Aïn Sefra — Poste de Tindouf)",
    "nameEngl": "Tindouf",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Oasi carovaniera strategica occupata stabilmente dall'esercito francese nel 1934; situata all'intersezione confinaria tra Algeria, Marocco francese, Rio de Oro (Sahara spagnolo) e Mauritania; base di meharisti e punto d'osservazione sahariano."
  },
  "DZ38": {
    "nameLatn": "Tissemsilt",
    "nameArabic": "تيسمسيلت",
    "historicalName": "Tissemsilt (Vialar — Massiccio dell'Ouarsenis e Foreste di Cedri)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Vialar)",
    "nameEngl": "Tissemsilt (Vialar)",
    "region": "DEPARTEMENT_ALGER",
    "note": "Centro di colonizzazione rurale fondato col nome di Vialar ai piedi delle imponenti creste dell'Ouarsenis; polo minerario (zinco, piombo e barite) e forestale; snodo secondario della viabilità interna tra Médéa e Tiaret."
  },
  "DZ39": {
    "nameLatn": "El Oued",
    "nameArabic": "الوادي",
    "historicalName": "El Oued (Città delle Mille Cupole e Oasi del Souf)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Touggourt — Annexe du Souf)",
    "nameEngl": "El Oued",
    "region": "TERRITOIRES_DU_SUD",
    "note": "La celebre 'Città delle Mille Cupole' nel cuore del deserto di dune del Souf; rinomata per la tecnica di coltivazione dei palmeti nei ghouts scavati nella sabbia fino alla falda freatica; presidio di confine con la Tunisia meridionale."
  },
  "DZ40": {
    "nameLatn": "Khenchela",
    "nameArabic": "خنشلة",
    "historicalName": "Khenchela (Mascula — Aurès Orientale e Vette del Djebel Chelia)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Khenchela)",
    "nameEngl": "Khenchela",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Forte coloniale eretto sull'antica Mascula romana ad oltre 1.100 metri d'altitudine; domina il versante orientale del massiccio dell'Aurès e la vetta più alta dell'Algeria settentrionale (Djebel Chélia, 2.328 m); foreste di cedro e presidio militare montano."
  },
  "DZ41": {
    "nameLatn": "Souk Ahras",
    "nameArabic": "سوق أهراس",
    "historicalName": "Souk Ahras (Thagaste — Patria di Sant'Agostino e Ferrovia Mineraria)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Souk Ahras)",
    "nameEngl": "Souk Ahras",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "La patria natale di Sant'Agostino (Thagaste); snodo cruciale della linea ferroviaria mineraria elettrificata che convogliava il minerale dell'Ouenza verso il porto di Bône; baluardo a ridosso del confine con la Tunisia."
  },
  "DZ42": {
    "nameLatn": "Tipaza",
    "nameArabic": "تيبازة",
    "historicalName": "Tipaza (Cherchell e Tipasa — Costa di Caesarea di Mauretania)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Cherchell)",
    "nameEngl": "Tipaza",
    "region": "DEPARTEMENT_ALGER",
    "note": "Splendido distretto costiero affacciato sulle rovine marittime romane di Tipasa e sul porto di Cherchell (antica Caesarea, capitale del re Giuba II); sede della prestigiosa Scuola Militare di Fanteria di Cherchell; punto di sbarco dell'Operazione Torch nel settore di Algeri ovest."
  },
  "DZ43": {
    "nameLatn": "Mila",
    "nameArabic": "ميلة",
    "historicalName": "Mila (Milevum — Bacino del Rhummel e Altopiani Costantiniani)",
    "adminTitle": "Algérie française — Département de Constantine (Arrondissement de Mila)",
    "nameEngl": "Mila",
    "region": "DEPARTEMENT_CONSTANTINE",
    "note": "Antica città numidica e romana di Milevum; posta al centro di fertili colline cerealicole e olivicole a ridosso delle gole del Rhummel; baluardo per il controllo della viabilità tra Costantina e Jijel."
  },
  "DZ44": {
    "nameLatn": "Aïn Defla",
    "nameArabic": "عين الدفلى",
    "historicalName": "Aïn Defla (Duperré — Bacino Medio dello Chélif e Miniere dello Zaccar)",
    "adminTitle": "Algérie française — Département d'Alger (Arrondissement de Duperré)",
    "nameEngl": "Aïn Defla (Duperré)",
    "region": "DEPARTEMENT_ALGER",
    "note": "Fondata dai coloni nel 1848 col nome di Duperré in onore dell'ammiraglio comandante della flotta del 1830; situata nella fertile valle media dello Chélif alle pendici del massiccio montuoso minerario del Djebel Zaccar (miniere di ferro)."
  },
  "DZ45": {
    "nameLatn": "Naâma",
    "nameArabic": "النعامة",
    "historicalName": "Naâma (Aïn Sefra — Massiccio del Ksour e Frontiera Marocchina)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire d'Aïn Sefra — Chef-lieu)",
    "nameEngl": "Naâma (Aïn Sefra)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Territorio sahariano comprendente la storica piazzaforte di Aïn Sefra (fondata da Lyautey e sede della tomba della scrittrice Isabelle Eberhardt); snodo della ferrovia a scartamento ridotto verso Colomb-Béchar e sorveglianza della frontiera dell'Oued Guir."
  },
  "DZ46": {
    "nameLatn": "Aïn Témouchent",
    "nameArabic": "عين تموشنت",
    "historicalName": "Aïn Témouchent (Sahel Oranese, Miniere di Béni Saf e Isole Habibas)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement d'Aïn Témouchent)",
    "nameEngl": "Aïn Témouchent",
    "region": "DEPARTEMENT_ORAN",
    "note": "Cuore dei rinomati vigneti d'esportazione dell'Orania litoranea; comprende il porto minerario di Béni Saf (giacimenti di ferro) e l'arcipelago costiero delle Isole Habibas; presidio costiero di avvistamento a sud-ovest di Orano."
  },
  "DZ47": {
    "nameLatn": "Ghardaïa",
    "nameArabic": "غرداية",
    "historicalName": "Ghardaïa (Pentapoli del M'Zab e Architettura Mozabita)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Ghardaïa — Chef-lieu)",
    "nameEngl": "Ghardaïa",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Capitale della leggendaria Pentapoli della valle del M'Zab (Ghardaïa, Melika, Beni Isguen, Bou Noura, El Atteuf); centro religioso e mercantile della comunità ibadita mozabita; architettura sahariana fortificata e perno del commercio transahariano."
  },
  "DZ48": {
    "nameLatn": "Relizane",
    "nameArabic": "غليزان",
    "historicalName": "Relizane (Bassa Piana della Mina e Concessioni Irrigue dello Chélif)",
    "adminTitle": "Algérie française — Département d'Oran (Arrondissement de Relizane)",
    "nameEngl": "Relizane",
    "region": "DEPARTEMENT_ORAN",
    "note": "Grande polo agricolo e industriale coloniale sorto sul fiume Mina; celebre per le estese canalizzazioni irrigue della diga di Saint-Aimé; importante snodo merci ferroviario sulla linea Algeri-Orano e snodo verso Tiaret e Mostaganem."
  },
  "DZ49": {
    "nameLatn": "El M'Ghair",
    "nameArabic": "المغير",
    "historicalName": "El M'Ghair (Chott Felrhir e Oasi delle Palme Deglet Nour)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Touggourt — Annexe d'El M'Ghair)",
    "nameEngl": "El M'Ghair",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Distretto sahariano adagiato lungo la depressione del Chott Melrhir (sotto il livello del mare); rinomato a livello mondiale per la produzione d'eccellenza dei datteri 'Deglet Nour'; stazione di sosta ferroviaria sulla tratta Biskra-Touggourt."
  },
  "DZ50": {
    "nameLatn": "El Menia",
    "nameArabic": "المنيعة",
    "historicalName": "El Menia (El Goléa — L'Oasi Incantata e Tomba di Charles de Foucauld)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Ghardaïa — Annexe d'El Goléa)",
    "nameEngl": "El Menia (El Goléa)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "La celebre 'Oasi Incantata' dominata dall'antico Ksar fortificato in cima a uno sperone roccioso; rigogliosa isola verde con sorgenti artesiane tra le dune; luogo della sepoltura di padre Charles de Foucauld e tappa fondamentale della pista sahariana del Sud."
  },
  "DZ51": {
    "nameLatn": "Ouled Djellal",
    "nameArabic": "أولاد جلال",
    "historicalName": "Ouled Djellal (Oasi dell'Uadi Djedi e Allevamenti Pastorali)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Touggourt — Annexe d'Ouled Djellal)",
    "nameEngl": "Ouled Djellal",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Oasi fluviale sahariana lungo l'ampio letto dell'Uadi Djedi; celebre in tutto il Nordafrica per la pregiata razza ovina 'Ouled Djellal'; caposaldo di rifornimento carovaniero e pastorale sulla pista per Laghouat."
  },
  "DZ52": {
    "nameLatn": "Bordj Badji Mokhtar",
    "nameArabic": "برج باجي مختار",
    "historicalName": "Bordj Badji Mokhtar (Poste Weygand / Pista del Tanezrouft verso il Mali)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Poste du Tanezrouft)",
    "nameEngl": "Bordj Badji Mokhtar",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Avamposto sahariano isolato al confine meridionale col Sudan Francese (odierno Mali); noto in epoca coloniale come Poste Weygand lungo la leggendaria 'Pista del Tanezrouft' (il Deserto della Sete); tappa essenziale per i convogli transahariani per Gao."
  },
  "DZ53": {
    "nameLatn": "Béni Abbès",
    "nameArabic": "بني عباس",
    "historicalName": "Béni Abbès (L'Oasi Bianca della Saoura e Piccolo Eremo del 1901)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire d'Aïn Sefra — Annexe de la Saoura)",
    "nameEngl": "Béni Abbès",
    "region": "TERRITOIRES_DU_SUD",
    "note": "La suggestiva 'Oasi Bianca' incastonata tra la falesia del Guir e le imponenti dune del Grande Erg Occidentale; sede del primo eremo sahariano fondato nel 1901 da Charles de Foucauld e base avanzata delle Compagnie Sahariane della Saoura."
  },
  "DZ54": {
    "nameLatn": "Timimoun",
    "nameArabic": "تيميمون",
    "historicalName": "Timimoun (Capitale Rossa del Gourara, Oasi e Foggaras)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Ghardaïa — Annexe du Gourara)",
    "nameEngl": "Timimoun",
    "region": "TERRITOIRES_DU_SUD",
    "note": "La splendida 'Oasi Rossa' capitale del Gourara, celebre per le sue architetture in argilla color ocra e l'ingegnoso reticolo idraulico millenario delle foggaras; presidio sahariano a guardia delle piste di traversata del Grande Erg Occidentale."
  },
  "DZ55": {
    "nameLatn": "Touggourt",
    "nameArabic": "تقرت",
    "historicalName": "Touggourt (Sultanato dell'Uadi Righ e Capolinea Ferroviario del Sahara)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire de Touggourt — Chef-lieu)",
    "nameEngl": "Touggourt",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Capoluogo storico della ricca vallata dell'Uadi Righ; antico sultanato sahariano con oltre un milione di palme; capolinea meridionale della ferrovia desertica militare proveniente da Biskra; base operativa dei veicoli speciali da deserto dell'Armée d'Afrique."
  },
  "DZ56": {
    "nameLatn": "Djanet",
    "nameArabic": "جانت",
    "historicalName": "Djanet (Fort Charlet — Oasi dei Tuareg Kel Ajjer e Tassili)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Annexe de Djanet)",
    "nameEngl": "Djanet (Fort Charlet)",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Oasi paradisiaca incastonata tra i canyon rocciosi del Tassili n'Ajjer a ridosso del confine con la Libia italiana (Fezzan/Ghat); sede del presidio militare di Fort Charlet (eretto nel 1911); cuore politico dei Tuareg Kel Ajjer."
  },
  "DZ57": {
    "nameLatn": "In Salah",
    "nameArabic": "عين صالح",
    "historicalName": "In Salah (Crocevia del Tidikelt e Snodo Transahariano)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Annexe du Tidikelt)",
    "nameEngl": "In Salah",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Oasi strategica al centro esatto del Sahara algerino nella pianura del Tidikelt; crocevia secolare delle carovaniere che collegavano Algeri con il Niger e il lago Ciad; presidio fortificato e base radio strategica delle truppe sahariane."
  },
  "DZ58": {
    "nameLatn": "In Guezzam",
    "nameArabic": "عين قزام",
    "historicalName": "In Guezzam (Posto di Frontiera Meridionale verso Agadez e il Niger)",
    "adminTitle": "Algérie française — Territoires du Sud (Territoire Militaire des Oasis — Poste de Frontière d'In Guezzam)",
    "nameEngl": "In Guezzam",
    "region": "TERRITOIRES_DU_SUD",
    "note": "Avamposto sahariano all'estremo vertice meridionale dell'Algeria francese; confine diretto con la colonia del Niger (AOF); punto di controllo doganale e militare sulla pista transahariana diretta verso le miniere e l'oasi di Agadez."
  }
};
