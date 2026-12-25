/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1945 (Step 84 intercalato tra SET 1945 e SET 1947).
 *
 * Architettura anti-leak:
 * - applyDec1945Overrides(feature, base18) riceve sempre lo stato consolidato di SET 1945 (step = 18, <= 30 Set 1945)
 *   ed applica esclusivamente i delta storici dell'ottobre–dicembre 1945 + consolidamenti e note anti-1946.
 * - ZERO regole post-1945 (1946–1999) possono mai scattare su step === 84.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

// Governo Popolare dell'Azerbaigian (Tabriz — 12 Dic 1945, Ja'far Pishevari, protezione militare URSS)
const AZR_1945_FIDS = new Set([
  'IRN_EAZ', // Azerbaigian Orientale (Tabriz)
  'IRN_ARD', // Ardabil
  'IRN_ZAN', // Zanjan
]);

// Resto delle province iraniane settentrionali ancora presidiate dall'Armata Rossa al 31 dic 1945 (scadenza 2 mar 1946)
const IRN_SOV_NORTH_FIDS = new Set([
  'IRN_GIL', 'IRN_MAZ', 'IRN_GLS', 'IRN_KRN', 'IRN_KRR', 'IRN_SEM', 'IRN_QAZ',
]);

// Vietnam — Nord del 16° Parallelo (DRV di Hồ Chí Minh + presidio alleato di disarmo KMT cinese; 33 province)
const VN_NORTH_16_FIDS = new Set([
  'VN03', 'VN04', 'VN01', 'VN02', 'VN53', 'VN07', 'VN09', 'VN06', 'VN69', 'VN71',
  'VN54', 'VN70', 'VN68', 'VN13', 'VN56', 'VNHN', 'VN61', 'VN05', 'VNHP', 'VN66',
  'VN14', 'VN63', 'VN20', 'VN67', 'VN18', 'VN21', 'VN22', 'VN23', 'VN24', 'VN25_N',
  'VN25_S', 'VN26', 'VNDN',
]);

// Vietnam — Sud del 16° Parallelo (rientro anglo-francese SEAC/Leclerc a Saigon e Cocincina; 31 province)
const VN_SOUTH_16_FIDS = new Set([
  'VN27', 'VN29', 'VN28', 'VN31', 'VN30', 'VN32', 'VN33', 'VN34', 'VN72', 'VN58',
  'VN35', 'VN36', 'VN37', 'VN57', 'VN40', 'VN39', 'VN41', 'VN45', 'VNSG', 'VN43',
  'VN44', 'VN46', 'VNCT', 'VN50', 'VN49', 'VN47', 'VN73', 'VN51', 'VN55', 'VN52',
  'VN59',
]);

// Manciuria (Dongbei) ancora occupata dall'URSS al 31 dic 1945 (ritiro finale mar–mag 1946)
const MANCHURIA_FIDS = new Set([
  'CHN_LIAONING',
  'CHN_JILIN',
  'CHN_HEILONGJIANG',
  'CHN_MANCHUKUO_XINGAN_NORTH',
  'CHN_MANCHUKUO_XINGAN_SOUTH',
]);

// Fasce indocinesi annesse dalla Thailandia nel 1941 (conservate de facto fino al Trattato di Washington nov 1946)
const THAI_1941_IND_FIDS = new Set([
  'KH1', 'KH2', 'KH9', 'KH22', 'KH24',
]);

