/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1936 (Step 77 intercalato)
 * + Sanitizzazione temporale stretta GEN 1936 (Step 0: esclusivamente eventi <= 31 Gennaio 1936).
 *
 * Architettura anti-leak:
 * - applyDec1936Overrides(feature, base0) riceve sempre lo stato puro di GEN 1936 (step = 0)
 *   ed applica solo le evoluzioni storiche dal 1° febbraio al 31 dicembre 1936.
 * - ZERO regole post-1936 (1937–1999) possono mai scattare su step === 77.
 */

import { ResolvedTerritory } from '../types';

const SPA_NUTS_DEC_1936: Record<string, { label: string; detail: string }> = {
  // Galizia
  ES111: { label: 'La Coruña (Galizia)', detail: 'Controllo nazionalista dal luglio 1936; retrovia navale di Ferrol.' },
  ES112: { label: 'Lugo (Galizia)', detail: 'Saldamente nel Bando Nacional dal luglio 1936.' },
  ES113: { label: 'Orense (Galizia)', detail: 'Saldamente nel Bando Nacional dal luglio 1936.' },
  ES114: { label: 'Pontevedra (Galizia)', detail: 'Saldamente nel Bando Nacional; porto atlantico di Vigo.' },
  // Vecchia Castiglia & León
  ES411: { label: 'Ávila (Castilla la Vieja)', detail: 'Sotto controllo nazionalista dal luglio 1936.' },
  ES412: { label: 'Burgos — Sede Politica Bando Nacional', detail: 'Sede della Junta de Defensa Nacional e di Francisco Franco (Jefe del Estado dal 1° ottobre 1936); Decreto n. 77 del 29 ago 1936 (bicolore SPA_1936 senza Aquila).' },
  ES413: { label: 'León (Corridoio per Oviedo)', detail: 'Controllo nazionalista; nell’ottobre 1936 colonne galiziane e leonesi aprono un sottile corridoio fino alla città assediata di Oviedo nelle Asturie.' },
  ES414: { label: 'Palencia (Castilla la Vieja)', detail: 'Saldamente nel Bando Nacional dal luglio 1936.' },
  ES415: { label: 'Salamanca (Castilla la Vieja)', detail: 'Quartier generale militare di Francisco Franco dall’autunno 1936.' },
  ES416: { label: 'Segovia (Castilla la Vieja)', detail: 'Controllo nazionalista; fronte sul passo della Sierra de Guadarrama.' },
  ES417: { label: 'Soria (Castilla la Vieja)', detail: 'Saldamente nel Bando Nacional dal luglio 1936.' },
  ES418: { label: 'Valladolid (Castilla la Vieja)', detail: 'Roccaforte falangista e logistica del Bando Nacional.' },
  ES419: { label: 'Zamora (León)', detail: 'Saldamente nel Bando Nacional dal luglio 1936.' },
  ES230: { label: 'Logroño / La Rioja', detail: 'Saldamente nel Bando Nacional dal luglio 1936.' },
  // Navarra & Paesi Baschi nazionalisti
  ES220: { label: 'Navarra (Pamplona)', detail: 'Culla dell’Alzamiento peninsulare del Gen. Mola e dei carlisti requetés.' },
  ES211: { label: 'Álava (Vitoria)', detail: 'Unica provincia basca stabilmente in mano nazionalista dal luglio 1936.' },
  ES212: { label: 'Guipúzcoa (Irún / San Sebastián)', detail: 'Conquistata dal Bando Nacional nel settembre 1936 (Irún inizio set, San Sebastián 13 set): reciso ogni confine terrestre tra il Frente Norte repubblicano e la Francia.' },
  // Aragona Occidentale (settori orientali restano SPR)
  ES241: { label: 'Huesca (Aragona Occidentale)', detail: 'Capoluogo e settore occidentale sotto controllo SPA (assedio parziale; Aragona orientale tenuta da colonne repubblicane/anarchiche).' },
  ES242: { label: 'Teruel (Aragona Occidentale)', detail: 'Città e settore occidentale sotto controllo SPA; fronte stabile contro la Repubblica a est.' },
  ES243: { label: 'Saragozza (Aragona Occidentale)', detail: 'Capoluogo e metà occidentale sotto controllo SPA; linea del fronte ad est verso Bujaraloz e Caspe (Aragona orientale SPR).' },
  // Estremadura & Toledo
  ES431: { label: 'Badajoz (Estremadura)', detail: 'Espugnata il 14 agosto 1936 dalle colonne d’Africa di Yagüe: saldatura definitiva tra i fronti nazionalisti nord e sud.' },
  ES432: { label: 'Cáceres (Estremadura)', detail: 'Sotto controllo nazionalista dal luglio 1936.' },
  ES425: { label: 'Toledo (Alcázar)', detail: 'Presa di Talavera de la Reina (3 set) e liberazione dell’Alcázar di Toledo (27 set 1936); gran parte della provincia sotto controllo SPA verso la periferia di Madrid.' },
  // Andalusia Occidentale & Granada
  ES612: { label: 'Cádiz', detail: 'Porto d’arrivo dell’Ejército de África dal Marocco Spagnolo.' },
  ES613: { label: 'Córdoba (Settore Occidentale & Capitale)', detail: 'Capitale e metà occidentale sotto controllo SPA; parte orientale ancora tenuta dalla Repubblica.' },
  ES614: { label: 'Granada (Sacca Urbana & Corridoio Ovest)', detail: 'Città e settore occidentale sotto controllo SPA, collegati alla zona di Siviglia; estremo est ancora SPR.' },
  ES615: { label: 'Huelva', detail: 'Sotto controllo nazionalista dall’estate 1936; miniere di Río Tinto.' },
  ES618: { label: 'Sevilla', detail: 'Capoluogo andaluso conquistato da Queipo de Llano (luglio 1936), base dell’avanzata verso nord.' },
  // Baleari (eccetto Menorca) & Canarie
  ES531: { label: 'Ibiza & Formentera (Baleari)', detail: 'Sotto controllo del Bando Nacional dopo il ritiro repubblicano dalle Baleari occidentali (settembre 1936).' },
  ES532: { label: 'Mallorca (Palma)', detail: 'Saldamente SPA dopo il fallimento e lo sgombero dello sbarco repubblicano (inizio settembre 1936); base aerea italiana.' },
  ES703: { label: 'El Hierro (Canarie)', detail: 'Controllo SPA dal luglio 1936.' },
  ES704: { label: 'Fuerteventura (Canarie)', detail: 'Controllo SPA dal luglio 1936.' },
  ES705: { label: 'Gran Canaria (Canarie)', detail: 'Controllo SPA dal luglio 1936.' },
  ES706: { label: 'La Gomera (Canarie)', detail: 'Controllo SPA dal luglio 1936.' },
  ES707: { label: 'La Palma (Canarie)', detail: 'Controllo SPA dal luglio 1936.' },
  ES708: { label: 'Lanzarote (Canarie)', detail: 'Controllo SPA dal luglio 1936.' },
  ES709: { label: 'Tenerife (Canarie)', detail: 'Base di partenza di Francisco Franco (Capitano Generale) verso il Marocco il 18 luglio 1936.' },
  // Plazas & Colonie Africane
  ES630: { label: 'Ceuta (Plaza de Soberanía)', detail: 'Base dell’Ejército de África insorta il 17–18 luglio 1936.' },
  ES640: { label: 'Melilla (Plaza de Soberanía)', detail: 'Primo focolaio dell’Alzamiento militare del 17 luglio 1936.' },
  ES_RIF: { label: 'Protettorato del Marocco Spagnolo (Tetuán / Rif)', detail: 'Interamente sotto controllo del Bando Nacional dal 17–19 luglio 1936; reclutamento dei Regulares.' },
  ES_IFNI: { label: 'Territorio di Ifni (Sidi Ifni)', detail: 'Schierato con il Bando Nacional dal luglio 1936.' },
  ES_TARFAYA: { label: 'Cabo Juby / Tarfaya (Zona Sur)', detail: 'Sotto controllo del Bando Nacional.' },
  HIST_XX_SPANISH_SAHARA: { label: 'Sahara Spagnolo (Saguia el-Hamra / El Aaiún & Smara)', detail: 'Interamente sotto controllo del Bando Nacional dal luglio 1936 (insieme a Cabo Juby/Tarfaya, Ifni e Río de Oro).' },
  HIST_XX_SAHARA_BIR_LEHLOU: { label: 'Sahara Spagnolo (Saguia el-Hamra Orientale)', detail: 'Sotto controllo del Bando Nacional.' },
  HIST_XX_RIO_DE_ORO: { label: 'Sahara Spagnolo (Río de Oro)', detail: 'Sotto controllo del Bando Nacional.' },
  HIST_XX_RIO_DE_ORO_NORTH: { label: 'Sahara Spagnolo (Río de Oro Nord / Boujdour)', detail: 'Sotto controllo del Bando Nacional.' },
  HIST_XX_RIO_DE_ORO_RASD: { label: 'Sahara Spagnolo (Río de Oro Sud)', detail: 'Sotto controllo del Bando Nacional.' },
  HIST_XX_RIO_DE_ORO_NORTH_RASD: { label: 'Sahara Spagnolo (Río de Oro Nord Interno)', detail: 'Sotto controllo del Bando Nacional.' },
  HIST_XX_EQUATORIAL_GUINEA: { label: 'Guinea Spagnola (Fernando Poo / Río Muni)', detail: 'Passata sotto controllo del Bando Nacional tra settembre e ottobre 1936.' },
};

