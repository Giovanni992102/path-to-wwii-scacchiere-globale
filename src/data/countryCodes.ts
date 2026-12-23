/**
 * CANONICAL 3-LETTER COUNTRY CODES MAPPING & NORMALIZER
 *
 * Architettura Unificata dei Codici Paese:
 * Assicura che per ogni stato del mondo ci sia UNO E UNO SOLO codice a 3 lettere
 * canonico e internamente consistente (es. Germania -> sempre e solo GER).
 *
 * Risolve ed elimina frammentazioni di codici a 2 lettere (ISO alpha-2),
 * codici numerici e toponimi, preservando al 100% la compatibilità trasparente
 * con zero regressioni.
 */

export const CANONICAL_COUNTRY_CODES: Record<string, string> = {
  // Germania (solo GER)
  DE: 'GER',
  DEU: 'GER',
  GER: 'GER',
  GERMANIA: 'GER',
  GERMANY: 'GER',
  DEUTSCHLAND: 'GER',
  REICH: 'GER',
  'TERZO REICH': 'GER',
  'DEUTSCHES REICH': 'GER',
  'GROSSDEUTSCHES REICH': 'GER',
  'GROßDEUTSCHES REICH': 'GER',
  '276': 'GER',
  XDE: 'GER',

  // Italia (solo ITA)
  IT: 'ITA',
  ITA: 'ITA',
  ITALIA: 'ITA',
  ITALY: 'ITA',
  'REGNO D\'ITALIA': 'ITA',
  '380': 'ITA',
  XIT: 'ITA',

  // Francia (solo FRA)
  FR: 'FRA',
  FRA: 'FRA',
  FRANCIA: 'FRA',
  FRANCE: 'FRA',
  'REPUBBLICA FRANCESE': 'FRA',
  '250': 'FRA',
  XFR: 'FRA',

  // Regno Unito (solo GBR)
  GB: 'GBR',
  GBR: 'GBR',
  UK: 'GBR',
  '826': 'GBR',
  XGB: 'GBR',
  'UNITED KINGDOM': 'GBR',
  'UNITED_KINGDOM': 'GBR',
  'GRAN BRETAGNA': 'GBR',
  BRITAIN: 'GBR',
  INGHILTERRA: 'GBR',

  // Polonia (solo POL)
  PL: 'POL',
  POL: 'POL',
  POLONIA: 'POL',
  POLAND: 'POL',
  'RZECZPOSPOLITA POLSKA': 'POL',
  '616': 'POL',
  XPL: 'POL',

  // Unione Sovietica / Russia (solo SOV)
  SU: 'SOV',
  SOV: 'SOV',
  RU: 'SOV',
  RUS: 'SOV',
  SUN: 'SOV',
  SSSR: 'SOV',
  URSS: 'SOV',
  USSR: 'SOV',
  'UNIONE SOVIETICA': 'SOV',
  'SOVIET UNION': 'SOV',
  '643': 'SOV',
  '810': 'SOV',

  // Giappone (solo JAP)
  JP: 'JAP',
  JPN: 'JAP',
  JAP: 'JAP',
  GIAPPONE: 'JAP',
  JAPAN: 'JAP',
  'DAI NIPPON': 'JAP',
  '392': 'JAP',
  XJP: 'JAP',

  // Cina (solo CHI)
  CN: 'CHI',
  CHN: 'CHI',
  CHI: 'CHI',
  CINA: 'CHI',
  CHINA: 'CHI',
  'ZHONGHUA MINGUO': 'CHI',
  '156': 'CHI',
  XCN: 'CHI',

  // Stati Uniti (solo USA)
  US: 'USA',
  USA: 'USA',
  STATI_UNITI: 'USA',
  'STATI UNITI': 'USA',
  'UNITED STATES': 'USA',
  '840': 'USA',
  XUS: 'USA',

  // Cecoslovacchia (solo CZE)
  CZ: 'CZE',
  CS: 'CZE',
  CZE: 'CZE',
  CSK: 'CZE',
  CECOSLOVACCHIA: 'CZE',
  CZECHOSLOVAKIA: 'CZE',
  'ČESKOSLOVENSKO': 'CZE',
  '203': 'CZE',
  XCZ: 'CZE',

  // Ungheria (solo HUN)
  HU: 'HUN',
  HUN: 'HUN',
  UNGHERIA: 'HUN',
  HUNGARY: 'HUN',
  MAGYARORSZAG: 'HUN',
  '348': 'HUN',
  XHU: 'HUN',

  // Romania (solo ROM)
  RO: 'ROM',
  ROU: 'ROM',
  ROM: 'ROM',
  ROMANIA: 'ROM',
  'REGATUL ROMANIEI': 'ROM',
  '642': 'ROM',
  XRO: 'ROM',

  // Bulgaria (solo BUL)
  BG: 'BUL',
  BGR: 'BUL',
  BUL: 'BUL',
  BULGARIA: 'BUL',
  '100': 'BUL',
  XBG: 'BUL',

  // Jugoslavia (solo YUG)
  YU: 'YUG',
  YUG: 'YUG',
  JUGOSLAVIA: 'YUG',
  YUGOSLAVIA: 'YUG',
  '891': 'YUG',
  XYU: 'YUG',

  // Grecia (solo GRE)
  GR: 'GRE',
  GRC: 'GRE',
  GRE: 'GRE',
  EL: 'GRE',
  GRECIA: 'GRE',
  GREECE: 'GRE',
  HELLAS: 'GRE',
  '300': 'GRE',
  XGR: 'GRE',

  // Turchia (solo TUR)
  TR: 'TUR',
  TUR: 'TUR',
  TURCHIA: 'TUR',
  TURKEY: 'TUR',
  TURKIYE: 'TUR',
  '792': 'TUR',
  XTR: 'TUR',

  // Spagna (solo ESP)
  ES: 'ESP',
  ESP: 'ESP',
  SPA: 'ESP',
  SPR: 'ESP',
  SPAGNA: 'ESP',
  SPAIN: 'ESP',
  ESPANA: 'ESP',
  '724': 'ESP',
  XES: 'ESP',

  // Portogallo (solo POR)
  PT: 'POR',
  PRT: 'POR',
  POR: 'POR',
  PORTOGALLO: 'POR',
  PORTUGAL: 'POR',
  '620': 'POR',
  XPT: 'POR',

  // Danimarca (solo DEN)
  DK: 'DEN',
  DNK: 'DEN',
  DEN: 'DEN',
  DANIMARCA: 'DEN',
  DENMARK: 'DEN',
  FO: 'DEN',
  FRO: 'DEN',
  '208': 'DEN',
  XDK: 'DEN',

  // Norvegia (solo NOR)
  NO: 'NOR',
  NOR: 'NOR',
  NORVEGIA: 'NOR',
  NORWAY: 'NOR',
  NORGE: 'NOR',
  '578': 'NOR',
  XNO: 'NOR',

  // Svezia (solo SWE)
  SE: 'SWE',
  SWE: 'SWE',
  SVEZIA: 'SWE',
  SWEDEN: 'SWE',
  SVERIGE: 'SWE',
  '752': 'SWE',
  XSE: 'SWE',

  // Finlandia (solo FIN)
  FI: 'FIN',
  FIN: 'FIN',
  FINLANDIA: 'FIN',
  FINLAND: 'FIN',
  SUOMI: 'FIN',
  '246': 'FIN',
  XFI: 'FIN',

  // Paesi Bassi / Olanda (solo HOL)
  NL: 'HOL',
  NLD: 'HOL',
  HOL: 'HOL',
  NED: 'HOL',
  'PAESI BASSI': 'HOL',
  NETHERLANDS: 'HOL',
  NEDERLAND: 'HOL',
  OLANDA: 'HOL',
  '528': 'HOL',
  XNL: 'HOL',

  // Belgio (solo BEL)
  BE: 'BEL',
  BEL: 'BEL',
  BELGIO: 'BEL',
  BELGIUM: 'BEL',
  BELGIQUE: 'BEL',
  '056': 'BEL',
  XBE: 'BEL',

  // Svizzera (solo SWI)
  CH: 'SWI',
  CHE: 'SWI',
  SWI: 'SWI',
  SVIZZERA: 'SWI',
  SWITZERLAND: 'SWI',
  SCHWEIZ: 'SWI',
  '756': 'SWI',
  XCH: 'SWI',

  // Austria (solo AUS)
  AT: 'AUS',
  AUT: 'AUS',
  AUS: 'AUS',
  AUSTRIA: 'AUS',
  OESTERREICH: 'AUS',
  '040': 'AUS',
  XAT: 'AUS',

  // Lituania (solo LIT)
  LT: 'LIT',
  LTU: 'LIT',
  LIT: 'LIT',
  LITUANIA: 'LIT',
  LITHUANIA: 'LIT',
  LIETUVA: 'LIT',
  '440': 'LIT',
  XLT: 'LIT',

  // Lettonia (solo LAT)
  LV: 'LAT',
  LVA: 'LAT',
  LAT: 'LAT',
  LETTONIA: 'LAT',
  LATVIA: 'LAT',
  LATVIJA: 'LAT',
  '428': 'LAT',
  XLV: 'LAT',

  // Estonia (solo EST)
  EE: 'EST',
  EST: 'EST',
  ESTONIA: 'EST',
  EESTI: 'EST',
  '233': 'EST',
  XEE: 'EST',

  // Irlanda (solo IRE)
  IE: 'IRE',
  IRL: 'IRE',
  IRE: 'IRE',
  EIR: 'IRE',
  IRLANDA: 'IRE',
  IRELAND: 'IRE',
  '372': 'IRE',
  XIE: 'IRE',

  // Islanda (solo ICE)
  IS: 'ICE',
  ISL: 'ICE',
  ICE: 'ICE',
  ISLANDA: 'ICE',
  ICELAND: 'ICE',
  '352': 'ICE',
  XIS: 'ICE',

  // Lussemburgo (solo LUX)
  LU: 'LUX',
  LUX: 'LUX',
  LUSSEMBURGO: 'LUX',
  LUXEMBOURG: 'LUX',
  '442': 'LUX',
  XLU: 'LUX',

  // Albania (solo ALB)
  AL: 'ALB',
  ALB: 'ALB',
  ALBANIA: 'ALB',
  SHQIPERIA: 'ALB',
  '008': 'ALB',
  XAL: 'ALB',

  // San Marino (solo SMR)
  SM: 'SMR',
  SMR: 'SMR',
  'SAN MARINO': 'SMR',
  '674': 'SMR',
  XSM: 'SMR',

  // Vaticano (solo VAT)
  VA: 'VAT',
  VAT: 'VAT',
  VATICANO: 'VAT',
  'VATICAN CITY': 'VAT',
  '336': 'VAT',
  XVA: 'VAT',

  // Gibilterra (solo GIB)
  GI: 'GIB',
  GIB: 'GIB',
  GIBILTERRA: 'GIB',
  GIBRALTAR: 'GIB',
  '292': 'GIB',
  XGI: 'GIB',

  // Andorra (solo AND)
  AD: 'AND',
  AND: 'AND',
  ANDORRA: 'AND',
  '020': 'AND',
  XAD: 'AND',

  // Liechtenstein (solo LIE)
  LI: 'LIE',
  LIE: 'LIE',
  LIECHTENSTEIN: 'LIE',
  '438': 'LIE',
  XLI: 'LIE',

  // Monaco (solo MCO)
  MC: 'MCO',
  MCO: 'MCO',
  MONACO: 'MCO',
  'PRINCIPATO DI MONACO': 'MCO',
  'PRINCIPAUTÉ DE MONACO': 'MCO',
  'PRINCIPAUTE DE MONACO': 'MCO',
  '492': 'MCO',
  XMC: 'MCO',

  // Canada (solo CAN)
  CA: 'CAN',
  CAN: 'CAN',
  CANADA: 'CAN',
  '124': 'CAN',
  XCA: 'CAN',

  // Messico (solo MEX)
  MX: 'MEX',
  MEX: 'MEX',
  MESSICO: 'MEX',
  MEXICO: 'MEX',
  '484': 'MEX',
  XMX: 'MEX',

  // Brasile (solo BRA)
  BR: 'BRA',
  BRA: 'BRA',
  BRASILE: 'BRA',
  BRAZIL: 'BRA',
  '076': 'BRA',
  XBR: 'BRA',

  // Argentina (solo ARG)
  AR: 'ARG',
  ARG: 'ARG',
  ARGENTINA: 'ARG',
  '032': 'ARG',
  XAR: 'ARG',

  // Cile (solo CHL)
  CL: 'CHL',
  CHL: 'CHL',
  CILE: 'CHL',
  CHILE: 'CHL',
  '152': 'CHL',
  XCL: 'CHL',

  // Perù (solo PRU)
  PE: 'PRU',
  PRU: 'PRU',
  PER: 'PRU',
  PERU: 'PRU',
  '604': 'PRU',
  XPE: 'PRU',

  // Colombia (solo COL)
  CO: 'COL',
  COL: 'COL',
  COLOMBIA: 'COL',
  '170': 'COL',
  XCO: 'COL',

  // Venezuela (solo VEN)
  VE: 'VEN',
  VEN: 'VEN',
  VENEZUELA: 'VEN',
  '862': 'VEN',
  XVE: 'VEN',

  // Ecuador (solo ECU)
  EC: 'ECU',
  ECU: 'ECU',
  ECUADOR: 'ECU',
  '218': 'ECU',
  XEC: 'ECU',

  // Bolivia (solo BOL)
  BO: 'BOL',
  BOL: 'BOL',
  BOLIVIA: 'BOL',
  '068': 'BOL',
  XBO: 'BOL',

  // Paraguay (solo PAR)
  PY: 'PAR',
  PRY: 'PAR',
  PAR: 'PAR',
  PARAGUAY: 'PAR',
  '600': 'PAR',
  XPY: 'PAR',

  // Uruguay (solo URU)
  UY: 'URU',
  URY: 'URU',
  URU: 'URU',
  URUGUAY: 'URU',
  '858': 'URU',
  XUY: 'URU',

  // Cuba (solo CUB)
  CU: 'CUB',
  CUB: 'CUB',
  CUBA: 'CUB',
  '192': 'CUB',
  XCU: 'CUB',

  // Repubblica Dominicana (solo DOM)
  DO: 'DOM',
  DOM: 'DOM',
  'DOMINICAN REPUBLIC': 'DOM',
  'REPUBBLICA DOMINICANA': 'DOM',
  '214': 'DOM',
  XDO: 'DOM',

  // Haiti (solo HAI)
  HT: 'HAI',
  HTI: 'HAI',
  HAI: 'HAI',
  HAITI: 'HAI',
  '332': 'HAI',
  XHT: 'HAI',

  // Guatemala (solo GTM)
  GT: 'GTM',
  GTM: 'GTM',
  GUATEMALA: 'GTM',
  '320': 'GTM',
  XGT: 'GTM',

  // Honduras (solo HND)
  HN: 'HND',
  HND: 'HND',
  HONDURAS: 'HND',
  '340': 'HND',
  XHN: 'HND',

  // El Salvador (solo SLV)
  SV: 'SLV',
  SLV: 'SLV',
  'EL SALVADOR': 'SLV',
  '222': 'SLV',
  XSV: 'SLV',

  // Nicaragua (solo NIC)
  NI: 'NIC',
  NIC: 'NIC',
  NICARAGUA: 'NIC',
  '558': 'NIC',
  XNI: 'NIC',

  // Costa Rica (solo CRI)
  CR: 'CRI',
  CRI: 'CRI',
  'COSTA RICA': 'CRI',
  '188': 'CRI',
  XCR: 'CRI',

  // Panama (solo PAN)
  PA: 'PAN',
  PAN: 'PAN',
  PANAMA: 'PAN',
  '591': 'PAN',
  XPA: 'PAN',

  // Egitto (solo EGY)
  EG: 'EGY',
  EGY: 'EGY',
  EGITTO: 'EGY',
  EGYPT: 'EGY',
  '818': 'EGY',
  XEG: 'EGY',

  // Iran / Persia (solo IRN)
  IR: 'IRN',
  IRN: 'IRN',
  PER_IR: 'IRN',
  IRAN: 'IRN',
  PERSIA: 'IRN',
  '364': 'IRN',
  XIR: 'IRN',

  // Iraq / Mesopotamia (solo IRQ)
  IQ: 'IRQ',
  IRQ: 'IRQ',
  IRAQ: 'IRQ',
  MESOPOTAMIA: 'IRQ',
  '368': 'IRQ',
  XIQ: 'IRQ',

  // Arabia Saudita (solo SAU)
  SA: 'SAU',
  SAU: 'SAU',
  'ARABIA SAUDITA': 'SAU',
  'SAUDI ARABIA': 'SAU',
  '682': 'SAU',
  XSA: 'SAU',

  // Yemen (solo YEM)
  YE: 'YEM',
  YEM: 'YEM',
  YEMEN: 'YEM',
  '887': 'YEM',
  XYE: 'YEM',

  // Afghanistan (solo AFG)
  AF: 'AFG',
  AFG: 'AFG',
  AFGHANISTAN: 'AFG',
  '004': 'AFG',
  XAF: 'AFG',

  // Raj Britannico / India (solo RAJ)
  IN: 'RAJ',
  IND: 'RAJ',
  RAJ: 'RAJ',
  PK: 'RAJ',
  PAK: 'RAJ',
  BD: 'RAJ',
  BGD: 'RAJ',
  INDIA: 'RAJ',
  'BRITISH RAJ': 'RAJ',
  '356': 'RAJ',
  '586': 'RAJ',
  '050': 'RAJ',

  // Filippine (solo PHL)
  PH: 'PHL',
  PHL: 'PHL',
  PHI: 'PHL',
  FILIPPINE: 'PHL',
  PHILIPPINES: 'PHL',
  '608': 'PHL',
  XPH: 'PHL',

  // Tailandia / Siam (solo SIA)
  TH: 'SIA',
  THA: 'SIA',
  SIA: 'SIA',
  SIAM: 'SIA',
  THAILAND: 'SIA',
  TAILANDIA: 'SIA',
  '764': 'SIA',
  XTH: 'SIA',

  // Australia (solo AST)
  AU: 'AST',
  AUS_COMMONWEALTH: 'AST',
  AST: 'AST',
  AUSTRALIA: 'AST',
  '036': 'AST',
  XAU: 'AST',

  // Nuova Zelanda (solo NZL)
  NZ: 'NZL',
  NZL: 'NZL',
  'NUOVA ZELANDA': 'NZL',
  'NEW ZEALAND': 'NZL',
  '554': 'NZL',
  XNZ: 'NZL',

  // Sudafrica (solo SAF)
  ZA: 'SAF',
  ZAF: 'SAF',
  SAF: 'SAF',
  SUDAFRICA: 'SAF',
  'SOUTH AFRICA': 'SAF',
  '710': 'SAF',
  XZA: 'SAF',

  // Mongolia (solo MON)
  MN: 'MON',
  MNG: 'MON',
  MON: 'MON',
  MONGOLIA: 'MON',
  '496': 'MON',
  XMN: 'MON',

  // Tannu Tuva (solo TUV)
  TUV: 'TUV',
  'TANNU TUVA': 'TUV',
  TANNU_TUVA: 'TUV',

  // Tibet (solo TIB)
  TIB: 'TIB',
  TIBET: 'TIB',

  // Nepal (solo NEP)
  NP: 'NEP',
  NPL: 'NEP',
  NEP: 'NEP',
  NEPAL: 'NEP',
  '524': 'NEP',
  XNP: 'NEP',

  // Bhutan (solo BHU)
  BT: 'BHU',
  BTN: 'BHU',
  BHU: 'BHU',
  BHUTAN: 'BHU',
  '064': 'BHU',
  XBT: 'BHU',

  // Liberia (solo LBR)
  LR: 'LBR',
  LBR: 'LBR',
  LIB: 'LBR',
  LIBERIA: 'LBR',
  '430': 'LBR',
  XLR: 'LBR',

  // Etiopia (solo ETH)
  ET: 'ETH',
  ETH: 'ETH',
  ETIOPIA: 'ETH',
  ETHIOPIA: 'ETH',
  ABYSSINIA: 'ETH',
  '231': 'ETH',
  XET: 'ETH',
  AUSSA: 'AUSSA',
  AWSA: 'AUSSA',
  SULTANATE_OF_AUSSA: 'AUSSA',
  SULTANATO_DELL_AUSSA: 'AUSSA',

  // Algeria (solo DZA)
  DZ: 'DZA',
  DZA: 'DZA',
  ALGERIA: 'DZA',
  '012': 'DZA',

  // Libia (solo LBY)
  LY: 'LBY',
  LBY: 'LBY',
  LIBIA: 'LBY',
  LIBYA: 'LBY',
  '434': 'LBY',

  // Marocco (solo MAR)
  MA: 'MAR',
  MAR: 'MAR',
  MAROCCO: 'MAR',
  MOROCCO: 'MAR',
  '504': 'MAR',
  XMA: 'MAR',

  // Tunisia (solo TUN)
  TN: 'TUN',
  TUN: 'TUN',
  TUNISIA: 'TUN',
  '788': 'TUN',
  XTN: 'TUN',

  // Sierra Leone (solo SLE)
  SL: 'SLE',
  SLE: 'SLE',
  'SIERRA LEONE': 'SLE',

  // Kuwait (solo KWT)
  KW: 'KWT',
  KWT: 'KWT',
  KUW: 'KWT',
  KUWAIT: 'KWT',

  // Tanganica (solo TGN)
  TGN: 'TGN',
  TANGANYIKA: 'TGN',

  // Indipendenze e Nuove Entità 1962
  WSM: 'WSM',
  WS: 'WSM',
  'WESTERN SAMOA': 'WSM',
  RWA: 'RWA',
  RW: 'RWA',
  RWANDA: 'RWA',
  BDI: 'BDI',
  BI: 'BDI',
  BURUNDI: 'BDI',
  JAM: 'JAM',
  JM: 'JAM',
  JAMAICA: 'JAM',
  TTO: 'TTO',
  TT: 'TTO',
  'TRINIDAD AND TOBAGO': 'TTO',
  UGA: 'UGA',
  UG: 'UGA',
  UGANDA: 'UGA',
  YAR: 'YAR',
  'YEMEN ARAB REPUBLIC': 'YAR',
  UNTEA: 'UNTEA',

  // Indipendenze & Unificazioni 1963
  KEN: 'KEN',
  KE: 'KEN',
  KENYA: 'KEN',
  'REPUBLIC OF KENYA': 'KEN',
  'REALM OF KENYA': 'KEN',
  ZAN: 'ZAN',
  ZANZIBAR: 'ZAN',
  'SULTANATE OF ZANZIBAR': 'ZAN',
  'SULTANATO DI ZANZIBAR': 'ZAN',
  MYS: 'MAL',
  MALAYSIA: 'MAL',
  'FEDERATION OF MALAYSIA': 'MAL',
  'FEDERAZIONE DELLA MALAYSIA': 'MAL',

  // Indipendenze & Unificazioni 1964
  TZA: 'TZA',
  TZ: 'TZA',
  TANZANIA: 'TZA',
  'UNITED REPUBLIC OF TANZANIA': 'TZA',
  'REPUBBLICA UNITA DI TANZANIA': 'TZA',
  'UNITED REPUBLIC OF TANGANYIKA AND ZANZIBAR': 'TZA',
  MWI: 'MWI',
  MW: 'MWI',
  MALAWI: 'MWI',
  'STATE OF MALAWI': 'MWI',
  MLT: 'MLT',
  MT: 'MLT',
  MALTA: 'MLT',
  'STATE OF MALTA': 'MLT',
  'STATO DI MALTA': 'MLT',
  ZMB: 'ZMB',
  ZM: 'ZMB',
  ZAMBIA: 'ZMB',
  'REPUBLIC OF ZAMBIA': 'ZMB',
  'REPUBBLICA DELLO ZAMBIA': 'ZMB',

  // Indipendenze 1975
  MOZ: 'MOZ',
  MZ: 'MOZ',
  MOZAMBIQUE: 'MOZ',
  MOZAMBICO: 'MOZ',
  '508': 'MOZ',
  CPV: 'CPV',
  CV: 'CPV',
  'CAPE VERDE': 'CPV',
  CAPE_VERDE: 'CPV',
  'CAPO VERDE': 'CPV',
  '132': 'CPV',
  COM: 'COM',
  KM: 'COM',
  COMOROS: 'COM',
  COMORE: 'COM',
  '174': 'COM',
  STP: 'STP',
  ST: 'STP',
  'SAO TOME AND PRINCIPE': 'STP',
  SAO_TOME: 'STP',
  '678': 'STP',
  PNG: 'PNG',
  PG: 'PNG',
  'PAPUA NEW GUINEA': 'PNG',
  PAPUA_NEW_GUINEA: 'PNG',
  'PAPUA NUOVA GUINEA': 'PNG',
  '598': 'PNG',
  AGO: 'AGO',
  AO: 'AGO',
  ANGOLA: 'AGO',
  '024': 'AGO',
  AGO_FNLA: 'AGO_FNLA',
  FNLA: 'AGO_FNLA',
  AGO_UNITA: 'AGO_UNITA',
  UNITA: 'AGO_UNITA',
  SUR: 'SUR',
  SR: 'SUR',
  SURINAME: 'SUR',
  '740': 'SUR',
  TLS: 'TLS',
  TL: 'TLS',
  'TIMOR-LESTE': 'TLS',
  EAST_TIMOR: 'TLS',
  '626': 'TLS',

  // Indipendenze & Proclamazioni 1976
  SYC: 'SYC',
  SC: 'SYC',
  SEY: 'SYC',
  SEYCHELLES: 'SYC',
  '690': 'SYC',
  RASD: 'RASD',
  SADR: 'RASD',
  EH: 'RASD',
  POLISARIO: 'RASD',
  'WESTERN SAHARA': 'RASD',
  WESTERN_SAHARA: 'RASD',
  '732': 'RASD',

  // Indipendenza & Fronti 1977
  DJI: 'DJI',
  DJ: 'DJI',
  DJIBOUTI: 'DJI',
  GIBUTI: 'DJI',
  '262': 'DJI',
  ERI_EPLF: 'ERI_EPLF',
  EPLF: 'ERI_EPLF',
  ELF: 'ERI_EPLF',
  ERITREA_EPLF: 'ERI_EPLF',
  ERITREA_REBELS: 'ERI_EPLF',

  // Indipendenze 1973–1974
  GRD: 'GRD',
  GD: 'GRD',
  GRENADA: 'GRD',
  '308': 'GRD',
  GNB: 'GNB',
  GW: 'GNB',
  'GUINEA-BISSAU': 'GNB',
  GUINEA_BISSAU: 'GNB',
  BHS: 'BHS',
  BS: 'BHS',
  BAHAMAS: 'BHS',

  // Indipendenze, Secessioni & UDI 1965
  GMB: 'GMB',
  GM: 'GMB',
  GAMBIA: 'GMB',
  'THE GAMBIA': 'GMB',
  'GAMBIA, THE': 'GMB',
  MDV: 'MDV',
  MV: 'MDV',
  MALDIVES: 'MDV',
  'MALDIVE ISLANDS': 'MDV',
  'SULTANATE OF THE MALDIVES': 'MDV',
  'MALDIVE': 'MDV',
  SGP: 'SGP',
  SG: 'SGP',
  SINGAPORE: 'SGP',
  'REPUBLIC OF SINGAPORE': 'SGP',
  'REPUBBLICA DI SINGAPORE': 'SGP',
  RHO: 'RHO',
  RHODESIA: 'RHO',
  'RHODESIA UDI': 'RHO',

  // Indipendenze 1966
  GUY: 'GUY',
  GY: 'GUY',
  GUYANA: 'GUY',
  'CO-OPERATIVE REPUBLIC OF GUYANA': 'GUY',
  'GUIANA BRITANNICA': 'GUY',
  'BRITISH GUIANA': 'GUY',
  BWA: 'BWA',
  BW: 'BWA',
  BOTSWANA: 'BWA',
  'REPUBLIC OF BOTSWANA': 'BWA',
  'REPUBBLICA DEL BOTSWANA': 'BWA',
  LSO: 'LSO',
  LS: 'LSO',
  LESOTHO: 'LSO',
  'KINGDOM OF LESOTHO': 'LSO',
  'REGNO DEL LESOTHO': 'LSO',
  BRB: 'BRB',
  BB: 'BRB',
  BARBADOS: 'BRB',

  // Indipendenze & Secessioni 1967
  YMD: 'YMD',
  YD: 'YMD',
  'SOUTH YEMEN': 'YMD',
  'SOUTHERN YEMEN': 'YMD',
  'YEMEN DEL SUD': 'YMD',
  'PEOPLE\'S REPUBLIC OF SOUTHERN YEMEN': 'YMD',
  ADEN: 'YMD',
  BIA: 'BIA',
  BIAFRA: 'BIA',
  'REPUBLIC OF BIAFRA': 'BIA',
  'REPUBBLICA DEL BIAFRA': 'BIA',

  // Indipendenze 1968
  NRU: 'NRU',
  NR: 'NRU',
  NAURU: 'NRU',
  'REPUBLIC OF NAURU': 'NRU',
  'REPUBBLICA DI NAURU': 'NRU',
  MUS: 'MUS',
  MU: 'MUS',
  MAURITIUS: 'MUS',
  'MAURITIO': 'MUS',
  SWZ: 'SWZ',
  SZ: 'SWZ',
  SWAZILAND: 'SWZ',
  ESWATINI: 'SWZ',
  'KINGDOM OF SWAZILAND': 'SWZ',
  'REGNO DELLO SWAZILAND': 'SWZ',
  GNQ: 'GNQ',
  GQ: 'GNQ',
  'EQUATORIAL GUINEA': 'GNQ',
  'GUINEA EQUATORIALE': 'GNQ',
  'REPUBLIC OF EQUATORIAL GUINEA': 'GNQ',
  'REPUBBLICA DELLA GUINEA EQUATORIALE': 'GNQ',

  // Indipendenze 1978 (Nota: Tuvalu usa TVL, mai TUV che identifica Tannu Tuva)
  SLB: 'SLB',
  SB: 'SLB',
  'SOLOMON ISLANDS': 'SLB',
  'ISOLE SALOMONE': 'SLB',
  '090': 'SLB',
  TVL: 'TVL',
  TV: 'TVL',
  TUVALU: 'TVL',
  '798': 'TVL',
  DMA: 'DMA',
  DM: 'DMA',
  DOMINICA: 'DMA',
  'COMMONWEALTH OF DOMINICA': 'DMA',
  'COMMONWEALTH DI DOMINICA': 'DMA',
  '212': 'DMA',

  // Indipendenze & Entità 1979
  LCA: 'LCA',
  LC: 'LCA',
  'SAINT LUCIA': 'LCA',
  'SANTA LUCIA': 'LCA',
  'ST. LUCIA': 'LCA',
  'ST LUCIA': 'LCA',
  '662': 'LCA',
  KIR: 'KIR',
  KI: 'KIR',
  KIRIBATI: 'KIR',
  'REPUBLIC OF KIRIBATI': 'KIR',
  'REPUBBLICA DI KIRIBATI': 'KIR',
  '296': 'KIR',
  VCT: 'VCT',
  VC: 'VCT',
  'SAINT VINCENT AND THE GRENADINES': 'VCT',
  'SAINT VINCENT E GRENADINE': 'VCT',
  'ST. VINCENT': 'VCT',
  'ST VINCENT': 'VCT',
  '670': 'VCT',
  CAM_DK: 'CAM_DK',
  'DEMOCRATIC KAMPUCHEA': 'CAM_DK',
  'KHMER ROUGE': 'CAM_DK',

  // Indipendenze 1980
  ZWE: 'ZWE',
  ZW: 'ZWE',
  ZIMBABWE: 'ZWE',
  'REPUBLIC OF ZIMBABWE': 'ZWE',
  'REPUBBLICA DELLO ZIMBABWE': 'ZWE',
  '716': 'ZWE',
  VUT: 'VUT',
  VU: 'VUT',
  VANUATU: 'VUT',
  'REPUBLIC OF VANUATU': 'VUT',
  'REPUBBLICA DI VANUATU': 'VUT',
  '548': 'VUT',

  // Indipendenze 1981
  BLZ: 'BLZ',
  BZ: 'BLZ',
  BELIZE: 'BLZ',
  '084': 'BLZ',
  ATG: 'ATG',
  AG: 'ATG',
  ANTIGUA: 'ATG',
  'ANTIGUA AND BARBUDA': 'ATG',
  'ANTIGUA E BARBUDA': 'ATG',
  '028': 'ATG',

  // 1992 Ex-Jugoslavia & Caucaso
  FRY: 'FRY',
  RFJ: 'FRY',
  'FEDERAL REPUBLIC OF YUGOSLAVIA': 'FRY',
  BIH: 'BIH',
  BA: 'BIH',
  'BOSNIA AND HERZEGOVINA': 'BIH',
  SRPSKA: 'SRPSKA',
  'REPUBLIKA SRPSKA': 'SRPSKA',
  HERCEG_BOSNA: 'HERCEG_BOSNA',
  'HERCEG-BOSNA': 'HERCEG_BOSNA',
  NKR: 'NKR',
  ARTSAKH: 'NKR',
  'NAGORNO-KARABAKH': 'NKR',
  ABK: 'ABK',
  ABKHAZIA: 'ABK',
  SOS: 'SOS',
  'SOUTH OSSETIA': 'SOS',
  SVK_REP: 'SVK_REP',
  'SLOVAK REPUBLIC': 'SVK_REP',
  'REPUBBLICA SLOVACCA': 'SVK_REP',
  ERI: 'ERI',
  ERITREA: 'ERI',
  APZB: 'APZB',
  APWB: 'APZB',
  'WESTERN BOSNIA': 'APZB',
  PLW: 'PLW',
  PW: 'PLW',
  PALAU: 'PLW',
  PSE: 'PSE',
  PNA: 'PSE',
  ANP: 'PSE',
  PALESTINE: 'PSE',
  AFG_TALIBAN: 'AFG_TALIBAN',
  TALIBAN: 'AFG_TALIBAN',
};

/**
 * Normalizza qualsiasi identificatore di paese nel suo unico codice canonico a 3 lettere.
 * Se il codice non è riconosciuto o rappresenta una sotto-regione/enclave specifica,
 * restituisce la stringa originale pulita.
 */
export function toCanonicalCountryCode(raw: string | undefined | null): string {
  if (!raw) return '';
  const clean = String(raw).trim().toUpperCase();
  return CANONICAL_COUNTRY_CODES[clean] || clean;
}

/**
 * Verifica se un codice è un codice a 3 lettere canonico.
 */
export function isCanonicalCountryCode(code: string | undefined | null): boolean {
  if (!code) return false;
  const clean = String(code).trim().toUpperCase();
  return CANONICAL_COUNTRY_CODES[clean] === clean;
}