export function applyDec1945Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. IRAN SETTENTRIONALE & GOVERNO POPOLARE DELL'AZERBAIGIAN (TABRIZ, 12 DIC 1945) ──
  if (AZR_1945_FIDS.has(fid)) {
    const labelMap: Record<string, string> = {
      IRN_EAZ: "Azerbaigian Orientale (Tabriz) — Governo Popolare dell'Azerbaigian (12 Dic 1945)",
      IRN_ARD: "Ardabil — Governo Popolare dell'Azerbaigian (Protettorato URSS · Dic 1945)",
      IRN_ZAN: "Zanjan — Fronte Meridionale del Governo Popolare dell'Azerbaigian (Dic 1945)",
    };
    return {
      ...res,
      o: 'AZR_1945',
      fac: 'Comintern',
      name: labelMap[fid] || res.name,
      adminEntity: "Governo Popolare dell'Azerbaigian (Ja'far Pishevari · Protezione Militare URSS)",
      note: "12 Dicembre 1945: sotto protezione delle truppe sovietiche ancora stanziate nell'Iran settentrionale, il Partito Democratico dell'Azerbaigian di Ja'far Pishevari proclama a Tabriz il Governo Popolare dell'Azerbaigian. Anti-anacronismo: la Repubblica curda di Mahabad non esiste ancora (sarà proclamata solo il 22 gennaio 1946).",
    };
  }
  if (fid === 'IRN_WAZ') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Azerbaigian Occidentale (Rezaieh / area Mahabad) — Occupazione Militare URSS (Dic 1945)',
      adminEntity: "URSS — Presidio dell'Armata Rossa nell'Iran Settentrionale (Pre-Mahabad 1946)",
      note: "31 Dicembre 1945: l'area di Rezaieh e Mahabad resta sotto occupazione militare sovietica (scadenza di evacuazione fissata al 2 marzo 1946). Anti-anacronismo critico: la Repubblica curda di Mahabad NON è ancora proclamata (nascita il 22 gennaio 1946).",
    };
  }
  if (fid === 'IRN_KRD') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1945: altopiano curdo ancora fuori da entità separatiste; la Repubblica curda di Mahabad verrà proclamata solo il 22 gennaio 1946.`,
    };
  }
  if (IRN_SOV_NORTH_FIDS.has(fid)) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1945: le truppe dell'URSS presidiano ancora l'Iran settentrionale (evacuazione prevista entro il 2 marzo 1946, completata solo nella primavera 1946).`,
    };
  }

  // ── 2. VIETNAM — DIVISIONE PROVVISORIA AL 16° PARALLELO ──
  if (VN_NORTH_16_FIDS.has(fid)) {
    return {
      ...res,
      o: 'VIE',
      fac: res.fac || 'Comintern',
      adminEntity: 'Repubblica Democratica del Vietnam (DRV — Nord 16° Parallelo · Presidio KMT)',
      note: "31 Dicembre 1945: a nord del 16° parallelo il governo provvisorio DRV di Hồ Chí Minh ad Hanoi convive con le truppe nazionaliste cinesi (KMT) incaricate del disarmo giapponese. Anti-anacronismo: la Prima Guerra d'Indocina non è ancora scoppiata (19 dic 1946).",
    };
  }
  if (VN_SOUTH_16_FIDS.has(fid)) {
    const isSaigon = fid === 'VNSG';
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: isSaigon
        ? 'Saigon & Cocincina — Rientro Anglo-Francese SEAC/Leclerc (Sud 16° Parallelo · Dic 1945)'
        : res.name,
      adminEntity: 'Indocina Francese (Sud 16° Parallelo — Corpo di Spedizione Leclerc & Presidio Britannico SEAC)',
      note: "31 Dicembre 1945: a sud del 16° parallelo le forze britanniche/indiane (SEAC, Gen. Gracey) e il Corpo di Spedizione francese di Leclerc hanno ripreso Saigon e i principali centri urbani di Cocincina e Annam meridionale, mentre il Việt Minh contesta le aree rurali (pre-guerra aperta dic 1946).",
    };
  }

  // ── 3. INDONESIA — RIVOLUZIONE NAZIONALE (BATAVIA AFNEI/NICA, SURABAYA & YOGYAKARTA) ──
  if (fid === 'IDJK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Batavia / Giacarta — Enclave Anglo-Indiana AFNEI & Rientro NICA Olandese (Dic 1945)',
      adminEntity: 'Forze Alleate AFNEI (Regno Unito / India Britannica) con Rientro Amministrativo NICA Olandese',
      note: "31 Dicembre 1945: le forze britannico-indiane dell'AFNEI e i primi reparti olandesi NICA presidiano l'enclave urbana e portuale di Batavia/Giacarta. Tra fine dicembre 1945 e il 4 gennaio 1946 il governo repubblicano indonesiano di Sukarno e Hatta si trasferisce nell'interno verso Yogyakarta.",
    };
  }
  if (fid === 'IDYO') {
    return {
      ...res,
      o: 'IDN',
      name: 'Yogyakarta — Nuova Capitale di Transizione della Repubblica d\'Indonesia (Dic 1945)',
      note: "Fine Dicembre 1945: di fronte alla pressione militare anglo-olandese a Batavia/Giacarta, la Repubblica d'Indonesia avvia il trasferimento della propria capitale a Yogyakarta (completato il 4 gennaio 1946).",
    };
  }
  if (fid === 'IDJI') {
    return {
      ...res,
      o: 'IDN',
      name: 'Giava Orientale (Surabaya) — Entroterra Repubblicano & Battaglia di Surabaya (Nov 1945)',
      note: "31 Dicembre 1945: dopo la violenta Battaglia di Surabaya (10–24 novembre 1945) contro le forze britannico-indiane AFNEI, la città portuale è in mano alleata mentre l'entroterra di Giava Orientale resta roccaforte della Repubblica d'Indonesia.",
    };
  }
  if (fid === 'IDJT' || fid === 'IDSU') {
    const city = fid === 'IDJT' ? 'Semarang' : 'Medan';
    return {
      ...res,
      o: 'IDN',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1945: l'interno resta sotto controllo repubblicano indonesiano mentre forze britannico-indiane AFNEI e primi distaccamenti olandesi presidiano la testa di ponte urbana di ${city}.`,
    };
  }

  // ── 4. CINA, TAIWAN & MANCIURIA ──
  if (fid === 'CHN_TAIWAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      name: 'Taiwan & Pescadores — Restituzione Formale alla Repubblica di Cina (25 Ott 1945)',
      adminEntity: 'Repubblica di Cina (Provincia di Taiwan — Chen Yi · Retrocession Day 25 Ott 1945)',
      note: '25 Ottobre 1945: a Taipei il governatore generale giapponese Rikichi Andō firma l\'atto di resa restituendo ufficialmente Taiwan e le Isole Penghu (Pescadores) alla sovranità della Repubblica di Cina.',
    };
  }
  if (MANCHURIA_FIDS.has(fid)) {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: "31 Dicembre 1945: la Manciuria (Dongbei) è ancora occupata militarmente dall'URSS (ritiro completato solo tra marzo e maggio 1946). Il Trattato Sino-Sovietico del 14 agosto 1945 concede a Mosca diritti ferroviari, uso congiunto di Dairen e la base navale di Port Arthur; intanto riprendono gli scontri KMT–PCC con l'avvio della mediazione statunitense Marshall (dic 1945).",
    };
  }

  // ── 5. EUROPA, MEDITERRANEO & ANTI-ANACRONISMO 1946–1947 ──
  if (fid === 'DE_HIST_KONIGSBERG') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Königsberg — Prussia Orientale Settentrionale (Amministrazione Provvisoria URSS / RSFSR)',
      adminEntity: 'URSS — Amministrazione Militare Provvisoria di Königsberg (Accordi di Potsdam)',
      note: "31 Dicembre 1945: la porzione settentrionale della Prussia Orientale con Königsberg è assegnata all'amministrazione provvisoria dell'URSS (Potsdam, 1945). Anti-anacronismo critico: la ridenominazione in Kaliningrad avverrà solo il 4 luglio 1946.",
    };
  }
  if (fid === 'ITH43' || fid === 'ITH44' || fid === 'HR036') {
    return {
      ...res,
      o: 'AMG',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1945: Zona A della Venezia Giulia (Linea Morgan, 9 giugno 1945) sotto Governo Militare Alleato anglo-americano. Anti-anacronismo: il Territorio Libero di Trieste (TLT) NON esiste ancora (sarà istituito solo nel 1947).`,
    };
  }
  if (fid === 'EL421') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      note: '31 Dicembre 1945: il Dodecaneso (Rodi, Coo, Lero) resta sotto Amministrazione Militare Britannica dal maggio 1945. Anti-anacronismo: la cessione formale alla Grecia avverrà solo con i Trattati di Pace di Parigi del 1947.',
    };
  }
  if (fid === 'TANGER') {
    return {
      ...res,
      o: 'TANGER',
      fac: 'Neutrale',
      name: 'Zone Internationale de Tanger — Restaurata (11 Ottobre 1945)',
      note: "11 Ottobre 1945: in attuazione dell'Accordo di Parigi del 31 agosto 1945, la Spagna evacua Tangeri e viene ufficialmente restaurata la Zona Internazionale (rimossa l'insegna franchista).",
    };
  }
  if (THAI_1941_IND_FIDS.has(fid)) {
    return {
      ...res,
      o: 'SIA',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1945: la Thailandia avvia la rinuncia alle annessioni del 1943 (formalizzata il 1° gen 1946) ma conserva de facto fino al novembre 1946 le fasce indocinesi annesse nel 1941.`,
    };
  }
  if (fid.startsWith('SYR_') || fid.startsWith('LB')) {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1945: Stato sovrano e membro fondatore dell'ONU e della Lega Araba; ultime truppe britanniche e francesi in attesa di evacuazione (accordo del 13 dicembre 1945, ritiro completato nel 1946).`,
    };
  }

  return res;
}
