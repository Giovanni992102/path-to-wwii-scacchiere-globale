import { registerRemoteFlag } from './flags/remoteFlagHydrator';
/**
 * Bandiere storiche scaricate VERBATIM da Wikimedia Commons per lo scenario 31 Agosto 1916 (STEP_AGO_1916 = 110).
 * Conforme alla skill historical-flag-resolver: zero disegni manuali, solo SVG originali byte-for-byte in base64.
 */

// Source: https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_Mexico_(1893%E2%80%931916).svg (HTTP 200, 481017 bytes, 980x560)
export const MEX_1893_RAW_DATA_URI = registerRemoteFlag("src/data/ago1916Flags.ts", "MEX_1893_RAW_DATA_URI");

export const AGO1916_FLAG_VIEWBOXES: Record<string, string> = {
  MEX_1893: '0 0 980 560',
};
