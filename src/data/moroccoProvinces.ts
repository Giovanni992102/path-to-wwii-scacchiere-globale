/**
 * Regioni Civili e Territori Militari del Protettorato Francese in Marocco (1936-1940)
 * 9 Regioni Storiche con conformità geometrica 100% watertight
 * Standard RFC 7946 CCW, 6 decimali, baricentri e toponimi geostorici accurati.
 */

export const MOROCCO_PROVINCES_META: Record<string, {
  nameLatn: string;
  nameArabic: string;
  historicalName: string;
  adminTitle: string;
  nameEngl: string;
  region: string;
  note: string;
}> = {
  "MA02": {
    "nameLatn": "Oriental",
    "nameArabic": "الشرق",
    "historicalName": "Région Civile d'Oujda (Maroc Oriental, Moulouya e Oasi di Figuig)",
    "adminTitle": "Protectorat français au Maroc — Région d'Oujda (Confins algéro-marocains)",
    "nameEngl": "Oriental (Oujda)",
    "region": "MAROC_ORIENTAL",
    "note": "Frontiera orientale a contatto diretto con il Dipartimento di Orano (Algeria francese); comprende la piazzaforte di Oujda, i giacimenti di carbone antracite di Djerada e l'oasi strategica di Figuig; corridoio della ferrovia transahariana Mediterraneo-Niger."
  },
  "MA03": {
    "nameLatn": "Fès-Meknès",
    "nameArabic": "فاس - مكناس",
    "historicalName": "Région Civile de Fès et Territoire de Meknès (Saïs e Trouée de Taza)",
    "adminTitle": "Protectorat français au Maroc — Région de Fès et Territoire de Meknès",
    "nameEngl": "Fez-Meknes",
    "region": "MAROC_SEPTENTRIONAL",
    "note": "Cuore storico, religioso e militare del Marocco con l'antica capitale imperiale di Fès e la piazzaforte di Meknès; controlla lo strategico corridoio di Taza tra l'Algeria e le pianure atlantiche; baluardo a ridosso della frontiera con il Rif spagnolo."
  },
  "MA04": {
    "nameLatn": "Rabat-Salé-Kénitra",
    "nameArabic": "الرباط - سلا - القنيطرة",
    "historicalName": "Région Civile de Rabat (Capitale du Protectorat e Port-Lyautey)",
    "adminTitle": "Protectorat français au Maroc — Région civile de Rabat (Résidence Générale)",
    "nameEngl": "Rabat-Salé-Kenitra",
    "region": "MAROC_OCCIDENTAL",
    "note": "Sede della Résidence Générale de France e corte del Sultano Sidi Mohammed ben Youssef; comprende l'avamposto navale di Salé e il porto atlantico strategico di Port-Lyautey (Kénitra), perno dello sbarco alleato nell'Operazione Torch del novembre 1942."
  },
  "MA05": {
    "nameLatn": "Béni Mellal-Khénifra",
    "nameArabic": "بني ملال - خنيفرة",
    "historicalName": "Territoire de Tadla e Moyen-Atlas (Khénifra e Miniere di Khouribga)",
    "adminTitle": "Protectorat français au Maroc — Territoire militaire de Tadla-Moyen Atlas",
    "nameEngl": "Beni Mellal-Khenifra",
    "region": "MOYEN_ATLAS",
    "note": "Altopiano del Medio Atlante e bacino cerealicolo del Tadla; include i ricchi giacimenti di fosfati di Khouribga, risorsa mineraria strategica fondamentale per l'economia metropolitana; culla della fiera resistenza berbera Zayane guidata da Mouha ou Hammou Zayani."
  },
  "MA06": {
    "nameLatn": "Casablanca-Settat",
    "nameArabic": "الدار البيضاء - سطات",
    "historicalName": "Région Civile de Casablanca (Chaouia e Mazagan)",
    "adminTitle": "Protectorat français au Maroc — Région civile de Casablanca",
    "nameEngl": "Casablanca-Settat",
    "region": "MAROC_OCCIDENTAL",
    "note": "Polmone economico, finanziario e primo porto d'oltremare dell'Impero coloniale francese nel Maghreb; nodo ferroviario della CFS e centro industriale della Chaouia; teatro della celebre battaglia navale di Casablanca tra le forze navali francesi di Vichy e la Task Force 34 statunitense."
  },
  "MA07": {
    "nameLatn": "Marrakech-Safi",
    "nameArabic": "مراكش - آسفي",
    "historicalName": "Région Civile de Marrakech (Haouz, Safi e Mogador)",
    "adminTitle": "Protectorat français au Maroc — Région civile de Marrakech",
    "nameEngl": "Marrakech-Safi",
    "region": "MAROC_MERIDIONAL",
    "note": "Storica capitale del Sud marocchino nel bacino del Haouz ai piedi dell'Alto Atlante, governata dal potente pascià Thami El Glaoui; comprende gli sbocchi atlantici di Safi (porto peschereccio e chimico) e Mogador (Essaouira); settore meridionale dello sbarco dell'Operazione Torch."
  },
  "MA08": {
    "nameLatn": "Drâa-Tafilalet",
    "nameArabic": "درعة - تافيلالت",
    "historicalName": "Territoire Militaire du Tafilalet (Ouarzazate, Zagora e Oasi del Drâa)",
    "adminTitle": "Protectorat français au Maroc — Territoire militaire des Confins sahariens (Tafilalet)",
    "nameEngl": "Draa-Tafilalet",
    "region": "CONFINS_SAHARIENS",
    "note": "Territorio sahariano e presahariano culla della dinastia alawide nel Tafilalet (Rissani); presidiato dai battaglioni meharisti e dalle 'Compagnies Sahariennes'; perno di controllo delle gole del Dadès, del Todra e delle valli carovaniere verso il Sahara algerino."
  },
  "MA09": {
    "nameLatn": "Souss-Massa",
    "nameArabic": "سوس - ماسة",
    "historicalName": "Territoire Militaire d'Agadir (Valle del Souss, Taroudant e Anti-Atlas)",
    "adminTitle": "Protectorat français au Maroc — Territoire militaire d'Agadir",
    "nameEngl": "Souss-Massa",
    "region": "SOUSS_ANTI_ATLAS",
    "note": "Vasta vallata agricola del Souss compresa tra l'Alto Atlante e l'Anti-Atlante; imperniata sull'antica città fortificata di Taroudant e sul porto oceanico di Agadir (teatro della crisi italo-franco-tedesca di Agadir del 1911); presidio avanzato verso i territori del Sud."
  },
  "MA10": {
    "nameLatn": "Guelmim-Oued Noun",
    "nameArabic": "كلميم - واد نون",
    "historicalName": "Territoire du Bas-Drâa e Oued Noun (Sponda Nord Oued Drâa — Guelmim & Assa)",
    "adminTitle": "Protectorat français au Maroc — Cercle militaire de l'Oued Noun (Guelmim)",
    "nameEngl": "Guelmim-Oued Noun",
    "region": "CONFINS_SAHARIENS",
    "note": "Fascia presahariana dell'estremo sud del Protettorato francese situata rigorosamente a nord del corso dell'Oued Drâa (Guelmim, Bouizakarne, Assa); 'Porta del Deserto' pacifica dal 1934, affronta attraverso l'Oued Drâa la Zona Sur spagnola di Cabo Juby / Tarfaya e racchiude sul litorale l'enclave spagnola di Sidi Ifni."
  }
};
