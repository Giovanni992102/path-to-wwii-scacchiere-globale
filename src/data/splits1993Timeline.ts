import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 4 watertight 1993 splits (Step 70)
 * to their parent polygons for deterministic pre-1993 delegation (Steps 0..69).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * so Step 0..69 ownership is bit-for-bit identical while eliminating anachronisms.
 */
export const SPLIT_1993_PARENTS: Record<string, string> = {
  BA_HIST_APZB: 'YUG_HIST_BOSNIA',
  BA_HIST_VARES: 'BA_HIST_HERCEG_BOSNA',
  BA_HIST_CERSKA: 'YUG_HIST_BOSNIA',
  SOV_ADM1_AZE_1993_BUFFER: 'SOV_ADM1_AZE_129_Contiguous_Azerbaijan',
};

export function refineSplit1993Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 70) return parentRes;

  // 1. BA_HIST_APZB (Velika Kladuša — fascia nord della sacca di Bihać)
  if (fidUpper === 'BA_HIST_APZB') {
    if (step === 69) {
      return {
        ...parentRes,
        name: 'Velika Kladuša — Sacca di Bihać (ARBiH · Dic 1992 · Nessuna APZB Pre-Set 1993)',
        note: '31 Dicembre 1992 (Bosnia ed Erzegovina): Velika Kladuša fa ancora parte della sacca unitaria di Bihać difesa dal 5° Corpo ARBiH (la secessione dell’APZB di Fikret Abdić sarà proclamata solo il 27 settembre 1993).',
        adminEntity: 'Republika Bosna i Hercegovina — 5° Corpo ARBiH (Dic 1992)',
      };
    }
    if (step <= 7) {
      return {
        ...parentRes,
        name: 'Velika Kladuša (Vrbaska Banovina — Regno di Jugoslavia)',
        note: '1936–1940: settore nord-occidentale della Bosnia (Cazinska Krajina / Velika Kladuša), parte della Vrbaska Banovina nel Regno di Jugoslavia.',
      };
    }
    if (step <= 16) {
      return {
        ...parentRes,
        name: 'Velika Kladuša (NDH — Velika župa Krbava-Psat)',
        note: '1941–1944 (Stato Indipendente di Croazia — NDH): estremo nord-ovest bosniaco attorno a Velika Kladuša, zona di forte attività partigiana e resistenza.',
      };
    }
    return {
      ...parentRes,
      name: `Velika Kladuša (${step <= 18 ? 'DFJ / ZAVNOBiH, 1945' : step <= 39 ? 'NRBiH — FNRJ' : step <= 67 ? 'SRBiH — SFRJ' : 'RSFJ Residua · Pre-Guerra 1992'})`,
      note: parentRes.note,
    };
  }

  // 2. BA_HIST_VARES (Vareš — enclave mineraria della Bosnia centrale)
  if (fidUpper === 'BA_HIST_VARES') {
    if (step === 69) {
      return {
        ...parentRes,
        name: 'Vareš — Enclave HVO della Bosnia Centrale (Dic 1992 · Pre-Nov 1993)',
        note: '31 Dicembre 1992 (Herceg-Bosna / HVO): la cittadina mineraria di Vareš è presidiata dall’HVO croato-bosniaco (cadrà all’ARBiH solo il 3 novembre 1993 durante la guerra croato-bosniaca).',
        adminEntity: 'Herceg-Bosna (HVO) — Enclave di Vareš (Dic 1992)',
      };
    }
    if (step <= 7) {
      return {
        ...parentRes,
        name: 'Vareš (Drinska Banovina — Regno di Jugoslavia)',
        note: '1936–1940: storico bacino minerario siderurgico a nord di Sarajevo (Vareš), parte della Drinska Banovina nel Regno di Jugoslavia.',
      };
    }
    if (step <= 16) {
      return {
        ...parentRes,
        name: 'Vareš (NDH — Velika župa Vrhbosna / Zona Tedesca)',
        note: '1941–1944 (NDH): polo minerario e ferroviario di Vareš presidiato nella zona d’occupazione militare tedesca a nord di Sarajevo.',
      };
    }
    return {
      ...parentRes,
      name: `Vareš (${step <= 18 ? 'DFJ / ZAVNOBiH, 1945' : step <= 39 ? 'NRBiH — FNRJ' : step <= 67 ? 'SRBiH — SFRJ' : 'RSFJ Residua · Pre-Guerra 1992'})`,
      note: parentRes.note,
    };
  }

  // 3. BA_HIST_CERSKA (Cerska & Konjević Polje — medio Podrinje)
  if (fidUpper === 'BA_HIST_CERSKA') {
    if (step === 69) {
      return {
        ...parentRes,
        name: 'Cerska & Konjević Polje — Enclave ARBiH (Dic 1992 · Pre-Mar 1993)',
        note: '31 Dicembre 1992 (Bosnia ed Erzegovina / ARBiH): il settore di Cerska e Konjević Polje resta ancora collegato alla sacca di Srebrenica (cadrà alla VRS nel marzo 1993).',
        adminEntity: 'Republika Bosna i Hercegovina — Cerska / Podrinje (Dic 1992)',
      };
    }
    if (step <= 7) {
      return {
        ...parentRes,
        name: 'Cerska & Konjević Polje (Drinska Banovina — Regno di Jugoslavia)',
        note: '1936–1940: settore montuoso occidentale del medio Podrinje (valle del Jadar), parte della Drinska Banovina nel Regno di Jugoslavia.',
      };
    }
    if (step <= 16) {
      return {
        ...parentRes,
        name: 'Cerska & Konjević Polje (NDH — Medio Podrinje)',
        note: '1941–1944 (NDH): area montuosa del medio Podrinje interessata da operazioni partigiane e anti-insurrezionali nella zona tedesca.',
      };
    }
    return {
      ...parentRes,
      name: `Cerska & Konjević Polje (${step <= 18 ? 'DFJ / ZAVNOBiH, 1945' : step <= 39 ? 'NRBiH — FNRJ' : step <= 67 ? 'SRBiH — SFRJ' : 'RSFJ Residua · Pre-Guerra 1992'})`,
      note: parentRes.note,
    };
  }

  // 4. SOV_ADM1_AZE_1993_BUFFER (Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli, Zangilan)
  if (fidUpper === 'SOV_ADM1_AZE_1993_BUFFER') {
    if (step === 69) {
      return {
        ...parentRes,
        name: 'Distretti di Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (Ancora AZE · Dic 1992)',
        note: '31 Dicembre 1992 (Azerbaigian): tutti i sei distretti circostanti il Nagorno-Karabakh restano ancora saldamente sotto controllo azero (saranno conquistati dalle forze armene solo tra aprile e ottobre 1993).',
        adminEntity: "Repubblica dell'Azerbaigian — Pres. Abulfaz Elchibey (Dic 1992)",
      };
    }
    if (step === 68) {
      return {
        ...parentRes,
        name: 'Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (Azerbaigian · Dic 1991)',
        note: '31 Dicembre 1991 (Repubblica dell’Azerbaigian): i sei distretti montuosi e pedemontani attorno al Nagorno-Karabakh sono pienamente sotto sovranità azera.',
      };
    }
    if (step >= 65) {
      return {
        ...parentRes,
        name: `Distretti Occidentali del Karabakh (RSS Azera · Crisi NKAO ${step === 65 ? '1988' : step === 66 ? '1989' : '1990'})`,
        note: 'Territorio a prevalenza azera adiacente al NKAO (Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli e Zangilan lungo l’Aras), sotto amministrazione della RSS Azera / URSS.',
      };
    }
    return {
      ...parentRes,
      name: 'Kelbajar, Aghdam, Fizuli, Jabrayil, Qubadli & Zangilan (RSS Azera — URSS)',
      note: '1936–1987 (RSS Azera): sei distretti montuosi e agricoli dell’Azerbaigian occidentale e lungo il fiume Aras esterni all’Oblast’ Autonoma del Nagorno-Karabakh.',
      adminEntity: 'URSS — RSS Azera (Distretti Occidentali del Karabakh)',
    };
  }

  return parentRes;
}
