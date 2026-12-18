/**
 * Modulo Geostorico Integrale ADM1 della Nigeria (37 Entità Watertight `NG_FC`–`NG_ZA`, Steps 0–45: GEN 1936 – DIC 1968).
 *
 * Fonti ed impalcature costituzionali storiche applicate senza anacronismi:
 * - 1936–Mar 1939 (Steps 0–3): Colonia di Lagos & Protettorato della Nigeria (Northern Provinces a Kaduna / Southern Provinces a Lagos · Gov. Sir Bernard Bourdillon).
 * - Apr 1939–Apr 1941 (Steps 4–8): Scissione Bourdillon del 1° Apr 1939 in Western Provinces (Ibadan) ed Eastern Provinces (Enugu); mobilitazione RWAFF in Africa Orientale & confine con AOF Vichy / AEF Francia Libera.
 * - Dic 1941–Set 1945 (Steps 9–18): Rotta aerea strategica Takoradi–Lagos–Kano–Maiduguri–Khartoum, Campagna di Birmania (81ª e 82ª West Africa Division), boom minerario dello stagno (Jos) & Sciopero Generale di Lagos (Giu–Ago 1945).
 * - Set 1947–Dic 1950 (Steps 19–26): Costituzione Richards (1° Gen 1947, assemblee regionali & nuova Rivers Province), Eccidio di Iva Valley a Enugu (18 Nov 1949) & Conferenza di Ibadan (1950).
 * - Giu 1951–Dic 1953 (Steps 27–30): Costituzione Macpherson (29 Giu 1951, tre Regioni Northern/Western/Eastern), insegna NGA_1952 (Corona St. Edward), Scontri di Kano (Mag 1953) & Conferenza di Londra.
 * - Dic 1954–Dic 1956 (Steps 31–33): Costituzione Lyttelton (1° Ott 1954 — Federazione della Nigeria & Territorio Federale di Lagos; Azikiwe/Awolowo/Bello) e scoperta del petrolio a Oloibiri (Gen 1956).
 * - Dic 1957–Dic 1959 (Steps 34–36): Self-Government Western/Eastern Region (8 Ago 1957), PM federale Abubakar Tafawa Balewa (2 Set 1957), 1° greggio MV Hemifusus (Feb 1958) & Self-Government Northern Region (15 Mar 1959).
 * - Dic 1960–Dic 1962 (Steps 37–39): Indipendenza Federazione della Nigeria (1° Ott 1960, NGA_1960, 99° ONU), unione Camerun Settentrionale (1° Giu 1961) & Crisi della Regione Occidentale (Mag 1962).
 * - Dic 1963–Dic 1965 (Steps 40–42): 4ª Regione Mid-Western (9 Ago 1963), Repubblica Federale (1° Ott 1963, Pres. Nnamdi Azikiwe), Rivolta Tiv (1964) & «Operation Wetie» nel West (Ott–Dic 1965).
 * - Dic 1966 (Step 43): Golpe 15 Gen (Gen. Aguiyi-Ironsi), Decreto 34, Controgolpe 29 Lug (Ten. Col. Yakubu Gowon), pogrom anti-Igbo nel Nord ed esodo verso l'Est di Ojukwu (Nigeria ancora unita pre-Biafra).
 * - Dic 1967 (Step 44): Decreto dei 12 Stati (27 Mag), Secessione Repubblica del Biafra (30 Mag, `BIA_1967`), Guerra Civile dal 6 Lug (Nsukka, Bonny, incursione Midwest/Ore, Enugu 4 Ott -> Umuahia capitale, Calabar 18 Ott).
 * - Dic 1968 (Step 45): Caduta di Onitsha (Mar), Abakaliki (Apr), Port Harcourt (19 Mag), Aba (4 Set) & Owerri (16 Set); contrazione di `BIA` nella sacca interna di Umuahia–Orlu–Nnewi & ponte aereo notturno di Uli.
 */

import { ResolvedTerritory } from '../types';
import { makeResult } from './georesolver';

export type NigeriaMacroRegion = 'LAGOS' | 'WESTERN' | 'MIDWEST' | 'EASTERN' | 'NORTHERN';

export interface NigeriaProvinceSpec {
  id: string;
  iso: string;
  name: string;
  colonialUnit: string;
  state1967: string;
  region: NigeriaMacroRegion;
  hub: string;
  biafra1967: boolean;
  biafra1968: boolean;
  eraDetail: string;
}

