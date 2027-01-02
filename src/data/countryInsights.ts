import * as d3 from 'd3';
import { FactionType, OwnerConfig, StatsStep } from '../types';
import { STEPS, TIMELINE_ORDER, getPrevChronologicalStep } from './historySteps';
import {
  canonicalizeOwnerCode,
  formatHierarchyBadge,
  getEmpireMembers,
  getOverlord,
  getOwnerMeta,
  getPoliticalTierLabel,
  getRootSovereign,
  getSubjects,
} from './owners';
import { resolveHistoricalFlag } from './historicalFlags';
import { HistoricalFlagMetadata } from './historicalFlagResolver';
import { getOwnerMembershipsAtStep, InternationalOrganization, MemberRole, ResolvedOrgState } from './internationalOrganizations';
import { HISTORICAL_BATTLES, HistoricalBattle } from './historicalBattles';
import { getCityIsCapital, getCityOwner, HISTORICAL_CITIES, HistoricalCity } from '../components/TacticalMap';
import { getChronologicalFactionLabel } from '../components/IntelligencePanel';

export interface StateFormSummary {
  regimeType: string;
  tierLabel: string;
  sovereigntyStatus: string;
}

export interface CountryKpiBlock {
  areaKm2: number;
  areaGlobalPct: number;
  popMillions: number;
  popGlobalPct: number;
  densityPerKm2: number;
  provincesCount: number;
  citiesCount: number;
  deltaAreaPct: number | null;
  deltaPopPct: number | null;
  globalAreaRank: number | null;
  globalPopRank: number | null;
}

export interface CountryEmpireKpis {
  areaKm2: number;
  areaGlobalPct: number;
  popMillions: number;
  popGlobalPct: number;
  provincesCount: number;
  citiesCount: number;
  subjectsCount: number;
}

export interface CountrySubjectSummary {
  code: string;
  name: string;
  tierLabel: string;
  areaKm2: number;
  popMillions: number;
  citiesCount: number;
}

export interface CountryTerritoryItem {
  id: string;
  name: string;
  modernName: string;
  adminEntity?: string;
  areaKm2: number;
  centroid?: [number, number];
  featureRef: any;
}

export interface CountryCityItem {
  id: string;
  name: string;
  historicalName: string;
  coords: [number, number];
  isCapital: boolean;
}

export interface CountryTimelinePoint {
  step: number;
  dateLabel: string;
  areaKm2: number;
  popMillions: number;
  citiesCount: number;
  label: string;
  faction: FactionType;
  flagEntityId: string | null;
}

export interface CountryTransitionItem {
  step: number;
  dateLabel: string;
  label: string;
  faction: FactionType;
  tierLabel: string;
  flagEntityId: string | null;
  reason: string;
}

export interface CountryProfileData {
  code: string;
  displayFlagCode: string;
  autonomousFlagTitle: string | null;
  meta: OwnerConfig;
  officialName: string;
  faction: FactionType;
  factionChronoLabel: { short: string; full: string };
  stateForm: StateFormSummary;
  hierarchyBadge: string | null;
  overlord: OwnerConfig | null;
  rootSovereign: OwnerConfig;
  flagMeta: HistoricalFlagMetadata | null;
  kpis: CountryKpiBlock;
  empireKpis: CountryEmpireKpis | null;
  subjects: CountrySubjectSummary[];
  topTerritories: CountryTerritoryItem[];
  cities: CountryCityItem[];
  primaryFocusCoords: [number, number] | null;
  orgs: { org: InternationalOrganization; state: ResolvedOrgState; role: MemberRole }[];
  battles: HistoricalBattle[];
  timelineSeries: CountryTimelinePoint[];
  transitions: CountryTransitionItem[];
}