const SPR_NUTS_DEC_1936: Record<string, { label: string; detail: string; admin?: string }> = {
  // Catalogna
  ES511: { label: 'Barcelona (Catalogna)', detail: 'Principale centro industriale della Repubblica; autonomia catalana (Generalitat de Catalunya, Lluís Companys).' },
  ES512: { label: 'Girona (Catalogna)', detail: 'Saldamente sotto la Repubblica Spagnola; confine pirenaico con la Francia.' },
  ES513: { label: 'Lleida (Catalogna)', detail: 'Retrovia del fronte d’Aragona orientale sotto la Repubblica.' },
  ES514: { label: 'Tarragona (Catalogna)', detail: 'Saldamente sotto la Repubblica Spagnola.' },
  // Levante & Murcia
  ES521: { label: 'Alicante (Levante)', detail: 'Retrovia costiera e portuale della Seconda Repubblica.' },
  ES522: { label: 'Castellón (Levante)', detail: 'Corridoio costiero tra Valencia e la Catalogna.' },
  ES523: { label: 'Valencia — Capitale Provvisoria della Repubblica', detail: 'Il 6 novembre 1936 il governo repubblicano di Francisco Largo Caballero si trasferisce da Madrid assediata a Valencia.' },
  ES620: { label: 'Murcia (Base Navale di Cartagena)', detail: 'Base principale della flotta repubblicana a Cartagena.' },
  // Nuova Castiglia
  ES300: { label: 'Madrid (Assediata — "¡No pasarán!")', detail: 'Difesa dalla Junta de Defensa (Gen. Miaja): scontri furiosi a Casa de Campo e Ciudad Universitaria dal novembre 1936; governo trasferito a Valencia il 6 nov.' },
  ES421: { label: 'Albacete (Sede Brigate Internazionali)', detail: 'Base di organizzazione e addestramento delle Brigate Internazionali (autunno 1936).' },
  ES422: { label: 'Ciudad Real (Castilla la Nueva)', detail: 'Saldamente sotto la Seconda Repubblica.' },
  ES423: { label: 'Cuenca (Castilla la Nueva)', detail: 'Saldamente sotto la Seconda Repubblica.' },
  ES424: { label: 'Guadalajara (Castilla la Nueva)', detail: 'Saldamente sotto la Repubblica; fronte sulla Sierra de Guadarrama.' },
  // Andalusia Orientale & Costiera (Anti-1937: Málaga ancora SPR!)
  ES611: { label: 'Almería (Andalusia Orientale)', detail: 'Porto e provincia sotto controllo repubblicano.' },
  ES616: { label: 'Jaén (Andalusia Orientale)', detail: 'Sotto controllo repubblicano lungo il fronte di Córdoba.' },
  ES617: { label: 'Málaga (Repubblica — Cade solo l’8 Feb 1937)', detail: 'Al 31 dicembre 1936 Málaga e la sua costa restano saldamente in mano repubblicana (anti-anacronismo: la caduta avviene l’8 febbraio 1937).' },
  // Baleari: Menorca
  ES533: { label: 'Menorca (Baleari — Repubblica)', detail: 'Unica isola delle Baleari rimasta fedele alla Repubblica Spagnola (base navale di Mahón).' },
  // Frente Norte isolato
  ES213: {
    label: 'Vizcaya / Bilbao — Governo Autonomo di Euzkadi',
    detail: 'Isolata dalla Francia dopo la caduta di Irún/San Sebastián (set 1936). Dallo Statuto del 1° ottobre 1936 opera il Governo Autonomo di Euzkadi (José Antonio Aguirre) con bandiera ufficiale Ikurriña (19 ott 1936). Bilbao cade solo il 19 giu 1937.',
    admin: 'Seconda Repubblica Spagnola — Governo Autonomo di Euzkadi (Ikurriña · Bilbao)',
  },
  ES130: { label: 'Santander (Frente Norte — Repubblica)', detail: 'Settore centrale della fascia repubblicana isolata del nord (cade solo nell’agosto 1937).' },
  ES120: { label: 'Asturias (Frente Norte — Enclave di Oviedo Assediata)', detail: 'La quasi totalità delle Asturie è sotto la Repubblica; la sola enclave urbana di Oviedo resta nazionalista, rifornita dal corridoio aperto da León in ottobre (Gijón cade solo nell’ottobre 1937).' },
};

