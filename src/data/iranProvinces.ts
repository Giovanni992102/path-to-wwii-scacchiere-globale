/**
 * Dettaglio Geocartografico Storico delle 31 Province dell'Impero dell'Iran (1936-1941)
 *
 * Copertura esaustiva delle 31 province (Ostān) dell'Iran durante il regno di Reza Shah Pahlavi:
 * - Sovranità: Impero dell'Iran (Dinastia Pahlavi / Keshvar-e Shāhanshāhi-ye Irān)
 * - Fazione: Neutrale
 * - Capitale: Teheran
 * - Sovrano: Reza Shah Pahlavi
 * - Toponimi storici autentici, titoli amministrativi persiani e note geostoriche dinamiche (Step 0-8)
 */

import { ResolvedTerritory } from '../types';
import { makeResult } from './georesolver';

export interface IranProvinceInfo {
  id: string;
  name: string;
  nutsName: string;
  nameLatn: string;
  nameEngl: string;
  modernName: string;
  historicalName: string;
  adminTitle: string;
  getNote: (step: number) => string;
}

export const IRAN_PROVINCES_META: Record<string, IranProvinceInfo> = {
  IRN_TEH: {
    id: 'IRN_TEH',
    name: 'Tehran',
    nutsName: 'Teheran (Capitale)',
    nameLatn: 'Tehrān',
    nameEngl: 'Tehran Province',
    modernName: 'Provincia di Teheran (Capitale dell\'Iran)',
    historicalName: 'Impero dell\'Iran — Città e Provincia di Teheran',
    adminTitle: 'Ostān-e Tehrān · Capitale dell\'Impero dell\'Iran & Sede di Reza Shah Pahlavi (Palazzo Golestan)',
    getNote: (s) => {
      if (s <= 1) {
        return 'Teheran (Tehrān) · Capitale imperiale e fulcro della modernizzazione autoritaria di Reza Shah Pahlavi. La città subisce una vasta trasformazione urbanistica: apertura di ampi viali alberati, fondazione dell\'Università di Teheran (1934), istituzione della Banca Melli e promulgazione della legge di svelamento (Kashf-e hijab, gennaio 1936).';
      } else if (s <= 4) {
        return 'Teheran · Inaugurazione della grandiosa stazione ferroviaria centrale; punto d\'incontro nevralgico della Ferrovia Trans-Iraniana che connette il Golfo Persico al Mar Caspio. Presenza di ingegneri e ditte tecniche tedesche (Krupp, Siemens, Ferrostaal) per le opere pubbliche e industriali.';
      } else if (s <= 7) {
        return 'Teheran · Il 4 settembre 1939 Reza Shah proclama la stretta neutralità dell\'Iran nel conflitto mondiale. Il governo imperiale respinge le crescenti pressioni diplomatiche di Londra e Mosca, difendendo la sovranità statale e le commesse commerciali con le nazioni europee.';
      } else {
        return 'Teheran · Tensione al vertice dopo il colpo di Stato anti-britannico di Rashid Ali in Iraq (aprile 1941). Il governo imperiale presidia le ambasciate e rafforza la gendarmeria, stretto tra la sorveglianza militare britannica a sud e quella dell\'Armata Rossa a nord.';
      }
    },
  },

  IRN_KHZ: {
    id: 'IRN_KHZ',
    name: 'Khuzestan',
    nutsName: 'Khuzestan (Ahvaz e Abadan)',
    nameLatn: 'Khūzestān',
    nameEngl: 'Khuzestan Province',
    modernName: 'Provincia del Khuzestan (Ahvaz e Abadan, Iran)',
    historicalName: 'Impero dell\'Iran — Bacino Petrolifero del Khuzestan e Abadan',
    adminTitle: 'Ostān-e Khūzestān · Raffineria di Abadan (AIOC) & Capolinea Ferroviario di Bandar Shahpur',
    getNote: (s) => {
      if (s <= 1) {
        return 'Khuzestan · Cuore energetico primario dell\'Iran e del Medio Oriente; la monumentale raffineria di Abadan sull\'isola fluviale dello Shatt al-Arab, gestita dalla Anglo-Iranian Oil Company (AIOC), raffina milioni di tonnellate di greggio estratto dai campi di Masjed-e Soleyman e Haftkel.';
      } else if (s <= 4) {
        return 'Khuzestan · Apertura del grande porto marittimo in acque profonde di Bandar Shahpur (Golfo Persico), capolinea meridionale della Ferrovia Trans-Iraniana inaugurata solennemente nell\'agosto 1938; ponte logistico tra il mare e l\'altopiano.';
      } else if (s <= 7) {
        return 'Khuzestan · Con lo scoppio della Seconda Guerra Mondiale la produzione petrolifera di Abadan diviene la risorsa strategica vitale per la Royal Navy nel Mediterraneo e nell\'Oceano Indiano; motovedette della marina britannica vigilano costantemente l\'accesso allo Shatt al-Arab.';
      } else {
        return 'Khuzestan · Durante la guerra anglo-irachena (aprile 1941) truppe della British Indian Army sbarcano a Bassora a poche miglia da Abadan e Khorramshahr, presidiando l\'estuario per prevenire colpi di mano e mettere in sicurezza i complessi petroliferi.';
      }
    },
  },

  IRN_EAZ: {
    id: 'IRN_EAZ',
    name: 'East Azerbaijan',
    nutsName: 'Azerbaigian Orientale (Tabriz)',
    nameLatn: 'Āzarbāyjān-e Sharqī',
    nameEngl: 'East Azerbaijan Province',
    modernName: 'Provincia dell\'Azerbaigian Orientale (Tabriz, Iran)',
    historicalName: 'Impero dell\'Iran — Azerbaigian Orientale (Tabriz)',
    adminTitle: 'Ostān-e Āzarbāyjān-e Sharqī (Tabriz & Altopiano di Sahand)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Tabriz · Seconda metropoli dell\'impero e centro economico dell\'Azerbaigian iraniano; famoso per il monumentale bazar storico coperto e le manifatture tessili di tappeti e cuoio; capolinea della ferrovia collegata a Julfa sul confine caucasico sovietico.';
      } else if (s <= 7) {
        return 'Tabriz · Posizione strategica al confine con la RSS Azera e Armena; transito di merci commerciali e monitoraggio rigoroso della frontiera fluviale dell\'Aras contro la penetrazione di emissari comunisti.';
      } else {
        return 'Tabriz · Presidio della 3ª Divisione dell\'esercito iraniano; la crescente concentrazione di forze dell\'Armata Rossa oltre l\'Aras alimenta forti allarmi nella comunità commerciale e tra i vertici militari di frontiera.';
      }
    },
  },

  IRN_WAZ: {
    id: 'IRN_WAZ',
    name: 'West Azerbaijan',
    nutsName: 'Azerbaigian Occidentale (Urmia)',
    nameLatn: 'Āzarbāyjān-e Gharbī',
    nameEngl: 'West Azerbaijan Province',
    modernName: 'Provincia dell\'Azerbaigian Occidentale (Urmia / Rezaieh, Iran)',
    historicalName: 'Impero dell\'Iran — Azerbaigian Occidentale (Rezaieh)',
    adminTitle: 'Ostān-e Āzarbāyjān-e Gharbī (Rezaieh / Urmia & Bacino Lacustre)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Rezaieh (Urmia) · Fertile bacino agricolo sulla riva occidentale del grande lago salato di Urmia, ribattezzata Rezaieh in onore dello Shah; crocevia di popolazioni azere, curde, assire e armene; frontiera stabilizzata con la Turchia (accordo del 1932).';
      } else {
        return 'Rezaieh · Triplice cerniera geopolitica tra Iran, Turchia e Mandato d\'Iraq; pattugliamento delle piste montane dello Zagros settentrionale contro il contrabbando d\'armi e i moti delle tribù curde.';
      }
    },
  },

  IRN_ARD: {
    id: 'IRN_ARD',
    name: 'Ardabil',
    nutsName: 'Ardabil',
    nameLatn: 'Ardabīl',
    nameEngl: 'Ardabil Province',
    modernName: 'Provincia di Ardabil (Iran)',
    historicalName: 'Impero dell\'Iran — Territorio di Ardabil',
    adminTitle: 'Ostān-e Ardabīl (Santuario dello Sheikh Safi & Massiccio del Sabalan)',
    getNote: (s) => {
      return 'Ardabil · Culla spirituale della dinastia Safavide con il magnifico Santuario dello Sheikh Safi al-Din; altopiano montuoso dominato dal vulcano Sabalan; mercato di cereali e tappeti; posto di blocco di frontiera di Bileh Savar verso il Caspio sovietico.';
    },
  },

  IRN_GIL: {
    id: 'IRN_GIL',
    name: 'Gilan',
    nutsName: 'Gilan (Rasht)',
    nameLatn: 'Gīlān',
    nameEngl: 'Gilan Province',
    modernName: 'Provincia di Gilan (Rasht, Iran)',
    historicalName: 'Impero dell\'Iran — Costa Caspica del Gilan',
    adminTitle: 'Ostān-e Gīlān (Rasht & Scalo Navale Caspico di Bandar Pahlavi / Anzali)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Gilan · Regione subtropicale caspica ricca di risaie, piantagioni di tè e sericoltura; Rasht è vivace polo intellettuale e commerciale; il vicino porto di Bandar Pahlavi (Bandar-e Anzali) è il principale scalo marittimo verso la Russia e l\'URSS.';
      } else {
        return 'Gilan · Bandar Pahlavi movimenta il commercio con Baku e Astrachan\'; scalo doganale e base delle motovedette della Flottiglia Caspica iraniana; monitoraggio della navigazione sovietica nel bacino meridionale del Caspio.';
      }
    },
  },

  IRN_MAZ: {
    id: 'IRN_MAZ',
    name: 'Mazandaran',
    nutsName: 'Mazandaran (Sari)',
    nameLatn: 'Māzandarān',
    nameEngl: 'Mazandaran Province',
    modernName: 'Provincia di Mazandaran (Sari, Iran)',
    historicalName: 'Impero dell\'Iran — Mazandaran e Viadotto di Veresk',
    adminTitle: 'Ostān-e Māzandarān (Sari, Babol, Alasht & Viadotto di Veresk)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Mazandaran · Terra natale di Reza Shah (nato ad Alasht); rigogliose foreste caspiche e vette dell\'Alborz; sede della celebre impresa ingegneristica della Ferrovia Trans-Iraniana culminata nello spettacolare viadotto di Veresk (Pol-e Veresk), capolavoro di arditezza tecnica inaugurato nel 1938.';
      } else {
        return 'Mazandaran · Arteria di trasporto vitale dell\'impero; il viadotto di Veresk e le gallerie montane dell\'Alborz sono presidiati da distaccamenti armati della gendarmeria per garantire la continuità dei collegamenti tra Teheran e la costa settentrionale.';
      }
    },
  },

  IRN_GLS: {
    id: 'IRN_GLS',
    name: 'Golestan',
    nutsName: 'Golestan (Gorgan)',
    nameLatn: 'Golestān',
    nameEngl: 'Golestan Province',
    modernName: 'Provincia del Golestan (Gorgan, Iran)',
    historicalName: 'Impero dell\'Iran — Piana di Gorgan e Golestan',
    adminTitle: 'Ostān-e Golestān (Gorgan / Asterabad & Capolinea di Bandar Shah)',
    getNote: (s) => {
      return 'Gorgan (Golestan) · Fertile pianura alluvionale tra i monti dell\'Alborz e le steppe turkmene; floride coltivazioni di cotone, grano e tabacco; porto e capolinea settentrionale della Ferrovia Trans-Iraniana a Bandar Shah (Bandar Torkaman) sul Mar Caspio, a ridosso del confine con la RSS Turkmena.';
    },
  },

  IRN_ESF: {
    id: 'IRN_ESF',
    name: 'Esfahan',
    nutsName: 'Isfahan',
    nameLatn: 'Eṣfahān',
    nameEngl: 'Isfahan Province',
    modernName: 'Provincia di Isfahan (Iran)',
    historicalName: 'Impero dell\'Iran — Altopiano di Isfahan',
    adminTitle: 'Ostān-e Eṣfahān · Capitale Safavide & Polo Tessile dell\'Altopiano',
    getNote: (s) => {
      if (s <= 4) {
        return 'Isfahan (Eṣfahān) · Gloriosa capitale safavide ("Metà del Mondo"), celebre per i capolavori di Piazza Naqsh-e Jahan, il Palazzo Ali Qapu e il Ponte Khaju; centro di rapida industrializzazione con le moderne fabbriche tessili statali (cotone e lana) inaugurate sotto il patronato imperiale.';
      } else {
        return 'Isfahan · Nucleo produttivo e deposito logistico primario dell\'esercito iraniano, situato strategicamente nel cuore dell\'altopiano centrale al riparo dalle vulnerabilità confinarie.';
      }
    },
  },

  IRN_FRS: {
    id: 'IRN_FRS',
    name: 'Fars',
    nutsName: 'Fars (Shiraz)',
    nameLatn: 'Fārs',
    nameEngl: 'Fars Province',
    modernName: 'Provincia di Fars (Shiraz e Persepoli, Iran)',
    historicalName: 'Impero dell\'Iran — Culla del Fars e Persepoli',
    adminTitle: 'Ostān-e Fārs (Shiraz, Persepoli / Takht-e Jamshid & Culla della Persia)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Fars · Culla millenaria della civiltà persiana achemenide e sassanide; scavi archeologici monumentali a Persepoli (Takht-e Jamshid) e Pasargade diretti dall\'archeologo Ernst Herzfeld; Shiraz è capitale d\'arte, giardini e poesia; campagne di disarmo forzato e sedentarizzazione delle potenti tribù nomadi Qashqai.';
      } else {
        return 'Fars · Presidio militare della 6ª Divisione imperiale a Shiraz; vigilanza delle comunicazioni carovaniere e controllo dei passi montani tra l\'altopiano interno e il Golfo Persico.';
      }
    },
  },

  IRN_KMS: {
    id: 'IRN_KMS',
    name: 'Kermanshah',
    nutsName: 'Kermanshah',
    nameLatn: 'Kermānshāh',
    nameEngl: 'Kermanshah Province',
    modernName: 'Provincia di Kermanshah (Iran)',
    historicalName: 'Impero dell\'Iran — Piazzaforte di Kermanshah',
    adminTitle: 'Ostān-e Kermānshāh (Piazzaforte dello Zagros, Raffineria & Passo di Khosravi)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Kermanshah · Porta strategica occidentale dell\'Iran sullo Zagros; importante snodo per la raffineria petrolifera sussidiaria della AIOC alimentata dal campo di Naft Shahr; arteria viaria primaria verso Baghdad e i luoghi santi sciiti in Iraq attraverso il Passo di Khosravi.';
      } else {
        return 'Kermanshah · Nell\'aprile 1941 lo scoppio della guerra anglo-irachena di Rashid Ali accende le ostilità oltre il confine; le truppe iraniane presidiano il Passo di Khosravi e la raffineria di Kermanshah in stato di allerta difensiva per prevenire sconfinamenti o ribellioni tribali.';
      }
    },
  },

  IRN_KMS_WEST: {
    id: 'IRN_KMS_WEST',
    name: 'Kermanshah Occidentale (Qasr-e Shirin, Naft-e Shahr & Sumar)',
    nutsName: 'Kermanshah Occidentale (Qasr-e Shirin)',
    nameLatn: 'Qaṣr-e Shīrīn / Kermānshāh',
    nameEngl: 'Western Kermanshah (Qasr-e Shirin)',
    modernName: 'Kermanshah Occidentale — Qasr-e Shirin, Naft-e Shahr & Sumar (Iran)',
    historicalName: 'Impero dell\'Iran — Settore di Qasr-e Shirin (Kermanshah)',
    adminTitle: 'Ostān-e Kermānshāh (Passo di Khosravi, Qasr-e Shirin & Naft-e Shahr)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Qasr-e Shirin · Porta frontaliera occidentale della provincia di Kermanshah verso la Mesopotamia irachena attraverso il Passo di Khosravi e i campi di Naft-e Shahr.';
      } else {
        return 'Qasr-e Shirin · Settore confinario di Kermanshah sul confine iraniano-iracheno, presidiato lungo la direttrice verso Baghdad.';
      }
    },
  },

  IRN_KRD: {
    id: 'IRN_KRD',
    name: 'Kordestan',
    nutsName: 'Kurdistan (Sanandaj)',
    nameLatn: 'Kordestān',
    nameEngl: 'Kurdistan Province',
    modernName: 'Provincia del Kurdistan (Sanandaj, Iran)',
    historicalName: 'Impero dell\'Iran — Altopiano del Kurdistan',
    adminTitle: 'Ostān-e Kordestān (Sanandaj & Monti Zagros)',
    getNote: (s) => {
      return 'Kurdistan (Kordestān) · Regione montuosa degli Zagros popolata da comunità curde; capoluogo Sanandaj; rigida applicazione del programma statale di censimento, scolarizzazione in lingua persiana e coscrizione militare obbligatoria imposto dai governatori militari di Reza Shah.';
    },
  },

  IRN_ILM: {
    id: 'IRN_ILM',
    name: 'Ilam',
    nutsName: 'Ilam',
    nameLatn: 'Īlām',
    nameEngl: 'Ilam Province',
    modernName: 'Provincia di Ilam (Iran)',
    historicalName: 'Impero dell\'Iran — Territorio di Ilam (Pusht-e Kuh)',
    adminTitle: 'Ostān-e Īlām (Pusht-e Kuh & Catena del Kabir Kuh)',
    getNote: (s) => {
      return 'Ilam · Territorio frontaliero storicamente noto come Pusht-e Kuh; integrato con fermezza nell\'amministrazione centralizzata dopo la caduta dell\'ultimo Vali feudale; presidio confinaio della gendarmeria imperiale affacciato sulla piana mesopotamica di Amara e Kut.';
    },
  },

  IRN_ILM_WEST: {
    id: 'IRN_ILM_WEST',
    name: 'Ilam Occidentale (Mehran & Dehloran)',
    nutsName: 'Ilam Occidentale (Mehran & Dehloran)',
    nameLatn: 'Mehrān / Dehlorān (Īlām)',
    nameEngl: 'Western Ilam (Mehran & Dehloran)',
    modernName: 'Ilam Occidentale — Mehran & Dehloran (Iran)',
    historicalName: 'Impero dell\'Iran — Settore di Mehran & Dehloran (Ilam)',
    adminTitle: 'Ostān-e Īlām (Fascia di Mehran & Dehloran ai piedi dello Zagros)',
    getNote: (s) => {
      return 'Mehran e Dehloran · Fascia frontaliera occidentale della provincia di Ilam ai piedi dei Monti Zagros, affacciata sulla piana irachena di Wasit e Maysan.';
    },
  },

  IRN_KHZ_WEST: {
    id: 'IRN_KHZ_WEST',
    name: 'Khuzestan Occidentale (Khorramshahr, Bostan & Hoveyzeh)',
    nutsName: 'Khuzestan Occidentale (Khorramshahr)',
    nameLatn: 'Khorramshahr / Khūzestān Occidentale',
    nameEngl: 'Western Khuzestan (Khorramshahr)',
    modernName: 'Khuzestan Occidentale — Khorramshahr, Bostan & Hoveyzeh (Iran)',
    historicalName: 'Impero dell\'Iran — Porto di Khorramshahr & Khuzestan Occidentale',
    adminTitle: 'Ostān-e Khūzestān (Porto di Khorramshahr, Shatt al-Arab, Bostan & Hoveyzeh)',
    getNote: (s) => {
      return 'Khorramshahr e Khuzestan Occidentale · Porto strategico iraniano sulla confluenza del Karun con lo Shatt al-Arab e fascia occidentale di Bostan, Hoveyzeh e Susangerd.';
    },
  },

  IRN_LOR: {
    id: 'IRN_LOR',
    name: 'Lorestan',
    nutsName: 'Lorestan (Khorramabad)',
    nameLatn: 'Lorestān',
    nameEngl: 'Lorestan Province',
    modernName: 'Provincia di Lorestan (Khorramabad, Iran)',
    historicalName: 'Impero dell\'Iran — Lorestan e Fortezza di Falak-ol-Aflak',
    adminTitle: 'Ostān-e Lorestān (Khorramabad & Fortezza di Falak-ol-Aflak)',
    getNote: (s) => {
      return 'Lorestan · Cuore montano delle tribù dei Lori, pacificato con il ferro e con il fuoco dal Generale Amir Ahmadi; la fortezza sassanide di Falak-ol-Aflak a Khorramabad funge da presidio militare imperiale lungo la strada camionabile tra Teheran e il Khuzestan.';
    },
  },

  IRN_BSH: {
    id: 'IRN_BSH',
    name: 'Bushehr',
    nutsName: 'Bushehr',
    nameLatn: 'Būshehr',
    nameEngl: 'Bushehr Province',
    modernName: 'Provincia di Bushehr (Iran)',
    historicalName: 'Impero dell\'Iran — Porto di Bushehr e Golfo Persico',
    adminTitle: 'Ostān-e Būshehr (Porto di Bushehr, Sede Consolare Britannica & Isola di Kharg)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Bushehr · Storico scalo commerciale marittimo del Golfo Persico e sede della residenza consolare britannica; punto d\'imbarco delle carovane verso Shiraz; base navale delle prime cannoniere della Marina Imperiale Iraniana (Babr e Palang).';
      } else {
        return 'Bushehr · Controllo navale britannico sulle rotte marittime mercantili nel Golfo; l\'Isola di Kharg funge da punto d\'ancoraggio strategico per il pattugliamento delle acque territoriali.';
      }
    },
  },

  IRN_HRZ: {
    id: 'IRN_HRZ',
    name: 'Hormozgan',
    nutsName: 'Hormozgan (Bandar Abbas)',
    nameLatn: 'Hormozgān',
    nameEngl: 'Hormozgan Province',
    modernName: 'Provincia di Hormozgan (Bandar Abbas, Iran)',
    historicalName: 'Impero dell\'Iran — Stretto di Hormuz e Isole del Golfo',
    adminTitle: 'Ostān-e Hormozgān (Bandar Abbas, Stretto di Hormuz & Isole di Qeshm e Kish)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Hormozgan · Posizione di vertice sullo Stretto di Hormuz; Bandar Abbas è porto commerciale per il sud-est dell\'Iran; sovranità imperiale riaffermata sulle isole del Golfo (Qeshm, Hormuz, Larak, Lavan, Kish e Henjam, da cui la marina britannica ha evacuato le basi nel 1935).';
      } else {
        return 'Hormozgan · Snodo strategico primario per il transito delle petroliere nel Golfo Persico; batterie di costa e stazioni di vedetta iraniane vigilano sullo Stretto di Hormuz a guardia delle rotte verso l\'Oceano Indiano.';
      }
    },
  },

  IRN_SIS: {
    id: 'IRN_SIS',
    name: 'Sistan and Baluchestan',
    nutsName: 'Sistan e Baluchistan (Zahedan)',
    nameLatn: 'Sīstān va Balūchestān',
    nameEngl: 'Sistan and Baluchestan Province',
    modernName: 'Provincia del Sistan e Baluchistan (Zahedan e Chabahar, Iran)',
    historicalName: 'Impero dell\'Iran — Frontiera del Sistan e Baluchistan',
    adminTitle: 'Ostān-e Sīstān va Balūchestān (Zahedan, Bacino dell\'Helmand & Porto di Chabahar)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Sistan e Baluchistan · Vasta frontiera orientale semiarida; Zahedan è capolinea della ferrovia a scartamento largo collegata alla rete del British Raj a Quetta; la piana del Sistan è alimentata dalle acque del fiume Helmand al confine afghano; il porto di Chabahar costituisce l\'unico sbocco oceanico diretto dell\'Iran sul Mare Arabico.';
      } else {
        return 'Sistan e Baluchistan · Settore di frontiera presidiato da contingenti di cavalleria e guardie di frontiera; monitoraggio delle carovane nomadi tra Baluchistan iraniano e Baluchistan britannico.';
      }
    },
  },

  IRN_KRR: {
    id: 'IRN_KRR',
    name: 'Razavi Khorasan',
    nutsName: 'Khorasan Razavi (Mashhad)',
    nameLatn: 'Khorāsān-e Razavī',
    nameEngl: 'Razavi Khorasan Province',
    modernName: 'Provincia del Khorasan Razavi (Mashhad, Iran)',
    historicalName: 'Impero dell\'Iran — Khorasan e Mashhad Sacra',
    adminTitle: 'Ostān-e Khorāsān-e Razavī (Mashhad & Santuario dell\'Imam Reza)',
    getNote: (s) => {
      if (s <= 4) {
        return 'Mashhad (Khorasan) · Capitale spirituale dell\'Iran sciita con il colossale complesso del Santuario dell\'Imam Reza; teatro della sanguinosa rivolta della moschea di Goharshad (1935) contro le riforme laiciste di Reza Shah; crocevia commerciale con l\'Afghanistan (Herat) e il Turkmenistan.';
      } else {
        return 'Mashhad · Centro di comando della 9ª Divisione dell\'esercito imperiale; guarnigione di frontiera schierata lungo la catena del Kopet Dag a protezione dei confini con l\'Unione Sovietica.';
      }
    },
  },

  IRN_KRN: {
    id: 'IRN_KRN',
    name: 'North Khorasan',
    nutsName: 'Khorasan Settentrionale (Bojnord)',
    nameLatn: 'Khorāsān-e Shomālī',
    nameEngl: 'North Khorasan Province',
    modernName: 'Provincia del Khorasan Settentrionale (Bojnord, Iran)',
    historicalName: 'Impero dell\'Iran — Khorasan Settentrionale',
    adminTitle: 'Ostān-e Khorāsān-e Shomālī (Bojnord & Monti Kopet Dag)',
    getNote: (s) => {
      return 'Bojnord · Territorio montuoso settentrionale del Kopet Dag popolato da comunità curde e turkmene; presidio di confine imperiale a nord della valle dell\'Atrek verso Ashgabat (RSS Turkmena).';
    },
  },

  IRN_KRS: {
    id: 'IRN_KRS',
    name: 'South Khorasan',
    nutsName: 'Khorasan Meridionale (Birjand)',
    nameLatn: 'Khorāsān-e Jonūbī',
    nameEngl: 'South Khorasan Province',
    modernName: 'Provincia del Khorasan Meridionale (Birjand, Iran)',
    historicalName: 'Impero dell\'Iran — Khorasan Meridionale (Birjand)',
    adminTitle: 'Ostān-e Khorāsān-e Jonūbī (Birjand & Deserto di Lut)',
    getNote: (s) => {
      return 'Birjand · Oasi mercantile e centro rinomato per la produzione di zafferano e berberis; storicamente amministrato dalla potente famiglia nobiliare degli Alam; frontiera carovaniera desertica verso l\'Afghanistan.';
    },
  },

  IRN_KRM: {
    id: 'IRN_KRM',
    name: 'Kerman',
    nutsName: 'Kerman',
    nameLatn: 'Kermān',
    nameEngl: 'Kerman Province',
    modernName: 'Provincia di Kerman (Iran)',
    historicalName: 'Impero dell\'Iran — Oasi di Kerman e Cittadella di Bam',
    adminTitle: 'Ostān-e Kermān (Cittadella di Bam, Miniere dell\'Altopiano & Deserto di Lut)',
    getNote: (s) => {
      return 'Kerman · Storico centro manifatturiero mondiale di tappeti persiani ai margini del Deserto di Lut; roccaforte millenaria della Cittadella fortificata di Bam (Arg-e Bam); nodo carovaniero protetto verso il sud-est e il Golfo.';
    },
  },

  IRN_YZD: {
    id: 'IRN_YZD',
    name: 'Yazd',
    nutsName: 'Yazd',
    nameLatn: 'Yazd',
    nameEngl: 'Yazd Province',
    modernName: 'Provincia di Yazd (Iran)',
    historicalName: 'Impero dell\'Iran — Oasi di Yazd',
    adminTitle: 'Ostān-e Yazd (Oasi della Via della Seta, Qanat Millenari & Torri del Vento)',
    getNote: (s) => {
      return 'Yazd · Oasi del deserto celebre per i qanat sotterranei, le torri del vento (badgir) e l\'architettura in argilla; santuario spirituale mondiale della fede zoroastriana con il Tempio del Fuoco Atash Behram e le Torri del Silenzio.';
    },
  },

  IRN_HAM: {
    id: 'IRN_HAM',
    name: 'Hamadan',
    nutsName: 'Hamadan (Ecbatana)',
    nameLatn: 'Hamadān',
    nameEngl: 'Hamadan Province',
    modernName: 'Provincia di Hamadan (Ecbatana, Iran)',
    historicalName: 'Impero dell\'Iran — Hamadan (Ecbatana)',
    adminTitle: 'Ostān-e Hamadān (Antica Ecbatana dei Medi & Mausoleo di Avicenna)',
    getNote: (s) => {
      return 'Hamadan · Antica Ecbatana capitale dell\'Impero Medo ai piedi del Monte Alvand; snodo viario primario tra Teheran, lo Zagros e l\'Iraq; florido mercato agricolo, cerealicolo e artigianale.';
    },
  },

  IRN_QOM: {
    id: 'IRN_QOM',
    name: 'Qom',
    nutsName: 'Qom',
    nameLatn: 'Qom',
    nameEngl: 'Qom Province',
    modernName: 'Provincia di Qom (Città Santa di Qom, Iran)',
    historicalName: 'Impero dell\'Iran — Città Santa di Qom',
    adminTitle: 'Ostān-e Qom (Città Santa Sciita & Santuario di Fatima Masumeh)',
    getNote: (s) => {
      return 'Qom · Roccaforte teologica dell\'Islam sciita con il venerato Santuario di Fatima Masumeh e gli haza (seminari); centro della rigorosa opposizione clericale alle riforme laiciste e al codice civile occidentale varato da Reza Shah.';
    },
  },

  IRN_MRK: {
    id: 'IRN_MRK',
    name: 'Markazi',
    nutsName: 'Markazi (Arak)',
    nameLatn: 'Markazī',
    nameEngl: 'Markazi Province',
    modernName: 'Provincia di Markazi (Arak, Iran)',
    historicalName: 'Impero dell\'Iran — Provincia Centrale (Arak)',
    adminTitle: 'Ostān-e Markazī (Arak / Sultanabad & Snodo della Ferrovia Trans-Iraniana)',
    getNote: (s) => {
      return 'Arak (Markazi) · Polo industriale e snodo fondamentale della Ferrovia Trans-Iraniana nel suo percorso tra l\'altopiano di Teheran e le valli del sud; famosa manifattura di tappeti di Sarouk esportati in tutto il mondo.';
    },
  },

  IRN_ALB: {
    id: 'IRN_ALB',
    name: 'Alborz',
    nutsName: 'Alborz (Karaj)',
    nameLatn: 'Alborz',
    nameEngl: 'Alborz Province',
    modernName: 'Provincia di Alborz (Karaj, Iran)',
    historicalName: 'Impero dell\'Iran — Massiccio dell\'Alborz e Karaj',
    adminTitle: 'Ostān-e Alborz (Karaj, Facoltà di Agraria & Passo di Chalous)',
    getNote: (s) => {
      return 'Karaj (Alborz) · Sbocco naturale a ovest di Teheran verso la spettacolare strada montana di Chalous attraverso la catena dell\'Alborz; sede della prestigiosa Facoltà di Agraria e delle piantagioni sperimentali statali.';
    },
  },

  IRN_QAZ: {
    id: 'IRN_QAZ',
    name: 'Qazvin',
    nutsName: 'Qazvin',
    nameLatn: 'Qazvīn',
    nameEngl: 'Qazvin Province',
    modernName: 'Provincia di Qazvin (Iran)',
    historicalName: 'Impero dell\'Iran — Piana di Qazvin',
    adminTitle: 'Ostān-e Qazvīn (Piazzaforte della Piana & Valico verso l\'Azerbaigian)',
    getNote: (s) => {
      return 'Qazvin · Antica capitale safavide e snodo strategico di collegamento tra Teheran, il Mar Caspio e l\'Azerbaigian; piazzaforte militare sede di caserme e depositi di rifornimento dell\'esercito imperiale.';
    },
  },

  IRN_ZAN: {
    id: 'IRN_ZAN',
    name: 'Zanjan',
    nutsName: 'Zanjan',
    nameLatn: 'Zanjān',
    nameEngl: 'Zanjan Province',
    modernName: 'Provincia di Zanjan (Iran)',
    historicalName: 'Impero dell\'Iran — Altopiano di Zanjan',
    adminTitle: 'Ostān-e Zanjān (Zanjan & Cupola di Soltaniyeh)',
    getNote: (s) => {
      return 'Zanjan · Altopiano strategico famoso per la vicina Cupola di Soltaniyeh (mausoleo ilkhanide del XIV secolo); fiorente artigianato di posateria e lavorazione del rame; corridoio obbligato tra Teheran e Tabriz.';
    },
  },

  IRN_SEM: {
    id: 'IRN_SEM',
    name: 'Semnan',
    nutsName: 'Semnan',
    nameLatn: 'Semnān',
    nameEngl: 'Semnan Province',
    modernName: 'Provincia di Semnan (Iran)',
    historicalName: 'Impero dell\'Iran — Fascia Oasica di Semnan',
    adminTitle: 'Ostān-e Semnān (Porta del Khorasan & Confine del Dasht-e Kavir)',
    getNote: (s) => {
      return 'Semnan · Fascia di oasi tra i versanti meridionali dell\'Alborz e l\'arida distesa salina del Dasht-e Kavir; passaggio chiave della strada militare e carovaniera verso il Khorasan e Mashhad.';
    },
  },

  IRN_CHB: {
    id: 'IRN_CHB',
    name: 'Chahar Mahall and Bakhtiari',
    nutsName: 'Chahar Mahal e Bakhtiari (Shahr-e Kord)',
    nameLatn: 'Chahār Maḥāl va Bakhtīārī',
    nameEngl: 'Chaharmahal and Bakhtiari Province',
    modernName: 'Provincia di Chahar Mahal e Bakhtiari (Shahr-e Kord, Iran)',
    historicalName: 'Impero dell\'Iran — Terre dei Bakhtiari',
    adminTitle: 'Ostān-e Chahār Maḥāl va Bakhtīārī (Terra dei Bakhtiari & Fiume Karun)',
    getNote: (s) => {
      return 'Chahar Mahal e Bakhtiari · Regione d\'alta quota dello Zagros e sorgente dei fiumi Karun e Zayandeh; culla delle potenti confederazioni tribali nomadi dei Bakhtiari, sottoposte a rigido disarmo e sorveglianza militare da parte di Reza Shah.';
    },
  },

  IRN_KBD: {
    id: 'IRN_KBD',
    name: 'Kohgiluyeh and Buyer Ahmad',
    nutsName: 'Kohgiluyeh e Buyer Ahmad (Yasuj)',
    nameLatn: 'Kohgīlūyeh va Būyer-Aḥmad',
    nameEngl: 'Kohgiluyeh and Boyer-Ahmad Province',
    modernName: 'Provincia di Kohgiluyeh e Buyer Ahmad (Yasuj, Iran)',
    historicalName: 'Impero dell\'Iran — Massiccio del Monte Dena',
    adminTitle: 'Ostān-e Kohgīlūyeh va Būyer-Aḥmad (Yasuj & Catena del Monte Dena)',
    getNote: (s) => {
      return 'Kohgiluyeh e Buyer Ahmad · Impervio territorio montuoso dominato dalla catena del Monte Dena; storicamente caratterizzato dalla resistenza armata dei clan guerrieri Buyer-Ahmad, pacificati dopo prolungate spedizioni militari negli anni Trenta.';
    },
  },
};

