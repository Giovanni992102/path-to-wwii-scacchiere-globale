import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 1999 watertight GeoJSON split (Step 76)
 * to its parent polygon (`CD_EQUATEUR`) for deterministic pre-1999 delegation (Steps 0..75).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * replacing only geography/era descriptions with zero post-era anachronisms.
 */
export const SPLIT_1999_PARENTS: Record<string, string> = {
  CD_EQUATEUR_NORTH_MLC: 'CD_EQUATEUR',
};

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

export function refineSplit1999Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (fidUpper !== 'CD_EQUATEUR_NORTH_MLC' || step >= 76) return parentRes;

  if (step <= 5) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Banzyville) — Congo Belga',
      '1936–1939: distretti dell’Ubangi e della Mongala (Lisala, Gemena, Bumba, Banzyville) nella provincia di Coquilhatville del Congo Belga (Belgio neutrale).',
      parentRes.adminEntity || 'Regno del Belgio — Congo Belga'
    );
  }
  if (step <= 18) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Banzyville) — Congo Belga Libre',
      '1940–1945: distretti dell’Ubangi e della Mongala lungo il confine fluviale con l’AEF della Francia Libera, nel Congo Belga schierato con gli Alleati.',
      parentRes.adminEntity || 'Congo Belga Libre — Provincia di Coquilhatville'
    );
  }
  if (step <= 36) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Banzyville) — Congo Belga',
      '1947–1959: distretti dell’Ubangi e della Mongala (Lisala, Gemena, Bumba, Banzyville) nella provincia dell’Équateur (capoluogo Coquilhatville) del Congo Belga.',
      parentRes.adminEntity || 'Regno del Belgio — Congo Belga'
    );
  }
  if (step <= 39) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Gemena) — Crisi del Congo',
      '1960–1962: settore settentrionale della provincia dell’Équateur (Lisala, Gemena, Bumba, Banzyville) coinvolto nella Crisi del Congo post-indipendenza.',
      parentRes.adminEntity || 'Repubblica del Congo — Nord Équateur'
    );
  }
  if (step === 40) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Gemena) — Repubblica del Congo',
      '1963: distretti dell’Ubangi e della Mongala (Lisala, Gemena, Bumba, Banzyville) nella Repubblica del Congo (Léopoldville), prima della Costituzione di Luluabourg.',
      parentRes.adminEntity || 'Repubblica del Congo (Léopoldville)'
    );
  }
  if (step === 41) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Gemena) — Repubblica Democratica del Congo',
      '1964: settore settentrionale dell’Équateur (Lisala, Gemena, Bumba, Banzyville) nella Repubblica Democratica del Congo (Costituzione di Luluabourg, 1° agosto 1964 · governo Tshombe).',
      parentRes.adminEntity || 'Repubblica Democratica del Congo'
    );
  }
  if (step === 42) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Gemena) — Repubblica Democratica del Congo',
      'Dicembre 1965: settore settentrionale dell’Équateur (Lisala, Gemena, Bumba, Banzyville) nella Repubblica Democratica del Congo dopo il secondo golpe del gen. Joseph-Désiré Mobutu (24–25 nov 1965).',
      parentRes.adminEntity || 'Repubblica Democratica del Congo — Regime Mobutu'
    );
  }
  if (step <= 47) {
    return withText(
      parentRes,
      'Équateur Settentrionale (Ubangi / Mongala · Lisala–Gemena) — Repubblica Democratica del Congo',
      '1966–1970: settore settentrionale dell’Équateur (Lisala, Gemena, Bumba, Banzyville; capoluogo provinciale Mbandaka ex Coquilhatville dal 1966) nella Repubblica Democratica del Congo.',
      parentRes.adminEntity || 'Repubblica Democratica del Congo — Regime Mobutu'
    );
  }
  if (step === 48) {
    return withText(
      parentRes,
      'Équateur Nord (Mobayi-Mbongo / Gemena / Lisala / Bumba) — Repubblica dello Zaire',
      '1971: sub-regioni Nord-Ubangi, Sud-Ubangi e Mongala nella Repubblica dello Zaire (Authenticité del 27 ott 1971 · Banzyville rinominata Mobayi-Mbongo; il complesso residenziale di Gbadolite si svilupperà dagli anni ’70).',
      parentRes.adminEntity || 'Repubblica dello Zaire — Équateur Nord'
    );
  }
  if (step <= 73) {
    return withText(
      parentRes,
      'Équateur Nord (Gbadolite / Gemena / Lisala / Bumba) — Repubblica dello Zaire',
      '1972–1996: sub-regioni Nord-Ubangi, Sud-Ubangi e Mongala nella Repubblica dello Zaire. Gbadolite diventa il feudo residenziale e politico di Mobutu Sese Seko.',
      parentRes.adminEntity || 'Repubblica dello Zaire — Équateur Nord (Gbadolite)'
    );
  }
  if (step === 74) {
    return withText(
      parentRes,
      'Équateur Nord (Gbadolite / Gemena / Lisala / Bumba) — RDC (Vittoria AFDL 1997)',
      '31 Dicembre 1997: dopo la fuga di Mobutu (16 mag 1997) e la vittoria dell’AFDL nella Prima Guerra del Congo, il nord dell’Équateur (Gbadolite, Gemena, Lisala, Bumba) passa sotto la Repubblica Democratica del Congo di Laurent-Désiré Kabila.',
      'Repubblica Democratica del Congo — Pres. Laurent-Désiré Kabila (COD_1997 · Dic 1997)'
    );
  }
  // Step 75 (DIC 1998)
  return withText(
    parentRes,
    'Équateur Nord (Gbadolite Ancora COD · Prime Teste di Ponte MLC · Dic 1998)',
    '31 Dicembre 1998: nella Seconda Guerra del Congo l’MLC di Jean-Pierre Bemba (sostenuto dall’Uganda) avvia le prime infiltrazioni nel nord dell’Équateur, ma Gbadolite resta ancora in mano governativa (cadrà nel luglio 1999).',
    'Repubblica Democratica del Congo — Pres. Laurent-Désiré Kabila (Gbadolite Ancora COD · Dic 1998)'
  );
}
