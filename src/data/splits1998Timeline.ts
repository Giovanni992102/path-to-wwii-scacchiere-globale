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
        '1975–1977: dopo la proclamazione unilaterale d’indipendenza dalla Francia (6 luglio 1975, senza Mayotte rimasta francese), Mohéli (Mwali) fa parte dello Stato Comoriano governato da Moroni (Ali Soilih dal golpe del 3 agosto 1975).',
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
    if (step === 0) {
      return withText(
        parentRes,
        'Migiurtinia / Bari & Nugaal — Colonia della Somalia Italiana',
        '1° Gennaio 1936: regioni nord-orientali di Migiurtinia (Bari/Bosaso), Nugaal e Mudug settentrionale amministrate dall’Italia nella Colonia della Somalia Italiana (ex Sultanato di Migiurtinia; proclamazione dell’AOI solo il 1° giugno 1936).',
        parentRes.adminEntity || 'Regno d’Italia — Colonia della Somalia Italiana'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Migiurtinia / Bari & Nugaal — Governo della Somalia (AOI)',
        '1936–1940: regioni nord-orientali di Migiurtinia (Bari/Bosaso), Nugaal e Mudug settentrionale amministrate dall’Italia nel Governo della Somalia (Africa Orientale Italiana, ex Sultanato di Migiurtinia).',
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
    if (step <= 45) {
      return withText(
        parentRes,
        'Bari, Nugaal & Mudug Nord — Repubblica Somala',
        '1960–1968: dopo l’indipendenza e l’unificazione del 1° luglio 1960, le regioni nord-orientali (Bari, Nugaal, Mudug settentrionale) fanno parte della Repubblica Somala parlamentare civile.',
        parentRes.adminEntity || 'Repubblica Somala'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Bari, Nugaal & Mudug Nord — Repubblica Democratica Somala',
        '1969–1990: dopo il colpo di Stato militare del gen. Siad Barre (21 ottobre 1969), le regioni nord-orientali (Bari, Nugaal, Mudug settentrionale) fanno parte della Repubblica Democratica Somala.',
        parentRes.adminEntity || 'Repubblica Democratica Somala'
      );
    }
    return withText(
      parentRes,
      'Bari, Nugaal & Mudug Nord — Somalia Nord-Orientale (Pre-Puntland Ago 1998)',
      '1991–1997: dopo il crollo del regime di Siad Barre (gennaio 1991), il nord-est somalo (Bari, Nugaal, Mudug settentrionale) resta gestito autonomamente dai clan locali (SSDF) in seno alla Somalia; lo Stato autonomo del Puntland sarà proclamato solo il 1° agosto 1998.',
      parentRes.adminEntity || 'Somalia — Nord-Est (Pre-Puntland Ago 1998)'
    );
  }

  if (fidUpper === 'CD_KATANGA_NORTH_RCD') {
    if (step >= 75) return parentRes;
    if (step <= 36) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Tanganica / Albertville–Kabalo) — Congo Belga',
        '1936–1959: distretto del Tanganica nel Katanga settentrionale (Albertville, Kabalo, Kongolo, Moba) amministrato dal Belgio come parte del Congo Belga.',
        parentRes.adminEntity || 'Regno del Belgio — Congo Belga'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Tanganica / Albertville) — Crisi del Congo',
        '1960–1962: settore nord-orientale del Katanga (Albertville, Kabalo, Kongolo) conteso tra forze secessioniste katanghesi, Balubakat e contingenti ONUC nella Crisi del Congo.',
        parentRes.adminEntity || 'Congo — Settore Katanga Nord / Tanganica'
      );
    }
    if (step === 40) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Albertville / Kabalo) — Repubblica del Congo',
        '1963: dopo la resa del Katanga (gennaio 1963), il settore settentrionale (Albertville, Kabalo, Kongolo, Moba) è reintegrato nella Repubblica del Congo (Léopoldville).',
        parentRes.adminEntity || 'Repubblica del Congo (Léopoldville)'
      );
    }
    if (step <= 42) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Albertville / Kabalo) — Repubblica Democratica del Congo',
        '1964–1965: settore settentrionale del Katanga (Albertville, Kabalo, Kongolo, Moba) nella Repubblica Democratica del Congo (Costituzione di Luluabourg, 1° agosto 1964).',
        parentRes.adminEntity || 'Repubblica Democratica del Congo'
      );
    }
    if (step <= 47) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Kalemie / Kabalo) — Repubblica Democratica del Congo',
        '1966–1970: settore settentrionale del Katanga (ex Albertville, rinominata Kalemie nel 1966) nella Repubblica Democratica del Congo.',
        parentRes.adminEntity || 'Repubblica Democratica del Congo'
      );
    }
    if (step === 48) {
      return withText(
        parentRes,
        'Katanga Nord-Orientale (Kalemie / Kabalo / Moba) — Repubblica dello Zaire',
        '1971: sub-regione del Tanganica nella provincia del Katanga, Repubblica dello Zaire (Mobutu Sese Seko · Authenticité del 27 ott 1971; ridenominazione in Shaba nel gen 1972).',
        parentRes.adminEntity || 'Repubblica dello Zaire — Katanga (Tanganica)'
      );
    }
    if (step <= 73) {
      return withText(
        parentRes,
        'Shaba Nord-Orientale (Kalemie / Kabalo / Moba) — Repubblica dello Zaire',
        '1972–1996: sub-regione del Tanganica nella regione dello Shaba (ex Katanga, rinominata nel gennaio 1972), Repubblica dello Zaire (Mobutu Sese Seko).',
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