/**
 * Risolve lo stato geopolitico di una provincia iraniana per uno step temporale specifico.
 */
// Alias per codici alternativi provinciali iraniani
IRAN_PROVINCES_META['IRN_GOL'] = IRAN_PROVINCES_META['IRN_GLS'];
IRAN_PROVINCES_META['IRN_NKH'] = IRAN_PROVINCES_META['IRN_KRN'];
IRAN_PROVINCES_META['IRN_RKH'] = IRAN_PROVINCES_META['IRN_KRR'];
IRAN_PROVINCES_META['IRN_KHU'] = IRAN_PROVINCES_META['IRN_KHZ'];
IRAN_PROVINCES_META['IRN_KSH'] = IRAN_PROVINCES_META['IRN_KMS'];
IRAN_PROVINCES_META['IRN_ILA'] = IRAN_PROVINCES_META['IRN_ILM'];
IRAN_PROVINCES_META['IRN_FAR'] = IRAN_PROVINCES_META['IRN_FRS'];
IRAN_PROVINCES_META['IRN_BUS'] = IRAN_PROVINCES_META['IRN_BSH'];
IRAN_PROVINCES_META['IRN_HOR'] = IRAN_PROVINCES_META['IRN_HRZ'];
IRAN_PROVINCES_META['IRN_KOR'] = IRAN_PROVINCES_META['IRN_KRD'];
IRAN_PROVINCES_META['IRN_MAR'] = IRAN_PROVINCES_META['IRN_MRK'];
IRAN_PROVINCES_META['IRN_YAZ'] = IRAN_PROVINCES_META['IRN_YZD'];
IRAN_PROVINCES_META['IRN_KER'] = IRAN_PROVINCES_META['IRN_KRM'];
IRAN_PROVINCES_META['IRN_SKH'] = IRAN_PROVINCES_META['IRN_KRS'];

