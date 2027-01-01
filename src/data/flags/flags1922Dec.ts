import { registerRemoteFlag } from './remoteFlagHydrator';
/**
 * Verbatim official Wikimedia Commons SVG flags for Scenario 31 December 1922 (STEP_DIC_1922 = 99).
 * Downloaded verbatim via Commons imageinfo API (HTTP 200, Public domain, zero synthetic/hand-drawn flags).
 * Note: TSFSR_1922 reuses ZSFSR_1936_DATA_URL from flags1936Dec.ts (byte-for-byte identical 8137 B SVG).
 */

// Source: https://commons.wikimedia.org/wiki/File:Egypt_flag_1882.svg (redirected to Flag_of_Egypt_(1882–1922).svg, 1200x600, 1000 B, Public domain)
// Note: Used de facto by the Kingdom of Egypt until Royal Decree adopted the green flag on 10 December 1923.
export const EGY_1914_DATA_URL = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDMyIDE2Ij4NCjxkZWZzPg0KPGcgaWQ9ImNyZXNjZW50X3N0YXIiPg0KCTxjaXJjbGUgY3g9Ii0xLjMiIHI9IjMuMSIgZmlsbD0iI2ZmZiIvPg0KCTxjaXJjbGUgcj0iMi43IiBmaWxsPSIjY2UxMTI3Ii8+DQogCTxnIHRyYW5zZm9ybT0icm90YXRlKC0xOCkgc2NhbGUoMikiIGZpbGw9IiNmZmYiPg0KCQk8ZyBpZD0iYyI+DQoJCQk8cGF0aCBpZD0idCIgZD0iTSAtMSwwIGggMSB2IC0wLjUiIHRyYW5zZm9ybT0icm90YXRlKDE4IC0xLDApIi8+DQoJCQk8dXNlIHhsaW5rOmhyZWY9IiN0IiB0cmFuc2Zvcm09InNjYWxlKDEsLTEpIi8+DQoJCTwvZz4NCgkJPHVzZSB4bGluazpocmVmPSIjYyIgdHJhbnNmb3JtPSJyb3RhdGUoNzIpIi8+DQoJCTx1c2UgeGxpbms6aHJlZj0iI2MiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkiLz4NCgkJPHVzZSB4bGluazpocmVmPSIjYyIgdHJhbnNmb3JtPSJyb3RhdGUoMjE2KSIvPg0KCQk8dXNlIHhsaW5rOmhyZWY9IiNjIiB0cmFuc2Zvcm09InJvdGF0ZSgyODgpIi8+DQoJPC9nPg0KPC9nPg0KPC9kZWZzPg0KPHJlY3QgZmlsbD0iI2NlMTEyNyIgd2lkdGg9IjMyIiBoZWlnaHQ9IjE2Ii8+DQo8dXNlIHhsaW5rOmhyZWY9IiNjcmVzY2VudF9zdGFyIiBmaWxsPSIjRDUxMTFFIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMyw4KSIvPg0KPHVzZSB4bGluazpocmVmPSIjY3Jlc2NlbnRfc3RhciIgZmlsbD0iI0Q1MTExRSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNiw0KSIvPg0KPHVzZSB4bGluazpocmVmPSIjY3Jlc2NlbnRfc3RhciIgZmlsbD0iI0Q1MTExRSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNiwxMikiLz4NCjwvc3ZnPg==';

// Source: https://commons.wikimedia.org/wiki/File:Flag_of_the_Klaip%C4%97da_Region.svg (512x341, 16979 B, Public domain)
// Territorio di Memel / Klaipėda under League of Nations Mandate / French High Commissioner (1920–Jan 1923).
export const MEMEL_1920_DATA_URL = registerRemoteFlag("src/data/flags/flags1922Dec.ts", "MEMEL_1920_DATA_URL");
