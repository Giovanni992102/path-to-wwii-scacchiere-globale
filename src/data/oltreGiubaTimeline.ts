import type { ResolvedTerritory } from '../types';
import {
  STEP_DIC_1925,
  STEP_DIC_1926,
  STEP_DIC_1927,
  STEP_DIC_1928,
  STEP_DIC_1930,
  STEP_DIC_1931,
  STEP_DIC_1934,
  STEP_DIC_1935,
  STEP_DIC_1936,
  STEP_DIC_1937,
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
 *   with historically exact, era-accurate governors, toponyms, and notes (zero anachronisms).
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
      'Regno d’Italia — Somalia Italiana (Commissariato dell’Oltre Giuba · Gov. Cesare Maria De Vecchi)'
    );
  }
  // 31 Dic 1927: Gov. De Vecchi (fino al 1° Giu 1928)
  if (step === STEP_DIC_1927) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio / Basso Giuba — Somalia Italiana)',
      '31 Dicembre 1927: ex Colonia dell’Oltre Giuba (ceduta dal Kenya britannico nel 1924/1925) integrata nella Somalia Italiana sotto il governatore Cesare Maria De Vecchi.',
      'Regno d’Italia — Somalia Italiana (Gov. Cesare Maria De Vecchi · Mogadiscio)'
    );
  }
  // 1928–1930: Gov. Guido Corni (1° Giu 1928 – 1° Lug 1931)
  if (step >= STEP_DIC_1930 && step <= STEP_DIC_1928) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio / Basso Giuba — Somalia Italiana)',
      '1928–1930: territorio dell’Oltre Giuba (Chisimaio, Bardera occidentale, Ras Chiambone) nella Colonia della Somalia Italiana sotto il governatore Guido Corni.',
      'Regno d’Italia — Somalia Italiana (Gov. Guido Corni · Mogadiscio)'
    );
  }
  // 1931–1934: Gov. Maurizio Rava (1° Lug 1931 – 7 Mar 1935)
  if (step >= STEP_DIC_1934 && step <= STEP_DIC_1931) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio / Basso Giuba — Somalia Italiana)',
      '1931–1934: territorio dell’Oltre Giuba nella Colonia della Somalia Italiana sotto il governatore Maurizio Rava (definizione finale di confine anglo-italiana del 1933).',
      'Regno d’Italia — Somalia Italiana (Gov. Maurizio Rava · Mogadiscio)'
    );
  }
  // 31 Dic 1935: Gov. Rodolfo Graziani (7 Mar 1935 – 22 Mag 1936), pre-AOI
  if (step === STEP_DIC_1935) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio / Basso Giuba — Somalia Italiana)',
      '31 Dicembre 1935: territorio dell’Oltre Giuba nella Colonia della Somalia Italiana sotto il governatore Gen. Rodolfo Graziani, base meridionale durante la guerra d’Etiopia (proclamazione AOI solo il 1° giu 1936).',
      'Regno d’Italia — Colonia della Somalia Italiana (Gov. Gen. Rodolfo Graziani · Mogadiscio)'
    );
  }
  // GEN 1936 (Step 0): pre-AOI
  if (step === 0) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — Colonia della Somalia Italiana)',
      '1° Gennaio 1936: territorio dell’Oltre Giuba (ad ovest del fiume Giuba, da Dolo/Lugh a Chisimaio e Ras Chiambone) parte della Colonia della Somalia Italiana (proclamazione dell’AOI solo il 1° giugno 1936).',
      parentRes.adminEntity || 'Regno d’Italia — Colonia della Somalia Italiana (Gov. Gen. Rodolfo Graziani)'
    );
  }
  // DIC 1936 (Step 77): fix double "(AOI) (AOI · ...)"
  if (step === STEP_DIC_1936) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — Governo della Somalia, AOI)',
      '31 Dicembre 1936: territorio dell’Oltre Giuba (Chisimaio, Bardera occidentale, Ras Chiambone) inquadrato nel Governo della Somalia dell’Africa Orientale Italiana (R.D.L. 1° giugno 1936).',
      'Impero d’Italia — Governo della Somalia (AOI · R.D.L. 1° Giu 1936 · Gov. Angelo De Ruben)'
    );
  }
  // DIC 1937 (Step 78): fix double "(AOI) (AOI · ...)"
  if (step === STEP_DIC_1937) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — Governo della Somalia, AOI)',
      '31 Dicembre 1937: territorio dell’Oltre Giuba (Chisimaio, Bardera occidentale, Ras Chiambone) inquadrato nel Governo della Somalia dell’Africa Orientale Italiana (AOI).',
      'Impero d’Italia — Governo della Somalia (AOI · Gov. Francesco Saverio Caroselli)'
    );
  }
  // 1938–1940 (Steps 1..7, 79..81): AOI
  if (step <= 7 || (step >= STEP_DIC_1936 && step <= STEP_DIC_1940)) {
    return withText(
      parentRes,
      'Oltre Giuba (Chisimaio — Governo della Somalia, AOI)',
      '1937–1940: territorio dell’Oltre Giuba (Chisimaio, Bardera occidentale, Ras Chiambone) inquadrato nel Governo della Somalia dell’Africa Orientale Italiana (AOI).',
      parentRes.adminEntity || 'Regno d’Italia — Governo della Somalia (AOI)'
    );
  }
  // 1941–1949 (Steps 8..24, 82..85): BMA Somalia (Chisimaio caduta il 14 Feb 1941)
  if (step <= 24 || (step >= 82 && step <= 85)) {
    return withText(
      parentRes,
      'Oltre Giuba / Jubaland (Kismayo — BMA Somalia)',
      '1941–1949: dopo la caduta di Chisimaio (14 febbraio 1941) e il crollo dell’AOI, il territorio ad ovest del fiume Giuba (Kismayo/Chisimaio) è posto sotto Amministrazione Militare Britannica della Somalia (BMA).',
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
  // 1969–1976 (Steps 46..53): RDS — Consiglio Supremo Rivoluzionario
  if (step <= 53) {
    return withText(
      parentRes,
      'Giuba Inferiore & Medio (Kismayo — Rep. Democratica Somala)',
      '1969–1976: territorio storico dell’Oltre Giuba (regioni di Jubbada Hoose e Jubbada Dhexe ad ovest del Giuba) nella Repubblica Democratica Somala (Consiglio Supremo Rivoluzionario).',
      parentRes.adminEntity || 'Jamhuuriyadda Dimuqraadiga Soomaaliya — Gen. Mohamed Siad Barre'
    );
  }
  // 1977–1978 (Steps 54..55): Guerra dell'Ogaden
  if (step <= 55) {
    return withText(
      parentRes,
      'Giuba Inferiore & Medio (Kismayo — Rep. Democratica Somala)',
      '1977–1978: territorio dell’Oltre Giuba (Kismayo) nella Repubblica Democratica Somala durante la Guerra dell’Ogaden e la rottura con l’URSS.',
      parentRes.adminEntity || 'Jamhuuriyadda Dimuqraadiga Soomaaliya — Pres. Mohamed Siad Barre'
    );
  }
  // 1979–1990 (Steps 56..67): RDS post-Ogaden (evita anacronismo "Ogaden 1977" fino al 1990!)
  if (step <= 67) {
    return withText(
      parentRes,
      'Giuba Inferiore & Medio (Kismayo — Rep. Democratica Somala)',
      '1979–1990: territorio storico dell’Oltre Giuba (regioni di Jubbada Hoose e Jubbada Dhexe, capoluogo Kismayo) nella Repubblica Democratica Somala (Costituzione del 1979).',
      'Jamhuuriyadda Dimuqraadiga Soomaaliya — Pres. Mohamed Siad Barre (Cost. 1979 · Kismayo)'
    );
  }
  // 1998 (Step 75): Proclamazione autonoma di Jubaland (Gen. Morgan, 3 Set 1998)
  if (step === 75) {
    return withText(
      parentRes,
      'Jubaland / Giuba Inferiore (Kismayo — Somalia)',
      '31 Dicembre 1998: nel vuoto statale somalo, il 3 settembre 1998 il gen. Mohamed Said Hersi «Morgan» ha proclamato a Kismayo l’amministrazione autonoma del Jubaland (territorio storico dell’Oltre Giuba).',
      'Somalia — Jubaland Autonomo di Kismayo (Gen. Morgan · 3 Set 1998 · SOM_1960)'
    );
  }
  // 1999 (Step 76): Caduta di Kismayo alle Forze Somale Alleate / JVA (11 Giu 1999)
  if (step === 76) {
    return withText(
      parentRes,
      'Jubaland / Giuba Inferiore (Kismayo — Somalia)',
      '31 Dicembre 1999: l’11 giugno 1999 le Forze Somale Alleate (futura Juba Valley Alliance) hanno espulso il gen. Morgan da Kismayo; il Giuba Inferiore resta privo di un governo centrale somalo unificato.',
      'Somalia — Kismayo / Giuba Inferiore (Forze Somale Alleate · Post-Morgan Giu 1999 · SOM_1960)'
    );
  }
  // 1991–1997 (Steps 68..74): guerra civile somala / UNITAF / UNOSOM II
  return withText(
    parentRes,
    'Giuba Inferiore / Jubaland (Kismayo — Somalia)',
    '1991–1997: territorio dell’Oltre Giuba (Jubbada Hoose / Kismayo, ex confine coloniale del 1924 sul fiume Giuba) nel contesto della guerra civile somala.',
    parentRes.adminEntity || 'Somalia — Giuba Inferiore (Kismayo)'
  );
}
