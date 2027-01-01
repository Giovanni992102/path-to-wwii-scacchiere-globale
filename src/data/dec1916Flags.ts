import { registerRemoteFlag } from './flags/remoteFlagHydrator';
/**
 * Bandiere storiche scaricate VERBATIM da Wikimedia Commons per lo scenario 31 Dicembre 1916 (STEP_DIC_1916 = 109).
 * Conforme alla skill historical-flag-resolver: zero disegni manuali, solo SVG originali byte-for-byte in base64.
 */

// Source: https://upload.wikimedia.org/wikipedia/commons/9/99/Flag_of_Russian_Empire_for_private_use_%281914%E2%80%931917%29_2.svg (Flag_of_Russian_Empire_for_private_use_(1914–1917)_2.svg, 417976 bytes, 900x600)
export const RUS_EMP_1914_RAW_DATA_URI = registerRemoteFlag("src/data/dec1916Flags.ts", "RUS_EMP_1914_RAW_DATA_URI");

// Source: https://upload.wikimedia.org/wikipedia/commons/4/43/Red_flag.svg (Red_flag.svg, 379 bytes, 1000x600)
export const HEJAZ_1916_RAW_DATA_URI = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IURPQ1RZUEUgc3ZnIFBVQkxJQyAiLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4iDQoJImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+DQo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmVyc2lvbj0iMS4xIiB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiPg0KCTxkZXNjPlRoZSByZWQgZmxhZyAtIGludGVybmF0aW9uYWwgc3ltYm9sIG9mIHRoZSB3b3JraW5nIGNsYXNzLiAoMzo1IHJhdGlvKTwvZGVzYz4NCgk8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNEMDAiLz4NCjwvc3ZnPg==';

// Source: https://upload.wikimedia.org/wikipedia/commons/7/76/Flag_of_Koritsa.svg (Flag_of_Koritsa.svg, 16254 bytes, 700x500)
export const KORCE_1916_RAW_DATA_URI = registerRemoteFlag("src/data/dec1916Flags.ts", "KORCE_1916_RAW_DATA_URI");
