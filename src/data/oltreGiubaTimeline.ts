import type { ResolvedTerritory } from '../types';
import {
  STEP_DIC_1925,
  STEP_DIC_1926,
  STEP_DIC_1927,
  STEP_DIC_1935,
  STEP_DIC_1936,
  STEP_DIC_1940,
} from './historySteps';

/**
 * Single source of truth for the watertight Jubba-River split `SO_OLTREGIUBA`
 * (Oltre Giuba / Trans-Juba / Jubaland, ceded by the UK to Italy on 15 Jul 1924,
 * physically transferred on 29 Jun 1925, separate colony until 30 Jun 1926,
 * merged into Italian Somaliland on 1 Jul 1926 via R.D.L. 10 giu 1926 n. 1118).
 *
 * - Step 97 (DIC 1924): handled directly in `dec1924Overrides.ts` (`o: 'UK'`, Kenya Colony + `KEN_1921`).
 * - Step 96 (DIC 1925): separate Italian colony (*Colonia dell'Oltre Giuba*, High Commissioner Corrado Zoli, capital Chisimaio).
 * - All other steps (0..95): strictly preserves `o` and `fac` from `HIST_XX_ITALIAN_SOMALILAND`,
 *   with historically exact, era-accurate toponyms and notes (zero anachronisms).
 */
function withText(
  parentRes: ResolvedTerritory,
  name: string,
  note: string,
  adminEntity: string
): ResolvedTerritory {
  return {
    ...parentRes,
    name,
    note,
    adminEntity,
    historicalContext: note,
  };
}

export function refineOltreGiubaTimeline(
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  // 31 Dic 1925: Colonia autonoma dell'Oltre Giuba (29 Giu 1925 – 30 Giu 1926)
  if (step === STEP_DIC_1925) {
    return withText(
      parentRes,
      'Colonia dell’Oltre Giuba (Chisimaio / Jubaland)',
      '29 Giugno – 31 Dicembre 1925: territorio ad ovest del fiume Giuba ceduto dal Regno Unito (Colonia del Kenya) al Regno d’Italia con il Trattato di Londra del 15 luglio 1924; eretto in Colonia autonoma dell’Oltre Giuba sotto l’Alto Commissario Corrado Zoli con capoluogo Chisimaio (sarà annesso alla Somalia Italiana il 1° luglio 1926).',
      'Regno d’Italia — Colonia dell’Oltre Giuba (Alto Comm. Corrado Zoli · Chisimaio)'
    );
  }
  // 31 Dic 1926: Incorporazione nella Somalia Italiana (1° Lug 1926)
  if (step === STEP_DIC_1926) {
    return withText(
      parentRes,
      'Oltre Giuba (Commissariato della Somalia Italiana · Chisimaio)',
      '1° Luglio – 31 Dicembre 1926: con il R.D.L. 10 giugno 1926 n. 1118 cessa la Colonia autonoma dell’Oltre Giuba e il territorio ad ovest del fiume Giuba (Chisimaio, Serenli, Ras Chiambone) viene incorporato nella Somalia Italiana.',
      'Regno d’Italia — Somalia Italiana (Commissariato dell’Oltre Giuba · Gov. De Vecchi)'
    );
  }
  // 1927–1935 (Steps 86..94)
  if (step >= STEP_DIC_1935 && step <= STEP_DIC_1927) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio / Basso Giuba — Somalia Italiana)',
      '1927–1935: ex Colonia dell’Oltre Giuba (ceduta dal Kenya britannico nel 1924/1925) integrata nella Colonia della Somalia Italiana ad ovest del fiume Giuba fino a Ras Chiambone.',
      parentRes.adminEntity || 'Regno d’Italia — Somalia Italiana (Oltre Giuba)'
    );
  }
  // GEN 1936 (Step 0): pre-AOI
  if (step === 0) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — Colonia della Somalia Italiana)',
      '1° Gennaio 1936: territorio dell’Oltre Giuba (ad ovest del fiume Giuba, da Dolo/Lugh a Chisimaio e Ras Chiambone) parte della Colonia della Somalia Italiana (proclamazione dell’AOI solo il 1° giugno 1936).',
      parentRes.adminEntity || 'Regno d’Italia — Colonia della Somalia Italiana'
    );
  }
  // 1936–1940 (Steps 1..7, 77..81): AOI
  if (step <= 7 || (step >= STEP_DIC_1936 && step <= STEP_DIC_1940)) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — Governo della Somalia, AOI)',
      '1936–1940: territorio dell’Oltre Giuba (Chisimaio, Bardera occidentale, Ras Chiambone) inquadrato nel Governo della Somalia dell’Africa Orientale Italiana (AOI).',
      parentRes.adminEntity || 'Regno d’Italia — Governo della Somalia (AOI)'
    );
  }
  // 1941–1949 (Steps 8..24, 82..85): BMA Somalia
  if (step <= 24 || (step >= 82 && step <= 85)) {
    return withText(
      parentRes,
      'Oltre Giuba / Jubaland (Kismayo — BMA Somalia)',
      '1941–1949: dopo il crollo dell’AOI (caduta di Chisimaio nel febbraio 1941), il territorio ad ovest del fiume Giuba (Kismayo/Chisimaio) è posto sotto Amministrazione Militare Britannica della Somalia (BMA).',
      parentRes.adminEntity || 'Regno Unito — Amministrazione Militare Britannica (Somalia)'
    );
  }
  // 1950–1959 (Steps 25..36): AFIS
  if (step <= 36) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — AFIS, Mandato ONU)',
      '1950–1959: regione del Basso Giuba / Oltre Giuba (capoluogo Chisimaio) amministrata dall’Italia nell’Amministrazione Fiduciaria Italiana della Somalia (AFIS).',
      parentRes.adminEntity || 'ONU / Italia — AFIS (Somalia)'
    );
  }
  // 1960–1968 (Steps 37..45): Repubblica Somala
  if (step <= 45) {
    return withText(
      parentRes,
      'Oltre Giuba / Basso Giuba (Kismayo — Repubblica Somala)',
      '1960–1968: dopo l’indipendenza del 1° luglio 1960, il territorio storico dell’Oltre Giuba (Kismayo, confine meridionale al Ras Kamboni) fa parte della Repubblica Somala.',
      parentRes.adminEntity || 'Repubblica Somala'
    );
  }
  // 1969–1990 (Steps 46..67): Repubblica Democratica Somala
  if (step <= 67) {
    return withText(
      parentRes,
      'Giuba Inferiore & Medio (Kismayo — Rep. Democratica Somala)',
      '1969–1990: territorio storico dell’Oltre Giuba (regioni di Jubbada Hoose e Jubbada Dhexe ad ovest del Giuba) nella Repubblica Democratica Somala.',
      parentRes.adminEntity || 'Repubblica Democratica Somala'
    );
  }
  // 1991–1999 (Steps 68..76): Somalia post-Siad Barre
  return withText(
    parentRes,
    'Giuba Inferiore / Jubaland (Kismayo — Somalia)',
    '1991–1999: territorio dell’Oltre Giuba (Jubbada Hoose / Kismayo, ex confine coloniale del 1924 sul fiume Giuba) nel contesto della guerra civile somala.',
    parentRes.adminEntity || 'Somalia — Giuba Inferiore (Kismayo)'
  );
}