const RAW_NGA_STATES: Array<[string, string, string, string, string, NigeriaMacroRegion, string, boolean, boolean, string]> = [
  ['NG_FC', 'NG-FC', 'Abuja (FCT)', 'Emirato di Abuja · Niger Province', 'North-Western State', 'NORTHERN', 'Abuja / Gwagwalada', false, false, 'Emirato tradizionale della fascia centrale nella Niger Province tra la valle del Gurara e gli altipiani di Keffi.'],
  ['NG_AB', 'NG-AB', 'Abia', 'Settore Umuahia–Bende–Aba · Owerri Province', 'East-Central State (Capitale Biafrana Umuahia)', 'EASTERN', 'Umuahia & Aba', true, true, 'Polo agricolo, mercantile (olio di palma) e nodo ferroviario orientale lungo la direttrice Port Harcourt–Enugu.'],
  ['NG_AD', 'NG-AD', 'Adamawa', 'Adamawa Province (Yola)', 'North-Eastern State', 'NORTHERN', 'Yola & Numan', false, false, 'Emirato di Yola lungo il corso del fiume Benue al confine con i settori dell’Adamawa britannico sotto mandato/tutela.'],
  ['NG_AK', 'NG-AK', 'Akwa Ibom', 'Settore Uyo–Eket–Ikot Ekpene · Calabar Province', 'South-Eastern State', 'EASTERN', 'Uyo, Ikot Ekpene & Eket', true, false, 'Distretti Ibibio e Annang ad alta densità agricola (palma da olio) e sbocchi estuarini fra Calabar e il Delta orientale.'],
  ['NG_AN', 'NG-AN', 'Anambra', 'Settore Onitsha–Awka–Nnewi · Onitsha Province', 'East-Central State (Pista di Uli)', 'EASTERN', 'Onitsha, Awka, Nnewi & Uli', true, true, 'Snodo fluviale e mercantile sul basso Niger (Onitsha, Nnewi e Awka) con fitto retroterra Igbo.'],
  ['NG_BA', 'NG-BA', 'Bauchi', 'Bauchi Province', 'North-Eastern State', 'NORTHERN', 'Bauchi & Azare', false, false, 'Emirato di Bauchi sugli altipiani settentrionali della Nigeria lungo la ferrovia verso Jos.'],
  ['NG_BY', 'NG-BY', 'Bayelsa', 'Settore Brass–Yenagoa–Oloibiri · Owerri / Rivers Province', 'Rivers State', 'EASTERN', 'Yenagoa, Brass & Oloibiri', true, false, 'Arcipelago deltizio Ijaw fra Brass, Yenagoa e Oloibiri sul versante occidentale del Delta del Niger.'],
  ['NG_BE', 'NG-BE', 'Benue', 'Benue Province (Makurdi–Gboko)', 'Benue-Plateau State', 'NORTHERN', 'Makurdi, Gboko & Otukpo', false, false, 'Attraversamento ferroviario strategico sul fiume Benue a Makurdi e territorio del popolo Tiv nel Middle Belt.'],
  ['NG_BO', 'NG-BO', 'Borno', 'Bornu Province (Maiduguri)', 'North-Eastern State', 'NORTHERN', 'Maiduguri & Biu', false, false, 'Emirato storico del Bornu con polo amministrativo e carovaniero a Maiduguri presso il bacino del Lago Ciad.'],
  ['NG_CR', 'NG-CR', 'Cross River', 'Settore Calabar–Ogoja · Calabar & Ogoja Provinces', 'South-Eastern State', 'EASTERN', 'Calabar, Ogoja & Ikom', false, false, 'Antico porto atlantico di Calabar sull’estuario del Cross River e distretti interni di Ogoja al confine camerunese.'],
  ['NG_DE', 'NG-DE', 'Delta', 'Warri / Delta Province', 'Mid-Western State', 'MIDWEST', 'Warri, Sapele & Asaba', false, false, 'Distretti fluviali Urhobo, Itsekiri, Ijaw e Igbo occidentali lungo gli scali di Warri, Sapele e Asaba sul Niger.'],
  ['NG_EB', 'NG-EB', 'Ebonyi', 'Settore Abakaliki–Afikpo · Ogoja Province', 'East-Central State', 'EASTERN', 'Abakaliki & Afikpo', true, false, 'Bacino agricolo (riso, igname) e minerario di Abakaliki e Afikpo sul fianco nord-orientale del cuore Igbo.'],
  ['NG_ED', 'NG-ED', 'Edo', 'Benin Province (Benin City)', 'Mid-Western State', 'MIDWEST', 'Benin City', false, false, 'Sede storica dell’Oba del Benin e snodo forestale del caucciù e del legname fra Yoruba e corso del Niger.'],
  ['NG_EK', 'NG-EK', 'Ekiti', 'Settore Ekiti Division · Ondo Province', 'Western State', 'WESTERN', 'Ado-Ekiti', false, false, 'Distretti collinari Ekiti nella Ondo Province dedicati alla coltivazione del cacao nella fascia occidentale.'],
  ['NG_EN', 'NG-EN', 'Enugu', 'Settore Enugu–Nsukka–Udi · Onitsha / Enugu Province', 'East-Central State', 'EASTERN', 'Enugu & Nsukka', false, false, 'Bacino carbonifero di Udi e centro amministrativo di riferimento delle province orientali nigeriane.'],
  ['NG_GO', 'NG-GO', 'Gombe', 'Settore Gombe Division · Bauchi Province', 'North-Eastern State', 'NORTHERN', 'Gombe', false, false, 'Emirato cotoniero e agricolo orientale nella Bauchi Province lungo il corso superiore del fiume Gongola.'],
  ['NG_IM', 'NG-IM', 'Imo', 'Settore Owerri–Orlu–Okigwe · Owerri Province', 'East-Central State', 'EASTERN', 'Owerri, Orlu & Okigwe', true, true, 'Denso cuore demografico Igbo fra Owerri, Orlu e Okigwe lungo i corridoi agricoli e palmicoli dell’Est.'],
  ['NG_JI', 'NG-JI', 'Jigawa', 'Settore Emirati Hadejia–Gumel–Kazaure · Kano Province', 'Kano State', 'NORTHERN', 'Hadejia, Gumel & Dutse', false, false, 'Emirati orientali del complesso di Kano lungo la frontiera saheliana con la colonia del Niger.'],
  ['NG_KD', 'NG-KD', 'Kaduna', 'Zaria Province & Capital Territory of Kaduna', 'North-Central State', 'NORTHERN', 'Kaduna & Zaria', false, false, 'Capitale amministrativa e guarnigione centrale del Nord Nigeria fra il polo ferroviario di Kaduna e l’Emirato di Zaria.'],
  ['NG_KN', 'NG-KN', 'Kano', 'Kano Province (Emirato di Kano)', 'Kano State', 'NORTHERN', 'Kano', false, false, 'Principale emirato commerciale, ferroviario e agricolo (piramidi di arachidi) della Nigeria settentrionale.'],
  ['NG_KT', 'NG-KT', 'Katsina', 'Katsina Province (Emirato di Katsina)', 'North-Central State', 'NORTHERN', 'Katsina & Daura', false, false, 'Emirati di Katsina e Daura nella fascia di savana settentrionale dedicati ad arachidi, cotone e allevamento.'],
  ['NG_KE', 'NG-KE', 'Kebbi', 'Settore Gwandu–Argungu–Yauri · Sokoto Province', 'North-Western State', 'NORTHERN', 'Birnin Kebbi & Argungu', false, false, 'Emirati occidentali di Gwandu, Argungu e Yauri lungo il fiume Niger e il fiume Sokoto al confine occidentale.'],
  ['NG_KO', 'NG-KO', 'Kogi', 'Kabba Province (Lokoja)', 'Kwara State', 'NORTHERN', 'Lokoja & Okene', false, false, 'Confluenza strategica dei fiumi Niger e Benue a Lokoja e distretti collinari di Kabba, Igala ed Ebira.'],
  ['NG_KW', 'NG-KW', 'Kwara', 'Ilorin Province (Emirato di Ilorin)', 'Kwara State', 'NORTHERN', 'Ilorin & Jebba', false, false, 'Emirato meridionale di Ilorin lungo l’asse ferroviario occidentale e il ponte ferroviario sul Niger a Jebba.'],
  ['NG_LA', 'NG-LA', 'Lagos', 'Colony of Lagos -> Territorio Federale di Lagos (1954)', 'Lagos State (Capitale Federale)', 'LAGOS', 'Lagos & Apapa', false, false, 'Principale porto atlantico (Apapa/Marina) e capitale politica, doganale e ferroviaria della Nigeria.'],
  ['NG_NA', 'NG-NA', 'Nasarawa', 'Settore Lafia–Keffi–Nasarawa · Benue Province', 'Benue-Plateau State', 'NORTHERN', 'Lafia & Keffi', false, false, 'Emirati pedemontani di Lafia e Keffi lungo la ferrovia orientale diretta verso l’altopiano di Jos.'],
  ['NG_NI', 'NG-NI', 'Niger', 'Niger Province (Minna–Bida–Kontagora)', 'North-Western State', 'NORTHERN', 'Minna, Bida & Kontagora', false, false, 'Vasta provincia centrale comprendente gli Emirati Nupe di Bida, Kontagora e il nodo ferroviario di Minna.'],
  ['NG_OG', 'NG-OG', 'Ogun', 'Abeokuta & Ijebu Provinces', 'Western State', 'WESTERN', 'Abeokuta & Ijebu-Ode', false, false, 'Province storiche Egba e Ijebu fra Lagos e Ibadan lungo il principale corridoio stradale e ferroviario dell’Ovest.'],
  ['NG_ON', 'NG-ON', 'Ondo', 'Ondo Province (Akure–Ondo–Owo–Ore)', 'Western State', 'WESTERN', 'Akure, Ondo & Ore', false, false, 'Fascia cacaotiera e forestale orientale dell’Ovest tra Akure, Ondo, Owo e il nodo viario di Ore verso il Benin.'],
  ['NG_OS', 'NG-OS', 'Osun', 'Settore Oshogbo–Ife–Ilesha · Oyo Province', 'Western State', 'WESTERN', 'Oshogbo & Ile-Ife', false, false, 'Cuore storico Yoruba (Ile-Ife, Ilesha e Oshogbo) nella fascia centrale cacaotiera della Oyo Province.'],
  ['NG_OY', 'NG-OY', 'Oyo', 'Oyo Province (Ibadan–Oyo)', 'Western State', 'WESTERN', 'Ibadan & Oyo', false, false, 'Grande metropoli Yoruba di Ibadan e città storica di Oyo, perno economico, agricolo e accademico dell’Ovest.'],
  ['NG_PL', 'NG-PL', 'Plateau', 'Plateau Province (Jos)', 'Benue-Plateau State', 'NORTHERN', 'Jos & Bukuru', false, false, 'Altopiano di Jos e distretto minerario di Bukuru, fulcro estrattivo di stagno e columbite della Nigeria.'],
  ['NG_RI', 'NG-RI', 'Rivers', 'Settore Port Harcourt–Bonny · Owerri / Rivers Province', 'Rivers State', 'EASTERN', 'Port Harcourt & Bonny', true, false, 'Scalo portuale ferroviario di Port Harcourt e isola estuarina di Bonny allo sbocco del Delta del Niger orientale.'],
  ['NG_SO', 'NG-SO', 'Sokoto', 'Sokoto Province (Sultanato di Sokoto)', 'North-Western State', 'NORTHERN', 'Sokoto', false, false, 'Sede dinastica e spirituale del Sultanato di Sokoto lungo i confini settentrionali con il Sahel francese.'],
  ['NG_TA', 'NG-TA', 'Taraba', 'Settore Wukari–Muri · Benue & Adamawa Provinces', 'North-Eastern State', 'NORTHERN', 'Jalingo & Wukari', false, false, 'Distretti di Muri e Wukari lungo l’alto Benue adiacenti ai territori collinari del Camerun Settentrionale.'],
  ['NG_YO', 'NG-YO', 'Yobe', 'Settore Damaturu–Nguru–Potiskum · Bornu Province', 'North-Eastern State', 'NORTHERN', 'Damaturu, Potiskum & Nguru', false, false, 'Settore occidentale della Bornu Province attorno al capolinea ferroviario di Nguru per le esportazioni saheliane.'],
  ['NG_ZA', 'NG-ZA', 'Zamfara', 'Settore Gusau–Kaura Namoda · Sokoto Province', 'North-Western State', 'NORTHERN', 'Gusau & Kaura Namoda', false, false, 'Distretti orientali della Sokoto Province serviti dalla diramazione ferroviaria cotoniera di Gusau–Kaura Namoda.'],
];

