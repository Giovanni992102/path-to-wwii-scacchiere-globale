/**
 * Unica fonte di verità per il Sudafrica pre-Unione (1906–1909) e la continuità provinciale post-1910:
 *   - `SAF`            → Colonia del Capo (inclusi Bechuanaland Britannico 1895 e Griqualand East: Kokstad/Matatiele/Umzimkhulu)
 *   - `WALVIS_BAY`     → Exclave portuale della Colonia del Capo (1884–1910) sulla costa del Deutsch-Südwestafrika
 *   - `SAF_NATAL`      → Colonia di Natal (inclusi Zululand 1897 e Distretti Settentrionali Vryheid/Utrecht/Paulpietersburg/Pongola 1903)
 *   - `SAF_TRANSVAAL`  → Colonia del Transvaal (Letters Patent 6 dic 1906; governo responsabile Botha 4 mar 1907)
 *   - `SAF_ORANGE`     → Colonia del Fiume Orange (Letters Patent 5 giu 1907; governo responsabile Fischer 27 nov 1907)
 *
 * Geometrie derivate da `zaf_admin3.shp` (213 municipalità locali ufficiali) e ritagliate
 * topologicamente in modo watertight (scarto d'area 0,00000000 deg²) entro il perimetro originale di `SAF`.
 * Dal 31 maggio 1910 (`step !== 119..122`) tutte e 4 le entità ereditano integralmente il sovrano `SAF`
 * (Unione / Repubblica del Sudafrica) senza alcuna cucitura visibile sulla mappa.
 */

import type { ResolvedTerritory } from '../types';
import {
  STEP_DIC_1906,
  STEP_DIC_1907,
  STEP_DIC_1908,
  STEP_DIC_1909,
  STEP_DIC_1910,
} from './historySteps';

export const SAF_PRE_UNION_SPLIT_PARENTS: Record<string, string> = {
  SAF_NATAL: 'SAF',
  SAF_ORANGE: 'SAF',
  SAF_TRANSVAAL: 'SAF',
};

export const SAF_PRE_UNION_STEPS = new Set([
  STEP_DIC_1906,
  STEP_DIC_1907,
  STEP_DIC_1908,
  STEP_DIC_1909,
]);

export function isSafPreUnionColonyFeature(fid: string): boolean {
  return (
    fid === 'SAF' ||
    fid === 'SAF_NATAL' ||
    fid === 'SAF_ORANGE' ||
    fid === 'SAF_TRANSVAAL' ||
    fid === 'WALVIS_BAY'
  );
}