const IRAN_SOV_NORTH_ZONE = new Set([
  'IRN_EAZ', 'IRN_WAZ', 'IRN_ARD', 'IRN_GIL', 'IRN_MAZ', 'IRN_GLS', 'IRN_GOL',
  'IRN_KRN', 'IRN_NKH', 'IRN_KRR', 'IRN_RKH', 'IRN_ZAN', 'IRN_QAZ', 'IRN_SEM'
]);

const IRAN_UK_SOUTH_ZONE = new Set([
  'IRN_KHZ', 'IRN_KHZ_WEST', 'IRN_KHU', 'IRN_KMS', 'IRN_KMS_WEST', 'IRN_KSH',
  'IRN_ILM', 'IRN_ILM_WEST', 'IRN_ILA', 'IRN_LOR',
  'IRN_FRS', 'IRN_FAR', 'IRN_BSH', 'IRN_BUS', 'IRN_HRZ', 'IRN_HOR', 'IRN_KBD',
  'IRN_CHB', 'IRN_HAM', 'IRN_KRD', 'IRN_KOR'
]);

function resolveIranMetaAtStep(meta: IranProvinceInfo, s: number): ResolvedTerritory {
  if (s >= 67) {
    const isTehran = meta.id === 'IRN_TEH';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    return makeResult(
      'IRN',
      isTehran
        ? `Tehran — Repubblica Islamica dell'Iran (Accordo Algeri 1975 Accettato da Iraq 15 Ago · Neutralità Crisi Kuwait 1990)`
        : isKhuzestan
        ? `${meta.name} — Confine Iraq–Iran Stabilizzato (Accordo Algeri 1975 · Ago–Dic 1990)`
        : `${meta.historicalName} (Repubblica Islamica dell'Iran — Khamenei / Rafsanjani 1990)`,
      isTehran
        ? "15 Agosto – 31 Dicembre 1990 (Teheran — Crisi del Golfo): dopo l'invasione irachena del Kuwait (2 ago), Saddam Hussein invia il 15 agosto la lettera con cui accetta il Trattato di Algeri del 1975 e avvia lo scambio dei prigionieri e il ritiro dagli ultimi lembi di confine. L'Iran condanna l'annessione del Kuwait ma mantiene una linea di neutralità attiva."
        : `15 Agosto – 31 Dicembre 1990 (${meta.name} — Repubblica Islamica dell'Iran): l'accettazione formale irachena dell'Accordo di Algeri del 1975 consolida il confine occidentale mentre il Golfo Persico si mobilita per la crisi del Kuwait.`,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Guida Suprema Ali Khamenei · Pres. Rafsanjani (Dic 1990)`
    );
  }
  if (s >= 66) {
    const isTehran = meta.id === 'IRN_TEH';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    return makeResult(
      'IRN',
      isTehran
        ? `Tehran — Repubblica Islamica dell'Iran (Morte Khomeini 3 Giu · Guida Khamenei & Pres. Rafsanjani 1989)`
        : isKhuzestan
        ? `${meta.name} — Ricostruzione Dopoguerra & Tregua UNIIMOG (Iran 1989)`
        : `${meta.historicalName} (Repubblica Islamica dell'Iran — Era Khamenei / Rafsanjani 1989)`,
      isTehran
        ? "3 Giugno / 3 Agosto – 31 Dicembre 1989 (Teheran — Successione post-Khomeini): il 3 giugno 1989 muore l'Ayatollah Ruhollah Khomeini; il giorno seguente l'Assemblea degli Esperti nomina Ali Khamenei nuova Guida Suprema. Con la riforma costituzionale del 28 luglio viene abolita la carica di Primo Ministro e il 3 agosto Akbar Hashemi Rafsanjani assume la presidenza."
        : `3 Giugno – 31 Dicembre 1989 (${meta.name} — Repubblica Islamica dell'Iran): dopo la morte dell'Ayatollah Khomeini (3 giu 1989), Ali Khamenei diviene Guida Suprema e Akbar Hashemi Rafsanjani guida la ricostruzione postbellica lungo il confine sorvegliato da UNIIMOG.`,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Guida Suprema Ali Khamenei · Pres. Rafsanjani (Dic 1989)`
    );
  }
  if (s >= 65) {
    const isTehran = meta.id === 'IRN_TEH';
    const isWestFront =
      meta.id === 'IRN_ILM' ||
      meta.id === 'IRN_ILM_WEST' ||
      meta.id === 'IRN_KMS' ||
      meta.id === 'IRN_KMS_WEST' ||
      meta.id === 'IRN_KSH';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    const isHormozgan = meta.id === 'IRN_HRZ' || meta.id === 'IRN_HOR' || meta.id === 'IRN_BSH' || meta.id === 'IRN_BUS';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Cessate il Fuoco UNIIMOG 20 Ago 1988 · Khomeini ancora Guida)`
      : isWestFront
      ? `${meta.name} — Linea di Frontiera Ripristinata & Osservatori UNIIMOG (20 Ago 1988 · Post-Mersad)`
      : isKhuzestan
      ? `${meta.name} — Fine Guerra Iran–Iraq (20 Ago 1988 · Sgombero al-Faw / Majnoon & Tregua UNIIMOG)`
      : isHormozgan
      ? `${meta.name} — Stretto di Hormuz: Praying Mantis (18 Apr), Iran Air 655 (3 Lug) & Tregua 20 Ago 1988`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Fine Guerra Iran–Iraq 20 Ago 1988)`;
    const note1988 = isHormozgan
      ? `18 Aprile / 3 Luglio / 20 Agosto 1988 (${meta.name} — Stretto di Hormuz): il 18 aprile la US Navy affonda unità navali iraniane in Operation Praying Mantis e il 3 luglio l'incrociatore USS Vincennes abbatte il volo civile Iran Air 655 (290 vittime); dal 20 agosto entra in vigore il cessate il fuoco ONU della Risoluzione 598.`
      : isWestFront
      ? `Luglio – 20 Agosto / 31 Dicembre 1988 (${meta.name} — Fine Guerra & Fronte Occidentale): dopo puntate finali irachene/MEK respinte in Operazione Mersad (lug), il 20 agosto 1988 entra in vigore il cessate il fuoco UNIIMOG ripristinando la linea confinaria del 1975.`
      : `18 Luglio / 20 Agosto – 31 Dicembre 1988 (${meta.name} — Repubblica Islamica dell'Iran): persa al-Faw (apr), Shalamcheh (mag) e le isole di Majnoon (25 giu), Teheran accetta la Risoluzione ONU 598 il 18 luglio; dal 20 agosto entra in vigore il cessate il fuoco sorvegliato da UNIIMOG (Ayatollah Khomeini ancora in vita fino al 3 giu 1989).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1988,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Guida Suprema Ayatollah Ruhollah Khomeini (Cessate il Fuoco 20 Ago 1988)`
    );
  }
  if (s >= 64) {
    const isTehran = meta.id === 'IRN_TEH';
    const isSardasht = meta.id === 'IRN_WAZ';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    const isBushehr = meta.id === 'IRN_BSH' || meta.id === 'IRN_BUS' || meta.id === 'IRN_HRZ' || meta.id === 'IRN_HOR';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Op. Karbala-5, Mantiene al-Faw & Rifiuto Ris. 598 · 1987)`
      : isSardasht
      ? `${meta.name} — Bombardamento Chimico Iracheno di Sardasht (28 Giu 1987 · IRN)`
      : isKhuzestan
      ? `${meta.name} — Base Operazione Karbala-5 (Shalamcheh Gen–Feb 1987) & Mantenimento al-Faw / Majnoon`
      : isBushehr
      ? `${meta.name} — Golfo Persico: Operation Earnest Will USA & Nimble Archer (Lug–Ott 1987)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Karbala-5 & Golfo · 1987)`;
    const note1987 = isSardasht
      ? `28 Giugno – 31 Dicembre 1987 (${meta.name} — Attacco Chimico su Sardasht): il 28 giugno 1987 l'aviazione irachena bombarda con iprite la città iraniana di Sardasht nell'Azerbaigian Occidentale provocando migliaia di vittime civili (pre-cessate il fuoco ago 1988).`
      : isKhuzestan
      ? `Gennaio–Febbraio / 31 Dicembre 1987 (${meta.name} — Operazione Karbala-5 & al-Faw): tra gennaio e febbraio l'Iran lancia la massiccia offensiva Karbala-5 ad est di Bassora (Lago dei Pesci / Shalamcheh) senza espugnare la città; al 31 dicembre l'Iran conserva saldamente la penisola di al-Faw e le isole di Majnoon (IQBA · pre-riconquista irachena apr 1988).`
      : isBushehr
      ? `Luglio–Ottobre / 31 Dicembre 1987 (${meta.name} — Internazionalizzazione del Golfo): da luglio gli USA avviano l'Operation Earnest Will di scorta navale alle petroliere kuwaitiane e in ottobre colpiscono piattaforme iraniane (Operation Nimble Archer).`
      : `31 Dicembre 1987 (${meta.name} — Repubblica Islamica dell'Iran): dopo l'Operazione Karbala-5 su Bassora (gen–feb) e l'attacco chimico di Sardasht (28 giu), Teheran rifiuta ancora il cessate il fuoco della Risoluzione ONU 598 (20 lug) mantenendo al-Faw e Majnoon (IRN_1980 · conflitto ancora attivo).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1987,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Khomeini & Pres. Ali Khamenei (Karbala-5, Sardasht & Rifiuto Ris. 598 · 1987)`
    );
  }
  if (s >= 63) {
    const isTehran = meta.id === 'IRN_TEH';
    const isIlam = meta.id === 'IRN_ILM' || meta.id === 'IRN_ILM_WEST';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    const isBushehr = meta.id === 'IRN_BSH' || meta.id === 'IRN_BUS' || meta.id === 'IRN_HRZ' || meta.id === 'IRN_HOR';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Op. Val-Fajr 8 al-Faw · Riconquista Mehran · 1986 · IRN_1980)`
      : isKhuzestan
      ? `${meta.name} — Base Op. Val-Fajr 8 (Conquista al-Faw Feb 1986) & Majnoon`
      : isIlam
      ? `${meta.name} — Riconquista di Mehran (Op. Karbala 1 · Giu–Lug 1986 · IRN)`
      : isBushehr
      ? `${meta.name} — Tanker War, Stretto di Hormuz & Terminale di Kharg (1986)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Fronte Zagros 1986)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Al-Faw & Mehran · 1986)`;
    const note1986 = isKhuzestan
      ? `9–11 Febbraio / 31 Dicembre 1986 (${meta.name} — Operazione Val-Fajr 8): partendo dal Khuzestan meridionale e attraversando lo Shatt al-Arab, l'Iran conquista e presidia la penisola irachena di al-Faw (governatorato di Bassora IQBA) tagliando l'accesso marittimo di Baghdad e conservando le isole di Majnoon.`
      : isIlam
      ? `Maggio / 30 Giugno–Luglio – 31 Dicembre 1986 (${meta.name} — Battaglia di Mehran): dopo una temporanea occupazione irachena della città frontaliera di Mehran a maggio, l'Iran lancia l'Operazione Karbala 1 (30 giu – lug) riconquistando pienamente Mehran e le alture circostanti ('IRN').`
      : isBushehr
      ? `31 Dicembre 1986 (${meta.name} — Guerra delle Petroliere): proseguono gli attacchi aerei iracheni contro il terminale di Kharg e le navi cisterna nel Golfo Persico con ritorsioni navali iraniane sullo Stretto di Hormuz.`
      : `31 Dicembre 1986 (${meta.name} — Repubblica Islamica dell'Iran): forte dell'occupazione della penisola irachena di al-Faw (feb) e della riconquista di Mehran (lug), l'Iran di Khomeini e Ali Khamenei prosegue il conflitto di attrito con l'Iraq (IRN_1980).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1986,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Khomeini & Pres. Ali Khamenei (Val-Fajr 8 / al-Faw & Karbala 1 · 1986)`
    );
  }
  if (s >= 62) {
    const isTehran = meta.id === 'IRN_TEH';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    const isBushehr = meta.id === 'IRN_BSH' || meta.id === 'IRN_BUS' || meta.id === 'IRN_HRZ' || meta.id === 'IRN_HOR';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Guerra delle Città Mar–Giu & Op. Badr · 1985 · IRN_1980)`
      : isKhuzestan
      ? `${meta.name} — Operazione Badr Paludi Hawizeh (Mar 1985) & Isole Majnoon`
      : isBushehr
      ? `${meta.name} — Terminale di Kharg Sotto Bombardamento & Guerra delle Petroliere (1985)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Fronte Zagros 1985)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Op. Badr & Guerra delle Città · 1985)`;
    const note1985 = isKhuzestan
      ? `11–22 Marzo / 31 Dicembre 1985 (${meta.name} — Operazione Badr): dal Khuzestan e dalle paludi di Hawizeh l'Iran lancia l'Operazione Badr attraversando brevemente il Tigri verso la strada Basra–Baghdad prima dei contrattacchi iracheni; l'Iran mantiene le Isole Majnoon (al-Faw resta irachena pre-feb 1986).`
      : isTehran || isBushehr
      ? `Marzo – 31 Dicembre 1985 (${meta.name} — Guerra delle Città & Terminale di Kharg): tra marzo e giugno 1985 Teheran subisce raid missilistici e aerei nella 'Guerra delle Città' e il terminale petrolifero di Kharg affronta oltre settanta attacchi aerei iracheni nella Tanker War.`
      : `31 Dicembre 1985 (${meta.name} — Repubblica Islamica dell'Iran): prosegue la guerra d'attrito con l'Iraq (Operazione Badr mar 1985 e Guerra delle Città) sotto la Guida Suprema Khomeini e il Pres. Ali Khamenei (bandiera IRN_1980).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1985,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Khomeini & Pres. Ali Khamenei (Op. Badr & Guerra delle Città · 1985)`
    );
  }
  if (s >= 61) {
    const isTehran = meta.id === 'IRN_TEH';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU' || meta.id === 'IRN_KHZ_WEST';
    const isBushehr = meta.id === 'IRN_BSH' || meta.id === 'IRN_BUS' || meta.id === 'IRN_HRZ' || meta.id === 'IRN_HOR';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Op. Kheibar & Guerra delle Petroliere · 1984 · IRN_1980)`
      : isKhuzestan
      ? `${meta.name} — Base Operazione Kheibar & Conquista Isole Majnoon (Feb–Mar 1984 · Iran)`
      : isBushehr
      ? `${meta.name} — Isola di Kharg & Golfo Persico (Guerra delle Petroliere · Tanker War 1984)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Fronte Zagros & Guerriglia Curda 1984)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Op. Kheibar & Tanker War · Dic 1984)`;
    const note1984 = isKhuzestan
      ? `24 Febbraio – 19 Marzo / 31 Dicembre 1984 (${meta.name} — Operazione Kheibar): dalle paludi di Hawizeh al confine del Khuzestan, l'Iran lancia l'Operazione Kheibar conquistando in territorio iracheno le isole petrolifere di Majnoon (governatorato di Bassora, IQBA) nonostante i massicci contrattacchi chimici iracheni.`
      : isBushehr
      ? `Marzo – 31 Dicembre 1984 (${meta.name} — Isola di Kharg & Stretto di Hormuz): esplode la «Guerra delle Petroliere» (Tanker War) nel Golfo Persico con attacchi aerei iracheni contro il terminale petrolifero di Kharg e ritorsioni navali iraniane.`
      : `24 Febbraio – 31 Dicembre 1984 (${meta.name} — Repubblica Islamica dell'Iran): sotto la Guida Suprema Ayatollah Khomeini e il Pres. Ali Khamenei, l'Iran espugna le Isole Majnoon nell'Operazione Kheibar sostenendo l'escalation navale della Guerra delle Petroliere nel Golfo Persico (bandiera IRN_1980).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1984,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Ruhollah Khomeini & Pres. Ali Khamenei (Op. Kheibar & Tanker War · Dic 1984)`
    );
  }
  if (s >= 59) {
    const isTehran = meta.id === 'IRN_TEH';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestanWest = meta.id === 'IRN_KHZ_WEST';
    const isIlamWest = meta.id === 'IRN_ILM_WEST';
    const isKermanshahWest = meta.id === 'IRN_KMS_WEST';
    const isKhuzestanEast = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Liberazione Khorramshahr 24 Mag & Op. Ramadan Lug 1982 · IRN_1980)`
      : isKhuzestanWest
      ? `Khorramshahr / Khuzestan Occidentale — Riconquistata dall'Iran (Op. Beit ol-Moqaddas · 24 Mag 1982)`
      : isIlamWest
      ? `Ilam Occidentale — Mehran & Dehloran (Evacuazione Irachena Giu 1982 · Fronte di Confine)`
      : isKermanshahWest
      ? `Kermanshah Occidentale — Qasr-e Shirin (Ritiro Iracheno Giu 1982 tranne Alture di Confine Contese)`
      : isKhuzestanEast
      ? `Khuzestan Orientale & Abadan — Iran (Base Offensiva Verso Bassora · Op. Ramadan 13 Lug 1982)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Fronte Iran–Iraq & Insurrezione Curda 1982)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Pres. Ali Khamenei · IRN_1980 · 1982)`;
    const note1982 = isKhuzestanWest
      ? `24 Maggio – 31 Dicembre 1982 (Khorramshahr — Khuzestan Liberato): con l'Operazione Beit ol-Moqaddas (30 apr – 24 mag 1982) l'esercito e i Pasdaran dell'Iran liberano la città portuale di Khorramshahr catturando oltre 19.000 prigionieri iracheni e respingendo le truppe dell'Iraq oltre lo Shatt al-Arab.`
      : isIlamWest || isKermanshahWest
      ? `Giugno – 31 Dicembre 1982 (${meta.name} — Ripristino Territoriale Iraniano): dopo la perdita di Khorramshahr, nel giugno 1982 Saddam Hussein ordina il ritiro unilaterale dell'esercito iracheno verso la frontiera internazionale (pur persistendo limitate alture contese di confine) mentre il fronte principale si sposta in territorio iracheno verso Bassora.`
      : isKhuzestanEast
      ? `Maggio – 31 Dicembre 1982 (Khuzestan — Iran): completata la liberazione del Khuzestan con Khorramshahr (24 mag), il 13 luglio 1982 le forze armate iraniane lanciano l'Operazione Ramadan varcando la frontiera verso Bassora in Iraq (settore Shalamcheh / Lago dei Pesci).`
      : `Gennaio – 31 Dicembre 1982 (${meta.name} — Repubblica Islamica dell'Iran): sotto la Guida Suprema Khomeini e il Presidente Ali Khamenei, l'Iran libera Khorramshahr (24 mag) e porta la guerra di trincea oltre il confine iracheno a est di Bassora (bandiera IRN_1980).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1982,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Ruhollah Khomeini & Pres. Ali Khamenei (IRN_1980 · Dic 1982)`
    );
  }
  if (s >= 58) {
    if (meta.id === 'IRN_KHZ_WEST') {
      return makeResult(
        'IRQ',
        'Khuzestan Occidentale — Khorramshahr (Occupazione Militare dell\'Iraq · Dic 1981 · Pre-Mag 1982)',
        'Gennaio – 31 Dicembre 1981 (Khuzestan Occidentale — Guerra Iran–Iraq): nonostante l\'Operazione Samen-ol-A\'emeh abbia rotto l\'assedio di Abadan (27–29 settembre) e l\'Operazione Tariq al-Qods abbia liberato Bostan (dicembre), al 31 dicembre 1981 le forze armate dell\'Iraq mantengono ancora l\'occupazione militare di Khorramshahr (sulla riva occidentale dello Shatt al-Arab / Karun, fino al 24 maggio 1982).',
        'Neutrale',
        'Repubblica dell\'Iraq — Settore Occupato di Khorramshahr (Sponda Ovest · Fino al 24 Mag 1982)'
      );
    }
    if (meta.id === 'IRN_ILM_WEST') {
      return makeResult(
        'IRQ',
        'Ilam Occidentale — Mehran & Dehloran (Occupazione Militare dell\'Iraq · Dic 1981)',
        'Gennaio – 31 Dicembre 1981 (Ilam Occidentale — Guerra Iran–Iraq): le forze armate dell\'Iraq mantengono il controllo della fascia di confine intorno a Mehran e Dehloran al 31 dicembre 1981.',
        'Neutrale',
        'Repubblica dell\'Iraq — Fascia Occupata di Ilam (Mehran & Dehloran · Dic 1981)'
      );
    }
    if (meta.id === 'IRN_KMS_WEST') {
      return makeResult(
        'IRQ',
        'Kermanshah Occidentale — Qasr-e Shirin (Occupazione Militare dell\'Iraq · Dic 1981)',
        'Gennaio – 31 Dicembre 1981 (Kermanshah Occidentale — Guerra Iran–Iraq): l\'esercito dell\'Iraq mantiene l\'occupazione del saliente frontaliero di Qasr-e Shirin e Naft-e Shahr alle pendici dello Zagros.',
        'Neutrale',
        'Repubblica dell\'Iraq — Settore Occupato di Qasr-e Shirin & Naft-e Shahr (Dic 1981)'
      );
    }
    const isTehran = meta.id === 'IRN_TEH';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestanEast = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU';
    const isIlamEast = meta.id === 'IRN_ILM' || meta.id === 'IRN_ILA';
    const isKermanshahEast = meta.id === 'IRN_KMS' || meta.id === 'IRN_KSH';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Fine Crisi Ostaggi 20 Gen · Pres. Ali Khamenei · IRN_1980)`
      : isKhuzestanEast
      ? `Khuzestan Orientale & Abadan — Iran (Assedio di Abadan Spezzato · Op. Samen-ol-A'emeh 27–29 Set & Tariq al-Qods)`
      : isIlamEast
      ? `Ilam Orientale — Repubblica Islamica dell'Iran (Fronte contro l'Iraq · Dic 1981)`
      : isKermanshahEast
      ? `Kermanshah & Sarpol-e Zahab — Repubblica Islamica dell'Iran (Fronte dello Zagros · Dic 1981)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Fronte Iran–Iraq & Insurrezione Curda 1981)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Pres. Ali Khamenei · IRN_1980)`;
    const note1981 = isTehran
      ? `20 Gennaio – 31 Dicembre 1981 (Tehran — Repubblica Islamica dell'Iran): il 20 gennaio, in attuazione degli Accordi di Algeri, l'Iran libera tutti i 52 ostaggi statunitensi mentre Ronald Reagan giura a Washington. Dopo la destituzione di Banisadr (giu), l'attentato del 30 agosto (Rajai/Bahonar) e l'elezione di Ali Khamenei a Presidente (ott 1981), Teheran coordina la controffensiva nel Khuzestan.`
      : isKhuzestanEast
      ? `27–29 Settembre – 31 Dicembre 1981 (Khuzestan Orientale & Abadan — Guerra Iran–Iraq): con l'Operazione Samen-ol-A'emeh (27–29 set 1981) le forze armate iraniane spezzano l'assedio iracheno intorno ad Abadan liberando l'intera riva orientale del Karun; tra novembre e dicembre l'Operazione Tariq al-Qods riconquista Bostan, mentre Khorramshahr sulla riva ovest resta occupata dall'Iraq fino al maggio 1982.`
      : isIlamEast
      ? `Gennaio – 31 Dicembre 1981 (Ilam Orientale — Fronte Iran–Iraq): le forze iraniane mantengono le posizioni montane orientali tra Ilam e il Kabir Kuh di fronte ai reparti iracheni attestati a Mehran.`
      : isKermanshahEast
      ? `Gennaio – 31 Dicembre 1981 (Kermanshah Orientale — Fronte Iran–Iraq): la linea difensiva iraniana presidia Sarpol-e Zahab e i passi dello Zagros contro il saliente iracheno di Qasr-e Shirin.`
      : `Gennaio – 31 Dicembre 1981 (${meta.name} — Repubblica Islamica dell'Iran): sotto la Guida Suprema Khomeini e il nuovo Presidente Ali Khamenei (ottobre 1981), l'Iran spezza l'assedio di Abadan (set) mantenendo mobilitato il fronte contro l'Iraq (bandiera IRN_1980).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1981,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Ruhollah Khomeini & Pres. Ali Khamenei (IRN_1980 · Dic 1981)`
    );
  }
  if (s >= 57) {
    if (meta.id === 'IRN_KHZ_WEST') {
      return makeResult(
        'IRQ',
        'Khuzestan Occidentale — Khorramshahr (Occupazione Militare dell\'Iraq, Nov–Dic 1980)',
        '22 Settembre – 31 Dicembre 1980 (Khuzestan Occidentale — Guerra Iran–Iraq): dopo la denuncia dell\'Accordo di Algeri (17 settembre) e l\'invasione dell\'Iran (22 settembre 1980), le forze armate dell\'Iraq conquistano la città portuale di Khorramshahr il 10 novembre 1980 e occupano una fascia profonda 20–50 km comprendente Bostan, Hoveyzeh e i dintorni di Susangerd, circondando su tre lati Abadan.',
        'Neutrale',
        'Repubblica dell\'Iraq — Settore Occupato del Khuzestan Occidentale (Khorramshahr, Bostan & Hoveyzeh · Dic 1980)'
      );
    }
    if (meta.id === 'IRN_ILM_WEST') {
      return makeResult(
        'IRQ',
        'Ilam Occidentale — Mehran & Dehloran (Occupazione Militare dell\'Iraq, Set–Dic 1980)',
        '22 Settembre – 31 Dicembre 1980 (Ilam Occidentale — Guerra Iran–Iraq): nell\'offensiva iniziale sul fronte centro-meridionale, le truppe dell\'Iraq occupano le città frontaliere di Mehran e Dehloran e le alture confinarie della provincia di Ilam.',
        'Neutrale',
        'Repubblica dell\'Iraq — Fascia Occupata di Ilam (Mehran & Dehloran · Guerra Iran–Iraq Dic 1980)'
      );
    }
    if (meta.id === 'IRN_KMS_WEST') {
      return makeResult(
        'IRQ',
        'Kermanshah Occidentale — Qasr-e Shirin (Occupazione Militare dell\'Iraq, Set–Dic 1980)',
        '22 Settembre – 31 Dicembre 1980 (Kermanshah Occidentale — Guerra Iran–Iraq): lungo l\'asse centrale verso Baghdad, l\'esercito dell\'Iraq occupa la città frontaliera di Qasr-e Shirin e i settori di Naft-e Shahr e Sumar alle porte dello Zagros.',
        'Neutrale',
        'Repubblica dell\'Iraq — Settore Occupato di Qasr-e Shirin, Naft-e Shahr & Sumar (Dic 1980)'
      );
    }
    const isTehran = meta.id === 'IRN_TEH';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestanEast = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU';
    const isIlamEast = meta.id === 'IRN_ILM' || meta.id === 'IRN_ILA';
    const isKermanshahEast = meta.id === 'IRN_KMS' || meta.id === 'IRN_KSH';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Guerra Iran–Iraq · Crisi Ostaggi USA · Bandiera IRN_1980)`
      : isKhuzestanEast
      ? `Khuzestan Orientale & Isola di Abadan — Iran (Assedio Iracheno di Abadan dal 6 Nov 1980 · Difesa di Ahvaz)`
      : isIlamEast
      ? `Ilam Orientale — Repubblica Islamica dell'Iran (Fronte Difensivo contro l'Iraq · Dic 1980)`
      : isKermanshahEast
      ? `Kermanshah & Sarpol-e Zahab — Repubblica Islamica dell'Iran (Fronte sullo Zagros · Dic 1980)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Fronte Iran–Iraq & Insurrezione PDKI Dic 1980)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — Guerra Iran–Iraq & Bandiera IRN_1980)`;
    const note1980 = isTehran
      ? `29 Luglio / 22 Settembre – 31 Dicembre 1980 (Tehran — Repubblica Islamica dell'Iran): il 29 luglio 1980 l'Iran adotta la nuova bandiera ufficiale con il simbolo «Allah» al centro e 22 «Allahu Akbar» (IRN_1980). Dal 22 settembre il Paese resiste all'invasione dell'Iraq (Presidente Abolhassan Banisadr, Guida Suprema Khomeini); al 31 dicembre 1980 i 52 ostaggi statunitensi sono ancora detenuti a Teheran fino al 20 gennaio 1981.`
      : isKhuzestanEast
      ? `22 Settembre – 31 Dicembre 1980 (Khuzestan Orientale & Isola di Abadan — Guerra Iran–Iraq): mentre l'Iraq occupa Khorramshahr (10 nov) e cinge d'assedio Abadan dal 6 novembre 1980, la guarnigione iraniana e i Pasdaran difendono strenuamente l'Isola e la raffineria di Abadan (rifornita via mare ed elicotteri), Ahvaz e Dezful, respingendo l'avanzata irachena oltre il fiume Karun.`
      : isIlamEast
      ? `Settembre – 31 Dicembre 1980 (Ilam Orientale — Fronte Iran–Iraq): mentre l'Iraq occupa i centri confinari di Mehran e Dehloran a ovest, le forze della Repubblica Islamica dell'Iran difendono la città di Ilam e i valichi del Kabir Kuh.`
      : isKermanshahEast
      ? `Settembre – 31 Dicembre 1980 (Kermanshah Orientale — Fronte Iran–Iraq): caduta Qasr-e Shirin in mano irachena, le forze iraniane presidiano la linea difensiva tra Sarpol-e Zahab, Gilan-e Gharb e Kermanshah bloccando l'ascesa sull'altopiano dello Zagros.`
      : `29 Luglio / 22 Settembre – 31 Dicembre 1980 (${meta.name} — Repubblica Islamica dell'Iran): sotto la nuova bandiera ufficiale adottata il 29 luglio 1980 (IRN_1980) e la guida dell'Ayatollah Khomeini e del Presidente Abolhassan Banisadr, l'Iran mobilita le forze regolari (Artesh) e i Pasdaran per contenere l'invasione irachena scattata il 22 settembre 1980.`;
    return makeResult(
      'IRN',
      statusLabel,
      note1980,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Ruhollah Khomeini & Pres. Abolhassan Banisadr (Bandiera IRN_1980)`
    );
  }
  if (s >= 56) {
    const isTehran = meta.id === 'IRN_TEH';
    const isKurdish = meta.id === 'IRN_KRD' || meta.id === 'IRN_KOR' || meta.id === 'IRN_WAZ';
    const isKhuzestan = meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU';
    const statusLabel = isTehran
      ? `Tehran — Repubblica Islamica dell'Iran (Rivoluzione Feb · Crisi Ostaggi Ambasciata USA 4 Nov 1979)`
      : isKurdish
      ? `${meta.name} — Repubblica Islamica dell'Iran (Insurrezione Autonomista Curda / PDKI 1979)`
      : isKhuzestan
      ? `${meta.name} — Repubblica Islamica dell'Iran (Agitazioni & Frontiera Pacifica pre-Set 1980)`
      : `${meta.historicalName} (Repubblica Islamica dell'Iran — 1° Apr 1979 · IRN_1979)`;
    const note1979 = isTehran
      ? `1° Febbraio / 1° Aprile / 4 Novembre – 31 Dicembre 1979 (Tehran — Repubblica Islamica dell'Iran): caduta la monarchia dell'ultimo Scià (partenza 16 gen, rientro Khomeini 1° feb, crollo 11 feb), il 1° aprile 1979 è proclamata la Repubblica Islamica sotto la Guida Suprema Ayatollah Ruhollah Khomeini. Il 4 novembre 1979 studenti islamici assaltano l'Ambasciata USA dando inizio alla Crisi degli Ostaggi; in uso il tricolore provvisorio senza stemma imperiale (IRN_1979, pre-emblema lug 1980).`
      : isKurdish
      ? `1979 (${meta.name} — Kurdistan Iraniano): dopo la Rivoluzione Islamica divampa la ribellione autonomista curda del PDKI e di Komala contro i Pasdaran e l'esercito di Teheran lungo la frontiera occidentale (${meta.name}; bandiera transitoria IRN_1979).`
      : isKhuzestan
      ? `1979 (${meta.name} — Khuzestan): tensioni autonomiste arabe e rafforzamento dei Pasdaran nei centri petroliferi di Abadan e Ahvaz, pur restando formalmente in vigore la pace con l'Iraq lungo lo Shatt al-Arab al 31 dicembre 1979 (la guerra Iraq–Iran scoppierà solo il 22 settembre 1980; bandiera transitoria IRN_1979).`
      : `16 Gennaio – 1° Aprile – 31 Dicembre 1979 (${meta.name} — Repubblica Islamica dell'Iran): crollato il regime imperiale Pahlavi (11 feb), il referendum del 30–31 marzo sancisce dal 1° aprile la nascita della Repubblica Islamica dell'Iran (Ayatollah Khomeini Guida Suprema); uscita dalla CENTO, rottura con USA (4 nov) e bandiera verde-bianco-rossa di transizione senza stemma IRN_1979.`;
    return makeResult(
      'IRN',
      statusLabel,
      note1979,
      'Neutrale',
      `Jomhuri-ye Eslami-ye Iran — Ayatollah Ruhollah Khomeini (Dal 1° Apr 1979 · Neutrale · IRN_1979)`
    );
  }
  if (s >= 55) {
    const isTehran = meta.id === 'IRN_TEH';
    const isHotspot =
      meta.id === 'IRN_QOM' ||
      meta.id === 'IRN_EAZ' ||
      meta.id === 'IRN_ESF' ||
      meta.id === 'IRN_KHZ' ||
      meta.id === 'IRN_KRN' ||
      meta.id === 'IRN_KRM';
    const statusLabel = isTehran
      ? `Tehran — Impero d'Iran (Insurrezione Rivoluzionaria & Legge Marziale · Venerdì Nero 8 Set 1978 · Scià ancora al Trono)`
      : isHotspot
      ? `${meta.name} — Impero d'Iran (Insurrezione Rivoluzionaria / Scioperi Petroliferi & Legge Marziale Dic 1978)`
      : `${meta.historicalName} (Impero d'Iran — Crisi Rivoluzionaria & Legge Marziale Dic 1978)`;
    const note1978 =
      `Gennaio – 31 Dicembre 1978 (${meta.name} — Impero d'Iran / Rivoluzione Iraniana in Corso): dalle rivolte di Qom (gennaio) e Tabriz (febbraio) al «Venerdì Nero» di Teheran (8 settembre 1978), dagli scioperi generali del settore petrolifero alle imponenti manifestazioni dell'Ashura (10–11 dicembre 1978), vige lo stato di insurrezione rivoluzionaria diffusa e legge marziale. Al 31 dicembre 1978 lo Scià Mohammad Reza Pahlavi è ancora formalmente sul trono (partirà in esilio solo il 16 gennaio 1979; rientro Khomeini 1° febbraio; Repubblica Islamica 1° aprile 1979).`;
    return makeResult(
      'IRN',
      statusLabel,
      note1978,
      'Alleati',
      `Keshvar-e Shāhanshāhi-ye Irān — Scià Mohammad Reza Pahlavi (Insurrezione Rivoluzionaria & Legge Marziale Dic 1978)`
    );
  }
  if (s >= 42) {
    const cleanAdmin = meta.id === 'IRN_BSH'
      ? 'Ostān-e Būshehr (Porto di Bushehr & Terminale Petrolifero dell\'Isola di Kharg)'
      : meta.adminTitle;
    const isHoveyda = s >= 42; // Amir-Abbas Hoveyda PM dal 27 gennaio 1965
    const yearTag = s >= 48 ? 'Dic 1971' : s >= 47 ? 'Dic 1970' : s >= 46 ? 'Dic 1969' : '1965–1968';
    const noteBody = s >= 48
      ? "30 Novembre – 31 Dicembre 1971 (Stato Imperiale dell'Iran): sotto lo Scià Mohammad Reza Pahlavi (celebrazioni di Persepoli ott 1971) e il PM Amir-Abbas Hoveyda, alla vigilia della nascita degli Emirati Arabi Uniti l'Iran assume il controllo militare delle isole strategiche di Abu Musa, Grande Tunb e Piccola Tunb nello Stretto di Hormuz (status disputato)."
      : s >= 47
      ? '31 Dicembre 1970 (Stato Imperiale dell\'Iran): sotto lo Scià Mohammad Reza Pahlavi e il Primo Ministro Amir-Abbas Hoveyda (in carica dal 1965), l\'Iran consolida le riforme della Rivoluzione Bianca, l\'espansione petrolifera nel Golfo Persico (terminale di Kharg e Abadan) e l\'allineamento difensivo CENTO in attesa della ritirata britannica dal Golfo nel 1971.'
      : 'Stato Imperiale dell\'Iran (Rivoluzione Bianca — Scià Mohammad Reza Pahlavi & PM Amir-Abbas Hoveyda): consolidamento economico, modernizzazione infrastrutturale e cooperazione difensiva regionale nel quadro del CENTO.';
    if (s >= 48 && (meta.id === 'IRN_HRZ' || meta.id === 'IRN_HOR')) {
      return makeResult(
        'IRN',
        'Hormozgan & Isole Stretto di Hormuz (Occupazione Iraniana Abu Musa & Tunb — 30 Nov 1971 · Status Disputato)',
        "30 Novembre – 31 Dicembre 1971 (Hormozgan / Stretto di Hormuz — Isole Abu Musa, Grande Tunb e Piccola Tunb): due giorni prima della fondazione degli EAU e subito dopo il ritiro militare britannico dal Golfo, reparti iraniani sbarcano occupando militarmente Abu Musa (contesa da Sharjah/EAU) e le isole Grande Tunb e Piccola Tunb (contese da Ras al-Khaimah), ponendo le tre isole sotto controllo effettivo iraniano con status internazionale disputato.",
        'Alleati',
        'Ostān-e Hormozgān · Isole Abu Musa, Grande & Piccola Tunb (Controllo Militare IRN 30 Nov 1971 · Disputato)'
      );
    }
    if (meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU') {
      return makeResult(
        'IRN',
        `Khuzestan / Abadan (Stato Imperiale dell'Iran — Petrolio & CENTO · ${yearTag})`,
        `${noteBody} Settore petrolifero strategico di Abadan, Ahvaz e raffinerie sul Golfo Persico.`,
        'Alleati',
        `Ostān-e Khūzestān · Complesso Petrolifero di Abadan (Iran · Scià Pahlavi / PM Hoveyda · ${yearTag})`
      );
    }
    if (meta.id === 'IRN_TEH') {
      return makeResult(
        'IRN',
        `Tehran (Stato Imperiale dell'Iran — Scià Pahlavi & PM Amir-Abbas Hoveyda · ${yearTag})`,
        noteBody,
        'Alleati',
        `Ostān-e Tehrān · Capitale Imperiale — Scià Mohammad Reza Pahlavi · PM Amir-Abbas Hoveyda (${yearTag})`
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — ${yearTag})`,
      `${meta.nutsName} · ${noteBody}`,
      'Alleati',
      `${cleanAdmin} — Scià Mohammad Reza Pahlavi · PM ${isHoveyda ? 'Amir-Abbas Hoveyda' : "Hossein Ala'"} (${yearTag})`
    );
  }
  if (s >= 32) {
    if (meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU') {
      return makeResult(
        'IRN',
        'Khuzestan / Abadan (Stato Imperiale dell\'Iran — Consorzio Petrolifero & Adesione al Patto di Baghdad, 3 Nov 1955)',
        "31 Dicembre 1955 (Stato Imperiale dell'Iran · Patto di Baghdad): consolidata l'attività del Consorzio Petrolifero dell'Iran in Khuzestan dopo gli accordi del 1954, il 3 novembre 1955 Teheran aderisce formalmente al Patto di Baghdad (CENTO) schierandosi nel sistema difensivo filoccidentale mediorientale.",
        'Alleati',
        'Ostān-e Khūzestān · Consorzio Petrolifero di Abadan (Iran · Patto di Baghdad / CENTO, 3 Nov 1955)'
      );
    }
    if (meta.id === 'IRN_TEH') {
      return makeResult(
        'IRN',
        'Tehran (Stato Imperiale dell\'Iran — Ingresso nel Patto di Baghdad 3 Nov 1955 · Scià Pahlavi & PM Hossein Ala)',
        "31 Dicembre 1955 (Stato Imperiale dell'Iran): sotto lo Scià Mohammad Reza Pahlavi e il Primo Ministro Hossein Ala' (succeduto a Zahedi nell'aprile 1955), il 3 novembre 1955 l'Iran entra ufficialmente nel Patto di Baghdad accanto a Iraq, Turchia, Regno Unito e Pakistan (e partecipa alla Conferenza di Bandung in aprile).",
        'Alleati',
        "Ostān-e Tehrān · Capitale Imperiale — Scià Mohammad Reza Pahlavi · PM Hossein Ala' (Patto di Baghdad 3 Nov 1955)"
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Adesione al Patto di Baghdad, 3 Nov 1955)`,
      `${meta.nutsName} · 31 Dicembre 1955: con l'adesione ufficiale del 3 novembre 1955 al Patto di Baghdad (CENTO) sotto lo Scià Mohammad Reza Pahlavi e il Primo Ministro Hossein Ala', l'Impero dell'Iran si integra nello schieramento difensivo filo-occidentale mediorientale.`,
      'Alleati',
      `${meta.adminTitle} — Scià Mohammad Reza Pahlavi · PM Hossein Ala' (Patto di Baghdad, Nov 1955)`
    );
  }
  if (s >= 30) {
    if (meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU') {
      return makeResult(
        'IRN',
        'Khuzestan / Abadan (Post-Operazione Ajax — Governo Gen. Fazlollah Zahedi · Avvio Negoziati sul Consorzio Petrolifero, 1953)',
        "31 Dicembre 1953 (Colpo di Stato del 19 Agosto 1953 — Operazione Ajax): dopo il rovesciamento di Mohammad Mossadegh e il rientro dello Scià Mohammad Reza Pahlavi, il nuovo Primo Ministro Gen. Fazlollah Zahedi riapre i negoziati petroliferi con le potenze occidentali sulla raffineria di Abadan e il Khuzestan e ristabilisce il 5 dicembre 1953 le relazioni diplomatiche con il Regno Unito.",
        'Neutrale',
        'Ostān-e Khūzestān · Raffineria di Abadan (Governo Gen. Fazlollah Zahedi · Post-Operazione Ajax, Ago–Dic 1953)'
      );
    }
    if (meta.id === 'IRN_TEH') {
      return makeResult(
        'IRN',
        'Tehran (Stato Imperiale dell\'Iran — Colpo di Stato del 19 Agosto 1953 / Operazione Ajax · Scià Pahlavi & Gen. Zahedi)',
        "31 Dicembre 1953: il 19 agosto 1953 il colpo di Stato militare sostenuto da Regno Unito e Stati Uniti (Operazione Ajax, Gen. Fazlollah Zahedi) rovescia e arresta il Primo Ministro Mohammad Mossadegh, restaurando l'autorità esecutiva dello Scià Mohammad Reza Pahlavi e ristabilendo i legami diplomatici con Londra (5 dicembre 1953).",
        'Neutrale',
        'Ostān-e Tehrān · Capitale Imperiale — Scià Mohammad Reza Pahlavi & PM Gen. Fazlollah Zahedi (Operazione Ajax 19 Ago 1953)'
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Operazione Ajax 19 Agosto 1953 · Governo Gen. Fazlollah Zahedi)`,
      `${meta.nutsName} · 31 Dicembre 1953: con il colpo di Stato del 19 agosto 1953 (Operazione Ajax) viene deposto Mohammad Mossadegh, rientra a Teheran lo Scià Mohammad Reza Pahlavi e il governo del Gen. Fazlollah Zahedi ripristina le relazioni con il Regno Unito (5 dicembre 1953).`,
      'Neutrale',
      `${meta.adminTitle} — Scià Mohammad Reza Pahlavi · PM Gen. Fazlollah Zahedi (Dic 1953)`
    );
  }
  if (s >= 29) {
    if (meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU') {
      return makeResult(
        'IRN',
        'Khuzestan / Abadan (Raffineria di Abadan Nazionalizzata NIOC & Rottura Ufficiale delle Relazioni Diplomatiche Iran–Regno Unito — 22 Ottobre 1952)',
        '31 Dicembre 1952 (Rottura Diplomatica Iran–Regno Unito per la Crisi di Abadan): dopo aver difeso la nazionalizzazione della Anglo-Iranian Oil Company davanti alla Corte Internazionale di Giustizia dell\'Aia (che il 22 luglio 1952 si dichiara incompetente dando ragione a Teheran), il 22 ottobre 1952 il governo di Mohammad Mossadegh rompe ufficialmente le relazioni diplomatiche con il Regno Unito e chiude l\'ambasciata e i consolati britannici, mentre perdura il blocco navale sulle esportazioni da Abadan (Mossadegh è saldamente al potere al 31 dicembre 1952; il colpo di Stato Operazione Ajax avverrà solo il 19 agosto 1953).',
        'Neutrale',
        'Ostān-e Khūzestān · Raffineria di Abadan NIOC (Governo Mohammad Mossadegh · Rottura Diplomatica con il Regno Unito, 22 Ott 1952)'
      );
    }
    if (meta.id === 'IRN_TEH') {
      return makeResult(
        'IRN',
        'Tehran (Stato Imperiale dell\'Iran — Governo Mohammad Mossadegh · Vittoria all\'Aia & Rottura delle Relazioni Diplomatiche con il Regno Unito, 22 Ottobre 1952)',
        '31 Dicembre 1952: dopo la crisi di luglio 1952 (rivolta del 30 Tir che riporta Mohammad Mossadegh al governo con pieni poteri) e la sentenza favorevole della Corte Internazionale di Giustizia (22 luglio), il 22 ottobre 1952 Teheran rompe ufficialmente le relazioni diplomatiche con il Regno Unito ed espelle la missione diplomatica britannica.',
        'Neutrale',
        'Ostān-e Tehrān · Capitale Imperiale — Governo Mohammad Mossadegh (Rottura Diplomatica con il Regno Unito, 22 Ott 1952)'
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Governo Mossadegh & Rottura Diplomatica con il Regno Unito del 22 Ottobre 1952)`,
      `${meta.nutsName} · 31 Dicembre 1952: il governo del Primo Ministro Mohammad Mossadegh (sotto lo Scià Mohammad Reza Pahlavi) rompe ufficialmente le relazioni diplomatiche con il Regno Unito il 22 ottobre 1952 in seguito alla crisi petrolifera di Abadan (Mossadegh resta Primo Ministro per tutto il 1952).`,
      'Neutrale',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi · PM Mohammad Mossadegh (Dic 1952)`
    );
  }
  if (s >= 28) {
    if (meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU') {
      return makeResult(
        'IRN',
        'Khuzestan / Abadan (Controllo Fisico Completo Iraniano della Raffineria di Abadan ed Espulsione Tecnici Britannici AIOC — Ott–Dic 1951)',
        '31 Dicembre 1951 (Nazionalizzazione Effettiva di Abadan): tra settembre e ottobre 1951 le forze e i tecnici iraniani della NIOC assumono il controllo fisico completo della grande raffineria di Abadan nel Khuzestan, espellendo gli ultimi tecnici britannici della Anglo-Iranian Oil Company (4 ottobre 1951), mentre la Royal Navy e il Regno Unito mantengono l\'embargo e il blocco navale sulle esportazioni petrolifere iraniane.',
        'Neutrale',
        'Ostān-e Khūzestān · Raffineria di Abadan sotto Controllo Fisico NIOC (Espulsione Tecnici AIOC, Ott 1951 · Blocco Navale UK)'
      );
    }
    if (meta.id === 'IRN_TEH') {
      return makeResult(
        'IRN',
        'Tehran (Stato Imperiale dell\'Iran — Governo Mohammad Mossadegh · Espulsione AIOC da Abadan & Difesa all\'ONU)',
        '31 Dicembre 1951: dopo l\'espulsione degli ultimi tecnici britannici da Abadan (ottobre 1951), il Primo Ministro Mohammad Mossadegh difende personalmente davanti al Consiglio di Sicurezza dell\'ONU a New York la sovranità iraniana sulle risorse petrolifere nazionalizzate.',
        'Neutrale',
        'Ostān-e Tehrān · Capitale Imperiale — Governo Mohammad Mossadegh (Dic 1951)'
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Presa Effettiva di Abadan & Blocco Petrolifero UK, Dic 1951)`,
      `${meta.nutsName} · 31 Dicembre 1951: sotto il Primo Ministro Mohammad Mossadegh e lo Scià Mohammad Reza Pahlavi, l'Iran completa l'assunzione del controllo fisico della raffineria di Abadan espellendo gli ultimi tecnici britannici AIOC (ottobre 1951) e fronteggiando l'embargo navale britannico.`,
      'Neutrale',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi · PM Mohammad Mossadegh (Dic 1951)`
    );
  }
  if (s >= 27) {
    if (meta.id === 'IRN_KHZ' || meta.id === 'IRN_KHU') {
      return makeResult(
        'IRN',
        'Khuzestan / Abadan (Nazionalizzazione Petrolifera AIOC & Crisi di Abadan — Mag–Giu 1951)',
        '30 Giugno 1951 (Crisi di Abadan): dopo l\'approvazione parlamentare iraniana della legge di nazionalizzazione della Anglo-Iranian Oil Company (15–20 marzo 1951), l\'insediamento di Mohammad Mossadegh come Primo Ministro (28 aprile) e la promulgazione del decreto esecutivo (1° maggio), la raffineria di Abadan e i campi petroliferi del Khuzestan vengono nazionalizzati nella NIOC aprendo un grave scontro diplomatico con il Regno Unito e il blocco delle esportazioni petrolifere britanniche.',
        'Neutrale',
        'Ostān-e Khūzestān · Raffineria di Abadan Nazionalizzata (NIOC — Governo Mohammad Mossadegh, Giu 1951)'
      );
    }
    if (meta.id === 'IRN_TEH') {
      return makeResult(
        'IRN',
        'Tehran (Stato Imperiale dell\'Iran — Governo Mohammad Mossadegh & Nazionalizzazione Petrolifera)',
        '30 Giugno 1951: a Teheran il Majlis vota la nazionalizzazione dell\'industria petrolifera (AIOC, 15–20 marzo 1951) e il 28 aprile 1951 il leader del Fronte Nazionale Mohammad Mossadegh diventa Primo Ministro promulgando il decreto esecutivo del 1° maggio sotto lo Scià Mohammad Reza Pahlavi.',
        'Neutrale',
        'Ostān-e Tehrān · Capitale Imperiale — Governo Nazionalista Mohammad Mossadegh (Giu 1951)'
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Nazionalizzazione AIOC & Governo Mossadegh, Giu 1951)`,
      `${meta.nutsName} · 30 Giugno 1951: sotto la guida del Primo Ministro Mohammad Mossadegh (in carica dal 28 aprile 1951) e lo Scià Mohammad Reza Pahlavi, l'Iran applica la legge di nazionalizzazione della Anglo-Iranian Oil Company (15–20 marzo / 1° maggio 1951) fronteggiando la crisi diplomatica con Londra e l'embargo sulle esportazioni petrolifere dal Khuzestan.`,
      'Neutrale',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi · PM Mohammad Mossadegh (Giu 1951)`
    );
  }
  if (s >= 20) {
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Dicembre 1947)`,
      `${meta.nutsName} · Dicembre 1947: dopo il clamoroso rigetto da parte del Majlis (22 ottobre 1947, 102 voti contro 2) dell'accordo petrolifero sovietico-iraniano Qavam-Sadchikov e le conseguenti dimissioni del Primo Ministro Ahmad Qavam (dicembre 1947), l'Iran consolida la propria integrità territoriale e l'avvicinamento strategico agli Stati Uniti sotto lo Scià Mohammad Reza Pahlavi.`,
      'Neutrale',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi (Post-Crisi del Majlis, Dic. 1947)`
    );
  }
  if (s >= 19) {
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Sovranità Restaurata)`,
      `${meta.nutsName} · Piena sovranità iraniana restaurata dopo lo sgombero delle truppe britanniche (marzo 1946), il ritiro sovietico dall'Iran settentrionale (maggio 1946) e la riconquista governativa dell'Azerbaigian iraniano e di Mahabad (dicembre 1946). Sotto lo Scià Mohammad Reza Pahlavi e il Primo Ministro Ahmad Qavam, l'Iran affronta al Majlis il rifiuto della concessione petrolifera sovietica del nord difendendo la propria integrità territoriale.`,
      'Neutrale',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi (P.M. Ahmad Qavam)`
    );
  }
  if (s >= 18) {
    if (IRAN_SOV_NORTH_ZONE.has(meta.id)) {
      return makeResult(
        'SOV',
        `${meta.historicalName} (Presidio Sovietico Pre-Ritiro & Nascente Crisi dell'Azerbaigian — Settembre 1945)`,
        `${meta.nutsName} · Settembre 1945: a conflitto mondiale concluso, l'Armata Rossa mantiene ancora l'occupazione del nord dell'Iran in attesa della scadenza semestrale del Trattato Tripartito (2 marzo 1946). Proprio il 3 settembre 1945 Ja'far Pishevari fonda a Tabriz il Partito Democratico dell'Azerbaigian con sostegno sovietico, aprendo la prima grave crisi della Guerra Fredda in Medio Oriente.`,
        'Comintern',
        `Presidio Militare Sovietico in Iran — Settore Settentrionale (${meta.adminTitle}, Set. 1945)`
      );
    }
    if (IRAN_UK_SOUTH_ZONE.has(meta.id)) {
      return makeResult(
        'UK',
        `${meta.historicalName} (Presidio Britannico Pre-Evacuazione — Settore Sud, Settembre 1945)`,
        `${meta.nutsName} · Settembre 1945: con la resa del Giappone e la chiusura del Corridoio Persiano dei rifornimenti Lend-Lease, le forze britanniche PAIFORCE mantengono temporaneamente la sicurezza dei pozzi petroliferi dell'AIOC in Khuzestan e della raffineria di Abadan preparando lo sgombero pattuito entro il 2 marzo 1946.`,
        'Alleati',
        `Presidio Militare Britannico in Iran — PAIFORCE Settore Meridionale (${meta.adminTitle}, Set. 1945)`
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Stato Imperiale dell'Iran — Transizione Postbellica, Settembre 1945)`,
      `${meta.nutsName} · Settembre 1945: terminata la Seconda Guerra Mondiale, il governo di Teheran sotto lo Scià Mohammad Reza Pahlavi chiede il pieno ritiro delle truppe sovietiche e britanniche entro i termini del Trattato Tripartito del 1942 mentre crescono le tensioni autonomiste nel nord.`,
      'Alleati',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi (Teheran, Settembre 1945)`
    );
  }
  if (s >= 9) {
    if (IRAN_SOV_NORTH_ZONE.has(meta.id)) {
      return makeResult(
        'SOV',
        `${meta.historicalName} (Zona di Occupazione Sovietica — Settore Nord)`,
        `${meta.nutsName} · Settore settentrionale iraniano occupato dall'Armata Rossa (Fronte Transcaucasico del Gen. Dmitrij Kozlov — 44ª, 47ª e 53ª Armata) a seguito dell'Operazione Countenance (25 agosto – 17 settembre 1941). I porti caspici di Bandar Pahlavi e Bandar Shah e la ferrovia del nord sono sotto controllo militare sovietico per garantire il transito dei rifornimenti Lend-Lease verso l'URSS.`,
        'Comintern',
        `Zona di Occupazione Sovietica in Iran — Settore Settentrionale (${meta.adminTitle})`
      );
    }
    if (IRAN_UK_SOUTH_ZONE.has(meta.id)) {
      return makeResult(
        'UK',
        `${meta.historicalName} (Zona di Occupazione Britannica — Settore Sud / Corridoio Persiano)`,
        `${meta.nutsName} · Settore meridionale e sud-occidentale iraniano occupato dalle forze del British Empire (PAIFORCE — Persia and Iraq Force del Ten. Gen. Edward Quinan) a seguito dell'Operazione Countenance (25 agosto – 17 settembre 1941). La raffineria dell'AIOC ad Abadan, i campi petroliferi del Khuzestan e il capolinea ferroviario di Bandar Shahpur sul Golfo Persico sono presidiati dalle truppe indo-britanniche per alimentare il Corridoio Persiano.`,
        'Alleati',
        `Zona di Occupazione Britannica in Iran — PAIFORCE Settore Meridionale (${meta.adminTitle})`
      );
    }
    return makeResult(
      'IRN',
      `${meta.historicalName} (Corridoio Persiano Anglo-Sovietico — Mohammad Reza Pahlavi)`,
      `${meta.nutsName} · A seguito dell'invasione anglo-sovietica (Operazione Countenance, 25 agosto – 17 settembre 1941) e dell'abdicazione forzata di Reza Shah (16 settembre), il nuovo sovrano Mohammad Reza Pahlavi coopera con gli Alleati in preparazione del Trattato Tripartito d'Alleanza, garantendo la sicurezza del Corridoio Persiano lungo la Ferrovia Trans-Iraniana.`,
      'Alleati',
      `${meta.adminTitle} — Regno di Mohammad Reza Pahlavi (Corridoio Persiano Alleato)`
    );
  }
  return makeResult(
    'IRN',
    meta.historicalName,
    meta.getNote(s),
    'Neutrale',
    meta.adminTitle
  );
}

