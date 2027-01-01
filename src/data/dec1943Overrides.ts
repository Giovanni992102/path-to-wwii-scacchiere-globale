/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1943 (Step 83 intercalato tra SET 1943 e GIU 1944).
 *
 * Architettura anti-leak:
 * - applyDec1943Overrides(feature, base13) riceve sempre lo stato consolidato di SET 1943 (step = 13, <= 30 Set 1943)
 *   ed applica esclusivamente i delta storici dell'ottobre–dicembre 1943 + consolidamenti e note anti-1944.
 * - ZERO regole post-1943 (1944–1999) possono mai scattare su step === 83.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const LEBANON_FIDS = new Set([
  'LBAS', 'LBBH', 'LBJL', 'LBJA', 'LBNA', 'LBAK', 'LBBI', 'LBBA',
]);

const THAI_ANNEXED_FIDS = new Set([
  'MY02', 'MY09', 'MY03', 'MY11', 'MM_SHA',
]);

const BURMA_STATE_FIDS = new Set([
  'MM_RAN', 'MM_MDY', 'MM_AYE', 'MM_BAG', 'MM_MAG', 'MM_MON',
  'MM_KAR', 'MM_KAY', 'MM_TAN', 'MM_SAG', 'MM_CHI', 'MM_KAC', 'MM_RAK',
]);

const UKR_GER_HOLDOUT_FIDS = new Set([
  'SOV_ADM1_UKR_90_MYKOLAIV_OBLAST',
  'SOV_ADM1_UKR_97_KIROVOHRAD_OBLAST',
  'SOV_ADM1_UKR_92_VINNYTSIA_OBLAST',
  'SOV_ADM1_UKR_93_KHMELNYTSKYI_OBLAST',
]);

const BLR_GER_HOLDOUT_FIDS = new Set([
  'SOV_ADM1_BLR_101_VITEBSK',
  'SOV_ADM1_BLR_102_MOGILEV',
  'SOV_ADM1_BLR_103_MINSK',
]);

const OZAV_FIDS = new Set(['ITH10', 'ITH20', 'ITH33']);
const OZAK_FIDS = new Set(['ITH41', 'ITH42', 'ITH43', 'ITH44']);