export const NIGERIA_PROVINCES_META: Record<string, NigeriaProvinceSpec> = Object.fromEntries(
  RAW_NGA_STATES.map(([id, iso, name, colonialUnit, state1967, region, hub, biafra1967, biafra1968, eraDetail]) => [
    id,
    { id, iso, name, colonialUnit, state1967, region, hub, biafra1967, biafra1968, eraDetail },
  ])
);

export const NIGERIA_ADM1_IDS: ReadonlySet<string> = new Set(Object.keys(NIGERIA_PROVINCES_META));

function getHistoricalRegionLabel(region: NigeriaMacroRegion, step: number): string {
  if (region === 'LAGOS') {
    if (step >= 44) return 'Lagos State (12 Stati)';
    return step >= 31 ? 'Territorio Federale di Lagos' : 'Colony of Lagos';
  }
  if (region === 'NORTHERN') {
    if (step >= 44) return 'Stati Settentrionali (Decreto 12 Stati)';
    return step >= 27 ? 'Northern Region' : 'Northern Provinces';
  }
  if (region === 'EASTERN') {
    if (step >= 44) return 'Ex Eastern Region (Guerra Civile)';
    if (step >= 27) return 'Eastern Region';
    return step >= 4 ? 'Eastern Provinces' : 'Southern Provinces';
  }
  if (region === 'MIDWEST') {
    if (step >= 44) return 'Mid-Western State';
    if (step >= 40) return 'Mid-Western Region (4ª Regione)';
    if (step >= 27) return 'Western Region';
    return step >= 4 ? 'Western Provinces' : 'Southern Provinces';
  }
  if (step >= 44) return 'Western State';
  if (step >= 27) return 'Western Region';
  return step >= 4 ? 'Western Provinces' : 'Southern Provinces';
}

