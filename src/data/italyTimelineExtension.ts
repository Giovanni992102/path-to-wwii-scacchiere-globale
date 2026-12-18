import { FactionType, ResolvedTerritory } from '../types';
import { ITALY_TIMELINE_NORTH, ItalyTimelineProfile } from './italyTimelineNorth';
import { ITALY_TIMELINE_CENTER_SOUTH } from './italyTimelineCenterSouth';
import { ITALY_TIMELINE_ISLANDS_SPECIALS } from './italyTimelineIslandsSpecials';
import { getItalyCanonicalPostwarTitle, resolveItalyPostwarStep } from './italyPostwarTimeline';

const ALL_ITALY_PROFILES: Record<string, ItalyTimelineProfile> = {
  ...ITALY_TIMELINE_NORTH,
  ...ITALY_TIMELINE_CENTER_SOUTH,
  ...ITALY_TIMELINE_ISLANDS_SPECIALS,
};

/** Legacy NUTS 2006/2010 and alternate ID mappings to canonical IT_PROVINCES_META keys */
const NUTS_ALIAS_TO_CANONICAL: Record<string, string> = {
  ITG25: 'ITG2D',
  ITG26: 'ITG2E',
  ITG27: 'ITG2F',
  ITG28: 'ITG2G',
  ITF41: 'ITF46',
  ITF42: 'ITF47',
  ITH1: 'ITH10',
  ITH2: 'ITH20',
};

export function normalizeItalyCanonicalId(cleanId: string, normName: string): string {
  const upper = (cleanId || '').toUpperCase().trim();
  // Guard: legacy Test 100 calls { NUTS_ID: 'ITH37', NAME: 'Belluno' }, whereas NUTS-2021 ITH37 is Rovigo.
  if (upper === 'ITH37' && normName.includes('belluno')) return 'ITH33';
  if (NUTS_ALIAS_TO_CANONICAL[upper]) return NUTS_ALIAS_TO_CANONICAL[upper];
  return upper;
}

export function getItalyProfile(canonId: string): ItalyTimelineProfile | undefined {
  return ALL_ITALY_PROFILES[canonId];
}

function makeItResult(
  o: string,
  name: string,
  note: string,
  fac: FactionType,
  adminEntity: string
): ResolvedTerritory {
  return { o, name, note, fac, adminEntity };
}

/**
 * Resolves metropolitan NUTS-3 Italian provinces for Steps 9-19 (DIC 1941 -> SET 1947)
 * using per-province geostorical profiles combined with exact date sovereignty.
 */