const AOI_GOVERNORATES: Record<string, { gov: string; cap: string; note: string }> = {
  // Governo dell'Eritrea (+Tigrai)
  HIST_XX_ERITREA_ITALY: { gov: "Governo dell'Eritrea (AOI)", cap: 'Asmara', note: 'Ampliato col Tigrai dal 1° giugno 1936 (R.D.L. n. 1019).' },
  HIST_XX_ERITREA_ASMARA_ENCLAVE: { gov: "Governo dell'Eritrea (AOI)", cap: 'Asmara', note: 'Capitale del Governo dell’Eritrea (Asmara e Massaua) nell’Africa Orientale Italiana.' },
  HIST_XX_ERITREA_ASSAB_ENCLAVE: { gov: "Governo dell'Eritrea (AOI)", cap: 'Asmara / Assab', note: 'Porto dancalo di Assab nel Governo dell’Eritrea (AOI).' },
  HIST_XX_ERITREA_NAKFA_SAHEL: { gov: "Governo dell'Eritrea (AOI)", cap: 'Asmara', note: 'Altopiano settentrionale del Sahel nel Governo dell’Eritrea (AOI).' },
  ETTI: { gov: "Governo dell'Eritrea (AOI · Tigrai)", cap: 'Asmara', note: 'Tigrè storico incorporato nel Governo dell’Eritrea (R.D.L. 1019, 1° giugno 1936).' },
  ETTI_NORTH_IT: { gov: "Governo dell'Eritrea (AOI · Tigrai)", cap: 'Asmara', note: 'Adua, Axum, Adigrat e Macallè incorporati nel Governo dell’Eritrea (AOI).' },
  ETAF_AUSSA: { gov: "Governo dell'Eritrea (AOI · Dancalia/Aussa)", cap: 'Asmara', note: 'Sultanato dell’Aussa incorporato nell’AOI (R.D.L. 1019, giugno 1936).' },
  // Governo della Somalia (+Ogaden)
  HIST_XX_ITALIAN_SOMALILAND: { gov: 'Governo della Somalia (AOI)', cap: 'Mogadiscio', note: 'Ampliato con l’Ogaden dal 1° giugno 1936 (R.D.L. n. 1019).' },
  SO_PUNTLAND: { gov: 'Governo della Somalia (AOI · Migiurtinia)', cap: 'Mogadiscio', note: 'Settore settentrionale della Somalia Italiana nell’AOI.' },
  ETSO: { gov: 'Governo della Somalia (AOI · Ogaden)', cap: 'Mogadiscio', note: 'Ogaden incorporato nel Governo della Somalia Italiana (R.D.L. 1019, giugno 1936).' },
  ETSO_SOUTH_IT: { gov: 'Governo della Somalia (AOI · Basso Ogaden)', cap: 'Mogadiscio', note: 'Basso Ogaden (Ual-Ual, Gorrahei, Mustahil, Dolo) nel Governo della Somalia (AOI).' },
  // Governatorato dell'Amara
  ETAM: { gov: "Governatorato dell'Amara (AOI)", cap: 'Gondar', note: 'Capoluogo Gondar (R.D.L. 1019, 1° giu 1936). Persistente guerriglia dei patrioti Arbegnoch nel Goggiam e nelle zone montuose.' },
  ETBE: { gov: "Governatorato dell'Amara / Galla e Sidama (AOI)", cap: 'Gondar / Gimma', note: 'Fascia occidentale di frontiera sudanese tra Metekel (Amara) e Asosa (Galla e Sidama).' },
  // Governatorato di Harar
  ETHA: { gov: 'Governatorato di Harar (AOI)', cap: 'Harar', note: 'Capoluogo del Governatorato orientale (R.D.L. 1019, 1° giu 1936).' },
  ETDD: { gov: 'Governatorato di Harar (AOI · Dire Daua)', cap: 'Harar', note: 'Snodo ferroviario strategico Gibuti–Addis Abeba sotto controllo italiano.' },
  ETOR_EAST_OGADEN: { gov: 'Governatorato di Harar (AOI · Bale/Hararghe)', cap: 'Harar', note: 'Settore Bale/Hararghe orientale: sacche attive di resistenza armata Arbegnoch al 31 dicembre 1936.' },
  ETAF: { gov: "Governo dell'Eritrea / Harar (AOI · Dancalia & Alto Auasc)", cap: 'Asmara / Harar', note: 'Corridoio dancalo e valle dell’Auasc integrati nell’AOI.' },
  // Governatorato dei Galla e Sidama
  ETSN: { gov: 'Governatorato dei Galla e Sidama (AOI)', cap: 'Gimma', note: 'Capoluogo Gimma (Jimma). Occupazione di Gore completata a fine ottobre 1936.' },
  ETSI: { gov: 'Governatorato dei Galla e Sidama (AOI · Sidamo)', cap: 'Gimma', note: 'Territorio del Sidamo: l’armata patriota Arbegnoch di Ras Desta Damtew resta ancora attiva contro gli italiani al 31 dicembre 1936.' },
  ETGA: { gov: 'Governatorato dei Galla e Sidama (AOI · Gambela)', cap: 'Gimma', note: 'Bacino del Baro/Gambela annesso all’AOI (enclave commerciale doganale britannica tollerata).' },
  // Governatorato di Addis Abeba (Anti-anacronismo: NON Scioa fino nov 1938!)
  ETAA: { gov: 'Governatorato di Addis Abeba (AOI)', cap: 'Addis Abeba', note: 'Ingresso di Badoglio il 5 maggio, proclamazione dell’Impero il 9 maggio 1936 (Viceré Rodolfo Graziani). Revoca sanzioni SdN il 15 lug 1936 ma annessione non riconosciuta dalla maggioranza degli Stati. Diventa Governatorato dello Scioa solo nel novembre 1938.' },
  ETOR: { gov: 'Governatorato di Addis Abeba / Galla e Sidama (AOI)', cap: 'Addis Abeba', note: 'Altopiani centrali dello Scioa e dell’Oromia occidentale (anti-anacronismo: ancora Addis Abeba, non Scioa fino al nov 1938). Focolai Arbegnoch attivi nel Bale e nell’interno.' },
};

