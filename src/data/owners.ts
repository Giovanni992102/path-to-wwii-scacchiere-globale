import { OwnerConfig, FactionType, PoliticalTier } from '../types';
import { applyChronologicalStateOverrides } from './stateEvolution';

/**
 * ARCHITETTURA DATI DEI POSSESSORI CARTOGRAFICI E GERARCHIA POLITICA (1936-1940)
 *
 * Modellazione dati relazionale e gerarchica di primo livello:
 * 1. Codici univoci primari (ISO alpha-3 o codici geopolitici standard).
 * 2. Sistema gerarchico esplicito di sovranità:
 *    - Sovrani metropolitani (overlord: null)
 *    - Dominions (Commonwealth Britannico)
 *    - Colonie della Corona e Possedimenti d'Oltremare
 *    - Stati fantoccio / collaborazionisti / clienti
 *    - Protettorati e Mandati della Società delle Nazioni
 *    - Stati satelliti ideologici
 * 3. Dinamica temporale del legame di sovranità (es. Albania 1939, Etiopia 1936, Slovacchia 1939).
 * 4. Normalizzazione rigorosa degli alias (ISO-2, ISO-3, toponimi storici in IT/EN).
 * 5. Garanzia al 100% di zero regressioni retrocompatibili sulle proprietà grafiche ed etichette.
 */

export const CANONICAL_OWNERS: Record<string, OwnerConfig> = {
  // ==========================================
  // GRANDI POTENZE SOVRANE DELL'ASSE
  // ==========================================
  GER: {
    id: 'GER',
    c: '#4a545c',
    f: 'Asse',
    l: (s) => (s >= 6 ? 'Großdeutsches Reich' : 'Reich Tedesco'),
    shortName: 'Germania',
    leader: 'Adolf Hitler',
    capital: 'Berlin',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DE', 'DEU', 'GERMANIA', 'GERMANY', 'REICH', 'DEUTSCHLAND', 'TERZO REICH'],
    isSubject: false,
  },
  ITA: {
    id: 'ITA',
    c: '#6f7a3f',
    f: 'Asse',
    l: (s) => (s >= 19 ? 'Repubblica Italiana (Governo De Gasperi — Assemblea Costituente)' : s >= 18 ? 'Regno d\'Italia (Governo Parri — Luogotenenza di Umberto II)' : s >= 14 ? 'Regno d\'Italia (Governo Bonomi — Roma Capitale Liberata & Cobelligeranza)' : s >= 13 ? 'Regno d\'Italia (Regno del Sud — Cobelligerante con gli Alleati)' : s >= 1 ? 'Regno d\'Italia (Impero AOI)' : 'Regno d\'Italia'),
    shortName: 'Italia',
    leader: 'Benito Mussolini (1936-43) / Re Vittorio Emanuele III & Pietro Badoglio (1943-44) — Ivanoe Bonomi (1944) — Ferruccio Parri (1945) — Alcide De Gasperi (1945-47)',
    capital: 'Roma / Brindisi',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['IT', 'ITA', 'ITALIA', 'ITALY', 'REGNO D\'ITALIA', 'REGNO DEL SUD', 'REGNO_DEL_SUD', 'REPUBBLICA ITALIANA', 'REPUBBLICA_ITALIANA', 'REPUBBLICA_IT'],
    isSubject: false,
  },
  JAP: {
    id: 'JAP',
    c: '#b33d4a',
    f: 'Asse',
    l: (s) => (s && s >= 10 ? 'Impero Giapponese (Dai Nippon Teikoku — Massima Espansione della Sfera di Co-Prosperità)' : 'Impero Giapponese (Dai Nippon Teikoku)'),
    shortName: 'Giappone',
    leader: 'Imperatore Hirohito / Fumimaro Konoe / Hideki Tōjō',
    capital: 'Tokyo',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['JP', 'JPN', 'GIAPPONE', 'JAPAN', 'DAI NIPPON'],
    isSubject: false,
  },

  // ==========================================
  // GRANDI POTENZE SOVRANE DEGLI ALLEATI
  // ==========================================
  UK: {
    id: 'UK',
    c: '#c46e66',
    f: 'Alleati',
    l: (s) =>
      s >= 18
        ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Laburista Attlee)'
        : s >= 6
        ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Churchill)'
        : s >= 1
        ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Chamberlain)'
        : 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Baldwin)',
    shortName: 'Gran Bretagna',
    leader: 'S. Baldwin (1936) / N. Chamberlain (1937-40) / W. Churchill (1940-45) / C. Attlee (1945-47)',
    capital: 'Londra',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GB', 'GBR', 'UNITED_KINGDOM', 'UNITED KINGDOM', 'GRAN BRETAGNA', 'BRITAIN', 'INGHILTERRA'],
    isSubject: false,
  },
  FRA: {
    id: 'FRA',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) =>
      s >= 46
        ? 'Cinquième République Française (Pres. Georges Pompidou dal 15 Giu 1969)'
        : s >= 19
        ? 'Quatrième République Française (Vincent Auriol / Paul Ramadier)'
        : s >= 14
        ? 'Governo Provvisorio della Repubblica Francese (GPRF — De Gaulle)'
        : s >= 12
        ? 'Comitato Francese di Liberazione Nazionale (CFLN)'
        : s >= 6
        ? 'Francia Libera (France Libre — De Gaulle)'
        : 'Repubblica Francese (Terza Repubblica)',
    shortName: 'Francia',
    leader: 'Albert Lebrun / Paul Reynaud / Charles de Gaulle (GPRF) / Vincent Auriol & Paul Ramadier (IV Rep.)',
    capital: 'Parigi (in esilio: Algeri)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FR', 'FRA', 'FRANCE', 'FRANCIA', 'REPUBBLICA FRANCESE', 'GPRF', 'CFLN'],
    isSubject: false,
  },
  USA: {
    id: 'USA',
    c: '#233f69',
    f: 'Alleati',
    l: (s) =>
      s >= 53
        ? "Stati Uniti d'America (Presidenza Gerald Ford in carica · Jimmy Carter eletto 2 Nov 1976, insediamento 20 Gen 1977)"
        : s >= 51
        ? "Stati Uniti d'America (Presidenza Gerald R. Ford dal 9 Ago 1974 · Accordo di Helsinki)"
        : s >= 46
        ? "Stati Uniti d'America (Presidenza Richard M. Nixon dal 20 Gen 1969 · Apollo 11 & Vietnamizzazione)"
        : s >= 40
        ? "Stati Uniti d'America (Presidenza Johnson dal 22 Nov 1963 · Assassinio JFK)"
        : s >= 38
        ? "Stati Uniti d'America (Presidenza John F. Kennedy · Crisi di Cuba & Spazio)"
        : s >= 36
        ? "Stati Uniti d'America (50 Stati dal 1959 · Amm. Eisenhower)"
        : s >= 30
        ? "Stati Uniti d'America (Presidenza Dwight D. Eisenhower · Guerra Fredda)"
        : s >= 18
        ? "Stati Uniti d'America (Presidenza Harry S. Truman · NATO & Corea)"
        : s >= 9
        ? "Stati Uniti d'America (In Guerra — Post-Pearl Harbor & Arsenale delle Democrazie)"
        : s >= 5
        ? "Stati Uniti d'America (Two-Ocean Navy & Riarmamento)"
        : "Stati Uniti d'America (Presidenza Roosevelt — New Deal)",
    shortName: 'Stati Uniti',
    leader: 'Franklin Delano Roosevelt (32° Presidente — New Deal / Terzo Mandato nel 1940)',
    capital: 'Washington, D.C.',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['US', 'USA', 'STATI UNITI', 'UNITED STATES', 'AMERICA', 'STATI UNITI D\'AMERICA', 'ESTADOS UNIDOS', 'U.S.A.', 'U.S.'],
    isSubject: false,
  },
  CHI: {
    id: 'CHI',
    c: '#3d6c96',
    f: 'Alleati',
    l: (s) =>
      s >= 2
        ? 'Repubblica di Cina (Capitale di Guerra a Chongqing)'
        : 'Repubblica di Cina (Governo Nazionalista del Kuomintang)',
    shortName: 'Cina Nazionalista',
    leader: 'Generalissimo Chiang Kai-shek',
    capital: 'Nanchino (1936-37) / Chongqing (1938-1940)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CN', 'CHN', 'CHINA', 'CINA', 'REPUBBLICA DI CINA', 'ROC'],
    isSubject: false,
  },

  // ==========================================
  // BLOCCO COMINTERN (URSS E SATELLITI)
  // ==========================================
  SOV: {
    id: 'SOV',
    c: '#a33230',
    f: 'Comintern',
    l: (s) =>
      s >= 6
        ? 'Unione delle Repubbliche Socialiste Sovietiche (16 Repubbliche dell\'Unione)'
        : s >= 5
        ? 'Unione Sovietica (Patto Molotov-Ribbentrop & Espansione a Ovest)'
        : 'Unione delle Repubbliche Socialiste Sovietiche (URSS / SSSR)',
    shortName: 'URSS',
    leader: 'I.V. Stalin (Segr. Gen.) / V. Molotov (Sovnarkom) / M. Kalinin (Presidium)',
    capital: 'Mosca',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SU', 'RU', 'RUS', 'URSS', 'SSSR', 'SOVIET_UNION', 'SOVIET UNION', 'RUSSIA', 'UNIONE SOVIETICA'],
    isSubject: false,
  },
  MON: {
    id: 'MON',
    c: '#742637',
    f: 'Comintern',
    l: () => 'Repubblica Popolare Mongola (Stato satellite dell\'URSS)',
    shortName: 'Mongolia',
    leader: 'Horloogijn Čojbalsan',
    capital: 'Ulaanbaatar',
    tier: 'satellite',
    overlordCode: 'SOV',
    aliases: ['MN', 'MNG', 'MONGOLIA', 'REPUBBLICA POPOLARE MONGOLA', 'MONGOLIAN PEOPLE\'S REPUBLIC'],
    isSubject: true,
  },
  TUV: {
    id: 'TUV',
    c: '#ba4e32',
    f: 'Comintern',
    l: () => 'Repubblica Popolare di Tannu Tuva (Stato indipendente fino al 1944)',
    shortName: 'Tannu Tuva',
    leader: 'Salchak Toka (Segretario Generale TPPR)',
    capital: 'Kyzyl (Khem-Beldir)',
    tier: 'satellite',
    overlordCode: 'SOV',
    aliases: ['TUVA', 'TYVA', 'TANNU_TUVA', 'TANNU TUVA'],
    isSubject: true,
  },
  CCP_CHI: {
    id: 'CCP_CHI',
    c: '#9e2d2b',
    f: 'Comintern',
    l: (s) =>
      s !== undefined && s >= 53
        ? "Repubblica Popolare Cinese (Hua Guofeng · Post-Mao & Fine Rivoluzione Culturale, 6 Ott 1976)"
        : "Partito Comunista Cinese (Regione di Frontiera Shaan-Gan-Ning / Yan'an)",
    shortName: 'Base Rossa (PCC)',
    leader: 'Mao Zedong / Zhu De (8ª Armata di Strada)',
    capital: 'Yan\'an',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['CCP', 'PCC', 'PRC', 'RPC', 'YANAN', 'SHAAN-GAN-NING', 'PEOPLES_REPUBLIC_OF_CHINA'],
    isSubject: false,
  },
  XIN: {
    id: 'XIN',
    c: '#657e55',
    f: 'Comintern',
    l: () => 'Governo Provinciale dello Xinjiang (Regime di Sheng Shicai filo-sovietico)',
    shortName: 'Xinjiang',
    leader: 'Generale Sheng Shicai (Duban)',
    capital: 'Dihua (Ürümqi)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['SINKIANG', 'XINJIANG'],
    isSubject: false,
  },
  ETR: {
    id: 'ETR',
    c: '#267847',
    f: 'Comintern',
    l: (s) =>
      s >= 19
        ? 'Seconda Repubblica del Turkestan Orientale (Tre Distretti: Ili, Tarbagatay & Altay — Ehmetjan Qasimi)'
        : 'Seconda Repubblica del Turkestan Orientale (Shärqiy Türkistan Jumhuriyiti — Ghulja)',
    shortName: 'Turkestan Orientale (2ª ETR)',
    leader: 'Alikhan Töre (1944–1946) · Ehmetjan Qasimi (1946–1949)',
    capital: 'Ghulja (Yining)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['ETR', 'EAST_TURKESTAN', 'SECOND_ETR', 'TURKESTAN_ORIENTALE', 'THREE_DISTRICTS', 'ILI_REPUBLIC'],
    isSubject: false,
  },
  ETR_1933: {
    id: 'ETR_1933',
    c: '#3f8fc4',
    f: 'Neutrale',
    l: () => 'Prima Repubblica del Turkestan Orientale (Kashgar · 12 Nov 1933 – Feb 1934)',
    shortName: 'Turkestan Or. (1ª ETR)',
    leader: 'Khoja Niyaz (Presidente) · Sabit Damulla (Primo Ministro)',
    capital: 'Kashgar',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['ETR_1933', 'FIRST_ETR', 'KASHGAR_REPUBLIC', 'ISLAMIC_REPUBLIC_EAST_TURKESTAN'],
    isSubject: false,
  },
  FPG: {
    id: 'FPG',
    c: '#b85c38',
    f: 'Neutrale',
    l: () => 'Repubblica Popolare del Fujian (Governo Rivoluzionario Popolare · 20 Nov 1933 – Gen 1934)',
    shortName: 'Fujian (FPG)',
    leader: 'Li Jishen (Presidente) · Chen Mingshu / 19ª Armata della Strada',
    capital: 'Fuzhou',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['FPG', 'FPG_1933', 'FUJIAN_PEOPLES_GOVERNMENT', 'FUJIAN_REPUBLIC'],
    isSubject: false,
  },
  NFLD: {
    id: 'NFLD',
    c: '#9d4d5a',
    f: 'Alleati',
    l: () => 'Dominion di Terranova (Pre-Commission of Government 16 Feb 1934)',
    shortName: 'Terranova (Dominion)',
    leader: 'Frederick C. Alderdice (Primo Ministro · Re Giorgio V)',
    capital: "St. John's",
    tier: 'dominion',
    overlordCode: 'UK',
    aliases: ['NFLD', 'NEWFOUNDLAND', 'DOMINION_OF_NEWFOUNDLAND', 'TERRANOVA'],
    isSubject: true,
  },
  SDN_LETICIA: {
    id: 'SDN_LETICIA',
    c: '#5aa0c2',
    f: 'Neutrale',
    l: () => 'Trapezio di Leticia — Commissione Amministrativa della Società delle Nazioni (23 Giu 1933 – 19 Giu 1934)',
    shortName: 'Leticia (SdN)',
    leader: 'Commissione Amministrativa SdN (Ginevra · Colombia / Perù)',
    capital: 'Leticia',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['SDN_LETICIA', 'LETICIA_LON', 'LETICIA'],
    isSubject: false,
  },

  // ==========================================
  // COMMONWEALTH BRITANNICO & POSSEDIMENTI (UK)
  // ==========================================
  CAN: {
    id: 'CAN',
    c: '#c46e66',
    f: 'Alleati',
    l: () => 'Dominion del Canada',
    shortName: 'Canada',
    leader: 'Mackenzie King',
    capital: 'Ottawa',
    tier: 'dominion',
    overlordCode: 'UK',
    aliases: ['CA', 'CANADA', 'DOMINION DEL CANADA'],
    isSubject: true,
  },
  AST: {
    id: 'AST',
    c: '#c46e66',
    f: 'Alleati',
    l: () => 'Commonwealth d\'Australia',
    shortName: 'Australia',
    leader: 'Robert Menzies',
    capital: 'Canberra',
    tier: 'dominion',
    overlordCode: 'UK',
    aliases: ['AU', 'AUS_COMMONWEALTH', 'AUSTRALIA', 'COMMONWEALTH D\'AUSTRALIA'],
    isSubject: true,
  },
  NZL: {
    id: 'NZL',
    c: '#c46e66',
    f: 'Alleati',
    l: () => 'Dominion della Nuova Zelanda',
    shortName: 'Nuova Zelanda',
    leader: 'Michael Joseph Savage / Peter Fraser',
    capital: 'Wellington',
    tier: 'dominion',
    overlordCode: 'UK',
    aliases: ['NZ', 'NUOVA ZELANDA', 'NEW ZEALAND', 'DOMINION DELLA NUOVA ZELANDA'],
    isSubject: true,
  },
  SAF: {
    id: 'SAF',
    c: '#c46e66',
    f: 'Alleati',
    l: () => 'Unione Sudafricana (e Mandato SWA)',
    shortName: 'Sudafrica',
    leader: 'J.B.M. Hertzog / Jan Smuts',
    capital: 'Pretoria',
    tier: 'dominion',
    overlordCode: 'UK',
    aliases: ['ZA', 'ZAF', 'SUDAFRICA', 'SOUTH AFRICA', 'UNIONE SUDAFRICANA'],
    isSubject: true,
  },
  CAPE_COL: {
    id: 'CAPE_COL',
    c: '#c46e66',
    f: 'Alleati',
    l: (s) =>
      s === 122
        ? 'Colonia del Capo (Gov. W. Hely-Hutchinson · PM L. S. Jameson)'
        : s === 121
        ? 'Colonia del Capo (Gov. W. Hely-Hutchinson · PM L. S. Jameson)'
        : s === 120
        ? 'Colonia del Capo (Gov. W. Hely-Hutchinson · PM J. X. Merriman)'
        : 'Colonia del Capo (Pre-Unione 31 Mag 1910 · PM J. X. Merriman)',
    shortName: 'Colonia del Capo',
    leader: 'Sir Walter Hely-Hutchinson / John X. Merriman',
    capital: 'Città del Capo',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['CAPE_COL', 'CAPE_COLONY', 'CAPE_COL_1876', 'COLONIA DEL CAPO'],
    isSubject: true,
  },
  NATAL_COL: {
    id: 'NATAL_COL',
    c: '#a85c6c',
    f: 'Alleati',
    l: (s) =>
      s === 122
        ? 'Colonia di Natal (Gov. H. E. McCallum · PM F. R. Moor)'
        : s === 121
        ? 'Colonia di Natal (Gov. Sir Matthew Nathan · PM F. R. Moor)'
        : s === 120
        ? 'Colonia di Natal (Gov. Sir Matthew Nathan · PM F. R. Moor)'
        : 'Colonia di Natal (Pre-Unione 31 Mag 1910 · PM F. R. Moor)',
    shortName: 'Colonia di Natal',
    leader: 'Sir Matthew Nathan / Frederick R. Moor',
    capital: 'Pietermaritzburg',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['NATAL_COL', 'NATAL_COLONY', 'NATAL_COL_1875', 'COLONIA DI NATAL'],
    isSubject: true,
  },
  TRANSVAAL: {
    id: 'TRANSVAAL',
    c: '#b85a4a',
    f: 'Alleati',
    l: (s) =>
      s === 122
        ? 'Colonia del Transvaal (Letters Patent 6 Dic 1906 · Pre-Botha)'
        : s === 121
        ? 'Colonia del Transvaal (Gov. Selborne · PM Louis Botha)'
        : s === 120
        ? 'Colonia del Transvaal (Gov. Selborne · PM Louis Botha)'
        : 'Colonia del Transvaal (Pre-Unione 31 Mag 1910 · PM Louis Botha)',
    shortName: 'Transvaal',
    leader: 'Earl of Selborne / Louis Botha',
    capital: 'Pretoria',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['TRANSVAAL', 'TRANSVAAL_COLONY', 'TVL_COL_1904', 'COLONIA DEL TRANSVAAL'],
    isSubject: true,
  },
  ORANGE_COL: {
    id: 'ORANGE_COL',
    c: '#d17a5e',
    f: 'Alleati',
    l: (s) =>
      s === 122
        ? 'Colonia del Fiume Orange (Colonia della Corona · Pre-Autogoverno 1907)'
        : s === 121
        ? 'Colonia del Fiume Orange (Gov. H. Goold-Adams · PM A. Fischer)'
        : s === 120
        ? 'Colonia del Fiume Orange (Gov. H. Goold-Adams · PM A. Fischer)'
        : 'Colonia del Fiume Orange (Pre-Unione 31 Mag 1910 · PM A. Fischer)',
    shortName: 'Orange River Colony',
    leader: 'Sir Hamilton Goold-Adams / Abraham Fischer',
    capital: 'Bloemfontein',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['ORANGE_COL', 'ORANGE_RIVER_COLONY', 'ORC_1904', 'COLONIA DEL FIUME ORANGE'],
    isSubject: true,
  },
  RAJ: {
    id: 'RAJ',
    c: '#c46e66',
    f: 'Alleati',
    l: () => 'Impero Anglo-Indiano (British Raj)',
    shortName: 'India Britannica',
    leader: 'Lord Linlithgow (Viceré)',
    capital: 'New Delhi',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['BRITISH_RAJ', 'INDIA BRITANNICA', 'IMPERO ANGLO-INDIANO'],
    isSubject: true,
  },
  PAK: {
    id: 'PAK',
    c: '#01411c',
    f: 'Alleati',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica Islamica del Pakistan (Legge Marziale Gen. Yahya Khan dal 25 Mar 1969)'
        : 'Dominion del Pakistan (Dominion of Pakistan)',
    shortName: 'Pakistan',
    leader: 'Muhammad Ali Jinnah (Governatore Generale) · Liaquat Ali Khan (Primo Ministro)',
    capital: 'Karachi',
    tier: 'dominion',
    overlordCode: null,
    aliases: ['PK', 'PAK', 'PAKISTAN', 'DOMINION_OF_PAKISTAN', 'DOMINION DEL PAKISTAN'],
    isSubject: false,
  },
  IND: {
    id: 'IND',
    c: '#e07a22',
    f: 'Alleati',
    l: () => 'Dominion dell\'India (Unione Indiana)',
    shortName: 'India',
    leader: 'Lord Louis Mountbatten (Governatore Generale) · Jawaharlal Nehru (Primo Ministro)',
    capital: 'New Delhi',
    tier: 'dominion',
    overlordCode: null,
    aliases: ['IN', 'IND', 'INDIA', 'DOMINION_OF_INDIA', 'DOMINION DELL\'INDIA', 'UNIONE INDIANA'],
    isSubject: false,
  },
  HYD: {
    id: 'HYD',
    c: '#d4a017',
    f: 'Neutrale',
    l: () => 'Stato Sovrano di Hyderabad (Asaf Jahi)',
    shortName: 'Hyderabad',
    leader: 'Nizam Mir Osman Ali Khan Asaf Jah VII',
    capital: 'Hyderabad',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HYD', 'HYDERABAD', 'NIZAM', 'STATO DI HYDERABAD'],
    isSubject: false,
  },
  KAS: {
    id: 'KAS',
    c: '#992233',
    f: 'Neutrale',
    l: () => 'Stato Principesco di Jammu e Kashmir (Dogra)',
    shortName: 'Jammu & Kashmir',
    leader: 'Maharaja Hari Singh',
    capital: 'Srinagar / Jammu',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KAS', 'KASHMIR', 'JAMMU_KASHMIR', 'JAMMU E KASHMIR', 'STATO DI JAMMU E KASHMIR'],
    isSubject: false,
  },
  SAAR: {
    id: 'SAAR',
    c: '#335588',
    f: 'Alleati',
    l: () => 'Protettorato della Saar (Saarland — Unione Economica con la Francia)',
    shortName: 'Saar',
    leader: 'Gilbert Grandval (Governatore Militare) · Johannes Hoffmann',
    capital: 'Saarbrücken',
    tier: 'protectorate',
    overlordCode: 'FRA',
    aliases: ['SAAR', 'SAARLAND', 'PROTECTORATE_OF_THE_SAAR', 'PROTETTORATO DELLA SAAR'],
    isSubject: true,
  },
  JOR: {
    id: 'JOR',
    c: '#8f7a4b',
    f: 'Neutrale',
    l: () => 'Regno Hascemita di Transgiordania',
    shortName: 'Transgiordania',
    leader: 'Re Abdullah I di Giordania',
    capital: 'Amman',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['JO', 'JOR', 'TRANSJORDAN', 'JORDAN', 'GIORDANIA', 'TRANSGIORDANIA'],
    isSubject: false,
  },
  SYR: {
    id: 'SYR',
    c: '#3d7853',
    f: 'Neutrale',
    l: (s) => (s !== undefined && s >= 18 ? 'Repubblica Siriana (Indipendenza Sovrana)' : 'Repubblica Siriana'),
    shortName: 'Siria',
    leader: 'Presidente Shukri al-Quwatli · Primo Ministro Jamil Mardam Bey',
    capital: 'Damasco',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SY', 'SYR', 'SIRIA', 'SYRIA', 'REPUBBLICA SIRIANA', 'SYRIAN REPUBLIC'],
    isSubject: false,
  },
  LEB: {
    id: 'LEB',
    c: '#689973',
    f: 'Neutrale',
    l: (s) => (s !== undefined && s >= 18 ? 'Repubblica Libanese (Indipendenza Sovrana)' : 'Repubblica Libanese'),
    shortName: 'Libano',
    leader: 'Presidente Béchara El Khoury · Primo Ministro Riad Al Solh',
    capital: 'Beirut',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LB', 'LEB', 'LBN', 'LIBANO', 'LEBANON', 'REPUBBLICA LIBANESE', 'REPUBLIC OF LEBANON'],
    isSubject: false,
  },
  GIB: {
    id: 'GIB',
    c: '#b8423f',
    f: 'Alleati',
    l: () => 'Gibilterra — Colonia della Corona Britannica (Fortezza del Mediterraneo)',
    shortName: 'Gibilterra',
    leader: 'Governatore Gen. Sir Charles Harington / Sir Clive Liddell',
    capital: 'Gibraltar',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['GI', 'GIBRALTAR', 'GIBILTERRA'],
    isSubject: true,
  },
  EGY: {
    id: 'EGY',
    c: '#c46e66',
    f: 'Alleati',
    l: (s) => (s >= 19 ? 'Regno d\'Egitto (Sovranità Nazionale — Re Faruq I)' : s >= 1 ? 'Regno d\'Egitto (Trattato Anglo-Egiziano del 1936)' : 'Regno d\'Egitto (Occupazione/Influenza Britannica)'),
    shortName: 'Egitto',
    leader: 'Re Faruq I / Mustafa al-Nahhas',
    capital: 'Il Cairo',
    tier: 'protectorate',
    overlordCode: 'UK',
    aliases: ['EG', 'EGYPT', 'EGITTO', 'REGNO D\'EGITTO'],
    isSubject: true,
  },
  IRQ: {
    id: 'IRQ',
    c: '#c29b38',
    f: 'Asse',
    l: (s) => (s >= 19 ? 'Regno dell\'Iraq (Sovranità Nazionale — Reggente \'Abd al-Ilah)' : s >= 9 ? 'Regno dell\'Iraq (Occupazione Militare Britannica PAIFORCE & Reggenza \'Abd al-Ilah)' : s >= 8 ? 'Regno dell\'Iraq (Governo di Difesa Nazionale Filo-Asse — Rashid Ali al-Kaylani)' : 'Regno dell\'Iraq (Trattato Anglo-Iraqueno)'),
    shortName: 'Iraq',
    leader: 'Re Ghazi I / Nuri al-Said / Rashid Ali al-Kaylani',
    capital: 'Baghdad',
    tier: 'protectorate',
    overlordCode: 'UK',
    aliases: ['IQ', 'IRAQ', 'REGNO DELL\'IRAQ'],
    isSubject: true,
  },

  // ==========================================
  // DEPENDENCIES DEGLI STATI UNITI (USA)
  // ==========================================
  PHL: {
    id: 'PHL',
    c: '#233f69',
    f: 'Alleati',
    l: () => 'Commonwealth delle Filippine',
    shortName: 'Filippine',
    leader: 'Manuel L. Quezon',
    capital: 'Manila',
    tier: 'autonomous',
    overlordCode: 'USA',
    aliases: ['PH', 'PHI', 'PHILIPPINES', 'FILIPPINE', 'COMMONWEALTH DELLE FILIPPINE', 'COMMONWEALTH OF THE PHILIPPINES'],
    isSubject: true,
  },

  // ==========================================
  // IMPERO COLONIALE FRANCESE & VICHY & FFL
  // ==========================================
  VIC: {
    id: 'VIC',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Stato Francese (Regime di Vichy)',
    shortName: 'Vichy',
    leader: 'Philippe Pétain / Pierre Laval',
    capital: 'Vichy',
    tier: 'puppet',
    overlordCode: 'GER',
    aliases: ['ETAT_FRANCAIS', 'FRANCIA DI VICHY', 'STATO FRANCESE', 'VICHY', 'FRANCIA_DI_VICHY', 'STATO_FRANCESE', 'ETAT FRANCAIS', 'ÉTAT FRANÇAIS', 'ÉTAT_FRANÇAIS', 'REGIME DI VICHY', 'REGIME_DI_VICHY', 'VICHY_FRANCE'],
    isSubject: true,
  },
  F_NAF: {
    id: 'F_NAF',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 14 ? 'Nordafrica Francese (AFN — GPRF De Gaulle)' : s >= 12 ? 'Nordafrica Francese (AFN — CFLN De Gaulle & Giraud)' : s === 11 ? 'Nordafrica Francese (AFN — Alto Commissariato Alleato Darlan-Giraud)' : 'Nordafrica Francese (Algeria/Marocco/Tunisia)'),
    shortName: 'Nordafrica Francese',
    leader: 'Albert Lebrun / Paul Reynaud / Charles de Gaulle (GPRF)',
    capital: 'Alger / Rabat / Tunis',
    tier: 'colony',
    overlordCode: 'FRA',
    aliases: ['AFN', 'ALGERIA_FRANCESE', 'NORDAFRICA FRANCESE'],
    isSubject: true,
  },
  VIC_NAF: {
    id: 'VIC_NAF',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Nordafrica Francese (AFN — Regime di Vichy)',
    shortName: 'Nordafrica (Vichy)',
    leader: 'Yves Châtel / Maxime Weygand / Charles Noguès',
    capital: 'Alger / Rabat / Tunis',
    tier: 'colony',
    overlordCode: 'VIC',
    isSubject: true,
  },
  F_AOF: {
    id: 'F_AOF',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 14 ? 'Africa Occidentale Francese (AOF — GPRF)' : s >= 12 ? 'Africa Occidentale Francese (AOF — CFLN)' : s === 11 ? 'Africa Occidentale Francese (AOF — Ralliement Alleato)' : 'Africa Occidentale Francese (AOF)'),
    shortName: 'AOF',
    leader: 'Jules Marcel de Coppet / Léon Cayla / Pierre Boisson',
    capital: 'Dakar',
    tier: 'colony',
    overlordCode: 'FRA',
    aliases: ['AOF', 'AFRICA OCCIDENTALE FRANCESE'],
    isSubject: true,
  },
  VIC_AOF: {
    id: 'VIC_AOF',
    c: '#7d7764',
    f: 'Fantoccio',
    l: () => 'Africa Occidentale Francese (AOF — Regime di Vichy)',
    shortName: 'AOF (Vichy)',
    leader: 'Pierre Boisson (Alto Commissario per l\'Africa Francese)',
    capital: 'Dakar',
    tier: 'colony',
    overlordCode: 'VIC',
    isSubject: true,
  },
  VIC_AEF: {
    id: 'VIC_AEF',
    c: '#7d7764',
    f: 'Fantoccio',
    l: () => 'Africa Equatoriale Francese (AEF — Regime di Vichy)',
    shortName: 'AEF (Vichy)',
    leader: 'Pierre-François Boisson / Georges Masson (Gabon)',
    capital: 'Brazzaville / Libreville',
    tier: 'colony',
    overlordCode: 'VIC',
    aliases: ['VIC_AEF', 'AEF_VICHY'],
    isSubject: true,
  },
  F_AEF: {
    id: 'F_AEF',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 7 ? 'Africa Francese Libera (AEF & Camerun — De Gaulle)' : s === 6 ? 'Africa Equatoriale Francese (AEF — Regime di Vichy)' : 'Africa Equatoriale Francese (AEF)'),
    shortName: 'AEF',
    leader: 'Pierre-François Boisson / Félix Éboué',
    capital: 'Brazzaville',
    tier: 'colony',
    overlordCode: 'FRA',
    aliases: ['AEF', 'AFRICA EQUATORIALE FRANCESE'],
    isSubject: true,
  },
  FFL_AEF: {
    id: 'FFL_AEF',
    c: '#2b5fa6',
    f: 'Alleati',
    l: (s) => (s >= 7 ? 'Francia Libera (Forces Françaises Libres — Conseil de Défense de l\'Empire)' : 'Africa Francese Libera (AEF & Camerun — De Gaulle)'),
    shortName: 'Francia Libera',
    leader: 'Général Charles de Gaulle / Félix Éboué / Philippe Leclerc',
    capital: 'Brazzaville (Capitale della Francia Libera)',
    tier: 'free_forces',
    overlordCode: 'FRA',
    aliases: ['FRANCIA_LIBERA', 'FRANCE_LIBRE', 'FFL', 'FRANCIA LIBERA', 'FRANCE LIBRE', 'FORCES_FRANCAISES_LIBRES', 'FORCES FRANCAISES LIBRES', 'FREE_FRANCE', 'FREE FRANCE', 'FREE_FRENCH', 'FREE FRENCH', 'AFRICA_FRANCESE_LIBERA', 'AFRIQUE_FRANCAISE_LIBRE', 'DE_GAULLE', 'DE GAULLE'],
    isSubject: true,
  },
  FFL: {
    id: 'FFL',
    c: '#2b5fa6',
    f: 'Alleati',
    l: (s) => (s >= 7 ? 'Francia Libera (Forces Françaises Libres — Conseil de Défense de l\'Empire)' : 'Francia Libera (Forces Françaises Libres)'),
    shortName: 'Francia Libera',
    leader: 'Général Charles de Gaulle',
    capital: 'Brazzaville (Capitale della Francia Libera)',
    tier: 'free_forces',
    overlordCode: 'FRA',
    aliases: ['FRANCIA_LIBERA', 'FRANCE_LIBRE', 'FFL_AEF', 'FRANCIA LIBERA', 'FRANCE LIBRE', 'FORCES_FRANCAISES_LIBRES', 'FORCES FRANCAISES LIBRES', 'FREE_FRANCE', 'FREE FRANCE', 'FREE_FRENCH', 'FREE FRENCH', 'AFRICA_FRANCESE_LIBERA', 'AFRIQUE_FRANCAISE_LIBRE', 'DE_GAULLE', 'DE GAULLE'],
    isSubject: true,
  },
  F_IND: {
    id: 'F_IND',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 6 ? 'Indocina Francese (Amministrazione Vichy)' : 'Indocina Francese'),
    shortName: 'Indocina',
    leader: 'Jules Brévié / Georges Catroux',
    capital: 'Hanoi',
    tier: 'colony',
    overlordCode: 'FRA',
    aliases: ['INDOCHINE', 'INDOCINA FRANCESE'],
    isSubject: true,
  },
  VIC_IND: {
    id: 'VIC_IND',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Indocina Francese (Amministrazione Vichy / Occupazione Giapponese)',
    shortName: 'Indocina (Vichy)',
    leader: 'Jean Decoux',
    capital: 'Hanoi',
    tier: 'colony',
    overlordCode: 'VIC',
    isSubject: true,
  },
  F_MAD: {
    id: 'F_MAD',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 6 ? 'Madagascar Francese (Amministrazione Vichy)' : 'Madagascar Francese'),
    shortName: 'Madagascar',
    leader: 'Léon Cayla',
    capital: 'Tananarive',
    tier: 'colony',
    overlordCode: 'FRA',
    aliases: ['MADAGASCAR FRANCESE'],
    isSubject: true,
  },
  VIC_MAD: {
    id: 'VIC_MAD',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Madagascar Francese (Amministrazione di Vichy)',
    shortName: 'Madagascar (Vichy)',
    leader: 'Armand Annet',
    capital: 'Tananarive',
    tier: 'colony',
    overlordCode: 'VIC',
    isSubject: true,
  },
  F_SOM: {
    id: 'F_SOM',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 6 ? 'Somalia Francese (Gibuti — Amministrazione Vichy)' : 'Somalia Francese (Gibuti)'),
    shortName: 'Gibuti',
    leader: 'Hubert Deschamps',
    capital: 'Djibouti',
    tier: 'colony',
    overlordCode: 'FRA',
    aliases: ['GIBUTI', 'SOMALIA FRANCESE'],
    isSubject: true,
  },
  VIC_SOM: {
    id: 'VIC_SOM',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Somalia Francese (Gibuti — Amministrazione di Vichy)',
    shortName: 'Gibuti (Vichy)',
    leader: 'Pierre Nouailhetas',
    capital: 'Djibouti',
    tier: 'colony',
    overlordCode: 'VIC',
    isSubject: true,
  },
  F_SYR: {
    id: 'F_SYR',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 9 ? 'Siria e Libano (Controllo Congiunto Francia Libera & Gran Bretagna — Gen. Catroux)' : s >= 6 ? 'Mandato di Siria e Libano (Amministrazione Vichy)' : 'Mandato di Siria e Libano'),
    shortName: 'Siria e Libano',
    leader: 'Gabriel Puaux',
    capital: 'Beyrouth',
    tier: 'mandate',
    overlordCode: 'FRA',
    aliases: ['MANDATO DI SIRIA', 'MANDATO DI SIRIA E LIBANO'],
    isSubject: true,
  },
  VIC_SYR: {
    id: 'VIC_SYR',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Mandato di Siria e Libano (Amministrazione di Vichy)',
    shortName: 'Siria e Libano (Vichy)',
    leader: 'Henri Dentz',
    capital: 'Beyrouth',
    tier: 'mandate',
    overlordCode: 'VIC',
    isSubject: true,
  },
  F_COL: {
    id: 'F_COL',
    c: '#4c6a9c',
    f: 'Alleati',
    l: (s) => (s >= 14 ? 'Possedimenti Oltremare Francesi (GPRF)' : s >= 12 ? 'Possedimenti Oltremare Francesi (CFLN)' : s >= 6 ? 'Possedimenti Oltremare Francesi (Vichy/Liberi)' : 'Possedimenti Oltremare Francesi'),
    shortName: 'Colonie Francesi',
    leader: 'Jean Guéril (Guyane) / Amministrazioni Coloniali d\'Oltremare',
    capital: 'Cayenne (Guyane française)',
    tier: 'colony',
    overlordCode: 'FRA',
    isSubject: true,
  },
  VIC_COL: {
    id: 'VIC_COL',
    c: '#857f6b',
    f: 'Fantoccio',
    l: () => 'Possedimenti Oltremare Francesi (Regime di Vichy — Guyane & Caraibi)',
    shortName: 'Colonie (Vichy)',
    leader: 'Philippe Pétain / Ammiraglio Georges Robert / Gouverneur René Veber',
    capital: 'Vichy / Fort-de-France / Cayenne',
    tier: 'colony',
    overlordCode: 'VIC',
    aliases: ['GUYANE_VICHY', 'COLONIE_VICHY', 'VICHY_COLONIES', 'VIC_GUIANA', 'VIC_GUYANE'],
    isSubject: true,
  },

  // ==========================================
  // STATI FANTOCCIO E CLIENTI DEL GIAPPONE E DELL'ASSE
  // ==========================================
  SLO: {
    id: 'SLO',
    c: '#7d7658',
    f: 'Fantoccio',
    l: () => 'Repubblica Slovacca (Stato cliente del Reich)',
    shortName: 'Slovacchia',
    leader: 'Jozef Tiso',
    capital: 'Bratislava',
    tier: 'puppet',
    overlordCode: 'GER',
    aliases: ['SK', 'SVK', 'SLOVACCHIA', 'SLOVAKIA', 'REPUBBLICA SLOVACCA'],
    isSubject: true,
  },
  CRO: {
    id: 'CRO',
    c: '#7a5c58',
    f: 'Fantoccio',
    l: () => 'Stato Indipendente di Croazia (Nezavisna Država Hrvatska — NDH)',
    shortName: 'Croazia (NDH)',
    leader: 'Poglavnik Ante Pavelić / Slavko Kvaternik',
    capital: 'Zagabria (Zagreb)',
    tier: 'puppet',
    overlordCode: 'GER',
    aliases: ['NDH', 'HRV', 'CROATIA', 'CROAZIA', 'STATO INDIPENDENTE DI CROAZIA', 'NEZAVISNA DRŽAVA HRVATSKA', 'NEZAVISNA DRZAVA HRVATSKA'],
    isSubject: true,
  },
  RSI: {
    id: 'RSI',
    c: '#334438',
    f: 'Fantoccio',
    l: () => 'Repubblica Sociale Italiana (RSI — Governo di Salò)',
    shortName: 'RSI (Salò)',
    leader: 'Benito Mussolini / Rodolfo Graziani',
    capital: 'Salò / Gargnano / Milano',
    tier: 'puppet',
    overlordCode: 'GER',
    aliases: ['RSI', 'REPUBBLICA SOCIALE ITALIANA', 'REPUBBLICA_SOCIALE_ITALIANA', 'REPUBBLICA DI SALO', 'REPUBBLICA_DI_SALO', 'ITALIAN SOCIAL REPUBLIC', 'SALO'],
    isSubject: true,
  },
  OZAV: {
    id: 'OZAV',
    c: '#3d4449',
    f: 'Asse',
    l: () => 'Operationszone Alpenvorland (OZAV — Annessione de facto al Reich)',
    shortName: 'Alpenvorland (OZAV)',
    leader: 'Franz Hofer (Gauleiter del Tirolo-Vorarlberg & Commissario Supremo)',
    capital: 'Bozen / Innsbruck',
    tier: 'puppet',
    overlordCode: 'GER',
    aliases: ['OZAV', 'ALPENVORLAND', 'OPERATIONSZONE ALPENVORLAND', 'OPERATIONSZONE_ALPENVORLAND', 'ZONA D\'OPERAZIONE PREALPI'],
    isSubject: true,
  },
  OZAK: {
    id: 'OZAK',
    c: '#363d42',
    f: 'Asse',
    l: () => 'Operationszone Adriatisches Küstenland (OZAK — Annessione de facto al Reich)',
    shortName: 'Litorale Adriatico (OZAK)',
    leader: 'Friedrich Rainer (Gauleiter della Carinzia & Commissario Supremo)',
    capital: 'Trieste / Klagenfurt',
    tier: 'puppet',
    overlordCode: 'GER',
    aliases: ['OZAK', 'ADRIATISCHES KUSTENLAND', 'ADRIATISCHES_KUSTENLAND', 'OPERATIONSZONE ADRIATISCHES KUSTENLAND', 'OPERATIONSZONE_ADRIATISCHES_KUSTENLAND', 'ZONA D\'OPERAZIONE LITORALE ADRIATICO'],
    isSubject: true,
  },
  MAN: {
    id: 'MAN',
    c: '#c4aa76',
    f: 'Fantoccio',
    l: () => 'Impero del Grande Manciukuò (Stato cliente del Giappone)',
    shortName: 'Manciukuò',
    leader: 'Imperatore Puyi (Kangde)',
    capital: 'Hsinking (Changchun)',
    tier: 'puppet',
    overlordCode: 'JAP',
    aliases: ['MANCHUKUO', 'MANCIURIA', 'MANCIUKUO', 'MANCHURIA'],
    isSubject: true,
  },
  MEJ: {
    id: 'MEJ',
    c: '#b58838',
    f: 'Fantoccio',
    l: () => 'Governo Autonomo del Mengjiang (Menkyo / Mongolia Interna)',
    shortName: 'Mengjiang',
    leader: 'Principe Demchugdongrub (De Wang)',
    capital: 'Kalgan (Zhangjiakou)',
    tier: 'puppet',
    overlordCode: 'JAP',
    aliases: ['MENGJIANG', 'MENKYO', 'MONGOLIA INTERNA'],
    isSubject: true,
  },
  WJ_CHI: {
    id: 'WJ_CHI',
    c: '#a86532',
    f: 'Fantoccio',
    l: (s) =>
      s >= 6
        ? 'Governo Nazionale Riorganizzato di Nanchino (Wang Jingwei)'
        : 'Governo Provvisorio / Riformato Cinese (Collaborazionista filo-nipponico)',
    shortName: 'Cina Collaborazionista',
    leader: 'Wang Jingwei / Wang Kemin / Liang Hongzhi',
    capital: 'Nanchino / Pechino',
    tier: 'puppet',
    overlordCode: 'JAP',
    aliases: ['WANG_JINGWEI', 'CINA_COLLABORAZIONISTA', 'NANKING_GOVERNMENT'],
    isSubject: true,
  },
  CHI_PROV: {
    id: 'CHI_PROV',
    c: '#c89b54',
    f: 'Asse',
    l: () => 'Governo Provvisorio della Repubblica di Cina (Pechino · 14 Dic 1937)',
    shortName: 'Gov. Provvisorio Cina',
    leader: 'Wang Kemin (Pres. Commissione Esecutiva)',
    capital: 'Pechino (Beiping)',
    tier: 'puppet',
    overlordCode: 'JAP',
    aliases: ['PROVISIONAL_GOV_CHINA', 'GOVERNO_PROVVISORIO_PECHINO', 'WANG_KEMIN'],
    isSubject: true,
  },
  EAST_HEBEI: {
    id: 'EAST_HEBEI',
    c: '#b98c4a',
    f: 'Fantoccio',
    l: () => "Consiglio / Governo Autonomo dell'Hebei Orientale (Tongzhou · Protettorato Giapponese · Bandiera a 5 Colori)",
    shortName: 'Hebei Orientale',
    leader: "Yin Rugeng (Consiglio Autonomo Anticomunista dell'Hebei Orientale · 25 Nov 1935)",
    capital: 'Tongzhou',
    tier: 'puppet',
    overlordCode: 'JAP',
    aliases: ['EAST_HEBEI_COUNCIL', 'JIDONG', 'HEBEI_ORIENTALE'],
    isSubject: true,
  },

  // ==========================================
  // NAZIONI EUROPEE ORIENTALI, BALCANICHE E BALTICHE
  // ==========================================
  POL: {
    id: 'POL',
    c: '#ad7e64',
    f: 'Alleati',
    l: () => 'Repubblica di Polonia',
    shortName: 'Polonia',
    leader: 'Ignacy Mościcki / Edward Rydz-Śmigły',
    capital: 'Warszawa',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PL', 'POL', 'POLONIA', 'POLAND'],
    isSubject: false,
  },
  CZE: {
    id: 'CZE',
    c: '#788b9c',
    f: 'Alleati',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica Socialista Cecoslovacca — ČSSR Federata (1° Gen 1969 · Normalizzazione Gustáv Husák)'
        : 'Repubblica Cecoslovacca',
    shortName: 'Cecoslovacchia',
    leader: 'Edvard Beneš / Emil Hácha',
    capital: 'Praha',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CS', 'CZ', 'CZE', 'CECOSLOVACCHIA', 'CZECHOSLOVAKIA'],
    isSubject: false,
  },
  YUG: {
    id: 'YUG',
    c: '#5c7a6e',
    f: 'Neutrale',
    l: (s) => (typeof s === 'number' && s >= 16 ? 'Jugoslavia Federale Democratica (Demokratska Federativna Jugoslavija — Maresciallo Tito)' : 'Regno di Jugoslavia'),
    shortName: 'Jugoslavia',
    leader: 'Principe Paolo / Pietro II',
    capital: 'Beograd',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['YU', 'YUG', 'JUGOSLAVIA', 'YUGOSLAVIA', 'REGNO DI JUGOSLAVIA'],
    isSubject: false,
  },
  DFJ: {
    id: 'DFJ',
    c: '#2b5b54',
    f: 'Alleati',
    l: (s) => (typeof s === 'number' && s >= 19 ? 'Repubblica Federativa Popolare di Jugoslavia (FNRJ — Maresciallo Tito)' : 'Jugoslavia Federale Democratica (Demokratska Federativna Jugoslavija — Maresciallo Tito)'),
    shortName: 'Jugoslavia (FNRJ)',
    leader: 'Maresciallo Josip Broz Tito (Primo Ministro e Comandante Supremo) — Ivan Ribar (Presidente del Presidium)',
    capital: 'Beograd (Belgrado)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: [
      'DFJ',
      'YUG_DFJ',
      'DEMOKRATSKA FEDERATIVNA JUGOSLAVIJA',
      'JUGOSLAVIA FEDERALE DEMOCRATICA',
      'JUGOSLAVIA PARTIGIANA',
      'AVNOJ',
      'NOVJ',
      'TITO',
      'DEMOCRATIC FEDERAL YUGOSLAVIA',
      'FNRJ',
      'SFRJ',
      'FEDERATIVE PEOPLES REPUBLIC OF YUGOSLAVIA',
      'REPUBBLICA FEDERATIVA POPOLARE DI JUGOSLAVIA',
      'REPUBBLICA SOCIALISTA FEDERALE DI JUGOSLAVIA',
      'FEDERAZIONE JUGOSLAVA',
    ],
    isSubject: false,
  },
  VIE: {
    id: 'VIE',
    c: '#da251d',
    f: 'Alleati',
    l: (s) =>
      s !== undefined && s >= 53
        ? 'Repubblica Socialista del Vietnam (Riunificata dal 2 Luglio 1976 · Capitale Hà Nội)'
        : s !== undefined && s >= 46
        ? 'Repubblica Democratica del Vietnam (RDV Post-Hồ Chí Minh · Lê Duẩn / Tôn Đức Thắng, Dic 1969)'
        : 'Repubblica Democratica del Vietnam (Việt Nam Dân chủ Cộng hòa — Hồ Chí Minh)',
    shortName: 'Vietnam (DRV)',
    leader: 'Hồ Chí Minh',
    capital: 'Hà Nội',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DRV', 'VIETNAM', 'VIET_MINH', 'VNM'],
    isSubject: false,
  },
  IDN: {
    id: 'IDN',
    c: '#ce1126',
    f: 'Neutrale',
    l: () => 'Repubblica d\'Indonesia (Republik Indonesia — Sukarno & Hatta)',
    shortName: 'Indonesia',
    leader: 'Sukarno / Mohammad Hatta',
    capital: 'Jakarta (Batavia)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['INDONESIA', 'IDN', 'INA', 'RIS', 'REPUBLIK_INDONESIA', 'REPUBLIK_INDONESIA_SERIKAT'],
    isSubject: false,
  },
  AZR_1945: {
    id: 'AZR_1945',
    c: '#2E7D5B',
    f: 'Comintern',
    l: () => "Governo Popolare dell'Azerbaigian (Tabriz — 12 Dic 1945 · Protettorato URSS)",
    shortName: 'Azerbaigian (Tabriz)',
    leader: "Ja'far Pishevari (Partito Democratico dell'Azerbaigian — Tabriz)",
    capital: 'Tabriz',
    tier: 'puppet',
    overlordCode: 'SOV',
    aliases: ['AZR_1945', 'AZERBAIJAN_PEOPLES_GOV', 'TABRIZ_1945'],
    isSubject: true,
  },
  AMG: {
    id: 'AMG',
    c: '#466888',
    f: 'Alleati',
    l: (s) => (typeof s === 'number' && s >= 19 ? 'Territorio Libero di Trieste — Zona A (Governo Militare Alleato AMG-FTT)' : 'Governo Militare Alleato (AMG Venezia Giulia — XIII Corpo d\'Armata Britannico & 88ª Divisione USA)'),
    shortName: 'Trieste (Zona A TLT)',
    leader: 'Magg. Gen. Sir Terence Airey (Comandante Generale AMG-FTT / TRUST & BETFOR)',
    capital: 'Trieste',
    tier: 'international',
    overlordCode: null,
    aliases: [
      'AMG',
      'AMG_VG',
      'AMG_FTT',
      'TLT',
      'FTT',
      'STO',
      'ALLIED_MILITARY_GOVERNMENT',
      'GOVERNO_MILITARE_ALLEATO',
      'TERRITORIO_LIBERO_DI_TRIESTE',
      'FREE_TERRITORY_OF_TRIESTE',
    ],
    isSubject: false,
  },
  TLT: {
    id: 'TLT',
    c: '#c0392b',
    f: 'Neutrale',
    l: (s) => (typeof s === 'number' && s >= 19 ? 'Territorio Libero di Trieste (TLT / FTT — Mandato Consiglio di Sicurezza ONU)' : 'Territorio Libero di Trieste'),
    shortName: 'Trieste (TLT)',
    leader: 'Consiglio di Sicurezza dell\'ONU — Magg. Gen. Sir Terence Airey (Zona A) / Col. Mirko Lenac (Zona B)',
    capital: 'Trieste',
    tier: 'international',
    overlordCode: null,
    aliases: ['TLT', 'FTT', 'STO', 'FREE_TERRITORY_OF_TRIESTE', 'TERRITORIO_LIBERO_DI_TRIESTE', 'SVOBODNO_TRZASKO_OZEMLJE'],
    isSubject: false,
  },
  VUJA: {
    id: 'VUJA',
    c: '#3c7a6e',
    f: 'Comintern',
    l: (s) =>
      typeof s === 'number' && s >= 21
        ? 'Territorio Libero di Trieste — Zona B (VUJA · Amministrazione Militare Jugoslava)'
        : 'Territorio Libero di Trieste — Zona B (VUJA — Vojna Uprava Jugoslovenske Armije)',
    shortName: 'Trieste (Zona B VUJA)',
    leader: 'Gen. Mirko Lenac (Comandante VUJA — Amministrazione Militare Jugoslava)',
    capital: 'Koper (Capodistria)',
    tier: 'international',
    overlordCode: 'DFJ',
    aliases: ['VUJA', 'VUJA_FTT', 'TLT_B', 'FTT_B', 'STT_B', 'ZONA_B_TLT'],
    isSubject: true,
  },
  ACC: {
    id: 'ACC',
    c: '#4a545c',
    f: 'Alleati',
    l: () => 'Consiglio di Controllo Alleato (Alliierter Kontrollrat — Germania Occupata)',
    shortName: 'Germania (ACC)',
    leader: 'Allied Control Council (Žukov, Eisenhower, Montgomery, Kœnig)',
    capital: 'Berlin',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ACC', 'ALLIED_CONTROL_COUNCIL', 'KONTROLLRAT'],
    isSubject: false,
  },
  ROM: {
    id: 'ROM',
    c: '#b8a45e',
    f: 'Neutrale',
    l: (s) => (typeof s === 'number' && s >= 20 ? 'Repubblica Popolare Romena (RPR — Abdicazione di Re Michele I, 30 Dicembre 1947)' : typeof s === 'number' && s >= 19 ? 'Regno di Romania (Trattato di Pace di Parigi — Governo Groza & Re Michele I)' : typeof s === 'number' && s >= 16 ? 'Regno di Romania (Cobelligerante Alleato — Golpe Reale di Michele I)' : s >= 9 ? 'Regno di Romania (Cobelligerante dell\'Asse & Governatorato della Transnistria — Antonescu)' : s >= 7 ? 'Regno di Romania (Stato Nazionale Legionario — Antonescu)' : 'Regno di Romania'),
    shortName: 'Romania',
    leader: 'Re Carlo II / Michele I & Ion Antonescu (1940-44) / Petru Groza & Gheorghe Gheorghiu-Dej (RPR 1947)',
    capital: 'București',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RO', 'ROU', 'ROM', 'ROMANIA', 'REGNO DI ROMANIA', 'REPUBBLICA POPOLARE ROMENA', 'RPR'],
    isSubject: false,
  },
  HUN: {
    id: 'HUN',
    c: '#698061',
    f: 'Asse',
    l: () => 'Regno d\'Ungheria',
    shortName: 'Ungheria',
    leader: 'Miklós Horthy',
    capital: 'Budapest',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HU', 'HUN', 'UNGHERIA', 'HUNGARY', 'REGNO D\'UNGHERIA'],
    isSubject: false,
  },
  BUL: {
    id: 'BUL',
    c: '#596656',
    f: 'Asse',
    l: (s) => (typeof s === 'number' && s >= 20 ? 'Repubblica Popolare di Bulgaria (Costituzione Dimitrov del 4 Dicembre 1947 — Georgi Dimitrov)' : typeof s === 'number' && s >= 19 ? 'Repubblica Popolare di Bulgaria (Governo del Fronte Patriottico — Georgi Dimitrov)' : 'Regno di Bulgaria'),
    shortName: 'Bulgaria',
    leader: 'Zar Boris III (1936-43) / Reggenza per Simeone II (1943-46) / Georgi Dimitrov & Vasil Kolarov (1946-47)',
    capital: 'Sofia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BG', 'BGR', 'BUL', 'BULGARIA', 'REGNO DI BULGARIA', 'REPUBBLICA POPOLARE DI BULGARIA', 'NRB'],
    isSubject: false,
  },
  FIN: {
    id: 'FIN',
    c: '#c7c2b1',
    f: 'Neutrale',
    l: (s) => (s >= 9 ? 'Repubblica di Finlandia (Guerra di Continuazione — Occupazione Carelia Orientale)' : 'Repubblica di Finlandia'),
    shortName: 'Finlandia',
    leader: 'Kyösti Kallio / Carl Gustaf Mannerheim',
    capital: 'Helsinki',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FI', 'FIN', 'FINLANDIA', 'FINLAND'],
    isSubject: false,
  },
  EST: {
    id: 'EST',
    c: '#759c99',
    f: 'Neutrale',
    l: () => 'Repubblica di Estonia',
    shortName: 'Estonia',
    leader: 'Konstantin Päts',
    capital: 'Tallinn',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['EE', 'EST', 'ESTONIA'],
    isSubject: false,
  },
  LAT: {
    id: 'LAT',
    c: '#9c7882',
    f: 'Neutrale',
    l: () => 'Repubblica di Lettonia',
    shortName: 'Lettonia',
    leader: 'Kārlis Ulmanis',
    capital: 'Riga',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LV', 'LVA', 'LAT', 'LETTONIA', 'LATVIA'],
    isSubject: false,
  },
  LIT: {
    id: 'LIT',
    c: '#869e75',
    f: 'Neutrale',
    l: () => 'Repubblica di Lituania',
    shortName: 'Lituania',
    leader: 'Antanas Smetona',
    capital: 'Kaunas',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LT', 'LTU', 'LIT', 'LITUANIA', 'LITHUANIA'],
    isSubject: false,
  },
  QING: {
    id: 'QING',
    c: '#d9a426',
    f: 'Neutrale',
    l: () => 'Impero Qing — Dinastia Manciù (Imp. Puyi / PM Yuan Shikai · Pre-Abdicazione 12 Feb 1912)',
    shortName: 'Impero Qing',
    leader: 'Imperatore Puyi (Xuantong) · PM Yuan Shikai',
    capital: 'Pechino',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['QING', 'QING_1889', 'QING_EMPIRE', 'IMPERO_QING'],
    isSubject: false,
  },
  XINHAI: {
    id: 'XINHAI',
    c: '#c85a32',
    f: 'Neutrale',
    l: () => 'Province Rivoluzionarie Xinhai — Repubblica di Cina in Formazione (Sun Yat-sen Eletto 29 Dic · Giuramento 1° Gen 1912!)',
    shortName: 'Cina Rivoluzionaria (Xinhai)',
    leader: 'Sun Yat-sen (Eletto 29 Dic — Non Ancora Insediato!)',
    capital: 'Nanchino / Wuchang',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['XINHAI', 'XINHAI_1911', 'WUCHANG_1911'],
    isSubject: false,
  },
  CRETE: {
    id: 'CRETE',
    c: '#3d85a8',
    f: 'Neutrale',
    l: () => 'Stato Cretese (Autonomia Formale 1898–1913 · Alto Commissario Dragoumis · Enosis 1° Dic 1913)',
    shortName: 'Stato Cretese',
    leader: 'Stephanos Dragoumis (Alto Commissario Greco da Ott 1912)',
    capital: 'La Canea (Chania)',
    tier: 'protectorate',
    overlordCode: null,
    aliases: ['CRETE', 'CRETE_1898', 'CRETAN_STATE', 'STATO_CRETESE'],
    isSubject: false,
  },
  KOR_EMP: {
    id: 'KOR_EMP',
    c: '#4674a8',
    f: 'Alleati',
    l: () => 'Impero di Corea — Daehan Jeguk (Protettorato Giapponese 1905–Ago 1910 · Imperatore Sunjong · KOR_1897)',
    shortName: 'Impero di Corea',
    leader: 'Imperatore Sunjong · Residente Gen. Sone Arasuke (JAP)',
    capital: 'Hanseong (Seul)',
    tier: 'protectorate',
    overlordCode: 'JAP',
    aliases: ['KOR_EMP', 'KOR_1897', 'KOREAN_EMPIRE', 'DAEHAN_JEGUK', 'IMPERO_DI_COREA'],
    isSubject: true,
  },
  ALB: {
    id: 'ALB',
    c: '#a65353',
    f: 'Neutrale',
    l: () => 'Regno d\'Albania',
    shortName: 'Albania',
    leader: 'Re Zog I',
    capital: 'Tirana',
    tier: 'protectorate',
    overlordCode: null, // Dinamicamente legato a ITA da step 4
    aliases: ['AL', 'ALB', 'ALBANIA', 'REGNO D\'ALBANIA'],
    isSubject: false,
  },
  GRE: {
    id: 'GRE',
    c: '#5b7a9c',
    f: 'Alleati',
    l: (s) =>
      typeof s === 'number' && s >= 19
        ? 'Regno di Grecia (Guerra Civile Greca — Dottrina Truman & AMAG)'
        : typeof s === 'number' && s >= 16
        ? 'Regno di Grecia (Dekemvriana, Varkiza & Crisi Civile)'
        : s >= 7
        ? 'Regno di Grecia (Belligerante Alleato — "Giorno dell\'Oxi")'
        : 'Regno di Grecia (Regime del 4 Agosto)',
    shortName: 'Grecia',
    leader: 'Re Giorgio II / Ioannis Metaxas (1936–41) · G. Papandreou / Damaskinos (1944–45) · Re Paolo I / T. Sofoulis (1947)',
    capital: 'Atene',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GR', 'EL', 'GRC', 'GRE', 'GRECIA', 'GREECE'],
    isSubject: false,
  },
  DSE: {
    id: 'DSE',
    c: '#b53a38',
    f: 'Comintern',
    l: (s) =>
      typeof s === 'number' && s >= 20
        ? 'Governo Democratico Provvisorio di Grecia (Prosorini Dimokratiki Kyvernisi — DSE / Markos Vafiadis)'
        : typeof s === 'number' && s >= 19
        ? 'Esercito Democratico di Grecia (DSE — "Grecia Libera" / Grammos–Vitsi)'
        : 'EAM-ELAS (Fronte di Liberazione Nazionale — Entroterra & Dekemvriana)',
    shortName: 'DSE / ELAS',
    leader: 'Markos Vafiadis / Nikos Zachariadis (DSE & Governo Provvisorio) — Aris Velouchiotis / Stefanos Sarafis (ELAS)',
    capital: 'Quartier Generale Montano (Grammos / Vitsi / Viniani)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['ELAS', 'EAM', 'EAM_ELAS', 'DSE', 'DIMOKRATIKOS_STRATOS', 'PEEA', 'PDG', 'PROSORINI_DIMOKRATIKI_KYVERNISI'],
    isSubject: false,
  },
  AZK: {
    id: 'AZK',
    c: '#1f7a4c',
    f: 'Alleati',
    l: () => 'Governo Provvisorio di Azad Jammu e Kashmir (Sardar Ibrahim Khan — Tutela Pakistana)',
    shortName: 'Azad Kashmir',
    leader: 'Sardar Muhammad Ibrahim Khan',
    capital: 'Muzaffarabad',
    tier: 'protectorate',
    overlordCode: 'PAK',
    aliases: ['AZK', 'AJK', 'AZAD_KASHMIR', 'AZAD KASHMIR'],
    isSubject: true,
  },
  NST: {
    id: 'NST',
    c: '#2e8b57',
    f: 'Alleati',
    l: () => 'Stato di Sumatra Orientale (Negara Sumatera Timur — Tengku Mansur)',
    shortName: 'Sumatra Orientale (NST)',
    leader: 'Wali Negara Tengku Mansur',
    capital: 'Medan',
    tier: 'protectorate',
    overlordCode: 'HOL',
    aliases: ['NST', 'NEGARA_SUMATERA_TIMUR', 'EAST_SUMATRA', 'SUMATRA_ORIENTALE'],
    isSubject: true,
  },

  // ==========================================
  // PENISOLA IBERICA
  // ==========================================
  SPA: {
    id: 'SPA',
    c: '#9e8f57',
    f: 'Asse',
    l: (s) =>
      s >= 52
        ? 'Regno di Spagna (Re Juan Carlos I dal 22 Nov 1975 · Post-Franco)'
        : s < 3
          ? 'Spagna Nazionalista (Bando Nacional — Franco)'
          : 'Stato Spagnolo (Regime Franchista)',
    shortName: 'Spagna',
    leader: 'Francisco Franco (1936–20 Nov 1975) · Re Juan Carlos I (dal 22 Nov 1975)',
    capital: 'Burgos / Madrid',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ES_NAT', 'SPAGNA_FRANCO', 'SPAGNA FRANCHISTA', 'BANDO NACIONAL'],
    isSubject: false,
  },
  SPR: {
    id: 'SPR',
    c: '#9c4a4a',
    f: 'Comintern',
    l: () => 'Seconda Repubblica Spagnola (Fronte Popolare)',
    shortName: 'Repubblica Spagnola',
    leader: 'Manuel Azaña / Juan Negrín',
    capital: 'Madrid / Valencia / Barcelona',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ES', 'ESP', 'SPAGNA', 'SPAIN', 'REPUBBLICA SPAGNOLA', 'SEGUNDA REPUBLICA'],
    isSubject: false,
  },
  POR: {
    id: 'POR',
    c: '#5a9660',
    f: 'Neutrale',
    l: () => 'Repubblica Portoghese (Estado Novo)',
    shortName: 'Portogallo',
    leader: 'António de Oliveira Salazar / Óscar Carmona',
    capital: 'Lisboa',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PT', 'PRT', 'POR', 'PORTOGALLO', 'PORTUGAL'],
    isSubject: false,
  },

  // ==========================================
  // EUROPA OCCIDENTALE, SCANDINAVA E CENTRALE
  // ==========================================
  SWE: {
    id: 'SWE',
    c: '#3b6b82',
    f: 'Neutrale',
    l: () => 'Regno di Svezia',
    shortName: 'Svezia',
    leader: 'Gustavo V / Per Albin Hansson',
    capital: 'Stoccolma',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SE', 'SWE', 'SVEZIA', 'SWEDEN'],
    isSubject: false,
  },
  SWI: {
    id: 'SWI',
    c: '#8a3b3b',
    f: 'Neutrale',
    l: () => 'Confederazione Svizzera',
    shortName: 'Svizzera',
    leader: 'Consiglio Federale',
    capital: 'Berna',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CH', 'CHE', 'SWI', 'SVIZZERA', 'SWITZERLAND', 'CONFEDERAZIONE SVIZZERA'],
    isSubject: false,
  },
  IRE: {
    id: 'IRE',
    c: '#648c66',
    f: 'Neutrale',
    l: () => 'Irlanda (Éire)',
    shortName: 'Irlanda',
    leader: 'Éamon de Valera',
    capital: 'Dublino',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['IE', 'EIR', 'IRL', 'IRE', 'IRLANDA', 'IRELAND', 'EIRE'],
    isSubject: false,
  },
  AUS: {
    id: 'AUS',
    c: '#8c7b6d',
    f: 'Neutrale',
    l: () => 'Stato Federale d\'Austria (Ständestaat)',
    shortName: 'Austria',
    leader: 'Kurt Schuschnigg',
    capital: 'Wien',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AT', 'AUT', 'AUS', 'AUSTRIA', 'OESTERREICH', 'BUNDESSTAAT OESTERREICH'],
    isSubject: false,
  },
  DEN: {
    id: 'DEN',
    c: '#d1b564',
    f: 'Neutrale',
    l: (s) => (s >= 13 ? 'Danimarca (Occupazione Militare Tedesca & Legge Marziale)' : s >= 6 ? 'Regno di Danimarca (Musterprotektorat sotto occupazione)' : 'Regno di Danimarca (e Groenlandia)'),
    shortName: 'Danimarca',
    leader: 'Cristiano X / Thorvald Stauning',
    capital: 'København',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DK', 'DNK', 'DEN', 'DANIMARCA', 'DENMARK'],
    isSubject: false,
  },
  NOR: {
    id: 'NOR',
    c: '#708a9e',
    f: 'Neutrale',
    l: (s) => (s >= 18 ? 'Regno di Norvegia' : s >= 6 ? 'Regno di Norvegia (Governo in esilio a Londra)' : 'Regno di Norvegia'),
    shortName: 'Norvegia',
    leader: 'Haakon VII / Johan Nygaardsvold',
    capital: 'Oslo',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NO', 'NOR', 'NORVEGIA', 'NORWAY'],
    isSubject: false,
  },
  LUX: {
    id: 'LUX',
    c: '#a38c92',
    f: 'Neutrale',
    l: () => 'Granducato di Lussemburgo',
    shortName: 'Lussemburgo',
    leader: 'Granduchessa Carlotta / Pierre Dupong',
    capital: 'Luxembourg',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LU', 'LUX', 'LUSSEMBURGO', 'LUXEMBOURG'],
    isSubject: false,
  },
  ICE: {
    id: 'ICE',
    c: '#4a80b0',
    f: 'Neutrale',
    l: (s) => (s >= 19 ? 'Repubblica d\'Islanda (Lýðveldið Ísland — Accordo di Keflavík & Ritiro Militare USA 1947)' : s >= 18 ? 'Repubblica d\'Islanda (Lýðveldið Ísland — Smilitarizzazione Postbellica)' : s >= 14 ? 'Repubblica d\'Islanda (Lýðveldið Ísland — Proclamazione del 17 Giugno 1944)' : s >= 9 ? 'Regno d\'Islanda (Protezione Militare USA / Reggenza Sveinn Björnsson)' : s >= 6 ? 'Regno d\'Islanda (Occupazione Britannica / Operazione Fork)' : 'Regno d\'Islanda (Konungsríkið Ísland — Unione con la Danimarca)'),
    shortName: 'Islanda',
    leader: 'Re Cristiano X / H. Jónasson (1936-41) · Pres. Sveinn Björnsson / PM Stefán J. Stefánsson (1947)',
    capital: 'Reykjavík',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['IS', 'ISL', 'ICE', 'ISLANDA', 'ICELAND', 'ISLAND'],
    isSubject: false,
  },
  BEL: {
    id: 'BEL',
    c: '#8d77a3',
    f: 'Neutrale',
    l: (s) => (s >= 16 ? 'Regno del Belgio' : s >= 6 ? 'Regno del Belgio (Governo in esilio a Londra)' : 'Regno del Belgio (e Congo Belga)'),
    shortName: 'Belgio',
    leader: 'Re Leopoldo III / Hubert Pierlot',
    capital: 'Bruxelles',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BE', 'BEL', 'BELGIO', 'BELGIUM'],
    isSubject: false,
  },
  HOL: {
    id: 'HOL',
    c: '#b57f3f',
    f: 'Neutrale',
    l: (s) => (s >= 18 ? 'Regno dei Paesi Bassi' : s >= 6 ? 'Regno dei Paesi Bassi (Governo in esilio)' : 'Regno dei Paesi Bassi (e Indie Orientali)'),
    shortName: 'Paesi Bassi',
    leader: 'Regina Guglielmina / Dirk Jan de Geer',
    capital: 'Amsterdam',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NL', 'NLD', 'HOL', 'PAESI BASSI', 'NETHERLANDS', 'OLANDA'],
    isSubject: false,
  },
  HOL_DEI: {
    id: 'HOL_DEI',
    c: '#b57f3f',
    f: 'Neutrale',
    l: (s) => (s >= 18 ? 'Nederlands-Indië (Amministrazione Civile NICA & Forze Alleate)' : s >= 6 ? 'Indie Orientali Olandesi (Governo Coloniale in Esilio)' : 'Indie Orientali Olandesi (Nederlands-Indië)'),
    shortName: 'Indie Olandesi',
    leader: 'Alidius Tjarda van Starkenborgh Stachouwer (Gov. Gen.)',
    capital: 'Batavia (Giacarta)',
    tier: 'colony',
    overlordCode: 'HOL',
    aliases: ['DUTCH_EAST_INDIES', 'INDIE_ORIENTALI_OLANDESI', 'NEDERLANDS_INDIE'],
    isSubject: true,
  },
  BEL_CON: {
    id: 'BEL_CON',
    c: '#8d77a3',
    f: 'Neutrale',
    l: (s) => (s >= 6 ? 'Congo Belga (Sforzo Bellico Alleato a fianco di Londra)' : 'Congo Belga (Congo Belge)'),
    shortName: 'Congo Belga',
    leader: 'Pierre Ryckmans (Gov. Gen.)',
    capital: 'Léopoldville',
    tier: 'colony',
    overlordCode: 'BEL',
    aliases: ['BELGIAN_CONGO', 'CONGO_BELGA', 'CONGO_BELGE'],
    isSubject: true,
  },
  CONGO_FREE: {
    id: 'CONGO_FREE',
    c: '#2d5a9e',
    f: 'Neutrale',
    l: () => 'Stato Libero del Congo (État Indépendant du Congo — Dominio Personale di Re Leopoldo II)',
    shortName: 'Stato Libero del Congo',
    leader: 'Re Leopoldo II (Sovrano Personale · Unione Personale col Belgio)',
    capital: 'Boma',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CFS', 'CONGO_FREE_STATE', 'ETAT_INDEPENDANT_DU_CONGO', 'STATO_LIBERO_DEL_CONGO'],
    isSubject: false,
  },
  DANZIG: {
    id: 'DANZIG',
    c: '#c9b784',
    f: 'Neutrale',
    l: () => 'Città Libera di Danzica (Freie Stadt Danzig)',
    shortName: 'Danzica',
    leader: 'Arthur Greiser / Alto Commissario SDN',
    capital: 'Danzig',
    tier: 'international',
    overlordCode: null,
    aliases: ['DANZICA', 'GDANSK', 'FREIE STADT DANZIG'],
    isSubject: false,
  },
  TANGER: {
    id: 'TANGER',
    c: '#b82a2a', // Rosso imperiale chérifien conforme alla bandiera ufficiale della Zona Internazionale
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 18
        ? 'Zona Internazionale di Tangeri (Amministrazione Internazionale Restaurata)'
        : s !== undefined && s >= 6
        ? 'Tánger (Zona Ocupada por España — 14 de junio de 1940)'
        : 'Zona Internazionale di Tangeri (Zone Internationale de Tanger)',
    shortName: 'Tangeri',
    leader: 'Comité de Contrôle International / Administrateur (Statut de 1923)',
    capital: 'Tanger',
    tier: 'international',
    overlordCode: null,
    aliases: [
      'TANGER',
      'TANGIER',
      'TANGERI',
      'ZONE INTERNATIONALE DE TANGER',
      'ZONA INTERNACIONAL DE TANGER',
      'TANGIER INTERNATIONAL ZONE',
      'INT_TANGER',
    ],
    isSubject: false,
  },
  SMR: {
    id: 'SMR',
    c: '#5c94b8',
    f: 'Neutrale',
    l: (s) =>
      s && s >= 22
        ? 'Serenissima Repubblica di San Marino (Comitato della Libertà — Elezioni 1949)'
        : s && s >= 18
        ? 'Serenissima Repubblica di San Marino (Governo Comitato della Libertà)'
        : 'Serenissima Repubblica di San Marino',
    shortName: 'San Marino',
    leader: 'Capitani Reggenti · Gino Giacomini / Comitato della Libertà (1945–1949)',
    capital: 'Città di San Marino',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SM', 'SMR', 'SAN MARINO', 'SAN_MARINO'],
    isSubject: false,
  },
  VAT: {
    id: 'VAT',
    c: '#dfc846',
    f: 'Neutrale',
    l: (s) =>
      s && s >= 21
        ? 'Stato della Città del Vaticano (Papa Pio XII · Anno Santo & Guerra Fredda)'
        : s && s >= 3
        ? 'Stato della Città del Vaticano (Pio XII)'
        : 'Stato della Città del Vaticano (Pio XI)',
    shortName: 'Vaticano',
    leader: 'Papa Pio XI (1922-1939) / Papa Pio XII (1939-1958)',
    capital: 'Città del Vaticano',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['VA', 'VAT', 'VATICAN', 'VATICANO', 'VATICAN_CITY', 'HOLY_SEE'],
    isSubject: false,
  },
  AND: {
    id: 'AND',
    c: '#caa048',
    f: 'Neutrale',
    l: (s) =>
      s && s >= 19
        ? 'Principato d\'Andorra (Coprincipi Vescovo Iglesias & Pres. Vincent Auriol)'
        : 'Principato d\'Andorra (Coprincipato Sovrano dei Pirenei)',
    shortName: 'Andorra',
    leader: 'Vescovo R. Iglesias i Navarri & Pres. V. Auriol (dal 1947) · Sìndic F. Cairat',
    capital: 'Andorra la Vella',
    tier: 'condominium',
    overlordCode: null,
    aliases: ['AD', 'AND', 'ANDORRA', 'PRINCIPATO D\'ANDORRA', 'PRINCIPAT D\'ANDORRA'],
    isSubject: false,
  },
  LIE: {
    id: 'LIE',
    c: '#1a3c75',
    f: 'Neutrale',
    l: (s) =>
      s && s >= 19
        ? 'Fürstentum Liechtenstein (Principe Franz Josef II · Governo Alexander Frick)'
        : s && s >= 2
        ? 'Fürstentum Liechtenstein (Principe Franz Josef II)'
        : 'Fürstentum Liechtenstein (Principe Franz I)',
    shortName: 'Liechtenstein',
    leader: 'Principe Franz Josef II (dal 1938) · J. Hoop (fino al 1945) / A. Frick (dal 1945)',
    capital: 'Vaduz',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LI', 'LIE', 'LIECHTENSTEIN', 'PRINCIPATO DEL LIECHTENSTEIN', 'FUERSTENTUM_LIECHTENSTEIN', 'FÜRSTENTUM LIECHTENSTEIN'],
    isSubject: false,
  },
  MCO: {
    id: 'MCO',
    c: '#ce1126',
    f: 'Neutrale',
    l: (s) =>
      s && s >= 23
        ? 'Principauté de Monaco (Principe Ranieri III Grimaldi)'
        : s && s >= 16
        ? 'Principauté de Monaco (Luigi II Grimaldi — Sovranità Restaurata)'
        : s && s >= 11
        ? 'Principauté de Monaco (Occupazione Militare)'
        : 'Principauté de Monaco (Luigi II Grimaldi)',
    shortName: 'Monaco',
    leader: 'Principe Luigi II (fino al 9 mag 1949) · Principe Ranieri III (dal 9 mag 1949)',
    capital: 'Monaco',
    tier: 'protectorate',
    overlordCode: null,
    aliases: ['MC', 'MCO', 'MONACO', 'PRINCIPATO DI MONACO', 'PRINCIPAUTÉ DE MONACO', 'PRINCIPAUTE DE MONACO'],
    isSubject: false,
  },

  // ==========================================
  // MEDIO ORIENTE & ASIA
  // ==========================================
  TUR: {
    id: 'TUR',
    c: '#4d6955',
    f: 'Neutrale',
    l: () => 'Repubblica di Turchia',
    shortName: 'Turchia',
    leader: 'Mustafa Kemal Atatürk / İsmet İnönü',
    capital: 'Ankara',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TR', 'TUR', 'TURCHIA', 'TURKEY'],
    isSubject: false,
  },
  IRN: {
    id: 'IRN',
    c: '#7a8f61',
    f: 'Neutrale',
    l: (s) =>
      s >= 20
        ? "Stato Imperiale dell'Iran (Rifiuto Concessioni Sovietiche & Sovranità)"
        : s >= 19
        ? "Stato Imperiale dell'Iran (Sovranità Restaurata — Mohammad Reza Pahlavi)"
        : s >= 9
        ? "Stato Imperiale dell'Iran (Corridoio Persiano Anglo-Sovietico — Mohammad Reza Pahlavi)"
        : "Impero dell'Iran (Persia)",
    shortName: 'Iran',
    leader: 'Reza Shah Pahlavi',
    capital: 'Tehran',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['IR', 'IRN', 'IRAN', 'PERSIA', 'PER_IR'],
    isSubject: false,
  },
  SAU: {
    id: 'SAU',
    c: '#36663b',
    f: 'Neutrale',
    l: () => 'Regno dell\'Arabia Saudita',
    shortName: 'Arabia Saudita',
    leader: 'Re Abdulaziz Al Saud (Ibn Saud)',
    capital: 'Riyadh',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SA', 'SAU', 'ARABIA SAUDITA', 'SAUDI ARABIA', 'REGNO DELL\'ARABIA SAUDITA'],
    isSubject: false,
  },
  YEM: {
    id: 'YEM',
    c: '#6c8c3e',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 67
        ? 'Repubblica dello Yemen (Riunificazione 22 Maggio 1990 · YAR + YMD · Capitale Politica Sana\'a / Economica Aden)'
        : s !== undefined && s >= 19
          ? 'Regno Mutawakkilita dello Yemen (Membro ONU)'
          : 'Regno Mutawakkilita dello Yemen',
    shortName: 'Yemen',
    leader: 'Imam Yahya Muhammad Hamid ed-Din',
    capital: 'Sana\'a',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['YE', 'YEM', 'YEMEN'],
    isSubject: false,
  },
  AFG: {
    id: 'AFG',
    c: '#6b8c73',
    f: 'Neutrale',
    l: () => 'Regno dell\'Afghanistan',
    shortName: 'Afghanistan',
    leader: 'Re Mohammed Zahir Shah',
    capital: 'Kabul',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AF', 'AFG', 'AFGHANISTAN', 'REGNO DELL\'AFGHANISTAN'],
    isSubject: false,
  },
  TIB: {
    id: 'TIB',
    c: '#a37d6a',
    f: 'Neutrale',
    l: () => 'Tibet (Stato Teocratico Indipendente)',
    shortName: 'Tibet',
    leader: 'Reggenza del 14° Dalai Lama',
    capital: 'Lhasa',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TIBET'],
    isSubject: false,
  },
  NEP: {
    id: 'NEP',
    c: '#9c524b',
    f: 'Neutrale',
    l: () => 'Regno del Nepal (Dinastia Shah / Primi Ministri Rana)',
    shortName: 'Nepal',
    leader: 'Re Tribhuvan / Maharaja Juddha Shumsher Rana',
    capital: 'Kathmandu',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NP', 'NPL', 'NEP', 'NEPAL'],
    isSubject: false,
  },
  BHU: {
    id: 'BHU',
    c: '#cf8838',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Regno del Bhutan (Riforma Araldica Bandiera Arancione-Zafferano 1969 · Jigme Dorji Wangchuck)'
        : 'Regno del Bhutan (Dinastia Wangchuck)',
    shortName: 'Bhutan',
    leader: 'Druk Gyalpo Jigme Wangchuck',
    capital: 'Punakha / Thimphu',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BT', 'BTN', 'BHU', 'BHUTAN'],
    isSubject: false,
  },
  SIA: {
    id: 'SIA',
    c: '#9e7b57',
    f: 'Neutrale',
    l: (s) =>
      s >= 53
        ? 'Regno di Thailandia (Giunta Militare Amm. Sangad Chaloryu — Golpe 6 Ott 1976)'
        : s >= 9
        ? 'Regno di Thailandia (Alleanza Militare con il Giappone del 21 Dicembre 1941 — Phibunsongkhram)'
        : 'Regno del Siam (Thailandia)',
    shortName: 'Siam / Thailandia',
    leader: 'Plaek Phibunsongkhram',
    capital: 'Bangkok',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TH', 'THA', 'SIA', 'SIAM', 'THAILAND', 'THAILANDIA'],
    isSubject: false,
  },
  HAT: {
    id: 'HAT',
    c: '#5c7a6e',
    f: 'Neutrale',
    l: (s) => (s >= 4 ? 'Provincia di Hatay (Turchia)' : 'Stato di Hatay (Repubblica di Hatay)'),
    shortName: 'Hatay',
    leader: 'Tayfur Sökmen (Pres.) / Abdurrahman Melek (P.M.)',
    capital: 'Antakya (Antiochia)',
    tier: 'autonomous',
    overlordCode: null, // Annesso alla Turchia allo step 4
    aliases: ['HATAY', 'STATO DI HATAY'],
    isSubject: false,
  },

  // ==========================================
  // AFRICA
  // ==========================================
  ETH: {
    id: 'ETH',
    c: '#2d7a4d',
    f: 'Neutrale',
    l: (s) => (s >= 19 ? 'Impero d\'Etiopia (Sovranità Restaurata — Hailé Selassié I)' : s >= 8 ? 'Impero d\'Etiopia Restaurato (Liberazione Alleata)' : s >= 1 ? 'Africa Orientale Italiana (AOI — Etiopia)' : 'Impero d\'Etiopia (Abissinia)'),
    shortName: 'Etiopia',
    leader: 'Hailé Selassié I (Negus Neghesti)',
    capital: 'Addis Abeba',
    tier: 'sovereign', // Diviene parte dell'AOI (colonia) dallo step 1
    overlordCode: null,
    aliases: ['ET', 'ETH', 'ETHIOPIA', 'ABYSSINIA', 'ABISSINIA', 'ETIOPIA', 'IMPERO D\'ETIOPIA'],
    isSubject: false,
  },
  AUSSA: {
    id: 'AUSSA',
    c: '#4e8a5c',
    f: 'Neutrale',
    l: () => "Sultanato dell'Aussa (Awsa — Tributario Semi-Indipendente dell'Impero d'Etiopia)",
    shortName: "Sultanato dell'Aussa",
    leader: 'Sultano Mahammad Yayyo (Dinastia Mudaito)',
    capital: 'Asaita (Awsa)',
    tier: 'autonomous',
    overlordCode: 'ETH',
    aliases: [
      'AUSSA',
      'AWSA',
      'AWSI_RASU',
      'SULTANATO_DELL_AUSSA',
      "SULTANATO DELL'AUSSA",
      'SULTANATE_OF_AUSSA',
      'SULTANATE OF AUSSA',
    ],
    isSubject: true,
  },
  LBR: {
    id: 'LBR',
    c: '#547299',
    f: 'Neutrale',
    l: () => 'Repubblica di Liberia',
    shortName: 'Liberia',
    leader: 'Edwin Barclay',
    capital: 'Monrovia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LR', 'LIB', 'LBR', 'LIBERIA', 'REPUBBLICA DI LIBERIA', 'REPUBLIC OF LIBERIA'],
    isSubject: false,
  },

  // ==========================================
  // AMERICHE (AMERICA LATINA E CENTRALE)
  // ==========================================
  BRA: {
    id: 'BRA',
    c: '#4c8a5a',
    f: 'Neutrale',
    l: (s) => (s && s >= 10 ? 'Stati Uniti del Brasile (Belligerante Alleato — Dichiarazione di Guerra all\'Asse, 22 Agosto 1942)' : 'Stati Uniti del Brasile (Estado Novo)'),
    shortName: 'Brasile',
    leader: 'Getúlio Vargas',
    capital: 'Rio de Janeiro',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BR', 'BRA', 'BRAZIL', 'BRASILE', 'STATI UNITI DEL BRASILE', 'ESTADO NOVO'],
    isSubject: false,
  },
  ARG: {
    id: 'ARG',
    c: '#5b94b5',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 53
        ? 'Repubblica Argentina (Giunta Militare Gen. Jorge Rafael Videla · Golpe 24 Mar 1976)'
        : 'Repubblica Argentina (Decennio Infame)',
    shortName: 'Argentina',
    leader: 'Agustín Pedro Justo / Roberto Marcelino Ortiz',
    capital: 'Buenos Aires',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AR', 'ARG', 'ARGENTINA', 'REPUBBLICA ARGENTINA'],
    isSubject: false,
  },
  MEX: {
    id: 'MEX',
    c: '#407353',
    f: 'Neutrale',
    l: (s) => (s && s >= 10 ? 'Stati Uniti Messicani (Belligerante Alleato — Dichiarazione di Guerra all\'Asse, 22 Maggio 1942)' : s && s >= 1 ? 'Stati Uniti Messicani (Nazionalizzazione Petrolifera PEMEX)' : 'Stati Uniti Messicani (Presidenza Cárdenas)'),
    shortName: 'Messico',
    leader: 'Gen. Lázaro Cárdenas (1934-1940) / Gen. Manuel Ávila Camacho (1940)',
    capital: 'Ciudad de México',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MX', 'MEX', 'MEXICO', 'MESSICO', 'STATI UNITI MESSICANI', 'ESTADOS UNIDOS MEXICANOS'],
    isSubject: false,
  },
  CHL: {
    id: 'CHL',
    c: '#b55b5b',
    f: 'Neutrale',
    l: () => 'Repubblica del Cile',
    shortName: 'Cile',
    leader: 'Pedro Aguirre Cerda',
    capital: 'Santiago',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CL', 'CHL', 'CHILE', 'CILE', 'REPUBBLICA DEL CILE'],
    isSubject: false,
  },
  PRU: {
    id: 'PRU',
    c: '#b58f5b',
    f: 'Neutrale',
    l: () => 'Repubblica Peruviana',
    shortName: 'Perù',
    leader: 'Óscar R. Benavides / Manuel Prado Ugarteche',
    capital: 'Lima',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PE', 'PER', 'PRU', 'PERU', 'PERÙ', 'REPUBBLICA PERUVIANA', 'REPUBLIC OF PERU'],
    isSubject: false,
  },
  COL: {
    id: 'COL',
    c: '#b5a95b',
    f: 'Neutrale',
    l: () => 'Repubblica di Colombia',
    shortName: 'Colombia',
    leader: 'Alfonso López Pumarejo / Eduardo Santos',
    capital: 'Bogotá',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CO', 'COL', 'COLOMBIA', 'REPUBBLICA DI COLOMBIA'],
    isSubject: false,
  },
  VEN: {
    id: 'VEN',
    c: '#a3b55b',
    f: 'Neutrale',
    l: () => 'Stati Uniti del Venezuela',
    shortName: 'Venezuela',
    leader: 'Eleazar López Contreras',
    capital: 'Caracas',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['VE', 'VEN', 'VENEZUELA', 'STATI UNITI DEL VENEZUELA'],
    isSubject: false,
  },
  ECU: {
    id: 'ECU',
    c: '#b59e5b',
    f: 'Neutrale',
    l: () => 'Repubblica dell\'Ecuador',
    shortName: 'Ecuador',
    leader: 'Federico Páez (1935-37) / Gen. Alberto Enríquez Gallo (1937-38) / Carlos Arroyo del Río (1940)',
    capital: 'Quito',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['EC', 'ECU', 'ECUADOR', 'REPUBBLICA DELL\'ECUADOR'],
    isSubject: false,
  },
  BOL: {
    id: 'BOL',
    c: '#86b55b',
    f: 'Neutrale',
    l: () => 'Repubblica di Bolivia',
    shortName: 'Bolivia',
    leader: 'Col. David Toro (1936-37) / Ten. Col. Germán Busch (1937-39) / Gen. Carlos Quintanilla (1939-40) / Gen. Enrique Peñaranda (1940)',
    capital: 'La Paz / Sucre',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BO', 'BOL', 'BOLIVIA', 'REPUBBLICA DI BOLIVIA'],
    isSubject: false,
  },
  PAR: {
    id: 'PAR',
    c: '#5bb58f',
    f: 'Neutrale',
    l: () => 'Repubblica del Paraguay',
    shortName: 'Paraguay',
    leader: 'Col. Rafael Franco (1936-37) / Félix Paiva (1937-39) / Mar. José Félix Estigarribia (1939-40) / Gen. Higinio Morínigo (1940)',
    capital: 'Asunción',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PY', 'PRY', 'PAR', 'PARAGUAY', 'REPUBBLICA DEL PARAGUAY'],
    isSubject: false,
  },
  URU: {
    id: 'URU',
    c: '#ded4be',
    f: 'Neutrale',
    l: () => 'Repubblica Orientale dell\'Uruguay',
    shortName: 'Uruguay',
    leader: 'Gabriel Terra (1931-1938) / Gen. Alfredo Baldomir (1938-1943)',
    capital: 'Montevideo',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UY', 'URY', 'URU', 'URUGUAY'],
    isSubject: false,
  },
  GTM: {
    id: 'GTM',
    c: '#4e8779',
    f: 'Neutrale',
    l: () => 'Repubblica del Guatemala (Regime di Jorge Ubico)',
    shortName: 'Guatemala',
    leader: 'Generale Jorge Ubico (1931-1944)',
    capital: 'Ciudad de Guatemala',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GT', 'GTM', 'GUATEMALA', 'REPUBBLICA DEL GUATEMALA', 'REPÚBLICA DE GUATEMALA'],
    isSubject: false,
  },
  SLV: {
    id: 'SLV',
    c: '#4a789c',
    f: 'Neutrale',
    l: () => 'Repubblica di El Salvador (Martiniato)',
    shortName: 'El Salvador',
    leader: 'Generale Maximiliano Hernández Martínez (1931-1944)',
    capital: 'San Salvador',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SV', 'SLV', 'EL SALVADOR', 'REPUBBLICA DI EL SALVADOR', 'REPÚBLICA DE EL SALVADOR'],
    isSubject: false,
  },
  HND: {
    id: 'HND',
    c: '#5e8a75',
    f: 'Neutrale',
    l: () => 'Repubblica dell\'Honduras (El Cariato)',
    shortName: 'Honduras',
    leader: 'Generale Tiburcio Carías Andino (1933-1949)',
    capital: 'Tegucigalpa',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HN', 'HND', 'HONDURAS', 'REPUBBLICA DELL\'HONDURAS', 'REPÚBLICA DE HONDURAS'],
    isSubject: false,
  },
  NIC: {
    id: 'NIC',
    c: '#7a9c82',
    f: 'Neutrale',
    l: () => 'Repubblica del Nicaragua (Regime di Anastasio Somoza)',
    shortName: 'Nicaragua',
    leader: 'Generale Anastasio Somoza García (1937-1956)',
    capital: 'Managua',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NI', 'NIC', 'NICARAGUA', 'REPUBBLICA DEL NICARAGUA', 'REPÚBLICA DE NICARAGUA'],
    isSubject: false,
  },
  CRI: {
    id: 'CRI',
    c: '#94826b',
    f: 'Neutrale',
    l: (s) => (s >= 6 ? 'Repubblica di Costa Rica (Presidenza Calderón Guardia)' : 'Repubblica di Costa Rica (Presidenza Cortés Castro)'),
    shortName: 'Costa Rica',
    leader: 'León Cortés Castro (1936-1940) / Rafael Ángel Calderón Guardia (1940)',
    capital: 'San José',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CR', 'CRI', 'COSTA RICA', 'REPUBBLICA DI COSTA RICA', 'REPÚBLICA DE COSTA RICA'],
    isSubject: false,
  },
  PAN: {
    id: 'PAN',
    c: '#8c6b7d',
    f: 'Neutrale',
    l: (s) => (s >= 6 ? 'Repubblica di Panama (Presidenza Arnulfo Arias)' : 'Repubblica di Panama (Trattato Hull-Alfaro)'),
    shortName: 'Panama',
    leader: 'Juan Demóstenes Arosemena (1936-1939) / Augusto S. Boyd (1939-1940) / Arnulfo Arias Madrid (1940)',
    capital: 'Ciudad de Panamá',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PA', 'PAN', 'PANAMA', 'REPUBBLICA DI PANAMA', 'REPÚBLICA DE PANAMÁ'],
    isSubject: false,
  },
  CUB: {
    id: 'CUB',
    c: '#6b7e9c',
    f: 'Neutrale',
    l: (s) => (s >= 6 ? 'Repubblica di Cuba (Costituzione Democratica del 1940)' : 'Repubblica di Cuba (Presidenza Laredo Brú / Batista)'),
    shortName: 'Cuba',
    leader: 'Federico Laredo Brú (1936-1940) / Col. Fulgencio Batista (1940)',
    capital: 'La Habana',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CU', 'CUB', 'CUBA', 'REPUBBLICA DI CUBA', 'REPÚBLICA DE CUBA'],
    isSubject: false,
  },
  M26_7: {
    id: 'M26_7',
    c: '#c82829',
    f: 'Neutrale',
    l: () => 'Esercito Ribelle — Movimiento 26 de Julio (M-26-7 · Oriente & Las Villas)',
    shortName: 'M-26-7 (Ribelli)',
    leader: 'Fidel Castro · Raúl Castro · Ernesto "Che" Guevara · Camilo Cienfuegos',
    capital: 'La Plata (Sierra Maestra) / Territori Liberati (Oriente & Las Villas)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['M26_7', 'M_26_7', 'M267', 'EJERCITO_REBELDE', 'MOVIMIENTO_26_DE_JULIO'],
    isSubject: false,
  },
  DOM: {
    id: 'DOM',
    c: '#9c6b6b',
    f: 'Neutrale',
    l: () => 'Repubblica Dominicana (Era di Trujillo)',
    shortName: 'Repubblica Dominicana',
    leader: 'Generalissimo Rafael Leónidas Trujillo (1930-1938) / Jacinto Peynado (1938-1940)',
    capital: 'Ciudad Trujillo (Santo Domingo)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DO', 'DOM', 'REPUBBLICA DOMINICANA', 'DOMINICAN REPUBLIC', 'CIUDAD TRUJILLO'],
    isSubject: false,
  },
  HAI: {
    id: 'HAI',
    c: '#7d6b9c',
    f: 'Neutrale',
    l: () => 'Repubblica di Haiti (Presidenza Sténio Vincent)',
    shortName: 'Haiti',
    leader: 'Sténio Vincent (1930-1941)',
    capital: 'Port-au-Prince',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HT', 'HTI', 'HAI', 'HAITI', 'REPUBBLICA DI HAITI', 'RÉPUBLIQUE D\'HAÏTI'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI E FEDERAZIONI DEL 1948 (STEP 21 — 30 GIUGNO 1948)
  // ==========================================
  BUR: {
    id: 'BUR',
    c: '#b55346',
    f: 'Neutrale',
    l: () => 'Unione della Birmania (Repubblica Sovrana Indipendente — 4 Gennaio 1948)',
    shortName: 'Birmania',
    leader: 'Presidente Sao Shwe Thaik · Primo Ministro U Nu (AFPFL)',
    capital: 'Rangoon (Yangon)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MM', 'MMR', 'BURMA', 'BIRMANIA', 'UNION OF BURMA', 'UNIONE DELLA BIRMANIA', 'MYANMAR'],
    isSubject: false,
  },
  CEY: {
    id: 'CEY',
    c: '#8f473b',
    f: 'Alleati',
    l: () => 'Dominion di Ceylon (Reame Indipendente del Commonwealth — 4 Febbraio 1948)',
    shortName: 'Ceylon',
    leader: 'Re Giorgio VI · Gov.-Gen. Sir Henry Monck-Mason Moore · Primo Ministro D.S. Senanayake',
    capital: 'Colombo',
    tier: 'dominion',
    overlordCode: 'UK',
    aliases: ['LK', 'LKA', 'CEYLON', 'DOMINION OF CEYLON', 'DOMINION DI CEYLON', 'SRI LANKA'],
    isSubject: true,
  },
  ISR: {
    id: 'ISR',
    c: '#2b6cb0',
    f: 'Neutrale',
    l: () => 'Stato di Israele (Medinat Yisrael — Proclamazione del 14 Maggio 1948 & Prima Tregua ONU)',
    shortName: 'Israele',
    leader: 'Presidente del Consiglio Provvisorio Chaim Weizmann · Primo Ministro e Min. Difesa David Ben-Gurion',
    capital: 'Tel Aviv (Sede del Governo Provvisorio) / Gerusalemme Ovest',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['IL', 'ISR', 'ISRAEL', 'ISRAELE', 'STATE OF ISRAEL', 'STATO DI ISRAELE', 'MEDINAT YISRAEL'],
    isSubject: false,
  },
  PAS: {
    id: 'PAS',
    c: '#3c7a57',
    f: 'Alleati',
    l: () => 'Stato di Pasundan (Negara Pasundan — Stato Federale BFO sotto Tutela Olandese, 24 Aprile 1948)',
    shortName: 'Pasundan',
    leader: 'Wali Negara Raden Adipati Aria Muharam Wiranatakusumah V · P.M. Adil Poeradiredja',
    capital: 'Bandung (Giava Occidentale)',
    tier: 'protectorate',
    overlordCode: 'HOL',
    aliases: ['PAS', 'PASUNDAN', 'NEGARA PASUNDAN', 'NEGARA_PASUNDAN', 'STATE OF PASUNDAN', 'STATO DI PASUNDAN'],
    isSubject: true,
  },
  MAD: {
    id: 'MAD',
    c: '#4c8c64',
    f: 'Alleati',
    l: () => 'Stato di Madura (Negara Madura — Stato Federale BFO sotto Tutela Olandese, 20 Febbraio 1948)',
    shortName: 'Madura',
    leader: 'Wali Negara Raden Ario Tumenggung Tjakraningrat XII',
    capital: 'Pamekasan (Madura)',
    tier: 'protectorate',
    overlordCode: 'HOL',
    aliases: ['MAD', 'MADURA', 'NEGARA MADURA', 'NEGARA_MADURA', 'STATE OF MADURA', 'STATO DI MADURA'],
    isSubject: true,
  },
  MAL: {
    id: 'MAL',
    c: '#b85d55',
    f: 'Alleati',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Malaysia (Stato d\'Emergenza 13 Maggio 1969 · Consiglio Operativo Nazionale MAGERAN)'
        : s !== undefined && s >= 25
        ? 'Federazione della Malesia (Persekutuan Tanah Melayu — Bandiera a 11 Strisce del 26 Maggio 1950 & Piano Briggs)'
        : 'Federazione della Malesia (Persekutuan Tanah Melayu — 1° Febbraio 1948 & Emergenza Malese)',
    shortName: 'Federazione della Malesia',
    leader: 'Alto Commissario Britannico Sir Edward Gent · Sultani Malesi & UMNO (Dato\' Onn Jaafar)',
    capital: 'Kuala Lumpur',
    tier: 'protectorate',
    overlordCode: 'UK',
    aliases: ['MAL', 'MYS', 'FOM', 'MALAYSIA', 'FEDERATION OF MALAYA', 'FEDERATION OF MALAYSIA', 'FEDERAZIONE DELLA MALESIA', 'FEDERAZIONE DELLA MALAYSIA', 'PERSEKUTUAN TANAH MELAYU'],
    isSubject: true,
  },
  AFIS: {
    id: 'AFIS',
    c: '#4a90bc',
    f: 'Alleati',
    l: (s) =>
      s >= 31
        ? 'Amministrazione Fiduciaria Italiana della Somalia (AFIS — Elezioni Municipali & Bandiera Somala 12 Ott 1954)'
        : s >= 30
        ? 'Amministrazione Fiduciaria Italiana della Somalia (AFIS — Amministratore Enrico Martino, Mandato ONU 1950–1960)'
        : 'Amministrazione Fiduciaria Italiana della Somalia (AFIS — Mandato ONU 1950–1960)',
    shortName: 'Somalia (AFIS / Italia-ONU)',
    leader: 'Amministratore Giovanni Fornari (dal 1° apr 1950 – 1953) / Enrico Martino (dal set 1953) · Tutela ONU & Repubblica Italiana',
    capital: 'Mogadiscio',
    tier: 'colony',
    overlordCode: 'ITA',
    aliases: ['AFIS', 'SOM_AFIS', 'TRUST_TERRITORY_OF_SOMALILAND', 'AMMINISTRAZIONE_FIDUCIARIA_ITALIANA_DELLA_SOMALIA'],
    isSubject: true,
  },
  RMS: {
    id: 'RMS',
    c: '#d35400',
    f: 'Neutrale',
    l: () => 'Repubblica delle Molucche Meridionali (Republik Maluku Selatan / RMS — Insurrezione Secessionista ad Ambon, 25 Aprile 1950)',
    shortName: 'Molucche Meridionali (RMS)',
    leader: 'Presidente J.H. Manuhutu · Primo Ministro Chris Soumokil (25 apr 1950)',
    capital: 'Ambon',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['RMS', 'REPUBLIK_MALUKU_SELATAN', 'SOUTH_MOLUCCAS', 'MOLUCCHE_MERIDIONALI'],
    isSubject: false,
  },
  NIT: {
    id: 'NIT',
    c: '#26a69a',
    f: 'Neutrale',
    l: () => "Stato dell'Indonesia Orientale (Negara Indonesia Timur — Componente Federata degli Stati Uniti d'Indonesia)",
    shortName: 'Indonesia Orientale (NIT)',
    leader: 'Presidente Tjokorda Gde Raka Soekawati · Capitale Makassar',
    capital: 'Makassar',
    tier: 'autonomous',
    overlordCode: 'IDN',
    aliases: ['NIT', 'NEGARA_INDONESIA_TIMUR', 'STATE_OF_EAST_INDONESIA'],
    isSubject: true,
  },
  ROK: {
    id: 'ROK',
    c: '#3c6ca8',
    f: 'Alleati',
    l: () => 'Repubblica di Corea (Corea del Sud — Proclamazione del 15 Agosto 1948)',
    shortName: 'Corea del Sud (ROK)',
    leader: 'Presidente Syngman Rhee · Primo Ministro Lee Beom-seok',
    capital: 'Seoul (Seul)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ROK', 'KR', 'KOR', 'SOUTH KOREA', 'COREA DEL SUD', 'REPUBLIC OF KOREA', 'REPUBBLICA DI COREA', 'DAEHAN MINGUK'],
    isSubject: false,
  },
  PRK: {
    id: 'PRK',
    c: '#b83c3c',
    f: 'Comintern',
    l: () => 'Repubblica Popolare Democratica di Corea (Corea del Nord — Proclamazione del 9 Settembre 1948)',
    shortName: 'Corea del Nord (RPDC)',
    leader: 'Premier Kim Il-sung · Presidente del Presidium Kim Tu-bong',
    capital: 'Pyongyang',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PRK', 'KP', 'DPRK', 'RPDC', 'NORTH KOREA', 'COREA DEL NORD', 'REPUBBLICA POPOLARE DEMOCRATICA DI COREA'],
    isSubject: false,
  },
  APG: {
    id: 'APG',
    c: '#2e6b4f',
    f: 'Neutrale',
    l: () => 'Governo di Tutto-Palestina (Striscia di Gaza — Protettorato Militare Egiziano, 22 Settembre 1948)',
    shortName: 'Tutto-Palestina (Gaza)',
    leader: 'Presidente Amin al-Husseini · Primo Ministro Ahmed Hilmi Pasha (Protezione Militare Egiziana)',
    capital: 'Gaza',
    tier: 'protectorate',
    overlordCode: 'EGY',
    aliases: ['APG', 'ALL-PALESTINE', 'ALL_PALESTINE', 'TUTTO-PALESTINA', 'GOVERNO DI TUTTO-PALESTINA', 'GAZA PROTECTORATE'],
    isSubject: true,
  },
  NSS: {
    id: 'NSS',
    c: '#c99642',
    f: 'Alleati',
    l: () => 'Stato di Sumatra Meridionale (Negara Sumatera Selatan — 30 Agosto 1948)',
    shortName: 'Sumatra Meridionale (NSS)',
    leader: 'Wali Negara Abdul Malik · Governo Federale Provvisorio delle Indie Olandesi',
    capital: 'Palembang',
    tier: 'protectorate',
    overlordCode: 'HOL',
    aliases: ['NSS', 'NEGARA SUMATERA SELATAN', 'NEGARA_SUMATERA_SELATAN', 'SOUTH SUMATRA', 'STATO DI SUMATRA MERIDIONALE'],
    isSubject: true,
  },
  NJT: {
    id: 'NJT',
    c: '#d1b24f',
    f: 'Alleati',
    l: () => 'Stato di Giava Orientale (Negara Jawa Timur — 26 Novembre 1948)',
    shortName: 'Giava Orientale (NJT)',
    leader: 'Wali Negara Raden Tumenggung Kusumonegoro · Governo Federale Provvisorio delle Indie Olandesi',
    capital: 'Surabaya (Soerabaja)',
    tier: 'protectorate',
    overlordCode: 'HOL',
    aliases: ['NJT', 'NEGARA JAWA TIMUR', 'NEGARA_JAWA_TIMUR', 'EAST JAVA', 'STATO DI GIAVA ORIENTALE'],
    isSubject: true,
  },
  BRD: {
    id: 'BRD',
    c: '#268073',
    f: 'Alleati',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica Federale Tedesca (RFT / BRD — Cancelliere Willy Brandt dal 21 Ott 1969 · Ostpolitik)'
        : 'Repubblica Federale Tedesca (RFT / BRD — Legge Fondamentale del 23 Maggio 1949)',
    shortName: 'Germania Ovest (RFT)',
    leader: 'Konrad Adenauer (Pres. Cons. Parlamentare · Pre-Elezioni 14 Ago) · Governatori Militari Alleati (McCloy / Robertson / Kœnig)',
    capital: 'Bonn (Capitale Provvisoria)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['BRD', 'RFT', 'FRG', 'WEST_GERMANY', 'GERMANIA_OVEST', 'BUNDESREPUBLIK_DEUTSCHLAND', 'TRIZONA'],
    isSubject: false,
  },
  SVN: {
    id: 'SVN',
    c: '#d9a441',
    f: 'Alleati',
    l: (s) =>
      s >= 52
        ? 'Repubblica del Vietnam del Sud — Governo Rivoluzionario Provvisorio (GRP · Dal 30 Apr 1975)'
        : "Stato del Vietnam (Quốc gia Việt Nam — Stato Associato nell'Unione Francese, 14 Giugno 1949)",
    shortName: 'Vietnam del Sud',
    leader: 'Bảo Đại / Ngô Đình Diệm (1949–1975) · Governo Rivoluzionario Provvisorio GRP / Huỳnh Tấn Phát (dal 30 Apr 1975)',
    capital: 'Saigon / Città di Ho Chi Minh',
    tier: 'protectorate',
    overlordCode: 'FRA',
    aliases: ['SVN', 'QGVN', 'STATE_OF_VIETNAM', 'STATO_DEL_VIETNAM', 'QUOC_GIA_VIET_NAM', 'BAO_DAI_VIETNAM', 'GRP', 'PRG'],
    isSubject: true,
  },
  DDR: {
    id: 'DDR',
    c: '#8f2e2e',
    f: 'Comintern',
    l: () => 'Repubblica Democratica Tedesca (RDT / DDR — Costituzione del 7 Ottobre 1949)',
    shortName: 'Germania Est (RDT)',
    leader: 'Presidente Wilhelm Pieck · Primo Ministro Otto Grotewohl · Walter Ulbricht (SED) · SKK Gen. V. Čujkov',
    capital: 'Berlino Est (Ost-Berlin)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['DDR', 'RDT', 'GDR', 'EAST_GERMANY', 'GERMANIA_EST', 'DEUTSCHE_DEMOKRATISCHE_REPUBLIK'],
    isSubject: false,
  },
  LAO: {
    id: 'LAO',
    c: '#a84a6b',
    f: 'Alleati',
    l: (s) =>
      s >= 52
        ? 'Repubblica Democratica Popolare del Laos (Pathet Lao — Dal 2 Dicembre 1975)'
        : "Regno del Laos (Stato Associato nell'Unione Francese — Convenzione del 19 Luglio 1949)",
    shortName: 'Laos',
    leader: 'Savang Vatthana (fino al 2 Dic 1975) · Pres. Souphanouvong & PM Kaysone Phomvihane (RDP del Laos)',
    capital: 'Vientiane / Luang Prabang',
    tier: 'protectorate',
    overlordCode: 'FRA',
    aliases: ['LAO', 'LAOS', 'KINGDOM_OF_LAOS', 'REGNO_DEL_LAOS', 'LPDR'],
    isSubject: true,
  },
  CAM: {
    id: 'CAM',
    c: '#4e6fa8',
    f: 'Alleati',
    l: (s) =>
      s >= 53
        ? 'Kampuchea Democratica (Costituzione 5 Gennaio 1976 · Khmer Rossi / Pol Pot)'
        : s >= 52
        ? 'Kampuchea — Regime dei Khmer Rossi / Angkar (Dal 17 Aprile 1975)'
        : "Regno di Cambogia (Stato Associato nell'Unione Francese — Trattato dell'8 Novembre 1949)",
    shortName: 'Cambogia / Kampuchea',
    leader: 'Norodom Sihanouk / Lon Nol (1949–1975) · Pol Pot / Angkar — Khmer Rossi (dal 17 Apr 1975)',
    capital: 'Phnom Penh',
    tier: 'protectorate',
    overlordCode: 'FRA',
    aliases: ['CAM', 'KHM', 'KH', 'CAMBODIA', 'CAMBOGIA', 'KINGDOM_OF_CAMBODIA', 'KAMPUCHEA'],
    isSubject: true,
  },
  LBY: {
    id: 'LBY',
    c: '#239e46',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica Araba Libica (Rivoluzione del 1° Set 1969 — Col. Muʿammar Gheddafi · Bandiera LBY_1969)'
        : 'Regno Unito di Libia (Al-Mamlakah al-Lībiyyah al-Muttaḥidah — Stato Sovrano Federale proclamato il 24 Dicembre 1951: Tripolitania, Cirenaica e Fezzan)',
    shortName: 'Regno Unito di Libia',
    leader: 'Re Idris I al-Senussi · Primo Ministro Mahmud al-Muntasir',
    capital: 'Tripoli & Bengasi (Doppia Capitale Federale)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LBY', 'LY', 'LIBYA', 'LIBIA', 'UNITED_KINGDOM_OF_LIBYA', 'REGNO_UNITO_DI_LIBIA', 'KINGDOM_OF_LIBYA', 'REGNO_DI_LIBIA'],
    isSubject: false,
  },
  FRN: {
    id: 'FRN',
    c: '#3d7699',
    f: 'Alleati',
    l: () => 'Federazione di Rhodesia e Nyasaland (Federazione Centrafricana Britannica — 1° Agosto / 23 Ottobre 1953)',
    shortName: 'Rhodesia e Nyasaland',
    leader: 'Governatore Generale Lord Llewellin · Primo Ministro Federale Sir Godfrey Huggins',
    capital: 'Salisbury (Harare)',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['FRN', 'FRN_1953', 'RHODESIA_NYASALAND', 'FEDERATION_OF_RHODESIA_AND_NYASALAND', 'CENTRAL_AFRICAN_FEDERATION'],
    isSubject: true,
  },
  SUD: {
    id: 'SUD',
    c: '#1f8a4c',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica Democratica del Sudan (Golpe Col. Jaafar Nimeiry 25 Mag 1969 · Bandiera SUD_1956 fino al Mag 1970)'
        : 'Repubblica del Sudan (Jumhūriyyat as-Sūdān — Indipendenza del 1° Gennaio 1956)',
    shortName: 'Sudan',
    leader: 'Commissione Suprema di Sovranità · Primo Ministro Ismail al-Azhari (Gen–Lug 1956) / Abdallah Khalil (dal 5 Lug 1956)',
    capital: 'Khartoum',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SUD', 'SDN', 'SUDAN', 'REPUBLIC_OF_SUDAN', 'REPUBLIC OF SUDAN', 'REPUBBLICA DEL SUDAN'],
    isSubject: false,
  },
  MAR: {
    id: 'MAR',
    c: '#c1272d',
    f: 'Neutrale',
    l: () => 'Impero Sceriffiano del Marocco (Sovranità Ripristinata — 2 Marzo / 7 Aprile / Tangeri 29 Ottobre 1956)',
    shortName: 'Marocco',
    leader: 'Sultano Mohammed V (Sidi Mohammed ben Youssef) · Primo Ministro Mbarek Bekkai',
    capital: 'Rabat',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MAR', 'MA', 'MOR', 'MOROCCO', 'MAROCCO', 'KINGDOM_OF_MOROCCO', 'SHERIFFIAN_EMPIRE'],
    isSubject: false,
  },
  TUN: {
    id: 'TUN',
    c: '#d62828',
    f: 'Neutrale',
    l: () => 'Regno di Tunisia (Al-Mamlakah at-Tūnisiyyah — Indipendenza del 20 Marzo 1956)',
    shortName: 'Tunisia',
    leader: 'Re / Bey Muhammad VIII al-Amin (Lamine Bey) · Primo Ministro Habib Bourguiba',
    capital: 'Tunisi (Tunis)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TUN', 'TN', 'TUNISIA', 'KINGDOM_OF_TUNISIA', 'REGNO_DI_TUNISIA'],
    isSubject: false,
  },
  GHA: {
    id: 'GHA',
    c: '#006b3f',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Seconda Repubblica del Ghana (PM Kofi Abrefa Busia · Set 1969 · Bandiera GHA_1966 Confermata)'
        : 'Dominion del Ghana (Indipendenza e Unione con il Togo Britannico — 6 Marzo 1957)',
    shortName: 'Ghana',
    leader: 'Regina Elisabetta II · Gov.-Gen. Sir Charles Arden-Clarke / Conte di Listowel · Primo Ministro Kwame Nkrumah',
    capital: 'Accra',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GHA', 'GH', 'GHANA', 'DOMINION_OF_GHANA', 'DOMINION OF GHANA', 'DOMINION_DEL_GHANA', 'DOMINION DEL GHANA'],
    isSubject: false,
  },
  UAR: {
    id: 'UAR',
    c: '#c87d55',
    f: 'Neutrale',
    l: () => 'Repubblica Araba Unita (RAU — Unione di Egitto e Siria, 1°/22 Febbraio 1958)',
    shortName: 'Repubblica Araba Unita (RAU)',
    leader: 'Presidente Gamal Abdel Nasser · Vicepresidente Shukri al-Quwatli / Akram al-Hawrani',
    capital: 'Il Cairo (Capitale RAU · Regione Meridionale: Il Cairo / Regione Settentrionale: Damasco)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UAR', 'RAU', 'UNITED_ARAB_REPUBLIC', 'UNITED ARAB REPUBLIC', 'REPUBBLICA_ARABA_UNITA', 'REPUBBLICA ARABA UNITA'],
    isSubject: false,
  },
  GUI: {
    id: 'GUI',
    c: '#2e8b57',
    f: 'Neutrale',
    l: () => 'Repubblica di Guinea (Indipendenza Sovrana — 2 Ottobre 1958)',
    shortName: 'Guinea',
    leader: 'Presidente Ahmed Sékou Touré (PDG-RDA)',
    capital: 'Conakry',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GUI', 'GIN', 'GUINEA', 'REPUBBLICA_DI_GUINEA', 'REPUBBLICA DI GUINEA', 'REPUBLIC_OF_GUINEA', 'GUINEE'],
    isSubject: false,
  },
  WIF: {
    id: 'WIF',
    c: '#2b6cb0',
    f: 'Alleati',
    l: () => 'Federazione delle Indie Occidentali (West Indies Federation — 3 Gennaio 1958)',
    shortName: 'Indie Occidentali (WIF)',
    leader: 'Regina Elisabetta II · Gov.-Gen. Lord Hailes · Primo Ministro Sir Grantley Adams',
    capital: 'Port of Spain (Trinidad)',
    tier: 'colony',
    overlordCode: 'UK',
    aliases: ['WIF', 'WEST_INDIES_FEDERATION', 'WEST INDIES FEDERATION', 'FEDERAZIONE_DELLE_INDIE_OCCIDENTALI', 'FEDERAZIONE DELLE INDIE OCCIDENTALI'],
    isSubject: true,
  },
  CMR: {
    id: 'CMR',
    c: '#1d7a4c',
    f: 'Neutrale',
    l: () => 'Repubblica del Camerun (République du Cameroun — Indipendenza 1° Gennaio 1960)',
    shortName: 'Camerun',
    leader: 'Presidente Ahmadou Ahidjo · Primo Ministro Charles Assalé',
    capital: 'Yaoundé',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CMR', 'CAMEROON', 'CAMERUN', 'REPUBLIC_OF_CAMEROON', 'REPUBBLICA_DEL_CAMERUN'],
    isSubject: false,
  },
  TOG: {
    id: 'TOG',
    c: '#2d8a68',
    f: 'Neutrale',
    l: () => 'Repubblica Togolese (République Togolaise — Indipendenza 27 Aprile 1960)',
    shortName: 'Togo',
    leader: 'Presidente Sylvanus Olympio (CUT)',
    capital: 'Lomé',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TOG', 'TGO', 'TOGO', 'TOGOLESE_REPUBLIC', 'REPUBBLICA_TOGOLESE'],
    isSubject: false,
  },
  MDG: {
    id: 'MDG',
    c: '#3d9970',
    f: 'Neutrale',
    l: () => 'Repubblica Malgascia (République Malgache — Indipendenza 26 Giugno 1960)',
    shortName: 'Madagascar',
    leader: 'Presidente Philibert Tsiranana',
    capital: 'Tananarive (Antananarivo)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MDG', 'MADAGASCAR', 'MALAGASY_REPUBLIC', 'REPUBBLICA_MALGASCIA'],
    isSubject: false,
  },
  COD: {
    id: 'COD',
    c: '#2c6eb5',
    f: 'Neutrale',
    l: (s: number) =>
      s >= 41
        ? 'Repubblica Democratica del Congo (Costituzione di Luluabourg 1° Ago 1964 · Governo Tshombe)'
        : 'Repubblica del Congo (Congo-Léopoldville — Indipendenza 30 Giugno 1960)',
    shortName: 'Congo-Léopoldville',
    leader: 'Presidente Joseph Kasa-Vubu · Col. Joseph-Désiré Mobutu (Collegio Commissari) · PM Patrice Lumumba (dep./detenuto a Thysville)',
    capital: 'Léopoldville',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['COD', 'CONGO_LEOPOLDVILLE', 'CONGO-LEOPOLDVILLE', 'REPUBLIC_OF_THE_CONGO_LEOPOLDVILLE', 'DEMOCRATIC_REPUBLIC_OF_THE_CONGO'],
    isSubject: false,
  },
  KAT: {
    id: 'KAT',
    c: '#d97706',
    f: 'Alleati',
    l: () => 'Stato del Katanga (État du Katanga — Secessione 11 Luglio 1960)',
    shortName: 'Katanga',
    leader: 'Presidente Moïse Tshombe (CONAKAT · Min. Int. Godefroid Munongo)',
    capital: 'Élisabethville',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KAT', 'KATANGA', 'STATE_OF_KATANGA', 'STATO_DEL_KATANGA'],
    isSubject: false,
  },
  SKAS: {
    id: 'SKAS',
    c: '#b45309',
    f: 'Neutrale',
    l: () => 'Stato Minerario del Sud Kasai (État minier du Sud-Kasaï — Secessione 8 Agosto 1960)',
    shortName: 'Sud Kasai',
    leader: 'Presidente Albert Kalonji · Primo Ministro Joseph Ngalula',
    capital: 'Bakwanga',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SKAS', 'SOUTH_KASAI', 'SUD_KASAI', 'MINING_STATE_OF_SOUTH_KASAI'],
    isSubject: false,
  },
  CON_STA: {
    id: 'CON_STA',
    c: '#b91c1c',
    f: 'Comintern',
    l: () => 'Repubblica Libera del Congo (Governo Rivale di Stanleyville — 12 Dicembre 1960)',
    shortName: 'Congo (Stanleyville)',
    leader: 'Vicepremier / Capo Governo Rivale Antoine Gizenga (MNC-Lumumba / PSA)',
    capital: 'Stanleyville',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CON_STA', 'FREE_REPUBLIC_OF_THE_CONGO', 'STANLEYVILLE_GOVERNMENT', 'REPUBBLICA_LIBERA_DEL_CONGO'],
    isSubject: false,
  },
  SOM: {
    id: 'SOM',
    c: '#38bdf8',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 54
        ? "Repubblica Democratica Somala (Guerra dell'Ogaden · 90% Ogaden/Bale · Rottura URSS Nov 1977)"
        : s !== undefined && s >= 46
        ? 'Repubblica Democratica Somala (Golpe Gen. Siad Barre · Consiglio Supremo Rivoluzionario 21 Ott 1969)'
        : 'Repubblica Somala (Unificazione Somaliland Britannico & AFIS — 1° Luglio 1960)',
    shortName: 'Somalia',
    leader: 'Presidente Provv. Aden Abdullah Osman Daar · Primo Ministro Abdirashid Ali Shermarke',
    capital: 'Mogadiscio',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SOM', 'SOMALIA', 'SOMALI_REPUBLIC', 'REPUBBLICA_SOMALA'],
    isSubject: false,
  },
  BEN: {
    id: 'BEN',
    c: '#4d7c0f',
    f: 'Neutrale',
    l: () => 'Repubblica del Dahomey (Indipendenza 1° Agosto 1960)',
    shortName: 'Dahomey (Benin)',
    leader: 'Presidente & Capo di Stato Hubert Maga',
    capital: 'Porto-Novo',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BEN', 'DAH', 'DAHOMEY', 'BENIN', 'REPUBLIC_OF_DAHOMEY', 'REPUBBLICA_DEL_DAHOMEY'],
    isSubject: false,
  },
  NER: {
    id: 'NER',
    c: '#d97706',
    f: 'Neutrale',
    l: () => 'Repubblica del Niger (Indipendenza 3 Agosto 1960)',
    shortName: 'Niger',
    leader: 'Presidente Hamani Diori',
    capital: 'Niamey',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NER', 'NIGER', 'REPUBLIC_OF_NIGER', 'REPUBBLICA_DEL_NIGER'],
    isSubject: false,
  },
  HVO: {
    id: 'HVO',
    c: '#991b1b',
    f: 'Neutrale',
    l: (_step = 0) =>
      _step >= 61
        ? 'Burkina Faso (Ridenominato da Alto Volta il 4 Agosto 1984 · Thomas Sankara)'
        : "Repubblica dell'Alto Volta (Indipendenza 5 Agosto 1960)",
    shortName: 'Alto Volta',
    leader: 'Presidente Maurice Yaméogo',
    capital: 'Ouagadougou',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HVO', 'BFA', 'UPPER_VOLTA', 'ALTO_VOLTA', 'BURKINA_FASO'],
    isSubject: false,
  },
  CIV: {
    id: 'CIV',
    c: '#ea580c',
    f: 'Neutrale',
    l: () => "Repubblica della Costa d'Avorio (Indipendenza 7 Agosto 1960)",
    shortName: "Costa d'Avorio",
    leader: 'Presidente Félix Houphouët-Boigny (PDCI-RDA)',
    capital: 'Abidjan',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CIV', 'IVORY_COAST', 'COTE_DIVOIRE', 'COSTA_DAVORIO'],
    isSubject: false,
  },
  TCD: {
    id: 'TCD',
    c: '#0284c7',
    f: 'Neutrale',
    l: (s) =>
      typeof s === 'number' && s >= 57
        ? 'Repubblica del Ciad (GUNT di Goukouni Oueddei & Intervento Militare Libico — N’Djamena 15 Dic 1980)'
        : typeof s === 'number' && s >= 56
        ? 'Repubblica del Ciad — GUNT (Governo di Unione Nazionale di Transizione · Accordi di Lagos)'
        : typeof s === 'number' && s >= 52
        ? 'Repubblica del Ciad — Consiglio Militare Supremo / Carta Fondamentale (Gen. Félix Malloum)'
        : 'Repubblica del Ciad (Indipendenza 11 Agosto 1960 — Pres. François Tombalbaye)',
    shortName: 'Ciad',
    leader:
      'Pres. François Tombalbaye (1960–75) · Gen. Félix Malloum (1975–79) · Goukouni Oueddei / GUNT (1979–80)',
    capital: 'Fort-Lamy / N’Djamena (dal 1973)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TCD', 'CHAD', 'TCHAD', 'CIAD', 'REPUBLIC_OF_CHAD'],
    isSubject: false,
  },
  TCD_FROLINAT: {
    id: 'TCD_FROLINAT',
    c: '#047857',
    f: 'Neutrale',
    l: (s) =>
      typeof s === 'number' && s >= 55
        ? 'FROLINAT / FAP — Offensiva del Nord & Conquista di Faya-Largeau (BET)'
        : 'FROLINAT — Front de Libération Nationale du Tchad (Ribellione nel Tibesti / Nord)',
    shortName: 'FROLINAT (Ciad)',
    leader: 'Ibrahim Abatcha (1966–68) · Abba Siddick · Goukouni Oueddei (FAP) & Hissène Habré (CCFAN 1972–76)',
    capital: 'Bardaï (Tibesti) / Faya-Largeau (1978)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['TCD_FROLINAT', 'FROLINAT', 'FROLINAT_1966', 'FAP_TCHAD'],
    isSubject: false,
  },
  TCD_FAN: {
    id: 'TCD_FAN',
    c: '#d97706',
    f: 'Neutrale',
    l: (s) =>
      typeof s === 'number' && s >= 57
        ? 'FAN — Forces Armées du Nord di Hissène Habré (Ripiegamento su Abéché / Biltine — Confine Sudan)'
        : 'FAN — Forces Armées du Nord di Hissène Habré (Settore Orientale / Biltine–Ouaddaï)',
    shortName: 'FAN (Hissène Habré)',
    leader: 'Hissène Habré (Forces Armées du Nord — FAN)',
    capital: 'Abéché / Biltine',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['TCD_FAN', 'FAN_TCHAD', 'HISSENE_HABRE'],
    isSubject: false,
  },
  TCD_FAT: {
    id: 'TCD_FAT',
    c: '#0369a1',
    f: 'Neutrale',
    l: () =>
      'FAT / Comitato Permanente del Sud — Settore Autonomo Meridionale (Col. Wadel Abdelkader Kamougué)',
    shortName: 'Ciad Sud (FAT Kamougué)',
    leader: 'Col. Wadel Abdelkader Kamougué (Forces Armées Tchadiennes & Comitato Permanente del Sud)',
    capital: 'Moundou / Sarh',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['TCD_FAT', 'FAT_SUD', 'KAMOUGUE'],
    isSubject: false,
  },
  CAF: {
    id: 'CAF',
    c: '#15803d',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 56
        ? 'Repubblica Centrafricana (Restaurata il 21 Settembre 1979 — Operazione Barracuda · Pres. David Dacko)'
        : s !== undefined && s >= 53
        ? 'Impero Centrafricano (Proclamato il 4 Dicembre 1976 — Imperatore Bokassa I)'
        : 'Repubblica Centrafricana (Indipendenza 13 Agosto 1960)',
    shortName: 'Centrafrica',
    leader: 'Presidente David Dacko',
    capital: 'Bangui',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CAF', 'CAR', 'CENTRAL_AFRICAN_REPUBLIC', 'REPUBBLICA_CENTRAFRICANA'],
    isSubject: false,
  },
  COG: {
    id: 'COG',
    c: '#16a34a',
    f: 'Neutrale',
    l: () => 'Repubblica del Congo (Congo-Brazzaville — Indipendenza 15 Agosto 1960)',
    shortName: 'Congo-Brazzaville',
    leader: 'Presidente Abbé Fulbert Youlou',
    capital: 'Brazzaville',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['COG', 'CONGO_BRAZZAVILLE', 'CONGO-BRAZZAVILLE'],
    isSubject: false,
  },
  GAB: {
    id: 'GAB',
    c: '#eab308',
    f: 'Neutrale',
    l: () => 'Repubblica Gabonese (Indipendenza 17 Agosto 1960)',
    shortName: 'Gabon',
    leader: "Primo Ministro / Presidente Léon M'ba",
    capital: 'Libreville',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GAB', 'GABON', 'GABONESE_REPUBLIC', 'REPUBBLICA_GABONESE'],
    isSubject: false,
  },
  SEN: {
    id: 'SEN',
    c: '#059669',
    f: 'Neutrale',
    l: () => 'Repubblica del Senegal (Secessione Federazione del Mali — 20 Agosto 1960)',
    shortName: 'Senegal',
    leader: 'Presidente Léopold Sédar Senghor (dal 5 Set 1960) · Pres. del Consiglio Mamadou Dia',
    capital: 'Dakar',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SEN', 'SENEGAL', 'REPUBLIC_OF_SENEGAL', 'REPUBBLICA_DEL_SENEGAL'],
    isSubject: false,
  },
  MLI: {
    id: 'MLI',
    c: '#ca8a04',
    f: 'Neutrale',
    l: () => 'Repubblica del Mali (Proclamazione Sovrana — 22 Settembre 1960)',
    shortName: 'Mali',
    leader: 'Presidente Modibo Keïta (US-RDA)',
    capital: 'Bamako',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MLI', 'MALI', 'REPUBLIC_OF_MALI', 'REPUBBLICA_DEL_MALI'],
    isSubject: false,
  },
  NGA: {
    id: 'NGA',
    c: '#047857',
    f: 'Neutrale',
    l: () => 'Federazione della Nigeria (Indipendenza 1° Ottobre 1960 — Commonwealth)',
    shortName: 'Nigeria',
    leader: 'Regina Elisabetta II · Gov.-Gen. Nnamdi Azikiwe (dal 16 Nov) · Primo Ministro Sir Abubakar Tafawa Balewa',
    capital: 'Lagos',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NGA', 'NIGERIA', 'FEDERATION_OF_NIGERIA', 'FEDERAZIONE_DELLA_NIGERIA'],
    isSubject: false,
  },
  MRT: {
    id: 'MRT',
    c: '#0d9488',
    f: 'Neutrale',
    l: () => 'Repubblica Islamica di Mauritania (Indipendenza 28 Novembre 1960)',
    shortName: 'Mauritania',
    leader: 'Primo Ministro / Capo di Stato Moktar Ould Daddah',
    capital: 'Nouakchott',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MRT', 'MAURITANIA', 'ISLAMIC_REPUBLIC_OF_MAURITANIA', 'REPUBBLICA_ISLAMICA_DI_MAURITANIA'],
    isSubject: false,
  },
  CYP: {
    id: 'CYP',
    c: '#e09f3e',
    f: 'Neutrale',
    l: () => 'Repubblica di Cipro (Indipendenza 16 Agosto 1960 — Escluse Basi UK Akrotiri/Dhekelia)',
    shortName: 'Cipro',
    leader: 'Presidente Arcivescovo Makarios III · Vicepresidente Fazıl Küçük',
    capital: 'Nicosia (Lefkosia / Lefkoşa)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CYP', 'CYPRUS', 'CIPRO', 'REPUBLIC_OF_CYPRUS', 'REPUBBLICA_DI_CIPRO'],
    isSubject: false,
  },
  SLE: {
    id: 'SLE',
    c: '#1eb53a',
    f: 'Neutrale',
    l: () => 'Sierra Leone (Indipendenza 27 Aprile 1961 — Reame del Commonwealth)',
    shortName: 'Sierra Leone',
    leader: 'Regina Elisabetta II · Gov.-Gen. Sir Maurice Dorman · Primo Ministro Sir Milton Margai',
    capital: 'Freetown',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SL', 'SLE', 'SIERRA_LEONE', 'SIERRA LEONE'],
    isSubject: false,
  },
  KWT: {
    id: 'KWT',
    c: '#007a3d',
    f: 'Neutrale',
    l: () => 'Stato del Kuwait (Indipendenza 19 Giugno 1961 — Fine Protettorato Britannico & Operazione Vantage)',
    shortName: 'Kuwait',
    leader: 'Emiro Abdullah III Al-Salim Al-Sabah',
    capital: 'Kuwait City',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KW', 'KWT', 'KUW', 'KUWAIT', 'STATE_OF_KUWAIT', 'STATO_DEL_KUWAIT'],
    isSubject: false,
  },
  TGN: {
    id: 'TGN',
    c: '#16a34a',
    f: 'Neutrale',
    l: () => 'Tanganica (Indipendenza 9 Dicembre 1961 — Reame del Commonwealth; Zanzibar resta Protettorato Britannico)',
    shortName: 'Tanganica',
    leader: 'Regina Elisabetta II · Gov.-Gen. Sir Richard Turnbull · Primo Ministro Julius Nyerere',
    capital: 'Dar es Salaam',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TGN', 'TANGANYIKA', 'TANGANICA'],
    isSubject: false,
  },
  WSM: {
    id: 'WSM',
    c: '#1d70b8',
    f: 'Neutrale',
    l: () => 'Stato Indipendente delle Samoa Occidentali (Indipendenza 1° Gennaio 1962)',
    shortName: 'Samoa Occidentali',
    leader: 'Capi di Stato Congiunti Tupua Tamasese Meaʻole & Malietoa Tanumafili II · Primo Ministro Fiame Mataʻafa Faumuina Mulinuʻu II',
    capital: 'Apia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['WSM', 'WS', 'WESTERN_SAMOA', 'SAMOA_OCCIDENTALI'],
    isSubject: false,
  },
  RWA: {
    id: 'RWA',
    c: '#ca8a04',
    f: 'Neutrale',
    l: () => 'Repubblica del Ruanda (Indipendenza 1° Luglio 1962)',
    shortName: 'Ruanda',
    leader: 'Presidente Grégoire Kayibanda (Parmehutu)',
    capital: 'Kigali',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RWA', 'RW', 'RWANDA', 'RUANDA'],
    isSubject: false,
  },
  BDI: {
    id: 'BDI',
    c: '#9333ea',
    f: 'Neutrale',
    l: () => 'Regno del Burundi (Indipendenza 1° Luglio 1962)',
    shortName: 'Burundi',
    leader: 'Mwami Mwambutsa IV · Primo Ministro André Muhirwa',
    capital: 'Usumbura (Bujumbura)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BDI', 'BI', 'BURUNDI'],
    isSubject: false,
  },
  DZA: {
    id: 'DZA',
    c: '#4d7c0f',
    f: 'Neutrale',
    l: () => 'Repubblica Democratica Popolare di Algeria (Indipendenza 3/5 Luglio 1962)',
    shortName: 'Algeria',
    leader: 'Primo Ministro Ahmed Ben Bella · Presidente Assemblea Ferhat Abbas',
    capital: 'Algeri',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DZA', 'DZ', 'ALGERIA'],
    isSubject: false,
  },
  JAM: {
    id: 'JAM',
    c: '#15803d',
    f: 'Alleati',
    l: () => 'Giamaica (Reame del Commonwealth — Indipendenza 6 Agosto 1962)',
    shortName: 'Giamaica',
    leader: 'Regina Elisabetta II · Primo Ministro Sir Alexander Bustamante',
    capital: 'Kingston',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['JAM', 'JM', 'JAMAICA', 'GIAMAICA'],
    isSubject: false,
  },
  TTO: {
    id: 'TTO',
    c: '#b91c1c',
    f: 'Alleati',
    l: (s) =>
      s !== undefined && s >= 53
        ? 'Repubblica di Trinidad e Tobago (Dal 1° Agosto 1976 · Commonwealth)'
        : 'Trinidad e Tobago (Reame del Commonwealth — Indipendenza 31 Agosto 1962)',
    shortName: 'Trinidad e Tobago',
    leader: 'Regina Elisabetta II · Primo Ministro Eric Williams',
    capital: 'Port of Spain',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TTO', 'TT', 'TRINIDAD', 'TRINIDAD_AND_TOBAGO', 'TRINIDAD_E_TOBAGO'],
    isSubject: false,
  },
  UGA: {
    id: 'UGA',
    c: '#ea580c',
    f: 'Neutrale',
    l: () => 'Uganda (Reame del Commonwealth — Indipendenza 9 Ottobre 1962)',
    shortName: 'Uganda',
    leader: 'Regina Elisabetta II · Primo Ministro Milton Obote',
    capital: 'Kampala',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UGA', 'UG', 'UGANDA'],
    isSubject: false,
  },
  YAR: {
    id: 'YAR',
    c: '#dc2626',
    f: 'Neutrale',
    l: () => 'Repubblica Araba dello Yemen — Yemen del Nord (Golpe 26–27 Settembre 1962)',
    shortName: 'Yemen del Nord (YAR)',
    leader: "Col. Abdullah al-Sallal (Presidente CCR — Sana'a)",
    capital: "Sana'a",
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['YAR', 'NORTH_YEMEN', 'YEMEN_ARAB_REPUBLIC', 'REPUBBLICA_ARABA_DELLO_YEMEN'],
    isSubject: false,
  },
  UNTEA: {
    id: 'UNTEA',
    c: '#4189dd',
    f: 'Alleati',
    l: () => "UNTEA — Amministrazione Transitoria ONU in Nuova Guinea Occidentale (1° Ott 1962 – 1° Mag 1963)",
    shortName: 'UNTEA (ONU)',
    leader: 'Amministratore ONU Djalal Abdoh (Accordo di New York)',
    capital: 'Hollandia (Kota Baru)',
    tier: 'mandate',
    overlordCode: 'UN',
    aliases: ['UNTEA', 'UNTEA_1962'],
    isSubject: true,
  },
  KEN: {
    id: 'KEN',
    c: '#3d8f4f',
    f: 'Alleati',
    l: () => 'Kenya (Reame del Commonwealth — Indipendenza 12 Dicembre 1963 · PM Jomo Kenyatta · Guerra dello Shifta nel North Eastern)',
    shortName: 'Kenya',
    leader: 'Regina Elisabetta II · Primo Ministro Jomo Kenyatta (KANU · Nairobi · Indipendenza 12 Dic 1963)',
    capital: 'Nairobi',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KEN', 'KE', 'KENYA', 'REPUBLIC_OF_KENYA', 'REALM_OF_KENYA'],
    isSubject: false,
  },
  ZAN: {
    id: 'ZAN',
    c: '#be344f',
    f: 'Neutrale',
    l: () => 'Sultanato di Zanzibar (Indipendenza 10 Dicembre 1963 · Monarchia Costituzionale · Sultano Jamshid bin Abdullah)',
    shortName: 'Zanzibar',
    leader: 'Sultano Jamshid bin Abdullah · Primo Ministro Muhammad Shamte Hamadi (Stone Town · Indipendenza 10 Dic 1963)',
    capital: 'Stone Town (Zanzibar)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ZAN', 'ZANZIBAR', 'SULTANATE_OF_ZANZIBAR', 'SULTANATO_DI_ZANZIBAR'],
    isSubject: false,
  },

  TZA: {
    id: 'TZA',
    c: '#1f8a70',
    f: 'Neutrale',
    l: () => 'Repubblica Unita di Tanzania (Unione Tanganica–Zanzibar 26 Apr / 29 Ott 1964 · Governo semi-autonomo di Zanzibar)',
    shortName: 'Tanzania',
    leader: 'Presidente Julius Nyerere · 1° Vicepresidente Abeid Karume (Zanzibar · dal 26 Apr / 29 Ott 1964)',
    capital: 'Dar es Salaam',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TZA', 'TANZANIA', 'UNITED_REPUBLIC_OF_TANZANIA', 'UNITED_REPUBLIC_OF_TANGANYIKA_AND_ZANZIBAR'],
    isSubject: false,
  },

  MWI: {
    id: 'MWI',
    c: '#b53447',
    f: 'Alleati',
    l: () => 'Malawi (Reame del Commonwealth — Indipendenza 6 Luglio 1964 dal Protettorato del Nyasaland · Repubblica solo Lug 1966)',
    shortName: 'Malawi',
    leader: 'Primo Ministro Hastings Kamuzu Banda (Zomba · Indipendenza 6 Lug 1964 · Reame del Commonwealth)',
    capital: 'Zomba',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MWI', 'MALAWI', 'STATE_OF_MALAWI'],
    isSubject: false,
  },

  MLT: {
    id: 'MLT',
    c: '#c93a47',
    f: 'Alleati',
    l: () => 'Stato di Malta (Reame del Commonwealth — Indipendenza 21 Settembre 1964 · Basi militari britanniche ex accordo di difesa)',
    shortName: 'Malta',
    leader: 'Primo Ministro George Borg Olivier (La Valletta · Indipendenza 21 Set 1964 · Reame del Commonwealth)',
    capital: 'La Valletta',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MLT', 'MALTA', 'STATE_OF_MALTA', 'STATO_DI_MALTA'],
    isSubject: false,
  },

  ZMB: {
    id: 'ZMB',
    c: '#1d7a47',
    f: 'Neutrale',
    l: () => 'Repubblica dello Zambia (Indipendenza 24 Ottobre 1964 dalla Rhodesia Settentrionale · Commonwealth)',
    shortName: 'Zambia',
    leader: 'Presidente Kenneth Kaunda (Lusaka · Indipendenza 24 Ott 1964 · Repubblica nel Commonwealth)',
    capital: 'Lusaka',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ZMB', 'ZAMBIA', 'REPUBLIC_OF_ZAMBIA', 'REPUBBLICA_DELLO_ZAMBIA'],
    isSubject: false,
  },

  GMB: {
    id: 'GMB',
    c: '#166534',
    f: 'Alleati',
    l: () => 'Gambia — The Gambia (Reame del Commonwealth · Indipendenza 18 Febbraio 1965 · Repubblica solo dal 1970)',
    shortName: 'Gambia',
    leader: 'Regina Elisabetta II · Primo Ministro Dawda Jawara (Bathurst / Banjul · Indipendenza 18 Feb 1965)',
    capital: 'Bathurst (Banjul)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GMB', 'GAMBIA', 'THE_GAMBIA'],
    isSubject: false,
  },

  MDV: {
    id: 'MDV',
    c: '#be123c',
    f: 'Neutrale',
    l: () => 'Sultanato delle Maldive (Indipendenza 26 Luglio 1965 · Base Aerea UK RAF Gan in Addu Atoll fino al 1976)',
    shortName: 'Maldive',
    leader: 'Sultano Muhammad Fareed Didi · Primo Ministro Ibrahim Nasir (Malé · Indipendenza 26 Lug 1965)',
    capital: 'Malé',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MDV', 'MALDIVES', 'MALDIVE_ISLANDS', 'SULTANATE_OF_THE_MALDIVES'],
    isSubject: false,
  },

  SGP: {
    id: 'SGP',
    c: '#e11d48',
    f: 'Alleati',
    l: () => 'Repubblica di Singapore (Indipendenza / Separazione dalla Malaysia 9 Agosto 1965)',
    shortName: 'Singapore',
    leader: 'Presidente Yusof bin Ishak · Primo Ministro Lee Kuan Yew (Singapore · dal 9 Ago 1965)',
    capital: 'Singapore',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SGP', 'SINGAPORE', 'REPUBLIC_OF_SINGAPORE', 'REPUBBLICA_DI_SINGAPORE'],
    isSubject: false,
  },

  RHO: {
    id: 'RHO',
    c: '#0284c7',
    f: 'Alleati',
    l: () => 'Rhodesia (Stato Indipendente De Facto Non Riconosciuto — UDI 11 Novembre 1965 · Sanzioni ONU)',
    shortName: 'Rhodesia (UDI)',
    leader: 'Primo Ministro Ian Smith (Rhodesian Front · Salisbury · UDI 11 Nov 1965 non riconosciuta)',
    capital: 'Salisbury',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RHO', 'RHODESIA', 'RHODESIA_UDI'],
    isSubject: false,
  },

  GUY: {
    id: 'GUY',
    c: '#15803d',
    f: 'Alleati',
    l: () => 'Guyana (Reame del Commonwealth · Indipendenza 26 Maggio 1966 · Disputa Essequibo · Repubblica dal Feb 1970)',
    shortName: 'Guyana',
    leader: 'Regina Elisabetta II · Primo Ministro Forbes Burnham (Georgetown · Indipendenza 26 Mag 1966)',
    capital: 'Georgetown',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GUY', 'GUYANA', 'BRITISH_GUIANA', 'GUIANA_BRITANNICA'],
    isSubject: false,
  },

  BWA: {
    id: 'BWA',
    c: '#38bdf8',
    f: 'Neutrale',
    l: () => 'Repubblica del Botswana (Indipendenza 30 Settembre 1966 dal Bechuanaland · Repubblica nel Commonwealth)',
    shortName: 'Botswana',
    leader: 'Presidente Seretse Khama (Gaborone · Indipendenza 30 Set 1966)',
    capital: 'Gaborone',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BWA', 'BOTSWANA', 'REPUBLIC_OF_BOTSWANA', 'REPUBBLICA_DEL_BOTSWANA'],
    isSubject: false,
  },

  LSO: {
    id: 'LSO',
    c: '#1e40af',
    f: 'Neutrale',
    l: () => 'Regno del Lesotho (Indipendenza 4 Ottobre 1966 dal Basutoland · Enclave in Sudafrica · Commonwealth)',
    shortName: 'Lesotho',
    leader: 'Re Moshoeshoe II · Primo Ministro Leabua Jonathan (Maseru · Indipendenza 4 Ott 1966)',
    capital: 'Maseru',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LSO', 'LESOTHO', 'KINGDOM_OF_LESOTHO', 'REGNO_DEL_LESOTHO'],
    isSubject: false,
  },

  BRB: {
    id: 'BRB',
    c: '#1d4ed8',
    f: 'Alleati',
    l: () => 'Barbados (Reame del Commonwealth · Indipendenza 30 Novembre 1966 · Bandiera Tridente)',
    shortName: 'Barbados',
    leader: 'Regina Elisabetta II · Primo Ministro Errol Barrow (Bridgetown · Indipendenza 30 Nov 1966)',
    capital: 'Bridgetown',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BRB', 'BARBADOS'],
    isSubject: false,
  },

  YMD: {
    id: 'YMD',
    c: '#dc2626',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica Popolare dello Yemen Meridionale (Svolta Marxista 22 Giu 1969 — Pres. Salim Rubai Ali)'
        : 'Repubblica Popolare dello Yemen Meridionale — Yemen del Sud (Indipendenza 30 Novembre 1967 · NLF)',
    shortName: 'Yemen del Sud',
    leader: 'Presidente Qahtan Muhammad al-Shaabi (NLF · Aden · Indipendenza 30 Nov 1967)',
    capital: 'Aden',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['YMD', 'SOUTH_YEMEN', 'SOUTHERN_YEMEN', 'YEMEN_DEL_SUD', 'PEOPLES_REPUBLIC_OF_SOUTHERN_YEMEN'],
    isSubject: false,
  },

  BIA: {
    id: 'BIA',
    c: '#166534',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 46
        ? 'Repubblica del Biafra (Sacca Finale Owerri–Uli dopo Perdita di Umuahia 22 Apr 1969 · Vigilia Resa)'
        : 'Repubblica del Biafra (Secessione 30 Maggio 1967 dalla Nigeria · Guerra Civile Nigeriana)',
    shortName: 'Biafra',
    leader: 'Ten. Col. Odumegwu Ojukwu (Capo di Stato · Capitale Umuahia dal 4 Ott 1967)',
    capital: 'Umuahia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BIA', 'BIAFRA', 'REPUBLIC_OF_BIAFRA', 'REPUBBLICA_DEL_BIAFRA'],
    isSubject: false,
  },

  NRU: {
    id: 'NRU',
    c: '#0284c7',
    f: 'Neutrale',
    l: () => 'Repubblica di Nauru (Indipendenza 31 Gennaio 1968 da Tutela ONU Australiana)',
    shortName: 'Nauru',
    leader: 'Presidente Hammer DeRoburt (Yaren · Indipendenza 31 Gen 1968)',
    capital: 'Yaren',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NRU', 'NAURU', 'REPUBLIC_OF_NAURU', 'REPUBBLICA_DI_NAURU'],
    isSubject: false,
  },

  MUS: {
    id: 'MUS',
    c: '#0d9488',
    f: 'Neutrale',
    l: () => 'Mauritius (Reame del Commonwealth · Indipendenza 12 Marzo 1968)',
    shortName: 'Mauritius',
    leader: 'Regina Elisabetta II · Primo Ministro Sir Seewoosagur Ramgoolam (Port Louis · 12 Mar 1968)',
    capital: 'Port Louis',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MUS', 'MAURITIUS'],
    isSubject: false,
  },

  SWZ: {
    id: 'SWZ',
    c: '#b45309',
    f: 'Neutrale',
    l: () => 'Regno dello Swaziland (Indipendenza 6 Settembre 1968 · Re Sobhuza II · Commonwealth)',
    shortName: 'Swaziland',
    leader: 'Re Sobhuza II · Primo Ministro Principe Makhosini Dlamini (Mbabane · 6 Set 1968)',
    capital: 'Mbabane',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SWZ', 'SWAZILAND', 'KINGDOM_OF_SWAZILAND', 'ESWATINI'],
    isSubject: false,
  },

  GNQ: {
    id: 'GNQ',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Repubblica della Guinea Equatoriale (Indipendenza 12 Ottobre 1968 dalla Spagna · Santa Isabel)',
    shortName: 'Guinea Eq.',
    leader: 'Presidente Francisco Macías Nguema (Santa Isabel / Malabo · 12 Ott 1968)',
    capital: 'Santa Isabel (Malabo)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GNQ', 'EQUATORIAL_GUINEA', 'GUINEA_EQUATORIALE', 'REPUBLIC_OF_EQUATORIAL_GUINEA'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI & FAZIONI DEL 1970 (TON, FJI, OMN, GRUNK)
  // ==========================================
  TON: {
    id: 'TON',
    c: '#b91c1c',
    f: 'Alleati',
    l: () => 'Regno di Tonga (Indipendenza Sovrana dal Protettorato UK — 4 Giugno 1970 · Commonwealth)',
    shortName: 'Tonga',
    leader: 'Re Tāufaʻāhau Tupou IV · PM Principe Fatafehi Tuʻipelehake (Nukuʻalofa · Indipendenza 4 Giu 1970)',
    capital: 'Nukuʻalofa',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TO', 'TON', 'TONGA', 'KINGDOM_OF_TONGA'],
    isSubject: false,
  },

  FJI: {
    id: 'FJI',
    c: '#0284c7',
    f: 'Alleati',
    l: () => 'Figi — Dominion of Fiji (Indipendenza 10 Ottobre 1970 · Reame del Commonwealth & 127° Membro ONU)',
    shortName: 'Figi',
    leader: 'Regina Elisabetta II · PM Ratu Sir Kamisese Mara (Suva · Indipendenza 10 Ott 1970)',
    capital: 'Suva',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FJ', 'FJI', 'FIJI', 'FIGI', 'DOMINION_OF_FIJI'],
    isSubject: false,
  },

  OMN: {
    id: 'OMN',
    c: '#991b1b',
    f: 'Neutrale',
    l: () => "Sultanato dell'Oman (Golpe di Qaboos bin Said 23 Lug 1970 · Unificazione & Bandiera OMN_1970)",
    shortName: 'Oman',
    leader: 'Sultano Qaboos bin Said al-Said (dal 23 Luglio 1970 · Mascate · Guerra del Dhofar vs PFLOAG)',
    capital: 'Mascate (Muscat)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['OM', 'OMN', 'OMAN', 'SULTANATE_OF_OMAN', 'MUSCAT_AND_OMAN'],
    isSubject: false,
  },

  GRUNK: {
    id: 'GRUNK',
    c: '#b91c1c',
    f: 'Comintern',
    l: () => 'GRUNK / Khmer Rossi & NVA (Governo Reale d\'Unione Nazionale della Kampuchea — Nord-Est Cambogia, 1970)',
    shortName: 'GRUNK / Khmer Rossi',
    leader: 'Principe Norodom Sihanouk (Capo di Stato in esilio) · Pol Pot / Khieu Samphan (Khmer Rossi) · Comando NVA',
    capital: 'Pechino (in esilio) / Nord-Est Cambogia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GRUNK', 'KHMER_ROUGE', 'KHMER_ROSSI', 'FUNK'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI & RIDENOMINAZIONI DEL 1971 (BGD, BHR, QAT, ARE, RAK, ZAI)
  // ==========================================
  BGD: {
    id: 'BGD',
    c: '#006a4e',
    f: 'Neutrale',
    l: () => 'Repubblica Popolare del Bangladesh (Indipendenza 26 Mar / Resa Pakistana a Dacca 16 Dic 1971 · Bandiera BGD_1971)',
    shortName: 'Bangladesh',
    leader: 'Presidente ad interim Syed Nazrul Islam · PM Tajuddin Ahmad (Sheikh Mujibur Rahman ancora detenuto in Pakistan Occidentale fino all\'8 Gen 1972)',
    capital: 'Dacca (Dhaka)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BD', 'BGD', 'BANGLADESH', 'PEOPLES_REPUBLIC_OF_BANGLADESH'],
    isSubject: false,
  },

  BHR: {
    id: 'BHR',
    c: '#dc2626',
    f: 'Neutrale',
    l: () => 'Stato del Bahrein (Indipendenza Sovrana dal Protettorato UK — 15 Agosto 1971)',
    shortName: 'Bahrein',
    leader: 'Emiro Isa bin Salman Al Khalifa · PM Khalifa bin Salman Al Khalifa (Manama · Indipendenza 15 Ago 1971)',
    capital: 'Manama',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BH', 'BHR', 'BAHRAIN', 'BAHREIN', 'STATE_OF_BAHRAIN'],
    isSubject: false,
  },

  QAT: {
    id: 'QAT',
    c: '#7f1d3a',
    f: 'Neutrale',
    l: () => 'Stato del Qatar (Indipendenza Sovrana dal Protettorato UK — 3 Settembre 1971)',
    shortName: 'Qatar',
    leader: 'Emiro Ahmad bin Ali Al Thani · Vice Emiro Khalifa bin Hamad Al Thani (Doha · Indipendenza 3 Set 1971)',
    capital: 'Doha',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['QA', 'QAT', 'QATAR', 'STATE_OF_QATAR'],
    isSubject: false,
  },

  ARE: {
    id: 'ARE',
    c: '#0f766e',
    f: 'Neutrale',
    l: () => 'Emirati Arabi Uniti (Federazione Sovrana di 6 Emirati — 2 Dicembre 1971 · Escl. Ras al-Khaimah)',
    shortName: 'Emirati Arabi Uniti',
    leader: 'Presidente Sceicco Zayed bin Sultan Al Nahyan · VP Rashid bin Saeed Al Maktoum (Abu Dhabi · 2 Dic 1971)',
    capital: 'Abu Dhabi',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AE', 'ARE', 'UAE', 'EAU', 'UNITED_ARAB_EMIRATES', 'EMIRATI_ARABI_UNITI'],
    isSubject: false,
  },

  RAK: {
    id: 'RAK',
    c: '#d97706',
    f: 'Neutrale',
    l: () => 'Emirato Indipendente di Ras al-Khaimah (Emirato Separato al 31 Dic 1971 · Negli EAU solo dal 10 Feb 1972)',
    shortName: 'Ras al-Khaimah',
    leader: 'Sceicco Saqr bin Mohammad Al Qasimi (Emirato non ancora federato agli EAU al 31 Dic 1971 · Bandiera RAK_1820)',
    capital: 'Ras al-Khaimah',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RAK', 'RAS_AL_KHAIMAH'],
    isSubject: false,
  },

  ZAI: {
    id: 'ZAI',
    c: '#15803d',
    f: 'Alleati',
    l: () => 'Repubblica dello Zaire (Ridenominazione Authenticité 27 Ott 1971 · Bandiera Torcia ZAI_1971 21 Nov)',
    shortName: 'Zaire',
    leader: 'Presidente Gen. Mobutu Sese Seko (MPR · Kinshasa · Authenticité 27 Ott 1971)',
    capital: 'Kinshasa',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ZR', 'ZAI', 'ZAR', 'ZAIRE', 'REPUBLIC_OF_ZAIRE', 'REPUBBLICA_DELLO_ZAIRE'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI & PROCLAMAZIONI DEL 1973 (BHS, GNB)
  // ==========================================
  BHS: {
    id: 'BHS',
    c: '#0ea5e9',
    f: 'Alleati',
    l: () => 'Commonwealth delle Bahamas (Indipendenza Sovrana dal Regno Unito — 10 Luglio 1973 · Reame del Commonwealth)',
    shortName: 'Bahamas',
    leader: 'Regina Elisabetta II · Gov. Gen. Sir Milo Butler (dal 1° Ago) · PM Lynden Pindling (Nassau · Indipendenza 10 Lug 1973)',
    capital: 'Nassau',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BS', 'BHS', 'BAHAMAS', 'COMMONWEALTH_OF_THE_BAHAMAS'],
    isSubject: false,
  },

  GNB: {
    id: 'GNB',
    c: '#eab308',
    f: 'Neutrale',
    l: () => 'Repubblica di Guinea-Bissau (Dichiarazione Unilaterale PAIGC — 24 Settembre 1973 a Madina do Boé)',
    shortName: 'Guinea-Bissau',
    leader: 'Presidente Luís Cabral · Pres. Consiglio Commissari di Stato Francisco Mendes (Madina do Boé · UDI 24 Set 1973)',
    capital: 'Madina do Boé (Proclamazione UDI PAIGC)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GW', 'GNB', 'GUINEA_BISSAU', 'GUINEA-BISSAU', 'REPUBLIC_OF_GUINEA_BISSAU'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI DEL 1974 (GRD)
  // ==========================================
  GRD: {
    id: 'GRD',
    c: '#16a34a',
    f: 'Alleati',
    l: () => "Grenada (Indipendenza Sovrana dal Regno Unito — 7 Febbraio 1974 · Reame del Commonwealth)",
    shortName: 'Grenada',
    leader: "Regina Elisabetta II · Gov. Gen. Sir Leo de Gale · PM Eric Gairy (Saint George's · Indipendenza 7 Feb 1974)",
    capital: "Saint George's",
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GD', 'GRD', 'GRENADA', '308'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI & FAZIONI DEL 1975 (MOZ, CPV, COM, STP, PNG, AGO, AGO_FNLA, AGO_UNITA, SUR, TLS)
  // ==========================================
  MOZ: {
    id: 'MOZ',
    c: '#0f766e',
    f: 'Comintern',
    l: () => 'Repubblica Popolare del Mozambico (Indipendenza dal Portogallo — 25 Giugno 1975 · FRELIMO)',
    shortName: 'Mozambico',
    leader: 'Presidente Samora Machel · FRELIMO (Lourenço Marques)',
    capital: 'Lourenço Marques',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MZ', 'MOZ', 'MOZAMBIQUE', 'MOZAMBICO', '508'],
    isSubject: false,
  },
  CPV: {
    id: 'CPV',
    c: '#ca8a04',
    f: 'Neutrale',
    l: () => 'Repubblica di Capo Verde (Indipendenza dal Portogallo — 5 Luglio 1975 · PAIGC)',
    shortName: 'Capo Verde',
    leader: 'Presidente Aristides Pereira · PM Pedro Pires (Praia)',
    capital: 'Praia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CV', 'CPV', 'CAPE_VERDE', 'CAPO_VERDE', '132'],
    isSubject: false,
  },
  COM: {
    id: 'COM',
    c: '#10b981',
    f: 'Neutrale',
    l: () => 'Stato Comoriano — Comore (Indipendenza 6 Luglio 1975 · Senza Mayotte)',
    shortName: 'Comore',
    leader: 'Ahmed Abdallah (Lug 1975) · Ali Soilih (dal 3 Ago 1975 · Moroni)',
    capital: 'Moroni',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KM', 'COM', 'COMOROS', 'COMORE', '174'],
    isSubject: false,
  },
  STP: {
    id: 'STP',
    c: '#059669',
    f: 'Neutrale',
    l: () => 'Repubblica Democratica di São Tomé e Príncipe (Indipendenza dal Portogallo — 12 Luglio 1975 · MLSTP)',
    shortName: 'São Tomé e Príncipe',
    leader: 'Presidente Manuel Pinto da Costa · PM Miguel Trovoada (São Tomé)',
    capital: 'São Tomé',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ST', 'STP', 'SAO_TOME', 'SAO_TOME_AND_PRINCIPE', '678'],
    isSubject: false,
  },
  PNG: {
    id: 'PNG',
    c: '#b91c1c',
    f: 'Alleati',
    l: () => 'Stato Indipendente di Papua Nuova Guinea (Indipendenza dall’Australia — 16 Settembre 1975)',
    shortName: 'Papua Nuova Guinea',
    leader: 'Regina Elisabetta II · Gov. Gen. Sir John Guise · PM Michael Somare (Port Moresby)',
    capital: 'Port Moresby',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PG', 'PNG', 'PAPUA_NEW_GUINEA', 'PAPUA_NUOVA_GUINEA', '598'],
    isSubject: false,
  },
  AGO: {
    id: 'AGO',
    c: '#dc2626',
    f: 'Comintern',
    l: () => "Repubblica Popolare d'Angola — MPLA (Indipendenza 11 Novembre 1975 · Supporto Cuba & URSS)",
    shortName: "Angola (MPLA)",
    leader: 'Presidente Agostinho Neto · MPLA + Operazione Carlota (Cuba) · Luanda',
    capital: 'Luanda',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AO', 'AGO', 'ANGOLA', 'MPLA', '024'],
    isSubject: false,
  },
  AGO_FNLA: {
    id: 'AGO_FNLA',
    c: '#d97706',
    f: 'Alleati',
    l: () => "FNLA — Fronte Nazionale di Liberazione dell'Angola (Nord Angola · Supporto Zaire)",
    shortName: 'Angola (FNLA)',
    leader: 'Holden Roberto (Ambriz / Uíge · Sostegno Forze dello Zaire)',
    capital: 'Ambriz / Uíge',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['AGO_FNLA', 'FNLA'],
    isSubject: false,
  },
  AGO_UNITA: {
    id: 'AGO_UNITA',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'UNITA & Sudafrica (Governo Rivale di Huambo · Operazione Savannah)',
    shortName: 'Angola (UNITA/SAF)',
    leader: 'Jonas Savimbi · Colonne Corazzate Sudafricane Operazione Savannah (Huambo)',
    capital: 'Huambo (Nova Lisboa)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['AGO_UNITA', 'UNITA'],
    isSubject: false,
  },
  SUR: {
    id: 'SUR',
    c: '#16a34a',
    f: 'Neutrale',
    l: () => 'Repubblica del Suriname (Indipendenza dai Paesi Bassi — 25 Novembre 1975)',
    shortName: 'Suriname',
    leader: 'Presidente Johan Ferrier · PM Henck Arron (Paramaribo)',
    capital: 'Paramaribo',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SR', 'SUR', 'SURINAME', '740'],
    isSubject: false,
  },
  TLS: {
    id: 'TLS',
    c: '#991b1b',
    f: 'Neutrale',
    l: () => 'Repubblica Democratica di Timor Est — FRETILIN (UDI 28 Nov 1975 · Resistenza Interna)',
    shortName: 'Timor Est (FRETILIN)',
    leader: 'Presidente Francisco Xavier do Amaral · PM Nicolau Lobato (Entroterra Montuoso)',
    capital: 'Díli (occupata IDN) / Aileu-Maubisse (FRETILIN)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TL', 'TLS', 'EAST_TIMOR', 'TIMOR_LESTE', 'FRETILIN', '626'],
    isSubject: false,
  },
  SYC: {
    id: 'SYC',
    c: '#0284c7',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 54
        ? 'Repubblica delle Seychelles (Golpe Socialista France-Albert René 5 Giu 1977 · Bandiera Onda Bianca SYC_1977)'
        : 'Repubblica delle Seychelles (Indipendenza 29 Giugno 1976 · Commonwealth · Aldabra/Farquhar/Desroches dal BIOT)',
    shortName: 'Seychelles',
    leader: 'Presidente James Mancham (1976–Giu 1977) · France-Albert René (dal 5 Giu 1977)',
    capital: 'Victoria (Mahé)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SC', 'SYC', 'SEY', 'SEYCHELLES', '690'],
    isSubject: false,
  },
  RASD: {
    id: 'RASD',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Repubblica Araba Sahrawi Democratica — Fronte Polisario (Proclamata a Bir Lehlou il 27 Febbraio 1976)',
    shortName: 'RASD / Sahara Occ.',
    leader: 'Segretario Gen. Mohamed Abdelaziz (dal Ago 1976 · dopo El-Ouali Mustapha Sayed)',
    capital: 'El Aaiún (occupata MAR) / Bir Lehlou (Sede Provvisoria)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['EH', 'RASD', 'SADR', 'SAHRAWI', 'POLISARIO', 'WESTERN_SAHARA'],
    isSubject: false,
  },
  DJI: {
    id: 'DJI',
    c: '#2dd4bf',
    f: 'Neutrale',
    l: () => 'Repubblica di Gibuti (Indipendenza dalla Francia 27 Giugno 1977 · Base Militare Permanente Francese)',
    shortName: 'Gibuti',
    leader: 'Presidente Hassan Gouled Aptidon (dal 27 Giu 1977 · Governo LPAI)',
    capital: 'Gibuti',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DJ', 'DJI', 'DJIBOUTI', 'GIBUTI', '262'],
    isSubject: false,
  },
  ERI_EPLF: {
    id: 'ERI_EPLF',
    c: '#d97706',
    f: 'Neutrale',
    l: (step?: number) =>
      step !== undefined && step >= 56
        ? 'Eritrea Liberata — Roccaforte EPLF di Nakfa / Sahel (5ª Offensiva Respinta & Controffensiva verso Afabet · Dic 1979)'
        : step !== undefined && step >= 55
        ? 'Eritrea Liberata — Roccaforte EPLF del Sahel settentrionale (Nakfa · post-controffensiva etiope 1978)'
        : 'Eritrea Liberata — Fronti Indipendentisti EPLF / ELF (~85–90% del Territorio al 31 Dic 1977 · Assedio di Asmara & Massaua)',
    shortName: 'Eritrea (EPLF/ELF)',
    leader: 'Ramadan Mohammed Nur & Isaias Afwerki (EPLF) · Ahmed Nasser (ELF) · Roccaforte di Nakfa',
    capital: 'Nakfa (Sahel)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['ERI_EPLF', 'EPLF', 'ELF', 'ERITREA_EPLF', 'ERITREA_REBELS'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI DEL 1978 (SLB, TVL, DMA)
  // ==========================================
  SLB: {
    id: 'SLB',
    c: '#0284c7',
    f: 'Alleati',
    l: () => 'Isole Salomone (Indipendenza Sovrana dal Regno Unito — 7 Luglio 1978 · Reame del Commonwealth)',
    shortName: 'Isole Salomone',
    leader: 'Regina Elisabetta II · Gov. Gen. Baddeley Devesi · PM Peter Kenilorea (Honiara · Indipendenza 7 Lug 1978)',
    capital: 'Honiara',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SB', 'SLB', 'SOLOMON_ISLANDS', 'ISOLE_SALOMONE', '090'],
    isSubject: false,
  },
  TVL: {
    id: 'TVL',
    c: '#38bdf8',
    f: 'Alleati',
    l: () => 'Tuvalu (Indipendenza Sovrana dal Regno Unito — 1° Ottobre 1978 · ex Isole Ellice · Reame del Commonwealth)',
    shortName: 'Tuvalu',
    leader: 'Regina Elisabetta II · Gov. Gen. Sir Fiatau Penitala Teo · PM Toaripi Lauti (Funafuti · Indipendenza 1° Ott 1978)',
    capital: 'Funafuti',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TV', 'TVL', 'TUVALU', '798'],
    isSubject: false,
  },
  DMA: {
    id: 'DMA',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Commonwealth di Dominica (Repubblica Sovrana indipendente dal Regno Unito — 3 Novembre 1978)',
    shortName: 'Dominica',
    leader: 'Presidente ad interim Sir Louis Cools-Lartigue · PM Patrick John (Roseau · Indipendenza 3 Nov 1978)',
    capital: 'Roseau',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DM', 'DMA', 'DOMINICA', 'COMMONWEALTH_OF_DOMINICA', '212'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI & ENTITÀ DEL 1979 (LCA, KIR, VCT, CAM_DK)
  // ==========================================
  LCA: {
    id: 'LCA',
    c: '#38bdf8',
    f: 'Alleati',
    l: () => 'Saint Lucia (Indipendenza Sovrana dal Regno Unito — 22 Febbraio 1979 · Reame del Commonwealth)',
    shortName: 'Saint Lucia',
    leader: 'Regina Elisabetta II · Gov. Gen. Sir Allen Montgomery Lewis · PM John Compton (Castries · Indipendenza 22 Feb 1979)',
    capital: 'Castries',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LC', 'LCA', 'SAINT_LUCIA', 'SANTA_LUCIA', '662'],
    isSubject: false,
  },
  KIR: {
    id: 'KIR',
    c: '#0ea5e9',
    f: 'Neutrale',
    l: () => 'Repubblica di Kiribati (Indipendenza Sovrana dal Regno Unito — 12 Luglio 1979 · Ex Isole Gilbert · Commonwealth)',
    shortName: 'Kiribati',
    leader: 'Presidente Ieremia Tabai (Tarawa Sud · Indipendenza 12 Lug 1979 · Trattato di Tarawa 20 Set)',
    capital: 'Tarawa Sud',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KI', 'KIR', 'KIRIBATI', 'REPUBLIC_OF_KIRIBATI', '296'],
    isSubject: false,
  },
  VCT: {
    id: 'VCT',
    c: '#16a34a',
    f: 'Alleati',
    l: () => 'Saint Vincent e Grenadine (Indipendenza Sovrana dal Regno Unito — 27 Ottobre 1979 · Reame del Commonwealth)',
    shortName: 'Saint Vincent e Grenadine',
    leader: 'Regina Elisabetta II · Gov. Gen. Sir Sydney Gun-Munro · PM Milton Cato (Kingstown · Indipendenza 27 Ott 1979)',
    capital: 'Kingstown',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['VC', 'VCT', 'SAINT_VINCENT_AND_THE_GRENADINES', 'SAINT_VINCENT', '670'],
    isSubject: false,
  },
  CAM_DK: {
    id: 'CAM_DK',
    c: '#991b1b',
    f: 'Comintern',
    l: () => 'Kampuchea Democratica — Sacche Khmer Rossi (Confine Thailandese · Pailin / Oddar Meanchey · Seggio ONU Conservato)',
    shortName: 'Khmer Rossi (CAM_DK)',
    leader: 'Pol Pot & Khieu Samphan (Guerriglia Confine Thailandese · Riconoscimento ONU Conservato al 31 Dic 1979)',
    capital: 'Pailin / Confine Thai (Sacche)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['CAM_DK', 'DEMOCRATIC_KAMPUCHEA', 'KHMER_ROUGE'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI SOVRANI DEL 1980 (ZWE, VUT)
  // ==========================================
  ZWE: {
    id: 'ZWE',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Repubblica dello Zimbabwe (Indipendenza Sovrana dal Regno Unito — 18 Aprile 1980 · Commonwealth)',
    shortName: 'Zimbabwe',
    leader: 'Presidente Canaan Banana · Primo Ministro Robert Mugabe (Salisbury · Indipendenza 18 Apr 1980)',
    capital: 'Salisbury',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ZW', 'ZWE', 'ZIMBABWE', 'REPUBLIC_OF_ZIMBABWE', '716'],
    isSubject: false,
  },
  VUT: {
    id: 'VUT',
    c: '#0d9488',
    f: 'Neutrale',
    l: () => 'Repubblica di Vanuatu (Indipendenza Sovrana dal Condominio Franco-Britannico — 30 Luglio 1980 · Commonwealth)',
    shortName: 'Vanuatu',
    leader: 'Presidente Ati George Sokomanu · Primo Ministro Walter Lini (Port Vila · Indipendenza 30 Lug 1980)',
    capital: 'Port Vila',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['VU', 'VUT', 'VANUATU', 'REPUBLIC_OF_VANUATU', '548'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI SOVRANI DEL 1981 (BLZ, ATG)
  // ==========================================
  BLZ: {
    id: 'BLZ',
    c: '#1d6fa5',
    f: 'Alleati',
    l: () => 'Belize (Indipendenza Sovrana dal Regno Unito — 21 Settembre 1981 · Reame del Commonwealth)',
    shortName: 'Belize',
    leader: 'Regina Elisabetta II · Gov. Gen. Dame Elmira Minita Gordon · PM George Cadle Price (Belmopan · Indipendenza 21 Set 1981)',
    capital: 'Belmopan',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BZ', 'BLZ', 'BELIZE', 'BRITISH_HONDURAS', '084'],
    isSubject: false,
  },
  ATG: {
    id: 'ATG',
    c: '#d97706',
    f: 'Alleati',
    l: () => 'Antigua e Barbuda (Indipendenza Sovrana dal Regno Unito — 1° Novembre 1981 · Reame del Commonwealth)',
    shortName: 'Antigua e Barbuda',
    leader: "Regina Elisabetta II · Gov. Gen. Sir Wilfred Jacobs · PM Vere Bird (Saint John's · Indipendenza 1° Nov 1981)",
    capital: "Saint John's",
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AG', 'ATG', 'ANTIGUA', 'ANTIGUA_AND_BARBUDA', 'ANTIGUA_E_BARBUDA', '028'],
    isSubject: false,
  },
  KNA: {
    id: 'KNA',
    c: '#10b981',
    f: 'Alleati',
    l: () => 'Federazione di Saint Kitts e Nevis (Indipendenza Sovrana dal Regno Unito — 19 Settembre 1983 · Reame del Commonwealth)',
    shortName: 'Saint Kitts e Nevis',
    leader: 'Regina Elisabetta II · Gov. Gen. Sir Clement Arrindell · PM Kennedy Simmonds (Basseterre · Indipendenza 19 Set 1983)',
    capital: 'Basseterre',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KN', 'KNA', 'SAINT_KITTS_AND_NEVIS', 'SAINT_KITTS', 'ST_KITTS', '659'],
    isSubject: false,
  },
  TRNC: {
    id: 'TRNC',
    c: '#be123c',
    f: 'Neutrale',
    l: () => 'Repubblica Turca di Cipro del Nord (TRNC — Proclamata 15 Nov 1983 · Riconosciuta Solo da Turchia · Ris. ONU 541)',
    shortName: 'Cipro Nord (TRNC)',
    leader: 'Presidente Rauf Denktaş (Lefkoşa Nord · Proclamazione Unilaterale 15 Nov 1983 · Bandiera Turchia pre-Mar 1984)',
    capital: 'Lefkoşa (Nicosia Nord)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TRNC', 'NORTHERN_CYPRUS', 'KKTC'],
    isSubject: false,
  },
  BRN: {
    id: 'BRN',
    c: '#ca8a04',
    f: 'Neutrale',
    l: () => 'Negara Brunei Darussalam (Indipendenza Sovrana dal Regno Unito — 1° Gennaio 1984 · ASEAN · Commonwealth · ONU)',
    shortName: 'Brunei',
    leader: 'Sultano Hassanal Bolkiah (Bandar Seri Begawan · Indipendenza 1° Gen 1984)',
    capital: 'Bandar Seri Begawan',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BRN', 'BN', 'BRUNEI', 'BRUNEI_DARUSSALAM', 'NEGARA_BRUNEI_DARUSSALAM', '096'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI SOVRANI IN LIBERA ASSOCIAZIONE DEL 1986 (MHL, FSM)
  // ==========================================
  MHL: {
    id: 'MHL',
    c: '#0e7490',
    f: 'Alleati',
    l: () =>
      'Repubblica delle Isole Marshall (COFA USA 21 Ottobre 1986 · Capitale Majuro · Ex TTPI)',
    shortName: 'Isole Marshall',
    leader: 'Presidente Amata Kabua (Majuro · Compact of Free Association 21 Ott 1986)',
    capital: 'Majuro',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MHL', 'MH', 'MARSHALL_ISLANDS', 'ISOLE_MARSHALL', '584'],
    isSubject: false,
  },
  FSM: {
    id: 'FSM',
    c: '#0284c7',
    f: 'Alleati',
    l: () =>
      'Stati Federati di Micronesia (COFA USA 3 Novembre 1986 · Capitale Provvisoria Kolonia · Ex TTPI)',
    shortName: 'Micronesia (FSM)',
    leader: 'Presidente Tosiwo Nakayama (Kolonia / Pohnpei · Compact of Free Association 3 Nov 1986)',
    capital: 'Kolonia (Pohnpei)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FSM', 'FM', 'MICRONESIA', 'FEDERATED_STATES_OF_MICRONESIA', '583'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI SOVRANI DEL 1990 (NAM)
  // ==========================================
  NAM: {
    id: 'NAM',
    c: '#1d4ed8',
    f: 'Neutrale',
    l: () =>
      'Repubblica di Namibia (Indipendenza Sovrana dal Sudafrica — 21 Marzo 1990 · ONU 23 Apr · Walvis Bay Ancora SAF)',
    shortName: 'Namibia',
    leader: 'Presidente Sam Nujoma (SWAPO · Windhoek · Indipendenza 21 Mar 1990)',
    capital: 'Windhoek',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['NAM', 'NA', 'NAMIBIA', 'REPUBLIC_OF_NAMIBIA', 'REPUBBLICA_DI_NAMIBIA', '516'],
    isSubject: false,
  },

  // ==========================================
  // NUOVI STATI SOVRANI & ENTITÀ DEL 1991 (POST-URSS, POST-RSFJ & SECESSIONI)
  // ==========================================
  RUS_FED: {
    id: 'RUS_FED',
    c: '#2563eb',
    f: 'Neutrale',
    l: () => 'Federazione Russa (Rossija — Succede all’URSS nel Seggio P5 ONU · 25 Dicembre 1991 · CSI)',
    shortName: 'Russia',
    leader: "Presidente Boris El'cin (Mosca · Cremlino · 25 Dic 1991 · RUS_1991)",
    capital: 'Mosca',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RUS_FED', 'RUSSIAN_FEDERATION', 'FEDERAZIONE_RUSSA'],
    isSubject: false,
  },
  UKR: {
    id: 'UKR',
    c: '#eab308',
    f: 'Neutrale',
    l: () => 'Ucraina (Indipendenza 24 Ago / Referendum 1° Dic 1991 · CSI · Membro ONU dal 1945)',
    shortName: 'Ucraina',
    leader: 'Presidente Leonid Kravčuk (Kiev · Referendum 1° Dic 1991 · UKR_1991)',
    capital: 'Kiev',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UKR', 'UA', 'UKRAINE', 'UCRAINA'],
    isSubject: false,
  },
  BLR: {
    id: 'BLR',
    c: '#dc2626',
    f: 'Neutrale',
    l: () => 'Repubblica di Bielorussia (Indipendenza 25 Ago / Ridenominazione 19 Set 1991 · CSI · ONU dal 1945)',
    shortName: 'Bielorussia',
    leader: 'Presidente del Soviet Supremo Stanislav Šuškevič (Minsk · 19 Set 1991 · BLR_1991)',
    capital: 'Minsk',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BLR', 'BY', 'BELARUS', 'BIELORUSSIA'],
    isSubject: false,
  },
  MDA: {
    id: 'MDA',
    c: '#d97706',
    f: 'Neutrale',
    l: () => 'Repubblica di Moldavia (Indipendenza 27 Ago 1991 · CSI · Non Ancora ONU pre-1992)',
    shortName: 'Moldavia',
    leader: 'Presidente Mircea Snegur (Chișinău · 27 Ago 1991 · MDA_1990)',
    capital: 'Chișinău',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MDA', 'MD', 'MOLDOVA', 'MOLDAVIA'],
    isSubject: false,
  },
  GEO: {
    id: 'GEO',
    c: '#991b1b',
    f: 'Neutrale',
    l: () => 'Repubblica di Georgia (Indipendenza 9 Apr 1991 · Fuori CSI · Guerra di Tbilisi Dic 1991)',
    shortName: 'Georgia',
    leader: 'Presidente Zviad Gamsakhurdia (Tbilisi · 9 Apr 1991 · GEO_1990)',
    capital: 'Tbilisi',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GEO', 'GE', 'GEORGIA'],
    isSubject: false,
  },
  ARM: {
    id: 'ARM',
    c: '#ea580c',
    f: 'Neutrale',
    l: () => "Repubblica d'Armenia (Referendum 21 Set / Dich. 23 Set 1991 · CSI · Non Ancora ONU pre-1992)",
    shortName: 'Armenia',
    leader: 'Presidente Levon Ter-Petrosyan (Yerevan · 23 Set 1991 · ARM_1990)',
    capital: 'Yerevan',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ARM', 'AM', 'ARMENIA'],
    isSubject: false,
  },
  AZE: {
    id: 'AZE',
    c: '#0284c7',
    f: 'Neutrale',
    l: () => "Repubblica dell'Azerbaigian (Dich. 30 Ago / Atto 18 Ott 1991 · CSI · AZE_1991 · Non Ancora ONU)",
    shortName: 'Azerbaigian',
    leader: 'Presidente Ayaz Mutallibov (Baku · 18 Ott 1991 · AZE_1991)',
    capital: 'Baku',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AZE', 'AZ', 'AZERBAIJAN', 'AZERBAIGIAN'],
    isSubject: false,
  },
  KAZ: {
    id: 'KAZ',
    c: '#0891b2',
    f: 'Neutrale',
    l: () => 'Repubblica del Kazakistan (Indipendenza 16 Dic 1991 · Ultima Ex-URSS · CSI · KAZ_SSR_1953 Trans.)',
    shortName: 'Kazakistan',
    leader: 'Presidente Nursultan Nazarbaev (Alma-Ata · 16 Dic 1991 · Bandiera Transitoria)',
    capital: 'Alma-Ata',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KAZ', 'KZ', 'KAZAKHSTAN', 'KAZAKISTAN'],
    isSubject: false,
  },
  UZB: {
    id: 'UZB',
    c: '#0d9488',
    f: 'Neutrale',
    l: () => "Repubblica dell'Uzbekistan (Indipendenza 1° Set 1991 · CSI · UZB_1991 · Non Ancora ONU)",
    shortName: 'Uzbekistan',
    leader: 'Presidente Islam Karimov (Tashkent · 1° Set 1991 · UZB_1991)',
    capital: 'Tashkent',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UZB', 'UZ', 'UZBEKISTAN'],
    isSubject: false,
  },
  TKM: {
    id: 'TKM',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Turkmenistan (Indipendenza 27 Ott 1991 · CSI · Bandiera Transitoria TKM_SSR_1974)',
    shortName: 'Turkmenistan',
    leader: 'Presidente Saparmurat Niyazov (Ashgabat · 27 Ott 1991 · Bandiera Transitoria)',
    capital: 'Ashgabat',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TKM', 'TM', 'TURKMENISTAN'],
    isSubject: false,
  },
  KGZ: {
    id: 'KGZ',
    c: '#b91c1c',
    f: 'Neutrale',
    l: () => 'Repubblica del Kirghizistan (Indipendenza 31 Ago 1991 · CSI · Bandiera Transitoria KGZ_SSR_1952)',
    shortName: 'Kirghizistan',
    leader: 'Presidente Askar Akaev (Bishkek · 31 Ago 1991 · Bandiera Transitoria)',
    capital: 'Bishkek',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KGZ', 'KG', 'KYRGYZSTAN', 'KIRGHIZISTAN'],
    isSubject: false,
  },
  TJK: {
    id: 'TJK',
    c: '#16a34a',
    f: 'Neutrale',
    l: () => 'Repubblica del Tagikistan (Indipendenza 9 Set 1991 · CSI · Bandiera Transitoria TJK_1991)',
    shortName: 'Tagikistan',
    leader: 'Presidente Rahmon Nabiev (Dushanbe · 9 Set / Nov 1991 · TJK_1991)',
    capital: 'Dushanbe',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TJK', 'TJ', 'TAJIKISTAN', 'TAGIKISTAN'],
    isSubject: false,
  },
  SVN_REP: {
    id: 'SVN_REP',
    c: '#3b82f6',
    f: 'Neutrale',
    l: () => 'Repubblica di Slovenia (Dich. 25 Giu / Effettiva 8 Ott 1991 · SVN_1991 · Non Ancora ONU)',
    shortName: 'Slovenia',
    leader: 'Presidente Milan Kučan · PM Lojze Peterle (Lubiana · 8 Ott 1991 · SVN_1991)',
    capital: 'Lubiana',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SVN_REP', 'REPUBLIC_OF_SLOVENIA', 'SLOVENIA_1991'],
    isSubject: false,
  },
  HRV_REP: {
    id: 'HRV_REP',
    c: '#ef4444',
    f: 'Neutrale',
    l: () => 'Repubblica di Croazia (Dich. 25 Giu / Effettiva 8 Ott 1991 · Guerra vs JNA/RSK · CRO_1990)',
    shortName: 'Croazia',
    leader: 'Presidente Franjo Tuđman (Zagabria · 8 Ott 1991 · CRO_1990)',
    capital: 'Zagabria',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HRV_REP', 'REPUBLIC_OF_CROATIA', 'CROAZIA_1991'],
    isSubject: false,
  },
  MKD: {
    id: 'MKD',
    c: '#ca8a04',
    f: 'Neutrale',
    l: () => 'Repubblica di Macedonia (Ref. 8 Set / Dich. 17 Set 1991 · Stella YUG_MKD_1946 pre-Ago 1992)',
    shortName: 'Macedonia',
    leader: 'Presidente Kiro Gligorov (Skopje · 17 Set 1991 · JNA Ancora Presente)',
    capital: 'Skopje',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MKD', 'MACEDONIA_1991', 'REPUBLIC_OF_MACEDONIA'],
    isSubject: false,
  },
  RSK: {
    id: 'RSK',
    c: '#9333ea',
    f: 'Neutrale',
    l: () => 'Repubblica Serba di Krajina — RSK (Proclamata 19 Dic 1991 · Non Riconosciuta · Sostegno JNA)',
    shortName: 'Krajina (RSK)',
    leader: 'Presidente Milan Babić (Knin · 19 Dic 1991 · Non Riconosciuta)',
    capital: 'Knin',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['RSK', 'SERBIAN_KRAJINA', 'REPUBLIKA_SRPSKA_KRAJINA'],
    isSubject: false,
  },
  ICH: {
    id: 'ICH',
    c: '#047857',
    f: 'Neutrale',
    l: () => 'Repubblica Cecena di Ichkeria (Secessione 1°–2 Nov 1991 · Non Riconosciuta · ICH_1991)',
    shortName: 'Cecenia (Ichkeria)',
    leader: 'Presidente Džochar Dudaev (Grozny · 2 Nov 1991 · Non Riconosciuta)',
    capital: 'Grozny',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['ICH', 'ICHKERIA', 'CHECHNYA', 'CECENIA'],
    isSubject: false,
  },
  PMR: {
    id: 'PMR',
    c: '#991b1b',
    f: 'Neutrale',
    l: () => 'Repubblica Moldava di Pridnestrovie — Transnistria (PMR · 5 Nov / 1° Dic 1991 · Non Riconosciuta)',
    shortName: 'Transnistria (PMR)',
    leader: 'Presidente Igor Smirnov (Tiraspol · 1° Dic 1991 · 14ª Armata)',
    capital: 'Tiraspol',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['PMR', 'TRANSNISTRIA', 'PRIDNESTROVIE'],
    isSubject: false,
  },
  SML: {
    id: 'SML',
    c: '#0f766e',
    f: 'Neutrale',
    l: () => 'Repubblica del Somaliland (Proclamata 18 Mag 1991 · SNM · Non Riconosciuta · SML_1991)',
    shortName: 'Somaliland',
    leader: 'Presidente Abdirahman Ahmed Ali Tuur (Hargeisa · 18 Mag 1991 · Non Riconosciuta)',
    capital: 'Hargeisa',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['SML', 'SOMALILAND_1991', 'REPUBLIC_OF_SOMALILAND'],
    isSubject: false,
  },
  FRY: {
    id: 'FRY',
    c: '#355c7d',
    f: 'Neutrale',
    l: () => 'Repubblica Federale di Jugoslavia — Serbia e Montenegro (27 Apr 1992 · Embargo Ris. ONU 757 · FRY_1992)',
    shortName: 'RF Jugoslavia (Serbia–Montenegro)',
    leader: 'Presidente Dobrica Ćosić · Pres. Serbia Slobodan Milošević (Belgrado · 1992)',
    capital: 'Belgrado',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FRY', 'RFJ', 'SERBIA_MONTENEGRO', 'FR_YUGOSLAVIA'],
    isSubject: false,
  },
  BIH: {
    id: 'BIH',
    c: '#2e8b57',
    f: 'Neutrale',
    l: () => 'Repubblica di Bosnia ed Erzegovina (Indip. 3 Mar / CEE 6 Apr / ONU 22 Mag 1992 · BIH_1992)',
    shortName: 'Bosnia ed Erzegovina',
    leader: 'Presidente Alija Izetbegović (Sarajevo · 1992)',
    capital: 'Sarajevo',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BIH', 'BOSNIA_HERZEGOVINA', 'REPUBLIC_OF_BOSNIA'],
    isSubject: false,
  },
  SRPSKA: {
    id: 'SRPSKA',
    c: '#7b4b94',
    f: 'Neutrale',
    l: () => 'Republika Srpska (Proclamata 9 Gen / Rinominata 12 Ago 1992 · Non Riconosciuta · SRPSKA_1992)',
    shortName: 'Republika Srpska',
    leader: 'Presidente Radovan Karadžić · Gen. Ratko Mladić (Pale · 1992 · Non Riconosciuta)',
    capital: 'Pale',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['SRPSKA', 'REPUBLIKA_SRPSKA'],
    isSubject: false,
  },
  HERCEG_BOSNA: {
    id: 'HERCEG_BOSNA',
    c: '#d96b6b',
    f: 'Neutrale',
    l: () => 'Comunità Croata di Herceg-Bosna / HVO (1992 · Non Riconosciuta · HERCEG_BOSNA_1992)',
    shortName: 'Herceg-Bosna (HVO)',
    leader: 'Mate Boban (Grude / Mostar Ovest · 1992 · Non Riconosciuta)',
    capital: 'Grude / Mostar Ovest',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['HERCEG_BOSNA', 'HERZEG_BOSNIA', 'HVO'],
    isSubject: false,
  },
  NKR: {
    id: 'NKR',
    c: '#c97b36',
    f: 'Neutrale',
    l: () => 'Repubblica del Nagorno-Karabakh (Shusha & Lachin Mag 1992 · Non Riconosciuta · NKR_1992)',
    shortName: 'Nagorno-Karabakh',
    leader: 'Comitato di Difesa di Stato / Robert Kocharyan (Stepanakert · 1992 · Non Riconosciuta)',
    capital: 'Stepanakert',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['NKR', 'ARTSAKH', 'NAGORNO_KARABAKH'],
    isSubject: false,
  },
  ABK: {
    id: 'ABK',
    c: '#3b8c6e',
    f: 'Neutrale',
    l: () => 'Abcasia Separatista — Fronte del Gumista (Gagra Ott 1992 · Non Riconosciuta · ABK_1992)',
    shortName: 'Abcasia',
    leader: 'Presidente Vladislav Ardzinba (Gudauta · 1992 · Sukhumi Ancora GEO)',
    capital: 'Gudauta (de facto 1992)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['ABK', 'ABKHAZIA', 'ABCASIA'],
    isSubject: false,
  },
  SOS: {
    id: 'SOS',
    c: '#b58d3d',
    f: 'Neutrale',
    l: () => "Ossezia del Sud (Tregua di Soči 24 Giu / 14 Lug 1992 · Non Riconosciuta · SOS_1992)",
    shortName: 'Ossezia del Sud',
    leader: 'Torez Kulumbegov (Tskhinvali · 1992 · Non Riconosciuta)',
    capital: 'Tskhinvali',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['SOS', 'SOUTH_OSSETIA', 'OSSEZIA_DEL_SUD'],
    isSubject: false,
  },
  SVK_REP: {
    id: 'SVK_REP',
    c: '#3b82f6',
    f: 'Neutrale',
    l: () => 'Repubblica Slovacca (Slovenská republika · Divorzio di Velluto 1° Gen 1993 · ONU 19 Gen · SVK_1993)',
    shortName: 'Slovacchia',
    leader: 'Presidente Michal Kováč (dal 2 Mar 1993) · PM Vladimír Mečiar (Bratislava · 1993)',
    capital: 'Bratislava',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SVK_REP', 'SLOVAK_REPUBLIC', 'REPUBBLICA_SLOVACCA'],
    isSubject: false,
  },
  ERI: {
    id: 'ERI',
    c: '#d97706',
    f: 'Neutrale',
    l: () => 'Stato di Eritrea (Indipendenza Formale 24 Mag 1993 · ONU 28 Mag · ERI_1993 2:3)',
    shortName: 'Eritrea',
    leader: 'Presidente Isaias Afwerki (Asmara · 24 Mag 1993 · Referendum 99,8%)',
    capital: 'Asmara',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ERI', 'ER', 'ERITREA', 'STATE_OF_ERITREA'],
    isSubject: false,
  },
  APZB: {
    id: 'APZB',
    c: '#78716c',
    f: 'Neutrale',
    l: () => 'Provincia Autonoma della Bosnia Occidentale (APZB · 27 Set 1993 · Non Riconosciuta · APZB_1993)',
    shortName: 'Bosnia Occ. (APZB)',
    leader: 'Fikret Abdić (Velika Kladuša · Secessione 27 Set 1993 · Non Riconosciuta)',
    capital: 'Velika Kladuša',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['APZB', 'APWB', 'WESTERN_BOSNIA', 'BOSNIA_OCCIDENTALE'],
    isSubject: false,
  },
  PLW: {
    id: 'PLW',
    c: '#0ea5e9',
    f: 'Neutrale',
    l: () => 'Repubblica di Palau (Indipendenza 1° Ott 1994 · COFA USA · 185° ONU 15 Dic · PLW_1994)',
    shortName: 'Palau',
    leader: 'Presidente Kuniwo Nakamura (Koror · COFA USA 1° Ott 1994)',
    capital: 'Koror',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PLW', 'PW', 'PALAU', 'REPUBLIC_OF_PALAU'],
    isSubject: false,
  },
  PSE: {
    id: 'PSE',
    c: '#16a34a',
    f: 'Neutrale',
    l: () => 'Autorità Nazionale Palestinese — ANP (Accordo Gaza–Gerico 4 Mag 1994 · PSE_1988)',
    shortName: 'ANP / Palestina',
    leader: 'Presidente Yasser Arafat (Gaza / Gerico · dal 1° Lug 1994)',
    capital: 'Gaza (sede provvisoria ANP)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['PSE', 'PALESTINE', 'ANP', 'PNA', 'STATE_OF_PALESTINE'],
    isSubject: false,
  },
  AFG_TALIBAN: {
    id: 'AFG_TALIBAN',
    c: '#d6d3d1',
    f: 'Neutrale',
    l: () => 'Movimento dei Talebani (Kandahar & Sud Pashtun · Autunno 1994 · Bandiera Bianca)',
    shortName: 'Talebani (AFG)',
    leader: 'Mullah Mohammad Omar (Kandahar · Nov 1994)',
    capital: 'Kandahar',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['AFG_TALIBAN', 'TALIBAN', 'TALEBANI'],
    isSubject: false,
  },
  UNTAES: {
    id: 'UNTAES',
    c: '#4189dd',
    f: 'Neutrale',
    l: () => 'UNTAES — Amministrazione Transitoria ONU per la Slavonia Orientale, Baranja e Sirmia Occidentale (Ris. 1037 · 15 Gen 1996)',
    shortName: 'UNTAES (ONU · Slavonia Or.)',
    leader: 'Amministratore Transitorio ONU Gen. Jacques Paul Klein (Ris. 1037 · 15 Gen 1996)',
    capital: 'Vukovar',
    tier: 'mandate',
    overlordCode: 'UN',
    aliases: ['UNTAES', 'UNTAES_1996'],
    isSubject: true,
  },
  AFDL: {
    id: 'AFDL',
    c: '#dc2626',
    f: 'Neutrale',
    l: () => 'AFDL — Alleanza delle Forze Democratiche per la Liberazione del Congo-Zaire (Ott–Dic 1996 · Prima Guerra del Congo)',
    shortName: 'AFDL (Kabila · Zaire Est)',
    leader: 'Laurent-Désiré Kabila (AFDL · Sostegno RPA/UPDF · Goma / Bukavu · Dic 1996)',
    capital: 'Goma (de facto)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['AFDL', 'AFDL_1996'],
    isSubject: false,
  },
  HKSAR: {
    id: 'HKSAR',
    c: '#dc2626',
    f: 'Comintern',
    l: () => 'Regione Amministrativa Speciale di Hong Kong (HKSAR · RPC · “Un Paese, due sistemi” · 1° Lug 1997)',
    shortName: 'Hong Kong (HKSAR · RPC)',
    leader: "Capo dell'Esecutivo Tung Chee-hwa (1° Luglio 1997)",
    capital: 'Hong Kong',
    tier: 'autonomous',
    overlordCode: 'PRC',
    aliases: ['HKSAR', 'HKG_1997', 'HK_SAR'],
    isSubject: true,
  },
  COM_ANJ: {
    id: 'COM_ANJ',
    c: '#ea580c',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 75
        ? 'Anjouan (Ndzuwani) — Secessione de facto dalle Comore (Bandiera 25 Feb 1998 · Mohéli in Rientro)'
        : 'Anjouan & Mohéli — Secessione Unilaterale dalle Comore (3 / 11 Ago 1997 · Non Riconosciuta)',
    shortName: 'Anjouan (Comore)',
    leader: 'Foundi Abdallah Ibrahim (Anjouan · Secessione 3 Ago 1997 · Scontri Fazioni Dic 1998)',
    capital: 'Mutsamudu (Anjouan)',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['COM_ANJ', 'ANJOUAN', 'NDZUWANI'],
    isSubject: false,
  },
  RCD: {
    id: 'RCD',
    c: '#d97706',
    f: 'Neutrale',
    l: (s) =>
      s !== undefined && s >= 76
        ? 'RCD-Goma (Sostenuto da Ruanda / RPA · Accordo di Lusaka · Scissione Mag 1999)'
        : 'Ribelli RCD / MLC & Forze Ruandesi-Ugandesi (Seconda Guerra del Congo · Ago–Dic 1998)',
    shortName: 'RCD / Ribelli Est RDC',
    leader: 'Ernest Wamba dia Wamba (RCD · Goma) / RPA (Ruanda) & UPDF (Uganda)',
    capital: 'Goma / Kisangani',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['RCD', 'RCD_1998', 'RCD_GOMA'],
    isSubject: false,
  },
  PUNTLAND: {
    id: 'PUNTLAND',
    c: '#0284c7',
    f: 'Neutrale',
    l: () => 'Stato del Puntland di Somalia (Regione Autonoma Federale · 1° Ago 1998 · Non Secessionista)',
    shortName: 'Puntland (Somalia Auton.)',
    leader: 'Pres. Abdullahi Yusuf Ahmed (1° Agosto 1998)',
    capital: 'Garowe',
    tier: 'autonomous',
    overlordCode: 'SOM',
    aliases: ['PUNTLAND', 'SO_PUNTLAND'],
    isSubject: true,
  },
  MSAR: {
    id: 'MSAR',
    c: '#0d9488',
    f: 'Comintern',
    l: () => 'Regione Amministrativa Speciale di Macao (MSAR · RPC · “Un Paese, due sistemi” · 20 Dic 1999)',
    shortName: 'Macao (MSAR · RPC)',
    leader: 'Capo dell’Esecutivo Edmund Ho (dal 20 Dic 1999 · Un Paese, Due Sistemi)',
    capital: 'Macao',
    tier: 'autonomous',
    overlordCode: 'PRC',
    aliases: ['MSAR', 'MAC_1999', 'MAC_SAR'],
    isSubject: true,
  },
  UNTAET: {
    id: 'UNTAET',
    c: '#38bdf8',
    f: 'Neutrale',
    l: () => 'Timor Est — Amministrazione Transitoria ONU (UNTAET · Ris. 1272 · 25 Ott 1999)',
    shortName: 'Timor Est (UNTAET)',
    leader: 'Sérgio Vieira de Mello (UNTAET · Ris. ONU 1272 · 25 Ott 1999)',
    capital: 'Dili',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['UNTAET', 'TL_UNTAET'],
    isSubject: false,
  },
  UNMIK: {
    id: 'UNMIK',
    c: '#60a5fa',
    f: 'Neutrale',
    l: () => 'Kosovo — Amministrazione Provvisoria ONU / KFOR (UNMIK · Ris. 1244 · 10 Giu 1999)',
    shortName: 'Kosovo (UNMIK / KFOR)',
    leader: 'Bernard Kouchner (UNMIK) & NATO KFOR (Ris. ONU 1244 · 10 Giu 1999)',
    capital: 'Priština',
    tier: 'autonomous',
    overlordCode: 'FRY',
    aliases: ['UNMIK', 'XK_UNMIK'],
    isSubject: true,
  },
  MLC: {
    id: 'MLC',
    c: '#f59e0b',
    f: 'Neutrale',
    l: () => 'MLC — Mouvement de Libération du Congo (Nord Équateur / Gbadolite · 1999)',
    shortName: 'MLC (Nord Équateur)',
    leader: 'Jean-Pierre Bemba (MLC · Sostenuto da Uganda · Gbadolite)',
    capital: 'Gbadolite',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['MLC', 'CD_MLC'],
    isSubject: false,
  },
  RCD_ML: {
    id: 'RCD_ML',
    c: '#eab308',
    f: 'Neutrale',
    l: () => 'RCD-ML — Rassemblement Congolais pour la Démocratie / Kisangani (Ituri / Bunia · 1999)',
    shortName: 'RCD-ML (Ituri / Bunia)',
    leader: 'Ernest Wamba dia Wamba (RCD-ML · Sostenuto da Uganda · Ituri/Bunia)',
    capital: 'Bunia',
    tier: 'autonomous',
    overlordCode: null,
    aliases: ['RCD_ML', 'RCD-ML', 'RCD_KISANGANI'],
    isSubject: false,
  },
  SENUSSI: {
    id: 'SENUSSI',
    c: '#262b36',
    f: 'Neutrale',
    l: () => 'Ordine Senussita — Roccaforte di Kufra (Resistenza Cirenaica fino al 20 Gen 1931)',
    shortName: 'Senussia (Kufra)',
    leader: 'Omar al-Mukhtar · Ordine Senussita',
    capital: 'Kufra (Al-Jawf)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SENUSSI', 'SENUSSIA', 'KUFRA', 'CYRENAICA_SENUSSI'],
    isSubject: false,
  },
  WADAI: {
    id: 'WADAI',
    c: '#c27832',
    f: 'Neutrale',
    l: () => 'Sultanato del Wadai (Mamlakat Waddaï — Indipendente fino alla presa francese di Abéché del 2 Giu 1909)',
    shortName: 'Sultanato del Wadai',
    leader: 'Kolak (Sultano) Dud Murra',
    capital: 'Abéché',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['WADAI', 'OUADDAI', 'OUADDAÏ', 'WADDAI', 'WADAI_EMPIRE'],
    isSubject: false,
  },
  ARARAT: {
    id: 'ARARAT',
    c: '#b45309',
    f: 'Neutrale',
    l: () => 'Repubblica Curda di Ararat (Xoybûn — Monte Ağrı, 1927 – Set 1930)',
    shortName: 'Rep. di Ararat',
    leader: 'Ibrahim Heski · Gen. Ihsan Nuri Pasha (Xoybûn)',
    capital: 'Kurdava (Monte Ararat)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ARARAT', 'REPUBLIC_OF_ARARAT', 'KOMARA_AGIRIYE'],
    isSubject: false,
  },
  BEIYANG: {
    id: 'BEIYANG',
    c: '#c99b49',
    f: 'Neutrale',
    l: () => 'Repubblica di Cina — Governo Beiyang (Pechino · Bandiera a Cinque Colori)',
    shortName: 'Cina (Beiyang)',
    leader: 'Generalissimo Zhang Zuolin (Dayuanshuai)',
    capital: 'Pechino',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BEIYANG', 'BEIYANG_1912', 'CHI_BEIYANG', 'BEIYANG_GOVERNMENT'],
    isSubject: false,
  },
  RIF: {
    id: 'RIF',
    c: '#b91c1c',
    f: 'Neutrale',
    l: () => 'Repubblica Confederata delle Tribù del Rif (1921 – 27 Mag 1926)',
    shortName: 'Rep. del Rif',
    leader: 'Muhammad ibn Abd al-Karim (Abd el-Krim)',
    capital: 'Ajdir / Rif',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RIF', 'RIF_1921', 'REPUBLIC_OF_THE_RIF', 'REPUBBLICA_DEL_RIF'],
    isSubject: false,
  },
  ASIR: {
    id: 'ASIR',
    c: '#0f766e',
    f: 'Neutrale',
    l: () => "Emirato Idrisita dell'Asir (Indipendente fino al 21 Ott 1926)",
    shortName: "Emirato dell'Asir",
    leader: 'Ali ibn Muhammad al-Idrisi (Emirato Idrisita)',
    capital: 'Sabya',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ASIR', 'ASIR_1909', 'IDRISID_EMIRATE_OF_ASIR'],
    isSubject: false,
  },
  HEJAZ: {
    id: 'HEJAZ',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Regno Hascemita del Hejaz (Re Ali bin Hussein · Gedda & Medina fino a Dic 1925)',
    shortName: 'Regno del Hejaz',
    leader: 'Re Ali bin Hussein (Dinastia Hascemita)',
    capital: 'Gedda / Medina',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HEJAZ', 'HEJAZ_1917', 'KINGDOM_OF_HEJAZ', 'REGNO_DEL_HEJAZ'],
    isSubject: false,
  },
  UKR_SSR: {
    id: 'UKR_SSR',
    c: '#b91c1c',
    f: 'Comintern',
    l: () => "Repubblica Socialista Sovietica Ucraina (RSSU — Entità Separata Pre-URSS Dic 1922 · Capitale Charkov)",
    shortName: 'RSS Ucraina',
    leader: 'Christian Rakovskij (Presidente Sovnarkom RSSU)',
    capital: 'Charkov',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UKR_SSR', 'UKR_SSR_1919', 'RSSU', 'UKRAINIAN_SSR'],
    isSubject: false,
  },
  BLR_SSR: {
    id: 'BLR_SSR',
    c: '#dc2626',
    f: 'Comintern',
    l: () => "Repubblica Socialista Sovietica Bielorussa (RSSB — Perimetro Ridotto Pre-URSS Dic 1922)",
    shortName: 'RSS Bielorussa',
    leader: 'Alexander Cherviakov (Presidente CEC RSSB)',
    capital: 'Minsk',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BLR_SSR', 'BLR_SSR_1919', 'RSSB', 'BYELORUSSIAN_SSR'],
    isSubject: false,
  },
  GEO_SSR: {
    id: 'GEO_SSR',
    c: '#991b1b',
    f: 'Comintern',
    l: () => "Repubblica Socialista Sovietica di Georgia (Sovietizzata 25 Feb 1921 · Pre-RSFS Transcaucasica 1922)",
    shortName: 'RSS di Georgia',
    leader: 'Budu Mdivani / Filipp Makharadze (Revkom · SSRG)',
    capital: 'Tiflis (Tbilisi)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GEO_SSR', 'GEO_SSR_1921', 'SSRG', 'GEORGIAN_SSR'],
    isSubject: false,
  },
  ARM_SSR: {
    id: 'ARM_SSR',
    c: '#c2410c',
    f: 'Comintern',
    l: () => "Repubblica Socialista Sovietica d'Armenia (Pre-RSFS Transcaucasica 1922 · Trattato di Kars 13 Ott 1921)",
    shortName: "RSS d'Armenia",
    leader: 'Alexander Myasnikyan (Presidente Sovnarkom SSRA)',
    capital: 'Yerevan',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ARM_SSR', 'ARM_SSR_1920', 'SSRA', 'ARMENIAN_SSR'],
    isSubject: false,
  },
  AZE_SSR: {
    id: 'AZE_SSR',
    c: '#be123c',
    f: 'Comintern',
    l: () => "Repubblica Socialista Sovietica d'Azerbaigian (Pre-RSFS Transcaucasica 1922 · Nakhchivan Confermato Kars 1921)",
    shortName: "RSS d'Azerbaigian",
    leader: 'Nariman Narimanov (Presidente Sovnarkom AzSSR)',
    capital: 'Baku',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AZE_SSR', 'AZE_SSR_1921', 'AZSSR', 'AZERBAIJAN_SSR'],
    isSubject: false,
  },
  FER: {
    id: 'FER',
    c: '#e11d48',
    f: 'Comintern',
    l: () => "Repubblica dell'Estremo Oriente (FER — Stato Cuscinetto Filo-Sovietico · Pre-Nov 1922)",
    shortName: 'Estremo Oriente (FER)',
    leader: 'Alexander Krasnoshchyokov / Nikolaj Matveev (Čita)',
    capital: 'Čita',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FER', 'FER_1920', 'FAR_EASTERN_REPUBLIC', 'DVR'],
    isSubject: false,
  },
  PRIAMURYE: {
    id: 'PRIAMURYE',
    c: '#3b82f6',
    f: 'Neutrale',
    l: () => "Governo Provvisorio dell'Amur (Primor'e / Vladivostok — Golpe Bianco Fratelli Merkulov Mag 1921 · Appoggio JAP)",
    shortName: "Priamur'e (Bianchi)",
    leader: 'Spiridon Merkulov (Vladivostok · Occupazione Giapponese)',
    capital: 'Vladivostok',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['PRIAMURYE', 'PRIAMURYE_1921', 'PROVISIONAL_PRIAMURYE', 'AMUR_WHITE'],
    isSubject: false,
  },
  LIT_CEN: {
    id: 'LIT_CEN',
    c: '#d97706',
    f: 'Neutrale',
    l: () => 'Repubblica della Lituania Centrale (Wilno / Vilnius — Cuscinetto Filo-Polacco · Pre-Annessione Mar–Apr 1922)',
    shortName: 'Lituania Centrale',
    leader: 'Gen. Lucjan Żeligowski (Wilno)',
    capital: 'Wilno (Vilnius)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['LIT_CEN', 'LIT_CEN_1920', 'CENTRAL_LITHUANIA', 'LITUANIA_CENTRALE'],
    isSubject: false,
  },
  GEO_DR: {
    id: 'GEO_DR',
    c: '#7f1d1d',
    f: 'Neutrale',
    l: () => 'Repubblica Democratica di Georgia (Tbilisi — Indipendente incl. Batumi · Pre-Sovietizzazione Feb 1921)',
    shortName: 'Georgia (Rep. Dem.)',
    leader: 'Noe Zhordania (Presidente del Governo)',
    capital: 'Tbilisi (Tiflis)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GEO_DR', 'GEO_1918', 'DR_GEORGIA', 'GEORGIA_1918_1921'],
    isSubject: false,
  },
  HAIL: {
    id: 'HAIL',
    c: '#9a3412',
    f: 'Neutrale',
    l: () => "Emirato del Jabal Shammar (Ha’il — Dinastia Al Rashid · Pre-Conquista Saudita 2 Nov 1921)",
    shortName: "Jabal Shammar (Ha’il)",
    leader: "Abdullah bin Mutaib Al Rashid (Emiro di Ha’il)",
    capital: "Ha’il",
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['HAIL', 'HAIL_1920', 'JABAL_SHAMMAR', 'RASHIDI_EMIRATE'],
    isSubject: false,
  },
  GILAN: {
    id: 'GILAN',
    c: '#9f1239',
    f: 'Comintern',
    l: () => 'Repubblica Socialista Sovietica di Gilan (Persia — Rasht · Mirza Kuchik Khan · 1920–1921)',
    shortName: 'RSS di Gilan',
    leader: 'Mirza Kuchik Khan (Rasht)',
    capital: 'Rasht',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GILAN', 'GILAN_1920', 'PSSR', 'PERSIAN_SSR'],
    isSubject: false,
  },
  RUS_WHITE: {
    id: 'RUS_WHITE',
    c: '#d4d4d8',
    f: 'Neutrale',
    l: () => 'Movimento Bianco Russo (AFSR Denikin / Siberia Kolčak / Nord Miller · Guerra Civile 1919)',
    shortName: 'Russia Bianca (AFSR/Kolčak)',
    leader: 'Amm. A. Kolčak / Gen. A. Denikin / Gen. E. Miller',
    capital: 'Omsk / Novorossijsk / Arkhangelsk',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RUS_WHITE', 'WHITE_RUSSIA', 'AFSR', 'KOLCHAK', 'DENIKIN'],
    isSubject: false,
  },
  UKR_UNR: {
    id: 'UKR_UNR',
    c: '#3b82f6',
    f: 'Neutrale',
    l: () => 'Repubblica Popolare Ucraina (UNR — Direttorio Vynnyčenko / Petljura · Kiev 1918)',
    shortName: 'Ucraina (UNR)',
    leader: 'Volodymyr Vynnyčenko / Symon Petljura (Direttorio)',
    capital: 'Kiev',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UKR_UNR', 'UKR_UNR_1918', 'UNR', 'UPR', 'UKRAINIAN_PEOPLES_REPUBLIC'],
    isSubject: false,
  },
  ZUNR: {
    id: 'ZUNR',
    c: '#60a5fa',
    f: 'Neutrale',
    l: () => 'Repubblica Popolare dell’Ucraina Occidentale (ZUNR — Petrushevych · Galizia Orientale 1918)',
    shortName: 'Ucraina Occ. (ZUNR)',
    leader: 'Yevhen Petrushevych (Presidente del Consiglio Nazionale)',
    capital: 'Tarnopol / Stanislaviv',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ZUNR', 'ZUNR_1918', 'WUPR', 'WEST_UKRAINIAN_REPUBLIC'],
    isSubject: false,
  },
  DON_REP: {
    id: 'DON_REP',
    c: '#c28e2b',
    f: 'Neutrale',
    l: () => 'Grande Armata del Don (Repubblica del Don — Atamano Pëtr Krasnov · Novočerkassk 1918)',
    shortName: 'Repubblica del Don',
    leader: 'Atamano Pëtr Krasnov (Novočerkassk)',
    capital: 'Novočerkassk',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['DON_REP', 'DON_1918', 'DON_REPUBLIC', 'VSEVELIKOE_VOJSKO_DONSKOE'],
    isSubject: false,
  },
  AHE: {
    id: 'AHE',
    c: '#c2a25d',
    f: 'Asse',
    l: () => 'Impero Austro-Ungarico (Dissoluzione in Corso · Imperatore Carlo I · Vienna 31 Ott 1918)',
    shortName: 'Austria-Ungheria',
    leader: 'Imperatore Carlo I (Vienna — Pre-Villa Giusti 3 Nov 1918)',
    capital: 'Vienna',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AHE', 'AHE_1869', 'AUSTRIA_HUNGARY', 'KUK', 'IMPERO_AUSTRO_UNGARICO'],
    isSubject: false,
  },
  SHS: {
    id: 'SHS',
    c: '#4f8a8b',
    f: 'Neutrale',
    l: () => 'Stato degli Sloveni, Croati e Serbi (Consiglio Nazionale · Zagabria 29 Ott 1918 · Pre-Regno SCS)',
    shortName: 'Stato SHS',
    leader: 'Anton Korošec / Consiglio Nazionale SHS (Zagabria)',
    capital: 'Zagabria',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SHS', 'SHS_1918', 'STATE_OF_SHS', 'STATO_SHS'],
    isSubject: false,
  },
  SER: {
    id: 'SER',
    c: '#3d6cb9',
    f: 'Alleati',
    l: () => 'Regno di Serbia (Liberazione di Niš · Belgrado alla Vigilia 1° Nov 1918)',
    shortName: 'Regno di Serbia',
    leader: 'Re Pietro I / Principe Reggente Alessandro',
    capital: 'Niš (Belgrado alla vigilia 1° nov)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SER', 'SER_1882', 'KINGDOM_OF_SERBIA', 'REGNO_DI_SERBIA'],
    isSubject: false,
  },
  UKR_HETMAN: {
    id: 'UKR_HETMAN',
    c: '#60a5fa',
    f: 'Asse',
    l: () => 'Stato Ucraino — Etmanato di Pavlo Skoropadskyi (Protettorato Tedesco · Kiev 1918)',
    shortName: 'Stato Ucraino (Etmanato)',
    leader: 'Etmano Pavlo Skoropadskyi (Kiev)',
    capital: 'Kiev',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['UKR_HETMAN', 'UKR_HETMAN_1918', 'HETMANATE', 'UKRAINIAN_STATE'],
    isSubject: false,
  },
  ARM_DR: {
    id: 'ARM_DR',
    c: '#d97706',
    f: 'Neutrale',
    l: () => 'Prima Repubblica d’Armenia (Erevan — Indipendente 1918–1920 · Pre-Sovietizzazione Dic 1920)',
    shortName: 'Armenia (1ª Rep.)',
    leader: 'Alexander Khatisian (Presidente del Governo)',
    capital: 'Erevan',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ARM_DR', 'ARM_DR_1918', 'FIRST_REPUBLIC_ARMENIA'],
    isSubject: false,
  },
  AZE_DR: {
    id: 'AZE_DR',
    c: '#0284c7',
    f: 'Neutrale',
    l: () => 'Repubblica Democratica d’Azerbaigian (Baku — Indipendente 1918–1920 · Pre-Sovietizzazione Apr 1920)',
    shortName: 'Azerbaigian (Rep. Dem.)',
    leader: 'Nasib Yusifbeyli (Presidente del Consiglio dei Ministri)',
    capital: 'Baku',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['AZE_DR', 'AZE_DR_1918', 'DR_AZERBAIJAN'],
    isSubject: false,
  },
  BUKHARA_EMIR: {
    id: 'BUKHARA_EMIR',
    c: '#15803d',
    f: 'Neutrale',
    l: () => 'Emirato di Bukhara (Monarchia Manghit — Emiro Alim Khan · Pre-Caduta Set 1920)',
    shortName: 'Emirato di Bukhara',
    leader: 'Mohammed Alim Khan (Emiro di Bukhara)',
    capital: 'Bukhara',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BUKHARA_EMIR', 'EMIRATE_OF_BUKHARA'],
    isSubject: false,
  },
  KHIVA: {
    id: 'KHIVA',
    c: '#0f766e',
    f: 'Neutrale',
    l: () => 'Khanato di Khiva (Corasmia — Junaid Khan / Sayid Abdullah · Pre-Caduta Feb 1920)',
    shortName: 'Khanato di Khiva',
    leader: 'Sayid Abdullah Khan (reale: Junaid Khan)',
    capital: 'Khiva',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KHIVA', 'KHIVA_1917', 'KHANATE_OF_KHIVA'],
    isSubject: false,
  },
  FIN_RED: {
    id: 'FIN_RED',
    c: '#a82d2d',
    f: 'Comintern',
    l: () => 'Repubblica Socialista dei Lavoratori di Finlandia (Helsinki · Guerra Civile Finlandese Gen–Mag 1918)',
    shortName: 'Finlandia Rossa',
    leader: 'Kullervo Manner (Delegazione del Popolo)',
    capital: 'Helsinki',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FIN_RED', 'RED_FINLAND', 'FINLANDIA_ROSSA'],
    isSubject: false,
  },
  MDA_DR: {
    id: 'MDA_DR',
    c: '#4e7c9b',
    f: 'Neutrale',
    l: () => 'Repubblica Democratica Moldava (Bessarabia · Indipendente 6 Feb N.S. · Pre-Unione 9 Apr 1918 N.S.)',
    shortName: 'Moldavia (RDM)',
    leader: 'Ion Inculeț (Sfatul Țării)',
    capital: 'Chișinău',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['MDA_DR', 'MDR', 'BESSARABIA', 'MOLDAVIAN_DEMOCRATIC_REPUBLIC'],
    isSubject: false,
  },
  TCDF: {
    id: 'TCDF',
    c: '#7a5a3a',
    f: 'Neutrale',
    l: () => 'Commissariato / Sejm Transcaucasico (Tbilisi · Pre-Federazione 22 Apr & Tre Repubbliche Mag 1918)',
    shortName: 'Transcaucasia (Sejm)',
    leader: 'Evgeni Gegechkori / Nikolay Chkheidze',
    capital: 'Tbilisi (Tiflis)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['TCDF', 'TRANSCAUCASIA', 'TRANSCAUCASIAN_COMMISSARIAT'],
    isSubject: false,
  },
  MNE: {
    id: 'MNE',
    c: '#4f46e5',
    f: 'Alleati',
    l: () => 'Regno del Montenegro (Re Nicola I · Capitale Cettigne)',
    shortName: 'Regno del Montenegro',
    leader: 'Re Nicola I',
    capital: 'Cettigne',
    tier: 'sovereign',
    overlordCode: null,
    isSubject: false,
  },
  RUS_EMP: {
    id: 'RUS_EMP',
    c: '#1f6f4a',
    f: 'Alleati',
    l: () => 'Impero Russo (Zar Nicola II · PM Aleksandr Trepov · Capitale Pietrogrado)',
    shortName: 'Impero Russo',
    leader: 'Zar Nicola II (PM Aleksandr Trepov)',
    capital: 'Pietrogrado',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RUS_EMP', 'RUS_EMP_1914', 'RUSSIAN_EMPIRE'],
    isSubject: false,
  },
  POL_REGENCY: {
    id: 'POL_REGENCY',
    c: '#8b5e3c',
    f: 'Asse',
    l: () => 'Regno di Polonia degli Imperi Centrali (Atto del 5 Novembre 1916)',
    shortName: 'Regno di Polonia (1916)',
    leader: 'Consiglio Provvisorio di Stato (Tutela GER/AHE)',
    capital: 'Varsavia',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['POL_REGENCY', 'POL_REGENCY_1918'],
    isSubject: false,
  },
  RUS_PROV: {
    id: 'RUS_PROV',
    c: '#2e8b57',
    f: 'Alleati',
    l: () => 'Russia — Governo Provvisorio (Principe L’vov / Soviet di Pietrogrado · Pre-Repubblica Set 1917)',
    shortName: 'Russia (Gov. Provv.)',
    leader: 'Principe Georgij L’vov (Miljukov Est. / Kerenskij Giust.)',
    capital: 'Pietrogrado',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['RUS_PROV', 'RUS_PROV_1917', 'RUSSIAN_PROVISIONAL_GOVERNMENT'],
    isSubject: false,
  },
  GRE_ND: {
    id: 'GRE_ND',
    c: '#0ea5e9',
    f: 'Alleati',
    l: () => 'Governo Provvisorio di Difesa Nazionale (Salonicco — E. Venizelos · Scisma Nazionale Greco)',
    shortName: 'Grecia (Salonicco)',
    leader: 'Eleftherios Venizelos (Triumvirato di Salonicco)',
    capital: 'Salonicco',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['GRE_ND', 'GRE_ND_1917', 'VENIZELOS', 'NATIONAL_DEFENCE'],
    isSubject: false,
  },
  CRIMEA_PR: {
    id: 'CRIMEA_PR',
    c: '#38bdf8',
    f: 'Neutrale',
    l: () => 'Repubblica Popolare di Crimea (Kurultay Tataro · 26 Dic 1917 · Noman Çelebicihan)',
    shortName: 'Crimea (Kurultay)',
    leader: 'Noman Çelebicihan (Presidente Kurultay)',
    capital: 'Bachčysaraj / Simferopol’',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['CRIMEA_PR', 'CRIMEA_PR_1917', 'CRIMEAN_PEOPLES_REPUBLIC'],
    isSubject: false,
  },
  ALASH: {
    id: 'ALASH',
    c: '#eab308',
    f: 'Neutrale',
    l: () => 'Autonomia di Alash (Orenburg · 13 Dic 1917 · Alikhan Bukeikhanov)',
    shortName: 'Alash (Autonomia)',
    leader: 'Alikhan Bukeikhanov (Alash Orda)',
    capital: 'Semipalatinsk / Orenburg',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['ALASH', 'ALASH_1917', 'ALASH_AUTONOMY', 'ALASH_ORDA'],
    isSubject: false,
  },
  KOKAND: {
    id: 'KOKAND',
    c: '#f97316',
    f: 'Neutrale',
    l: () => 'Autonomia di Kokand / Turkestan (~10 Dic 1917 · Mustafa Shokay)',
    shortName: 'Kokand (Autonomia)',
    leader: 'Mustafa Shokay (Governo Provvisorio)',
    capital: 'Kokand',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KOKAND', 'KOKAND_1917', 'TURKESTAN_AUTONOMY'],
    isSubject: false,
  },
  SYR_OETA: {
    id: 'SYR_OETA',
    c: '#b45309',
    f: 'Alleati',
    l: () => 'OETA Est / Amministrazione Araba di Siria (Damasco — Emiro Faysal · Pre-Regno 1920)',
    shortName: 'Siria (OETA Est · Faysal)',
    leader: 'Emiro Faysal bin Hussein (Damasco)',
    capital: 'Damasco',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['SYR_OETA', 'OETA_EAST', 'ARAB_SYRIA_1919'],
    isSubject: false,
  },
  MEMEL: {
    id: 'MEMEL',
    c: '#b58d3d',
    f: 'Alleati',
    l: () => 'Territorio di Memel / Klaipėda (Mandato SdN · Alto Commissario Francese · 1920 – Gen 1923)',
    shortName: 'Memel (SdN)',
    leader: 'Gabriel Jean Petisné (Alto Commissario Francese · 1920 – Gen 1923)',
    capital: 'Memel (Klaipėda)',
    tier: 'mandate',
    overlordCode: 'FRA',
    aliases: ['MEMEL', 'MEMEL_1920', 'KLAIPEDA', 'MEMELLAND', 'TERRITORIO_DI_MEMEL'],
    isSubject: true,
  },
  FIUME: {
    id: 'FIUME',
    c: '#ad0031',
    f: 'Neutrale',
    l: () => 'Stato libero di Fiume (Fiumei Szabadállam · Freistaat Fiume · Slobodna Država Rijeka · ~28 km² · Rapallo 1920 – Tr. Roma 1924)',
    shortName: 'Fiume (Stato Libero)',
    leader: 'Gen. Gaetano Giardino (Gov. Mil. 17 Set 1923) · R. Zanella (esilio Kraljevica)',
    capital: 'Fiume (Rijeka)',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['FIUME', 'FIUME_1920', 'FREE_STATE_OF_FIUME', 'STATO_LIBERO_DI_FIUME'],
    isSubject: false,
  },
  BUKHARA: {
    id: 'BUKHARA',
    c: '#dc2626',
    f: 'Comintern',
    l: () => 'Repubblica Sovietica Popolare di Bukhara (BPSR — pre-Delimitazione Ott 1924)',
    shortName: 'Bukhara (BPSR)',
    leader: 'Fayzulla Khodzhayev (Presidente del Consiglio dei Commissari)',
    capital: 'Bukhara',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['BUKHARA', 'BUKHARA_1921', 'BPSR', 'BUKHARAN_PSR'],
    isSubject: false,
  },
  KHOREZM: {
    id: 'KHOREZM',
    c: '#b91c1c',
    f: 'Comintern',
    l: () => 'Repubblica Socialista Sovietica di Khorezm (KhSSR — Ott 1923 / pre-Delimitazione Ott 1924)',
    shortName: 'Khorezm (KhSSR)',
    leader: 'Consiglio dei Commissari del Popolo di Khorezm',
    capital: 'Khiva',
    tier: 'sovereign',
    overlordCode: null,
    aliases: ['KHOREZM', 'KHOREZM_1923', 'KHSSR', 'KHOREZM_SSR'],
    isSubject: false,
  },

  // ==========================================
  // FALLBACK NEUTRALE GENERALE
  // ==========================================
  NEU: {
    id: 'NEU',
    c: '#b5a98d',
    f: 'Neutrale',
    l: () => 'Nazione Indipendente (Neutrale)',
    shortName: 'Neutrale',
    tier: 'neutral_misc',
    overlordCode: null,
    aliases: ['NEUTRAL', 'INDEPENDENT', 'INDIPENDENTE', 'NON ALLINEATO'],
    isSubject: false,
  },
};

/**
 * 2. TABELLA DI DISPATCHING ALIAS
 * Mappatura completa e centralizzata che collega qualsiasi acronimo, codice ISO-2/3 o variante al codice canonico.
 */
export const OWNER_ALIASES: Record<string, string> = {
  // ISO-2 e sigle veloci
  DE: 'GER',
  DEU: 'GER',
  IT: 'ITA',
  GB: 'UK',
  GBR: 'UK',
  FR: 'FRA',
  US: 'USA',
  SU: 'SOV',
  RU: 'SOV',
  RUS: 'SOV',
  JP: 'JAP',
  JPN: 'JAP',
  CN: 'CHI',
  CHN: 'CHI',
  PL: 'POL',
  CZ: 'CZE',
  CS: 'CZE',
  SK: 'SLO',
  SVK: 'SLO',
  HU: 'HUN',
  RO: 'ROM',
  ROU: 'ROM',
  BG: 'BUL',
  BGR: 'BUL',
  GR: 'GRE',
  EL: 'GRE',
  AL: 'ALB',
  YU: 'YUG',
  DFJ: 'DFJ',
  YUG_DFJ: 'DFJ',
  NOVJ: 'DFJ',
  VN: 'VIE',
  VNM: 'VIE',
  DRV: 'VIE',
  VIETNAM: 'VIE',
  VIET_MINH: 'VIE',
  ID: 'IDN',
  IDN: 'IDN',
  INA: 'IDN',
  INDONESIA: 'IDN',
  AZR_1945: 'AZR_1945',
  AZERBAIJAN_PEOPLES_GOV: 'AZR_1945',
  TABRIZ_1945: 'AZR_1945',
  AMG: 'AMG',
  AMG_VG: 'AMG',
  AMG_FTT: 'AMG',
  TLT: 'AMG',
  FTT: 'AMG',
  STO: 'AMG',
  VUJA: 'VUJA',
  VUJA_FTT: 'VUJA',
  TLT_B: 'VUJA',
  FTT_B: 'VUJA',
  STT_B: 'VUJA',
  ZONA_B_TLT: 'VUJA',
  FNRJ: 'DFJ',
  SFRJ: 'DFJ',
  ITA_REP: 'ITA',
  CHI_WANG: 'WJ_CHI',
  ACC: 'ACC',
  ES: 'SPR',
  ESP: 'SPR',
  PT: 'POR',
  PRT: 'POR',
  SE: 'SWE',
  CH: 'SWI',
  CHE: 'SWI',
  AT: 'AUS',
  AUT: 'AUS',
  FI: 'FIN',
  NO: 'NOR',
  DK: 'DEN',
  DNK: 'DEN',
  NL: 'HOL',
  NLD: 'HOL',
  BE: 'BEL',
  LU: 'LUX',
  IE: 'IRE',
  EIR: 'IRE',
  IRL: 'IRE',
  IS: 'ICE',
  ISL: 'ICE',
  EE: 'EST',
  LV: 'LAT',
  LVA: 'LAT',
  LT: 'LIT',
  LTU: 'LIT',
  TR: 'TUR',
  IR: 'IRN',
  PER_IR: 'IRN',
  SA: 'SAU',
  YE: 'YEM',
  AF: 'AFG',
  IN: 'RAJ',
  IND: 'RAJ',
  PK: 'RAJ',
  PAK: 'PAK',
  HYD: 'HYD',
  KAS: 'KAS',
  BUR: 'BUR',
  BURMA: 'BUR',
  BIRMANIA: 'BUR',
  CEY: 'CEY',
  CEYLON: 'CEY',
  ISR: 'ISR',
  IL: 'ISR',
  ISRAEL: 'ISR',
  ISRAELE: 'ISR',
  PAS: 'PAS',
  PASUNDAN: 'PAS',
  NEGARA_PASUNDAN: 'PAS',
  MAD: 'MAD',
  MADURA: 'MAD',
  NEGARA_MADURA: 'MAD',
  MAL: 'MAL',
  MALAYA: 'MAL',
  FEDERATION_OF_MALAYA: 'MAL',
  AFIS: 'AFIS',
  SOM_AFIS: 'AFIS',
  RMS: 'RMS',
  REPUBLIK_MALUKU_SELATAN: 'RMS',
  SOUTH_MOLUCCAS: 'RMS',
  NIT: 'NIT',
  NEGARA_INDONESIA_TIMUR: 'NIT',
  ROK: 'ROK',
  SOUTH_KOREA: 'ROK',
  COREA_DEL_SUD: 'ROK',
  PRK: 'PRK',
  DPRK: 'PRK',
  RPDC: 'PRK',
  NORTH_KOREA: 'PRK',
  COREA_DEL_NORD: 'PRK',
  APG: 'APG',
  ALL_PALESTINE: 'APG',
  TUTTO_PALESTINA: 'APG',
  NSS: 'NSS',
  NEGARA_SUMATERA_SELATAN: 'NSS',
  NJT: 'NJT',
  NEGARA_JAWA_TIMUR: 'NJT',
  SAAR: 'SAAR',
  JOR: 'JOR',
  SY: 'SYR',
  SYR: 'SYR',
  LB: 'LEB',
  LEB: 'LEB',
  LBN: 'LEB',
  TANGER: 'TANGER',
  CA: 'CAN',
  AU: 'AST',
  NZ: 'NZL',
  ZA: 'SAF',
  ZAF: 'SAF',
  EG: 'EGY',
  IQ: 'IRQ',
  ET: 'ETH',
  LR: 'LBR',
  LIB: 'LBR',
  TH: 'SIA',
  THA: 'SIA',
  BR: 'BRA',
  AR: 'ARG',
  MX: 'MEX',
  CL: 'CHL',
  PE: 'PRU',
  PER: 'PRU',
  CO: 'COL',
  VE: 'VEN',
  EC: 'ECU',
  BO: 'BOL',
  PY: 'PAR',
  PRY: 'PAR',
  UY: 'URU',
  URY: 'URU',
  GT: 'GTM',
  SV: 'SLV',
  HN: 'HND',
  NI: 'NIC',
  CR: 'CRI',
  PA: 'PAN',
  CU: 'CUB',
  DO: 'DOM',
  HT: 'HAI',
  HTI: 'HAI',
  SM: 'SMR',
  VA: 'VAT',
  GI: 'GIB',
  AD: 'AND',
  LI: 'LIE',
  MC: 'MCO',
  MCO: 'MCO',
  MN: 'MON',
  MNG: 'MON',
  PH: 'PHL',
  PHI: 'PHL',
  NP: 'NEP',
  NPL: 'NEP',
  BT: 'BHU',
  BTN: 'BHU',

  // Varianti storiche ed esplicite
  PHILIPPINES: 'PHL',
  FILIPPINE: 'PHL',
  'COMMONWEALTH DELLE FILIPPINE': 'PHL',
  'COMMONWEALTH OF THE PHILIPPINES': 'PHL',
  TANNU_TUVA: 'TUV',
  'TANNU TUVA': 'TUV',
  TUVA: 'TUV',
  TYVA: 'TUV',
  LIBERIA: 'LBR',
  'REPUBBLICA DI LIBERIA': 'LBR',
  'REPUBLIC OF LIBERIA': 'LBR',
  MONGOLIA: 'MON',
  'REPUBBLICA POPOLARE MONGOLA': 'MON',
  'MONGOLIAN PEOPLE\'S REPUBLIC': 'MON',
  SAN_MARINO: 'SMR',
  'SAN MARINO': 'SMR',
  VATICAN: 'VAT',
  VATICANO: 'VAT',
  VATICAN_CITY: 'VAT',
  HOLY_SEE: 'VAT',
  GIBRALTAR: 'GIB',
  GIBILTERRA: 'GIB',
  ANDORRA: 'AND',
  'PRINCIPATO D\'ANDORRA': 'AND',
  'PRINCIPAT D\'ANDORRA': 'AND',
  LIECHTENSTEIN: 'LIE',
  'PRINCIPATO DEL LIECHTENSTEIN': 'LIE',
  FUERSTENTUM_LIECHTENSTEIN: 'LIE',
  'FÜRSTENTUM LIECHTENSTEIN': 'LIE',
  MONACO: 'MCO',
  'PRINCIPATO DI MONACO': 'MCO',
  'PRINCIPAUTÉ DE MONACO': 'MCO',
  'PRINCIPAUTE DE MONACO': 'MCO',
  AUSTRIA: 'AUS',
  OESTERREICH: 'AUS',
  SVIZZERA: 'SWI',
  SWITZERLAND: 'SWI',
  ROMANIA: 'ROM',
  POLONIA: 'POL',
  POLAND: 'POL',
  CECOSLOVACCHIA: 'CZE',
  CZECHOSLOVAKIA: 'CZE',
  GERMANIA: 'GER',
  GERMANY: 'GER',
  ITALIA: 'ITA',
  ITALY: 'ITA',
  RUSSIA: 'SOV',
  URSS: 'SOV',
  SSSR: 'SOV',
  'SOVIET UNION': 'SOV',
  'UNIONE SOVIETICA': 'SOV',
  'STATI UNITI': 'USA',
  'UNITED STATES': 'USA',
  'GRAN BRETAGNA': 'UK',
  'UNITED KINGDOM': 'UK',
  FRANCIA: 'FRA',
  FRANCE: 'FRA',
  VICHY: 'VIC',
  'FRANCIA DI VICHY': 'VIC',
  'FRANCIA_DI_VICHY': 'VIC',
  'STATO FRANCESE': 'VIC',
  'STATO_FRANCESE': 'VIC',
  'ETAT FRANCAIS': 'VIC',
  'ETAT_FRANCAIS': 'VIC',
  'FRANCE LIBRE': 'FFL_AEF',
  'FRANCE_LIBRE': 'FFL_AEF',
  'FRANCIA LIBERA': 'FFL_AEF',
  'FRANCIA_LIBERA': 'FFL_AEF',
  'DE GAULLE': 'FFL_AEF',
  'DE_GAULLE': 'FFL_AEF',
  GIAPPONE: 'JAP',
  JAPAN: 'JAP',
  BRASILE: 'BRA',
  BRAZIL: 'BRA',
  PERU: 'PRU',
  PERÙ: 'PRU',
  EGITTO: 'EGY',
  EGYPT: 'EGY',
  AFGHANISTAN: 'AFG',
  PRC: 'CCP_CHI',
  RPC: 'CCP_CHI',
  PEOPLES_REPUBLIC_OF_CHINA: 'CCP_CHI',
  RIS: 'IDN',
  REPUBLIK_INDONESIA_SERIKAT: 'IDN',
  DDR: 'DDR',
  RDT: 'DDR',
  GDR: 'DDR',
  EAST_GERMANY: 'DDR',
  LAO: 'LAO',
  LAOS: 'LAO',
  CAM: 'CAM',
  KHM: 'CAM',
  CAMBODIA: 'CAM',
  LBY: 'LBY',
  LY: 'LBY',
  LIBYA: 'LBY',
  LIBIA: 'LBY',
  REGNO_UNITO_DI_LIBIA: 'LBY',
  UNITED_KINGDOM_OF_LIBYA: 'LBY',
  'REGNO UNITO DI LIBIA': 'LBY',
  'UNITED KINGDOM OF LIBYA': 'LBY',
  KINGDOM_OF_LIBYA: 'LBY',
  REGNO_DI_LIBIA: 'LBY',
  FRN: 'FRN',
  FRN_1953: 'FRN',
  RHODESIA_NYASALAND: 'FRN',
  FEDERATION_OF_RHODESIA_AND_NYASALAND: 'FRN',
  CENTRAL_AFRICAN_FEDERATION: 'FRN',
  SUD: 'SUD',
  SDN: 'SUD',
  REPUBLIC_OF_SUDAN: 'SUD',
  'REPUBBLICA DEL SUDAN': 'SUD',
  MAR: 'MAR',
  MOR: 'MAR',
  MOROCCO: 'MAR',
  MAROCCO: 'MAR',
  TUN: 'TUN',
  TUNISIA: 'TUN',
  KINGDOM_OF_TUNISIA: 'TUN',
  GHA: 'GHA',
  GHANA: 'GHA',
  DOMINION_OF_GHANA: 'GHA',
  'DOMINION OF GHANA': 'GHA',
  'DOMINION DEL GHANA': 'GHA',
  CMR: 'CMR',
  CAMEROON: 'CMR',
  CAMERUN: 'CMR',
  TOG: 'TOG',
  TGO: 'TOG',
  MDG: 'MDG',
  COD: 'COD',
  CONGO_LEOPOLDVILLE: 'COD',
  KAT: 'KAT',
  KATANGA: 'KAT',
  SKAS: 'SKAS',
  SOUTH_KASAI: 'SKAS',
  SUD_KASAI: 'SKAS',
  CON_STA: 'CON_STA',
  SOM: 'SOM',
  SOMALIA: 'SOM',
  BEN: 'BEN',
  DAH: 'BEN',
  DAHOMEY: 'BEN',
  NER: 'NER',
  HVO: 'HVO',
  BFA: 'HVO',
  UPPER_VOLTA: 'HVO',
  CIV: 'CIV',
  TCD: 'TCD',
  CAF: 'CAF',
  COG: 'COG',
  CONGO_BRAZZAVILLE: 'COG',
  GAB: 'GAB',
  SEN: 'SEN',
  MLI: 'MLI',
  NGA: 'NGA',
  NIGERIA: 'NGA',
  MRT: 'MRT',
  CYP: 'CYP',
  CYPRUS: 'CYP',
  CIPRO: 'CYP',
  SL: 'SLE',
  SLE: 'SLE',
  SIERRA_LEONE: 'SLE',
  KW: 'KWT',
  KWT: 'KWT',
  KUW: 'KWT',
  KUWAIT: 'KWT',
  TGN: 'TGN',
  TANGANYIKA: 'TGN',
  TANGANICA: 'TGN',
  WS: 'WSM',
  WSM: 'WSM',
  WESTERN_SAMOA: 'WSM',
  SAMOA_OCCIDENTALI: 'WSM',
  RW: 'RWA',
  RWA: 'RWA',
  RWANDA: 'RWA',
  RUANDA: 'RWA',
  BI: 'BDI',
  BDI: 'BDI',
  BURUNDI: 'BDI',
  DZ: 'DZA',
  DZA: 'DZA',
  ALGERIA: 'DZA',
  JM: 'JAM',
  JAM: 'JAM',
  JAMAICA: 'JAM',
  GIAMAICA: 'JAM',
  TT: 'TTO',
  TTO: 'TTO',
  TRINIDAD: 'TTO',
  TRINIDAD_AND_TOBAGO: 'TTO',
  TRINIDAD_E_TOBAGO: 'TTO',
  UG: 'UGA',
  UGA: 'UGA',
  UGANDA: 'UGA',
  YAR: 'YAR',
  NORTH_YEMEN: 'YAR',
  YEMEN_ARAB_REPUBLIC: 'YAR',
  UNTEA: 'UNTEA',
  KE: 'KEN',
  KEN: 'KEN',
  KENYA: 'KEN',
  ZAN: 'ZAN',
  ZANZIBAR: 'ZAN',
  SULTANATE_OF_ZANZIBAR: 'ZAN',
  MYS: 'MAL',
  MALAYSIA: 'MAL',
  FEDERATION_OF_MALAYSIA: 'MAL',
  TZA: 'TZA',
  TANZANIA: 'TZA',
  UNITED_REPUBLIC_OF_TANZANIA: 'TZA',
  UNITED_REPUBLIC_OF_TANGANYIKA_AND_ZANZIBAR: 'TZA',
  MWI: 'MWI',
  MALAWI: 'MWI',
  STATE_OF_MALAWI: 'MWI',
  MLT: 'MLT',
  MALTA: 'MLT',
  STATE_OF_MALTA: 'MLT',
  ZMB: 'ZMB',
  ZAMBIA: 'ZMB',
  REPUBLIC_OF_ZAMBIA: 'ZMB',
  GMB: 'GMB',
  GAMBIA: 'GMB',
  THE_GAMBIA: 'GMB',
  MDV: 'MDV',
  MALDIVES: 'MDV',
  MALDIVE_ISLANDS: 'MDV',
  SGP: 'SGP',
  SINGAPORE: 'SGP',
  REPUBLIC_OF_SINGAPORE: 'SGP',
  RHO: 'RHO',
  RHODESIA: 'RHO',
  RHODESIA_UDI: 'RHO',
  GUY: 'GUY',
  GUYANA: 'GUY',
  BWA: 'BWA',
  BOTSWANA: 'BWA',
  REPUBLIC_OF_BOTSWANA: 'BWA',
  LSO: 'LSO',
  LESOTHO: 'LSO',
  KINGDOM_OF_LESOTHO: 'LSO',
  BRB: 'BRB',
  BARBADOS: 'BRB',
  YMD: 'YMD',
  SOUTH_YEMEN: 'YMD',
  SOUTHERN_YEMEN: 'YMD',
  YEMEN_DEL_SUD: 'YMD',
  BIA: 'BIA',
  BIAFRA: 'BIA',
  REPUBLIC_OF_BIAFRA: 'BIA',
  NRU: 'NRU',
  NAURU: 'NRU',
  MUS: 'MUS',
  MAURITIUS: 'MUS',
  SWZ: 'SWZ',
  SWAZILAND: 'SWZ',
  GNQ: 'GNQ',
  EQUATORIAL_GUINEA: 'GNQ',
  TON: 'TON',
  TONGA: 'TON',
  FJI: 'FJI',
  FIJI: 'FJI',
  FIGI: 'FJI',
  OMN: 'OMN',
  OMAN: 'OMN',
  SULTANATE_OF_OMAN: 'OMN',
  GRUNK: 'GRUNK',
  KHMER_ROUGE: 'GRUNK',
  KHMER_ROSSI: 'GRUNK',
  BGD: 'BGD',
  BANGLADESH: 'BGD',
  BHR: 'BHR',
  BAHRAIN: 'BHR',
  BAHREIN: 'BHR',
  QAT: 'QAT',
  QATAR: 'QAT',
  ARE: 'ARE',
  UAE: 'ARE',
  EAU: 'ARE',
  UNITED_ARAB_EMIRATES: 'ARE',
  RAK: 'RAK',
  RAS_AL_KHAIMAH: 'RAK',
  ZAI: 'ZAI',
  ZAR: 'ZAI',
  ZR: 'ZAI',
  ZAIRE: 'ZAI',
  BS: 'BHS',
  BHS: 'BHS',
  BAHAMAS: 'BHS',
  COMMONWEALTH_OF_THE_BAHAMAS: 'BHS',
  GW: 'GNB',
  GNB: 'GNB',
  GUINEA_BISSAU: 'GNB',
  GD: 'GRD',
  GRD: 'GRD',
  GRENADA: 'GRD',
  MZ: 'MOZ',
  MOZ: 'MOZ',
  MOZAMBIQUE: 'MOZ',
  CV: 'CPV',
  CPV: 'CPV',
  CAPE_VERDE: 'CPV',
  KM: 'COM',
  COM: 'COM',
  COMOROS: 'COM',
  ST: 'STP',
  STP: 'STP',
  SAO_TOME: 'STP',
  PG: 'PNG',
  PNG: 'PNG',
  PAPUA_NEW_GUINEA: 'PNG',
  AO: 'AGO',
  AGO: 'AGO',
  ANGOLA: 'AGO',
  AGO_FNLA: 'AGO_FNLA',
  FNLA: 'AGO_FNLA',
  AGO_UNITA: 'AGO_UNITA',
  UNITA: 'AGO_UNITA',
  SR: 'SUR',
  SUR: 'SUR',
  SURINAME: 'SUR',
  TL: 'TLS',
  TLS: 'TLS',
  EAST_TIMOR: 'TLS',
  SC: 'SYC',
  SYC: 'SYC',
  SEY: 'SYC',
  SEYCHELLES: 'SYC',
  EH: 'RASD',
  RASD: 'RASD',
  SADR: 'RASD',
  POLISARIO: 'RASD',
  WESTERN_SAHARA: 'RASD',
  DJI: 'DJI',
  DJ: 'DJI',
  DJIBOUTI: 'DJI',
  GIBUTI: 'DJI',
  ERI_EPLF: 'ERI_EPLF',
  EPLF: 'ERI_EPLF',
  ELF: 'ERI_EPLF',
  ERITREA_EPLF: 'ERI_EPLF',
  ERITREA_REBELS: 'ERI_EPLF',
  SLB: 'SLB',
  SB: 'SLB',
  SOLOMON_ISLANDS: 'SLB',
  ISOLE_SALOMONE: 'SLB',
  TVL: 'TVL',
  TV: 'TVL',
  TUVALU: 'TVL',
  DMA: 'DMA',
  DM: 'DMA',
  DOMINICA: 'DMA',
  COMMONWEALTH_OF_DOMINICA: 'DMA',
  LCA: 'LCA',
  LC: 'LCA',
  SAINT_LUCIA: 'LCA',
  SANTA_LUCIA: 'LCA',
  KIR: 'KIR',
  KI: 'KIR',
  KIRIBATI: 'KIR',
  VCT: 'VCT',
  VC: 'VCT',
  SAINT_VINCENT_AND_THE_GRENADINES: 'VCT',
  SAINT_VINCENT: 'VCT',
  CAM_DK: 'CAM_DK',
  DEMOCRATIC_KAMPUCHEA: 'CAM_DK',
  KHMER_ROUGE_DK: 'CAM_DK',
  ZWE: 'ZWE',
  ZW: 'ZWE',
  ZIMBABWE: 'ZWE',
  VUT: 'VUT',
  VU: 'VUT',
  VANUATU: 'VUT',
  BLZ: 'BLZ',
  BZ: 'BLZ',
  BELIZE: 'BLZ',
  ATG: 'ATG',
  AG: 'ATG',
  ANTIGUA: 'ATG',
  ANTIGUA_AND_BARBUDA: 'ATG',
  ANTIGUA_E_BARBUDA: 'ATG',
  KNA: 'KNA',
  KN: 'KNA',
  SAINT_KITTS_AND_NEVIS: 'KNA',
  SAINT_KITTS: 'KNA',
  ST_KITTS: 'KNA',
  TRNC: 'TRNC',
  NORTHERN_CYPRUS: 'TRNC',
  KKTC: 'TRNC',
  BRN: 'BRN',
  BN: 'BRN',
  BRUNEI: 'BRN',
  BRUNEI_DARUSSALAM: 'BRN',
  NEGARA_BRUNEI_DARUSSALAM: 'BRN',
  NAM: 'NAM',
  NA: 'NAM',
  NAMIBIA: 'NAM',
  REPUBLIC_OF_NAMIBIA: 'NAM',
  REPUBBLICA_DI_NAMIBIA: 'NAM',
  RUS_FED: 'RUS_FED',
  RUSSIAN_FEDERATION: 'RUS_FED',
  UKR: 'UKR',
  BLR: 'BLR',
  MDA: 'MDA',
  GEO: 'GEO',
  ARM: 'ARM',
  AZE: 'AZE',
  KAZ: 'KAZ',
  UZB: 'UZB',
  TKM: 'TKM',
  KGZ: 'KGZ',
  TJK: 'TJK',
  SVN_REP: 'SVN_REP',
  HRV_REP: 'HRV_REP',
  MKD: 'MKD',
  RSK: 'RSK',
  ICH: 'ICH',
  PMR: 'PMR',
  SML: 'SML',
  FRY: 'FRY',
  BIH: 'BIH',
  SRPSKA: 'SRPSKA',
  HERCEG_BOSNA: 'HERCEG_BOSNA',
  NKR: 'NKR',
  ABK: 'ABK',
  SOS: 'SOS',
  SVK_REP: 'SVK_REP',
  ERI: 'ERI',
  APZB: 'APZB',
  PLW: 'PLW',
  PSE: 'PSE',
  AFG_TALIBAN: 'AFG_TALIBAN',
  UNTAES: 'UNTAES',
  UNTAES_1996: 'UNTAES',
  AFDL: 'AFDL',
  AFDL_1996: 'AFDL',
  HKSAR: 'HKSAR',
  HKG_1997: 'HKSAR',
  HK_SAR: 'HKSAR',
  COM_ANJ: 'COM_ANJ',
  ANJOUAN: 'COM_ANJ',
  RCD: 'RCD',
  RCD_1998: 'RCD',
  RCD_GOMA: 'RCD',
  PUNTLAND: 'PUNTLAND',
  SO_PUNTLAND: 'PUNTLAND',
  MSAR: 'MSAR',
  MAC_1999: 'MSAR',
  MAC_SAR: 'MSAR',
  UNTAET: 'UNTAET',
  TL_UNTAET: 'UNTAET',
  UNMIK: 'UNMIK',
  XK_UNMIK: 'UNMIK',
  MLC: 'MLC',
  CD_MLC: 'MLC',
  RCD_ML: 'RCD_ML',
  RCD_KISANGANI: 'RCD_ML',
};

/**
 * Registra gli alias definiti all'interno di CANONICAL_OWNERS
 */
for (const [canonKey, cfg] of Object.entries(CANONICAL_OWNERS)) {
  if (cfg.aliases) {
    for (const al of cfg.aliases) {
      const up = al.toUpperCase();
      if (!OWNER_ALIASES[up]) {
        OWNER_ALIASES[up] = canonKey;
      }
    }
  }
}

/**
 * 3. DIZIONARIO GLOBALE DIRETTO RETROCOMPATIBILE
 * Fornisce a tutte le parti dell'applicazione e ai test l'accesso diretto via `OWNERS[key]`.
 * Include ogni codice canonico e ogni alias reindirizzato all'oggetto di configurazione canonico.
 */
export const OWNERS: Record<string, OwnerConfig> = { ...CANONICAL_OWNERS };

for (const [alias, canonKey] of Object.entries(OWNER_ALIASES)) {
  if (CANONICAL_OWNERS[canonKey]) {
    OWNERS[alias] = CANONICAL_OWNERS[canonKey];
  }
}

export const OWN_FALLBACK: OwnerConfig = {
  id: 'NEU',
  c: '#5a5f66',
  f: 'Neutrale',
  l: () => '—',
  shortName: '—',
  tier: 'neutral_misc',
  overlordCode: null,
  isSubject: false,
};

/**
 * Mappa gli step intercalati (DIC 1936..DIC 1946, codici 77..85) al rispettivo
 * step base (0..18) così che le regole post-belliche (>= 18/19) in resolveOwnerMetaBase
 * e canonicalizeOwnerCode non producano leak cronologici (es. Germania Est SBZ nel 1943 o post-1946 nel DIC 1946).
 */
function mapIntercalatedStep(step?: number): number | undefined {
  if (step === undefined) return undefined;
  if ((step >= 86 && step <= 122) || step === 77 || step === 78) return 0;
  if (step === 79) return 2;
  if (step === 80) return 5;
  if (step === 81) return 7;
  if (step === 82) return 11;
  if (step === 83) return 13;
  if (step === 84 || step === 85) return 18;
  return step;
}

/**
 * Risolve un qualsiasi codice, acronimo o toponimo nel suo codice proprietario canonico.
 */
export function canonicalizeOwnerCode(o: string, _step?: number): string {
  if (!o) return 'NEU';
  const cleanKey = o.trim().toUpperCase();
  const baseStep = mapIntercalatedStep(_step);
  if (baseStep !== undefined && baseStep < 19 && (cleanKey === 'IND' || cleanKey === 'IN' || cleanKey === 'PK' || cleanKey === 'PAK')) {
    return 'RAJ';
  }
  if (baseStep !== undefined && baseStep >= 19) {
    if (cleanKey === 'IND' || cleanKey === 'IN') return 'IND';
    if (cleanKey === 'PAK' || cleanKey === 'PK') return 'PAK';
  }
  if (CANONICAL_OWNERS[cleanKey]) return cleanKey;
  if (OWNER_ALIASES[cleanKey]) return OWNER_ALIASES[cleanKey];
  return cleanKey;
}

/**
 * Restituisce i metadati storici dell'owner garantendo zero eccezioni e fallback pulito.
 */
export function getOwnerMeta(o: string, _step?: number): OwnerConfig {
  const baseStep = mapIntercalatedStep(_step);
  const raw = resolveOwnerMetaBase(o, baseStep);
  if (_step === undefined) return raw;
  const out = applyChronologicalStateOverrides(raw, _step);
  if (baseStep !== _step) {
    const origL = out.l;
    return {
      ...out,
      l: (s: number) => origL(mapIntercalatedStep(s) ?? s),
    };
  }
  return out;
}

function resolveOwnerMetaBase(o: string, _step?: number): OwnerConfig {
  if (!o) return OWN_FALLBACK;
  const cleanKey = o.trim().toUpperCase();
  if (_step !== undefined && _step < 19 && (cleanKey === 'IND' || cleanKey === 'PK')) {
    return CANONICAL_OWNERS['RAJ'] || OWN_FALLBACK;
  }
  if (_step !== undefined && _step >= 19 && (cleanKey === 'IND' || cleanKey === 'IN')) {
    return CANONICAL_OWNERS['IND'] || OWN_FALLBACK;
  }
  if (_step !== undefined && _step >= 19 && (cleanKey === 'PAK' || cleanKey === 'PK')) {
    return CANONICAL_OWNERS['PAK'] || OWN_FALLBACK;
  }
  const direct = OWNERS[cleanKey] || OWNERS[o];
  const meta = direct || CANONICAL_OWNERS[canonicalizeOwnerCode(cleanKey, _step)] || OWN_FALLBACK;
  if (_step !== undefined && _step >= 19 && (meta.id === 'CCP_CHI' || meta.id === 'CCP')) {
    if (_step >= 29) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Repubblica Popolare Cinese (RPC — Trasferimento Sovietico della Ferrovia Cinese di Changchun 31 Dic 1952 · Port Arthur e Dalian Base URSS fino al 1955 · Stallo sulla MDL in Corea)',
        shortName: 'Repubblica Popolare Cinese (RPC)',
        leader: 'Presidente Mao Zedong · Premier Zhou Enlai · Comandante PVA Peng Dehuai · Comandante EPL Zhu De · Gen. Zhang Guohua (Lhasa)',
        capital: 'Beijing (Pechino)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 28) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Repubblica Popolare Cinese (RPC — Ingresso Pacifico dell\'EPL a Lhasa Set–Ott 1951 & Negoziati di Panmunjom / Linea MDL in Corea)',
        shortName: 'Repubblica Popolare Cinese (RPC)',
        leader: 'Presidente Mao Zedong · Premier Zhou Enlai · Comandante PVA Peng Dehuai · Comandante EPL Zhu De · Gen. Zhang Guohua (18ª Armata EPL a Lhasa)',
        capital: 'Beijing (Pechino)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 27) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Repubblica Popolare Cinese (RPC — Accordo dei 17 Punti sul Tibet 23 Mag 1951 & Fronte PVA sulla Linea Kansas/Wyoming in Corea)',
        shortName: 'Repubblica Popolare Cinese (RPC)',
        leader: 'Presidente Mao Zedong · Premier Zhou Enlai · Comandante PVA Peng Dehuai · Comandante EPL Zhu De',
        capital: 'Beijing (Pechino)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 26) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Repubblica Popolare Cinese (RPC — Intervento PVA in Corea Ott 1950 & Conquista di Chamdo in Tibet Ott 1950)',
        shortName: 'Repubblica Popolare Cinese (RPC)',
        leader: 'Presidente Mao Zedong · Premier Zhou Enlai · Comandante PVA Peng Dehuai · Comandante EPL Zhu De',
        capital: 'Beijing (Pechino)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 25) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Repubblica Popolare Cinese (RPC — Trattato di Alleanza Sino-Sovietico del 14 Febbraio 1950 & Conquista di Hainan e Zhoushan)',
        shortName: 'Repubblica Popolare Cinese (RPC)',
        leader: 'Presidente Mao Zedong · Premier Zhou Enlai · Comandante in Capo EPL Zhu De',
        capital: 'Beijing (Pechino)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 24) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Repubblica Popolare Cinese (RPC — Proclamazione del 1° Ottobre 1949 a Pechino)',
        shortName: 'Repubblica Popolare Cinese (RPC)',
        leader: 'Presidente Mao Zedong (Governo Centrale Popolare) · Premier & Esteri Zhou Enlai · Comandante EPL Zhu De',
        capital: 'Beijing (Pechino — Ripristinata e Rinominata da Beiping il 1° Ott 1949)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 23) {
      return {
        ...meta,
        f: 'Comintern',
        l: () => 'Partito Comunista Cinese — Esercito Popolare di Liberazione (PCC / EPL — Beiping, Nanchino & Shanghai)',
        shortName: 'Cina Popolare (PCC / EPL)',
        leader: 'Mao Zedong (Presidente del PCC) · Zhu De (Comandante in Capo dell\'EPL) · Liu Shaoqi · Zhou Enlai',
        capital: 'Beiping (Pechino — Comitato Centrale & QG EPL)',
        tier: 'autonomous',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Partito Comunista Cinese — Esercito Popolare di Liberazione (PCC / EPL)',
      shortName: 'Cina Popolare (PCC / EPL)',
      leader: 'Mao Zedong (Presidente del PCC) · Zhu De (Comandante in Capo dell\'EPL) · Lin Biao · Zhou Enlai',
      capital: 'Harbin (Quartier Generale Nord-Est) / Shaanxi Settentrionale (Comitato Centrale)',
      tier: 'autonomous',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'CHI') {
    if (_step >= 25) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Repubblica di Cina (ROC — Chiang Kai-shek Riassume la Presidenza a Taipei il 1° Marzo 1950)',
        shortName: 'Repubblica di Cina (Taiwan / ROC)',
        leader: 'Presidente Chiang Kai-shek (dal 1° mar 1950) · Premier Chen Cheng · Gen. Sun Li-jen',
        capital: 'Taipei (Taiwan)',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 24) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Repubblica di Cina (Governo Nazionalista KMT — Ritiro a Taipei, 7 Dicembre 1949)',
        shortName: 'Repubblica di Cina (Taiwan / ROC)',
        leader: 'Presidente f.f. Li Zongren · Direttore Gen. KMT Chiang Kai-shek · Premier Yan Xishan · Gov. Chen Cheng (Taiwan)',
        capital: 'Taipei (Taiwan — Capitale Provvisoria dal 7 Dicembre 1949)',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 23) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Repubblica di Cina (Governo Nazionalista KMT — Capitale Provvisoria a Guangzhou)',
        shortName: 'Repubblica di Cina (KMT)',
        leader: 'Presidente f.f. Li Zongren · Premier Yan Xishan (dal 12 giu) · Chiang Kai-shek (Direttore Generale KMT)',
        capital: 'Guangzhou (Canton — Capitale Provvisoria)',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Cina (Governo Nazionale del Kuomintang — Nanchino)',
      shortName: 'Repubblica di Cina (KMT)',
      leader: 'Generalissimo Chiang Kai-shek (Presidente del Governo Nazionale) · Chang Chun (Primo Ministro) · Chen Cheng',
      capital: 'Nanjing (Nanchino)',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'ITA') {
    if (_step >= 21) {
      return {
        ...meta,
        f: 'Alleati',
        l: () =>
          _step >= 29
            ? 'Repubblica Italiana (Presidenza Einaudi · Governo De Gasperi VII · Entrata in Vigore della CECA 23 Luglio 1952 & NATO)'
            : _step >= 23
            ? 'Repubblica Italiana (Presidenza Einaudi · Governo De Gasperi V & Fondatore NATO)'
            : 'Repubblica Italiana (Costituzione del 1948 — Presidenza Einaudi)',
        shortName: 'Repubblica Italiana',
        leader:
          _step >= 23
            ? 'Presidente Luigi Einaudi · Alcide De Gasperi (Presidente del Consiglio)'
            : 'Presidente Luigi Einaudi (dal 12 mag 1948) · Alcide De Gasperi (Presidente del Consiglio)',
        capital: 'Roma',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica Italiana (Governo De Gasperi — Assemblea Costituente)',
      shortName: 'Repubblica Italiana',
      leader: 'Enrico De Nicola (Capo Provvisorio dello Stato) — Alcide De Gasperi (Presidente del Consiglio)',
      capital: 'Roma',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step === 18 && meta.id === 'ITA') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno d\'Italia (Governo Parri — Luogotenenza di Umberto II)',
      shortName: 'Regno d\'Italia',
      leader: 'Umberto di Savoia (Luogotenente Generale) — Ferruccio Parri (Presidente del Consiglio / CLN)',
      capital: 'Roma',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 14 && _step < 18 && meta.id === 'ITA') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno d\'Italia (Governo Bonomi — Roma Capitale Liberata & Cobelligeranza)',
      shortName: 'Regno d\'Italia',
      leader: 'Umberto di Savoia (Luogotenente) — Ivanoe Bonomi (Presidente del Consiglio / CLN)',
      capital: 'Roma',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step === 13 && meta.id === 'ITA') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno d\'Italia (Regno del Sud — Cobelligerante con gli Alleati)',
      shortName: 'Regno d\'Italia',
      leader: 'Re Vittorio Emanuele III — Maresciallo Pietro Badoglio (Capo del Governo)',
      capital: 'Brindisi / Salerno',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step < 13 && meta.id === 'ITA') {
    return {
      ...meta,
      f: 'Asse',
      l: (s) => (s >= 1 ? 'Regno d\'Italia (Impero AOI)' : 'Regno d\'Italia'),
      shortName: 'Italia',
      leader: 'Benito Mussolini (Capo del Governo e Duce del Fascismo) — Re Vittorio Emanuele III',
      capital: 'Roma',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && (meta.id === 'DFJ' || meta.id === 'YUG')) {
    if (_step >= 21) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica Federativa Popolare di Jugoslavia (FNRJ — Rottura Tito-Stalin & Espulsione dal Cominform, 28 Giugno 1948)',
        shortName: 'Jugoslavia (FNRJ)',
        leader: 'Maresciallo Josip Broz Tito (Primo Ministro e Segretario Gen. KPJ) · Ivan Ribar (Presidium)',
        capital: 'Beograd (Belgrado)',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Federativa Popolare di Jugoslavia (FNRJ — Maresciallo Tito)',
      shortName: 'Jugoslavia (FNRJ)',
      leader: 'Maresciallo Josip Broz Tito (Primo Ministro e Comandante Supremo) — Ivan Ribar (Presidente del Presidium)',
      capital: 'Beograd (Belgrado)',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 16 && meta.id === 'YUG') {
    return {
      ...meta,
      f: 'Alleati',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step < 19 && meta.id === 'DFJ') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Jugoslavia Federale Democratica (Demokratska Federativna Jugoslavija — Maresciallo Tito)',
      shortName: 'Jugoslavia (DFJ)',
      leader: 'Maresciallo Josip Broz Tito / Ivan Šubašić',
      capital: 'Beograd (Belgrado)',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && (meta.id === 'AMG' || meta.id === 'TLT')) {
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step >= 21
          ? 'Territorio Libero di Trieste — Zona A (AMG-FTT · Dichiarazione Tripartita 1948)'
          : 'Territorio Libero di Trieste — Zona A (Governo Militare Alleato AMG-FTT)',
      shortName: 'Trieste (Zona A TLT)',
      leader: 'Magg. Gen. Sir Terence Airey (Comandante Generale AMG-FTT / TRUST & BETFOR)',
      capital: 'Trieste',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'VUJA') {
    return {
      ...meta,
      f: _step >= 21 ? 'Neutrale' : 'Comintern',
      l: () =>
        _step >= 21
          ? 'Territorio Libero di Trieste — Zona B (VUJA · Amministrazione Militare Jugoslava)'
          : 'Territorio Libero di Trieste — Zona B (VUJA — Vojna Uprava Jugoslovenske Armije)',
      shortName: 'Trieste (Zona B VUJA)',
      leader: 'Gen. Mirko Lenac (Comandante VUJA — Amministrazione Militare Jugoslava)',
      capital: 'Koper (Capodistria)',
      tier: 'international',
      isSubject: true,
      overlordCode: 'DFJ',
    };
  }
  if (_step !== undefined && _step >= 12 && _step < 14 && (meta.id === 'FFL_AEF' || meta.id === 'FFL')) {
    return {
      ...meta,
      c: '#4c6a9c',
      shortName: 'Francia (CFLN)',
      l: () => 'Comitato Francese di Liberazione Nazionale (CFLN — Unificazione Francia Libera & Africa Francese)',
      capital: 'Algeri (Capitale del CFLN / Impero Francese Unificato)',
      leader: 'Général Charles de Gaulle · Général Henri Giraud (Co-Presidenti del CFLN)',
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 14 && (meta.id === 'FFL_AEF' || meta.id === 'FFL')) {
    return {
      ...meta,
      c: '#4c6a9c',
      shortName: 'Francia (GPRF)',
      l: () => 'Gouvernement Provisoire de la République Française (GPRF — De Gaulle)',
      capital: 'Parigi (Capitale della Repubblica Francese)',
      leader: 'Général Charles de Gaulle (Président du GPRF)',
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'SIA' || meta.id === 'THA')) {
    if (_step >= 19) {
      return {
        ...meta,
        f: 'Neutrale',
        shortName: 'Thailandia',
        l: () => 'Regno di Thailandia (Ratcha-anachak Thai — Post-Trattato di Washington & ONU)',
        leader: 'Re Bhumibol Adulyadej (Rama IX) / P.M. Thawan Thamrongnawasawat',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Neutrale',
      shortName: 'Thailandia',
      l: () => 'Regno di Thailandia (Governo di Pace Seri Thai — Reggente Pridi Banomyong & Seni Pramoj)',
      leader: 'Reggente Pridi Banomyong / P.M. Seni Pramoj',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 24 && meta.id === 'BRD') {
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step >= 29
          ? 'Repubblica Federale Tedesca (RFT / BRD — Entrata in Vigore della CECA 23 Luglio 1952 & Trattato Generale di Bonn 26 Maggio 1952)'
          : 'Repubblica Federale Tedesca (RFT / BRD — Primo Governo Adenauer & Accordi del Petersberg, Nov 1949)',
      shortName: 'Germania Ovest (RFT)',
      leader: 'Presidente Theodor Heuss · Cancelliere Konrad Adenauer · Alta Commissione Alleata AHK (McCloy/Donnelly, Kirkpatrick, François-Poncet)',
      capital: 'Bonn (Capitale Provvisoria Federale dal 3 Novembre 1949)',
      tier: 'autonomous',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'GER') {
    if (_step >= 23) {
      return {
        ...meta,
        f: 'Comintern',
        shortName: 'Germania Est (SBZ)',
        l: () => 'Zona d\'Occupazione Sovietica (SBZ — Deutscher Volksrat · Amministrazione SMAD)',
        leader: 'Gen. Vasilij Čujkov (SMAD) · Wilhelm Pieck & Walter Ulbricht (SED / Volksrat)',
        capital: 'Berlin (Ost-Berlin)',
        overlordCode: null,
      };
    }
    if (_step >= 21) {
      return {
        ...meta,
        f: 'Alleati',
        shortName: 'Germania Occupata',
        l: () => 'Germania Occupata (Trizona Occidentale & SMAD — Crisi del Kontrollrat)',
        leader: 'Governatori Alleati (Clay, Robertson, Kœnig) · SMAD (Sokolovskij) · Parlamentarischer Rat (Bonn)',
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Germania (ACC)',
      l: () => 'Germania Occupata (Consiglio di Controllo Alleato — Alliierter Kontrollrat)',
      leader: 'Allied Control Council (Žukov, Eisenhower, Montgomery, Kœnig)',
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'JAP') {
    if (_step >= 29) {
      return {
        ...meta,
        f: 'Alleati',
        shortName: 'Giappone',
        l: () =>
          'Giappone (Nihon-koku — Fine dell\'Occupazione Alleata SCAP e Ripristino della Piena Sovranità Nazionale il 28 Aprile 1952 · Trattato di Sicurezza USA–Giappone)',
        leader: 'Imperatore Hirohito · Primo Ministro Shigeru Yoshida (Piena Sovranità Ripristinata il 28 Aprile 1952)',
        capital: 'Tokyo',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    const japPm =
      _step >= 22
        ? 'Shigeru Yoshida'
        : _step >= 21
        ? 'Hitoshi Ashida'
        : _step >= 19
        ? 'Tetsu Katayama'
        : 'Naruhiko Higashikuni / Kijūrō Shidehara';
    const scapCmd =
      _step >= 27
        ? "Gen. Matthew Ridgway (SCAP dall'11 Apr 1951)"
        : 'General of the Army Douglas MacArthur (SCAP)';
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Giappone (SCAP)',
      l: () =>
        _step >= 28
          ? 'Giappone (Firma del Trattato di Pace di San Francisco 8 Set 1951 — Ancora Sotto Occupazione Alleata SCAP fino all\'Entrata in Vigore del 28 Aprile 1952)'
          : _step >= 27
          ? 'Giappone (Occupazione Alleata SCAP — Nessun Trattato di Pace di San Francisco fino a Set 1951)'
          : _step >= 22
          ? 'Giappone (Costituzione del 1947 — Occupazione SCAP & Linea Dodge)'
          : _step >= 19
          ? 'Giappone (Costituzione Democratica del 3 Maggio 1947 — Occupazione SCAP)'
          : 'Giappone (Occupazione Alleata SCAP — Generale Douglas MacArthur)',
      leader: `${scapCmd} / Imperatore Hirohito · P.M. ${japPm}`,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'AUS' || meta.id === 'AUT')) {
    if (_step >= 32) {
      return {
        ...meta,
        f: 'Neutrale',
        shortName: 'Austria',
        l: () => "Repubblica d'Austria (Trattato di Stato 15 Mag / 27 Lug 1955 & Neutralità Permanente 26 Ott 1955 · Membro ONU 14 Dic 1955)",
        leader: 'Presidente Theodor Körner · Cancelliere Julius Raab · Min. Esteri Leopold Figl',
        capital: 'Vienna (Wien)',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Austria (ACA)',
      l: () =>
        _step >= 19
          ? 'Repubblica d\'Austria (Seconda Repubblica — Commissione Alleata & Governo Figl)'
          : 'Repubblica d\'Austria (Commissione Alleata per l\'Austria & Governo Karl Renner)',
      leader:
        _step >= 19
          ? 'Allied Commission for Austria · Presidente Karl Renner · Cancelliere Leopold Figl'
          : 'Allied Commission for Austria / Cancelliere Karl Renner',
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'UK') {
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step >= 32
          ? "Regno Unito di Gran Bretagna e Irlanda del Nord (Regina Elisabetta II · Governo Anthony Eden dal 6 Apr 1955 · Patto di Baghdad & Stato d'Emergenza a Cipro)"
          : _step >= 29
          ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Ascesa al Trono della Regina Elisabetta II il 6 Febbraio 1952 · Governo Churchill · Emergenza Mau Mau in Kenya & Rottura Diplomatica con l\'Iran)'
          : _step >= 28
          ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Churchill dal 26 Ott 1951 · Re Giorgio VI · Guerriglia nel Canale di Suez & Embargo su Abadan)'
          : _step >= 27
          ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Attlee · NATO/SHAPE & Crisi di Abadan)'
          : _step >= 23
          ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Attlee & Fondatore NATO)'
          : _step >= 19
          ? 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Attlee & Decolonizzazione)'
          : 'Regno Unito di Gran Bretagna e Irlanda del Nord (Governo Laburista Attlee)',
      shortName: 'Regno Unito',
      leader:
        _step >= 32
          ? 'Regina Elisabetta II · Primo Ministro Sir Anthony Eden (Conservatore, dal 6 Apr 1955) · Segretario agli Esteri Selwyn Lloyd (dal Dic 1955)'
          : _step >= 29
          ? 'Regina Elisabetta II (ascesa al trono il 6 Febbraio 1952 dopo la morte di Re Giorgio VI) · Primo Ministro Winston Churchill · Segretario agli Esteri Anthony Eden'
          : _step >= 28
          ? 'Re Giorgio VI (ancora regnante al 31 Dic 1951) · Primo Ministro Winston Churchill (Conservatore, dal 26 Ott 1951) · Segretario agli Esteri Anthony Eden'
          : _step >= 27
          ? 'Re Giorgio VI · Primo Ministro Clement Attlee (Labour) · Segretario agli Esteri Herbert Morrison (dal Mar 1951)'
          : 'Re Giorgio VI · Primo Ministro Clement Attlee (Labour) · Segretario agli Esteri Ernest Bevin',
      capital: 'Londra',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && (meta.id === 'FRA' || meta.id === 'F_COL' || meta.id === 'F_AOF' || meta.id === 'FFL_AEF' || meta.id === 'F_AEF')) {
    const fraPm = _step >= 32 ? 'Edgar Faure' : _step >= 29 ? 'Antoine Pinay' : _step >= 28 ? 'René Pleven' : _step >= 27 ? 'Henri Queuille' : _step >= 24 ? 'Georges Bidault' : _step >= 22 ? 'Henri Queuille' : _step >= 20 ? 'Robert Schuman' : 'Paul Ramadier';
    const fraPres = _step >= 30 ? 'René Coty' : 'Vincent Auriol';
    const fraTag =
      _step >= 32 && meta.id === 'FRA'
        ? "NATO · UEO · Evacuazione Hải Phòng (16 Mag) · Guerra d'Algeria & Protettorati Nordafrica · "
        : _step >= 29 && meta.id === 'FRA'
        ? 'NATO/SHAPE · Entrata in Vigore della CECA (23 Lug 1952) · Evacuazione di Hòa Bình & Difesa di Nà Sản · '
        : _step >= 28 && meta.id === 'FRA'
        ? 'NATO/SHAPE · Ratifica Trattato CECA (in vigore Lug 1952) · Offensiva di Hòa Bình · '
        : _step >= 27 && meta.id === 'FRA'
        ? 'NATO/SHAPE · Trattato CECA (18 Apr 1951) · '
        : _step >= 23 && meta.id === 'FRA'
        ? 'Fondatore NATO · '
        : '';
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step === 19
          ? 'Quatrième République Française (Unione Francese — Presidente Vincent Auriol · P.M. Paul Ramadier)'
          : `Quatrième République Française (Unione Francese — ${fraTag}Presidente ${fraPres} · P.M. ${fraPm})`,
      shortName: 'Francia (IVe République)',
      leader: `Presidente ${fraPres} · Presidente del Consiglio ${fraPm}`,
      capital: 'Parigi',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'IRN' || meta.id === 'IR')) {
    if (_step >= 32) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => "Stato Imperiale dell'Iran (Adesione al Patto di Baghdad / CENTO il 3 Novembre 1955 · Conferenza di Bandung)",
        shortName: 'Iran',
        leader: "Shahanshah Mohammad Reza Pahlavi · Primo Ministro Hossein Ala' (Patto di Baghdad 3 Nov 1955)",
        capital: 'Teheran',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Stato Imperiale dell\'Iran (Shahanshah Mohammad Reza Pahlavi)',
      shortName: 'Iran',
      leader: 'Shahanshah Mohammad Reza Pahlavi · Primo Ministro Ahmad Qavam (Qavam os-Saltaneh)',
      capital: 'Teheran',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'IRQ' || meta.id === 'IQ')) {
    if (_step >= 32) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => "Regno dell'Iraq (Co-Fondatore e Sede del Patto di Baghdad — 24 Febbraio 1955)",
        shortName: 'Iraq',
        leader: "Re Faysal II · Primo Ministro Nuri al-Sa'id (Patto di Baghdad 24 Feb 1955)",
        capital: 'Baghdad',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Regno dell\'Iraq (Regno Hascemita — Governo Civile)',
      shortName: 'Iraq',
      leader: 'Re Faisal II (Reggente \'Abd al-Ilah) · Primo Ministro Salih Jabr',
      capital: 'Baghdad',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step === 18 && (meta.id === 'EGY' || meta.id === 'EG')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Regno d\'Egitto (Ricorso all\'ONU contro la Presenza Militare Britannica)',
      shortName: 'Egitto',
      leader: 'Re Faruq I · Primo Ministro Mahmoud an-Nukrashi Pasha',
      capital: 'Il Cairo',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && _step < 22 && (meta.id === 'JOR' || meta.id === 'JO')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Regno Hascemita di Transgiordania (Indipendenza del 25 Maggio 1946)',
      shortName: 'Transgiordania',
      leader: 'Re Abdullah I bin Al-Hussein · Primo Ministro Samir al-Rifai · Ten. Gen. John Bagot Glubb (Glubb Pasha)',
      capital: 'Amman',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'SYR' || meta.id === 'SY')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Repubblica Siriana (Indipendenza Sovrana — Ritiro Truppe Anglo-Francesi)',
      shortName: 'Siria',
      leader: 'Presidente Shukri al-Quwatli · Primo Ministro Jamil Mardam Bey',
      capital: 'Damasco',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'LEB' || meta.id === 'LB' || meta.id === 'LBN')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Repubblica Libanese (Indipendenza Sovrana — Evacuazione Anglo-Francese)',
      shortName: 'Libano',
      leader: 'Presidente Béchara El Khoury · Primo Ministro Riad Al Solh',
      capital: 'Beirut',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'TANGER' || meta.id === 'TANGIER')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () =>
        _step >= 19
          ? 'Zona Internazionale di Tangeri (Statut de 1945 — Porto Franco)'
          : 'Zona Internazionale di Tangeri (Amministrazione Internazionale Restaurata)',
      shortName: 'Tangeri',
      leader:
        _step >= 21
          ? 'Comité de Contrôle / Adm. H. F. L. K. van Vredenburch'
          : 'Comité de Contrôle / Adm. Luís Magalhães Correia',
      capital: 'Tanger',
      tier: 'international',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'USA') {
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step >= 22
          ? 'Stati Uniti d\'America (Rielezione Truman · Ponte Aereo & ERP, Dic 1948)'
          : _step >= 19
          ? 'Stati Uniti d\'America (Dottrina Truman & Piano Marshall)'
          : 'Stati Uniti d\'America (Vittoria Globale & Nazioni Unite)',
      shortName: 'Stati Uniti d\'America',
      leader:
        _step >= 22
          ? 'Presidente Harry S. Truman (Rieletto il 2 Nov 1948 — Fair Deal & Contenimento)'
          : 'Presidente Harry S. Truman (33º Presidente degli Stati Uniti)',
      capital: 'Washington, D.C.',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 23 && meta.id === 'CAN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step >= 29
          ? 'Dominion del Canada (Regina Elisabetta II dal 6 Feb 1952 · 10 Province & NATO)'
          : 'Dominion del Canada (10 Province con Terranova dal 31 Marzo 1949 · Membro Fondatore NATO)',
      shortName: 'Canada',
      leader:
        _step >= 29
          ? 'Primo Ministro Louis St. Laurent · Regina Elisabetta II (dal 6 Feb 1952) · Gov.-Gen. Vincent Massey'
          : 'Primo Ministro Louis St. Laurent · Re Giorgio VI',
      capital: 'Ottawa',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'CAN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () =>
        _step >= 22
          ? 'Dominion del Canada (Governo St. Laurent & Negoziati Patto Atlantico)'
          : _step >= 19
          ? 'Dominion del Canada (Canadian Citizenship Act 1947 & Ricostruzione)'
          : 'Dominion del Canada (Vittoria Alleata & Membro Fondatore ONU)',
      shortName: 'Canada',
      leader:
        _step >= 22
          ? 'Primo Ministro Louis St. Laurent (dal 15 Novembre 1948) · Re Giorgio VI'
          : 'Primo Ministro William Lyon Mackenzie King · Re Giorgio VI',
      capital: 'Ottawa',
      tier: 'dominion',
      overlordCode: 'UK',
      isSubject: true,
    };
  }
  if (_step !== undefined && meta.id === 'DEN') {
    if (_step >= 19) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Regno di Danimarca (Kongeriget Danmark)',
        shortName: 'Danimarca',
        leader: 'Re Federico IX · Primo Ministro Knud Kristensen',
        capital: 'Copenaghen',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step === 18) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Regno di Danimarca (Liberato — Membro Fondatore ONU)',
        shortName: 'Danimarca',
        leader: 'Re Cristiano X · Primo Ministro Vilhelm Buhl',
        capital: 'Copenaghen',
        isSubject: false,
        overlordCode: null,
      };
    }
  }
  if (_step !== undefined && meta.id === 'FIN') {
    if (_step >= 19) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica di Finlandia (Trattato di Pace di Parigi — Neutralità Sovrana)',
        shortName: 'Finlandia',
        leader: 'Presidente Juho Kusti Paasikivi · Primo Ministro Mauno Pekkala',
        capital: 'Helsinki',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step === 18) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica di Finlandia (Dopoguerra — Governo Paasikivi & Commissione di Controllo ACC)',
        shortName: 'Finlandia',
        leader: 'Presidente Carl Gustaf Emil Mannerheim · Primo Ministro Juho Kusti Paasikivi',
        capital: 'Helsinki',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step === 17) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica di Finlandia (Fine della Guerra di Lapponia)',
        shortName: 'Finlandia',
        leader: 'Presidente Carl Gustaf Emil Mannerheim · Primo Ministro Juho Kusti Paasikivi',
        capital: 'Helsinki',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step === 16) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Repubblica di Finlandia (Armistizio di Mosca & Guerra di Lapponia)',
        shortName: 'Finlandia',
        leader: 'Presidente C.G.E. Mannerheim · Gen. Hjalmar Siilasvuo',
        capital: 'Helsinki',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 9 && _step <= 15) {
      return {
        ...meta,
        f: 'Asse',
        l: () => 'Repubblica di Finlandia (Guerra di Continuazione — Jatkosota)',
        shortName: 'Finlandia',
        leader: _step >= 15 ? 'Maresciallo Carl Gustaf Emil Mannerheim (Presidente)' : 'Presidente Risto Ryti · Maresciallo C.G.E. Mannerheim',
        capital: 'Helsinki',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 7 && _step <= 8) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica di Finlandia (Post-Guerra d\'Inverno — Tregua Armata)',
        shortName: 'Finlandia',
        leader: 'Presidente Risto Ryti · Maresciallo C.G.E. Mannerheim',
        capital: 'Helsinki',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Repubblica di Finlandia',
      shortName: 'Finlandia',
      leader: 'Presidente Kyösti Kallio · Maresciallo C.G.E. Mannerheim',
      capital: 'Helsinki',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 16 && meta.id === 'BEL') {
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Belgio',
      l: () =>
        _step >= 29
          ? 'Regno del Belgio (Re Baldovino · Entrata in Vigore della CECA il 23 Luglio 1952 & NATO)'
          : _step >= 28
          ? 'Regno del Belgio (Abdicazione di Re Leopoldo III il 16 Luglio 1951 & Ascesa al Trono di Re Baldovino il 17 Luglio 1951 · NATO & CECA)'
          : _step >= 27
          ? 'Regno del Belgio (Delega al Principe Reale Baldovino · Trattato CECA 18 Apr 1951 & NATO/SHAPE)'
          : _step >= 26
          ? 'Regno del Belgio (Crisi della Questione Reale — Poteri Delegati al Principe Reale Baldovino, 11 Ago 1950 · NATO & Benelux)'
          : _step >= 23
          ? 'Regno del Belgio (Unione Doganale Benelux & Fondatore NATO 1949)'
          : _step >= 21
          ? 'Regno del Belgio (Unione Doganale Benelux & Patto di Bruxelles 1948)'
          : _step >= 19
          ? 'Regno del Belgio (Governo Spaak III · Piano Marshall & Benelux)'
          : 'Regno del Belgio',
      leader:
        _step >= 29
          ? 'Re Baldovino · P.M. Jean Van Houtte (dal 15 Gen 1952)'
          : _step >= 28
          ? 'Re Baldovino (asceso al trono il 17 Luglio 1951 dopo l\'abdicazione di Leopoldo III del 16 Luglio) · P.M. Joseph Pholien'
          : _step >= 27
          ? 'Principe Reale Baldovino (delega 11 Ago 1950; Re Leopoldo III ancora titolare fino al 16 Lug 1951) · P.M. Joseph Pholien'
          : _step >= 26
          ? 'Principe Reale Baldovino (delega dell\'11 Ago 1950; Re Leopoldo III ancora titolare) · P.M. Joseph Pholien'
          : _step >= 19
          ? 'Reggente Principe Carlo · P.M. Paul-Henri Spaak'
          : _step >= 17
          ? 'Reggente Principe Carlo / Achille Van Acker'
          : 'Re Leopoldo III / Hubert Pierlot',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 17 && meta.id === 'LUX') {
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Lussemburgo',
      l: () =>
        _step >= 29
          ? 'Granducato di Lussemburgo (Sede dell\'Alta Autorità della CECA dal 10 Agosto 1952 · Benelux & NATO)'
          : _step >= 23
          ? 'Granducato di Lussemburgo (Benelux & Fondatore NATO 1949)'
          : _step >= 21
          ? 'Granducato di Lussemburgo (Benelux & Patto di Bruxelles 1948)'
          : 'Granducato di Lussemburgo',
      leader:
        _step >= 29
          ? 'Granduchessa Carlotta · P.M. Pierre Dupong · Min. Esteri Joseph Bech · Sede Alta Autorità CECA (Jean Monnet)'
          : _step >= 21
          ? 'Granduchessa Carlotta · P.M. Pierre Dupong · Min. Esteri Joseph Bech'
          : 'Granduchessa Carlotta / Pierre Dupong',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && (meta.id === 'PHL' || meta.id === 'PHI')) {
    return {
      ...meta,
      c: '#2b5f8c',
      f: 'Alleati',
      l: () => 'Repubblica delle Filippine (Terza Repubblica — Indipendenza del 4 Luglio 1946)',
      shortName: 'Filippine',
      leader: 'Presidente Manuel Roxas · Vicepresidente Elpidio Quirino',
      capital: 'Manila',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && _step < 25 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () =>
        _step >= 22
          ? 'Repubblica Democratica del Vietnam (Việt Minh — Việt Bắc, Interzone I–V & Fronte Invernale Dic 1948)'
          : _step >= 21
          ? 'Repubblica Democratica del Vietnam (Việt Minh — Santuario Việt Bắc & Interzone I–V)'
          : 'Repubblica Democratica del Vietnam (Việt Minh — Governo della Resistenza nel Việt Bắc)',
      shortName: 'Vietnam (DRV / Việt Minh)',
      leader:
        _step >= 22
          ? 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp (Comandante Supremo) · Phạm Văn Đồng · Trường Chinh'
          : _step >= 21
          ? 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp (Comandante Supremo) · Phạm Văn Đồng · Trường Chinh'
          : 'Presidente Hồ Chí Minh · Generale Võ Nguyên Giáp (Comandante Supremo) · Trường Chinh',
      capital:
        _step >= 22
          ? 'Việt Bắc (Thái Nguyên / Tuyên Quang) · Interzone IV–V & Đồng Tháp Mười (Nam Bộ)'
          : _step >= 21
          ? 'Việt Bắc (Tân Trào / Thái Nguyên) · Interzone IV–V & Đồng Tháp Mười'
          : 'Việt Bắc (Bắc Kạn / Thái Nguyên — Base Centrale della Resistenza)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && _step < 22 && (meta.id === 'IDN' || meta.id === 'INA')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => "Repubblica d'Indonesia (Republik Indonesia — Capitale a Yogyakarta & Resistenza TNI)",
      shortName: "Repubblica d'Indonesia",
      leader: 'Presidente Sukarno · Vicepresidente Mohammad Hatta · P.M. Amir Sjarifuddin · Gen. Soedirman (TNI)',
      capital: 'Yogyakarta (Capitale Rivoluzionaria 1946–1949 / Sultano Hamengkubuwono IX)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step === 18 && (meta.id === 'IDN' || meta.id === 'INA')) {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => "Repubblica d'Indonesia (Proclamazione d'Indipendenza — Sukarno & Hatta)",
      shortName: "Repubblica d'Indonesia",
      leader: 'Sukarno / Mohammad Hatta',
      capital: 'Jakarta (Batavia)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 22 && meta.id === 'HOL') {
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Paesi Bassi',
      l: () =>
        _step >= 29
          ? 'Regno dei Paesi Bassi (Regina Giuliana · Governo Drees · Entrata in Vigore della CECA 23 Luglio 1952 & NATO)'
          : _step >= 23
          ? 'Regno dei Paesi Bassi (Regina Giuliana · Governo Drees · Fondatore NATO 1949)'
          : 'Regno dei Paesi Bassi (Regina Giuliana · Governo Willem Drees)',
      leader: 'Regina Giuliana · P.M. Willem Drees · Alto Rappr. Louis Beel',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'HOL') {
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Paesi Bassi',
      l: () => 'Regno dei Paesi Bassi (Governo Louis Beel & Amministrazione van Mook)',
      leader: 'Regina Guglielmina · P.M. Louis Beel · Luogotenente Gov.-Gen. Hubertus van Mook',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step === 18 && meta.id === 'HOL') {
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Paesi Bassi',
      l: () => 'Regno dei Paesi Bassi',
      leader: 'Regina Guglielmina / Wim Schermerhorn',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'NOR' || meta.id === 'NO')) {
    return {
      ...meta,
      f: 'Alleati',
      shortName: 'Norvegia',
      l: () => 'Regno di Norvegia',
      leader: 'Re Haakon VII / Einar Gerhardsen',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'EGY') {
    return {
      ...meta,
      c: '#2f7d73',
      f: 'Neutrale',
      l: () => "Regno d'Egitto (Sovranità Nazionale & Crisi del Canale di Suez)",
      leader: 'Re Faruq I · Primo Ministro Mahmoud an-Nukrashi Pasha',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'IRQ') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => "Regno dell'Iraq (Governo Costituzionale — Salih Jabr & Reggente 'Abd al-Ilah)",
      leader: "Re Faysal II · Reggente 'Abd al-Ilah · P.M. Salih Jabr",
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'IRN') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => "Stato Imperiale dell'Iran (Sovranità Restaurata — Mohammad Reza Pahlavi)",
      leader: 'Scià Mohammad Reza Pahlavi · Primo Ministro Ahmad Qavam',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 19 && meta.id === 'ETH') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () =>
        _step >= 29
          ? "Impero d'Etiopia — Federazione di Etiopia ed Eritrea (Entrata in Vigore della Risoluzione ONU 390 A(V) il 15 Settembre 1952 · Regione Autonoma Federata dell'Eritrea)"
          : "Impero d'Etiopia (Sovranità Restaurata — Hailé Selassié I)",
      leader:
        _step >= 29
          ? 'Imperatore Hailé Selassié I · Primo Ministro Makonnen Endelkachew · Capo Esecutivo dell\'Eritrea Tedla Bairu (dal 15 Set 1952)'
          : 'Imperatore Hailé Selassié I · Primo Ministro Makonnen Endelkachew',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 14 && meta.id === 'LBR') {
    return {
      ...meta,
      f: _step >= 19 ? 'Neutrale' : 'Alleati',
      l: () => _step >= 19 ? 'Repubblica di Liberia (Sovranità & Porto Franco di Monrovia)' : 'Repubblica di Liberia (Belligerante Alleato)',
      leader: 'Presidente William V.S. Tubman',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'SPA') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Stato Spagnolo (Regime Franchista — Neutralità e Isolamento Postbellico)',
      leader: 'Francisco Franco (Caudillo de España)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 17 && meta.id === 'POL') {
    return {
      ...meta,
      shortName: _step >= 29 ? 'Repubblica Popolare Polacca (PRL)' : meta.shortName,
      l: () =>
        _step >= 29
          ? 'Repubblica Popolare Polacca (Polska Rzeczpospolita Ludowa / PRL — Costituzione Socialista del 22 Luglio 1952)'
          : _step >= 19
          ? 'Repubblica di Polonia (Rzeczpospolita Polska — Confini Oder-Neisse)'
          : _step >= 18
          ? 'Repubblica di Polonia (Governo Provvisorio di Unità Nazionale — TRJN)'
          : 'Repubblica di Polonia (Governo Provvisorio — RTRP / KRN)',
      leader:
        _step >= 29
          ? 'Primo Ministro e Segr. Gen. PZPR Bolesław Bierut · Presidente del Consiglio di Stato Aleksander Zawadzki (Costituzione PRL del 22 Lug 1952)'
          : _step >= 19
          ? 'Bolesław Bierut · Józef Cyrankiewicz'
          : _step >= 18
          ? 'Bolesław Bierut (KRN) · Edward Osóbka-Morawski (TRJN)'
          : 'Bolesław Bierut (Pres. KRN) · Edward Osóbka-Morawski (Pres. RTRP)',
    };
  }
  if (_step !== undefined && _step >= 21 && (meta.id === 'CZE' || meta.id === 'SLO')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Cecoslovacca (ČSR — Colpo di Stato di Praga & Costituzione del 9 Maggio 1948)',
      shortName: 'Cecoslovacchia (ČSR)',
      leader: 'Presidente Klement Gottwald (dal 14 giu 1948) · Primo Ministro Antonín Zápotocký',
      capital: 'Praha (Praga)',
      overlordCode: null,
      isSubject: false,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'SLO') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica Cecoslovacca — Slovacchia Restaurata (Terza Repubblica)',
      leader: 'Edvard Beneš · Klement Gottwald',
      overlordCode: null,
      isSubject: false,
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'ROM') {
    return {
      ...meta,
      f: 'Comintern',
      l: () =>
        _step >= 29
          ? 'Repubblica Popolare Rumena (Republica Populară Română / RPR — Nuova Costituzione Socialista e Stemma con Stella Rossa del 24 Settembre 1952)'
          : _step >= 21
          ? 'Repubblica Popolare Romena (RPR — Costituzione del 13 Aprile 1948 & Nazionalizzazione dell\'11 Giugno)'
          : _step >= 20
          ? 'Repubblica Popolare Romena (RPR — Abdicazione di Re Michele I, 30 Dicembre 1947)'
          : _step >= 19
          ? 'Regno di Romania (Trattato di Pace di Parigi 1947 · Governo Petru Groza)'
          : 'Regno di Romania (Re Michele I · Governo Petru Groza)',
      leader:
        _step >= 29
          ? 'Primo Ministro e Segr. Gen. PMR Gheorghe Gheorghiu-Dej (dal 2 Giu 1952) · Presidente del Presidium Petru Groza (Costituzione del 24 Set 1952)'
          : _step >= 20
          ? 'Constantin Ion Parhon (Presidium RPR) · P.M. Petru Groza · Gheorghe Gheorghiu-Dej'
          : 'Re Michele I · P.M. Petru Groza',
    };
  }
  if (_step !== undefined && _step >= 21 && meta.id === 'SAF') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Unione Sudafricana (Vittoria del Partito Nazionale di D.F. Malan & Inizio dell\'Apartheid, Maggio–Giugno 1948)',
      shortName: 'Sudafrica',
      leader:
        _step >= 29
          ? 'Regina Elisabetta II (dal 6 Feb 1952) · Gov.-Gen. Ernest George Jansen · Primo Ministro Daniel François Malan (National Party)'
          : 'Re Giorgio VI · Gov.-Gen. Gideon Brand van Zyl · Primo Ministro Daniel François Malan (National Party, dal 4 giu 1948)',
      capital: 'Pretoria / Città del Capo',
    };
  }
  if (_step !== undefined && _step >= 21 && meta.id === 'CRI') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Costa Rica (Giunta Fondatrice della Seconda Repubblica — José Figueres Ferrer, 8 Maggio 1948)',
      shortName: 'Costa Rica',
      leader: 'Presidente della Giunta Fondatrice José Figueres Ferrer (vittoria Guerra Civile mar–apr 1948)',
      capital: 'San José',
    };
  }
  if (_step !== undefined && _step >= 21 && meta.id === 'COL') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Colombia (Presidenza Ospina Pérez — El Bogotazo del 9 Aprile 1948 & La Violencia)',
      shortName: 'Colombia',
      leader: 'Presidente Mariano Ospina Pérez (Stato d\'assedio dopo l\'assassinio di Jorge Eliécer Gaitán)',
      capital: 'Bogotá',
    };
  }
  if (_step !== undefined && _step >= 22 && meta.id === 'IDN') {
    if (_step >= 27) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => "Repubblica d'Indonesia (Stato Unitario — Ambon e Buru Consolidate; Guerriglia RMS Confinata nell'Interno di Seram)",
        shortName: "Repubblica d'Indonesia",
        leader: 'Presidente Sukarno · Primo Ministro Sukiman Wirjosandjojo (dal 27 Apr 1951) · Stato Unitario (Republik Indonesia)',
        capital: 'Jakarta (Capitale dello Stato Unitario)',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 26) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica d\'Indonesia (Stato Unitario Proclamato il 17 Agosto 1950 — Scioglimento della Federazione RIS)',
        shortName: 'Repubblica d\'Indonesia',
        leader: 'Presidente Sukarno · Primo Ministro Mohammad Natsir (dal Set 1950) · Stato Unitario (Republik Indonesia)',
        capital: 'Jakarta (Capitale dello Stato Unitario)',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 25) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Stati Uniti d\'Indonesia (Republik Indonesia Serikat / RIS — Centralizzazione Marzo–Maggio 1950: RI, Sumatra Orientale & Indonesia Orientale)',
        shortName: 'Stati Uniti d\'Indonesia (RIS)',
        leader: 'Presidente Sukarno · Primo Ministro Mohammad Hatta · Federazione RIS (3 Stati Componenti al 30 Giugno 1950)',
        capital: 'Jakarta (Capitale Federale RIS)',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 24) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Stati Uniti d\'Indonesia (Republik Indonesia Serikat / RIS — Trasferimento di Sovranità, 27 Dicembre 1949)',
        shortName: 'Stati Uniti d\'Indonesia (RIS)',
        leader: 'Presidente Sukarno · Primo Ministro Mohammad Hatta · Sultano Hamengkubuwono IX (Difesa) · Stato Federale (Nuova Guinea Olandese esclusa)',
        capital: 'Jakarta (ex Batavia — Capitale Federale RIS)',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 23) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Repubblica d\'Indonesia (Ritorno a Yogyakarta, 30 Giugno 1949 — Accordo Roem–Van Roijen)',
        shortName: 'Indonesia (RI)',
        leader: 'Sultano Hamengkubuwono IX (Consegna di Yogyakarta) · Pres. Sukarno & Vicepres. Hatta (rientro da Bangka, 6 lug) · Gen. Soedirman (TNI)',
        capital: 'Yogyakarta (evacuata dagli olandesi 24–30 giu 1949)',
      };
    }
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Repubblica d\'Indonesia (Governo d\'Emergenza PDRI — Bukittinggi, 22 Dicembre 1948)',
      shortName: 'Indonesia (PDRI)',
      leader: 'Capo del Governo d\'Emergenza PDRI Sjafruddin Prawiranegara (Bukittinggi) · Pres. Sukarno & Vicepres. Hatta (catturati dagli olandesi, 19 dic) · Gen. Soedirman (Guerriglia TNI)',
      capital: 'Bukittinggi (Sumatra — Capitale d\'Emergenza PDRI)',
    };
  }
  if (_step !== undefined && _step >= 22 && meta.id === 'JOR') {
    if (_step >= 29) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Regno Hascemita di Giordania (Abdicazione di Re Talal e Proclamazione di Re Hussein l\'11 Agosto 1952 sotto Consiglio di Reggenza)',
        shortName: 'Giordania',
        leader: 'Re Hussein ibn Talal (proclamato l\'11 Agosto 1952 sotto Consiglio di Reggenza fino al Maggio 1953) · P.M. Tawfik Abu al-Huda · Legione Araba (Glubb Pasha)',
        capital: 'Amman',
      };
    }
    if (_step >= 28) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Regno Hascemita di Giordania (Ascesa al Trono di Re Talal il 5 Settembre 1951 dopo l\'Assassinio di Re Abdallah I a Gerusalemme il 20 Luglio 1951)',
        shortName: 'Giordania',
        leader: 'Re Talal ibn Abdallah (asceso il 5 Settembre 1951 dopo l\'assassinio di Re Abdallah I a Gerusalemme il 20 Luglio 1951) · P.M. Tawfik Abu al-Huda · Legione Araba (Glubb Pasha)',
        capital: 'Amman',
      };
    }
    if (_step >= 25) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Regno Hascemita di Giordania (Annessione Formale della Cisgiordania e di Gerusalemme Est — Ratifica Parlamentare del 24 Aprile 1950)',
        shortName: 'Giordania',
        leader: 'Re Abdallah I ibn al-Husayn · P.M. Said al-Mufti · Legione Araba (Glubb Pasha)',
        capital: 'Amman',
      };
    }
    if (_step >= 24) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Regno Hascemita di Giordania (Amministrazione della Cisgiordania & Gerusalemme Est — Linea Verde)',
        shortName: 'Giordania',
        leader: 'Re Abdallah I ibn al-Husayn · P.M. Tawfik Abu al-Huda · Legione Araba (Glubb Pasha)',
        capital: 'Amman',
      };
    }
    if (_step >= 23) {
      return {
        ...meta,
        f: 'Neutrale',
        l: () => 'Regno Hascemita di Giordania (Denominazione Ufficiale dall\'Aprile 1949 — Linea Verde & Cisgiordania)',
        shortName: 'Giordania',
        leader: 'Re Abdallah I ibn al-Husayn · P.M. Tawfik Abu al-Huda · Legione Araba (Glubb Pasha)',
        capital: 'Amman',
      };
    }
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Regno Hashemita di Transgiordania (Conferenza di Gerico del 1° Dicembre 1948 — Unione di Cisgiordania e Gerusalemme Est)',
      shortName: 'Transgiordania',
      leader: 'Re Abdallah I ibn al-Husayn (Proclamato Sovrano della Palestina Araba a Gerico) · P.M. Tawfik Abu al-Huda · Legione Araba (Glubb Pasha)',
      capital: 'Amman',
    };
  }
  if (_step !== undefined && _step >= 22 && meta.id === 'PRU') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica del Perù (Giunta Militare di Governo — Gen. Manuel A. Odría, 29 Ottobre 1948)',
      shortName: 'Perù (Giunta Militare)',
      leader: 'Gen. Manuel A. Odría (Presidente della Giunta Militare — Rivoluzione Restauratrice di Arequipa, 27–29 ott 1948)',
      capital: 'Lima',
    };
  }
  if (_step !== undefined && _step >= 22 && meta.id === 'VEN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Stati Uniti del Venezuela (Giunta Militare di Governo — Col. Carlos Delgado Chalbaud, 24 Novembre 1948)',
      shortName: 'Venezuela (Giunta Militare)',
      leader: 'Ten. Col. Carlos Delgado Chalbaud (Pres. Giunta Militare) · Magg. Marcos Pérez Jiménez · Magg. Luis Felipe Llovera Páez',
      capital: 'Caracas',
    };
  }
  if (_step !== undefined && _step >= 22 && meta.id === 'SLV') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di El Salvador (Consiglio di Governo Rivoluzionario — "Golpe de los Mayores", 14 Dicembre 1948)',
      shortName: 'El Salvador (Consiglio Rivoluzionario)',
      leader: 'Consejo de Gobierno Revolucionario (Magg. Óscar Osorio · Ten. Col. Manuel de Jesús Córdoba · Magg. Óscar Bolaños)',
      capital: 'San Salvador',
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'BUL') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => _step >= 20
        ? 'Repubblica Popolare di Bulgaria (Costituzione Dimitrov del 4 Dicembre 1947 — Georgi Dimitrov)'
        : _step >= 19
        ? 'Repubblica Popolare di Bulgaria (Governo del Fronte Patriottico — Georgi Dimitrov)'
        : 'Regno di Bulgaria (Governo del Fronte Patriottico — Post-Armistizio)',
      leader: _step >= 19
        ? 'Georgi Dimitrov (Primo Ministro) · Vasil Kolarov / Minčo Nejčev (Presidium)'
        : 'Reggenza per Simeone II · Kimon Georgiev (Fronte Patriottico)',
    };
  }
  if (_step !== undefined && _step >= 18 && meta.id === 'HUN') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => _step >= 19
        ? 'Seconda Repubblica Ungherese (Trattato di Pace di Parigi 1947)'
        : 'Ungheria (Governo Provvisorio Nazionale — Post-Armistizio 1945)',
      leader: _step >= 19 ? 'Zoltán Tildy · Lajos Dinnyés' : 'Gen. Béla Miklós (Governo Provvisorio Nazionale)',
    };
  }
  if (_step !== undefined && _step >= 18 && (meta.id === 'OZAV' || meta.id === 'OZAK' || meta.id === 'RSI' || meta.id === 'CRO' || meta.id === 'VIC' || meta.id === 'VIC_COL')) {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Territorio Liberato Post-1945 (Entità dell\'Asse Dissolta)',
      leader: 'Amministrazione Civile / Alleata Postbellica',
    };
  }
  if (_step !== undefined && _step >= 23 && meta.id === 'IRE') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Repubblica d\'Irlanda (Republic of Ireland Act 1948 — Uscita dal Commonwealth, 18 Aprile 1949)',
      shortName: 'Repubblica d\'Irlanda',
      leader: 'Presidente Seán T. O\'Kelly · Taoiseach John A. Costello',
      capital: 'Dublino',
    };
  }
  if (_step !== undefined && _step >= 23 && meta.id === 'GRE') {
    if (_step >= 29) {
      return {
        ...meta,
        f: 'Alleati',
        l: () => 'Regno di Grecia (Adesione Ufficiale alla NATO il 18 Febbraio 1952 — Primo Allargamento del Patto Atlantico · Governo Papagos)',
        leader: 'Re Paolo I · Primo Ministro Nikolaos Plastiras / Maresciallo Alexandros Papagos (dal 19 Nov 1952) · Membro NATO dal 18 Feb 1952',
        capital: 'Atene',
      };
    }
    if (_step >= 24) {
      return {
        ...meta,
        l: () => 'Regno di Grecia (Fine della Guerra Civile — Vittoria su Vitsi-Grammos & Cessate il Fuoco del 16 Ottobre 1949)',
        leader: 'Re Paolo I · Primo Ministro Alexandros Diomidis · Maresciallo Alexandros Papagos (Comandante in Capo)',
        capital: 'Atene',
      };
    }
    return {
      ...meta,
      l: () => 'Regno di Grecia (Offensiva di Primavera · Liberazione del Peloponneso & Riconquista di Karpenisi)',
      leader: 'Re Paolo I · P.M. Themistoklis Sofoulis (†24 giu) / Alexandros Diomidis · Gen. Alexandros Papagos (Comandante in Capo)',
      capital: 'Atene',
    };
  }
  if (_step !== undefined && _step >= 23 && meta.id === 'DSE') {
    return {
      ...meta,
      l: () => 'Governo Democratico Provvisorio / DSE (Ridotte di Grammos & Vitsi — Pindo Settentrionale)',
      leader: 'Nikos Zachariadis · Dimitrios Partsalidis (Presidente PDG dal febbraio 1949)',
      capital: 'Massicci del Grammos & Vitsi (Epiro / Macedonia Occ.)',
    };
  }
  if (_step !== undefined && _step >= 24 && meta.id === 'ISR') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Stato di Israele (Armistizio Israele-Siria del 20 Luglio 1949 & Gerusalemme Ovest Capitale, Dic 1949)',
      shortName: 'Israele',
      leader: 'Presidente Chaim Weizmann · Primo Ministro David Ben-Gurion · Min. Esteri Moshe Sharett',
      capital: 'Gerusalemme Ovest (Proclamata Capitale nel Dicembre 1949)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 29 && meta.id === 'ROK') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Corea & Comando Nazioni Unite (UNC — Guerra di Trincea lungo la MDL: Old Baldy, White Horse & Triangle Hill, Autunno 1952; Armistizio di Panmunjom Non Ancora Firmato)',
      shortName: 'Corea del Sud (ROK / Comando ONU)',
      leader: 'Presidente Syngman Rhee · Gen. Mark W. Clark (Comandante ONU/UNC dal 12 Mag 1952) · Gen. James Van Fleet (8ª Armata USA)',
      capital: 'Seoul (100% ROK-UNC · Guerra Attiva lungo la MDL senza DMZ Formalizzata)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 28 && meta.id === 'ROK') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Corea & Comando Nazioni Unite (UNC — Negoziati di Panmunjom & Linea di Demarcazione Militare Provvisoria del 27 Novembre 1951: Saliente Punchbowl/Heartbreak Ridge & Linea Jamestown)',
      shortName: 'Corea del Sud (ROK / Comando ONU)',
      leader: 'Presidente Syngman Rhee · Gen. Matthew Ridgway (Comandante ONU/UNC) · Gen. James Van Fleet (8ª Armata USA) · Viceamm. C. Turner Joy (Capo Delegazione UNC a Panmunjom)',
      capital: 'Seoul (100% ROK-UNC · Colloqui d\'Armistizio a Panmunjom dal 25 Ott 1951)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 27 && meta.id === 'ROK') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Corea & Comando Nazioni Unite (UNC — Seul Liberata 15 Mar 1951 & Linea Kansas/Wyoming oltre il 38° Parallelo)',
      shortName: 'Corea del Sud (ROK / Comando ONU)',
      leader: "Presidente Syngman Rhee · Gen. Matthew Ridgway (Comandante ONU/UNC dall'11 Apr 1951) · Gen. James Van Fleet (8ª Armata USA) · Gen. Chung Il-kwon",
      capital: 'Seoul (100% ROK-UNC dal 15 Mar 1951 · Offerta Armistizio Ridgway 30 Giu 1951)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'ROK') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Corea & Comando Nazioni Unite (UNC — Controffensiva post-Incheon, Ritirata dal Nord & Linea sul Fiume Imjin / Seul)',
      shortName: 'Corea del Sud (ROK / Comando ONU)',
      leader: 'Presidente Syngman Rhee · Gen. Douglas MacArthur (Comandante ONU/UNC) · Gen. Matthew Ridgway (8ª Armata USA) · Gen. Chung Il-kwon',
      capital: 'Seoul (Sotto Controllo ROK-UNC al 31 Dic 1950 · Fronte sul Fiume Imjin)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 25 && meta.id === 'ROK') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica di Corea (Guerra di Corea — Caduta di Seul il 28 Giugno 1950 & Governo Provvisorio a Daejeon)',
      shortName: 'Corea del Sud (ROK)',
      leader: 'Presidente Syngman Rhee · Gen. Chung Il-kwon · Supporto ONU/USA (Gen. Douglas MacArthur)',
      capital: 'Daejeon (Capitale Provvisoria dal 27 Giugno 1950)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 29 && meta.id === 'PRK') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Popolare Democratica di Corea / Volontari del Popolo Cinese (RPDC-PVA — Guerra di Trincea lungo la MDL: White Horse & Triangle Hill, Autunno 1952; Armistizio di Panmunjom Non Ancora Firmato)',
      shortName: 'Corea del Nord (RPDC / PVA)',
      leader: 'Premier Kim Il-sung · Comandante PVA/Cino-Coreano Peng Dehuai · Gen. Nam Il (Delegazione KPA-PVA a Panmunjom)',
      capital: 'Pyongyang',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 28 && meta.id === 'PRK') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Popolare Democratica di Corea / Volontari del Popolo Cinese (RPDC-PVA — Negoziati di Panmunjom & Linea di Demarcazione Militare Provvisoria del 27 Novembre 1951: Kaesong Base Negoziale Comunista & Ongjin)',
      shortName: 'Corea del Nord (RPDC / PVA)',
      leader: 'Premier Kim Il-sung · Comandante PVA/Cino-Coreano Peng Dehuai · Gen. Nam Il (Capo Delegazione KPA-PVA a Kaesong/Panmunjom)',
      capital: 'Pyongyang',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 27 && meta.id === 'PRK') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Popolare Democratica di Corea / Volontari del Popolo Cinese (RPDC-PVA — Fronte Stabilizzato sulla Linea Kansas/Wyoming · Kaesong & Ongjin RPDC-PVA)',
      shortName: 'Corea del Nord (RPDC / PVA)',
      leader: 'Premier Kim Il-sung · Comandante PVA/Cino-Coreano Peng Dehuai · Maresciallo Choe Yong-gun',
      capital: 'Pyongyang',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'PRK') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Popolare Democratica di Corea / Volontari del Popolo Cinese (RPDC-PVA — Riconquista del Nord & Offensiva di Capodanno sul 38° Parallelo)',
      shortName: 'Corea del Nord (RPDC / PVA)',
      leader: 'Premier Kim Il-sung · Comandante PVA/Cino-Coreano Peng Dehuai · Maresciallo Choe Yong-gun',
      capital: 'Pyongyang (Riconquistata il 5 Dicembre 1950)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 25 && meta.id === 'PRK') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Popolare Democratica di Corea (Offensiva del 25 Giugno 1950 — Presa di Seul e Avanzata a Sud del Fiume Han)',
      shortName: 'Corea del Nord (RPDC)',
      leader: 'Premier e Comandante Supremo Kim Il-sung · Maresciallo Choe Yong-gun (KPA)',
      capital: 'Pyongyang',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 32 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Democratica del Vietnam (Vietnam del Nord — 100% Nord del 17° Parallelo dopo Sgombero Hải Phòng 16 Mag 1955 & Bandiera 30 Nov 1955)',
      shortName: 'Vietnam del Nord (RDV)',
      leader: 'Presidente Hồ Chí Minh · Primo Ministro Phạm Văn Đồng (dal 20 Set 1955) · Gen. Võ Nguyên Giáp',
      capital: 'Hà Nội',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 29 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Democratica del Vietnam (Việt Minh — Riconquista di Hòa Bình Feb 1952 & Campagna del Nord-Ovest Ott–Dic 1952: Presa di Sơn La e Điện Biên Phủ, 30 Novembre 1952)',
      shortName: 'Vietnam (DRV / Việt Minh)',
      leader: 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp (Campagna del Nord-Ovest / Chiến dịch Tây Bắc) · PM Phạm Văn Đồng',
      capital: 'Việt Bắc (Cao Bằng – Lạng Sơn – Thái Nguyên) · Hòa Bình, Sơn La & Điện Biên Phủ',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 28 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Democratica del Vietnam (Việt Minh — Contrattacchi sul Fiume Nero durante la Battaglia di Hòa Bình & Controllo Integrale di Việt Bắc e Annam Settentrionale, Dic 1951)',
      shortName: 'Vietnam (DRV / Việt Minh)',
      leader: 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp (Divisioni 304, 308, 312 sul Fiume Nero / Hòa Bình) · PM Phạm Văn Đồng',
      capital: 'Việt Bắc (Cao Bằng – Lạng Sơn – Thái Nguyên) · Liên khu IV–V & Nam Bộ',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 27 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Democratica del Vietnam (Việt Minh — Arresto delle Tre Offensive sul Delta & Controllo Việt Bắc / Liên khu IV, Giu 1951)',
      shortName: 'Vietnam (DRV / Việt Minh)',
      leader: 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp · PM Phạm Văn Đồng · Logistica Việt Bắc / RPC',
      capital: 'Việt Bắc (Cao Bằng – Lạng Sơn – Thái Nguyên) · Liên khu IV–V & Nam Bộ',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 26 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Democratica del Vietnam (Việt Minh — Vittoria sulla RC4 Ott 1950 & Apertura Totale del Confine con la RPC)',
      shortName: 'Vietnam (DRV / Việt Minh)',
      leader: 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp · PM Phạm Văn Đồng · Consiglieri & Logistica RPC',
      capital: 'Việt Bắc (Cao Bằng – Lạng Sơn – Thái Nguyên) · Liên khu IV–V & Nam Bộ',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 25 && (meta.id === 'VIE' || meta.id === 'DRV')) {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Repubblica Democratica del Vietnam (Việt Minh — Riconoscimento RPC/URSS Gen 1950 & Riarmo nel Việt Bắc)',
      shortName: 'Vietnam (DRV / Việt Minh)',
      leader: 'Presidente Hồ Chí Minh · Gen. Võ Nguyên Giáp · PM Phạm Văn Đồng · Consiglieri CMAG (Wei Guoqing)',
      capital: 'Việt Bắc (Tân Trào / Thái Nguyên) · Liên khu IV–V & Nam Bộ',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 32 && meta.id === 'SVN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Repubblica del Vietnam (Vietnam del Sud / Việt Nam Cộng hòa — Proclamata il 26 Ottobre 1955 dopo Referendum · Pres. Ngô Đình Diệm)',
      shortName: 'Repubblica del Vietnam (Sud)',
      leader: 'Presidente Ngô Đình Diệm (Repubblica proclamata il 26 Ott 1955 dopo sconfitta Bình Xuyên & deposizione di Bảo Đại)',
      capital: 'Saigon (Sài Gòn)',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 29 && meta.id === 'SVN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Stato del Vietnam (Quốc gia Việt Nam — Evacuazione di Hòa Bình Feb 1952, Operazione Lorraine & Difesa del Campo Trincerato Aerotrasportato di Nà Sản e Lai Châu contro l\'Offensiva Việt Minh, Dic 1952)',
      shortName: 'Stato del Vietnam',
      leader: 'Capo di Stato Bảo Đại · PM Nguyễn Văn Tâm (dal Giu 1952) · Gen. Raoul Salan (Comandante in Capo CEFEO) · Col. Jean Gilles (Difesa di Nà Sản)',
      capital: 'Saigon (Sài Gòn)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 28 && meta.id === 'SVN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Stato del Vietnam (Quốc gia Việt Nam — Offensiva Franco-Vietnamita su Hòa Bình del 14 Novembre 1951 & Presidio del Corridoio del Fiume Nero al 31 Dicembre 1951)',
      shortName: 'Stato del Vietnam',
      leader: 'Capo di Stato Bảo Đại · PM Trần Văn Hữu · Gen. Jean de Lattre de Tassigny / Gen. Raoul Salan (Comandante Operativo CEFEO a Hòa Bình)',
      capital: 'Saigon (Sài Gòn)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 27 && meta.id === 'SVN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Stato del Vietnam (Quốc gia Việt Nam — Consolidamento Linea de Lattre dopo Vĩnh Yên, Mạo Khê & Fiume Đáy, Giu 1951)',
      shortName: 'Stato del Vietnam',
      leader: 'Capo di Stato Bảo Đại · PM Trần Văn Hữu · Alto Comm. e Comandante Gen. Jean de Lattre de Tassigny',
      capital: 'Saigon (Sài Gòn)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'SVN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Stato del Vietnam (Quốc gia Việt Nam — Evacuazione della RC4 Ott 1950 & Comando Gen. Jean de Lattre de Tassigny Dic 1950)',
      shortName: 'Stato del Vietnam',
      leader: 'Capo di Stato Bảo Đại · PM Trần Văn Hữu · Alto Comm. e Comandante Gen. Jean de Lattre de Tassigny (dal 17 Dic 1950)',
      capital: 'Saigon (Sài Gòn)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 25 && meta.id === 'SVN') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Stato del Vietnam (Quốc gia Việt Nam — Riconoscimento USA/UK Feb 1950, Dominio della Corona & Governo Trần Văn Hữu)',
      shortName: 'Stato del Vietnam',
      leader: 'Capo di Stato Bảo Đại · Primo Ministro Trần Văn Hữu (dal Mag 1950) · Alto Comm. Léon Pignon',
      capital: 'Saigon (Sài Gòn)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'LAO') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno del Laos (Stato Associato · Convenzioni di Pau Nov–Dic 1950 & Governo Phoui Sananikone)',
      shortName: 'Regno del Laos',
      leader: 'Re Sisavang Vong · Primo Ministro Phoui Sananikone · Comm. Jean de Raymond',
      capital: 'Vientiane / Luang Prabang (Capitale Reale)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 25 && meta.id === 'LAO') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno del Laos (Stato Associato · Riconoscimento USA/UK Feb 1950 & Governo Phoui Sananikone)',
      shortName: 'Regno del Laos',
      leader: 'Re Sisavang Vong · Primo Ministro Phoui Sananikone (dal 27 Feb 1950) · Comm. Jean de Raymond',
      capital: 'Vientiane / Luang Prabang (Capitale Reale)',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'CAM') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno di Cambogia (Stato Associato · Convenzioni di Pau Nov–Dic 1950 & Governo Sisowath Monipong)',
      shortName: 'Regno di Cambogia',
      leader: 'Re Norodom Sihanouk · Primo Ministro Principe Sisowath Monipong',
      capital: 'Phnom Penh',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 25 && meta.id === 'CAM') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Regno di Cambogia (Stato Associato · Riconoscimento USA/UK Feb 1950 & Governo Sisowath Monipong)',
      shortName: 'Regno di Cambogia',
      leader: 'Re Norodom Sihanouk · Primo Ministro Principe Sisowath Monipong (dal 1° Giu 1950)',
      capital: 'Phnom Penh',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'FRA',
    };
  }
  if (_step !== undefined && _step >= 28 && meta.id === 'TIB') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Tibet / Xizang (Controllo Politico e Militare Effettivo della RPC — Ingresso Pacifico della 18ª Armata dell\'EPL a Lhasa 9 Set / 26 Ott 1951 & Autonomia Locale del Kashag)',
      shortName: 'Tibet (Xizang / RPC)',
      leader: 'Governo Centrale RPC (Beijing) · Gen. Zhang Guohua & Gen. Tan Guansan (18ª Armata EPL a Lhasa) · 14° Dalai Lama Tenzin Gyatso & Kashag Locale (Ratifica 24 Ott 1951)',
      capital: 'Lhasa (Guarnigione EPL & Amministrazione Regionale Autonoma del Kashag)',
      tier: 'autonomous',
      isSubject: true,
      overlordCode: 'CCP_CHI',
    };
  }
  if (_step !== undefined && _step >= 27 && meta.id === 'TIB') {
    return {
      ...meta,
      f: 'Comintern',
      l: () => 'Tibet / Xizang (Amministrazione Autonoma del Kashag sotto Sovranità RPC — Accordo 17 Punti 23 Mag 1951; EPL Non Ancora a Lhasa)',
      shortName: 'Tibet (Xizang / RPC)',
      leader: 'Governo Centrale RPC (Beijing) · 14° Dalai Lama Tenzin Gyatso & Kashag Locale (Lhasa)',
      capital: 'Lhasa (Amministrazione Regionale del Kashag)',
      tier: 'autonomous',
      isSubject: true,
      overlordCode: 'CCP_CHI',
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'TIB') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Tibet (Lhasa & Xizang Occidentale — Pieni Poteri al 14° Dalai Lama dal 17 Nov 1950 dopo la Caduta di Chamdo)',
      shortName: 'Tibet',
      leader: '14° Dalai Lama Tenzin Gyatso (Pieni Poteri dal 17 Novembre 1950) · Kashag',
      capital: 'Lhasa',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 27 && meta.id === 'NEP') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Regno del Nepal (Compromesso di Delhi 15–18 Feb 1951 — Rientro Re Tribhuvan & Governo di Coalizione Rana–Congresso)',
      shortName: 'Nepal',
      leader: 'Re Tribhuvan (restaurato 15 Feb 1951) · Governo di Coalizione (PM Mohan Shumsher Rana & Congresso Nepalese)',
      capital: 'Kathmandu',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'NEP') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Regno del Nepal (Crisi del Nov 1950 — Fuga di Re Tribhuvan in India & Offensiva del Congresso Nepalese nel Terai)',
      shortName: 'Nepal',
      leader: 'Regime Rana (PM Mohan Shumsher Rana) · Re Tribhuvan (in esilio in India dal Nov 1950)',
      capital: 'Kathmandu',
      tier: 'sovereign',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 26 && meta.id === 'RMS') {
    return {
      ...meta,
      f: 'Neutrale',
      l: () => 'Repubblica delle Molucche Meridionali (RMS — Caduta di Ambon Nov 1950; Guerriglia Residua nell\'Interno di Seram)',
      shortName: 'Molucche Meridionali (RMS)',
      leader: 'Chris Soumokil (Sacche di guerriglia nell\'interno di Seram dopo la caduta di Ambon)',
      capital: 'Interno di Seram (Ambon riconquistata dalla TNI nel Nov 1950)',
      tier: 'autonomous',
      isSubject: false,
      overlordCode: null,
    };
  }
  if (_step !== undefined && _step >= 27 && meta.id === 'CEY') {
    return {
      ...meta,
      f: 'Alleati',
      l: () => 'Dominion di Ceylon (Nuova Bandiera del Leone con Bande Verde e Zafferano — 2 Marzo 1951)',
      shortName: 'Ceylon',
      leader:
        _step >= 29
          ? 'Regina Elisabetta II (dal 6 Feb 1952) · Gov.-Gen. Lord Soulbury · Primo Ministro Dudley Senanayake (dal 26 Mar 1952)'
          : 'Re Giorgio VI · Gov.-Gen. Lord Soulbury · Primo Ministro D.S. Senanayake',
      capital: 'Colombo',
      tier: 'dominion',
      isSubject: true,
      overlordCode: 'UK',
    };
  }
  if (_step !== undefined && _step >= 25 && meta.id === 'MAL') {
    if (_step >= 40) {
      return {
        ...meta,
        f: 'Alleati',
        c: '#b85d55',
        l: () => 'Federazione della Malaysia (Istituita il 16 Settembre 1963 — Unione Malesia, Singapore, Sarawak & Sabah · Konfrontasi nel Borneo)',
        shortName: 'Malaysia',
        leader: 'Yang di-Pertuan Agong Tuanku Syed Putra · Primo Ministro Tunku Abdul Rahman (Kuala Lumpur · 16 Set 1963)',
        capital: 'Kuala Lumpur',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    if (_step >= 34) {
      return {
        ...meta,
        f: 'Alleati',
        c: '#b85d55',
        l: () => 'Federazione della Malesia (Persekutuan Tanah Melayu — Indipendenza Sovrana Hari Merdeka, 31 Agosto 1957)',
        shortName: 'Federazione della Malesia',
        leader: 'Yang di-Pertuan Agong Tuanku Abdul Rahman · Primo Ministro Tunku Abdul Rahman (Hari Merdeka, 31 Ago 1957)',
        capital: 'Kuala Lumpur',
        tier: 'sovereign',
        isSubject: false,
        overlordCode: null,
      };
    }
    return {
      ...meta,
      f: 'Alleati',
      c: '#c95b5b',
      l: () => 'Federazione della Malesia (Persekutuan Tanah Melayu — Bandiera a 11 Strisce del 26 Maggio 1950 & Piano Briggs)',
      shortName: 'Federazione della Malesia',
      leader: 'Alto Commissario Sir Henry Gurney · Dir. Operazioni Gen. Sir Harold Briggs · 9 Sultani Malesi',
      capital: 'Kuala Lumpur',
      tier: 'protectorate',
      isSubject: true,
      overlordCode: 'UK',
    };
  }
  return meta;
}

/**
 * 4. MOTORE GERARCHICO DI SOVRANITÀ (Overlords / Subjects / Puppets / Colonies)
 */

/**
 * Restituisce lo stato sovrano metropolitano (Madrepatria / Sovrano) di un'entità sottomessa al passaggio t.
 */
export function getOverlord(o: string, step: number = 0): OwnerConfig | null {
  const meta = getOwnerMeta(o, step);
  const canon = meta.id || canonicalizeOwnerCode(o, step);

  // Casi dinamici dipendenti dal tempo
  if (canon === 'AUSSA') {
    // Tributario autonomo dell'Impero d'Etiopia fino alla conquista italiana del 1° aprile 1936 (step 0)
    return step === 0 ? getOwnerMeta('ETH', step) : null;
  }
  if (canon === 'ETH') {
    // Prima dell'occupazione (maggio 1936 / step 1) e dopo la liberazione di Addis Abeba (6 aprile 1941 / step 8), l'Etiopia è impero sovrano indipendente
    return step >= 1 && step < 8 ? getOwnerMeta('ITA', step) : null;
  }
  if (canon === 'EGY') {
    // Dopo lo sgombero militare britannico dal Cairo e dal Delta nella Zona del Canale (marzo 1947 / step >= 19), l'Egitto è riconosciuto come Stato sovrano distinto
    return step >= 19 ? null : getOwnerMeta('UK', step);
  }
  if (canon === 'IRQ') {
    // Colpo di Stato nazionalista filo-Asse di Rashid Ali al-Kaylani (aprile 1941 / step 8) o fine dell'occupazione PAIFORCE nel dopoguerra (step >= 19)
    return step === 8 || step >= 19 ? null : getOwnerMeta('UK', step);
  }
  if (canon === 'ALB') {
    // Prima dell'invasione (apr 1939 / step 4) e dopo la liberazione dal Reich (nov 1944 / step >= 16), l'Albania è Stato sovrano indipendente
    if (step >= 16 || step < 4) return null;
    return step >= 13 ? getOwnerMeta('GER', step) : getOwnerMeta('ITA', step);
  }
  if (canon === 'HAT') {
    // Annesso alla Turchia nel luglio 1939 (step 4)
    return step >= 4 ? getOwnerMeta('TUR', step) : null;
  }
  if (canon === 'PHL' || canon === 'PHI') {
    // Indipendenza delle Filippine proclamata il 4 luglio 1946 (step >= 19)
    return step >= 19 ? null : getOwnerMeta('USA', step);
  }
  if (canon === 'MAL') {
    // Indipendenza della Federazione della Malesia proclamata il 31 agosto 1957 (Hari Merdeka, step >= 34)
    return step >= 34 ? null : getOwnerMeta('UK', step);
  }

  if (meta.overlordCode) {
    return getOwnerMeta(meta.overlordCode, step);
  }

  return null;
}

/**
 * Restituisce tutte le entità subordinate (colonie, fantocci, dominion) di una potenza sovrana.
 */
export function getSubjects(masterCode: string, step: number = 0): OwnerConfig[] {
  const cleanMaster = canonicalizeOwnerCode(masterCode);
  const subjects: OwnerConfig[] = [];

  for (const [code, cfg] of Object.entries(CANONICAL_OWNERS)) {
    if (code === cleanMaster) continue;
    const overlord = getOverlord(code, step);
    if (overlord && (overlord.id === cleanMaster || canonicalizeOwnerCode(overlord.id || '') === cleanMaster)) {
      subjects.push(cfg);
    }
  }

  return subjects;
}

/**
 * Verifica se un'entità è subordinata (direttamente o transitivamente) a un'altra.
 */
export function isSubjectOf(subjectCode: string, masterCode: string, step: number = 0): boolean {
  const cleanSubj = canonicalizeOwnerCode(subjectCode, step);
  const cleanMaster = canonicalizeOwnerCode(masterCode, step);
  if (cleanSubj === cleanMaster) return false;

  let current: OwnerConfig | null = getOverlord(cleanSubj, step);
  const visited = new Set<string>();

  while (current && current.id && !visited.has(current.id)) {
    visited.add(current.id);
    if (current.id === cleanMaster || canonicalizeOwnerCode(current.id, step) === cleanMaster) {
      return true;
    }
    current = getOverlord(current.id, step);
  }

  return false;
}

/**
 * Risale la gerarchia fino al sovrano supremo metropolitano.
 */
export function getRootSovereign(code: string, step: number = 0): OwnerConfig {
  let current = getOwnerMeta(code, step);
  const visited = new Set<string>();

  while (current) {
    const cid = current.id || canonicalizeOwnerCode(code);
    if (visited.has(cid)) break;
    visited.add(cid);

    const parent = getOverlord(cid, step);
    if (!parent) break;
    current = parent;
  }

  return current;
}

/**
 * Restituisce la lista di codici che formano l'intero blocco imperiale (Madrepatria + tutti i possedimenti).
 */
export function getEmpireMembers(masterCode: string, step: number = 0): string[] {
  const cleanMaster = canonicalizeOwnerCode(masterCode);
  const set = new Set<string>([cleanMaster]);
  const subjects = getSubjects(cleanMaster, step);
  for (const s of subjects) {
    if (s.id) set.add(s.id);
  }
  return Array.from(set);
}

/**
 * Restituisce una descrizione in lingua italiana del livello geopolitico gerarchico.
 */
export function getPoliticalTierLabel(tier?: PoliticalTier): string {
  switch (tier) {
    case 'sovereign':
      return 'Stato Sovrano';
    case 'dominion':
      return 'Dominion Autonomo del Commonwealth';
    case 'colony':
      return 'Colonia della Corona / Possedimento Oltremare';
    case 'puppet':
      return 'Stato Cliente / Fantoccio Collaborazionista';
    case 'protectorate':
      return 'Protettorato';
    case 'mandate':
      return 'Mandato della Società delle Nazioni';
    case 'satellite':
      return 'Stato Satellite Ideologico';
    case 'condominium':
      return 'Condominio / Amministrazione Congiunta';
    case 'autonomous':
      return 'Territorio con Autonomia Speciale';
    case 'free_forces':
      return 'Forze della Francia Libera (Governo in Esilio)';
    case 'international':
      return 'Città Libera Internazionale';
    case 'neutral_misc':
    default:
      return 'Stato Indipendente';
  }
}

/**
 * Genera il badge sintetico ed elegante per dossier e schede informative.
 */
export function formatHierarchyBadge(code: string, step: number = 0): string | null {
  const meta = getOwnerMeta(code, step);
  const overlord = getOverlord(code, step);

  if (!overlord) {
    if (meta.tier === 'puppet') return 'Stato Cliente / Allineato all\'Asse';
    if (meta.tier === 'international') return 'Territorio Internazionale (SDN)';
    return null;
  }

  const overlordName = overlord.shortName || overlord.id || 'Madrepatria';

  switch (meta.tier) {
    case 'dominion':
      return `Dominion del Commonwealth · Sovrano: ${overlordName}`;
    case 'puppet':
      return `Stato Cliente · Sovrano: ${overlordName}`;
    case 'colony':
      return `Possedimento Oltremare · Metropoli: ${overlordName}`;
    case 'protectorate':
      return `Protettorato · Potenza Tutelare: ${overlordName}`;
    case 'mandate':
      return `Mandato SDN · Amministrazione: ${overlordName}`;
    case 'satellite':
      return `Stato Satellite · Influenza: ${overlordName}`;
    case 'autonomous':
      return `Territorio Autonomo · Sovrano: ${overlordName}`;
    case 'free_forces':
      return `Francia Libera · Comandante: Gen. De Gaulle`;
    case 'international':
      return `Territorio Internazionale (Amministrazione Militare) · Potenza: ${overlordName}`;
    default:
      return `Dipendenza Storica · Sovrano: ${overlordName}`;
  }
}

export const FACTION_COLORS: Record<FactionType, string> = {
  Asse: '#777d84',
  Alleati: '#5f87c0',
  Comintern: '#b04540',
  Neutrale: '#b3a68a',
  Fantoccio: '#8b8163',
};
