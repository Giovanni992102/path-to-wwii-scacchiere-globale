import type { ResolvedTerritory } from '../types';

/**
 * Single source of truth mapping the 4 watertight 1992 splits (Step 69)
 * to their parent polygons for deterministic pre-1992 delegation (Steps 0..68).
 * Every refined entry strictly preserves `o` and `fac` from the parent resolution,
 * replacing only anachronistic or geographically displaced labels/notes/governments.
 */
export const SPLIT_1992_PARENTS: Record<string, string> = {
  BA_HIST_HERCEG_BOSNA: 'YUG_HIST_BOSNIA',
  SOV_ADM1_GEO_105_ABKHAZIA_NW: 'SOV_ADM1_GEO_105_Abkhazia',
  SOV_ADM1_GEO_113_SOUTH_OSSETIA: 'SOV_ADM1_GEO_113_Shida_Kartli',
  SOV_ADM1_AZE_NKAO_LACHIN: 'SOV_ADM1_AZE_129_Contiguous_Azerbaijan',
};

export function refineSplit1992Timeline(
  fidUpper: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  if (step >= 69) return parentRes;

  // 1. BA_HIST_HERCEG_BOSNA (Erzegovina Occidentale, Orašje & Sacche Bosnia Centrale)
  if (fidUpper === 'BA_HIST_HERCEG_BOSNA') {
    if (step <= 3) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ. & Bosnia Centrale (Primorska / Drinska Banovina)',
        note: '1936–Marzo 1939 (Regno di Jugoslavia): territorio a prevalenza croata comprendente Livno, Tomislavgrad, Široki Brijeg, Ljubuški, Čapljina, Mostar Ovest, la valle della Lašva (Vitez–Novi Travnik), Kiseljak, Žepče, Vareš e Orašje sulla Sava.',
        adminEntity: 'Regno di Jugoslavia — Banovine del Litorale e della Drina',
      };
    }
    if (step <= 7) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ. & Bosnia Centrale (Banovina Hrvatska · 1939–1941)',
        note: "Agosto 1939 – 1940 (Sporazum Cvetković–Maček): l'Erzegovina occidentale (Livno, Tomislavgrad, Ljubuški, Široki Brijeg, Čapljina, Mostar), Prozor e la Posavina croata (Orašje) confluiscono nella nuova Banovina autonoma di Croazia all'interno del Regno di Jugoslavia.",
        adminEntity: 'Regno di Jugoslavia — Banovina di Croazia (Banovina Hrvatska)',
      };
    }
    if (step <= 16) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ., Orašje & Bosnia Centrale (NDH — Hum, Pliva i Rama, Lašva-Glaž)',
        note: "1941–1944 (Stato Indipendente di Croazia — NDH): l'Erzegovina occidentale rientra nella Zona II smilitarizzata presidiata dalla 2ª Armata italiana fino al settembre 1943 (poi tedesca), mentre le conche centrali (Lašva/Vitez, Kiseljak, Žepče, Vareš) e Orašje ricadono nella zona d'occupazione tedesca.",
        adminEntity: 'Nezavisna Država Hrvatska (NDH — Poglavnik Ante Pavelić)',
      };
    }
    if (step <= 18) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ. & Bosnia Centrale (Liberata dalla NOVJ — DFJ / ZAVNOBiH, 1945)',
        note: 'Primavera 1945: liberazione dell’Erzegovina occidentale, di Mostar (febbraio 1945), della Bosnia centrale e della Posavina da parte dell’Esercito Jugoslavo (NOVJ); amministrazione civile assunta dallo ZAVNOBiH nella Jugoslavia Federale Democratica (DFJ).',
        adminEntity: 'Demokratska Federativna Jugoslavija — ZAVNOBiH',
      };
    }
    if (step <= 20) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ., Orašje & Bosnia Centrale (NRBiH — FNRJ)',
        note: '1946–1947: territorio integrato nella Repubblica Popolare di Bosnia ed Erzegovina (NRBiH), repubblica federata della FNRJ guidata dal Maresciallo Tito (allineamento Cominform pre-1948).',
        adminEntity: 'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)',
      };
    }
    if (step <= 39) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ., Orašje & Bosnia Centrale (NRBiH — FNRJ · Non Allineamento)',
        note: '1948–1962: dopo la rottura Tito–Stalin (giugno 1948), l’Erzegovina occidentale, la Posavina (Orašje) e le valli centrali (Lašva, Kiseljak, Žepče, Vareš) fanno parte della Repubblica Popolare di Bosnia ed Erzegovina nella Jugoslavia non allineata.',
        adminEntity: 'Repubblica Popolare di Bosnia ed Erzegovina (FNRJ · Tito)',
      };
    }
    if (step <= 67) {
      return {
        ...parentRes,
        name: 'Erzegovina Occ., Orašje & Bosnia Centrale (SRBiH — SFRJ)',
        note: 'Costituzione jugoslava del 7 aprile 1963: parte integrante della Repubblica Socialista di Bosnia ed Erzegovina (SRBiH) all’interno della Repubblica Socialista Federativa di Jugoslavia (SFRJ).',
        adminEntity: 'Repubblica Socialista di Bosnia ed Erzegovina (SFRJ)',
      };
    }
    return {
      ...parentRes,
      name: 'Erzegovina Occ. & Bosnia Centrale (RSFJ Residua · Comunità Croata 18 Nov 1991)',
      note: '18 Novembre – 31 Dicembre 1991 (Bosnia-Erzegovina / RSFJ): i leader croato-bosniaci proclamano a Grude la Comunità Croata di Herceg-Bosna come entità politica-culturale interna. Al 31 dic 1991 la sovranità formale resta ancora alla RSFJ prima dello scoppio della guerra nell’aprile 1992.',
      adminEntity: 'RSFJ Residua — SR Bosnia ed Erzegovina (Pre-Guerra 1992)',
    };
  }

  // 2. SOV_ADM1_GEO_105_ABKHAZIA_NW (Gagra, Gudauta, Pitsunda — Riviera NW & Lago Ritsa)
  if (fidUpper === 'SOV_ADM1_GEO_105_ABKHAZIA_NW') {
    if (step <= 17) {
      return {
        ...parentRes,
        name: 'Gagra, Gudauta & Pitsunda (RSSA d’Abcasia · RSS Georgiana)',
        note: '1936–1945 (Abcasia nord-occidentale): fascia costiera subtropicale tra il fiume Psou e il Gumista (Gagra, Pitsunda, Gudauta, lago Ritsa), parte della RSSA d’Abcasia entro la RSS Georgiana. Nell’estate 1942 l’offensiva tedesca sul Caucaso fu fermata sui valichi alti orientali senza mai raggiungere Gagra o Gudauta.',
        adminEntity: 'URSS — RSSA d’Abcasia (RSS Georgiana)',
      };
    }
    if (step <= 19) {
      return {
        ...parentRes,
        name: 'Gagra, Gudauta & Pitsunda (RSSA d’Abcasia — Sanatori Mar Nero, 1945–1947)',
        note: '1945–1947: ricostruzione della riviera subtropicale di Gagra e Pitsunda e delle installazioni militari sovietiche a Gudauta all’interno della RSSA d’Abcasia (RSS Georgiana).',
        adminEntity: 'URSS — RSSA d’Abcasia (RSS Georgiana)',
      };
    }
    if (step <= 65) {
      return {
        ...parentRes,
        name: 'Gagra, Gudauta & Pitsunda (RSSA d’Abcasia — Riviera & Base Aerea URSS)',
        note: '1947–1988 (Abcasia nord-occidentale): polo turistico-sanatoriale sovietico di Gagra e Pitsunda, residenze estive statali sul lago Ritsa e base aerea strategica dell’aviazione URSS a Gudauta (RSSA d’Abcasia, RSS Georgiana).',
        adminEntity: 'URSS — RSSA d’Abcasia (RSS Georgiana)',
      };
    }
    if (step === 66) {
      return {
        ...parentRes,
        name: 'Gagra & Gudauta (RSSA d’Abcasia — Dichiarazione di Lykhny & Scontri 1989)',
        note: 'Marzo–Luglio 1989 (RSSA d’Abcasia): a Lykhny (presso Gudauta, 18 mar 1989) l’assemblea abcasia chiede la secessione dalla RSS Georgiana e lo status di repubblica dell’Unione; seguono i primi scontri etnici a Sukhumi (15–16 lug). Sovranità ancora URSS.',
        adminEntity: 'URSS — RSSA d’Abcasia (Crisi 1989)',
      };
    }
    if (step === 67) {
      return {
        ...parentRes,
        name: 'Gagra & Gudauta (RSSA d’Abcasia — Dichiarazione di Sovranità 25 Ago 1990)',
        note: '25 Agosto – 31 Dicembre 1990: il Soviet Supremo abcaso approva la Dichiarazione di Sovranità Statale (contestata da Tbilisi). Al 31 dicembre 1990 il territorio resta ancora nella RSS Georgiana / URSS (bandiera GEO_1990).',
        adminEntity: 'URSS — RSSA d’Abcasia / RSS Georgiana',
      };
    }
    return {
      ...parentRes,
      name: 'Abcasia Nord-Occidentale — Gagra & Gudauta (Georgia · Ancora Pacifica Dic 1991)',
      note: '31 Dicembre 1991 (Georgia indipendente): forti tensioni istituzionali tra Gudauta/Sukhumi e Tbilisi, ma nessuna guerra aperta (il conflitto armato abcaso scoppia solo il 14 agosto 1992).',
      adminEntity: 'Repubblica di Georgia — Abcasia (Dic 1991 · Pre-Guerra)',
    };
  }

  // 3. SOV_ADM1_GEO_113_SOUTH_OSSETIA (Oblast' Autonoma dell'Ossezia del Sud: Stalinir -> Tskhinvali)
  if (fidUpper === 'SOV_ADM1_GEO_113_SOUTH_OSSETIA') {
    if (step <= 37) {
      return {
        ...parentRes,
        name: "Oblast' Autonoma dell’Ossezia del Sud (Stalinir / Java — RSS Georgiana)",
        note: "1936–1960 (Ossezia del Sud sovietica): regione montuosa autonoma istituita nel 1922 entro la RSS Georgiana, distinta dal distretto di Gori a sud. Tra il 1934 e il 1961 il capoluogo Tskhinvali porta il nome ufficiale di Stalinir.",
        adminEntity: 'URSS — Oblast’ Autonoma dell’Ossezia del Sud (RSS Georgiana)',
      };
    }
    if (step <= 65) {
      return {
        ...parentRes,
        name: "Oblast' Autonoma dell’Ossezia del Sud (Tskhinvali / Java — RSS Georgiana)",
        note: "1961–1988 (Ossezia del Sud sovietica): con la destalinizzazione (1961) il capoluogo riprende il nome storico di Tskhinvali; l’Oblast’ autonoma resta integrata nella RSS Georgiana sul versante meridionale del Caucaso (collegata all’Ossezia del Nord dal tunnel di Roki dal 1984).",
        adminEntity: 'URSS — Oblast’ Autonoma dell’Ossezia del Sud (RSS Georgiana)',
      };
    }
    if (step === 66) {
      return {
        ...parentRes,
        name: 'Ossezia del Sud (Tskhinvali — Crisi & Primi Scontri Nov 1989)',
        note: 'Novembre 1989 (RSS Georgiana): dopo la richiesta dell’Ademon Nykhas di elevare lo status dell’Oblast’ autonoma, la marcia nazionalista georgiana su Tskhinvali (23 nov) provoca i primi scontri armati. Sovranità ancora URSS.',
        adminEntity: 'URSS — Oblast’ Autonoma dell’Ossezia del Sud (Crisi 1989)',
      };
    }
    if (step === 67) {
      return {
        ...parentRes,
        name: 'Ossezia del Sud (Tskhinvali — Autonomia Revocata 11 Dic 1990)',
        note: 'Settembre–Dicembre 1990: dopo la proclamazione unilaterale della Repubblica Sovietica dell’Ossezia del Sud (20 set), il parlamento georgiano guidato da Zviad Gamsakhurdia abolisce formalmente l’autonomia l’11 dicembre 1990. Sovranità formale ancora URSS.',
        adminEntity: 'URSS — RSS Georgiana (Autonomia Abolita Dic 1990)',
      };
    }
    return {
      ...parentRes,
      name: 'Ossezia del Sud — Tskhinvali & Java (Conflitto Attivo Dic 1991 · Georgia)',
      note: 'Gennaio–Dicembre 1991: dopo l’ingresso della Guardia Nazionale georgiana a Tskhinvali (gen 1991) la regione è teatro di assedio e combattimenti lungo tutta la linea montana (la tregua di Soči/Dagomys entrerà in vigore solo nel giu–lug 1992).',
      adminEntity: 'Repubblica di Georgia — Ossezia del Sud (Contesa Dic 1991)',
    };
  }

  // 4. SOV_ADM1_AZE_NKAO_LACHIN (NKAO: Stepanakert, Shusha, Hadrut + Distretto montano di Lachin)
  if (fidUpper === 'SOV_ADM1_AZE_NKAO_LACHIN') {
    if (step <= 63) {
      return {
        ...parentRes,
        name: "Oblast' Autonoma del Nagorno-Karabakh & Lachin (NKAO · Stepanakert / Shusha)",
        note: '1936–1986 (Altopiano del Karabakh — RSS Azera): enclave montuosa a maggioranza armena istituita nel 1923 (capoluogo Stepanakert, Shusha, Khojaly, Hadrut) separata dall’Armenia dal corridoio azero-curdo del distretto di Lachin; territorio distinto dalle pianure petrolifere del Caspio.',
        adminEntity: 'URSS — NKAO / Distretto di Lachin (RSS Azera)',
      };
    }
    if (step === 64) {
      return {
        ...parentRes,
        name: 'NKAO & Lachin (Stepanakert — RSS Azera · Petizioni Pre-Feb 1988)',
        note: 'Dicembre 1987 (Nagorno-Karabakh): crescente mobilitazione politica e petizioni armene a Mosca per il trasferimento dell’Oblast’ autonoma alla RSS Armena; nessuna rottura formale prima del voto del 20 febbraio 1988.',
        adminEntity: 'URSS — NKAO / Distretto di Lachin (RSS Azera)',
      };
    }
    if (step === 65) {
      return {
        ...parentRes,
        name: 'NKAO & Lachin (Crisi 1988 · Voto 20 Feb, Sumgait & Stato d’Emergenza MVD)',
        note: 'Febbraio–Dicembre 1988: il soviet del NKAO chiede il passaggio all’Armenia (20 feb), seguito dal pogrom di Sumgait (27–29 feb), scioperi generali e dispiegamento delle truppe interne MVD sovietiche per contenere la crisi interetnica.',
        adminEntity: 'URSS — NKAO sotto Controllo MVD (1988)',
      };
    }
    if (step === 66) {
      return {
        ...parentRes,
        name: 'NKAO & Lachin (Fine Comitato Speciale URSS 28 Nov & Voto 1° Dic 1989)',
        note: 'Gennaio–Dicembre 1989: Mosca amministra direttamente il NKAO tramite il Comitato Speciale (12 gen – 28 nov 1989). Dopo lo scioglimento del Comitato, il Soviet Supremo armeno vota la riunificazione simbolica (1° dic), respinta da Baku e Mosca.',
        adminEntity: 'URSS — RSS Azera / Crisi NKAO (Dic 1989)',
      };
    }
    if (step === 67) {
      return {
        ...parentRes,
        name: 'NKAO & Lachin (Stato d’Emergenza Sovietico · Gennaio Nero 1990)',
        note: '1990 (Nagorno-Karabakh & Lachin): dopo il pogrom di Baku e l’intervento militare sovietico (Gennaio Nero, 19–20 gen 1990), la regione resta in stato d’emergenza sotto presidio sovietico e azero (nessuna secessione effettiva).',
        adminEntity: 'URSS — Stato d’Emergenza (RSS Azera · 1990)',
      };
    }
    return {
      ...parentRes,
      name: 'Nagorno-Karabakh & Lachin (Autonomia Abolita 26 Nov · Shusha/Lachin Ancora AZE)',
      note: 'Settembre–Dicembre 1991: Baku abolisce formalmente l’autonomia del NKAO (26 nov); il 10 dic la popolazione armena vota il referendum d’indipendenza sotto bombardamenti su Stepanakert. Al 31 dic 1991 Shusha, Khojaly e l’intero corridoio di Lachin restano ancora sotto controllo AZE (aperti dall’Armenia solo nel mag 1992).',
      adminEntity: "Repubblica dell'Azerbaigian — NKAO Conteso (Dic 1991)",
    };
  }

  return parentRes;
}
