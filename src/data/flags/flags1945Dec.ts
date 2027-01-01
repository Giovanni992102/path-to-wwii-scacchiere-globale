import { registerRemoteFlag } from './remoteFlagHydrator';
// Verbatim official SVG flag downloaded from Wikimedia Commons for Scenario DIC 1945 (Step 84)
// Zero hand-drawn primitives — HTTP 200 & XML verified via historical-flag-resolver protocol.

// Source: https://commons.wikimedia.org/wiki/File:Flag_of_the_Azerbaijan_People%27s_Government.svg (900x600, 320021 bytes, HTTP 200)
// Governo Popolare dell'Azerbaigian — Tabriz (12 Dic 1945 – 12 Dic 1946)
export const AZR_1945_FLAG_DATA_URL = registerRemoteFlag("src/data/flags/flags1945Dec.ts", "AZR_1945_FLAG_DATA_URL");
export const AZR_1945_FLAG_VIEWBOX = '29 -2.7 900 600';
export const AZR_1945_FLAG_DIMS = { width: 900, height: 600 } as const;