const AUTONOMOUS_DISPLAY_ALIASES: Record<string, { sovereign: string; title: string }> = {
  EGY_LIB_1953: {
    sovereign: 'EGY',
    title: "Bandiera della Liberazione (Alam al-Tahrir — Repubblica d'Egitto)",
  },
  ERI_1952: {
    sovereign: 'ETH',
    title: "Bandiera della Regione Autonoma Federata dell'Eritrea",
  },
  PRI_1952: {
    sovereign: 'USA',
    title: 'Bandiera dello Stato Libero Associato di Porto Rico',
  },
  AX_1954: {
    sovereign: 'FIN',
    title: 'Bandiera Ufficiale della Provincia Autonoma delle Isole Åland (3 Aprile 1954)',
  },
  FO_1940: {
    sovereign: 'UK',
    title: 'Merkið — Bandiera delle Isole Fær Øer (Riconosciuta il 25 Aprile 1940)',
  },
  GL_1985: {
    sovereign: 'DEN',
    title: 'Erfalasorput — Bandiera Ufficiale della Groenlandia (21 Giugno 1985+)',
  },
  SYR_MANDATE_1932: {
    sovereign: 'F_SYR',
    title: 'Bandiera della Repubblica di Siria sotto Mandato Francese (1932–1946)',
  },
  LEB_MANDATE_1920: {
    sovereign: 'F_SYR',
    title: 'Bandiera dello Stato del Grande Libano (Mandato Francese, 1920–1943)',
  },
  MAR_1915: {
    sovereign: 'F_NAF',
    title: 'Bandiera del Protettorato Francese del Marocco (1915–1956)',
  },
  TUN_1831: {
    sovereign: 'F_NAF',
    title: 'Bandiera del Protettorato Francese di Tunisia (Reggenza di Tunisi)',
  },
  CAM_1863: {
    sovereign: 'F_IND',
    title: 'Bandiera del Protettorato Francese di Cambogia (1863–1953)',
  },
  LAO_1893: {
    sovereign: 'F_IND',
    title: 'Bandiera del Protettorato Francese del Laos (Regno di Luang Prabang, 1893–1953)',
  },
  ANNAM_1920: {
    sovereign: 'F_IND',
    title: "Bandiera del Protettorato dell'Annam — Long Tinh Kỳ (1920–1945)",
  },
  PAL_MANDATE_1927: {
    sovereign: 'UK',
    title: 'Palestina sotto Mandato Britannico — Red Ensign (1927–1948)',
  },
  JOR_1928: {
    sovereign: 'UK',
    title: 'Emirato di Transgiordania sotto Mandato Britannico (1928–1946)',
  },
  CYP_1922: {
    sovereign: 'UK',
    title: 'Colonia della Corona di Cipro — Blue Ensign (1922–1960)',
  },
  MLT_1923: {
    sovereign: 'UK',
    title: 'Colonia della Corona di Malta (1923–1943)',
  },
  HKG_1876: {
    sovereign: 'UK',
    title: 'Colonia della Corona di Hong Kong (1876–1955)',
  },
  STRAITS_1925: {
    sovereign: 'UK',
    title: 'Insediamenti dello Stretto — Straits Settlements (1925–1946)',
  },
  SARAWAK_1870: {
    sovereign: 'UK',
    title: 'Regno di Sarawak (Protettorato Britannico, Raja Brooke)',
  },
  NORTH_BORNEO_1902: {
    sovereign: 'UK',
    title: 'Borneo Settentrionale Britannico — BNBC (1902–1946)',
  },
  SRHOD_1924: {
    sovereign: 'UK',
    title: 'Colonia Autonoma della Rhodesia Meridionale (1924–1953)',
  },
  NFLD_1904: {
    sovereign: 'UK',
    title: 'Dominion di Terranova — Red Ensign (1904–1949)',
  },
  RAJ_VICEROY: {
    sovereign: 'RAJ',
    title: "Insegna Imperiale del Viceré e Governatore Generale dell'India (1885–1947)",
  },
  BUR_1939: {
    sovereign: 'UK',
    title: 'Birmania Britannica — Colony of Burma Blue Ensign (1939–1948)',
  },
  CEY_1875: {
    sovereign: 'UK',
    title: 'Ceylon Britannica — Colonial Blue Ensign (1875–1948)',
  },
  GHA_COLONIAL: {
    sovereign: 'UK',
    title: "Colonia della Costa d'Oro — Blue Ensign (1877–1957)",
  },
  NGA_1914: {
    sovereign: 'UK',
    title: 'Colonia e Protettorato della Nigeria (1914–1952)',
  },
  NGA_1952: {
    sovereign: 'UK',
    title: 'Nigeria Britannica — Corona di Sant’Edoardo (1952–1960)',
  },
  CAMEROONS_UK_1922: {
    sovereign: 'UK',
    title: 'Camerun Britannico — Mandato SdN & Amministrazione Fiduciaria ONU (1922–1961)',
  },
  KEN_1921: {
    sovereign: 'UK',
    title: 'Colonia e Protettorato del Kenya — Blue Ensign (1921–1963)',
  },
  SOM_1903: {
    sovereign: 'UK',
    title: 'Protettorato del Somaliland Britannico (1903–1950)',
  },
  SOM_1952: {
    sovereign: 'UK',
    title: 'Protettorato del Somaliland Britannico (1950/1952–1960)',
  },
  SLE_1916: {
    sovereign: 'UK',
    title: 'Colonia e Protettorato della Sierra Leone (1916–1961)',
  },
  JAM_1906: {
    sovereign: 'UK',
    title: 'Colonia della Giamaica — Blue Ensign (1906–1957)',
  },
  BGU_1919: {
    sovereign: 'UK',
    title: 'Guiana Britannica — Blue Ensign (1919–1955)',
  },
  BGU_1955: {
    sovereign: 'UK',
    title: 'Guiana Britannica — Blue Ensign (1955–1966)',
  },
  BHO_1919: {
    sovereign: 'UK',
    title: 'Honduras Britannico / Belize — Blue Ensign (1919–1981)',
  },
  BHS_1923: {
    sovereign: 'UK',
    title: 'Colonia delle Bahamas — Blue Ensign (1923–1953)',
  },
  BHS_1953: {
    sovereign: 'UK',
    title: 'Colonia delle Bahamas — Blue Ensign (1953–1964)',
  },
  BHS_1964: {
    sovereign: 'UK',
    title: 'Bahamas — Autogoverno Interno & Blue Ensign Riformata (1964–1973)',
  },
  BHS_1973: {
    sovereign: 'BHS',
    title: 'Commonwealth delle Bahamas — Bandiera Nazionale Sovrana (Indipendenza 10 Luglio 1973+)',
  },
  GNB_1973: {
    sovereign: 'GNB',
    title: 'Repubblica di Guinea-Bissau — Bandiera PAIGC di Madina do Boé (UDI 24 Settembre 1973+)',
  },
  AFG_1973: {
    sovereign: 'AFG',
    title: 'Repubblica dell’Afghanistan — Tricolore Repubblicano Transitorio Senza Corona (17 Lug 1973 – 8 Mag 1974)',
  },
  AFG_1974: {
    sovereign: 'AFG',
    title: 'Repubblica dell’Afghanistan — Bandiera Orizzontale con l’Aquila Repubblicana di Daoud Khan (9 Mag 1974 – 1978)',
  },
  BUR_1974: {
    sovereign: 'BUR',
    title: 'Repubblica Socialista dell’Unione della Birmania — Ruota Dentata, Spiga di Riso & 14 Stelle (3 Gen 1974 – 2010)',
  },
  ETH_1974: {
    sovereign: 'ETH',
    title: 'Etiopia (Derg Militare Socialista) — Leone Senza Corona con Punta di Lancia (12 Set 1974 – Set 1975)',
  },
  ETH_1975: {
    sovereign: 'ETH',
    title: 'Etiopia (Derg Militare Socialista) — Tricolore Orizzontale Senza Leone (Set 1975 – 1987)',
  },
  MOZ_1975: {
    sovereign: 'MOZ',
    title: 'Repubblica Popolare del Mozambico — Bandiera a Raggi Diagonali (25 Giu 1975 – 1983)',
  },
  CPV_1975: {
    sovereign: 'CPV',
    title: 'Repubblica di Capo Verde — Modello PAIGC con Spighe e Conchiglia (5 Lug 1975 – 1992)',
  },
  COM_1975: {
    sovereign: 'COM',
    title: 'Stato Comoriano (Comore) — Regime Ali Soilih (12 Nov 1975 – 1978)',
  },
  STP_1975: {
    sovereign: 'STP',
    title: 'Repubblica Democratica di São Tomé e Príncipe — 5 Novembre 1975+',
  },
  PNG_1975: {
    sovereign: 'PNG',
    title: 'Stato Indipendente di Papua Nuova Guinea — 16 Settembre 1975+',
  },
  AGO_1975: {
    sovereign: 'AGO',
    title: "Repubblica Popolare d'Angola — MPLA (11 Novembre 1975+)",
  },
  AGO_FNLA_1975: {
    sovereign: 'AGO_FNLA',
    title: 'FNLA — Fronte Nazionale di Liberazione dell’Angola (1975)',
  },
  AGO_UNITA_1975: {
    sovereign: 'AGO_UNITA',
    title: 'UNITA — Governo Rivale di Huambo (1975)',
  },
  SUR_1975: {
    sovereign: 'SUR',
    title: 'Repubblica del Suriname — Indipendenza 25 Novembre 1975+',
  },
  LAO_1975: {
    sovereign: 'LAO',
    title: 'Repubblica Democratica Popolare del Laos — Pathet Lao (2 Dicembre 1975+)',
  },
  SVN_1975: {
    sovereign: 'SVN',
    title: 'Vietnam del Sud — Governo Rivoluzionario Provvisorio (GRP · 30 Apr 1975 – 1° Lug 1976)',
  },
  CAM_1975: {
    sovereign: 'CAM',
    title: 'Kampuchea — Regime dei Khmer Rossi / Angkar (17 Aprile 1975 – 1979)',
  },
  TLS_1975: {
    sovereign: 'TLS',
    title: 'Repubblica Democratica di Timor Est — FRETILIN (UDI 28 Novembre 1975)',
  },
  SYC_1976: {
    sovereign: 'SYC',
    title: 'Repubblica delle Seychelles — Croce di Sant’Andrea (29 Giugno 1976 – Giugno 1977)',
  },
  RASD_1976: {
    sovereign: 'RASD',
    title: 'Repubblica Araba Sahrawi Democratica (RASD) — Fronte Polisario (27 Febbraio 1976+)',
  },
  DJI_1977: {
    sovereign: 'DJI',
    title: 'Repubblica di Gibuti — Bandiera Nazionale (Indipendenza 27 Giugno 1977+)',
  },
  LBY_1977: {
    sovereign: 'LBY',
    title: 'Gran Jamahiriya Araba Libica Popolare Socialista — Campo Verde (Novembre 1977 – 2011)',
  },
  SYC_1977: {
    sovereign: 'SYC',
    title: 'Repubblica delle Seychelles — Fascia Ondulata Bianca (29 Giugno 1977 – 1996)',
  },
  SPA_1977: {
    sovereign: 'SPA',
    title: 'Regno di Spagna — Stemma Transitorio Aquila di San Giovanni (21 Gennaio 1977 – 1981)',
  },
  EPLF_1977: {
    sovereign: 'ERI_EPLF',
    title: 'Fronte Popolare per la Liberazione dell’Eritrea (EPLF) / ELF — Resistenza Eritrea (1977–1979)',
  },
  SLB_1978: {
    sovereign: 'SLB',
    title: 'Isole Salomone — Bandiera Sovrana Nazionale (Indipendenza 7 Luglio 1978+)',
  },
  TVL_1978: {
    sovereign: 'TVL',
    title: 'Tuvalu — Blue Ensign Azzurro Cielo a Nove Stelle (1° Ottobre 1978 – 1995)',
  },
  DMA_1978: {
    sovereign: 'DMA',
    title: 'Commonwealth di Dominica — Croce Giallo-Bianco-Nera e Pappagallo Sisserou (3 Nov 1978 – 1981)',
  },
  AFG_1978: {
    sovereign: 'AFG',
    title: 'Repubblica Democratica dell’Afghanistan — Bandiera Rossa del Regime Khalq (19 Ott 1978 – 1980)',
  },
  COM_1978: {
    sovereign: 'COM',
    title: 'Repubblica Federale Islamica delle Comore — Bandiera Verde con Mezzaluna e 4 Stelle (1° Ott 1978 – 1992)',
  },
  GRE_1978: {
    sovereign: 'GRE',
    title: 'Repubblica Ellenica — Unica Bandiera Nazionale a 9 Strisce (Legge 851 · 22 Dicembre 1978+)',
  },
  GRD_1974: {
    sovereign: 'GRD',
    title: 'Grenada — Bandiera Sovrana alla Noce Moscata e 7 Stelle (Indipendenza 7 Febbraio 1974+)',
  },
  GNQ_1973: {
    sovereign: 'GNQ',
    title: 'Repubblica della Guinea Equatoriale — Stemma PUNT di Francisco Macías Nguema (12 Lug 1973 – 1979)',
  },
  GNQ_1979: {
    sovereign: 'GNQ',
    title: 'Repubblica della Guinea Equatoriale — Stemma Originale Restaurato post-Golpe Obiang (21 Ago 1979+)',
  },
  LCA_1979: {
    sovereign: 'LCA',
    title: 'Saint Lucia — Bandiera Azzurro Ceruleo (Indipendenza 22 Febbraio 1979 – 2002)',
  },
  KIR_1979: {
    sovereign: 'KIR',
    title: 'Repubblica di Kiribati — Fregata Dorata, Sole a 17 Raggi e Onde (Indipendenza 12 Luglio 1979+)',
  },
  VCT_1979: {
    sovereign: 'VCT',
    title: 'Saint Vincent e Grenadine — Filetti Bianchi & Foglia di Albero del Pane (27 Ott 1979 – 1985)',
  },
  CAM_1979: {
    sovereign: 'CAM',
    title: 'Repubblica Popolare di Kampuchea — Angkor Wat Dorato a Cinque Torri (7 Gennaio 1979 – 1989)',
  },
  IRN_1979: {
    sovereign: 'IRN',
    title: 'Repubblica Islamica dell’Iran — Tricolore Civile/Transitorio senza Leone né Emblema 1980 (Feb 1979 – Lug 1980)',
  },
  ZWE_1980: {
    sovereign: 'ZWE',
    title: 'Repubblica dello Zimbabwe — Sette Strisce, Triangolo Bianco & Uccello dello Zimbabwe (18 Apr 1980+)',
  },
  VUT_1980: {
    sovereign: 'VUT',
    title: 'Repubblica di Vanuatu — Y Nero-Gialla, Zanna di Cinghiale e Felce Namele (30 Lug 1980+)',
  },
  IRN_1980: {
    sovereign: 'IRN',
    title: 'Repubblica Islamica dell’Iran — Emblema Calligrafico Allah & 22 Iscrizioni Allahu Akbar (29 Lug 1980+)',
  },
  AFG_1980: {
    sovereign: 'AFG',
    title: 'Repubblica Democratica dell’Afghanistan — Tricolore Regime Parcham con Stemma Socialista (21 Apr 1980 – 1987)',
  },
  SYR_1980: {
    sovereign: 'SYR',
    title: 'Repubblica Araba Siriana — Tricolore RAU a Due Stelle Verdi Ripristinato (Legge N. 26 · 30 Mar 1980+)',
  },
  SOV_1980: {
    sovereign: 'SOV',
    title: 'Unione delle Repubbliche Socialiste Sovietiche — Statuto della Bandiera di Stato (15 Ago 1980 – 1991)',
  },
  POL_1980: {
    sovereign: 'POL',
    title: 'Repubblica Popolare Polacca — Bandiera di Stato Rosso Cremisi (Legge 31 Gen 1980 – 1990)',
  },
  TRUC_1968: {
    sovereign: 'UK',
    title: 'Consiglio degli Stati della Tregua — Trucial States Council (1968–1971)',
  },
  RAK_1820: {
    sovereign: 'RAK',
    title: 'Emirato Indipendente di Ras al-Khaimah (Fino al 10 Febbraio 1972)',
  },
  EGY_1972: {
    sovereign: 'EGY',
    title: 'Repubblica Araba d’Egitto — Bandiera della Federazione delle Repubbliche Arabe con Falco dei Quraish (1° Gen 1972–1984)',
  },
  SYR_1972: {
    sovereign: 'SYR',
    title: 'Repubblica Araba Siriana — Bandiera della Federazione delle Repubbliche Arabe con Falco dei Quraish (1° Gen 1972–1980)',
  },
  LBY_1972: {
    sovereign: 'LBY',
    title: 'Repubblica Araba Libica — Bandiera della Federazione delle Repubbliche Arabe con Falco dei Quraish (1° Gen 1972–1977)',
  },
  BGD_1972: {
    sovereign: 'BGD',
    title: 'Repubblica Popolare del Bangladesh — Bandiera Nazionale Definitiva Senza Mappa Dorata (13 Gen 1972+)',
  },
  LKA_1972: {
    sovereign: 'CEY',
    title: 'Repubblica dello Sri Lanka — Bandiera Repubblicana del Leone con Quattro Foglie dell’Albero Bo (22 Mag 1972+)',
  },
  BHR_1972: {
    sovereign: 'BHR',
    title: 'Stato del Bahrein — Bandiera Standardizzata a Otto Punte Bianche all’Asta (17 Feb 1972–2002)',
  },
  ADEN_1963: {
    sovereign: 'UK',
    title: 'Stato di Aden — Federazione dell\'Arabia Meridionale (1963–1967)',
  },
  FSA_1963: {
    sovereign: 'UK',
    title: 'Federazione dell\'Arabia Meridionale — Protettorato Britannico (1963–1967)',
  },
  MLT_1943: {
    sovereign: 'UK',
    title: 'Colonia della Corona di Malta — George Cross (1943–1964)',
  },
  CONGO_BEL: {
    sovereign: 'BEL',
    title: "Congo Belga — Insegna Territoriale alla Stella d'Oro (1908–1960)",
  },
  TOG_1957: {
    sovereign: 'FRA',
    title: 'Repubblica Autonoma del Togo sotto Tutela Francese (1957–1958)',
  },
  CSR_1931: {
    sovereign: 'CCP_CHI',
    title: 'Repubblica Sovietica Cinese — Bandiera Statale (1931–1937)',
  },
  PLA_1949: {
    sovereign: 'CCP_CHI',
    title: 'Esercito Popolare di Liberazione Cinese — Insegna Militare (15 Giu 1949)',
  },
  RSI_CIVIL: {
    sovereign: 'RSI',
    title: 'Repubblica Sociale Italiana — Tricolore Nazionale Civile (1943–1945)',
  },
  JAP_NAVY: {
    sovereign: 'JAP',
    title: 'Marina Imperiale Giapponese (Kaigun) — Insegna da Guerra (1889–1945)',
  },
  GER_WAR: {
    sovereign: 'GER',
    title: 'Wehrmacht / Kriegsmarine — Reichskriegsflagge (1938–1945)',
  },
  UKR_SSR_1929: { sovereign: 'SOV', title: 'RSS Ucraina (URSS — Costituzione 1929–1937)' },
  UKR_SSR_1937: { sovereign: 'SOV', title: 'RSS Ucraina (URSS — 1937–1949)' },
  UKR_SSR_1949: { sovereign: 'SOV', title: 'RSS Ucraina (URSS — 1949–1991)' },
  BLR_SSR_1927: { sovereign: 'SOV', title: 'RSS Bielorussa (URSS — Costituzione 1927–1937)' },
  BLR_SSR_1937: { sovereign: 'SOV', title: 'RSS Bielorussa (URSS — 1937–1951)' },
  BLR_SSR_1951: { sovereign: 'SOV', title: 'RSS Bielorussa (URSS — 1951–1991)' },
  RUS_SFSR_1925: { sovereign: 'SOV', title: 'RSFS Russa (URSS — Costituzione 1925–1937)' },
  RUS_SFSR_1937: { sovereign: 'SOV', title: 'RSFS Russa (URSS — 1937–1954)' },
  RUS_SFSR_1954: { sovereign: 'SOV', title: 'RSFS Russa (URSS — 1954–1991)' },
  KFSSR_1940: { sovereign: 'SOV', title: 'RSS Carelo-Finlandese (URSS — 1940–1953)' },
  KFSSR_1953: { sovereign: 'SOV', title: 'RSS Carelo-Finlandese (URSS — 1953–1956)' },
  GEO_SSR_1937: { sovereign: 'SOV', title: 'RSS Georgiana (URSS — 1937–1951)' },
  GEO_SSR_1951: { sovereign: 'SOV', title: 'RSS Georgiana (URSS — 1951–1990)' },
  GEO_1990: { sovereign: 'SOV', title: 'Repubblica di Georgia (URSS — Bandiera Amaranto Ripristinata · 14 Nov 1990+)' },
  IRQ_1991: { sovereign: 'IRQ', title: "Repubblica d'Iraq — Tricolore con Takbir Allahu Akbar (14 Gen 1991 – 2004)" },
  RUS_1991: { sovereign: 'RUS_FED', title: 'Federazione Russa — Tricolore Bianco-Azzurro-Scarlatto 1:2 (22 Ago 1991 – 1993)' },
  BLR_1991: { sovereign: 'BLR', title: 'Repubblica di Bielorussia — Bianco-Rosso-Bianco (19 Set 1991 – 1995)' },
  UKR_1991: { sovereign: 'UKR', title: 'Ucraina — Bicolore Blu-Giallo (24 Ago / 1° Dic 1991+)' },
  SVN_1991: { sovereign: 'SVN_REP', title: 'Repubblica di Slovenia — Tricolore con Triglav (25 Giu 1991+)' },
  AZE_1991: { sovereign: 'AZE', title: "Repubblica dell'Azerbaigian — Tricolore Azzurro-Rosso-Verde (5 Feb 1991+)" },
  UZB_1991: { sovereign: 'UZB', title: "Repubblica dell'Uzbekistan — Mezzaluna e 12 Stelle (18 Nov 1991+)" },
  ETH_1991: { sovereign: 'ETH', title: "Governo di Transizione dell'Etiopia (EPRDF) — Tricolore Semplice (28 Mag 1991 – 1996)" },
  TJK_1991: { sovereign: 'TJK', title: 'Repubblica del Tagikistan — Transizione Senza Falce e Martello (9 Set 1991 – Nov 1992)' },
  SML_1991: { sovereign: 'SML', title: 'Repubblica del Somaliland — Bandiera Bianca con Shahada (18 Mag 1991 – 1996)' },
  RSK_1991: { sovereign: 'RSK', title: 'Repubblica Serba di Krajina (RSK) — Bandiera 1991 (19 Dic 1991)' },
  ICH_1991: { sovereign: 'ICH', title: "Repubblica Cecena d'Ichkeria — Bandiera Nazionale (Nov 1991)" },
  PMR_1991: { sovereign: 'PMR', title: 'Repubblica Moldava di Pridnestrovie (Transnistria) — Insegna RSSM 1952 (Dic 1991)' },
  COG_1991: { sovereign: 'COG', title: 'Repubblica del Congo (Brazzaville) — Ripristino Tricolore Diagonale (10 Giu 1991+)' },
  MNG_1992: { sovereign: 'MON', title: 'Mongolia — Bandiera con Soyombo Senza Stella Comunista (12 Feb 1992 – 2011)' },
  TKM_1992: { sovereign: 'TKM', title: "Turkmenistan — Bandiera 1992–1997 Senza Rami d'Ulivo (19 Feb 1992 – 1997)" },
  KGZ_1992: { sovereign: 'KGZ', title: 'Repubblica del Kirghizistan — Sole a 40 Raggi e Tunduk (3 Mar 1992 – 2023)' },
  ALB_1992: { sovereign: 'ALB', title: "Repubblica d'Albania — Aquila Bicipite Senza Stella Rossa (7 Apr 1992 – 2002)" },
  FRY_1992: { sovereign: 'FRY', title: 'Repubblica Federale di Jugoslavia (Serbia–Montenegro) — Tricolore 1:2 Senza Stella (27 Apr 1992+)' },
  BIH_1992: { sovereign: 'BIH', title: "Repubblica di Bosnia ed Erzegovina — Scudo dei 6 Gigli d'Oro (4 Mag 1992 – 1998)" },
  KAZ_1992: { sovereign: 'KAZ', title: 'Repubblica del Kazakistan — Bandiera Celeste con Aquila e Sole (4 Giu 1992+)' },
  MKD_1992: { sovereign: 'MKD', title: 'Repubblica di Macedonia — Sole di Verghina a 16 Raggi (11 Ago 1992 – 1995)' },
  CPV_1992: { sovereign: 'CPV', title: 'Repubblica di Capo Verde — Blu con Strisce e 10 Stelle (22 Set 1992+)' },
  TJK_1992: { sovereign: 'TJK', title: 'Repubblica del Tagikistan — Corona e 7 Stelle (24 Nov 1992+)' },
  AFG_1992: { sovereign: 'AFG', title: "Stato Islamico dell'Afghanistan — Verde-Bianco-Nero con Stemma d'Oro (2 Dic 1992 – 2001)" },
  COM_1992: { sovereign: 'COM', title: 'Comore — Mezzaluna e 4 Stelle Variante 1992–1996 (7 Giu 1992 – 1996)' },
  SRPSKA_1992: { sovereign: 'SRPSKA', title: 'Republika Srpska — Tricolore Serbo 1:2 (12 Mag 1992+)' },
  HERCEG_BOSNA_1992: { sovereign: 'HERCEG_BOSNA', title: 'Comunità Croata di Herceg-Bosna (HVO) — Šahovnica Modificata (1992)' },
  NKR_1992: { sovereign: 'NKR', title: 'Nagorno-Karabakh (Artsakh) — Tricolore con Scaglione Bianco (2 Giu 1992+)' },
  ABK_1992: { sovereign: 'ABK', title: 'Abcasia — 7 Strisce Verde-Bianco e Cantone Rosso (23 Lug 1992+)' },
  SOS_1992: { sovereign: 'SOS', title: 'Ossezia del Sud — Tricolore Bianco-Rosso-Giallo (1990/1992+)' },
  KAZ_SSR_1940: { sovereign: 'SOV', title: 'RSS Kazaka (URSS — 1940–1953)' },
  KAZ_SSR_1953: { sovereign: 'SOV', title: 'RSS Kazaka (URSS — 1953–1991)' },
  MDA_SSR_1941: { sovereign: 'SOV', title: 'RSS Moldava (URSS — 1941–1952)' },
  MDA_SSR_1952: { sovereign: 'SOV', title: 'RSS Moldava (URSS — 1952–1990)' },
  MDA_1990: { sovereign: 'SOV', title: 'RSS Moldava / Moldova (URSS — Tricolore Blu-Giallo-Rosso · 27 Apr / 3 Nov 1990+)' },
  EST_SSR_1940: { sovereign: 'SOV', title: 'RSS Estone (URSS — 1940–1953)' },
  EST_SSR_1953: { sovereign: 'SOV', title: 'RSS Estone (URSS — 1953–1990)' },
  EST_1990: { sovereign: 'SOV', title: 'Repubblica di Estonia (URSS — Tricolore Blu-Nero-Bianco · 8 Mag 1990+)' },
  LVA_SSR_1940: { sovereign: 'SOV', title: 'RSS Lettone (URSS — 1940–1953)' },
  LVA_SSR_1953: { sovereign: 'SOV', title: 'RSS Lettone (URSS — 1953–1990)' },
  LVA_1990: { sovereign: 'SOV', title: 'Repubblica di Lettonia (URSS — Rosso Carmesino-Bianco-Rosso · 27 Feb 1990+)' },
  LTU_SSR_1940: { sovereign: 'SOV', title: 'RSS Lituana (URSS — 1940–1953)' },
  LTU_SSR_1953: { sovereign: 'SOV', title: 'RSS Lituana (URSS — 1953–1988)' },
  UAR_1958: {
    sovereign: 'UAR',
    title: 'Repubblica Araba Unita — RAU (Unione Egitto-Siria, 22 Febbraio 1958)',
  },
  GUI_1958: {
    sovereign: 'GUI',
    title: 'Repubblica di Guinea (Indipendenza 2 Ottobre · Bandiera 10 Novembre 1958)',
  },
  WIF_1958: {
    sovereign: 'WIF',
    title: 'Federazione delle Indie Occidentali (West Indies Federation, 3 Gennaio 1958)',
  },
  MAD_1958: {
    sovereign: 'FRA',
    title: 'Repubblica Malgascia (Stato Autonomo della Comunità Francese, 14/21 Ottobre 1958)',
  },
  COG_1958: {
    sovereign: 'FRA',
    title: 'Repubblica del Congo (Stato Autonomo della Comunità Francese, 18 Agosto / 28 Novembre 1958)',
  },
  CAF_1958: {
    sovereign: 'FRA',
    title: 'Repubblica Centrafricana (Stato Autonomo della Comunità Francese, 1° Dicembre 1958)',
  },
  ALB_1934: {
    sovereign: 'ALB',
    title: "Regno d'Albania — Re Zog I (1934–1939)",
  },
  ALB_1939: {
    sovereign: 'ITA',
    title: "Regno d'Albania in Unione Personale con l'Italia — Bandiera di Stato con Fasci Littori (1939–1943)",
  },
  ALB_1939_CIVIL: {
    sovereign: 'ITA',
    title: "Regno d'Albania in Unione Personale con l'Italia — Bandiera Nazionale (1939–1943)",
  },
  ALB_1943: {
    sovereign: 'GER',
    title: "Regno d'Albania sotto Occupazione Tedesca & Reggenza (Set 1943–Nov 1944)",
  },
  CRO_BANOVINA_1939: {
    sovereign: 'YUG',
    title: 'Banovina di Croazia — Entità Autonoma nel Regno di Jugoslavia (1939–1941)',
  },
  CRO_STATE_2_3: {
    sovereign: 'CRO',
    title: 'Stato Indipendente di Croazia (NDH) — Državna zastava 2:3 (1941–1945)',
  },
  CRO_WAR_1941: {
    sovereign: 'CRO',
    title: 'Stato Indipendente di Croazia (NDH) — Bandiera di Guerra e Marina (1941–1945)',
  },
  CRO_CIVIL_1941: {
    sovereign: 'CRO',
    title: 'Stato Indipendente di Croazia (NDH) — Bandiera Civile / Mercantile (1941–1945)',
  },
  SER_1941: {
    sovereign: 'GER',
    title: 'Serbia — Governo di Salvezza Nazionale di Milan Nedić (Wehrmacht, 1941–1944)',
  },
  MNE_1941: {
    sovereign: 'ITA',
    title: 'Montenegro — Tricolore Ufficiale (Governatorato Italiano 1941–43 · Occupazione Tedesca 1943–44)',
  },
  SLO_LAIBACH_1943: {
    sovereign: 'OZAK',
    title: 'Provincia di Lubiana — OZAK Provinz Laibach / Domobranci (Set 1943–Mag 1945)',
  },
  FMS_1895: {
    sovereign: 'UK',
    title: 'Federated Malay States — Protettorato Britannico (1895–1946)',
  },
  JOH_1871: {
    sovereign: 'UK',
    title: 'Sultanato di Johor — Unfederated Malay States (Protettorato Britannico, 1871–1948)',
  },
  KED_1912: {
    sovereign: 'UK',
    title: 'Sultanato di Kedah — Unfederated Malay States (Protettorato Britannico, 1912–1948)',
  },
  KEL_1924: {
    sovereign: 'UK',
    title: 'Sultanato di Kelantan — Unfederated Malay States (Protettorato Britannico, 1924–1948)',
  },
  PER_1870: {
    sovereign: 'UK',
    title: 'Regno di Perlis — Unfederated Malay States (Protettorato Britannico, 1870–1948)',
  },
  TRG_1933: {
    sovereign: 'UK',
    title: 'Sultanato di Terengganu — Unfederated Malay States (1933–1947)',
  },
  BRU_1906: {
    sovereign: 'UK',
    title: 'Sultanato del Brunei — Protettorato Britannico (1906–1959)',
  },
  BRU_1959: {
    sovereign: 'UK',
    title: 'Sultanato del Brunei — Costituzione del 29 Settembre 1959 (Protettorato Britannico, 1959–1983)',
  },
  MAL_FED_1948: {
    sovereign: 'UK',
    title: 'Federazione della Malesia — Protettorato Britannico (1948–1950)',
  },
  MAL_FED_1950: {
    sovereign: 'UK',
    title: 'Federazione della Malesia — Protettorato Britannico (1950–1957)',
  },
  // ── RSS Sovietiche e Repubblica Transcaucasica (sovereign: SOV) ───────────────────
  TSFSR_1922: {
    sovereign: 'SOV',
    title: 'RSFS Transcaucasica — Repubblica Federativa Sovietica (1922–1936)',
  },
  TKM_SSR_1926: {
    sovereign: 'SOV',
    title: 'RSS Turkmena — Repubblica Socialista Sovietica (1926–1937)',
  },
  TKM_SSR_1937: {
    sovereign: 'SOV',
    title: 'RSS Turkmena — Repubblica Socialista Sovietica (1937–1940)',
  },
  TKM_SSR_1940: {
    sovereign: 'SOV',
    title: 'RSS Turkmena — Repubblica Socialista Sovietica (1940–1953)',
  },
  TKM_SSR_1953: {
    sovereign: 'SOV',
    title: 'RSS Turkmena — Repubblica Socialista Sovietica (1953–1974)',
  },
  TKM_SSR_1974: {
    sovereign: 'SOV',
    title: 'RSS Turkmena — Repubblica Socialista Sovietica (1974–1991)',
  },
  TJK_SSR_1935: {
    sovereign: 'SOV',
    title: 'RSS Tagika — Repubblica Socialista Sovietica (1935–1936)',
  },
  TJK_SSR_1938: {
    sovereign: 'SOV',
    title: 'RSS Tagika — Repubblica Socialista Sovietica (1938–1940)',
  },
  TJK_SSR_1940: {
    sovereign: 'SOV',
    title: 'RSS Tagika — Repubblica Socialista Sovietica (1940–1953)',
  },
  TJK_SSR_1953: {
    sovereign: 'SOV',
    title: 'RSS Tagika — Repubblica Socialista Sovietica (1953–1991)',
  },
  UZB_SSR_1935: {
    sovereign: 'SOV',
    title: 'RSS Uzbeka — Repubblica Socialista Sovietica (1935–1937)',
  },
  UZB_SSR_1937: {
    sovereign: 'SOV',
    title: 'RSS Uzbeka — Repubblica Socialista Sovietica (1937–1941)',
  },
  UZB_SSR_1941: {
    sovereign: 'SOV',
    title: 'RSS Uzbeka — Repubblica Socialista Sovietica (1941–1952)',
  },
  UZB_SSR_1952: {
    sovereign: 'SOV',
    title: 'RSS Uzbeka — Repubblica Socialista Sovietica (1952–1991)',
  },
  KGZ_SSR_1937: {
    sovereign: 'SOV',
    title: 'RSS Kirghisa — Repubblica Socialista Sovietica (1937–1940)',
  },
  KGZ_SSR_1940: {
    sovereign: 'SOV',
    title: 'RSS Kirghisa — Repubblica Socialista Sovietica (1940–1952)',
  },
  KGZ_SSR_1952: {
    sovereign: 'SOV',
    title: 'RSS Kirghisa — Repubblica Socialista Sovietica (1952–1991)',
  },
  KAZ_SSR_1937: {
    sovereign: 'SOV',
    title: 'RSS Kazaka — Repubblica Socialista Sovietica (1937–1940)',
  },
  ARM_SSR_1937: {
    sovereign: 'SOV',
    title: 'RSS Armena — Repubblica Socialista Sovietica (1937–1940)',
  },
  ARM_SSR_1940: {
    sovereign: 'SOV',
    title: 'RSS Armena — Repubblica Socialista Sovietica (1940–1952)',
  },
  ARM_SSR_1952: {
    sovereign: 'SOV',
    title: 'RSS Armena — Repubblica Socialista Sovietica (1952–1990)',
  },
  ARM_1990: {
    sovereign: 'SOV',
    title: 'Repubblica di Armenia (URSS — Tricolore Rosso-Blu-Arancione · 24 Ago 1990+)',
  },
  AZE_SSR_1937: {
    sovereign: 'SOV',
    title: 'RSS Azera — Repubblica Socialista Sovietica (1937–1940)',
  },
  AZE_SSR_1940: {
    sovereign: 'SOV',
    title: 'RSS Azera — Repubblica Socialista Sovietica (1940–1952)',
  },
  AZE_SSR_1952: {
    sovereign: 'SOV',
    title: 'RSS Azera — Repubblica Socialista Sovietica (1952–1991)',
  },
  // ── Regno Unito: Nazioni Costitutive, Dipendenze della Corona, Protettorati & Colonie ──
  UK_ENGLAND: {
    sovereign: 'UK',
    title: 'Inghilterra — Nazione Costitutiva del Regno Unito (Croce di San Giorgio)',
  },
  UK_SCOTLAND: {
    sovereign: 'UK',
    title: 'Scozia — Nazione Costitutiva del Regno Unito (Saltire di Sant’Andrea)',
  },
  UK_WALES_1807: {
    sovereign: 'UK',
    title: 'Galles — Nazione Costitutiva del Regno Unito (Drago Rosso, 1807–1953)',
  },
  UK_WALES_1953: {
    sovereign: 'UK',
    title: 'Galles — Nazione Costitutiva del Regno Unito (Stemma Reale Aumentato, 1953–1959)',
  },
  UK_WALES_1959: {
    sovereign: 'UK',
    title: 'Galles — Nazione Costitutiva del Regno Unito (Y Ddraig Goch, 1959+)',
  },
  UK_NI_1924: {
    sovereign: 'UK',
    title: 'Irlanda del Nord — Nazione Costitutiva del Regno Unito (Red Ensign, 1924–1953)',
  },
  UK_NI_1953: {
    sovereign: 'UK',
    title: 'Irlanda del Nord — Nazione Costitutiva del Regno Unito (Ulster Banner, 1953–1972)',
  },
  UK_GG_1936: {
    sovereign: 'UK',
    title: 'Baliato di Guernsey — Dipendenza della Corona Britannica (1936–1985)',
  },
  UK_GG_1985: {
    sovereign: 'UK',
    title: 'Baliato di Guernsey — Croce d’Oro Normanna (dal 15 Feb 1985)',
  },
  UK_JE_PRE81: {
    sovereign: 'UK',
    title: 'Baliato di Jersey — Dipendenza della Corona Britannica (fino al 1981)',
  },
  UK_JE_1981: {
    sovereign: 'UK',
    title: 'Baliato di Jersey — Dipendenza della Corona Britannica (dal 7 Apr 1981)',
  },
  UK_IOM: {
    sovereign: 'UK',
    title: 'Isola di Man — Dipendenza della Corona Britannica (Triskelion)',
  },
  UK_FK_1948: {
    sovereign: 'UK',
    title: 'Isole Falkland (Falkland Islands) — Territorio d’Oltremare del Regno Unito (Port Stanley)',
  },
  ADEN_1937: {
    sovereign: 'UK',
    title: 'Colonia di Aden — Dipendenza Britannica (1937–1963)',
  },
  ADEN_DHALA: {
    sovereign: 'UK',
    title: 'Emirato di Dhala — Protettorato di Aden (UK)',
  },
  ADEN_FADHLI: {
    sovereign: 'UK',
    title: 'Sultanato di Fadhli — Protettorato di Aden (UK)',
  },
  ADEN_LAHEJ: {
    sovereign: 'UK',
    title: 'Sultanato di Lahej (Abdali) — Protettorato di Aden (UK)',
  },
  ADEN_MAHRA: {
    sovereign: 'UK',
    title: 'Sultanato di Mahra (Qishn e Socotra) — Protettorato di Aden (UK)',
  },
  ADEN_QUAITI_1880: {
    sovereign: 'UK',
    title: 'Sultanato Qu’aiti di Shihr e Mukalla — Protettorato di Aden (1880–1939)',
  },
  ADEN_QUAITI_1939: {
    sovereign: 'UK',
    title: 'Sultanato Qu’aiti di Hadhramaut — Protettorato di Aden (1939–1967)',
  },
  ADEN_WAHIDI: {
    sovereign: 'UK',
    title: 'Sultanato Wahidi di Balhaf — Protettorato di Aden (UK)',
  },
  ATG_1967: {
    sovereign: 'UK',
    title: 'Antigua e Barbuda — Stato Associato del Regno Unito (1967–1981)',
  },
  GRD_1967: {
    sovereign: 'UK',
    title: 'Grenada — Stato Associato del Regno Unito (1967–1974)',
  },
  LCA_1967: {
    sovereign: 'UK',
    title: 'Saint Lucia — Stato Associato del Regno Unito (1967–1979)',
  },
  KUW_1921: {
    sovereign: 'UK',
    title: 'Sceiccato del Kuwait — Protettorato Britannico (1921–1940)',
  },
  KUW_1940: {
    sovereign: 'UK',
    title: 'Sceiccato del Kuwait — Protettorato Britannico (1940–1961)',
  },
  BHR_1932: {
    sovereign: 'UK',
    title: 'Sceiccato del Bahrein — Protettorato Britannico (1932–1971)',
  },
  QAT_1936: {
    sovereign: 'UK',
    title: 'Sceiccato del Qatar — Protettorato Britannico (1936–1949)',
  },
  QAT_1949: {
    sovereign: 'UK',
    title: 'Sceiccato del Qatar — Protettorato Britannico (1949–1971)',
  },
  TRUC_1820: {
    sovereign: 'UK',
    title: 'Stati della Tregua (Trucial States) — Protettorato Britannico (1820–1968)',
  },
  OMN_1856: {
    sovereign: 'UK',
    title: 'Sultanato di Mascate e Oman — Sfera di Protezione Britannica (1856–1970)',
  },
  OMN_1970: {
    sovereign: 'UK',
    title: "Sultanato dell'Oman — Riforma Qaboos (1970–1984)",
  },
  OMN_1985: {
    sovereign: 'OMN',
    title: "Sultanato dell'Oman — Bande Orizzontali Uguali 1:1:1 (1° Gennaio 1985+)",
  },
  PHL_1985: {
    sovereign: 'PHL',
    title: 'Repubblica delle Filippine — Bandiera EO 1010 Azzurro Chiaro (25 Feb 1985 – 1986)',
  },
  VCT_1985: {
    sovereign: 'VCT',
    title: 'Saint Vincent e Grenadine — Tre Diamanti Verdi "The Gems" (21 Ottobre 1985+)',
  },
  ABW_1986: {
    sovereign: 'HOL',
    title: 'Aruba — Paese Costitutivo Autonomo (Status Aparte · 1° Gennaio 1986+ · Regno dei Paesi Bassi)',
  },
  US_MNP_1986: {
    sovereign: 'USA',
    title: 'Commonwealth delle Isole Marianne Settentrionali (CNMI — Covenant USA 3–4 Novembre 1986+)',
  },
  PHL_1986: {
    sovereign: 'PHL',
    title: 'Repubblica delle Filippine — Ripristino Banda Blu Navy (Corazon Aquino · 16 Settembre 1986+)',
  },
  HAI_1986: {
    sovereign: 'HAI',
    title: 'Repubblica di Haiti — Bicolore Blu-Rosso Ripristinato post-Duvalier (25 Febbraio 1986+)',
  },
  LSO_1987: {
    sovereign: 'LSO',
    title: 'Regno del Lesotho — Fascia Diagonale Blu con Scudo Basotho (20 Gennaio 1987–2006)',
  },
  ETH_1987: {
    sovereign: 'ETH',
    title: "Repubblica Democratica Popolare d'Etiopia — Stemma PDRE (12 Settembre 1987–1991)",
  },
  AFG_1987: {
    sovereign: 'AFG',
    title: "Repubblica dell'Afghanistan — Costituzione Loya Jirga (30 Novembre 1987–1992)",
  },
  PSE_1988: {
    sovereign: 'ISR',
    title: 'Stato di Palestina — Dichiarazione di Indipendenza di Algeri (15 Novembre 1988+ · Controllo Militare Effettivo ISR)',
  },
  PSE: {
    sovereign: 'ISR',
    title: 'Stato di Palestina — Dichiarazione di Indipendenza di Algeri (15 Novembre 1988+ · Controllo Militare Effettivo ISR)',
  },
  LTU_SSR_1988: {
    sovereign: 'SOV',
    title: 'RSS Lituana (URSS) — Ripristino Ufficiale del Tricolore Nazionale (18 Novembre 1988+)',
  },
  DMA_1988: {
    sovereign: 'DMA',
    title: 'Commonwealth di Dominica — Aggiornamento Araldico 1988–1990 (3 Novembre 1988)',
  },
  CAM_1989: {
    sovereign: 'CAM',
    title: 'Stato di Cambogia — Bicolore Rosso-Blu con Angkor Wat a 5 Torri (30 Aprile 1989–1992)',
  },
  ROM_1989: {
    sovereign: 'ROM',
    title: 'Romania — Tricolore Nazionale privo dello Stemma Comunista (Decreto 27 Dicembre 1989+)',
  },
  POL_1989: {
    sovereign: 'POL',
    title: 'Repubblica di Polonia — Aquila Bianca Coronata Ripristinata (31 Dicembre 1989+)',
  },
  UN_1947: {
    sovereign: 'UN',
    title: 'Nazioni Unite (ONU) — Bandiera Ufficiale delle Missioni di Transizione (UNTAG Namibia 1989)',
  },
  NRHOD_1939: {
    sovereign: 'UK',
    title: 'Rhodesia Settentrionale — Protettorato Britannico (1939–1964)',
  },
  NYAS_1925: {
    sovereign: 'UK',
    title: 'Nyasaland — Protettorato Britannico (1925–1964)',
  },
  SRHOD_1963: {
    sovereign: 'UK',
    title: 'Rhodesia Meridionale — Colonia Autonoma Britannica (1963–1964)',
  },
  RHO_1964: {
    sovereign: 'UK',
    title: 'Rhodesia — Colonia Britannica (Blue Ensign chiara 1964–1968)',
  },
  SGP_1946: {
    sovereign: 'UK',
    title: 'Colonia della Corona di Singapore — Impero Britannico (1946–1959)',
  },
  SGP_1959: {
    sovereign: 'UK',
    title: 'Stato di Singapore — Autogoverno nel Commonwealth (1959–1963)',
  },
  ZAN_PROT: {
    sovereign: 'UK',
    title: 'Sultanato di Zanzibar — Protettorato Britannico (1890–1963)',
  },
  // ── Comunità Francese (1958–1960) & Indocina (1948–1949) ───────────────────────
  CAM_1948: {
    sovereign: 'FRA',
    title: 'Regno di Cambogia — Protettorato / Stato Associato (1948–1949)',
  },
  CIV_1959: {
    sovereign: 'FRA',
    title: 'Repubblica della Costa d’Avorio — Comunità Francese (1959–1960)',
  },
  GAB_1959: {
    sovereign: 'FRA',
    title: 'Repubblica Gabonese — Comunità Francese (1959–1960)',
  },
  MLI_FED_1959: {
    sovereign: 'FRA',
    title: 'Federazione del Mali (Senegal e Sudan) — Comunità Francese (1959–1960)',
  },
  MRT_1959: {
    sovereign: 'FRA',
    title: 'Repubblica Islamica di Mauritania — Comunità Francese (1959–1960)',
  },
  NER_1959: {
    sovereign: 'FRA',
    title: 'Repubblica del Niger — Comunità Francese (1959–1960)',
  },
  TCD_1959: {
    sovereign: 'FRA',
    title: 'Repubblica del Ciad — Comunità Francese (1959–1960)',
  },
  BEN_1959: {
    sovereign: 'FRA',
    title: 'Repubblica del Dahomey — Comunità Francese (1959–1960)',
  },
  HVO_1959: {
    sovereign: 'FRA',
    title: "Repubblica dell'Alto Volta — Comunità Francese (1959–1960)",
  },
  // ── Repubbliche Socialiste Costitutive della Jugoslavia (sovereign: DFJ) ────────
  YUG_BIH_1946: {
    sovereign: 'DFJ',
    title: 'RP / RS di Bosnia ed Erzegovina — Repubblica Costitutiva (Jugoslavia)',
  },
  YUG_CRO_1947: {
    sovereign: 'DFJ',
    title: 'RP / RS di Croazia — Repubblica Costitutiva (Jugoslavia)',
  },
  CRO_1990: {
    sovereign: 'DFJ',
    title: 'Repubblica di Croazia (RSFJ) — Tricolore con Stemma a Corona (21 Dic 1990+ · SAO Krajina)',
  },
  YUG_MKD_1946: {
    sovereign: 'DFJ',
    title: 'RP / RS di Macedonia — Repubblica Costitutiva (Jugoslavia)',
  },
  YUG_MNE_SRB_1947: {
    sovereign: 'DFJ',
    title: 'RP / RS di Serbia e Montenegro — Repubbliche Costitutive (Jugoslavia)',
  },
  YUG_SLO_1947: {
    sovereign: 'DFJ',
    title: 'RP / RS di Slovenia — Repubblica Costitutiva (Jugoslavia)',
  },
  // ── Territori degli Stati Uniti (sovereign: USA) ────────────────────────────────
  US_ALASKA_1927: {
    sovereign: 'USA',
    title: 'Territorio dell’Alaska — Stati Uniti d’America (1927–1959)',
  },
  US_HAWAII: {
    sovereign: 'USA',
    title: 'Territorio delle Hawaii — Stati Uniti d’America (1900–1959)',
  },
  US_PCZ_1915: {
    sovereign: 'USA',
    title: 'Zona del Canale di Panama — Territorio USA (1915–1979)',
  },
  US_GUAM_1948: {
    sovereign: 'USA',
    title: 'Territorio di Guam — Stati Uniti d’America (dal 1948)',
  },
  US_AS_1960: {
    sovereign: 'USA',
    title: 'Samoa Americane — Territorio Non Incorporato USA (dal 1960)',
  },
  US_VI_1921: {
    sovereign: 'USA',
    title: 'Isole Vergini Statunitensi — Territorio Non Incorporato USA (dal 1921)',
  },
  // ── Entità & Presenze Militari/Diplomatiche Secondarie ──────────────────────────
  VIE_1955: {
    sovereign: 'VIE',
    title: 'Repubblica Socialista del Vietnam — Amministrazione / Presenza Militare in Kampuchea',
  },
  UN: {
    sovereign: 'CYP',
    title: 'Forza di Pace delle Nazioni Unite a Cipro (UNFICYP — Linea Verde)',
  },
};

