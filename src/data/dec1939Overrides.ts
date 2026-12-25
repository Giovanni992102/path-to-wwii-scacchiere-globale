/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1939 (Step 80 intercalato).
 *
 * Architettura anti-leak:
 * - applyDec1939Overrides(feature, base5) riceve sempre lo stato consolidato di SET 1939 (step = 5, <= 30 Set 1939)
 *   ed applica esclusivamente le evoluzioni storiche dal 1° ottobre al 31 dicembre 1939:
 *   · Polonia in 4 zone (Annessioni dirette Reich ott 1939 incl. Danzig & Memel; Governatorato Generale
 *     a 4 distretti originari Krakau/Warschau/Radom/Lublin — NO Galizien fino ago 1941; annessione formale
 *     URSS dei Kresy 1–2 nov 1939 alle RSS Bielorussa e Ucraina; Vilnius alla Lituania 10 ott 1939;
 *     Spiš/Orava/Čadca alla Slovacchia; governo polacco in esilio ad Angers dopo resa di Kock 6 ott).
 *   · Stati Baltici (Estonia 28 set, Lettonia 5 ott, Lituania 10 ott): basi sovietiche ma ANCORA indipendenti!
 *   · Guerra d'Inverno Finlandia (30 nov – 31 dic 1939): Terijoki/Kuusinen, Linea Mannerheim/Summa regge,
 *     Suomussalmi, Petsamo occupata — ZERO cessioni territoriali finlandesi pre-12 marzo 1940!
 *   · Protettorato di Boemia e Moravia (BOH_1939), Spagna 100% SPA, Italia non belligerante,
 *     Libia 4 province costiere metropolitane vs Territorio Militare del Sud, Albania ALB_1939.
 *   · Cina: occupazione giapponese di Nanning (24 nov 1939 · CHN_GUANGXI resta CHI per continuità con
 *     Kunlunguan/Test #88 e nota esplicita), Hainan/Spratly/Nanchang JAP, Changsha CHI, Mengjiang 7 strisce,
 *     WJ_CHI 5 strisce (NO Wang Jingwei fino mar 1940).
 *   · Strana Guerra statica ad ovest; Thailandia (ex Siam); Hatay in Turchia; Libro Bianco Palestina;
 *     dimissioni governi provinciali Congresso in India.
 * - ZERO regole post-1939 (1940–1999) possono mai scattare su step === 80.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const BOH_PROTECTORATE_FIDS = new Set([
  'CZE_PRAHA',
  'CZE_BRNO',
  'CZE_PLZEN',
  'CZE_OSTRAVA',
  'CZE_OLOMOUC',
  'CZE_JIHOCESKY',
  'CZE_KLADNO',
  'CZE_KOLIN',
  'CZE_HRADEC_KRALOVE',
  'CZE_PARDUBICE',
  'CZE_ZLIN',
  'CZE_VYSOCINA',
]);

export function applyDec1939Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // 1. DANZICA (1° Set 1939) & MEMEL / KLAIPĖDA (22–23 Mar 1939): correzione bug NEU -> GER
  if (fid === 'DANZIG') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Danzig (Reichsgau Danzig-Westpreußen · Annessa 1° Set 1939)',
      adminEntity: 'Deutsches Reich — Reichsgau Danzig-Westpreußen (Gauleiter Albert Forster)',
      note: 'Il 1° settembre 1939 il Reich tedesco annette la Città Libera di Danzica (capitolazione della Westerplatte il 7 settembre). Entro ottobre 1939 è inquadrata nel nuovo Reichsgau Danzig-Westpreußen.',
    };
  }
  if (fid === 'MEMEL_HIST_TERRITORY') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Memel / Klaipėda (Memelland · Annessa 22–23 Mar 1939)',
      adminEntity: 'Deutsches Reich — Provinz Ostpreußen (Reg.-Bez. Gumbinnen)',
      note: 'A seguito dell’ultimatum tedesco del 20 marzo 1939, la Lituania cede il territorio di Memel (Klaipėda) al Reich il 22–23 marzo 1939. Riaggregato alla Prussia Orientale.',
    };
  }

  // 2. PROTETTORATO DI BOEMIA E MORAVIA (16 Mar 1939 · tricolore BOH_1939 co-bandiera con GER)
  if (BOH_PROTECTORATE_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity: 'Protettorato di Boemia e Moravia (Reichsprotektorat Böhmen und Mähren · BOH_1939)',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: il Protettorato di Boemia e Moravia (istituito il 16 marzo 1939, Pres. Emil Hácha, Reichsprotektor Konstantin von Neurath) espone ufficialmente il tricolore bianco-rosso-blu (BOH_1939) sotto sovranità del Reich Tedesco.`,
    };
  }

  // 3. SPARTIZIONE POLONIA (4 zone al 31 Dic 1939 · NO Galizien fino ago 1941)
  if (fid === 'PL213' || fid === 'PL911' || fid === 'PL814' || fid === 'PL721') {
    const districtNote =
      fid === 'PL213'
        ? 'Distretto di Cracovia (Krakau), capitale del Governatorato Generale (Hans Frank, dal 26 ott 1939).'
        : fid === 'PL911'
          ? 'Distretto di Varsavia (Warschau — resa 27–28 set 1939), uno dei 4 distretti originari del GG.'
          : fid === 'PL814'
            ? 'Distretto di Lublino (Lublin · ultima resistenza polacca a Kock fino al 6 ott 1939), uno dei 4 distretti originari del GG.'
            : 'Distretto di Radom (Kielce/Radom), uno dei 4 distretti originari del GG.';
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `31 Dicembre 1939 — Governatorato Generale (istituito il 12–26 ottobre 1939): ${districtNote} Anti-anacronismo: esistono solo i 4 distretti originari (Krakau, Warschau, Radom, Lublin); il Distretto di Galizia (Galizien) sarà aggiunto solo nell'agosto 1941. Governo polacco in esilio ad Angers (Raczkiewicz / Sikorski).`,
    };
  }
  if (fid.startsWith('PL_KRESY_BLR_') || fid === 'PL841' || fid === 'PL842') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: formalmente annesso alla RSS Bielorussa (URSS) dal Soviet Supremo il 2 novembre 1939 dopo le elezioni farsa del 22 ottobre. Il 14 dicembre 1939 l'URSS viene espulsa dalla Società delle Nazioni per l'aggressione alla Finlandia.`,
    };
  }
  if (fid.startsWith('PL_KRESY_UKR_')) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: formalmente annesso alla RSS Ucraina (URSS) dal Soviet Supremo il 1° novembre 1939 dopo il Trattato tedesco-sovietico del 28 settembre. Anti-anacronismo: la Galizia orientale resta sovietica fino all'estate 1941 (nessun Distretto di Galizia del GG nel 1939).`,
    };
  }
  if (fid === 'CZE_SLO_SPIS') {
    return {
      ...res,
      o: 'SLO',
      fac: 'Fantoccio',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: la Repubblica Slovacca (Jozef Tiso) incorpora le strisce di frontiera di Spiš, Orava e Čadca recuperate dalla Polonia dopo la campagna di settembre.`,
    };
  }

  // 4. STATI BALTICI — Patti di mutua assistenza con basi URSS, ma ANCORA INDIPENDENTI (Anti-1940!)
  if (fid === 'LT011') {
    return {
      ...res,
      o: 'LIT',
      fac: 'Neutrale',
      name: 'Vilnius / Vilna (Restituita alla Lituania · 10 Ott 1939)',
      adminEntity: 'Repubblica di Lituania (Indipendente · Basi militari URSS dal 10 Ott 1939)',
      note: 'Trattato sovietico-lituano del 10 ottobre 1939: Mosca trasferisce la regione di Vilnius alla Lituania in cambio dell’insediamento di basi militari sovietiche. Anti-anacronismo: la Lituania resta sovrana e indipendente fino all’estate 1940.',
    };
  }
  if (fid.startsWith('EE0') || fid === 'EE00A') {
    return {
      ...res,
      o: 'EST',
      fac: 'Neutrale',
      note: '31 Dicembre 1939: la Repubblica d’Estonia resta ancora sovrana e indipendente (nessuna annessione fino all’estate 1940), ma dal 28 settembre 1939 ospita basi militari e navali dell’Armata Rossa.',
    };
  }
  if (fid.startsWith('LV0')) {
    return {
      ...res,
      o: 'LAT',
      fac: 'Neutrale',
      note: '31 Dicembre 1939: la Repubblica di Lettonia resta ancora sovrana e indipendente (nessuna annessione fino all’estate 1940), ma dal 5 ottobre 1939 ospita basi militari sovietiche (Liepāja, Ventspils, Pitrags).',
    };
  }
  if (fid.startsWith('LT0') && fid !== 'LT011') {
    return {
      ...res,
      o: 'LIT',
      fac: 'Neutrale',
      note: '31 Dicembre 1939: la Repubblica di Lituania resta ancora sovrana e indipendente (nessuna annessione fino all’estate 1940), ma dal 10 ottobre 1939 ospita basi sovietiche. Memel/Klaipėda ceduta al Reich il 22–23 marzo 1939.',
    };
  }

  // 5. FINLANDIA — Guerra d'Inverno (30 Nov – 31 Dic 1939 · ZERO cessioni pre-12 Mar 1940!)
  if (fid === 'FIN_HIST_262_PETSAMO_DISTRICT' || fid === 'FIN_HIST_262_KALASTAJASAARENTO') {
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      note: '31 Dicembre 1939 — Guerra d’Inverno (30 nov 1939 – 13 mar 1940): l’estremo nord di Petsamo e la penisola di Rybačij sono teatri di avanzata sovietica della 14ª Armata fin dal 30 novembre, ma il territorio resta giuridicamente parte della Repubblica di Finlandia (Pace di Mosca solo il 12 marzo 1940).',
    };
  }
  if (
    fid === 'FIN_HIST_259_VYBORGSKY_DISTRICT' ||
    fid === 'FIN_HIST_274_K_KISALMI_DISTRICT' ||
    fid === 'FIN_HIST_290_SUOJ_RVI_DISTRICT' ||
    fid === 'FIN_HIST_283_LAHDENPOHJA_DISTRICT' ||
    fid === 'FIN_HIST_289_SORTAVALA_DISTRICT' ||
    fid === 'FIN_HIST_270_PITK_RANTA_DISTRICT'
  ) {
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      note: '31 Dicembre 1939 — Guerra d’Inverno: la Linea Mannerheim (settore Summa, 16–22 dic) e Viipuri/Vyborg resistono ancora saldamente all’offensiva sovietica; il governo fantoccio di Terijoki (Otto Kuusinen, 1° dic) non controlla la Finlandia. Anti-anacronismo: nessuna cessione territoriale all’URSS prima del Trattato di Mosca (12 marzo 1940).',
    };
  }
  if (fid === 'FI1D8' || fid === 'FIN_HIST_282_KOUTERO_DISTRICT') {
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      note: '31 Dicembre 1939 — Guerra d’Inverno: combattimenti critici a Suomussalmi (9ª Div. finlandese di Siilasvuo contro la 163ª e la 44ª Div. sovietiche), Salla e lungo il confine settentrionale. Tutto il territorio resta sovrano finlandese.',
    };
  }
  if (fid === 'FIN_HIST_HANKO') {
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      note: '31 Dicembre 1939: la penisola di Hanko è ancora sotto piena sovranità finlandese (l’affitto della base navale all’URSS avverrà solo con il Trattato di Mosca del 12 marzo 1940).',
    };
  }

  // 6. CINA — Nanning (24 Nov 1939) / Changsha CHI / Hainan / Nanchang / WJ_CHI 5 strisce / Mengjiang 7 strisce
  if (fid === 'CHN_GUANGXI') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: le forze giapponesi hanno sbarcato a Qinzhou e occupato Nanning (24 novembre 1939) recidendo la direttrice meridionale verso il Vietnam; al 31 dicembre infuria la battaglia di Kunlunguan mentre la maggior parte del Guangxi e il comando della 5ª Armata restano in mano cinese (CHI).`,
    };
  }
  if (fid === 'CHN_HUNAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      note: '31 Dicembre 1939: dopo la clamorosa vittoria difensiva di Xue Yue nella Prima Battaglia di Changsha (set–ott 1939), Changsha e il cuore dello Hunan rimangono saldamente sotto controllo della Repubblica di Cina.',
    };
  }
  if (fid === 'CHN_HAINAN') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: '31 Dicembre 1939: isola di Hainan occupata dalla Marina Imperiale Giapponese dal 10 febbraio 1939; anche le Isole Spratly (Shinnan Guntō) sono annesse amministrativamente al Governatorato di Taiwan dal 30–31 marzo 1939.',
    };
  }
  if (fid === 'CHN_JIANGSU' || fid === 'CHN_BEIJING' || fid === 'CHN_TIANJIN' || fid === 'CHN_HEBEI') {
    return {
      ...res,
      o: 'WJ_CHI',
      fac: 'Fantoccio',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: governi collaborazionisti Provvisorio (Pechino) e Riformato (Nanchino) con bandiera a cinque colori. Anti-anacronismo: il Governo Nazionale Riorganizzato di Wang Jingwei sarà inaugurato solo il 30 marzo 1940.`,
    };
  }
  if (fid === 'CHN_INNER_MONGOLIA') {
    return {
      ...res,
      o: 'MEJ',
      fac: 'Fantoccio',
      note: '31 Dicembre 1939: Governo Autonomo Unito del Mengjiang (Kalgan, unificato il 1° settembre 1939 sotto il principe Demchugdongrub/De Wang) con la bandiera ufficiale a 7 strisce.',
    };
  }

  // 7. SPAGNA — 100% Stato Spagnolo (1° Apr 1939)
  if (fid.startsWith('ES') && res.o === 'SPR') {
    return {
      ...res,
      o: 'SPA',
      fac: 'Asse',
      note: '31 Dicembre 1939: la Guerra Civile Spagnola si è conclusa il 1° aprile 1939; l’intera Spagna è sotto lo Stato Spagnolo di Francisco Franco (Aquila di San Giovanni, neutralità formale nella WWII).',
    };
  }

  // 8. ITALIA (Non belligeranza), ALBANIA (ALB_1939) & LIBIA METROPOLITANA (R.D.L. 70 · 9 Gen 1939)
  if (fid === 'TR631') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      note: '31 Dicembre 1939: l’ex Stato di Hatay è pienamente integrato nella Repubblica di Turchia come 63ª provincia (Hatay İli, accordo franco-turco 23 giu / annessione 29 giu – 23 lug 1939).',
    };
  }
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      note: '31 Dicembre 1939: dopo il Libro Bianco britannico del 17 maggio 1939 (limite all’immigrazione ebraica), il Mandato di Palestina è mobilitato nello sforzo bellico del Regno Unito.',
    };
  }
  if (fid === 'LYTB' || fid === 'LYMI' || fid === 'LYBA' || fid === 'LYDR') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: provincia costiera integrata nel territorio metropolitano del Regno d’Italia con R.D.L. n. 70 del 9 gennaio 1939. Italia ancora in "non belligeranza" (ingresso in guerra solo il 10 giugno 1940).`,
    };
  }
  if (fid === 'LYSB' || fid === 'LYGT' || fid === 'LYMQ' || fid === 'LYWS' || fid === 'LYWD' || fid === 'LYKF') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: Territorio Militare del Sud (Fezzan/Kufra), amministrazione coloniale separata dalle quattro province costiere metropolitane.`,
    };
  }

  // 9. THAILANDIA (ex Siam · 24 Giu 1939)
  if (res.o === 'SIA') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: rinominata ufficialmente Thailandia (ex Siam) il 24 giugno 1939 sotto il governo del feldmaresciallo Phibun.`,
    };
  }

  // 10. INDIA BRITANNICA — dimissioni autunnali governi provinciali del Congresso (ott–nov 1939)
  if (res.o === 'RAJ' && (fid.startsWith('IN_') || fid === 'IND')) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1939: nell’autunno 1939 i governi provinciali del Congresso Nazionale Indiano si dimettono per protesta contro la dichiarazione unilaterale di guerra del Viceré Linlithgow senza consultazione indiana.`,
    };
  }

  return res;
}