const RHINELAND_PREFIXES = ['DEA1', 'DEA2', 'DEB', 'DEC0', 'DE71'];
const MONTREUX_STRAITS_IDS = new Set(['TR100', 'TR211', 'TR221', 'TR222', 'TR411', 'TR421']);
const SUEZ_ZONE_IDS = new Set(['EGPTS', 'EGIS', 'EGSUZ']);

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

/**
 * Sanitizzazione stretta di GEN 1936 (Step 0):
 * rimuove qualsiasi anticipazione di eventi successivi al 31 gennaio 1936.
 */
export function cleanJan1936Truth(feature: any, resolved: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!resolved) return resolved;

  if (fid === 'PK_SIN') {
    return {
      ...resolved,
      o: 'RAJ',
      name: 'Presidenza di Bombay — Divisione del Sind (Pre-Scorporo 1° Apr 1936)',
      adminEntity: 'Impero Anglo-Indiano — Presidency of Bombay (Sindh)',
      note: 'Al 31 gennaio 1936 il Sind fa ancora parte della Presidenza di Bombay. Lo scorporo in provincia autonoma avviene il 1° aprile 1936 (Government of India Act 1935).',
    };
  }
  if (fid === 'IN_ORI') {
    return {
      ...resolved,
      o: 'RAJ',
      name: 'Provincia di Bihar e Orissa (Settore Orissa · Pre-Scorporo 1° Apr 1936)',
      adminEntity: 'Impero Anglo-Indiano — Bihar and Orissa Province',
      note: 'Al 31 gennaio 1936 l’Orissa forma ancora un’unica provincia insieme al Bihar. La separazione entra in vigore il 1° aprile 1936 (Government of India Act 1935).',
    };
  }
  if (fid.startsWith('MM_')) {
    return {
      ...resolved,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano — Provincia della Birmania (Pre-1° Apr 1937)',
      note: 'Al 31 gennaio 1936 la Birmania è ancora parte integrante dell’Impero Anglo-Indiano (separazione fissata al 1° aprile 1937).',
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    const label = fid.startsWith('SOV_ADM1_ARM_')
      ? 'RSS Armena (nella RSFS Transcaucasica · ZSFSR)'
      : fid.startsWith('SOV_ADM1_AZE_')
        ? 'RSS Azera (nella RSFS Transcaucasica · ZSFSR)'
        : 'RSS Georgiana (nella RSFS Transcaucasica · ZSFSR)';
    return {
      ...resolved,
      o: 'SOV',
      adminEntity: `URSS — RSFS Transcaucasica (ZSFSR · pre-Costituzione 5 Dic 1936) · ${label}`,
      note: `Al 31 gennaio 1936 (pre-5 dicembre 1936) l'entità appartiene ancora alla federazione unitaria della RSFS Transcaucasica (ZSFSR), una delle 7 repubbliche costituenti dell'URSS.`,
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_') || fid.startsWith('SOV_ADM1_KGZ_')) {
    const assr = fid.startsWith('SOV_ADM1_KAZ_') ? 'RSSA Kazaka' : 'RSSA Kirghisa';
    return {
      ...resolved,
      o: 'SOV',
      adminEntity: `URSS — RSFS Russa (${assr} · pre-Costituzione 5 Dic 1936)`,
      note: `Al 31 gennaio 1936 la ${assr} è ancora una Repubblica Autonoma interna alla RSFS Russa (elevata a Repubblica dell'Unione solo con la Costituzione del 5 dicembre 1936).`,
    };
  }
  if (RHINELAND_PREFIXES.some((pr) => fid.startsWith(pr))) {
    return {
      ...resolved,
      note: 'Al 31 gennaio 1936 la Renania è ancora una Zona Smilitarizzata ai sensi dei Trattati di Versailles (1919) e Locarno (1925); la rimilitarizzazione tedesca avverrà il 7 marzo 1936.',
      adminEntity: 'Reich Tedesco — Renania (Zona Smilitarizzata · Versailles/Locarno)',
    };
  }
  if (MONTREUX_STRAITS_IDS.has(fid)) {
    return {
      ...resolved,
      note: 'Al 31 gennaio 1936 gli Stretti del Bosforo e dei Dardanelli restano smilitarizzati sotto il regime della Convenzione di Losanna (1923), prima della Convenzione di Montreux del 20 luglio 1936.',
    };
  }
  if (fid.startsWith('PAL_')) {
    return {
      ...resolved,
      note: 'Al 31 gennaio 1936 la Palestina è sotto Mandato Britannico prima dello scoppio della Grande Rivolta Araba (aprile 1936).',
    };
  }
  if (fid === 'CHN_SHAANXI') {
    return {
      ...resolved,
      note: 'Al 31 gennaio 1936 lo Shaanxi ospita nel settore settentrionale la base del PCC con capitale a Bao’an (dopo la Lunga Marcia; prima dell’Incidente di Xi’an del dicembre 1936 e del trasferimento a Yan’an nel gennaio 1937).',
    };
  }
  return resolved;
}

/**
 * Evoluzione completa 1° Febbraio – 31 Dicembre 1936 (Step 77 intercalato).
 */
export function applyDec1936Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res: ResolvedTerritory = { ...base0 };

  // 1. SPAGNA — Guerra Civile Spagnola (17–18 Lug – 31 Dic 1936)
  if (SPA_NUTS_DEC_1936[fid]) {
    const info = SPA_NUTS_DEC_1936[fid];
    return {
      ...res,
      o: 'SPA',
      fac: 'Asse',
      name: `${info.label} — Bando Nacional (31 Dic 1936)`,
      adminEntity: 'Bando Nacional — Junta de Defensa Nacional / Francisco Franco (Burgos · SPA_1936)',
      note: `31 Dicembre 1936 (Guerra Civile Spagnola): ${info.detail} Bandiera bicolore transitoria senza Aquila di San Giovanni (Decreto 29 ago 1936; aquila solo dal 2 feb 1938).`,
    };
  }
  if (SPR_NUTS_DEC_1936[fid]) {
    const info = SPR_NUTS_DEC_1936[fid];
    return {
      ...res,
      o: 'SPR',
      fac: 'Comintern',
      name: `${info.label} — Repubblica Spagnola (31 Dic 1936)`,
      adminEntity: info.admin || 'Seconda Repubblica Spagnola (Governo a Valencia dal 6 Nov 1936)',
      note: `31 Dicembre 1936 (Guerra Civile Spagnola): ${info.detail} Tricolore repubblicano rosso-giallo-viola con corona murale.`,
    };
  }

  // 2. AFRICA ORIENTALE ITALIANA — R.D.L. n. 1019 (1° Giugno 1936, 6 Governatorati)
  if (AOI_GOVERNORATES[fid]) {
    const info = AOI_GOVERNORATES[fid];
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: `${info.gov} — Capoluogo ${info.cap}`,
      adminEntity: `Impero d'Italia — ${info.gov} (AOI · R.D.L. 1° Giu 1936)`,
      note: `31 Dicembre 1936 (AOI): ${info.note} Proclamazione dell'Impero il 9 maggio 1936 (sanzioni SdN revocate il 15 lug 1936; annessione non riconosciuta dalla maggioranza degli Stati).`,
    };
  }

  // 3. GERMANIA — Rimilitarizzazione della Renania (7 Marzo 1936)
  if (RHINELAND_PREFIXES.some((pr) => fid.startsWith(pr))) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: 'Reich Tedesco — Renania Rimilitarizzata (Wehrmacht dal 7 Mar 1936)',
      note: '7 Marzo – 31 Dicembre 1936: rimosso lo status di zona smilitarizzata (Versailles/Locarno); pieno controllo militare della Wehrmacht senza reazione armata anglo-francese.',
    };
  }

  // 4. TURCHIA — Convenzione di Montreux sugli Stretti (20 Luglio 1936)
  if (MONTREUX_STRAITS_IDS.has(fid)) {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia — Stretti Sovrani (Convenzione di Montreux, 20 Lug 1936)',
      note: '20 Luglio – 31 Dicembre 1936: la Convenzione di Montreux abolisce la smilitarizzazione istituita a Losanna (1923) e ripristina la piena sovranità militare turca sul Bosforo e sui Dardanelli.',
    };
  }

  // 5. EGITTO & ZONA DEL CANALE DI SUEZ (Trattato Anglo-Egiziano, 26 Agosto 1936)
  if (SUEZ_ZONE_IDS.has(fid)) {
    return {
      ...res,
      o: 'EGY',
      fac: 'Neutrale',
      adminEntity: "Regno d'Egitto — Zona Militare Britannica del Canale di Suez (Trattato 26 Ago 1936)",
      note: "31 Dicembre 1936: in base al Trattato Anglo-Egiziano (26 ago, ratificato dic 1936) cessa l'occupazione britannica dell'Egitto ad eccezione di questo perimetro militare speciale lungo il Canale di Suez (co-bandiera UK).",
    };
  }
  if (fid.startsWith('EG')) {
    return {
      ...res,
      o: 'EGY',
      fac: 'Neutrale',
      adminEntity: "Regno d'Egitto — Re Faruq I (Reggenza) · Trattato Anglo-Egiziano 1936",
      note: "28 Aprile / 26 Agosto 1936: morte di Re Fu'ad I e successione di Re Faruq I (sotto reggenza fino al lug 1937). Il Trattato Anglo-Egiziano riconosce piena sovranità amministrativa egiziana (tranne la Zona del Canale di Suez e il condominio sul Sudan).",
    };
  }
  if (fid === 'SUD' || fid === 'SSD') {
    return {
      ...res,
      note: '31 Dicembre 1936: il Trattato Anglo-Egiziano (26 ago) conferma il regime di Condominio Anglo-Egiziano sul Sudan.',
    };
  }

  // 6. PALESTINA BRITANNICA — Grande Rivolta Araba (pre-Piano Peel 1937)
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      o: 'UK',
      adminEntity: 'Mandato Britannico di Palestina — Grande Rivolta Araba (Apr–Dic 1936)',
      note: 'Aprile – Dicembre 1936: sciopero generale arabo (concluso a ottobre) e ripresa degli scontri armati. La Commissione Peel avvia l’indagine a novembre senza ancora proporre alcun piano di spartizione (luglio 1937).',
    };
  }

  // 7. SIRIA & LIBANO (Trattati non ratificati · Hatay resta integralmente in Siria!)
  if (fid === 'TR631') {
    return {
      ...res,
      o: 'F_SYR',
      name: 'Sangiaccato di Alessandretta (Hatay) — Mandato Francese di Siria',
      adminEntity: 'Mandato Francese di Siria — Sangiaccato di Alessandretta (Pre-Hatay 1937–1939)',
      note: '31 Dicembre 1936: il Sangiaccato di Alessandretta (Hatay) rimane integralmente parte del Mandato Francese di Siria (nessuna separazione prima del 1937–1939).',
    };
  }
  if (fid.startsWith('SYR_')) {
    return {
      ...res,
      o: 'F_SYR',
      note: '9 Settembre 1936: firmato il Trattato Franco-Siriano che promette l’indipendenza entro tre anni (mai ratificato dal Parlamento francese). Hatay resta incluso nella Siria.',
    };
  }
  if (fid.startsWith('LB')) {
    return {
      ...res,
      note: '13 Novembre 1936: firmato il Trattato Franco-Libanese che promette l’indipendenza entro tre anni (mai ratificato dal Parlamento francese).',
    };
  }

  // 8. URSS — Costituzione di Stalin (5 Dicembre 1936: da 7 a 11 Repubbliche dell'Unione)
  if (fid.startsWith('SOV_ADM1_ARM_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'URSS — RSS Armena (Costituzione 5 Dic 1936 · 11 RSS)',
      note: '5 Dicembre 1936: con lo scioglimento della RSFS Transcaucasica, l’Armenia diviene una Repubblica dell’Unione autonoma (una delle 11 RSS). Insegna sovietica rossa di transizione (disegno standardizzato nel 1937).',
    };
  }
  if (fid.startsWith('SOV_ADM1_AZE_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'URSS — RSS Azera (Costituzione 5 Dic 1936 · 11 RSS)',
      note: '5 Dicembre 1936: con lo scioglimento della RSFS Transcaucasica, l’Azerbaigian diviene una Repubblica dell’Unione autonoma (una delle 11 RSS). Insegna sovietica rossa di transizione (disegno standardizzato nel 1937).',
    };
  }
  if (fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'URSS — RSS Georgiana (Costituzione 5 Dic 1936 · 11 RSS)',
      note: '5 Dicembre 1936: con lo scioglimento della RSFS Transcaucasica, la Georgia diviene una Repubblica dell’Unione autonoma (una delle 11 RSS). Insegna sovietica rossa di transizione (disegno standardizzato nel 1937).',
    };
  }
  if (fid.startsWith('SOV_ADM1_KAZ_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'URSS — RSS Kazaka (Costituzione 5 Dic 1936 · Elevata da RSSA)',
      note: '5 Dicembre 1936: la Costituzione di Stalin promuove il Kazakistan da RSSA interna alla RSFSR a Repubblica dell’Unione a pieno titolo (11 RSS). Insegna sovietica rossa di transizione (disegno standardizzato nel 1937).',
    };
  }
  if (fid.startsWith('SOV_ADM1_KGZ_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: 'URSS — RSS Kirghisa (Costituzione 5 Dic 1936 · Elevata da RSSA)',
      note: '5 Dicembre 1936: la Costituzione di Stalin promuove il Kirghizistan da RSSA interna alla RSFSR a Repubblica dell’Unione a pieno titolo (11 RSS). Insegna sovietica rossa di transizione (disegno standardizzato nel 1937).',
    };
  }
  if (fid.startsWith('SOV_ADM1_RUS_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: '31 Dicembre 1936 (RSFSR ridimensionata dopo l’elevazione di Kazakistan e Kirghizistan il 5 dic): Primo Processo di Mosca (19–24 ago, condanna di Zinov’ev e Kamenev) e nomina di Nikolaj Ežov a capo dell’NKVD (26 set).',
    };
  }

  // 9. INDIA BRITANNICA (1° Apr 1936: Sind & Orissa · Anti-1937: Birmania ancora RAJ!)
  if (fid === 'PK_SIN') {
    return {
      ...res,
      o: 'RAJ',
      name: 'Provincia del Sind (Karachi) — India Britannica (1° Apr 1936)',
      adminEntity: 'Impero Anglo-Indiano — Sind Province (Government of India Act 1935)',
      note: '1° Aprile 1936: il Sind viene scorporato dalla Presidenza di Bombay e costituito in provincia britannica autonoma con capitale Karachi.',
    };
  }
  if (fid === 'IN_ORI') {
    return {
      ...res,
      o: 'RAJ',
      name: 'Provincia di Orissa (Cuttack) — India Britannica (1° Apr 1936)',
      adminEntity: 'Impero Anglo-Indiano — Orissa Province (Government of India Act 1935)',
      note: '1° Aprile 1936: l’Orissa viene separata dalla provincia di Bihar e Orissa e costituita in provincia britannica autonoma.',
    };
  }
  if (fid.startsWith('MM_')) {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano — Provincia della Birmania (Ancora Parte del Raj)',
      note: '31 Dicembre 1936 (anti-anacronismo): la Birmania fa ancora integralmente parte dell’India Britannica (la separazione in British Burma avverrà solo il 1° aprile 1937).',
    };
  }

  // 10. CINA (Suiyuan/Bailingmiao, Guangdong, Shaanxi/Xi'an/Bao'an · Anti-1937: NO guerra sino-giapponese!)
  if (fid === 'CHN_INNER_MONGOLIA') {
    return {
      ...res,
      o: 'CHI',
      adminEntity: 'Repubblica di Cina — Suiyuan (Vittoria di Fu Zuoyi a Bailingmiao, 24 Nov 1936)',
      note: 'Novembre 1936: le milizie mongole filo-giapponesi del Principe De invadono il Suiyuan ma vengono respinte dalle forze cinesi di Fu Zuoyi a Bailingmiao (24 nov). Il territorio resta saldamente sotto controllo cinese.',
    };
  }
  if (fid === 'CHN_GUANGDONG') {
    return {
      ...res,
      o: 'CHI',
      adminEntity: 'Repubblica di Cina — Guangdong (Riassorbito da Nanchino, Lug 1936)',
      note: 'Luglio 1936: il governo centrale di Nanchino (Chiang Kai-shek) riassorbe il controllo diretto del Guangdong dopo la crisi di Liangguang.',
    };
  }
  if (fid === 'CHN_GUANGXI') {
    return {
      ...res,
      o: 'CHI',
      adminEntity: 'Repubblica di Cina — Guangxi (Autonomia Negoziale · Li Zongren / Bai Chongxi)',
      note: 'Luglio – Dicembre 1936: mentre il Guangdong torna sotto Nanchino, la cricca del Guangxi conserva un’ampia autonomia politico-militare negoziata.',
    };
  }
  if (fid === 'CHN_SHAANXI') {
    return {
      ...res,
      o: 'CHI',
      adminEntity: "Repubblica di Cina — Shaanxi (Incidente di Xi'an 12–25 Dic · Base PCC ancora a Bao'an)",
      note: "12–25 Dicembre 1936 (Incidente di Xi'an): Zhang Xueliang e Yang Hucheng arrestano Chiang Kai-shek a Xi'an per fermare la guerra civile contro il PCC; tregua informale a Natale (Secondo Fronte Unito formale solo ago–set 1937). Capitale comunista ancora a Bao'an (Yan'an occupata a metà dic, QG trasferito nel gen 1937).",
    };
  }
  if (fid === 'CHN_BEIJING' || fid === 'CHN_SHANGHAI' || fid === 'CHN_JIANGSU') {
    return {
      ...res,
      o: 'CHI',
      note: '31 Dicembre 1936 (anti-anacronismo): pace formale sino-giapponese pre-Ponte Marco Polo (7 lug 1937); Pechino, Shanghai e Nanchino sono ancora sotto sovranità della Repubblica di Cina.',
    };
  }

  // 11. STATI EUROPEI & AMERICHE (Aggiornamenti di regime 1936)
  if (fid.startsWith('AT')) {
    return {
      ...res,
      o: 'AUS',
      note: '11 Luglio 1936: Accordo di Luglio tra Germania e Austria (Kurt Schuschnigg). Austria ancora pienamente indipendente (Anschluss solo il 12 marzo 1938).',
    };
  }
  if (fid.startsWith('IE')) {
    return {
      ...res,
      note: "31 Dicembre 1936 (anti-anacronismo): ancora vigente lo Stato Libero d'Irlanda (Saorstát Éireann), prima della nuova Costituzione Bunreacht na hÉireann del 29 dicembre 1937.",
    };
  }
  if ((fid.startsWith('EL') || fid.startsWith('GR')) && res.o === 'GRE') {
    return {
      ...res,
      note: '4 Agosto 1936: il generale Ioannis Metaxas sospende Parlamento e garanzie costituzionali con l’avallo di Re Giorgio II (Regime del 4 Agosto).',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      note: '17 Febbraio 1936: Revolución Febrerista guidata dal col. Rafael Franco che depone il presidente Eusebio Ayala.',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      note: '17 Maggio 1936: colpo di Stato militare che porta al potere il col. David Toro ("socialismo militare").',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return {
      ...res,
      note: 'Giugno – Dicembre 1936: Anastasio Somoza García forza alle dimissioni il pres. Sacasa (giu) e vince le elezioni di dicembre (insediamento ufficiale il 1° gennaio 1937).',
    };
  }

  return res;
}