function resolveCityHistoricalTitle(city: HistoricalCity, step: number): string {
  if (!city.historicalNames) return city.name;
  for (let s = step; s >= 0; s--) {
    const key = `step${s}`;
    if (city.historicalNames[key]) return city.historicalNames[key];
  }
  return city.historicalNames.default || city.name;
}

function getFeatureApproxAreaKm2(f: any): number {
  if (typeof f?.__areaKm2 === 'number' && Number.isFinite(f.__areaKm2)) {
    return f.__areaKm2;
  }
  let area = 0;
  try {
    area = Math.round(d3.geoArea(f) * 6371 * 6371);
  } catch {
    area = 0;
  }
  if (f && typeof f === 'object') {
    f.__areaKm2 = area;
  }
  return area;
}

/**
 * Classifies historical form of state and government using canonical tier,
 * chronological official denomination, and leader metadata.
 */
export function deriveStateFormSummary(
  _ownerCode: string,
  _step: number,
  meta: OwnerConfig
): StateFormSummary {
  const tierLabel = getPoliticalTierLabel(meta.tier);
  const official = `${meta.l(_step)} ${meta.leader || ''}`.toLowerCase();

  let regimeType = tierLabel;
  if (meta.tier === 'colony') {
    regimeType = 'Colonia / Possedimento Oltremare';
  } else if (meta.tier === 'protectorate') {
    regimeType = 'Protettorato sotto Tutela';
  } else if (meta.tier === 'mandate') {
    regimeType = 'Mandato Internazionale';
  } else if (meta.tier === 'dominion') {
    regimeType = 'Dominion Parlamentare del Commonwealth';
  } else if (meta.tier === 'condominium') {
    regimeType = 'Condominio Congiunto';
  } else if (meta.tier === 'international') {
    regimeType = official.includes('militare') || official.includes('amg') || official.includes('vuja')
      ? 'Zona d’Amministrazione Militare / TLT'
      : 'Territorio a Statuto Internazionale';
  } else if (meta.tier === 'puppet') {
    regimeType = official.includes('repubblica sociale') || official.includes('repubblica')
      ? 'Repubblica Collaborazionista / Satellite'
      : official.includes('impero') || official.includes('regno') || official.includes('manciukuò')
      ? 'Monarchia Cliente / Regime Collaborazionista'
      : 'Governo Collaborazionista / Stato Cliente';
  } else if (meta.tier === 'satellite') {
    regimeType = 'Repubblica Popolare / Stato Satellite';
  } else if (
    official.includes('urss') ||
    official.includes('repubblica popolare') ||
    official.includes('repubblica democratica tedesca') ||
    official.includes('demokratska federativna') ||
    official.includes('repubblica federativa popolare') ||
    official.includes('repubblica democratica del vietnam')
  ) {
    regimeType = 'Repubblica Socialista / Popolare';
  } else if (official.includes('reich') && official.includes('hitler')) {
    regimeType = 'Dittatura Totalitaria / Terzo Reich';
  } else if (
    official.includes('repubblica federale') ||
    official.includes('stati uniti d') ||
    official.includes('estados unidos') ||
    official.includes('confederazione')
  ) {
    regimeType = 'Repubblica Federale';
  } else if (official.includes('federazione')) {
    regimeType = 'Federazione Statuale';
  } else if (official.includes('secessione') || official.includes('biafra')) {
    regimeType = 'Repubblica Secessionista / Regime di Guerra Civile';
  } else if (official.includes('repubblica')) {
    regimeType = official.includes('militare') || official.includes('colpo di stato') || official.includes('golpe')
      ? 'Repubblica sotto Regime Militare'
      : 'Repubblica Costituzionale / Parlamentare';
  } else if (official.includes('impero')) {
    regimeType = 'Impero / Monarchia Imperiale';
  } else if (official.includes('jamahiriya')) {
    regimeType = 'Jamahiriya Socialista (Democrazia Diretta dei Comitati)';
  } else if (official.includes('regno') || official.includes('granducato') || official.includes('principato') || official.includes('re ')) {
    regimeType = official.includes('zarato') || official.includes('scià') || official.includes('sultano')
      ? 'Monarchia / Corona Regnante'
      : 'Monarchia Costituzionale / Regno';
  } else if (official.includes('stato esp') || official.includes('estado novo') || official.includes('dittatura')) {
    regimeType = 'Stato Autoritario / Corporativo';
  } else if (official.includes('zona d') && official.includes('occupazione')) {
    regimeType = 'Amministrazione d’Occupazione Militare';
  }

  const sovereigntyStatus = meta.isSubject ? 'Entità Subordinata / Dipendente' : 'Sovranità Diretta';
  return {
    regimeType,
    tierLabel,
    sovereigntyStatus,
  };
}

