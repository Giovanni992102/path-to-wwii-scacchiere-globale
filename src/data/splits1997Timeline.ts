import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 1997 watertight Comoros island split (Step 74)
 * to its parent polygon (`KM_COMOROS`) for deterministic pre-1997 delegation (Steps 0..73).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * replacing only geography/era descriptions with accurate Anjouan (Ndzuwani) and Mohéli (Mwali) text
 * and zero post-1996 anachronisms.
 */
export const SPLIT_1997_PARENTS: Record<string, string> = {
  KM_ANJOUAN_MOHELI: 'KM_COMOROS',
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

export function refineSplit1997Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 74) return parentRes;

  if (fidUpper === 'KM_ANJOUAN_MOHELI') {
    if (step <= 18) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Colonia delle Comore (Francia · Pre-1946)',
        '1936–1945 (Arcipelago delle Comore): isole di Anjouan (Ndzuwani, capoluogo Mutsamudu) e Mohéli (Mwali, capoluogo Fomboni) amministrate dalla Francia nell’ambito del governatorato di Madagascar e Dipendenze.',
        parentRes.adminEntity || 'Francia — Colonia delle Comore (Madagascar e Dipendenze)'
      );
    }
    if (step <= 51) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Territorio d’Oltremare delle Comore (Francia)',
        '1946–1974: isole di Anjouan (Ndzuwani) e Mohéli (Mwali) parte integrante del Territorio d’Oltremare francese delle Comore (sede amministrativa spostata a Moroni su Grande Comore nel 1962).',
        parentRes.adminEntity || 'Repubblica Francese — Territorio d’Oltremare delle Comore'
      );
    }
    if (step === 52) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Stato Comoriano (Indipendenza 6 Lug 1975)',
        '6 Luglio – 31 Dicembre 1975: dopo la proclamazione unilaterale d’indipendenza dalla Francia (senza Mayotte, rimasta francese), Anjouan e Mohéli aderiscono al nuovo Stato Comoriano guidato da Moroni.',
        parentRes.adminEntity || 'Stato Comoriano — Anjouan & Mohéli (COM_1975)'
      );
    }
    if (step <= 72) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Repubblica Federale Islamica delle Comore',
        'Isole di Anjouan (Ndzuwani) e Mohéli (Mwali) parte integrante della Repubblica Federale Islamica delle Comore (Moroni).',
        parentRes.adminEntity || 'Repubblica Federale Islamica delle Comore'
      );
    }
    // Step 73: DIC 1996 (COM_1996 adopted Oct 1996, pre-Aug 1997 secession)
    return withText(
      parentRes,
      'Anjouan & Mohéli — Comore (COM_1996 · Pre-Secessione Ago 1997)',
      '31 Dicembre 1996: Anjouan (Ndzuwani) e Mohéli (Mwali) fanno ancora parte della Repubblica Federale Islamica delle Comore con la bandiera calligrafica COM_1996 (le secessioni unilaterali avverranno solo nell’agosto 1997).',
      'Repubblica Federale Islamica delle Comore — Pres. Mohamed Taki Abdoulkarim (COM_1996)'
    );
  }

  return parentRes;
}
