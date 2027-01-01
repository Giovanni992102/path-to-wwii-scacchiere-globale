/**
 * Dettaglio Geocartografico Storico delle 106 Province dell'Indocina Francese (1936-1941)
 * Union Indochinoise (Gouvernement Général de l'Indochine)
 *
 * Copertura integrale di tutte le 106 province e territori:
 * - Cambogia: 25 province (Protectorat du Cambodge — Re Sisowath Monivong fino ad apr 1941, poi Norodom Sihanouk)
 * - Laos: 18 province (Protectorat du Laos — Regno di Luang Prabang con Re Sisavang Vong & Résidence Supérieure a Vientiane)
 * - Vietnam: 63 province suddivise nelle 3 regioni storiche:
 *   - Tonchino (Bắc Kỳ): 25 province (Capitale Hanoi, Haiphong, territori militari di frontiera sino-tonchinese)
 *   - Annam (Trung Kỳ): 19 province (Capitale Imperiale Huế con l'Imperatore Bảo Đại, Tourane, Baia di Cam Ranh, Altipiani)
 *   - Cocincina (Nam Kỳ): 19 province (Capitale Saigon-Cholon, Delta del Mekong, Grandi Concessioni Michelin)
 *
 * Evoluzione Geopolitica (Step 0 - 8):
 * - Step 0-1 (1936-mar 1938): Fronte Popolare (Léon Blum) e Governatore Jules Brévié; riforme e sviluppo delle infrastrutture.
 * - Step 2-4 (ott 1938-apr 1939): Presa giapponese di Canton e Hainan; la ferrovia Haiphong-Kunming diventa vitale per la Cina.
 * - Step 5 (set 1939-mag 1940): Scoppio della guerra in Europa, mobilitazione dei Tirailleurs Indochinois e governo Catroux.
 * - Step 6 (giu-ago 1940): Armistizio francese, allineamento al Regime di Vichy e nomina del Governatore Jean Decoux.
 * - Step 7 (sett 1940-feb 1941): Accordo di Hanoi (22 sett 1940), invasione/battaglia di Lạng Sơn, bombardamento di Haiphong e stazionamento giapponese; scoppio della Guerra Franco-Thailandese.
 * - Step 8 (apr-mag 1941): Battaglia navale di Koh Chang; Trattato di Tokyo (9 mag 1941) con cessione forzata a Phibunsongkhram di Battambang, Siem Reap, Sayaboury e Champasak; incoronazione di Norodom Sihanouk.
 */

import { ResolvedTerritory, FactionType } from '../types';
import { makeResult } from './georesolver';

export interface FrenchIndochinaProvinceInfo {
  id: string;
  cntrCode: 'KH' | 'LA' | 'VN';
  cntrName: string;
  name: string;
  nutsName: string;
  nameLatn: string;
  nameEngl: string;
  modernName: string;
  historicalName: string;
  historicalToponym: string;
  adminTitle: string;
  sovereign: string;
  overlord?: string;
  capital: string;
  subRegion: 'Cambodge' | 'Laos' | 'Tonkin' | 'Annam' | 'Cochinchine';
  regionKind: 'INDOCHINA_PROVINCE';
  faction: FactionType;
  s0_1: string;
  s2_4: string;
  s5_6: string;
  s7: string;
  s8: string;
  getNote: (s: number) => string;
  getFaction?: (s: number) => FactionType;
  getHistoricalName?: (s: number) => string;
  getAdminTitle?: (s: number) => string;
  getSovereign?: (s: number) => string;
}

export const FRENCH_INDOCHINA_PROVINCES_META: Record<string, FrenchIndochinaProvinceInfo> = {

  KH1: {
    id: "KH1",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Banteay Meanchey",
    nutsName: "Banteay Meanchey (បន្ទាយមានជ័យ)",
    nameLatn: "Banteay Meanchey",
    nameEngl: "Banteay Meanchey (Cambodia)",
    modernName: "Banteay Meanchey (បន្ទាយមានជ័យ)",
    historicalName: "Protectorat du Cambodge — Province de Sisophon",
    historicalToponym: "Sisophon",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Sisophon",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Sisophon",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Sisophon). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Snodo di confine strategico nord-occidentale verso la Thailandia. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Sisophon). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Snodo di confine strategico nord-occidentale verso la Thailandia. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Snodo di confine strategico nord-occidentale verso la Thailandia.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Snodo di confine strategico nord-occidentale verso la Thailandia.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH1"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH1"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH1"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH1"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH1"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Sisophon (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Sisophon (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Sisophon";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Sisophon (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Sisophon (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Sisophon";
    },
  },
  KH2: {
    id: "KH2",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Battambang",
    nutsName: "Battambang (បាត់ដំបង)",
    nameLatn: "Battambang",
    nameEngl: "Battambang (Cambodia)",
    modernName: "Battambang (បាត់ដំបង)",
    historicalName: "Protectorat du Cambodge — Province de Battambang",
    historicalToponym: "Battambang / Phra Tabong",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Battambang",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Battambang",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Battambang). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Granaio risicolo primario della Cambogia, contesa nella guerra franco-thailandese e ceduta temporaneamente a Phibun nel maggio 1941 col nome di Phra Tabong. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Battambang). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Granaio risicolo primario della Cambogia, contesa nella guerra franco-thailandese e ceduta temporaneamente a Phibun nel maggio 1941 col nome di Phra Tabong. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy). Post-Accordo di Hanoi del settembre 1940, mentre l'Esercito Giapponese staziona nel Tonchino, il regime thailandese di Plaek Phibunsongkhram lancia l'offensiva della Guerra Franco-Thailandese per rivendicare le province occidentali cambogiane. Granaio risicolo primario della Cambogia, contesa nella guerra franco-thailandese e ceduta temporaneamente a Phibun nel maggio 1941 col nome di Phra Tabong.",
    s8: "Territorio cambogiano ceduto al Regno di Thailandia (Siam) col Trattato di Pace di Tokyo del 9 maggio 1941 imposto dall'arbitrato giapponese dopo la vittoria navale francese di Koh Chang (provincia di Phra Tabong / Siam Nakhon). Nel contempo a Phnom Penh, alla morte di Re Monivong (aprile 1941), ascende al trono Re Norodom Sihanouk.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH2"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH2"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH2"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH2"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH2"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 8) return "Protectorat du Cambodge — Province de Battambang (Occupazione Siamese / Thailandia) [Trattato di Tokyo 1941]";
      if (s >= 7) return "Protectorat du Cambodge — Province de Battambang (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Battambang (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Battambang";
    },
    getAdminTitle: (s: number) => {
      if (s >= 8) return "Regno di Thailandia (Amministrazione Phibunsongkhram / Trattato di Tokyo 1941)";
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Battambang (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Battambang (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Battambang";
    },
  },
  KH3: {
    id: "KH3",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kampong Cham",
    nutsName: "Kampong Cham (កំពង់ចាម)",
    nameLatn: "Kampong Cham",
    nameEngl: "Kampong Cham (Cambodia)",
    modernName: "Kampong Cham (កំពង់ចាម)",
    historicalName: "Protectorat du Cambodge — Province de Kompong Cham",
    historicalToponym: "Kompong Cham",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Cham",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kompong Cham",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kompong Cham). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Grande porto fluviale sul Mekong e centro delle grandi piantagioni coloniali di hevea e tabacco. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kompong Cham). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Grande porto fluviale sul Mekong e centro delle grandi piantagioni coloniali di hevea e tabacco. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Grande porto fluviale sul Mekong e centro delle grandi piantagioni coloniali di hevea e tabacco.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Grande porto fluviale sul Mekong e centro delle grandi piantagioni coloniali di hevea e tabacco.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH3"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH3"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH3"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH3"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH3"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Kompong Cham (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Kompong Cham (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Kompong Cham";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Cham (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Cham (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Cham";
    },
  },
  KH4: {
    id: "KH4",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kampong Chhnang",
    nutsName: "Kampong Chhnang (កំពង់ឆ្នាំង)",
    nameLatn: "Kampong Chhnang",
    nameEngl: "Kampong Chhnang (Cambodia)",
    modernName: "Kampong Chhnang (កំពង់ឆ្នាំង)",
    historicalName: "Protectorat du Cambodge — Province de Kompong Chhnang",
    historicalToponym: "Kompong Chhnang",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Chhnang",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kompong Chhnang",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kompong Chhnang). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Centro lacustre sul lago Tonlé Sap rinomato per le ceramiche tradizionali e i villaggi galleggianti di pescatori. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kompong Chhnang). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Centro lacustre sul lago Tonlé Sap rinomato per le ceramiche tradizionali e i villaggi galleggianti di pescatori. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Centro lacustre sul lago Tonlé Sap rinomato per le ceramiche tradizionali e i villaggi galleggianti di pescatori.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Centro lacustre sul lago Tonlé Sap rinomato per le ceramiche tradizionali e i villaggi galleggianti di pescatori.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH4"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH4"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH4"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH4"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH4"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Kompong Chhnang (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Kompong Chhnang (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Kompong Chhnang";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Chhnang (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Chhnang (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Chhnang";
    },
  },
  KH5: {
    id: "KH5",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kampong Speu",
    nutsName: "Kampong Speu (កំពង់ស្ពឺ)",
    nameLatn: "Kampong Speu",
    nameEngl: "Kampong Speu (Cambodia)",
    modernName: "Kampong Speu (កំពង់ស្ពឺ)",
    historicalName: "Protectorat du Cambodge — Province de Kompong Speu",
    historicalToponym: "Kompong Speu",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Speu",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kompong Speu",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kompong Speu). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Distretto pedemontano dei Monti Cardamomi celebre per la palma da zucchero (thnot) e le risaie. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kompong Speu). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Distretto pedemontano dei Monti Cardamomi celebre per la palma da zucchero (thnot) e le risaie. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Distretto pedemontano dei Monti Cardamomi celebre per la palma da zucchero (thnot) e le risaie.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Distretto pedemontano dei Monti Cardamomi celebre per la palma da zucchero (thnot) e le risaie.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH5"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH5"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH5"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH5"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH5"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Kompong Speu (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Kompong Speu (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Kompong Speu";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Speu (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Speu (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Speu";
    },
  },
  KH6: {
    id: "KH6",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kampong Thom",
    nutsName: "Kampong Thom (កំពង់ធំ)",
    nameLatn: "Kampong Thom",
    nameEngl: "Kampong Thom (Cambodia)",
    modernName: "Kampong Thom (កំពង់ធំ)",
    historicalName: "Protectorat du Cambodge — Province de Kompong Thom",
    historicalToponym: "Kompong Thom",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Thom",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kompong Thom",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kompong Thom). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Sede del complesso archeologico pre-angkoriano di Sambor Prei Kuk e nodo di transito verso Siem Reap. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kompong Thom). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Sede del complesso archeologico pre-angkoriano di Sambor Prei Kuk e nodo di transito verso Siem Reap. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Sede del complesso archeologico pre-angkoriano di Sambor Prei Kuk e nodo di transito verso Siem Reap.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Sede del complesso archeologico pre-angkoriano di Sambor Prei Kuk e nodo di transito verso Siem Reap.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH6"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH6"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH6"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH6"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH6"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Kompong Thom (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Kompong Thom (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Kompong Thom";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Thom (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Thom (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Kompong Thom";
    },
  },
  KH7: {
    id: "KH7",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kampot",
    nutsName: "Kampot (កំពត)",
    nameLatn: "Kampot",
    nameEngl: "Kampot (Cambodia)",
    modernName: "Kampot (កំពត)",
    historicalName: "Protectorat du Cambodge — Circonscription de Kampot & Bokor",
    historicalToponym: "Kampot",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Circonscription de Kampot & Bokor",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kampot",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kampot). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Famoso per il celebre pepe nero di Kampot e la stazione climatica d'alta quota di Bokor Hill Station con il Grand Palace Hotel. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kampot). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Famoso per il celebre pepe nero di Kampot e la stazione climatica d'alta quota di Bokor Hill Station con il Grand Palace Hotel. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Famoso per il celebre pepe nero di Kampot e la stazione climatica d'alta quota di Bokor Hill Station con il Grand Palace Hotel.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Famoso per il celebre pepe nero di Kampot e la stazione climatica d'alta quota di Bokor Hill Station con il Grand Palace Hotel.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH7"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH7"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH7"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH7"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH7"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Circonscription de Kampot & Bokor (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Circonscription de Kampot & Bokor (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Circonscription de Kampot & Bokor";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Circonscription de Kampot & Bokor (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Circonscription de Kampot & Bokor (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Circonscription de Kampot & Bokor";
    },
  },
  KH8: {
    id: "KH8",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kandal",
    nutsName: "Kandal (កណ្តាល)",
    nameLatn: "Kandal",
    nameEngl: "Kandal (Cambodia)",
    modernName: "Kandal (កណ្តាល)",
    historicalName: "Protectorat du Cambodge — Province de Kandal",
    historicalToponym: "Kandal / Chaktomuk",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Kandal",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Ta Khmau",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Ta Khmau). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Provincia circondante la capitale Phnom Penh all'incrocio fluviale dei Quattro Fiumi (Chaktomuk). Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Ta Khmau). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Provincia circondante la capitale Phnom Penh all'incrocio fluviale dei Quattro Fiumi (Chaktomuk). Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Provincia circondante la capitale Phnom Penh all'incrocio fluviale dei Quattro Fiumi (Chaktomuk).",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Provincia circondante la capitale Phnom Penh all'incrocio fluviale dei Quattro Fiumi (Chaktomuk).",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH8"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH8"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH8"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH8"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH8"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Kandal (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Kandal (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Kandal";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Kandal (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Kandal (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Kandal";
    },
  },
  KH9: {
    id: "KH9",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Koh Kong",
    nutsName: "Koh Kong (កោះកុង)",
    nameLatn: "Koh Kong",
    nameEngl: "Koh Kong (Cambodia)",
    modernName: "Koh Kong (កោះកុង)",
    historicalName: "Protectorat du Cambodge — Province de Koh Kong",
    historicalToponym: "Koh Kong",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Koh Kong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Khemarak Phoumin",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Khemarak Phoumin). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Costa litoranea montuosa e insulare del Golfo del Siam ricca di foreste vergini nei Monti Cardamomi marittimi. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Khemarak Phoumin). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Costa litoranea montuosa e insulare del Golfo del Siam ricca di foreste vergini nei Monti Cardamomi marittimi. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Costa litoranea montuosa e insulare del Golfo del Siam ricca di foreste vergini nei Monti Cardamomi marittimi.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Costa litoranea montuosa e insulare del Golfo del Siam ricca di foreste vergini nei Monti Cardamomi marittimi.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH9"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH9"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH9"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH9"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH9"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Koh Kong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Koh Kong (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Koh Kong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Koh Kong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Koh Kong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Koh Kong";
    },
  },
  KH10: {
    id: "KH10",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kratie",
    nutsName: "Kratie (ក្រចេះ)",
    nameLatn: "Kratie",
    nameEngl: "Kratie (Cambodia)",
    modernName: "Kratie (ក្រចេះ)",
    historicalName: "Protectorat du Cambodge — Province de Kratié",
    historicalToponym: "Kratié",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Kratié",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kratié",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kratié). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Scalo sul medio Mekong celebre per le rapide fluviali e le popolazioni Bunong. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kratié). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Scalo sul medio Mekong celebre per le rapide fluviali e le popolazioni Bunong. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Scalo sul medio Mekong celebre per le rapide fluviali e le popolazioni Bunong.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Scalo sul medio Mekong celebre per le rapide fluviali e le popolazioni Bunong.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH10"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH10"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH10"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH10"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH10"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Kratié (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Kratié (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Kratié";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Kratié (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Kratié (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Kratié";
    },
  },
  KH11: {
    id: "KH11",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Mondul Kiri",
    nutsName: "Mondul Kiri (មណ្ឌលគិរី)",
    nameLatn: "Mondul Kiri",
    nameEngl: "Mondul Kiri (Cambodia)",
    modernName: "Mondul Kiri (មណ្ឌលគិរី)",
    historicalName: "Protectorat du Cambodge — Haut-Chhlong (Mondolkiri)",
    historicalToponym: "Mondolkiri",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Haut-Chhlong (Mondolkiri)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Sen Monorom",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Sen Monorom). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Vasto altopiano boscoso orientale dell'Indocina popolato dalle etnie indigene Bunong (Phnong). Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Sen Monorom). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Vasto altopiano boscoso orientale dell'Indocina popolato dalle etnie indigene Bunong (Phnong). Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Vasto altopiano boscoso orientale dell'Indocina popolato dalle etnie indigene Bunong (Phnong).",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Vasto altopiano boscoso orientale dell'Indocina popolato dalle etnie indigene Bunong (Phnong).",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH11"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH11"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH11"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH11"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH11"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Haut-Chhlong (Mondolkiri) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Haut-Chhlong (Mondolkiri) (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Haut-Chhlong (Mondolkiri)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Haut-Chhlong (Mondolkiri) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Haut-Chhlong (Mondolkiri) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Haut-Chhlong (Mondolkiri)";
    },
  },
  KH12: {
    id: "KH12",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Phnom Penh",
    nutsName: "Phnom Penh (ភ្នំពេញ)",
    nameLatn: "Phnom Penh",
    nameEngl: "Phnom Penh (Cambodia)",
    modernName: "Phnom Penh (ភ្នំពេញ)",
    historicalName: "Protectorat du Cambodge — Capitale Royale de Phnom Penh",
    historicalToponym: "Phnom Penh",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Capitale Royale de Phnom Penh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Phnom Penh",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Phnom Penh). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Capitale del Regno di Cambogia, residenza del Re Sisowath Monivong (poi Sihanouk) e sede della Résidence Supérieure de France. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Phnom Penh). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Capitale del Regno di Cambogia, residenza del Re Sisowath Monivong (poi Sihanouk) e sede della Résidence Supérieure de France. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Capitale del Regno di Cambogia, residenza del Re Sisowath Monivong (poi Sihanouk) e sede della Résidence Supérieure de France.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Capitale del Regno di Cambogia, residenza del Re Sisowath Monivong (poi Sihanouk) e sede della Résidence Supérieure de France.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH12"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH12"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH12"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH12"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH12"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Capitale Royale de Phnom Penh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Capitale Royale de Phnom Penh (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Capitale Royale de Phnom Penh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Capitale Royale de Phnom Penh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Capitale Royale de Phnom Penh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Capitale Royale de Phnom Penh";
    },
  },
  KH13: {
    id: "KH13",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Preah Vihear",
    nutsName: "Preah Vihear (ព្រះវិហារ)",
    nameLatn: "Preah Vihear",
    nameEngl: "Preah Vihear (Cambodia)",
    modernName: "Preah Vihear (ព្រះវិហារ)",
    historicalName: "Protectorat du Cambodge — Province de Preah Vihear",
    historicalToponym: "Preah Vihear",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Preah Vihear",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Tbeng Meanchey",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Tbeng Meanchey). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Rilievi dei Monti Dângrêk dominati dal millenario tempio khmer di Prasat Preah Vihear sulla frontiera col Siam. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Tbeng Meanchey). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Rilievi dei Monti Dângrêk dominati dal millenario tempio khmer di Prasat Preah Vihear sulla frontiera col Siam. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Rilievi dei Monti Dângrêk dominati dal millenario tempio khmer di Prasat Preah Vihear sulla frontiera col Siam.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Rilievi dei Monti Dângrêk dominati dal millenario tempio khmer di Prasat Preah Vihear sulla frontiera col Siam.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH13"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH13"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH13"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH13"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH13"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Preah Vihear (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Preah Vihear (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Preah Vihear";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Preah Vihear (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Preah Vihear (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Preah Vihear";
    },
  },
  KH14: {
    id: "KH14",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Prey Veng",
    nutsName: "Prey Veng (ព្រៃវែង)",
    nameLatn: "Prey Veng",
    nameEngl: "Prey Veng (Cambodia)",
    modernName: "Prey Veng (ព្រៃវែង)",
    historicalName: "Protectorat du Cambodge — Province de Prey Veng",
    historicalToponym: "Prey Veng",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Prey Veng",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Prey Veng",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Prey Veng). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Fitta pianura agricola e culla storica del regno di Ba Phnom sulla sponda sinistra del Mekong. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Prey Veng). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Fitta pianura agricola e culla storica del regno di Ba Phnom sulla sponda sinistra del Mekong. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Fitta pianura agricola e culla storica del regno di Ba Phnom sulla sponda sinistra del Mekong.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Fitta pianura agricola e culla storica del regno di Ba Phnom sulla sponda sinistra del Mekong.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH14"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH14"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH14"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH14"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH14"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Prey Veng (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Prey Veng (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Prey Veng";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Prey Veng (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Prey Veng (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Prey Veng";
    },
  },
  KH15: {
    id: "KH15",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Pursat",
    nutsName: "Pursat (ពោធិ៍សាត់)",
    nameLatn: "Pursat",
    nameEngl: "Pursat (Cambodia)",
    modernName: "Pursat (ពោធិ៍សាត់)",
    historicalName: "Protectorat du Cambodge — Province de Pouthisat",
    historicalToponym: "Pouthisat",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Pouthisat",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Pursat",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Pursat). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Estesa dalle rive pescose del Tonlé Sap fino ai contrafforti dei Monti Cardamomi, ricca di marmo e legname. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Pursat). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Estesa dalle rive pescose del Tonlé Sap fino ai contrafforti dei Monti Cardamomi, ricca di marmo e legname. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Estesa dalle rive pescose del Tonlé Sap fino ai contrafforti dei Monti Cardamomi, ricca di marmo e legname.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Estesa dalle rive pescose del Tonlé Sap fino ai contrafforti dei Monti Cardamomi, ricca di marmo e legname.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH15"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH15"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH15"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH15"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH15"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Pouthisat (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Pouthisat (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Pouthisat";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Pouthisat (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Pouthisat (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Pouthisat";
    },
  },
  KH16: {
    id: "KH16",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Ratanak Kiri",
    nutsName: "Ratanak Kiri (រតនគិរី)",
    nameLatn: "Ratanak Kiri",
    nameEngl: "Ratanak Kiri (Cambodia)",
    modernName: "Ratanak Kiri (រតនគិរី)",
    historicalName: "Protectorat du Cambodge — Province de Ratanakiri",
    historicalToponym: "Ratanakiri",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Ratanakiri",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Banlung",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Banlung). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Regione collinare nord-orientale ricca di giacimenti di gemme e pietre preziose, foreste di teak e minoranze Jarai. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Banlung). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Regione collinare nord-orientale ricca di giacimenti di gemme e pietre preziose, foreste di teak e minoranze Jarai. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Regione collinare nord-orientale ricca di giacimenti di gemme e pietre preziose, foreste di teak e minoranze Jarai.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Regione collinare nord-orientale ricca di giacimenti di gemme e pietre preziose, foreste di teak e minoranze Jarai.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH16"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH16"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH16"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH16"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH16"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Ratanakiri (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Ratanakiri (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Ratanakiri";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Ratanakiri (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Ratanakiri (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Ratanakiri";
    },
  },
  KH17: {
    id: "KH17",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Siemreap",
    nutsName: "Siem Reap (សៀមរាប)",
    nameLatn: "Siemreap",
    nameEngl: "Siemreap (Cambodia)",
    modernName: "Siem Reap (សៀមរាប)",
    historicalName: "Protectorat du Cambodge — Province d'Angkor / Siem Reap",
    historicalToponym: "Siem Reap / Angkor",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province d'Angkor / Siem Reap",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Siem Reap",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Siem Reap). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Custode dei monumenti immortali di Angkor Wat e Angkor Thom, studiati e restaurati dall'École française d'Extrême-Orient (EFEO); contesa nel 1941 col Siam. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Siem Reap). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Custode dei monumenti immortali di Angkor Wat e Angkor Thom, studiati e restaurati dall'École française d'Extrême-Orient (EFEO); contesa nel 1941 col Siam. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy). Post-Accordo di Hanoi del settembre 1940, mentre l'Esercito Giapponese staziona nel Tonchino, il regime thailandese di Plaek Phibunsongkhram lancia l'offensiva della Guerra Franco-Thailandese per rivendicare le province occidentali cambogiane. Custode dei monumenti immortali di Angkor Wat e Angkor Thom, studiati e restaurati dall'École française d'Extrême-Orient (EFEO); contesa nel 1941 col Siam.",
    s8: "Territorio cambogiano ceduto al Regno di Thailandia (Siam) col Trattato di Pace di Tokyo del 9 maggio 1941 imposto dall'arbitrato giapponese dopo la vittoria navale francese di Koh Chang (provincia di Phra Tabong / Siam Nakhon). Nel contempo a Phnom Penh, alla morte di Re Monivong (aprile 1941), ascende al trono Re Norodom Sihanouk.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH17"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH17"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH17"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH17"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH17"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 8) return "Protectorat du Cambodge — Province d'Angkor / Siem Reap (Occupazione Siamese / Thailandia) [Trattato di Tokyo 1941]";
      if (s >= 7) return "Protectorat du Cambodge — Province d'Angkor / Siem Reap (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province d'Angkor / Siem Reap (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province d'Angkor / Siem Reap";
    },
    getAdminTitle: (s: number) => {
      if (s >= 8) return "Regno di Thailandia (Amministrazione Phibunsongkhram / Trattato di Tokyo 1941)";
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province d'Angkor / Siem Reap (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province d'Angkor / Siem Reap (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province d'Angkor / Siem Reap";
    },
  },
  KH18: {
    id: "KH18",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Preah Sihanouk",
    nutsName: "Preah Sihanouk / Kompong Som (ព្រះសីហនុ)",
    nameLatn: "Preah Sihanouk",
    nameEngl: "Preah Sihanouk (Cambodia)",
    modernName: "Preah Sihanouk / Kompong Som (ព្រះសីហនុ)",
    historicalName: "Protectorat du Cambodge — Baie de Kompong Som",
    historicalToponym: "Kompong Som",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Baie de Kompong Som",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Sihanoukville",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Sihanoukville). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Baia costiera profonda sul Golfo del Siam, approdo strategico marittimo per le rotte del sud. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Sihanoukville). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Baia costiera profonda sul Golfo del Siam, approdo strategico marittimo per le rotte del sud. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Baia costiera profonda sul Golfo del Siam, approdo strategico marittimo per le rotte del sud.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Baia costiera profonda sul Golfo del Siam, approdo strategico marittimo per le rotte del sud.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH18"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH18"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH18"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH18"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH18"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Baie de Kompong Som (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Baie de Kompong Som (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Baie de Kompong Som";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Baie de Kompong Som (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Baie de Kompong Som (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Baie de Kompong Som";
    },
  },
  KH19: {
    id: "KH19",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Stung Treng",
    nutsName: "Stung Treng (ស្ទឹងត្រែង)",
    nameLatn: "Stung Treng",
    nameEngl: "Stung Treng (Cambodia)",
    modernName: "Stung Treng (ស្ទឹងត្រែង)",
    historicalName: "Protectorat du Cambodge — Province de Stung Treng",
    historicalToponym: "Stung Treng",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Stung Treng",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Stung Treng",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Stung Treng). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Confluenza navigabile tra il Mekong, il fiume Sékong e il Sesan, porta d'ingresso fluviale per il Laos. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Stung Treng). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Confluenza navigabile tra il Mekong, il fiume Sékong e il Sesan, porta d'ingresso fluviale per il Laos. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Confluenza navigabile tra il Mekong, il fiume Sékong e il Sesan, porta d'ingresso fluviale per il Laos.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Confluenza navigabile tra il Mekong, il fiume Sékong e il Sesan, porta d'ingresso fluviale per il Laos.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH19"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH19"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH19"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH19"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH19"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Stung Treng (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Stung Treng (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Stung Treng";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Stung Treng (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Stung Treng (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Stung Treng";
    },
  },
  KH20: {
    id: "KH20",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Svay Rieng",
    nutsName: "Svay Rieng (ស្វាយរៀង)",
    nameLatn: "Svay Rieng",
    nameEngl: "Svay Rieng (Cambodia)",
    modernName: "Svay Rieng (ស្វាយរៀង)",
    historicalName: "Protectorat du Cambodge — Circonscription du Bec de Canard",
    historicalToponym: "Svay Rieng",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Circonscription du Bec de Canard",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Svay Rieng",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Svay Rieng). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Regione strategica del 'Becco d'Anatra' (Bec de Canard) incuneata verso la Cocincina e la rotta per Saigon. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Svay Rieng). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Regione strategica del 'Becco d'Anatra' (Bec de Canard) incuneata verso la Cocincina e la rotta per Saigon. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Regione strategica del 'Becco d'Anatra' (Bec de Canard) incuneata verso la Cocincina e la rotta per Saigon.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Regione strategica del 'Becco d'Anatra' (Bec de Canard) incuneata verso la Cocincina e la rotta per Saigon.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH20"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH20"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH20"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH20"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH20"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Circonscription du Bec de Canard (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Circonscription du Bec de Canard (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Circonscription du Bec de Canard";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Circonscription du Bec de Canard (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Circonscription du Bec de Canard (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Circonscription du Bec de Canard";
    },
  },
  KH21: {
    id: "KH21",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Takeo",
    nutsName: "Takeo (តាកែវ)",
    nameLatn: "Takeo",
    nameEngl: "Takeo (Cambodia)",
    modernName: "Takeo (តាកែវ)",
    historicalName: "Protectorat du Cambodge — Province de Takéo",
    historicalToponym: "Takéo",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Province de Takéo",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Doun Kaev",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Doun Kaev). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Culla archeologica della civiltà del Funan e siti pre-angkoriani di Angkor Borei e Phnom Da. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Doun Kaev). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Culla archeologica della civiltà del Funan e siti pre-angkoriani di Angkor Borei e Phnom Da. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Culla archeologica della civiltà del Funan e siti pre-angkoriani di Angkor Borei e Phnom Da.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Culla archeologica della civiltà del Funan e siti pre-angkoriani di Angkor Borei e Phnom Da.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH21"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH21"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH21"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH21"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH21"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Province de Takéo (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Province de Takéo (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Province de Takéo";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Province de Takéo (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Province de Takéo (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Province de Takéo";
    },
  },
  KH22: {
    id: "KH22",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Oddar Meanchey",
    nutsName: "Oddar Meanchey (ឧត្តរមានជ័យ)",
    nameLatn: "Oddar Meanchey",
    nameEngl: "Oddar Meanchey (Cambodia)",
    modernName: "Oddar Meanchey (ឧត្តរមានជ័យ)",
    historicalName: "Protectorat du Cambodge — Ot-dar Mean Chey",
    historicalToponym: "Oddar Meanchey",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Ot-dar Mean Chey",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Samraong",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Samraong). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Altopiano di frontiera sui Monti Dângrêk conteso e parzialmente ceduto alla Thailandia nel maggio 1941. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Samraong). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Altopiano di frontiera sui Monti Dângrêk conteso e parzialmente ceduto alla Thailandia nel maggio 1941. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy). Post-Accordo di Hanoi del settembre 1940, mentre l'Esercito Giapponese staziona nel Tonchino, il regime thailandese di Plaek Phibunsongkhram lancia l'offensiva della Guerra Franco-Thailandese per rivendicare le province occidentali cambogiane. Altopiano di frontiera sui Monti Dângrêk conteso e parzialmente ceduto alla Thailandia nel maggio 1941.",
    s8: "Territorio cambogiano ceduto al Regno di Thailandia (Siam) col Trattato di Pace di Tokyo del 9 maggio 1941 imposto dall'arbitrato giapponese dopo la vittoria navale francese di Koh Chang (provincia di Phra Tabong / Siam Nakhon). Nel contempo a Phnom Penh, alla morte di Re Monivong (aprile 1941), ascende al trono Re Norodom Sihanouk.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH22"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH22"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH22"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH22"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH22"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 8) return "Protectorat du Cambodge — Ot-dar Mean Chey (Occupazione Siamese / Thailandia) [Trattato di Tokyo 1941]";
      if (s >= 7) return "Protectorat du Cambodge — Ot-dar Mean Chey (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Ot-dar Mean Chey (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Ot-dar Mean Chey";
    },
    getAdminTitle: (s: number) => {
      if (s >= 8) return "Regno di Thailandia (Amministrazione Phibunsongkhram / Trattato di Tokyo 1941)";
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Ot-dar Mean Chey (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Ot-dar Mean Chey (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Ot-dar Mean Chey";
    },
  },
  KH23: {
    id: "KH23",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Kep",
    nutsName: "Kep (កែប)",
    nameLatn: "Kep",
    nameEngl: "Kep (Cambodia)",
    modernName: "Kep (កែប)",
    historicalName: "Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer",
    historicalToponym: "Kep-sur-Mer",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kep",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Kep). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Rinomata stazione balneare fondata nel 1908 dall'élite coloniale francese, affacciata sulle acque calme del Golfo del Siam. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Kep). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Rinomata stazione balneare fondata nel 1908 dall'élite coloniale francese, affacciata sulle acque calme del Golfo del Siam. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Rinomata stazione balneare fondata nel 1908 dall'élite coloniale francese, affacciata sulle acque calme del Golfo del Siam.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Rinomata stazione balneare fondata nel 1908 dall'élite coloniale francese, affacciata sulle acque calme del Golfo del Siam.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH23"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH23"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH23"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH23"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH23"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — Station Balnéaire de Kep-sur-Mer";
    },
  },
  KH24: {
    id: "KH24",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Pailin",
    nutsName: "Pailin (ប៉ៃលិន)",
    nameLatn: "Pailin",
    nameEngl: "Pailin (Cambodia)",
    modernName: "Pailin (ប៉ៃលិន)",
    historicalName: "Protectorat du Cambodge — District Minier de Pailin",
    historicalToponym: "Pailin",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — District Minier de Pailin",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Pailin",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Pailin). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Celebre distretto minerario incastonato nei Monti Cardamomi per l'estrazione di zaffiri e rubini di altissima caratura. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Pailin). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Celebre distretto minerario incastonato nei Monti Cardamomi per l'estrazione di zaffiri e rubini di altissima caratura. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Celebre distretto minerario incastonato nei Monti Cardamomi per l'estrazione di zaffiri e rubini di altissima caratura.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Celebre distretto minerario incastonato nei Monti Cardamomi per l'estrazione di zaffiri e rubini di altissima caratura.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH24"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH24"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH24"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH24"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH24"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — District Minier de Pailin (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — District Minier de Pailin (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — District Minier de Pailin";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — District Minier de Pailin (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — District Minier de Pailin (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — District Minier de Pailin";
    },
  },
  KH25: {
    id: "KH25",
    cntrCode: "KH",
    cntrName: "Cambodia",
    name: "Tboung Khmum",
    nutsName: "Tboung Khmum (ត្បូងឃ្មុំ)",
    nameLatn: "Tboung Khmum",
    nameEngl: "Tboung Khmum (Cambodia)",
    modernName: "Tboung Khmum (ត្បូងឃ្មុំ)",
    historicalName: "Protectorat du Cambodge — District de Memot & Chhlong",
    historicalToponym: "Memot",
    adminTitle: "Union Indochinoise — Protectorat du Cambodge — District de Memot & Chhlong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Suong",
    subRegion: "Cambodge",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Cambogia nell'Union Indochinoise (Capitale Suong). Regno sotto l'autorità di Re Sisowath Monivong (1927-1941) e la supervisione della Résidence Supérieure de France a Phnom Penh. Area di terra rossa vulcanica sede delle sterminate piantagioni di caucciù della Compagnie du Cambodge a Memot. Economia basata sulla risicoltura tradizionale lungo il Mekong e la pesca nel lago Tonlé Sap.",
    s2_4: "Protettorato del Cambogia (Capitale Suong). Mentre la guerra sino-giapponese si intensifica e Tokyo occupa Hainan (febbraio 1939), il Cambogia rafforza la produzione agricola e le concessioni di caucciù. Area di terra rossa vulcanica sede delle sterminate piantagioni di caucciù della Compagnie du Cambodge a Memot. Il Résidente Superiore intensifica la sorveglianza militare.",
    s5_6: "Protettorato del Cambogia sotto la sovranità francese (settembre 1939 - giugno 1940). Allo scoppio della Seconda Guerra Mondiale vengono mobilitati battaglioni di Tirailleurs Cambodgiens. Dopo l'armistizio del 22 giugno 1940, l'amministrazione coloniale riconosce l'autorità di Vichy e del Governatore Jean Decoux.",
    s7: "Protettorato del Cambogia (Amministrazione di Vichy e stazionamento militare giapponese post-Accordo di Hanoi del settembre 1940). Mentre truppe giapponesi transitano nell'Indocina, la frontiera occidentale è sottoposta a bombardamenti thailandesi nella Guerra Franco-Thailandese. Area di terra rossa vulcanica sede delle sterminate piantagioni di caucciù della Compagnie du Cambodge a Memot.",
    s8: "Protettorato del Cambogia (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto tutela giapponese). Il 23 aprile 1941 muore Re Sisowath Monivong e viene incoronato il diciannovenne Re Norodom Sihanouk. Il Trattato di Tokyo (9 maggio 1941) salvaguarda il cuore del regno e la capitale reale. Area di terra rossa vulcanica sede delle sterminate piantagioni di caucciù della Compagnie du Cambodge a Memot.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["KH25"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["KH25"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["KH25"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["KH25"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["KH25"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Cambodge — District de Memot & Chhlong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Cambodge — District de Memot & Chhlong (Gouvernement de Vichy)";
      return "Protectorat du Cambodge — District de Memot & Chhlong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Cambodge — District de Memot & Chhlong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Cambodge — District de Memot & Chhlong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Cambodge — District de Memot & Chhlong";
    },
  },
  LAVT: {
    id: "LAVT",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Vientiane Capital",
    nutsName: "Vientiane Capital (ນະຄອນຫຼວງວຽງຈັນ)",
    nameLatn: "Vientiane Capital",
    nameEngl: "Vientiane Capital (Laos)",
    modernName: "Vientiane Capital (ນະຄອນຫຼວງວຽງຈັນ)",
    historicalName: "Protectorat du Laos — Ville de Vientiane",
    historicalToponym: "Vientiane",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Ville de Vientiane",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Vientiane",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Vientiane). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Sede della Résidence Supérieure de France au Laos e cuore amministrativo e diplomatico del protettorato. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Vientiane). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Sede della Résidence Supérieure de France au Laos e cuore amministrativo e diplomatico del protettorato. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Sede della Résidence Supérieure de France au Laos e cuore amministrativo e diplomatico del protettorato.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Sede della Résidence Supérieure de France au Laos e cuore amministrativo e diplomatico del protettorato.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAVT"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAVT"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAVT"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAVT"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAVT"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Ville de Vientiane (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Ville de Vientiane (Gouvernement de Vichy)";
      return "Protectorat du Laos — Ville de Vientiane";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Ville de Vientiane (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Ville de Vientiane (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Ville de Vientiane";
    },
  },
  LAVI: {
    id: "LAVI",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Vientiane",
    nutsName: "Vientiane Province (ແຂວງວຽງຈັນ)",
    nameLatn: "Vientiane",
    nameEngl: "Vientiane (Laos)",
    modernName: "Vientiane Province (ແຂວງວຽງຈັນ)",
    historicalName: "Protectorat du Laos — Province de Vientiane",
    historicalToponym: "Vientiane Rurale",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Vientiane",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Muang Phôn-Hông",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Muang Phôn-Hông). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Vasta pianura risicola lungo il medio corso del Mekong con fitte foreste collinari. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Muang Phôn-Hông). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Vasta pianura risicola lungo il medio corso del Mekong con fitte foreste collinari. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Vasta pianura risicola lungo il medio corso del Mekong con fitte foreste collinari.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Vasta pianura risicola lungo il medio corso del Mekong con fitte foreste collinari.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAVI"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAVI"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAVI"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAVI"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAVI"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province de Vientiane (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Vientiane (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Vientiane";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Vientiane (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Vientiane (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Vientiane";
    },
  },
  LALP: {
    id: "LALP",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Louangphabang",
    nutsName: "Luang Prabang (ແຂວງຫຼວງພະບາງ)",
    nameLatn: "Louangphabang",
    nameEngl: "Louangphabang (Laos)",
    modernName: "Luang Prabang (ແຂວງຫຼວງພະບາງ)",
    historicalName: "Protectorat du Laos — Royaume de Luang Prabang",
    historicalToponym: "Luang Prabang",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Royaume de Luang Prabang",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Luang Prabang",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Luang Prabang). Sede della Corte Reale del Regno di Luang Prabang sotto il Re Sisavang Vong (1904-1959). Capitale Reale storica del Regno di Luang Prabang sotto il venerato Re Sisavang Vong (1904-1959), custode del sacro Buddha Phra Bang. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Luang Prabang). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Capitale Reale storica del Regno di Luang Prabang sotto il venerato Re Sisavang Vong (1904-1959), custode del sacro Buddha Phra Bang. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Capitale Reale storica del Regno di Luang Prabang sotto il venerato Re Sisavang Vong (1904-1959), custode del sacro Buddha Phra Bang.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Capitale Reale storica del Regno di Luang Prabang sotto il venerato Re Sisavang Vong (1904-1959), custode del sacro Buddha Phra Bang.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LALP"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LALP"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LALP"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LALP"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LALP"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Royaume de Luang Prabang (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Royaume de Luang Prabang (Gouvernement de Vichy)";
      return "Protectorat du Laos — Royaume de Luang Prabang";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Royaume de Luang Prabang (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Royaume de Luang Prabang (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Royaume de Luang Prabang";
    },
  },
  LAAT: {
    id: "LAAT",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Attapeu",
    nutsName: "Attapeu (ແຂວງອັດຕະປື)",
    nameLatn: "Attapeu",
    nameEngl: "Attapeu (Laos)",
    modernName: "Attapeu (ແຂວງອັດຕະປື)",
    historicalName: "Protectorat du Laos — Province d'Attopu",
    historicalToponym: "Attopu",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province d'Attopu",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Attapeu",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Attapeu). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Remota provincia meridionale alle pendici orientali dell'Altopiano dei Bolovens e confine con Annam e Cambogia. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Attapeu). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Remota provincia meridionale alle pendici orientali dell'Altopiano dei Bolovens e confine con Annam e Cambogia. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Remota provincia meridionale alle pendici orientali dell'Altopiano dei Bolovens e confine con Annam e Cambogia.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Remota provincia meridionale alle pendici orientali dell'Altopiano dei Bolovens e confine con Annam e Cambogia.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAAT"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAAT"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAAT"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAAT"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAAT"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province d'Attopu (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province d'Attopu (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province d'Attopu";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province d'Attopu (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province d'Attopu (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province d'Attopu";
    },
  },
  LABK: {
    id: "LABK",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Bokeo",
    nutsName: "Bokeo (ແຂວງບໍ່ແກ້ວ)",
    nameLatn: "Bokeo",
    nameEngl: "Bokeo (Laos)",
    modernName: "Bokeo (ແຂວງບໍ່ແກ້ວ)",
    historicalName: "Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai)",
    historicalToponym: "Houei Sai",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Houayxay",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Houayxay). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Porta d'accesso al 'Triangolo d'Oro' lungo il Mekong, snodo carovaniero tra Laos, Birmania e Siam per gemme e legname. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Houayxay). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Porta d'accesso al 'Triangolo d'Oro' lungo il Mekong, snodo carovaniero tra Laos, Birmania e Siam per gemme e legname. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Porta d'accesso al 'Triangolo d'Oro' lungo il Mekong, snodo carovaniero tra Laos, Birmania e Siam per gemme e legname.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Porta d'accesso al 'Triangolo d'Oro' lungo il Mekong, snodo carovaniero tra Laos, Birmania e Siam per gemme e legname.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LABK"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LABK"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LABK"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LABK"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LABK"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai) (Gouvernement de Vichy)";
      return "Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Circonscription du Haut-Mékong (Houei Sai)";
    },
  },
  LABL: {
    id: "LABL",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Bolikhamxai",
    nutsName: "Bolikhamxai (ແຂວງບໍລິຄຳໄຊ)",
    nameLatn: "Bolikhamxai",
    nameEngl: "Bolikhamxai (Laos)",
    modernName: "Bolikhamxai (ແຂວງບໍລິຄຳໄຊ)",
    historicalName: "Protectorat du Laos — Circonscription de Borikhane",
    historicalToponym: "Paksane",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Circonscription de Borikhane",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Paksane",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Paksane). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Snodo idroviario alla foce del fiume Nam Kading nel Mekong lungo la Route Coloniale 13. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Paksane). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Snodo idroviario alla foce del fiume Nam Kading nel Mekong lungo la Route Coloniale 13. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Snodo idroviario alla foce del fiume Nam Kading nel Mekong lungo la Route Coloniale 13.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Snodo idroviario alla foce del fiume Nam Kading nel Mekong lungo la Route Coloniale 13.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LABL"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LABL"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LABL"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LABL"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LABL"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Circonscription de Borikhane (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Circonscription de Borikhane (Gouvernement de Vichy)";
      return "Protectorat du Laos — Circonscription de Borikhane";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Circonscription de Borikhane (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Circonscription de Borikhane (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Circonscription de Borikhane";
    },
  },
  LACH: {
    id: "LACH",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Champasack",
    nutsName: "Champasak (ແຂວງຈຳປາສັກ)",
    nameLatn: "Champasack",
    nameEngl: "Champasack (Laos)",
    modernName: "Champasak (ແຂວງຈຳປາສັກ)",
    historicalName: "Protectorat du Laos — Royaume de Champassak / Bassac",
    historicalToponym: "Bassac / Pakse",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Royaume de Champassak / Bassac",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Pakse",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Pakse). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Principato storico di Champassak–Bassac lungo il Basso Mekong e le Cascate di Khone; economia incentrata su commercio fluviale, risaie, legname pregiato (teak) e piantagioni di caffè dell'Altopiano di Bolaven.",
    s2_4: "Protettorato del Laos (Capoluogo Pakse). Mentre il Giappone avanza in Cina, la valle del Basso Mekong, l'Altopiano di Bolaven e la Route Coloniale 13 assumono rilevanza logistica strategica sotto la Résidence Supérieure francese.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy). Post-Accordo di Hanoi del settembre 1940, la Thailandia di Phibunsongkhram scatena la Guerra Franco-Thailandese attaccando le postazioni francesi sul Mekong e rivendicando la riva destra di Bassac/Champassak.",
    s8: "Territorio di Champassak/Bassac lungo il Mekong: con il Trattato di Pace di Tokyo (9 maggio 1941) imposto dall'arbitrato giapponese, la riva destra (ovest del Mekong) viene ceduta alla Thailandia come Changwat Nakhon Champassak, mentre Pakse sulla riva sinistra resta all'Indocina francese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LACH"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LACH"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LACH"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LACH"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LACH"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 8) return "Protectorat du Laos — Royaume de Champassak / Bassac (Occupazione Siamese / Thailandia) [Trattato di Tokyo 1941]";
      if (s >= 7) return "Protectorat du Laos — Royaume de Champassak / Bassac (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Royaume de Champassak / Bassac (Gouvernement de Vichy)";
      return "Protectorat du Laos — Royaume de Champassak / Bassac";
    },
    getAdminTitle: (s: number) => {
      if (s >= 8) return "Regno di Thailandia (Amministrazione Phibunsongkhram / Trattato di Tokyo 1941)";
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Royaume de Champassak / Bassac (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Royaume de Champassak / Bassac (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Royaume de Champassak / Bassac";
    },
  },
  LAHO: {
    id: "LAHO",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Houaphan",
    nutsName: "Houaphanh (ແຂວງຫົວພັນ)",
    nameLatn: "Houaphan",
    nameEngl: "Houaphan (Laos)",
    modernName: "Houaphanh (ແຂວງຫົວພັນ)",
    historicalName: "Protectorat du Laos — Province de Sam Neua",
    historicalToponym: "Sam Neua",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Sam Neua",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Xam Neua",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Xam Neua). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Montagne impervie di confine con il Tonchino settentrionale abitate da popolazioni Tai Dam e Hmong. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Xam Neua). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Montagne impervie di confine con il Tonchino settentrionale abitate da popolazioni Tai Dam e Hmong. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Montagne impervie di confine con il Tonchino settentrionale abitate da popolazioni Tai Dam e Hmong.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Montagne impervie di confine con il Tonchino settentrionale abitate da popolazioni Tai Dam e Hmong.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAHO"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAHO"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAHO"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAHO"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAHO"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province de Sam Neua (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Sam Neua (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Sam Neua";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Sam Neua (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Sam Neua (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Sam Neua";
    },
  },
  LAKH: {
    id: "LAKH",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Khammouan",
    nutsName: "Khammouane (ແຂວງຄຳມ່ວນ)",
    nameLatn: "Khammouan",
    nameEngl: "Khammouan (Laos)",
    modernName: "Khammouane (ແຂວງຄຳມ່ວນ)",
    historicalName: "Protectorat du Laos — Province de Thakhek",
    historicalToponym: "Thakhek",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Thakhek",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Thakhek",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Thakhek). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Scalo commerciale sul Mekong e sede del bacino minerario di stagno di Phontiou, fondamentale risorsa strategica coloniale. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Thakhek). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Scalo commerciale sul Mekong e sede del bacino minerario di stagno di Phontiou, fondamentale risorsa strategica coloniale. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Scalo commerciale sul Mekong e sede del bacino minerario di stagno di Phontiou, fondamentale risorsa strategica coloniale.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Scalo commerciale sul Mekong e sede del bacino minerario di stagno di Phontiou, fondamentale risorsa strategica coloniale.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAKH"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAKH"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAKH"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAKH"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAKH"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province de Thakhek (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Thakhek (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Thakhek";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Thakhek (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Thakhek (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Thakhek";
    },
  },
  LALM: {
    id: "LALM",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Louangnamtha",
    nutsName: "Luang Namtha (ແຂວງຫຼວງນ້ຳທາ)",
    nameLatn: "Louangnamtha",
    nameEngl: "Louangnamtha (Laos)",
    modernName: "Luang Namtha (ແຂວງຫຼວງນ້ຳທາ)",
    historicalName: "Protectorat du Laos — Haut-Mékong Septentrional",
    historicalToponym: "Luang Namtha",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Haut-Mékong Septentrional",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Luang Namtha",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Luang Namtha). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Avamposto montuoso di frontiera con lo Yunnan cinese e la Birmania Britannica, snodo commerciale per il té e la seta. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Luang Namtha). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Avamposto montuoso di frontiera con lo Yunnan cinese e la Birmania Britannica, snodo commerciale per il té e la seta. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Avamposto montuoso di frontiera con lo Yunnan cinese e la Birmania Britannica, snodo commerciale per il té e la seta.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Avamposto montuoso di frontiera con lo Yunnan cinese e la Birmania Britannica, snodo commerciale per il té e la seta.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LALM"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LALM"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LALM"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LALM"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LALM"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Haut-Mékong Septentrional (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Haut-Mékong Septentrional (Gouvernement de Vichy)";
      return "Protectorat du Laos — Haut-Mékong Septentrional";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Haut-Mékong Septentrional (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Haut-Mékong Septentrional (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Haut-Mékong Septentrional";
    },
  },
  LAOU: {
    id: "LAOU",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Oudomxai",
    nutsName: "Oudomxay (ແຂວງອຸດົມໄຊ)",
    nameLatn: "Oudomxai",
    nameEngl: "Oudomxai (Laos)",
    modernName: "Oudomxay (ແຂວງອຸດົມໄຊ)",
    historicalName: "Protectorat du Laos — Circonscription de Muang Xay",
    historicalToponym: "Muang Xay",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Circonscription de Muang Xay",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Muang Xay",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Muang Xay). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Incrocio geografico dei sentieri carovanieri del Laos settentrionale tra Luang Prabang e la Cina. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Muang Xay). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Incrocio geografico dei sentieri carovanieri del Laos settentrionale tra Luang Prabang e la Cina. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Incrocio geografico dei sentieri carovanieri del Laos settentrionale tra Luang Prabang e la Cina.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Incrocio geografico dei sentieri carovanieri del Laos settentrionale tra Luang Prabang e la Cina.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAOU"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAOU"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAOU"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAOU"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAOU"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Circonscription de Muang Xay (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Circonscription de Muang Xay (Gouvernement de Vichy)";
      return "Protectorat du Laos — Circonscription de Muang Xay";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Circonscription de Muang Xay (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Circonscription de Muang Xay (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Circonscription de Muang Xay";
    },
  },
  LAPH: {
    id: "LAPH",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Phongsaly",
    nutsName: "Phongsaly (ແຂວງຜົ້ງສາລີ)",
    nameLatn: "Phongsaly",
    nameEngl: "Phongsaly (Laos)",
    modernName: "Phongsaly (ແຂວງຜົ້ງສາລີ)",
    historicalName: "Protectorat du Laos — 5e Territoire Militaire",
    historicalToponym: "Phongsali",
    adminTitle: "Union Indochinoise — Protectorat du Laos — 5e Territoire Militaire",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Phongsali",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Phongsali). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Presidio militare speciale incuneato tra il Tonchino e la Cina, a guardia dei valichi montani del nord. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Phongsali). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Presidio militare speciale incuneato tra il Tonchino e la Cina, a guardia dei valichi montani del nord. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Presidio militare speciale incuneato tra il Tonchino e la Cina, a guardia dei valichi montani del nord.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Presidio militare speciale incuneato tra il Tonchino e la Cina, a guardia dei valichi montani del nord.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAPH"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAPH"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAPH"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAPH"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAPH"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — 5e Territoire Militaire (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — 5e Territoire Militaire (Gouvernement de Vichy)";
      return "Protectorat du Laos — 5e Territoire Militaire";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — 5e Territoire Militaire (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — 5e Territoire Militaire (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — 5e Territoire Militaire";
    },
  },
  LASL: {
    id: "LASL",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Salavan",
    nutsName: "Salavan (ແຂວງສາລະວັນ)",
    nameLatn: "Salavan",
    nameEngl: "Salavan (Laos)",
    modernName: "Salavan (ແຂວງສາລະວັນ)",
    historicalName: "Protectorat du Laos — Province de Saravane",
    historicalToponym: "Saravane",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Saravane",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Salavan",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Salavan). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Cuore dell'Altopiano dei Bolovens celebre per il suolo vulcanico fertile e le piantagioni coloniali di caffè arabica. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Salavan). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Cuore dell'Altopiano dei Bolovens celebre per il suolo vulcanico fertile e le piantagioni coloniali di caffè arabica. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Cuore dell'Altopiano dei Bolovens celebre per il suolo vulcanico fertile e le piantagioni coloniali di caffè arabica.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Cuore dell'Altopiano dei Bolovens celebre per il suolo vulcanico fertile e le piantagioni coloniali di caffè arabica.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LASL"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LASL"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LASL"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LASL"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LASL"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province de Saravane (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Saravane (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Saravane";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Saravane (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Saravane (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Saravane";
    },
  },
  LASV: {
    id: "LASV",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Savannakhet",
    nutsName: "Savannakhet (ແຂວງສະຫວັນນະເຂດ)",
    nameLatn: "Savannakhet",
    nameEngl: "Savannakhet (Laos)",
    modernName: "Savannakhet (ແຂວງສະຫວັນນະເຂດ)",
    historicalName: "Protectorat du Laos — Province de Savannakhet",
    historicalToponym: "Savannakhet",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Savannakhet",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kaysone Phomvihane",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Kaysone Phomvihane). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Principale emporio fluviale del medio Mekong e punto di partenza della vitale Route Coloniale 9 verso Tourane e il Mar Cinese. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Kaysone Phomvihane). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Principale emporio fluviale del medio Mekong e punto di partenza della vitale Route Coloniale 9 verso Tourane e il Mar Cinese. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Principale emporio fluviale del medio Mekong e punto di partenza della vitale Route Coloniale 9 verso Tourane e il Mar Cinese.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Principale emporio fluviale del medio Mekong e punto di partenza della vitale Route Coloniale 9 verso Tourane e il Mar Cinese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LASV"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LASV"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LASV"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LASV"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LASV"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province de Savannakhet (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Savannakhet (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Savannakhet";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Savannakhet (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Savannakhet (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Savannakhet";
    },
  },
  LAXE: {
    id: "LAXE",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Sekong",
    nutsName: "Sekong (ແຂວງເຊກອງ)",
    nameLatn: "Sekong",
    nameEngl: "Sekong (Laos)",
    modernName: "Sekong (ແຂວງເຊກອງ)",
    historicalName: "Protectorat du Laos — Haut-Sékong",
    historicalToponym: "Sekong",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Haut-Sékong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Lamam",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Lamam). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Bacino fluviale selvaggio e incontaminato abitato da comunità etnolinguistiche Mon-Khmer. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Lamam). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Bacino fluviale selvaggio e incontaminato abitato da comunità etnolinguistiche Mon-Khmer. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Bacino fluviale selvaggio e incontaminato abitato da comunità etnolinguistiche Mon-Khmer.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Bacino fluviale selvaggio e incontaminato abitato da comunità etnolinguistiche Mon-Khmer.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAXE"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAXE"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAXE"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAXE"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAXE"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Haut-Sékong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Haut-Sékong (Gouvernement de Vichy)";
      return "Protectorat du Laos — Haut-Sékong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Haut-Sékong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Haut-Sékong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Haut-Sékong";
    },
  },
  LAXA: {
    id: "LAXA",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Xaignabouly",
    nutsName: "Xaignabouli / Sayaboury (ແຂວງໄຊຍະບູລີ)",
    nameLatn: "Xaignabouly",
    nameEngl: "Xaignabouly (Laos)",
    modernName: "Xaignabouli / Sayaboury (ແຂວງໄຊຍະບູລີ)",
    historicalName: "Protectorat du Laos — Province de Sayaboury",
    historicalToponym: "Sayaboury",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Sayaboury",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Sainyabuli",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Sayaboury / Sainyabuli). Territorio laotiano sulla riva destra (occidentale) del Mekong al confine con il Siam settentrionale, amministrato dalla Résidence Supérieure de France au Laos. Economia basata su silvicoltura del teak, elefanti da lavoro, risicoltura montana e traffici fluviali verso Luang Prabang.",
    s2_4: "Protettorato del Laos (Capoluogo Sayaboury). Mentre il Giappone avanza in Cina, l'ansa occidentale del Mekong tra il Siam settentrionale e Luang Prabang assume rilievo strategico di frontiera; la Résidence Supérieure francese consolida piste carovaniere e posti doganali sul fiume.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy). Post-Accordo di Hanoi del settembre 1940, la Thailandia di Phibunsongkhram scatena la Guerra Franco-Thailandese avanzando nella regione di Sayaboury sulla riva occidentale del Mekong dirimpetto a Luang Prabang.",
    s8: "Provincia laotiana di Sayaboury sulla riva destra del Mekong ceduta alla Thailandia con il Trattato di Pace di Tokyo del 9 maggio 1941 imposto dall'arbitrato giapponese e costituita nella provincia thailandese di Changwat Lan Chang.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAXA"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAXA"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAXA"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAXA"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAXA"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 8) return "Protectorat du Laos — Province de Sayaboury (Occupazione Siamese / Thailandia) [Trattato di Tokyo 1941]";
      if (s >= 7) return "Protectorat du Laos — Province de Sayaboury (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Sayaboury (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Sayaboury";
    },
    getAdminTitle: (s: number) => {
      if (s >= 8) return "Regno di Thailandia (Amministrazione Phibunsongkhram / Trattato di Tokyo 1941)";
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Sayaboury (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Sayaboury (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Sayaboury";
    },
  },
  LAXS: {
    id: "LAXS",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Xaisomboon",
    nutsName: "Xaisomboun (ແຂວງໄຊສົມບູນ)",
    nameLatn: "Xaisomboon",
    nameEngl: "Xaisomboon (Laos)",
    modernName: "Xaisomboun (ແຂວງໄຊສົມບູນ)",
    historicalName: "Protectorat du Laos — Zone Spéciale du Phou Bia",
    historicalToponym: "Phou Bia",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Zone Spéciale du Phou Bia",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Anouvong",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Anouvong). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Imponente massiccio montuoso del Phou Bia, la vetta più alta del Laos, popolato da fiere tribù montane. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Anouvong). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Imponente massiccio montuoso del Phou Bia, la vetta più alta del Laos, popolato da fiere tribù montane. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Imponente massiccio montuoso del Phou Bia, la vetta più alta del Laos, popolato da fiere tribù montane.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Imponente massiccio montuoso del Phou Bia, la vetta più alta del Laos, popolato da fiere tribù montane.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAXS"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAXS"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAXS"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAXS"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAXS"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Zone Spéciale du Phou Bia (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Zone Spéciale du Phou Bia (Gouvernement de Vichy)";
      return "Protectorat du Laos — Zone Spéciale du Phou Bia";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Zone Spéciale du Phou Bia (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Zone Spéciale du Phou Bia (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Zone Spéciale du Phou Bia";
    },
  },
  LAXI: {
    id: "LAXI",
    cntrCode: "LA",
    cntrName: "Laos",
    name: "Xiengkhouang",
    nutsName: "Xieng Khouang (ແຂວງຊຽງຂວາງ)",
    nameLatn: "Xiengkhouang",
    nameEngl: "Xiengkhouang (Laos)",
    modernName: "Xieng Khouang (ແຂວງຊຽງຂວາງ)",
    historicalName: "Protectorat du Laos — Province de Tran Ninh",
    historicalToponym: "Xieng Khouang",
    adminTitle: "Union Indochinoise — Protectorat du Laos — Province de Tran Ninh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Phonsavan",
    subRegion: "Laos",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Laos nell'Union Indochinoise (Capoluogo Phonsavan). Amministrato dalla Résidence Supérieure de France au Laos con sede a Vientiane. Sede della celebre Piana delle Giare (Tran Ninh), altopiano strategico fortificato presidiato dalle truppe coloniali. Economia incentrata sul commercio fluviale sul Mekong, risaie, legname pregiato (teak) e piantagioni dei Bolovens.",
    s2_4: "Protettorato del Laos (Capoluogo Phonsavan). Mentre il Giappone avanza in Cina e occupa Hainan, le valli del Laos e la via fluviale del Mekong assumono rilevanza logistica strategica. Sede della celebre Piana delle Giare (Tran Ninh), altopiano strategico fortificato presidiato dalle truppe coloniali. L'amministrazione francese consolida le piste carovaniere montane e la Route Coloniale 13.",
    s5_6: "Protettorato del Laos (settembre 1939 - giugno 1940). Mobilitazione coloniale allo scoppio della guerra in Europa con contingenti laotiani nei Tirailleurs Indochinois. Dopo la caduta della Francia del giugno 1940, il Laos e il Regno di Luang Prabang restano fedeli al Governo di Vichy e al Governatore Decoux.",
    s7: "Protettorato del Laos (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Difesa della frontiera del Mekong contro gli attacchi d'artiglieria e aerei thailandesi durante la Guerra Franco-Thailandese. Sede della celebre Piana delle Giare (Tran Ninh), altopiano strategico fortificato presidiato dalle truppe coloniali.",
    s8: "Protettorato del Laos (Union Indochinoise / Amministrazione Vichy di Decoux sotto occupazione militare giapponese). Nonostante le cessioni territoriali a ovest del Mekong imposte da Tokyo (maggio 1941), la Francia stipula un trattato rafforzato con Re Sisavang Vong a Luang Prabang ampliando la giurisdizione del regno. Sede della celebre Piana delle Giare (Tran Ninh), altopiano strategico fortificato presidiato dalle truppe coloniali.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["LAXI"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["LAXI"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["LAXI"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["LAXI"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["LAXI"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Laos — Province de Tran Ninh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Laos — Province de Tran Ninh (Gouvernement de Vichy)";
      return "Protectorat du Laos — Province de Tran Ninh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Laos — Province de Tran Ninh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Laos — Province de Tran Ninh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Laos — Province de Tran Ninh";
    },
  },
  VNHN: {
    id: "VNHN",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Ha Noi",
    nutsName: "Hà Nội (Thủ đô Hà Nội)",
    nameLatn: "Ha Noi",
    nameEngl: "Ha Noi (Vietnam)",
    modernName: "Hà Nội (Thủ đô Hà Nội)",
    historicalName: "Protectorat du Tonkin — Capitale de l'Indochine (Hanoï)",
    historicalToponym: "Hanoï",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Capitale de l'Indochine (Hanoï)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hà Nội",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hà Nội). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Capitale del Gouvernement Général de l'Indochine e sede della Résidence Supérieure du Tonkin; teatro dell'Accordo di Hanoi del 22 settembre 1940. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hà Nội). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Capitale del Gouvernement Général de l'Indochine e sede della Résidence Supérieure du Tonkin; teatro dell'Accordo di Hanoi del 22 settembre 1940. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Hanoi, Capitale del Gouvernement Général de l'Indochine. Il 22 settembre 1940 l'Ammiraglio Jean Decoux firma lo storico Accordo di Hanoi con la missione giapponese del Gen. Nishihara, concedendo tre basi aeree nel Tonchino (Gia Lam, Lao Cai, Phu Lang Thuong) e lo stazionamento di 25.000 soldati giapponesi. Centro di comando militare di Vichy e delle forze dell'Asse.",
    s8: "Hanoi, centro politico dell'Union Indochinoise sotto l'amministrazione del Governatore Generale Jean Decoux (Regime di Vichy) e il comando militare dell'Esercito Imperiale Giapponese. Quartier generale della cooperazione economica e militare per l'espansione nel Sud-est Asiatico.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VNHN"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VNHN"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VNHN"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VNHN"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VNHN"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Capitale de l'Indochine (Hanoï) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Capitale de l'Indochine (Hanoï) (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Capitale de l'Indochine (Hanoï)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Capitale de l'Indochine (Hanoï) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Capitale de l'Indochine (Hanoï) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Capitale de l'Indochine (Hanoï)";
    },
  },
  VNHP: {
    id: "VNHP",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hải Phòng",
    nutsName: "Hải Phòng (Thành phố Hải Phòng)",
    nameLatn: "Hải Phòng",
    nameEngl: "Hải Phòng (Vietnam)",
    modernName: "Hải Phòng (Thành phố Hải Phòng)",
    historicalName: "Protectorat du Tonkin — Port de Haïphong",
    historicalToponym: "Haïphong",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Port de Haïphong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hải Phòng",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hải Phòng). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Primo scalo marittimo commerciale dell'Indocina e capolinea della ferrovia dello Yunnan; teatro di sbarco e bombardamento aeronavale giapponese nel settembre 1940. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hải Phòng). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Primo scalo marittimo commerciale dell'Indocina e capolinea della ferrovia dello Yunnan; teatro di sbarco e bombardamento aeronavale giapponese nel settembre 1940. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Porto marittimo di Haiphong teatro dello sbarco e del bombardamento aeronavale giapponese (24-26 settembre 1940). A seguito dell'Accordo di Hanoi, le forze navali di Tokyo sbarcano truppe e mezzi pesanti per tagliare ogni rotta verso la Cina, trasformando lo scalo nella principale testa di ponte logistica giapponese nel Golfo del Tonchino.",
    s8: "Principale scalo marittimo e base aerea dell'Indocina settentrionale sotto amministrazione di Vichy e controllo militare della Marina Imperiale Giapponese. Snodo nevralgico per i convogli di scorta nel Mar Cinese Meridionale.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VNHP"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VNHP"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VNHP"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VNHP"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VNHP"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Port de Haïphong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Port de Haïphong (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Port de Haïphong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Port de Haïphong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Port de Haïphong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Port de Haïphong";
    },
  },
  VN01: {
    id: "VN01",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Lai Chau",
    nutsName: "Lai Châu (Tỉnh Lai Châu)",
    nameLatn: "Lai Chau",
    nameEngl: "Lai Chau (Vietnam)",
    modernName: "Lai Châu (Tỉnh Lai Châu)",
    historicalName: "Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau)",
    historicalToponym: "Lai-Chau",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Lai Châu",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Lai Châu). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Presidio militare del Pays Taï Noir sulle gole del Fiume Nero (Song Da) lungo la frontiera cinese. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Lai Châu). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Presidio militare del Pays Taï Noir sulle gole del Fiume Nero (Song Da) lungo la frontiera cinese. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Presidio militare del Pays Taï Noir sulle gole del Fiume Nero (Song Da) lungo la frontiera cinese.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Presidio militare del Pays Taï Noir sulle gole del Fiume Nero (Song Da) lungo la frontiera cinese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN01"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN01"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN01"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN01"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN01"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau) (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — 1er Territoire Militaire (Lai-Chau)";
    },
  },
  VN02: {
    id: "VN02",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Lào Cai",
    nutsName: "Lào Cai (Tỉnh Lào Cai)",
    nameLatn: "Lào Cai",
    nameEngl: "Lào Cai (Vietnam)",
    modernName: "Lào Cai (Tỉnh Lào Cai)",
    historicalName: "Protectorat du Tonkin — Poste Frontière de Lao-Kay",
    historicalToponym: "Lao-Kay",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Poste Frontière de Lao-Kay",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Lào Cai",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Lào Cai). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Postazione di frontiera e ponte ferroviario strategico sul Fiume Rosso verso Kunming, sorvegliata da dogane e presidi. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Lào Cai). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Postazione di frontiera e ponte ferroviario strategico sul Fiume Rosso verso Kunming, sorvegliata da dogane e presidi. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Postazione di frontiera e ponte ferroviario strategico sul Fiume Rosso verso Kunming, sorvegliata da dogane e presidi.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Postazione di frontiera e ponte ferroviario strategico sul Fiume Rosso verso Kunming, sorvegliata da dogane e presidi.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN02"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN02"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN02"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN02"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN02"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Poste Frontière de Lao-Kay (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Poste Frontière de Lao-Kay (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Poste Frontière de Lao-Kay";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Poste Frontière de Lao-Kay (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Poste Frontière de Lao-Kay (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Poste Frontière de Lao-Kay";
    },
  },
  VN03: {
    id: "VN03",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hà Giang",
    nutsName: "Hà Giang (Tỉnh Hà Giang)",
    nameLatn: "Hà Giang",
    nameEngl: "Hà Giang (Vietnam)",
    modernName: "Hà Giang (Tỉnh Hà Giang)",
    historicalName: "Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang)",
    historicalToponym: "Ha-Giang",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hà Giang",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hà Giang). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Altopiani carsici e passi montani di frontiera settentrionale verso il Guizhou e lo Yunnan. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hà Giang). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Altopiani carsici e passi montani di frontiera settentrionale verso il Guizhou e lo Yunnan. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Altopiani carsici e passi montani di frontiera settentrionale verso il Guizhou e lo Yunnan.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Altopiani carsici e passi montani di frontiera settentrionale verso il Guizhou e lo Yunnan.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN03"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN03"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN03"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN03"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN03"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang) (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — 3e Territoire Militaire (Ha-Giang)";
    },
  },
  VN04: {
    id: "VN04",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Cao Bằng",
    nutsName: "Cao Bằng (Tỉnh Cao Bằng)",
    nameLatn: "Cao Bằng",
    nameEngl: "Cao Bằng (Vietnam)",
    modernName: "Cao Bằng (Tỉnh Cao Bằng)",
    historicalName: "Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang)",
    historicalToponym: "Cao-Bang",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Cao Bằng",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Cao Bằng). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Piazzaforte militare lungo la Route Coloniale 4 a presidio delle gole di frontiera con la Cina. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Cao Bằng). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Piazzaforte militare lungo la Route Coloniale 4 a presidio delle gole di frontiera con la Cina. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Piazzaforte militare lungo la Route Coloniale 4 a presidio delle gole di frontiera con la Cina.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Piazzaforte militare lungo la Route Coloniale 4 a presidio delle gole di frontiera con la Cina.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN04"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN04"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN04"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN04"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN04"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang) (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — 2e Territoire Militaire (Cao-Bang)";
    },
  },
  VN05: {
    id: "VN05",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Son La",
    nutsName: "Sơn La (Tỉnh Sơn La)",
    nameLatn: "Son La",
    nameEngl: "Son La (Vietnam)",
    modernName: "Sơn La (Tỉnh Sơn La)",
    historicalName: "Protectorat du Tonkin — Territoire Militaire de Son-La",
    historicalToponym: "Son-La",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Territoire Militaire de Son-La",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Sơn La",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Sơn La). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Cittadella fortificata francese e prigione coloniale nel cuore del territorio collinare Tai. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Sơn La). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Cittadella fortificata francese e prigione coloniale nel cuore del territorio collinare Tai. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Cittadella fortificata francese e prigione coloniale nel cuore del territorio collinare Tai.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Cittadella fortificata francese e prigione coloniale nel cuore del territorio collinare Tai.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN05"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN05"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN05"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN05"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN05"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Territoire Militaire de Son-La (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Territoire Militaire de Son-La (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Territoire Militaire de Son-La";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Territoire Militaire de Son-La (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Territoire Militaire de Son-La (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Territoire Militaire de Son-La";
    },
  },
  VN06: {
    id: "VN06",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Yên Bái",
    nutsName: "Yên Bái (Tỉnh Yên Bái)",
    nameLatn: "Yên Bái",
    nameEngl: "Yên Bái (Vietnam)",
    modernName: "Yên Bái (Tỉnh Yên Bái)",
    historicalName: "Protectorat du Tonkin — Province de Yen-Bay",
    historicalToponym: "Yen-Bay",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Yen-Bay",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Yên Bái",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Yên Bái). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Presidio militare sul Fiume Rosso, celebre nella storia vietnamita per l'ammutinamento patriottico del VNQDĐ del 1930. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Yên Bái). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Presidio militare sul Fiume Rosso, celebre nella storia vietnamita per l'ammutinamento patriottico del VNQDĐ del 1930. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Presidio militare sul Fiume Rosso, celebre nella storia vietnamita per l'ammutinamento patriottico del VNQDĐ del 1930.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Presidio militare sul Fiume Rosso, celebre nella storia vietnamita per l'ammutinamento patriottico del VNQDĐ del 1930.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN06"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN06"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN06"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN06"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN06"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Yen-Bay (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Yen-Bay (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Yen-Bay";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Yen-Bay (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Yen-Bay (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Yen-Bay";
    },
  },
  VN07: {
    id: "VN07",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Tuyên Quang",
    nutsName: "Tuyên Quang (Tỉnh Tuyên Quang)",
    nameLatn: "Tuyên Quang",
    nameEngl: "Tuyên Quang (Vietnam)",
    modernName: "Tuyên Quang (Tỉnh Tuyên Quang)",
    historicalName: "Protectorat du Tonkin — Province de Tuyen-Quan",
    historicalToponym: "Tuyen-Quan",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Tuyen-Quan",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Tuyên Quang",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Tuyên Quang). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Rinomato posto fortificato della Legione Straniera francese e snodo di collegamento fluviale sul Fiume Chiaro (Song Lo). Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Tuyên Quang). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Rinomato posto fortificato della Legione Straniera francese e snodo di collegamento fluviale sul Fiume Chiaro (Song Lo). Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Rinomato posto fortificato della Legione Straniera francese e snodo di collegamento fluviale sul Fiume Chiaro (Song Lo).",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Rinomato posto fortificato della Legione Straniera francese e snodo di collegamento fluviale sul Fiume Chiaro (Song Lo).",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN07"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN07"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN07"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN07"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN07"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Tuyen-Quan (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Tuyen-Quan (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Tuyen-Quan";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Tuyen-Quan (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Tuyen-Quan (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Tuyen-Quan";
    },
  },
  VN09: {
    id: "VN09",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Lạng Sơn",
    nutsName: "Lạng Sơn (Tỉnh Lạng Sơn)",
    nameLatn: "Lạng Sơn",
    nameEngl: "Lạng Sơn (Vietnam)",
    modernName: "Lạng Sơn (Tỉnh Lạng Sơn)",
    historicalName: "Protectorat du Tonkin — Province de Lang-Son (Porte de Chine)",
    historicalToponym: "Lang-Son",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Lang-Son (Porte de Chine)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Lạng Sơn",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Lạng Sơn). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Porta storica della Cina (Dong Dang); teatro della cruenta battaglia del 22-25 settembre 1940 contro la 5ª Divisione Giapponese. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Lạng Sơn). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Porta storica della Cina (Dong Dang); teatro della cruenta battaglia del 22-25 settembre 1940 contro la 5ª Divisione Giapponese. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Teatro della celebre Battaglia di Lạng Sơn (22-25 settembre 1940). Nonostante l'Accordo di Hanoi firmato da Decoux il 22 settembre, la 5ª Divisione dell'Esercito Giapponese attraversa a sorpresa il confine dal Guangxi assaltando la fortezza di Lạng Sơn; dopo aspri combattimenti contro la guarnigione coloniale e i tiratori indocinesi, la piazzaforte capitola prima del cessate il fuoco ordinato da Tokyo.",
    s8: "Piazzaforte di frontiera strategica del Tonchino sotto stazionamento dell'Esercito Imperiale Giapponese e amministrazione di Vichy. Base operativa avanzata dell'Armata della Cina del Sud a presidio della frontiera sino-tonchinese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN09"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN09"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN09"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN09"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN09"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Lang-Son (Porte de Chine) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Lang-Son (Porte de Chine) (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Lang-Son (Porte de Chine)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Lang-Son (Porte de Chine) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Lang-Son (Porte de Chine) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Lang-Son (Porte de Chine)";
    },
  },
  VN13: {
    id: "VN13",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Quảng Ninh",
    nutsName: "Quảng Ninh (Hòn Gai / Baie d'Along)",
    nameLatn: "Quảng Ninh",
    nameEngl: "Quảng Ninh (Vietnam)",
    modernName: "Quảng Ninh (Hòn Gai / Baie d'Along)",
    historicalName: "Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along",
    historicalToponym: "Hòn Gai",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hạ Long",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hạ Long). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Il più ricco bacino carbonifero d'antracite dell'Asia orientale (Société Française des Charbonnages du Tonkin) affacciato sulla Baia di Along. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hạ Long). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Il più ricco bacino carbonifero d'antracite dell'Asia orientale (Société Française des Charbonnages du Tonkin) affacciato sulla Baia di Along. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Il più ricco bacino carbonifero d'antracite dell'Asia orientale (Société Française des Charbonnages du Tonkin) affacciato sulla Baia di Along.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Il più ricco bacino carbonifero d'antracite dell'Asia orientale (Société Française des Charbonnages du Tonkin) affacciato sulla Baia di Along.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN13"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN13"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN13"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN13"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN13"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Bassin Houiller de Hòn Gai & Baie d'Along";
    },
  },
  VN14: {
    id: "VN14",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hòa Bình",
    nutsName: "Hòa Bình (Tỉnh Hòa Bình)",
    nameLatn: "Hòa Bình",
    nameEngl: "Hòa Bình (Vietnam)",
    modernName: "Hòa Bình (Tỉnh Hòa Bình)",
    historicalName: "Protectorat du Tonkin — Province de Hoa-Binh",
    historicalToponym: "Hoa-Binh",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Hoa-Binh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hòa Bình",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hòa Bình). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Regione pedemontana culla dell'etnia Muong e delle prime ricerche preistoriche della cultura Hoabinhiana. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hòa Bình). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Regione pedemontana culla dell'etnia Muong e delle prime ricerche preistoriche della cultura Hoabinhiana. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Regione pedemontana culla dell'etnia Muong e delle prime ricerche preistoriche della cultura Hoabinhiana.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Regione pedemontana culla dell'etnia Muong e delle prime ricerche preistoriche della cultura Hoabinhiana.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN14"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN14"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN14"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN14"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN14"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Hoa-Binh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Hoa-Binh (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Hoa-Binh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Hoa-Binh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Hoa-Binh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Hoa-Binh";
    },
  },
  VN18: {
    id: "VN18",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Ninh Bình",
    nutsName: "Ninh Bình (Tỉnh Ninh Bình)",
    nameLatn: "Ninh Bình",
    nameEngl: "Ninh Bình (Vietnam)",
    modernName: "Ninh Bình (Tỉnh Ninh Bình)",
    historicalName: "Protectorat du Tonkin — Province de Ninh-Binh",
    historicalToponym: "Ninh-Binh",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Ninh-Binh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Ninh Bình",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Ninh Bình). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Paesaggi carsici della 'Baia di Along terrestre' (Tam Coc) e confine naturale tra Tonkino e Annam. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Ninh Bình). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Paesaggi carsici della 'Baia di Along terrestre' (Tam Coc) e confine naturale tra Tonkino e Annam. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Paesaggi carsici della 'Baia di Along terrestre' (Tam Coc) e confine naturale tra Tonkino e Annam.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Paesaggi carsici della 'Baia di Along terrestre' (Tam Coc) e confine naturale tra Tonkino e Annam.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN18"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN18"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN18"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN18"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN18"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Ninh-Binh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Ninh-Binh (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Ninh-Binh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Ninh-Binh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Ninh-Binh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Ninh-Binh";
    },
  },
  VN20: {
    id: "VN20",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Thái Bình",
    nutsName: "Thái Bình (Tỉnh Thái Bình)",
    nameLatn: "Thái Bình",
    nameEngl: "Thái Bình (Vietnam)",
    modernName: "Thái Bình (Tỉnh Thái Bình)",
    historicalName: "Protectorat du Tonkin — Province de Thai-Binh",
    historicalToponym: "Thai-Binh",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Binh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Thái Bình",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Thái Bình). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Intensissima risicoltura alluvionale nel delta del Fiume Rosso con una delle più alte densità rurali dell'Indocina. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Thái Bình). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Intensissima risicoltura alluvionale nel delta del Fiume Rosso con una delle più alte densità rurali dell'Indocina. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Intensissima risicoltura alluvionale nel delta del Fiume Rosso con una delle più alte densità rurali dell'Indocina.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Intensissima risicoltura alluvionale nel delta del Fiume Rosso con una delle più alte densità rurali dell'Indocina.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN20"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN20"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN20"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN20"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN20"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Thai-Binh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Thai-Binh (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Thai-Binh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Binh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Binh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Binh";
    },
  },
  VN53: {
    id: "VN53",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Đông Bắc",
    nutsName: "Bắc Kạn / Đông Bắc (Tỉnh Bắc Kạn)",
    nameLatn: "Đông Bắc",
    nameEngl: "Đông Bắc (Vietnam)",
    modernName: "Bắc Kạn / Đông Bắc (Tỉnh Bắc Kạn)",
    historicalName: "Protectorat du Tonkin — Province de Bac-Kan",
    historicalToponym: "Bac-Kan",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Kan",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Bắc Kạn",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Bắc Kạn). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Regione montuosa e fitte foreste tropicali ricche di legname e giacimenti di piombo e zinco. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Bắc Kạn). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Regione montuosa e fitte foreste tropicali ricche di legname e giacimenti di piombo e zinco. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Regione montuosa e fitte foreste tropicali ricche di legname e giacimenti di piombo e zinco.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Regione montuosa e fitte foreste tropicali ricche di legname e giacimenti di piombo e zinco.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN53"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN53"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN53"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN53"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN53"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Bac-Kan (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Bac-Kan (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Bac-Kan";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Kan (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Kan (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Kan";
    },
  },
  VN54: {
    id: "VN54",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bắc Giang",
    nutsName: "Bắc Giang (Tỉnh Bắc Giang)",
    nameLatn: "Bắc Giang",
    nameEngl: "Bắc Giang (Vietnam)",
    modernName: "Bắc Giang (Tỉnh Bắc Giang)",
    historicalName: "Protectorat du Tonkin — Circonscription de Phu Lang Thuong",
    historicalToponym: "Phủ Lạng Thương",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu Lang Thuong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Bắc Giang",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Bắc Giang). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Importante base aerea coloniale (Phủ Lạng Thương) concessa in uso all'aviazione giapponese con l'Accordo di Hanoi del 1940. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Bắc Giang). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Importante base aerea coloniale (Phủ Lạng Thương) concessa in uso all'aviazione giapponese con l'Accordo di Hanoi del 1940. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Importante base aerea coloniale (Phủ Lạng Thương) concessa in uso all'aviazione giapponese con l'Accordo di Hanoi del 1940.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Importante base aerea coloniale (Phủ Lạng Thương) concessa in uso all'aviazione giapponese con l'Accordo di Hanoi del 1940.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN54"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN54"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN54"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN54"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN54"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Circonscription de Phu Lang Thuong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Circonscription de Phu Lang Thuong (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Circonscription de Phu Lang Thuong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu Lang Thuong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu Lang Thuong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu Lang Thuong";
    },
  },
  VN56: {
    id: "VN56",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bắc Ninh",
    nutsName: "Bắc Ninh (Tỉnh Bắc Ninh)",
    nameLatn: "Bắc Ninh",
    nameEngl: "Bắc Ninh (Vietnam)",
    modernName: "Bắc Ninh (Tỉnh Bắc Ninh)",
    historicalName: "Protectorat du Tonkin — Province de Bac-Ninh",
    historicalToponym: "Bac-Ninh",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Ninh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Bắc Ninh",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Bắc Ninh). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Antico centro culturale della civiltà del Fiume Rosso, famoso per le manifatture tessili e la seteria. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Bắc Ninh). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Antico centro culturale della civiltà del Fiume Rosso, famoso per le manifatture tessili e la seteria. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Antico centro culturale della civiltà del Fiume Rosso, famoso per le manifatture tessili e la seteria.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Antico centro culturale della civiltà del Fiume Rosso, famoso per le manifatture tessili e la seteria.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN56"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN56"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN56"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN56"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN56"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Bac-Ninh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Bac-Ninh (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Bac-Ninh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Ninh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Ninh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Bac-Ninh";
    },
  },
  VN61: {
    id: "VN61",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hải Dương",
    nutsName: "Hải Dương (Tỉnh Hải Dương)",
    nameLatn: "Hải Dương",
    nameEngl: "Hải Dương (Vietnam)",
    modernName: "Hải Dương (Tỉnh Hải Dương)",
    historicalName: "Protectorat du Tonkin — Province de Hai-Duong",
    historicalToponym: "Hai-Duong",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Hai-Duong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hải Dương",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hải Dương). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Snodo ferroviario e idroviario lungo l'asse principale Hanoi-Haiphong, cuore del commercio agricolo tonchinese. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hải Dương). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Snodo ferroviario e idroviario lungo l'asse principale Hanoi-Haiphong, cuore del commercio agricolo tonchinese. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Snodo ferroviario e idroviario lungo l'asse principale Hanoi-Haiphong, cuore del commercio agricolo tonchinese.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Snodo ferroviario e idroviario lungo l'asse principale Hanoi-Haiphong, cuore del commercio agricolo tonchinese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN61"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN61"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN61"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN61"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN61"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Hai-Duong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Hai-Duong (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Hai-Duong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Hai-Duong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Hai-Duong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Hai-Duong";
    },
  },
  VN63: {
    id: "VN63",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hà Nam",
    nutsName: "Hà Nam (Tỉnh Hà Nam)",
    nameLatn: "Hà Nam",
    nameEngl: "Hà Nam (Vietnam)",
    modernName: "Hà Nam (Tỉnh Hà Nam)",
    historicalName: "Protectorat du Tonkin — Circonscription de Phu-Ly",
    historicalToponym: "Phủ Lý",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu-Ly",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Phủ Lý",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Phủ Lý). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Centro di smistamento agricolo e tessile nella pianura meridionale del delta. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Phủ Lý). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Centro di smistamento agricolo e tessile nella pianura meridionale del delta. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Centro di smistamento agricolo e tessile nella pianura meridionale del delta.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Centro di smistamento agricolo e tessile nella pianura meridionale del delta.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN63"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN63"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN63"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN63"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN63"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Circonscription de Phu-Ly (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Circonscription de Phu-Ly (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Circonscription de Phu-Ly";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu-Ly (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu-Ly (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Circonscription de Phu-Ly";
    },
  },
  VN66: {
    id: "VN66",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Đồng Bằng Sông Hồng",
    nutsName: "Hưng Yên (Đồng Bằng Sông Hồng)",
    nameLatn: "Đồng Bằng Sông Hồng",
    nameEngl: "Đồng Bằng Sông Hồng (Vietnam)",
    modernName: "Hưng Yên (Đồng Bằng Sông Hồng)",
    historicalName: "Protectorat du Tonkin — Province de Hung-Yen",
    historicalToponym: "Hung-Yen",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Hung-Yen",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hưng Yên",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Hưng Yên). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Cuore fertile del delta del Fiume Rosso, sede dell'antico scalo portuale di Phố Hiến. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Hưng Yên). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Cuore fertile del delta del Fiume Rosso, sede dell'antico scalo portuale di Phố Hiến. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Cuore fertile del delta del Fiume Rosso, sede dell'antico scalo portuale di Phố Hiến.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Cuore fertile del delta del Fiume Rosso, sede dell'antico scalo portuale di Phố Hiến.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN66"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN66"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN66"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN66"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN66"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Hung-Yen (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Hung-Yen (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Hung-Yen";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Hung-Yen (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Hung-Yen (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Hung-Yen";
    },
  },
  VN67: {
    id: "VN67",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Nam Định",
    nutsName: "Nam Định (Tỉnh Nam Định)",
    nameLatn: "Nam Định",
    nameEngl: "Nam Định (Vietnam)",
    modernName: "Nam Định (Tỉnh Nam Định)",
    historicalName: "Protectorat du Tonkin — Métropole Textile de Nam-Dinh",
    historicalToponym: "Nam-Dinh",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Métropole Textile de Nam-Dinh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Nam Định",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Nam Định). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Grande capitale industriale e manifatturiera dell'Indocina, sede della celebre Société Cotonnière du Tonkin. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Nam Định). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Grande capitale industriale e manifatturiera dell'Indocina, sede della celebre Société Cotonnière du Tonkin. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Grande capitale industriale e manifatturiera dell'Indocina, sede della celebre Société Cotonnière du Tonkin.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Grande capitale industriale e manifatturiera dell'Indocina, sede della celebre Société Cotonnière du Tonkin.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN67"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN67"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN67"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN67"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN67"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Métropole Textile de Nam-Dinh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Métropole Textile de Nam-Dinh (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Métropole Textile de Nam-Dinh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Métropole Textile de Nam-Dinh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Métropole Textile de Nam-Dinh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Métropole Textile de Nam-Dinh";
    },
  },
  VN68: {
    id: "VN68",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Phú Thọ",
    nutsName: "Phú Thọ (Tỉnh Phú Thọ)",
    nameLatn: "Phú Thọ",
    nameEngl: "Phú Thọ (Vietnam)",
    modernName: "Phú Thọ (Tỉnh Phú Thọ)",
    historicalName: "Protectorat du Tonkin — Province de Phu-Tho",
    historicalToponym: "Phu-Tho",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Phu-Tho",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Việt Trì",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Việt Trì). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Confluenza navigabile dei tre fiumi (Rosso, Nero e Chiaro) e colline coltivate a té. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Việt Trì). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Confluenza navigabile dei tre fiumi (Rosso, Nero e Chiaro) e colline coltivate a té. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Confluenza navigabile dei tre fiumi (Rosso, Nero e Chiaro) e colline coltivate a té.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Confluenza navigabile dei tre fiumi (Rosso, Nero e Chiaro) e colline coltivate a té.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN68"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN68"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN68"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN68"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN68"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Phu-Tho (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Phu-Tho (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Phu-Tho";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Phu-Tho (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Phu-Tho (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Phu-Tho";
    },
  },
  VN69: {
    id: "VN69",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Thái Nguyên",
    nutsName: "Thái Nguyên (Tỉnh Thái Nguyên)",
    nameLatn: "Thái Nguyên",
    nameEngl: "Thái Nguyên (Vietnam)",
    modernName: "Thái Nguyên (Tỉnh Thái Nguyên)",
    historicalName: "Protectorat du Tonkin — Province de Thai-Nguyen",
    historicalToponym: "Thai-Nguyen",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Nguyen",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Thái Nguyên",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Thái Nguyên). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Polo metallurgico e minerario del Tonkino settentrionale con estese miniere di ferro. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Thái Nguyên). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Polo metallurgico e minerario del Tonkino settentrionale con estese miniere di ferro. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Polo metallurgico e minerario del Tonkino settentrionale con estese miniere di ferro.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Polo metallurgico e minerario del Tonkino settentrionale con estese miniere di ferro.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN69"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN69"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN69"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN69"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN69"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Thai-Nguyen (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Thai-Nguyen (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Thai-Nguyen";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Nguyen (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Nguyen (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Thai-Nguyen";
    },
  },
  VN70: {
    id: "VN70",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Vĩnh Phúc",
    nutsName: "Vĩnh Phúc (Vĩnh Yên & Phúc Yên)",
    nameLatn: "Vĩnh Phúc",
    nameEngl: "Vĩnh Phúc (Vietnam)",
    modernName: "Vĩnh Phúc (Vĩnh Yên & Phúc Yên)",
    historicalName: "Protectorat du Tonkin — Province de Vinh-Yen",
    historicalToponym: "Vinh-Yen",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Province de Vinh-Yen",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Vĩnh Yên",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Vĩnh Yên). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Distretto agricolo suburbano alle porte occidentali di Hanoi, noto per la stazione climatica collinare di Tam Đảo. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Vĩnh Yên). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Distretto agricolo suburbano alle porte occidentali di Hanoi, noto per la stazione climatica collinare di Tam Đảo. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Distretto agricolo suburbano alle porte occidentali di Hanoi, noto per la stazione climatica collinare di Tam Đảo.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Distretto agricolo suburbano alle porte occidentali di Hanoi, noto per la stazione climatica collinare di Tam Đảo.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN70"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN70"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN70"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN70"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN70"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Province de Vinh-Yen (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Province de Vinh-Yen (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Province de Vinh-Yen";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Province de Vinh-Yen (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Province de Vinh-Yen (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Province de Vinh-Yen";
    },
  },
  VN71: {
    id: "VN71",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Điện Biên",
    nutsName: "Điện Biên (Mường Thanh / Điện Biên Phủ)",
    nameLatn: "Điện Biên",
    nameEngl: "Điện Biên (Vietnam)",
    modernName: "Điện Biên (Mường Thanh / Điện Biên Phủ)",
    historicalName: "Protectorat du Tonkin — Vallée de Dien-Bien-Phu",
    historicalToponym: "Dien-Bien-Phu",
    adminTitle: "Union Indochinoise — Protectorat du Tonkin — Vallée de Dien-Bien-Phu",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Điện Biên Phủ",
    subRegion: "Tonkin",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato del Tonchino (Bắc Kỳ) nell'Union Indochinoise (Capoluogo Điện Biên Phủ). Sotto la guida della Résidence Supérieure du Tonkin e del Gouvernement Général dell'Indocina. Valle strategica di Mường Thanh, presidio avanzato sul confine con il Laos e capitale dell'aristocrazia Tai. Snodo economico vitale imperniato sulle risaie intensive del Delta del Fiume Rosso e sui bacini minerari montani.",
    s2_4: "Protettorato del Tonchino (Capoluogo Điện Biên Phủ). Durante la Seconda Guerra Sino-Giapponese (1937-1939), il Tonchino diventa il cordone ombelicale vitale per il governo nazionalista cinese di Chiang Kai-shek tramite la ferrovia Haiphong-Hanoi-Kunming. Valle strategica di Mường Thanh, presidio avanzato sul confine con il Laos e capitale dell'aristocrazia Tai. Tokyo intensifica i voli di ricognizione dopo la presa di Hainan.",
    s5_6: "Protettorato del Tonchino (settembre 1939 - giugno 1940). Sotto il comando del Governatore Georges Catroux, la ferrovia dello Yunnan lavora a ritmo febbrile trasportando autocarri, carburante e munizioni per la Cina. Con la caduta della Francia nel giugno 1940, Tokyo impone il blocco dei rifornimenti; Catroux è revocato e sostituito dall'Ammiraglio Decoux (Vichy).",
    s7: "Protettorato del Tonchino (Amministrazione di Vichy e stazionamento militare dell'Esercito Giapponese post-Accordo di Hanoi del settembre 1940). Le truppe giapponesi presidiano le basi aeree e le linee ferroviarie strategiche verso lo Yunnan e il Guangxi. Valle strategica di Mường Thanh, presidio avanzato sul confine con il Laos e capitale dell'aristocrazia Tai.",
    s8: "Protettorato del Tonchino (Union Indochinoise / Governo di Vichy sotto occupazione militare giapponese). Presidio strategico e produzione intensiva a sostegno dello sforzo bellico dell'Asse nell'Asia orientale. Valle strategica di Mường Thanh, presidio avanzato sul confine con il Laos e capitale dell'aristocrazia Tai.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN71"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN71"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN71"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN71"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN71"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat du Tonkin — Vallée de Dien-Bien-Phu (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat du Tonkin — Vallée de Dien-Bien-Phu (Gouvernement de Vichy)";
      return "Protectorat du Tonkin — Vallée de Dien-Bien-Phu";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat du Tonkin — Vallée de Dien-Bien-Phu (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat du Tonkin — Vallée de Dien-Bien-Phu (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat du Tonkin — Vallée de Dien-Bien-Phu";
    },
  },
  VN26: {
    id: "VN26",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Thừa Thiên - Huế",
    nutsName: "Thừa Thiên Huế (Cố đô Huế)",
    nameLatn: "Thừa Thiên - Huế",
    nameEngl: "Thừa Thiên - Huế (Vietnam)",
    modernName: "Thừa Thiên Huế (Cố đô Huế)",
    historicalName: "Protectorat de l'Annam — Capitale Impériale de Hué",
    historicalToponym: "Hué",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Capitale Impériale de Hué",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Huế",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Huế). Sede della Corte Imperiale della Dinastia Nguyễn con l'Imperatore Bảo Đại e il Primo Ministro Phạm Quỳnh, affiancati dalla Résidence Supérieure de France. Capitale dell'Impero d'Annam sotto la sovranità della Dinastia Nguyễn (Imperatore Bảo Đại) e residenza del Résident Supérieur. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Huế). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Capitale dell'Impero d'Annam sotto la sovranità della Dinastia Nguyễn (Imperatore Bảo Đại) e residenza del Résident Supérieur. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Huế, Capitale Imperiale dell'Annam. A seguito dell'Accordo di Hanoi del settembre 1940 firmato da Jean Decoux con Tokyo, l'Imperatore Bảo Đại e la corte mantengono il protocollo tradizionale sotto l'autorità di Vichy. L'ingresso giapponese nel Tonchino modifica gli equilibri politici, alimentando fermenti patriottici. Capitale dell'Impero d'Annam sotto la sovranità della Dinastia Nguyễn (Imperatore Bảo Đại) e residenza del Résident Supérieur.",
    s8: "Huế, sede della corona imperiale di Annam sotto il protettorato francese di Vichy e l'egemonia militare giapponese. Decoux promuove una politica di restaurazione tradizionale filo-francese per arginare l'influenza politica di Tokyo.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN26"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN26"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN26"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN26"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN26"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Capitale Impériale de Hué (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Capitale Impériale de Hué (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Capitale Impériale de Hué";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Capitale Impériale de Hué (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Capitale Impériale de Hué (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Capitale Impériale de Hué";
    },
  },
  VNDN: {
    id: "VNDN",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Đà Nẵng",
    nutsName: "Đà Nẵng / Tourane (Thành phố Đà Nẵng)",
    nameLatn: "Đà Nẵng",
    nameEngl: "Đà Nẵng (Vietnam)",
    modernName: "Đà Nẵng / Tourane (Thành phố Đà Nẵng)",
    historicalName: "Protectorat de l'Annam — Concession Navale de Tourane",
    historicalToponym: "Tourane",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Concession Navale de Tourane",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Đà Nẵng",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Đà Nẵng). Sotto l'autorità della Résidence Supérieure de France en Annam. Porto marittimo d'altura e concessione francese in Annam, base logistica della Route Coloniale 9. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Đà Nẵng). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Porto marittimo d'altura e concessione francese in Annam, base logistica della Route Coloniale 9. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Tourane (Đà Nẵng), porto marittimo militare e concessione francese in Annam. Snodo nevralgico della Route Coloniale 9 verso il Laos e base di supporto navale. Post-Accordo di Hanoi del settembre 1940, le strutture portuali operano sotto sorveglianza militare giapponese.",
    s8: "Tourane (Đà Nẵng), scalo oceanico dell'Annam centrale a disposizione delle operazioni navali e dei convogli di scorta della Marina Giapponese in cooperazione con le autorità francesi di Vichy.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VNDN"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VNDN"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VNDN"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VNDN"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VNDN"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Concession Navale de Tourane (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Concession Navale de Tourane (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Concession Navale de Tourane";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Concession Navale de Tourane (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Concession Navale de Tourane (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Concession Navale de Tourane";
    },
  },
  VN21: {
    id: "VN21",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Thanh Hóa",
    nutsName: "Thanh Hóa (Tỉnh Thanh Hóa)",
    nameLatn: "Thanh Hóa",
    nameEngl: "Thanh Hóa (Vietnam)",
    modernName: "Thanh Hóa (Tỉnh Thanh Hóa)",
    historicalName: "Protectorat de l'Annam — Province de Thanh-Hoa",
    historicalToponym: "Thanh-Hoa",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Thanh-Hoa",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Thanh Hóa",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Thanh Hóa). Sotto l'autorità della Résidence Supérieure de France en Annam. Porta settentrionale dell'Annam, estesa pianura risicola e terra d'origine di illustri dinastie imperiali. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Thanh Hóa). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Porta settentrionale dell'Annam, estesa pianura risicola e terra d'origine di illustri dinastie imperiali. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Porta settentrionale dell'Annam, estesa pianura risicola e terra d'origine di illustri dinastie imperiali.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Porta settentrionale dell'Annam, estesa pianura risicola e terra d'origine di illustri dinastie imperiali.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN21"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN21"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN21"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN21"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN21"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Thanh-Hoa (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Thanh-Hoa (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Thanh-Hoa";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Thanh-Hoa (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Thanh-Hoa (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Thanh-Hoa";
    },
  },
  VN22: {
    id: "VN22",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Nghệ An",
    nutsName: "Nghệ An (Vinh-Bến Thủy)",
    nameLatn: "Nghệ An",
    nameEngl: "Nghệ An (Vietnam)",
    modernName: "Nghệ An (Vinh-Bến Thủy)",
    historicalName: "Protectorat de l'Annam — Circonscription de Vinh",
    historicalToponym: "Vinh",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Circonscription de Vinh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Vinh",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Vinh). Sotto l'autorità della Résidence Supérieure de France en Annam. Grande centro portuale fluviale di Vinh e polo operaio, celebre per le rivolte contadine dei 'Soviet di Nghệ-Tĩnh' del 1930-31. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Vinh). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Grande centro portuale fluviale di Vinh e polo operaio, celebre per le rivolte contadine dei 'Soviet di Nghệ-Tĩnh' del 1930-31. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Grande centro portuale fluviale di Vinh e polo operaio, celebre per le rivolte contadine dei 'Soviet di Nghệ-Tĩnh' del 1930-31.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Grande centro portuale fluviale di Vinh e polo operaio, celebre per le rivolte contadine dei 'Soviet di Nghệ-Tĩnh' del 1930-31.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN22"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN22"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN22"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN22"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN22"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Circonscription de Vinh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Circonscription de Vinh (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Circonscription de Vinh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Circonscription de Vinh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Circonscription de Vinh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Circonscription de Vinh";
    },
  },
  VN23: {
    id: "VN23",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Ha Tinh",
    nutsName: "Hà Tĩnh (Tỉnh Hà Tĩnh)",
    nameLatn: "Ha Tinh",
    nameEngl: "Ha Tinh (Vietnam)",
    modernName: "Hà Tĩnh (Tỉnh Hà Tĩnh)",
    historicalName: "Protectorat de l'Annam — Province de Ha-Tinh",
    historicalToponym: "Ha-Tinh",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Ha-Tinh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hà Tĩnh",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Hà Tĩnh). Sotto l'autorità della Résidence Supérieure de France en Annam. Fascia litoranea costiera e collinare ai piedi della Catena Annamita, dedita alla pesca e all'agricoltura. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Hà Tĩnh). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Fascia litoranea costiera e collinare ai piedi della Catena Annamita, dedita alla pesca e all'agricoltura. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Fascia litoranea costiera e collinare ai piedi della Catena Annamita, dedita alla pesca e all'agricoltura.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Fascia litoranea costiera e collinare ai piedi della Catena Annamita, dedita alla pesca e all'agricoltura.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN23"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN23"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN23"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN23"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN23"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Ha-Tinh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Ha-Tinh (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Ha-Tinh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Ha-Tinh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Ha-Tinh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Ha-Tinh";
    },
  },
  VN24: {
    id: "VN24",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Quảng Bình",
    nutsName: "Quảng Bình (Tỉnh Quảng Bình)",
    nameLatn: "Quảng Bình",
    nameEngl: "Quảng Bình (Vietnam)",
    modernName: "Quảng Bình (Tỉnh Quảng Bình)",
    historicalName: "Protectorat de l'Annam — Province de Dong-Hoi",
    historicalToponym: "Dong-Hoi",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Dong-Hoi",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Đồng Hới",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Đồng Hới). Sotto l'autorità della Résidence Supérieure de France en Annam. Storica fortificazione di Đồng Hới a presidio del passo di Đèo Ngang (Porte d'Annam) e grotte carsiche. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Đồng Hới). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Storica fortificazione di Đồng Hới a presidio del passo di Đèo Ngang (Porte d'Annam) e grotte carsiche. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Storica fortificazione di Đồng Hới a presidio del passo di Đèo Ngang (Porte d'Annam) e grotte carsiche.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Storica fortificazione di Đồng Hới a presidio del passo di Đèo Ngang (Porte d'Annam) e grotte carsiche.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN24"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN24"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN24"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN24"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN24"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Dong-Hoi (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Dong-Hoi (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Dong-Hoi";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Dong-Hoi (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Dong-Hoi (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Dong-Hoi";
    },
  },
  VN25: {
    id: "VN25",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Quảng Trị",
    nutsName: "Quảng Trị (Tỉnh Quảng Trị)",
    nameLatn: "Quảng Trị",
    nameEngl: "Quảng Trị (Vietnam)",
    modernName: "Quảng Trị (Tỉnh Quảng Trị)",
    historicalName: "Protectorat de l'Annam — Province de Quang-Tri",
    historicalToponym: "Quang-Tri",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Tri",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Quảng Trị",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Quảng Trị). Sotto l'autorità della Résidence Supérieure de France en Annam. Antica provincia di frontiera attorno al fiume Thạch Hãn e punto di congiunzione sulla costa centrale. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Quảng Trị). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Antica provincia di frontiera attorno al fiume Thạch Hãn e punto di congiunzione sulla costa centrale. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Antica provincia di frontiera attorno al fiume Thạch Hãn e punto di congiunzione sulla costa centrale.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Antica provincia di frontiera attorno al fiume Thạch Hãn e punto di congiunzione sulla costa centrale.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN25"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN25"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN25"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN25"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN25"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Quang-Tri (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Quang-Tri (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Quang-Tri";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Tri (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Tri (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Tri";
    },
  },
  VN27: {
    id: "VN27",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Quàng Nam",
    nutsName: "Quảng Nam (Faifo / Hội An)",
    nameLatn: "Quàng Nam",
    nameEngl: "Quàng Nam (Vietnam)",
    modernName: "Quảng Nam (Faifo / Hội An)",
    historicalName: "Protectorat de l'Annam — Province de Faifo",
    historicalToponym: "Faifo",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Faifo",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Tam Kỳ",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Tam Kỳ). Sotto l'autorità della Résidence Supérieure de France en Annam. Celeberrimo emporio commerciale marittimo di Faifo (Hội An) e santuario cham di Mỹ Sơn. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Tam Kỳ). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Celeberrimo emporio commerciale marittimo di Faifo (Hội An) e santuario cham di Mỹ Sơn. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Celeberrimo emporio commerciale marittimo di Faifo (Hội An) e santuario cham di Mỹ Sơn.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Celeberrimo emporio commerciale marittimo di Faifo (Hội An) e santuario cham di Mỹ Sơn.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN27"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN27"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN27"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN27"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN27"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Faifo (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Faifo (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Faifo";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Faifo (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Faifo (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Faifo";
    },
  },
  VN29: {
    id: "VN29",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Quảng Ngãi",
    nutsName: "Quảng Ngãi (Tỉnh Quảng Ngãi)",
    nameLatn: "Quảng Ngãi",
    nameEngl: "Quảng Ngãi (Vietnam)",
    modernName: "Quảng Ngãi (Tỉnh Quảng Ngãi)",
    historicalName: "Protectorat de l'Annam — Province de Quang-Ngai",
    historicalToponym: "Quang-Ngai",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Ngai",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Quảng Ngãi",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Quảng Ngãi). Sotto l'autorità della Résidence Supérieure de France en Annam. Territorio costiero di antica tradizione patriottica con ricche coltivazioni di canna da zucchero. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Quảng Ngãi). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Territorio costiero di antica tradizione patriottica con ricche coltivazioni di canna da zucchero. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Territorio costiero di antica tradizione patriottica con ricche coltivazioni di canna da zucchero.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Territorio costiero di antica tradizione patriottica con ricche coltivazioni di canna da zucchero.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN29"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN29"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN29"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN29"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN29"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Quang-Ngai (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Quang-Ngai (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Quang-Ngai";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Ngai (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Ngai (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Quang-Ngai";
    },
  },
  VN31: {
    id: "VN31",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bình Định",
    nutsName: "Bình Định (Quy Nhơn)",
    nameLatn: "Bình Định",
    nameEngl: "Bình Định (Vietnam)",
    modernName: "Bình Định (Quy Nhơn)",
    historicalName: "Protectorat de l'Annam — Port de Qui-Nhon",
    historicalToponym: "Qui-Nhon",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Port de Qui-Nhon",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Quy Nhơn",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Quy Nhơn). Sotto l'autorità della Résidence Supérieure de France en Annam. Grande porto dell'Annam centrale e capolinea della ferrovia e delle strade dirette agli Altipiani Centrali. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Quy Nhơn). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Grande porto dell'Annam centrale e capolinea della ferrovia e delle strade dirette agli Altipiani Centrali. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Grande porto dell'Annam centrale e capolinea della ferrovia e delle strade dirette agli Altipiani Centrali.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Grande porto dell'Annam centrale e capolinea della ferrovia e delle strade dirette agli Altipiani Centrali.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN31"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN31"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN31"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN31"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN31"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Port de Qui-Nhon (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Port de Qui-Nhon (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Port de Qui-Nhon";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Port de Qui-Nhon (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Port de Qui-Nhon (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Port de Qui-Nhon";
    },
  },
  VN32: {
    id: "VN32",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Phú Yên",
    nutsName: "Phú Yên (Tuy Hòa)",
    nameLatn: "Phú Yên",
    nameEngl: "Phú Yên (Vietnam)",
    modernName: "Phú Yên (Tuy Hòa)",
    historicalName: "Protectorat de l'Annam — Province de Tuy-Hoa",
    historicalToponym: "Tuy-Hoa",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Tuy-Hoa",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Tuy Hòa",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Tuy Hòa). Sotto l'autorità della Résidence Supérieure de France en Annam. Vasta pianura risicola alla foce del fiume Ba e promontorio oceanico strategico di Cap Varella. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Tuy Hòa). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Vasta pianura risicola alla foce del fiume Ba e promontorio oceanico strategico di Cap Varella. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Vasta pianura risicola alla foce del fiume Ba e promontorio oceanico strategico di Cap Varella.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Vasta pianura risicola alla foce del fiume Ba e promontorio oceanico strategico di Cap Varella.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN32"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN32"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN32"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN32"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN32"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Tuy-Hoa (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Tuy-Hoa (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Tuy-Hoa";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Tuy-Hoa (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Tuy-Hoa (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Tuy-Hoa";
    },
  },
  VN34: {
    id: "VN34",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Khánh Hòa",
    nutsName: "Khánh Hòa (Nha Trang / Cam Ranh)",
    nameLatn: "Khánh Hòa",
    nameEngl: "Khánh Hòa (Vietnam)",
    modernName: "Khánh Hòa (Nha Trang / Cam Ranh)",
    historicalName: "Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang",
    historicalToponym: "Nha-Trang",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Nha Trang",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Nha Trang). Sotto l'autorità della Résidence Supérieure de France en Annam. Sede dell'Institut Pasteur (Alexandre Yersin) a Nha Trang e della Baia di Cam Ranh, considerata tra i migliori ancoraggi navali del mondo. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Nha Trang). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Sede dell'Institut Pasteur (Alexandre Yersin) a Nha Trang e della Baia di Cam Ranh, considerata tra i migliori ancoraggi navali del mondo. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Baia di Cam Ranh, straordinario porto oceanico naturale della provincia di Khánh Hòa. Post-Accordo di Hanoi del settembre 1940, la baia viene ispezionata dalla Marina Imperiale Giapponese che ne pianifica l'uso come base d'ancoraggio primaria per la futura avanzata verso la Malesia e Singapore.",
    s8: "Baia di Cam Ranh, trasformata in una delle più formidabili basi d'ancoraggio e rifornimento della Flotta Imperiale Giapponese sotto accordo con l'amministrazione coloniale di Vichy. Punto di concentrazione per le future flotte d'invasione del Pacifico meridionale.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN34"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN34"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN34"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN34"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN34"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Baie de Cam Ranh & Nha-Trang";
    },
  },
  VN36: {
    id: "VN36",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Ninh Thuận",
    nutsName: "Ninh Thuận (Phan Rang)",
    nameLatn: "Ninh Thuận",
    nameEngl: "Ninh Thuận (Vietnam)",
    modernName: "Ninh Thuận (Phan Rang)",
    historicalName: "Protectorat de l'Annam — Province de Phan-Rang",
    historicalToponym: "Phan-Rang",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Rang",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Phan Rang",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Phan Rang). Sotto l'autorità della Résidence Supérieure de France en Annam. Regione arida della civiltà Champa ricca di torri sacre e snodo della ferrovia a cremagliera per Dalat. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Phan Rang). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Regione arida della civiltà Champa ricca di torri sacre e snodo della ferrovia a cremagliera per Dalat. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Regione arida della civiltà Champa ricca di torri sacre e snodo della ferrovia a cremagliera per Dalat.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Regione arida della civiltà Champa ricca di torri sacre e snodo della ferrovia a cremagliera per Dalat.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN36"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN36"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN36"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN36"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN36"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Phan-Rang (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Phan-Rang (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Phan-Rang";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Rang (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Rang (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Rang";
    },
  },
  VN40: {
    id: "VN40",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bình Thuận",
    nutsName: "Bình Thuận (Phan Thiết)",
    nameLatn: "Bình Thuận",
    nameEngl: "Bình Thuận (Vietnam)",
    modernName: "Bình Thuận (Phan Thiết)",
    historicalName: "Protectorat de l'Annam — Province de Phan-Thiet",
    historicalToponym: "Phan-Thiet",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Thiet",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Phan Thiết",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Phan Thiết). Sotto l'autorità della Résidence Supérieure de France en Annam. Famosa per la produzione intensiva di salsa di pesce (nước mắm) e le piantagioni litoranee. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Phan Thiết). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Famosa per la produzione intensiva di salsa di pesce (nước mắm) e le piantagioni litoranee. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Famosa per la produzione intensiva di salsa di pesce (nước mắm) e le piantagioni litoranee.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Famosa per la produzione intensiva di salsa di pesce (nước mắm) e le piantagioni litoranee.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN40"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN40"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN40"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN40"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN40"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province de Phan-Thiet (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province de Phan-Thiet (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province de Phan-Thiet";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Thiet (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Thiet (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province de Phan-Thiet";
    },
  },
  VN28: {
    id: "VN28",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Kon Tum",
    nutsName: "Kon Tum (Tỉnh Kon Tum)",
    nameLatn: "Kon Tum",
    nameEngl: "Kon Tum (Vietnam)",
    modernName: "Kon Tum (Tỉnh Kon Tum)",
    historicalName: "Protectorat de l'Annam — Haut-Plateau de Kontum",
    historicalToponym: "Kontum",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Haut-Plateau de Kontum",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Kon Tum",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Kon Tum). Sotto l'autorità della Résidence Supérieure de France en Annam. Altopiani settentrionali dominati da missioni cattoliche francesi e dalle etnie montanare Bahnar e Sedang. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Kon Tum). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Altopiani settentrionali dominati da missioni cattoliche francesi e dalle etnie montanare Bahnar e Sedang. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Altopiani settentrionali dominati da missioni cattoliche francesi e dalle etnie montanare Bahnar e Sedang.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Altopiani settentrionali dominati da missioni cattoliche francesi e dalle etnie montanare Bahnar e Sedang.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN28"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN28"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN28"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN28"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN28"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Haut-Plateau de Kontum (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Haut-Plateau de Kontum (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Haut-Plateau de Kontum";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Haut-Plateau de Kontum (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Haut-Plateau de Kontum (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Haut-Plateau de Kontum";
    },
  },
  VN30: {
    id: "VN30",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Gia Lai",
    nutsName: "Gia Lai (Pleiku)",
    nameLatn: "Gia Lai",
    nameEngl: "Gia Lai (Vietnam)",
    modernName: "Gia Lai (Pleiku)",
    historicalName: "Protectorat de l'Annam — Garnison de Pleiku",
    historicalToponym: "Pleiku",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Garnison de Pleiku",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Pleiku",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Pleiku). Sotto l'autorità della Résidence Supérieure de France en Annam. Altopiano centrale strategicamente fortificato per il controllo delle vie d'accesso al Laos e piantagioni di té. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Pleiku). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Altopiano centrale strategicamente fortificato per il controllo delle vie d'accesso al Laos e piantagioni di té. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Altopiano centrale strategicamente fortificato per il controllo delle vie d'accesso al Laos e piantagioni di té.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Altopiano centrale strategicamente fortificato per il controllo delle vie d'accesso al Laos e piantagioni di té.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN30"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN30"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN30"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN30"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN30"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Garnison de Pleiku (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Garnison de Pleiku (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Garnison de Pleiku";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Garnison de Pleiku (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Garnison de Pleiku (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Garnison de Pleiku";
    },
  },
  VN33: {
    id: "VN33",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Đắk Lắk",
    nutsName: "Đắk Lắk (Ban Mê Thuột)",
    nameLatn: "Đắk Lắk",
    nameEngl: "Đắk Lắk (Vietnam)",
    modernName: "Đắk Lắk (Ban Mê Thuột)",
    historicalName: "Protectorat de l'Annam — Province du Darlac",
    historicalToponym: "Ban Mé Thuot",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Province du Darlac",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Buôn Ma Thuột",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Buôn Ma Thuột). Sotto l'autorità della Résidence Supérieure de France en Annam. Centro delle concessioni di caucciù e riserve forestali per le grandi battute di caccia all'elefante. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Buôn Ma Thuột). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Centro delle concessioni di caucciù e riserve forestali per le grandi battute di caccia all'elefante. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Centro delle concessioni di caucciù e riserve forestali per le grandi battute di caccia all'elefante.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Centro delle concessioni di caucciù e riserve forestali per le grandi battute di caccia all'elefante.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN33"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN33"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN33"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN33"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN33"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Province du Darlac (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Province du Darlac (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Province du Darlac";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Province du Darlac (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Province du Darlac (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Province du Darlac";
    },
  },
  VN35: {
    id: "VN35",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Lâm Đồng",
    nutsName: "Lâm Đồng (Đà Lạt / Lang Biang)",
    nameLatn: "Lâm Đồng",
    nameEngl: "Lâm Đồng (Vietnam)",
    modernName: "Lâm Đồng (Đà Lạt / Lang Biang)",
    historicalName: "Protectorat de l'Annam — Station Climatique de Dalat",
    historicalToponym: "Dalat",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Station Climatique de Dalat",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Đà Lạt",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Đà Lạt). Sotto l'autorità della Résidence Supérieure de France en Annam. Capitale estiva dell'Indocina voluta dal Governatore Paul Doumer, rinomata per il clima alpino e il palazzo estivo di Bảo Đại. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Đà Lạt). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Capitale estiva dell'Indocina voluta dal Governatore Paul Doumer, rinomata per il clima alpino e il palazzo estivo di Bảo Đại. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Đà Lạt (Lâm Đồng), stazione climatica d'alta quota e capitale estiva del Governatore Generale dell'Indocina e dell'Imperatore Bảo Đại. Durante le tensioni dell'Accordo di Hanoi del settembre 1940, l'Ammiraglio Decoux vi conduce colloqui riservati organizzando il governo coloniale al riparo dal clima tropicale.",
    s8: "Đà Lạt, sede del comando estivo di Jean Decoux e rifugio diplomatico nell'Annam meridionale, caratterizzata dal celebre Grand Hotel e dall'architettura coloniale liberty.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN35"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN35"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN35"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN35"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN35"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Station Climatique de Dalat (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Station Climatique de Dalat (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Station Climatique de Dalat";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Station Climatique de Dalat (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Station Climatique de Dalat (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Station Climatique de Dalat";
    },
  },
  VN72: {
    id: "VN72",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Đắk Nông",
    nutsName: "Đắk Nông (Cao nguyên M'Nông)",
    nameLatn: "Đắk Nông",
    nameEngl: "Đắk Nông (Vietnam)",
    modernName: "Đắk Nông (Cao nguyên M'Nông)",
    historicalName: "Protectorat de l'Annam — Plateau des Mnong",
    historicalToponym: "Gia Nghĩa",
    adminTitle: "Union Indochinoise — Protectorat de l'Annam — Plateau des Mnong",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Gia Nghĩa",
    subRegion: "Annam",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Protettorato dell'Annam (Trung Kỳ) nell'Union Indochinoise (Capoluogo Gia Nghĩa). Sotto l'autorità della Résidence Supérieure de France en Annam. Altopiani boscosi dell'estremità meridionale dell'Annam abitati dal fiero popolo M'Nông. Caratterizzato dalla costa frastagliata sul Mar Cinese, risaie litoranee e i vasti altipiani montagnosi del Plateau Central.",
    s2_4: "Protettorato dell'Annam (Capoluogo Gia Nghĩa). L'avanzata nipponica in Cina e la conquista di Hainan (febbraio 1939) proiettano la minaccia navale giapponese a ridosso delle coste dell'Annam. Altopiani boscosi dell'estremità meridionale dell'Annam abitati dal fiero popolo M'Nông. Vengono rafforzate le difese costiere e completata la ferrovia Transindocinese Hanoi-Saigon.",
    s5_6: "Protettorato dell'Annam (settembre 1939 - giugno 1940). Mobilitazione dei reggimenti di Tirailleurs Annamites allo scoppio della guerra in Europa. Dopo l'armistizio del giugno 1940, la corte imperiale di Huế e l'amministrazione coloniale riconoscono il governo di Vichy e il Governatore Decoux.",
    s7: "Protettorato dell'Annam (Amministrazione di Vichy e stazionamento strategico giapponese post-Accordo di Hanoi del settembre 1940). Monitoraggio delle comunicazioni radio e pattugliamento delle rotte costiere e dell'altopiano. Altopiani boscosi dell'estremità meridionale dell'Annam abitati dal fiero popolo M'Nông.",
    s8: "Protettorato dell'Annam (Union Indochinoise / Amministrazione Vichy dell'Ammiraglio Decoux sotto il controllo militare giapponese). Stabilità interna presidiata dalla guardia indigena e dai reparti dell'Esercito Giapponese. Altopiani boscosi dell'estremità meridionale dell'Annam abitati dal fiero popolo M'Nông.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN72"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN72"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN72"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN72"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN72"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Protectorat de l'Annam — Plateau des Mnong (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Protectorat de l'Annam — Plateau des Mnong (Gouvernement de Vichy)";
      return "Protectorat de l'Annam — Plateau des Mnong";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Protectorat de l'Annam — Plateau des Mnong (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Protectorat de l'Annam — Plateau des Mnong (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Protectorat de l'Annam — Plateau des Mnong";
    },
  },
  VNSG: {
    id: "VNSG",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hồ Chí Minh city",
    nutsName: "Thành phố Hồ Chí Minh (Sài Gòn - Chợ Lớn)",
    nameLatn: "Hồ Chí Minh city",
    nameEngl: "Hồ Chí Minh city (Vietnam)",
    modernName: "Thành phố Hồ Chí Minh (Sài Gòn - Chợ Lớn)",
    historicalName: "Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient')",
    historicalToponym: "Saïgon",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient')",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Hồ Chí Minh",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Hồ Chí Minh). Saigon-Cholon è la metropoli economica e finanziaria dell'Indocina, la 'Perla dell'Estremo Oriente', sede della Banque de l'Indochine e del grande porto fluviale oceanico. Capitale della Colonia della Cocincina, 'Perla dell'Estremo Oriente', sede del Governatore, della Banque de l'Indochine e del porto fluviale oceanico. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Hồ Chí Minh). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Capitale della Colonia della Cocincina, 'Perla dell'Estremo Oriente', sede del Governatore, della Banque de l'Indochine e del porto fluviale oceanico. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Saïgon-Cholon, capitale coloniale della Cocincina. Post-Accordo di Hanoi del settembre 1940, la regione è scossa dall'Insurrezione comunista del Nam Kỳ (novembre 1940), duramente repressa dalle truppe di Decoux. Nel contempo missioni militari giapponesi aprono uffici di collegamento permanente a Saigon.",
    s8: "Saïgon-Cholon, centro nevralgico della Cocincina sotto amministrazione di Vichy e quartier generale avanzato delle forze aeronavali giapponesi del Sud. Cantieri navali, magazzini di riso di Cholon e l'aeroporto di Tan Son Nhut sono integrati nei piani d'invasione della Malesia e dell'Indonesia.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VNSG"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VNSG"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VNSG"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VNSG"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VNSG"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient') (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient') (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient')";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient') (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient') (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Saïgon-Cholon ('Perle de l'Orient')";
    },
  },
  VNCT: {
    id: "VNCT",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Can Tho",
    nutsName: "Cần Thơ (Thành phố Cần Thơ)",
    nameLatn: "Can Tho",
    nameEngl: "Can Tho (Vietnam)",
    modernName: "Cần Thơ (Thành phố Cần Thơ)",
    historicalName: "Colonie de la Cochinchine — Métropole du Bassac (Can-Tho)",
    historicalToponym: "Can-Tho",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Métropole du Bassac (Can-Tho)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Cần Thơ",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Cần Thơ). Amministrata dal Governatore della Cocincina con sede a Saigon. Capitale economica del Delta occidentale del Mekong sul fiume Bassac e grande mercato di riso. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Cần Thơ). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Capitale economica del Delta occidentale del Mekong sul fiume Bassac e grande mercato di riso. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Capitale economica del Delta occidentale del Mekong sul fiume Bassac e grande mercato di riso.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Capitale economica del Delta occidentale del Mekong sul fiume Bassac e grande mercato di riso.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VNCT"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VNCT"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VNCT"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VNCT"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VNCT"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Métropole du Bassac (Can-Tho) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Métropole du Bassac (Can-Tho) (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Métropole du Bassac (Can-Tho)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Métropole du Bassac (Can-Tho) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Métropole du Bassac (Can-Tho) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Métropole du Bassac (Can-Tho)";
    },
  },
  VN37: {
    id: "VN37",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Tây Ninh",
    nutsName: "Tây Ninh (Tỉnh Tây Ninh)",
    nameLatn: "Tây Ninh",
    nameEngl: "Tây Ninh (Vietnam)",
    modernName: "Tây Ninh (Tỉnh Tây Ninh)",
    historicalName: "Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh)",
    historicalToponym: "Tay-Ninh",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Tây Ninh",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Tây Ninh). Amministrata dal Governatore della Cocincina con sede a Saigon. Sede della Santa Sede della religione Cao Đài con il celebre Tempio Divino e frontiera con la Cambogia. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Tây Ninh). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Sede della Santa Sede della religione Cao Đài con il celebre Tempio Divino e frontiera con la Cambogia. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Sede della Santa Sede della religione Cao Đài con il celebre Tempio Divino e frontiera con la Cambogia.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Sede della Santa Sede della religione Cao Đài con il celebre Tempio Divino e frontiera con la Cambogia.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN37"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN37"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN37"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN37"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN37"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh) (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Siège du Caodaïsme (Tay-Ninh)";
    },
  },
  VN39: {
    id: "VN39",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Đông Nam Bộ",
    nutsName: "Đồng Nai / Biên Hòa (Đông Nam Bộ)",
    nameLatn: "Đông Nam Bộ",
    nameEngl: "Đông Nam Bộ (Vietnam)",
    modernName: "Đồng Nai / Biên Hòa (Đông Nam Bộ)",
    historicalName: "Colonie de la Cochinchine — Province de Bien-Hoa",
    historicalToponym: "Bien-Hoa",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Bien-Hoa",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Biên Hòa",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Biên Hòa). Amministrata dal Governatore della Cocincina con sede a Saigon. Grandi piantagioni di gomma della Michelin lungo il fiume Dong Nai e cave di granito. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Biên Hòa). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Grandi piantagioni di gomma della Michelin lungo il fiume Dong Nai e cave di granito. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Grandi piantagioni di gomma della Michelin lungo il fiume Dong Nai e cave di granito.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Grandi piantagioni di gomma della Michelin lungo il fiume Dong Nai e cave di granito.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN39"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN39"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN39"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN39"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN39"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Bien-Hoa (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Bien-Hoa (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Bien-Hoa";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Bien-Hoa (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Bien-Hoa (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Bien-Hoa";
    },
  },
  VN41: {
    id: "VN41",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Long An",
    nutsName: "Long An (Tân An)",
    nameLatn: "Long An",
    nameEngl: "Long An (Vietnam)",
    modernName: "Long An (Tân An)",
    historicalName: "Colonie de la Cochinchine — Province de Tan-An",
    historicalToponym: "Tan-An",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Tan-An",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Tân An",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Tân An). Amministrata dal Governatore della Cocincina con sede a Saigon. Cerniera fluviale e canale di transito privilegiato tra Saigon e il Delta del Mekong. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Tân An). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Cerniera fluviale e canale di transito privilegiato tra Saigon e il Delta del Mekong. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Cerniera fluviale e canale di transito privilegiato tra Saigon e il Delta del Mekong.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Cerniera fluviale e canale di transito privilegiato tra Saigon e il Delta del Mekong.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN41"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN41"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN41"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN41"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN41"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Tan-An (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Tan-An (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Tan-An";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Tan-An (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Tan-An (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Tan-An";
    },
  },
  VN43: {
    id: "VN43",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bà Rịa - Vũng Tàu",
    nutsName: "Bà Rịa - Vũng Tàu (Cap Saint-Jacques)",
    nameLatn: "Bà Rịa - Vũng Tàu",
    nameEngl: "Bà Rịa - Vũng Tàu (Vietnam)",
    modernName: "Bà Rịa - Vũng Tàu (Cap Saint-Jacques)",
    historicalName: "Colonie de la Cochinchine — Cap Saint-Jacques & Baria",
    historicalToponym: "Cap Saint-Jacques",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Cap Saint-Jacques & Baria",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Vũng Tàu",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Vũng Tàu). Amministrata dal Governatore della Cocincina con sede a Saigon. Capo fortificato all'imbocco marittimo del fiume Saigon, stazione di vedetta navale e rinomata stazione balneare. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Vũng Tàu). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Capo fortificato all'imbocco marittimo del fiume Saigon, stazione di vedetta navale e rinomata stazione balneare. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Cap Saint-Jacques (Vũng Tàu), promontorio fortificato e stazione pilota all'imbocco del fiume Saigon. Le batterie costiere e le stazioni idrovolanti controllano l'accesso navale a Saigon durante la crisi dell'Accordo di Hanoi del settembre 1940.",
    s8: "Cap Saint-Jacques (Bà Rịa - Vũng Tàu), base aeronavale strategica condivisa tra l'amministrazione francese di Vichy e le squadriglie da ricognizione della Marina Giapponese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN43"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN43"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN43"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN43"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN43"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Cap Saint-Jacques & Baria (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Cap Saint-Jacques & Baria (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Cap Saint-Jacques & Baria";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Cap Saint-Jacques & Baria (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Cap Saint-Jacques & Baria (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Cap Saint-Jacques & Baria";
    },
  },
  VN44: {
    id: "VN44",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "An Giang",
    nutsName: "An Giang (Châu Đốc & Long Xuyên)",
    nameLatn: "An Giang",
    nameEngl: "An Giang (Vietnam)",
    modernName: "An Giang (Châu Đốc & Long Xuyên)",
    historicalName: "Colonie de la Cochinchine — Province de Chau-Doc",
    historicalToponym: "Chau-Doc",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Chau-Doc",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Long Xuyên",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Long Xuyên). Amministrata dal Governatore della Cocincina con sede a Saigon. Regione fluviale di confine sulla biforcazione Mekong-Bassac con forte presenza di comunità Khmer Krom e Cham. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Long Xuyên). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Regione fluviale di confine sulla biforcazione Mekong-Bassac con forte presenza di comunità Khmer Krom e Cham. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Regione fluviale di confine sulla biforcazione Mekong-Bassac con forte presenza di comunità Khmer Krom e Cham.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Regione fluviale di confine sulla biforcazione Mekong-Bassac con forte presenza di comunità Khmer Krom e Cham.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN44"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN44"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN44"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN44"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN44"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Chau-Doc (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Chau-Doc (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Chau-Doc";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Chau-Doc (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Chau-Doc (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Chau-Doc";
    },
  },
  VN45: {
    id: "VN45",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Ðong Tháp",
    nutsName: "Đồng Tháp (Sa Đéc)",
    nameLatn: "Ðong Tháp",
    nameEngl: "Ðong Tháp (Vietnam)",
    modernName: "Đồng Tháp (Sa Đéc)",
    historicalName: "Colonie de la Cochinchine — Circonscription de Sadec",
    historicalToponym: "Sadec",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Circonscription de Sadec",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Cao Lãnh",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Cao Lãnh). Amministrata dal Governatore della Cocincina con sede a Saigon. Fascia fluviale affacciata sulla vasta 'Plaine des Joncs' (Pianura dei Giunchi), ricca di frutteti e commercio risicolo. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Cao Lãnh). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Fascia fluviale affacciata sulla vasta 'Plaine des Joncs' (Pianura dei Giunchi), ricca di frutteti e commercio risicolo. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Fascia fluviale affacciata sulla vasta 'Plaine des Joncs' (Pianura dei Giunchi), ricca di frutteti e commercio risicolo.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Fascia fluviale affacciata sulla vasta 'Plaine des Joncs' (Pianura dei Giunchi), ricca di frutteti e commercio risicolo.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN45"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN45"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN45"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN45"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN45"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Circonscription de Sadec (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Circonscription de Sadec (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Circonscription de Sadec";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Circonscription de Sadec (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Circonscription de Sadec (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Circonscription de Sadec";
    },
  },
  VN46: {
    id: "VN46",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Tiền Giang",
    nutsName: "Tiền Giang (Mỹ Tho)",
    nameLatn: "Tiền Giang",
    nameEngl: "Tiền Giang (Vietnam)",
    modernName: "Tiền Giang (Mỹ Tho)",
    historicalName: "Colonie de la Cochinchine — Province de Mytho",
    historicalToponym: "Mytho",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Mytho",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Mỹ Tho",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Mỹ Tho). Amministrata dal Governatore della Cocincina con sede a Saigon. Storico avamposto fluviale francese e capolinea della prima ferrovia d'Indocina inaugurata nel 1885 (Saigon-Mytho). Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Mỹ Tho). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Storico avamposto fluviale francese e capolinea della prima ferrovia d'Indocina inaugurata nel 1885 (Saigon-Mytho). Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Storico avamposto fluviale francese e capolinea della prima ferrovia d'Indocina inaugurata nel 1885 (Saigon-Mytho).",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Storico avamposto fluviale francese e capolinea della prima ferrovia d'Indocina inaugurata nel 1885 (Saigon-Mytho).",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN46"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN46"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN46"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN46"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN46"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Mytho (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Mytho (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Mytho";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Mytho (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Mytho (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Mytho";
    },
  },
  VN47: {
    id: "VN47",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Kiên Giang",
    nutsName: "Kiên Giang (Rạch Giá & Hà Tiên)",
    nameLatn: "Kiên Giang",
    nameEngl: "Kiên Giang (Vietnam)",
    modernName: "Kiên Giang (Rạch Giá & Hà Tiên)",
    historicalName: "Colonie de la Cochinchine — Province de Hatien & Rach-Gia",
    historicalToponym: "Rach-Gia",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Hatien & Rach-Gia",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Rạch Giá",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Rạch Giá). Amministrata dal Governatore della Cocincina con sede a Saigon. Vasto litorale sul Golfo del Siam comprendente l'antico principato di Hà Tiên e l'isola di Phú Quốc. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Rạch Giá). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Vasto litorale sul Golfo del Siam comprendente l'antico principato di Hà Tiên e l'isola di Phú Quốc. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Vasto litorale sul Golfo del Siam comprendente l'antico principato di Hà Tiên e l'isola di Phú Quốc.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Vasto litorale sul Golfo del Siam comprendente l'antico principato di Hà Tiên e l'isola di Phú Quốc.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN47"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN47"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN47"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN47"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN47"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Hatien & Rach-Gia (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Hatien & Rach-Gia (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Hatien & Rach-Gia";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Hatien & Rach-Gia (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Hatien & Rach-Gia (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Hatien & Rach-Gia";
    },
  },
  VN49: {
    id: "VN49",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Vĩnh Long",
    nutsName: "Vĩnh Long (Tỉnh Vĩnh Long)",
    nameLatn: "Vĩnh Long",
    nameEngl: "Vĩnh Long (Vietnam)",
    modernName: "Vĩnh Long (Tỉnh Vĩnh Long)",
    historicalName: "Colonie de la Cochinchine — Province de Vinh-Long",
    historicalToponym: "Vinh-Long",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Vinh-Long",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Vĩnh Long",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Vĩnh Long). Amministrata dal Governatore della Cocincina con sede a Saigon. Cuore fertile incastonato tra i due bracci principali del Mekong, celebre per la navigazione fluviale. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Vĩnh Long). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Cuore fertile incastonato tra i due bracci principali del Mekong, celebre per la navigazione fluviale. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Cuore fertile incastonato tra i due bracci principali del Mekong, celebre per la navigazione fluviale.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Cuore fertile incastonato tra i due bracci principali del Mekong, celebre per la navigazione fluviale.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN49"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN49"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN49"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN49"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN49"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Vinh-Long (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Vinh-Long (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Vinh-Long";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Vinh-Long (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Vinh-Long (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Vinh-Long";
    },
  },
  VN50: {
    id: "VN50",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bến Tre",
    nutsName: "Bến Tre (Tỉnh Bến Tre)",
    nameLatn: "Bến Tre",
    nameEngl: "Bến Tre (Vietnam)",
    modernName: "Bến Tre (Tỉnh Bến Tre)",
    historicalName: "Colonie de la Cochinchine — Province de Ben-Tre",
    historicalToponym: "Ben-Tre",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Ben-Tre",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Bến Tre",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Bến Tre). Amministrata dal Governatore della Cocincina con sede a Saigon. Provincia insulare del delta solcata da fitti canali e dominata da sterminate piantagioni di palme da cocco. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Bến Tre). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Provincia insulare del delta solcata da fitti canali e dominata da sterminate piantagioni di palme da cocco. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Provincia insulare del delta solcata da fitti canali e dominata da sterminate piantagioni di palme da cocco.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Provincia insulare del delta solcata da fitti canali e dominata da sterminate piantagioni di palme da cocco.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN50"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN50"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN50"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN50"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN50"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Ben-Tre (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Ben-Tre (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Ben-Tre";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Ben-Tre (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Ben-Tre (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Ben-Tre";
    },
  },
  VN51: {
    id: "VN51",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Trà Vinh",
    nutsName: "Trà Vinh (Tỉnh Trà Vinh)",
    nameLatn: "Trà Vinh",
    nameEngl: "Trà Vinh (Vietnam)",
    modernName: "Trà Vinh (Tỉnh Trà Vinh)",
    historicalName: "Colonie de la Cochinchine — Province de Tra-Vinh",
    historicalToponym: "Tra-Vinh",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Tra-Vinh",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Trà Vinh",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Trà Vinh). Amministrata dal Governatore della Cocincina con sede a Saigon. Caratterizzata da antiche pagode khmer theravada e coltivazioni costiere di riso. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Trà Vinh). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Caratterizzata da antiche pagode khmer theravada e coltivazioni costiere di riso. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Caratterizzata da antiche pagode khmer theravada e coltivazioni costiere di riso.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Caratterizzata da antiche pagode khmer theravada e coltivazioni costiere di riso.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN51"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN51"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN51"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN51"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN51"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Tra-Vinh (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Tra-Vinh (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Tra-Vinh";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Tra-Vinh (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Tra-Vinh (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Tra-Vinh";
    },
  },
  VN52: {
    id: "VN52",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Sóc Trăng",
    nutsName: "Sóc Trăng (Tỉnh Sóc Trăng)",
    nameLatn: "Sóc Trăng",
    nameEngl: "Sóc Trăng (Vietnam)",
    modernName: "Sóc Trăng (Tỉnh Sóc Trăng)",
    historicalName: "Colonie de la Cochinchine — Province de Soc-Trang",
    historicalToponym: "Soc-Trang",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Soc-Trang",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Sóc Trăng",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Sóc Trăng). Amministrata dal Governatore della Cocincina con sede a Saigon. Grande centro commerciale risicolo con una vivace e influente comunità mercantile cinese. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Sóc Trăng). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Grande centro commerciale risicolo con una vivace e influente comunità mercantile cinese. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Grande centro commerciale risicolo con una vivace e influente comunità mercantile cinese.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Grande centro commerciale risicolo con una vivace e influente comunità mercantile cinese.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN52"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN52"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN52"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN52"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN52"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Soc-Trang (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Soc-Trang (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Soc-Trang";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Soc-Trang (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Soc-Trang (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Soc-Trang";
    },
  },
  VN55: {
    id: "VN55",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bạc Liêu",
    nutsName: "Bạc Liêu (Tỉnh Bạc Liêu)",
    nameLatn: "Bạc Liêu",
    nameEngl: "Bạc Liêu (Vietnam)",
    modernName: "Bạc Liêu (Tỉnh Bạc Liêu)",
    historicalName: "Colonie de la Cochinchine — Province de Bac-Lieu",
    historicalToponym: "Bac-Lieu",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Bac-Lieu",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Bạc Liêu",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Bạc Liêu). Amministrata dal Governatore della Cocincina con sede a Saigon. Terra dei ricchi proprietari terrieri coloniali ('Công tử Bạc Liêu') e immense saline marine. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Bạc Liêu). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Terra dei ricchi proprietari terrieri coloniali ('Công tử Bạc Liêu') e immense saline marine. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Terra dei ricchi proprietari terrieri coloniali ('Công tử Bạc Liêu') e immense saline marine.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Terra dei ricchi proprietari terrieri coloniali ('Công tử Bạc Liêu') e immense saline marine.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN55"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN55"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN55"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN55"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN55"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Bac-Lieu (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Bac-Lieu (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Bac-Lieu";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Bac-Lieu (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Bac-Lieu (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Bac-Lieu";
    },
  },
  VN57: {
    id: "VN57",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bình Dương",
    nutsName: "Bình Dương (Thủ Dầu Một)",
    nameLatn: "Bình Dương",
    nameEngl: "Bình Dương (Vietnam)",
    modernName: "Bình Dương (Thủ Dầu Một)",
    historicalName: "Colonie de la Cochinchine — Province de Thu-Dau-Mot",
    historicalToponym: "Thu-Dau-Mot",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Province de Thu-Dau-Mot",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Thủ Dầu Một",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Thủ Dầu Một). Amministrata dal Governatore della Cocincina con sede a Saigon. Rinomata per le piantagioni di hevea e la produzione di ceramiche e lacche tradizionali. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Thủ Dầu Một). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Rinomata per le piantagioni di hevea e la produzione di ceramiche e lacche tradizionali. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Rinomata per le piantagioni di hevea e la produzione di ceramiche e lacche tradizionali.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Rinomata per le piantagioni di hevea e la produzione di ceramiche e lacche tradizionali.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN57"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN57"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN57"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN57"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN57"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Province de Thu-Dau-Mot (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Province de Thu-Dau-Mot (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Province de Thu-Dau-Mot";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Province de Thu-Dau-Mot (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Province de Thu-Dau-Mot (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Province de Thu-Dau-Mot";
    },
  },
  VN58: {
    id: "VN58",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Bình Phước",
    nutsName: "Bình Phước (Hớn Quản / Lộc Ninh)",
    nameLatn: "Bình Phước",
    nameEngl: "Bình Phước (Vietnam)",
    modernName: "Bình Phước (Hớn Quản / Lộc Ninh)",
    historicalName: "Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh)",
    historicalToponym: "Loc-Ninh",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh)",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Đồng Xoài",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Đồng Xoài). Amministrata dal Governatore della Cocincina con sede a Saigon. Cuore delle leggendarie 'Terres Rouges' della Michelin, dominate dalle più vaste piantagioni industriali di caucciù del mondo. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Đồng Xoài). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Cuore delle leggendarie 'Terres Rouges' della Michelin, dominate dalle più vaste piantagioni industriali di caucciù del mondo. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Cuore delle leggendarie 'Terres Rouges' della Michelin, dominate dalle più vaste piantagioni industriali di caucciù del mondo.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Cuore delle leggendarie 'Terres Rouges' della Michelin, dominate dalle più vaste piantagioni industriali di caucciù del mondo.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN58"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN58"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN58"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN58"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN58"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh) (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh) (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh)";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh) (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh) (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Domaine des Terres Rouges (Loc-Ninh)";
    },
  },
  VN59: {
    id: "VN59",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Cà Mau",
    nutsName: "Cà Mau (Mũi Cà Mau)",
    nameLatn: "Cà Mau",
    nameEngl: "Cà Mau (Vietnam)",
    modernName: "Cà Mau (Mũi Cà Mau)",
    historicalName: "Colonie de la Cochinchine — Pointe de Camau",
    historicalToponym: "Camau",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Pointe de Camau",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Cà Mau",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Cà Mau). Amministrata dal Governatore della Cocincina con sede a Saigon. Estremo lembo meridionale della penisola indocinese dominato da fittissime foreste di mangrovie e paludi costiere. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Cà Mau). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Estremo lembo meridionale della penisola indocinese dominato da fittissime foreste di mangrovie e paludi costiere. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Estremo lembo meridionale della penisola indocinese dominato da fittissime foreste di mangrovie e paludi costiere.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Estremo lembo meridionale della penisola indocinese dominato da fittissime foreste di mangrovie e paludi costiere.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN59"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN59"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN59"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN59"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN59"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Pointe de Camau (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Pointe de Camau (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Pointe de Camau";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Pointe de Camau (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Pointe de Camau (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Pointe de Camau";
    },
  },
  VN73: {
    id: "VN73",
    cntrCode: "VN",
    cntrName: "Vietnam",
    name: "Hau Giang",
    nutsName: "Hậu Giang (Vị Thanh)",
    nameLatn: "Hau Giang",
    nameEngl: "Hau Giang (Vietnam)",
    modernName: "Hậu Giang (Vị Thanh)",
    historicalName: "Colonie de la Cochinchine — Bassin du Bas-Bassac",
    historicalToponym: "Vi-Thanh",
    adminTitle: "Union Indochinoise — Colonie de la Cochinchine — Bassin du Bas-Bassac",
    sovereign: "F_IND",
    overlord: "FRA",
    capital: "Vị Thanh",
    subRegion: "Cochinchine",
    regionKind: "INDOCHINA_PROVINCE",
    faction: "Alleati",
    s0_1: "Colonia della Cocincina (Nam Kỳ), unico territorio di dominazione diretta francese nell'Union Indochinoise (Capoluogo Vị Thanh). Amministrata dal Governatore della Cocincina con sede a Saigon. Pianura alluvionale del basso corso del fiume Bassac con estesi canali di bonifica agricola. Dominata dalle immense risaie d'esportazione del Delta del Mekong e dalle piantagioni di caucciù delle Terres Rouges.",
    s2_4: "Colonia della Cocincina (Capoluogo Vị Thanh). Straordinaria espansione delle esportazioni di riso e lattice grezzo. Pianura alluvionale del basso corso del fiume Bassac con estesi canali di bonifica agricola. Con la caduta di Canton e Hainan in mano giapponese (1938-1939), il porto di Saigon intensifica le misure di difesa costiera e i dragaggi fluviali.",
    s5_6: "Colonia della Cocincina (settembre 1939 - giugno 1940). Al conflitto europeo la Cocincina contribuisce con ingenti carichi di derrate agricole, gomma e truppe. Dopo la disfatta del giugno 1940, la colonia riconosce il Governo di Vichy del Maresciallo Pétain sotto il comando dell'Ammiraglio Decoux.",
    s7: "Colonia della Cocincina (Amministrazione di Vichy e stazionamento giapponese post-Accordo di Hanoi del settembre 1940). Nell'autunno 1940 il delta è scosso dall'Insurrezione del Nam Kỳ guidata dal Partito Comunista Indocinese, repressa con rigore dalle forze coloniali, mentre la flotta francese affronta la Marina Thailandese nella Guerra Franco-Thailandese. Pianura alluvionale del basso corso del fiume Bassac con estesi canali di bonifica agricola.",
    s8: "Colonia della Cocincina (Union Indochinoise / Governo di Vichy sotto tutela strategica dell'Impero Giapponese). Massima concentrazione della produzione risicola del Delta del Mekong a rifornimento delle forze dell'Asse. Pianura alluvionale del basso corso del fiume Bassac con estesi canali di bonifica agricola.",
    getNote: (s: number) => {
      if (s >= 8) return FRENCH_INDOCHINA_PROVINCES_META["VN73"].s8;
      if (s >= 7) return FRENCH_INDOCHINA_PROVINCES_META["VN73"].s7;
      if (s >= 5) return FRENCH_INDOCHINA_PROVINCES_META["VN73"].s5_6;
      if (s >= 2) return FRENCH_INDOCHINA_PROVINCES_META["VN73"].s2_4;
      return FRENCH_INDOCHINA_PROVINCES_META["VN73"].s0_1;
    },
    getFaction: (s: number): FactionType => (s >= 7 ? 'Fantoccio' : 'Alleati'),
    getSovereign: (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND'),
    getHistoricalName: (s: number) => {
      if (s >= 7) return "Colonie de la Cochinchine — Bassin du Bas-Bassac (Stazionamento Militare Giapponese / Vichy)";
      if (s >= 6) return "Colonie de la Cochinchine — Bassin du Bas-Bassac (Gouvernement de Vichy)";
      return "Colonie de la Cochinchine — Bassin du Bas-Bassac";
    },
    getAdminTitle: (s: number) => {
      if (s >= 7) return "Union Indochinoise — Colonie de la Cochinchine — Bassin du Bas-Bassac (Amministrazione Vichy / Stazionamento Giapponese)";
      if (s >= 6) return "Union Indochinoise — Colonie de la Cochinchine — Bassin du Bas-Bassac (Gouvernement Général de l'Indochine — Vichy)";
      return "Union Indochinoise — Colonie de la Cochinchine — Bassin du Bas-Bassac";
    },
  },
};

/**
 * Risolutore territoriale completo per le province dell'Indocina Francese
 */
// Override Step 9 (DIC 1941): Indocina interamente occupata dalle truppe giapponesi (fine luglio 1941) e province cedute alla Thailandia alleata dell'Asse (Trattato di Tokyo del 9 maggio 1941)
const INDOCHINA_THAI_ANNEXED_IDS = new Set(['KH1', 'KH2', 'KH9', 'KH13', 'KH17', 'KH22', 'KH24', 'LAXA', 'LACH']);
for (const [k, meta] of Object.entries(FRENCH_INDOCHINA_PROVINCES_META)) {
  const origSov = meta.getSovereign ? meta.getSovereign.bind(meta) : (s: number) => (s >= 7 ? 'VIC_IND' : 'F_IND');
  const origFac = meta.getFaction ? meta.getFaction.bind(meta) : (s: number) => (s >= 7 ? 'Fantoccio' : 'Alleati');
  const origHist = meta.getHistoricalName ? meta.getHistoricalName.bind(meta) : (_s: number) => meta.historicalName;
  const origAdmin = meta.getAdminTitle ? meta.getAdminTitle.bind(meta) : (_s: number) => meta.adminTitle;
  const origNote = meta.getNote.bind(meta);
  const isThai = INDOCHINA_THAI_ANNEXED_IDS.has(k) || INDOCHINA_THAI_ANNEXED_IDS.has(meta.id);

  meta.getSovereign = (s: number) => {
    if (s >= 9) return isThai ? 'SIA' : 'JAP';
    return origSov(s);
  };
  meta.getFaction = (s: number) => {
    if (s >= 9) return 'Asse';
    return origFac(s);
  };
  meta.getHistoricalName = (s: number) => {
    if (s >= 18 && !isThai) {
      return origHist(8);
    }
    if (s >= 17) {
      if (isThai) {
        if (k === 'KH2' || k === 'KH1' || k === 'KH24' || k === 'KH9') {
          return `Changwat Phra Tabong (${meta.historicalToponym} — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'KH17' || k === 'KH22') {
          return `Changwat Phibunsongkhram (${meta.historicalToponym} — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'KH13') {
          return `Khao Phra Viharn (${meta.historicalToponym} — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'LAXA') {
          return `Changwat Lan Chang (Sayaboury — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'LACH') {
          return `Changwat Nakhon Champassak (Champassak / Bassac — Territorio Annesso dal Regno di Thailandia)`;
        }
        return `${origHist(8)} (Regno di Thailandia — Territorio Annesso)`;
      }
      if (meta.cntrCode === 'VN') {
        return 'Đế quốc Việt Nam / Impero del Vietnam (Bảo Đại — Indipendenza sotto Tutela Giapponese, Meigo Sakusen)';
      }
      if (meta.cntrCode === 'KH') {
        return 'Royaume du Cambodge / Regno di Cambogia (Norodom Sihanouk — Indipendenza sotto Tutela Giapponese, Meigo Sakusen)';
      }
      if (meta.cntrCode === 'LA') {
        return 'Regno di Luang Prabang / Laos (Sisavang Vong — Indipendenza sotto Tutela Giapponese, Aprile 1945)';
      }
      return `${meta.historicalName} (Indocina — Colpo di Mano del 9 Marzo 1945 / Meigo Sakusen)`;
    }
    if (s >= 9) {
      if (isThai) {
        if (k === 'KH2' || k === 'KH1' || k === 'KH24' || k === 'KH9') {
          return `Changwat Phra Tabong (${meta.historicalToponym} — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'KH17' || k === 'KH22') {
          return `Changwat Phibunsongkhram (${meta.historicalToponym} — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'KH13') {
          return `Khao Phra Viharn (${meta.historicalToponym} — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'LAXA') {
          return `Changwat Lan Chang (Sayaboury — Territorio Annesso dal Regno di Thailandia)`;
        }
        if (k === 'LACH') {
          return `Changwat Nakhon Champassak (Champassak / Bassac — Territorio Annesso dal Regno di Thailandia)`;
        }
        return `${origHist(8)} (Regno di Thailandia — Alleanza con il Giappone, 21 Dicembre 1941)`;
      }
      return `${ meta.historicalName } (Occupazione Militare Giapponese — Operazione Fu-Go, Luglio 1941)`;
    }
    return origHist(s);
  };
  meta.getAdminTitle = (s: number) => {
    if (s >= 17) {
      if (isThai) return 'Regno di Thailandia — Territori Annessi (Trattato di Tokyo 1941 & Movimento Clandestino Seri Thai)';
      if (meta.cntrCode === 'VN') {
        return 'Impero del Vietnam — Governo Imperiale di Trần Trọng Kim (Huế / Hanoi) & 38ª Armata Giapponese (Ten. Gen. Yuitsu Tsuchihashi)';
      }
      if (meta.cntrCode === 'KH') {
        return 'Regno di Cambogia (Re Norodom Sihanouk) & Comando di Presidio della 38ª Armata Giapponese (Phnom Penh)';
      }
      if (meta.cntrCode === 'LA') {
        return "Regno di Luang Prabang (Re Sisavang Vong) & Forze d'Occupazione Giapponesi nel Laos";
      }
      return 'Dai Nippon Teikoku — 38ª Armata Giapponese (Ten. Gen. Yuitsu Tsuchihashi)';
    }
    if (s >= 9) {
      if (isThai) return `Regno di Thailandia — Territori Annessi (Trattato di Tokyo del 9 Maggio 1941 & Alleanza Militare Nippo-Thailandese, 21 Dicembre 1941)`;
      return `Impero Giapponese — Gruppo d'Armate di Spedizione Meridionale (Gen. Hisaichi Terauchi, Saigon) / Amministrazione Coloniale Subordinata Vichy (Amm. Jean Decoux)`;
    }
    return origAdmin(s);
  };
  meta.getNote = (s: number) => {
    if (s >= 17) {
      if (isThai) {
        return 'Territorio annesso dalla Thailandia a seguito del Trattato di Tokyo del 9 maggio 1941. Nell\'aprile 1945, mentre le armate alleate avanzano in Birmania e la Marina USA domina il Mar Cinese Meridionale, il governo di Khuang Aphaiwong e il movimento clandestino Seri Thai guidato dal Reggente Pridi Banomyong collaborano in segreto con l\'OSS statunitense e il Force 136 britannico in vista della liberazione.';
      }
      if (meta.cntrCode === 'VN') {
        return 'Il 9 marzo 1945 le truppe giapponesi della 38ª Armata (Ten. Gen. Yuitsu Tsuchihashi) attuano il colpo di mano dell\'Operazione Meigo Sakusen (明号作戦), neutralizzando e internando l\'amministrazione coloniale francese di Vichy (Gov. Gen. Jean Decoux). L\'11 marzo l\'Imperatore Bảo Đại revoca il trattato di protettorato proclamando l\'indipendenza dell\'Impero del Vietnam (Đế quốc Việt Nam) sotto tutela imperiale giapponese, con governo civile presieduto da Trần Trọng Kim insediato il 17 aprile 1945, mentre i partigiani del Viet Minh di Ho Chi Minh estendono le loro basi liberate nel nord (Việt Bắc).';
      }
      if (meta.cntrCode === 'KH') {
        return 'A seguito dell\'Operazione Meigo Sakusen del 9 marzo 1945 e dello smantellamento del controllo coloniale francese, il 12 marzo 1945 il Re Norodom Sihanouk proclama l\'indipendenza del Regno di Cambogia (Kampuchea) sotto la supervisione militare dell\'Impero Giapponese, che mantiene presidi a Phnom Penh e lungo le coste del Golfo del Siam.';
      }
      if (meta.cntrCode === 'LA') {
        return 'A seguito dell\'Operazione Meigo Sakusen (9 marzo 1945), le truppe giapponesi raggiungono Vientiane e Luang Prabang. Sotto pressione nipponica, l\'8 aprile 1945 il Re Sisavang Vong dichiara sciolto il protettorato francese e proclama l\'indipendenza del Regno di Luang Prabang / Laos sotto tutela militare dell\'Impero Giapponese.';
      }
      return 'Territorio dell\'Indocina posto sotto diretto controllo militare della 38ª Armata dell\'Impero Giapponese a seguito del Colpo di Mano del 9 marzo 1945 (Meigo Sakusen), con l\'internamento delle autorità coloniali francesi di Vichy.';
    }
    if (s >= 9) {
      if (isThai) {
        return `${origNote(8)} A seguito della vittoria diplomatica mediata da Tokyo nel Trattato di pace del 9 maggio 1941, la regione è stata formalmente annessa al Regno di Thailandia del Maresciallo Plaek Phibunsongkhram. Dopo l'armistizio dell'8 dicembre e il trattato formale di alleanza militare con l'Impero Giapponese stipulato il 21 dicembre 1941 a Bangkok, il territorio annesso funge da retrovia strategica e logistica per l'offensiva dell'Asse nel Sud-Est Asiatico.`;
      }
      return `${meta.historicalToponym} · Sotto occupazione militare integrale dell'Impero Giapponese completata a fine luglio 1941 (Operazione Fu-Go, 28 luglio 1941, dopo gli accordi Darlan-Kato). Nel dicembre 1941 i porti e gli aeroporti indocinesi (Saigon, Cam Ranh, Bien Hoa, Thu Dau Mot, Haiphong) costituiscono la base di lancio dell'Esercito Meridionale del Gen. Hisaichi Terauchi e della 22ª Flottiglia Aerea della Marina Imperiale per l'invasione della Malesia britannica e l'affondamento della Force Z (HMS Prince of Wales e Repulse, 10 dicembre 1941).`;
    }
    return origNote(s);
  };
}

function getIndochinaLocalName(meta?: FrenchIndochinaProvinceInfo, fallback = ''): string {

  const raw = meta?.historicalName || fallback;

  return raw.replace(

    /^(?:Protectorat du Cambodge|Protectorat du Laos|Protectorat du Tonkin|Protectorat de l'Annam|Colonie de la Cochinchine)\s*—\s*/i,

    ''

  );

}



export function resolveFrenchIndochinaProvince(ft: any, s: number): ResolvedTerritory {
  if (s >= 9 && s < 19) {
    const p = ft.properties || {};
    const rawId = String(ft.id || p.id || '').trim();
    const cleanId = rawId.replace(/[^A-Za-z0-9]/g, '');
    const targetId = INDOCHINA_THAI_ANNEXED_IDS.has(rawId) ? rawId : (INDOCHINA_THAI_ANNEXED_IDS.has(cleanId) ? cleanId : null);
    if (targetId) {
      const m = FRENCH_INDOCHINA_PROVINCES_META[targetId];
      if (m) {
        if (s >= 18) {
          const champExtra = targetId === 'LACH'
            ? " (mentre sulla riva sinistra del Mekong il capoluogo Pakse ospita il presidio franco-britannico Force 136 con il Principe Boun Oum a sud del 16° parallelo)"
            : '';
          return makeResult(
            'SIA',
            m.getHistoricalName!(s),
            `Territorio annesso dalla Thailandia col Trattato di Tokyo del maggio 1941. Al 30 settembre 1945, sebbene il nuovo governo di Bangkok (guidato dal reggente Pridi Banomyong e dal primo ministro Seni Pramoj del movimento clandestino Seri Thai) abbia denunciato l'alleanza bellica con Tokyo dichiarandola nulla e priva di valore, l'amministrazione civile thailandese sui settori annessi${champExtra} rimane provvisoriamente in vigore fino al Trattato di Washington del 17 novembre 1946.`,
            'Neutrale',
            'Regno di Thailandia — Territori Indocinesi Annessi (Amministrazione Civile Thailandese in attesa del Trattato di Washington 1946)'
          );
        }
        return makeResult('SIA', m.getHistoricalName!(s), m.getNote(s), 'Asse', m.getAdminTitle!(s));
      }
    }
  }
  const p = ft.properties || {};
  const rawId = String(ft.id || p.id || '').trim();
  const rawName = String(p.NAME || p.name || p.NAME_LATN || p.NUTS_NAME || '').trim();
  const cleanId = rawId.replace(/[^A-Za-z0-9]/g, '');

  // 1. Ricerca diretta per ID
  let meta = FRENCH_INDOCHINA_PROVINCES_META[rawId];

  // 2. Ricerca per fallback se non trovato
  if (!meta) {
    const cleanId = rawId.replace(/[^A-Za-z0-9]/g, '');
    meta = FRENCH_INDOCHINA_PROVINCES_META[cleanId];
  }
  if (!meta && (rawId === 'VN25_N' || rawId === 'VN25_S' || cleanId === 'VN25N' || cleanId === 'VN25S')) {
    meta = FRENCH_INDOCHINA_PROVINCES_META['VN25'];
  }

  // 3. Ricerca fuzzy per nome
  if (!meta) {
    const nrmRaw = rawName.toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const key of Object.keys(FRENCH_INDOCHINA_PROVINCES_META)) {
      const item = FRENCH_INDOCHINA_PROVINCES_META[key];
      const nrmItem = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const nrmTop = item.historicalToponym.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (nrmRaw === nrmItem || nrmRaw === nrmTop || (nrmItem.length >= 5 && nrmRaw.includes(nrmItem))) {
        meta = item;
        break;
      }
    }
  }

  // 1947-1948 Categorization Sets
  const FRENCH_TONKIN_DELTA = new Set(['VNHN', 'VNHP', 'VN13', 'VN18', 'VN20', 'VN56', 'VN61', 'VN63', 'VN66', 'VN67', 'VN70']);
  // Nota storica (1947-1948): Quảng Nam rurale (VN27 — esclusa l'enclave di Đà Nẵng VNDN), Quảng Ngãi (VN29), Bình Định (VN31) e Phú Yên (VN32) costituiscono la Zona Libera dell'Interzona V (Vùng Tự Do Nam-Ngãi-Bình-Phú) saldamente in mano alla RDV/Việt Minh.
  const FRENCH_ANNAM_COAST_PMSI = new Set(['VN25', 'VN25_N', 'VN25N', 'VN25_S', 'VN25S', 'VN26', 'VNDN', 'VN28', 'VN30', 'VN33', 'VN34', 'VN35', 'VN36', 'VN40', 'VN72']);
  // Roccaforti permanenti del Việt Minh in Cocincina (Nam Bộ): Đồng Tháp Mười / Plain of Reeds (VN45 — Zona 8 & UBHC Nam Bộ) e Rừng U Minh / Cà Mau (VN59 — Zona 9).
  const NAM_BO_VIET_MINH_BASTIONS = new Set(['VN45', 'VN59']);
  const FRENCH_COCHINCHINE = new Set(['VN37', 'VN39', 'VN41', 'VN43', 'VN44', 'VN46', 'VN47', 'VN49', 'VN50', 'VN51', 'VN52', 'VN55', 'VN57', 'VN58', 'VN73', 'VNSG', 'VNCT']);

  // STEP 19+ (Settembre 1947 - Giugno 1948): Guerra d'Indocina, Cocincina/Governo Centrale Provvisorio, Delta Tonchinese e Zone Liberate RDV
  if (s >= 19) {
    const isVietnam = meta?.cntrCode === 'VN' || rawId.startsWith('VN') || cleanId.startsWith('VN');
    const isCambodia = meta?.cntrCode === 'KH' || rawId.startsWith('KH') || cleanId.startsWith('KH');
    const isLaos = meta?.cntrCode === 'LA' || rawId.startsWith('LA') || cleanId.startsWith('LA');

    if (isCambodia) {
      if (s >= 66) {
        const upCam = cleanId.toUpperCase();
        const upRawCam = rawId.toUpperCase();
        const locName = getIndochinaLocalName(meta, 'Cambodge');
        const isPailinKhmerRouge = upCam === 'KH24' || upRawCam === 'KH24';
        const isPhnomPenh = upCam === 'KH12' || upRawCam === 'KH12';
        if (isPailinKhmerRouge) {
          return makeResult(
            'CAM_DK',
            'Pailin (KH24) — Riconquistata dai Khmer Rossi (22 Ott 1989 · Post-Ritiro Vietnamita · CAM_DK)',
            "22 Ottobre – 31 Dicembre 1989 (Pailin — Offensiva dei Khmer Rossi): meno di un mese dopo il ritiro totale dell'esercito vietnamita dalla Cambogia (26 settembre 1989), le forze dei Khmer Rossi (NADK / Kampuchea Democratica, bandiera a 3 torri CAM_DK) riconquistano la città mineraria strategica di Pailin al confine thailandese, stabilendovi la propria principale roccaforte finanziaria (rubini e legname).",
            'Neutrale',
            'Kampuchea Democratica / CGDK (Khmer Rossi · Riconquista di Pailin 22 Ott 1989 · CAM_DK)'
          );
        }
        return makeResult(
          'CAM',
          isPhnomPenh
            ? 'Phnom Penh — Stato di Cambogia (CAM_1989 30 Apr · Ritiro Totale Vietnam 26 Set 1989)'
            : `${locName} — Stato di Cambogia (Riforma 30 Apr 1989 · Nessuna Truppa VIE · CAM_1989)`,
          "30 Aprile / 26 Settembre – 31 Dicembre 1989 (" + (meta ? meta.name : upCam) + " — Stato di Cambogia): il 30 aprile 1989 la RPK viene riformata costituzionalmente nello Stato di Cambogia (PM Hun Sen, nuova bandiera bicolore rosso-blu CAM_1989). Il 26 settembre il Vietnam completa il ritiro totale delle proprie truppe (nessuna co-bandiera VIE_1955 attiva). A ottobre i Khmer Rossi riconquistano Pailin (KH24).",
          'Comintern',
          `Stato di Cambogia (Heng Samrin · PM Hun Sen · CAM_1989 · Post-Ritiro VIE 26 Set 1989)`
        );
      }
      if (s >= 65) {
        const upCam = cleanId.toUpperCase();
        const upRawCam = rawId.toUpperCase();
        const locName = getIndochinaLocalName(meta, 'Cambodge');
        const isClearedBorder = upCam === 'KH24' || upRawCam === 'KH24' || upCam === 'KH22' || upRawCam === 'KH22';
        const isPhnomPenh = upCam === 'KH12' || upRawCam === 'KH12';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? 'Phnom Penh — Repubblica Popolare di Kampuchea (Ritiro Parziale Vietnamita 50.000 · Incontri di Bogor Lug 1988 · CAM_1979)'
            : isClearedBorder
            ? `${locName} — Confine Thai-Cambogiano (Ritiro Comando Vietnamita · Pressione Guerriglia CGDK · RPK 1988)`
            : `${locName} — Repubblica Popolare di Kampuchea (Riduzione Truppe Vietnamite · PM Hun Sen · CAM_1979)`,
          isClearedBorder
            ? `Maggio–Dicembre 1988 (${meta ? meta.name : upCam} — RPK / Confine Thailandese): tra maggio e giugno 1988 il Vietnam ritira il comando militare congiunto e avvia l'evacuazione parziale di circa 50.000 soldati dalla Cambogia (colloqui informali JIM I a Bogor nel luglio 1988 tra Hun Sen, Sihanouk, KPNLF e Khmer Rossi); al 31 dicembre 1988 restano tuttavia ancora circa 50.000 truppe vietnamite (il ritiro completo avverrà solo nel settembre 1989).`
            : `31 Dicembre 1988 (${meta ? meta.name : upCam} — Repubblica Popolare di Kampuchea): a seguito dei colloqui tra Hun Sen e Norodom Sihanouk (Fère-en-Tardenois, Bogor JIM I lug 1988) e del ritiro parziale vietnamita di 50.000 militari da maggio 1988, la RPK (Heng Samrin · PM Hun Sen · CAM_1979) mantiene il controllo amministrativo con presenza residua dell'Esercito Popolare del Vietnam fino al 1989.`,
          'Comintern',
          `Repubblica Popolare di Kampuchea (Heng Samrin · PM Hun Sen · Ritiro Parziale VIE 1988 · CAM_1979)`
        );
      }
      if (s >= 62) {
        const upCam = cleanId.toUpperCase();
        const upRawCam = rawId.toUpperCase();
        const locName = getIndochinaLocalName(meta, 'Cambodge');
        const isClearedBorder = upCam === 'KH24' || upRawCam === 'KH24' || upCam === 'KH22' || upRawCam === 'KH22';
        const isPhnomPenh = upCam === 'KH12' || upRawCam === 'KH12';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? 'Phnom Penh — Repubblica Popolare di Kampuchea (PM Hun Sen · Vittoria Stagione Secca 1985 · CAM_1979)'
            : isClearedBorder
            ? `${locName} — Sgombero Basi KPNLF/Khmer Rossi alla Frontiera Thai (Offensiva Secca 1984–85 · RPK)`
            : `${locName} — Repubblica Popolare di Kampuchea (Piano K5 · Occupazione Vietnamita · CAM_1979)`,
          isClearedBorder
            ? `Gennaio–Marzo / 31 Dicembre 1985 (${meta ? meta.name : upCam} — Offensiva della Stagione Secca 1984–1985): tra gennaio e marzo 1985 l'offensiva congiunta del Vietnam e della Repubblica Popolare di Kampuchea (RPK) espugna tutte le principali basi di confine di KPNLF e Khmer Rossi (Ampil gen, Phnom Malai/Pailin feb, Tatum mar), sospendendoli oltre la frontiera thailandese (Piano K5); il CGDK conserva tuttavia il seggio ONU in esilio.`
            : `Gennaio – 31 Dicembre 1985 (${meta ? meta.name : upCam} — Repubblica Popolare di Kampuchea): a gennaio 1985 Hun Sen assume la carica di Primo Ministro della RPK accanto al Pres. Heng Samrin (bandiera CAM_1979 a 5 torri), consolidando il controllo territoriale interno con sostegno militare vietnamita dopo lo sgombero delle basi di confine CGDK.`,
          'Comintern',
          `Repubblica Popolare di Kampuchea (Heng Samrin · PM Hun Sen Gen 1985 · Presidio Vietnamita · CAM_1979)`
        );
      }
      if (s >= 59) {
        const upCam = cleanId.toUpperCase();
        const upRawCam = rawId.toUpperCase();
        const KR_REMAIN_79 = new Set(['KH24', 'KH22']);
        const isCgdkPocket = KR_REMAIN_79.has(upCam) || KR_REMAIN_79.has(upRawCam);
        const locName = getIndochinaLocalName(meta, 'Cambodge');
        if (isCgdkPocket) {
          return makeResult(
            'CAM_DK',
            `${locName} — Coalizione CGDK / Kampuchea Democratica (22 Giu 1982 · Seggio ONU · CAM_1975 3 Torri)`,
            `22 Giugno – 31 Dicembre 1982 (${meta ? meta.name : upCam} — Governo di Coalizione della Kampuchea Democratica CGDK): il 22 giugno 1982 a Kuala Lumpur i Khmer Rossi (Khieu Samphan), il FUNCINPEC di Norodom Sihanouk (Presidente CGDK) e il KPNLF di Son Sann fondano la coalizione in esilio CGDK contro l’occupazione vietnamita. Pur conservando le sole sacche di confine (${upCam === 'KH24' ? 'Pailin' : 'Oddar Meanchey'}), il CGDK detiene il seggio ONU con la bandiera CAM_1975 a tre torri.`,
            'Neutrale',
            `Coalition Government of Democratic Kampuchea (CGDK · Sihanouk / Son Sann / Khmer Rossi · Dal 22 Giu 1982 · CAM_1975)`
          );
        }
        const isPhnomPenh = upCam === 'KH12' || upRawCam === 'KH12';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? 'Phnom Penh — Repubblica Popolare di Kampuchea (RPK Heng Samrin · Bandiera 5 Torri CAM_1979 · 1982)'
            : `${locName} — Repubblica Popolare di Kampuchea (RPK & Presidio Vietnamita · CAM_1979 5 Torri)`,
          `Gennaio – 31 Dicembre 1982 (${meta ? meta.name : upCam} — Repubblica Popolare di Kampuchea): a Phnom Penh e nella quasi totalità del Paese il governo RPK di Heng Samrin sostenuto dalle truppe del Vietnam mantiene la bandiera rossa con Angkor Wat a cinque torri (CAM_1979), fronteggiando alle frontiere thailandesi la neonata coalizione CGDK (22 giu 1982, 3 torri all'ONU).`,
          'Comintern',
          `Repubblica Popolare di Kampuchea (Heng Samrin · Presidio Vietnamita · CAM_1979 a 5 Torri · Dic 1982)`
        );
      }
      if (s >= 56) {
        const upCam = cleanId.toUpperCase();
        const upRawCam = rawId.toUpperCase();
        // Al 31 Dicembre 1979: Phnom Penh è caduta il 7 gennaio 1979 -> Repubblica Popolare di Kampuchea (CAM, Heng Samrin, CAM_1979 + VIE_1955).
        // Sacche residue dei Khmer Rossi (Kampuchea Democratica · CAM_DK, CAM_1975, seggio ONU conservato) arroccate lungo il confine thailandese (Pailin KH24 & Oddar Meanchey KH22).
        const KR_REMAIN_79 = new Set(['KH24', 'KH22']);
        const isKhmerRougePocket = KR_REMAIN_79.has(upCam) || KR_REMAIN_79.has(upRawCam);
        const locName = getIndochinaLocalName(meta, 'Cambodge');
        if (isKhmerRougePocket) {
          return makeResult(
            'CAM_DK',
            `${locName} — Sacche Khmer Rossi / Kampuchea Democratica (Confine Thailandese · Dic 1979 · CAM_1975)`,
            `Gennaio – 31 Dicembre 1979 (${meta ? meta.name : upCam} — Roccaforte Khmer Rossi alla Frontiera Thailandese): dopo la caduta di Phnom Penh (7 gennaio 1979), i resti dell'esercito dei Khmer Rossi ripiegano sui Monti Cardamomi (${upCam === 'KH24' ? 'Pailin' : 'Oddar Meanchey / Phnom Malai'}) conducendo la guerriglia contro la RPK/Vietnam pur conservando formalmente il seggio alle Nazioni Unite con la bandiera CAM_1975.`,
            'Comintern',
            `Kampuchea Democratica (Khmer Rossi / Pol Pot — Sacca Confine Thai al 31 Dic 1979 · Seggio ONU · CAM_1975)`
          );
        }
        const isPhnomPenh = upCam === 'KH12' || upRawCam === 'KH12';
        const isBorderGuerrilla =
          upCam === 'KH1' || upRawCam === 'KH1' ||
          upCam === 'KH2' || upRawCam === 'KH2' ||
          upCam === 'KH9' || upRawCam === 'KH9' ||
          upCam === 'KH13' || upRawCam === 'KH13' ||
          upCam === 'KH15' || upRawCam === 'KH15';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? 'Phnom Penh — Repubblica Popolare di Kampuchea (RPK · Pres. Heng Samrin dal 7 Gen 1979 · CAM_1979)'
            : isBorderGuerrilla
            ? `${locName} — Repubblica Popolare di Kampuchea (Presidio RPK/Vietnam · Incursioni Confine Thai Dic 1979)`
            : `${locName} — Repubblica Popolare di Kampuchea (RPK · Amministrazione Heng Samrin & Truppe VIE · CAM_1979)`,
          isPhnomPenh
            ? "7 Gennaio – 31 Dicembre 1979 (Phnom Penh — Repubblica Popolare di Kampuchea): le forze armate del Vietnam e il FUNSK conquistano Phnom Penh il 7 gennaio 1979 rovesciando Pol Pot e proclamando la Repubblica Popolare di Kampuchea (RPK, Pres. Heng Samrin, nuova bandiera rossa con Angkor Wat a 5 torri CAM_1979 · co-presenza militare vietnamita VIE_1955)."
            : isBorderGuerrilla
            ? `31 Dicembre 1979 (${meta ? meta.name : upCam} — Repubblica Popolare di Kampuchea): il territorio e i capoluoghi sono sotto controllo RPK (Heng Samrin) ed esercito vietnamita, mentre gruppi guerriglieri Khmer Rossi e KPNLF operano lungo i valichi di confine thailandesi.`
            : `31 Dicembre 1979 (${meta ? meta.name : upCam} — Repubblica Popolare di Kampuchea): dopo il crollo della Kampuchea Democratica il 7 gennaio 1979, la provincia è amministrata dalla RPK di Heng Samrin con presenza delle forze armate del Vietnam (CAM_1979).`,
          'Comintern',
          `Repubblica Popolare di Kampuchea (Heng Samrin · Presidio Vietnamita · Dal 7 Gen 1979 · CAM_1979)`
        );
      }
      if (s >= 55) {
        const upCam = cleanId.toUpperCase();
        const upRawCam = rawId.toUpperCase();
        // Al 31 Dicembre 1978 (invasione vietnamita avviata il 25 dic, Phnom Penh cadrà solo il 7 gen 1979):
        // le forze del Vietnam + FUNSK hanno già conquistato Ratanakiri (KH16), Mondulkiri (KH11), Stung Treng (KH19),
        // Kratié (KH10, caduta il 30 dic), Svay Rieng (KH20, Becco di Pappagallo) e Tboung Khmum (KH25).
        const VIE_OCC_DEC78 = new Set(['KH16', 'KH11', 'KH19', 'KH10', 'KH20', 'KH25']);
        const isVieOccupied = VIE_OCC_DEC78.has(upCam) || VIE_OCC_DEC78.has(upRawCam);
        const locName = getIndochinaLocalName(meta, 'Cambodge');
        if (isVieOccupied) {
          const isKratie = upCam === 'KH10' || upRawCam === 'KH10';
          return makeResult(
            'VIE',
            isKratie
              ? `Kratié — Avanzata Vietnamita & FUNSK (Espugnata 30 Dic 1978 · Invasione Cambogia)`
              : `${locName} — Occupazione Vietnamita & FUNSK (Offensiva 25–31 Dic 1978)`,
            `25 – 31 Dicembre 1978 (${meta ? meta.name : upCam} — Invasione della Kampuchea Democratica): dopo la costituzione del FUNSK (2 dicembre), il 25 dicembre 1978 l'esercito regolare del Vietnam sfonda il fronte orientale occupando Ratanakiri, Mondulkiri, Stung Treng, Svay Rieng e conquistando Kratié il 30 dicembre mentre avanza verso Kampong Cham e il Mekong (Phnom Penh cadrà il 7 gennaio 1979).`,
            'Comintern',
            `Esercito Popolare del Vietnam (VIE) & FUNSK — Settori Orientali Occupati al 31 Dic 1978 (${meta ? meta.name : upCam})`
          );
        }
        const isPhnomPenh = upCam === 'KH12' || upRawCam === 'KH12';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? `Phnom Penh — Kampuchea Democratica (Assediata · Vigilia Caduta 7 Gen 1979)`
            : `${locName} — Kampuchea Democratica (Khmer Rossi · Bacino Tonlé Sap & Ovest al 31 Dic 1978)`,
          isPhnomPenh
            ? `31 Dicembre 1978 (Phnom Penh — Kampuchea Democratica): mentre l'invasione vietnamita e del FUNSK è in corso da sei giorni sulle province orientali oltre il Mekong (Kratié caduta il 30 dic), al 31 dicembre 1978 il regime dei Khmer Rossi (Pol Pot) controlla ancora Phnom Penh fino alla caduta della capitale il 7 gennaio 1979.`
            : `31 Dicembre 1978 (${meta ? meta.name : upCam} — Kampuchea Democratica): mentre il Vietnam occupa le province orientali, i Khmer Rossi mantengono ancora il controllo del bacino del Tonlé Sap, di Kampong Cham e delle province occidentali/meridionali al 31 dicembre 1978 (bandiera CAM_1975).`,
          'Comintern',
          `Kampuchea Democratica (Pol Pot / Khmer Rossi — Ancora al Potere al 31 Dic 1978 · Pre-7 Gen 1979 · CAM_1975)`
        );
      }
      if (s >= 54) {
        const upCam = cleanId.toUpperCase();
        const isPhnomPenh = upCam === 'KH12' || rawId.toUpperCase() === 'KH12';
        const isSvayRieng = upCam === 'KH20' || rawId.toUpperCase() === 'KH20';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? `Phnom Penh — Kampuchea Democratica (Rottura Diplomatica con Hanoi · 31 Dic 1977)`
            : isSvayRieng
            ? `Svay Rieng («Becco di Pappagallo») — Kampuchea Democratica (Incursione Vietnamita Dic 1977 · Resta CAM)`
            : `${getIndochinaLocalName(meta, 'Cambodge')} — Kampuchea Democratica (Khmer Rossi · Dic 1977)`,
          isSvayRieng
            ? `Dicembre 1977 (${meta ? meta.name : upCam} — Kampuchea Democratica): dopo ripetute incursioni Khmer Rossi nel Vietnam meridionale, a dicembre l'esercito vietnamita conduce un'offensiva punitiva nel saliente del «Becco di Pappagallo» (Svay Rieng); il 31 dicembre 1977 Phnom Penh rompe ufficialmente le relazioni diplomatiche con Hanoi (pre-invasione totale del dic 1978).`
            : `1977 (${meta ? meta.name : upCam} — Kampuchea Democratica): il regime dei Khmer Rossi (Pol Pot / Khieu Samphan · bandiera CAM_1975) intensifica gli scontri di frontiera contro il Vietnam (An Giang, Tây Ninh, Đồng Tháp) rompendo ufficialmente le relazioni diplomatiche con Hanoi il 31 dicembre 1977 (nessuna invasione totale vietnamita prima del dic 1978).`,
          'Comintern',
          `Kampuchea Democratica (Pol Pot · Rottura Diplomatica con Vietnam 31 Dic 1977 · CAM_1975)`
        );
      }
      if (s >= 53) {
        const upCam = cleanId.toUpperCase();
        const isPhnomPenh = upCam === 'KH12' || rawId.toUpperCase() === 'KH12';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? `Phnom Penh — Kampuchea Democratica (Costituzione 5 Gen 1976 · Pol Pot / Angkar)`
            : `${getIndochinaLocalName(meta, 'Cambodge')} — Kampuchea Democratica (Khmer Rossi · Dic 1976)`,
          `5 Gennaio – 31 Dicembre 1976 (${meta ? meta.name : upCam} — Kampuchea Democratica): con la Costituzione promulgata il 5 gennaio 1976 il regime dei Khmer Rossi (Pol Pot / Khieu Samphan) formalizza la Kampuchea Democratica e la bandiera rossa con il tempio stilizzato d'Angkor Wat a tre torri (CAM_1975).`,
          'Comintern',
          `Kampuchea Democratica (Costituzione 5 Gen 1976 · Pol Pot / Khieu Samphan · CAM_1975)`
        );
      }
      if (s >= 52) {
        const upCam = cleanId.toUpperCase();
        const isPhnomPenh = upCam === 'KH12' || rawId.toUpperCase() === 'KH12';
        return makeResult(
          'CAM',
          isPhnomPenh
            ? `Phnom Penh — Kampuchea / Khmer Rossi (Caduta 17 Apr 1975 · Pol Pot / Angkar)`
            : `${getIndochinaLocalName(meta, 'Cambodge')} — Kampuchea (Khmer Rossi · 100% Territorio Dic 1975)`,
          isPhnomPenh
            ? "17 Aprile – 31 Dicembre 1975 (Phnom Penh — Kampuchea / Khmer Rossi): il 17 aprile 1975 i Khmer Rossi guidati da Pol Pot (Angkar) espugnano Phnom Penh abbattendo la Repubblica Khmer di Lon Nol, svuotando forzatamente la capitale e avviando la collettivizzazione totale (pre-Costituzione della Kampuchea Democratica del 5 gennaio 1976; bandiera CAM_1975)."
            : `17 Aprile – 31 Dicembre 1975 (${meta ? meta.name : upCam} — Kampuchea / Khmer Rossi): dopo la caduta di Phnom Penh (17 aprile 1975), l'intero territorio cambogiano (tutte le 20 province ADM1, eliminate tutte le enclave della Repubblica Khmer) è unificato sotto il regime dei Khmer Rossi guidato da Pol Pot (pre-Costituzione del 5 gennaio 1976; bandiera CAM_1975).`,
          'Comintern',
          `Kampuchea (Khmer Rossi / Angkar — Pol Pot · 17 Apr 1975 · CAM_1975)`
        );
      }
      if (s >= 51) {
        const upCam = cleanId.toUpperCase();
        const CAM_1974_ENCLAVES = new Set(['KH12', 'KH8', 'KH2', 'KH3', 'KH18']);
        const isCamEnclave = CAM_1974_ENCLAVES.has(upCam);
        if (!isCamEnclave) {
          return makeResult(
            'GRUNK',
            `${getIndochinaLocalName(meta, 'Cambodge')} (Zone Liberate Khmer Rossi / GRUNK · >80% Territorio & Assedio Mekong, Dic 1974)`,
            `31 Dicembre 1974 (${meta ? meta.name : upCam} — Controllo Khmer Rossi / GRUNK): i Khmer Rossi controllano oltre l'80% del territorio cambogiano e minano le rotte fluviali sul Mekong verso Phnom Penh, stringendo la Repubblica Khmer fino alla vigilia della campagna finale del 1975.`,
            'Comintern',
            `GRUNK / Khmer Rossi — >80% Territorio Cambogiano (${meta ? meta.name : upCam} · Dic 1974)`
          );
        }
        const camRepName = getIndochinaLocalName(meta, 'Cambodge').replace(/^Capitale Royale de /i, 'Capitale de ');
        return makeResult(
          'CAM',
          `${camRepName} (Repubblica Khmer — Enclave Assediata & Blocco Fluviale Mekong 1974 · Pre-Apr 1975)`,
          `31 Dicembre 1974 (Repubblica Khmer — Enclave Urbana Rifornita per Via Aerea): tagliate le vie d'accesso fluviali sul Mekong dai Khmer Rossi (>80% del Paese in mano ribelle), la Repubblica Khmer del Maresciallo Lon Nol sopravvive ancora a Phnom Penh, Battambang e pochi capisaldi grazie al ponte aereo USA (fino al 17 aprile 1975).`,
          'Alleati',
          `République khmère — Pres. Mar. Lon Nol (${meta ? meta.name : upCam} · Assedio & Blocco Mekong Dic 1974 · CAM_1970)`
        );
      }
      if (s >= 50) {
        const upCam = cleanId.toUpperCase();
        // Al 31 Dic 1973 (post-stop bombardamenti USA 15 ago 1973), i Khmer Rossi/GRUNK controllano ~75-80% delle campagne cambogiane;
        // la Repubblica Khmer (Lon Nol) presidia la sacca assediata di Phnom Penh, Kandal, Battambang, Kampong Cham città e porto di Kampong Som.
        const CAM_1973_ENCLAVES = new Set(['KH12', 'KH8', 'KH2', 'KH3', 'KH18']);
        const isCamEnclave = CAM_1973_ENCLAVES.has(upCam);
        if (!isCamEnclave) {
          return makeResult(
            'GRUNK',
            `${getIndochinaLocalName(meta, 'Cambodge')} (Zone Liberate GRUNK / Khmer Rossi · ~75–80% Territorio Rurale, Dic 1973)`,
            `15 Agosto – 31 Dicembre 1973 (${meta ? meta.name : upCam} — Controllo GRUNK / Khmer Rossi): dopo la cessazione dei bombardamenti aerei americani imposta dal Congresso USA il 15 agosto 1973, le forze dei Khmer Rossi e del GRUNK consolidano il controllo su circa il 75–80% del territorio rurale cambogiano isolando le guarnigioni urbane di Lon Nol.`,
            'Comintern',
            `GRUNK / Khmer Rossi — Zone Liberate Rurali (${meta ? meta.name : upCam} · Post-Stop Bomb. USA 15 Ago 1973)`
          );
        }
        const camRepName = getIndochinaLocalName(meta, 'Cambodge').replace(/^Capitale Royale de /i, 'Capitale de ');
        return makeResult(
          'CAM',
          `${camRepName} (Repubblica Khmer — Sacca Urbana Lon Nol · Fine Bombardamenti USA 15 Ago 1973)`,
          `15 Agosto – 31 Dicembre 1973 (Repubblica Khmer — Enclave Urbana/Mekong): privata dell'appoggio aereo USA dal 15 agosto 1973, la Repubblica Khmer del Maresciallo Lon Nol (CAM_1970) mantiene Phnom Penh, il corridoio del Mekong/Battambang e il porto di Kampong Som circondata dai Khmer Rossi.`,
          'Alleati',
          `République khmère — Pres. Mar. Lon Nol (${meta ? meta.name : upCam} · Sacca Assediata Dic 1973 · CAM_1970)`
        );
      }
      if (s >= 47) {
        const upCam = cleanId.toUpperCase();
        // Province nord-orientali e centro-settentrionali sotto controllo stabile GRUNK / Khmer Rossi & NVA al 31 Dic 1970
        const GRUNK_1970_IDS = new Set([
          'KH16', // Ratanakiri
          'KH11', // Mondulkiri
          'KH19', // Stung Treng
          'KH10', // Kratié
          'KH13', // Preah Vihear
          'KH22', // Oddar Meanchey
          'KH6',  // Kampong Thom (entroterra)
          'KH17', // Siem Reap (Angkor Wat occupata giugno 1970)
          'KH25', // Tboung Khmum (est Mekong / piantagioni Chup-Memot)
        ]);
        const isGrunk = GRUNK_1970_IDS.has(upCam);
        if (isGrunk) {
          const isAngkor = upCam === 'KH17';
          return makeResult(
            'GRUNK',
            `${getIndochinaLocalName(meta, 'Cambodge')} (Controllo GRUNK / Khmer Rossi & NVA · ${isAngkor ? 'Angkor Wat Giugno 1970' : 'Campagna X 1970'})`,
            isAngkor
              ? "Giugno – 31 Dicembre 1970 (Siem Reap / Angkor Wat — Forze Comuniste GRUNK & NVA): dopo il colpo di Stato di Lon Nol (18 marzo) e la nascita a Pechino della coalizione GRUNK guidata da Norodom Sihanouk con i Khmer Rossi, l'offensiva nordvietnamita Campagna X conquista il nord-est e l'entroterra di Siem Reap incluse le rovine di Angkor Wat (giugno 1970, bandiera reale `GRUNK_1970` in opposizione alla Repubblica Khmer)."
              : "Marzo – 31 Dicembre 1970 (Nord-Est Cambogia — Controllo Stabile GRUNK / Khmer Rossi & NVA): all'indomani della deposizione di Sihanouk (18 marzo 1970) e dell'alleanza GRUNK/FUNK con i Khmer Rossi, le divisioni dell'Esercito Nordvietnamita (NVA) e la guerriglia khmer rossa conquistano nella Campagna X l'intero terzo nord-orientale della Cambogia (`Ratanakiri`, `Mondulkiri`, `Stung Treng`, `Kratié`, `Preah Vihear`, `Oddar Meanchey` ed entroterra di `Kampong Thom`–`Siem Reap`), recando il supporto logistico lungo il Mekong nonostante i bombardamenti USA.",
            'Comintern',
            `GRUNK / Khmer Rossi & NVA (${meta ? meta.name : upCam} · Campagna X 1970)`
          );
        }
        const isIncursionZone = upCam === 'KH20' || upCam === 'KH3';
        const camRepName = getIndochinaLocalName(meta, 'Cambodge').replace(/^Capitale Royale de /i, 'Capitale de ');
        return makeResult(
          'CAM',
          `${camRepName} (Repubblica Khmer — Proclamata 9 Ott 1970 · Gov. Lon Nol · ` + (isIncursionZone ? 'Incursione USA/ARVN Apr–Lug)' : 'CAM_1970)'),
          isIncursionZone
            ? "18 Marzo / 9 Ottobre – 31 Dicembre 1970 (Repubblica Khmer — Capoluoghi Mekong & Confine Orientale): dopo il colpo di Stato di Lon Nol e Sirik Matak contro Sihanouk (18 marzo) e la proclamazione della Repubblica Khmer (9 ottobre, `CAM_1970`), forze USA e sudvietnamite ARVN conducono tra il 29 aprile e il 22 luglio l'Incursione in Cambogia contro i santuari NVA nel 'Becco di Pappagallo' (`Svay Rieng`) e nell''Amo da Pesca' (`Kampong Cham`) prima di ritirarsi entro luglio; le FANK di Lon Nol presidiano il capoluogo isolato lungo le vie fluviali del Mekong."
            : "18 Marzo / 9 Ottobre – 31 Dicembre 1970 (Repubblica Khmer — Governo Lon Nol): il 18 marzo 1970 Lon Nol e Sisowath Sirik Matak depongono il Principe Norodom Sihanouk, e il 9 ottobre 1970 aboliscono la monarchia proclamando la Repubblica Khmer (République khmère, PM Lon Nol, Capo di Stato Cheng Heng, nuova bandiera blu con cantone rosso Angkor Wat e 3 stelle `CAM_1970`). Al 31 dicembre 1970 il governo controlla Phnom Penh, il bacino del Tonlé Sap, il sud-ovest e la fascia costiera mentre il Nord-Est è in mano a GRUNK/Khmer Rossi e NVA.",
          'Alleati',
          `République khmère — PM Gen. Lon Nol · Capo di Stato Cheng Heng (${meta ? meta.name : upCam} · 9 Ott 1970 · CAM_1970)`
        );
      }
      if (s >= 46) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia Neutrale — Operazione Menu USA & Norodom Sihanouk, Dic 1969)`,
          "18 Marzo – 31 Dicembre 1969 (Regno di Cambogia — Principe Norodom Sihanouk): nonostante l'avvio segreto dei bombardamenti B-52 statunitensi (*Operation Menu*) lungo i santuari NVA/VC confinari orientali dal marzo 1969 e le tensioni con la destra di Lon Nol (nominato Premier ad agosto), al 31 dicembre 1969 la Cambogia resta ancora il Regno neutrale retto dal Capo di Stato Principe Norodom Sihanouk (il golpe di Lon Nol avverrà solo il 18 marzo 1970).",
          'Neutrale',
          'Regno di Cambogia (Capo di Stato Principe Norodom Sihanouk · PM Lon Nol · Pre-Golpe 18 Mar 1970)'
        );
      }
      if (s >= 32) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Governo Sangkum del Principe Sihanouk & Ammissione ONU 14 Dic 1955)`,
          "31 Dicembre 1955 (100% Regno di Cambogia Sovrano e Indipendente): dopo l'abdicazione del 2 marzo 1955 in favore del padre Re Norodom Suramarit, il Principe Norodom Sihanouk vince le elezioni di settembre con il movimento Sangkum Reastr Niyum, aderisce ai principi di neutralità di Bandung ed entra all'ONU il 14 dicembre 1955.",
          'Alleati',
          'Regno di Cambogia (Re Norodom Suramarit · PM Principe Norodom Sihanouk · Membro ONU 14 Dic 1955)'
        );
      }
      if (s >= 31) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Sovranità Unitaria Consolidata Post-Ginevra, 1954)`,
          "31 Dicembre 1954 (100% Regno di Cambogia Unitario e Sovrano): con gli Accordi di Ginevra del 20–21 luglio 1954 tutte le forze straniere (Việt Minh e truppe dell'Unione Francese) completano il ritiro dal territorio cambogiano, consolidando l'integrità nazionale sotto Re Norodom Sihanouk.",
          'Alleati',
          'Regno di Cambogia (Sovranità Unitaria · Re Norodom Sihanouk · Accordi di Ginevra 20 Lug 1954)'
        );
      }
      if (s >= 30) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Piena Indipendenza Effettiva dal 9 Novembre 1953 · Re Norodom Sihanouk)`,
          "31 Dicembre 1953 (100% Regno di Cambogia Sovrano e Indipendente): a conclusione della 'crociata reale per l'indipendenza' condotta da Re Norodom Sihanouk, il 9 novembre 1953 la Francia completa il trasferimento di tutti i poteri militari e giudiziari, sancendo la piena indipendenza effettiva della Cambogia (la divisione del Vietnam al 17° parallelo avverrà solo a Ginevra nel luglio 1954).",
          'Alleati',
          'Regno di Cambogia (Stato Sovrano e Indipendente dal 9 Novembre 1953 · Re Norodom Sihanouk · PM Chan Nak)'
        );
      }
      if (s >= 27) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Stato Associato Unione Francese, 1951)`,
          "Nel 1951 il Regno di Cambogia (Re Norodom Sihanouk, governo Huy Kanthoul in attuazione degli Accordi di Pau) mantiene la sovranità interna nell'Unione Francese mentre le forze franco-khmer presidiano le province contro le infiltrazioni Issarak.",
          'Alleati',
          'Regno di Cambogia (Union Française — Re Norodom Sihanouk · PM Huy Kanthoul · 1951)'
        );
      }
      if (s >= 26) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Stato Associato & Accordi di Pau, Dicembre 1950)`,
          "Al 31 dicembre 1950 il Regno di Cambogia (Re Norodom Sihanouk, PM Principe Sisowath Monipong) firma con la Francia gli Accordi di Pau (novembre-dicembre 1950), assumendo la gestione autonoma di dogane, tesoro e poste nell'ambito dell'Unione Francese, mentre reparti franco-khmer contrastano le forze Issarak nelle campagne.",
          'Alleati',
          'Regno di Cambogia (Union Française — Re Norodom Sihanouk · Accordi di Pau, Dic 1950)'
        );
      }
      if (s >= 25) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Stato Associato & Conferenza di Pau, Giugno 1950)`,
          "Al 30 giugno 1950 il Regno di Cambogia è Stato Associato nell'Unione Francese riconosciuto da USA e Regno Unito (7 febbraio 1950). Dopo la crisi di governo di maggio, il 1° giugno Re Norodom Sihanouk affida la guida dell'esecutivo al Principe Sisowath Monipong mentre i delegati cambogiani partecipano alla Conferenza di Pau (29 giugno) per il trasferimento delle competenze economiche e le bande del Fronte Unito Issarak di Sơn Ngọc Minh (aprile 1950) intensificano le azioni rurali.",
          'Alleati',
          'Regno di Cambogia (Union Française — Re Norodom Sihanouk · PM Principe Sisowath Monipong · Giu 1950)'
        );
      }
      if (s >= 24) {
        return makeResult(
          'CAM',
          `${getIndochinaLocalName(meta, 'Cambodge')} (Regno di Cambogia — Stato Associato nell'Unione Francese, 8 Novembre 1949)`,
          "Al 31 dicembre 1949, con il Trattato franco-cambogiano dell'8 novembre 1949 firmato tra la Quarta Repubblica Francese e Re Norodom Sihanouk (governo Yem Sambaur), il Regno di Cambogia ottiene formalmente lo status di Stato Associato sovrano interno all'Unione Francese (difesa ed esteri coordinati con la Francia).",
          'Alleati',
          'Regno di Cambogia (Union Française — Re Norodom Sihanouk · PM Yem Sambaur · 8 Nov 1949)'
        );
      }
      if (s >= 22) {
        return makeResult(
          'FRA',
          `${meta ? meta.historicalName : 'Cambodge'} (Regno di Cambogia — Unione Francese & Re Norodom Sihanouk, Dicembre 1948)`,
          "Al 31 dicembre 1948 il Regno di Cambogia (governo Penn Nouth dall'agosto 1948 sotto Re Norodom Sihanouk) è uno Stato associato all'Unione Francese (nuovo Alto Commissario Léon Pignon dal 21 ottobre 1948). Il 27 novembre 1948 Sihanouk riafferma le rivendicazioni di piena sovranità interna (prima del Trattato franco-cambogiano del novembre 1949), mentre bande Khmer Issarak restano attive nei settori di frontiera di Battambang e Siem Reap.",
          'Alleati',
          'Union Française — Royaume du Cambodge (Roi Norodom Sihanouk / PM Penn Nouth / Haut-Commissaire Léon Pignon)'
        );
      }
      if (s >= 21) {
        return makeResult(
          'FRA',
          `${meta ? meta.historicalName : 'Cambodge'} (Regno di Cambogia — Unione Francese & Re Norodom Sihanouk, Giugno 1948)`,
          "Al 30 giugno 1948 il Regno di Cambogia è uno Stato associato all'Unione Francese sotto Re Norodom Sihanouk e il governo democratico del primo ministro Chhean Vam (eletto nel dicembre 1947 sotto la Costituzione del maggio 1947). Le province occidentali di Battambang e Siem Reap restano pienamente integrate dopo la restituzione thailandese del Trattato di Washington (1946), mentre bande nazionaliste Khmer Issarak operano nelle aree di frontiera.",
          'Alleati',
          'Union Française — Royaume du Cambodge (Roi Norodom Sihanouk / PM Chhean Vam / Haut-Commissariat de France)'
        );
      }
      if (s >= 20) {
        return makeResult(
          'FRA',
          `${meta ? meta.historicalName : 'Cambodge'} (Regno di Cambogia — Unione Francese & Prime Elezioni Legislative, Dicembre 1947)`,
          "Al 31 dicembre 1947 il Regno di Cambogia svolge le prime elezioni dell'Assemblea Nazionale (21 dicembre 1947, vittoria del Partito Democratico del principe Sisowath Youtevong/Ieu Koeus) sotto la Costituzione del 6 maggio 1947 e il regno di Norodom Sihanouk nell'Unione Francese, con Battambang e Siem Reap reintegrate dal Trattato di Washington.",
          'Alleati',
          'Union Française — Protectorat du Cambodge (Roi Norodom Sihanouk / Haut-Commissariat de France)'
        );
      }
      return makeResult(
        'FRA',
        `${meta ? meta.historicalName : 'Cambodge'} (Regno di Cambogia — Unione Francese & Re Norodom Sihanouk)`,
        "Al 30 settembre 1947 il Regno di Cambogia è uno Stato autonomo associato all'Unione Francese retto da Re Norodom Sihanouk (Costituzione del 6 maggio 1947). Con il Trattato di Washington del 17 novembre 1946 la Thailandia ha restituito integralmente le ricche province nord-occidentali di Battambang e Siem Reap (Angkor), ripristinando l'integrità territoriale cambogiana sotto la protezione della Francia.",
        'Alleati',
        'Union Française — Protectorat du Cambodge (Roi Norodom Sihanouk / Haut-Commissariat de France)'
      );
    }

    if (isLaos) {
      const laoProvLabel = rawId === 'LACH' || cleanId === 'LACH'
        ? 'Champassak / Bassac (Pakse)'
        : rawId === 'LAXA' || cleanId === 'LAXA'
          ? 'Sayaboury / Xaignabouli (Riva Occidentale del Mekong)'
          : (s >= 24 ? getIndochinaLocalName(meta, 'Laos') : (meta ? meta.historicalName : 'Laos'));
      const washingtonContext = rawId === 'LACH' || cleanId === 'LACH'
        ? ' La riva destra di Champassak (ex Changwat Nakhon Champassak) è stata retrocessa dalla Thailandia con il Trattato di Washington del 17 novembre 1946 e unificata con Pakse nel Regno del Laos dopo la rinuncia dinastica del Principe Boun Oum (Modus Vivendi del 27 agosto 1946).'
        : rawId === 'LAXA' || cleanId === 'LAXA'
          ? ' La provincia di Sayaboury (ex Changwat Lan Chang) è stata retrocessa dalla Thailandia con il Trattato di Washington del 17 novembre 1946 e pienamente reintegrata nel Regno del Laos a ovest del Mekong.'
          : '';
      if (s >= 52) {
        const isVientiane = cleanId.toUpperCase() === 'LAVT' || rawId.toUpperCase() === 'LAVT';
        return makeResult(
          'LAO',
          isVientiane
            ? `Vientiane — Repubblica Democratica Popolare del Laos (Pathet Lao · 2 Dic 1975)`
            : `${laoProvLabel} — Repubblica Democratica Popolare del Laos (Pathet Lao · 100% Unificato Dic 1975)`,
          `2 – 31 Dicembre 1975 (${laoProvLabel} — Repubblica Democratica Popolare del Laos): il 2 dicembre 1975 il movimento comunista Pathet Lao costringe all'abdicazione Re Savang Vatthana, abolisce la monarchia secolare del Regno del Laos e proclama la Repubblica Democratica Popolare del Laos (Pres. Souphanouvong, PM Kaysone Phomvihane; bandiera LAO_1975).${washingtonContext}`,
          'Comintern',
          `Sathalanalat Paxathipatai Paxaxon Lao (RDP del Laos · 2 Dic 1975 · LAO_1975)`
        );
      }
      if (s >= 50) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LASV' || upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LAAT' || upId === 'LASE') {
          return makeResult(
            'LAO',
            `${laoProvLabel} (Laos — Zona Pathet Lao post-Accordo di Vientiane 21 Feb / Protocollo 14 Set 1973)`,
            `21 Febbraio / 14 Settembre – 31 Dicembre 1973 (Laos — Zona Pathet Lao): gli Accordi di Vientiane (21 feb 1973) e il Protocollo del 14 settembre 1973 sanciscono il cessate il fuoco e riconoscono al Neo Lao Hak Sat (Pathet Lao) il controllo amministrativo delle province orientali e settentrionali in attesa del Governo Provvisorio di Unione Nazionale.${washingtonContext}`,
            'Neutrale',
            'Royaume du Laos — Zona Pathet Lao (Accordo di Vientiane 21 Feb & Protocollo 14 Set 1973)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Accordo di Vientiane 1973 · Souvanna Phouma)`,
          `21 Febbraio / 14 Settembre – 31 Dicembre 1973 (Regno del Laos — Vientiane · Luang Prabang · Valle del Mekong): attuati gli Accordi di Vientiane con cessazione dei bombardamenti USA e neutralizzazione congiunta di Vientiane e Luang Prabang sotto il PM Souvanna Phouma.${washingtonContext}`,
          'Neutrale',
          'Royaume du Laos (Re Savang Vatthana · PM Souvanna Phouma · Accordi di Vientiane 1973)'
        );
      }
      if (s >= 49) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LASV' || upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH') {
          return makeResult(
            'LAO',
            `${laoProvLabel} (Laos Orientale — Controllo Pathet Lao / NVA & Logistica Ho Chi Minh, Dic 1972)`,
            `31 Dicembre 1972 (Laos Settentrionale e Orientale): mentre nell'ottobre 1972 si aprono a Vientiane i negoziati preliminari di pace tra Governo Reale e Pathet Lao, il fronte orientale (Houaphanh, Phongsaly, Xiangkhouang, Khammouane e settore Tchepone di Savannakhet) resta stabilmente in mano a Pathet Lao e NVA sotto i bombardamenti USA.${washingtonContext}`,
            'Neutrale',
            'Royaume du Laos — Zone Liberate Pathet Lao / NVA (Colloqui di Vientiane Ott–Dic 1972)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Governo Reale di Souvanna Phouma, Dic 1972)`,
          `31 Dicembre 1972 (Regno del Laos — Vientiane · Luang Prabang · Valle del Mekong): il Primo Ministro Principe Souvanna Phouma guida le trattative iniziate in ottobre a Vientiane con il Pathet Lao (l'accordo di cessate il fuoco di Vientiane sarà firmato solo il 21 febbraio 1973).${washingtonContext}`,
          'Neutrale',
          'Royaume du Laos (Re Savang Vatthana · PM Souvanna Phouma · Dic 1972)'
        );
      }
      if (s >= 48) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LASV' || upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH') {
          const isLamSon = upId === 'LASV';
          return makeResult(
            'LAO',
            isLamSon
              ? `${laoProvLabel} / Tchepone (Operazione Lam Son 719 Feb–Mar 1971 · Controllo Pathet Lao / NVA)`
              : `${laoProvLabel} (Laos Orientale e Settentrionale — Controllo Pathet Lao / NVA · Dic 1971)`,
            isLamSon
              ? `8 Febbraio – 25 Marzo / 31 Dicembre 1971 (Savannakhet / Strada 9 — Tchepone): nell'Operazione Lam Son 719 forze sudvietnamite ARVN con supporto aereo USA penetrano lungo la Strada 9 verso Tchepone per recidere il Sentiero di Ho Chi Minh, ma vengono respinte con gravi perdite dall'Esercito Popolare Nordvietnamita (NVA). Al 31 dicembre 1971 il Pathet Lao / NVA controlla stabilmente il settore orientale di Savannakhet.${washingtonContext}`
              : `31 Dicembre 1971 (Laos Settentrionale e Orientale): dopo il fallimento di Lam Son 719 lungo la Strada 9 (Savannakhet, feb–mar 1971), il Pathet Lao e le unità NVA consolidano stabilmente il controllo militare sull'intero entroterra orientale e settentrionale del Laos (Houaphanh, Phongsaly, Xiangkhouang / Piana delle Giare, Khammouane).${washingtonContext}`,
            'Neutrale',
            isLamSon
              ? 'Royaume du Laos — Strada 9 / Tchepone (Operazione Lam Son 719 1971 · Pathet Lao / NVA)'
              : 'Royaume du Laos — Entroterra Orientale/Settentrionale Pathet Lao & NVA (Dic 1971)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Governo Reale di Souvanna Phouma, Dic 1971)`,
          `31 Dicembre 1971 (Regno del Laos — Vientiane · Luang Prabang · Valle del Mekong): mentre il Pathet Lao e l'NVA tengono stabilmente tutto l'entroterra orientale e settentrionale dopo l'Operazione Lam Son 719, il governo reale di Souvanna Phouma presidia le valli lungo il Mekong.${washingtonContext}`,
          'Neutrale',
          'Royaume du Laos (Re Savang Vatthana · PM Souvanna Phouma · Dic 1971)'
        );
      }
      if (s >= 47) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          return makeResult(
            'LAO',
            `${laoProvLabel} (Regno del Laos — Sentiero Ho Chi Minh & Fronte Piana delle Giare / Commando Hunt, Dic 1970)`,
            `31 Dicembre 1970 (Regno del Laos — Settore Orientale / Piana delle Giare): dopo la controffensiva nordvietnamita/Pathet Lao di inizio 1970 che riprende la Piana delle Giare (Xiangkhouang) e Attapeu-Saravane, la guerriglia Hmong di Vang Pao e il Pathet Lao restano su posizioni contrapposte mentre prosegue la campagna aerea USA Commando Hunt VI-VII lungo il Sentiero di Ho Chi Minh.${washingtonContext}`,
            'Neutrale',
            'Royaume du Laos — Corridoio Sentiero Ho Chi Minh / Piana delle Giare (Dic 1970)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Governo Reale di Souvanna Phouma, Dic 1970)`,
          `31 Dicembre 1970 (Regno del Laos — Vientiane · Luang Prabang · Valle del Mekong): il governo del Primo Ministro Principe Souvanna Phouma mantiene il controllo della capitale e della fascia del Mekong sotto Re Savang Vatthana mentre continua il conflitto nelle regioni orientali.${washingtonContext}`,
          'Neutrale',
          'Royaume du Laos (Re Savang Vatthana · PM Souvanna Phouma · Dic 1970)'
        );
      }

      if (s >= 46) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          return makeResult(
            'LAO',
            `${laoProvLabel} (Regno del Laos — Sentiero Ho Chi Minh & Offensiva Piana delle Giare / Commando Hunt, Dic 1969)`,
            `31 Dicembre 1969 (Regno del Laos — Settore Orientale / Piana delle Giare): nel 1969 l'aviazione USA intensifica *Commando Hunt* sul Sentiero di Ho Chi Minh lungo l'Annamite, mentre nella Piana delle Giare (*Xiangkhouang*) le truppe Hmong di Vang Pao sostenute dalla CIA (*Offensiva About Face*, ago–set 1969) strappano temporaneamente il bacino al Pathet Lao/PAVN prima della controffensiva invernale nordvietnamita.${washingtonContext}`,
            'Neutrale',
            'Royaume du Laos — Corridoio Sentiero Ho Chi Minh / Piana delle Giare (Dic 1969)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Governo Reale di Souvanna Phouma, Dic 1969)`,
          `31 Dicembre 1969 (Regno del Laos — Vientiane · Luang Prabang · Valle del Mekong): il governo neutrale del Primo Ministro Principe Souvanna Phouma presidia le valli del Mekong con il sostegno statunitense, mentre prosegue la "guerra segreta" sul fronte orientale.${washingtonContext}`,
          'Neutrale',
          'Royaume du Laos (Re Savang Vatthana · PM Souvanna Phouma · Dic 1969)'
        );
      }
      if (s >= 45) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          return makeResult(
            'LAO',
            `${laoProvLabel} (Regno del Laos — Sentiero Ho Chi Minh & Fronte Pathet Lao / Barrel Roll 1968)`,
            `31 Dicembre 1968 (Regno del Laos — Zona Orientale / Sentiero di Ho Chi Minh): dopo lo stop parziale (31 mar) e totale (1° nov 1968) di Rolling Thunder sul Vietnam del Nord, l'aviazione statunitense concentra i bombardamenti sul corridoio logistico del Sentiero Ho Chi Minh nel Laos orientale controllato dal Pathet Lao (Appoggio aereo Operazione Commando Hunt dal nov 1968).${washingtonContext}`,
            'Neutrale',
            'Royaume du Laos — Corridoio Sentiero Ho Chi Minh / Zona Pathet Lao (Dic 1968)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Governo Reale di Souvanna Phouma, Dic 1968)`,
          `31 Dicembre 1968 (Regno del Laos — Vientiane · Luang Prabang · Valle del Mekong): il governo neutrale del Primo Ministro Principe Souvanna Phouma e le Forze Armate Reali (FAR) presidiano la fascia occidentale lungo il Mekong mentre nelle province montuose orientali imperversano gli scontri con il Pathet Lao e i raid sul Sentiero Ho Chi Minh.${washingtonContext}`,
          'Neutrale',
          'Royaume du Laos (Re Savang Vatthana · PM Souvanna Phouma · Dic 1968)'
        );
      }
      if (s >= 44) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly — Zona Pathet Lao (Dic 1967)'
              : upId === 'LAHO'
              ? 'Houaphanh / Sam Neua — Roccaforte Pathet Lao (Barrel Roll USA 1967)'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Pathet Lao / PAVN (Dic 1967)'
              : `${upId === 'LAKH' ? 'Khammouane' : 'Savannakhet'} Orientale — Sentiero Ho Chi Minh (Steel Tiger USA 1967)`;
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            `1967 (Laos Orientale — Sentiero di Ho Chi Minh): intensificazione continua dei raid USA *Barrel Roll* e *Steel Tiger* sul corridoio logistico nordvietnamita (\`PAVN\` / Pathet Lao) che alimenta l'assedio di Đắk Tô e Khe Sanh in Vietnam del Sud.${washingtonContext}`,
            'Comintern',
            `Pathet Lao / PAVN — ${laoProvLabel} (Sentiero Ho Chi Minh · Dic 1967)`
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Governo Souvanna Phouma · Re Savang Vatthana · Dic 1967)`,
          `1967 (Regno del Laos — Vientiane): il governo neutralista filo-occidentale di Souvanna Phouma presidia la valle del Mekong mentre le province orientali restano lungo il corridoio Pathet Lao / PAVN.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Souvanna Phouma (Vientiane · Dic 1967)'
        );
      }
      if (s >= 43) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly — Zona Pathet Lao (Dic 1966)'
              : upId === 'LAHO'
              ? 'Houaphanh / Sam Neua — Roccaforte Pathet Lao (Barrel Roll USA 1966)'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Pathet Lao & Bombing USA Barrel Roll 1966'
              : `${upId === 'LAKH' ? 'Khammouane' : 'Savannakhet'} Orientale — Sentiero di Ho Chi Minh (Intensificazione Steel Tiger / Tiger Hound 1966)`;
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            `1966 (Laos Orientale — Sentiero di Ho Chi Minh): intensificazione massiccia dei bombardamenti USA *Barrel Roll*, *Steel Tiger* e *Tiger Hound* contro la rete logistica nordvietnamita (` + "`PAVN`" + ` / Pathet Lao) in Khammouane, Savannakhet, Piana delle Giare e Sam Neua.${washingtonContext}`,
            'Comintern',
            `Pathet Lao / PAVN — ${laoProvLabel} (Barrel Roll & Steel Tiger USA · Dic 1966)`
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Governo Souvanna Phouma · Fallito Golpe Ma 21 Ott 1966)`,
          `1966 (Regno del Laos — Vientiane): il governo neutralista filo-occidentale di Souvanna Phouma respinge il fallito golpe aeronautico del Gen. Thao Ma (21 ottobre 1966) e presidia la valle del Mekong mentre l'est del Paese resta sotto il controllo Pathet Lao / PAVN.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Souvanna Phouma (Vientiane · Dic 1966)'
        );
      }
      if (s >= 42) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly — Zona Pathet Lao (Dic 1965)'
              : upId === 'LAHO'
              ? 'Houaphanh / Sam Neua — Roccaforte Pathet Lao (Barrel Roll USA 1965)'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Pathet Lao & Bombing USA Barrel Roll 1965'
              : `${upId === 'LAKH' ? 'Khammouane' : 'Savannakhet'} Orientale — Sentiero di Ho Chi Minh (Campagna Steel Tiger USA Apr 1965)`;
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            `1965 (Laos Orientale — Sentiero di Ho Chi Minh, Barrel Roll & Steel Tiger): mentre prosegue la campagna aerea USA Barrel Roll su Sam Neua e sulla Piana delle Giare, dal 3 aprile 1965 l'aviazione statunitense avvia l'Operazione Steel Tiger contro i convogli dell'Esercito Popolare Nordvietnamita (` + "`PAVN`" + `) e del Pathet Lao lungo il Sentiero Ho Chi Minh in Khammouane e Savannakhet.${washingtonContext}`,
            'Comintern',
            `Pathet Lao / PAVN — ${laoProvLabel} (Barrel Roll & Steel Tiger USA · Dic 1965)`
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Governo Souvanna Phouma · Campagne Aeree USA 1965)`,
          `1965 (Regno del Laos): dopo aver respinto il colpo di forza di Phoumi Nosavan (febbraio 1965), il governo di Vientiane di Souvanna Phouma mantiene il controllo della valle del Mekong con supporto aereo e logistico USA, mentre le province orientali restano al Pathet Lao e al PAVN sotto le incursioni *Barrel Roll* e *Steel Tiger*.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Souvanna Phouma (Vientiane · Dic 1965)'
        );
      }
      if (s >= 41) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly — Pathet Lao & Operazione Barrel Roll (Dic 1964)'
              : upId === 'LAHO'
              ? 'Houaphanh / Sam Neua — Roccaforte Pathet Lao (Bombardamenti USA Barrel Roll Dic 1964)'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Pathet Lao vs Offensiva Triangolo · Incursioni USA Barrel Roll (Dic 1964)'
              : `${upId === 'LAKH' ? 'Khammouane' : 'Savannakhet'} Orientale — Sentiero di Ho Chi Minh (Operazione Barrel Roll Dic 1964)`;
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            `1964 (Laos — Guerra Segreta, Operazione Triangolo & Barrel Roll): dopo il golpe di destra di aprile a Vientiane e l'offensiva governativa-neutralista Operazione Triangolo lungo la Strada 13 (luglio 1964), dal 14 dicembre 1964 l'aviazione USA lancia l'Operazione Barrel Roll contro i reparti Pathet Lao/RDV nella Piana delle Giare e lungo il corridoio logistico del Sentiero Ho Chi Minh nelle province orientali.${washingtonContext}`,
            'Comintern',
            `Pathet Lao / Neo Lao Hak Sat — ${laoProvLabel} (Barrel Roll USA Dic 1964)`
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Golpe Apr · Operazione Triangolo Lug · Bombardamenti USA Barrel Roll Dic 1964)`,
          `1964 (Regno del Laos): mentre il governo di Souvanna Phouma affronta il golpe militare di aprile a Vientiane e consolida la Strada 13 con l'Operazione Triangolo (luglio 1964), le regioni orientali restano al Pathet Lao/RDV sotto i bombardamenti USA dell'Operazione Barrel Roll avviata il 14 dicembre 1964.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Souvanna Phouma (Vientiane · Dic 1964)'
        );
      }
      if (s >= 39) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly — Zona Pathet Lao (Accordo di Ginevra 23 Lug 1962)'
              : upId === 'LAHO'
              ? 'Houaphanh / Sam Neua — Zona Pathet Lao (Accordo di Ginevra 23 Lug 1962)'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Pathet Lao & Neutralisti (Ginevra 23 Lug 1962)'
              : `${upId === 'LAKH' ? 'Khammouane' : 'Savannakhet'} Orientale — Sentiero Ho Chi Minh & Pathet Lao (1962)`;
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            `23 Luglio – 31 Dicembre 1962 (Accordo Internazionale di Ginevra sulla Neutralità del Laos): nonostante l'insediamento del secondo governo di coalizione nazionale guidato da Souvanna Phouma (giugno–luglio 1962) e la firma della Dichiarazione di Neutralità a Ginevra (23 luglio), le province orientali e la Piana delle Giare restano di fatto sotto controllo militare Pathet Lao e nordvietnamita lungo il corridoio logistico del Sentiero Ho Chi Minh.${washingtonContext}`,
            'Comintern',
            `Pathet Lao / Neo Lao Hak Sat — ${laoProvLabel} (Post-Accordo di Ginevra 23 Lug 1962)`
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Accordo di Ginevra 23 Lug 1962 · Governo di Coalizione Souvanna Phouma)`,
          `23 Luglio – 31 Dicembre 1962 (Regno del Laos — Neutralità di Ginevra): dopo la formazione del governo di coalizione tripartito di Souvanna Phouma (giugno 1962) e l'Accordo di Ginevra del 23 luglio 1962 sulla neutralità del Laos, l'amministrazione reale mantiene il bacino del Mekong mentre Pathet Lao e Vietnam del Nord conservano il controllo de facto delle province settentrionali e orientali.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Souvanna Phouma (Neutralità di Ginevra · Dic 1962)'
        );
      }
      if (s >= 38) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI' || upId === 'LAKH' || upId === 'LASV') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly — Roccaforte Pathet Lao / RDV (1961)'
              : upId === 'LAHO'
              ? 'Houaphanh / Sam Neua — Roccaforte Pathet Lao / RDV (1961)'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Consolidamento Pathet Lao, Kong Le & Ponte Aereo URSS/RDV (1961)'
              : `${upId === 'LAKH' ? 'Khammouane' : 'Savannakhet'} Orientale — Espansione Pathet Lao & Sentiero Ho Chi Minh (1961)`;
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            `31 Dicembre 1961 (Guerra Civile Laotiana — Offensiva Pathet Lao 1961): mentre ad aprile–maggio 1961 si apre la Conferenza di Ginevra sul Laos, l'alleanza tra Pathet Lao, neutralisti di Kong Le e forze nordvietnamite (Gruppo 959/559) consolida il controllo su Phongsaly, Houaphanh, l'intera Piana delle Giare (Xiangkhouang) e il corridoio montano orientale di Khammouane e Savannakhet lungo il Sentiero di Ho Chi Minh.${washingtonContext}`,
            'Comintern',
            `Pathet Lao / Neo Lao Hak Sat & Gruppo 959/559 RDV — ${laoProvLabel} (Dic 1961)`
          );
        }
        if (upId === 'LAVT') {
          return makeResult(
            'LAO',
            `${laoProvLabel} — Regno del Laos (Governo Boun Oum / Phoumi Nosavan — Vientiane, Dic 1961)`,
            "31 Dicembre 1961 (Regno del Laos — Vientiane): il governo filo-occidentale del Principe Boun Oum e del Gen. Phoumi Nosavan conserva la capitale Vientiane e la sponda del Mekong mentre sono in corso i negoziati internazionali alla Conferenza di Ginevra sul Laos.",
            'Neutrale',
            'Regno del Laos — Re Savang Vatthana & PM Principe Boun Oum (Vientiane · Dic 1961)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Corridoio Occidentale del Mekong, Dic 1961)`,
          `31 Dicembre 1961 (Regno del Laos): le forze reali conservano la fascia occidentale lungo il Mekong (Luang Prabang, Sayaboury, Vientiane, Champasak), mentre le alture orientali e la Piana delle Giare sono in mano al Pathet Lao e ai neutralisti.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & Gen. Phoumi Nosavan (Dic 1961)'
        );
      }
      if (s >= 37) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH' || upId === 'LAXI') {
          const zoneLabel =
            upId === 'LAPH'
              ? 'Phongsaly'
              : upId === 'LAXI'
              ? 'Xiangkhouang / Piana delle Giare — Coalizione Neutralisti Kong Le & Pathet Lao (Ponte Aereo Sovietico / RDV, Dic 1960)'
              : 'Houaphanh / Sam Neua';
          return makeResult(
            'VIE',
            `${laoProvLabel} (${zoneLabel})`,
            upId === 'LAXI'
              ? "31 Dicembre 1960 (Guerra Civile Laotiana — Piana delle Giare): dopo il golpe neutralista del Capitano Kong Le a Vientiane (9 agosto 1960) e la sua ritirata strategica dalla Battaglia di Vientiane (13–16 dicembre 1960), i paracadutisti neutralisti si alleano con il Pathet Lao e conquistano la Piana delle Giare (Xiangkhouang, LAXI), riforniti direttamente da un ponte aereo sovietico e nordvietnamita (Gruppo 959)."
              : `31 Dicembre 1960 (Guerra Civile Laotiana — Roccaforte Pathet Lao / RDV): dopo la svolta dell'agosto–dicembre 1960, ${upId === 'LAPH' ? 'Phongsaly' : 'Houaphanh (Sam Neua)'} resta sotto saldo controllo militare del Pathet Lao e dei quadri nordvietnamiti in saldatura strategica con la Piana delle Giare.`,
            'Comintern',
            upId === 'LAXI'
              ? 'Pathet Lao & Forze Neutraliste di Kong Le — Piana delle Giare (Xiangkhouang · Dic 1960)'
              : `Pathet Lao & Gruppo 959 RDV — ${upId === 'LAPH' ? 'Phongsaly' : 'Houaphanh / Sam Neua'} (Dic 1960)`
          );
        }
        if (upId === 'LASV' || upId === 'LASL' || upId === 'LAXE' || upId === 'LAAT' || upId === 'LAKH') {
          return makeResult(
            'LAO',
            `${laoProvLabel} — Regno del Laos (Governo Boun Oum · Espansione Sentiero di Ho Chi Minh, Dic 1960)`,
            `31 Dicembre 1960 (Regno del Laos · Sentiero di Ho Chi Minh): mentre la giunta filo-occidentale di Phoumi Nosavan e del Principe Boun Oum assume il potere a Vientiane dopo la battaglia di dicembre, lungo la fascia orientale laotiana (asse Khammouane–Savannakhet–Salavan–Sekong–Attapeu) proseguono le infiltrazioni nordvietnamite lungo il Sentiero di Ho Chi Minh verso il Vietnam del Sud.${washingtonContext}`,
            'Neutrale',
            'Regno del Laos — Governo Boun Oum / Phoumi Nosavan · Corridoio Sentiero Ho Chi Minh (Dic 1960)'
          );
        }
        if (upId === 'LAVT') {
          return makeResult(
            'LAO',
            `${laoProvLabel} — Regno del Laos (Battaglia di Vientiane 13–16 Dicembre 1960 · PM Principe Boun Oum)`,
            "13 – 31 Dicembre 1960 (Regno del Laos — Battaglia di Vientiane): rovesciato il governo filo-occidentale col golpe del Capitano Kong Le (9 agosto), la crisi culmina nella battaglia d'artiglieria di Vientiane (13–16 dicembre 1960), in cui le truppe di destra del Gen. Phoumi Nosavan (sostenute dagli USA) espellono Kong Le dalla capitale e insediano il Principe Boun Oum sotto Re Savang Vatthana.",
            'Neutrale',
            'Regno del Laos — Re Savang Vatthana & PM Principe Boun Oum (Post Battaglia di Vientiane, Dic 1960)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Re Savang Vatthana & PM Principe Boun Oum — Guerra Civile, Dic 1960)`,
          `31 Dicembre 1960 (Regno del Laos): dopo la battaglia di Vientiane (13–16 dicembre), il governo conservatore del Principe Boun Oum controlla la valle del Mekong ma perde la strategica Piana delle Giare (LAXI) a favore della coalizione tra il Pathet Lao e i neutralisti di Kong Le.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Principe Boun Oum (Dic 1960)'
        );
      }
      if (s >= 36) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH') {
          const isPho = upId === 'LAPH';
          return makeResult(
            'VIE',
            `${laoProvLabel} (${isPho ? 'Phongsaly' : 'Houaphanh / Sam Neua'} — Riconquista Pathet Lao & Gruppo 959 RDV · Ripresa Guerra Civile Laotiana, Mag–Dic 1959)`,
            `31 Dicembre 1959 (Ripresa Guerra Civile Laotiana — Controllo Pathet Lao / RDV): dopo il fallimento a maggio 1959 dell'integrazione del 2° Battaglione Pathet Lao a Plain of Jars e l'arresto del Principe Souphanouvong a Vientiane (28 luglio 1959), il Pathet Lao sostenuto direttamente dal Vietnam del Nord (Gruppo 959 di Hanoi) riapre la guerra civile e riprende il controllo militare di ${isPho ? 'Phongsaly' : 'Houaphanh (Sam Neua)'}.`,
            'Comintern',
            `Pathet Lao & Gruppo 959 RDV — Fronte Nord-Orientale (${isPho ? 'Phongsaly' : 'Houaphanh / Sam Neua'} · Lug–Dic 1959)`
          );
        }
        if (upId === 'LAXI') {
          return makeResult(
            'LAO',
            `${laoProvLabel} (Xiangkhouang / Piana delle Giare — Incursioni Pathet Lao & Scontri Guerra Civile, 1959)`,
            "31 Dicembre 1959 (Regno del Laos — Settore Contestato della Piana delle Giare): in seguito al disarmo fallito di maggio e agli scontri di luglio–agosto 1959, il Pathet Lao appoggiato da Hanoi avvia incursioni armate nella Piana delle Giare (Xiangkhouang) contro l'Esercito Reale Laotiano.",
            'Neutrale',
            'Regno del Laos — Fronte della Piana delle Giare (Xiangkhouang · Incursioni Pathet Lao, Lug–Dic 1959)'
          );
        }
        if (upId === 'LASV' || upId === 'LASL' || upId === 'LAXE' || upId === 'LAAT' || upId === 'LAKH') {
          return makeResult(
            'LAO',
            `${laoProvLabel} — Regno del Laos (Corridoio del Sentiero di Ho Chi Minh · Gruppo 559 RDV, Maggio 1959)`,
            `31 Dicembre 1959 (Regno del Laos · Corridoio del Sentiero di Ho Chi Minh): dal maggio 1959 il Gruppo 559 nordvietnamita apre attraverso la Cordigliera Annamita e il Laos orientale (asse Khammouane–Savannakhet–Salavan–Sekong–Attapeu) le piste logistiche del Sentiero di Ho Chi Minh per rifornire la nascente guerriglia nel Vietnam del Sud.${washingtonContext}`,
            'Neutrale',
            'Regno del Laos — Settore Orientale / Transito Sentiero di Ho Chi Minh (Gruppo 559 · Mag–Dic 1959)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} — Regno del Laos (Re Savang Vatthana · Ripresa Guerra Civile Laotiana, Mag–Dic 1959)`,
          `31 Dicembre 1959 (Regno del Laos): dopo l'arresto di Souphanouvong (28 luglio 1959) e l'ascesa al trono di Re Savang Vatthana (29 ottobre 1959), il governo filo-occidentale di Phoui Sananikone affronta la ripresa su vasta scala della guerra civile laotiana in Phongsaly, Houaphanh e Piana delle Giare.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Re Savang Vatthana & PM Phoui Sananikone (Guerra Civile Laotiana · Dic 1959)'
        );
      }
      if (s >= 35) {
        const upId = cleanId.toUpperCase();
        const isPathetTension = upId === 'LAHO' || upId === 'LAPH';
        const provDetail = upId === 'LAPH'
          ? ' (Phongsaly — Riacutizzazione Tensioni Armate con il Pathet Lao, Dic 1958)'
          : upId === 'LAHO'
          ? ' (Houaphanh / Sam Neua — Riacutizzazione Tensioni Armate con il Pathet Lao, Dic 1958)'
          : '';
        return makeResult(
          'LAO',
          `${laoProvLabel}${provDetail} — Regno del Laos (Governo Filo-Occidentale Phoui Sananikone, Ago–Dic 1958)`,
          isPathetTension
            ? `31 Dicembre 1958 (Regno del Laos — Fine della Coalizione & Ripresa Tensioni Pathet Lao): dopo le elezioni suppletive del maggio 1958 vinte dal fronte Neo Lao Hak Sat e la caduta del governo Souvanna Phouma (luglio), nell'agosto 1958 si insedia il governo di destra filo-occidentale di Phoui Sananikone (che esclude i ministri del Pathet Lao e sospende gli organismi di controllo ONU). A fine 1958 si riaccende la tensione armata con i battaglioni del Pathet Lao di Souphanouvong nelle roccaforti montuose di ${upId === 'LAPH' ? 'Phongsaly' : 'Houaphanh (Sam Neua)'}.`
            : `31 Dicembre 1958 (Regno del Laos — Governo Phoui Sananikone): caduto nel luglio 1958 il gabinetto di unità nazionale di Souvanna Phouma dopo i successi elettorali della sinistra (maggio 1958), dall'agosto 1958 governa Phoui Sananikone con aperto allineamento agli Stati Uniti mentre riprendono gli attriti armati col Pathet Lao in Phongsaly e Houaphanh.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Governo Phoui Sananikone (Ago–Dic 1958 · Tensione Pathet Lao a Phongsaly/Houaphanh)'
        );
      }
      if (s >= 34) {
        const upId = cleanId.toUpperCase();
        const isIntegratedPathet = upId === 'LAHO' || upId === 'LAPH';
        const provDetail = upId === 'LAPH'
          ? ' (Phongsaly — Reintegrata dagli Accordi di Vientiane, Nov 1957)'
          : upId === 'LAHO'
          ? ' (Houaphanh / Sam Neua — Reintegrata dagli Accordi di Vientiane, Nov 1957)'
          : '';
        return makeResult(
          'LAO',
          `${laoProvLabel}${provDetail} — Regno del Laos (Governo di Unità Nazionale · Accordi di Vientiane, Nov 1957)`,
          isIntegratedPathet
            ? `31 Dicembre 1957 (Riunificazione del Laos — Accordi di Vientiane, 2–19 Novembre 1957): il Primo Ministro neutralista Principe Souvanna Phouma e il Principe Souphanouvong firmano gli Accordi di Vientiane; le province di Phongsaly e Houaphanh (Sam Neua), già zone di raggruppamento del Pathet Lao, vengono formalmente reintegrate sotto l'amministrazione del Regno del Laos mentre il Neo Lao Hak Xat entra nel Governo di Unità Nazionale.`
            : `31 Dicembre 1957 (Regno del Laos — Governo di Unità Nazionale & Accordi di Vientiane del Nov 1957): sotto Re Sisavang Vong e il Primo Ministro Principe Souvanna Phouma, gli Accordi di Vientiane (2–19 novembre 1957) sanciscono la politica di neutralità del Laos e la reintegrazione delle province settentrionali di Phongsaly e Houaphanh nel regno unito.${washingtonContext}`,
          'Neutrale',
          'Regno del Laos — Governo di Unità Nazionale Neutralista (PM Principe Souvanna Phouma · Accordi di Vientiane, Nov 1957)'
        );
      }
      if (s >= 32) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH') {
          const isPho = upId === 'LAPH';
          return makeResult(
            'VIE',
            `${laoProvLabel} (${isPho ? 'Phongsaly' : 'Houaphanh / Sam Neua'} — Zona di Raggruppamento del Pathet Lao, Dic 1955)`,
            `31 Dicembre 1955 (Zona di Raggruppamento Pathet Lao — Ginevra 1954): in attesa di accordo politico con Vientiane, le unità del Pathet Lao (Principe Souphanouvong) mantengono il controllo della provincia nord-${isPho ? 'occidentale di Phongsaly' : 'orientale di Houaphanh (Sam Neua)'}, boicottando le elezioni del dicembre 1955.`,
            'Comintern',
            `Zona di Raggruppamento del Pathet Lao (Principe Souphanouvong · ${isPho ? 'Phongsaly' : 'Houaphanh'} · Dic 1955)`
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Sovrano · Ammissione all'ONU del 14 Dicembre 1955)`,
          `31 Dicembre 1955 (Regno del Laos Sovrano e Indipendente · Membro ONU dal 14 Dicembre 1955): sotto Re Sisavang Vong e il governo Katay Don Sasorith, il Regno del Laos consolida la piena statualità internazionale entrando alle Nazioni Unite il 14 dicembre 1955 (Phongsaly e Houaphanh permangono zone di raggruppamento Pathet Lao).${washingtonContext}`,
          'Alleati',
          'Regno del Laos (Re Sisavang Vong · PM Katay Don Sasorith · Membro ONU 14 Dic 1955)'
        );
      }
      if (s >= 31) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO' || upId === 'LAPH') {
          const isPho = upId === 'LAPH';
          return makeResult(
            'VIE',
            `${laoProvLabel} (${isPho ? 'Phongsaly' : 'Houaphanh / Sam Neua'} — Zona di Raggruppamento del Pathet Lao · Accordi di Ginevra 20 Luglio 1954)`,
            `31 Dicembre 1954 (Zona di Raggruppamento Pathet Lao — Ginevra 1954): in base agli Accordi di Ginevra del 20–21 luglio 1954 che pongono fine alla guerra in Indocina, le forze comuniste laotiane del Pathet Lao (Principe Souphanouvong) si concentrano nella provincia nord-${isPho ? 'occidentale di Phongsaly' : 'orientale di Houaphanh (Sam Neua)'} in attesa di futura integrazione politica.`,
            'Comintern',
            `Zona di Raggruppamento del Pathet Lao (Accordi di Ginevra 20 Lug 1954 — Principe Souphanouvong · ${isPho ? 'Phongsaly' : 'Houaphanh'})`
          );
        }
        return makeResult(
          'LAO',
          upId === 'LAKH'
            ? `${laoProvLabel} (Khammouane / Thakhek — 100% Regno del Laos dopo il Ritiro Việt Minh Post-Ginevra, 1954)`
            : `${laoProvLabel} (Regno del Laos — Piena Sovranità & Cessate il Fuoco Post-Ginevra, 1954)`,
          `31 Dicembre 1954 (100% Regno del Laos Sovrano e Indipendente): a seguito degli Accordi di Ginevra del 20–21 luglio 1954 le colonne Việt Minh evacuano completamente il Laos (inclusa Khammouane/Thakhek);${washingtonContext || ' sotto Re Sisavang Vong il Regno del Laos esercita sovranità su tutto il Paese,'} mentre i combattenti Pathet Lao si raggruppano nelle sole due province di Phongsaly e Houaphanh.`,
          'Alleati',
          'Regno del Laos (Piena Indipendenza & Cessate il Fuoco Post-Ginevra · Re Sisavang Vong · PM Katay Don Sasorith)'
        );
      }
      if (s >= 30) {
        const upId = cleanId.toUpperCase();
        if (upId === 'LAHO') {
          return makeResult(
            'VIE',
            `${laoProvLabel} (Houaphanh / Sam Neua — 100% Controllo Pathet Lao & Việt Minh dall'Offensiva dell'Aprile 1953)`,
            "31 Dicembre 1953 (100% Pathet Lao / Việt Minh): invasa nell'aprile 1953 dalle divisioni di Võ Nguyên Giáp insieme al movimento nazionalcomunista laotiano Pathet Lao del Principe Souphanouvong, la provincia nord-orientale di Houaphanh (Sam Neua) resta stabilmente sotto controllo Pathet Lao / RDV quale base politica e militare di confine verso il Tonchino.",
            'Comintern',
            'Pathet Lao (Principe Souphanouvong) & Việt Minh (RDV) — Base Liberata di Sam Neua / Houaphanh (Apr–Dic 1953)'
          );
        }
        if (upId === 'LAPH') {
          return makeResult(
            'VIE',
            `${laoProvLabel} (Phongsaly — Controllo Stabile Pathet Lao & Việt Minh nell'Estremo Nord del Laos, Dic 1953)`,
            "31 Dicembre 1953 (Pathet Lao / Việt Minh): la provincia montuosa settentrionale di Phongsaly (lungo il confine con la RPC e Điện Biên Phủ/Lai Châu) è stabilmente controllata dalle forze congiunte Pathet Lao (Principe Souphanouvong) e Việt Minh sin dalle campagne del 1953.",
            'Comintern',
            'Pathet Lao (Principe Souphanouvong) & Việt Minh (RDV) — Provincia Settentrionale di Phongsaly (Dic 1953)'
          );
        }
        if (upId === 'LAKH') {
          return makeResult(
            'VIE',
            `${laoProvLabel} (Khammouane / Thakhek — Occupata il 25 Dicembre 1953 dalla Colonna Việt Minh & Pathet Lao sul Mekong)`,
            "31 Dicembre 1953 (Offensiva Invernale Việt Minh / Pathet Lao in Laos Centrale): il 25 dicembre 1953 la colonna Việt Minh (325ª Divisione) e il Pathet Lao espugnano Thakhek raggiungendo le sponde del fiume Mekong e tagliando temporaneamente in due le comunicazioni del Regno del Laos (verranno respinti solo nei contrattacchi del gennaio–febbraio 1954).",
            'Comintern',
            'Pathet Lao (Principe Souphanouvong) & Việt Minh (RDV) — Settore Thakhek / Khammouane sul Mekong (25 Dic 1953)'
          );
        }
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Piena Sovranità e Indipendenza dal 22 Ottobre 1953 · Re Sisavang Vong)`,
          `31 Dicembre 1953 (Regno del Laos Sovrano e Indipendente · Trattato di Amicizia e Associazione Franco-Laotiano del 22 Ottobre 1953): sotto Re Sisavang Vong e il Primo Ministro Principe Souvanna Phouma, il Laos ha ottenuto la piena indipendenza nell'Unione Francese.${washingtonContext} Al 31 dicembre 1953 Vientiane, Luang Prabang e il resto del Paese resistono con presidi franco-laotiani mentre Pathet Lao e Việt Minh controllano Sam Neua, Phongsaly e la breccia di Thakhek.`,
          'Alleati',
          'Regno del Laos (Stato Pienamente Sovrano dal 22 Ott 1953 · Re Sisavang Vong · PM Principe Souvanna Phouma)'
        );
      }
      if (s >= 27) {
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Stato Associato Unione Francese, 1951)`,
          `Nel 1951 il Regno del Laos (Re Sisavang Vong, PM Phoui Sananikone) opera nell'ambito dell'Unione Francese dopo gli Accordi di Pau.${washingtonContext} Presidi franco-laotiani contengono i nuclei Neo Lao Issara / Pathet Lao lungo la frontiera nord-orientale.`,
          'Alleati',
          'Regno del Laos (Union Française — Re Sisavang Vong · PM Phoui Sananikone · 1951)'
        );
      }
      if (s >= 26) {
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Stato Associato & Accordi di Pau, Dicembre 1950)`,
          `Al 31 dicembre 1950 il Regno del Laos (Re Sisavang Vong, PM Phoui Sananikone) conclude gli Accordi di Pau (novembre-dicembre 1950) trasferendo al governo laotiano le competenze economiche e fiscali.${washingtonContext} A seguito della caduta francese sulla RC4 vietnamita, i presidi di Sam Neua rafforzano la vigilanza contro le infiltrazioni del Neo Lao Issara / Pathet Lao di Souphanouvong.`,
          'Alleati',
          'Regno del Laos (Union Française — Re Sisavang Vong · Accordi di Pau, Dic 1950)'
        );
      }
      if (s >= 25) {
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Stato Associato & Governo Sananikone, Giugno 1950)`,
          `Al 30 giugno 1950 il Regno del Laos — riconosciuto diplomaticamente da Stati Uniti e Regno Unito il 7 febbraio 1950 — è guidato dal Primo Ministro Phoui Sananikone (in carica dal 27 febbraio 1950 sotto Re Sisavang Vong) ed è presente dal 29 giugno alla Conferenza di Pau per la devoluzione dei servizi economici.${washingtonContext} Lungo il confine nord-orientale di Sam Neua i presidi franco-laotiani contengono i nuclei Việt Minh e i sostenitori del principe Souphanouvong.`,
          'Alleati',
          'Regno del Laos (Union Française — Re Sisavang Vong · PM Phoui Sananikone · Giu 1950)'
        );
      }
      if (s >= 24) {
        return makeResult(
          'LAO',
          `${laoProvLabel} (Regno del Laos — Stato Associato nell'Unione Francese, 19 Luglio 1949)`,
          `Al 31 dicembre 1949, in attuazione della Convenzione Generale Franco-Laotiana del 19 luglio 1949, il Regno del Laos (Re Sisavang Vong, governo del Primo Ministro Principe Boun Oum di Champassak) è Stato Associato nell'Unione Francese con sovranità interna (difesa ed esteri coordinati con la Francia).${washingtonContext} Lungo il confine nord-orientale di Sam Neua restano attivi nuclei Pathet Lao e Việt Minh.`,
          'Alleati',
          'Regno del Laos (Union Française — Re Sisavang Vong · PM Principe Boun Oum · 19 Lug 1949)'
        );
      }
      if (s >= 23) {
        return makeResult(
          'FRA',
          `${laoProvLabel} (Regno del Laos — Unione Francese & Vigilanza Pathet Lao, Giugno 1949)`,
          `Al 30 giugno 1949 il Regno del Laos sotto Re Sisavang Vong e il governo del Primo Ministro Principe Boun Oum procede verso la firma della Convenzione Generale Franco-Laotiana (19 luglio 1949) come Stato Associato nell'Unione Francese (Alto Commissario Léon Pignon).${washingtonContext} Presidi franco-laotiani contengono le prime basi del Pathet Lao / Việt Minh nell'estremo nord-est di Sam Neua.`,
          'Alleati',
          'Union Française — Royaume du Laos (Roi Sisavang Vong · PM Principe Boun Oum · Haut-Commissaire Léon Pignon)'
        );
      }
      if (s >= 22) {
        return makeResult(
          'FRA',
          `${laoProvLabel} (Regno del Laos — Unione Francese & Re Sisavang Vong, Dicembre 1948)`,
          `Al 31 dicembre 1948 il Regno del Laos (monarchia costituzionale sotto Re Sisavang Vong e il governo del Primo Ministro Principe Boun Oum, in carica dal marzo 1948) avvia negoziati con il nuovo Alto Commissario Léon Pignon per ampliare l'autonomia nell'Unione Francese (prima della Convenzione del luglio 1949). Le province di Champassak e Sayaboury restano reintegrate dal Trattato di Washington (novembre 1946).${washingtonContext}`,
          'Alleati',
          'Union Française — Royaume du Laos (Roi Sisavang Vong · PM Principe Boun Oum · Léon Pignon)'
        );
      }
      if (s >= 21) {
        return makeResult(
          'FRA',
          `${laoProvLabel} (Regno del Laos — Unione Francese & Re Sisavang Vong, Giugno 1948)`,
          `Al 30 giugno 1948 il Regno del Laos (monarchia costituzionale unificata sotto Re Sisavang Vong e il governo del Principe Boun Oum di Champassak, nominato il 25 marzo 1948) resta associato all'Unione Francese (Alto Commissario Émile Bollaert) con le province occidentali di Champassak e Sayaboury reintegrate dal Trattato di Washington (1946).${washingtonContext}`,
          'Alleati',
          'Union Française — Royaume du Laos (Roi Sisavang Vong / PM Principe Boun Oum)'
        );
      }
      if (s >= 20) {
        return makeResult(
          'FRA',
          `${laoProvLabel} (Regno del Laos — Unione Francese & Re Sisavang Vong, Dicembre 1947)`,
          `Al 31 dicembre 1947 il Laos è un regno costituzionale associato all'Unione Francese sotto Re Sisavang Vong (Costituzione dell'11 maggio 1947 ed elezioni d'agosto) con il Principe Souvannarath alla guida del governo e le province di Champassak e Sayaboury pienamente reintegrate dal Trattato di Washington del novembre 1946.${washingtonContext}`,
          'Alleati',
          'Union Française — Royaume du Laos (Roi Sisavang Vong / Alto Commissario Émile Bollaert)'
        );
      }
      return makeResult(
        'FRA',
        `${laoProvLabel} (Regno del Laos — Unione Francese & Re Sisavang Vong)`,
        `Al 30 settembre 1947 il Laos costituisce un regno unificato e monarchia costituzionale sotto Re Sisavang Vong (Costituzione del 11 maggio 1947) nell'ambito dell'Unione Francese (Alto Commissario Émile Bollaert), a seguito della retrocessione thailandese di Champassak e Sayaboury con il Trattato di Washington del 17 novembre 1946.${washingtonContext}`,
        'Alleati',
        'Union Française — Royaume du Laos (Roi Sisavang Vong / Résidence Supérieure de France)'
      );
    }

    if (isVietnam) {
      const isNamBoVietMinh = NAM_BO_VIET_MINH_BASTIONS.has(rawId) || NAM_BO_VIET_MINH_BASTIONS.has(cleanId);
      const isCochinchine = !isNamBoVietMinh && (FRENCH_COCHINCHINE.has(rawId) || FRENCH_COCHINCHINE.has(cleanId) || meta?.subRegion === 'Cochinchine');
      const isTonkinDelta = FRENCH_TONKIN_DELTA.has(rawId) || FRENCH_TONKIN_DELTA.has(cleanId);
      const isAnnamCoastPmsi = FRENCH_ANNAM_COAST_PMSI.has(rawId) || FRENCH_ANNAM_COAST_PMSI.has(cleanId);
      const isRC4Corridor = rawId === 'VN04' || rawId === 'VN09' || rawId === 'VN02' || cleanId === 'VN04' || cleanId === 'VN09' || cleanId === 'VN02';
      const isPaysTai = rawId === 'VN01' || rawId === 'VN05' || rawId === 'VN71' || cleanId === 'VN01' || cleanId === 'VN05' || cleanId === 'VN71';
      const isPaysMuong = rawId === 'VN14' || cleanId === 'VN14';
      const isPmsiHighlands =
        rawId === 'VN28' ||
        rawId === 'VN30' ||
        rawId === 'VN33' ||
        rawId === 'VN35' ||
        rawId === 'VN72' ||
        cleanId === 'VN28' ||
        cleanId === 'VN30' ||
        cleanId === 'VN33' ||
        cleanId === 'VN35' ||
        cleanId === 'VN72';
      if (s >= 32) {
        const upRaw = rawId.toUpperCase();
        const upClean = cleanId.toUpperCase();
        const NORTH_ALL_IDS = new Set([
          'VNHP', 'VN16', 'VN13', 'VN25_N', 'VN25N',
          'VNHN', 'VN17', 'VN71', 'VN01', 'VN02', 'VN03', 'VN04', 'VN05', 'VN06', 'VN07', 'VN09',
          'VN14', 'VN18', 'VN20', 'VN21', 'VN22', 'VN23', 'VN24', 'VN53', 'VN54', 'VN56',
          'VN61', 'VN63', 'VN66', 'VN67', 'VN68', 'VN69', 'VN70',
        ]);
        if (s >= 66) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Repubblica Socialista del Vietnam (Ritiro Completo dalla Cambogia 26 Set 1989 · VIE_1955)'
              : isSaigon
              ? 'Città di Ho Chi Minh — Repubblica Socialista del Vietnam (Riforme Đổi Mới · 1989)'
              : `${locName} — Repubblica Socialista del Vietnam (Ritiro Totale Cambogia 26 Set 1989 · VIE_1955)`,
            `26 Settembre – 31 Dicembre 1989 (${locName} — Repubblica Socialista del Vietnam): il 26 settembre 1989 Hanoi completa il ritiro totale dell'Esercito Popolare del Vietnam dalla Cambogia dopo quasi undici anni di occupazione, mentre proseguono le riforme economiche Đổi Mới (Segr. Gen. Nguyễn Văn Linh · PM Đỗ Mười).`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Segr. Gen. Nguyễn Văn Linh · PM Đỗ Mười · Ritiro Cambogia 26 Set 1989)`
          );
        }
        if (s >= 65) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isSpratlyCoast = upRaw === 'VN34' || upClean === 'VN34' || upRaw === 'VN56' || upClean === 'VN56';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Repubblica Socialista del Vietnam (Scontro Navale Spratly 14 Mar · Ritiro Parziale da Cambogia 1988 · VIE_1955)'
              : isSaigon
              ? 'Città di Ho Chi Minh (Thành phố Hồ Chí Minh) — Repubblica Socialista del Vietnam (Riforme Đổi Mới · 1988)'
              : isSpratlyCoast
              ? `${locName} — Base Navale di Cam Ranh & Fronte Isole Spratly (Scontro Johnson South Reef 14 Mar 1988 · VIE_1955)`
              : `${locName} — Repubblica Socialista del Vietnam (Riforme Đổi Mới · Ritiro Parziale RPK 1988 · VIE_1955)`,
            isSpratlyCoast
              ? `14 Marzo – 31 Dicembre 1988 (${locName} — Fronte Marittimo delle Isole Spratly): il 14 marzo 1988 la Marina vietnamita e la Marina cinese dell'EPL si scontrano alla barriera di Johnson South Reef (Gạc Ma, 64 marinai vietnamiti caduti), con la perdita di diversi scogli dell'arcipelago delle Spratly a favore di Pechino mentre prosegue la concessione sovietica a Cam Ranh.`
              : `14 Marzo – 31 Dicembre 1988 (${locName} — Repubblica Socialista del Vietnam): sotto la guida di Nguyễn Văn Linh (Đổi Mới · crisi alimentare risolta gradualmente; PM Đỗ Mười dal 22 giugno 1988), Hanoi subisce lo scontro navale cino-vietnamita di Johnson South Reef nelle Spratly (14 marzo 1988) e ritira 50.000 truppe e il quartier generale dalla Cambogia tra maggio e dicembre 1988 (evacuazione completa prevista solo nel settembre 1989).`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Segr. Gen. Nguyễn Văn Linh · PM Đỗ Mười Giu 1988 · VIE_1955)`
          );
        }
        if (s >= 63) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Repubblica Socialista del Vietnam (VI Congresso PCV · Riforme Đổi Mới · Nguyễn Văn Linh)'
              : isSaigon
              ? 'Città di Ho Chi Minh (Thành phố Hồ Chí Minh) — Repubblica Socialista del Vietnam (Đổi Mới Dic 1986)'
              : `${locName} — Repubblica Socialista del Vietnam (Đổi Mới · Presidio RPK Cambogia · VIE_1955)`,
            `10 Luglio / 15–18 Dicembre 1986 (${locName} — Repubblica Socialista del Vietnam): dopo la morte dello storico Segretario Generale Lê Duẩn (10 lug) e il breve interregno di Trường Chinh, il VI Congresso del Partito Comunista del Vietnam (15–18 dic) elegge il riformista Nguyễn Văn Linh e lancia la svolta economica di rinnovamento Đổi Mới (mantenendo truppe in Cambogia RPK).`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Nguyễn Văn Linh · VI Congresso Đổi Mới Dic 1986 · VIE_1955)`
          );
        }
        if (s >= 56) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isSinoVietFront =
            upRaw === 'VN01' || upClean === 'VN01' ||
            upRaw === 'VN02' || upClean === 'VN02' ||
            upRaw === 'VN03' || upClean === 'VN03' ||
            upRaw === 'VN04' || upClean === 'VN04' ||
            upRaw === 'VN09' || upClean === 'VN09' ||
            upRaw === 'VN13' || upClean === 'VN13';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Capitale Repubblica Socialista del Vietnam (Post-Guerra Sino-Vietnamita Feb–Mar 1979)'
              : isSaigon
              ? 'Città di Ho Chi Minh (Thành phố Hồ Chí Minh) — Repubblica Socialista del Vietnam (Dic 1979)'
              : isSinoVietFront
              ? `${locName} — Confine Settentrionale Vietnam–Cina (Teatro Guerra Feb–Mar 1979 · Confine Intatto VIE)`
              : `${locName} — Repubblica Socialista del Vietnam (Controllo RPK in Cambogia · VIE_1955)`,
            isSinoVietFront
              ? `17 Febbraio – 16 Marzo / 31 Dicembre 1979 (${locName} — Frontiera Sino-Vietnamita): teatro dell'invasione punitiva della Repubblica Popolare Cinese (17 feb – 16 mar 1979; battaglie di Lạng Sơn, Cao Bằng e Lào Cai) al termine della quale l'EPL si ritira oltre frontiera lasciando il 100% del territorio e il confine internazionale invariati sotto controllo del Vietnam (massima allerta militare al 31 dic 1979).`
              : `1979 (${locName} — Repubblica Socialista del Vietnam): dopo aver rovesciato i Khmer Rossi a Phnom Penh (7 gen) e respinto l'invasione cinese nel nord (feb–mar 1979), il Vietnam di Lê Duẩn e Phạm Văn Đồng mantiene guarnigioni in Cambogia (RPK) e nel Laos (VIE_1955).`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Repubblica Socialista del Vietnam · Post-Guerra Sino-Vietnamita 1979 · VIE_1955)`
          );
        }
        if (s >= 55) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Capitale della Repubblica Socialista del Vietnam (Invasione Cambogia 25 Dic 1978)'
              : isSaigon
              ? 'Città di Ho Chi Minh (Thành phố Hồ Chí Minh) — Repubblica Socialista del Vietnam (Dic 1978)'
              : `${locName} — Repubblica Socialista del Vietnam (Offensiva in Cambogia · Pre-Guerra con Pechino 1979)`,
            `25 – 31 Dicembre 1978 (${locName} — Repubblica Socialista del Vietnam): dopo il Trattato d'Amicizia con l'URSS (3 nov 1978) e la nascita del FUNSK, il 25 dicembre il Vietnam lancia l'invasione su vasta scala della Kampuchea Democratica occupando Kratié (30 dic) e le province orientali alla vigilia della presa di Phnom Penh del 7 gennaio 1979 (la Guerra Sino-Vietnamita scoppierà solo il 17 febbraio 1979).`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Repubblica Socialista del Vietnam · Offensiva Cambogia Dic 1978 · VIE_1955)`
          );
        }
        if (s >= 54) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isBorderClash =
            upRaw === 'VN44' || upClean === 'VN44' ||
            upRaw === 'VN45' || upClean === 'VN45' ||
            upRaw === 'VN37' || upClean === 'VN37' ||
            upRaw === 'VN47' || upClean === 'VN47' ||
            upRaw === 'VN58' || upClean === 'VN58';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Capitale della Repubblica Socialista del Vietnam (ONU 20 Set · Scontri Cambogia Dic 1977)'
              : isSaigon
              ? 'Città di Ho Chi Minh (Thành phố Hồ Chí Minh) — Repubblica Socialista del Vietnam (Dic 1977)'
              : isBorderClash
              ? `${locName} — Confine Vietnam–Cambogia (Incursioni Khmer Rossi Apr–Dic 1977 · VIE)`
              : `${locName} — Repubblica Socialista del Vietnam (ONU 20 Set 1977 · VIE_1955)`,
            isBorderClash
              ? `Aprile – 31 Dicembre 1977 (${locName} — Frontiera Cambogiana): la provincia subisce ripetuti attacchi e massacri di civili da parte dei Khmer Rossi; a dicembre 1977 l'Esercito Popolare Vietnamita lancia un'offensiva punitiva verso Svay Rieng e il 31 dicembre la Kampuchea Democratica rompe le relazioni con Hanoi (pre-invasione totale del dic 1978).`
              : `1977 (${locName} — Repubblica Socialista del Vietnam): ammessa alle Nazioni Unite il 20 settembre 1977 (148°–149° membro), la RSV di Tôn Đức Thắng, Lê Duẩn e Phạm Văn Đồng fronteggia le incursioni di confine della Kampuchea Democratica fino alla rottura diplomatica del 31 dicembre 1977 (VIE_1955).`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Repubblica Socialista del Vietnam · ONU 20 Set 1977 · VIE_1955)`
          );
        }
        if (s >= 53) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const locName = getIndochinaLocalName(meta, rawId);
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội — Capitale della Repubblica Socialista del Vietnam (Riunificata 2 Lug 1976)'
              : isSaigon
              ? 'Città di Ho Chi Minh (Thành phố Hồ Chí Minh, ex Saigon) — Repubblica Socialista del Vietnam (2 Lug 1976)'
              : `${locName} — Repubblica Socialista del Vietnam (100% Riunificata · 2 Lug 1976)`,
            isSaigon
              ? "2 Luglio – 31 Dicembre 1976 (Città di Ho Chi Minh — Repubblica Socialista del Vietnam): dopo le elezioni dell'Assemblea Nazionale del 25 aprile 1976, il 2 luglio 1976 il Nord e il Sud si fondono nella Repubblica Socialista del Vietnam abolendo il confine amministrativo al 17° parallelo e la bandiera del GRP (SVN_1975). Saigon è ridenominata ufficialmente Città di Ho Chi Minh sotto l'unica bandiera rossa con stella d'oro (VIE_1955)."
              : `2 Luglio – 31 Dicembre 1976 (${locName} — Repubblica Socialista del Vietnam): abolita il 2 luglio 1976 la linea di demarcazione al 17° parallelo tra RDV e GRP; l'intero Paese è unificato sotto Hanoi (Pres. Tôn Đức Thắng, Segretario Gen. Lê Duẩn, PM Phạm Văn Đồng) con l'unica bandiera nazionale VIE_1955.`,
            'Comintern',
            `Cộng hòa Xã hội chủ nghĩa Việt Nam (Repubblica Socialista del Vietnam · 2 Lug 1976 · VIE_1955)`
          );
        }
        if (s >= 52) {
          if (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean)) {
            const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
            return makeResult(
              'VIE',
              isHanoi
                ? 'Hà Nội — Repubblica Democratica del Vietnam (Vietnam del Nord · Controllo Effettivo su Tutto il Paese Dic 1975)'
                : `${getIndochinaLocalName(meta, rawId)} — Repubblica Democratica del Vietnam (Nord 17° Parallelo · Dic 1975)`,
              "30 Aprile – 31 Dicembre 1975 (Repubblica Democratica del Vietnam — Vietnam del Nord): dopo la vittoria totale del 30 aprile 1975 a Saigon, Hanoi guida di fatto l'intero Paese mantenendo ancora formalmente distinto il confine amministrativo al 17° parallelo con il Governo Rivoluzionario Provvisorio del Sud (GRP) fino alla riunificazione ufficiale nella Repubblica Socialista del Vietnam del 2 luglio 1976.",
              'Comintern',
              `Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Lê Duẩn / Tôn Đức Thắng · Pre-Riunificazione Lug 1976)`
            );
          }
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          return makeResult(
            'SVN',
            isSaigon
              ? 'Città di Ho Chi Minh (ex Saigon) — Governo Rivoluzionario Provvisorio del Vietnam del Sud (GRP · 30 Apr 1975)'
              : `${getIndochinaLocalName(meta, rawId)} — Governo Rivoluzionario Provvisorio del Vietnam del Sud (GRP · 100% Sud 17° Parallelo)`,
            isSaigon
              ? "30 Aprile – 31 Dicembre 1975 (Città di Ho Chi Minh / Saigon — GRP): il 30 aprile 1975 le forze dell'Esercito Popolare Nordvietnamita (NVA) e del Viet Cong conquistano Saigon ponendo fine alla Repubblica del Vietnam; la città viene ridenominata Città di Ho Chi Minh sotto il Governo Rivoluzionario Provvisorio (GRP · bandiera SVN_1975, controllo effettivo di Hanoi; riunificazione formale solo il 2 luglio 1976)."
              : `30 Aprile – 31 Dicembre 1975 (${getIndochinaLocalName(meta, rawId)} — GRP del Vietnam del Sud): rimossa al 100% la ex Repubblica del Vietnam dal 30 aprile 1975; tutta la metà meridionale a sud del 17° parallelo è amministrata dal Governo Rivoluzionario Provvisorio (GRP · bandiera SVN_1975) sotto controllo di Hanoi fino alla riunificazione formale del 2 luglio 1976.`,
            'Comintern',
            `Cộng hòa Miền Nam Việt Nam (GRP / PRG · Pres. Huỳnh Tấn Phát · Sotto Controllo RDV · SVN_1975)`
          );
        }
        if (s >= 50 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean) || upRaw === 'VN25_S' || upClean === 'VN25S' || upRaw === 'VN25' || upClean === 'VN25')) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isHaiphong = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          const isQuangTriSouth = upRaw === 'VN25_S' || upClean === 'VN25S' || upRaw === 'VN25' || upClean === 'VN25';
          const sectorDesc = isHanoi
            ? 'Hà Nội (RDV — Post-Accordi di Pace di Parigi 27 Gen 1973 & Operazione Homecoming)'
            : isHaiphong
            ? 'Hải Phòng (Porto RDV — Sminamento USA End Sweep & Riapertura Post-Parigi 1973)'
            : isQuangTriSouth
            ? 'Quảng Trị Nord / Đông Hà (Sede Provvisoria GRP / Zone Liberate RDV Post-Accordi di Parigi 1973)'
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Post-Accordi di Parigi 1973)`;
          const sectorNote = isQuangTriSouth
            ? "27 Gennaio – 31 Dicembre 1973 (Quảng Trị Nord / Đông Hà — GRP / PRG): gli Accordi di Pace di Parigi (27 gen 1973) congelano il controllo nordvietnamita/GRP su Quảng Trị settentrionale; nel settembre 1973 Đông Hà e Cam Lộ ospitano la sede amministrativa del Governo Rivoluzionario Provvisorio del Vietnam del Sud (PRG) visitata da Fidel Castro."
            : isHanoi || isHaiphong
            ? "27 Gennaio / 29 Marzo – 31 Dicembre 1973 (Vietnam del Nord — Accordi di Parigi): dopo la firma degli Accordi di Pace di Parigi (27 gen 1973) cessano tutti i bombardamenti USA, i prigionieri americani rientrano con Operazione Homecoming (feb–mar) e la US Navy smina il porto di Hải Phòng (Operazione End Sweep, completata nel lug 1973)."
            : "31 Dicembre 1973 (Repubblica Democratica del Vietnam): completato il ritiro militare USA dal Vietnam del Sud (29 mar 1973), Hanoi consolida la ricostruzione a nord del 17° parallelo sostenendo le sacche a pelle di leopardo del GRP nel Sud.";
          return makeResult(
            'VIE',
            sectorDesc,
            sectorNote,
            'Comintern',
            isQuangTriSouth
              ? 'Governo Rivoluzionario Provvisorio (GRP / PRG) — Sede Đông Hà / Quảng Trị Nord (Post-Parigi 1973)'
              : isHanoi || isHaiphong
              ? `Việt Nam Dân chủ Cộng hòa — ${isHanoi ? 'Hà Nội' : 'Hải Phòng'} (Post-Accordi di Parigi · Sminamento 1973)`
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Lê Duẩn · Tôn Đức Thắng · Dic 1973)'
          );
        }
        if (s >= 49 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean) || upRaw === 'VN25_S' || upClean === 'VN25S' || upRaw === 'VN25' || upClean === 'VN25')) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isHaiphong = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          const isQuangTriSouth = upRaw === 'VN25_S' || upClean === 'VN25S' || upRaw === 'VN25' || upClean === 'VN25';
          const sectorDesc = isHanoi
            ? 'Hà Nội (RDV — Bombardamenti USA Operazione Linebacker II, 18–29 Dic 1972)'
            : isHaiphong
            ? 'Hải Phòng (Porto RDV — Minamento Navale Operazione Pocket Money & Linebacker II 1972)'
            : isQuangTriSouth
            ? 'Quảng Trị Nord / Đông Hà & Khe Sanh (Controllo NVA / GRP dopo l’Offensiva di Pasqua 1972)'
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Linebacker II & Stasi Negoziati Dic 1972)`;
          const sectorNote = isQuangTriSouth
            ? "Maggio – 31 Dicembre 1972 (Quảng Trị Nord — Offensiva di Pasqua): durante l'Offensiva di Pasqua (30 mar–ott 1972) l'Esercito Popolare Vietnamita (NVA) oltrepassa la DMZ del 17° parallelo travolgendo Đông Hà, Camp Carroll e la provincia di Quảng Trị; nonostante la riconquista sudvietnamita delle rovine della Cittadella di Quảng Trị città (16 set), tutta la metà settentrionale della provincia con Đông Hà e Khe Sanh resta stabilmente sotto controllo militare RDV/GRP al 31 dicembre 1972."
            : isHanoi || isHaiphong
            ? "18–29 Dicembre – 31 Dicembre 1972 (Vietnam del Nord — Operazione Linebacker II & Stasi di Parigi): dopo la rottura dei colloqui di Parigi tra Henry Kissinger e Lê Đức Thọ (13 dic), i B-52 e i cacciabombardieri USA conducono dal 18 al 29 dicembre i bombardamenti di Natale su Hà Nội e sul porto già minato di Hải Phòng (Operazione Pocket Money dal maggio 1972); il 30 dicembre Washington sospende i raid a nord del 20° parallelo per riprendere i negoziati nel gennaio 1973 (nessun accordo di pace firmato nel 1972)."
            : "31 Dicembre 1972 (Repubblica Democratica del Vietnam): mentre il porto di Hải Phòng è bloccato dalle mine USA da maggio e l'Operazione Linebacker II si conclude il 29–30 dicembre senza che siano ancora firmati gli Accordi di Parigi, le divisioni NVA consolidano le nuove zone liberate nel Vietnam del Sud dopo l'Offensiva di Pasqua.";
          return makeResult(
            'VIE',
            sectorDesc,
            sectorNote,
            'Comintern',
            isQuangTriSouth
              ? 'Governo Rivoluzionario Provvisorio (GRP) / Comando NVA — Settore Quảng Trị Nord & Đông Hà (Dic 1972)'
              : isHanoi || isHaiphong
              ? `Việt Nam Dân chủ Cộng hòa — ${isHanoi ? 'Hà Nội' : 'Hải Phòng'} (Difesa Aerea SAM-2 · Post-Linebacker II 30 Dic 1972)`
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Lê Duẩn · Tôn Đức Thắng · Dic 1972)'
          );
        }
        if (s >= 47 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean))) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isHaiphong = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          const sectorDesc = isHanoi
            ? 'Hà Nội (RDV — Offensiva Campagna X in Cambogia & Sostegno GRUNK 1970)'
            : isHaiphong
            ? 'Hải Phòng (Porto RDV — Rifornimenti Sovietici/Cinesi & Logistica Indocina 1970)'
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Guerra d'Indocina 1970)`;
          return makeResult(
            'VIE',
            sectorDesc,
            "31 Dicembre 1970 (Vietnam del Nord — RDV): dopo la caduta di Sihanouk a Phnom Penh (18 marzo), la RDV (Lê Duẩn · Võ Nguyên Giáp · Pres. Tôn Đức Thắng) lancia la *Campagna X* nella Cambogia nord-orientale e riorganizza la rete logistica del Sentiero di Ho Chi Minh lungo la Cambogia orientale (`GRUNK`) e il Laos meridionale per sostenere il Viet Cong nonostante l'incursione USA/ARVN di aprile–luglio.",
            'Comintern',
            isHanoi || isHaiphong
              ? `Việt Nam Dân chủ Cộng hòa — ${isHanoi ? 'Hà Nội' : 'Hải Phòng'} (Lê Duẩn · Riorganizzazione Logistica Cambogia/Laos 1970)`
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Lê Duẩn · Tôn Đức Thắng · Dic 1970)'
          );
        }
        if (s >= 46 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean))) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isHaiphong = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          const sectorDesc = isHanoi
            ? 'Hà Nội (RDV — Morte di Hồ Chí Minh 2 Set 1969 · Direzione Collettiva Lê Duẩn / Tôn Đức Thắng)'
            : isHaiphong
            ? 'Hải Phòng (Porto RDV — Rifornimenti Sovietici/Cinesi & Post-Rolling Thunder 1969)'
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Post-Hồ Chí Minh 1969)`;
          return makeResult(
            'VIE',
            sectorDesc,
            "2 Settembre – 31 Dicembre 1969 (Vietnam del Nord — Morte di Hồ Chí Minh): il 2 settembre 1969 muore ad Hà Nội il Presidente Hồ Chí Minh (gli succede alla Presidenza Tôn Đức Thắng, con il Segretario Generale Lê Duẩn al vertice effettivo del Politburo); mentre proseguono i colloqui di Parigi, la RDV sostiene logisticamente il nuovo Governo Rivoluzionario Provvisorio (GRP/PRG) in Vietnam del Sud.",
            'Comintern',
            isHanoi || isHaiphong
              ? `Việt Nam Dân chủ Cộng hòa — ${isHanoi ? 'Hà Nội' : 'Hải Phòng'} (Pres. Tôn Đức Thắng · Lê Duẩn · Post-Hồ Chí Minh 2 Set 1969)`
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Pres. Tôn Đức Thắng · Lê Duẩn · Dic 1969)'
          );
        }
        if (s >= 45 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean))) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isHaiphong = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          const sectorDesc = isHanoi
            ? 'Hà Nội (100% RDV — Cessazione Totale dei Bombardamenti USA dal 1° Nov 1968 & Negoziati di Parigi)'
            : isHaiphong
            ? 'Hải Phòng (Porto RDV — Fine dell\'Operazione Rolling Thunder 1° Nov 1968 · Flotta Mercantile Internazionale)'
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Sospensione Totale Rolling Thunder, 1° Nov 1968)`;
          return makeResult(
            'VIE',
            sectorDesc,
            "1° Novembre – 31 Dicembre 1968 (100% Vietnam del Nord — Fine di Rolling Thunder): dopo la sospensione parziale a nord del 20° parallelo (31 mar) e l'avvio dei colloqui preliminari di Parigi (10 mag), il Presidente USA Lyndon B. Johnson ordina dal 1° novembre 1968 la cessazione totale di tutti i bombardamenti aerei, navali e d'artiglieria sul territorio della RDV (Hồ Chí Minh · Võ Nguyên Giáp).",
            'Comintern',
            isHanoi || isHaiphong
              ? `Việt Nam Dân chủ Cộng hòa — ${isHanoi ? 'Hà Nội' : 'Hải Phòng'} (Tregua Bombardamenti USA 1° Nov 1968)`
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Stop Bombardamenti USA 1° Nov 1968 · Parigi)'
          );
        }
        if (s >= 43 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean))) {
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isHaiphong = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          const sectorDesc = isHanoi
            ? 'Hà Nội (Capitale RDV — Incursioni USA Depositi Carburante POL dal 29 Giu 1966 & Difesa Aerea SA-2)'
            : isHaiphong
            ? 'Hải Phòng (Porto RDV — Bombardamenti USA Depositi Petroliferi POL dal 29 Giu 1966 · Rolling Thunder)'
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Escalation Rolling Thunder 1966)`;
          return makeResult(
            'VIE',
            sectorDesc,
            "29 Giugno – 31 Dicembre 1966 (Vietnam del Nord — Escalation Rolling Thunder): dal 29 giugno 1966 l'aviazione e la marina USA estendono i bombardamenti *Rolling Thunder* ai grandi depositi petroliferi (POL) alla periferia di Hà Nội e Hải Phòng, fronteggiati dalle batterie antiaeree e dai missili sovietici SA-2 della RDV (Hồ Chí Minh · Võ Nguyên Giáp).",
            'Comintern',
            isHanoi || isHaiphong
              ? `Việt Nam Dân chủ Cộng hòa — ${isHanoi ? 'Hà Nội' : 'Hải Phòng'} (Attacchi POL 29 Giu 1966 · SA-2)`
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Campagna Rolling Thunder 1966)'
          );
        }
        if (s >= 42 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean))) {
          const isRollingThunderCorridor =
            upRaw === 'VN13' || upClean === 'VN13' ||
            upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16' ||
            upRaw === 'VN21' || upClean === 'VN21' ||
            upRaw === 'VN22' || upClean === 'VN22' ||
            upRaw === 'VN23' || upClean === 'VN23' ||
            upRaw === 'VN24' || upClean === 'VN24' ||
            upRaw === 'VN25_N' || upClean === 'VN25N';
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          const isThanhHoa = upRaw === 'VN21' || upClean === 'VN21';
          const sectorDesc = isHanoi
            ? 'Hà Nội (Capitale RDV — Difesa Aerea Integrata & Missili SAM SA-2 · Campagna Rolling Thunder 1965)'
            : isThanhHoa
            ? `${getIndochinaLocalName(meta, rawId)} — Vietnam del Nord (Ponte di Hàm Rồng / Thanh Hóa · Obiettivo Operazione Rolling Thunder 1965)`
            : isRollingThunderCorridor
            ? `${getIndochinaLocalName(meta, rawId)} — Vietnam del Nord (Corridoio Bombardamenti USA «Rolling Thunder» dal 2 Mar 1965)`
            : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Mobilitazione Bellica 1965)`;
          return makeResult(
            'VIE',
            sectorDesc,
            "2 Marzo – 31 Dicembre 1965 (Vietnam del Nord — Operazione Rolling Thunder): il 2 marzo 1965 l'USAF e la US Navy danno inizio ai bombardamenti sistematici *Operation Rolling Thunder* sulle vie di comunicazione e infrastrutture di Vĩnh Linh, Quảng Bình, Hà Tĩnh, Nghệ An, Thanh Hóa (epici combattimenti aerei intorno al Ponte del Drago / Hàm Rồng dal 3–4 aprile), Hải Phòng e Quảng Ninh, mentre attorno a Hà Nội vengono schierate batterie antiaeree e missili terra-aria sovietici SA-2 Guideline (prima batteria operativa da luglio 1965).",
            'Comintern',
            isHanoi
              ? 'Việt Nam Dân chủ Cộng hòa — Capitale Hà Nội (Pres. Hồ Chí Minh · Gen. Võ Nguyên Giáp · Difesa Aerea SA-2 1965)'
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Campagna Aerea USA Rolling Thunder dal 2 Mar 1965)'
          );
        }
        if (s >= 41 && (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean))) {
          const isTonkinTargets =
            upRaw === 'VNHP' || upClean === 'VNHP' ||
            upRaw === 'VN13' || upClean === 'VN13' ||
            upRaw === 'VN16' || upClean === 'VN16' ||
            upRaw === 'VN21' || upClean === 'VN21' ||
            upRaw === 'VN22' || upClean === 'VN22' ||
            upRaw === 'VN23' || upClean === 'VN23' ||
            upRaw === 'VN24' || upClean === 'VN24' ||
            upRaw === 'VN25_N' || upClean === 'VN25N';
          const isHanoi = upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17';
          return makeResult(
            'VIE',
            isHanoi
              ? 'Hà Nội (Capitale della Repubblica Democratica del Vietnam — Post-Golfo del Tonchino Ago 1964)'
              : isTonkinTargets
              ? `${getIndochinaLocalName(meta, rawId)} — Vietnam del Nord (Incidenti Golfo del Tonchino 2–4 Ago & Raid USA «Pierce Arrow» 5 Ago 1964)`
              : `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam — Mobilitazione Post-Tonchino 1964)`,
            "2–5 Agosto – 31 Dicembre 1964 (Vietnam del Nord — Golfo del Tonchino & Operazione Pierce Arrow): in seguito agli incidenti nel Golfo del Tonchino (2 e 4 agosto, cacciatorpediniere USS Maddox e Turner Joy), il 5 agosto 1964 i cacciabombardieri imbarcati della Settima Flotta USA lanciano l'Operazione Pierce Arrow colpendo le basi navali nordvietnamite di Hồng Gai, Lộc Chao, Phúc Lợi, Quảng Khê e i depositi petroliferi di Vinh (prima della campagna continua Rolling Thunder del marzo 1965).",
            'Comintern',
            isHanoi
              ? 'Việt Nam Dân chủ Cộng hòa — Capitale Hà Nội (Pres. Hồ Chí Minh · Gen. Võ Nguyên Giáp · Post-Tonchino 1964)'
              : 'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Raid USA «Pierce Arrow» Ago 1964 · Pre-Rolling Thunder 1965)'
          );
        }
        if (upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16' || upRaw === 'VN13' || upClean === 'VN13') {
          const isHp = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          return makeResult(
            'VIE',
            isHp
              ? 'Hải Phòng (100% Repubblica Democratica del Vietnam — Evacuazione Francese Completata il 16 Maggio 1955)'
              : 'Quảng Ninh / Hồng Gai (100% Repubblica Democratica del Vietnam — Fine Enclave 300 Giorni, 16 Maggio 1955)',
            "31 Dicembre 1955 (100% Vietnam del Nord — RDV): tra il 13 e il 16 maggio 1955, alla scadenza del termine dei 300 giorni fissato dagli Accordi di Ginevra, le ultime truppe dell'Unione Francese completano l'imbarco da Hải Phòng e dalla baia di Hạ Long (Quảng Ninh), eliminando l'ultima enclave meridionale/francese dal Tonchino e consegnando il 100% del territorio a nord del 17° parallelo alla Repubblica Democratica del Vietnam (nuova bandiera con stella dai raggi dritti dal 30 novembre 1955).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — 100% Nord 17° Parallelo dopo Sgombero Hải Phòng 16 Mag 1955)'
          );
        }
        if (NORTH_ALL_IDS.has(upRaw) || NORTH_ALL_IDS.has(upClean)) {
          if (upRaw === 'VN25_N' || upClean === 'VN25N') {
            return makeResult(
              'VIE',
              'Quảng Trị Settentrionale / Vĩnh Linh (100% Repubblica Democratica del Vietnam — Nord 17° Parallelo DMZ, Dic 1955)',
              "31 Dicembre 1955 (100% Vietnam del Nord — RDV): distretto speciale di Vĩnh Linh a nord della DMZ del fiume Bến Hải (17° parallelo); il 30 novembre 1955 entra in vigore la bandiera RDV con stella gialla a cinque punte dai bordi perfettamente dritti.",
              'Comintern',
              'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Settore Vĩnh Linh · Nuova Bandiera 30 Nov 1955)'
            );
          }
          if (upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17') {
            return makeResult(
              'VIE',
              'Hà Nội (Capitale della Repubblica Democratica del Vietnam — 100% Nord 17° Parallelo & Nuova Bandiera 30 Nov 1955)',
              "31 Dicembre 1955 (Capitale del Vietnam del Nord — RDV): completato il controllo del 100% del Nord dopo lo sgombero francese di Hải Phòng (16 maggio 1955) e nominato Phạm Văn Đồng Primo Ministro (20 settembre), il 30 novembre 1955 la RDV aggiorna ufficialmente il disegno geometrico della bandiera nazionale (stella dorata a raggi dritti e spigolosi su campo rosso, Flag_of_Vietnam.svg).",
              'Comintern',
              'Việt Nam Dân chủ Cộng hòa — Capitale Hà Nội (Pres. Hồ Chí Minh · PM Phạm Văn Đồng · Bandiera 30 Nov 1955)'
            );
          }
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, rawId)} (100% Repubblica Democratica del Vietnam / Vietnam del Nord, Dic 1955)`,
            "31 Dicembre 1955 (100% Vietnam del Nord — RDV): con l'evacuazione francese di Hải Phòng completata il 16 maggio 1955, il 100% delle province a nord del 17° parallelo è amministrato dalla Repubblica Democratica del Vietnam (Pres. Hồ Chí Minh, PM Phạm Văn Đồng; nuova bandiera con stella a raggi dritti dal 30 novembre 1955).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Pres. Hồ Chí Minh · PM Phạm Văn Đồng · Nuova Bandiera 30 Nov 1955)'
          );
        }
      if (s >= 51) {
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isKonTum = upRaw === 'VN28' || upClean === 'VN28';
          const isBinhDinh = upRaw === 'VN31' || upClean === 'VN31';
          const isBinhPhuoc = upRaw === 'VN58' || upClean === 'VN58';
          if (isBinhPhuoc) {
            return makeResult(
              'VIE',
              'Bình Phước / Lộc Ninh & Offensiva su Phước Long (Đồng Xoài 26 Dic · Assedio Phước Bình Dic 1974)',
              "13 – 31 Dicembre 1974 (Campagna di Phước Long — NVA & Viet Cong vs ARVN): il 13 dicembre l'esercito nordvietnamita (NVA) e il Viet Cong lanciano l'offensiva nella provincia di Phước Long / Bình Phước partendo da Lộc Ninh; espugnano Đồng Xoài il 26 dicembre e stringono d'assedio il capoluogo Phước Bình (che cadrà il 6 gennaio 1975 confermando l'inazione militare statunitense).",
              'Comintern',
              'NVA / GRP — Campagna di Phước Long (Đồng Xoài 26 Dic · Assedio Phước Bình · Dic 1974)'
            );
          }
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Crisi dell'ARVN & Assedio NVA di Phước Long Dic 1974 · Pre-Apr 1975)`,
              "31 Dicembre 1974 (Vietnam del Sud · Saigon — Repubblica del Vietnam ancora in piedi prima del 1975): priva di supporto aereo e terrestre americano e con aiuti dimezzati dopo le dimissioni di Nixon, la Repubblica del Vietnam di Nguyễn Văn Thiệu conserva Saigon e i centri principali mentre l'offensiva NVA stringe d'assedio Phước Bình.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Pres. Nguyễn Văn Thiệu · Vigilia Caduta Phước Bình · Dic 1974)'
            );
          }
          if (isKonTum || isBinhDinh || isHue) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Fronte Assediato sugli Altopiani & Costa · Dic 1974)`,
              "31 Dicembre 1974 (Repubblica del Vietnam): l'ARVN difende i capoluoghi provinciali contro le divisioni NVA/GRP consolidate negli Altopiani Centrali e lungo la costa, senza alcuna reazione militare USA nonostante l'offensiva di Phước Long.",
              'Alleati',
              'Việt Nam Cộng hòa (RVN — Fronte Pelle di Leopardo & Pressione NVA Dic 1974)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Capoluoghi & Delta sotto Pressione GRP/NVA · Dic 1974)`,
            "31 Dicembre 1974 (Repubblica del Vietnam): Saigon controlla ancora le principali città, la fascia costiera e gran parte del Delta (inclusa Phước Bình assediata fino al 6 gen 1975) nel mosaico a pelle di leopardo contro il GRP/NVA.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Pres. Nguyễn Văn Thiệu · Dic 1974)'
          );
      }
      if (s >= 50) {
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isKonTum = upRaw === 'VN28' || upClean === 'VN28';
          const isBinhDinh = upRaw === 'VN31' || upClean === 'VN31';
          const isBinhPhuoc = upRaw === 'VN58' || upClean === 'VN58';
          if (isBinhPhuoc) {
            return makeResult(
              'VIE',
              'Lộc Ninh / Bình Phước Nord (Roccaforte GRP / PRG — Pelle di Leopardo Post-Parigi Dic 1973)',
              "27 Gennaio – 31 Dicembre 1973 (Lộc Ninh / Bình Long Nord — Controllo GRP/NVA): congelata dagli Accordi di Parigi del 27 gennaio 1973 la conquista del settore settentrionale di Bình Phước intorno a Lộc Ninh diviene il principale polo meridionale del Governo Rivoluzionario Provvisorio (GRP) nel mosaico a pelle di leopardo dopo il ritiro USA del 29 marzo.",
              'Comintern',
              'Governo Rivoluzionario Provvisorio (GRP / PRG) — Settore Lộc Ninh / Confine Cambogiano (Dic 1973)'
            );
          }
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Ritiro Totale Truppe Terrestri USA 29 Mar 1973 · Pre-1975)`,
              "29 Marzo – 31 Dicembre 1973 (Vietnam del Sud · Saigon — Post-Accordi di Parigi): con l'imbarco degli ultimi militari USA il 29 marzo 1973 termina il coinvolgimento terrestre americano; il Presidente Nguyễn Văn Thiệu controlla Saigon, le grandi città e il Delta mentre nelle campagne prosegue la guerra delle bandiere a pelle di leopardo contro il GRP.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Zero Truppe Combat USA dal 29 Mar 1973 · Pres. Nguyễn Văn Thiệu)'
            );
          }
          if (isKonTum || isBinhDinh || isHue) {
            const frontDesc = isKonTum
              ? 'Kon Tum (Altopiani Centrali — Controllo a Pelle di Leopardo ARVN vs Sacche NVA/GRP · Post-Parigi Dic 1973)'
              : isBinhDinh
              ? 'Bình Định (Costa Centrale — Linea di Cessate il Fuoco a Pelle di Leopardo Post-Parigi 1973)'
              : 'Thừa Thiên / Huế (Confine Post-Parigi a Sud di Quảng Trị Nord GRP · Dic 1973)';
            const frontNote = isKonTum
              ? "27 Gennaio – 31 Dicembre 1973 (Kon Tum — Altopiani Centrali): dopo gli Accordi di Parigi del 27 gennaio e il ritiro USA del 29 marzo, l'ARVN presidia i capoluoghi sugli Altopiani mentre NVA/GRP tengono le zone montane occidentali lungo il confine."
              : isBinhDinh
              ? "27 Gennaio – 31 Dicembre 1973 (Bình Định — Costa Centrale): i combattimenti localizzati per il controllo dei villaggi proseguono nella seconda metà del 1973 lungo la fascia costiera e i distretti interni (Hoài Ân) senza più copertura aerea USA."
              : "27 Gennaio – 31 Dicembre 1973 (Thừa Thiên / Huế): la 1ª Divisione ARVN presidia Huế e la linea meridionale lungo il Thạch Hãn di fronte alle basi GRP/NVA di Đông Hà senza supporto terrestre americano.";
            return makeResult(
              'SVN',
              frontDesc,
              frontNote,
              'Alleati',
              'Việt Nam Cộng hòa (RVN — Fronte a Pelle di Leopardo Post-Accordi di Parigi Dic 1973)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Post-Ritiro USA 29 Mar 1973 · Pelle di Leopardo)`,
            "29 Marzo – 31 Dicembre 1973 (Repubblica del Vietnam): dopo gli Accordi di Parigi (27 gen) e il completamento del ritiro militare americano (29 mar 1973), Saigon controlla i centri urbani, le coste e gran parte del Delta in un fronte frammentato a pelle di leopardo contro le aree GRP/NVA.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Ritiro USA 29 Mar 1973 · Pres. Nguyễn Văn Thiệu · Dic 1973)'
          );
      }
      if (s >= 49) {
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isKonTum = upRaw === 'VN28' || upClean === 'VN28';
          const isBinhDinh = upRaw === 'VN31' || upClean === 'VN31';
          const isBinhPhuoc = upRaw === 'VN58' || upClean === 'VN58';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Vietnamizzazione ~24.200 USA & Pre-Accordi di Parigi Dic 1972)`,
              "31 Dicembre 1972 (Vietnam del Sud · Saigon — Post-Offensiva di Pasqua): al 31 dicembre le forze terrestri USA sono scese a circa 24.200 effettivi residui, mentre l'ARVN (Presidente Nguyễn Văn Thiệu) presidia Saigon e i capoluoghi dopo aver contenuto l'Offensiva di Pasqua col supporto aereo USA (Linebacker I e II). Gli Accordi di Pace di Parigi non sono ancora firmati al 31 dicembre 1972.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · ~24.200 Truppe USA Residue · Pres. Nguyễn Văn Thiệu · Dic 1972)'
            );
          }
          if (isKonTum || isBinhDinh || isBinhPhuoc || isHue) {
            const frontDesc = isKonTum
              ? 'Kon Tum (Altopiani Centrali — Difesa ARVN 23ª Div. & Raid B-52 nell’Offensiva di Pasqua 1972)'
              : isBinhDinh
              ? 'Bình Định (Costa Centrale — Offensive NVA in Hoài Ân / Bồng Sơn & Controffensiva ARVN 22ª Div. 1972)'
              : isBinhPhuoc
              ? 'Bình Long / Bình Phước (Battaglia di An Lộc Apr–Lug 1972 & Caduta di Lộc Ninh sotto Controllo NVA/VC)'
              : 'Thừa Thiên / Huế (Prima Linea Post-Quảng Trị · Rischieramento ARVN a Sud del Fiume Mỹ Chánh 1972)';
            const frontNote = isKonTum
              ? "Maggio – 31 Dicembre 1972 (Kon Tum — Altopiani Centrali): dopo aver travolto Tân Cảnh e Đắk Tô ad aprile, le divisioni nordvietnamite assediano Kon Tum nel maggio–giugno 1972 ma vengono respinte dalla 23ª Divisione ARVN e dai massicci bombardamenti B-52 USA, pur conservando sacche montane lungo il confine."
              : isBinhDinh
              ? "Aprile – 31 Dicembre 1972 (Bình Định — Costa Centrale): la 3ª Divisione NVA espugna in aprile i distretti settentrionali di Hoài Ân, Hoài Nhơn e Tam Quan prima che il contrattacco ARVN d'estate recuperi i principali corridoi costieri."
              : isBinhPhuoc
              ? "Aprile – 31 Dicembre 1972 (Bình Long / An Lộc — Confine Cambogiano): il 7 aprile Lộc Ninh cade nelle mani di NVA e Viet Cong, che poi cingono d'assedio An Lộc (apr–lug 1972); la guarnigione ARVN resiste con rifornimenti aerei e appoggio B-52 ma il settore nord di Lộc Ninh rimane saldamente in mano comunista (futura capitale provvisoria GRP)."
              : "16 Settembre – 31 Dicembre 1972 (Thừa Thiên / Huế): bloccata l'Offensiva di Pasqua lungo il fiume Mỹ Chánh a protezione di Huế, le forze ARVN riprendono nel settembre 1972 la città distrutta di Quảng Trị restando fronteggiate a nord dalle divisioni NVA a Đông Hà.";
            return makeResult(
              'SVN',
              frontDesc,
              frontNote,
              'Alleati',
              'Việt Nam Cộng hòa (RVN — Fronte Post-Offensiva di Pasqua 1972)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — ~24.200 USA & Sacche GRP Rurali · Dic 1972)`,
            "31 Dicembre 1972 (Repubblica del Vietnam): dopo l'Offensiva di Pasqua (mar–ott 1972), la Repubblica del Vietnam controlla Saigon, Huế e quasi tutti i capoluoghi con soli ~24.200 militari USA rimasti in teatro; ampie fasce di Quảng Trị Nord, altopiani e aree di confine restano contese o in mano a NVA/GRP mentre i colloqui di Parigi restano sospesi fino a gennaio 1973.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Post-Offensiva di Pasqua · ~24.200 Truppe USA · Dic 1972)'
          );
      }
      if (s >= 48) {
          const isKheSanh = upRaw === 'VN25' || upClean === 'VN25';
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Vietnamizzazione ~156.800 USA al 31 Dic 1971)`,
              "31 Dicembre 1971 (Vietnam del Sud · Saigon — Vietnamizzazione 1971): prosegue il ritiro progressivo statunitense che porta il contingente USA a circa 156.800 uomini al 31 dicembre 1971; il governo di Saigon (Presidente Nguyễn Văn Thiệu) e le forze USA presidiano tutte le città principali mentre il Viet Cong / NVA prepara l'offensiva di primavera del 1972.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Vietnamizzazione ~156.800 USA · Pres. Nguyễn Văn Thiệu · Dic 1971)'
            );
          }
          return makeResult(
            'SVN',
            isHue || isKheSanh
              ? `${getIndochinaLocalName(meta, rawId)} (Vietnam del Sud — I Corps & Confine Strada 9 · ~156.800 USA · Dic 1971)`
              : `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Vietnamizzazione ~156.800 USA · Dic 1971)`,
            isHue || isKheSanh
              ? "31 Dicembre 1971 (I Corps — Quảng Trị / Thừa Thiên): dopo le pesanti perdite dell'ARVN nell'Operazione Lam Son 719 oltre il confine laotiano (feb–mar 1971), i reparti sudvietnamiti presidiano le piazzaforti sulla Strada 9 e sulla DMZ con copertura aerea USA (~156.800 americani in teatro)."
              : "31 Dicembre 1971 (Repubblica del Vietnam — Vietnamizzazione): le truppe USA scendono a circa 156.800 effettivi al 31 dicembre 1971; Saigon e tutti i capoluoghi provinciali restano saldamente tenuti da RVN e USA mentre NVA e Viet Cong preparano l'offensiva di primavera del 1972.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Vietnamizzazione ~156.800 Truppe USA · Dic 1971)'
          );
      }
      if (s >= 47) {
          const isKheSanh = upRaw === 'VN25' || upClean === 'VN25';
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isPrgBorder =
            upRaw === 'VN59' || upClean === 'VN59' ||
            upRaw === 'VN37' || upClean === 'VN37' ||
            upRaw === 'VN28' || upClean === 'VN28' ||
            upRaw === 'VN30' || upClean === 'VN30';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Vietnamizzazione ~334.600 USA & Incursione Cambogia 1970)`,
              "29 Aprile – 31 Dicembre 1970 (Vietnam del Sud · Saigon — Vietnamizzazione 1970): il contingente militare USA scende a circa 334.600 uomini al 31 dicembre 1970; tra il 29 aprile e il 22 luglio reparti statunitensi e dell'ARVN conducono l'Incursione in Cambogia contro i santuari comunisti lungo il confine mentre prosegue la pacificazione rurale sotto il Presidente Nguyễn Văn Thiệu.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Vietnamizzazione ~334.600 USA · Gen. Creighton Abrams · Dic 1970)'
            );
          }
          if (isHue || isKheSanh) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Vietnam del Sud — I Corps · Vietnamizzazione ~334.600 USA · Dic 1970)`,
              "31 Dicembre 1970 (I Corps — Quảng Trị / Thừa Thiên): i comandi dell'ARVN assumono la prima linea lungo la DMZ e la fascia costiera di Huế mentre il ritiro progressivo USA porta il corpo di spedizione a ~334.600 effettivi a fine anno.",
              'Alleati',
              `Việt Nam Cộng hòa — ${isHue ? 'Thừa Thiên / Huế' : 'Quảng Trị / DMZ'} (Vietnamizzazione 1970)`
            );
          }
          return makeResult(
            'SVN',
            isPrgBorder
              ? `${getIndochinaLocalName(meta, rawId)} (RVN Confine Cambogiano — Base Incursione USA/ARVN Apr–Lug 1970 & Pacificazione)`
              : `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Vietnamizzazione ~334.600 USA · Dic 1970)`,
            isPrgBorder
              ? "29 Aprile – 31 Dicembre 1970 (Settore Confine Cambogiano / Tây Ninh): area di schieramento per l'Incursione USA/ARVN in Cambogia (29 apr–22 lug 1970) contro i santuari NVA/VC nel Becco di Pappagallo e nell'Amo da Pesca; dopo il ritiro estivo, Viet Cong e NVA riorganizzano le basi nella Cambogia orientale."
              : "31 Dicembre 1970 (Repubblica del Vietnam — Vietnamizzazione): le forze USA scendono a ~334.600 effettivi al 31 dicembre mentre l'ARVN (Presidente Nguyễn Văn Thiệu) amplia il programma di pacificazione rurale contro le reti clandestine FNL/GRP.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Vietnamizzazione ~334.600 Truppe USA · Dic 1970)'
          );
      }
      if (s >= 46) {
          const isKheSanh = upRaw === 'VN25' || upClean === 'VN25';
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isPrgBorder =
            upRaw === 'VN59' || upClean === 'VN59' ||
            upRaw === 'VN37' || upClean === 'VN37' ||
            upRaw === 'VN28' || upClean === 'VN28' ||
            upRaw === 'VN30' || upClean === 'VN30';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Vietnamizzazione Nixon · ~475.000 USA & Contro-Governo GRP/PRG 8 Giu 1969)`,
              "8 Giugno – 31 Dicembre 1969 (Vietnam del Sud · Saigon — Dottrina della Vietnamizzazione): mentre l'FNL/NLF e le forze alleate proclamano l'8 giugno 1969 il Governo Rivoluzionario Provvisorio del Vietnam del Sud (GRP/PRG, Pres. Huỳnh Tấn Phát), gli USA di Richard Nixon avviano il graduale ritiro delle truppe terrestri (scese a ~475.000 unità entro fine dicembre) trasferendo i compiti di combattimento all'ARVN di Nguyễn Văn Thiệu.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Vietnamizzazione ~475.000 USA · GRP/PRG 8 Giu 1969)'
            );
          }
          if (isHue) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Huế / A Shau — Battaglia di Hamburger Hill Mag 1969 & Ritiro Parziale USA)`,
              "Maggio – 31 Dicembre 1969 (Thừa Thiên / Huế — Valle di A Shau & Hamburger Hill): nel maggio 1969 truppe USA (101ª Aviotrasportata) e ARVN espugnano la Collina 937 (Ap Bia / *Hamburger Hill*) nella valle di A Shau prima di ripiegare nell'ambito della svolta politica verso la Vietnamizzazione.",
              'Alleati',
              'Việt Nam Cộng hòa — Thừa Thiên / Huế (Post-Hamburger Hill Mag 1969)'
            );
          }
          if (isKheSanh) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Quảng Trị — Fascia DMZ & Infiltrazione PAVN/GRP 1969)`,
              "31 Dicembre 1969 (Quảng Trị — DMZ & I Corps): la fascia confinaria lungo il 17° parallelo resta presidiata dalle unità ARVN e USA in ripiegamento graduale davanti alla pressione nordvietnamita e alla nascita del GRP/PRG.",
              'Alleati',
              'Việt Nam Cộng hòa — Quảng Trị / I Corps (Vietnamizzazione 1969)'
            );
          }
          return makeResult(
            'SVN',
            isPrgBorder
              ? `${getIndochinaLocalName(meta, rawId)} (RVN Contesa — Basi GRP/PRG 8 Giu 1969 & Ridotte U Minh / Confine Cambogiano)`
              : `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Vietnamizzazione ~475.000 USA · Dic 1969)`,
            isPrgBorder
              ? "8 Giugno – 31 Dicembre 1969 (Vietnam del Sud — Zone Rurali Contese GRP/PRG): l'8 giugno 1969 l'FNL proclama nelle zone liberate di frontiera (Tây Ninh / U Minh) il Governo Rivoluzionario Provvisorio del Vietnam del Sud (GRP/PRG), fronteggiato dalle operazioni di pacificazione ARVN/MACV e dai bombardamenti USA."
              : "31 Dicembre 1969 (Repubblica del Vietnam — Vietnamizzazione 1969): sotto la presidenza USA di Richard Nixon le truppe statunitensi scendono dal picco di 543.000 (inizio 1969) a ~475.000 a fine anno (con lo scandalo di Mỹ Lai reso pubblico a novembre), mentre Thiệu mantiene i centri urbani contro il GRP/PRG.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Vietnamizzazione 1969 · ~475.000 Truppe USA)'
          );
      }
      if (s >= 45) {
          const isKheSanh = upRaw === 'VN25' || upClean === 'VN25';
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isUMinhOrBorder =
            upRaw === 'VN59' || upClean === 'VN59' ||
            upRaw === 'VN37' || upClean === 'VN37' ||
            upRaw === 'VN28' || upClean === 'VN28' ||
            upRaw === 'VN30' || upClean === 'VN30';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Post-Têt 1968 · ~536.000 Truppe USA · 100% Capoluoghi RVN)`,
              "31 Dicembre 1968 (Vietnam del Sud · Saigon — Post-Offensiva del Têt): respinti gli attacchi Viet Cong all'Ambasciata USA e alla capitale durante il Têt (30–31 gen) e la \"Mini-Têt\" di maggio/agosto, la Repubblica del Vietnam (Thiệu–Kỳ) e il comando MACV (Gen. Creighton Abrams, ~536.000 militari USA al picco del 1968) mantengono il controllo del 100% dei capoluoghi provinciali.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Post-Têt 1968 · ~536.000 USA · 100% Capoluoghi)'
            );
          }
          if (isHue) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Huế — Riconquista RVN/USMC di Febbraio dopo la Battaglia del Têt)`,
              "31 Dicembre 1968 (Thừa Thiên / Huế): occupata in gran parte da NVA/FNL il 31 gennaio durante l'Offensiva del Têt, la Cittadella imperiale viene riconquistata dai Marines USA e dall'ARVN a fine febbraio 1968 al termine della più sanguinosa battaglia urbana della guerra.",
              'Alleati',
              'Việt Nam Cộng hòa — Thừa Thiên / Huế (Riconquistata Feb 1968 · Post-Têt)'
            );
          }
          if (isKheSanh) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Quảng Trị / Khe Sanh — Fine Assedio Apr & Sgombero Base Lug 1968 · I Corps)`,
              "31 Dicembre 1968 (Quảng Trị — DMZ & Khe Sanh): liberata dall'assedio nordvietnamita di 77 giorni ad aprile (Operazione Pegasus) e sgomberata dal comando MACV a luglio 1968, la provincia resta sotto giurisdizione della I Zona Tattica ARVN/USA con infiltrazioni NVA lungo la fascia confinaria.",
              'Alleati',
              'Việt Nam Cộng hòa — Quảng Trị / I Corps (Post-Khe Sanh 1968)'
            );
          }
          return makeResult(
            'SVN',
            isUMinhOrBorder
              ? `${getIndochinaLocalName(meta, rawId)} (RVN — Ridotte FNL/NVA alla Frontiera & U Minh dopo il Fallimento del Têt 1968)`
              : `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Consolidamento Post-Têt · 100% Capoluoghi RVN)`,
            isUMinhOrBorder
              ? "31 Dicembre 1968 (Vietnam del Sud — Fascia Confinaria / Delta U Minh): dopo le pesanti perdite subite nell'Offensiva del Têt (gen–feb) e nella «Mini-Têt» di maggio, le forze Viet Cong/NVA sono respinte verso i santuari rurali confinari e la foresta di U Minh, mentre tutti i capoluoghi provinciali restano saldamente sotto controllo ARVN/USA (~536.000 truppe statunitensi)."
              : "31 Dicembre 1968 (Repubblica del Vietnam — Post-Têt 1968): nonostante lo shock politico dell'Offensiva del Têt negli Stati Uniti, le forze congiunte ARVN e MACV (~536.000 militari USA) riconquistano ogni centro urbano e mantengono il 100% dei capoluoghi provinciali al 31 dicembre 1968.",
            'Alleati',
            'Việt Nam Cộng hòa (RVN — Post-Têt 1968 · ~536.000 Truppe USA)'
          );
      }
      if (s >= 44) {
          const isKheSanh = upRaw === 'VN25' || upClean === 'VN25';
          const isDakTo = upRaw === 'VN30' || upClean === 'VN30' || upRaw === 'VN28' || upClean === 'VN28';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Seconda Repubblica Thiệu–Kỳ 31 Ott · ~485.000 Truppe USA Dic 1967)`,
              "31 Ottobre – 31 Dicembre 1967 (Vietnam del Sud · Saigon): insediamento della Seconda Repubblica costituzionale con il Presidente Nguyễn Văn Thiệu e il Vicepresidente Nguyễn Cao Kỳ (31 ott); il contingente statunitense MACV sale a ~485.000 militari (pre-Offensiva del Têt del 30–31 gennaio 1968).",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Seconda Repubblica Thiệu–Kỳ 31 Ott · ~485.000 USA · Dic 1967)'
            );
          }
          if (isKheSanh) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Quảng Trị / Khe Sanh & Con Thien — Accerchiamento PAVN Fine Dic 1967 · Pre-Têt)`,
              "Dicembre 1967 (Quảng Trị — Khe Sanh & Linea DMZ): dopo le aspre battaglie di Con Thien e delle colline di Khe Sanh, a fine dicembre 1967 due divisioni regolari nordvietnamite (`PAVN`) completano l'accerchiamento attorno alla base dei Marines USA a Khe Sanh alla vigilia del grande assedio del gennaio 1968 (pre-Offensiva del Têt).",
              'Alleati',
              'Việt Nam Cộng hòa / USMC (Quảng Trị · Accerchiamento PAVN di Khe Sanh · Dic 1967)'
            );
          }
          if (isDakTo) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Altipiani Centrali / Đắk Tô — Battaglia di Collina 875 · Nov 1967)`,
              "3–22 Novembre – 31 Dicembre 1967 (Đắk Tô / Kon Tum — Altipiani Centrali): dura battaglia di attrito tra forze USA/ARVN (173rd Airborne & 4th Infantry) e divisioni PAVN lungo il confine cambogiano-laotiano culminata nella presa di Collina 875.",
              'Alleati',
              'Việt Nam Cộng hòa / MACV USA (Đắk Tô · Collina 875 · Nov 1967)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Seconda Repubblica Thiệu–Kỳ · ~485k USA · Dic 1967)`,
            "31 Dicembre 1967 (Vietnam del Sud — Pre-Têt): sotto la Seconda Repubblica (Thiệu–Kỳ dal 31 ott) operano ~485.000 militari statunitensi (Operazioni Cedar Falls, Junction City, Đắk Tô) contro la rete PAVN/FNL nelle zone rurali, mentre a nord di Quảng Trị scatta l'accerchiamento di Khe Sanh (nessuna Offensiva del Têt prima di gen 1968).",
            'Alleati',
            'Việt Nam Cộng hòa (Seconda Repubblica Thiệu–Kỳ · ~485k Truppe USA · Pre-Têt Dic 1967)'
          );
        }
      if (s >= 43) {
          const isHue = upRaw === 'VN26' || upClean === 'VN26';
          const isDaNang = upRaw === 'VNDN' || upClean === 'VNDN';
          const isTayNinh = upRaw === 'VN37' || upClean === 'VN37';
          const isBinhDuongIronTriangle = upRaw === 'VN57' || upClean === 'VN57' || upRaw === 'VN39' || upClean === 'VN39';
          const isCentralHighlands = upRaw === 'VN30' || upClean === 'VN30' || upRaw === 'VN31' || upClean === 'VN31';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Giunta Thiệu-Kỳ · Comando MACV & ~385.000 Truppe USA Dic 1966)`,
              "31 Dicembre 1966 (Vietnam del Sud · Saigon): confermata la leadership militare del Gen. Nguyễn Văn Thiệu e del PM Nguyễn Cao Kỳ (elezioni dell'Assemblea Costituente dell'11 settembre), il contingente statunitense MACV guidato dal Gen. William Westmoreland sale a circa 385.000 soldati affiancati da oltre 45.000 sudcoreani e forze australiano-neozelandesi.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Gen. Thiệu & PM Nguyễn Cao Kỳ · MACV ~385.000 Truppe USA · Dic 1966)'
            );
          }
          if (isHue || isDaNang) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (${isHue ? 'Huế' : 'Đà Nẵng'} — Repressione Rivolta Buddista Mar–Giu 1966 & Enclave I Corps)`,
              `Marzo–Giugno – 31 Dicembre 1966 (${isHue ? 'Huế / Thừa Thiên' : 'Đà Nẵng'}): tra marzo e giugno 1966 l'agitazione buddista e la rivolta della 1ª Divisione ARVN guidata da Thích Trí Quang e dal Gen. Nguyễn Chánh Thi a Huế e Đà Nẵng vengono stroncate dalle truppe lealiste inviate da Saigon dal PM Nguyễn Cao Kỳ; l'area I Corps resta vitale per il III MAF dei Marines USA.`,
              'Alleati',
              `Việt Nam Cộng hòa / USMC III MAF (${isHue ? 'Huế' : 'Đà Nẵng'} · Post-Rivolta Buddista Giu 1966)`
            );
          }
          if (isTayNinh || isBinhDuongIronTriangle) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Operazione Attleboro & Triangolo di Ferro / Tây Ninh — Set–Nov 1966)`,
              "14 Settembre – 24 Novembre – 31 Dicembre 1966 (Zone C / Triangolo di Ferro — Tây Ninh & Bình Dương): l'esercito USA conduce la grande offensiva di accerchiamento *Operazione Attleboro* (oltre 22.000 soldati statunitensi e sudvietnamiti nella Zona di Guerra C), mentre le campagne rurali circostanti restano fortemente contese dalla 9ª Divisione Viet Cong e dal COSVN.",
              'Alleati',
              `Việt Nam Cộng hòa & MACV USA (Operazione Attleboro / Zona C · Set–Nov 1966)`
            );
          }
          if (isCentralHighlands) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Altipiani Centrali — Operazioni 1st Cavalry & ROK Tiger 1966)`,
              "1966 (Altipiani Centrali / Gia Lai–Bình Định): intense operazioni di ricerca e distruzione (*search and destroy*, Op. Masher/White Wing e Paul Revere) da parte della 1st Cavalry Division statunitense e delle truppe sudcoreane lungo la fascia centrale.",
              'Alleati',
              `Việt Nam Cộng hòa / MACV (Altipiani Centrali · Campagne 1966)`
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Escalation MACV ~385k USA & Guerriglia FNL Dic 1966)`,
            "31 Dicembre 1966 (Vietnam del Sud): mentre ~385.000 militari statunitensi presidiano le basi e lanciano grandi offensive in tutto il Paese al fianco dell'ARVN (giunta Thiệu–Kỳ), ampie zone rurali del Delta del Mekong, della Zona D e delle fasce interne restano sotto influenza o contesa dell'FNL/Viet Cong.",
            'Alleati',
            'Việt Nam Cộng hòa (ARVN / Giunta Thiệu–Kỳ · ~385k Truppe USA · Conteso FNL · Dic 1966)'
          );
        }
      if (s >= 42) {
          const isDaNang = upRaw === 'VNDN' || upClean === 'VNDN';
          const isChuLaiStarlite = upRaw === 'VN27' || upClean === 'VN27' || upRaw === 'VN29' || upClean === 'VN29';
          const isBinhDinhAnKhe = upRaw === 'VN31' || upClean === 'VN31';
          const isIaDrangGiaLai = upRaw === 'VN30' || upClean === 'VN30';
          const isCamRanh = upRaw === 'VN34' || upClean === 'VN34';
          const isBienHoa = upRaw === 'VN39' || upClean === 'VN39';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Giunta Thiệu-Kỳ · Comando MACV & >184.000 Truppe USA Dic 1965)`,
              "Giugno – 31 Dicembre 1965 (Vietnam del Sud · Saigon): dal giugno 1965 il Gen. Nguyễn Văn Thiệu (Capo dello Stato) e il Maresciallo dell'Aria Nguyễn Cao Kỳ (Primo Ministro) guidano il Comitato di Direzione Nazionale a Saigon. Entro fine dicembre 1965 il contingente statunitense del MACV (Gen. Westmoreland) supera 184.300 effettivi affiancati da truppe sudcoreane (Divisione Capitale), australiane (1st RAR) e neozelandesi.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Gen. Thiệu & PM Nguyễn Cao Kỳ · MACV Gen. Westmoreland · >184k USA)'
            );
          }
          if (isDaNang) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Đà Nẵng — Sbarco 9ª Brigata US Marines 8 Mar 1965 · Enclave Base Aerea I Corps)`,
              "8 Marzo – 31 Dicembre 1965 (Đà Nẵng): l'8 marzo 1965 i battaglioni della 9th Marine Expeditionary Brigade sbarcano a Red Beach / Đà Nẵng per difendere l'aeroporto militare, segnando l'inizio ufficiale dell'intervento delle truppe da combattimento terrestri degli Stati Uniti nella Guerra del Vietnam.",
              'Alleati',
              'Việt Nam Cộng hòa / USMC III MAF (Đà Nẵng — Sbarco Terrestre USA 8 Marzo 1965)'
            );
          }
          if (isChuLaiStarlite) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Enclave USMC Chu Lai & Operazione Starlite Ago 1965 vs Reggimento 1 VC)`,
              "Maggio – 31 Dicembre 1965 (Quảng Nam / Quảng Ngãi — Chu Lai & Vạn Tường): dopo lo sbarco dei Marines a Chu Lai (7 maggio 1965) e il completamento della pista SATS in alluminio, tra il 18 e il 24 agosto 1965 i Marines conducono l'Operazione Starlite nella penisola di Vạn Tường (Quảng Ngãi), primo grande scontro convenzionale statunitense contro il Viet Cong (mentre l'entroterra montuoso rimane conteso dall'FNL).",
              'Alleati',
              'Việt Nam Cộng hòa / USMC (Chu Lai & Operazione Starlite Ago 1965 · Entroterra Conteso FNL)'
            );
          }
          if (isIaDrangGiaLai) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Gia Lai / Pleiku — Attacco Camp Holloway Feb & Battaglia di Ia Drang 14–18 Nov 1965)`,
              "14–18 Novembre – 31 Dicembre 1965 (Valle di Ia Drang / Pleiku — Altipiani Centrali): dopo il raid VC contro la base elicotteristica USA di Camp Holloway a Pleiku (7 feb 1965), tra il 14 e il 18 novembre 1965 la 1st Cavalry Division (Airmobile) statunitense (1º Btg. 7th Cavalry a LZ X-Ray, Ten. Col. Hal Moore) sostiene presso il massiccio Chu Pong nella valle di Ia Drang la prima grande battaglia campale diretta tra esercito regolare USA ed Esercito Popolare Nordvietnamita (`PAVN`), segnando l'escalation verso la guerra d'attrito.",
              'Alleati',
              'Việt Nam Cộng hòa / US 1st Cavalry (Pleiku & Battaglia di Ia Drang 14–18 Nov 1965 vs PAVN)'
            );
          }
          if (isBinhDinhAnKhe || isCamRanh || isBienHoa) {
            const baseLabel = isBinhDinhAnKhe
              ? 'An Khê / Quy Nhơn — Base 1st Cavalry Division USA & Divisione Capitale ROK (1965)'
              : isCamRanh
              ? 'Baia di Cam Ranh / Nha Trang — Grande Polo Logistico USA & Contingent ROK (1965)'
              : 'Biên Hòa / Đồng Nai — Base Aerea USA, 173ª Brigata Aviotrasportata & Contingente Australiano 1RAR (1965)';
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (${baseLabel})`,
              "1965 (Enclave Strategiche Alleate in Vietnam del Sud): con il massiccio dispiegamento americano avviato nella primavera-autunno 1965 (173rd Airborne a Biên Hòa da maggio, 1st Cavalry ad An Khê da settembre, ingegneri e banchine profonde a Cam Ranh Bay, più i reparti sudcoreani *Tiger* a Quy Nhơn e australiano-neozelandesi a Biên Hòa), le forze alleate presidiavano le basi costiere e gli snodi strategici fronteggiando l'FNL/Viet Cong e le divisioni PAVN nelle campagne circostanti.",
              'Alleati',
              `Việt Nam Cộng hòa & Forze Alleate MACV (${isBinhDinhAnKhe ? 'An Khê/Quy Nhơn' : isCamRanh ? 'Cam Ranh Bay' : 'Biên Hòa'} · Dic 1965)`
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Presidio Urbano ARVN / Guerriglia Rurale Viet Cong Dic 1965)`,
            "31 Dicembre 1965 (Vietnam del Sud — Intervento Terrestre USA & Guerra Civile): mentre oltre 184.300 militari statunitensi presidiano le grandi enclave costiere e gli snodi di Đà Nẵng, Chu Lai, Quy Nhơn, An Khê, Cam Ranh, Biên Hòa e Saigon con l'ARVN (giunta Thiệu–Kỳ), ampie zone rurali del Delta del Mekong e della fascia centrale restano sotto controllo o forte contestazione dell'FNL/Viet Cong.",
            'Alleati',
            'Việt Nam Cộng hòa (ARVN / Giunta Thiệu–Kỳ · Controllo Rurale Conteso con FNL/Viet Cong · Dic 1965)'
          );
        }
      if (s >= 41) {
          const isBinhGiaSector =
            upRaw === 'VN43' || upClean === 'VN43' ||
            upRaw === 'VN44' || upClean === 'VN44' ||
            upRaw === 'VN39' || upClean === 'VN39' ||
            upRaw === 'VN40' || upClean === 'VN40';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isApBacDelta =
            upRaw === 'VN50' || upRaw === 'VN59' || upRaw === 'VN45' || upRaw === 'VN46' || upRaw === 'VN51' ||
            upClean === 'VN50' || upClean === 'VN59' || upClean === 'VN45' || upClean === 'VN46' || upClean === 'VN51';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Golpe Gen. Nguyễn Khánh 30 Gen · Crisi Politica & Consiglieri MACV 1964)`,
              "30 Gennaio – 31 Dicembre 1964 (Vietnam del Sud · Saigon): dopo il colpo di Stato di «rettifica» del Gen. Nguyễn Khánh (30 gennaio 1964), la capitale è scossa da tumulti studenteschi-buddisti, dall'attentato all'hotel Brinks (24 dicembre) e dalla crisi tra giunta e governo civile di Trần Văn Hương, mentre il Gen. William Westmoreland guida il MACV con circa 23.300 consiglieri USA (nessuno sbarco di fanteria USA a Đà Nẵng fino a mar 1965).",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Gen. Nguyễn Khánh / PM Trần Văn Hương · MACV Gen. Westmoreland)'
            );
          }
          if (isBinhGiaSector) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Vietnam del Sud — Battaglia di Bình Giã 28–31 Dic 1964 · Offensiva Convenzionale Viet Cong)`,
              "28–31 Dicembre 1964 (Battaglia di Bình Giã — Provincia di Phước Tuy / Bà Rịa): l'anno 1964 si chiude con la prima grande vittoria campale dell'Esercito di Liberazione del Sud (Viet Cong) che a Bình Giã impegna in battaglia convenzionale e sconfigge battaglioni scelti dell'ARVN (Ranger e Marines sudvietnamiti) a soli 65 km da Saigon, accelerando la svolta verso il futuro intervento terrestre USA del 1965.",
              'Alleati',
              'Việt Nam Cộng hòa (Settore Bình Giã / Phước Tuy — Sconfitta ARVN 28–31 Dic 1964 · Pre-Marines 1965)'
            );
          }
          return makeResult(
            'SVN',
            isApBacDelta
              ? `${getIndochinaLocalName(meta, rawId)} (Vietnam del Sud — Delta del Mekong · Espansione FNL/Viet Cong 1964)`
              : `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Post-Golpe Khánh & Offensiva Bình Giã Dic 1964)`,
            "31 Dicembre 1964 (Repubblica del Vietnam — Việt Nam Cộng hòa): dopo il golpe del Gen. Nguyễn Khánh (30 gennaio) e la Risoluzione del Golfo del Tonchino (7 agosto), il Fronte di Liberazione Nazionale (`FNL`/VC) controlla vaste aree rurali culminando nella battaglia di Bình Giã (28–31 dic). In teatro operano consiglieri militari USA (~23.300 uomini), senza ancora reparti terrestri da combattimento.",
            'Alleati',
            'Việt Nam Cộng hòa (Gen. Nguyễn Khánh · MACV Consiglieri USA · Pre-Marines Đà Nẵng Mar 1965)'
          );
        }
      if (s >= 40) {
          const isApBacDelta =
            upRaw === 'VN50' || upRaw === 'VN59' || upRaw === 'VN45' || upRaw === 'VN46' || upRaw === 'VN51' ||
            upClean === 'VN50' || upClean === 'VN59' || upClean === 'VN45' || upClean === 'VN46' || upClean === 'VN51';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isCentralHighlands =
            upRaw === 'VN28' || upRaw === 'VN30' || upRaw === 'VN33' || upRaw === 'VN72' ||
            upClean === 'VN28' || upClean === 'VN30' || upClean === 'VN33' || upClean === 'VN72';
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Golpe Militare 1–2 Nov 1963 contro Ngô Đình Diệm · Consiglio Militare Rivoluzionario)`,
              "1–2 Novembre – 31 Dicembre 1963 (Vietnam del Sud · Saigon): dopo la crisi buddista e la battaglia di Ấp Bắc (2 gen 1963), i generali dell'ARVN guidati da Dương Văn Minh rovesciano ed eliminano il presidente Ngô Đình Diệm (1–2 nov), instaurando il Consiglio Militare Rivoluzionario. Al 31 dicembre 1963 operano nel Paese solo consiglieri militari statunitensi (pre-Incidente del Tonchino ago 1964).",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Consiglio Militare Rivoluzionario Gen. Dương Văn Minh · Pre-Tonchino 1964)'
            );
          }
          if (isApBacDelta) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Vietnam del Sud — Delta del Mekong & Ấp Bắc · Espansione Controllo Rurale Viet Cong 1963)`,
              "2 Gennaio – 31 Dicembre 1963 (Delta del Mekong — Battaglia di Ấp Bắc): dopo la vittoria tattica del Viet Cong a Ấp Bắc (2 gen 1963, Tiền Giang / Định Tường) e la paralisi politica seguita al golpe di novembre contro Diệm, il Fronte di Liberazione Nazionale (`FNL` / Viet Cong) consolida ampio controllo rurale nel Delta del Mekong (solo consiglieri USA; nessuno sbarco di combattimento fino al 1965).",
              'Alleati',
              'Việt Nam Cộng hòa (Delta del Mekong · Post-Ấp Bắc 2 Gen 1963 · Espansione Rurale FNL/VC)'
            );
          }
          if (isCentralHighlands) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Vietnam del Sud — Altipiani Centrali · Espansione Viet Cong & Sentiero Ho Chi Minh 1963)`,
              "31 Dicembre 1963 (Altipiani Centrali — Vietnam del Sud): nel vuoto politico successivo al golpe del 1–2 novembre contro Ngô Đình Diệm, le forze del Viet Cong alimentate dal Sentiero Ho Chi Minh ampliano sensibilmente il proprio controllo territoriale nelle zone rurali e boscose degli Altipiani Centrali (solo consiglieri militari USA in teatro al dic 1963).",
              'Alleati',
              'Việt Nam Cộng hòa (Altipiani Centrali · Espansione FNL/VC & Consiglieri USA · Dic 1963)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Giunta Gen. Dương Văn Minh · Post-Golpe Nov 1963)`,
            "31 Dicembre 1963 (Repubblica del Vietnam — Việt Nam Cộng hòa): dopo la Battaglia di Ấp Bắc (2 gen), la crisi buddista e il colpo di Stato dell'1–2 novembre 1963 che depone ed uccide Ngô Đình Diệm, la giunta del Gen. Dương Văn Minh affronta l'avanzata rurale del Viet Cong con il supporto dei soli consiglieri militari USA (pre-Tonchino 1964).",
            'Alleati',
            'Việt Nam Cộng hòa (Consiglio Militare Rivoluzionario Gen. Dương Văn Minh · Soli Consiglieri USA)'
          );
        }
      if (s >= 37) {
          const isTayNinh = upRaw === 'VN37' || upClean === 'VN37';
          const isSaigon = upRaw === 'VNSG' || upClean === 'VNSG';
          const isCentralHighlands =
            upRaw === 'VN28' || upRaw === 'VN30' || upRaw === 'VN33' || upRaw === 'VN72' ||
            upClean === 'VN28' || upClean === 'VN30' || upClean === 'VN33' || upClean === 'VN72';
          const isMekongDeltaInsurgency =
            upRaw === 'VN50' || upRaw === 'VN59' || upRaw === 'VN45' ||
            upClean === 'VN50' || upClean === 'VN59' || upClean === 'VN45';
          if (isTayNinh) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Fondazione del FNL / Viet Cong il 20 Dicembre 1960 nella Provincia di Tây Ninh)`,
              "20 – 31 Dicembre 1960 (Repubblica del Vietnam · Nascita del FNL / Viet Cong a Tây Ninh): il 20 dicembre 1960 nella giungla di Tân Lập (provincia di Tây Ninh, presso il confine cambogiano) i delegati rivoluzionari meridionali diretti da Hanoi fondano formalmente il Fronte Nazionale di Liberazione del Vietnam del Sud (FNL / Mặt trận Dân tộc Giải phóng miền Nam Việt Nam, comunemente noto come Viet Cong), presieduto dall'avvocato Nguyễn Hữu Thọ contro il regime di Ngô Đình Diệm.",
              'Alleati',
              'Việt Nam Cộng hòa (Vietnam del Sud · Pres. Ngô Đình Diệm · Fondazione FNL/Viet Cong a Tây Ninh 20 Dic 1960)'
            );
          }
          if (isSaigon) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Saigon — Capitale Repubblica del Vietnam · Fallito Golpe dei Paracadutisti 11 Nov 1960)`,
              "31 Dicembre 1960 (Repubblica del Vietnam · Capitale Saigon): l'11 novembre 1960 reparti paracadutisti guidati da Nguyễn Chánh Thi e Vương Văn Đông cingono d'assedio il Palazzo dell'Indipendenza a Saigon contro Ngô Đình Diệm, fallendo il golpe per il mancato sfondamento e il rapido afflusso di truppe lealiste; il regime resta al potere ma l'insorgenza FNL/Viet Cong si organizza su scala nazionale dal 20 dicembre 1960.",
              'Alleati',
              'Việt Nam Cộng hòa (Saigon · Pres. Ngô Đình Diệm · Post Fallito Golpe 11 Nov 1960)'
            );
          }
          if (isCentralHighlands) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Altipiani Centrali · Infiltrazioni Sentiero di Ho Chi Minh & FNL/Viet Cong 1960)`,
              "31 Dicembre 1960 (Repubblica del Vietnam · Altipiani Centrali): intensificate le infiltrazioni di quadri e armi dal Vietnam del Nord lungo il Sentiero di Ho Chi Minh a sostegno della guerriglia Viet Cong (dal 20 dicembre inquadrata nel nuovo Fronte Nazionale di Liberazione — FNL) contro le forze dell'ARVN di Ngô Đình Diệm.",
              'Alleati',
              'Việt Nam Cộng hòa (Vietnam del Sud · Altipiani Centrali · FNL / Sentiero Ho Chi Minh, Dic 1960)'
            );
          }
          if (isMekongDeltaInsurgency) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Delta del Mekong · Rivolta Đồng Khởi di Bến Tre & FNL/Viet Cong 1960)`,
              "Gennaio – 31 Dicembre 1960 (Repubblica del Vietnam · Delta del Mekong): a partire dalla sollevazione simultanea (Đồng Khởi) di Bến Tre nel gennaio 1960 guidata da Nguyễn Thị Định, ampie aree rurali del Delta del Mekong (Bến Tre, Cà Mau, Đồng Tháp) diventano teatri attivi della guerriglia Viet Cong culminata nella fondazione formale dell'FNL il 20 dicembre 1960.",
              'Alleati',
              'Việt Nam Cộng hòa (Delta del Mekong · Đồng Khởi 1960 & FNL / Viet Cong)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam / Vietnam del Sud — Pres. Ngô Đình Diệm · Fondazione FNL 20 Dic 1960)`,
            "31 Dicembre 1960 (Repubblica del Vietnam — Việt Nam Cộng hòa): dopo la rivolta rurale di Bến Tre (Đồng Khởi, gen 1960) e il fallito golpe militare a Saigon (11 nov 1960), il 20 dicembre 1960 a Tây Ninh viene fondato il Fronte Nazionale di Liberazione del Vietnam del Sud (FNL / Viet Cong) sostenuto da Hanoi.",
            'Alleati',
            'Việt Nam Cộng hòa (Saigon · Pres. Ngô Đình Diệm · Fondazione FNL 20 Dic 1960)'
          );
        }
      if (s >= 36) {
          const isCentralHighlands = upRaw === 'VN28' || upRaw === 'VN30' || upRaw === 'VN33' || upRaw === 'VN72' || upClean === 'VN28' || upClean === 'VN30' || upClean === 'VN33' || upClean === 'VN72';
          const isMekongDeltaInsurgency = upRaw === 'VN50' || upRaw === 'VN59' || upRaw === 'VN45' || upClean === 'VN50' || upClean === 'VN59' || upClean === 'VN45';
          if (isCentralHighlands) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Altipiani Centrali: Infiltrazioni Sentiero di Ho Chi Minh & Guerriglia Rurale Viet Cong, 1959)`,
              "Maggio – 31 Dicembre 1959 (Repubblica del Vietnam · Guerriglia Rurale negli Altipiani Centrali): istituita la Risoluzione 15 ad Hanoi e attivato il Gruppo 559 sul Sentiero di Ho Chi Minh (maggio 1959), colonne nordvietnamite infiltrano armi e quadri negli Altipiani Centrali (Kon Tum, Gia Lai, Đắk Lắk) accendendo l'insurrezione rurale armata Viet Cong contro il governo di Ngô Đình Diệm (prima della fondazione formale dell'FNL del dicembre 1960).",
              'Alleati',
              'Việt Nam Cộng hòa (Vietnam del Sud · Pres. Ngô Đình Diệm · Guerriglia Viet Cong / Sentiero Ho Chi Minh, 1959)'
            );
          }
          if (isMekongDeltaInsurgency) {
            return makeResult(
              'SVN',
              `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam — Delta del Mekong: Insurrezione Armata Rurale & Vigilia Rivolta di Bến Tre, Dic 1959)`,
              "Seconda Metà 1959 – 31 Dicembre 1959 (Repubblica del Vietnam · Guerriglia Viet Cong nel Delta del Mekong): in risposta alla dura repressione della Legge anticomunista 10/59 emanata da Ngô Đình Diệm nel maggio 1959, esplode nel Delta del Mekong (Bến Tre, Cà Mau, Đồng Tháp) la guerriglia armata rurale Viet Cong, preludio immediato ai primi assalti coordinati e alla rivolta di Bến Tre d'inizio gennaio 1960 (senza FNL unificato fino al 20 dic 1960).",
              'Alleati',
              'Việt Nam Cộng hòa (Vietnam del Sud · Legge 10/59 & Insorgenza Rurale Delta del Mekong · Pre-FNL 1960)'
            );
          }
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam / Vietnam del Sud — Pres. Ngô Đình Diệm · Legge 10/59 & Insorgenza Rurale, 1959)`,
            "31 Dicembre 1959 (Repubblica del Vietnam — Việt Nam Cộng hòa): sotto il Presidente Ngô Đình Diệm (Legge marziale 10/59 contro i quadri comunisti), il Vietnam del Sud affronta l'apertura del Sentiero di Ho Chi Minh (Gruppo 559, maggio 1959) e la ripresa dell'insurrezione armata rurale Viet Cong negli Altipiani Centrali e nel Delta del Mekong (l'FNL formale verrà costituito solo il 20 dicembre 1960).",
            'Alleati',
            'Việt Nam Cộng hòa (Repubblica del Vietnam · Saigon · Pres. Ngô Đình Diệm · Dic 1959)'
          );
        }
        return makeResult(
          'SVN',
          `${getIndochinaLocalName(meta, rawId)} (Repubblica del Vietnam / Vietnam del Sud — Proclamata il 26 Ottobre 1955 · Pres. Ngô Đình Diệm)`,
          "31 Dicembre 1955 (100% Repubblica del Vietnam — Việt Nam Cộng hòa): dopo aver sgominato le milizie private Bình Xuyên nella Battaglia di Saigon (aprile–maggio 1955) e ridimensionato le sette Hòa Hảo e Cao Đài nel Delta del Mekong, Ngô Đình Diệm vince il referendum del 23 ottobre 1955 deponendo Bảo Đại e proclama il 26 ottobre la Repubblica del Vietnam sotto la bandiera giallo oro a tre strisce rosse (Cờ vàng ba sọc đỏ).",
          'Alleati',
          'Việt Nam Cộng hòa (Repubblica del Vietnam — Capitale Saigon · 1° Presidente Ngô Đình Diệm dal 26 Ott 1955)'
        );
      }
      if (s >= 31) {
        const upRaw = rawId.toUpperCase();
        const upClean = cleanId.toUpperCase();
        // 1. Eccezione critica 300 giorni di Ginevra: Haiphong (VNHP/VN16) & corridoio costiero verso Hong Gai (VN13) ancora SVN/Unione Francese al 31 Dic 1954 (passaggio RDV solo il 16 mag 1955)
        if (upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16' || upRaw === 'VN13' || upClean === 'VN13') {
          const isHp = upRaw === 'VNHP' || upClean === 'VNHP' || upRaw === 'VN16' || upClean === 'VN16';
          return makeResult(
            'SVN',
            isHp
              ? 'Hải Phòng (Enclave Portuale di Raggruppamento Unione Francese & Stato del Vietnam — Clausola dei 300 Giorni di Ginevra · Cessione RDV il 16 Maggio 1955)'
              : 'Quảng Ninh / Hồng Gai (Corridoio di Raggruppamento 300 Giorni Unione Francese & Stato del Vietnam · Cessione RDV nel Maggio 1955)',
            "31 Dicembre 1954 (Enclave dei 300 Giorni — Accordi di Ginevra, 20–21 Luglio 1954): mentre l'Unione Francese ha già evacuato Hà Nội (9–10 ottobre 1954), la zona perimetrale portuaria di Hải Phòng e Hồng Gai rimane sotto amministrazione di raggruppamento franco-vietnamita (Stato del Vietnam) per completare il ritiro militare e l'Operazione Passage to Freedom (passerà alla RDV solo il 16 maggio 1955).",
            'Alleati',
            'Zona di Raggruppamento 300 Giorni (Unione Francese CEFEO & Stato del Vietnam — Hải Phòng / Hồng Gai fino a Mag 1955)'
          );
        }
        // 2. Partizione al 17° Parallelo (Quảng Trị: VN25_N a nord alla RDV, VN25_S a sud allo Stato del Vietnam)
        if (upRaw === 'VN25_N' || upClean === 'VN25N') {
          return makeResult(
            'VIE',
            'Quảng Trị Settentrionale / Vĩnh Linh (Nord del 17° Parallelo — Fiume Bến Hải DMZ · Repubblica Democratica del Vietnam)',
            "31 Dicembre 1954 (100% Vietnam del Nord — RDV): fascia a nord del fiume Bến Hải (17° parallelo) costituente il distretto speciale di Vĩnh Linh immediatamente a nord della Zona Demilitarizzata (DMZ) istituita dagli Accordi di Ginevra del 20–21 luglio 1954.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Settore Vĩnh Linh a Nord del 17° Parallelo DMZ)'
          );
        }
        if (upRaw === 'VN25_S' || upClean === 'VN25S' || upRaw === 'VN25' || upClean === 'VN25') {
          return makeResult(
            'SVN',
            'Quảng Trị Meridionale / Đông Hà (Sud del 17° Parallelo — Fiume Bến Hải DMZ · Stato del Vietnam)',
            "31 Dicembre 1954 (100% Stato del Vietnam — Vietnam del Sud): capoluogo di Quảng Trị e settore a sud del fiume Bến Hải (17° parallelo), presidiato dallo Stato del Vietnam (Capo di Stato Bảo Đại, PM Ngô Đình Diệm; ancora Stato del Vietnam fino ad ottobre 1955) a ridosso della DMZ.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Quảng Trị a Sud del 17° Parallelo DMZ · PM Ngô Đình Diệm)'
          );
        }
        // 3. Tutte le altre province a nord del 17° parallelo -> Repubblica Democratica del Vietnam (Vietnam del Nord)
        const NORTH_17TH_VIETNAM_IDS = new Set([
          'VNHN', 'VN17', 'VN71', 'VN01', 'VN02', 'VN03', 'VN04', 'VN05', 'VN06', 'VN07', 'VN09',
          'VN14', 'VN18', 'VN20', 'VN21', 'VN22', 'VN23', 'VN24', 'VN53', 'VN54', 'VN56',
          'VN61', 'VN63', 'VN66', 'VN67', 'VN68', 'VN69', 'VN70',
        ]);
        if (NORTH_17TH_VIETNAM_IDS.has(upRaw) || NORTH_17TH_VIETNAM_IDS.has(upClean)) {
          if (upRaw === 'VNHN' || upClean === 'VNHN' || upRaw === 'VN17' || upClean === 'VN17') {
            return makeResult(
              'VIE',
              'Hà Nội (Capitale della Repubblica Democratica del Vietnam / Vietnam del Nord — Ingresso RDV 9–10 Ottobre 1954)',
              "31 Dicembre 1954 (Capitale del Vietnam del Nord — RDV): dopo gli Accordi di Ginevra (20–21 luglio 1954), tra il 9 e il 10 ottobre 1954 le ultime truppe dell'Unione Francese evacuano Hà Nội e l'Esercito Popolare di Hồ Chí Minh e Võ Nguyên Giáp vi insedia la capitale della Repubblica Democratica del Vietnam.",
              'Comintern',
              'Việt Nam Dân chủ Cộng hòa — Capitale Hà Nội (Pres. Hồ Chí Minh · PM Phạm Văn Đồng · 10 Ott 1954)'
            );
          }
          if (upRaw === 'VN71' || upClean === 'VN71') {
            return makeResult(
              'VIE',
              `${getIndochinaLocalName(meta, 'Điện Biên')} (Điện Biên Phủ — 100% RDV · Vittoria del 7 Maggio 1954)`,
              "31 Dicembre 1954 (100% Vietnam del Nord — RDV): dopo 56 giorni d'assedio le truppe di Võ Nguyên Giáp costringono alla resa il campo trincerato francese del Gen. Christian de Castries il 7 maggio 1954, sancendo la fine del dominio coloniale francese e la Conferenza di Ginevra.",
              'Comintern',
              'Việt Nam Dân chủ Cộng hòa — Điện Biên Phủ (Vittoria Storica del 7 Maggio 1954)'
            );
          }
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, rawId)} (Repubblica Democratica del Vietnam / Vietnam del Nord — Nord 17° Parallelo, Dic 1954)`,
            "31 Dicembre 1954 (100% Vietnam del Nord — RDV): territorio a nord del 17° parallelo unificato sotto la Repubblica Democratica del Vietnam (Hồ Chí Minh, capitale Hà Nội dal 10 ottobre 1954) a seguito degli Accordi di Ginevra e dell'evacuazione francese del Delta meridionale (Nam Định, Ninh Bình, Thái Bình) — restando la sola enclave di Hải Phòng in sgombero dei 300 giorni.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (Vietnam del Nord — Pres. Hồ Chí Minh · PM Phạm Văn Đồng · Capitale Hà Nội)'
          );
        }
        // 4. Tutto il territorio a sud del 17° parallelo (comprese le ex sacche Việt Minh di Interzona V e Nam Bộ evacuate verso nord) -> Stato del Vietnam
        return makeResult(
          'SVN',
          `${getIndochinaLocalName(meta, rawId)} (Stato del Vietnam / Vietnam del Sud — Sud 17° Parallelo · Capo di Stato Bảo Đại & PM Ngô Đình Diệm, Dic 1954)`,
          "31 Dicembre 1954 (100% Stato del Vietnam — Vietnam del Sud): in esecuzione degli Accordi di Ginevra (20–21 luglio 1954), tutte le unità Việt Minh di Quảng Ngãi, Bình Định, Đồng Tháp Mười e Cà Mau si sono raggruppate ed evacuate a nord del 17° parallelo, lasciando l'intero territorio meridionale sotto lo Stato del Vietnam (Capo di Stato Bảo Đại, Primo Ministro Ngô Đình Diệm dal 7 luglio 1954; ancora Stato del Vietnam prima del referendum dell'ottobre 1955).",
          'Alleati',
          'Stato del Vietnam (Quốc gia Việt Nam — Saigon · Capo di Stato Bảo Đại · PM Ngô Đình Diệm · Nessuna Repubblica del Vietnam prima di Ott 1955)'
        );
      }
      if (s >= 30) {
        if (rawId === 'VN05' || cleanId === 'VN05') {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Sơn La')} (Sơn La — 100% RDV / Việt Minh dopo l'Evacuazione Aerea Francese di Nà Sản dell'Agosto 1953)`,
            "31 Dicembre 1953 (100% Repubblica Democratica del Vietnam / Việt Minh): nell'agosto 1953 il comando dell'Unione Francese (Gen. Henri Navarre) completa l'evacuazione aerea del campo trincerato di Nà Sản (Operazione Hirondelle / ritiro strategico) per recuperare forze mobili, lasciando il 100% della provincia di Sơn La sotto controllo Việt Minh.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Sơn La (100% Việt Minh dopo l\'Evacuazione di Nà Sản, Ago 1953)'
          );
        }
        if (rawId === 'VN01' || cleanId === 'VN01') {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Lai Châu')} (Federazione Tai — 95% RDV / Việt Minh · 5% Unione Francese dopo l'Evacuazione del Capoluogo Lai Châu del Dicembre 1953)`,
            "31 Dicembre 1953 (95% RDV / Việt Minh · 5% Unione Francese / Stato del Vietnam): nel dicembre 1953 le truppe francesi e i partigiani della Federazione Tai evacuano il capoluogo Lai Châu (Operazione Pollux verso Điện Biên Phủ), lasciando il 95% della provincia sotto controllo della Repubblica Democratica del Vietnam.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (95% Việt Minh dopo il Ritiro da Lai Châu, Dic 1953) / Unione Francese (5%)'
          );
        }
        if (rawId === 'VN71' || cleanId === 'VN71') {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Điện Biên')} (Điện Biên Phủ — 90% RDV / Việt Minh sulle Alture · 10% Unione Francese Campo Trincerato Operazione Castor del 20 Nov 1953 · Non Caduta)`,
            "31 Dicembre 1953 (90% RDV / Việt Minh · 10% Unione Francese / Stato del Vietnam — Campo Trincerato Attivo): il 20 novembre 1953 (Operazione Castor) i paracadutisti del CEFEO rioccupano il fondovalle di Điện Biên Phủ trasformandolo in una grande base aeroterrestre fortificata (Col. Christian de Castries) per interdire la strada verso il Laos. Al 31 dicembre 1953 le divisioni di Võ Nguyên Giáp controllano le alture circostanti (90%), ma la piazzaforte di Điện Biên Phủ è ancora saldamente presidiata dalla Francia (l'assedio inizierà solo il 13 marzo 1954 e cadrà il 7 maggio 1954; nessuna spartizione al 17° parallelo nel 1953).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (90% Alture · Accerchiamento) / Unione Francese — Campo Trincerato di Điện Biên Phủ (10% · Operazione Castor 20 Nov 1953)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, rawId)} (Hòa Bình / Paese Mường — 100% RDV / Việt Minh, Dic 1953)`,
            "31 Dicembre 1953 (100% RDV / Việt Minh): corridoio interno consolidato della Repubblica Democratica del Vietnam tra Việt Bắc, Interzona IV e il fronte di Điện Biên Phủ e del Laos.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Hòa Bình (100% Việt Minh, Dic 1953)'
          );
        }
        if (rawId === 'VN06' || rawId === 'VN68' || cleanId === 'VN06' || cleanId === 'VN68') {
          const provName = (rawId === 'VN06' || cleanId === 'VN06') ? 'Yên Bái' : 'Phú Thọ';
          return makeResult(
            'VIE',
            `${provName} (100% RDV / Việt Minh — Retrovia Logistica Verso Điện Biên Phủ, Dic 1953)`,
            `31 Dicembre 1953 (100% RDV / Việt Minh): consolidato il controllo Việt Minh su ${provName} lungo le arterie di rifornimento d'artiglieria destinate all'assedio della conca di Điện Biên Phủ.`,
            'Comintern',
            `Việt Nam Dân chủ Cộng hòa — ${provName} (100% Việt Minh · Retrovia Logistica Nord-Ovest, Dic 1953)`
          );
        }
        if (isRC4Corridor) {
          const rc4Name = rawId === 'VN04' ? 'Cao Bằng' : rawId === 'VN09' ? 'Lạng Sơn' : 'Lào Cai';
          return makeResult(
            'VIE',
            `${rc4Name} (100% RDV / Việt Minh — Fronte Settentrionale & Rifornimenti Cinesi per Điện Biên Phủ, Dic 1953)`,
            "31 Dicembre 1953 (100% Repubblica Democratica del Vietnam): corridoio settentrionale del Việt Bắc lungo il confine cinese che convoglia artiglierie pesanti e rifornimenti dalla RPC (post-armistizio coreano) verso Điện Biên Phủ e il Laos.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Việt Bắc Settentrionale (100% Việt Minh, Dic 1953)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam · Unione Francese, Dic 1953)`,
            "31 Dicembre 1953 (Stato del Vietnam · Nessuna Spartizione al 17° Parallelo): Saigon è capitale dello Stato del Vietnam (Capo di Stato Bảo Đại, governo Principe Bửu Lộc designato a dicembre dopo Nguyễn Văn Tâm) associato all'Unione Francese con crescente sostegno militare USA e comando CEFEO del Gen. Henri Navarre.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Saigon · Capo di Stato Bảo Đại · Gen. Henri Navarre CEFEO, Dic 1953)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Delta del Fiume Rosso'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Stato del Vietnam & Unione Francese · Ponte Aereo verso Điện Biên Phủ, Dic 1953)`,
            "31 Dicembre 1953 (Stato del Vietnam / Unione Francese — Nessun Accordo di Ginevra prima del Luglio 1954): Hà Nội, l'aeroporto di Gia Lâm, il porto di Hải Phòng e i principali capisaldi del Delta restano sotto controllo dello Stato del Vietnam e del CEFEO, fungendo da base di lancio per il ponte aereo di rifornimento verso il campo trincerato di Điện Biên Phủ.",
            'Alleati',
            'Stato del Vietnam & Unione Francese (CEFEO — Gen. Henri Navarre / Gen. René Cogny · Delta del Fiume Rosso, Dic 1953)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            isPmsiHighlands
              ? `${getIndochinaLocalName(meta, 'PMSI')} (Hoàng triều Cương thổ / Altopiani PMSI — Stato del Vietnam, Dic 1953)`
              : `${getIndochinaLocalName(meta, 'Annam')} (Huế, Đà Nẵng & Costa dell'Annam — Stato del Vietnam, Dic 1953)`,
            isPmsiHighlands
              ? "31 Dicembre 1953 (Stato del Vietnam — Dominio della Corona): Altopiani Centrali sotto amministrazione dello Stato del Vietnam alla vigilia dell'Operazione Atlante (gennaio 1954)."
              : "31 Dicembre 1953 (Stato del Vietnam · Nessuna Divisione al 17° Parallelo): Huế, Đà Nẵng (Tourane), Nha Trang e la costa dell'Annam centrale/meridionale restano sotto controllo dello Stato del Vietnam e del CEFEO.",
            'Alleati',
            isPmsiHighlands
              ? 'Stato del Vietnam — Dominio della Corona (Altopiani PMSI, Dic 1953)'
              : 'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO (Annam, Dic 1953)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ, Dic 1953)`,
            "31 Dicembre 1953 (RDV / Việt Minh): Đồng Tháp Mười e Cà Mau–Rừng U Minh restano santuari della resistenza Việt Minh nel delta del Mekong.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Nam Bộ (Việt Minh, Dic 1953)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Annam Settentrionale (100% RDV / Base Invasione Laos Centrale)' : 'Việt Bắc / Tonchino Settentrionale (100% RDV / Việt Minh)'}, Dic 1953)`,
          isInterzone5
            ? "31 Dicembre 1953 (100% RDV): Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della Repubblica Democratica del Vietnam)."
            : isInterzone4
              ? "31 Dicembre 1953 (100% RDV / Việt Minh): Thanh Hóa, Nghệ An, Hà Tĩnh e Quảng Bình costituiscono il trampolino logistico delle colonne Việt Minh penetrate nel Laos centrale fino a Thakhek sul Mekong (25 dicembre 1953)."
              : "31 Dicembre 1953 (100% RDV / Việt Minh): santuario del Việt Bắc al 100% sotto la Repubblica Democratica del Vietnam di Hồ Chí Minh e Võ Nguyên Giáp.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V' : isInterzone4 ? 'Liên khu IV — Base Offensiva Laos' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc 100% RDV, Dic 1953'})`
        );
      }
      if (s >= 29) {
        if (rawId === 'VN05' || cleanId === 'VN05') {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Sơn La')} (Sơn La — 95% RDV / Việt Minh · 5% Unione Francese Campo Trincerato Aerotrasportato di Nà Sản, Dic 1952)`,
            "31 Dicembre 1952 (95% Repubblica Democratica del Vietnam / Việt Minh · 5% Unione Francese / Stato del Vietnam): durante la Campagna del Nord-Ovest (Chiến dịch Tây Bắc, ottobre–dicembre 1952), le divisioni del Việt Minh conquistano Nghĩa Lộ (18 ottobre) e il capoluogo provinciale Sơn La (22 novembre 1952). L'unica posizione tenuta dalle forze dell'Unione Francese nella provincia al 31 dicembre 1952 è il campo trincerato aerotrasportato di Nà Sản (dove la guarnigione del Col. Jean Gilles ha respinto gli assalti di Võ Nguyên Giáp tra il 30 novembre e il 2 dicembre 1952).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (95% Việt Minh — Presa di Sơn La, 22 Nov 1952) / Unione Francese (5% — Campo Trincerato Aerotrasportato di Nà Sản)'
          );
        }
        if (rawId === 'VN01' || rawId === 'VN71' || cleanId === 'VN01' || cleanId === 'VN71') {
          const isDienBien = rawId === 'VN71' || cleanId === 'VN71';
          return makeResult(
            'VIE',
            isDienBien
              ? `${getIndochinaLocalName(meta, 'Điện Biên')} (Điện Biên Phủ — 75% RDV / Việt Minh Occupazione del 30 Novembre 1952 · 25% Unione Francese / Federazione Tai a Lai Châu Nord)`
              : `${getIndochinaLocalName(meta, 'Lai Châu')} (Federazione Tai — 75% RDV / Việt Minh Conca di Điện Biên Phủ · 25% Unione Francese Isolata a Lai Châu e Phong Thổ, Dic 1952)`,
            "31 Dicembre 1952 (75% Repubblica Democratica del Vietnam / Việt Minh · 25% Unione Francese / Stato del Vietnam): durante la Campagna del Nord-Ovest, il 30 novembre 1952 il Việt Minh occupa la conca strategica di Điện Biên Phủ (all'epoca presidiata da una piccola guarnigione franco-tai prima dell'abbandono), avanzando fino al confine con il Laos (che non è ancora invaso nel 1952). Le forze francesi e della Federazione Tai (Đèo Văn Long) restano isolate nella fascia settentrionale (25%) attorno al capoluogo Lai Châu e a Phong Thổ (la rioccupazione francese di Điện Biên Phủ con l'Operazione Castor avverrà solo il 20 novembre 1953).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (75% Việt Minh — Presa di Điện Biên Phủ, 30 Nov 1952) / Unione Francese & Federazione Tai (25% — Isolati a Lai Châu e Phong Thổ)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, rawId)} (Hòa Bình / Paese Mường — 100% RDV / Việt Minh dopo l'Evacuazione Francese del 22–24 Febbraio 1952)`,
            "31 Dicembre 1952 (100% Repubblica Democratica del Vietnam / Việt Minh): tra il 22 e il 24 febbraio 1952 (Operazione Amarante) le truppe dell'Unione Francese sotto il Gen. Raoul Salan completano l'evacuazione della città e del saliente di Hòa Bình e della RC6, ripiegando dietro la Linea De Lattre. L'intera provincia di Hòa Bình torna al 100% sotto il controllo del Việt Minh.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Hòa Bình (100% Việt Minh dopo l\'Evacuazione Francese del 22–24 Feb 1952)'
          );
        }
        if (rawId === 'VN06' || rawId === 'VN68' || cleanId === 'VN06' || cleanId === 'VN68') {
          const provName = (rawId === 'VN06' || cleanId === 'VN06') ? 'Yên Bái' : 'Phú Thọ';
          return makeResult(
            'VIE',
            `${provName} (90% RDV / Việt Minh · 10% Unione Francese — Ritiro Completo dell'Operazione Lorraine dietro la Linea De Lattre, Nov–Dic 1952)`,
            `31 Dicembre 1952 (90% Repubblica Democratica del Vietnam / Việt Minh · 10% Unione Francese): l'Operazione Lorraine francese (29 ottobre – 14 novembre 1952, lanciata per alleggerire la pressione sul Paese Tai) penetra temporaneamente lungo i fiumi Rosso e Claro fino a Phú Thọ e Đoan Hùng, ma dopo l'imboscata di Chân Mộng (17 novembre) si ritira completamente dietro la Linea De Lattre, lasciando ${provName} al 90% sotto saldo controllo Việt Minh.`,
            'Comintern',
            `Việt Nam Dân chủ Cộng hòa — ${provName} (90% Việt Minh · Post-Operazione Lorraine, Nov–Dic 1952)`
          );
        }
        if (isRC4Corridor) {
          const rc4Name = rawId === 'VN04' ? 'Cao Bằng' : rawId === 'VN09' ? 'Lạng Sơn' : 'Lào Cai';
          return makeResult(
            'VIE',
            `${rc4Name} (100% RDV / Việt Minh — Retrovia Logistica del Việt Bắc Settentrionale sul Confine Cinese, Dic 1952)`,
            "31 Dicembre 1952 (100% Repubblica Democratica del Vietnam / Việt Minh): saldamente controllata dalla RDV fin dall'ottobre 1950; attraverso Cao Bằng, Lạng Sơn e Lào Cai affluiscono i rifornimenti che alimentano la vittoriosa Campagna del Nord-Ovest (Chiến dịch Tây Bắc) di Võ Nguyên Giáp.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Việt Bắc Settentrionale (100% Việt Minh, Dic 1952)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam · Governo Nguyễn Văn Tâm, Dic 1952)`,
            "31 Dicembre 1952: Saigon è capitale dello Stato del Vietnam (Capo di Stato Bảo Đại, Primo Ministro Nguyễn Văn Tâm dal giugno 1952) nell'Unione Francese, con l'espansione dei battaglioni dell'Esercito Nazionale Vietnamita e dei rifornimenti MAAG statunitensi.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Saigon · PM Nguyễn Văn Tâm, Dic 1952)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Delta del Fiume Rosso'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Stato del Vietnam & Unione Francese dietro la Linea De Lattre · Infiltrazione Guerrigliera Rurale, Dic 1952)`,
            "31 Dicembre 1952 (Stato del Vietnam / Unione Francese): dopo l'evacuazione di Hòa Bình (22–24 febbraio 1952) e il ritiro dell'Operazione Lorraine (metà novembre 1952), le forze del CEFEO (Gen. Raoul Salan) e dello Stato del Vietnam presidiano il Delta del Fiume Rosso (Hà Nội, Hải Phòng, Bắc Ninh, Hải Dương, Hưng Yên, Thái Bình, Nam Định, Ninh Bình) dietro i bunker della Linea De Lattre, fronteggiando una crescente infiltrazione notturna di guerriglia Việt Minh nelle aree rurali e sostenendo per via aerea il campo trincerato di Nà Sản.",
            'Alleati',
            'Stato del Vietnam & Unione Francese (CEFEO — Gen. Raoul Salan · Linea De Lattre, Dic 1952)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            isPmsiHighlands
              ? `${getIndochinaLocalName(meta, 'PMSI')} (Hoàng triều Cương thổ / Altopiani PMSI — Stato del Vietnam, Dic 1952)`
              : `${getIndochinaLocalName(meta, 'Annam')} (Huế, Đà Nẵng & Costa dell'Annam — Stato del Vietnam, Dic 1952)`,
            isPmsiHighlands
              ? "31 Dicembre 1952: gli Altopiani Centrali (Đà Lạt, Pleiku, Kon Tum, Ban Mê Thuột) restano parte del Dominio della Corona di Bảo Đại nello Stato del Vietnam."
              : "31 Dicembre 1952: Huế, Đà Nẵng (Tourane), Nha Trang e la costa dell'Annam centrale e meridionale restano sotto controllo dello Stato del Vietnam e del CEFEO.",
            'Alleati',
            isPmsiHighlands
              ? 'Stato del Vietnam — Dominio della Corona (Altopiani PMSI, Dic 1952)'
              : 'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO (Annam, Dic 1952)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ, Dic 1952)`,
            "31 Dicembre 1952 (RDV / Việt Minh): il Đồng Tháp Mười e Cà Mau–Rừng U Minh restano santuari della resistenza Việt Minh nel delta del Mekong.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Nam Bộ (Việt Minh, Dic 1952)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Annam Settentrionale (100% RDV / Việt Minh)' : 'Việt Bắc / Tonchino Settentrionale (100% RDV / Việt Minh)'}, Dic 1952)`,
          isInterzone5
            ? "31 Dicembre 1952 (100% RDV): Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della Repubblica Democratica del Vietnam)."
            : isInterzone4
              ? "31 Dicembre 1952 (100% RDV / Việt Minh): Thanh Hóa, Nghệ An, Hà Tĩnh e Quảng Bình restano interamente sotto controllo della Repubblica Democratica del Vietnam, ricollegate direttamente al Việt Bắc attraverso Hòa Bình liberata nel febbraio 1952."
              : "31 Dicembre 1952 (100% RDV / Việt Minh): il santuario del Việt Bắc (Hà Giang, Bắc Kạn, Tuyên Quang, Thái Nguyên oltre a Cao Bằng, Lạng Sơn e Lào Cai) è al 100% sotto la Repubblica Democratica del Vietnam e funge da base d'attacco per la Campagna del Nord-Ovest nel Paese Tai.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V' : isInterzone4 ? 'Liên khu IV — Thanh–Nghệ–Tĩnh' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc 100% RDV, Dic 1952'})`
        );
      }
      if (s >= 28) {
        if (isPaysTai) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Tonchino Nord-Occidentale / Fédération Taï — Stato del Vietnam & Unione Francese, Dic 1951)`,
            "Al 31 dicembre 1951 la Fédération Taï (Lai Châu, Điện Biên Phủ, Sơn La — Dominio della Corona di Đèo Văn Long nello Stato del Vietnam) rimane sotto il controllo dello Stato del Vietnam e dell'Unione Francese.",
            'Alleati',
            'Stato del Vietnam & Unione Francese — Fédération Taï (Pres. Đèo Văn Long · Dic 1951)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Hòa Bình / Paese Mường — Riconquistata nell'Offensiva Francese del 14 Novembre 1951 · Presidiata da Unione Francese / SVN al 31 Dicembre 1951)`,
            "31 Dicembre 1951 (Presidio Unione Francese / Stato del Vietnam sotto Contrattacco Việt Minh): il 14 novembre 1951 le forze dell'Unione Francese (Gen. Jean de Lattre de Tassigny / Gen. Raoul Salan) lanciano l'offensiva oltre la Linea de Lattre riconquistando la città di Hòa Bình, il corridoio del Fiume Nero (Đà) e il massiccio del Ba Vì per spezzare le linee logistiche del Việt Minh tra Việt Bắc e Annam. Al 31 dicembre 1951 infuriano i contrattacchi delle divisioni 304, 308 e 312 di Võ Nguyên Giáp lungo il Fiume Nero e la RC6, ma Hòa Bình resta saldamente presidiata dalle truppe franco-vietnamite (sarà evacuata solo il 22–24 febbraio 1952).",
            'Alleati',
            'Stato del Vietnam & Unione Francese (CEFEO — Saliente Fortificato di Hòa Bình & Corridoio del Fiume Nero, 14 Nov – 31 Dic 1951)'
          );
        }
        if (isRC4Corridor) {
          const rc4Name = rawId === 'VN04' ? 'Cao Bằng' : rawId === 'VN09' ? 'Lạng Sơn' : 'Lào Cai';
          return makeResult(
            'VIE',
            `${rc4Name} (100% RDV / Việt Minh — Rocca Logistica del Việt Bắc Settentrionale sul Confine Cinese, Dic 1951)`,
            "31 Dicembre 1951 (100% Repubblica Democratica del Vietnam / Việt Minh): saldamente controllata dalla RDV fin dall'ottobre 1950; attraverso Cao Bằng, Lạng Sơn e Lào Cai transitano i rifornimenti pesanti dalla RPC che alimentano la controffensiva di Võ Nguyên Giáp sul Fiume Nero e intorno a Hòa Bình.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Việt Bắc Settentrionale (100% Việt Minh, Dic 1951)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam, Dic 1951)`,
            "31 Dicembre 1951: Saigon è capitale dello Stato del Vietnam (Capo di Stato Bảo Đại, PM Trần Văn Hữu) nell'Unione Francese, con il rafforzamento dell'Esercito Nazionale Vietnamita (QĐQGVN) e dell'assistenza MAAG statunitense.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Saigon · PM Trần Văn Hữu, Dic 1951)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Delta del Fiume Rosso'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso & Massiccio del Ba Vì — Linea de Lattre & Base dell'Offensiva su Hòa Bình, Dic 1951)`,
            "31 Dicembre 1951 (Stato del Vietnam / Unione Francese): dal perimetro fortificato della Linea de Lattre (Hà Nội, Sơn Tây / Ba Vì, Hải Phòng, Bắc Ninh, Hải Dương, Hưng Yên, Thái Bình, Nam Định, Ninh Bình), il CEFEO e lo Stato del Vietnam sostengono lo sforzo logistico lungo la Route Coloniale 6 e il Fiume Nero a supporto del saliente di Hòa Bình riconquistato il 14 novembre 1951.",
            'Alleati',
            'Stato del Vietnam & Unione Francese (CEFEO — Gen. de Lattre / Gen. Raoul Salan · Linea de Lattre, Dic 1951)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            isPmsiHighlands
              ? `${getIndochinaLocalName(meta, 'PMSI')} (Hoàng triều Cương thổ / Altopiani PMSI — Stato del Vietnam, Dic 1951)`
              : `${getIndochinaLocalName(meta, 'Annam')} (Huế, Đà Nẵng & Costa dell'Annam — Stato del Vietnam, Dic 1951)`,
            isPmsiHighlands
              ? "31 Dicembre 1951: gli Altopiani Centrali (Đà Lạt, Pleiku, Kon Tum, Ban Mê Thuột) restano parte del Dominio della Corona di Bảo Đại nello Stato del Vietnam."
              : "31 Dicembre 1951: Huế, Đà Nẵng (Tourane), Nha Trang e la costa dell'Annam centrale e meridionale restano sotto controllo dello Stato del Vietnam e del CEFEO.",
            'Alleati',
            isPmsiHighlands
              ? 'Stato del Vietnam — Dominio della Corona (Altopiani PMSI, Dic 1951)'
              : 'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO (Annam, Dic 1951)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ, Dic 1951)`,
            "31 Dicembre 1951 (RDV / Việt Minh): il Đồng Tháp Mười e Cà Mau–Rừng U Minh restano santuari della resistenza Việt Minh nel delta del Mekong.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Nam Bộ (Việt Minh, Dic 1951)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Annam Settentrionale (100% RDV / Việt Minh)' : 'Việt Bắc / Tonchino Settentrionale (100% RDV / Việt Minh)'}, Dic 1951)`,
          isInterzone5
            ? "31 Dicembre 1951 (100% RDV): Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della Repubblica Democratica del Vietnam)."
            : isInterzone4
              ? "31 Dicembre 1951 (100% RDV / Việt Minh): Thanh Hóa, Nghệ An, Hà Tĩnh e Quảng Bình restano interamente sotto controllo della Repubblica Democratica del Vietnam e riforniscono le divisioni di Giáp impegnate nella battaglia di Hòa Bình."
              : "31 Dicembre 1951 (100% RDV / Việt Minh): l'intero santuario del Việt Bắc (Hà Giang, Bắc Kạn, Tuyên Quang, Thái Nguyên, Yên Bái, Phú Thọ oltre a Cao Bằng, Lạng Sơn e Lào Cai) rimane al 100% sotto la Repubblica Democratica del Vietnam, da cui Võ Nguyên Giáp alimenta i contrattacchi lungo il Fiume Nero contro il saliente francese di Hòa Bình.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V' : isInterzone4 ? 'Liên khu IV — Thanh–Nghệ–Tĩnh' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc 100% RDV, Dic 1951'})`
        );
      }
      if (s >= 27) {
        if (isPaysTai) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Tonchino Nord-Occidentale / Fédération Taï — Stato del Vietnam & Unione Francese, Giu 1951)`,
            "Al 30 giugno 1951 la Fédération Taï (Lai Châu, Điện Biên Phủ, Sơn La — Dominio della Corona di Đèo Văn Long nello Stato del Vietnam) rimane stabilmente sotto il controllo dello Stato del Vietnam e dell'Unione Francese, collegata per ponte aereo con il Delta fortificato.",
            'Alleati',
            'Stato del Vietnam & Unione Francese — Fédération Taï (Pres. Đèo Văn Long · Giu 1951)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, rawId)} (Hòa Bình / Paese Mường — 100% RDV / Việt Minh, Giu 1951)`,
            "30 Giugno 1951 (100% Repubblica Democratica del Vietnam / Việt Minh): il settore di Hòa Bình resta stabilmente in mano Việt Minh, garantendo il corridoio logistico tra il Việt Bắc e il Liên khu IV lungo l'esterno della Linea de Lattre.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Hòa Bình (100% Việt Minh, Giu 1951)'
          );
        }
        if (isRC4Corridor) {
          const rc4Name = rawId === 'VN04' ? 'Cao Bằng' : rawId === 'VN09' ? 'Lạng Sơn' : 'Lào Cai';
          return makeResult(
            'VIE',
            `${rc4Name} (100% RDV / Việt Minh — Việt Bắc Settentrionale, Giu 1951)`,
            "30 Giugno 1951 (100% Repubblica Democratica del Vietnam / Việt Minh): saldamente controllata dalla RDV fin dalla vittoria sulla RC4 nell'ottobre 1950; dopo il fallimento delle tre offensive convenzionali sul Delta del Fiume Rosso (Vĩnh Yên, Mạo Khê, Fiume Đáy), le divisioni regolari di Võ Nguyên Giáp ripiegano nelle basi del Việt Bắc.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Việt Bắc Settentrionale (100% Việt Minh, Giu 1951)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam, Giu 1951)`,
            "30 Giugno 1951: Saigon è capitale dello Stato del Vietnam (Bảo Đại, PM Trần Văn Hữu) nell'Unione Francese con rifornimenti statunitensi MAAG e consolidamento amministrativo dopo le vittorie difensive del Gen. de Lattre nel Tonchino.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Saigon · PM Trần Văn Hữu, Giu 1951)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Delta del Fiume Rosso'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Consolidamento Linea de Lattre dopo Vĩnh Yên, Mạo Khê & Fiume Đáy, Giu 1951)`,
            "30 Giugno 1951 (Stato del Vietnam / Unione Francese): tra gennaio e giugno 1951 le forze dell'Unione Francese guidate dal Gen. Jean de Lattre de Tassigny respingono tutte e tre le grandi offensive convenzionali di Võ Nguyên Giáp contro il Delta del Fiume Rosso — Vĩnh Yên (gennaio), Mạo Khê (marzo) e Fiume Đáy / Ninh Bình (maggio–giugno) — consolidando stabilmente Hà Nội, Hải Phòng, Bắc Ninh, Hải Dương, Hưng Yên, Thái Bình, Nam Định, Ninh Bình e la pianura di Vĩnh Phúc lungo la Linea Fortificata de Lattre.",
            'Alleati',
            'Stato del Vietnam & Unione Francese (CEFEO — Gen. Jean de Lattre de Tassigny · Linea de Lattre, Giu 1951)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            isPmsiHighlands
              ? `${getIndochinaLocalName(meta, 'PMSI')} (Hoàng triều Cương thổ / Altopiani PMSI — Stato del Vietnam, Giu 1951)`
              : `${getIndochinaLocalName(meta, 'Annam')} (Huế, Đà Nẵng & Costa dell'Annam — Stato del Vietnam, Giu 1951)`,
            isPmsiHighlands
              ? "30 Giugno 1951: gli Altopiani Centrali (Đà Lạt, Pleiku, Kon Tum, Ban Mê Thuột) restano parte del Dominio della Corona di Bảo Đại nello Stato del Vietnam."
              : "30 Giugno 1951: Huế, Đà Nẵng (Tourane), Nha Trang e la costa dell'Annam centrale e meridionale restano sotto controllo dello Stato del Vietnam e del CEFEO.",
            'Alleati',
            isPmsiHighlands
              ? 'Stato del Vietnam — Dominio della Corona (Altopiani PMSI, Giu 1951)'
              : 'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO (Annam, Giu 1951)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ, Giu 1951)`,
            "30 Giugno 1951 (RDV / Việt Minh): il Đồng Tháp Mười e Cà Mau–Rừng U Minh restano santuari della resistenza Việt Minh nel delta del Mekong.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Nam Bộ (Việt Minh, Giu 1951)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Annam Settentrionale (100% RDV / Việt Minh)' : 'Việt Bắc / Tonchino Settentrionale (100% RDV / Việt Minh)'}, Giu 1951)`,
          isInterzone5
            ? "30 Giugno 1951 (100% RDV): Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della Repubblica Democratica del Vietnam)."
            : isInterzone4
              ? "30 Giugno 1951 (100% RDV / Việt Minh): Thanh Hóa, Nghệ An, Hà Tĩnh e Quảng Bình restano interamente sotto controllo della Repubblica Democratica del Vietnam dopo l'offensiva di maggio–giugno sul Fiume Đáy / Ninh Bình."
              : "30 Giugno 1951 (100% RDV / Việt Minh): fallite le tre offensive convenzionali sul Delta del Fiume Rosso (Vĩnh Yên, Mạo Khê, Fiume Đáy) contro la Linea de Lattre, l'intero Việt Bắc (Hà Giang, Bắc Kạn, Tuyên Quang, Thái Nguyên, Yên Bái, Phú Thọ oltre a Cao Bằng, Lạng Sơn, Lào Cai e Hòa Bình) resta saldamente al 100% sotto la Repubblica Democratica del Vietnam.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V' : isInterzone4 ? 'Liên khu IV — Thanh–Nghệ–Tĩnh' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc 100% RDV'})`
        );
      }
      if (s >= 26) {
        if (isPaysTai) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Fédération Taï — Enclave Dominio della Corona Isolata dopo la RC4, Dic 1950)`,
            "Al 31 dicembre 1950 la Fédération Taï di Đèo Văn Long (Lai Châu, Sơn La e Điện Biên Phủ, Dominio della Corona dello Stato del Vietnam) resiste nell'alto Fiume Nero sotto protezione CEFEO ma rimane strategicamente esposta dopo l'evacuazione francese di Lào Cai e Hòa Bình (novembre 1950).",
            'Alleati',
            'Stato del Vietnam — Fédération Taï / CEFEO (Pres. Đèo Văn Long, Dic 1950)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, rawId)} (Hòa Bình / Paese Mường — Liberato dal Việt Minh Nov 1950)`,
            "31 Dicembre 1950 (Repubblica Democratica del Vietnam): dopo la disfatta francese sulla RC4, il CEFEO evacua Hòa Bình nel novembre 1950. Il Việt Minh ristabilisce la continuità territoriale tra il Việt Bắc e il Liên khu IV, isolando la Fédération Taï dal Delta del Fiume Rosso.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Zona di Hòa Bình (Việt Minh, Dic 1950)'
          );
        }
        if (isRC4Corridor) {
          const rc4Name = rawId === 'VN04' ? 'Cao Bằng' : rawId === 'VN09' ? 'Lạng Sơn' : 'Lào Cai';
          return makeResult(
            'VIE',
            `${rc4Name} (100% RDV / Việt Minh — Disfatta Francese sulla Route Coloniale 4 Ott–Nov 1950)`,
            `31 Dicembre 1950 (100% Repubblica Democratica del Vietnam): nella Campagna di Frontiera (Chiến dịch Biên giới, 16 set – 17 ott 1950) il Việt Minh di Võ Nguyên Giáp espugna Đông Khê, annienta le colonne Le Page e Charton a Cốc Xá e costringe i francesi a evacuare Cao Bằng, Thất Khê, Lạng Sơn (17 ott) e Lào Cai (3 nov), aprendo interamente il confine sino-vietnamita ai rifornimenti della RPC.`,
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Zona di Frontiera Liberata RC4 (Việt Minh, Ott–Dic 1950)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam & Accordi di Pau, Dicembre 1950)`,
            "Al 31 dicembre 1950 Saigon è la capitale dello Stato del Vietnam (Capo di Stato Bảo Đại, PM Trần Văn Hữu) che completa gli Accordi di Pau (27 nov – dic 1950) e avvia la costituzione dell'Esercito Nazionale Vietnamita con il sostegno militare USA (MAAG) e l'arrivo del Gen. Jean de Lattre de Tassigny (17 dicembre 1950).",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Bảo Đại · Gen. de Lattre · MAAG, Dic 1950)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const isAnthracite = rawId === 'VN18' || rawId === 'VN67';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Tonkin Delta'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Difesa Linea de Lattre & CEFEO, Dicembre 1950)`,
            isAnthracite
              ? "Al 31 dicembre 1950 i vescovadi di Phát Diệm (Ninh Bình) e Bùi Chu (Nam Định) presidiano con le milizie locali e il CEFEO il settore meridionale del Delta entro il nuovo perimetro difensivo ordinato da de Lattre."
              : "Al 31 dicembre 1950, dopo il disastro sulla RC4 e la caduta di Lạng Sơn, il nuovo Alto Commissario e Comandante Gen. Jean de Lattre de Tassigny (giunto il 17 dicembre 1950) ferma lo sgombero di Hà Nội, rialza il morale CEFEO e avvia i lavori della Linea Fortificata de Lattre attorno al Delta Hà Nội–Hải Phòng.",
            'Alleati',
            'Stato del Vietnam & CEFEO Tonkin (Gen. Jean de Lattre de Tassigny · Linea de Lattre, Dic 1950)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            isPmsiHighlands
              ? `${getIndochinaLocalName(meta, 'PMSI')} (Hoàng triều Cương thổ / Altopiani PMSI — Stato del Vietnam, Dicembre 1950)`
              : `${getIndochinaLocalName(meta, 'Annam')} (Huế, Tourane & Costa dell'Annam — Stato del Vietnam, Dicembre 1950)`,
            isPmsiHighlands
              ? "Al 31 dicembre 1950 gli Altopiani Centrali delle minoranze Montagnard (Đà Lạt, Pleiku, Kon Tum, Ban Mê Thuột) restano parte del Dominio della Corona di Bảo Đại nello Stato del Vietnam."
              : "Al 31 dicembre 1950 Huế, Tourane (Đà Nẵng), Nha Trang e la costa dell'Annam meridionale restano sotto l'amministrazione dello Stato del Vietnam e il presidio del CEFEO.",
            'Alleati',
            isPmsiHighlands
              ? 'Stato del Vietnam — Dominio della Corona (Altopiani PMSI, Dic 1950)'
              : 'Stato del Vietnam (Quốc gia Việt Nam — PM Trần Văn Hữu) & CEFEO (Annam)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ — Dicembre 1950)`,
            rawId === 'VN45'
              ? "Al 31 dicembre 1950 la piana del Đồng Tháp Mười (Zona Militare 8) rimane la roccaforte principale della Repubblica Democratica del Vietnam nel delta del Mekong."
              : "Al 31 dicembre 1950 la penisola di Cà Mau e la foresta di Rừng U Minh (Zona Militare 9) restano saldo bastione della Repubblica Democratica del Vietnam nel Nam Bộ.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — UBHC Kháng chiến Nam Bộ (Việt Minh, Dic 1950)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Zona Libera Liên khu IV' : 'Việt Bắc — Confine Cinese Aperto & Riarmo Regolare'}, Dicembre 1950)`,
          isInterzone5
            ? "Al 31 dicembre 1950 la Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della RDV) consolida il fronte centro-meridionale."
            : isInterzone4
              ? "Al 31 dicembre 1950 la Zona Libera di Thanh–Nghệ–Tĩnh–Bình (Liên khu IV) riceve rifornimenti via Hòa Bình appena liberata (novembre 1950) preparandosi all'offensiva del Delta."
              : "Al 31 dicembre 1950, dopo la liberazione dell'intera fascia di confine sulla RC4 (Cao Bằng–Lạng Sơn–Lào Cai), il Việt Bắc dispone di collegamenti logistici terrestri ininterrotti con la Repubblica Popolare Cinese per le divisioni regolari di Giáp (308ª, 304ª, 312ª) alla vigilia della Campagna Trần Hưng Đạo.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V — Vùng Tự Do' : isInterzone4 ? 'Liên khu IV — Thanh–Nghệ–Tĩnh–Bình' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc · Confine RPC Aperto'})`
        );
      }
      if (s >= 25) {
        if (isPaysTai) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Hoàng triều Cương thổ / Fédération Taï — Stato del Vietnam, Giugno 1950)`,
            "Al 30 giugno 1950 la Fédération Taï di Đèo Văn Long (Lai Châu, Sơn La e Điện Biên Phủ) — inquadrata dal decreto di Bảo Đại del 15 aprile 1950 nello statuto autonomo del Dominio della Corona (Hoàng triều Cương thổ) — presidia con il CEFEO l'alto Fiume Nero davanti al confine dello Yunnan.",
            'Alleati',
            'Stato del Vietnam — Dominio della Corona (Hoàng triều Cương thổ · Pres. Đèo Văn Long / CEFEO)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Hoàng triều Cương thổ / Pays Mường — Stato del Vietnam, Giugno 1950)`,
            "Al 30 giugno 1950 il Paese Mường di Hòa Bình (annesso da Bảo Đại al Dominio della Corona con decreto del 15 aprile 1950) funge da cerniera strategica tra il Delta del Fiume Rosso e l'alta valle del Fiume Nero.",
            'Alleati',
            'Stato del Vietnam — Dominio della Corona (Hoàng triều Cương thổ · Hòa Bình / CEFEO)'
          );
        }
        if (isRC4Corridor) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Corridoio RC4 — Scontro di Đông Khê & Presidio CEFEO, Giugno 1950)`,
            "Al 30 giugno 1950 i capisaldi franco-vietnamiti della Route Coloniale 4 (Lạng Sơn, Thất Khê, Đông Khê, Cao Bằng e Lào Cai) restano ancora in mano al CEFEO e allo Stato del Vietnam: il 25–27 maggio 1950 il 174° Reggimento Việt Minh aveva espugnato brevemente Đông Khê, subito ripresa dai paracadutisti francesi del 3e BCCP il 27 maggio, preludio alla grande Campagna di Frontiera d'autunno.",
            'Alleati',
            'Stato del Vietnam / CEFEO RC4 (Gén. Marcel Carpentier · Capisaldi RC4, Giu 1950)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam & Aiuti USA MAAG, Giugno 1950)`,
            "Al 30 giugno 1950 Saigon è la capitale dello Stato del Vietnam riconosciuto da USA e Regno Unito (7 febbraio 1950) e guidato dal Primo Ministro Trần Văn Hữu (nominato il 27 aprile / 6 maggio 1950). Dopo le proteste studentesche antiamericane di marzo, Washington avvia a maggio i primi aiuti militari diretti (MAAG Indochina) e il 29 giugno si apre in Francia la Conferenza di Pau.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Bảo Đại · PM Trần Văn Hữu · Capitale Saigon, Giu 1950)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const isAnthracite = rawId === 'VN18' || rawId === 'VN67';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Tonkin Delta'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Stato del Vietnam & Presidio CEFEO, Giugno 1950)`,
            isAnthracite
              ? "Al 30 giugno 1950 i vescovadi cattolici di Phát Diệm (Ninh Bình) e Bùi Chu (Nam Định), integrati dalle operazioni CEFEO dell'autunno 1949 e dalle milizie diocesane di mons. Lê Hữu Từ, consolidano il perimetro meridionale del Delta nello Stato del Vietnam."
              : "Al 30 giugno 1950 le forze del Gén. Marcel Alessandri e lo Stato del Vietnam presidiavano saldamente Hà Nội, Hải Phòng e l'intero Delta del Fiume Rosso (consolidato anche a Thái Bình nel febbraio 1950), ricevendo i primi rifornimenti statunitensi di fronte al riarmo Việt Minh nel Việt Bắc.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO Tonkin (Gén. Alessandri / Carpentier, Giu 1950)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            isPmsiHighlands
              ? `${getIndochinaLocalName(meta, 'PMSI')} (Hoàng triều Cương thổ / Altopiani PMSI — Stato del Vietnam, Giugno 1950)`
              : `${getIndochinaLocalName(meta, 'Annam')} (Huế, Tourane & Costa dell'Annam — Stato del Vietnam, Giugno 1950)`,
            isPmsiHighlands
              ? "Al 30 giugno 1950 gli Altopiani Centrali delle minoranze Montagnard (PMSI: Đà Lạt, Pleiku, Kon Tum, Ban Mê Thuột) costituiscono con il decreto di Bảo Đại del 15 aprile 1950 il Dominio della Corona (Hoàng triều Cương thổ), amministrato direttamente dal Capo dello Stato nel quadro dell'Unione Francese."
              : "Al 30 giugno 1950 Huế, Tourane (Đà Nẵng), Nha Trang e la fascia costiera dell'Annam meridionale restano sotto l'amministrazione dello Stato del Vietnam (PM Trần Văn Hữu) e il presidio militare del CEFEO.",
            'Alleati',
            isPmsiHighlands
              ? 'Stato del Vietnam — Dominio della Corona (Hoàng triều Cương thổ · Altopiani PMSI, Giu 1950)'
              : 'Stato del Vietnam (Quốc gia Việt Nam — PM Trần Văn Hữu) & Union Française (Annam)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ — Giugno 1950)`,
            rawId === 'VN45'
              ? "Al 30 giugno 1950 la piana alluvionale del Đồng Tháp Mười (Zona Militare 8) rimane la roccaforte principale della Repubblica Democratica del Vietnam (UBHC Kháng chiến Nam Bộ) nel delta del Mekong."
              : "Al 30 giugno 1950 la penisola di Cà Mau e la foresta di Rừng U Minh (Zona Militare 9) restano saldo bastione della Repubblica Democratica del Vietnam (Việt Minh) nel Nam Bộ.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — UBHC Kháng chiến Nam Bộ (Việt Minh, Giu 1950)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Zona Libera Liên khu IV' : 'Việt Bắc — Riconoscimento RPC/URSS & Scontro di Đông Khê'}, Giugno 1950)`,
          isInterzone5
            ? "Al 30 giugno 1950 la Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della RDV) sostiene lo sforzo militare ed economico del Việt Minh nel Vietnam centro-meridionale."
            : isInterzone4
              ? "Al 30 giugno 1950 la Zona Libera di Thanh–Nghệ–Tĩnh–Bình (Liên khu IV della RDV) assicura mobilitazione civile e retrovia logistica al governo di Hồ Chí Minh tra il Tonchino e il fronte di Bình–Trị–Thiên."
              : "Al 30 giugno 1950 la Repubblica Democratica del Vietnam — riconosciuta diplomaticamente da Cina (18 gennaio) e URSS (30 gennaio 1950) — completa nel Việt Bắc la formazione di divisioni regolari equipaggiate con il sostegno dei consiglieri cinesi (CMAG di Wei Guoqing), sferrando a maggio un primo attacco su Đông Khê prima dell'offensiva generale d'autunno.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V — Vùng Tự Do' : isInterzone4 ? 'Liên khu IV — Thanh–Nghệ–Tĩnh–Bình' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc · Riconoscimento RPC/URSS'})`
        );
      }
      if (s >= 24) {
        if (isPaysTai) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Fédération Taï — Stato del Vietnam & Arrivo EPL a Ovest, Dicembre 1949)`,
            "Al 31 dicembre 1949 la Fédération Taï di Đèo Văn Long (Lai Châu, Sơn La e conca di Điện Biên Phủ) presidia l'alto Fiume Nero nello Stato del Vietnam associato all'Unione Francese, mentre a dicembre la caduta dello Yunnan meridionale porta le forze cinesi comuniste a ridosso del confine settentrionale.",
            'Alleati',
            'Stato del Vietnam / Union Française — Fédération Taï (Pres. Đèo Văn Long / CEFEO)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Pays Mường — Stato del Vietnam & CEFEO, Dicembre 1949)`,
            "Al 31 dicembre 1949 il Territorio Autonomo Mường di Hòa Bình rimane cardine difensivo tra il Delta del Fiume Rosso e la Fédération Taï sotto il governo dello Stato del Vietnam di Bảo Đại.",
            'Alleati',
            'Stato del Vietnam / Union Française — Territoire Autonome Mường (Hòa Bình / CEFEO)'
          );
        }
        if (isRC4Corridor) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Corridoio RC4 Lạng Sơn – Cao Bằng – Lào Cai — Pressione EPL/Việt Minh, Dicembre 1949)`,
            "Al 31 dicembre 1949 l'arrivo dell'Esercito Popolare di Liberazione della Repubblica Popolare Cinese (RPC) al valico di Zhennanguan (11 dicembre) e lungo i confini del Tonchino (Lạng Sơn, Cao Bằng, Lào Cai) rompe l'isolamento della Repubblica Democratica del Vietnam (Việt Minh). Dal 13 dicembre le autorità del CEFEO (Gén. Marcel Carpentier) disarmano e internano oltre 30.000 militari nazionalisti cinesi del KMT (Gen. Huang Jie) ripiegati nel settore di Lạng Sơn, mentre i capisaldi della Route Coloniale 4 restano esposti a crescente assedio.",
            'Alleati',
            'Stato del Vietnam / CEFEO RC4 (Gén. Marcel Carpentier · Confine Tonchino-RPC, Dic 1949)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina — Stato del Vietnam di Bảo Đại, Dicembre 1949)`,
            "Al 31 dicembre 1949 Saigon è la capitale dello Stato del Vietnam (Quốc gia Việt Nam — Accordi dell'Eliseo e convenzioni applicative firmate il 30 dicembre 1949 con Léon Pignon) guidato dal Capo di Stato Bảo Đại all'interno dell'Unione Francese, sostenuto militarmente dal CEFEO (Gén. Marcel Carpentier) e dalle milizie Cao Đài/Hòa Hảo.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Capo di Stato Bảo Đại · Capitale Saigon)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          // Phát Diệm (Ninh Bình VN18) e Bùi Chu (Nam Định VN67) sono i due vescovadi cattolici investiti dall'Operazione Anthracite (16 ott – nov 1949)
          const isAnthracite = rawId === 'VN18' || rawId === 'VN67';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Tonkin Delta'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Stato del Vietnam & ${isAnthracite ? 'Operazione Anthracite' : 'Presidio CEFEO'}, Dicembre 1949)`,
            isAnthracite
              ? "Nell'ottobre–novembre 1949 l'Operazione Anthracite delle truppe franco-vietnamite (paracadutisti e Dinassaut 3) entra nei vescovadi cattolici meridionali del Delta — Phát Diệm (Ninh Bình) e Bùi Chu (Nam Định) — integrando le milizie locali del vescovo Lê Hữu Từ nel perimetro difensivo del CEFEO e dello Stato del Vietnam."
              : "Al 31 dicembre 1949 Hà Nội, Hải Phòng e i centri fortificati del Delta del Fiume Rosso restano saldi nello Stato del Vietnam (Quốc gia Việt Nam) sotto presidio del CEFEO (Gén. Marcel Carpentier / Gen. Alessandri) nonostante l'arrivo dell'EPL cinese ai confini settentrionali del Việt Bắc.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO Tonkin (Gén. Marcel Carpentier)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Annam')} (Huế, Tourane & Altopiani PMSI — Stato del Vietnam, Dicembre 1949)`,
            "Al 31 dicembre 1949 Huế, Tourane (Đà Nẵng), Nha Trang e gli Altopiani Centrali del PMSI (Đà Lạt, Pleiku, Ban Mê Thuột) restano amministrati dallo Stato del Vietnam associato all'Unione Francese con presidio militare CEFEO.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Bảo Đại) & Union Française (Annam / PMSI)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Việt Minh del Nam Bộ — Dicembre 1949)`,
            rawId === 'VN45'
              ? "Al 31 dicembre 1949 la piana paludosa del Đồng Tháp Mười (Zona Militare 8) rimane saldo bastione della Repubblica Democratica del Vietnam (Việt Minh) nel delta del Mekong."
              : "Al 31 dicembre 1949 la penisola di Cà Mau e U Minh (Zona Militare 9) restano sotto fermo controllo della Repubblica Democratica del Vietnam (Việt Minh).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — UBHC Kháng chiến Nam Bộ (Việt Minh)'
          );
        }
        const isInterzone4 = rawId === 'VN21' || rawId === 'VN22' || rawId === 'VN23' || rawId === 'VN24';
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Liên khu V' : isInterzone4 ? 'Zona Libera Liên khu IV' : 'Việt Bắc & Confine Cinese — Collegamento con la RPC'}, Dicembre 1949)`,
          isInterzone5
            ? "Al 31 dicembre 1949 la Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della RDV) consolida l'amministrazione rivoluzionaria del Việt Minh tra l'Annam centrale e il PMSI."
            : isInterzone4
              ? "Al 31 dicembre 1949 la Zona Libera di Thanh–Nghệ–Tĩnh–Bình (Liên khu IV della RDV) costituisce la principale retrovia demografica, agricola e logistica del Việt Minh nel Vietnam centro-settentrionale, sostenendo il fronte guerrigliero di Bình–Trị–Thiên verso Huế."
              : "Dicembre 1949: la vittoria dell'Esercito Popolare di Liberazione della Repubblica Popolare Cinese nel Guangxi (caduta di Zhennanguan l'11 dicembre) rompe l'accerchiamento del Việt Bắc e apre il corridoio di rifornimento strategico dalla Cina comunista alla Repubblica Democratica del Vietnam di Hồ Chí Minh e Võ Nguyên Giáp.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V — Vùng Tự Do' : isInterzone4 ? 'Liên khu IV — Thanh–Nghệ–Tĩnh–Bình' : 'Hồ Chí Minh / Võ Nguyên Giáp — Việt Bắc & Confine RPC'})`
        );
      }
      if (s >= 23) {
        if (isPaysTai) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Fédération Taï / Pays Taï — Associata allo Stato del Vietnam, Giugno 1949)`,
            "Al 30 giugno 1949, dopo gli Accordi dell'Eliseo (8 marzo) e la proclamazione dello Stato del Vietnam guidato da Bảo Đại (14 giugno 1949), la Fédération Taï (Lai Châu, Sơn La e conca di Điện Biên Phủ sotto Đèo Văn Long) resta presidiata dal CEFEO nell'ambito associato dell'Unione Francese lungo l'alto Fiume Nero.",
            'Alleati',
            'Stato del Vietnam / Union Française — Fédération Taï (Pres. Đèo Văn Long / CEFEO)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Pays Mường — Stato del Vietnam & Unione Francese, Giugno 1949)`,
            "Al 30 giugno 1949 il Territorio Autonomo Mường di Hòa Bình funge da cardine difensivo del neonato Stato del Vietnam (Quốc gia Việt Nam) e del CEFEO tra il Delta del Fiume Rosso e la Fédération Taï contro la pressione del Việt Minh dal Việt Bắc e da Thanh Hóa.",
            'Alleati',
            'Stato del Vietnam / Union Française — Territoire Autonome Mường (Hòa Bình / CEFEO)'
          );
        }
        if (isRC4Corridor) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, rawId)} (Corridoio Fortificato RC4 & Alto Fiume Rosso — Stato del Vietnam / CEFEO, Giugno 1949)`,
            "Al 30 giugno 1949 le piazzeforti fortificate della Route Coloniale 4 (Cao Bằng – Đông Khê – Thất Khê – Lạng Sơn) e di Lào Cai rappresentano gli avamposti di frontiera del CEFEO e dello Stato del Vietnam di Bảo Đại (proclamato il 14 giugno), sempre più esposti dopo l'avanzata comunista cinese a sud dello Yangtze.",
            'Alleati',
            'Stato del Vietnam / Union Française — CEFEO Zone Nord & RC4 (Gén. Roger Blaizot)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Cochinchine')} (Saigon & Cocincina Unificata — Capitale dello Stato del Vietnam, 14 Giugno 1949)`,
            "In attuazione degli Accordi dell'Eliseo dell'8 marzo 1949 e della legge francese del 4 giugno 1949 che abroga lo statuto coloniale separato della Cocincina, il 14 giugno 1949 l'ex imperatore Bảo Đại proclama solennemente a Saigon lo Stato del Vietnam (Quốc gia Việt Nam), Stato Associato all'interno dell'Unione Francese con capitale Saigon, sostenuto dal CEFEO e dalle milizie Cao Đài/Hòa Hảo contro la guerriglia del Việt Minh.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Capo di Stato Bảo Đại · Capitale Saigon, 14 Giu 1949)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (getIndochinaLocalName(meta, 'Tonkin Delta'));
          return makeResult(
            'SVN',
            `${cityName} (Delta del Fiume Rosso — Stato del Vietnam & Presidio CEFEO, Giugno 1949)`,
            "Al 30 giugno 1949 Hà Nội, Hải Phòng, il bacino minerario di Hòn Gai–Cẩm Phả e le città del Delta del Fiume Rosso fanno parte integrante del nuovo Stato del Vietnam (Quốc gia Việt Nam, 14 giugno 1949) sotto egida militare del CEFEO, pur fronteggiando l'intensa penetrazione rurale del Liên khu III del Việt Minh.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam) & CEFEO Tonkin (Haut-Commissaire Léon Pignon)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'SVN',
            `${getIndochinaLocalName(meta, 'Annam')} (Huế, Tourane & Altopiani PMSI — Stato del Vietnam, Giugno 1949)`,
            "Al 30 giugno 1949 Huế, la base aeronavale di Tourane (Đà Nẵng), Cam Ranh/Nha Trang e gli Altopiani Centrali PMSI (Đà Lạt, Pleiku, Ban Mê Thuột) passano sotto lo Stato del Vietnam associato all'Unione Francese (Accordi dell'Eliseo / 14 giugno 1949), presidiati dal CEFEO tra Liên khu IV e Liên khu V.",
            'Alleati',
            'Stato del Vietnam (Quốc gia Việt Nam — Bảo Đại) & Union Française (Annam / PMSI)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${getIndochinaLocalName(meta, 'Nam Bộ')} (Santuario Guerrigliero del Nam Bộ — ${rawId === 'VN45' ? 'Đồng Tháp Mười' : 'Rừng U Minh / Cà Mau'}, Giugno 1949)`,
            rawId === 'VN45'
              ? "Al 30 giugno 1949 la piana paludosa del Đồng Tháp Mười resta la roccaforte inespugnata del Việt Minh nel Nam Bộ (Zona Militare 8), in aperta ostilità armata contro il neo-proclamato Stato del Vietnam di Bảo Đại e i battelli Dinassaut francesi."
              : "Al 30 giugno 1949 la foresta alluvionale di Rừng U Minh e la penisola di Cà Mau consolidano la Zona Militare 9 della Repubblica Democratica del Vietnam contro lo Stato del Vietnam sostenuto dalla Francia.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — UBHC Kháng chiến Nam Bộ (Việt Minh)'
          );
        }
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${getIndochinaLocalName(meta, 'Việt Bắc')} (${isInterzone5 ? 'Zona Libera Nam-Ngãi-Bình-Phú · Liên khu V' : 'Santuario del Việt Bắc & Interzona IV'} — Giugno 1949)`,
          isInterzone5
            ? "Al 30 giugno 1949 la Zona Libera di Nam–Ngãi–Bình–Phú (Liên khu V della RDV) respinge le operazioni francesi mantenendo amministrazione rivoluzionaria autonoma e fabbriche d'armi tra Tourane e gli altopiani del PMSI."
            : "Al 30 giugno 1949 il governo di Hồ Chí Minh e l'Armata Popolare di Võ Nguyên Giáp controllano stabilmente il santuario montano del Việt Bắc (Liên khu I) e l'Interzona IV (Thanh Hóa–Nghệ An–Hà Tĩnh), rigettando come governo fantoccio lo Stato del Vietnam di Bảo Đại (14 giugno) mentre le vittorie comuniste cinesi oltre lo Yangtze aprono la prospettiva di un confine alleato a nord.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V — Vùng Tự Do Nam-Ngãi-Bình-Phú' : 'Hồ Chí Minh / Gen. Võ Nguyên Giáp — Căn cứ địa Việt Bắc & Liên khu IV'})`
        );
      }
      if (s >= 22) {
        if (isPaysTai) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : rawId} (Fédération Taï / Pays Taï — Đèo Văn Long, Unione Francese)`,
            "Istituita nel marzo–luglio 1948 con capitale Lai Châu sotto la presidenza di Đèo Văn Long e consolidata nell'autunno 1948 dal nuovo Alto Commissario Léon Pignon come baluardo etnico nell'Unione Francese: la Fédération Taï (Sip Song Chau Tai — Lai Châu, Sơn La e la conca di Điện Biên Phủ / Muang Thaeng) presidia il bacino del Fiume Nero saldando il Tonchino nord-occidentale all'Alto Laos contro il Việt Bắc.",
            'Alleati',
            'Union Française — Fédération Taï (Pays Taï — Pres. Đèo Văn Long / CEFEO)'
          );
        }
        if (isPaysMuong) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : rawId} (Pays Mường — Territorio Autonomo Mường, Unione Francese)`,
            "Al 31 dicembre 1948 il Territorio Autonomo Mường attorno a Hòa Bình funge da cerniera strategica tra il Delta del Fiume Rosso e la Fédération Taï lungo il corso inferiore del Fiume Nero, presidiato da guarnigioni del CEFEO e milizie ausiliarie Mường contro le infiltrazioni del Quân Đội Nhân Dân dal Việt Bắc e dal Thanh Hóa.",
            'Alleati',
            'Union Française — Territoire Autonome Mường (Hòa Bình / CEFEO)'
          );
        }
        if (isRC4Corridor) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : rawId} (Corridoio Fortificato RC4 & Alto Fiume Rosso — Assedio Invernale, Dicembre 1948)`,
            "Al 31 dicembre 1948, dopo la drammatica difesa legionaria di Phủ Thông Hóa (25–26 luglio 1948 lungo la RC3bis), i capisaldi isolati del CEFEO (Gen. Roger Blaizot) lungo la Route Coloniale 4 (Cao Bằng – Đông Khê – Thất Khê – Lạng Sơn) e Lào Cai fronteggiano l'accerchiamento continuo del Liên khu I, reso ancor più critico dalle vittorie comuniste cinesi in Manciuria oltre il confine settentrionale.",
            'Alleati',
            'Union Française — CEFEO Zone Opérationnelle Nord & RC4 (Gén. Roger Blaizot)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : 'Cochinchine'} (Cocincina — Governo Centrale Provvisorio del Vietnam & Nam Bộ Conteso, Dicembre 1948)`,
            "Al 31 dicembre 1948 il Governo Centrale Provvisorio del Vietnam (Gen. Nguyễn Văn Xuân) e l'esecutivo locale di Trần Văn Hữu amministrano Saigon e il delta centrale con il CEFEO (sotto il nuovo Alto Commissario Léon Pignon dal 21 ottobre 1948) e le milizie Cao Đài/Hòa Hảo, mentre Parigi rinvia ancora al 1949 il voto parlamentare sull'unificazione della Cocincina e l'accordo dell'Eliseo con Bảo Đại; nelle campagne prosegue la guerra di logoramento del Việt Minh.",
            'Alleati',
            'Union Française — Haut-Commissaire Léon Pignon & Gouvernement Central Provisoire (Gén. Nguyễn Văn Xuân)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (meta ? meta.historicalName : 'Tonkin Delta');
          return makeResult(
            'FRA',
            `${cityName} (Delta del Fiume Rosso — Presidio CEFEO & Operazioni Autunnali 1948, Dicembre 1948)`,
            "Al 31 dicembre 1948 il Delta del Fiume Rosso (Hà Nội, Hải Phòng, il bacino carbonifero di Hòn Gai–Cẩm Phả e le piazzeforti di Nam Định e Ninh Bình) rimane sotto fermo controllo CEFEO (Gen. Blaizot) dopo i rastrellamenti autunnali nei settori del Delta e lungo il Fiume Chiaro; le reti clandestine del Liên khu III e delle milizie cattoliche autonome nel delta meridionale mantengono però una forte pressione rurale.",
            'Alleati',
            'Union Française — CEFEO Tonkin (Gén. Blaizot / Haut-Commissaire Léon Pignon)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : 'Annam'} (Annam Litoraneo & Altopiani PMSI — Unione Francese, Dicembre 1948)`,
            "Al 31 dicembre 1948 la fascia costiera di Huế–Quảng Trị, la base aeronavale di Đà Nẵng (Tourane), la baia di Cam Ranh/Nha Trang e gli Altopiani Centrali PMSI (Đà Lạt, Pleiku, Kontum, Ban Mê Thuột) sono presidiati dal CEFEO e dal Governo Centrale Provvisorio sotto l'Alto Commissario Léon Pignon (in attesa dei negoziati di Parigi del 1949 con Bảo Đại), isolati tra Liên khu IV e Liên khu V.",
            'Alleati',
            'Union Française — Annam & PMSI (Haut-Commissaire Léon Pignon / Governo Centrale Provvisorio)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${meta ? meta.historicalName : 'Nam Bộ'} (Santuario Guerrigliero del Nam Bộ — ${rawId === 'VN45' ? 'Đồng Tháp Mười' : 'Rừng U Minh / Cà Mau'}, Dicembre 1948)`,
            rawId === 'VN45'
              ? "Al 31 dicembre 1948 la piana paludosa del Đồng Tháp Mười (Plaine des Joncs) rimane il quartier generale inespugnato del Comitato di Resistenza del Nam Bộ (Lê Duẩn / Zona Militare 8) e dei laboratori d'armi del Việt Minh, impegnando le flottiglie fluviali francesi Dinassaut lungo i rami del Mekong."
              : "Al 31 dicembre 1948 la foresta alluvionale di Rừng U Minh e la penisola di Cà Mau consolidano il ridotto meridionale della Zona Militare 9 del Việt Minh (Việt Nam Dân chủ Cộng hòa), retrovia agricola e logistica del Nam Bộ contro le sortite anfibie del CEFEO.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — UBHC Kháng chiến Nam Bộ (Việt Minh)'
          );
        }
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${meta ? meta.historicalName : 'Việt Bắc'} (${isInterzone5 ? 'Zona Libera Nam-Ngãi-Bình-Phú · Liên khu V' : 'Santuario del Việt Bắc & Liên khu I–IV'} — Dicembre 1948)`,
          isInterzone5
            ? "Al 31 dicembre 1948 la Zona Libera di Nam–Ngãi–Bình–Phú (Quảng Nam rurale, Quảng Ngãi, Bình Định e Phú Yên) costituisce la roccaforte costiera autonoma del Liên khu V (Nguyễn Chánh e Phạm Văn Đồng) della RDV, dotata di propria amministrazione civile e officine belliche tra l'enclave francese di Đà Nẵng e gli altopiani PMSI."
            : "Al 31 dicembre 1948, dopo aver sfiorato la cattura della guarnigione legionaria a Phủ Thông Hóa (25–26 luglio 1948) e respinto le offensive d'autunno francesi sul Fiume Rosso, la Repubblica Democratica del Vietnam (Hồ Chí Minh e Gen. Võ Nguyên Giáp) potenzia le unità regolari nei santuari del Việt Bắc (Liên khu I) e di Thanh–Nghệ–Tĩnh–Bình (Liên khu IV) mentre la vittoria comunista in Manciuria preannuncia un confine cinese amichevole a nord.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V — Vùng Tự Do Nam-Ngãi-Bình-Phú' : 'Hồ Chí Minh / Gen. Võ Nguyên Giáp — Căn cứ địa Việt Bắc & Liên khu IV'})`
        );
      }
      if (s >= 21) {
        if (isRC4Corridor) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : rawId} (Corridoio Fortificato RC4 & Alto Fiume Rosso — Assedio Guerrigliero, Giugno 1948)`,
            "Al 30 giugno 1948 le guarnigioni della Legione Straniera e dei paracadutisti del CEFEO (sotto il nuovo comandante supremo Gen. Roger Blaizot) presidiano i capisaldi isolati lungo la Route Coloniale 4 (Cao Bằng – Đông Khê – Thất Khê – Lạng Sơn) e Lào Cai per interdire il confine cinese; tuttavia, le brigate regolari del Quân Đội Nhân Dân (Liên khu I / Việt Bắc) controllano le giungle circostanti imponendo continui agguati ai convogli logistici francesi.",
            'Alleati',
            'Union Française — CEFEO Zone Opérationnelle Nord & RC4 (Général Roger Blaizot)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : 'Cochinchine'} (Cocincina — Governo Centrale Provvisorio & Accordi della Baia di Hạ Long, 5 Giugno 1948)`,
            "Con la formazione del Governo Centrale Provvisorio del Vietnam guidato dal Gen. Nguyễn Văn Xuân (27 maggio 1948) e gli Accordi della Baia di Hạ Long del 5 giugno 1948 (Émile Bollaert e Bảo Đại), la Francia riconosce l'indipendenza associata del Vietnam nell'Unione Francese sotto la bandiera gialla a tre strisce rosse. Saigon e le città del Mekong restano presidiate dal CEFEO (Gen. Blaizot) e dalle milizie Cao Đài/Hòa Hảo, mentre la guerriglia del Việt Minh mantiene il controllo notturno nelle risaie ('pelle di leopardo') in attesa del voto parlamentare francese sull'unione della Cocincina.",
            'Alleati',
            'Union Française — Gouvernement Central Provisoire du Viêt-Nam & République de Cochinchine (Gén. Nguyễn Văn Xuân / CEFEO)'
          );
        }
        if (isTonkinDelta) {
          const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
          const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
          const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (meta ? meta.historicalName : 'Tonkin Delta');
          return makeResult(
            'FRA',
            `${cityName} (Delta del Fiume Rosso — Presidio CEFEO & Unione Vietnamita di Hạ Long, Giugno 1948)`,
            "Al 30 giugno 1948 il Delta del Fiume Rosso (Hà Nội, Hải Phòng e le città lungo le direttrici ferroviarie e fluviali) costituisce il perno settentrionale del CEFEO (Gen. Roger Blaizot) e del neoistituito Governo Centrale Provvisorio del Vietnam (Accordi della Baia di Hạ Long, 5 giugno 1948, che riunificano formalmente Tonchino e Annam nell'Unione Francese). Mentre i francesi presidiano capisaldi in calcestruzzo e vie d'acqua, le reti clandestine del Liên khu III del Việt Minh infiltrano costantemente i villaggi rurali.",
            'Alleati',
            'Union Française — CEFEO Tonkin (Gén. Roger Blaizot) & Governo Centrale Provvisorio (Nguyễn Văn Xuân)'
          );
        }
        if (isAnnamCoastPmsi) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : 'Annam'} (Annam Litoraneo & Altopiani PMSI — Accordi di Hạ Long, Giugno 1948)`,
            "Al 30 giugno 1948 la fascia costiera di Huế, l'enclave portuale fortificata di Tourane (Đà Nẵng), Nha Trang (Baia di Cam Ranh) e gli Altopiani Centrali (PMSI — Pays Montagnards du Sud Indochinois a Đà Lạt, Pleiku e Buôn Ma Thuột) restano sotto presidio del CEFEO e amministrazione associata al Governo Centrale Provvisorio del Vietnam (Accordi della Baia di Hạ Long, 5 giugno 1948), isolati dai bastioni rivoluzionari di Liên khu IV e Liên khu V.",
            'Alleati',
            'Union Française — Annam & PMSI (Haut-Commissaire Émile Bollaert / Governo Centrale Provvisorio)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${meta ? meta.historicalName : 'Nam Bộ'} (Santuario Guerrigliero del Nam Bộ — ${rawId === 'VN45' ? 'Đồng Tháp Mười' : 'Rừng U Minh / Cà Mau'}, RDV / Việt Minh)`,
            rawId === 'VN45'
              ? "Al 30 giugno 1948 la piana paludosa del Đồng Tháp Mười (Plaine des Joncs) ospita il quartier generale invulnerabile del Comitato Esecutivo Amministrativo e di Resistenza del Sud (UBHC Nam Bộ) e della Zona Militare 8 del Việt Minh: protetta da canali e paludi di giunchi, dirige la guerra di logoramento nel delta del Mekong contro il CEFEO."
              : "Al 30 giugno 1948 la foresta alluvionale di Rừng U Minh e la penisola di Cà Mau costituiscono la roccaforte meridionale inespugnata della Zona Militare 9 del Việt Minh (Việt Nam Dân chủ Cộng hòa), base logistica, agricola e di addestramento nel profondo Delta del Mekong.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — UBHC Kháng chiến Nam Bộ (Việt Minh)'
          );
        }
        const isInterzone5 = rawId === 'VN27' || rawId === 'VN29' || rawId === 'VN31' || rawId === 'VN32';
        return makeResult(
          'VIE',
          `${meta ? meta.historicalName : 'Việt Bắc'} (${isInterzone5 ? 'Zona Libera Nam-Ngãi-Bình-Phú · Liên khu V' : 'Santuario del Việt Bắc & Liên khu I–IV'} — Stallo Strategico Giugno 1948)`,
          isInterzone5
            ? "Al 30 giugno 1948 la Zona Libera di Nam–Ngãi–Bình–Phú (Quảng Nam rurale, Quảng Ngãi, Bình Định e Phú Yên) forma la roccaforte costiera autonoma dell'Interzona V (Liên khu V) della Repubblica Democratica del Vietnam guidata da Nguyễn Chánh e Phạm Văn Đồng: dotata di propria amministrazione civile, riforma agraria ed economie di guerra, resiste isolata tra i presidi francesi di Đà Nẵng, gli altopiani PMSI e la Cocincina."
            : "Al 30 giugno 1948, riorganizzate le forze rivoluzionarie nelle Grandi Interzone (Liên khu I–IV) all'indomani del fallimento delle offensive francesi Léa e Ceinture, la Repubblica Democratica del Vietnam (Presidente Hồ Chí Minh e Gen. Võ Nguyên Giáp) consolida il santuario montano del Việt Bắc (Liên khu I) e la retrovia strategica dell'Interzona IV (Thanh Hóa–Nghệ An–Hà Tĩnh–Quảng Bình), conducendo la guerra prolungata (trường kỳ kháng chiến) contro i capisaldi assediati lungo la RC4.",
          'Comintern',
          `Việt Nam Dân chủ Cộng hòa (${isInterzone5 ? 'Liên khu V — Vùng Tự Do Nam-Ngãi-Bình-Phú' : 'Hồ Chí Minh / Gen. Võ Nguyên Giáp — Căn cứ địa Việt Bắc & Liên khu IV'})`
        );
      }
      if (s >= 20) {
        if (isRC4Corridor) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : rawId} (Operazione Léa & Presidio della Route Coloniale 4 — CEFEO, Ott–Dic 1947)`,
            "Rioccupata dalle truppe aviotrasportate e corazzate francesi del generale Raoul Salan e del colonnello André Beaufre durante l'Operazione Léa (7 ottobre – 8 novembre 1947) e l'Operazione Ceinture (20 novembre – 22 dicembre 1947): i paracadutisti e la Legione Straniera stabiliscono una catena di capisaldi fortificati lungo la strategica Route Coloniale 4 (Lạng Sơn – Đông Khê – Cao Bằng) e l'alto Fiume Rosso (Lào Cai) per sbarrare il confine cinese, mentre le campagne e le giungle circostanti restano presidiate dalle brigate di Võ Nguyên Giáp.",
            'Alleati',
            'Union Française — Zone Opérationnelle du Haut-Tonkin & RC4 (Général Raoul Salan — Opération Léa)'
          );
        }
        if (isCochinchine) {
          return makeResult(
            'FRA',
            `${meta ? meta.historicalName : 'Cochinchine'} (Governo Provvisorio del Vietnam del Sud — Gen. Nguyễn Văn Xuân & Accordi di Ha Long)`,
            "L'8 ottobre 1947 la Repubblica Autonoma di Cocincina guidata dal generale Nguyễn Văn Xuân assume ufficialmente la denominazione di Governo Provvisorio del Vietnam del Sud (Gouvernement Provisoire du Sud Viêt-Nam), preparando la futura riunificazione nazionale in chiave anticomunista; il 6–7 dicembre 1947 nella Baia di Ha Long l'Alto Commissario Émile Bollaert e l'ex imperatore Bảo Đại firmano la prima dichiarazione congiunta verso la creazione dello Stato del Vietnam associato all'Unione Francese.",
            'Alleati',
            'Union Française — Gouvernement Provisoire du Sud Viêt-Nam (Général Nguyễn Văn Xuân / Accordi Baia di Ha Long con Bảo Đại)'
          );
        }
        if (!isTonkinDelta && !isAnnamCoastPmsi && !isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${meta ? meta.historicalName : 'Việt Bắc'} (Santuario del Việt Bắc & Interzona IV-V — Vittoria Difensiva RDV dopo Léa e Ceinture)`,
            "Cuore montano del santuario rivoluzionario del Việt Bắc (Thái Nguyên, Tuyên Quang, Bắc Kạn rurale, Hà Giang, Yên Bái) e delle Interzone IV (Thanh Hóa, Nghệ An, Hà Tĩnh, Quảng Bình) e V (Zona Libera Nam-Ngãi-Bình-Phú: Quảng Nam rurale, Quảng Ngãi, Bình Định, Phú Yên). Nonostante la vasta offensiva francese dell'Operazione Léa (7 ottobre – 8 novembre 1947, con il lancio dei paracadutisti su Bắc Kạn e i combattimenti fluviali sul Fiume Chiaro a Đoan Hùng) e dell'Operazione Ceinture (20 novembre – 22 dicembre 1947), Hồ Chí Minh e Võ Nguyên Giáp sfuggono all'accerchiamento e a fine dicembre 1947 il Việt Minh rioccupa l'intero entroterra montano mentre le colonne francesi ripiegano verso la RC4 e il delta.",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa (Chủ tịch Hồ Chí Minh / Tổng tư lệnh Võ Nguyên Giáp — Căn cứ địa Việt Bắc)'
          );
        }
        if (isNamBoVietMinh) {
          return makeResult(
            'VIE',
            `${meta ? meta.historicalName : 'Nam Bộ'} (Santuario Guerrigliero del Nam Bộ — ${rawId === 'VN45' ? 'Đồng Tháp Mười' : 'Rừng U Minh / Cà Mau'}, Dicembre 1947)`,
            rawId === 'VN45'
              ? "Dicembre 1947: le paludi di Đồng Tháp Mười (Plaine des Joncs) resistono alle puntate francesi del CEFEO, fungendo da santuario meridionale e sede del Comitato di Resistenza del Nam Bộ (Zona 8)."
              : "Dicembre 1947: la foresta alluvionale di Rừng U Minh / Cà Mau resta bastione inespugnato del Việt Minh nella Cocincina meridionale (Zona 9).",
            'Comintern',
            'Việt Nam Dân chủ Cộng hòa — Kháng chiến Nam Bộ (Việt Minh)'
          );
        }
      }

      if (isNamBoVietMinh) {
        return makeResult(
          'VIE',
          `${meta ? meta.historicalName : 'Nam Bộ'} (Santuario Guerrigliero del Nam Bộ — ${rawId === 'VN45' ? 'Đồng Tháp Mười' : 'Rừng U Minh / Cà Mau'}, RDV / Việt Minh)`,
          rawId === 'VN45'
            ? "Al 30 settembre 1947 la palude di Đồng Tháp Mười (Plaine des Joncs) ospita la sede del Comitato di Resistenza del Sud (Nam Bộ) e delle forze guerrigliere della Zona 8 del Việt Minh, inespugnabile alle colonne corazzate del CEFEO."
            : "Al 30 settembre 1947 l'estremità meridionale di Rừng U Minh / Cà Mau costituisce una salda zona liberata del Việt Minh (Zona 9) nel basso Delta del Mekong.",
          'Comintern',
          'Việt Nam Dân chủ Cộng hòa — Kháng chiến Nam Bộ (Việt Minh)'
        );
      }
      // 1. Cocincina (Repubblica Autonoma di Cocincina — Presidio Francese CEFEO)
      if (isCochinchine) {
        return makeResult(
          'FRA',
          `${meta ? meta.historicalName : 'Cochinchine'} (Repubblica Autonoma di Cocincina — Presidio Francese CEFEO)`,
          "Al 30 settembre 1947 Saigon e l'intero delta del Mekong sono saldamente controllati dalle forze francesi del CEFEO (generale Jean-Étienne Valluy) e dal governo della Repubblica Autonoma di Cocincina (presieduta da Lê Văn Hoạch). La Francia domina i traffici portuali e le piantagioni di caucciù, cooperando strettamente con le milizie religiose anticomuniste del Cao Đài (Papa Phạm Công Tắc) e dell'Hòa Hảo per reprimere le cellule clandestine del Việt Minh.",
          'Alleati',
          'Union Française — République autonome de Cochinchine (Président Lê Văn Hoạch / Haut-Commissaire Émile Bollaert)'
        );
      }

      // 2. Delta del Fiume Rosso e grandi porti (Hanoi, Haiphong, Ninh Binh, Nam Dinh)
      if (isTonkinDelta) {
        const isHanoi = rawId === 'VNHN' || rawId === 'VN17';
        const isHaiphong = rawId === 'VNHP' || rawId === 'VN16';
        const cityName = isHanoi ? 'Hà Nội' : isHaiphong ? 'Hải Phòng' : (meta ? meta.historicalName : 'Tonkin Delta');
        return makeResult(
          'FRA',
          `${cityName} (Delta del Fiume Rosso — Presidio Francese CEFEO)`,
          "Occupata e pacificata dalle truppe francesi del generale Raoul Salan tra la fine del 1946 (dopo la battaglia di Hanoi e il bombardamento di Haiphong) e l'inizio del 1947 per garantire il controllo del delta del Fiume Rosso, delle comunicazioni ferroviarie e dei grandi porti costieri. Da queste basi il comando supremo francese di Valluy e Salan sta completando i preparativi operativi per l'Operazione Léa (lancio 7 ottobre 1947) contro la dirigenza rivoluzionaria del Việt Minh.",
          'Alleati',
          'Union Française — Commandement des Troupes Françaises au Tonkin (Général Raoul Salan / CEFEO)'
        );
      }

      // 3. Annam Litoraneo e Altopiani Centrali (PMSI)
      if (isAnnamCoastPmsi) {
        return makeResult(
          'FRA',
          `${meta ? meta.historicalName : 'Annam'} (Annam Litoraneo e Altopiani Centrali PMSI — Amministrazione Francese)`,
          "La fascia litoranea centrale (con le basi aeronavali di Tourane/Đà Nẵng, la capitale imperiale di Huế e il porto strategico di Nha Trang/Baia di Cam Ranh) e gli Altopiani Centrali del Sud Indocina (PMSI, comprendenti Đà Lạt, Pleiku e Buôn Ma Thuột) sono presidiati dal corpo di spedizione francese. A Đà Lạt l'Alto Commissario Émile Bollaert conduce colloqui con l'ex imperatore Bảo Đại per creare uno Stato nazionale vietnamita anticomunista associato all'Unione Francese.",
          'Alleati',
          'Union Française — Haut-Commissariat de France (Émile Bollaert / Presidio CEFEO Annam)'
        );
      }

      // 4. Santuario Rivoluzionario del Việt Bắc e Interzona IV (DRV / Việt Minh — Hồ Chí Minh & Võ Nguyên Giáp)
      return makeResult(
        'VIE',
        `${meta ? meta.historicalName : 'Việt Bắc'} (Santuario Rivoluzionario del Việt Bắc & Interzona IV — DRV / Việt Minh)`,
        "Cuore montano inespugnato del santuario rivoluzionario del Việt Bắc (Thủ đô Kháng chiến — province di Bắc Kạn, Cao Bằng, Lạng Sơn, Thái Nguyên, Tuyên Quang, Hà Giang e fascia montuosa nord-occidentale) e bastione meridionale dell'Interzona IV (Thanh Hóa, Nghệ An, Hà Tĩnh, Quảng Bình). Dopo l'evacuazione di Hanoi, il presidente Hồ Chí Minh, il comandante supremo Võ Nguyên Giáp e il governo della Repubblica Democratica del Vietnam vi hanno insediato il comando della resistenza antifrancese, le officine belliche clandestine e le divisioni d'élite del Quân Đội Nhân Dân, che tra pochi giorni respingeranno l'assalto dei paracadutisti francesi nell'Operazione Léa (ottobre-novembre 1947).",
        'Comintern',
        'Việt Nam Dân chủ Cộng hòa (Chủ tịch Hồ Chí Minh / Tổng tư lệnh Võ Nguyên Giáp — Căn cứ địa Việt Bắc)'
      );
    }
  }

  // STEP 18 (Settembre 1945): Proclamazione della Repubblica Democratica del Vietnam e Ritorno Francese in Cambogia/Laos
  if (s >= 18) {
    const isVietnam = meta?.cntrCode === 'VN' || rawId.startsWith('VN') || cleanId.startsWith('VN');
    const isCambodia = meta?.cntrCode === 'KH' || rawId.startsWith('KH') || cleanId.startsWith('KH');
    const isLaos = meta?.cntrCode === 'LA' || rawId.startsWith('LA') || cleanId.startsWith('LA');

    if (isVietnam) {
      const isSouth = meta?.subRegion === 'Cochinchine' || (meta?.historicalName && meta.historicalName.includes('Cochinchine'));
      if (isSouth) {
        return makeResult(
          'VIE',
          `${meta ? meta.historicalName : 'Cochinchine'} (Cocincina — Việt Minh, Presidio Britannico & Sbarco Francese)`,
          "Al 30 settembre 1945 a Saigon e nel delta del Mekong divampa la resistenza armata (Nam Bộ kháng chiến): dopo lo sbarco della 20ª Divisione Fanteria indiana britannica del maggior generale Douglas Gracey (Operazione Masterdom) e il colpo di mano notturno del 22-23 settembre in cui truppe francesi (5e RIC riarmato) ed elementi giapponesi hanno espulso il Comitato Esecutivo Provvisorio del Việt Minh (Trần Văn Giàu) dal municipio, le forze patriottiche cingono d'assedio l'enclave anglo-francese proclamando lo sciopero generale e il blocco dei rifornimenti, mentre le campagne rimangono saldamente sotto controllo rivoluzionario.",
          'Alleati',
          'Việt Minh (Comitato del Sud — Nam Bộ kháng chiến / Trần Văn Giàu) vs Allied Control Commission (Magg. Gen. Douglas Gracey / Jean Cédile)'
        );
      }
      return makeResult(
        'VIE',
        `${meta ? meta.historicalName : 'Tonkin / Annam'} (Repubblica Democratica del Vietnam — Proclamazione di Ho Chi Minh, 2 Settembre 1945)`,
        "Il 2 settembre 1945 in Piazza Ba Đình a Hanoi, Hồ Chí Minh proclama solennemente la Dichiarazione d'Indipendenza della Repubblica Democratica del Vietnam (Việt Nam Dân chủ Cộng hòa) a seguito della Rivoluzione d'Agosto e dell'abdicazione dell'Imperatore Bảo Đại. In attuazione delle deliberazioni di Potsdam, a nord del 16° parallelo le truppe cinesi nazionaliste del 1° Gruppo d'Armate (generale Lu Han, oltre 200.000 effettivi) presidiano il disarmo della 38ª Armata giapponese convivendo de facto con le istituzioni civili del governo rivoluzionario.",
        'Alleati',
        'Việt Nam Dân chủ Cộng hòa (Presidente Hồ Chí Minh) / Presidio di disarmo dell\'Esercito Nazionalista Cinese (Gen. Lu Han)'
      );
    }

    if (isCambodia) {
      return makeResult(
        'FRA',
        `${meta ? meta.historicalName : 'Cambodge'} (Regno di Cambogia — Re Norodom Sihanouk, Governo Son Ngoc Thanh & Presidio Britannico)`,
        "A seguito della resa giapponese, a Phnom Penh Re Norodom Sihanouk preserva l'indipendenza proclamata a marzo guidata dal primo ministro nazionalista Son Ngoc Thanh. A settembre 1945 giungono nella capitale le truppe britanniche della Brigata del Generale E.D. Murray per disarmare le forze nipponiche, affiancate dal commissario francese Jean de Raymond. L'amministrazione coloniale francese verrà restaurata a metà ottobre con l'arresto di Son Ngoc Thanh da parte del Generale Leclerc. Le province occidentali di Battambang e Siem Reap restano amministrate dalla Thailandia fino a novembre 1946.",
        'Alleati',
        'Royaume du Cambodge (Re Norodom Sihanouk / P.M. Son Ngoc Thanh) / Presidio Britannico SEAC (Gen. E.D. Murray) & Francia Libera (Jean de Raymond)'
      );
    }

    if (isLaos) {
      return makeResult(
        'FRA',
        `${meta ? meta.historicalName : 'Laos'} (Governo Provvisorio del Lao Issara & Occupazione Cinese / Enclave Francese a Champassak)`,
        "Il 1° settembre 1945 a Vientiane il Primo Ministro Principe Phetsarath Ratanavongsa proclama l'indipendenza e l'unificazione del Laos, fondando il movimento Lao Issara (Laos Libero). A nord del 16° parallelo, le truppe cinesi nazionaliste della 93ª Divisione occupano Luang Prabang e Vientiane per disarmare i reparti nipponici, vietando l'accesso ai funzionari francesi e tutelando l'autogoverno del Lao Issara (che destituirà Re Sisavang Vong il 20 ottobre per le sue simpatie coloniali). L'amministrazione coloniale francese (GPRF) è interamente esclusa dal nord e centro del Paese, mantenendo un presidio unicamente a sud del 16° parallelo nel principato di Champassak (Pakse) grazie all'alleanza con il Principe Boun Oum e i commandos del Force 136.",
        'Alleati',
        'Lao Issara (Principe Phetsarath Ratanavongsa) / Presidio di Disarmo dell\'Esercito Nazionalista Cinese (Nord 16°N) & Force 136 a Champassak'
      );
    }
  }

  // 4. Risoluzione con meta trovato
  if (meta) {
    const sov = meta.getSovereign ? meta.getSovereign(s) : (s >= 7 ? 'VIC_IND' : 'F_IND');
    const fac = meta.getFaction ? meta.getFaction(s) : (s >= 7 ? 'Fantoccio' : 'Alleati');
    const histName = meta.getHistoricalName ? meta.getHistoricalName(s) : meta.historicalName;
    const admin = meta.getAdminTitle ? meta.getAdminTitle(s) : meta.adminTitle;
    const note = meta.getNote(s);

    return makeResult(sov, histName, note, fac, admin);
  }

  // 5. Fallback generico per territori indocinesi
  const defaultHistName = p.HISTORICAL_NAME || rawName || 'Union Indochinoise';
  const defaultAdmin = "Union Indochinoise — Gouvernement Général de l'Indochine (Hanoï)";
  const defaultNote = s >= 7
    ? "Provincia dell'Indocina Francese sotto l'amministrazione coloniale di Vichy (Jean Decoux) e lo stazionamento militare giapponese a seguito dell'Accordo di Hanoi del settembre 1940."
    : "Territorio della Federazione Indocinese sotto sovranità francese (Gouvernement Général de l'Indochine, Hanoï).";
  const defaultFaction: FactionType = s >= 7 ? 'Fantoccio' : 'Alleati';
  if (s >= 17) {
    return makeResult(
      'JAP',
      `${defaultHistName} (Indocina — Colpo di Mano del 9 Marzo 1945 / Meigo Sakusen)`,
      "A seguito dell'Operazione Meigo Sakusen del 9 marzo 1945, la 38ª Armata giapponese ha internato l'amministrazione coloniale francese di Vichy (Gov. Gen. Jean Decoux), ponendo l'Indocina sotto controllo militare diretto nipponico e instaurando i governi fantoccio dell'Impero del Vietnam (Bảo Đại), Regno di Cambogia (Sihanouk) e Luang Prabang (Sisavang Vong).",
      'Asse',
      "Dai Nippon Teikoku — 38ª Armata Giapponese (Ten. Gen. Yuitsu Tsuchihashi) & Governi Indocinesi Cooptati"
    );
  }
  if (s >= 9) {
    return makeResult(
      'JAP',
      `${defaultHistName} (Occupazione Militare Giapponese — Luglio 1941)`,
      "Territorio dell'Indocina Francese interamente occupato dalle forze armate dell'Impero Giapponese a fine luglio 1941 (Operazione Fu-Go, 28 luglio 1941) e impiegato nel dicembre 1941 come base logistica e aeronavale dell'Esercito Meridionale giapponese per l'offensiva nel Sud-Est Asiatico.",
      'Asse',
      "Impero Giapponese — Gruppo d'Armate di Spedizione Meridionale (Gen. Hisaichi Terauchi) / Amministrazione Subordinata Vichy"
    );
  }
  const defaultSov = s >= 7 ? 'VIC_IND' : 'F_IND';

  return makeResult(defaultSov, defaultHistName, defaultNote, defaultFaction, defaultAdmin);
}
