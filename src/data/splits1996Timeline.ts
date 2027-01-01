import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 2 watertight 1996 Zaire splits (Step 73)
 * to their parent polygons for deterministic pre-1996 delegation (Steps 0..72).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * while providing era- and geography-accurate `name`, `note`, `adminEntity`, and
 * `historicalContext` with zero leaked post-1996 text.
 */
export const SPLIT_1996_PARENTS: Record<string, string> = {
  CD_KIVU_EAST_AFDL: 'CD_KIVU',
  CD_ORIENTALE_ITURI: 'CD_ORIENTALE',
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

export function refineSplit1996Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 73) return parentRes;

  // 1. CD_KIVU_EAST_AFDL (Kivu Orientale: Goma, Bukavu, Uvira, Butembo, Beni — corridoio orientale conquistato da AFDL ott–nov 1996)
  if (fidUpper === 'CD_KIVU_EAST_AFDL') {
    if (step <= 36) {
      return withText(
        parentRes,
        'Kivu Orientale — Goma, Bukavu & Uvira (Congo Belga)',
        '1936–1959 (Congo Belga): distretti montani orientali lungo i laghi Kivu e Tanganica (Costermansville/Bukavu, Goma, Uvira, Beni, Butembo), parte della provincia di Costermansville / Kivu.',
        'Congo Belga — Provincia di Costermansville / Kivu (BEL)'
      );
    }
    if (step <= 40) {
      return withText(
        parentRes,
        'Kivu Orientale — Bukavu, Goma & Uvira (Repubblica del Congo · 1960–1963)',
        '1960–1963: fascia orientale del Kivu (Bukavu, Goma, Uvira, Beni) nella Repubblica del Congo indipendente durante la crisi post-coloniale congolese.',
        'Repubblica del Congo — Kivu Orientale (Léopoldville)'
      );
    }
    if (step <= 42) {
      return withText(
        parentRes,
        'Kivu Orientale — Bukavu & Uvira (Rivolta Simba / Ripresa ANC · 1964–1965)',
        '1964–1965: la fascia orientale di Bukavu, Uvira e Goma è al centro della rivolta Simba e della controffensiva dell’Armée Nationale Congolaise (ANC).',
        'Repubblica Democratica del Congo — Kivu Orientale'
      );
    }
    if (step <= 47) {
      return withText(
        parentRes,
        'Kivu Orientale — Bukavu, Goma & Uvira (RDC · Mobutu)',
        '1966–1970: provincia del Kivu nella Repubblica Democratica del Congo sotto il regime del gen. Joseph-Désiré Mobutu (prima della ridenominazione in Zaire del 27 ott 1971).',
        'Repubblica Democratica del Congo — Kivu (Mobutu)'
      );
    }
    if (step <= 70) {
      return withText(
        parentRes,
        'Kivu Orientale — Goma, Bukavu & Uvira (Repubblica dello Zaire)',
        '1971–1993 (Repubblica dello Zaire): fascia orientale lungo i laghi Kivu e Tanganica sotto la sovranità dello Zaire di Mobutu Sese Seko (suddivisione in Nord-Kivu e Sud-Kivu dal 1988).',
        'Repubblica dello Zaire — Nord-Kivu / Sud-Kivu'
      );
    }
    return withText(
      parentRes,
      `Kivu Orientale (Goma / Bukavu / Uvira) — Crisi Rifugiati Ruandesi (Dic ${step === 71 ? '1994' : '1995'})`,
      `31 Dicembre ${step === 71 ? '1994' : '1995'}: tra uno e due milioni di profughi ruandesi (incluse milizie ex-FAR e Interahamwe) si addensano nei campi attorno a Goma, Bukavu e Uvira, sotto sovranità formale dello Zaire di Mobutu.`,
      `Repubblica dello Zaire — Kivu Orientale (Crisi Rifugiati · Dic ${step === 71 ? '1994' : '1995'})`
    );
  }

  // 2. CD_ORIENTALE_ITURI (Ituri Orientale: Bunia, Mahagi, Aru — settore orientale conquistato da AFDL a fine dic 1996)
  if (fidUpper === 'CD_ORIENTALE_ITURI') {
    if (step <= 36) {
      return withText(
        parentRes,
        'Ituri Orientale — Bunia & Lago Alberto (Congo Belga)',
        '1936–1959 (Congo Belga): distretto minerario e agricolo di Bunia / Ituri affacciato sul Lago Alberto, parte della Provincia Orientale (capoluogo Stanleyville).',
        'Congo Belga — Provincia Orientale / Distretto dell’Ituri (BEL)'
      );
    }
    if (step <= 42) {
      return withText(
        parentRes,
        'Ituri Orientale — Bunia (Repubblica del Congo · 1960–1965)',
        '1960–1965: distretto orientale dell’Ituri (Bunia, Mahagi, Aru) al confine con l’Uganda durante la crisi post-indipendenza e la rivolta Simba nella Provincia Orientale.',
        'Repubblica del Congo — Ituri (Kibali-Ituri)'
      );
    }
    if (step <= 47) {
      return withText(
        parentRes,
        'Ituri Orientale — Bunia (RDC · Mobutu)',
        '1966–1970: settore orientale dell’Ituri nella Provincia Orientale (Haut-Zaïre dal 1971) della Repubblica Democratica del Congo guidata da Mobutu.',
        'Repubblica Democratica del Congo — Provincia Orientale / Ituri'
      );
    }
    return withText(
      parentRes,
      'Ituri Orientale — Bunia (Haut-Zaïre · Repubblica dello Zaire)',
      '1971–1995 (Repubblica dello Zaire): distretto di Bunia e altopiano dell’Ituri al confine con l’Uganda, parte della regione dell’Haut-Zaïre (capoluogo Kisangani) sotto Mobutu Sese Seko.',
      'Repubblica dello Zaire — Haut-Zaïre / Ituri'
    );
  }

  return parentRes;
}
