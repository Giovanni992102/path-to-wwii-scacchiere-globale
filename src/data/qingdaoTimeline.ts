import type { ResolvedTerritory } from '../types';
import { getOwnerMeta } from './owners';
import {
  STEP_DIC_1906,
  STEP_DIC_1907,
  STEP_DIC_1908,
  STEP_DIC_1909,
  STEP_DIC_1910,
  STEP_DIC_1911,
  STEP_DIC_1912,
  STEP_DIC_1913,
  STEP_GIU_1914,
  STEP_DIC_1914,
  STEP_MAG_1915,
  STEP_DIC_1915,
  STEP_AGO_1916,
  STEP_DIC_1916,
  STEP_APR_1917,
  STEP_DIC_1917,
  STEP_MAR_1918,
  STEP_LUG_1918,
  STEP_OTT_1918,
  STEP_DIC_1918,
  STEP_DIC_1919,
  STEP_DIC_1920,
  STEP_DIC_1921,
  STEP_DIC_1922,
  STEP_DIC_1923,
  STEP_DIC_1924,
  STEP_DIC_1925,
  STEP_DIC_1926,
  STEP_DIC_1927,
  STEP_DIC_1928,
  STEP_DIC_1929,
  STEP_DIC_1930,
  STEP_DIC_1931,
  STEP_DIC_1932,
  STEP_DIC_1933,
  STEP_DIC_1934,
  STEP_DIC_1935,
  STEP_DIC_1936,
  STEP_DIC_1937,
  STEP_DIC_1938,
  STEP_DIC_1939,
  STEP_DIC_1940,
  STEP_DIC_1942,
  STEP_DIC_1943,
  STEP_DIC_1945,
  STEP_DIC_1946,
} from './historySteps';

/**
 * Single source of truth for the watertight Kiautschou Bay / Qingdao split `CHN_QINGDAO`
 * carved out of `CHN_SHANDONG` (preserving exact shared coastline & Baisha River / Laoshan /
 * Huangdao perimeter).
 *
 * Historical sovereignty / control timeline:
 * - DIC 1914 (113) – DIC 1921 (100): Japanese-occupied ex-German leased territory of Kiautschou
 *   (Tsingtau Garrison, captured 7 Nov 1914, returned to China 10 Dec 1922 via Washington Treaty).
 * - DIC 1922 (99) – DIC 1927 (94): Kiao-Ao Commercial Port (*Jiao'ao Shangbu*), Republic of China (`BEIYANG`).
 * - DIC 1928 (93) – DIC 1936 (77, incl. GEN 1936 = 0): Special Municipality of Qingdao (`CHI`, est. Jul 1929).
 * - DIC 1937 (78): STILL `CHI`! (Jinan fell 27 Dec 1937; Qingdao fell to IJN only on 10 Jan 1938!)
 * - MAR 1938 (1) – APR 1945 (17): Japanese occupation (`JAP` on step 1, `WJ_CHI` matching `CHN_SHANDONG` on 2..17 / 79..83).
 * - SET 1945 (18) – DIC 1945 (84): Restored to ROC (`CHI`), US Seventh Fleet base.
 * - DIC 1946 (85), SET 1947 (19), DIC 1947 (20), GIU 1948 (21), DIC 1948 (22):
 *   STILL `CHI` (fortified Nationalist enclave & US naval base held until 2 June 1949!).
 * - GIU 1949 (23) – DIC 1999 (76): Captured by PLA on 2 June 1949 → `CCP_CHI` (PRC, North Sea Fleet HQ).
 */

const JAP_OCC_1914_1921_STEPS = new Set([
  STEP_DIC_1914,
  STEP_MAG_1915,
  STEP_DIC_1915,
  STEP_AGO_1916,
  STEP_DIC_1916,
  STEP_APR_1917,
  STEP_DIC_1917,
  STEP_MAR_1918,
  STEP_LUG_1918,
  STEP_OTT_1918,
  STEP_DIC_1918,
  STEP_DIC_1919,
  STEP_DIC_1920,
  STEP_DIC_1921,
]);

