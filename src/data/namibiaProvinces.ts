import { ResolvedTerritory, FactionType } from '../types';

function makeResult(
  o: string,
  name: string,
  note?: string,
  fac?: FactionType,
  adminEntity?: string
): ResolvedTerritory {
  return { o, name, note, fac, adminEntity };
}

export interface NamibiaProvinceInfo {
  id: string;
  iso: string;
  cntrCode: string;
  name: string;
  modernName: string;
  historicalName: string;
  adminTitle: string;
  capital: string;
  region: string;
  historicalToponym: string;
  s0_1: string;
  s2_4: string;
  s5: string;
  s6: string;
  s7: string;
  s8: string;
  getNote: (s: number) => string;
  getHistoricalName: (s: number) => string;
  getAdminTitle: (s: number) => string;
  getSovereign: (s: number, ctx?: any) => string;
  getFaction: (s: number, ctx?: any) => FactionType;
}

export const NAMIBIA_PROVINCES_META: Record<string, NamibiaProvinceInfo> = {
  SAF_SWA: {
    id: 'SAF_SWA',
    iso: 'NA',
    cntrCode: 'NA',
    name: 'South West Africa',
    modernName: 'Namibia',
    historicalName: 'Suidwes-Afrika / South West Africa (Windhoek)',
    adminTitle: 'League of Nations Mandate (Union of South Africa)',
    capital: 'Windhoek',
    region: 'South West Africa',
    historicalToponym: 'Suidwes-Afrika (Windhoek)',
    s0_1: '1936-1937: Mandato di Classe C della Società delle Nazioni amministrato dall\'Unione Sudafricana (Amministratore David Gideon Conradie). Il territorio è scosso dalle frizioni tra i coloni boero-britannici e la minoranza tedesca (Deutscher Bund für Südwestafrika) galvanizzata dalla propaganda nazionalsocialista del Terzo Reich. La Commissione van Zyl suggerisce di incorporare il SWA come quinta provincia dell\'Unione, suscitando le vibranti proteste diplomatiche di Berlino a Ginevra.',
    s2_4: '1938 - Settembre 1939: Alta tensione per le attività della gioventù hitleriana e delle cellule NSDAP/Auslandsorganisation. Nell\'aprile 1939 il governo di Pretoria invia 300 agenti armati della South African Police a presidiare Windhoek e Swakopmund per sventare tentativi di sovversione. Il 6 settembre 1939, con l\'insediamento del Generale Jan Smuts a Primo Ministro dell\'Unione Sudafricana, il SWA entra formalmente in guerra a fianco della Gran Bretagna.',
    s5: 'Novembre 1939 - Maggio 1940: Applicazione delle leggi d\'emergenza bellica nel SWA. Centinaia di residenti tedeschi di cittadinanza del Reich vengono arrestati e internati nei campi di sicurezza dell\'Unione (Andalusia e Baviaanspoort). Reclutamento di volontari per la Union Defence Force (UDF) tra la popolazione locale e controllo serrato delle comunicazioni radio e costiere.',
    s6: 'Giugno - Agosto 1940: Dichiarazione di guerra all\'Italia fascista (11 giugno 1940). Le truppe sudafricane della 1st South African Infantry Division partono per l\'Africa Orientale (Kenya). La costa del South West Africa e le rotte atlantiche vengono sorvegliate da squadriglie marittime della South African Air Force (SAAF) da Windhoek e Walvis Bay contro corsari e sommergibili tedeschi.',
    s7: 'Autunno 1940: Mobilitazione economica e mineraria totale del Mandato. La Consolidated Diamond Mines (CDM) di Ernest Oppenheimer a Oranjemund, le miniere di piombo, zinco e vanadio di Tsumeb e Grootfontein e l\'allevamento di karakul forniscono valuta pregiata e materiali strategici vitali per lo sforzo bellico dell\'Impero Britannico.',
    s8: 'Aprile 1941: Mentre le divisioni del Sudafrica entrano vittoriose ad Addis Abeba (6 aprile 1941) sconfiggendo le forze dell\'AOI italiana, il South West Africa consolida la propria sicurezza interna. Smuts ribadisce che il Mandato costituisce parte integrante della sfera geostrategica sudafricana, escludendo ogni futura cessione territoriale a potenze straniere.',
    getNote(s: number): string {
      if (s >= 67) {
        return "21 Marzo / 23 Aprile – 31 Dicembre 1990 (Repubblica di Namibia — Indipendenza Sovrana): il 21 marzo 1990 cessa definitivamente l'amministrazione sudafricana e la missione ONU UNTAG; nasce la Repubblica di Namibia con capitale Windhoek e Presidente Sam Nujoma (SWAPO · membro ONU dal 23 aprile 1990 · bandiera NAM_1990). Eccezione critica: l'enclave portuale di Walvis Bay e le 12 Isole del Pinguino restano sotto sovranità diretta del Sudafrica (SAF) fino al 1° marzo 1994.";
      }
      if (s >= 43) {
        return "26 Agosto – 27 Ottobre – 31 Dicembre 1966 (Africa del Sud-Ovest / Namibia — Inizio Guerra d'Indipendenza SWAPO & Ris. ONU 2145): il 26 agosto 1966 a Omugulugwombashe (Ovamboland) forze sudafricane attaccano il campo guerrigliero della SWAPO (PLAN), segnando l'inizio ufficiale della lotta armata d'indipendenza namibiana. Il 27 ottobre 1966 l'Assemblea Generale ONU approva la Risoluzione 2145 (XXI) che revoca formalmente il Mandato del Sudafrica dichiarando il territorio sotto responsabilità diretta delle Nazioni Unite; al 31 dicembre 1966 Pretoria respinge tuttavia la revoca e mantiene il pieno controllo militare ed amministrativo de facto.";
      }
      if (s >= 19) return '1946-1947: Contenzioso sul Mandato dell\'Africa del Sud-Ovest alle Nazioni Unite. L\'Unione Sudafricana di Jan Smuts rifiuta di sottoporre il South West Africa (Africa del Sud-Ovest) al regime di Amministrazione Fiduciaria ONU (Resolution 65 dell\'Assemblea Generale, dicembre 1946) e continua ad amministrare direttamente il territorio tramite l\'Amministratore Petrus Imker Hoogenhout.';
      if (s <= 1) return this.s0_1;
      if (s <= 4) return this.s2_4;
      if (s === 5) return this.s5;
      if (s === 6) return this.s6;
      if (s === 7) return this.s7;
      return this.s8;
    },
    getHistoricalName(s: number): string {
      if (s >= 67) return 'Repubblica di Namibia (Indipendenza 21 Mar 1990 · Sam Nujoma / SWAPO · Walvis Bay Ancora SAF)';
      if (s >= 43) return 'Africa del Sud-Ovest / Namibia (Occupazione De Facto Sudafrica · Mandato Revocato ONU Ris. 2145 · Guerriglia SWAPO)';
      if (s >= 19) return 'South West Africa / Suidwes-Afrika (Amministrazione Sudafricana — Disputa ONU)';
      if (s <= 3) return 'Suidwes-Afrika / South West Africa (Windhoek)';
      if (s <= 5) return 'South West Africa — Mandated Territory (UDF Wartime Control)';
      if (s <= 7) return 'South West Africa (Allied War Mobilization — Windhoek)';
      return 'South West Africa / Suidwes-Afrika (Allied Base — Jan Smuts Administration)';
    },
    getAdminTitle(s: number): string {
      if (s >= 67) return 'Republic of Namibia (President Sam Nujoma · SWAPO · Windhoek · Independent 21 Mar 1990 · UN 23 Apr 1990)';
      if (s >= 43) return 'Republic of South Africa De Facto Occupation of South West Africa (Mandate Revoked by UNGA Res. 2145, 27 Oct 1966 · SWAPO PLAN Insurgency in Ovamboland)';
      if (s >= 19) return 'Union of South Africa Administration of SWA (Administrator P.I. Hoogenhout — Windhoek)';
      if (s <= 3) return 'League of Nations Mandate (Union of South Africa — Administrator David G. Conradie)';
      if (s <= 5) return 'Union of South Africa Mandate (National Emergency Regulations)';
      return 'South African Mandate / Allied Strategic Territory (Gov. David G. Conradie)';
    },
    getSovereign(s: number): string {
      return s >= 67 ? 'NAM' : 'SAF';
    },
    getFaction(s: number): FactionType {
      if (s >= 67) return 'Neutrale';
      return s >= 4 ? 'Alleati' : 'Neutrale';
    },
  },

  WALVIS_BAY: {
    id: 'WALVIS_BAY',
    iso: 'ZA',
    cntrCode: 'ZA',
    name: 'Walvis Bay',
    modernName: 'Walvis Bay (Namibia)',
    historicalName: 'Walvis Bay (Exclave of the Union of South Africa)',
    adminTitle: 'Port and Settlement of Walvis Bay (Cape Province, South Africa)',
    capital: 'Walvis Bay',
    region: 'South Africa / Atlantic Coast',
    historicalToponym: 'Walvisbaai (Walvis Bay)',
    s0_1: '1936-1937: Porto franco ed exclave costiera atlantica appartenente de jure alla Provincia del Capo dell\'Unione Sudafricana (annessa dalla Corona britannica nel 1878 e incorporata nel 1884). Sebbene amministrata civilmente per prossimità dal South West Africa in base all\'Atto 24 del 1922, costituisce territorio sovrano inalienabile del Sudafrica e il principale sbocco portuale di acque profonde dell\'Africa Sud-Occidentale.',
    s2_4: '1938 - Settembre 1939: Con l\'entrata in guerra del Sudafrica il 6 settembre 1939 sotto il premier Jan Smuts, il porto di Walvis Bay viene elevato a punto di controllo strategico per l\'intercettazione delle navi mercantili tedesche in navigazione nell\'Atlantico meridionale e l\'interdizione del contrabbando verso il SWA.',
    s5: 'Novembre 1939 - Maggio 1940: Istituzione della Walvis Bay Naval Detachment e installazione di batterie costiere d\'artiglieria per la difesa del porto. La Seaward Defence Force (SDF) del Sudafrica avvia il pattugliamento delle acque territoriali contro incursioni di navi corsare come l\'Atlantis o l\'Orion della Kriegsmarine.',
    s6: 'Giugno - Agosto 1940: Dopo la caduta della Francia e l\'entrata in guerra dell\'Italia (giugno 1940), il Mediterraneo viene interdetto alla flotta mercantile alleata. Walvis Bay diviene una stazione di rifornimento carbone e scalo d\'emergenza di prim\'ordine lungo la circumnavigazione dell\'Africa (Cape Route) verso l\'Egitto e l\'India.',
    s7: 'Autunno 1940: Potenziamento della base aerea costiera per idrovolanti e aerei da pattugliamento della SAAF (South African Air Force). Il porto gestisce l\'imbarco dei concentrati di minerali strategici e delle scorte alimentari dirette in Gran Bretagna.',
    s8: 'Aprile 1941: Roccaforte atlantica consolidata della marina e dell\'aviazione sudafricana. Walvis Bay garantisce la protezione dei convogli oceanici WS ("Winston Specials") diretti in Medio Oriente attraverso il Capo di Buona Speranza, respingendo ogni minaccia sottomarina dell\'Asse.',
    getNote(s: number): string {
      if (s >= 68) return "31 Dicembre 1991 (Walvis Bay & 12 Isole del Pinguino — Exclave Portuale della Repubblica del Sudafrica): dopo l'indipendenza namibiana (21 mar 1990), Walvis Bay — incorporata direttamente nella Provincia del Capo dal 1977 ed esclusa dalla missione ONU UNTAG — resta exclave sovrana del Sudafrica (Pres. F. W. de Klerk). I negoziati bilaterali con Windhoek porteranno alla Joint Administrative Authority (nov 1992) e al trasferimento alla Namibia solo il 1° marzo 1994.";
      if (s >= 67) return '21 Marzo – 31 Dicembre 1990 (Walvis Bay — Exclave Portuale della Repubblica del Sudafrica): nonostante l’indipendenza della Namibia (21 mar 1990), Pretoria conserva la sovranità diretta e l’amministrazione sull’enclave portuale di Walvis Bay (incorporata nella Provincia del Capo) e sulle 12 Isole del Pinguino fino al trasferimento del 1° marzo 1994.';
      if (s >= 54) return '1° Settembre 1977 – 1989 (Walvis Bay — Provincia del Capo, Sudafrica): con la Proclamazione R.202 del 1977 Pretoria trasferisce l’amministrazione di Walvis Bay dal South West Africa direttamente alla Provincia del Capo (escludendola anche dal mandato ONU UNTAG del 1989).';
      if (s >= 19) return '1947: Porto franco e territorio sovrano sudafricano appartenente alla Provincia del Capo, snodo commerciale atlantico per le esportazioni minerarie dell\'Africa del Sud-Ovest nel dopoguerra.';
      if (s <= 1) return this.s0_1;
      if (s <= 4) return this.s2_4;
      if (s === 5) return this.s5;
      if (s === 6) return this.s6;
      if (s === 7) return this.s7;
      return this.s8;
    },
    getHistoricalName(s: number): string {
      if (s >= 68) return 'Walvis Bay & Penguin Islands (Exclave Portuale Sovrana del Sudafrica · Dic 1991 · Esclusa da Namibia fino al 1994)';
      if (s >= 67) return 'Walvis Bay & Penguin Islands (Exclave Portuale Sovrana del Sudafrica · Esclusa da Namibia fino al 1994)';
      if (s >= 54) return 'Walvis Bay (Exclave della Provincia del Capo — Sudafrica · Proclamazione R.202 del 1977)';
      if (s >= 38) return 'Walvis Bay (Exclave della Provincia del Capo — Repubblica del Sudafrica)';
      if (s >= 19) return 'Walvis Bay (Exclave Portuale dell\'Unione Sudafricana)';
      if (s <= 3) return 'Walvis Bay (Exclave of the Union of South Africa)';
      if (s <= 5) return 'Walvis Bay Naval Station (Cape Province, South Africa)';
      return 'Walvis Bay Fortress & Allied Port (Union of South Africa)';
    },
    getAdminTitle(s: number): string {
      if (s >= 67) return 'Republic of South Africa — Port and Settlement of Walvis Bay (Cape Province · Sovereign Exclave until 1 Mar 1994)';
      if (s >= 38) return 'Port of Walvis Bay (Cape Province — Republic of South Africa)';
      if (s >= 19) return 'Port of Walvis Bay (Cape Province Administration — Union of South Africa)';
      if (s <= 3) return 'Port and Settlement of Walvis Bay (Cape Province Administration)';
      if (s <= 6) return 'South African Seaward Defence Force & Port Command (Walvis Bay)';
      return 'Union Defence Force — Walvis Bay Fortress Command';
    },
    getSovereign(s: number): string {
      return 'SAF';
    },
    getFaction(s: number): FactionType {
      return s >= 38 ? 'Neutrale' : s >= 4 ? 'Alleati' : 'Neutrale';
    },
  },
};

