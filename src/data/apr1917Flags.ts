import { registerRemoteFlag } from './flags/remoteFlagHydrator';
/**
 * Bandiere storiche scaricate VERBATIM da Wikimedia Commons per lo scenario 30 Aprile 1917 (STEP_APR_1917 = 108).
 * Conforme alla skill historical-flag-resolver: zero disegni manuali, solo SVG originali byte-for-byte in base64.
 */

// Source: https://commons.wikimedia.org/wiki/File:State_Flag_of_Thailand_(1916).svg (245708 bytes, 1500x900)
// Bandiera di Stato del Regno del Siam — Elefante Bianco in Paramenti Reali (1912–27 Set 1917)
export const SIA_1916_RAW_DATA_URI = registerRemoteFlag("src/data/apr1917Flags.ts", "SIA_1916_RAW_DATA_URI");

// Source: https://commons.wikimedia.org/wiki/File:Flag_of_Russia_(1896–1918).svg (252 bytes, 450x300)
// Governo Provvisorio Russo — Tricolore Nazionale privo di emblemi dinastici (Mar–Nov 1917)
export const RUS_PROV_1917_RAW_DATA_URI = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NTAiIGhlaWdodD0iMzAwIj48cGF0aCBmaWxsPSIjRkZGIiBkPSJNMCAwaDQ1MHYxMDBIMHoiLz48cGF0aCBmaWxsPSIjMDA3M2NlIiBkPSJNMCAxMDBoNDUwdjEwMEgweiIvPjxwYXRoIGZpbGw9IiNkZTIxMTAiIGQ9Ik0wIDIwMGg0NTB2MTAwSDB6Ii8+PC9zdmc+';

// Source: https://commons.wikimedia.org/wiki/File:Flag_of_Greece_(1828-1978).svg (173 bytes, 900x600)
// Governo Provvisorio di Difesa Nazionale (Salonicco) — Croce bianca in campo azzurro senza corona
export const GRE_ND_1917_RAW_DATA_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MDAiIGhlaWdodD0iNjAwIj48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBkPSJNMCAwaDkwMHY2MDBIMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zOTAgMGgxMjB2NjAwSDM5MCBNMCAyNDBoOTAwdjEyMEgwIi8+PC9zdmc+DQo=';
