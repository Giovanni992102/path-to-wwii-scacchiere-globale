/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1940 (Step 81 intercalato).
 *
 * Architettura anti-leak:
 * - applyDec1940Overrides(feature, base7) riceve sempre lo stato consolidato di OTT 1940 (step = 7, <= 31 Ott 1940)
 *   ed applica esclusivamente le evoluzioni storiche dal 1° novembre al 31 dicembre 1940 (+ consolidamento 1940):
 *   · Controffensiva Greca in Albania meridionale: AL034 (Korçë/Pogradec) & AL033 (Gjirokastër/Sarandë) -> GRE;
 *     AL035 (Vlorë) resta ITA con nota sulla presa greca di Himarë (~22 dic) e linea Himarë–Tepelenë–Klisura–Ocrida.
 *   · Operazione Compass (8–31 dic): EGMT interamente liberato (EGY, Sidi Barrani/Sollum/Halfaya/Capuzzo);
 *     LYBU (Bardia/Tobruk) RESTA ITA (Bardia assediata ma NON caduta fino al 3–5 gen 1941; zero Afrika Korps).
 *   · AOI: Somalia Britannica, Kassala, Gallabat e Moyale ANCORA sotto controllo italiano (controffensiva UK solo gen 1941).
 *   · Francia: Gabon (AEF_GA) consolidato FFL_AEF (Libreville 9–12 nov); Corsica (FRM01/FRM02) & Zone Libre
 *     restano VIC (anti-1942; Pétain destituisce Laval 13 dic); Tangeri consolidata SPA (nov 1940).
 *   · URSS: Švenčionys & Druskininkai trasferiti alla RSS Lituana (6 nov); RSS Carelo-Finlandese (31 mar, KAR_SSR_1940)
 *     e cessioni finlandesi della Pace di Mosca (Viipuri, Sortavala, Hanko); 3 RSS Baltiche & RSS Moldava.
 *   · Cina: Governo Nazionale Riorganizzato di Wang Jingwei (Nanchino 30 mar 1940 · pennone giallo WJ_CHI_1940);
 *     Hubei/Yichang JAP; Tonchino con truppe JAP vs Cocincina libera fino a lug 1941; scaramucce Mekong Thailandia.
 *   · Anti-1941: Bulgaria & Jugoslavia neutrali fuori dal Tripartito; GG 4 distretti (NO Galizien); Quisling NON PM.
 * - ZERO regole post-1940 (1941–1999) possono mai scattare su step === 81.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const BOH_PROTECTORATE_FIDS = new Set([
  'CZE_PRAHA',
  'CZE_BRNO',
  'CZE_PLZEN',
  'CZE_OSTRAVA',
  'CZE_OLOMOUC',
  'CZE_JIHOCESKY',
  'CZE_KLADNO',
  'CZE_KOLIN',
  'CZE_HRADEC_KRALOVE',
  'CZE_PARDUBICE',
  'CZE_ZLIN',
  'CZE_VYSOCINA',
]);

const KAR_CEDED_FIDS = new Set([
  'SOV_NW_RUS_261_PETROSKOI_DISTRICT',
  'FIN_HIST_259_VYBORGSKY_DISTRICT',
  'FIN_HIST_289_SORTAVALA_DISTRICT',
  'FIN_HIST_274_K_KISALMI_DISTRICT',
  'FIN_HIST_270_PITK_RANTA_DISTRICT',
  'FIN_HIST_283_LAHDENPOHJA_DISTRICT',
  'FIN_HIST_290_SUOJ_RVI_DISTRICT',
  'FIN_HIST_HANKO',
  'FIN_HIST_262_KALASTAJASAARENTO',
]);

const TONKIN_FIDS = new Set([
  'VN01', 'VN02', 'VN03', 'VN04', 'VN05', 'VN06', 'VN07', 'VN08', 'VN09',
  'VN13', 'VN14', 'VN15', 'VN18', 'VN20', 'VN66', 'VN67', 'VN68', 'VN69',
  'VN70', 'VN71', 'VNHN', 'VNHP',
]);

const COCHINCHINA_FIDS = new Set([
  'VNSG', 'VN37', 'VN39', 'VN41', 'VN43', 'VN44', 'VN45', 'VN46', 'VN47',
  'VN49', 'VN50', 'VN51', 'VN52', 'VN53', 'VN55', 'VN57', 'VN58', 'VN59',
  'VN61', 'VN73', 'VNCT',
]);