export function resolveSafPreUnion(
  fid: string,
  step: number,
  baseRes: ResolvedTerritory
): ResolvedTerritory | null {
  if (!SAF_PRE_UNION_STEPS.has(step)) return null;

  if (fid === 'WALVIS_BAY') {
    const ctx =
      step === STEP_DIC_1906
        ? '31 Dicembre 1906: Walvis Bay — exclave portuale e stazione navale della Colonia del Capo (annessa 1878, incorporata nel Capo 1884 · PM L. S. Jameson), incuneata sulla costa del Deutsch-Südwestafrika.'
        : step === STEP_DIC_1907
        ? '31 Dicembre 1907: Walvis Bay — exclave portuale della Colonia del Capo (Gov. Sir Walter Hely-Hutchinson · PM L. S. Jameson), circondata dall’Africa del Sud-Ovest Tedesca.'
        : step === STEP_DIC_1908
        ? '31 Dicembre 1908: Walvis Bay — exclave portuale della Colonia del Capo (PM John X. Merriman · Convenzione Nazionale aperta nell’ott 1908 · NESSUN South Africa Act fino al set 1909!).'
        : '31 Dicembre 1909: Walvis Bay — exclave portuale della Colonia del Capo (PM John X. Merriman · confluirà nell’Unione Sudafricana solo il 31 maggio 1910!).';
    return {
      ...baseRes,
      o: 'CAPE_COL',
      fac: 'Alleati',
      name: 'Walvis Bay (Exclave della Colonia del Capo)',
      adminEntity: 'Colonia del Capo — Exclave Portuale di Walvis Bay (Impero Britannico)',
      note: ctx,
      historicalContext: ctx,
    };
  }

  if (fid === 'SAF' || fid === 'HIST_XX_SOUTH_AFRICA') {
    const data: Record<number, { name: string; admin: string; note: string }> = {
      [STEP_DIC_1906]: {
        name: 'Colonia del Capo (Colony of the Cape of Good Hope)',
        admin: 'Impero Britannico — Colonia del Capo (Gov. W. Hely-Hutchinson · PM L. S. Jameson)',
        note: '31 Dicembre 1906: Colonia del Capo, colonia britannica con governo responsabile dal 1872 (Gov. Sir Walter Hely-Hutchinson · PM Leander Starr Jameson, Progressive Party · capitale Città del Capo). Include il Bechuanaland Britannico (Vryburg, Mafeking, Taung — annesso il 16 nov 1895), il Griqualand East (Kokstad/Mount Currie, Matatiele, Umzimkhulu) e l’exclave atlantica di Walvis Bay (1884).',
      },
      [STEP_DIC_1907]: {
        name: 'Colonia del Capo (Colony of the Cape of Good Hope)',
        admin: 'Impero Britannico — Colonia del Capo (Gov. W. Hely-Hutchinson · PM L. S. Jameson)',
        note: '31 Dicembre 1907: Colonia del Capo sotto il Primo Ministro Leander Starr Jameson (ultimo mese di mandato prima delle elezioni vinte dal South African Party di John X. Merriman nel feb 1908). Mantiene il franchise multirazziale censitario ("Cape Qualified Franchise").',
      },
      [STEP_DIC_1908]: {
        name: 'Colonia del Capo (Colony of the Cape of Good Hope)',
        admin: 'Impero Britannico — Colonia del Capo (Gov. W. Hely-Hutchinson · PM John X. Merriman)',
        note: '31 Dicembre 1908: Colonia del Capo guidata dal Primo Ministro John X. Merriman (in carica dal 3 feb 1908). Delegati del Capo siedono alla Convenzione Nazionale sudafricana (aperta a Durban il 12 ott 1908) per negoziare l’unificazione; NESSUN South Africa Act ancora approvato.',
      },
      [STEP_DIC_1909]: {
        name: 'Colonia del Capo (Pre-Unione 31 Mag 1910)',
        admin: 'Impero Britannico — Colonia del Capo (Gov. W. Hely-Hutchinson · PM John X. Merriman)',
        note: '31 Dicembre 1909: ultimi mesi della Colonia del Capo (PM John X. Merriman). Il South Africa Act è stato approvato dal Parlamento di Westminster il 20 settembre 1909, ma la fusione nella nuova Unione Sudafricana entrerà in vigore solo il 31 maggio 1910.',
      },
    };
    const d = data[step];
    return {
      ...baseRes,
      o: 'CAPE_COL',
      fac: 'Alleati',
      name: d.name,
      adminEntity: d.admin,
      note: d.note,
      historicalContext: d.note,
    };
  }

  if (fid === 'SAF_NATAL') {
    const data: Record<number, { name: string; admin: string; note: string }> = {
      [STEP_DIC_1906]: {
        name: 'Colonia di Natal (Colony of Natal)',
        admin: 'Impero Britannico — Colonia di Natal (Gov. H. E. McCallum · PM F. R. Moor)',
        note: '31 Dicembre 1906: Colonia di Natal, dotata di governo responsabile dal 1893 (Gov. Sir Henry E. McCallum · PM Frederick R. Moor, succeduto a C. J. Smythe il 28 nov 1906 · capitale Pietermaritzburg, porto Durban). Comprende lo Zululand (annesso nel 1897) e i Distretti Settentrionali di Vryheid, Utrecht, Paulpietersburg e Pongola (ceduti dal Transvaal nel 1903), mentre Kokstad e Umzimkhulu restano alla Colonia del Capo. La rivolta zulu di Bambatha è stata repressa nel luglio 1906.',
      },
      [STEP_DIC_1907]: {
        name: 'Colonia di Natal (Colony of Natal)',
        admin: 'Impero Britannico — Colonia di Natal (Gov. Sir Matthew Nathan · PM F. R. Moor)',
        note: '31 Dicembre 1907: Colonia di Natal (Gov. Sir Matthew Nathan, insediato il 2 set 1907 · PM Frederick R. Moor · Pietermaritzburg). Include Zululand e i Distretti Settentrionali del 1903 (Vryheid/Utrecht/Paulpietersburg/Pongola); forte tensione post-rivolta di Bambatha.',
      },
      [STEP_DIC_1908]: {
        name: 'Colonia di Natal (Colony of Natal)',
        admin: 'Impero Britannico — Colonia di Natal (Gov. Sir Matthew Nathan · PM F. R. Moor)',
        note: '31 Dicembre 1908: Colonia di Natal (Gov. Sir Matthew Nathan · PM Frederick R. Moor). Durban ospita da ottobre 1908 la prima sessione della Convenzione Nazionale sudafricana; tra le quattro colonie il Natal è la più diffidente verso la centralizzazione e propone un modello federale.',
      },
      [STEP_DIC_1909]: {
        name: 'Colonia di Natal (Pre-Unione 31 Mag 1910)',
        admin: 'Impero Britannico — Colonia di Natal (PM F. R. Moor · Referendum Unione 10 Giu 1909)',
        note: '31 Dicembre 1909: Colonia di Natal dopo il referendum favorevole all’Unione del 10 giugno 1909 (Gov. Sir Matthew Nathan ha lasciato la carica il 23 dic 1909 · PM Frederick R. Moor). Resterà colonia separata fino al 31 maggio 1910.',
      },
    };
    const d = data[step];
    return {
      ...baseRes,
      o: 'NATAL_COL',
      fac: 'Alleati',
      name: d.name,
      adminEntity: d.admin,
      note: d.note,
      historicalContext: d.note,
    };
  }

  if (fid === 'SAF_TRANSVAAL') {
    const data: Record<number, { name: string; admin: string; note: string }> = {
      [STEP_DIC_1906]: {
        name: 'Colonia del Transvaal (Transvaal Colony)',
        admin: 'Impero Britannico — Colonia del Transvaal (Gov. Earl of Selborne · Letters Patent 6 Dic 1906)',
        note: '31 Dicembre 1906: Colonia della Corona del Transvaal (ex Repubblica Sudafricana/ZAR, annessa nel 1900–1902 col Trattato di Vereeniging · Gov. William Palmer, II Conte di Selborne · capitale Pretoria). Le Letters Patent del 6 dicembre 1906 concedono il governo responsabile, ma le elezioni e il governo di Louis Botha (Het Volk) NON si sono ancora insediati (feb–mar 1907). I distretti di Vryheid, Utrecht e Paulpietersburg furono già ceduti al Natal nel 1903.',
      },
      [STEP_DIC_1907]: {
        name: 'Colonia del Transvaal (Transvaal Colony)',
        admin: 'Impero Britannico — Colonia del Transvaal (Gov. Earl of Selborne · PM Gen. Louis Botha)',
        note: '31 Dicembre 1907: Colonia del Transvaal con pieno governo responsabile sotto il Primo Ministro Gen. Louis Botha (Het Volk, insediato il 4 mar 1907 · affiancato da Jan Smuts · Gov. Conte di Selborne · Pretoria). Cuore minerario aureo del Witwatersrand (Johannesburg); priva dei Distretti Settentrionali ceduti al Natal nel 1903.',
      },
      [STEP_DIC_1908]: {
        name: 'Colonia del Transvaal (Transvaal Colony)',
        admin: 'Impero Britannico — Colonia del Transvaal (Gov. Earl of Selborne · PM Gen. Louis Botha)',
        note: '31 Dicembre 1908: Colonia del Transvaal (PM Gen. Louis Botha e Jan Smuts · Pretoria). Principale motore economico e demografico della Convenzione Nazionale (aperta a Durban il 12 ott 1908) per la creazione di uno Stato unitario sudafricano.',
      },
      [STEP_DIC_1909]: {
        name: 'Colonia del Transvaal (Pre-Unione 31 Mag 1910)',
        admin: 'Impero Britannico — Colonia del Transvaal (Gov. Earl of Selborne · PM Gen. Louis Botha)',
        note: '31 Dicembre 1909: ultimi mesi della Colonia del Transvaal (PM Gen. Louis Botha · Pretoria). Dopo il South Africa Act (20 set 1909), il Transvaal confluirà nell’Unione Sudafricana il 31 maggio 1910 e Pretoria diverrà sede esecutiva del nuovo Dominion.',
      },
    };
    const d = data[step];
    return {
      ...baseRes,
      o: 'TRANSVAAL',
      fac: 'Alleati',
      name: d.name,
      adminEntity: d.admin,
      note: d.note,
      historicalContext: d.note,
    };
  }

  if (fid === 'SAF_ORANGE') {
    const data: Record<number, { name: string; admin: string; note: string }> = {
      [STEP_DIC_1906]: {
        name: 'Colonia del Fiume Orange (Orange River Colony)',
        admin: 'Impero Britannico — Colonia della Corona (Gov. Earl of Selborne · Pre-Autogoverno 1907)',
        note: '31 Dicembre 1906: Colonia della Corona del Fiume Orange (ex Stato Libero d’Orange, annesso nel 1900–1902 col Trattato di Vereeniging · Gov. Conte di Selborne · Lt. Gov. Sir Hamilton Goold-Adams · capitale Bloemfontein). NESSUN governo responsabile fino alle Letters Patent del 5 giugno 1907 e all’insediamento di Abraham Fischer (27 nov 1907).',
      },
      [STEP_DIC_1907]: {
        name: 'Colonia del Fiume Orange (Orange River Colony)',
        admin: 'Impero Britannico — Colonia del Fiume Orange (Gov. H. Goold-Adams · PM A. Fischer)',
        note: '31 Dicembre 1907: Colonia del Fiume Orange appena dotata di governo responsabile (Letters Patent 5 giu 1907 · Gov. Sir Hamilton Goold-Adams · primo e unico PM Abraham Fischer, Orangia-Unie, insediato il 27 nov 1907 · capitale Bloemfontein).',
      },
      [STEP_DIC_1908]: {
        name: 'Colonia del Fiume Orange (Orange River Colony)',
        admin: 'Impero Britannico — Colonia del Fiume Orange (Gov. H. Goold-Adams · PM A. Fischer)',
        note: '31 Dicembre 1908: Colonia del Fiume Orange (Gov. Sir Hamilton Goold-Adams · PM Abraham Fischer · Bloemfontein). Partecipa attivamente alla Convenzione Nazionale sudafricana con i delegati boeri ed ex presidenti Steyn e Hertzog.',
      },
      [STEP_DIC_1909]: {
        name: 'Colonia del Fiume Orange (Pre-Unione 31 Mag 1910)',
        admin: 'Impero Britannico — Colonia del Fiume Orange (Gov. H. Goold-Adams · PM A. Fischer)',
        note: '31 Dicembre 1909: ultimi mesi della Colonia del Fiume Orange (PM Abraham Fischer · Bloemfontein). Con l’entrata in vigore del South Africa Act (31 mag 1910) riprenderà il nome storico di Provincia dello Stato Libero d’Orange e Bloemfontein diverrà capitale giudiziaria dell’Unione.',
      },
    };
    const d = data[step];
    return {
      ...baseRes,
      o: 'ORANGE_COL',
      fac: 'Alleati',
      name: d.name,
      adminEntity: d.admin,
      note: d.note,
      historicalContext: d.note,
    };
  }

  return null;
}

