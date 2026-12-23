import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 2 watertight 1994 splits (Step 71)
 * to their parent polygons for deterministic pre-1994 delegation (Steps 0..70).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * while providing era- and geography-accurate `name`, `note`, `adminEntity`, and
 * `historicalContext` with zero leaked parent text and zero anachronisms.
 */
export const SPLIT_1994_PARENTS: Record<string, string> = {
  BA_HIST_KUPRES: 'BA_HIST_SRPSKA',
  SOV_ADM1_AZE_HORADIZ: 'SOV_ADM1_AZE_1993_BUFFER',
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

export function refineSplit1994Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 71) return parentRes;

  // 1. BA_HIST_KUPRES (Altopiano di Kupres — conquistato da HVO + ARBiH il 3 nov 1994, Op. Cincar)
  if (fidUpper === 'BA_HIST_KUPRES') {
    if (step === 70) {
      return withText(
        parentRes,
        'Kupres — Republika Srpska (VRS · Dic 1993)',
        '31 Dicembre 1993 (Republika Srpska): l’altopiano strategico di Kupres resta sotto il controllo militare serbo-bosniaco della VRS lungo il fronte occidentale della Bosnia.',
        'Republika Srpska — VRS (Kupres · Dic 1993)'
      );
    }
    if (step === 69) {
      return withText(
        parentRes,
        'Kupres — Republika Srpska (Presa dalla VRS Apr 1992 · Dic 1992)',
        'Aprile – 31 Dicembre 1992: dopo la battaglia di Kupres (3–10 aprile 1992), l’altopiano strategico cade sotto il controllo serbo-bosniaco (VRS).',
        'Republika Srpska — VRS (Kupres · Dic 1992)'
      );
    }
    if (step <= 3) {
      return withText(
        parentRes,
        'Kupres (Vrbaska Banovina — Regno di Jugoslavia)',
        '1936–Marzo 1939 (Regno di Jugoslavia): altopiano montuoso di Kupres tra Bosnia centrale ed Erzegovina occidentale, parte della Vrbaska Banovina (Banja Luka).',
        'Regno di Jugoslavia — Vrbaska Banovina (Banja Luka)'
      );
    }
    if (step <= 7) {
      return withText(
        parentRes,
        'Kupres (Banovina Hrvatska · 1939–1941)',
        'Agosto 1939 – 1940 (Sporazum Cvetković–Maček): il distretto di Kupres confluisce nella nuova Banovina autonoma di Croazia all’interno del Regno di Jugoslavia.',
        'Regno di Jugoslavia — Banovina di Croazia (Banovina Hrvatska)'
      );
    }
    if (step <= 16) {
      return withText(
        parentRes,
        'Kupres (NDH — Velika župa Pliva i Rama)',
        '1941–1944 (Stato Indipendente di Croazia — NDH): altopiano strategico di Kupres nella Velika župa Pliva i Rama, teatro di duri combattimenti tra partigiani della NOVJ e truppe dell’Asse/NDH.',
        'Nezavisna Država Hrvatska (NDH) — Velika župa Pliva i Rama'
      );
    }
    if (step <= 18) {
      return withText(
        parentRes,
        'Kupres (DFJ / ZAVNOBiH, 1945)',
        'Primavera 1945: liberazione dell’altopiano di Kupres da parte dell’Esercito Jugoslavo (NOVJ) e integrazione amministrativa nello ZAVNOBiH nella DFJ.',
        'Demokratska Federativna Jugoslavija — ZAVNOBiH (Kupres)'
      );
    }
    if (step <= 20) {
      return withText(
        parentRes,
        'Kupres (NRBiH — FNRJ)',
        '1946–1947: l’altopiano di Kupres è parte della Repubblica Popolare di Bosnia ed Erzegovina (NRBiH), repubblica federata della FNRJ guidata dal Maresciallo Tito (allineamento Cominform pre-1948).',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)'
      );
    }
    if (step <= 39) {
      return withText(
        parentRes,
        'Kupres (NRBiH — FNRJ)',
        '1948–1962: dopo la rottura Tito–Stalin (giugno 1948), l’altopiano rurale e forestale di Kupres fa parte della Repubblica Popolare di Bosnia ed Erzegovina nella Jugoslavia non allineata.',
        'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Non Allineata)'
      );
    }
    if (step <= 67) {
      return withText(
        parentRes,
        'Kupres (SRBiH — SFRJ)',
        '1963–1990 (Costituzione SFRJ del 7 aprile 1963): municipalità montuosa di Kupres nella Repubblica Socialista di Bosnia ed Erzegovina (SRBiH) entro la SFRJ.',
        'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ · SRBiH)'
      );
    }
    return withText(
      parentRes,
      'Kupres (RSFJ Residua · Pre-Guerra 1992)',
      '15 Ottobre – 31 Dicembre 1991 (Bosnia-Erzegovina / RSFJ): Kupres resta ancora formalmente nella SRBiH entro la RSFJ residua prima dello scoppio della guerra nell’aprile 1992.',
      'RSFJ Residua — SR Bosna i Hercegovina (Pre-Guerra 1992)'
    );
  }

  // 2. SOV_ADM1_AZE_HORADIZ (Nodo ferroviario di Horadiz — riconquistato da AZE il 5 gen 1994)
  if (fidUpper === 'SOV_ADM1_AZE_HORADIZ') {
    if (step === 70) {
      return withText(
        parentRes,
        'Horadiz (Distretto di Füzuli) — Occupazione Armena / NKR (Ott–Dic 1993)',
        'Ottobre – 31 Dicembre 1993: il nodo ferroviario di Horadiz lungo il fiume Aras è sotto occupazione armena / NKR durante la controffensiva invernale azera di fine anno.',
        'Repubblica del Nagorno-Karabakh / Forze Armene (Dic 1993 · Horadiz Contesa)'
      );
    }
    if (step === 69) {
      return withText(
        parentRes,
        'Horadiz (Füzuli) — Ancora sotto Controllo Azero (Dic 1992)',
        '31 Dicembre 1992 (Azerbaigian): il nodo ferroviario di Horadiz lungo il fiume Aras è ancora saldamente sotto controllo azero.',
        "Repubblica dell'Azerbaigian — Pres. Abulfaz Elchibey (Dic 1992)"
      );
    }
    if (step === 68) {
      return withText(
        parentRes,
        'Horadiz (Azerbaigian Indipendente · Dic 1991)',
        '31 Dicembre 1991 (Repubblica dell’Azerbaigian): il settore di Horadiz lungo il fiume Aras rientra pienamente nella sovranità azera dopo lo scioglimento dell’URSS.',
        "Repubblica dell'Azerbaigian — Pres. Ayaz Mutallibov (Dic 1991 · AZE_1991)"
      );
    }
    if (step >= 65) {
      return withText(
        parentRes,
        `Horadiz / Füzuli Sud (RSS Azera · Crisi NKAO ${step === 65 ? '1988' : step === 66 ? '1989' : '1990'})`,
        'Settore meridionale del distretto di Füzuli attorno al nodo ferroviario di Horadiz sul fiume Aras, esterno al NKAO e sotto amministrazione della RSS Azera / URSS.',
        step === 67
          ? 'URSS — RSS Azera / Stato d’Emergenza (Dic 1990)'
          : `URSS — RSS Azera (Füzuli Sud / Horadiz · ${step === 65 ? '1988' : '1989'})`
      );
    }
    if (step === 0) {
      return withText(
        parentRes,
        'Horadiz / Füzuli Sud (RSFS Transcaucasica — URSS)',
        'Gennaio 1936 (RSFS Transcaucasica / ZSFSR fino al 5 dic 1936): settore ferroviario di Horadiz sul fiume Aras nella RSS Azera, esterno al Nagorno-Karabakh.',
        'URSS — RSFS Transcaucasica (ZSFSR · RSS Azera)'
      );
    }
    return withText(
      parentRes,
      'Horadiz / Füzuli Sud (RSS Azera — URSS)',
      '1937–1987 (RSS Azera): stazione ferroviaria e territorio agricolo di Horadiz sul fiume Aras (distretto di Füzuli, noto come Karyagino fino al 1959), esterno al NKAO e distinto dal bacino petrolifero di Baku.',
      'URSS — RSS Azera (Distretto di Füzuli / Aras)'
    );
  }

  return parentRes;
}
