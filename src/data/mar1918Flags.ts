import { registerRemoteFlag } from './flags/remoteFlagHydrator';
/**
 * Bandiere storiche ufficiali verbatim scaricate da Wikimedia Commons per lo scenario 31 Marzo 1918 (Step 106).
 * Generato via scratch/download_mar1918_flags.cjs — ZERO bandiere disegnate a mano.
 */

// Socialist_red_flag.svg (174 bytes, source: https://upload.wikimedia.org/wikipedia/commons/4/47/Socialist_red_flag.svg)
export const SOV_1917_RAW_DATA_URI = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgdmVyc2lvbj0iMS4wIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NTAiIGhlaWdodD0iMzAwIj4NCgk8cmVjdCB3aWR0aD0iNDUwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2QwMCIvPg0KPC9zdmc+';

// Flag_of_Finland_(1917-1918).svg (115088 bytes, source: https://upload.wikimedia.org/wikipedia/commons/0/0b/Flag_of_Finland_%281917%E2%80%931918%29.svg)
export const FIN_1917_RAW_DATA_URI = registerRemoteFlag("src/data/mar1918Flags.ts", "FIN_1917_RAW_DATA_URI");

// Flag_of_Ukraine_(1917-1921).svg (182 bytes, source: https://upload.wikimedia.org/wikipedia/commons/a/a1/Flag_of_Ukraine_%281917%E2%80%931921%29.svg)
export const UKR_UNR_1918_MAR_RAW_DATA_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjgwMCI+DQo8cmVjdCB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiM1MGE1ZTEiLz4NCjxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjQwMCIgeT0iNDAwIiBmaWxsPSIjRkZDODAwIi8+DQo8L3N2Zz4=';

// Flag_of_the_Moldavian_Democratic_Republic.svg (322123 bytes, source: https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_the_Moldavian_Democratic_Republic.svg)
export const MDR_1918_RAW_DATA_URI = registerRemoteFlag("src/data/mar1918Flags.ts", "MDR_1918_RAW_DATA_URI");

// Flag_of_Lithuania_(state).svg (45856 bytes, source: https://upload.wikimedia.org/wikipedia/commons/6/62/Flag_of_Lithuania_%28state%29.svg)
export const LIT_VYTIS_1918_RAW_DATA_URI = registerRemoteFlag("src/data/mar1918Flags.ts", "LIT_VYTIS_1918_RAW_DATA_URI");

// Flag_of_the_Transcaucasian_Federation.svg (220 bytes, source: https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_the_Transcaucasian_Federation.svg)
export const TCDF_1918_RAW_DATA_URI = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYwMCI+CjxwYXRoIGQ9Im0wLDBoMTIwMHY2MDBIMCIgZmlsbD0iI0YwMCIvPgo8cGF0aCBkPSJtMCwwaDEyMDB2NDAwSDAiLz4KPHBhdGggZD0ibTAsMGgxMjAwdjIwMEgwIiBmaWxsPSIjRkMwIi8+Cjwvc3ZnPg==';

// Alias espliciti
export const SOV_1917_DATA_URI = SOV_1917_RAW_DATA_URI;
export const FIN_RED_1918_DATA_URI = SOV_1917_RAW_DATA_URI;
export const FIN_1917_DATA_URI = FIN_1917_RAW_DATA_URI;
export const UKR_UNR_1918_MAR_DATA_URI = UKR_UNR_1918_MAR_RAW_DATA_URI;
export const MDR_1918_DATA_URI = MDR_1918_RAW_DATA_URI;
export const LIT_VYTIS_1918_DATA_URI = LIT_VYTIS_1918_RAW_DATA_URI;
export const TCDF_1918_DATA_URI = TCDF_1918_RAW_DATA_URI;