/**
 * Arricchisce e corregge anacronismi su `SAF` (Provincia del Capo), `SAF_NATAL`,
 * `SAF_ORANGE` e `SAF_TRANSVAAL` su tutti i 119 step post-Unione (1910–1999),
 * preservando rigorosamente `o`, `fac` e le parole chiave degli eventi sovrani di `SAF`.
 */
export function refineSafPostUnionProvince(
  fid: string,
  step: number,
  parentRes: ResolvedTerritory
): ResolvedTerritory {
  const provMeta: Record<string, { label: string; exLabel: string; capital: string; post1994: string; foundedNote: string }> = {
    SAF: {
      label: 'Provincia del Capo',
      exLabel: 'ex Provincia del Capo',
      capital: 'Città del Capo (sede legislativa)',
      post1994: 'Western Cape, Eastern Cape, Northern Cape e parte occidentale del North West',
      foundedNote: 'include Bechuanaland Britannico (Vryburg, Mafeking, Taung), Griqualand East (Kokstad, Matatiele, Umzimkhulu) ed exclave di Walvis Bay',
    },
    SAF_NATAL: {
      label: 'Provincia del Natal',
      exLabel: 'ex Provincia del Natal',
      capital: 'Pietermaritzburg (porto principale Durban)',
      post1994: 'KwaZulu-Natal (fusione con l’ex homeland KwaZulu)',
      foundedNote: 'include lo Zululand (1897) e i Distretti Settentrionali ceduti dal Transvaal nel 1903 (Vryheid, Utrecht, Paulpietersburg, Pongola)',
    },
    SAF_ORANGE: {
      label: "Provincia dello Stato Libero d'Orange",
      exLabel: "ex Stato Libero d'Orange",
      capital: 'Bloemfontein (sede giudiziaria)',
      post1994: 'Free State (ridenominata da Orange Free State nel giugno 1995)',
      foundedNote: 'riprende il nome storico di Stato Libero d’Orange dopo l’era coloniale dell’Orange River Colony (1902–1910)',
    },
    SAF_TRANSVAAL: {
      label: 'Provincia del Transvaal',
      exLabel: 'ex Provincia del Transvaal',
      capital: 'Pretoria (sede esecutiva · polo minerario Johannesburg)',
      post1994: 'Gauteng (ex PWV), Mpumalanga (ex Eastern Transvaal), Limpopo (ex Northern Transvaal) e North West orientale',
      foundedNote: 'motore aureo del Witwatersrand e sede del potere esecutivo dell’Unione a Pretoria',
    },
  };
  const pm = provMeta[fid];
  if (!pm) return parentRes;

  // 1. 31 Dicembre 1910 (STEP_DIC_1910 = 118): fondazione delle 4 province dell'Unione
  if (step === STEP_DIC_1910) {
    const note = `31 Dicembre 1910: ${pm.label}, provincia fondatrice dell'Unione Sudafricana (istituita il 31 maggio 1910 · capoluogo ${pm.capital} · PM Louis Botha · ${pm.foundedNote}).`;
    return {
      ...parentRes,
      name: `${pm.label} — Unione Sudafricana`,
      adminEntity: `Unione Sudafricana — ${pm.label} (31 Mag 1910 · PM Louis Botha · SAF_1910)`,
      note,
      historicalContext: note,
    };
  }

  // 2. 1911–1935 (step 86..117): sostituisce il leak bellico del 1939 con contesto storico esatto
  if (step >= 86 && step <= 117) {
    let eraName = 'Unione Sudafricana';
    let eraAdmin = `Unione Sudafricana — ${pm.label}`;
    let eraNote = '';

    if (step >= 115) {
      // 1911–1913
      eraAdmin = `Unione Sudafricana — ${pm.label} (PM Louis Botha · 1911–1913)`;
      eraNote = `1911–1913: ${pm.label} dell'Unione Sudafricana (PM Louis Botha · capoluogo ${pm.capital}). ${step === 115 ? 'Nel giugno 1913 entra in vigore il Natives Land Act, che restringe drasticamente la proprietà terriera africana.' : 'Consolidamento istituzionale post-Unione e sviluppo minerario-agricolo.'}`;
    } else if (step >= 103) {
      // 1914–1918 (WWI)
      eraName = 'Unione Sudafricana (Prima Guerra Mondiale)';
      eraAdmin = `Unione Sudafricana — ${pm.label} (PM Louis Botha · WWI)`;
      const reb =
        fid === 'SAF' || fid === 'SAF_ORANGE' || fid === 'SAF_TRANSVAAL'
          ? ' Nell’autunno 1914 scoppia la ribellione boera di Maritz (repressa entro feb 1915).'
          : ' I porti di Durban e Pietermaritzburg sostengono i convogli britannici nell’Oceano Indiano.';
      eraNote = `Prima Guerra Mondiale (1914–1918): ${pm.label} mobilitata a fianco dell'Impero Britannico (PM Louis Botha · campagna dell'Africa del Sud-Ovest Tedesca nel 1915 e spedizioni in Africa Orientale ed Europa).${step <= 114 ? reb : ''}`;
    } else if (step >= 100) {
      // 1919–1921
      eraAdmin = `Unione Sudafricana — ${pm.label} (PM Jan Smuts)`;
      eraNote = `1919–1921: ${pm.label} dell'Unione Sudafricana sotto il Primo Ministro Jan Smuts (succeduto a Louis Botha nell'agosto 1919). Il Sudafrica riceve il mandato di Classe C sull'ex Africa del Sud-Ovest Tedesca (1920).`;
    } else if (step >= 98) {
      // 1922–1923
      eraAdmin = `Unione Sudafricana — ${pm.label} (PM Jan Smuts)`;
      const specific =
        fid === 'SAF_TRANSVAAL'
          ? ' Nel marzo 1922 il Witwatersrand è scosso dalla Rivolta del Rand (Rand Revolt), repressa con la legge marziale.'
          : fid === 'SAF'
          ? ' Nel 1922 l’Atto n. 24 trasferisce provvisoriamente l’amministrazione civile di Walvis Bay al South West Africa pur preservandone la sovranità nella Provincia del Capo.'
          : '';
      eraNote = `1922–1923: ${pm.label} dell'Unione Sudafricana (PM Jan Smuts · capoluogo ${pm.capital}).${specific}`;
    } else if (step >= 91) {
      // 1924–1930
      eraAdmin = `Unione Sudafricana — ${pm.label} (PM J. B. M. Hertzog)`;
      const flagNote = step <= 93 ? ' Dal 31 maggio 1928 entra in vigore la nuova bandiera nazionale dell’Unione (SAF_1928).' : '';
      eraNote = `1924–1930: ${pm.label} dell'Unione Sudafricana sotto il governo "Pact" di J. B. M. Hertzog (National Party / Labour Party · capoluogo ${pm.capital}).${flagNote}`;
    } else {
      // 1931–1935
      eraAdmin = `Unione Sudafricana — ${pm.label} (PM J. B. M. Hertzog · Statuto di Westminster)`;
      eraNote = `1931–1935: ${pm.label} dell'Unione Sudafricana (PM J. B. M. Hertzog). Dopo lo Statuto di Westminster (11 dic 1931) e lo Status of the Union Act (1934), il Sudafrica consolida la piena sovranità legislativa nel Commonwealth.`;
    }
    return {
      ...parentRes,
      name: `${pm.label} — ${eraName}`,
      adminEntity: eraAdmin,
      note: eraNote,
      historicalContext: eraNote,
    };
  }

  // 3. 1994–1999 (step 71..76): le 4 vecchie province sono state sciolte il 27 aprile 1994
  if (step >= 71 && step <= 76) {
    const suffix = ` — ${pm.exLabel} → ${pm.post1994}`;
    const extraNote = ` [Suddivisione storica: il 27 aprile 1994 la ${pm.label} è stata ufficialmente abolita e riorganizzata in: ${pm.post1994}.]`;
    const baseNote = parentRes.note || '';
    const note = baseNote.includes('27 aprile 1994') ? baseNote : `${baseNote}${extraNote}`;
    return {
      ...parentRes,
      name: parentRes.name.includes(pm.exLabel) ? parentRes.name : `${parentRes.name}${suffix}`,
      adminEntity: parentRes.adminEntity
        ? `${parentRes.adminEntity} (${pm.exLabel})`
        : `Repubblica del Sudafrica (${pm.exLabel})`,
      note,
      historicalContext: note,
    };
  }

  // 4. 1936–1993 (step 0..70): conserva integralmente il testo storico padre + chiara identità provinciale
  const suffix = ` — ${pm.label}`;
  let note = parentRes.note || '';
  if (note.trim().length < 40) {
    if (step <= 3 || step === 77 || step === 78 || step === 79) {
      note = `1936–1939: ${pm.label} dell'Unione Sudafricana (PM J. B. M. Hertzog · capoluogo ${pm.capital}). Dominion neutrale del Commonwealth fino al 6 settembre 1939.`;
    } else if (step <= 18 || (step >= 80 && step <= 83)) {
      note = `Seconda Guerra Mondiale (1939–1945): ${pm.label} dell'Unione Sudafricana (PM Jan Smuts · capoluogo ${pm.capital}), mobilitata a fianco degli Alleati dal 6 settembre 1939.`;
    } else if (step <= 20 || step === 84 || step === 85) {
      note = `Dopoguerra (1945–1947): ${pm.label} dell'Unione Sudafricana (PM Jan Smuts · capoluogo ${pm.capital}).`;
    } else if (step <= 36) {
      note = `1948–1959: ${pm.label} dell'Unione Sudafricana in piena attuazione del sistema di Apartheid (National Party · Malan/Strijdom/Verwoerd · capoluogo ${pm.capital}).`;
    } else {
      note = `${pm.label} — ${parentRes.name} (capoluogo ${pm.capital}).`;
    }
  }
  if (step >= 55 && step <= 70 && (fid === 'SAF' || fid === 'SAF_NATAL')) {
    const egNote =
      fid === 'SAF'
        ? ' [Nota confini: dal 1° aprile 1978 il distretto di Mount Currie / Kokstad è passato dal Capo al Natal, mentre Umzimkhulu resta enclave della Provincia del Capo fino al 2006.]'
        : ' [Nota confini: dal 1° aprile 1978 il distretto di Mount Currie / Kokstad (ex Griqualand East, Capo) è incorporato nella Provincia del Natal; Umzimkhulu resta enclave del Capo.]';
    if (!note.includes('Mount Currie')) note = `${note}${egNote}`;
  } else if (step >= 54 && step <= 70 && fid === 'SAF' && !note.includes('Proclamazione R.202')) {
    note = `${note} [Dal 1° settembre 1977 Walvis Bay torna amministrativamente sotto la Provincia del Capo.]`;
  }
  const hasTag =
    parentRes.name.includes(pm.label) ||
    (fid === 'SAF_NATAL' && /\bNatal\b/.test(parentRes.name)) ||
    (fid === 'SAF_TRANSVAAL' && /\bTransvaal\b/.test(parentRes.name)) ||
    (fid === 'SAF_ORANGE' && /Orange/i.test(parentRes.name)) ||
    (fid === 'SAF' && /Capo/i.test(parentRes.name));
  return {
    ...parentRes,
    name: hasTag ? parentRes.name : `${parentRes.name}${suffix}`,
    adminEntity: parentRes.adminEntity
      ? (parentRes.adminEntity.includes(pm.label) ? parentRes.adminEntity : `${parentRes.adminEntity} · ${pm.label}`)
      : pm.label,
    note,
    historicalContext: note,
  };
}