export function resolveNigeriaProvince(ft: any, step: number): ResolvedTerritory | null {
  const s = Number.isFinite(step) ? step : 0;
  const p = ft?.properties || {};
  const candIds = [ft?.id, p.id, p.NUTS_ID, p.shapeISO]
    .filter(Boolean)
    .map((x) => String(x).trim().toUpperCase().replace(/-/g, '_'));

  let meta: NigeriaProvinceSpec | undefined;
  for (const cid of candIds) {
    if (NIGERIA_PROVINCES_META[cid]) {
      meta = NIGERIA_PROVINCES_META[cid];
      break;
    }
  }

  if (!meta && p.REGION_KIND === 'NIGERIA_PROVINCE') {
    const raw = String(p.name || p.MODERN_NAME || p.NUTS_NAME || p.NAME || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
    for (const item of Object.values(NIGERIA_PROVINCES_META)) {
      const sNrm = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (raw && (raw === sNrm || raw.includes(sNrm))) {
        meta = item;
        break;
      }
    }
  }

  if (!meta) return null;

  const regLabel = getHistoricalRegionLabel(meta.region, s);
  const unitTag = s >= 44 ? meta.state1967 : meta.colonialUnit;

const STATE_1976_BY_ID: Record<string, string> = {
  NG_FC: 'Territorio della Capitale Federale (Abuja)',
  NG_AN: 'Anambra State (19 Stati)',
  NG_EB: 'Anambra State (19 Stati)',
  NG_EN: 'Anambra State (19 Stati)',
  NG_BA: 'Bauchi State (19 Stati)',
  NG_GO: 'Bauchi State (19 Stati)',
  NG_DE: 'Bendel State (19 Stati)',
  NG_ED: 'Bendel State (19 Stati)',
  NG_BE: 'Benue State (19 Stati)',
  NG_PL: 'Plateau State (19 Stati)',
  NG_NA: 'Plateau State (19 Stati)',
  NG_BO: 'Borno State (19 Stati)',
  NG_YO: 'Borno State (19 Stati)',
  NG_CR: 'Cross River State (19 Stati)',
  NG_AK: 'Cross River State (19 Stati)',
  NG_AD: 'Gongola State (19 Stati)',
  NG_TA: 'Gongola State (19 Stati)',
  NG_IM: 'Imo State (19 Stati)',
  NG_AB: 'Imo State (19 Stati)',
  NG_KD: 'Kaduna State (19 Stati)',
  NG_KT: 'Kaduna State (19 Stati)',
  NG_KN: 'Kano State (19 Stati)',
  NG_JI: 'Kano State (19 Stati)',
  NG_KW: 'Kwara State (19 Stati)',
  NG_KO: 'Kwara State (19 Stati)',
  NG_LA: 'Lagos State (19 Stati)',
  NG_NI: 'Niger State (19 Stati)',
  NG_OG: 'Ogun State (19 Stati)',
  NG_ON: 'Ondo State (19 Stati)',
  NG_EK: 'Ondo State (19 Stati)',
  NG_OY: 'Oyo State (19 Stati)',
  NG_OS: 'Oyo State (19 Stati)',
  NG_RI: 'Rivers State (19 Stati)',
  NG_BY: 'Rivers State (19 Stati)',
  NG_SO: 'Sokoto State (19 Stati)',
  NG_KE: 'Sokoto State (19 Stati)',
  NG_ZA: 'Sokoto State (19 Stati)',
};

  // Step 62 (DIC 1985): Colpo di Stato Militare del Magg. Gen. Ibrahim Babangida (27 Ago 1985 · Depone Buhari)
  if (s >= 62) {
    const state1976 = STATE_1976_BY_ID[meta.id] || meta.state1967;
    return makeResult(
      'NGA',
      `${meta.name} (${state1976}) — Repubblica Federale della Nigeria (Golpe Babangida · 27 Ago 1985)`,
      `27 Agosto – 31 Dicembre 1985 (${meta.hub} · ${state1976}): il 27 agosto 1985 il Magg. Gen. Ibrahim Babangida depone Muhammadu Buhari assumendo il titolo di Presidente e istituendo il Consiglio di Governo delle Forze Armate (AFRC) a Lagos. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Pres. Ibrahim Babangida AFRC (${state1976} · Golpe 27 Ago 1985)`
    );
  }

  // Step 60 (DIC 1983): Colpo di Stato Militare di San Silvestro (31 Dic 1983 · Magg. Gen. Muhammadu Buhari Depone Shehu Shagari)
  if (s >= 60) {
    const state1976 = STATE_1976_BY_ID[meta.id] || meta.state1967;
    return makeResult(
      'NGA',
      `${meta.name} (${state1976}) — Repubblica Federale della Nigeria (Golpe Buhari · 31 Dic 1983)`,
      `31 Dicembre 1983 (${meta.hub} · ${state1976}): nell’ultimo giorno dell’anno un colpo di Stato militare guidato dal Magg. Gen. Muhammadu Buhari depone il presidente civile Shehu Shagari ponendo fine alla Seconda Repubblica Nigeriana e instaurando il Consiglio Militare Supremo (SMC). ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Magg. Gen. Muhammadu Buhari (${state1976} · Golpe 31 Dic 1983)`
    );
  }

  // Step 53 (DIC 1976): Riorganizzazione Federale in 19 Stati + Abuja FCT (3 Feb 1976) & Gen. Olusegun Obasanjo (13 Feb 1976)
  if (s >= 53) {
    const state1976 = STATE_1976_BY_ID[meta.id] || meta.state1967;
    return makeResult(
      'NGA',
      `${meta.name} (${state1976}) — Repubblica Federale della Nigeria (Riforma 19 Stati · 3 Feb 1976)`,
      `3 Febbraio – 31 Dicembre 1976 (${meta.hub} · ${state1976}): il 3 febbraio 1976 il governo federale militare riorganizza la Nigeria da 12 a 19 Stati più il nuovo Territorio della Capitale Federale di Abuja; dal 13 febbraio 1976, dopo l'assassinio di Murtala Muhammed, assume la guida il Gen. Olusegun Obasanjo. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Gen. Olusegun Obasanjo (${state1976} · Riforma 3 Feb 1976)`
    );
  }

  // Step 52 (DIC 1975): Colpo di Stato militare incruento di Murtala Muhammed (29 Lug 1975)
  if (s >= 52) {
    return makeResult(
      'NGA',
      `${meta.name} (${meta.state1967}) — Repubblica Federale della Nigeria (Regime Murtala Muhammed · 29 Lug 1975)`,
      `29 Luglio – 31 Dicembre 1975 (${meta.hub} · ${meta.state1967}): il 29 luglio 1975 il brigadiere Murtala Muhammed rovescia il generale Yakubu Gowon con un colpo di Stato incruento, avviando la ristrutturazione amministrativa e una politica estera africana attiva (riconoscimento dell'MPLA in Angola). ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Brig. Murtala Muhammed (29 Lug 1975 · ${meta.state1967})`
    );
  }

  // Step 47 (DIC 1970): Resa definitiva del Biafra (12–15 Gen 1970) & Riunificazione 100% Repubblica Federale della Nigeria
  if (s >= 47) {
    const reunifDetail =
      meta.id === 'NG_IM' || meta.id === 'NG_AB' || meta.id === 'NG_AN'
        ? `riconquistato definitivamente dall’esercito federale nigeriano nella *Operation Tail-Wind* (Owerri 9 gen · pista aerea di Uli 11 gen) e reintegrato al 100% nella Repubblica Federale della Nigeria dopo la resa incondizionata firmata dal Magg. Gen. Philip Effiong tra il 12 e il 15 gennaio 1970 (*«No victor, no vanquished»*, bandiera verde-bianco-verde ripristinata su tutto l'ex East-Central State)`
        : meta.biafra1967 || meta.region === 'EASTERN'
          ? `pienamente reintegrato nella Repubblica Federale della Nigeria (${meta.state1967}) dopo la capitolazione finale del Biafra (15 gennaio 1970) e l'avvio della riconciliazione nazionale guidata dal Gen. Yakubu Gowon`
          : `parte della Repubblica Federale della Nigeria riunificata al 100% (${meta.state1967}) dopo la fine della Guerra Civile Nigeriana (15 gennaio 1970)`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.state1967}) — Repubblica Federale della Nigeria (100% Riunificata · Dic 1970)`,
      `15 Gennaio – 31 Dicembre 1970 (${meta.hub} · ${meta.state1967}): territorio ${reunifDetail}. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Gen. Yakubu Gowon (${meta.state1967} · Unificata 1970)`
    );
  }

  // Step 46 (DIC 1969): Collasso militare del Biafra alla vigilia della resa — perdita di Umuahia (NG_AB) & sacca finale Owerri-Uli (NG_IM / NG_AN)
  if (s >= 46) {
    if (meta.id === 'NG_IM' || meta.id === 'NG_AN') {
      return makeResult(
        'BIA',
        `${meta.name} (${unitTag}) — Repubblica del Biafra (Sacca Finale Owerri–Uli · Dic 1969)`,
        `31 Dicembre 1969 (${meta.hub} · ${unitTag}): dopo la caduta della capitale provvisoria Umuahia (22 aprile 1969), la Repubblica del Biafra guidata da Odumegwu Ojukwu — pur avendo riconquistato temporaneamente Owerri in aprile — resiste al 31 dicembre 1969 in una minuscola enclave accerchiata incentrata su Owerri, Orlu, Awka, Nnewi e sulla pista aerea di Uli (vigilia dell'offensiva federale finale *Operation Tail-Wind* del gennaio 1970). ${meta.eraDetail}`,
        'Neutrale',
        'Republic of Biafra — Gen. Odumegwu Ojukwu (Sacca Owerri–Orlu–Uli · Vigilia Collasso, Dic 1969)'
      );
    }
    const status1969 =
      meta.id === 'NG_AB'
        ? `riconquistato dalle forze federali nigeriane del Gen. Yakubu Gowon con la caduta di Umuahia il 22 aprile 1969`
        : meta.biafra1967
          ? `sotto controllo del Governo Militare Federale nigeriano dopo le offensive del 1968–1969 verso l'ultima sacca biafrana di Owerri–Uli`
          : meta.region === 'EASTERN'
            ? `presidiato dall’esercito federale nigeriano mentre stringe il blocco totale sull’ultima sacca di Owerri e Uli`
            : `parte della Repubblica Federale della Nigeria (${meta.state1967}) guidata dal Gen. Yakubu Gowon alla vigilia dell’offensiva finale contro il Biafra`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.state1967}) — Repubblica Federale della Nigeria (Dic 1969)`,
      `31 Dicembre 1969 (${meta.hub} · ${meta.state1967}): settore ${status1969}. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Gen. Yakubu Gowon (${meta.state1967} · Dic 1969)`
    );
  }

  // Step 45 (DIC 1968): Guerra Civile Nigeriana — Contrazione del Biafra nell'enclave interna (Abia/Imo/Anambra)
  if (s >= 45) {
    if (meta.biafra1968) {
      return makeResult(
        'BIA',
        `${meta.name} (${unitTag}) — Repubblica del Biafra (Enclave Umuahia–Uli · Dic 1968)`,
        `31 Dicembre 1968 (${meta.hub} · ${unitTag}): dopo la perdita di Onitsha fluviale (21 mar), Abakaliki (apr), Port Harcourt (19 mag), Aba (4 set) e Owerri (16 set), la Repubblica del Biafra guidata da Odumegwu Ojukwu presidia soltanto l’enclave interna senza sbocco al mare centrata su Umuahia, Orlu, Nnewi, Awka e la pista aerea notturna di Uli. ${meta.eraDetail}`,
        'Neutrale',
        'Republic of Biafra — Ten. Col. Odumegwu Ojukwu (Enclave Umuahia · Ponte Aereo di Uli · Dic 1968)'
      );
    }
    const status1968 = meta.biafra1967
      ? `riconquistato dalle forze federali nigeriane del Gen. Yakubu Gowon nel corso del 1968 (dopo l’espugnazione di Port Harcourt del 19 maggio che taglia il mare al Biafra)`
      : meta.region === 'EASTERN'
      ? `presidiato dall’esercito federale nigeriano sin dall’ottobre 1967 mentre stringe l’assedio all’enclave biafrana interna`
      : `parte della Repubblica Federale della Nigeria (${meta.state1967}) impegnata nell’offensiva federale e nel blocco contro il Biafra`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.state1967}) — Repubblica Federale della Nigeria (Dic 1968)`,
      `31 Dicembre 1968 (${meta.hub} · ${meta.state1967}): settore ${status1968}. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Gen. Yakubu Gowon (${meta.state1967} · Dic 1968)`
    );
  }

  // Step 44 (DIC 1967): Decreto 12 Stati (27 Mag) & Secessione del Biafra (30 Mag 1967)
  if (s === 44) {
    if (meta.biafra1967) {
      return makeResult(
        'BIA',
        `${meta.name} — Repubblica del Biafra (Secessione 30 Mag 1967 · ${meta.hub})`,
        `30 Maggio – 31 Dicembre 1967 (${meta.hub}): falliti gli Accordi di Aburi e in risposta al decreto federale dei 12 Stati (27 mag), il 30 maggio 1967 il Ten. Col. Odumegwu Ojukwu proclama l’indipendenza della Regione Orientale come Repubblica del Biafra (\`BIA_1967\`). Nonostante la perdita di Nsukka, Enugu (4 ott, nuova capitale a Umuahia), Bonny e Calabar (18 ott), al 31 dicembre 1967 questo settore resta sotto controllo biafrano. ${meta.eraDetail}`,
        'Neutrale',
        'Republic of Biafra — Ten. Col. Odumegwu Ojukwu (Capitale Umuahia & Porto di Port Harcourt · Dic 1967)'
      );
    }
    const warNote =
      meta.region === 'EASTERN'
        ? `espugnato dalle colonne federali nigeriane nella seconda metà del 1967 (Nsukka/Enugu 4 ott · Calabar 18 ott) dopo la proclamazione biafrana del 30 maggio`
        : meta.id === 'NG_ED' || meta.id === 'NG_DE' || meta.id === 'NG_ON'
        ? `coinvolto nell’incursione biafrana verso il Mid-West (Benin 9 ago · Ore 21 ago) e respinto dalla controffensiva federale fino al fiume Niger (Asaba set–ott 1967)`
        : `inquadrato nel nuovo assetto federale dei 12 Stati istituito dal Gen. Yakubu Gowon il 27 maggio 1967 a sostegno dello sforzo bellico contro la secessione del Biafra`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.state1967}) — Repubblica Federale della Nigeria (Dic 1967)`,
      `27 Maggio – 31 Dicembre 1967 (${meta.hub} · ${meta.state1967}): territorio ${warNote}. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Military Government of Nigeria — Gen. Yakubu Gowon (${meta.state1967} · Dic 1967)`
    );
  }

  // Step 43 (DIC 1966): Doppio Golpe (15 Gen Ironsi / 29 Lug Gowon), Decreto 34, Pogrom & Profughi verso Est (Ancora Unita Pre-Biafra)
  if (s === 43) {
    const crisis1966 =
      meta.region === 'EASTERN'
        ? `sotto il Governatore Militare dell’Est Ten. Col. Odumegwu Ojukwu (Enugu) che accoglie centinaia di migliaia di profughi Igbo in fuga dai pogrom del Nord; al 31 dicembre 1966 resta tuttavia parte della Nigeria (\`NGA\`) alla vigilia dei colloqui di Aburi`
        : meta.region === 'NORTHERN'
        ? `sotto il Governo Militare del Nord (Lt. Col. Hassan Usman Katsina a Kaduna) negli sconvolgimenti successivi ai golpes di gennaio e luglio 1966 e alle violenze anti-Igbo del maggio–settembre`
        : `sotto il Governo Militare Federale del Ten. Col. Yakubu Gowon (asceso con il controgolpe del 29 luglio dopo il breve regime unitario di Ironsi); al 31 dicembre 1966 il Paese resta formalmente unito pre-Biafra`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.colonialUnit}) — Nigeria Federale (Crisi 1966 · Unita Pre-Biafra)`,
      `15 Gennaio & 29 Luglio – 31 Dicembre 1966 (${meta.hub} · ${meta.colonialUnit} · ${regLabel}): ${crisis1966}. ${meta.eraDetail}`,
      'Neutrale',
      'Federal Military Government of Nigeria — Ten. Col. Yakubu Gowon (Lagos · Unità Pre-Biafra · Dic 1966)'
    );
  }

  // Steps 40–42 (1963–1965): Repubblica Federale della Nigeria (1° Ott 1963), 4ª Regione Mid-Western (9 Ago 1963), Tiv 1964 & Operation Wetie 1965
  if (s >= 40) {
    const era1963 =
      s >= 42
        ? meta.region === 'WESTERN'
          ? `epicentro della crisi elettorale occidentale dell’ottobre–dicembre 1965 («Operation Wetie») dopo le contestate elezioni del Premier Samuel L. Akintola contro l’opposizione UPGA`
          : `nel pieno della crisi politica della Prima Repubblica nigeriana (boicottaggio parziale 1964, tensioni nel West e vigilia del golpe militare del gennaio 1966)`
        : s === 41 && meta.id === 'NG_BE'
        ? `teatro della grande rivolta Tiv del 1964 contro l’amministrazione settentrionale NPC di Kaduna, repressa con l’intervento dell’esercito federale`
        : meta.region === 'MIDWEST'
        ? `scorporato dalla Regione Occidentale dopo il plebiscito del luglio 1963 per formare il 9 agosto 1963 la 4ª regione federata (Mid-Western Region, Benin City)`
        : `nell’ordinamento della Repubblica Federale della Nigeria proclamata il 1° ottobre 1963 nel Commonwealth (Pres. Nnamdi Azikiwe · PM Sir Abubakar Tafawa Balewa)`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.colonialUnit}) — Repubblica Federale della Nigeria (${regLabel})`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${era1963}. ${meta.eraDetail}`,
      'Neutrale',
      `Federal Republic of Nigeria — Pres. Nnamdi Azikiwe · PM Sir Abubakar Tafawa Balewa (${regLabel})`
    );
  }

  // Steps 37–39 (1960–1962): Federazione Sovrana della Nigeria (1° Ott 1960), Unione Camerun Settentrionale 1961 & Crisi Western Region 1962
  if (s >= 37) {
    const postIndep =
      s >= 39 && meta.region === 'WESTERN'
        ? `investito nel maggio 1962 dalla scissione dell’Action Group (Awolowo–Akintola) e dalla proclamazione federale dello stato d’emergenza nella Regione Occidentale (Amm. Majekodunmi)`
        : s >= 38 && (meta.id === 'NG_BO' || meta.id === 'NG_AD' || meta.id === 'NG_TA')
        ? `rafforzato il 1° giugno 1961 lungo la frontiera orientale dall’incorporazione dell’ex Camerun Settentrionale Britannico (Provincia Sardauna) nella Regione del Nord`
        : `parte della Federazione della Nigeria indipendente dal 1° ottobre 1960 (PM Sir Abubakar Tafawa Balewa · Gov.-Gen. Nnamdi Azikiwe · 99° membro ONU · \`NGA_1960\`)`;
    return makeResult(
      'NGA',
      `${meta.name} (${meta.colonialUnit}) — Federazione della Nigeria (${regLabel})`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${postIndep}. ${meta.eraDetail}`,
      'Neutrale',
      'Federation of Nigeria — PM Sir Abubakar Tafawa Balewa · Gov.-Gen. Nnamdi Azikiwe (Lagos · Indipendenza 1° Ott 1960)'
    );
  }

  // Steps 34–36 (1957–1959): Autogoverno Regionale (West/East 8 Ago 1957, North 15 Mar 1959), 1° PM Balewa, Greggio 1958
  if (s >= 34) {
    const sgText =
      meta.region === 'NORTHERN'
        ? s >= 36
          ? `la Northern Region (Premier Sir Ahmadu Bello, Sardauna di Sokoto) ottiene l’autogoverno interno il 15 marzo 1959 fino alle elezioni federali del dicembre 1959 verso l’indipendenza`
          : `mentre Ovest ed Est ottengono l’autogoverno nel 1957, il Nord conserva la tutela amministrativa di Kaduna preparando l’autogoverno regionale (15 mar 1959) e la guida federale di Tafawa Balewa (PM dal 2 set 1957)`
        : meta.region === 'EASTERN'
        ? `dall’8 agosto 1957 la Eastern Region gode di pieno autogoverno interno sotto il Premier Nnamdi Azikiwe (NCNC); nel febbraio 1958 parte da Port Harcourt la prima petroliera commerciale nigeriana (*MV Hemifusus*)`
        : `dall’8 agosto 1957 la Western Region gode di pieno autogoverno interno sotto il Premier Obafemi Awolowo (Action Group) mentre Sir Abubakar Tafawa Balewa diviene primo Primo Ministro federale a Lagos (2 set 1957)`;
    return makeResult(
      'UK',
      `${meta.name} (${meta.colonialUnit}) — Federazione della Nigeria (Autogoverno ${s === 36 ? '1959' : '1957–58'})`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${sgText}. ${meta.eraDetail}`,
      'Alleati',
      `Federation of Nigeria (UK) — Gov.-Gen. Sir James Robertson · PM Federale Sir Abubakar Tafawa Balewa`
    );
  }

  // Steps 31–33 (1954–1956): Costituzione Lyttelton (1° Ott 1954), Territorio Federale Lagos & Scoperta Oloibiri Gen 1956
  if (s >= 31) {
    const lyttNote =
      s >= 33 && (meta.id === 'NG_BY' || meta.id === 'NG_RI')
        ? `il 15 gennaio 1956 il pozzo Shell-BP di Oloibiri-1 (Delta del Niger) inaugura l’era petrolifera della Nigeria nella giovane Federazione istituita dalla Costituzione Lyttelton (1° ott 1954)`
        : `con la Costituzione Lyttelton (1° ottobre 1954) nasce la Federazione della Nigeria (Lagos diviene Territorio Federale separato; il Camerun Meridionale si distacca dalla Eastern Region a Buea mentre i governi regionali passano a Balewa/Bello, Awolowo e Azikiwe)`;
    return makeResult(
      'UK',
      `${meta.name} (${meta.colonialUnit}) — Federazione della Nigeria (Cost. Lyttelton 1954)`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${lyttNote}. ${meta.eraDetail}`,
      'Alleati',
      'Federation of Nigeria (United Kingdom) — Costituzione Lyttelton (1° Ott 1954)'
    );
  }

  // Steps 27–30 (1951–1953): Costituzione Macpherson (29 Giu 1951), Blue Ensign 1952 & Moti di Kano (Mag 1953)
  if (s >= 27) {
    const macNote =
      s >= 30 && meta.region === 'NORTHERN'
        ? `nel maggio 1953 i gravi scontri di Kano (16–19 mag) e la crisi della mozione Enahoro sull’autogoverno nel 1956 spingono la Conferenza di Londra verso il modello federale Lyttelton`
        : `promulgata la Costituzione Macpherson (29 giugno 1951), la colonia adotta tre governi regionali dotati di potere legislativo (\`NGA_1952\` con Corona di Sant’Edoardo dal 1952) fra ascesa nazionalista dell’NCNC, dell’Action Group e dell’NPC`;
    return makeResult(
      'UK',
      `${meta.name} (${meta.colonialUnit}) — Nigeria Britannica (Cost. Macpherson ${s >= 29 ? '· NGA_1952' : '1951'})`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${macNote}. ${meta.eraDetail}`,
      'Alleati',
      'Colony and Protectorate of Nigeria — Gov. Sir John Macpherson (Costituzione Macpherson 1951)'
    );
  }

  // Steps 19–26 (1947–1950): Costituzione Richards (1° Gen 1947), Iva Valley Enugu (Nov 1949) & Conferenza di Ibadan (1950)
  if (s >= 19) {
    const richNote =
      s >= 24 && meta.region === 'EASTERN'
        ? `dopo l’entrata in vigore della Costituzione Richards (1° gen 1947, che istituisce la Rivers Province a fianco di Onitsha/Owerri/Calabar/Ogoja), l’eccidio dei minatori di carbone di Iva Valley a Enugu (18 nov 1949) radicalizza il nazionalismo nigeriano`
        : `sotto la Costituzione Richards (1° gennaio 1947) vengono istituite per la prima volta le Assemblee Regionali consultive (Kaduna, Ibadan, Enugu), avviando il processo di riforma costituzionale della Conferenza di Ibadan (1950)`;
    return makeResult(
      'UK',
      `${meta.name} (${meta.colonialUnit}) — Nigeria Britannica (Cost. Richards 1947)`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${richNote}. ${meta.eraDetail}`,
      'Alleati',
      `Colony and Protectorate of Nigeria — ${s >= 22 ? 'Gov. Sir John Macpherson' : 'Gov. Sir Arthur Richards'} (${regLabel})`
    );
  }

  // Steps 9–18 (DIC 1941–SET 1945): Sforzo Bellico RWAFF in Birmania (81ª & 82ª West Africa Div.), Ponte Aereo & Sciopero 1945
  if (s >= 9) {
    const ww2Note =
      s === 18
        ? `alla fine del conflitto rientrano i reduci delle divisioni RWAFF dalla Birmania mentre lo Sciopero Generale di Lagos del giugno–agosto 1945 (Michael Imoudu & Nnamdi Azikiwe) segna la svolta del movimento operaio e anticoloniale`
        : meta.id === 'NG_PL'
        ? `dopo la perdita della Malesia (1942), l’altopiano di Jos diviene la principale riserva imperiale britannica di stagno e columbite, con mobilitazione massiccia di manodopera e forniture alleate`
        : meta.id === 'NG_LA' || meta.id === 'NG_KN' || meta.id === 'NG_BO'
        ? `nodo logistico strategico dell’asse aereo alleato Takoradi–Lagos–Kano–Maiduguri–Khartoum (migliaia di velivoli diretti verso Egitto, URSS e Teatro CBI) e base di reclutamento per l’81ª e 82ª West Africa Division (Birmania 1943–45)`
        : `mobilitata nell’Impero Britannico per la produzione bellica (stagno, carbone di Udi, olio di palma, arachidi, cacao) e per i reggimenti della Nigeria Regiment (RWAFF · 81ª e 82ª Divisione in Birmania)`;
    return makeResult(
      'UK',
      `${meta.name} (${meta.colonialUnit}) — Nigeria Britannica (Sforzo Bellico Alleato · RWAFF)`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${ww2Note}. ${meta.eraDetail}`,
      'Alleati',
      `Colony and Protectorate of Nigeria — ${s >= 14 ? 'Gov. Sir Arthur Richards' : 'Gov. Sir Bernard Bourdillon'} (RWAFF / Allied War Effort)`
    );
  }

  // Steps 4–8 (APR 1939–APR 1941): Riforma Bourdillon (1° Apr 1939), Frontiera con Dahomey/Niger Vichy & Camerun/Ciad Francia Libera
  if (s >= 4) {
    const bourdillonNote =
      s >= 6 && (meta.region === 'NORTHERN' || meta.id === 'NG_OG' || meta.id === 'NG_OY' || meta.id === 'NG_LA' || meta.id === 'NG_CR')
        ? `dopo la scissione delle Southern Provinces (1° apr 1939) e l’armistizio francese (giu 1940), la Nigeria diviene bastione alleato stretto fra i territori pétainisti del Dahomey/Niger (AOF) e il Camerun/Ciad passati alla Francia Libera (Leclerc/Éboué, ago 1940), mobilitando le brigate nigeriane verso l’Africa Orientale Italiana`
        : `il 1° aprile 1939 il Governatore Sir Bernard Bourdillon scinde le antiche Southern Provinces in Western Provinces (Ibadan) ed Eastern Provinces (Enugu); allo scoppio della guerra mondiale la colonia entra nel blocco Alleato mobilitando truppe RWAFF`;
    return makeResult(
      'UK',
      `${meta.name} (${meta.colonialUnit}) — Nigeria Britannica (${regLabel})`,
      `${meta.colonialUnit} (${meta.hub} · ${regLabel}): ${bourdillonNote}. ${meta.eraDetail}`,
      'Alleati',
      'Colony and Protectorate of Nigeria — Gov. Sir Bernard Bourdillon (RWAFF · Alleati)'
    );
  }

  // Steps 0–3 (GEN 1936–MAR 1939): Colonia e Protettorato della Nigeria Prebellica (Indirect Rule di Lugard/Bourdillon)
  return makeResult(
    'UK',
    `${meta.name} (${meta.colonialUnit}) — Nigeria Britannica (${regLabel})`,
    `${meta.colonialUnit} (${meta.hub} · ${regLabel}): sotto l’Impero Britannico nel sistema dell’Indirect Rule (Native Authorities ed Emirati), retto dal Governatore Sir Bernard Bourdillon (\`NGA_1914\`; le Southern Provinces saranno scisse in West ed East il 1° aprile 1939). ${meta.eraDetail}`,
    'Neutrale',
    `Colony and Protectorate of Nigeria — Gov. Sir Bernard Bourdillon (${regLabel})`
  );
}
