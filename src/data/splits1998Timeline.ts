import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 1998 watertight GeoJSON splits (Step 75)
 * to their parent polygons for deterministic pre-1998 delegation:
 * - KM_MOHELI -> KM_COMOROS (Steps 0..73; Step 74 handled as COM_ANJ alongside Anjouan; Step 75 returns to COM)
 * - SO_PUNTLAND -> HIST_XX_ITALIAN_SOMALILAND (Steps 0..74)
 * - CD_KATANGA_NORTH_RCD -> CD_KATANGA (Steps 0..74)
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * replacing only geography/era descriptions with zero post-1997 anachronisms.
 */
export const SPLIT_1998_PARENTS: Record<string, string> = {
  KM_MOHELI: 'KM_COMOROS',
  SO_PUNTLAND: 'HIST_XX_ITALIAN_SOMALILAND',
  CD_KATANGA_NORTH_RCD: 'CD_KATANGA',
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

export function refineSplit1998Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (fidUpper === 'KM_MOHELI') {
    if (step >= 74) return parentRes;
    if (step <= 5) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Colonia delle Comore (Francia · Dipendenza di Madagascar)',
        '1936–1940: isola di Mohéli (Mwali, capoluogo Fomboni) amministrata dalla Francia come dipendenza del governatorato generale di Madagascar.',
        'Francia — Colonia delle Comore (Madagascar e Dipendenze)'
      );
    }
    if (step <= 10) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Comore sotto il Governo di Vichy (Dipendenza di Madagascar)',
        '1940–1942: Mohéli resta nell’orbita di Madagascar sotto l’amministrazione della Francia di Vichy fino all’Operazione Ironclad britannica del 1942.',
        'Francia di Vichy — Comore (Madagascar e Dipendenze)'
      );
    }
    if (step === 11) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Comore nell’Orbita Britannica (Post-Ironclad 1942)',
        '1942: dopo l’Operazione Ironclad (Madagascar) Mohéli passa sotto amministrazione britannica (BMA) prima del rientro nella Francia Libera.',
        'Regno Unito — Amministrazione Militare Britannica (Madagascar e Comore)'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Comore con la Francia Libera (CFLN / GPRF)',
        '1943–1945: Mohéli (Mwali) torna sotto la Francia Libera (CFLN/GPRF) come dipendenza di Madagascar; Territorio d’Oltremare autonomo dal 1946.',
        'Francia Libera — Comore (Madagascar e Dipendenze)'
      );
    }
    if (step <= 51) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Territorio d’Oltremare delle Comore (Francia)',
        '1946–1974: isola di Mohéli (Mwali, capoluogo Fomboni) parte integrante del Territorio d’Oltremare francese delle Comore.',
        parentRes.adminEntity || 'Repubblica Francese — Territorio d’Oltremare delle Comore'
      );
    }
    if (step <= 54) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Stato Comoriano (Indipendenza 6 Lug 1975 · Regime Soilih)',
        '1975–1977: dopo la proclamazione unilaterale d’indipendenza dalla Francia (6 luglio 1975), Mohéli (Mwali) fa parte dello Stato Comoriano (Moroni).',
        'Stato Comoriano — Mohéli (COM_1975)'
      );
    }
    if (step <= 72) {
      return withText(
        parentRes,
        'Mohéli (Mwali) — Repubblica Federale Islamica delle Comore (dal 1978)',
        'Dal 1978 Mohéli (Mwali, Fomboni) è parte integrante della Repubblica Federale Islamica delle Comore.',
        'Repubblica Federale Islamica delle Comore'
      );
    }
    return withText(
      parentRes,
      'Mohéli (Mwali) — Comore (COM_1996 · Pre-Secessione Ago 1997)',
      '31 Dicembre 1996: Mohéli fa ancora parte della Repubblica Federale Islamica delle Comore (COM_1996); la secessione unilaterale avverrà l’11 agosto 1997.',
      'Repubblica Federale Islamica delle Comore — Pres. Mohamed Taki Abdoulkarim (COM_1996)'
    );
  }

  if (fidUpper === 'SO_PUNTLAND') {
    if (step >= 75) return parentRes;
    if (step <= 7) {
      return withText(
        parentRes,
        'Migiurtinia / Bari & Nugaal — Somalia Italiana (AOI)',
        '1936–1940: regioni nord-orientali di Migiurtinia (Bari/Bosaso), Nugaal e Mudug settentrionale amministrate dall’Italia nell’ambito della Somalia Italiana / Africa Orientale Italiana (ex Sultanato di Migiurtinia).',
        parentRes.adminEntity || 'Regno d’Italia — Somalia Italiana (AOI)'
      );
    }
    if (step <= 24) {
      return withText(
        parentRes,
        'Bari, Nugaal & Mudug Nord — Somalia (Amministrazione Militare Britannica BMA)',
        '1941–1949: dopo il crollo dell’AOI nel 1941, il nord-est somalo (Bari, Nugaal, Mudug settentrionale) passa sotto l’Amministrazione Militare Britannica della Somalia.',
        parentRes.adminEntity || 'Regno Unito — BMA Somalia'
      );
    }
    if (step <= 36) {
      return withText(
        parentRes,
        'Bari, Nugaal & Mudug Nord — AFIS (Amministrazione Fiduciaria Italiana della Somalia)',
        '1950–1959: regioni nord-orientali (Migiurtinia / Bosaso, Nugaal / Garowe, Mudug nord) amministrate dall’Italia sotto mandato fiduciario ONU (AFIS).',
        parentRes.adminEntity || 'ONU / Italia — AFIS'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Bari, Nugaal & Mudug Nord — Repubblica Somala / RD Somala',
        '1960–1990: regioni nord-orientali (Bari, Nugaal, Mudug settentrionale) integrate nella Repubblica Somala unitaria (dal 1969 Repubblica Democratica Somala di Siad Barre).',
        parentRes.adminEntity || 'Repubblica Somala'
      );
    }
    return withText(
      parentRes,
      'Bari, Nugaal & Mudug Nord — Somalia Nord-Orientale (Pre-Puntland Ago 1998)',
      '1991–1997: dopo il crollo del regime di Siad Barre (gennaio 1991), il nord-est somalo (Bari, Nugaal, Mudug settentrionale) resta gestito localmente dai clan locali in seno alla Somalia; lo Stato autonomo del Puntland sarà proclamato solo il 1° agosto 1998.',
      parentRes.adminEntity || 'Somalia — Nord-Est (Pre-Puntland Ago 1998)'
    );
  }

  if (fidUpper === 'CD_KATANGA_NORTH_RCD') {
    if (step >= 75) return parentRes;
    if (step <= 36) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Tanganica / Albertville–Kabalo) — Congo Belga',
        '1936–1959: distretto del Tanganica nel Katanga settentrionale (Albertville/Kalemie, Kabalo, Kongolo, Moba) amministrato dal Belgio come parte del Congo Belga.',
        parentRes.adminEntity || 'Regno del Belgio — Congo Belga'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Tanganica / Albertville) — Crisi del Congo',
        '1960–1962: settore nord-orientale del Katanga (Albertville/Kalemie, Kabalo, Kongolo) conteso tra forze secessioniste katanghesi, Balubakat e contingenti ONUC nella Crisi del Congo.',
        parentRes.adminEntity || 'Congo — Settore Katanga Nord / Tanganica'
      );
    }
    if (step <= 47) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Kalemie / Kabalo) — Repubblica Democratica del Congo',
        '1963–1970: dopo la resa del Katanga (gennaio 1963), il settore settentrionale (Albertville, rinominata Kalemie nel 1966) fa parte della Repubblica Democratica del Congo.',
        parentRes.adminEntity || 'Repubblica Democratica del Congo'
      );
    }
    if (step <= 73) {
      return withText(
        parentRes,
        'Shaba Nord-Orientale (Kalemie / Kabalo / Moba) — Repubblica dello Zaire',
        '1971–1996: sub-regione del Tanganica nella regione dello Shaba (ex Katanga), Repubblica dello Zaire (Mobutu Sese Seko).',
        parentRes.adminEntity || 'Repubblica dello Zaire — Shaba (Tanganica)'
      );
    }
    return withText(
      parentRes,
      'Katanga Nord-Orientale (Kalemie / Kabalo) — RDC (Vittoria AFDL 1997)',
      '31 Dicembre 1997: dopo la vittoria dell’AFDL nella Prima Guerra del Congo (maggio 1997), il Katanga nord-orientale fa parte della Repubblica Democratica del Congo unificata sotto Laurent-Désiré Kabila (pre-Seconda Guerra del Congo ago 1998).',
      'Repubblica Democratica del Congo — Pres. Laurent-Désiré Kabila (COD_1997 · Dic 1997)'
    );
  }

  return parentRes;
}