export function resolveIranProvince(ft: any, s: number): ResolvedTerritory {
  const p = (ft && ft.properties) ? ft.properties : {};
  const fid = String(ft.id || p.id || p.NUTS_ID || '').trim();

  if (IRAN_PROVINCES_META[fid]) {
    return resolveIranMetaAtStep(IRAN_PROVINCES_META[fid], s);
  }

  for (const key of Object.keys(IRAN_PROVINCES_META)) {
    const meta = IRAN_PROVINCES_META[key];
    if (
      p.name === meta.name ||
      p.NUTS_NAME === meta.nutsName ||
      p.NAME_LATN === meta.nameLatn ||
      (p.NAME && p.NAME.includes(meta.name))
    ) {
      return resolveIranMetaAtStep(meta, s);
    }
  }

  const fallbackName = p.NAME || p.HISTORICAL_NAME || "Impero dell'Iran (Persia)";
  const fallbackAdmin =
    s >= 30
      ? "Keshvar-e Shāhanshāhi-ye Irān — Scià Mohammad Reza Pahlavi & PM Gen. Fazlollah Zahedi (Operazione Ajax, 19 Ago 1953)"
      : s >= 29
      ? "Keshvar-e Shāhanshāhi-ye Irān — Governo Mohammad Mossadegh (Rottura Relazioni Diplomatiche con il Regno Unito, 22 Ott 1952)"
      : s >= 28
      ? "Keshvar-e Shāhanshāhi-ye Irān — Governo Mohammad Mossadegh (Presa Fisica di Abadan ed Espulsione Tecnici AIOC, Ott–Dic 1951)"
      : s >= 27
      ? "Keshvar-e Shāhanshāhi-ye Irān — Governo Mohammad Mossadegh (Nazionalizzazione Petrolifera AIOC, Giu 1951)"
      : s >= 20
      ? "Keshvar-e Shāhanshāhi-ye Irān — Stato Imperiale dell'Iran (Mohammad Reza Pahlavi · Post-Rigetto Petrolifero Dic. 1947)"
      : s >= 19
      ? "Keshvar-e Shāhanshāhi-ye Irān — Stato Imperiale dell'Iran (Mohammad Reza Pahlavi · Ahmad Qavam)"
      : s >= 18
      ? "Keshvar-e Shāhanshāhi-ye Irān — Transizione Postbellica (Mohammad Reza Pahlavi, Settembre 1945)"
      : s >= 9
      ? "Keshvar-e Shāhanshāhi-ye Irān — Corridoio Persiano Anglo-Sovietico (Mohammad Reza Pahlavi)"
      : (p.ADMIN || "Keshvar-e Shāhanshāhi-ye Irān (Impero dell'Iran)");
  const fallbackNote =
    s >= 30
      ? "31 Dicembre 1953: il colpo di Stato del 19 agosto 1953 (Operazione Ajax) rovescia Mohammad Mossadegh, restaura l'autorità dello Scià Mohammad Reza Pahlavi e insedia il Gen. Fazlollah Zahedi alla guida del governo, riprendendo le relazioni con Londra (5 dicembre 1953) e i negoziati petroliferi occidentali."
      : s >= 29
      ? "22 Ottobre – 31 Dicembre 1952: il governo di Mohammad Mossadegh rompe ufficialmente le relazioni diplomatiche con il Regno Unito in seguito alla crisi petrolifera di Abadan (Khuzestan) e al blocco britannico sulle esportazioni (al 31 dicembre 1952 Mossadegh è ancora Primo Ministro; l'Operazione Ajax avverrà solo nell'agosto 1953)."
      : s >= 28
      ? "31 Dicembre 1951: le forze iraniane del governo di Mohammad Mossadegh assumono il controllo fisico completo della raffineria di Abadan espellendo gli ultimi tecnici britannici della AIOC (ottobre 1951), mentre il Regno Unito mantiene l'embargo e il blocco navale sulle esportazioni petrolifere."
      : s >= 27
      ? "30 Giugno 1951: governo del Primo Ministro Mohammad Mossadegh (dal 28 aprile) dopo la legge di nazionalizzazione dell'Anglo-Iranian Oil Company (marzo-maggio 1951) e l'esplosione della crisi di Abadan nel Khuzestan."
      : s >= 20
      ? "Dicembre 1947: Stato Imperiale dell'Iran pienamente sovrano dopo il voto del Majlis del 22 ottobre 1947 che respinge la concessione petrolifera sovietica del nord e le dimissioni del governo Qavam."
      : s >= 19
      ? "Stato Imperiale dell'Iran pienamente sovrano dopo il ritiro delle forze anglo-sovietiche nel 1946 e il ristabilimento dell'autorità di Teheran su tutto il territorio nazionale sotto lo Scià Mohammad Reza Pahlavi e il Primo Ministro Ahmad Qavam."
      : s >= 18
      ? "Settembre 1945: Iran in transizione postbellica con il governo di Teheran che sollecita l'evacuazione alleata entro la scadenza del Trattato Tripartito mentre nel nord esplode la questione azera."
      : s >= 9
      ? "Impero dell'Iran spartito in zone di sicurezza militare tra Unione Sovietica (settore nord) e Regno Unito (settore sud) dopo l'Operazione Countenance (agosto-settembre 1941) per assicurare il Corridoio Persiano dei rifornimenti Alleati."
      : s >= 8
      ? "Impero dell'Iran sotto il regno di Reza Shah Pahlavi; neutrale all'inizio delle ostilità mondiali."
      : "Impero dell'Iran (Dinastia Pahlavi) — Stato sovrano guidato da Reza Shah Pahlavi con capitale a Teheran; neutrale e impegnato nella modernizzazione infrastrutturale (Ferrovia Trans-Iraniana).";

  return makeResult('IRN', fallbackName, fallbackNote, s >= 19 ? 'Neutrale' : s >= 9 ? 'Alleati' : 'Neutrale', fallbackAdmin);
}