export function resolveItalyExtendedStep(
  rawCleanId: string,
  rawName: string,
  normName: string,
  provBaseName: string,
  s: number
): ResolvedTerritory | null {
  const canonId = normalizeItalyCanonicalId(rawCleanId, normName);
  const profile = ALL_ITALY_PROFILES[canonId];
  const baseTitle = provBaseName || rawName || 'Provincia Italiana';

  if (s >= 62) {
    const isSigonellaSector = canonId === 'ITG17' || canonId === 'ITG19' || normName.includes('catania') || normName.includes('siracusa');
    const isRomeCapital = canonId === 'ITI43' || normName.includes('roma');
    const isValDiStava = canonId === 'ITH20' || normName.includes('trento');
    const title85 = isSigonellaSector
      ? `${baseTitle} — Crisi di Sigonella ITA–USA (10–11 Ott 1985)`
      : isRomeCapital
      ? 'Roma — Repubblica Italiana (Pres. Francesco Cossiga · 3 Lug 1985)'
      : isValDiStava
      ? `${baseTitle} — Repubblica Italiana (Tragedia della Val di Stava · 19 Lug 1985)`
      : `${baseTitle} — Repubblica Italiana (Pres. Cossiga · Gov. Craxi 1985)`;
    const note85 = isSigonellaSector
      ? `10–11 Ottobre 1985 (${baseTitle} / Base Aeronavale di Sigonella): dopo il dirottamento del transatlantico Achille Lauro e l'intercettazione USA dell'aereo egiziano con Abul Abbas, i Carabinieri e la VAM dell'Aeronautica Militare difendono la giurisdizione sovrana italiana fronteggiando la Delta Force statunitense sulla pista di Sigonella.`
      : isRomeCapital
      ? `3 Luglio / Ottobre 1985 (Roma — Repubblica Italiana): eletto il 24 giugno con amplissima maggioranza parlamentare, Francesco Cossiga giura come ottavo Presidente della Repubblica (3 luglio) subentrando a Sandro Pertini; il governo Craxi rivendica la sovranità italiana nella crisi di Sigonella (10–11 ott) e guida il Vertice CEE di Milano (giu).`
      : isValDiStava
      ? `19 Luglio 1985 (Provincia Autonoma di Trento — Val di Stava): il crollo dei bacini di decantazione della miniera di Prestavel presso Tesero travolge Stava causando 268 vittime.`
      : `31 Dicembre 1985 (Repubblica Italiana — ${baseTitle}): sotto la Presidenza di Francesco Cossiga (3 lug) e il governo Craxi, l'Italia partecipa all'Europa dei Dieci (Vertice CEE di Milano, pre-ingresso Spagna/Portogallo 1986) e affronta la crisi di Sigonella (10–11 ott).`;
    return makeItResult(
      'ITA',
      title85,
      note85,
      'Alleati',
      `Repubblica Italiana — Pres. Francesco Cossiga · Pres. Cons. Bettino Craxi (${baseTitle} · 1985)`
    );
  }

  if (s >= 9 && s <= 11) {
    const phaseTag =
      s === 9
        ? 'Dicembre 1941 — Economia di guerra e dichiarazione agli USA'
        : s === 10
        ? 'Agosto 1942 — Campagne estive dell\'Asse e fronte interno'
        : 'Novembre 1942 — Svolta strategica, area bombing & Operazione Anton';
    const note = profile
      ? `${phaseTag}: ${profile.w41_42}`
      : `${phaseTag}: mobilitazione totale della provincia di ${baseTitle} nello sforzo bellico del Regno d'Italia.`;
    return makeItResult(
      'ITA',
      s === 11 ? `${baseTitle} (Regno d'Italia — Crisi Nov. 1942)` : `${baseTitle} (Regno d'Italia)`,
      note,
      'Asse',
      `Regno d'Italia — Prefettura di ${baseTitle}`
    );
  }

  if (s === 12) {
    // Sicilia: Quadrilatero nord-orientale all'Asse vs Zona Alleata AMGOT
    const isNonSicily = /^(ITC|ITD|ITE|ITH|ITI|ITF|ITG2)/i.test(canonId) || (canonId.startsWith('IT') && !canonId.startsWith('ITG1'));
    const isWordEnna = /(?:^|[\s_—\-,.])enna(?:$|[\s_—\-,.])/.test(normName);

    if (canonId === 'ITG13' || (!isNonSicily && normName.includes('messina'))) {
      return makeItResult(
        'ITA',
        'Messina e Stretto (Quadrilatero Difensivo dell\'Etna — Presidio Asse)',
        profile ? `${profile.l43} Presidio italo-tedesco trincerato a difesa dello Stretto di Messina.` : 'Presidio italo-tedesco dello Stretto di Messina.',
        'Asse',
        "Regno d'Italia — Presidio dello Stretto di Messina (6ª Armata / XIV. Panzerkorps)"
      );
    }
    if (canonId === 'ITG17' || (!isNonSicily && normName.includes('catania'))) {
      return makeItResult(
        'ITA',
        'Catania e Pendici dell\'Etna (Linea Difensiva dell\'Asse — Hermann Göring & Livorno)',
        profile ? `${profile.l43} Fronte italo-tedesco attestato a sud di Catania e sull'Etna contro l'8ª Armata.` : 'Fronte dell\'Etna.',
        'Asse',
        "Regno d'Italia — Fronte dell'Etna (XIV. Panzerkorps / Divisione Hermann Göring)"
      );
    }
    if (canonId === 'ITG12' || (!isNonSicily && normName.includes('palermo'))) {
      return makeItResult(
        'USA',
        'Palermo (Liberata dalla 7ª Armata USA di Patton, 22 Luglio 1943)',
        profile?.l43 || 'Il 22 luglio 1943 la 7ª Armata USA libera Palermo (AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — 7th U.S. Army (Lt. Gen. George S. Patton)'
      );
    }
    if (canonId === 'ITG11' || (!isNonSicily && (normName.includes('trapani') || normName.includes('pantelleria')))) {
      return makeItResult(
        'USA',
        'Trapani e Pantelleria (Liberata dalla 7ª Armata USA — Operazione Husky)',
        profile?.l43 || 'Sicilia occidentale liberata dalle forze americane di Patton (AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — 7th U.S. Army'
      );
    }
    if (canonId === 'ITG14' || (!isNonSicily && (normName.includes('agrigento') || normName.includes('girgenti') || normName.includes('lampedusa') || normName.includes('licata')))) {
      return makeItResult(
        'USA',
        'Agrigento e Licata (Liberata dalla 7ª Armata USA — Joss Force)',
        profile?.l43 || 'Sbarco USA a Licata (10 luglio 1943) e liberazione di Agrigento (AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — 7th U.S. Army'
      );
    }
    if (canonId === 'ITG15' || (!isNonSicily && (normName.includes('caltanissetta') || normName.includes('gela')))) {
      return makeItResult(
        'USA',
        'Caltanissetta e Gela (Liberata dalla 7ª Armata USA — Dime Force)',
        profile?.l43 || 'Respinto a Gela il contrattacco dell\'Asse, la 1ª Divisione USA libera Caltanissetta (AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — 7th U.S. Army'
      );
    }
    if (canonId === 'ITG16' || (!isNonSicily && (isWordEnna || normName.includes('castrogiovanni') || normName.includes('provincia di enna')) && !normName.includes('ravenna'))) {
      return makeItResult(
        'USA',
        'Enna (Cuore della Sicilia Liberata — 1ª Divisione Canadese & USA)',
        profile?.l43 || 'Conquista di Enna ad opera di truppe canadesi e USA (AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — 15th Army Group'
      );
    }
    if (canonId === 'ITG19' || (!isNonSicily && (normName.includes('siracusa') || normName.includes('syracuse') || normName.includes('augusta')))) {
      return makeItResult(
        'UK',
        'Siracusa e Augusta (Presa dall\'8ª Armata Britannica di Montgomery)',
        profile?.l43 || 'Cattura britannica di Siracusa ed Augusta (10-13 luglio 1943, AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — British Eighth Army (General Bernard Montgomery)'
      );
    }
    if (canonId === 'ITG18' || (!isNonSicily && (normName.includes('ragusa') || normName.includes('comiso') || normName.includes('modica')))) {
      return makeItResult(
        'UK',
        'Ragusa e Modica (Liberata dall\'8ª Armata Britannica — XXX Corps)',
        profile?.l43 || 'Sbarco a Pachino e cattura degli aeroporti di Comiso nell\'altopiano ibleo (AMGOT).',
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — British Eighth Army (XXX Corps)'
      );
    }

    return makeItResult(
      'ITA',
      `${baseTitle} (Governo Badoglio — "La guerra continua")`,
      `${profile?.l43 || `Luglio 1943 in ${baseTitle}.`} Dopo la sfiducia del Gran Consiglio e l'arresto di Mussolini (25 luglio), il governo Badoglio mantiene formalmente l'alleanza con l'Asse mentre tratta in segreto con gli Alleati.`,
      'Asse',
      `Regno d'Italia — Governo Militare del Maresciallo Pietro Badoglio (${baseTitle})`
    );
  }

  // Territory classifications for Steps 13..19
  const isOzav =
    canonId === 'ITH10' ||
    canonId === 'ITH20' ||
    canonId === 'ITH33' ||
    normName.includes('bolzano') ||
    normName.includes('bozen') ||
    normName.includes('trento') ||
    normName.includes('trient') ||
    normName.includes('belluno');

  const isOzak =
    canonId === 'ITH41' ||
    canonId === 'ITH42' ||
    canonId === 'ITH43' ||
    canonId === 'ITH44' ||
    canonId.startsWith('ITH4') ||
    normName.includes('trieste') ||
    normName.includes('gorizia') ||
    normName.includes('udine') ||
    normName.includes('pordenone') ||
    normName.includes('friuli');

  if (s >= 19) {
    if (canonId === 'ITH44' || normName.includes('trieste')) {
      if (s >= 52) {
        const inForce = s >= 54;
        return makeItResult(
          'ITA',
          inForce
            ? 'Trieste — Repubblica Italiana (Trattato di Osimo in Vigore · Regione FVG)'
            : 'Trieste — Repubblica Italiana (Trattato di Osimo 10 Nov 1975 · Regione FVG)',
          inForce
            ? '3 Aprile 1977 (Entrata in Vigore del Trattato di Osimo): scambiate a Belgrado le ratifiche del Trattato di Osimo del 10 novembre 1975 tra Italia e SFRJ, che chiude definitivamente la questione di Trieste estinguendo ogni residuo titolo sul TLT e istituendo la prevista zona franca industriale sul Carso.'
            : '10 Novembre 1975 (Trattato di Osimo — Vigente al 31 Dicembre 1975/1976 in attesa di ratifica): Italia e Jugoslavia (SFRJ) siglano ad Osimo l\'accordo definitivo sui confini dell\'ex Territorio Libero di Trieste, confermando la piena sovranità italiana sulla città e provincia di Trieste nella Regione Autonoma Friuli-Venezia Giulia.',
          'Alleati',
          inForce
            ? 'Repubblica Italiana — Regione Autonoma Friuli-Venezia Giulia (Trattato di Osimo in Vigore)'
            : 'Repubblica Italiana — Regione Autonoma Friuli-Venezia Giulia (Trattato di Osimo, 10 Nov 1975)'
        );
      }
      if (s >= 40) {
        return makeItResult(
          'ITA',
          'Trieste — Repubblica Italiana (Regione Autonoma Friuli-Venezia Giulia · Statuto 1963/64)',
          'Legge Costituzionale 31 gennaio 1963 n. 1 ed elezioni regionali del maggio 1964: Trieste diviene capoluogo della nuova Regione Autonoma a Statuto Speciale Friuli-Venezia Giulia, superando l\'amministrazione transitoria del Commissariato Generale del Governo istituito nel 1954.',
          'Alleati',
          'Repubblica Italiana — Regione Autonoma Friuli-Venezia Giulia (dal 1963/64)'
        );
      }
      if (s >= 31) {
        return makeItResult(
          'ITA',
          'Trieste — Repubblica Italiana (Memorandum di Londra del 5/26 Ottobre 1954 · Fine Zona A del TLT)',
          "31 Dicembre 1954 (100% Repubblica Italiana): con il Memorandum d'Intesa di Londra del 5 ottobre 1954, eseguito il 26 ottobre 1954, il Territorio Libero di Trieste (TLT) cessa definitivamente di esistere. Le truppe TRUST/BETFOR sgomberano e l'Italia reintegra sotto amministrazione civile l'intera Zona A (Trieste, Duino-Aurisina, Sgonico, Monrupino, San Dorligo della Valle e Muggia, salvo la lieve rettifica meridionale di Crevatini, Plavje, Osp e Spodnje Škofije ceduta alla Jugoslavia).",
          'Alleati',
          'Repubblica Italiana — Commissariato Generale del Governo per il Territorio di Trieste (dal 26 Ott 1954)'
        );
      }
      if (s >= 30) {
        return makeItResult(
          'AMG',
          'Territorio Libero di Trieste — Zona A (AMG-FTT · Crisi dell\'8 Ottobre & Moti del 4–6 Novembre 1953 · TLT Ancora Attivo)',
          "31 Dicembre 1953 (TLT Formalmente Attivo — Nessuna Annessione Formale prima del Memorandum di Londra del 5 Ottobre 1954): l'8 ottobre 1953 Stati Uniti e Regno Unito annunciano con dichiarazione bipartita l'intenzione di ritirare le forze TRUST/BETFOR e trasferire all'Italia l'amministrazione civile della Zona A, scatenando dure contromisure militari jugoslave al confine e i tragici moti tricolori di Trieste (4–6 novembre 1953, 6 morti). Al 31 dicembre 1953 tuttavia il Governo Militare Alleato (AMG-FTT — Magg. Gen. Sir John Winterton) esercita ancora piena autorità sulla Zona A.",
          'Alleati',
          'Allied Military Government — Free Territory of Trieste (Maj. Gen. Sir John Winterton · TRUST & BETFOR · Crisi Ott–Nov 1953)'
        );
      }
      const tltNote =
        s >= 26
          ? '1950–1952: integrata nella lira e beneficiaria del Piano Marshall (ERP), la Zona A del TLT amministrata dall\'AMG-FTT conosce la ripresa dei cantieri di San Marco e delle Assicurazioni Generali mentre falliscono i tentativi diplomatici di risolvere il nodo confinario con Belgrado prima delle elezioni comunali del maggio 1952.'
          : s >= 21
          ? 'Primo semestre 1948: accordi finanziari italo-alleati del 9 marzo (piena integrazione della Lira italiana nella Zona A) e Dichiarazione Tripartita anglo-franco-americana del 20 marzo 1948 per la restituzione dell\'intero TLT all\'Italia, respinta da URSS e Jugoslavia. Trieste entra nel Piano Marshall (ERP), mentre le elezioni italiane di aprile e la rottura Tito–Stalin del 28 giugno 1948 spaccano i comunisti giuliani; le truppe TRUST (USA, Gen. William M. Hoge) e BETFOR (UK) presidiano il confine della Zona A.'
          : s === 20
          ? 'Dicembre 1947: il blocco al Consiglio di Sicurezza ONU sulla nomina del Governatore impedisce l\'attuazione dello Statuto Permanente (Allegato VI). Resta in vigore il Regime Provvisorio (Allegato VII) con la Zona A amministrata dall\'AMG-FTT (Magg. Gen. Sir Terence Airey, reparti TRUST e BETFOR) mentre affluiscono migliaia di esuli dall\'Istria e dalla Zona B.'
          : profile?.post45_47 || 'Trattato di Pace di Parigi (15 settembre 1947): istituzione del TLT/FTT in Regime Provvisorio (Allegato VII); Zona A amministrata dall\'AMG-FTT.';
      return makeItResult(
        'AMG',
        s >= 26
          ? 'Territorio Libero di Trieste — Zona A (AMG-FTT · Piano Marshall & Stallo 1950–52)'
          : s >= 21
          ? 'Territorio Libero di Trieste — Zona A (AMG-FTT · Dichiarazione Tripartita 1948)'
          : 'Territorio Libero di Trieste — Zona A (AMG-FTT)',
        tltNote,
        'Alleati',
        s >= 21
          ? 'Allied Military Government — Free Territory of Trieste (Maj. Gen. Terence Airey · TRUST & BETFOR)'
          : 'Allied Military Government — Free Territory of Trieste (Maj. Gen. Terence Airey)'
      );
    }
    if (canonId === 'ITH43' || normName.includes('gorizia')) {
      if (s >= 52) {
        const inForce = s >= 54;
        return makeItResult(
          'ITA',
          inForce
            ? 'Gorizia — Repubblica Italiana (Trattato di Osimo in Vigore · Regione FVG)'
            : 'Gorizia — Repubblica Italiana (Trattato di Osimo 1975 · Regione FVG)',
          inForce
            ? 'Entrata in vigore del Trattato di Osimo (3 aprile 1977): conferma definitiva dei confini orientali e avvio dei lavori per il corridoio stradale transfrontaliero sul Monte Sabotino tra Gorizia e il Collio sloveno.'
            : 'Trattato di Osimo (10 novembre 1975): conferma il tracciato confinario italo-jugoslavo di Gorizia–Nova Gorica e disciplina le servitù idriche sull\'Isonzo e i collegamenti viari sul Monte Sabotino.',
          'Alleati',
          'Repubblica Italiana — Regione Autonoma Friuli-Venezia Giulia (Gorizia)'
        );
      }
      if (s >= 40) {
        return makeItResult(
          'ITA',
          'Gorizia — Repubblica Italiana (Regione Autonoma Friuli-Venezia Giulia)',
          'Costituzione della Regione Autonoma Friuli-Venezia Giulia (L. Cost. 1/1963, attuata nel 1964): Gorizia integra la propria zona franca industriale nella cooperazione frontaliera con la RS di Slovenia (SFRJ).',
          'Alleati',
          'Repubblica Italiana — Regione Autonoma Friuli-Venezia Giulia (Gorizia)'
        );
      }
      return makeItResult(
        'ITA',
        s >= 29
          ? 'Gorizia (Repubblica Italiana — Zona Franca & Ricostruzione 1952–54)'
          : s >= 21
          ? 'Gorizia (Repubblica Italiana — Confine Orientale & Zona Franca)'
          : 'Gorizia (Repubblica Italiana — Confine Orientale 1947)',
        s >= 29
          ? '1952–1954: beneficiaria dello status di zona franca (1948–49) e sede d\'accoglienza per migliaia di esuli giuliani, Gorizia vive la distensione sul confine orientale sancita dal Memorandum di Londra dell\'ottobre 1954 che restituisce Trieste all\'Italia.'
          : s >= 21
          ? 'Giugno 1948: la Provincia di Gorizia presidia il nuovo confine orientale italiano ("muretto di Gorizia" lungo piazza Transalpina) di fronte alla Jugoslavia espulsa dal Cominform (28 giugno 1948), fungendo da retrovia della Repubblica Italiana verso la Zona A del TLT.'
          : profile?.post45_47 || 'Trattato di Pace di Parigi: Gorizia torna all\'Italia cedendo i sobborghi orientali verso Nova Gorica.',
        'Alleati',
        'Repubblica Italiana — Prefettura di Gorizia'
      );
    }
    const pw = resolveItalyPostwarStep(canonId, baseTitle, profile, s);
    return makeItResult('ITA', pw.name, pw.note, 'Alleati', pw.adminEntity);
  }

  if (s === 18) {
    if (canonId === 'ITH44' || canonId === 'ITH43' || normName.includes('trieste') || normName.includes('gorizia')) {
      const isTs = canonId === 'ITH44' || normName.includes('trieste');
      return makeItResult(
        'AMG',
        `${isTs ? 'Trieste' : 'Gorizia'} (Zona A Linea Morgan — Governo Militare Alleato AMG)`,
        profile?.post45_47 || 'Accordi di Belgrado (9 giugno 1945) e di Duino (20 giugno 1945): Zona A della Venezia Giulia sotto Governo Militare Alleato (AMG-VG).',
        'Alleati',
        'Allied Military Government (AMG Venezia Giulia)'
      );
    }
    const title18 = getItalyCanonicalPostwarTitle(canonId, baseTitle, s);
    return makeItResult(
      'ITA',
      `${title18} (Regno d'Italia Liberato — Governo Parri)`,
      `${profile?.post45_47 || `Settembre 1945 in ${title18}.`} Regno d'Italia unito e liberato sotto la Luogotenenza di Umberto II e il Governo di Unità Nazionale di Ferruccio Parri.`,
      'Alleati',
      `Regno d'Italia — Prefettura di ${title18}`
    );
  }

  // OZAV & OZAK for Steps 13..17
  if (s >= 13 && s <= 17 && isOzav) {
    const pName =
      canonId === 'ITH10' || normName.includes('bolzano') || normName.includes('bozen')
        ? 'Bolzano / Bozen'
        : canonId === 'ITH20' || normName.includes('trento') || normName.includes('trient')
        ? 'Trento'
        : 'Belluno';
    const note =
      s === 13
        ? `Franz Hofer — Commissario Supremo del Reich: ${profile?.sep43 || `annessione de facto di ${pName} all'Operationszone Alpenvorland (OZAV).`}`
        : s === 17
        ? `${profile?.apr45 || `Fine aprile 1945: ultimi giorni dell'OZAV a ${pName}.`} (Franz Hofer — OZAV)`
        : `${profile?.w44 || `1944: regime di annessione di fatto nell'OZAV a ${pName}.`} (Commissario Supremo Franz Hofer)`;
    return makeItResult(
      'OZAV',
      `${pName} (Operationszone Alpenvorland — Annessione de facto al Terzo Reich)`,
      note,
      'Asse',
      'Operationszone Alpenvorland (Gauleiter Franz Hofer — Bozen / Innsbruck)'
    );
  }

  if (s >= 13 && s <= 17 && isOzak) {
    const isTs = canonId === 'ITH44' || normName.includes('trieste');
    if (s === 17 && isTs) {
      return makeItResult(
        'ITA',
        'Trieste (Insurrezione del CLN — Aprile 1945)',
        profile?.apr45 || '30 aprile 1945: insurrezione armata del CLN di Trieste contro il presidio tedesco.',
        'Alleati',
        'Comitato di Liberazione Nazionale della Venezia Giulia'
      );
    }
    const pName = isTs
      ? 'Trieste'
      : canonId === 'ITH43' || normName.includes('gorizia')
      ? 'Gorizia'
      : canonId === 'ITH41' || normName.includes('pordenone')
      ? 'Pordenone (Friuli Occidentale)'
      : 'Udine / Litorale Adriatico';
    const note =
      s === 13
        ? `Gauleiter Friedrich Rainer — Commissario Supremo OZAK: ${profile?.sep43 || `distacco dalla RSI e annessione di fatto di ${pName} al Litorale Adriatico.`}`
        : s === 17
        ? `${profile?.apr45 || `Fine aprile 1945: crollo dell'OZAK a ${pName}.`} (Friedrich Rainer)`
        : `${profile?.w44 || `1944: repressione tedesca nell'OZAK a ${pName}.`} (Gauleiter Friedrich Rainer)`;
    return makeItResult(
      'OZAK',
      `${pName} (Operationszone Adriatisches Küstenland — Annessione de facto al Terzo Reich)`,
      note,
      'Asse',
      'Operationszone Adriatisches Küstenland (Gauleiter Friedrich Rainer — Trieste / Klagenfurt)'
    );
  }

  // Step 17: Aprile 1945 — Insurrezione CLNAI nel Nord vs Consolidamento/CIL nel Centro-Sud
  if (s === 17) {
    const isAlreadyLiberatedSouthCenter =
      canonId.startsWith('ITG') ||
      canonId.startsWith('ITF') ||
      canonId.startsWith('ITI') ||
      canonId === 'ITH57' ||
      canonId === 'ITH58' ||
      canonId === 'ITH59';
    if (canonId === 'ITI11' || (normName.includes('massa') && !normName.includes('macerata'))) {
      return makeItResult(
        'ITA',
        'Massa-Carrara (Liberata — Sfondamento 25 Aprile / 10 Aprile 1945)',
        profile?.apr45 || 'Aprile 1945: liberazione di Massa-Carrara sulla Linea Gotica occidentale.',
        'Alleati',
        "Regno d'Italia / Comitato di Liberazione Nazionale (CLN Apuano)"
      );
    }
    if (isAlreadyLiberatedSouthCenter) {
      return makeItResult(
        'ITA',
        `${baseTitle} (Italia Liberata — Primavera 1945 & Gruppi di Combattimento)`,
        profile?.apr45 || `Aprile 1945: la provincia di ${baseTitle} sostiene la ricostruzione civile e i Gruppi di Combattimento del Regio Esercito.`,
        'Alleati',
        `Regno d'Italia — Prefettura di ${baseTitle} (Governo Bonomi)`
      );
    }
    return makeItResult(
      'ITA',
      `${baseTitle} (Insurrezione del 25 Aprile — Liberazione CLNAI)`,
      profile?.apr45 || '25 aprile 1945: insurrezione nazionale del CLNAI e sfondamento alleato nella Pianura Padana.',
      'Alleati',
      `Regno d'Italia / Comitato di Liberazione Nazionale Alta Italia (CLNAI — ${baseTitle})`
    );
  }

  // Step 16: Dicembre 1944 — Senio & Gotica
  if (s === 16) {
    const isMassa = canonId === 'ITI11' || (normName.includes('massa') && !normName.includes('macerata'));
    const isLibRomagna =
      canonId === 'ITH57' ||
      canonId === 'ITH58' ||
      canonId === 'ITH59' ||
      normName.includes('ravenna') ||
      normName.includes('forli') ||
      normName.includes('cesena') ||
      normName.includes('rimini');
    const isSouthCenter16 =
      canonId.startsWith('ITG') ||
      canonId.startsWith('ITF') ||
      canonId.startsWith('ITI4') ||
      canonId.startsWith('ITI2') ||
      canonId.startsWith('ITI3') ||
      (canonId.startsWith('ITI1') && !isMassa) ||
      isLibRomagna ||
      normName.includes('roma') ||
      normName.includes('firenze') ||
      normName.includes('pesaro');

    if (isSouthCenter16 && !isMassa) {
      const senioTag = canonId === 'ITH57' || normName.includes('ravenna') ? ' (Fiume Senio)' : '';
      return makeItResult(
        'ITA',
        `${baseTitle} (Italia Liberata — Fronte sul Fiume Senio)`,
        `${profile?.w44 || `Dicembre 1944: provincia di ${baseTitle} liberata a sud del fronte del Senio${senioTag}.`}`,
        'Alleati',
        `Regno d'Italia — Governo Bonomi / Allied Control Commission (${baseTitle})`
      );
    }
    return makeItResult(
      'RSI',
      `${baseTitle} (Repubblica Sociale Italiana — Linea Gotica)`,
      profile?.w44 || `Dicembre 1944: provincia di ${baseTitle} sotto occupazione Wehrmacht/RSI a nord della Linea Gotica.`,
      'Asse',
      `Repubblica Sociale Italiana / Wehrmacht Heeresgruppe C (${baseTitle})`
    );
  }

  // Step 15: Agosto 1944 — Linea Gotica & Firenze / Ancona / Livorno / Siena
  if (s === 15) {
    const isMassa15 = canonId === 'ITI11' || (normName.includes('massa') && !normName.includes('macerata'));
    const isPesaro15 = canonId === 'ITI31' || normName.includes('pesaro');
    if (isMassa15) {
      return makeItResult(
        'RSI',
        'Massa-Carrara (Linea Gotica — Bastione Occidentale Wehrmacht & RSI)',
        profile?.w44 || 'Agosto 1944: bastione tirrenico della Linea Gotica tra Alpi Apuane e mare.',
        'Asse',
        'Repubblica Sociale Italiana / Wehrmacht 14. Armee (Linea Gotica)'
      );
    }
    if (isPesaro15) {
      return makeItResult(
        'RSI',
        'Pesaro e Urbino (Linea Gotica — Offensiva Alleata Imminente)',
        `${profile?.w44 || 'Agosto 1944: settore adriatico della Linea Gotica alla vigilia dell\'Operazione Olive.'} (Operazione Olive scattata il 25 agosto 1944).`,
        'Asse',
        'Repubblica Sociale Italiana / Wehrmacht 10. Armee (Linea Gotica)'
      );
    }
    if (canonId === 'ITI14' || normName.includes('firenze') || normName.includes('florence')) {
      return makeItResult(
        'ITA',
        'Firenze (Liberazione di Firenze — Insurrezione CTLN, Agosto 1944)',
        profile?.w44 || '11 agosto 1944: insurrezione del CTLN e brigate partigiane insieme all\'8ª Armata Britannica.',
        'Alleati',
        'Regno d\'Italia — Comitato Toscano di Liberazione Nazionale (CTLN)'
      );
    }
    if (canonId === 'ITI32' || normName.includes('ancona')) {
      return makeItResult(
        'ITA',
        'Ancona (Liberata dal 2° Corpo Polacco — Gen. Anders)',
        profile?.w44 || '18 luglio 1944: il 2° Corpo Polacco di Anders libera Ancona.',
        'Alleati',
        "Regno d'Italia / 2° Corpo Polacco (Gen. Władysław Anders)"
      );
    }
    // Note: Lucca (ITI12), Pistoia (ITI13), Prato (ITI15) fell in early September 1944, so on 1944-08-31 they are still RSI on the Gothic approach.
    const isLiberated15 =
      canonId.startsWith('ITG') ||
      canonId.startsWith('ITF') ||
      canonId.startsWith('ITI4') ||
      canonId.startsWith('ITI2') ||
      canonId === 'ITI33' ||
      canonId === 'ITI34' ||
      canonId === 'ITI35' ||
      canonId === 'ITI16' ||
      canonId === 'ITI17' ||
      canonId === 'ITI18' ||
      canonId === 'ITI19' ||
      canonId === 'ITI1A' ||
      normName.includes('siena') ||
      normName.includes('livorno') ||
      normName.includes('grosseto') ||
      normName.includes('arezzo') ||
      normName.includes('pisa') ||
      normName.includes('roma') ||
      normName.includes('perugia');
    if (isLiberated15) {
      return makeItResult(
        'ITA',
        `${baseTitle} (Italia Liberata — Avanzata Verso la Linea Gotica)`,
        profile?.w44 || `Agosto 1944: territorio di ${baseTitle} liberato sotto governo Bonomi.`,
        'Alleati',
        `Regno d'Italia — Governo Bonomi (${baseTitle})`
      );
    }
    return makeItResult(
      'RSI',
      `${baseTitle} (Repubblica Sociale Italiana — Ripiegamento sulla Linea Gotica)`,
      profile?.w44 || `Agosto 1944: provincia di ${baseTitle} ancora sotto controllo tedesco e RSI.`,
      'Asse',
      `Repubblica Sociale Italiana / Wehrmacht (${baseTitle})`
    );
  }

  // Step 14: Giugno 1944 — Roma Liberata, Trasimeno & Grosseto (15 giugno)
  if (s === 14) {
    if (canonId === 'ITI43' || normName.includes('roma')) {
      return makeItResult(
        'ITA',
        'Roma (Città Liberata — 4 Giugno 1944)',
        profile?.w44 || '4 giugno 1944: la 5ª Armata USA di Mark Clark libera Roma; Luogotenenza a Umberto II.',
        'Alleati',
        "Regno d'Italia / Fifth U.S. Army (Lt. Gen. Mark W. Clark)"
      );
    }
    if (canonId === 'ITF31' || normName.includes('caserta')) {
      return makeItResult(
        'ITA',
        'Caserta (AFHQ — Quartier Generale Supremo Alleato nel Mediterraneo)',
        profile?.w44 || 'La Reggia di Caserta ospita l\'Allied Force Headquarters (AFHQ).',
        'Alleati',
        "Allied Force Headquarters (AFHQ Caserta) & Regno d'Italia"
      );
    }
    if (canonId === 'ITI34' || normName.includes('ascoli')) {
      return makeItResult(
        'ITA',
        'Ascoli Piceno (Liberata — Corpo Italiano di Liberazione CIL)',
        profile?.w44 || '18 giugno 1944: unità del Corpo Italiano di Liberazione (CIL) liberano Ascoli Piceno.',
        'Alleati',
        "Regno d'Italia — Corpo Italiano di Liberazione (CIL)"
      );
    }
    if (canonId === 'ITI19' || normName.includes('siena')) {
      return makeItResult(
        'RSI',
        'Siena (Retroguardia Wehrmacht & RSI — Liberazione Imminente il 3 Luglio 1944)',
        profile?.w44 || 'Al 30 giugno 1944 Siena è alla vigilia dell\'ingresso del CEF francese che la libererà il 3 luglio 1944.',
        'Asse',
        'Repubblica Sociale Italiana / Wehrmacht 14. Armee'
      );
    }
    if (canonId === 'ITI31' || canonId === 'ITI32' || normName.includes('ancona') || normName.includes('pesaro')) {
      return makeItResult(
        'RSI',
        `${canonId === 'ITI32' || normName.includes('ancona') ? 'Ancona' : 'Pesaro'} (Linea Albert / Trasimeno-Chienti — Wehrmacht & RSI)`,
        `Fine giugno 1944 sulla Linea Albert (Trasimeno-Chienti): ${profile?.w44 || 'la 10ª Armata tedesca contende il passo agli alleati.'}`,
        'Asse',
        'Repubblica Sociale Italiana / Wehrmacht 10. Armee (Albert-Stellung)'
      );
    }
    // Note: Grosseto (ITI1A) was liberated on June 15, 1944! Macerata (ITI33) & Fermo (ITI35) June 19-30!
    const isLiberated14 =
      canonId.startsWith('ITG') ||
      canonId.startsWith('ITF') ||
      canonId.startsWith('ITI4') ||
      canonId.startsWith('ITI2') ||
      canonId === 'ITI33' ||
      canonId === 'ITI35' ||
      canonId === 'ITI1A' ||
      normName.includes('perugia') ||
      normName.includes('terni') ||
      normName.includes('macerata') ||
      normName.includes('grosseto');
    if (isLiberated14) {
      return makeItResult(
        'ITA',
        `${baseTitle} (Italia Liberata — Avanzata Alleata Centro-Italia)`,
        profile?.w44 || `Giugno 1944: provincia di ${baseTitle} liberata dopo il crollo della Linea Gustav e l'Operazione Diadem.`,
        'Alleati',
        `Regno d'Italia — Luogotenenza di Umberto II (${baseTitle})`
      );
    }
    return makeItResult(
      'RSI',
      `${baseTitle} (Repubblica Sociale Italiana — Occupazione Wehrmacht)`,
      profile?.w44 || `Giugno 1944: provincia di ${baseTitle} sotto controllo Wehrmacht/RSI.`,
      'Asse',
      `Repubblica Sociale Italiana / Wehrmacht Heeresgruppe C (${baseTitle})`
    );
  }

  // Step 13: Settembre 1943 — Armistizio, Regno del Sud, RSI
  if (s === 13) {
    const isSicily = canonId.startsWith('ITG1');
    if (isSicily) {
      return makeItResult(
        'USA',
        `${baseTitle} (Sicilia Interamente Liberata — AMGOT)`,
        `${profile?.sep43 || `Con la liberazione dell'intera Sicilia nel settembre 1943, ${baseTitle} opera sotto AMGOT alleato.`}`,
        'Alleati',
        'Allied Military Government of Occupied Territory (AMGOT) — 15th Army Group'
      );
    }
    if (canonId.startsWith('ITG2') || normName.includes('sardegn')) {
      return makeItResult(
        'ITA',
        `${baseTitle} (Regno del Sud — Evacuazione Tedesca & Controllo Governativo)`,
        `${profile?.sep43 || `Le truppe del generale Antonio Basso preservano la Sardegna per il Regno del Sud (Badoglio / Vittorio Emanuele III).`}`,
        'Alleati',
        "Regno d'Italia — Comando Militare della Sardegna (Generale Antonio Basso — Regno del Sud)"
      );
    }
    if (canonId.startsWith('ITF6') || normName.includes('calabria') || normName.includes('reggio calabria')) {
      return makeItResult(
        'ITA',
        `${baseTitle} (Regno del Sud — Liberazione Operazione Baytown)`,
        `${profile?.sep43 || `Liberata dall'avanzata dell'8ª Armata britannica (Operazione Baytown, settembre 1943) nel Regno del Sud cobelligerante.`}`,
        'Alleati',
        "Regno d'Italia — Governo Badoglio (Regno del Sud) / British Eighth Army"
      );
    }
    if (canonId.startsWith('ITF5')) {
      const isMat = canonId === 'ITF52' || normName.includes('matera');
      return makeItResult(
        'ITA',
        isMat ? 'Matera (Insurrezione del 21 Settembre 1943 — Regno del Sud)' : `${baseTitle} (Regno del Sud — Liberata)`,
        profile?.sep43 || `Settembre 1943 in Basilicata (${baseTitle}) integrata nel Regno del Sud.`,
        'Alleati',
        "Regno d'Italia — Governo Badoglio (Regno del Sud)"
      );
    }
    if (canonId.startsWith('ITF4')) {
      const title =
        canonId === 'ITF44' || normName.includes('brindisi')
          ? "Brindisi (Capitale Provvisoria del Regno d'Italia — Re Vittorio Emanuele III & Badoglio)"
          : canonId === 'ITF43' || normName.includes('taranto')
          ? 'Taranto (Base Navale Alleata — Sbarco Operazione Slapstick)'
          : canonId === 'ITF46' || normName.includes('foggia')
          ? "Foggia (Presa dall'8ª Armata Britannica & Grande Polo Aeroportuale Alleato)"
          : `${baseTitle} (Regno del Sud — Sede Istituzionale del Regno d'Italia)`;
      return makeItResult(
        'ITA',
        title,
        profile?.sep43 || `Settembre 1943 in Puglia (${baseTitle}) nel Regno del Sud cobelligerante.`,
        'Alleati',
        "Regno d'Italia — Governo Badoglio a Brindisi (Regno del Sud)"
      );
    }
    if (canonId === 'ITF35' || normName.includes('salerno')) {
      return makeItResult(
        'USA',
        'Salerno (Testa di Ponte Operazione Avalanche — 5ª Armata USA)',
        profile?.sep43 || 'Sbarco di Salerno (Operazione Avalanche, 9 settembre 1943) sotto la 5ª Armata statunitense.',
        'Alleati',
        'Allied 5th Army (Lt. Gen. Mark W. Clark / AMGOT)'
      );
    }
    if (canonId === 'ITF33' || normName.includes('napoli')) {
      return makeItResult(
        'ITA',
        'Napoli (Quattro Giornate di Napoli — Città Insorta e Liberata, 27-30 Settembre 1943)',
        profile?.sep43 || 'Quattro Giornate di Napoli (27-30 settembre 1943): insurrezione cittadina contro gli occupanti tedeschi.',
        'Alleati',
        "Regno d'Italia — Città di Napoli Liberata dall'Insurrezione Popolare (Medaglia d'Oro al Valor Militare)"
      );
    }
    if (canonId === 'ITF32' || canonId === 'ITF34') {
      return makeItResult(
        'ITA',
        `${baseTitle} (Campania Meridionale — Avanzata Alleata del Regno del Sud)`,
        profile?.sep43 || `Liberata a fine settembre 1943 dalle forze alleate nel Regno del Sud.`,
        'Alleati',
        "Regno d'Italia — Governo Badoglio (Regno del Sud)"
      );
    }
    if (canonId === 'ITF31' || normName.includes('caserta')) {
      return makeItResult(
        'RSI',
        'Caserta (Linea Difensiva del Volturno — Occupazione Wehrmacht & RSI)',
        profile?.sep43 || 'Linea difensiva tedesca sul Volturno (Volturno-Linie) presidiata da Wehrmacht e RSI.',
        'Asse',
        'Repubblica Sociale Italiana / Wehrmacht 10. Armee (Volturno-Linie)'
      );
    }

    const isRome = canonId === 'ITI43' || normName.includes('roma');
    return makeItResult(
      'RSI',
      isRome
        ? 'Roma (Occupazione Militare Wehrmacht & Governo della RSI — Fuga a Brindisi)'
        : `${baseTitle} (Repubblica Sociale Italiana — Occupazione Wehrmacht)`,
      profile?.sep43 || `A seguito dell'armistizio dell'8 settembre 1943 e della proclamazione della RSI (23 settembre), la provincia di ${baseTitle} è sotto occupazione militare tedesca e amministrazione fascista repubblicana.`,
      'Asse',
      isRome
        ? 'Wehrmacht — Militärkommandant Rom / Repubblica Sociale Italiana'
        : `Repubblica Sociale Italiana — Governo di Salò (${baseTitle})`
    );
  }

  return null;
}
