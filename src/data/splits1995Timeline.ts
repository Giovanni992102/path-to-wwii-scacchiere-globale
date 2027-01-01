import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 3 watertight 1995 splits (Step 72)
 * to their parent polygons for deterministic pre-1995 delegation (Steps 0..71).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * while providing era- and geography-accurate `name`, `note`, `adminEntity`, and
 * `historicalContext` with zero leaked parent text and zero anachronisms.
 */
export const SPLIT_1995_PARENTS: Record<string, string> = {
  BA_HIST_SREBRENICA_ZEPA: 'YUG_HIST_BOSNIA',
  BA_HIST_DAYTON_WEST: 'BA_HIST_SRPSKA',
  SOV_ADM1_RUS_31_CHECHNYA_SOUTH: 'SOV_ADM1_RUS_31_Chechnya',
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

export function refineSplit1995Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 72) return parentRes;

  // 1. BA_HIST_SREBRENICA_ZEPA (enclavi orientali ONU sul medio Podrinje — cadute lug 1995)
  if (fidUpper === 'BA_HIST_SREBRENICA_ZEPA') {
    if (step === 71) {
      return withText(
        parentRes,
        'Srebrenica & Žepa — Aree Protette ONU (ARBiH · Dic 1994)',
        '31 Dicembre 1994: le enclavi orientali di Srebrenica e Žepa sul medio Podrinje restano sotto controllo della Repubblica di Bosnia ed Erzegovina (ARBiH) come Aree Protette ONU assediate.',
        'Republika Bosna i Hercegovina — Aree Protette ONU (Srebrenica / Žepa · Dic 1994)'
      );
    }
    if (step === 70) {
      return withText(
        parentRes,
        'Srebrenica & Žepa — Aree Protette ONU (Ris. 819/824 · Dic 1993)',
        'Aprile – 31 Dicembre 1993: dopo l’offensiva invernale sul Podrinje, il Consiglio di Sicurezza ONU dichiara Srebrenica (Ris. 819) e Žepa (Ris. 824) Aree Protette sotto controllo ARBiH e presidio UNPROFOR.',
        'Republika Bosna i Hercegovina — Aree Protette ONU (Srebrenica / Žepa · Dic 1993)'
      );
    }
    if (step === 69) {
      return withText(
        parentRes,
        'Srebrenica & Žepa — Enclavi Bosgnacche nel Podrinje (Dic 1992)',
        'Aprile – 31 Dicembre 1992: nella valle della Drina, le sacche di Srebrenica e Žepa resistono all’accerchiamento serbo-bosniaco sotto il controllo della Repubblica di Bosnia ed Erzegovina.',
        'Republika Bosna i Hercegovina — Medio Podrinje (Dic 1992)'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (Drinska Banovina — Regno di Jugoslavia)',
        '1936–1940 (Regno di Jugoslavia): comuni collinari e minerari di Srebrenica e Žepa nella media valle della Drina, parte della Drinska Banovina (sede Sarajevo).',
        'Regno di Jugoslavia — Drinska Banovina (Sarajevo)'
      );
    }
    if (step <= 14) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (NDH — Velika župa Vrhbosna)',
        'Aprile 1941 – Giugno 1944 (Stato Indipendente di Croazia — NDH): distretto di Srebrenica e altopiano di Žepa nel Podrinje orientale, compresi nella Velika župa Vrhbosna (sede Sarajevo).',
        'Nezavisna Država Hrvatska (NDH) — Velika župa Vrhbosna (Sarajevo)'
      );
    }
    if (step <= 16) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (NDH — Velika župa Usora i Soli)',
        'Luglio – Dicembre 1944 (NDH): dopo il riordino amministrativo del 5 luglio 1944, il settore di Srebrenica e il medio Podrinje rientrano nella Velika župa Usora i Soli (Tuzla).',
        'Nezavisna Država Hrvatska (NDH) — Velika župa Usora i Soli (Tuzla)'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (DFJ / ZAVNOBiH, 1945)',
        'Primavera 1945: liberazione del medio Podrinje da parte della NOVJ e integrazione amministrativa nello ZAVNOBiH nella DFJ.',
        'Demokratska Federativna Jugoslavija — ZAVNOBiH (Srebrenica / Žepa)'
      );
    }
    if (step <= 20) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (NRBiH — FNRJ)',
        '1946–1947: il settore minerario e forestale di Srebrenica e Žepa appartiene alla Repubblica Popolare di Bosnia ed Erzegovina (NRBiH) nella FNRJ guidata da Tito.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (NRBiH — FNRJ)',
        '1948–1962: dopo la rottura Tito–Stalin (giugno 1948), Srebrenica e Žepa fanno parte della Repubblica Popolare di Bosnia ed Erzegovina nella Jugoslavia non allineata.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Non Allineata)'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Srebrenica e Žepa (SRBiH — SFRJ)',
        '1963–1990 (Costituzione SFRJ del 7 aprile 1963): municipalità del medio Podrinje nella Repubblica Socialista di Bosnia ed Erzegovina (SRBiH) entro la SFRJ.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    return withText(
      parentRes,
      'Srebrenica e Žepa (RSFJ Residua · Dic 1991)',
      '15 Ottobre – 31 Dicembre 1991: il medio Podrinje resta ancora nella SRBiH entro la RSFJ residua prima dello scoppio del conflitto bosniaco.',
      'RSFJ Residua — SR Bosna i Hercegovina (Medio Podrinje)'
    );
  }

  // 2. BA_HIST_DAYTON_WEST (Bosanska Krajina occ. & Jajce — passati a FBiH nel 1995)
  if (fidUpper === 'BA_HIST_DAYTON_WEST') {
    if (step === 71) {
      return withText(
        parentRes,
        'Bosanska Krajina Occ. & Jajce — Republika Srpska (VRS · Dic 1994)',
        '31 Dicembre 1994: Grahovo, Glamoč, Drvar, Bosanski Petrovac, Ključ, Sanski Most, Jajce e Donji Vakuf restano ancora sotto controllo militare della VRS.',
        'Republika Srpska — VRS (Settore Occidentale · Dic 1994)'
      );
    }
    if (step === 70) {
      return withText(
        parentRes,
        'Bosanska Krajina Occ. & Jajce — Republika Srpska (VRS · Dic 1993)',
        '31 Dicembre 1993: il settore occidentale bosniaco (Drvar, Glamoč, Sanski Most, Ključ e Jajce) resta sotto il controllo della VRS.',
        'Republika Srpska — VRS (Settore Occidentale · Dic 1993)'
      );
    }
    if (step === 69) {
      return withText(
        parentRes,
        'Bosanska Krajina Occ. & Jajce — Republika Srpska (Dic 1992)',
        '1992: dopo l’avanzata serbo-bosniaca nella Krajina e la presa di Jajce (ottobre 1992), l’intero settore passa sotto il controllo della VRS.',
        'Republika Srpska — VRS (Settore Occidentale · Dic 1992)'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Krajina Occidentale & Jajce (Vrbaska Banovina — Regno di Jugoslavia)',
        '1936–1940 (Regno di Jugoslavia): settore sud-occidentale della Vrbaska Banovina (sede Banja Luka) compreso tra Drvar, Bosanski Petrovac, Bosansko Grahovo, Glamoč, Ključ, Sanski Most e la valle del Vrbas a Jajce.',
        'Regno di Jugoslavia — Vrbaska Banovina (Banja Luka)'
      );
    }
    if (step <= 14) {
      return withText(
        parentRes,
        'Krajina Occ. & Jajce (NDH — Pliva i Rama / Krbava i Psat / Sana i Luka)',
        'Aprile 1941 – Giugno 1944 (NDH): settore montuoso ripartito tra le Velike župe Pliva i Rama (Jajce, Glamoč), Krbava i Psat (Drvar, Bosanski Petrovac, Bosansko Grahovo) e Sana i Luka (Sanski Most, Ključ), teatro chiave della resistenza partigiana (II sessione AVNOJ a Jajce, nov 1943).',
        'Nezavisna Država Hrvatska (NDH) — Pliva i Rama / Krbava i Psat / Sana i Luka'
      );
    }
    if (step === 15) {
      return withText(
        parentRes,
        'Krajina Occ. & Jajce (NDH — Lašva-Rama / Krbava-Psat / Sana-Luka · Ago 1944)',
        '5 Luglio – Agosto 1944 (NDH): dopo l’abolizione di Pliva i Rama (5 lug 1944), Jajce e Glamoč rientrano temporaneamente nella nuova Velika župa Lašva-Rama (Travnik), affiancata da Krbava-Psat e Sana-Luka; gran parte dei rilievi è contesa con la NOVJ.',
        'Nezavisna Država Hrvatska (NDH) — Lašva-Rama / Krbava-Psat / Sana-Luka'
      );
    }
    if (step === 16) {
      return withText(
        parentRes,
        'Krajina Occ. & Jajce (NDH — Lašva-Pliva / Krbava-Psat / Sana-Luka · Dic 1944)',
        '7 Settembre – Dicembre 1944 (NDH): Lašva-Rama è rinominata Velika župa Lašva-Pliva (Travnik), mentre Krbava-Psat e Sana-Luka restano in stato di guerra; gran parte dei rilievi tra Drvar, Bosanski Petrovac e Jajce è contesa con le divisioni partigiane della NOVJ.',
        'Nezavisna Država Hrvatska (NDH) — Lašva-Pliva / Krbava-Psat / Sana-Luka'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Krajina Occidentale & Jajce (DFJ / ZAVNOBiH, 1945)',
        'Primavera 1945: liberazione definitiva da parte della NOVJ e integrazione nello ZAVNOBiH nella DFJ (Jajce sede storica dell’AVNOJ del 1943).',
        'Demokratska Federativna Jugoslavija — ZAVNOBiH (Jajce / Drvar)'
      );
    }
    if (step <= 20) {
      return withText(
        parentRes,
        'Krajina Occidentale & Jajce (NRBiH — FNRJ)',
        '1946–1947: il settore di Drvar, Ključ, Sanski Most e Jajce è parte della Repubblica Popolare di Bosnia ed Erzegovina (NRBiH) nella FNRJ.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Krajina Occidentale & Jajce (NRBiH — FNRJ)',
        '1948–1962: dopo la rottura Tito–Stalin (giugno 1948), l’area forestale e idroelettrica tra Sanski Most e Jajce fa parte della NRBiH nella Jugoslavia non allineata.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Non Allineata)'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Krajina Occidentale & Jajce (SRBiH — SFRJ)',
        '1963–1990 (Costituzione SFRJ del 7 aprile 1963): municipalità della Bosanska Krajina sud-occidentale e dell’alta valle del Vrbas nella SRBiH entro la SFRJ.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    return withText(
      parentRes,
      'Krajina Occidentale & Jajce (RSFJ Residua · Dic 1991)',
      '15 Ottobre – 31 Dicembre 1991: la Bosanska Krajina occidentale e Jajce restano ancora formalmente nella SRBiH entro la RSFJ residua.',
      'RSFJ Residua — SR Bosna i Hercegovina (Pre-Guerra 1992)'
    );
  }

  // 3. SOV_ADM1_RUS_31_CHECHNYA_SOUTH (rilievi montuosi meridionali: Vedeno, Shatoy, Itum-Kale, Nozhay-Yurt)
  if (fidUpper === 'SOV_ADM1_RUS_31_CHECHNYA_SOUTH') {
    if (step === 71) {
      return withText(
        parentRes,
        'Cecenia Meridionale (Vedeno / Shatoy) — Ichkeria (Prima Guerra Dic 1994)',
        '11–31 Dicembre 1994: le gole montane di Vedeno, Shatoy e Itum-Kale restano sotto pieno controllo dei separatisti ceceni di Džochar Dudaev all’inizio della Prima Guerra Cecena.',
        'Repubblica Cecena di Ichkeria — Settore Montano (Dic 1994)'
      );
    }
    if (step === 70 || step === 69) {
      return withText(
        parentRes,
        `Cecenia Meridionale (Vedeno / Shatoy) — Ichkeria (Dic ${step === 70 ? '1993' : '1992'})`,
        `31 Dicembre ${step === 70 ? '1993' : '1992'}: i distretti montani meridionali di Vedeno, Shatoy e Itum-Kale restano nell’autonomia de facto della Repubblica Cecena di Ichkeria.`,
        `Repubblica Cecena di Ichkeria — Džochar Dudaev (Dic ${step === 70 ? '1993' : '1992'})`
      );
    }
    if (step === 68) {
      return withText(
        parentRes,
        'Cecenia Meridionale (Vedeno / Shatoy) — Dichiarazione d’Indipendenza Ichkeria (Nov 1991)',
        'Novembre – 31 Dicembre 1991: i rilievi caucasici meridionali aderiscono alla proclamazione unilaterale della Repubblica Cecena di Ichkeria guidata da Džochar Dudaev.',
        'Repubblica Cecena di Ichkeria — Džochar Dudaev (Dic 1991)'
      );
    }
    if (step === 0) {
      return withText(
        parentRes,
        'Cecenia Meridionale — Rilievi Caucasici (Oblast’ Autonoma Ceceno-Inguscia · RSFSR)',
        'Gennaio 1936 (RSFSR): distretti montani caucasici (Vedeno, Shatoy, Itum-Kale, Nozhay-Yurt) dell’Oblast’ Autonoma Ceceno-Inguscia (istituita il 15 gen 1934; elevata ad ASSR solo il 5 dic 1936 con la Costituzione staliniana).',
        'URSS — RSFSR / AO Ceceno-Inguscia (Rilievi Meridionali)'
      );
    }
    if (step <= 13) {
      return withText(
        parentRes,
        'Cecenia Meridionale — Rilievi Caucasici (ASSR Ceceno-Inguscia · RSFSR)',
        'Dicembre 1936 – 1943 (RSFSR): distretti montani caucasici (Vedeno, Shatoy, Itum-Kale, Nozhay-Yurt) dell’ASSR Ceceno-Inguscia (istituita il 5 dic 1936), focolaio di resistenza antisovietica (Chasan Israilov, 1940–1943).',
        'URSS — RSFSR / ASSR Ceceno-Inguscia (Rilievi Meridionali)'
      );
    }
    if (step <= 33) {
      return withText(
        parentRes,
        'Cecenia Meridionale — Oblast’ di Groznyj (Post-Deportazione 1944–1956)',
        'Marzo 1944 – 1956: dopo la deportazione staliniana dei popoli ceceno e inguscio (Operazione Čičevica, 23 feb 1944) e la liquidazione formale dell’ASSR (7 mar 1944), i distretti montani meridionali vengono soppressi e ripartiti tra l’Oblast’ di Groznyj, la RSSA Daghestana e la RSS Georgiana.',
        'URSS — RSFSR / Oblast’ di Groznyj (1944–1956)'
      );
    }
    if (step <= 66) {
      return withText(
        parentRes,
        'Cecenia Meridionale — ASSR Ceceno-Inguscia Ripristinata (RSFSR)',
        '1957–1989 (RSFSR): il 9 gennaio 1957 viene ripristinata l’ASSR Ceceno-Inguscia e i distretti montani meridionali (Vedeno, Shatoy, Nozhay-Yurt) tornano sotto la sua giurisdizione amministrativa.',
        'URSS — RSFSR / ASSR Ceceno-Inguscia (1957–1989)'
      );
    }
    return withText(
      parentRes,
      'Cecenia Meridionale — ASSR Ceceno-Inguscia (Dichiarazione Sovranità Nov 1990)',
      'Novembre – 31 Dicembre 1990: i distretti montani partecipano alla fase della Parata delle Sovranità all’interno della RSFSR / URSS ancora unita.',
      'URSS — RSFSR / ASSR Ceceno-Inguscia (Dic 1990)'
    );
  }

  return parentRes;
}