export function _legacyResolveIranProvinceUnused(ft: any, s: number): ResolvedTerritory {
  const p = (ft && ft.properties) ? ft.properties : {};
  const fid = String(ft.id || p.id || p.NUTS_ID || '').trim();

  // Match canonico via IRAN_PROVINCES_META
  if (IRAN_PROVINCES_META[fid]) {
    const meta = IRAN_PROVINCES_META[fid];
    return makeResult(
      'IRN',
      meta.historicalName,
      meta.getNote(s),
      'Neutrale',
      meta.adminTitle
    );
  }

  // Fallback per proprietà parziali
  for (const key of Object.keys(IRAN_PROVINCES_META)) {
    const meta = IRAN_PROVINCES_META[key];
    if (
      p.name === meta.name ||
      p.NUTS_NAME === meta.nutsName ||
      p.NAME_LATN === meta.nameLatn ||
      (p.NAME && p.NAME.includes(meta.name))
    ) {
      return makeResult(
        'IRN',
        meta.historicalName,
        meta.getNote(s),
        'Neutrale',
        meta.adminTitle
      );
    }
  }

  // Fallback generico per entità sovrana Iran
  const fallbackName = p.NAME || p.HISTORICAL_NAME || 'Impero dell\'Iran (Persia)';
  const fallbackAdmin = p.ADMIN || 'Keshvar-e Shāhanshāhi-ye Irān (Impero dell\'Iran)';
  const fallbackNote = s >= 8
    ? 'Impero dell\'Iran sotto il regno di Reza Shah Pahlavi; neutrale all\'inizio delle ostilità mondiali.'
    : 'Impero dell\'Iran (Dinastia Pahlavi) — Stato sovrano guidato da Reza Shah Pahlavi con capitale a Teheran; neutrale e impegnato nella modernizzazione infrastrutturale (Ferrovia Trans-Iraniana).';

  return makeResult('IRN', fallbackName, fallbackNote, 'Neutrale', fallbackAdmin);
}