/**
 * Risolve un'entità del South West Africa o Walvis Bay tenendo conto della timeline (step 0-8).
 */
export function resolveNamibiaProvince(
  idOrKey: string,
  s: number,
  ctx?: any
): ResolvedTerritory | null {
  if (!idOrKey) return null;
  const k = idOrKey.toLowerCase().trim();
  let meta: NamibiaProvinceInfo | undefined;

  if (k.includes('walvis') || k.includes('walbis') || k === 'walvis_bay') {
    meta = NAMIBIA_PROVINCES_META['WALVIS_BAY'];
  } else if (
    k.includes('south west africa') ||
    k.includes('south-west africa') ||
    k.includes('south_west_africa') ||
    k.includes('suidwes') ||
    k.includes('südwest') ||
    k.includes('namibia') ||
    k === 'saf_swa' ||
    k === 'na'
  ) {
    meta = NAMIBIA_PROVINCES_META['SAF_SWA'];
  }

  if (!meta) return null;

  const sov = meta.getSovereign(s, ctx);
  const fac = meta.getFaction(s, ctx);
  const isWalvis = meta.id === 'WALVIS_BAY';
  const histName =
    !isWalvis && s === 66
      ? `${meta.name} — Namibia (Transizione ONU UNTAG 1° Apr & Vittoria SWAPO Nov 1989 · Sovranità SAF Pre-Mar 1990)`
      : !isWalvis && s === 65
      ? `${meta.name} — Africa del Sud-Ovest / Namibia (Accordi di New York 22 Dic · Ancora Amministrazione Sudafricana Pre-1990)`
      : meta.getHistoricalName(s);
  const adm =
    !isWalvis && s === 66
      ? 'Republic of South Africa / UNTAG Transition (Res. 435 · 1 Apr 1989 · SWAPO Victory Nov 1989 · Independence 21 Mar 1990)'
      : !isWalvis && s === 65
      ? 'Republic of South Africa — South-West Africa / Namibia (NY Accords 22 Dec 1988 · UNTAG 1 Apr 1989 · Independence 1990)'
      : meta.getAdminTitle(s);
  const note =
    !isWalvis && s === 66
      ? "1° Aprile – 31 Dicembre 1989 (Namibia — Transizione UNTAG Risoluzione ONU 435): in attuazione degli Accordi di New York, il 1° aprile 1989 si avvia la missione ONU UNTAG (co-bandiera UN_1947). Alle elezioni per l'Assemblea Costituente del 7–11 novembre 1989 vince la SWAPO di Sam Nujoma (57,3%). Al 31 dicembre 1989 la sovranità formale resta ancora sudafricana (SAF) fino all'indipendenza del 21 marzo 1990."
      : !isWalvis && s === 65
      ? "22 Dicembre – 31 Dicembre 1988 (Namibia / South-West Africa — Accordi Tripartiti di New York): con la firma degli Accordi di New York tra Angola, Cuba e Sudafrica (22 dicembre 1988), Pretoria s'impegna ad attuare la Risoluzione ONU 435 per la transizione all'indipendenza della Namibia a partire dal 1° aprile 1989 (indipendenza piena solo il 21 marzo 1990). Al 31 dicembre 1988 l'intero territorio rimane sotto sovranità e amministrazione del Sudafrica (SAF)."
      : meta.getNote(s);

  return makeResult(sov, histName, note, fac, adm);
}

/**
 * Popola il dizionario storico con toponimi e denominazioni per SWA e Walvis Bay.
 */
export function populateNamibiaToponyms(dict: Record<string, any>): void {
  if (!dict['SAF']) dict['SAF'] = {};

  for (const key of ['SAF_SWA', 'WALVIS_BAY']) {
    const item = NAMIBIA_PROVINCES_META[key];
    const match = {
      historicalName: item.historicalName,
      adminTitle: item.adminTitle,
      historicalNote: item.s0_1,
      name: item.name,
      modernName: item.modernName,
      capital: item.capital,
      note: item.s0_1,
    };
    const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const lowId = item.id.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const lowIso = item.iso.toLowerCase().replace(/[^a-z0-9]/g, '_');

    dict['SAF'][normName] = match;
    dict['SAF'][lowId] = match;
    dict['SAF'][lowIso] = match;

    // Flat compatibility
    dict[lowId] = match;
    dict[lowIso] = match;
    dict[normName] = match;
  }
}