export function applyDec1943Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. FRONTE ORIENTALE (Kuban'/Novorossijsk, Gomel', Kiev, Čerkasy, Žitomir, basso Dnieper) ──
  if (fid === 'SOV_ADM1_RUS_39_KRASNODAR_KRAI') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Krasnodar, Novorossijsk & Penisola di Taman\' — Liberati (9 Ott 1943)',
      adminEntity: 'URSS — RSFS Russa (Fronte del Caucaso Settentrionale)',
      note: '9 Ottobre 1943: completata l\'evacuazione tedesca della testa di ponte del Kuban\' (Novorossijsk e Taman\'). L\'intero Caucaso settentrionale è liberato al 31 dicembre 1943.',
    };
  }
  if (fid === 'SOV_ADM1_BLR_100_GOMEL') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Gomel\' — Prima Oblast\' Bielorussa Liberata (26 Nov 1943)',
      adminEntity: 'URSS — RSS Bielorussa (Fronte Bielorusso · Gen. Rokossovskij)',
      note: '26 Novembre 1943: l\'Armata Rossa libera Gomel\' e Rečica attestandosi lungo Mozyr\'. Vitebsk, Mogilëv e Minsk restano occupate dalla Germania fino all\'Operazione Bagration (giu 1944).',
    };
  }
  if (fid === 'SOV_ADM1_UKR_83_CHERNIHIV_OBLAST' || fid === 'SOV_ADM1_UKR_84_SUMY_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: territorio ucraino nord-orientale consolidato sotto controllo sovietico dopo la traversata del Dnieper.`,
    };
  }
  if (fid === 'SOV_ADM1_UKR_96_DNIPROPETROVSK_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Dnipropetrovs\'k — Liberazione Sovietica (25 Ott 1943 · Sacca Nikopol\' Contesa)',
      adminEntity: 'URSS — RSS Ucraina (3° Fronte Ucraino)',
      note: '25 Ottobre 1943: liberazione di Dnipropetrovs\'k (Zaporižžja 14 ott). Anti-anacronismo: la testa di ponte tedesca di Nikopol\' sul Dnieper resisterà fino al febbraio 1944.',
    };
  }
  if (fid === 'SOV_ADM1_UKR_98_KYIV' || fid === 'SOV_ADM1_UKR_82_KYIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: fid === 'SOV_ADM1_UKR_98_KYIV'
        ? 'Kiev — Capitale Liberata dall\'Armata Rossa (6 Nov 1943)'
        : 'Oblast\' di Kiev — Testa di Ponte Occidentale (Nov–Dic 1943)',
      adminEntity: 'URSS — RSS Ucraina (1° Fronte Ucraino · Gen. Vatutin)',
      note: '6 Novembre 1943: il 1° Fronte Ucraino libera la capitale Kiev alla vigilia dell\'anniversario della Rivoluzione, consolidando poi la spinta verso Korosten\' e Žitomir.',
    };
  }
  if (fid === 'SOV_ADM1_UKR_94_CHERKASY_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Čerkasy — Liberazione sulla Riva Destra del Dnieper (14 Dic 1943)',
      adminEntity: 'URSS — RSS Ucraina (2° Fronte Ucraino)',
      note: '14 Dicembre 1943: le forze sovietiche conquistano Čerkasy ampliando la testa di ponte sulla riva destra del Dnieper.',
    };
  }
  if (fid === 'SOV_ADM1_UKR_81_ZHYTOMYR_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Žitomir & Korosten\' — Offensiva di Žitomir–Berdičev (31 Dic 1943)',
      adminEntity: 'URSS — RSS Ucraina (1° Fronte Ucraino · Gen. Vatutin)',
      note: '31 Dicembre 1943: dopo lo sfondamento natalizio a ovest di Kiev (24 dic), i sovietici riconquistano Korosten\' e liberano Žitomir proprio l\'ultimo giorno del 1943.',
    };
  }
  if (fid === 'SOV_ADM1_UKR_80_KHERSON_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Basso Dnieper & Cherson (Riva Sinistra SOV · Isolamento Crimea · Dic 1943)',
      adminEntity: 'URSS — RSS Ucraina (4° Fronte Ucraino)',
      note: '31 Dicembre 1943: i sovietici controllano la riva sinistra del basso Dnieper isolando via terra la Crimea tedesca. La città di Cherson (riva destra) resta contesa fino al marzo 1944.',
    };
  }
  if (fid === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' || fid === 'SOV_ADM1_UKR_99_SEVASTOPOL') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: la Crimea e Sebastopoli restano isolate via terra ma ancora in mano tedesca e romena (piccola testa di ponte sovietica solo a est presso Kerč'). Anti-anacronismo: liberazione solo tra aprile e maggio 1944.`,
    };
  }
  if (UKR_GER_HOLDOUT_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: territorio dell'Ucraina occidentale/meridionale ancora sotto occupazione tedesca al termine dell'anno.`,
    };
  }
  if (BLR_GER_HOLDOUT_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: ancora saldamente occupata dalla Germania. Anti-anacronismo: nessuna Operazione Bagration fino al 22 giugno 1944.`,
    };
  }
  if (fid === 'SOV_ADM1_UKR_195_ODESSA_CITY' || fid.startsWith('SOV_ADM1_UKR_17') || fid.startsWith('SOV_ADM1_UKR_18') || fid.startsWith('SOV_ADM1_UKR_19')) {
    return {
      ...res,
      o: 'ROM',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: Odessa e il Governatorato della Transnistria restano sotto amministrazione romena (liberazione sovietica solo il 10 aprile 1944).`,
    };
  }

  // ── 2. ITALIA — REGNO DEL SUD COBELLIGERANTE, LINEA GUSTAV (ORTONA), RSI, OZAV/OZAK ──
  if (fid === 'ITF31' || fid === 'ITF35' || fid === 'ITF21' || fid === 'ITF22' || fid === 'ITF14') {
    const labelMap: Record<string, string> = {
      ITF31: 'Caserta — Regno del Sud / Linea del Garigliano (Ott–Dic 1943)',
      ITF35: 'Salerno — Regno del Sud (Post-Avalanche · Cobelligerante)',
      ITF21: 'Isernia (Molise) — Regno del Sud / Retrovia Winter Line',
      ITF22: 'Campobasso (Molise) — Regno del Sud / AMGOT (Ott–Dic 1943)',
      ITF14: 'Chieti & Ortona — Fiume Sangro / Linea Gustav (20–28 Dic 1943)',
    };
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      name: labelMap[fid] || res.name,
      adminEntity: 'Regno d\'Italia (Regno del Sud — Badoglio / Brindisi · Cobelligerante 13 Ott 1943) & AMGOT',
      note: fid === 'ITF14'
        ? '31 Dicembre 1943: varcato il fiume Sangro, le truppe canadesi espugnano Ortona tra il 20 e il 28 dicembre 1943, fissando il caposaldo adriatico della Linea Gustav.'
        : '31 Dicembre 1943: territorio liberato sotto il Regno del Sud (cobelligerante degli Alleati dal 13 ottobre 1943) e amministrazione AMGOT.',
    };
  }
  if (fid === 'ITF33') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}1° Ottobre 1943: liberazione definitiva di Napoli dopo le Quattro Giornate; il 13 ottobre il Regno d'Italia dichiara guerra alla Germania (cobelligeranza).`,
    };
  }
  if (fid === 'ITF11' || fid === 'ITF12' || fid === 'ITF13' || fid === 'ITI45' || fid === 'ITI43') {
    return {
      ...res,
      o: 'RSI',
      fac: 'Fantoccio',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: controllato da Germania e RSI (tricolore privo di stemma sabaudo e SENZA aquila — decreto solo 28 gen 1944). Anti-anacronismo: Cassino resiste sulla Linea Gustav (NO Anzio 22 gen 1944, NO bombardamento Montecassino 15 feb, NO liberazione di Roma 4 giu 1944).`,
    };
  }
  if (OZAV_FIDS.has(fid)) {
    return {
      ...res,
      o: 'OZAV',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: Operationszone Alpenvorland (Bolzano, Trento, Belluno) sottratta de facto alla RSI sotto controllo diretto tedesco.`,
    };
  }
  if (OZAK_FIDS.has(fid)) {
    return {
      ...res,
      o: 'OZAK',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: Operationszone Adriatisches Küstenland (Udine, Gorizia, Trieste, Pola, Fiume, Lubiana) sotto amministrazione diretta tedesca.`,
    };
  }

  // ── 3. BALCANI, DODECANESO, CORSICA & AZZORRE ─────────────────────────────────────
  if (fid === 'EL421') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Dodecaneso (Rodi, Coo, Lero, Samo) — Occupazione Tedesca (Set–Nov 1943)',
      adminEntity: 'Deutsche Wehrmacht — Egeo Orientale (Riconquista Dodecaneso)',
      note: '31 Dicembre 1943: dopo Rodi (11 set), la Wehrmacht espugna Coo (3–4 ott), Lero (16 nov) e Samo (22 nov). L\'intero arcipelago è sotto controllo tedesco.',
    };
  }
  if (fid === 'BA_HIST_APZB' || fid === 'BA_HIST_DAYTON_WEST') {
    return {
      ...res,
      o: 'DFJ',
      fac: 'Alleati',
      name: 'Jajce & Bosanska Krajina — II Sessione AVNOJ / NKOJ (29 Nov 1943)',
      adminEntity: 'AVNOJ / NKOJ — Comitato Nazionale di Liberazione della Jugoslavia (Tito · Jajce)',
      note: '29 Novembre 1943: alla II sessione dell\'AVNOJ a Jajce i partigiani di Tito istituiscono il governo provvisorio federale (NKOJ) vietando il rientro di Re Pietro II, resistendo alle offensive invernali tedesche (Kugelblitz / Schneesturm).',
    };
  }
  if (fid === 'FRM01' || fid === 'FRM02') {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}4 Ottobre 1943: intera Corsica liberata (prima regione metropolitana francese liberata, sotto amministrazione CFLN).`,
    };
  }
  if (fid === 'PT200') {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      note: `${res.note ? res.note + ' ' : ''}Ottobre 1943: accordo anglo-portoghese che concede basi aeree e navali agli Alleati nelle Azzorre, mantenendo piena sovranità e neutralità formale del Portogallo.`,
    };
  }

  // ── 4. MEDIO ORIENTE — LIBANO INDIPENDENTE (LBN) & SIRIA ──────────────────────────
  if (LEBANON_FIDS.has(fid)) {
    return {
      ...res,
      o: 'LBN',
      fac: 'Alleati',
      name: 'Repubblica del Libano — Indipendenza (22 Nov 1943 · Bandiera con Cedro 7 Dic)',
      adminEntity: 'Repubblica del Libano (Pres. Béchara El Khoury · PM Riad Al Solh — Truppe Francesi fino 1946)',
      note: '8 Nov – 7 Dic 1943: il Parlamento sopprime le clausole sul mandato francese; dopo la crisi dell\'arresto (11 nov), la pressione britannica impone il rilascio di El Khoury e Al Solh il 22 nov (indipendenza) e il 7 dic è adottata la bandiera con cedro verde. Le truppe francesi restano fino al 1946.',
    };
  }
  if (fid === 'SYR_DAM') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}Agosto 1943: ripristinato l'ordine parlamentare costituzionale in Siria con l'elezione del Presidente Shukri al-Quwatli.`,
    };
  }

  // ── 5. PACIFICO, SUD-EST ASIATICO & CINA ──────────────────────────────────────────
  if (THAI_ANNEXED_FIDS.has(fid)) {
    return {
      ...res,
      o: 'SIA',
      fac: 'Asse',
      name: fid === 'MM_SHA'
        ? 'Stati Shan (Kengtung & Mongpan — Saharat Thai Doem · Ott 1943)'
        : 'Stati Malesi Settentrionali (Si Rat Malai — Annessione Thailandese · Ott 1943)',
      adminEntity: 'Regno di Thailandia (PM Plaek Phibunsongkhram — Trattato 20 Ago / Ott 1943)',
      note: 'Ottobre 1943: in attuazione del trattato giapponese-thailandese del 20 agosto 1943, la Thailandia annette i quattro Stati malesi (Kedah, Perlis, Kelantan, Terengganu) e due Stati Shan (Kengtung, Mongpan), esponendo la bandiera Trairanga.',
    };
  }
  if (BURMA_STATE_FIDS.has(fid)) {
    return {
      ...res,
      o: 'BUR',
      fac: 'Fantoccio',
      name: `Stato di Birmania (${fid === 'MM_RAN' ? 'Rangoon — Capitale · ' : ''}1° Ago 1943 · Ba Maw)`,
      adminEntity: 'Stato di Birmania — Adipadi Ba Maw (Sotto occupazione militare giapponese)',
      note: '1° Agosto 1943: proclamato lo Stato formalmente indipendente di Birmania sotto occupazione giapponese, guidato da Ba Maw (tricolore giallo-verde-rosso con disco bianco e pavone BUR_1943).',
    };
  }
  if (fid.startsWith('PH') && /^PH\d+$/.test(fid)) {
    return {
      ...res,
      o: 'PHI',
      fac: 'Fantoccio',
      name: `Seconda Repubblica delle Filippine (${fid === 'PH00' ? 'Manila — ' : ''}14 Ott 1943 · José P. Laurel)`,
      adminEntity: 'Seconda Repubblica delle Filippine (Pres. José P. Laurel — Occupazione Giapponese)',
      note: '14 Ottobre 1943: proclamata sotto egida giapponese con presidente José P. Laurel. Bandiera con fascia blu superiore ("di pace"; capovolta col rosso in alto solo nel set 1944).',
    };
  }
  if (fid === 'IN_ANI') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      name: 'Isole Andamane e Nicobare — Occupazione JAP (Trasferimento Simbolico Azad Hind)',
      adminEntity: 'Impero del Giappone — Governo Provvisorio Azad Hind (Subhas Chandra Bose · 29 Dic 1943)',
      note: '5 Nov / 29 Dic 1943: alla Conferenza della Grande Asia Orientale il Giappone annuncia il trasferimento simbolico delle Andamane e Nicobare ad Azad Hind (visita di Bose il 29 dic 1943), mantenendo pieno controllo militare effettivo.',
    };
  }
  if (fid === 'KI_GILBERT' || fid === 'HIST_XX_GILBERT_AND_ELICE_ISLANDS') {
    return {
      ...res,
      o: 'USA',
      fac: 'Alleati',
      name: 'Isole Gilbert (Tarawa & Makin) — Riconquista USA (Operazione Galvanic · Nov 1943)',
      adminEntity: 'United States Navy / Marines — Gilbert Islands (48 Stelle)',
      note: '20–23 Novembre 1943: Operazione Galvanic — gli USA espugnano Tarawa e Makin. Anti-anacronismo: le vicine Isole Marshall (Kwajalein) restano ancora giapponesi fino a gen–feb 1944.',
    };
  }
  if (fid.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN') || fid === 'HIST_XX_SAIPAN') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1943: Isole Marshall (Kwajalein), Caroline e Marianne (Saipan) restano ancora sotto controllo giapponese (campagne USA solo nel 1944).`,
    };
  }
  if (fid === 'PGMPL') {
    return {
      ...res,
      o: 'AST',
      fac: 'Alleati',
      name: 'Lae, Salamaua & Finschhafen — Liberate (Set–Ott 1943)',
      adminEntity: 'Australian Military Forces & U.S. Army — Nuova Guinea',
      note: 'Settembre–Ottobre 1943: dopo Buna e Sanananda (gen), cadono Lae, Salamaua (set) e Finschhafen (ott 1943), isolando progressivamente Rabaul.',
    };
  }
  if (fid === 'PGNSB') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}1° Novembre 1943: sbarco USA a Cape Torokina (testa di ponte costiera); l'interno e le basi meridionali di Bougainville restano ancora giapponesi al 31 dicembre 1943.`,
    };
  }
  if (fid === 'PGEBR') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}15–26 Dicembre 1943: teste di ponte USA ad Arawe (15 dic) e Cape Gloucester (26 dic); la grande base giapponese di Rabaul resta presidiata ma isolata e bombardata.`,
    };
  }
  if (fid === 'CHN_HUNAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}9 Dicembre 1943: riconquista cinese di Changde dopo l'effimera occupazione giapponese del 3 dicembre.`,
    };
  }
  if (fid === 'CHN_SHANGHAI') {
    return {
      ...res,
      o: 'WJ_CHI',
      fac: 'Fantoccio',
      note: `${res.note ? res.note + ' ' : ''}Estate 1943: Giappone e Vichy cedono formalmente le concessioni straniere di Shanghai al regime di Wang Jingwei (bandiera ROC senza pennone giallo da febbraio 1943).`,
    };
  }

  return res;
}