function sumRecord(rec?: Record<string, number>): number {
  if (!rec) return 0;
  let total = 0;
  for (const v of Object.values(rec)) {
    total += Number(v) || 0;
  }
  return total;
}

function computeRank(rec: Record<string, number> | undefined, targetCode: string): number | null {
  if (!rec || (Number(rec[targetCode]) || 0) <= 0) return null;
  const targetVal = Number(rec[targetCode]) || 0;
  let rank = 1;
  for (const [k, v] of Object.entries(rec)) {
    if (k === 'NEU' || k === targetCode) continue;
    if ((Number(v) || 0) > targetVal) rank++;
  }
  return rank;
}

/**
 * Normalizes UI clicks (including autonomous ensign codes) into a canonical owner code
 * while keeping optional autonomous display flag info when applicable.
 */
export function resolveCanonicalCountryInput(rawCode: string, step: number): {
  code: string;
  displayFlagCode: string;
  autonomousFlagTitle: string | null;
} {
  const upper = (rawCode || 'NEU').trim().toUpperCase();
  const alias = AUTONOMOUS_DISPLAY_ALIASES[upper];
  if (alias) {
    const evalStep =
      step === 122 || step === 121 || step === 120 || step === 119 || step === 118 || step === 117 || step === 116 || step === 115 || step === 114 || step === 113 || step === 112 || step === 111 || step === 110 || step === 109 || step === 108 || step === 107 || step === 106 || step === 105 || step === 104 || step === 103 || step === 102 || step === 101 || step === 100 || step === 99 || step === 98 || step === 97 || step === 96 || step === 95 || step === 94 || step === 93 || step === 92 || step === 91 || step === 90 || step === 89 || step === 88 || step === 87 || step === 86 || step === 77 || step === 78
        ? 0
        : step === 79
          ? 2
          : step === 80
            ? 5
            : step === 81
              ? 7
              : step === 82
                ? 11
                : step === 83
                  ? 13
                  : step === 84 || step === 85
                    ? 18
                    : step;
    let effSov = alias.sovereign;
    if (effSov === 'F_IND') {
      effSov = evalStep >= 7 && evalStep < 19 ? 'VIC_IND' : evalStep >= 19 ? 'FRA' : 'F_IND';
    } else if (effSov === 'F_NAF') {
      effSov = evalStep >= 6 && evalStep < 12 ? 'VIC_NAF' : evalStep >= 12 ? 'FRA' : 'F_NAF';
    } else if (effSov === 'F_SYR') {
      effSov = evalStep >= 6 && evalStep < 9 ? 'VIC_SYR' : 'F_SYR';
    }
    return {
      code: canonicalizeOwnerCode(effSov, step),
      displayFlagCode: upper,
      autonomousFlagTitle: alias.title,
    };
  }
  const canon = canonicalizeOwnerCode(upper, step);
  return {
    code: canon,
    displayFlagCode: canon,
    autonomousFlagTitle: null,
  };
}

