/**
 * Dettaglio Geocartografico Storico dei 27 Governatorati del Regno d'Egitto (1936-1940)
 *
 * Copertura esaustiva ADM-1 con conformita rigorosa RFC 7946:
 * - 27 Governatorati e Mudiriyat (Delta, Medio Egitto, Alto Egitto, Oasi, Frontiere del Sinai e Mar Rosso)
 * - Sovranita: Regno d'Egitto (EGY) sotto Re Faruq I / Trattato Anglo-Egiziano del 1936
 * - Toponimi storici accurati, titoli amministrativi e note geostoriche
 */

export const EGYPT_DISTRICTS_META: Record<string, {
  nameLatn: string;
  nameArabic: string;
  historicalName: string;
  adminTitle: string;
  nameEngl: string;
  region: string;
  note: string;
}> = {
  "EGSIN": {
    "nameLatn": "Sinai Settentrionale",
    "nameArabic": "شمال سيناء",
    "historicalName": "Sinai Settentrionale (Al-Arish, Bir al-Abd & Accessi al Canale)",
    "adminTitle": "Regno d'Egitto — Governatorato della Frontiera del Sinai (Settore Settentrionale)",
    "nameEngl": "North Sinai (Shamal Sina')",
    "region": "FRONTIERA_SINAITICA",
    "note": "Settore nord-occidentale e costiero del Sinai affacciato sul Mediterraneo da El-Qantara Est a Bir al-Abd fino a El-Arish, attraversato dalla ferrovia militare El-Qantara–Rafah a presidio degli accessi settentrionali al Canale di Suez."
  },
  "EGSIN_EAST": {
    "nameLatn": "Sinai Nord-Orientale (Rafah & Abu Ageila)",
    "nameArabic": "شمال شرق سيناء (رفح وأبو عجيلة)",
    "historicalName": "Sinai Nord-Orientale (Abu Ageila, Quseima & Frontiera della Palestina)",
    "adminTitle": "Regno d'Egitto — Frontiera Orientale del Sinai (Rafah & Abu Ageila)",
    "nameEngl": "Northeastern Sinai (Abu Ageila, Quseima & Rafah)",
    "region": "FRONTIERA_SINAITICA",
    "note": "Settore orientale del Sinai settentrionale lungo il confine con Palestina/Negev e Gaza (valico di Rafah, capisaldi desertici di Abu Ageila, Quseima e Nizzana/Al-Auja), fascia oltre la linea di disimpegno El Arish–Ras Muhammad nel 1979."
  },
  "EGASN": {
    "nameLatn": "Aswan",
    "nameArabic": "أسوان",
    "historicalName": "Aswan (Prima Cateratta e Basso Nilo Nubiano)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Aswan (Confine Meridionale)",
    "nameEngl": "Aswan",
    "region": "ALTO_EGITTO",
    "note": "Porta dell'Alto Egitto e storica frontiera con il Sudan Anglo-Egiziano lungo la Prima Cateratta del Nilo; sede della monumentale Diga di Assuan (Aswan Low Dam, completata nel 1902 e sopraelevata nel 1933) per la regolazione delle piene; capolinea della ferrovia del Nilo e porto fluviale di imbarco per i battelli postali verso Wadi Halfa."
  },
  "EGBA": {
    "nameLatn": "Mar Rosso",
    "nameArabic": "البحر الأحمر",
    "historicalName": "Litorale del Mar Rosso e Deserto Orientale (Triangolo di Hala'ib)",
    "adminTitle": "Regno d'Egitto — Governatorato della Frontiera del Mar Rosso",
    "nameEngl": "Red Sea (Al Bahr al Ahmar)",
    "region": "FRONTIERA_DESERTO_ORIENTALE",
    "note": "Imponente distretto costiero esteso per oltre 1.000 km lungo il Mar Rosso dal Golfo di Suez alla frontiera del 22° parallelo a Ras Hadarba (Triangolo di Hala'ib); comprende i porti minerari di Safaga e Quseir, i giacimenti petroliferi di Ras Gharib e le rotte marittime strategiche imperiali della Royal Navy tra Suez e Aden."
  },
  "EGMT": {
    "nameLatn": "Matruh e Marmarica Egiziana",
    "nameArabic": "مطروح",
    "historicalName": "Matruh e Deserto Occidentale (Mersa Matruh, Sollum e Oasi di Siwa)",
    "adminTitle": "Regno d'Egitto — Governatorato del Deserto Occidentale (Piazzaforte di Mersa Matruh)",
    "nameEngl": "Matruh (Western Desert & Marmarica)",
    "region": "DESERTO_OCCIDENTALE",
    "note": "Teatro d'operazioni bellico fondamentale della campagna del Deserto Occidentale a presidio del confine con la Cirenaica italiana; comprende la roccaforte costiera e capolinea ferroviario di Mersa Matruh (quartier generale della Western Desert Force del Generale Richard O'Connor), il valico fortificato di Sollum / Passo di Halfaya sul reticolato di frontiera, la storica oasi berbera di Siwa e la stazione di El Alamein."
  },
  "EGWAD": {
    "nameLatn": "Nuova Valle e Oasi Occidentali",
    "nameArabic": "الوادي الجديد",
    "historicalName": "Nuova Valle (Oasi di Kharga, Dakhla, Farafra e Gilf Kebir)",
    "adminTitle": "Regno d'Egitto — Governatorato del Deserto Meridionale (Oasi Sahariane)",
    "nameEngl": "New Valley (Al Wadi al Jadid)",
    "region": "DESERTO_OCCIDENTALE",
    "note": "Vastissimo territorio desertico del Sahara libico-egiziano comprendente le storiche oasi di Kharga, Dakhla e Farafra lungo la secolare pista carovaniera dei quaranta giorni (Darb al-Arba'in); a sud-ovest racchiude l'altopiano remoto del Gilf Kebir e il massiccio del Gebel Uweinat al triplice confine con Cufra (Libia) e il Sudan, percorsi dalle pattuglie motorizzate britanniche del Long Range Desert Group."
  },
  "EGSUZ": {
    "nameLatn": "Suez",
    "nameArabic": "السويس",
    "historicalName": "Suez e Canale Meridionale (Port Tewfik / Golfo di Suez)",
    "adminTitle": "Regno d'Egitto — Governatorato di Suez (Zona Militare Britannica del Canale)",
    "nameEngl": "Suez (As Suways)",
    "region": "ZONA_DEL_CANALE",
    "note": "Perno marittimo meridionale del Canale di Suez alla testa del Golfo di Suez; comprende l'antemurale navale di Port Tewfik, i depositi di carburante della Shell e i capisaldi della guarnigione britannica autorizzata dal Trattato del 1936; testa di ponte per il transito delle truppe dell'Impero indiano e oceanico verso il Mediterraneo."
  },
  "EGJS": {
    "nameLatn": "Sinai Meridionale",
    "nameArabic": "جنوب سيناء",
    "historicalName": "Sinai Meridionale (Monte Sinai, Santa Caterina & Wadi El-Tor)",
    "adminTitle": "Regno d'Egitto — Governatorato della Frontiera del Sinai (Settore Meridionale)",
    "nameEngl": "South Sinai (Janub Sina')",
    "region": "FRONTIERA_SINAITICA",
    "note": "Settore centrale e montuoso del Sinai meridionale comprendente l'altopiano di Nekhel, i passi interni, il Monte Sinai (Gebel Musa), il Monastero di Santa Caterina e il porto di Wadi El-Tor sul Golfo di Suez."
  },
  "EGJS_EAST": {
    "nameLatn": "Sinai Sud-Orientale (Taba, Nuweiba & Sharm el-Sheikh)",
    "nameArabic": "جنوب شرق سيناء (طابا وشرم الشيخ)",
    "historicalName": "Sinai Sud-Orientale (Golfo di Aqaba, Sharm el-Sheikh & Stretto di Tiran)",
    "adminTitle": "Regno d'Egitto — Litorale del Golfo di Aqaba & Stretto di Tiran",
    "nameEngl": "Southeastern Sinai (Gulf of Aqaba & Sharm el-Sheikh)",
    "region": "FRONTIERA_SINAITICA",
    "note": "Settore orientale e litoraneo del Sinai meridionale affacciato sul Golfo di Aqaba (Taba, Nuweiba, Dahab) fino al promontorio di Ras Muhammad, Ras Nasrani e Sharm el-Sheikh a controllo strategico dello Stretto di Tiran."
  },
  "EGJS_WEST_OIL": {
    "nameLatn": "Ras Sudr & Abu Rudeis",
    "nameArabic": "أبو رديس ورأس سدر",
    "historicalName": "Fascia Petrolifera del Golfo di Suez (Ras Sudr, Abu Zenima & Abu Rudeis)",
    "adminTitle": "Egitto — Giacimenti del Sinai Occidentale (Ras Sudr & Abu Rudeis)",
    "nameEngl": "Western South Sinai Oilfields (Ras Sudr & Abu Rudeis)",
    "region": "FRONTIERA_SINAITICA",
    "note": "Corridoio litoraneo lungo la sponda orientale del Golfo di Suez comprendente i giacimenti petroliferi di Ras Sudr, Abu Zenima e Abu Rudeis, restituito da Israele all'amministrazione civile dell'Egitto entro fine 1975 con l'Accordo Sinai II del 4 settembre 1975."
  },
  "EGPTS": {
    "nameLatn": "Porto Said",
    "nameArabic": "بورسعيد",
    "historicalName": "Porto Said e Canale Settentrionale (Port Said e Port Fouad)",
    "adminTitle": "Regno d'Egitto — Governatorato di Porto Said (Ingresso Mediterraneo del Canale)",
    "nameEngl": "Port Said (Bur Sa`id)",
    "region": "ZONA_DEL_CANALE",
    "note": "Imbocco mediterraneo settentrionale del Canale di Suez; comprende la città gemella di Port Fouad; sede degli uffici operativi centrali della Compagnie Universelle du Canal Maritime de Suez e della celebre statua di Ferdinand de Lesseps; stazione di bunkeraggio e scalo di convogli alleati tra i più protetti del Mediterraneo orientale."
  },
  "EGDK": {
    "nameLatn": "Daqahlia",
    "nameArabic": "الدقهلية",
    "historicalName": "Daqahlia (Al-Mansurah e Basso Delta Orientale)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Daqahlia (Mansura)",
    "nameEngl": "Dakahlia (Ad Daqahliyah)",
    "region": "DELTA_DEL_NILO",
    "note": "Prospera provincia agricola del Basso Egitto incastonata nel Delta orientale lungo il ramo di Damietta; capoluogo Al-Mansurah, celebre centro mercantile e manifatturiero del cotone; attraversata da fitte reti di canali d'irrigazione perenni e risaie estese fino alle sponde meridionali della laguna di Manzala."
  },
  "EGSHR": {
    "nameLatn": "Sharqia",
    "nameArabic": "الشرقية",
    "historicalName": "Sharqia (Zagazig, Bubastis e Uadi Tumilat)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Sharqia (Zagazig)",
    "nameEngl": "Sharqia (Ash Sharqiyah)",
    "region": "DELTA_DEL_NILO",
    "note": "Storica cerniera geografica tra il Delta del Nilo e il Canale di Suez; capoluogo Zagazig (Al-Zaqaziq) nei pressi delle rovine dell'antica Bubastis; attraversata dal corridoio strategico dello Uadi Tumilat e dal Canale d'Acqua Dolce, snodo ferroviario di prima importanza della linea Il Cairo-Ismailia-Palestina."
  },
  "EGIS": {
    "nameLatn": "Ismailia",
    "nameArabic": "الإسماعيلية",
    "historicalName": "Ismailia (Quartier Generale del Canale di Suez — Lago Timsah)",
    "adminTitle": "Regno d'Egitto — Governatorato di Ismailia (Comando Militare Britannico del Canale)",
    "nameEngl": "Ismailia (Al Isma`iliyah)",
    "region": "ZONA_DEL_CANALE",
    "note": "Città fondata nel 1863 da Ferdinando de Lesseps sulle rive del Lago Timsah lungo il tratto centrale del Canale; sede della direzione amministrativa della Compagnia del Canale e principale base operativa del presidio britannico in Egitto; cerniera logistica e difensiva tra i Laghi Amari e il ponte ferroviario di El-Ferdan verso il Sinai."
  },
  "EGDT": {
    "nameLatn": "Damietta",
    "nameArabic": "دمياط",
    "historicalName": "Damietta (Foce Orientale del Nilo e Manzala)",
    "adminTitle": "Regno d'Egitto — Governatorato di Damietta (Porto Fluviale del Delta)",
    "nameEngl": "Damietta (Dumyat)",
    "region": "DELTA_DEL_NILO",
    "note": "Antico emporio marittimo e fluviale sulla foce del ramo orientale del Nilo (Ramo di Damietta) tra il Mediterraneo e il Lago Manzala; rinomato centro di cantieristica navale in legno, ebanisteria di pregio e tessitura serica; piazzaforte storica delle guerre crociate e baluardo costiero del Delta."
  },
  "EGKFS": {
    "nameLatn": "Kafr el-Sheikh",
    "nameArabic": "كفر الشيخ",
    "historicalName": "Kafr el-Sheikh (Delta Settentrionale e Lago Burullus)",
    "adminTitle": "Regno d'Egitto — Distretto Settentrionale del Delta (Kafr ash-Shaykh)",
    "nameEngl": "Kafr El Sheikh (Kafr ash Shaykh)",
    "region": "DELTA_DEL_NILO",
    "note": "Vasta piana costiera compresa tra i due rami principali del Nilo (Rosetta e Damietta), dominata dalla laguna costiera di Burullus; comprensorio agricolo di primaria grandezza della Corona egiziana dedicato alla coltura intensiva del riso e del cotone a fibra lunga (Karnak e Sakel)."
  },
  "EGBH": {
    "nameLatn": "Beheira",
    "nameArabic": "البحيرة",
    "historicalName": "Beheira (Damanhur, Rosetta e Uadi el-Natrun)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Beheira (Damanhur)",
    "nameEngl": "Beheira (Al Buhayrah)",
    "region": "DELTA_DEL_NILO",
    "note": "Provincia occidentale del Delta con capoluogo Damanhur; comprende la storica città portuale di Rosetta (Rashid, alla foce occidentale del Nilo) e, nell'entroterra desertico, la depressione del Wadi El Natrun con i suoi celebri monasteri copti; arteria ferroviaria e stradale maestra di collegamento tra Il Cairo e Alessandria."
  },
  "EGALX": {
    "nameLatn": "Alessandria d'Egitto",
    "nameArabic": "الإسكندرية",
    "historicalName": "Alessandria d'Egitto (Grande Base Navale della Mediterranean Fleet)",
    "adminTitle": "Regno d'Egitto — Governatorato di Alessandria / Base Navale della Royal Navy",
    "nameEngl": "Alexandria (Al Iskandariyah)",
    "region": "DELTA_DEL_NILO",
    "note": "Seconda metropoli dell'Egitto e principale porto commerciale del paese; base navale sovrana della Mediterranean Fleet della Royal Navy (Ammiraglio Sir Andrew Cunningham); residenza estiva della corte reale (Palazzo di Ras el-Tin) e centro cosmopolita levantino; perno delle difese marittime britanniche contro la Regia Marina italiana."
  },
  "EGC": {
    "nameLatn": "Il Cairo",
    "nameArabic": "القاهرة",
    "historicalName": "Il Cairo (Capitale Reale — Palazzo Abdin e Quartier Generale Wavell)",
    "adminTitle": "Regno d'Egitto — Governatorato della Capitale Reale del Cairo",
    "nameEngl": "Cairo (Al Qahirah)",
    "region": "VALLE_DEL_NILO",
    "note": "Metropoli millenaria e capitale del Regno d'Egitto, sede di Re Faruq I (Palazzo Reale di Abdin) e del governo Wafd di Mustafa al-Nahhas Pasha; quartier generale del British Middle East Command (Generale Archibald Wavell, caserme di Kasr al-Nil); epicentro politico, diplomatico e culturale del mondo arabo-islamico (Università di Al-Azhar)."
  },
  "EGGZ": {
    "nameLatn": "Giza",
    "nameArabic": "الجيزة",
    "historicalName": "Giza (Piana delle Piramidi, Menfi e Oasi di Bahariya)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Giza (Sponda Occidentale del Nilo)",
    "nameEngl": "Giza (Al Jizah)",
    "region": "VALLE_DEL_NILO",
    "note": "Situata sulla sponda occidentale del Nilo di fronte al Cairo; comprende la celebre necropoli faraonica di Giza con le Grandi Piramidi e la Sfinge, i siti archeologici di Saqqara e dell'antica Menfi; il suo territorio si protende a ovest nel deserto fino a inglobare l'oasi agricola di Bahariya."
  },
  "EGMN": {
    "nameLatn": "Minya",
    "nameArabic": "المنيا",
    "historicalName": "Minya (Medio Egitto — La Sposa del Nilo)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Minya (Medio Egitto)",
    "nameEngl": "Minya (Al Minya)",
    "region": "MEDIO_EGITTO",
    "note": "Capoluogo e cuore pulsante del Medio Egitto, definita tradizionalmente 'la sposa del Nilo'; centro dell'aristocrazia agraria egiziana, celebre per le estese piantagioni di canna da zucchero e cotone; racchiude le necropoli rupestri di Beni Hasan e il sito archeologico di Tell el-Amarna (capitale eretica di Akhenaton)."
  },
  "EGFYM": {
    "nameLatn": "Faiyum",
    "nameArabic": "الفيوم",
    "historicalName": "Faiyum (Oasi del Lago Qarun e Canale Bahr Yussef)",
    "adminTitle": "Regno d'Egitto — Mudiriya del Faiyum (Medinet el-Fayyum)",
    "nameEngl": "Faiyum (Al Fayyum)",
    "region": "MEDIO_EGITTO",
    "note": "Fertilissima conca endoreica circondata dal deserto e alimentata dal ramo artificiale del Bahr Yussef derivato dal Nilo; comprende il Lago salato Qarun (antico Lago Meride), estesi frutteti, palmeti e opifici zuccherieri; capoluogo Medinet el-Fayyum, nodo commerciale agricolo del Medio Egitto."
  },
  "EGBNS": {
    "nameLatn": "Beni Suef",
    "nameArabic": "بني سويف",
    "historicalName": "Beni Suef (Valle del Medio Nilo e Piramide di Meidum)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Beni Suef",
    "nameEngl": "Beni Suef (Bani Suwayf)",
    "region": "MEDIO_EGITTO",
    "note": "Importante centro mercantile e industriale tessile della Valle del Nilo a circa 110 km a sud del Cairo; raccordo ferroviario e idraulico per l'accesso alla depressione del Faiyum; ospita a settentrione il complesso monumentale della piramide di Meidum e storici insediamenti copti e musulmani."
  },
  "EGMNF": {
    "nameLatn": "Monufia",
    "nameArabic": "المنوفية",
    "historicalName": "Monufia (Cuore della Mesopotamia Egiziana — Shibin el-Kom)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Monufia (Shibin el-Kom)",
    "nameEngl": "Monufia (Al Minufiyah)",
    "region": "DELTA_DEL_NILO",
    "note": "Fittamente popolata e ricca provincia agricola situata nel cuore del Delta del Nilo tra i rami di Rosetta e Damietta; capoluogo Shibin el-Kom; perno della produzione cerealicola e cotoniera nazionale, culla di influenti famiglie di notabili, proprietari terrieri e alti funzionari dello Stato monarchico egiziano."
  },
  "EGKB": {
    "nameLatn": "Qalyubia",
    "nameArabic": "القليوبية",
    "historicalName": "Qalyubia (Delta Barrage e Banha al-Asal)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Qalyubia (Banha)",
    "nameEngl": "Qalyubia (Al Qalyubiyah)",
    "region": "DELTA_DEL_NILO",
    "note": "Provincia strategica immediatamente a nord della capitale Il Cairo, con capoluogo Banha; vi ha sede il Delta Barrage (Al-Qanatir al-Khayriyyah), l'imponente opera di sbarramento idraulico che regola la biforcazione del Nilo; crocevia obbligato di tutte le linee ferroviarie che collegano Il Cairo con il Delta e Alessandria."
  },
  "EGGH": {
    "nameLatn": "Gharbia",
    "nameArabic": "الغربية",
    "historicalName": "Gharbia (Tanta e El Mahalla El Kubra)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Gharbia (Tanta)",
    "nameEngl": "Gharbia (Al Gharbiyah)",
    "region": "DELTA_DEL_NILO",
    "note": "Cuore industriale e commerciale del Delta; capoluogo Tanta, polo religioso del santuario sufi di Sayyid Ahmad al-Badawi e snodo ferroviario nevralgico; include El Mahalla El Kubra, epicentro della gigantesca industria tessile nazionale fondata dalla Banque Misr (Société Misr de Filature et de Tissage)."
  },
  "EGSHG": {
    "nameLatn": "Sohag",
    "nameArabic": "سوهاج",
    "historicalName": "Sohag e Girga (Alto Egitto — Abydos e Monasteri Copti)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Girga / Sohag",
    "nameEngl": "Sohag (Jirja / Suhaj)",
    "region": "ALTO_EGITTO",
    "note": "Distretto storico dell'Alto Egitto noto fino a metà Novecento come Mudiriya di Girga; comprende i capoluoghi storici di Girga e Sohag; custode della sacra città faraonica di Abydos (tempio di Seti I e cenotafio di Osiride) e dei celebri cenobi copti del IV secolo (Monastero Bianco e Monastero Rosso)."
  },
  "EGKN": {
    "nameLatn": "Qena",
    "nameArabic": "قنا",
    "historicalName": "Qena e Grande Ansa del Nilo (Dendera e Rotta di Quseir)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Qena",
    "nameEngl": "Qena (Qina)",
    "region": "ALTO_EGITTO",
    "note": "Posizionata sulla grande ansa orientale del Nilo, nel punto in cui il fiume si avvicina maggiormente al Mar Rosso; capoluogo Qena, celebre per la manifattura delle tradizionali anfore di terracotta (qulal); comprende il monumentale tempio tolemaico di Hathor a Dendera e il punto di partenza carovaniero verso il porto di Quseir."
  },
  "EGAST": {
    "nameLatn": "Asyut",
    "nameArabic": "أسيوط",
    "historicalName": "Asyut (Capitale dell'Alto Egitto — Sbarramento Fluviale e Darb al-Arba'in)",
    "adminTitle": "Regno d'Egitto — Mudiriya di Asyut",
    "nameEngl": "Asyut (Assiout)",
    "region": "ALTO_EGITTO",
    "note": "La più popolosa e illustre metropoli dell'Alto Egitto a sud del Cairo; sede dell'Asyut Barrage completato nel 1902 per deviare le acque nel canale Ibrahimiya; capolinea carovaniero storico della 'pista dei quaranta giorni' proveniente dal Darfur; vitale centro commerciale, artigianale e polo della comunità copta egiziana."
  },
  "EGLX": {
    "nameLatn": "Luxor",
    "nameArabic": "الأقصر",
    "historicalName": "Luxor e Tebe (Valle dei Re, Karnak e Grande Oasi Fluviale)",
    "adminTitle": "Regno d'Egitto — Città-Distretto Archeologico di Luxor (Antica Tebe)",
    "nameEngl": "Luxor (Al Uqsur)",
    "region": "ALTO_EGITTO",
    "note": "Cuore monumentale dell'archeologia mondiale sorta sulle rovine dell'antica Tebe; racchiude sulla sponda orientale i maestosi templi di Karnak e Luxor, e sulla sponda occidentale la Valle dei Re (tomba di Tutankhamon), la Valle delle Regine e i Colossi di Memnone; centro del turismo cosmopolita degli anni '30 con il leggendario Winter Palace Hotel."
  }
}
;
