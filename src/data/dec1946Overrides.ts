/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1946 (Step 85 intercalato tra DIC 1945 e SET 1947).
 *
 * Architettura anti-leak:
 * - applyDec1946Overrides(feature, base18) riceve sempre lo stato consolidato di SET 1945 (step = 18, <= 30 Set 1945)
 *   ed applica esclusivamente i delta storici del 1946 + consolidamenti e note anti-1947.
 * - ZERO regole post-1946 (1947–1999) possono mai scattare su step === 85.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const PHL_ALL_FIDS = new Set([
  'PH00', 'PH01', 'PH02', 'PH03', 'PH05', 'PH06', 'PH07', 'PH08', 'PH09',
  'PH10', 'PH11', 'PH12', 'PH13', 'PH14', 'PH15', 'PH40', 'PH41',
]);

// 9 province cambogiane e laotiane restituite dal Siam all'Indocina Francese (Trattato di Washington, 17 Nov 1946)
const SIAM_RETURNED_1946_FIDS = new Set([
  'KH1', 'KH2', 'KH9', 'KH13', 'KH17', 'KH22', 'KH24', 'LACH', 'LAXA',
]);

// Vietnam — Nord 16° Parallelo in mano DRV/Việt Minh al 31 dic 1946 (31 province; Haiphong & Đà Nẵng presidiati FRA)
const VN_VIE_DEC1946_FIDS = new Set([
  'VN03', 'VN04', 'VN01', 'VN02', 'VN53', 'VN07', 'VN09', 'VN06', 'VN69', 'VN71',
  'VN54', 'VN70', 'VN68', 'VN13', 'VN56', 'VNHN', 'VN61', 'VN05', 'VN66', 'VN14',
  'VN63', 'VN20', 'VN67', 'VN18', 'VN21', 'VN22', 'VN23', 'VN24', 'VN25_N', 'VN25_S',
  'VN26',
]);

// Vietnam — Sud 16° Parallelo + teste di ponte costiere Haiphong (23 nov) & Đà Nẵng sotto controllo francese CEFEO
const VN_FRA_DEC1946_FIDS = new Set([
  'VNHP', 'VNDN',
  'VN27', 'VN29', 'VN28', 'VN31', 'VN30', 'VN32', 'VN33', 'VN34', 'VN72', 'VN58',
  'VN35', 'VN36', 'VN37', 'VN57', 'VN40', 'VN39', 'VN41', 'VN45', 'VNSG', 'VN43',
  'VN44', 'VN46', 'VNCT', 'VN50', 'VN49', 'VN47', 'VN73', 'VN51', 'VN55', 'VN52',
  'VN59',
]);

// Indonesia — Entroterra repubblicano (Linggadjati 15 Nov 1946: Giava & Sumatra)
const IDN_REP_DEC1946_FIDS = new Set([
  'IDJI', 'IDJT', 'IDJB', 'IDBT', 'IDYO',
  'IDAC', 'IDSU', 'IDSB', 'IDRI', 'IDJA', 'IDSS', 'IDLA', 'IDBE', 'IDBB', 'IDKR',
]);

// Indonesia — Stato dell'Indonesia Orientale (NIT, proclamato a Denpasar il 24 Dic 1946 sotto egida olandese)
const IDN_NIT_HOL_FIDS = new Set([
  'IDSN', 'IDST', 'IDSA', 'IDGO', 'IDSR', 'IDSG', 'IDMA', 'IDMU', 'IDBA', 'IDNB', 'IDNT',
]);

// Grecia — Zone montane del nord sotto controllo/guerriglia DSE (Guerra Civile Greca, ott–dic 1946)
const DSE_DEC1946_FIDS = new Set(['EL531', 'EL532', 'EL533', 'EL643']);

// Saar — barriera doganale francese istituita il 22 dicembre 1946
const SAAR_FIDS = new Set(['DEC01', 'DEC02', 'DEC03', 'DEC04', 'DEC05', 'DEC06']);

// Stati malesi settentrionali & Shan restituiti dal Siam al Regno Unito (Accordo Anglo-Siamese 1° Gen 1946)
const UK_MALAYA_BORNEO_FIDS = new Set([
  'SG01', 'MY01', 'MY02', 'MY03', 'MY04', 'MY05', 'MY06', 'MY07', 'MY08',
  'MY09', 'MY10', 'MY11', 'MY12', 'MY13', 'MY14', 'MY15', 'MY16', 'MM_SHA',
]);