export function applyDec1940Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // 1. FRONTE GRECO-ALBANESE (Controffensiva greca dal 14 Nov 1940)
  if (fid === 'AL034') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Alleati',
      name: 'Coriza / Korçë & Pogradec — Occupazione Militare Ellenica (Nov 1940)',
      adminEntity: 'Regno di Grecia — Amministrazione Militare dell’Epiro Settentrionale (Korçë & Pogradec)',
      note: '31 Dicembre 1940: dopo l’avvio della controffensiva greca (14 nov), cadono Korçë/Coriza (~22 nov) e Pogradec (30 nov 1940). Il fronte si stabilizza verso il lago di Ocrida e Klisura.',
    };
  }
  if (fid === 'AL033') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Alleati',
      name: 'Argirocastro / Gjirokastër & Santi Quaranta / Sarandë — Occupazione Ellenica (Dic 1940)',
      adminEntity: 'Regno di Grecia — Amministrazione Militare dell’Epiro Settentrionale (Gjirokastër & Sarandë)',
      note: '31 Dicembre 1940: le forze greche liberano l’Epiro e occupano Santi Quaranta/Sarandë (6 dic) e Argirocastro/Gjirokastër (8 dic 1940), controllando circa un quarto dell’Albania meridionale.',
    };
  }
  if (fid === 'AL035') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: la fascia meridionale di Himarë cade in mano greca (~22 dic), mentre Valona/Vlorë resta in mano italiana. Il fronte corre lungo la dorsale Himarë–Tepelenë–Klisura–lago di Ocrida.`,
    };
  }

  // 2. NORD AFRICA — OPERAZIONE COMPASS (8–31 Dic 1940)
  if (fid === 'EGMT') {
    return {
      ...res,
      o: 'EGY',
      fac: 'Alleati',
      name: 'Matrouh / Sidi Barrani & Sollum — Egitto Occidentale Liberato (Op. Compass · Dic 1940)',
      adminEntity: 'Regno d’Egitto — Western Desert Force (Commonwealth · Operazione Compass)',
      note: '31 Dicembre 1940: l’Operazione Compass (avviata l’8–9 dic) travolge la 10ª Armata italiana riprendendo Sidi Barrani (10–11 dic), Sollum, Halfaya e Forte Capuzzo. L’Egitto occidentale è interamente liberato.',
    };
  }
  if (fid === 'LYBU') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Bardia & Tobruk (Cirenaica Orientale) — Bardia Assediata (Ancora ITA · 31 Dic 1940)',
      adminEntity: 'Regno d’Italia — Piazzaforte di Bardia Assediata (Gen. Bergonzoli)',
      note: '31 Dicembre 1940: dopo il ripiegamento da Sidi Barrani e Sollum, la piazzaforte costiera di Bardia è strettamente accerchiata e bombardata dalla Western Desert Force, ma RESTA ancora in mano italiana. Anti-anacronismo: Bardia cadrà il 3–5 gennaio 1941, Tobruk il 21–22 gennaio 1941 e l’Afrika Korps sbarcherà solo nel febbraio 1941.',
    };
  }

  // 3. AFRICA ORIENTALE ITALIANA (AOI) — Anti-1941!
  if (fid === 'HIST_XX_BRITISH_SOMALILAND') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: la Somalia Britannica (Berbera, conquistata 3–19 ago 1940) resta ancora interamente sotto controllo italiano (AOI), insieme ai posti di frontiera di Kassala, Gallabat e Moyale. Anti-anacronismo: la controffensiva britannica inizierà solo nel gennaio 1941.`,
    };
  }
  if (fid === 'HIST_XX_KENYA') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: il posto di frontiera settentrionale di Moyale è ancora occupato dalle forze italiane dell’AOI (lug–ago 1940; ripreso dai britannici nel 1941).`,
    };
  }

  // 4. FRANCIA LIBERA (GABON) VS VICHY (CORSICA/ZONE LIBRE) & TANGERI (SPA)
  if (fid === 'AEF_GA') {
    return {
      ...res,
      o: 'FFL_AEF',
      fac: 'Alleati',
      name: 'Gabon (France Libre — Libreville · 9–12 Nov 1940)',
      adminEntity: 'Forces Françaises Libres (AEF · Gen. Charles de Gaulle / Félix Éboué)',
      note: 'Con la conquista di Libreville (9–12 novembre 1940), l’intera Africa Equatoriale Francese (Ciad, Camerun, Medio Congo, Ubangi-Sciari e Gabon) è saldamente schierata con la Francia Libera (Croce di Lorena rossa).',
    };
  }
  if (fid === 'FRM01' || fid === 'FRM02') {
    return {
      ...res,
      o: 'VIC',
      fac: 'Fantoccio',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: la Corsica e la costa mediterranea restano sotto lo Stato Francese di Vichy (Pétain destituisce Laval il 13 dic 1940). Anti-anacronismo: l’occupazione italiana della Corsica e della Provenza avverrà solo nel novembre 1942.`,
    };
  }
  if (fid === 'TANGER') {
    return {
      ...res,
      o: 'SPA',
      fac: 'Asse',
      name: 'Tangeri — Amministrazione Spagnola Formalizzata (Nov 1940)',
      adminEntity: 'Estado Español — Protectorado de Marruecos (Tánger)',
      note: 'Dopo l’occupazione militare del 14 giugno 1940, nel novembre 1940 la Spagna formalizza l’integrazione amministrativa de facto della Zona Internazionale di Tangeri nel Marocco Spagnolo.',
    };
  }

  // 5. URSS — BALTICI (ŠVENČIONYS/DRUSKININKAI 6 NOV) & PACE DI MOSCA / KAR_SSR_1940
  if (fid === 'LT_SVENCIONYS_WILNO' || fid === 'LT_DZUKIJA_PL_DRUSKININKAI') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: trasferito il 6 novembre 1940 dalla RSS Bielorussa alla neocostituita RSS Lituana (Lietuvos TSR · bandiera LTU_SSR_1940).`,
    };
  }
  if (KAR_CEDED_FIDS.has(fid)) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: territorio ceduto dalla Finlandia alla Pace di Mosca (12–13 mar 1940) ed integrato nella RSS Carelo-Finlandese (31 mar 1940 · bandiera rossa bilingue KAR_SSR_1940; Hanko in affitto trentennale).`,
    };
  }

  // 6. PROTETTORATO BOH_1939, GG (4 DISTRETTI NO GALIZIEN), ISOLE DEL CANALE, ISLANDA/FÆR ØER, NORVEGIA
  if (BOH_PROTECTORATE_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: Protettorato di Boemia e Moravia (insegna BOH_1939 invariata sotto sovranità tedesca).`,
    };
  }
  if (fid === 'PL213' || fid === 'PL911' || fid === 'PL814' || fid === 'PL721') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: Governatorato Generale confermato nei 4 distretti originari (Krakau, Warschau, Radom, Lublin). Anti-anacronismo: il Distretto di Galizia (Galizien) nascerà solo nell’agosto 1941.`,
    };
  }
  if (fid === 'JE' || fid === 'GG') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: '31 Dicembre 1940: Isole del Canale (Jersey/Guernsey/Alderney) occupate dalla Germania dal 30 giugno – 4 luglio 1940, unici territori britannici metropolitani occupati in Europa.',
    };
  }
  if (fid === 'IS001' || fid === 'IS002') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: occupazione preventiva britannica (10 maggio 1940); l’Islanda conserva ancora la bandiera in unione personale con il Regno di Danimarca (repubblica solo nel giugno 1944).`,
    };
  }
  if (fid.startsWith('NO0') && fid !== 'NO0B1' && fid !== 'NO0B2') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: Reichskommissariat Norwegen (Josef Terboven; Nasjonal Samling partito unico da set). Anti-anacronismo: Vidkun Quisling non è ancora Primo Ministro (solo feb 1942).`,
    };
  }

  // 7. BULGARIA & JUGOSLAVIA — ANCORA NEUTRALI E FUORI DAL TRIPARTITO!
  if (fid.startsWith('BG')) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: la Bulgaria (con la Dobrugia Meridionale dal Trattato di Craiova, 7 set) è ANCORA neutrale e fuori dal Patto Tripartito (vi aderirà solo il 1° marzo 1941).`,
    };
  }
  if (fid.startsWith('RS') || fid.startsWith('HR') || fid.startsWith('SI') || fid.startsWith('BA') || fid.startsWith('ME') || fid.startsWith('MK')) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: il Regno di Jugoslavia è ANCORA neutrale e fuori dal Patto Tripartito (adesione 25 mar 1941; invasione Asse e NDH solo apr 1941).`,
    };
  }

  // 8. CINA (Wang Jingwei pennone giallo WJ_CHI_1940, Hubei/Yichang JAP), INDOCINA (Tonchino vs Cocincina) & THAILANDIA
  if (fid === 'CHN_HUBEI') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: dopo la caduta di Yichang (12 giugno 1940), l’esercito giapponese presidia lo snodo sullo Yangtze verso Chongqing.`,
    };
  }
  if (res.o === 'WJ_CHI') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: Governo Nazionale Riorganizzato della Repubblica di Cina (Wang Jingwei, Nanchino, 30 marzo 1940) con la bandiera ROC dotata di pennone triangolare giallo (WJ_CHI_1940).`,
    };
  }
  if (TONKIN_FIDS.has(fid)) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: Tonchino sotto amministrazione di Vichy (Amm. Jean Decoux) con truppe e basi aeree giapponesi stazionate dopo Lạng Sơn (22–26 settembre 1940).`,
    };
  }
  if (COCHINCHINA_FIDS.has(fid)) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: Indocina meridionale / Cocincina ancora priva di truppe giapponesi sotto Vichy. Anti-anacronismo: l’occupazione giapponese del sud avverrà solo nel luglio 1941.`,
    };
  }
  if (res.o === 'SIA' || fid.startsWith('TH')) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1940: scaramucce armate e incursioni aeree di confine lungo il Mekong tra Thailandia e Indocina di Vichy (nov–dic 1940). Anti-anacronismo: offensiva generale e battaglia di Ko Chang solo nel gennaio 1941.`,
    };
  }

  return res;
}