const BEIYANG_1922_1927_STEPS = new Set([
  STEP_DIC_1922,
  STEP_DIC_1923,
  STEP_DIC_1924,
  STEP_DIC_1925,
  STEP_DIC_1926,
  STEP_DIC_1927,
]);

const CHI_1928_1936_STEPS = new Set([
  STEP_DIC_1928,
  STEP_DIC_1929,
  STEP_DIC_1930,
  STEP_DIC_1931,
  STEP_DIC_1932,
  STEP_DIC_1933,
  STEP_DIC_1934,
  STEP_DIC_1935,
  0,
  STEP_DIC_1936,
]);

const CHI_1946_1948_ENCLAVE_STEPS = new Set([
  STEP_DIC_1946,
  19, // SET 1947
  20, // DIC 1947
  21, // GIU 1948
  22, // DIC 1948
]);

function withText(
  base: ResolvedTerritory,
  o: string,
  fac: ResolvedTerritory['fac'],
  name: string,
  note: string,
  adminEntity: string
): ResolvedTerritory {
  return {
    ...base,
    o,
    fac,
    name,
    note,
    adminEntity,
    historicalContext: note,
  };
}

export function refineQingdaoTimeline(
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  // 31 Dicembre 1906–1911: Concessione tedesca integra di Kiautschou (sovranità nominale Impero Qing!)
  if (step === STEP_DIC_1906 || step === STEP_DIC_1907 || step === STEP_DIC_1908 || step === STEP_DIC_1909 || step === STEP_DIC_1910 || step === STEP_DIC_1911) {
    const gerFac = getOwnerMeta('GER', step).f;
    const dtLbl = step === STEP_DIC_1906 ? '31 Dicembre 1906' : step === STEP_DIC_1907 ? '31 Dicembre 1907' : step === STEP_DIC_1908 ? '31 Dicembre 1908' : step === STEP_DIC_1909 ? '31 Dicembre 1909' : step === STEP_DIC_1910 ? '31 Dicembre 1910' : '31 Dicembre 1911';
    return withText(
      parentRes,
      'GER',
      gerFac,
      'Qingdao / Kiautschou (Concessione Tedesca — Sovranità Nominale Qing)',
      `${dtLbl}: concessione navale tedesca di Kiautschou (Tsingtau) sotto sovranità nominale dell’Impero Qing (NON Repubblica di Cina!).`,
      'Impero Tedesco — Protettorato di Kiautschou (Co-flag QING)'
    );
  }
  // 31 Dic 1912 – 28 Giu 1914: Concessione tedesca integra di Kiautschou (Tsingtau, affitto 99 anni 1898–1914)
  if (step === STEP_GIU_1914 || step === STEP_DIC_1913 || step === STEP_DIC_1912) {
    const gerFac = getOwnerMeta('GER', step).f;
    return withText(
      parentRes,
      'GER',
      gerFac,
      'Qingdao / Kiautschou (Tsingtau — Protettorato Impero Tedesco)',
      "28 Giugno 1914: territorio in affitto tedesco di Kiautschou (1898–1997, base navale dello Squadrone dell'Asia Orientale, Gov. Alfred Meyer-Waldeck · co-flag BEIYANG per sovranità nominale cinese). Integra fino all'assedio nippo-britannico (set–nov 1914).",
      'Impero Tedesco — Kiautschou / Tsingtau (Gov. A. Meyer-Waldeck · Co-flag BEIYANG)'
    );
  }
  // 1914–1921: Ex-concessione tedesca di Kiautschou (1898–1914) occupata dal Giappone (7 Nov 1914 – 10 Dic 1922)
  if (JAP_OCC_1914_1921_STEPS.has(step)) {
    const japFac = getOwnerMeta('JAP', step).f;
    const extraNote =
      step === STEP_DIC_1914
        ? ' (NO Ventuno Richieste fino al 18 gen 1915!)'
        : step === STEP_DIC_1919
          ? ' (confermata al Giappone a Versailles, scatenando il Movimento del 4 Maggio!)'
          : step === STEP_DIC_1921
            ? ' (negoziati di Washington per la restituzione del dic 1922 in corso).'
            : '.';
    return withText(
      parentRes,
      'JAP',
      japFac,
      'Qingdao / Kiautschou (Tsingtau — Occupazione Giapponese)',
      `Ex concessione tedesca di Kiautschou (1898–1914), espugnata dall’Impero del Giappone il 7 novembre 1914 e amministrata militarmente da Seitō/Tsingtau fino alla restituzione alla Cina del 10 dicembre 1922${extraNote}`,
      'Impero del Giappone — Guarnigione di Tsingtau / Kiautschou (7 Nov 1914 – 10 Dic 1922)'
    );
  }

  // 1922–1927: Restituita alla Repubblica di Cina il 10 Dicembre 1922 (Kiao-Ao Commercial Port)
  if (BEIYANG_1922_1927_STEPS.has(step)) {
    const note =
      step === STEP_DIC_1922
        ? '10 Dicembre 1922: in attuazione del Trattato di Washington (4 feb 1922), il Giappone restituisce formalmente l’ex territorio di Kiautschou / Qingdao alla Repubblica di Cina (Porto Commerciale di Jiao’ao).'
        : 'Porto Commerciale di Jiao’ao / Qingdao sotto amministrazione della Repubblica di Cina (Governo Beiyang / Shandong).';
    return withText(
      parentRes,
      parentRes.o,
      parentRes.fac,
      'Qingdao / Jiao’ao (Porto Commerciale — Repubblica di Cina)',
      note,
      'Repubblica di Cina — Porto Commerciale di Jiao’ao (Qingdao)'
    );
  }

  // 1928–1936: Governo Nazionalista (KMT) — Municipalità Speciale di Qingdao (lug 1929)
  if (CHI_1928_1936_STEPS.has(step)) {
    const note =
      step === STEP_DIC_1928
        ? '31 Dicembre 1928: dopo la Spedizione del Nord, Qingdao è sotto il Governo Nazionale (presenza navale giapponese nello Shandong durante la crisi di Jinan 1928–1929).'
        : 'Municipalità Speciale di Qingdao (istituita nel luglio 1929), principale porto commerciale e navale cinese sul Mar Giallo.';
    return withText(
      parentRes,
      parentRes.o,
      parentRes.fac,
      step === STEP_DIC_1928
        ? 'Qingdao / Jiao’ao (Repubblica di Cina · Crisi Shandong)'
        : 'Qingdao (Municipalità Speciale — Repubblica di Cina)',
      note,
      'Repubblica di Cina — Municipalità Speciale di Qingdao (KMT)'
    );
  }

  // DIC 1937 (78): ANTI-ANACRONISMO CRITICO — Jinan è caduta il 27 dic, ma Qingdao è ANCORA CINESE!
  if (step === STEP_DIC_1937) {
    const chiFac = getOwnerMeta('CHI', step).f;
    return withText(
      parentRes,
      'CHI',
      chiFac,
      'Qingdao (Ancora Cinese — Cade il 10 Gen 1938!)',
      '31 Dicembre 1937 (anti-anacronismo critico!): mentre Jinan e gran parte dello Shandong sono già cadute il 27 dicembre 1937, la città portuale di Qingdao resta ancora sotto controllo della Repubblica di Cina fino allo sbarco giapponese del 10 gennaio 1938.',
      'Repubblica di Cina — Municipalità Speciale di Qingdao (Pre-10 Gen 1938)'
    );
  }

  // MAR 1938 (1): Caduta alla Marina Imperiale Giapponese (10 Gen 1938)
  if (step === 1) {
    return withText(
      parentRes,
      parentRes.o,
      parentRes.fac,
      'Qingdao (Occupazione Giapponese — 10 Gen 1938)',
      '10 Gennaio 1938: la Marina Imperiale Giapponese sbarca a Qingdao (Tsingtau) e ne assume il controllo diretto dopo la caduta di Jinan.',
      'Impero del Giappone — Municipalità di Qingdao (IJN · 10 Gen 1938)'
    );
  }

  // OTT 1938 – APR 1945 (2..17, 79..83): Occupazione Giapponese / Gov. Collaborazionista
  if ((step >= 2 && step <= 17) || (step >= STEP_DIC_1938 && step <= STEP_DIC_1943)) {
    return withText(
      parentRes,
      parentRes.o,
      parentRes.fac,
      'Qingdao (Municipalità Speciale — Occupazione Giapponese / Wang Jingwei)',
      '1938–1945: Qingdao (Tsingtau) è amministrata come municipalità speciale collaborazionista (Governo Provvisorio / Wang Jingwei) con forte presidio militare e navale giapponese.',
      parentRes.adminEntity || 'Governo di Nanchino (Wang Jingwei) — Municipalità Speciale di Qingdao'
    );
  }

  // SET 1945 (18) – DIC 1945 (84): Ritorno ROC + Base Navale 7ª Flotta USA
  if (step === 18 || step === STEP_DIC_1945) {
    return withText(
      parentRes,
      'CHI',
      getOwnerMeta('CHI', step).f,
      'Qingdao (ROC — Base della 7ª Flotta USA)',
      'Settembre–Dicembre 1945: Qingdao torna sotto sovranità della Repubblica di Cina ed è scelta come quartier generale navale della 7ª Flotta statunitense (Forze Navali USA del Pacifico Occidentale).',
      'Repubblica di Cina (KMT) — Qingdao / Base Navale USA'
    );
  }

  // DIC 1946 (85) – DIC 1948 (22): ENCLAVE NAZIONALISTA FORTIFICATA (resiste fino al 2 Giu 1949!)
  if (CHI_1946_1948_ENCLAVE_STEPS.has(step)) {
    return withText(
      parentRes,
      'CHI',
      getOwnerMeta('CHI', step).f,
      'Qingdao (Enclave ROC / Base USA — Resiste fino al 2 Giu 1949!)',
      '1946–1948 (Guerra Civile Cinese): mentre l’entroterra dello Shandong passa progressivamente sotto controllo del PCC, la città portuale fortificata di Qingdao resta un’enclave della Repubblica di Cina protetta dalla presenza navale USA (cadrà al PLA solo il 2 giugno 1949!).',
      'Repubblica di Cina (KMT) — Enclave di Qingdao & Base USA'
    );
  }

  // GIU 1949 (23): Caduta al PLA il 2 Giugno 1949
  if (step === 23) {
    return withText(
      parentRes,
      'CCP_CHI',
      getOwnerMeta('CCP_CHI', step).f,
      'Qingdao (Presa dal PLA il 2 Giugno 1949)',
      '2 Giugno 1949: dopo l’evacuazione della guarnigione nazionalista e delle navi statunitensi, l’Esercito Popolare di Liberazione (PLA) entra a Qingdao completando la conquista dello Shandong.',
      'Partito Comunista Cinese (PLA) — Qingdao Liberata (2 Giu 1949)'
    );
  }

  // DIC 1949 (24) – DIC 1999 (76): Repubblica Popolare Cinese
  return withText(
    parentRes,
    parentRes.o,
    parentRes.fac,
    'Qingdao (Shandong — Repubblica Popolare Cinese)',
    '1949–1999: Qingdao, città sub-provinciale dello Shandong sulla baia di Jiaozhou, importante polo industriale/portuale e quartier generale della Flotta del Mare del Nord della Marina dell’EPL.',
    parentRes.adminEntity || 'Repubblica Popolare Cinese — Qingdao Shi (Shandong)'
  );
}