// Francia — Dipartimenti d'Oltremare (DOM, Legge 19 Marzo 1946)
const FRA_DOM_1946_FIDS = new Set([
  'HIST_XX_MARTINIQUE', 'HIST_XX_GUADELOUPE', 'FR_HIST_GUIANA', 'RE_REUNION',
]);

export function applyDec1946Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. IRAN — 100% RIUNIFICATO (Ritiro URSS 9 Mag · Crollo Tabriz & Mahabad Dic 1946) ──
  if (fid.startsWith('IRN_')) {
    if (fid === 'IRN_EAZ') {
      return {
        ...res,
        o: 'IRN',
        fac: 'Neutrale',
        name: 'Azerbaigian Orientale (Tabriz) — Riconquista Imperiale Iraniana (12–13 Dic 1946)',
        adminEntity: "Impero dell'Iran (Sovranità Ripristinata — Post-Azerbaigian Pishevari)",
        note: "Dopo il ritiro militare sovietico completato il 9 maggio 1946 (intesa Qavam–Sadchikov del 4 apr), l'esercito imperiale iraniano entra a Tabriz il 12–13 dicembre 1946 liquidando il Governo Popolare dell'Azerbaigian.",
      };
    }
    if (fid === 'IRN_WAZ') {
      return {
        ...res,
        o: 'IRN',
        fac: 'Neutrale',
        name: 'Azerbaigian Occidentale (Rezaieh / Mahabad) — Fine Repubblica di Mahabad (15–17 Dic 1946)',
        adminEntity: "Impero dell'Iran (Sovranità Ripristinata — Post-Mahabad Qazi Muhammad)",
        note: "La Repubblica curda di Mahabad, proclamata il 22 gennaio 1946 sotto egida sovietica, crolla il 15–17 dicembre 1946 dopo il ritiro dell'Armata Rossa (9 mag 1946). Al 31 dicembre 1946 l'intero Iran è pienamente sovrano.",
      };
    }
    return {
      ...res,
      o: 'IRN',
      fac: 'Neutrale',
      adminEntity: "Impero dell'Iran (Piena Sovranità Ripristinata — 1946)",
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1946: completato il ritiro sovietico (9 maggio) e britannico dall'Iran settentrionale e meridionale; rimossa ogni entità separatista.`,
    };
  }

  // ── 2. TRANSGIORDANIA (INDIPENDENTE 25 MAG 1946), PALESTINA, SIRIA & LIBANO ──
  if (fid === 'HB_TRANSJORDAN') {
    return {
      ...res,
      o: 'JOR',
      fac: 'Neutrale',
      name: 'Regno Hascemita di Transgiordania (Indipendenza 25 Maggio 1946 — Re Abdullah I)',
      adminEntity: 'Regno Hascemita di Transgiordania (Amman · Pre-Giordania 1949)',
      note: "25 Maggio 1946: a seguito del Trattato di Londra del 22 marzo 1946 cessa il mandato britannico e nasce il Regno Hascemita di Transgiordania sotto Re Abdullah I (denominazione «Giordania» solo dal 1949; non membro ONU per veto URSS fino al dic 1955).",
    };
  }
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1946: il Mandato britannico di Palestina resta intatto ma scosso dall'insurrezione armata antibritannica (attentato dell'Irgun al King David Hotel, 22 lug 1946). Questione non ancora deferita all'ONU (1947).`,
    };
  }
  if (fid.startsWith('SYR_')) {
    return {
      ...res,
      o: 'SYR',
      note: `${res.note ? res.note + ' ' : ''}17 Aprile 1946: evacuazione definitiva delle ultime truppe francesi e britanniche dalla Repubblica Siriana.`,
    };
  }
  if (fid.startsWith('LB')) {
    return {
      ...res,
      o: 'LEB',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1946: completata l'evacuazione finale delle ultime truppe francesi e britanniche dalla Repubblica Libanese.`,
    };
  }

  // ── 3. FILIPPINE (INDIPENDENZA 4 LUGLIO 1946) ──
  if (PHL_ALL_FIDS.has(fid)) {
    const isCentralLuzon = fid === 'PH03';
    return {
      ...res,
      o: 'PHL',
      fac: 'Alleati',
      adminEntity: 'Repubblica delle Filippine (Terza Repubblica — Indipendenza 4 Luglio 1946 · Pres. Manuel Roxas)',
      note: isCentralLuzon
        ? "4 Luglio 1946: cessa il Commonwealth statunitense (Trattato di Manila) e nasce la Terza Repubblica delle Filippine (Manuel Roxas). Nel Luzon centrale monta la guerriglia contadina degli Hukbalahap."
        : "4 Luglio 1946: piena indipendenza della Repubblica delle Filippine dagli Stati Uniti (Trattato di Manila; già membro fondatore ONU dal 1945).",
    };
  }

  // ── 4. CINA, MANCIURIA (RITIRO URSS 3 MAG 1946) & GUERRA CIVILE ──
  if (fid === 'CHN_LIAONING' || fid === 'CHN_JILIN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      adminEntity: 'Repubblica di Cina (KMT — Riconquista Manciuria Meridionale 1946)',
      note: "3 Maggio 1946: l'URSS completa il ritiro delle principali truppe dalla Manciuria (conservando però la base navale di Port Arthur e diritti congiunti su Dairen). Fallita la tregua di Marshall, il KMT riconquista Siping, Changchun e Jilin.",
    };
  }
  if (
    fid === 'CHN_HEILONGJIANG' ||
    fid === 'CHN_MANCHUKUO_XINGAN_NORTH' ||
    fid === 'CHN_MANCHUKUO_XINGAN_SOUTH'
  ) {
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      adminEntity: 'Partito Comunista Cinese (PCC — Base Manciuria Settentrionale · Harbin 1946)',
      note: "31 Dicembre 1946: dopo l'evacuazione sovietica del 3 maggio 1946, il PCC (Lin Biao) consolida la Manciuria settentrionale attorno ad Harbin come roccaforte nella guerra civile cinese.",
    };
  }
  if (fid === 'CHN_SHAANXI') {
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: "Shaanxi Settentrionale (Yan'an) — Quartier Generale PCC (Ancora Rosso al 31 Dic 1946)",
      note: "31 Dicembre 1946: la roccaforte storica comunista di Yan'an resiste ancora sotto il PCC. Anti-anacronismo: Yan'an cadrà alle forze KMT solo nel marzo 1947.",
    };
  }
  if (fid === 'CHN_SHANDONG') {
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      adminEntity: 'Partito Comunista Cinese (PCC — Basi Rurali dello Shandong 1946)',
      note: "31 Dicembre 1946: vaste aree rurali dello Shandong restano in mano al PCC mentre la guerra civile cinese infuria su larga scala.",
    };
  }
  if (fid === 'CHN_TAIWAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      note: "31 Dicembre 1946: provincia della Repubblica di Cina. Anti-anacronismo: l'Incidente del 28 febbraio 1947 (228) non è ancora avvenuto.",
    };
  }

  // ── 5. INDOCINA FRANCESE, RESTITUZIONI DAL SIAM (17 NOV) & 1ª GUERRA D'INDOCINA ──
  if (SIAM_RETURNED_1946_FIDS.has(fid)) {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity: 'Indocina Francese (Territori Restituiti dal Siam — Trattato di Washington 17 Nov 1946)',
      note: "17 Novembre 1946: col Trattato di Washington il Siam annulla il Trattato di Tokyo del 1941 e restituisce all'Indocina Francese Battambang, Siem Reap occidentale, Xaignabouli e la riva destra di Champasak.",
    };
  }
  if (VN_VIE_DEC1946_FIDS.has(fid)) {
    const isHanoi = fid === 'VNHN';
    return {
      ...res,
      o: 'VIE',
      fac: 'Comintern',
      name: isHanoi ? "Hà Nội — Scoppio della Prima Guerra d'Indocina (19 Dic 1946)" : res.name,
      adminEntity: 'Repubblica Democratica del Vietnam (DRV — Việt Minh)',
      note: isHanoi
        ? "19 Dicembre 1946: falliti i colloqui di Fontainebleau e dopo il bombardamento di Haiphong (23 nov), esplode la Prima Guerra d'Indocina ad Hanoi. Al 31 dicembre si combatte in città mentre il Việt Minh ripiega verso il Việt Bắc."
        : "31 Dicembre 1946: evacuate a metà 1946 le truppe cinesi KMT, il nord del Vietnam è teatro dello scoppio della Prima Guerra d'Indocina contro il corpo di spedizione francese.",
    };
  }
  if (VN_FRA_DEC1946_FIDS.has(fid)) {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity:
        fid === 'VNHP'
          ? 'Indocina Francese (Haiphong — Occupata dopo il Bombardamento del 23 Nov 1946)'
          : fid === 'VNSG'
            ? 'Indocina Francese — Repubblica Autonoma di Cocincina (1° Giu 1946)'
            : 'Indocina Francese (CEFEO — Guerra d\'Indocina Dic 1946)',
      note:
        fid === 'VNHP'
          ? '23 Novembre 1946: il bombardamento navale francese di Haiphong precede l\'esplosione della Prima Guerra d\'Indocina ad Hanoi (19 dic 1946).'
          : '31 Dicembre 1946: forze francesi (CEFEO) controllano Cocincina, sud Annam e principali porti (ritirate le forze britanniche SEAC).',
    };
  }

  // ── 6. INDONESIA (YOGYAKARTA, RITIRO AFNEI, LINGGADJATI & NIT) ──
  if (fid === 'IDJK') {
    return {
      ...res,
      o: 'HOL',
      fac: 'Alleati',
      name: 'Batavia / Giacarta — Enclave Olandese dopo il Ritiro Britannico AFNEI (30 Nov 1946)',
      adminEntity: 'Indie Orientali Olandesi (Amministrazione NICA / KNIL)',
      note: '30 Novembre 1946: completato lo sgombero delle forze britannico-indiane AFNEI, i Paesi Bassi presidiano direttamente Batavia/Giacarta e le teste di ponte urbane.',
    };
  }
  if (IDN_REP_DEC1946_FIDS.has(fid)) {
    return {
      ...res,
      o: 'IDN',
      name: fid === 'IDYO' ? "Yogyakarta — Capitale della Repubblica d'Indonesia (dal 4 Gennaio 1946)" : res.name,
      note: "31 Dicembre 1946: con l'intesa di Linggadjati (parafata il 15 nov 1946, firma formale mar 1947), i Paesi Bassi riconoscono de facto la Repubblica d'Indonesia nell'entroterra di Giava, Madura e Sumatra. Anti-anacronismo: nessuna Operatie Product fino al luglio 1947.",
    };
  }
  if (IDN_NIT_HOL_FIDS.has(fid)) {
    return {
      ...res,
      o: 'HOL',
      fac: 'Alleati',
      adminEntity: "Stato dell'Indonesia Orientale (NIT — Denpasar, 24 Dic 1946 · Egida Olandese)",
      note: "24 Dicembre 1946: alla conferenza di Denpasar i Paesi Bassi istituiscono lo Stato federale dell'Indonesia Orientale (NIT) su Celebes, Molucche, Bali e Piccole Isole della Sonda.",
    };
  }

  // ── 7. GRECIA — SCOPPIO DELLA GUERRA CIVILE (DSE) & DODECANESO UK ──
  if (DSE_DEC1946_FIDS.has(fid)) {
    return {
      ...res,
      o: 'DSE',
      fac: 'Comintern',
      adminEntity: 'Esercito Democratico Greco (DSE — Markos Vafiadis · Guerra Civile Greca 1946)',
      note: '30 Marzo – Dicembre 1946: dopo l\'attacco a Litochoro e il referendum monarchico (1° set), il DSE di Markos Vafiadis controlla le catene montane settentrionali lungo i confini con Albania, Jugoslavia e Bulgaria.',
    };
  }
  if (fid === 'EL421') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      note: '31 Dicembre 1946: il Dodecaneso resta sotto Amministrazione Militare Britannica (cessione alla Grecia solo coi Trattati di Pace di Parigi del 1947).',
    };
  }

  // ── 8. EUROPA (KALININGRAD, SAAR, GERMANIA 4 ZONE, TRIESTE, ALTO ADIGE, DOM, FÆR ØER) ──
  if (fid === 'DE_HIST_KONIGSBERG') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Kaliningrad (ex Königsberg — Oblast' di Kaliningrad, RSFSR · 4 Luglio 1946)",
      adminEntity: "URSS — Oblast' di Kaliningrad (RSFSR · Ridenominata il 4 Luglio 1946)",
      note: "Istituita nell'aprile 1946 come oblast' sovietica; il 4 luglio 1946 la città di Königsberg viene ufficialmente rinominata Kaliningrad.",
    };
  }
  if (SAAR_FIDS.has(fid)) {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      adminEntity: 'Saar — Barriera Doganale Francese (22 Dic 1946 · Pre-Protettorato 1947)',
      note: '22 Dicembre 1946: la Francia erige una barriera doganale attorno alla Saar separandola economicamente dal resto della zona francese. Anti-anacronismo: la Costituzione del Protettorato autonomo entrerà in vigore solo nel dicembre 1947.',
    };
  }
  if (fid.startsWith('DE') && fid !== 'DE_RATIBOR_OBERSCHLESIEN' && fid !== 'DE_SCHLOCHAU_GRENZMARK' && fid !== 'DE_HIST_MARIENWERDER') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1946: Germania ancora su 4 zone distinte (l'accordo sulla Bizona del 2 dic entra in vigore solo il 1° gen 1947; istituiti i Länder NRW 23 ago, Rheinland-Pfalz 30 ago e Niedersachsen 1° nov; Prussia abolita solo il 25 feb 1947).`,
    };
  }
  if (fid === 'ITH43' || fid === 'ITH44' || fid === 'HR036') {
    return {
      ...res,
      o: 'AMG',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1946: Venezia Giulia ancora divisa lungo la Linea Morgan (Zona A AMG / Zona B RFPJ). Anti-anacronismo: il Territorio Libero di Trieste (TLT) non esiste ancora (1947).`,
    };
  }
  if (fid === 'ITH10') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}5 Settembre 1946: firmato a Parigi l'Accordo De Gasperi–Gruber che garantisce l'autonomia tutelata dell'Alto Adige / Südtirol entro i confini della Repubblica Italiana.`,
    };
  }
  if (FRA_DOM_1946_FIDS.has(fid)) {
    return {
      ...res,
      o: 'FRA',
      note: `${res.note ? res.note + ' ' : ''}19 Marzo 1946: elevato a Dipartimento d'Oltremare (DOM) della Repubblica Francese.`,
    };
  }
  if (fid === 'FO_FAROE_HIST') {
    return {
      ...res,
      o: 'DEN',
      note: '14 Settembre 1946: referendum indipendentista annullato dal parlamento danese (Home Rule Act solo nel 1948).',
    };
  }

  // ── 9. MALESIA, SINGAPORE, BORNEO & INDIA BRITANNICA ──
  if (UK_MALAYA_BORNEO_FIDS.has(fid)) {
    const label =
      fid === 'SG01'
        ? 'Colonia della Corona di Singapore (1° Aprile 1946)'
        : fid === 'MY13'
          ? 'Colonia della Corona di Sarawak (1° Luglio 1946)'
          : fid === 'MY12'
            ? 'Colonia della Corona di North Borneo & Labuan (15 Luglio 1946)'
            : fid === 'MM_SHA'
              ? 'Stati Shan — Restituiti dal Siam al Regno Unito (1° Gennaio 1946)'
              : 'Malayan Union (1° Aprile 1946 · Stati Malesi, Penang & Malacca)';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: label,
      note: '31 Dicembre 1946: riorganizzazione postbellica britannica (Accordo Anglo-Siamese 1° gen, Malayan Union e Singapore 1° apr, Colonie della Corona Sarawak 1° lug e North Borneo/Labuan 15 lug 1946).',
    };
  }
  if (fid === 'HIST_XX_INDIA' || fid.startsWith('IN_') || fid.startsWith('PK_')) {
    return {
      ...res,
      o: 'RAJ',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1946: India Britannica ancora unita (Direct Action Day 16 ago 1946, Governo ad Interim Nehru dal 2 set 1946). Anti-anacronismo: nessuna spartizione India/Pakistan prima dell'agosto 1947.`,
    };
  }

  return res;
}
