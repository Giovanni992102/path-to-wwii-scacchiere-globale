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
    if (step <= 5) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Colonia delle Comore (Francia · Dipendenza di Madagascar)',
        '1936–1940: isole di Anjouan (Ndzuwani, capoluogo Mutsamudu) e Mohéli (Mwali, capoluogo Fomboni) amministrate dalla Francia come dipendenze del governatorato generale di Madagascar.',
        'Francia — Colonia delle Comore (Madagascar e Dipendenze)'
      );
    }
    if (step <= 10) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Comore sotto il Governo di Vichy (Dipendenza di Madagascar)',
        '1940–1942: Anjouan e Mohéli restano nell’orbita di Madagascar sotto l’amministrazione della Francia di Vichy (fino allo sbarco britannico dell’Operazione Ironclad e alla resa di Madagascar nel 1942).',
        'Francia di Vichy — Comore (Madagascar e Dipendenze)'
      );
    }
    if (step === 11) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Comore nell’Orbita Britannica (Post-Ironclad Madagascar 1942)',
        '1942: dopo l’Operazione Ironclad (Madagascar) l’arcipelago delle Comore passa sotto controllo britannico (BMA) prima della riconsegna alla Francia Libera.',
        'Regno Unito — Amministrazione Militare Britannica (Madagascar e Comore)'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Comore con la Francia Libera (CFLN / GPRF)',
        '1943–1945: Anjouan (Ndzuwani) e Mohéli (Mwali) tornano sotto la Francia Libera (CFLN/GPRF) come dipendenze di Madagascar; Territorio d’Oltremare autonomo dal 1946.',
        'Francia Libera — Comore (Madagascar e Dipendenze)'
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
    if (step <= 54) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Stato Comoriano (Indipendenza 6 Lug 1975 · Regime Soilih)',
        '1975–1977: dopo la proclamazione unilaterale d’indipendenza dalla Francia (6 luglio 1975, senza Mayotte rimasta francese), Anjouan (Ndzuwani) e Mohéli (Mwali) fanno parte dello Stato Comoriano governato da Moroni (Ali Soilih dal golpe del 3 agosto 1975).',
        'Stato Comoriano — Anjouan & Mohéli (COM_1975)'
      );
    }
    if (step <= 72) {
      return withText(
        parentRes,
        'Anjouan & Mohéli — Repubblica Federale Islamica delle Comore (dal 1978)',
        'Dal golpe di Bob Denard e dal ritorno di Ahmed Abdallah (maggio 1978; Costituzione e Repubblica Federale Islamica dal 1° ottobre 1978) Anjouan (Ndzuwani) e Mohéli (Mwali) sono isole della Repubblica Federale Islamica delle Comore (Moroni).',
        'Repubblica Federale Islamica delle Comore'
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
