import { registerRemoteFlag } from './remoteFlagHydrator';
// Bandiere storiche ufficiali verbatim per lo scenario 31 Dicembre 1932 (STEP_DIC_1932 = 89).
// Scaricate verbatim da Wikimedia Commons (nessun ridisegno manuale).

// Source: https://commons.wikimedia.org/wiki/File:Flag_of_Germany_(3-2).svg (900x600)
export const GER_WEIMAR_DATA_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MDAiIGhlaWdodD0iNjAwIj48cGF0aCBmaWxsPSIjRkZDRTAwIiBkPSJNMCAwaDkwMHY2MDBIMHoiLz48cGF0aCBmaWxsPSIjREQwMDAwIiBkPSJNMCAwaDkwMHY0MDBIMHoiLz48cGF0aCBkPSJNMCAwaDkwMHYyMDBIMHoiLz48L3N2Zz4NCg==';

// Source: https://commons.wikimedia.org/wiki/File:Flag_of_Saudi_Arabia_(1932–1934).svg (1000x700)
export const SAU_1932_DATA_URL = registerRemoteFlag("src/data/flags/flags1932Dec.ts", "SAU_1932_DATA_URL");
