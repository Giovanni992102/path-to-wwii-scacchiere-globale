import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 4 watertight 1993 splits (Step 70)
 * to their parent polygons for deterministic pre-1993 delegation (Steps 0..69).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * while overriding `name`, `note`, `adminEntity`, and `historicalContext` with
 * era- and geography-accurate text (zero leaked parent notes, zero anachronisms).
 */
export const SPLIT_1993_PARENTS: Record<string, string> = {
  BA_HIST_APZB: 'YUG_HIST_BOSNIA',
  BA_HIST_VARES: 'BA_HIST_HERCEG_BOSNA',
  BA_HIST_CERSKA: 'YUG_HIST_BOSNIA',
  SOV_ADM1_AZE_1993_BUFFER: 'SOV_ADM1_AZE_129_Contiguous_Azerbaijan',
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

export function refineSplit1993Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 70) return parentRes;

  // 1. BA_HIST_APZB (Velika Kladuša — Cazinska Krajina / fascia nord della sacca di Bihać)
  if (fidUpper === 'BA_HIST_APZB') {
    if (step === 69) {
      return withText(
        parentRes,
        'Velika Kladuša — Sacca di Bihać (ARBiH · Dic 1992 · Nessuna APZB Pre-Set 1993)',
        '31 Dicembre 1992 (Bosnia ed Erzegovina): Velika Kladuša fa ancora parte della sacca unitaria di Bihać difesa dal 5° Corpo ARBiH (la secessione dell’APZB di Fikret Abdić sarà proclamata solo il 27 settembre 1993).',
        'Republika Bosna i Hercegovina — 5° Corpo ARBiH (Dic 1992)'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Velika Kladuša (Vrbaska Banovina — Regno di Jugoslavia)',
        '1936–1940 (Regno di Jugoslavia): settore nord-occidentale della Bosnia (Cazinska Krajina / Velika Kladuša), parte integrante della Vrbaska Banovina (capoluogo Banja Luka) anche dopo la riforma del 1939.',
        'Regno di Jugoslavia — Vrbaska Banovina (Banja Luka)'
      );
    }
    if (step <= 16) {
      const bihacNote =
        step >= 12 && step <= 13
          ? '1942–1943 (NDH / Repubblica di Bihać): la Cazinska Krajina attorno a Velika Kladuša rientra nel cuore del territorio liberato partigiano della Repubblica di Bihać (AVNOJ I, nov 1942) e delle successive offensive dell’Asse.'
          : '1941–1944 (Stato Indipendente di Croazia — NDH): estremo nord-ovest bosniaco attorno a Velika Kladuša (Velika župa Krbava-Psat), area di forte attività partigiana e resistenza contro l’occupazione.';
      return withText(
        parentRes,
        'Velika Kladuša (NDH — Velika župa Krbava-Psat)',
        bihacNote,
        'Nezavisna Država Hrvatska (NDH) — Velika župa Krbava-Psat (Bihać)'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Velika Kladuša (DFJ / ZAVNOBiH, 1945)',
        'Primavera 1945: liberazione della Cazinska Krajina e di Velika Kladuša da parte dell’Esercito Jugoslavo (NOVJ); amministrazione civile affidata allo ZAVNOBiH nella Jugoslavia Federale Democratica (DFJ).',
        'Demokratska Federativna Jugoslavija — ZAVNOBiH (Cazinska Krajina)'
      );
    }
    if (step <= 20) {
      return withText(
        parentRes,
        'Velika Kladuša (NRBiH — FNRJ)',
        '1946–1947: territorio della Cazinska Krajina integrato nella Repubblica Popolare di Bosnia ed Erzegovina (NRBiH), repubblica federata della FNRJ guidata dal Maresciallo Tito (allineamento Cominform pre-1948).',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Velika Kladuša (NRBiH — FNRJ)',
        step >= 25
          ? '1950–1962 (Cazinska Krajina / NRBiH): dopo la rivolta contadina di Cazin contro la collettivizzazione forzata (maggio 1950), l’area di Velika Kladuša rimane nella Repubblica Popolare di Bosnia ed Erzegovina entro la FNRJ non allineata.'
          : '1948–1949 (Cazinska Krajina / NRBiH): dopo la rottura Tito–Stalin (giugno 1948), Velika Kladuša fa parte della Repubblica Popolare di Bosnia ed Erzegovina nella Jugoslavia non allineata.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Non Allineata)'
      );
    }
    if (step <= 63) {
      return withText(
        parentRes,
        'Velika Kladuša (SRBiH — SFRJ)',
        '1963–1986 (Costituzione SFRJ del 7 aprile 1963): Velika Kladuša fa parte della Repubblica Socialista di Bosnia ed Erzegovina (SRBiH), sede del polo agroalimentare Agrokomerc guidato da Fikret Abdić.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Velika Kladuša (SRBiH — SFRJ · Scandalo Agrokomerc)',
        '1987–1990 (SRBiH / SFRJ): lo scandalo finanziario Agrokomerc (agosto 1987) travolge il vertice economico-politico di Velika Kladuša segnando l’ascesa della base politica locale di Fikret Abdić, ancora entro la Jugoslavia federale.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    return withText(
      parentRes,
      'Velika Kladuša (RSFJ Residua · Pre-Guerra 1992)',
      '15 Ottobre – 31 Dicembre 1991 (Bosnia-Erzegovina / RSFJ): dopo il Memorandum di Sovranità del parlamento di Sarajevo, Velika Kladuša resta ancora formalmente nella SRBiH entro la RSFJ residua (nessuna guerra aperta o secessione locale nel 1991).',
      'RSFJ Residua — SR Bosna i Hercegovina (Pre-Guerra 1992)'
    );
  }

  // 2. BA_HIST_VARES (Vareš — enclave mineraria siderurgica a nord di Sarajevo)
  if (fidUpper === 'BA_HIST_VARES') {
    if (step === 69) {
      return withText(
        parentRes,
        'Vareš — Enclave HVO della Bosnia Centrale (Dic 1992 · Pre-Nov 1993)',
        '31 Dicembre 1992 (Herceg-Bosna / HVO): la cittadina mineraria di Vareš è presidiata dall’HVO croato-bosniaco (cadrà all’ARBiH solo il 3 novembre 1993 durante la guerra croato-bosniaca).',
        'Herceg-Bosna (HVO) — Enclave di Vareš (Dic 1992)'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Vareš (Drinska Banovina — Regno di Jugoslavia)',
        step >= 4
          ? '1939–1940 (Regno di Jugoslavia): storico bacino minerario siderurgico a nord di Sarajevo (Vareš); rimasto nella Drinska Banovina anche dopo l’istituzione della Banovina Hrvatska nell’agosto 1939.'
          : '1936–Marzo 1939 (Regno di Jugoslavia): storico bacino minerario siderurgico a nord di Sarajevo (Vareš), parte della Drinska Banovina nel Regno di Jugoslavia.',
        'Regno di Jugoslavia — Drinska Banovina (Sarajevo)'
      );
    }
    if (step <= 16) {
      return withText(
        parentRes,
        'Vareš (NDH — Velika župa Vrhbosna / Zona Tedesca)',
        '1941–1944 (Stato Indipendente di Croazia — NDH): polo minerario e ferroviario di Vareš (Velika župa Vrhbosna), presidiato nella zona d’occupazione militare tedesca a nord di Sarajevo.',
        'Nezavisna Država Hrvatska (NDH) — Velika župa Vrhbosna (Sarajevo)'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Vareš (DFJ / ZAVNOBiH, 1945)',
        'Aprile 1945: liberazione della conca mineraria di Vareš e della Bosnia centrale da parte dell’Esercito Jugoslavo (NOVJ); amministrazione civile assunta dallo ZAVNOBiH nella Jugoslavia Federale Democratica (DFJ).',
        'Demokratska Federativna Jugoslavija — ZAVNOBiH (Bosnia Centrale)'
      );
    }
    if (step <= 20) {
      return withText(
        parentRes,
        'Vareš (NRBiH — FNRJ)',
        '1946–1947: il bacino siderurgico di Vareš è integrato nella Repubblica Popolare di Bosnia ed Erzegovina (NRBiH), repubblica federata della FNRJ guidata dal Maresciallo Tito (allineamento Cominform pre-1948).',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Vareš (NRBiH — FNRJ)',
        '1948–1962: dopo la rottura Tito–Stalin (giugno 1948), il polo minerario e metallurgico di Vareš resta parte della Repubblica Popolare di Bosnia ed Erzegovina entro la FNRJ non allineata.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Non Allineata)'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Vareš (SRBiH — SFRJ)',
        '1963–1990 (Costituzione SFRJ del 7 aprile 1963): centro minerario e industriale della Repubblica Socialista di Bosnia ed Erzegovina (SRBiH) entro la Repubblica Socialista Federativa di Jugoslavia.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    return withText(
      parentRes,
      'Vareš (RSFJ Residua · Comunità Croata 18 Nov 1991)',
      '18 Novembre – 31 Dicembre 1991 (Bosnia-Erzegovina / RSFJ): la municipalità di Vareš compare nell’atto fondativo della Comunità Croata di Herceg-Bosna proclamato a Grude, ma la sovranità formale resta ancora alla RSFJ/SRBiH prima della guerra del 1992.',
      'RSFJ Residua — SR Bosna i Hercegovina (Pre-Guerra 1992)'
    );
  }

  // 3. BA_HIST_CERSKA (Cerska & Konjević Polje — medio Podrinje)
  if (fidUpper === 'BA_HIST_CERSKA') {
    if (step === 69) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje — Enclave ARBiH (Dic 1992 · Pre-Mar 1993)',
        '31 Dicembre 1992 (Bosnia ed Erzegovina / ARBiH): il settore di Cerska e Konjević Polje resta ancora collegato alla sacca di Srebrenica (cadrà alla VRS nel marzo 1993).',
        'Republika Bosna i Hercegovina — Cerska / Podrinje (Dic 1992)'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (Drinska Banovina — Regno di Jugoslavia)',
        '1936–1940 (Regno di Jugoslavia): settore montuoso occidentale del medio Podrinje (valle del Jadar, area Vlasenica–Srebrenica), parte della Drinska Banovina nel Regno di Jugoslavia.',
        'Regno di Jugoslavia — Drinska Banovina (Sarajevo)'
      );
    }
    if (step <= 15) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (NDH — Velika župa Vrhbosna)',
        '1941–1944 (NDH): area montuosa del medio Podrinje inclusa nella Velika župa Vrhbosna (Sarajevo) e interessata da operazioni partigiane e anti-insurrezionali nella zona tedesca.',
        'Nezavisna Država Hrvatska (NDH) — Velika župa Vrhbosna (Sarajevo)'
      );
    }
    if (step === 16) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (NDH — Velika župa Usora i Soli)',
        '5 Luglio – Dicembre 1944 (NDH): i distretti di Vlasenica e Srebrenica (area di Cerska e Konjević Polje) sono trasferiti dalla Velika župa Vrhbosna alla Velika župa Usora i Soli (Tuzla).',
        'Nezavisna Država Hrvatska (NDH) — Velika župa Usora i Soli (Tuzla)'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (DFJ / ZAVNOBiH, 1945)',
        'Primavera 1945: liberazione del medio Podrinje da parte dell’Esercito Jugoslavo (NOVJ) e reintegrazione civile sotto lo ZAVNOBiH nella Jugoslavia Federale Democratica (DFJ).',
        'Demokratska Federativna Jugoslavija — ZAVNOBiH (Podrinje)'
      );
    }
    if (step <= 20) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (NRBiH — FNRJ)',
        '1946–1947: il medio Podrinje è integrato nella Repubblica Popolare di Bosnia ed Erzegovina (NRBiH), repubblica federata della FNRJ guidata dal Maresciallo Tito (allineamento Cominform pre-1948).',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (NRBiH — FNRJ)',
        '1948–1962: dopo la rottura Tito–Stalin (giugno 1948), l’area montuosa di Cerska e Konjević Polje fa parte della Repubblica Popolare di Bosnia ed Erzegovina nella Jugoslavia non allineata.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Non Allineata)'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Cerska & Konjević Polje (SRBiH — SFRJ)',
        '1963–1990 (Costituzione SFRJ del 7 aprile 1963): settore occidentale del medio Podrinje nella Repubblica Socialista di Bosnia ed Erzegovina (SRBiH) entro la SFRJ.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    return withText(
      parentRes,
      'Cerska & Konjević Polje (RSFJ Residua · Pre-Guerra 1992)',
      '15 Ottobre – 31 Dicembre 1991 (Bosnia-Erzegovina / RSFJ): dopo il Memorandum di Sovranità, Cerska e Konjević Polje restano ancora nella SRBiH entro la RSFJ residua (nessun conflitto aperto nel Podrinje prima del 1992).',
      'RSFJ Residua — SR Bosna i Hercegovina (Pre-Guerra 1992)'
    );
  }

  // 4. SOV_ADM1_AZE_1993_BUFFER (Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli, Zangilan)
  if (fidUpper === 'SOV_ADM1_AZE_1993_BUFFER') {
    if (step === 69) {
      return withText(
        parentRes,
        'Distretti di Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (Ancora AZE · Dic 1992)',
        '31 Dicembre 1992 (Azerbaigian): tutti i sei distretti circostanti il Nagorno-Karabakh restano ancora saldamente sotto controllo azero (saranno conquistati dalle forze armene solo tra aprile e ottobre 1993).',
        "Repubblica dell'Azerbaigian — Pres. Abulfaz Elchibey (Dic 1992)"
      );
    }
    if (step === 68) {
      return withText(
        parentRes,
        'Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (Azerbaigian · Dic 1991)',
        '31 Dicembre 1991 (Repubblica dell’Azerbaigian): i sei distretti montuosi e pedemontani attorno al Nagorno-Karabakh sono pienamente sotto sovranità azera dopo lo scioglimento dell’URSS.',
        "Repubblica dell'Azerbaigian — Pres. Ayaz Mutallibov (Dic 1991 · AZE_1991)"
      );
    }
    if (step === 67) {
      return withText(
        parentRes,
        'Distretti Occidentali del Karabakh (RSS Azera · Emergenza 1990)',
        '1990 (RSS Azera / URSS): i sei distretti esterni al NKAO (Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli e Zangilan lungo l’Aras) restano sotto amministrazione azera e stato d’emergenza sovietico dopo il Gennaio Nero (19–20 gen 1990).',
        'URSS — RSS Azera / Stato d’Emergenza (Dic 1990)'
      );
    }
    if (step === 66) {
      return withText(
        parentRes,
        'Distretti Occidentali del Karabakh (RSS Azera · Crisi NKAO 1989)',
        '1989 (RSS Azera / URSS): i sei distretti a prevalenza azera adiacenti al NKAO (Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli e Zangilan) restano sotto amministrazione diretta di Baku durante la crisi seguita allo scioglimento del Comitato Speciale (28 nov 1989).',
        'URSS — RSS Azera (Distretti Occidentali del Karabakh · 1989)'
      );
    }
    if (step === 65) {
      return withText(
        parentRes,
        'Distretti Occidentali del Karabakh (RSS Azera · Crisi NKAO 1988)',
        '1988 (RSS Azera / URSS): territorio a prevalenza azera attorno al NKAO (Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli e Zangilan) sottoposto a forti tensioni interetniche e al presidio delle truppe interne MVD dopo il voto del febbraio 1988.',
        'URSS — RSS Azera (Distretti Occidentali del Karabakh · 1988)'
      );
    }
    if (step === 0) {
      return withText(
        parentRes,
        'Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (RSFS Transcaucasica — URSS)',
        'Gennaio 1936 (RSFS Transcaucasica / ZSFSR fino al 5 dic 1936): sei distretti montuosi e agricoli della RSS Azera esterni all’Oblast’ Autonoma del Nagorno-Karabakh, lungo il Piccolo Caucaso e il fiume Aras.',
        'URSS — RSFS Transcaucasica (ZSFSR · RSS Azera)'
      );
    }
    return withText(
      parentRes,
      'Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (RSS Azera — URSS)',
      '1937–1987 (RSS Azera): sei distretti montuosi e agricoli dell’Azerbaigian occidentale e lungo il fiume Aras esterni all’Oblast’ Autonoma del Nagorno-Karabakh (area rurale e pastorale distinta dal bacino petrolifero di Baku).',
      'URSS — RSS Azera (Distretti Occidentali e sull’Aras)'
    );
  }

  return parentRes;
}