/**
 * Builds the complete Country Visualization dataset for a given entity at `step`.
 */
export function buildCountryProfile(
  rawCode: string,
  step: number,
  stats: StatsStep[],
  allFeatures: any[]
): CountryProfileData {
  const safeStep = Math.max(0, Math.min(STEPS.length - 1, step));
  const { code, displayFlagCode, autonomousFlagTitle } = resolveCanonicalCountryInput(rawCode, safeStep);
  const meta = getOwnerMeta(code, safeStep);
  const officialName = meta.l(safeStep);
  const faction = meta.f;
  const factionChronoLabel = getChronologicalFactionLabel(faction, safeStep);
  const stateForm = deriveStateFormSummary(code, safeStep, meta);
  const hierarchyBadge = formatHierarchyBadge(code, safeStep);
  const overlord = getOverlord(code, safeStep);
  const rootSovereign = getRootSovereign(code, safeStep);
  const flagMeta = resolveHistoricalFlag(displayFlagCode, safeStep) || resolveHistoricalFlag(code, safeStep);

  const curStats = stats[safeStep];
  const prevChronoStep = safeStep === 0 ? undefined : getPrevChronologicalStep(safeStep);
  const prevStats = prevChronoStep !== undefined ? stats[prevChronoStep] : undefined;

  const totalArea = curStats ? sumRecord(curStats.ownArea) : 148_940_000;
  const totalPop = curStats ? sumRecord(curStats.ownPop) : 2_000;

  const areaKm2 = curStats ? Number(curStats.ownArea?.[code]) || 0 : 0;
  const popMillions = curStats ? Number(curStats.ownPop?.[code]) || 0 : 0;
  const provincesCount = curStats ? Number(curStats.own?.[code]) || 0 : 0;
  const citiesCount = curStats ? Number(curStats.ownCities?.[code]) || 0 : 0;

  const prevArea = prevStats ? Number(prevStats.ownArea?.[code]) || 0 : 0;
  const prevPop = prevStats ? Number(prevStats.ownPop?.[code]) || 0 : 0;

  const deltaAreaPct =
    prevStats && prevArea > 0 ? ((areaKm2 - prevArea) / prevArea) * 100 : null;
  const deltaPopPct =
    prevStats && prevPop > 0 ? ((popMillions - prevPop) / prevPop) * 100 : null;

  const kpis: CountryKpiBlock = {
    areaKm2,
    areaGlobalPct: totalArea > 0 ? (areaKm2 / totalArea) * 100 : 0,
    popMillions,
    popGlobalPct: totalPop > 0 ? (popMillions / totalPop) * 100 : 0,
    densityPerKm2: areaKm2 > 0 ? (popMillions * 1_000_000) / areaKm2 : 0,
    provincesCount,
    citiesCount,
    deltaAreaPct,
    deltaPopPct,
    globalAreaRank: computeRank(curStats?.ownArea, code),
    globalPopRank: computeRank(curStats?.ownPop, code),
  };

  // Subordinate territories & combined imperial sphere
  const rawSubjects = getSubjects(code, safeStep);
  const subjects: CountrySubjectSummary[] = [];
  for (const subj of rawSubjects) {
    const sCode = subj.id || '';
    if (!sCode) continue;
    const sMeta = getOwnerMeta(sCode, safeStep);
    const sArea = curStats ? Number(curStats.ownArea?.[sCode]) || 0 : 0;
    const sPop = curStats ? Number(curStats.ownPop?.[sCode]) || 0 : 0;
    const sCities = curStats ? Number(curStats.ownCities?.[sCode]) || 0 : 0;
    const sProvs = curStats ? Number(curStats.own?.[sCode]) || 0 : 0;
    if (sArea <= 0 && sPop <= 0 && sProvs <= 0) continue;
    subjects.push({
      code: sCode,
      name: sMeta.l(safeStep),
      tierLabel: getPoliticalTierLabel(sMeta.tier),
      areaKm2: sArea,
      popMillions: sPop,
      citiesCount: sCities,
    });
  }
  subjects.sort((a, b) => b.areaKm2 - a.areaKm2);

  let empireKpis: CountryEmpireKpis | null = null;
  if (subjects.length > 0 && curStats) {
    const members = getEmpireMembers(code, safeStep);
    let impArea = 0;
    let impPop = 0;
    let impProvs = 0;
    let impCities = 0;
    for (const mCode of members) {
      impArea += Number(curStats.ownArea?.[mCode]) || 0;
      impPop += Number(curStats.ownPop?.[mCode]) || 0;
      impProvs += Number(curStats.own?.[mCode]) || 0;
      impCities += Number(curStats.ownCities?.[mCode]) || 0;
    }
    empireKpis = {
      areaKm2: impArea,
      areaGlobalPct: totalArea > 0 ? (impArea / totalArea) * 100 : 0,
      popMillions: impPop,
      popGlobalPct: totalPop > 0 ? (impPop / totalPop) * 100 : 0,
      provincesCount: impProvs,
      citiesCount: impCities,
      subjectsCount: subjects.length,
    };
  }

  // Provinces / territories owned at `safeStep`
  const matchedTerritories: CountryTerritoryItem[] = [];
  for (const f of allFeatures || []) {
    const res = f?.__res?.[safeStep];
    if (!res) continue;
    const rCode = canonicalizeOwnerCode(res.o, safeStep);
    if (rCode !== code) continue;
    const p = f.properties || {};
    const areaF = getFeatureApproxAreaKm2(f);
    matchedTerritories.push({
      id: String(f.id || p.id || p.NUTS_ID || p.CNTR_ID || ''),
      name: res.name || p.HISTORICAL_NAME || f.__itname || p.NAME || code,
      modernName: p.MODERN_NAME || p.NUTS_NAME || p.NAME_ENGL || p.CNTR_NAME || '',
      adminEntity: res.adminEntity,
      areaKm2: areaF,
      centroid: Array.isArray(f.__cent) ? f.__cent : undefined,
      featureRef: f,
    });
  }
  matchedTerritories.sort((a, b) => b.areaKm2 - a.areaKm2);
  const topTerritories = matchedTerritories.slice(0, 14);

  // Cities & capitals controlled at `safeStep`
  const cities: CountryCityItem[] = HISTORICAL_CITIES
    .filter((c) => canonicalizeOwnerCode(getCityOwner(c, safeStep), safeStep) === code)
    .map((c) => ({
      id: c.id,
      name: c.name,
      historicalName: resolveCityHistoricalTitle(c, safeStep),
      coords: c.coords,
      isCapital: getCityIsCapital(c, safeStep),
    }))
    .sort((a, b) => Number(b.isCapital) - Number(a.isCapital));

  const primaryFocusCoords: [number, number] | null =
    cities.find((c) => c.isCapital)?.coords ||
    cities[0]?.coords ||
    topTerritories[0]?.centroid ||
    null;

  // International organizations
  const orgs = getOwnerMembershipsAtStep(code, safeStep);

  // Related battles in current step (proximity to top territories/cities or explicit mention)
  const anchorPoints: [number, number][] = [
    ...cities.map((c) => c.coords),
    ...topTerritories.slice(0, 8).map((t) => t.centroid).filter((x): x is [number, number] => !!x),
  ];
  const shortLower = (meta.shortName || '').toLowerCase();
  const battles = HISTORICAL_BATTLES.filter((b) => {
    if (b.step !== safeStep) return false;
    const bText = `${b.name} ${b.belligerents} ${b.result}`.toLowerCase();
    if (shortLower && shortLower.length >= 4 && bText.includes(shortLower)) return true;
    return anchorPoints.some(
      (pt) => Math.abs(b.coords[0] - pt[0]) < 4.5 && Math.abs(b.coords[1] - pt[1]) < 4.0
    );
  }).slice(0, 6);

  // Chronological evolution series & key state/flag transitions across all steps
  const timelineSeries: CountryTimelinePoint[] = [];
  const transitions: CountryTransitionItem[] = [];
  let prevSig = '';

  for (let idx = 0; idx < TIMELINE_ORDER.length; idx++) {
    const i = TIMELINE_ORDER[idx];
    const sMeta = getOwnerMeta(code, i);
    const sFlag = resolveHistoricalFlag(code, i);
    const st = stats[i];
    const sArea = st ? Number(st.ownArea?.[code]) || 0 : 0;
    const sPop = st ? Number(st.ownPop?.[code]) || 0 : 0;
    const sCities = st ? Number(st.ownCities?.[code]) || 0 : 0;
    const sLabel = sMeta.l(i);
    const sTierLabel = getPoliticalTierLabel(sMeta.tier);
    const fId = sFlag?.entity_id || null;

    timelineSeries.push({
      step: i,
      dateLabel: STEPS[i].d,
      areaKm2: sArea,
      popMillions: sPop,
      citiesCount: sCities,
      label: sLabel,
      faction: sMeta.f,
      flagEntityId: fId,
    });

    const sig = `${sLabel}|${sMeta.f}|${sMeta.tier || ''}|${fId || ''}`;
    if (idx === 0 || sig !== prevSig) {
      let reason = idx === 0 ? 'Assetto Iniziale (Gen 1936)' : 'Evoluzione Storica';
      if (idx > 0) {
        const prevStepId = TIMELINE_ORDER[idx - 1];
        const prevMeta = getOwnerMeta(code, prevStepId);
        const prevFlag = resolveHistoricalFlag(code, prevStepId);
        const reasons: string[] = [];
        if ((prevFlag?.entity_id || null) !== fId) reasons.push('Cambio Bandiera');
        if (prevMeta.l(prevStepId) !== sLabel || prevMeta.tier !== sMeta.tier) reasons.push('Assetto Statuale');
        if (prevMeta.f !== sMeta.f) reasons.push('Cambio Fazione');
        if (reasons.length > 0) reason = reasons.join(' · ');
      }
      transitions.push({
        step: i,
        dateLabel: STEPS[i].d,
        label: sLabel,
        faction: sMeta.f,
        tierLabel: sTierLabel,
        flagEntityId: fId,
        reason,
      });
    }
    prevSig = sig;
  }

  return {
    code,
    displayFlagCode,
    autonomousFlagTitle,
    meta,
    officialName,
    faction,
    factionChronoLabel,
    stateForm,
    hierarchyBadge,
    overlord,
    rootSovereign,
    flagMeta,
    kpis,
    empireKpis,
    subjects,
    topTerritories,
    cities,
    primaryFocusCoords,
    orgs,
    battles,
    timelineSeries,
    transitions,
  };
}
