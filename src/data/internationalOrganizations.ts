export type OrgCategory = 'universal' | 'europe' | 'security' | 'regional';

export type OrgLifecycleStatus = 'inactive' | 'forming' | 'active' | 'crisis' | 'dissolved';

export type MemberRole =
  | 'Fondatore'
  | 'P5 · Veto'
  | 'Consiglio Permanente'
  | 'Membro'
  | 'Associato'
  | 'Osservatore'
  | 'Uscito'
  | 'Espulso'
  | 'Sospeso / Occupato'
  | 'Firmatario';

export interface OrgMemberEntry {
  code: string;
  label?: string;
  role: MemberRole;
  joinStep: number;
  leaveStep?: number; // primo step in cui lo Stato non è più membro attivo (es. uscita/annessione/espulsione)
  rejoinStep?: number; // eventuale step di rientro successivo a leaveStep (es. Indonesia all'ONU nel 1966)
  exitReason?: string;
  exitType?: 'Uscito' | 'Espulso' | 'Sospeso / Occupato';
}

export interface OrgPhaseNote {
  fromStep: number;
  toStep: number;
  status: OrgLifecycleStatus;
  statusLabel: string;
  phaseTitle: string;
  summary: string;
}

export interface OrgMilestone {
  step: number;
  dateLabel: string;
  title: string;
  detail: string;
}

export interface OrgOrgan {
  name: string;
  role: string;
}

export interface InternationalOrganization {
  id: string;
  acronym: string;
  name: string;
  officialName: string;
  category: OrgCategory;
  categoryLabel: string;
  accentColor: string;
  headquarters: string;
  foundedDate: string;
  dissolvedDate?: string;
  treaty: string;
  keyFigures: string;
  mission: string;
  keyArticles: string[];
  organs: OrgOrgan[];
  phases: OrgPhaseNote[];
  milestones: OrgMilestone[];
  members: OrgMemberEntry[];
}

export interface ResolvedOrgState {
  status: OrgLifecycleStatus;
  statusLabel: string;
  phaseTitle: string;
  summary: string;
  activeMembers: OrgMemberEntry[];
  formerMembers: OrgMemberEntry[];
}

// Normalizza eventuali alias cartografici per collegare le feature sulla mappa agli elenchi dei membri
const OWNER_ALIAS_MAP: Record<string, string> = {
  THA: 'SIA',
  PER: 'PRU',
  AUT: 'AUS',
  DFJ: 'YUG',
  KHM: 'CAM',
  VNM: 'VIE',
  ROK: 'KOR',
  RAU: 'UAR',
  GIN: 'GUI',
};

export function normalizeOwnerForOrg(code: string): string {
  const c = String(code || '').trim().toUpperCase();
  return OWNER_ALIAS_MAP[c] || c;
}

export const INTERNATIONAL_ORGANIZATIONS: InternationalOrganization[] = [
  // 1. SOCIETÀ DELLE NAZIONI
  {
    id: 'sdn',
    acronym: 'SdN',
    name: 'Società delle Nazioni',
    officialName: 'Société des Nations / League of Nations',
    category: 'universal',
    categoryLabel: 'Istituzione Universale',
    accentColor: '#5aa0c2',
    headquarters: 'Ginevra (Palais des Nations)',
    foundedDate: '10 Gennaio 1920',
    dissolvedDate: '20 Aprile 1946',
    treaty: 'Patto della Società delle Nazioni (Parte I del Trattato di Versailles, 1919)',
    keyFigures: 'Joseph Avenol (Segretario Gen. 1933–40) · Seán Lester (1940–46) · Aristide Briand · Édouard Benes',
    mission:
      'Prima organizzazione intergovernativa permanente a vocazione universale per il mantenimento della pace, la sicurezza collettiva, il disarmo e l’amministrazione dei Mandati coloniali.',
    keyArticles: [
      'Art. 10: Garanzia dell’integrità territoriale e dell’indipendenza politica di tutti i Membri contro aggressioni esterne.',
      'Art. 16: Sanzioni economiche, finanziarie e facoltà di espulsione contro lo Stato che ricorra illegalmente alla guerra.',
      'Art. 22: Sistema dei Mandati (Classe A, B, C) affidati alle potenze alleate sui territori ex-ottomani ed ex-tedeschi.',
    ],
    organs: [
      { name: 'Assemblea Generale', role: 'Organo plenario con un voto per ciascuno Stato membro (regola dell’unanimità).' },
      { name: 'Consiglio della SdN', role: 'Organo esecutivo con seggi permanenti (UK, FRA, URSS fino al dic 1939, ITA fino al dic 1937).' },
      { name: 'Segretariato Permanente', role: 'Apparato amministrativo internazionale con sede a Ginevra (ridotto a Princeton dal 1940).' },
      { name: 'Corte Permanente di Giustizia Internazionale (CPGI)', role: 'Tribunale internazionale con sede all’Aja (precursore della CIG ONU).' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 0,
        status: 'crisis',
        statusLabel: 'Sanzioni Attive',
        phaseTitle: 'Sanzioni SdN contro l’Italia (Guerra d’Etiopia)',
        summary:
          'Al 31 gennaio 1936 sono attive le sanzioni economiche della SdN contro l’Italia (dal nov 1935) per l’invasione dell’Etiopia. Germania e Giappone sono già usciti (1933).',
      },
      {
        fromStep: 0.5,
        toStep: 0.5,
        status: 'crisis',
        statusLabel: 'Sanzioni Revocate',
        phaseTitle: 'Revoca Sanzioni (15 Lug 1936) · Italia Ancora Membro',
        summary:
          'Dopo l’annessione de facto dell’Etiopia (maggio 1936), il 15 luglio la SdN revoca le sanzioni contro l’Italia ma la maggioranza degli Stati non riconosce l’Impero Italiano. L’Italia resta membro fino all’11 dic 1937.',
      },
      {
        fromStep: 0.75,
        toStep: 0.75,
        status: 'crisis',
        statusLabel: 'Uscita Italia (11 Dic 1937)',
        phaseTitle: 'Ingresso Egitto (26 Mag) & Uscita dell’Italia (11 Dic 1937)',
        summary:
          'Il 26 maggio 1937 l’Egitto è ammesso alla Società delle Nazioni dopo la Convenzione di Montreux. L’11 dicembre 1937 l’Italia notifica l’uscita da Ginevra (dopo aver aderito al Patto Anti-Comintern il 6 nov); l’Austria resta ancora membro fino all’Anschluss del marzo 1938.',
      },
      {
        fromStep: 1,
        toStep: 1,
        status: 'crisis',
        statusLabel: 'In Crisi',
        phaseTitle: 'Ritiro Italo-Tedesco & Anschluss',
        summary:
          'Dopo l’uscita di Germania e Giappone (1933) e il fallimento delle sanzioni contro l’Italia per l’Etiopia (revocate nel luglio 1936), l’Italia lascia la SdN l’11 dicembre 1937 e l’Anschluss del marzo 1938 cancella l’Austria senza reazioni di Ginevra.',
      },
      {
        fromStep: 2,
        toStep: 4,
        status: 'crisis',
        statusLabel: 'Paralisi Diplomatica',
        phaseTitle: 'Accordi di Monaco & Scomparsa della Cecoslovacchia',
        summary:
          'Ginevra è scavalcata dagli accordi di Monaco (ott 1938) e dallo smembramento cecoslovacco (mar 1939). Escono Ungheria e Spagna (apr 1939), mentre la crisi dei Mandati e dell’Albania resta priva di sanzioni.',
      },
      {
        fromStep: 5,
        toStep: 5,
        status: 'crisis',
        statusLabel: 'Crollo Operativo',
        phaseTitle: 'Scoppio della WWII — Polonia Spartita (Set 1939)',
        summary:
          'Con l’invasione di Polonia (1°/17 set 1939) il sistema di sicurezza collettiva collassa. Al 30 settembre 1939 l’URSS siede ancora nel Consiglio Permanente (espulsione solo il 14 dicembre per la Guerra d’Inverno).',
      },
      {
        fromStep: 5.5,
        toStep: 5.5,
        status: 'crisis',
        statusLabel: 'URSS Espulsa (14 Dic 1939)',
        phaseTitle: 'Guerra d’Inverno — Espulsione dell’URSS dalla SdN (14 Dic 1939)',
        summary:
          'A seguito dell’aggressione sovietica alla Finlandia (30 novembre 1939), il 14 dicembre 1939 l’Assemblea approva l’unico atto punitivo estremo dell’ente: l’espulsione dell’Unione Sovietica ai sensi dell’Art. 16.',
      },
      {
        fromStep: 6,
        toStep: 18.5,
        status: 'crisis',
        statusLabel: 'Sospesa / Dormiente',
        phaseTitle: 'Ginevra Isolata — Trasferimento Uffici Economici a Princeton',
        summary:
          'Durante la Seconda Guerra Mondiale l’attività politica cessa; sopravvivono le sezioni tecniche, sanitarie ed economiche (trasferite a Princeton/Washington) fino alla fondazione dell’ONU nel 1945.',
      },
      {
        fromStep: 18.75,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Sciolta (Apr 1946)',
        phaseTitle: 'Ultima Assemblea di Ginevra & Passaggio dei Mandati all’ONU',
        summary:
          'Sciolta formalmente il 20 aprile 1946: tutti gli immobili (Palais des Nations), archivi e Mandati residui passano alle Nazioni Unite e al Consiglio di Tutela.',
      },
    ],
    milestones: [
      { step: 89, dateLabel: '2 Feb 1932', title: 'Apertura Conferenza Mondiale sul Disarmo', detail: 'A Ginevra si apre la Conferenza sul Disarmo promossa dalla Società delle Nazioni con partecipazione di 60 Stati.' },
      { step: 89, dateLabel: '18 Lug 1932', title: 'Ingresso della Turchia nella SdN', detail: 'La Repubblica di Turchia è ammessa a pieno titolo nella Società delle Nazioni.' },
      { step: 89, dateLabel: '2 Ott 1932', title: 'Pubblicazione del Rapporto Lytton', detail: "La Commissione Lytton condanna l'occupazione della Manciuria rifiutando di riconoscere il Manciukuò (voto Assemblea solo feb 1933)." },
      { step: 89, dateLabel: '3 Ott 1932', title: 'Indipendenza e Ingresso del Regno dell’Iraq', detail: 'Terminato il mandato britannico, il Regno dell’Iraq diviene il primo mandato SdN ad entrare come Stato sovrano membro.' },
      { step: 88, dateLabel: '27 Mar 1933', title: 'Ritiro del Giappone dalla SdN', detail: "Dopo l'adozione del Rapporto Lytton (24 feb) sulla Manciuria, l'Impero del Giappone notifica l'uscita dalla Società delle Nazioni." },
      { step: 88, dateLabel: '23 Giu 1933', title: 'Commissione Amministrativa SdN a Leticia', detail: "Dopo l'accordo di Ginevra del 25 maggio tra Colombia e Perù, una Commissione della SdN assume il controllo provvisorio del Trapezio di Leticia (fino al 19 giu 1934)." },
      { step: 88, dateLabel: '14 Ott 1933', title: 'Uscita della Germania dalla SdN', detail: 'La Germania nazista lascia la Conferenza sul Disarmo di Ginevra e la Società delle Nazioni (plebiscito del 12 novembre 1933).' },
      { step: 87, dateLabel: 'Set 1934', title: 'Ingresso URSS, Afghanistan ed Ecuador', detail: "L'Unione Sovietica entra nella SdN il 18 settembre 1934 con seggio permanente nel Consiglio; seguono Afghanistan (27 set) ed Ecuador (28 set)." },
      { step: 0, dateLabel: 'Lug 1936', title: 'Fine delle Sanzioni all’Italia', detail: 'La SdN revoca le sanzioni economiche dopo la conquista italiana di Addis Abeba.' },
      { step: 78, dateLabel: '26 Mag 1937', title: 'Ammissione del Regno d’Egitto', detail: 'Dopo il Trattato Anglo-Egiziano (1936) e l’abolizione delle Capitolazioni (Montreux, 8 mag), l’Egitto entra nella SdN.' },
      { step: 78, dateLabel: '11 Dic 1937', title: 'L’Italia lascia Ginevra', detail: 'Dopo Germania e Giappone (1933), anche il Regno d’Italia notifica il ritiro dalla Società delle Nazioni.' },
      { step: 80, dateLabel: '14 Dic 1939', title: 'Espulsione dell’URSS', detail: 'Per l’aggressione alla Finlandia, l’Unione Sovietica viene espulsa ai sensi dell’Art. 16.' },
      { step: 85, dateLabel: '20 Apr 1946', title: 'Scioglimento Ufficiale', detail: 'La 21ª Assemblea chiude la Società delle Nazioni trasferendo beni e mandati all’ONU.' },
    ],
    members: [
      { code: 'UK', role: 'Consiglio Permanente', joinStep: -2, leaveStep: 18.75, exitReason: 'Scioglimento SdN (1946)' },
      { code: 'FRA', role: 'Consiglio Permanente', joinStep: -2, leaveStep: 18.75, exitReason: 'Scioglimento SdN (1946)' },
      { code: 'SOV', role: 'Consiglio Permanente', joinStep: 0, leaveStep: 5.5, exitType: 'Espulso', exitReason: 'Espulsa il 14 dicembre 1939 per l’invasione della Finlandia' },
      { code: 'ITA', role: 'Consiglio Permanente', joinStep: -2, leaveStep: 0.75, exitType: 'Uscito', exitReason: 'Ritiro notificato l’11 dicembre 1937' },
      { code: 'JAP', label: 'Impero del Giappone', role: 'Consiglio Permanente', joinStep: -2, leaveStep: -1, exitType: 'Uscito', exitReason: 'Ritiro notificato il 27 marzo 1933 dopo il Rapporto Lytton' },
      { code: 'GER', label: 'Germania', role: 'Consiglio Permanente', joinStep: -2, leaveStep: -1, exitType: 'Uscito', exitReason: 'Annuncio di ritiro dalla SdN e dal Disarmo il 14 ottobre 1933' },
      { code: 'CHI', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'POL', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'RAJ', label: 'India Britannica', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'CAN', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'AST', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'NZL', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'SAF', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'IRE', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'AUS', role: 'Membro', joinStep: -2, leaveStep: 1, exitType: 'Sospeso / Occupato', exitReason: 'Anschluss al Reich (marzo 1938)' },
      { code: 'CZE', role: 'Membro', joinStep: -2, leaveStep: 3, exitType: 'Sospeso / Occupato', exitReason: 'Smembramento cecoslovacco (marzo 1939)' },
      { code: 'SPR', label: 'Spagna', role: 'Membro', joinStep: -2, leaveStep: 5, exitType: 'Uscito', exitReason: 'Ritiro della Spagna franchista (aprile/maggio 1939)' },
      { code: 'HUN', role: 'Membro', joinStep: -2, leaveStep: 4, exitType: 'Uscito', exitReason: 'Notifica di ritiro (aprile 1939)' },
      { code: 'ROM', role: 'Membro', joinStep: -2, leaveStep: 7, exitType: 'Uscito', exitReason: 'Ritiro romeno sotto regime Antonescu (luglio 1940)' },
      { code: 'BUL', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'YUG', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'GRE', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'ALB', role: 'Membro', joinStep: -2, leaveStep: 4, exitType: 'Sospeso / Occupato', exitReason: 'Annessione italiana (aprile 1939)' },
      { code: 'BEL', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'HOL', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'LUX', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'SWI', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'SWE', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'NOR', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'DEN', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'FIN', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'POR', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'TUR', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'EST', role: 'Membro', joinStep: -2, leaveStep: 6, exitType: 'Sospeso / Occupato', exitReason: 'Annessione sovietica (1940)' },
      { code: 'LAT', role: 'Membro', joinStep: -2, leaveStep: 6, exitType: 'Sospeso / Occupato', exitReason: 'Annessione sovietica (1940)' },
      { code: 'LIT', role: 'Membro', joinStep: -2, leaveStep: 6, exitType: 'Sospeso / Occupato', exitReason: 'Annessione sovietica (1940)' },
      { code: 'MEX', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'ARG', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'CHL', role: 'Membro', joinStep: -2, leaveStep: 7, exitType: 'Uscito', exitReason: 'Ritiro del Cile (1938/40)' },
      { code: 'COL', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'ECU', role: 'Membro', joinStep: 0, leaveStep: 18.75 },
      { code: 'PRU', role: 'Membro', joinStep: -2, leaveStep: 5, exitType: 'Uscito', exitReason: 'Ritiro del Perù (1939)' },
      { code: 'VEN', role: 'Membro', joinStep: -2, leaveStep: 3, exitType: 'Uscito', exitReason: 'Ritiro del Venezuela (1938/40)' },
      { code: 'EGY', role: 'Membro', joinStep: 0.75, leaveStep: 18.75 },
      { code: 'IRQ', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'IRN', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'AFG', role: 'Membro', joinStep: 0, leaveStep: 18.75 },
      { code: 'SIA', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'ETH', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
      { code: 'LBR', role: 'Membro', joinStep: -2, leaveStep: 18.75 },
    ],
  },

  // 2. ORGANIZZAZIONE DELLE NAZIONI UNITE (ONU)
  {
    id: 'onu',
    acronym: 'ONU',
    name: 'Organizzazione delle Nazioni Unite',
    officialName: 'United Nations Organization (UNO) / Organisation des Nations Unies',
    category: 'universal',
    categoryLabel: 'Istituzione Universale',
    accentColor: '#3b82f6',
    headquarters: 'San Francisco (1945) → Lake Success / New York',
    foundedDate: '1° Gen 1942 (Dichiarazione) · 24 Ott 1945 (Carta)',
    treaty: 'Dichiarazione delle Nazioni Unite (1942) · Carta di San Francisco (26 Giugno 1945)',
    keyFigures: 'Franklin D. Roosevelt · Winston Churchill · Trygve Lie (1946–52) · Dag Hammarskjöld (2° Segretario Gen. dal 10 Apr 1953) · Eleanor Roosevelt',
    mission:
      'Garantire la pace e la sicurezza internazionale tramite il Consiglio di Sicurezza con diritto di veto delle 5 grandi potenze, promuovere i diritti umani, la cooperazione economica e la decolonizzazione guidata.',
    keyArticles: [
      'Cap. V (Art. 23–27): Consiglio di Sicurezza con 5 Membri Permanenti (USA, UK, URSS, Francia, Cina) dotati di potere di veto.',
      'Cap. VII: Azioni coercitive e impiego della forza autorizzata contro minacce alla pace (applicato per la prima volta in Corea, giu–lug 1950).',
      'Cap. XII: Sistema delle Amministrazioni Fiduciarie ONU (es. AFIS in Somalia dal 1° aprile 1950).',
    ],
    organs: [
      { name: 'Consiglio di Sicurezza (UNSC)', role: '5 Membri Permanenti (P5) + 6 non permanenti; decisioni vincolanti per la sicurezza.' },
      { name: 'Assemblea Generale (UNGA)', role: 'Foro universale (51 fondatori nel 1945 → 60 membri nel dic 1950); adotta la Risoluzione 181 e la Dichiarazione dei Diritti Umani (1948).' },
      { name: 'Segretariato Generale', role: 'Guidato da Trygve Lie (1946–52) e dal 10 aprile 1953 da Dag Hammarskjöld al Palazzo di Vetro di New York.' },
      { name: 'Consiglio di Tutela (Trusteeship Council)', role: 'Supervisiona i territori in amministrazione fiduciaria (Somalia AFIS, Pacifico, Camerun, Togo, Tanganica).' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 9,
        status: 'inactive',
        statusLabel: 'Pre-Fondazione',
        phaseTitle: 'Carta Atlantica (Agosto 1941) — Prima della Coalizione ONU',
        summary:
          'L’organizzazione non è ancora nata. Nell’agosto 1941 Roosevelt e Churchill fissano nella Carta Atlantica i principi che porteranno alla Dichiarazione delle Nazioni Unite.',
      },
      {
        fromStep: 10,
        toStep: 17,
        status: 'forming',
        statusLabel: 'Coalizione Bellica',
        phaseTitle: 'Nazioni Unite (1942) → Conferenze di Dumbarton Oaks & San Francisco',
        summary:
          'Dal 1° gennaio 1942 "Nazioni Unite" indica l’alleanza di 26+ Stati in guerra contro l’Asse. Ad aprile 1945 si apre a San Francisco la Conferenza istitutiva della Carta ONU.',
      },
      {
        fromStep: 18,
        toStep: 18,
        status: 'active',
        statusLabel: 'Carta Firmata (San Francisco 26 Giu · Ratifica)',
        phaseTitle: 'Carta di San Francisco in Ratifica (Entrata in Vigore 24 Ott 1945)',
        summary:
          'Firmata a San Francisco il 26 giugno 1945 da 50 Stati (la Polonia firmerà il 15 ottobre). Al 30 settembre 1945 è in corso il processo di ratifica in vista dell’entrata in vigore del 24 ottobre 1945.',
      },
      {
        fromStep: 18.5,
        toStep: 18.5,
        status: 'active',
        statusLabel: 'Attiva · 51 Fondatori (Carta 24 Ott 1945)',
        phaseTitle: 'Entrata in Vigore della Carta ONU (24 Ott 1945) · 51 Membri Fondatori',
        summary:
          'Attiva dal 24 ottobre 1945 con 51 membri fondatori (inclusa la Polonia dal 15 ott) e 5 membri permanenti P5 (USA, URSS, UK, Francia, Repubblica di Cina).',
      },
      {
        fromStep: 18.75,
        toStep: 18.75,
        status: 'active',
        statusLabel: 'Attiva · 55 Membri (+AFG, ICE, SWE, SIA · Nov–Dic 1946)',
        phaseTitle: 'Prime 4 Ammissioni ONU (51 → 55 Membri) & Crisi Iraniana',
        summary:
          'Nel novembre–dicembre 1946 l’ONU ammette Afghanistan, Islanda e Svezia (19 nov) e Siam (16 dic), salendo a 55 Stati membri. Transgiordania resta esclusa per veto sovietico.',
      },
      {
        fromStep: 19,
        toStep: 24,
        status: 'active',
        statusLabel: 'Attiva · 55+ Membri (Partizione Palestina & Diritti Umani)',
        phaseTitle: 'Partizione Palestina (Ris. 181) & Dichiarazione Universale dei Diritti Umani',
        summary:
          'L’ONU vara la Risoluzione 181 sulla Palestina (nov 1947), la Dichiarazione Universale dei Diritti Umani (dic 1948) e ammette Pakistan, Yemen, Birmania e Israele (1947–49).',
      },
      {
        fromStep: 25,
        toStep: 26,
        status: 'active',
        statusLabel: 'Attiva · Guerra di Corea',
        phaseTitle: 'Mandato AFIS in Somalia, Comando ONU in Corea & Risoluzione Eritrea',
        summary:
          'Nel 1950 l’ONU affida l’AFIS in Somalia all’Italia (apr 1950), approva le Risoluzioni 82–84 istituendo il Comando ONU in Corea (approfittando del boicottaggio sovietico), ammette l’Indonesia (set 1950) e vota la federazione Eritrea-Etiopia (dic 1950).',
      },
      {
        fromStep: 27,
        toStep: 27,
        status: 'active',
        statusLabel: 'Attiva · Linea Kansas (Corea)',
        phaseTitle: 'Stabilizzazione Linea Kansas, Offerta Armistizio & Libia Provvisoria',
        summary:
          'Nel primo semestre 1951 le forze del Comando ONU (UNC, Gen. Ridgway dall’11 apr) stabilizzano il fronte sulla Linea Kansas/Wyoming oltre il 38° parallelo e trasmettono il 30 giugno l’offerta radiofonica di negoziati (Kaesong inizierà solo il 10 lug). In Libia nasce il Governo Federale Provvisorio (29 mar 1951) sotto supervisione ONU/UK/FRA verso l’indipendenza di dicembre.',
      },
      {
        fromStep: 28,
        toStep: 28,
        status: 'active',
        statusLabel: 'Attiva · Indipendenza Libia & Panmunjom',
        phaseTitle: 'Indipendenza del Regno Unito di Libia (24 Dic 1951) & Linea di Demarcazione a Panmunjom',
        summary:
          'Il 24 dicembre 1951, in attuazione della Risoluzione ONU 289 (IV) e sotto la supervisione del Commissario ONU Adrian Pelt, nasce il Regno Unito di Libia sotto Re Idris I (primo Stato reso indipendente sotto egida ONU). In Corea i colloqui d’armistizio aperti a Kaesong (10 lug) e trasferiti a Panmunjom (25 ott) fissano il 27 novembre 1951 la Linea di Demarcazione Militare (MDL) provvisoria.',
      },
      {
        fromStep: 29,
        toStep: 29,
        status: 'active',
        statusLabel: 'Attiva · Federazione Eritrea & Panmunjom',
        phaseTitle: 'Federazione Etiopia–Eritrea (15 Set 1952), Stallo sui Prigionieri a Panmunjom & Palazzo di Vetro NY',
        summary:
          'Il 15 settembre 1952 entra in vigore la Risoluzione ONU 390 A(V): cessa l’Amministrazione Militare Britannica (BMA) e l’Eritrea viene federata come unità autonoma con proprio parlamento e bandiera sotto la corona dell’Impero d’Etiopia. In Corea prosegue la guerra di trincea lungo la MDL (*White Horse*, *Triangle Hill*) mentre i negoziati a Panmunjom restano bloccati sulla questione del rimpatrio dei prigionieri (POW); ad ottobre 1952 si completa il complesso permanente del Palazzo di Vetro a New York e il 10 novembre Trygve Lie annuncia le dimissioni.',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attiva · Hammarskjöld & Armistizio Corea',
        phaseTitle: 'Segretario Gen. Dag Hammarskjöld (10 Apr 1953) & Armistizio di Panmunjom in Corea (27 Luglio 1953)',
        summary:
          'Il 10 aprile 1953 lo svedese Dag Hammarskjöld assume la carica di 2° Segretario Generale delle Nazioni Unite al Palazzo di Vetro di New York. Il 27 luglio 1953 il Comando ONU (UNC), Corea del Nord e Volontari Cinesi firmano l’Armistizio di Panmunjom istituendo la Zona Demilitarizzata (DMZ) lungo la MDL e la Commissione Neutrale di Supervisione. Restano ancora fuori dall’ONU (fino al compromesso del dicembre 1955) i nuovi Stati indipendenti di Laos e Cambogia.',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attiva · ICSC Indocina & TLT',
        phaseTitle: 'Accordi di Ginevra (ICSC India–Canada–Polonia), Scomparsa del TLT & Veto Incrociato sulle Ammissioni (Dic 1954)',
        summary:
          'Nel 1954 l’ONU prende atto della partizione del Territorio Libero di Trieste (Memorandum di Londra del 5 ottobre) e affianca il monitoraggio armistiziale coreano, mentre gli Accordi di Ginevra del 20–21 luglio istituiscono le Commissioni Internazionali di Controllo (ICSC: India, Canada e Polonia) sul 17° parallelo in Vietnam, in Laos e in Cambogia. Restano bloccate dal veto sino al dicembre 1955 le ammissioni di Italia, Austria, Giappone, Laos e Cambogia (al CdS siede la Cina ROC).',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'active',
        statusLabel: 'Attiva · Allargamento in Blocco (+16 Stati)',
        phaseTitle: 'Storico Compresso del "Package Deal" del 14 Dicembre 1955 (+16 Nuovi Membri ONU)',
        summary:
          'Il 14 dicembre 1955 l’Assemblea Generale e il Consiglio di Sicurezza sbloccano anni di veti incrociati della Guerra Fredda ammettendo simultaneamente 16 Stati: Italia, Austria, Irlanda, Portogallo, Spagna, Finlandia, Albania, Bulgaria, Romania, Ungheria, Giordania, Libia, Nepal, Ceylon, Cambogia e Laos (restano esclusi Giappone, Mongolia e gli Stati divisi di Germania, Corea e Vietnam).',
      },
      {
        fromStep: 33,
        toStep: 33,
        status: 'active',
        statusLabel: 'Attiva · 80 Stati & Prima Forza UNEF (Suez)',
        phaseTitle: 'Ammissione di Sudan, Marocco, Tunisia (12 Nov) e Giappone (18 Dic 1956) · Creazione Caschi Blu UNEF',
        summary:
          'Nel 1956 l’ONU sale a 80 membri con l’ingresso dei nuovi Stati indipendenti di Sudan (`SUD`), Marocco (`MAR`) e Tunisia (`TUN`) il 12 novembre e del Giappone (`JAP`) il 18 dicembre 1956 (dopo la Dichiarazione nippo-sovietica di ottobre). Sotto Dag Hammarskjöld e Lester Pearson, durante la Crisi di Suez di novembre nasce la prima forza di mantenimento della pace (UNEF — Risoluzioni 998/1000), schierata sul Canale di Suez entro il 22 dicembre, mentre l’Assemblea condanna l’intervento sovietico in Ungheria.',
      },
      {
        fromStep: 34,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attiva · 82 Stati (Ghana & Malesia) · UNEF a Gaza/Sinai',
        phaseTitle: 'Ammissione di Ghana (8 Mar) e Federazione della Malesia (17 Set 1957) · UNEF a Gaza e Stretto di Tiran',
        summary:
          'Nel 1957 le Nazioni Unite salgono a 82 membri con l’ingresso del Ghana (`GHA`, 8 marzo, due giorni dopo l’indipendenza) e della Federazione della Malesia (`MAL`, 17 settembre). Sotto il Segretario Generale Dag Hammarskjöld (rieletto nel set 1957), l’UNEF presidia il ritiro israeliano da Gaza e dal Sinai (marzo 1957) e garantisce lo Stretto di Tiran mentre il Canale di Suez riapre in aprile.',
      },
      {
        fromStep: 35,
        toStep: 35,
        status: 'active',
        statusLabel: 'Attiva · 82 Stati (RAU Unificata & Ingresso Guinea 12 Dic 1958)',
        phaseTitle: 'Seggio Unificato della RAU (Feb 1958), Missione UNOGIL in Libano & Ammissione della Guinea (12 Dic 1958)',
        summary:
          'Nel 1958 Egitto (`EGY`) e Siria (`SYR`) fondono i due seggi nell’unico seggio della Repubblica Araba Unita (`UAR`, dal feb 1958) e il 12 dicembre 1958 la neo-indipendente Repubblica di Guinea (`GUI`) entra all’ONU quale 82° Stato membro. Sotto Dag Hammarskjöld l’ONU schiera la missione d’osservazione UNOGIL nella crisi del Libano mentre l’UNEF prosegue il presidio su Gaza e Sharm el-Sheikh.',
      },
      {
        fromStep: 36,
        toStep: 36,
        status: 'active',
        statusLabel: 'Attiva · 82 Stati · Trattato Antartico (1° Dic 1959)',
        phaseTitle: 'Risoluzioni su Tibet e Laos · Firma del Trattato Antartico a Washington (1° Dicembre 1959)',
        summary:
          'Al 31 dicembre 1959 le Nazioni Unite mantengono 82 Stati membri sotto il Segretario Generale Dag Hammarskjöld (precedendo l’ondata delle ammissioni africane dell’autunno 1960). L’Assemblea approva la Risoluzione 1353 sul Tibet e il Consiglio di Sicurezza avvia una sottocommissione sul Laos (set 1959), mentre il 1° dicembre 1959 dodici Paesi firmano a Washington il Trattato Antartico congelando tutte le rivendicazioni territoriali sull’Antartide per scopi scientifici pacifici (in vigore dal giugno 1961).',
      },
      {
        fromStep: 37,
        toStep: 37,
        status: 'active',
        statusLabel: 'Attiva · 99 Stati (+17 nel 1960) · Caschi Blu ONUC & Ris. 1514',
        phaseTitle: 'L’Anno dell’Africa all’ONU (+17 Membri, 99 Totali) · Forza ONUC in Congo & Risoluzione 1514 sulla Decolonizzazione',
        summary:
          'Nell’autunno 1960 le Nazioni Unite salgono a 99 membri con l’ammissione di sedici nuovi Stati africani (CMR, TOG, MDG, COD, SOM, BEN, NER, HVO, CIV, TCD, CAF, COG, GAB il 20 set; SEN e MLI il 28 set; NGA 99° il 7 ott) più la Repubblica di Cipro (CYP, 20 set; Mauritania rinviata dal veto sovietico al 1961). In luglio il Consiglio di Sicurezza autorizza la missione militare ONUC nella Crisi del Congo, mentre il 14 dicembre 1960 l’Assemblea Generale approva la storica Risoluzione 1514 (XV) sull’indipendenza dei popoli coloniali.',
      },
      {
        fromStep: 38,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attiva · 104 Stati (+SLE, MNG, MRT, TGN & Seggio Siria) · U Thant Segr. Gen.',
        phaseTitle: '104 Membri ONU (Sierra Leone, Mongolia, Mauritania, Tanganica & Ripristino Siria) · Crisi Katanga ONUC & Morte Hammarskjöld',
        summary:
          'Nel 1961 l’ONU raggiunge 104 Stati membri con l’ammissione di Sierra Leone (`SLE`, 27 set), Mongolia (`MON`, 27 ott), Mauritania (`MRT`, 27 ott) e Tanganica (`TGN`, 14 dic), oltre al ripristino del seggio sovrano della Repubblica Araba Siriana (`SYR`, 13 ott) dopo la secessione dalla RAU (il Kuwait `KWT` è bloccato dal veto sovietico di nov 1961). Dopo la morte di Dag Hammarskjöld a Ndola (18 set), il birmano U Thant assume la guida del Segretariato (3 nov) mentre i Caschi Blu ONUC conducono Morthor e Unokat in Katanga.',
      },
      {
        fromStep: 39,
        toStep: 39,
        status: 'active',
        statusLabel: 'Attiva · 110 Stati (+RWA, BDI, JAM, TTO, DZA, UGA · UNTEA)',
        phaseTitle: '110 Membri ONU · Ammissione di 6 Nuovi Stati (Escl. WSM), Seggio Yemen `YAR`, UNTEA in Papua & Op. Grand Slam in Katanga',
        summary:
          'Nel 1962 l’Assemblea Generale ammette Ruanda (`RWA`, 18 set), Burundi (`BDI`, 18 set), Giamaica (`JAM`, 18 set), Trinidad e Tobago (`TTO`, 18 set), Algeria (`DZA`, 8 ott) e Uganda (`UGA`, 25 ott) portando l’ONU a 110 membri (le Samoa Occidentali `WSM` scelgono di non aderire nel 1962); il 20 dicembre il seggio yemenita passa alla Repubblica Araba dello Yemen (`YAR`). L’ONU assume l’amministrazione diretta `UNTEA` della Nuova Guinea Occidentale (1° ott), media nella Crisi di Cuba, conferma U Thant Segretario Generale (30 nov) e lancia l’Operazione Grand Slam in Katanga (28 dic).',
      },
      {
        fromStep: 40,
        toStep: 40,
        status: 'active',
        statusLabel: 'Attiva · 113 Stati (+Kuwait, Zanzibar, Kenya · Fine UNTEA & Katanga)',
        phaseTitle: '113 Membri ONU · Ingresso Kuwait (14 Mag), Zanzibar & Kenya (16 Dic) · Trasferimento UNTEA all’Indonesia (1° Mag 1963)',
        summary:
          'Nel 1963 l’ONU raggiunge 113 membri ammettendo il Kuwait (`KWT`, 14 mag — 111°), il Sultanato di Zanzibar (`ZAN`, 16 dic — 112°) e il Kenya (`KEN`, 16 dic — 113°), mentre la Malesia succede come Federazione della Malaysia (`MAL`, 16 set). L’ONUC riceve la resa del Katanga a Kolwezi (gen 1963) e il 1° maggio 1963 cessa l’amministrazione transitoria `UNTEA` trasferendo l’Irian Barat all’Indonesia.',
      },
      {
        fromStep: 41,
        toStep: 41,
        status: 'active',
        statusLabel: 'Attiva · 115 Stati (+Malawi, Malta, Zambia · Unione Tanzania · UNFICYP)',
        phaseTitle: '115 Membri ONU · Unione Tanganica–Zanzibar -> Tanzania (`TZA`) · Ingresso `MWI`, `MLT`, `ZMB` (1° Dic) · Missione UNFICYP Cipro',
        summary:
          'Nel 1964 l’ONU istituisce la missione UNFICYP a Cipro (Ris. 186, 4 mar 1964), conclude la missione ONUC in Congo (30 giu), unifica i seggi di Tanganica (`TGN`) e Zanzibar (`ZAN`) nella Repubblica Unita di Tanzania (`TZA`, ott 1964) e il 1° dicembre 1964 ammette simultaneamente Malawi (`MWI`), Stato di Malta (`MLT`) e Zambia (`ZMB`), raggiungendo 115 Stati membri (pre-ritiro indonesiano di gen 1965).',
      },
      {
        fromStep: 42,
        toStep: 42,
        status: 'active',
        statusLabel: 'Attiva · 117 Stati (Ritiro Indonesia Gen · +Gambia, Maldive & Singapore Set 1965)',
        phaseTitle: '117 Membri ONU · Ritiro Storico dell’Indonesia (Gen) · Ingresso `GMB`, `MDV`, `SGP` (21 Set) · Ris. 211 (Indo-Pak) & 216/217 (Rhodesia)',
        summary:
          'Nel gennaio 1965 l’Indonesia di Sukarno compie il primo ritiro della storia dall’ONU per protesta contro il seggio della Malaysia al CdS; il 21 settembre 1965 l’Assemblea Generale ammette The Gambia (`GMB`), Maldive (`MDV`) e Singapore (`SGP`), portando i membri a 117. Il CdS approva le Risoluzioni 211 (cessate il fuoco Seconda Guerra Indo-Pakistana, 20 set) e 216/217 (condanna e sanzioni contro l’UDI della Rhodesia, nov 1965).',
      },
      {
        fromStep: 43,
        toStep: 43,
        status: 'active',
        statusLabel: 'Attiva · 122 Stati (Rientro Indonesia 28 Set · +GUY, BWA, LSO, BRB · Ris. AG 2145 & CdS 232)',
        phaseTitle: '122 Membri ONU · Rientro Indonesia (28 Set) · Ingresso `GUY`, `BWA`, `LSO`, `BRB` · Revoca Mandato SWA (Ris. 2145) & Sanzioni Rhodesia (Ris. 232)',
        summary:
          'Nel 1966 le Nazioni Unite salgono a 122 Stati membri: dopo la svolta *Supersemar* e la fine della *Konfrontasi*, il 28 settembre 1966 l’Indonesia (`IDN`) rientra ufficialmente all’ONU, mentre l’Assemblea Generale ammette Guyana (`GUY`, 20 set), Botswana (`BWA`, 17 ott), Lesotho (`LSO`, 17 ott) e Barbados (`BRB`, 9 dic). Il 27 ottobre l’Assemblea revoca il Mandato del Sudafrica sull’Africa del Sud-Ovest/Namibia (Risoluzione 2145) e il 16 dicembre il CdS impone sanzioni obbligatorie contro la Rhodesia (Risoluzione 232).',
      },
      {
        fromStep: 44,
        toStep: 44,
        status: 'active',
        statusLabel: 'Attiva · 123 Stati (+Yemen del Sud `YMD` 14 Dic · Ris. CdS 242 Medio Oriente · UNFICYP)',
        phaseTitle: '123 Membri ONU · Risoluzione CdS 242 (22 Nov) · Ingresso Yemen del Sud (`YMD`, 14 Dic 1967)',
        summary:
          'Nel 1967 il Consiglio di Sicurezza dell’ONU approva all’unanimità la storica Risoluzione 242 (22 nov 1967) dopo la Guerra dei Sei Giorni (ritiro UNEF dal Sinai/Gaza a maggio e linee armistiziali sostituite dall’occupazione israeliana), rinnova UNFICYP a Cipro dopo la crisi di Kophinou (nov) e il 14 dicembre 1967 ammette lo Yemen del Sud (`YMD`) come 123° Stato membro.',
      },
      {
        fromStep: 45,
        toStep: 45,
        status: 'active',
        statusLabel: 'Attiva · 126 Stati (+Mauritius, +Swaziland, +Guinea Eq. · Ris. 253 Rhodesia & TNP)',
        phaseTitle: '126 Membri ONU (+`MUS`, +`SWZ`, +`GNQ` · Nauru non membro) · TNP (1° Lug) & Ris. CdS 253 (29 Mag 1968)',
        summary:
          'Nel 1968 le Nazioni Unite salgono a 126 Stati membri con l’ammissione di Mauritius (`MUS`, 24 apr), Swaziland (`SWZ`, 24 set) e Guinea Equatoriale (`GNQ`, 12 nov), mentre la Repubblica di Nauru (`NRU`, indipendente il 31 gen 1968) sceglie lo status speciale di non membro. Il 29 maggio la Risoluzione CdS 253 impone sanzioni economiche totali alla Rhodesia; il 1° luglio viene aperto alla firma il Trattato di Non Proliferazione Nucleare (TNP).',
      },
      {
        fromStep: 46,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attiva · 126 Stati (Nessun Nuovo Ingresso 1969 · Ris. UNGA 2504 Irian Barat)',
        phaseTitle: '126 Membri ONU Invariati (Pausa 1969) · Risoluzione UNGA 2504 Irian Barat (19 Nov 1969)',
        summary:
          'Nel 1969 nessun nuovo Stato sovrano raggiunge l’indipendenza né entra alle Nazioni Unite (stabilità a 126 membri). Il 19 novembre 1969 l’Assemblea Generale approva la Risoluzione 2504 prendendo atto del plebiscito PEPERA e perfezionando l’annessione indonesiana dell’Irian Barat (IDN), mentre la Spagna retrocede Ifni al Marocco (MAR, 30 giu) in linea con la Risoluzione 2072.',
      },
      {
        fromStep: 47,
        toStep: 47,
        status: 'active',
        statusLabel: 'Attiva · 127 Stati (+Figi FJI 13 Ott · Tonga & Oman Non Membri · Seggio Cina ancora CHI)',
        phaseTitle: '127 Membri ONU (+FJI 13 Ott 1970) · Cessate il Fuoco Piano Rogers · Seggio Cina ancora Repubblica di Cina (CHI)',
        summary:
          'Nel 1970 le Nazioni Unite salgono a 127 Stati membri con la sola ammissione delle Figi (FJI, 13 ott), mentre Tonga (TON, indipendente il 4 giu) e il riformato Sultanato dell’Oman (OMN, golpe di Qaboos il 23 lug) restano non membri nel 1970 (Oman entrerà nel 1971). Guyana e Gambia rimangono membri come repubbliche, e la Repubblica di Cina (CHI) conserva il seggio permanente sino a fine 1970.',
      },
      {
        fromStep: 48,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · 132 Stati (Ris. 2758: RPC P5 · +BHU, +BHR, +QAT, +OMN, +ARE · BGD Non Ancora Membro)',
        phaseTitle: 'Risoluzione AG 2758 (25 Ott 1971: RPC subentra alla ROC nel P5) & 132 Membri ONU (+5 Ammissioni)',
        summary:
          'Il 25 ottobre 1971 l’Assemblea Generale approva la Risoluzione 2758 (76 sì, 35 no, 17 astenuti): la Repubblica Popolare Cinese (CCP_CHI) subentra alla Repubblica di Cina (CHI) come unico rappresentante della Cina all’ONU e membro permanente P5. Entrano nel 1971 Bhutan (BHU, 21 set), Bahrein (BHR, 21 set), Qatar (QAT, 21 set), Oman (OMN, 7 ott) ed Emirati Arabi Uniti (ARE, 9 dic), portando i membri a 132. Ridenominati Repubblica Araba d’Egitto (EGY) e Repubblica dello Zaire (ZAI); il neo-indipendente Bangladesh (BGD) non è ancora membro ONU al 31 dicembre 1971 (entrerà nel 1974).',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · 132 Stati (Nessuna Nuova Ammissione 1972 · RPC P5 · BGD, BRD & DDR Non Ancora Membri)',
        phaseTitle: '132 Membri ONU (Stasi 1972) · Comunicato di Shanghai (Feb) & Grundlagenvertrag BRD–DDR (21 Dic 1972)',
        summary:
          'Nel 1972 non viene ammesso alcuno Stato sovrano alle Nazioni Unite (132 membri invariati): Ceylon diviene Repubblica dello Sri Lanka (22 mag), il Camerun diviene repubblica unitaria (2 giu) e Ras al-Khaimah confluisce negli Emirati Arabi Uniti (10 feb). La visita di Richard Nixon a Pechino (feb) e il Trattato Fondamentale tra RFT e RDT (21 dic) aprono il percorso verso l’ingresso simultaneo delle due Germanie (set 1973); Bangladesh (BGD), RFT e RDT restano non membri ONU al 31 dicembre 1972.',
      },
      {
        fromStep: 50,
        toStep: 50,
        status: 'active',
        statusLabel: 'Attiva · 135 Stati (+BRD, +DDR, +BHS 18 Set 1973 · UNEF II Kippur · GNB & BGD Non Ancora Membri)',
        phaseTitle: 'Ammissione Simultanea di RFT, RDT & Bahamas (18 Set 1973 · 135 Membri) & Forza UNEF II nel Sinai',
        summary:
          'Il 18 settembre 1973 l’Assemblea Generale ammette simultaneamente Repubblica Federale Tedesca (BRD), Repubblica Democratica Tedesca (DDR) e Commonwealth delle Bahamas (BHS), portando i membri ONU a 135. Durante la Guerra del Kippur il Consiglio di Sicurezza approva le Risoluzioni 338, 339 e 340 istituendo i Caschi Blu UNEF II tra Egitto e Israele (25 ott); Guinea-Bissau (GNB, UDI del 24 set) e Bangladesh (BGD, veto cinese fino al 1974) non sono ancora membri ONU al 31 dicembre 1973.',
      },
      {
        fromStep: 51,
        toStep: 51,
        status: 'active',
        statusLabel: 'Attiva · 138 Stati (+BGD, +GRD, +GNB 17 Set 1974 · UNEF II Sinai, UNDOF Golan & UNFICYP Cipro)',
        phaseTitle: 'Ammissione di Bangladesh (BGD), Grenada (GRD) & Guinea-Bissau (GNB, 17 Set 1974 · 138 Membri) · UNDOF & UNFICYP',
        summary:
          'Il 17 settembre 1974 l’Assemblea Generale ammette simultaneamente Repubblica Popolare del Bangladesh (BGD), Grenada (GRD) e Repubblica di Guinea-Bissau (GNB), portando gli Stati membri a 138. Sul terreno i caschi blu ONU presidiano le tre grandi zone cuscinetto: UNEF II nel Sinai (Sinai I), UNDOF sul Golan/Quneitra (istituita con Ris. 350 del 31 mag) e UNFICYP lungo la Linea Verde a Cipro dopo l’Operazione Attila di luglio–agosto.',
      },
      {
        fromStep: 52,
        toStep: 52,
        status: 'active',
        statusLabel: 'Attiva · 144 Stati (+CPV, +STP, +MOZ 16 Set · +PNG 10 Ott · +COM 12 Nov · +SUR 4 Dic 1975 · UNEF II Sinai II)',
        phaseTitle: 'Decolonizzazione 1975 all’ONU (144 Membri: +CPV, +STP, +MOZ, +PNG, +COM, +SUR) · Sinai II UNEF II',
        summary:
          "Nel 1975 entrano all'ONU 6 nuovi Stati sovrani: Capo Verde (CPV), São Tomé e Príncipe (STP) e Mozambico (MOZ) il 16 settembre, Papua Nuova Guinea (PNG) il 10 ottobre, Comore (COM) il 12 novembre e Suriname (SUR) il 4 dicembre, portando i membri a 144 (l'Angola AGO entrerà solo nel dicembre 1976 a causa della guerra civile). L'UNEF II presidia i passi di Mitla e Gidi dopo il Sinai II (4 set 1975).",
      },
      {
        fromStep: 53,
        toStep: 53,
        status: 'active',
        statusLabel: 'Attiva · 147 Stati (+SYC 21 Set · +AGO 1° Dic · +WSM 15 Dic 1976 · Ris. 31/6 A Transkei & Non-Riconoscimento Timor Timur)',
        phaseTitle: 'Ammissioni 1976 all’ONU (+SYC, +AGO, +WSM · 147 Membri) · Condanna Transkei & Timor Timur',
        summary:
          "Nel 1976 entrano all'ONU tre nuovi membri: Repubblica delle Seychelles (SYC, 21 settembre), Repubblica Popolare d'Angola (AGO, 1° dicembre dopo il ritiro sudafricano e il consolidamento MPLA) e Samoa Occidentali (WSM, 15 dicembre), portando gli Stati membri a 147. Il Vietnam riunificato ottiene il seggio unico ma la domanda d'adesione della RSV resta bloccata dal veto USA nel 1976; l'Assemblea Generale condanna l'indipendenza fittizia del Transkei (Ris. 31/6 A, 26 ott) e respinge l'annessione indonesiana di Timor Est (Ris. 31/53, 1° dic).",
      },
      {
        fromStep: 54,
        toStep: 54,
        status: 'active',
        statusLabel: 'Attiva · 149 Stati (+DJI & +VIE 20 Set 1977 · Ris. CdS 418 Embargo Armi SAF)',
        phaseTitle: 'Ammissioni 1977 all’ONU (+DJI, +VIE · 149 Membri) · Embargo Obbligatorio al Sudafrica (Ris. 418)',
        summary:
          "Il 20 settembre 1977 l'Assemblea Generale ammette contemporaneamente la neo-indipendente Repubblica di Gibuti (DJI) e la Repubblica Socialista del Vietnam riunificata (VIE), portando i membri ONU a 149. Il 4 novembre 1977 il Consiglio di Sicurezza approva all'unanimità la Risoluzione 418, imponendo il primo embargo obbligatorio sulle armi contro il Sudafrica (senza riconoscere i bantustan di Transkei e Bophuthatswana).",
      },
      {
        fromStep: 55,
        toStep: 55,
        status: 'active',
        statusLabel: 'Attiva · 151 Stati (+SLB 19 Set & +DMA 18 Dic 1978 · UNIFIL Libano Ris. 425)',
        phaseTitle: 'Ammissioni 1978 (+SLB, +DMA · 151 Membri · TVL Non Ancora ONU) & Caschi Blu UNIFIL in Libano',
        summary:
          "Il 19 settembre 1978 entrano le Isole Salomone (SLB, 150°) e il 18 dicembre il Commonwealth di Dominica (DMA, 151° membro ONU; Tuvalu TVL aderirà solo nel 2000). Il 19 marzo 1978 il Consiglio di Sicurezza approva le Risoluzioni 425 e 426 istituendo la forza di pace UNIFIL nel Libano meridionale dopo l'Operazione Litani.",
      },
      {
        fromStep: 56,
        toStep: 56,
        status: 'active',
        statusLabel: 'Attiva · 152 Stati (+Saint Lucia LCA 18 Set 1979 · Seggio Cambogia ancora CAM_DK · Ris. 457 Teheran)',
        phaseTitle: 'Ammissione +LCA (152 Membri · KIR & VCT Non Ancora ONU) · Risoluzione CdS 457 su Teheran',
        summary:
          "Il 18 settembre 1979 entra Saint Lucia (`LCA`, 152° Stato membro; Kiribati aderirà solo nel 1999 e Saint Vincent e Grenadine il 16 settembre 1980). L'Assemblea Generale mantiene provvisoriamente il seggio cambogiano alla Kampuchea Democratica (`CAM_DK`) escludendo la RPK di Heng Samrin; il 4 dicembre il Consiglio di Sicurezza (Ris. 457) chiede il rilascio immediato degli ostaggi statunitensi a Teheran.",
      },
      {
        fromStep: 57,
        toStep: 57,
        status: 'active',
        statusLabel: 'Attiva · 154 Stati (+Zimbabwe ZWE 25 Ago & Saint Vincent VCT 16 Set 1980 · No Vanuatu fino Set 1981 · Ris. 478)',
        phaseTitle: 'Ammissioni +ZWE & +VCT (154 Membri · No KIR/VUT) · Ris. CdS 478 su Gerusalemme & Ris. ES-6/2 Afghanistan',
        summary:
          "Nel 1980 entrano alle Nazioni Unite la Repubblica dello Zimbabwe (`ZWE`, 25 agosto 1980, 153° Stato membro) e Saint Vincent e Grenadine (`VCT`, 16 settembre 1980, 154° membro), mentre restano esterne Vanuatu (`VUT`, ammessa solo il 15 settembre 1981) e Kiribati (`KIR`, 1999). L'ONU condanna l'invasione sovietica dell'Afghanistan (Ris. AG ES-6/2, 14 gen), approva la Risoluzione CdS 478 (20 ago) contro la Legge di Gerusalemme e la Risoluzione 479 (28 set) sulla guerra Iran–Iraq.",
      },
      {
        fromStep: 58,
        toStep: 58,
        status: 'active',
        statusLabel: 'Attiva · 157 Stati (+Vanuatu VUT 15 Set, +Belize BLZ 25 Set, +Antigua ATG 11 Nov 1981 · Ris. 487 & 497)',
        phaseTitle: 'Ammissioni +VUT, +BLZ & +ATG (157 Membri · No KIR) · Ris. CdS 487 (Osirak) & 497 (Legge Golan)',
        summary:
          "Nel 1981 le Nazioni Unite salgono a 157 Stati membri con l'ammissione di Vanuatu (`VUT`, 15 set), Belize (`BLZ`, 25 set) e Antigua e Barbuda (`ATG`, 11 nov; Kiribati `KIR` aderirà solo nel 1999 e il Ciskei resta condannato/non riconosciuto). Il Consiglio di Sicurezza approva all'unanimità la Risoluzione 487 (19 giu 1981) che condanna il raid israeliano su Osirak e la Risoluzione 497 (17 dic 1981) che dichiara nulla la Legge israeliana sulle Alture del Golan.",
      },
      {
        fromStep: 59,
        toStep: 59,
        status: 'active',
        statusLabel: 'Attiva · 157 Stati (Nessun Nuovo Ingresso 1982 · CGDK 22 Giu · Ris. 502 Falkland & 508/509 Libano)',
        phaseTitle: '157 Membri ONU (Pausa 1982) · Seggio CGDK (`CAM_DK`) · Risoluzioni CdS 502 (Falkland) & 508/509 (Libano)',
        summary:
          "Nel 1982 nessun nuovo Stato sovrano viene ammesso alle Nazioni Unite (157 membri invariati tra ATG nov 1981 e KNA set 1983). L'Assemblea Generale conferma il seggio della Cambogia al neocostituito Governo di Coalizione della Kampuchea Democratica (`CAM_DK` · CGDK, 22 giu 1982). Il Consiglio di Sicurezza approva la Risoluzione 502 (3 apr 1982) che intima il ritiro argentino dalle Isole Falkland e le Risoluzioni 508/509 (5–6 giu 1982) sull'invasione israeliana del Libano (oltrepassamento UNIFIL) prima della MFO nel Sinai.",
      },
      {
        fromStep: 60,
        toStep: 60,
        status: 'active',
        statusLabel: 'Attiva · 158 Stati (+Saint Kitts e Nevis `KNA` 23 Set 1983 · Ris. CdS 541 Anti-TRNC 18 Nov 1983)',
        phaseTitle: 'Ammissione +Saint Kitts e Nevis (`KNA`, 23 Set 1983 · 158 Membri) & Risoluzione CdS 541 su Cipro Nord (`TRNC`)',
        summary:
          "Il 23 settembre 1983 entra alle Nazioni Unite la Federazione di Saint Kitts e Nevis (`KNA`, 158° Stato membro; il Brunei entrerà solo nel 1984). Il 18 novembre 1983 il Consiglio di Sicurezza approva la Risoluzione 541 che dichiara giuridicamente nulla la proclamazione unilaterale della Repubblica Turca di Cipro del Nord (`TRNC`, 15 nov 1983), invitando tutti gli Stati a non riconoscerla.",
      },
      {
        fromStep: 61,
        toStep: 61,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (+Negara Brunei Darussalam `BRN` 21 Set 1984 · Ris. 550 & 554)',
        phaseTitle: 'Ammissione +Negara Brunei Darussalam (`BRN`, 21 Set 1984 · 159 Membri) · Risoluzioni CdS 550 (TRNC) & 554 (Sudafrica)',
        summary:
          "Il 21 settembre 1984 entra alle Nazioni Unite il Negara Brunei Darussalam (`BRN`, 159° Stato membro dopo l'indipendenza del 1° gennaio). Il Consiglio di Sicurezza condanna gli scambi di ambasciatori Turchia–TRNC (Ris. 550, 11 mag) e dichiara nulla la Costituzione tricamerale dell'apartheid in Sudafrica (Ris. 554, 17 ago), mentre l'ONU supervisiona il referendum delle Isole Cocos/Keeling verso l'Australia (6 apr).",
      },
      {
        fromStep: 62,
        toStep: 62,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (Nessun Nuovo Membro 1985 · 40° Anniversario Carta ONU · Seggio CGDK Cambogia)',
        phaseTitle: '40° Anniversario ONU (1985 · 159 Membri Stabili) · Risoluzioni Sudafrica / Libano & Vertice di Ginevra',
        summary:
          'Nel 1985 non viene ammesso alcun nuovo Stato alle Nazioni Unite (stabilità a 159 membri; il CGDK conserva il seggio della Cambogia nonostante l’offensiva secca PRK/Vietnam). L’ONU celebra il 40° anniversario della Carta mentre il Consiglio di Sicurezza condanna i raid in Tunisia (Ris. 573) e lo stato di emergenza in Sudafrica (Ris. 569), sullo sfondo della ripresa del dialogo USA–URSS a Ginevra.',
      },
      {
        fromStep: 63,
        toStep: 63,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (Sentenza CIG Agacher 22 Dic · COFA Pacifico Pre-1990 · Seggio CGDK)',
        phaseTitle: 'Sentenza CIG Mali–Burkina Faso (22 Dic 1986) · 159 Membri Stabili (MHL/FSM Non Ancora ONU fino 1991)',
        summary:
          'Nel 1986 il numero degli Stati membri ONU resta fermo a 159: sebbene Isole Marshall (`MHL`) e Micronesia (`FSM`) attivino i Trattati COFA con gli USA in ott–nov, lo scioglimento formale del mandato fiduciario TTPI da parte del Consiglio di Sicurezza avverrà solo nel dic 1990 (ammissione ONU nel set 1991; il TTPI residuo resta applicabile a Palau). Il 22 dicembre 1986 la Corte Internazionale di Giustizia dell’Aia ripartisce definitivamente la Striscia di Agacher fra Mali e Burkina Faso.',
      },
      {
        fromStep: 64,
        toStep: 64,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (Ris. CdS 598 Golfo Persico · Prima Intifada · Esquipulas II)',
        phaseTitle: '159 Membri Stabili (1987) · Risoluzione CdS 598 (20 Lug) · Scoppio Prima Intifada (Dic)',
        summary:
          'Nel 1987 il numero degli Stati membri ONU resta fermo a 159 (nessun nuovo Stato indipendente né nuova ammissione). Il 20 luglio il Consiglio di Sicurezza approva all’unanimità la Risoluzione 598 per un cessate il fuoco nella Guerra Iran–Iraq (accettata da Baghdad, respinta da Teheran); il 7 agosto cinque presidenti centroamericani firmano Esquipulas II e in dicembre il CdS condanna la repressione durante la Prima Intifada nei territori occupati (`PAL_GAZ`/`PAL_SAM`).',
      },
      {
        fromStep: 65,
        toStep: 65,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (UNIIMOG Iran–Iraq 20 Ago · Discorso Gorbačëv -500k 7 Dic · Ris. AG 43/177 Palestina)',
        phaseTitle: '159 Membri Stabili (1988) · Cessate il Fuoco UNIIMOG, Ginevra, Discorso Gorbačëv (-500k) & Stato di Palestina (Ris. 43/177)',
        summary:
          'Nell’intero 1988 nessun nuovo Stato sovrano entra all’ONU (159 membri stabili). Le Nazioni Unite guidano gli Accordi di Ginevra sull’Afghanistan (14 apr), la missione UNIIMOG per il cessate il fuoco Iran–Iraq (20 ago) e gli Accordi di New York su Angola/Namibia (22 dic · Ris. 435 dal 1° apr 1989). Il 7 dicembre Michail Gorbačëv annuncia all’AG la riduzione unilaterale di 500.000 soldati sovietici, mentre il 15 dicembre l’AG (Ris. 43/177 a Ginevra) prende atto della proclamazione dello Stato di Palestina (`PSE_1988`) con status di osservatore OLP.',
      },
      {
        fromStep: 66,
        toStep: 66,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (UNTAG Namibia 1° Apr · Ritiro URSS AFG 15 Feb · Fine Blocco Est)',
        phaseTitle: '159 Membri Stabili (1989) · UNTAG Namibia, Ritiro Finale da Afghanistan & Cambogia, Rivoluzioni del 1989',
        summary:
          'Nell’intero 1989 nessun nuovo Stato sovrano entra all’ONU (159 membri stabili). Il 1° aprile entra in funzione UNTAG per la transizione della Namibia (Ris. 435 · vittoria SWAPO alle elezioni di novembre; sovranità SAF fino a mar 1990). Si completano i ritiri di URSS dall’Afghanistan (15 feb) e Vietnam dalla Cambogia (26 set), mentre la Romania e la Polonia rinnovano i loro seggi dopo il crollo dei regimi comunisti.',
      },
      {
        fromStep: 67,
        toStep: 67,
        status: 'active',
        statusLabel: 'Attiva · 159 Stati (+NAM +LIE · Unificazioni YEM & BRD · Ris. 661/662/678 Kuwait · Ris. 683 TTPI)',
        phaseTitle: '159 Membri ONU (1990) · Indipendenza Namibia, Riunificazioni Yemen/Germania, Crisi del Kuwait & Fine TTPI',
        summary:
          'Nel 1990 il numero dei membri ONU resta a 159 (+Namibia 23 apr, +Liechtenstein 18 set; -1 dalla fusione YAR+YMD in YEM il 22 mag e -1 dalla fine della DDR il 3 ott). Il CdS approva le Risoluzioni 661, 662 e 678 contro l’annessione irachena del Kuwait (ultimatum del 15 gen 1991, nessuna offensiva Desert Storm prima del 1991) e la Ris. 683 (22 dic) che chiude il mandato fiduciario USA su FSM, MHL e CNMI (Palau resta TTPI; FSM/MHL/Coree non ancora membri ONU).',
      },
      {
        fromStep: 68,
        toStep: 68,
        status: 'active',
        statusLabel: 'Attiva · 166 Stati (+7 il 17 Set 1991: EST, LAT, LIT, PRK, ROK, MHL, FSM · RUS_FED P5)',
        phaseTitle: '166 Membri ONU (1991) · Liberazione Kuwait (Ris. 687), Successione P5 Russia & 7 Nuovi Membri',
        summary:
          'Il 17 settembre 1991 entrano 7 nuovi membri (EST, LAT, LIT, PRK, ROK, MHL, FSM) portando il totale ONU a 166. Il 25 dicembre 1991 la Federazione Russa (RUS_FED) subentra nel seggio permanente P5 con diritto di veto dell’estinta URSS (SOV); Ucraina e Bielorussia detenevano già seggi originari dal 1945. Le altre 9 repubbliche ex-sovietiche e Slovenia/Croazia/Macedonia non sono ancora ammesse all’ONU al 31 dicembre 1991. La Ris. 687 fissa la cessazione delle ostilità nel Golfo e la zona demilitarizzata UNIKOM.',
      },
      {
        fromStep: 69,
        toStep: 69,
        status: 'active',
        statusLabel: 'Attiva · 179 Stati (+13 nel 1992 · DFJ Estinta / RFJ Esclusa Ris. 777 · MKD Non Ancora ONU)',
        phaseTitle: '179 Membri ONU (1992) · Ammissione Ex-URSS/Balcani/SMR · Ris. 743 UNPROFOR, 757 Embargo RFJ, 777, 794 UNITAF & 797 ONUMOZ',
        summary:
          'Nel 1992 entrano 13 nuovi membri ONU: 2 marzo (ARM, AZE, KAZ, KGZ, MDA, TJK, TKM, UZB, SMR), 22 maggio (SVN_REP, HRV_REP, BIH) e 31 luglio (GEO), portando il totale a 179 (con UKR e BLR già seggi originari dal 1945 e RUS_FED succeduta a SOV). La RSFJ (DFJ) si estingue e la Ris. CdS 777 nega alla RFJ (FRY) la successione automatica; la Macedonia (MKD) NON è ancora ammessa al 31 dicembre 1992. Missioni autorizzate: UNPROFOR (Ris. 743), UNTAC (Ris. 745), embargo RFJ (Ris. 757), UNITAF Somalia (Ris. 794), ONUMOZ Mozambico (Ris. 797).',
      },
      {
        fromStep: 70,
        toStep: 70,
        status: 'active',
        statusLabel: 'Attiva · 184 Stati (+6 Ingressi − ČSFR · CZE, SVK_REP, MKD FYROM, ERI, MCO, AND · UNOSOM II & UNAMIR)',
        phaseTitle: '184 Membri ONU (1993) · CZE & SVK_REP (19 Gen), FYROM (8 Apr), ERI & MCO (28 Mag), AND (28 Lug) · Ris. 822/853/874/884',
        summary:
          'Nel 1993 si estingue la ČSFR ed entrano 6 nuovi membri: Repubblica Ceca e Repubblica Slovacca (19 gen), Macedonia/FYROM (8 apr), Eritrea e Monaco (28 mag) e Andorra (28 lug), portando il totale a 184 Stati membri. Sul terreno: UNOSOM II sostituisce UNITAF in Somalia (4 mag), UNAMIR si schiera in Ruanda (autunno), termina UNTAC in Cambogia (autunno) e le Ris. CdS 822, 853, 874 e 884 condannano l’occupazione armata dei distretti azeri attorno al Nagorno-Karabakh.',
      },
      {
        fromStep: 71,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attiva · 185 Stati (+PLW 15 Dic 1994 · SAF Pieno Rientro AG 23 Giu · UNASOG Aouzou · UNAMIR · Ris. 940 Haiti)',
        phaseTitle: '185 Membri ONU (1994) · Ingresso Palau (15 Dic), Fine Embargo SAF (25 Mag), Riconoscimento Kuwait da Iraq & Haiti',
        summary:
          'Il 15 dicembre 1994 entra Palau (PLW) come 185° Stato membro dopo la fine dell’ultimo mandato fiduciario ONU (TTPI, 1° ott). Dopo la fine dell’apartheid, il CdS revoca l’embargo sulle armi al Sudafrica (Ris. 919, 25 mag) e l’AG ripristina la piena partecipazione SAF (23 giu). Missione UNASOG supervisiona il ritiro libico da Aouzou (mag); la Ris. 940 autorizza la forza multinazionale ad Haiti; il 10 nov l’Iraq riconosce formalmente il Kuwait e i confini ONU.',
      },
      {
        fromStep: 72,
        toStep: 72,
        status: 'active',
        statusLabel: 'Attiva · 185 Stati Stabili (Nessun Nuovo Stato 1995 · Fine UNOSOM II · UNAVEM III · UNPROFOR→IFOR 20 Dic)',
        phaseTitle: '185 Membri ONU Stabili (1995) · Ritiro UNOSOM II (3 Mar), UNAVEM III, Passaggio UNPROFOR→IFOR (20 Dic) & Pre-UNTAES',
        summary:
          'Nel 1995 nessun nuovo Stato sovrano raggiunge l’indipendenza (185 membri ONU stabili). Il 3 marzo si conclude UNOSOM II in Somalia (United Shield); in Angola si avvia UNAVEM III (8 feb); in Bosnia il 20 dicembre la forza NATO IFOR subentra operativamente a UNPROFOR dopo Dayton. L’Accordo di Erdut (12 nov) prevede la futura amministrazione transitoria ONU in Slavonia Orientale (UNTAES istituita solo il 15 gen 1996).',
      },
      {
        fromStep: 73,
        toStep: 73,
        status: 'active',
        statusLabel: 'Attiva · 185 Stati Stabili (CTBT 10/24 Set · UNTAES 15 Gen · Oil-for-Food Dic · SG Boutros-Ghali Fino 31 Dic)',
        phaseTitle: '185 Membri ONU Stabili (1996) · Adozione CTBT, UNTAES, Oil-for-Food & Nomina Kofi Annan (17 Dic)',
        summary:
          'Nel 1996 nessun nuovo Stato viene ammesso all’ONU (185 membri stabili). L’AG adotta il Trattato CTBT sulla messa al bando totale dei test nucleari (10/24 set, India contraria, non ancora in vigore). Il 15 gennaio la Ris. CdS 1037 istituisce UNTAES in Slavonia Orientale; a dicembre parte il programma Oil-for-Food in Iraq. Il 17 dicembre Kofi Annan viene nominato futuro Segretario Generale, ma al 31 dicembre 1996 Boutros Boutros-Ghali resta formalmente in carica (subentro 1° gen 1997).',
      },
      {
        fromStep: 74,
        toStep: 74,
        status: 'active',
        statusLabel: 'Attiva · 185 Stati Stabili (SG Kofi Annan 1° Gen · CWC 29 Apr · Ottawa 3–4 Dic · Kyoto 11 Dic · RDC ex Zaire)',
        phaseTitle: '185 Membri ONU Stabili (1997) · Kofi Annan 7° SG, CWC/OPCW, Ottawa, Kyoto & MONUA',
        summary:
          'Il 1° gennaio 1997 Kofi Annan entra in carica come 7° Segretario Generale ONU. Il 29 aprile entra in vigore la Convenzione sulle Armi Chimiche (CWC / OPCW); il 30 giugno MONUA subentra ad UNAVEM III in Angola; il 3–4 dicembre si apre alla firma il Trattato di Ottawa sulle mine antiuomo e l’11 dicembre viene adottato il Protocollo di Kyoto. Nessun nuovo Stato sovrano viene ammesso (185 membri; lo Zaire cambia nome in RD del Congo il 17 maggio).',
      },
      {
        fromStep: 75,
        toStep: 75,
        status: 'active',
        statusLabel: 'Attiva · 185 Stati Stabili (Statuto di Roma CPI 17 Lug · Fine UNTAES 15 Gen · Crisi UNSCOM Iraq Dic 1998)',
        phaseTitle: '185 Membri ONU Stabili (1998) · Statuto di Roma (ICC), Fine UNTAES & Crisi UNSCOM',
        summary:
          'Nel 1998 nessun nuovo Stato sovrano è ammesso all’ONU (185 membri stabili; Kiribati, Nauru e Tonga entreranno nel settembre 1999). Il 15 gennaio termina con successo UNTAES in Slavonia Orientale (100% Croazia); il 17 luglio è adottato lo Statuto di Roma della Corte Penale Internazionale (CPI/ICC, in vigore dal 2002); a dicembre la crisi sulle ispezioni UNSCOM porta ai bombardamenti USA/UK Operation Desert Fox.',
      },
      {
        fromStep: 76,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 188 Stati (+KIR, +NRU, +TON 14 Set 1999) · UNMIK/KFOR, UNTAET, MONUC & UNAMSIL',
        phaseTitle: '188 Membri ONU (1999) · +Kiribati, Nauru & Tonga · Missioni UNMIK, UNTAET, MONUC & UNAMSIL',
        summary:
          'Il 14 settembre 1999 Kiribati, Nauru e Tonga vengono ammessi a pieno titolo all’ONU portando i membri da 185 a 188 (nessun nuovo Stato indipendente nel 1999). L’ONU attiva quattro missioni storiche: UNMIK in Kosovo (Ris. 1244, 10 giu), UNAMSIL in Sierra Leone (Ris. 1270, 22 ott), UNTAET a Timor Est (Ris. 1272, 25 ott) e MONUC nella RDC (Ris. 1279, 30 nov).',
      },
    ],
    milestones: [
      { step: 10, dateLabel: '1° Gen 1942', title: 'Dichiarazione delle Nazioni Unite', detail: '26 nazioni alleate firmano a Washington la Carta dell’alleanza contro il Patto Tripartito.' },
      { step: 18, dateLabel: '26 Giu 1945', title: 'Firma della Carta di San Francisco', detail: '50 Stati firmano la Carta ONU a San Francisco; ratifiche in corso fino al 24 ottobre 1945.' },
      { step: 84, dateLabel: '24 Ott 1945', title: 'Entrata in Vigore della Carta delle Nazioni Unite (51 Fondatori)', detail: 'Con le ratifiche dei 5 membri permanenti P5 e della maggioranza dei firmatari (inclusa la Polonia il 15 ott), nasce formalmente l’ONU.' },
      { step: 85, dateLabel: '19 Nov & 16 Dic 1946', title: '4 Nuove Ammissioni ONU (51 → 55 Membri)', detail: 'Ammessi Afghanistan, Islanda e Svezia (19 nov) e Siam (16 dic); Transgiordania ancora fuori per veto URSS.' },
      { step: 20, dateLabel: '29 Nov 1947', title: 'Risoluzione 181 sulla Palestina', detail: 'L’Assemblea Generale approva il piano di spartizione del Mandato britannico.' },
      { step: 22, dateLabel: '10 Dic 1948', title: 'Dichiarazione Universale dei Diritti Umani', detail: 'Adottata a Parigi (Palais de Chaillot) su impulso della commissione di Eleanor Roosevelt.' },
      { step: 25, dateLabel: '25 Giu – 7 Lug 1950', title: 'Risoluzioni 82–84 · Comando ONU (UNC)', detail: 'In assenza del delegato sovietico Malik, il CdS condanna l’invasione della Corea del Sud e lancia la forza ONU.' },
      { step: 27, dateLabel: '30 Giu 1951', title: 'Offerta Armistizio UNC in Corea', detail: 'Attestato sulla Linea Kansas, il Gen. Ridgway trasmette via radio la proposta di colloqui (apertura a Kaesong il 10 lug 1951).' },
      { step: 28, dateLabel: '27 Nov & 24 Dic 1951', title: 'MDL di Panmunjom & Indipendenza della Libia', detail: 'Fissata a Panmunjom la Linea di Demarcazione Militare provvisoria in Corea; il 24 dicembre nasce sotto egida ONU il Regno Unito di Libia.' },
      { step: 29, dateLabel: '15 Set 1952', title: 'Entrata in Vigore Federazione Etiopia–Eritrea', detail: 'In attuazione della Risoluzione ONU 390 A(V), cessa la BMA britannica e l’Eritrea diviene unità autonoma federata all’Impero d’Etiopia.' },
      { step: 30, dateLabel: '10 Apr & 27 Lug 1953', title: 'Nomina di Hammarskjöld & Armistizio Coreano', detail: 'Hammarskjöld nuovo Segretario Generale ONU; a Panmunjom il Comando ONU firma l’armistizio che sospende la guerra di Corea.' },
      { step: 31, dateLabel: '20 Lug & 5 Ott 1954', title: 'Ginevra ICSC & Nota TLT al CdS', detail: 'Commissioni ICSC (India–Canada–Polonia) in Indocina; Italia e Jugoslavia notificano al Consiglio di Sicurezza il Memorandum di Londra su Trieste.' },
      { step: 32, dateLabel: '14 Dic 1955', title: 'Package Deal — Ammissione in Blocco di 16 Stati', detail: 'Ammessi simultaneamente ALB, AUS, BUL, CAM, CEY, FIN, HUN, IRE, ITA, JOR, LAO, LBY, NEP, POR, ROM, SPA (Risoluzione 995).' },
      { step: 33, dateLabel: 'Nov – 18 Dic 1956', title: 'Creazione Caschi Blu UNEF · Ingresso SUD, MAR, TUN e Giappone (80 Membri)', detail: 'Sessione speciale su Suez e Ungheria; prima forza di pace UNEF in Egitto (Risoluzione 1000) e ingresso all’ONU di SUD, MAR, TUN (12 nov) e JAP (18 dic).' },
      { step: 34, dateLabel: '6 Mar – 17 Set 1957', title: 'Dispiegamento UNEF a Gaza/Tiran · Ingresso di Ghana (81°) e Malesia (82°)', detail: 'UNEF subentra al ritiro israeliano da Gaza e Sharm el-Sheikh (marzo 1957); ammessi Ghana (8 mar) e Federazione della Malesia (17 set).' },
      { step: 35, dateLabel: '22 Feb & 12 Dic 1958', title: 'Seggio Unificato RAU (UAR) & Ammissione della Guinea (GUI)', detail: 'Egitto e Siria si fondono in un solo seggio (UAR); il 12 dicembre 1958 entra la Repubblica di Guinea mantenendo a 82 il numero degli Stati membri.' },
      { step: 36, dateLabel: '21 Ott & 1° Dic 1959', title: 'Ris. 1353 sul Tibet & Trattato Antartico di Washington', detail: 'L’ONU discute le crisi di Tibet e Laos mentre il 1° dicembre 1959 dodici Paesi firmano il Trattato Antartico congelando ogni rivendicazione territoriale sull’Antartide.' },
      { step: 42, dateLabel: '20 Gen & 21 Set – Nov 1965', title: 'Ritiro Indonesia · +GMB, MDV, SGP (117) · Ris. 211 & 216/217', detail: 'L’Indonesia esce temporaneamente dall’ONU; ammessi Gambia, Maldive e Singapore; risoluzioni CdS su Kashmir/Punjab e Rhodesia UDI.' },
      { step: 44, dateLabel: '22 Nov & 14 Dic 1967', title: 'Risoluzione CdS 242 & Ammissione `YMD` (123 Membri)', detail: 'Formula «terra in cambio di pace» dopo la Guerra dei Sei Giorni; ammesso lo Yemen del Sud (123° membro).' },
      { step: 48, dateLabel: '21 Set – 9 Dic 1971', title: 'Risoluzione AG 2758 (Seggio P5 alla RPC) & 132 Membri ONU', detail: 'La Repubblica Popolare Cinese (CCP_CHI) sostituisce la ROC (CHI) all\'ONU e al Consiglio di Sicurezza (25 ott); entrano Bhutan, Bahrein, Qatar, Oman ed EAU.' },
      { step: 53, dateLabel: '21 Set – 15 Dic 1976', title: 'Ammissione +SYC, +AGO, +WSM (147 Membri) · Ris. 31/6 A & 31/53', detail: 'Entrano Seychelles (21 set), Angola (1° dic) e Samoa Occidentali (15 dic); Ris. 31/6 A non riconosce il Bantustan Transkei e Ris. 31/53 respinge l\'annessione indonesiana di Timor Est.' },
      { step: 54, dateLabel: '20 Set & 4 Nov 1977', title: 'Ammissione +DJI e +VIE (149 Membri) · Ris. CdS 418 (Embargo SAF)', detail: 'Il 20 settembre entrano Gibuti (DJI) e Vietnam (VIE); il 4 novembre la Risoluzione CdS 418 decreta l\'embargo obbligatorio sulle armi verso il Sudafrica.' },
      { step: 55, dateLabel: '19 Mar, 19 Set & 18 Dic 1978', title: 'Istituzione UNIFIL (Ris. 425) · Ingresso +SLB & +DMA (151 Membri)', detail: 'UNIFIL dispiegata nel Libano meridionale; ammissione delle Isole Salomone (19 set) e Dominica (18 dic), mentre Tuvalu entra solo nel 2000.' },
      { step: 56, dateLabel: '18 Set & 4 Dic 1979', title: 'Ammissione +LCA (152 Membri) · Risoluzione CdS 457 su Teheran', detail: 'Entra Saint Lucia (152° Stato ONU; non ancora KIR/VCT); il CdS chiede il rilascio degli ostaggi USA a Teheran.' },
      { step: 57, dateLabel: '25 Ago & 16 Set 1980', title: 'Ammissione +ZWE & +VCT (154 Membri) · Ris. 478 & ES-6/2', detail: 'Entrano Zimbabwe e Saint Vincent (Vanuatu entrerà solo il 15 set 1981); condanna dell\'invasione URSS in Afghanistan e Legge di Gerusalemme.' },
      { step: 58, dateLabel: '19 Giu, Set–Nov & 17 Dic 1981', title: 'Ammissioni +VUT, +BLZ & +ATG (157 Membri) · Ris. 487 & 497', detail: 'Entrano Vanuatu (15 set), Belize (25 set) e Antigua e Barbuda (11 nov); Ris. CdS 487 condanna il raid su Osirak e Ris. 497 dichiara nulla la Legge sul Golan.' },
      { step: 59, dateLabel: '3 Apr, 5–6 Giu & 22 Giu 1982', title: 'Ris. CdS 502 (Falkland), 508/509 (Libano) & Seggio CGDK (`CAM_DK`)', detail: 'Nessuna nuova ammissione nel 1982 (157 Stati); il CdS chiede il ritiro dalle Falkland e dal Libano mentre l’AG mantiene il seggio cambogiano al CGDK.' },
      { step: 60, dateLabel: '23 Set & 18 Nov 1983', title: 'Ammissione +Saint Kitts e Nevis (`KNA` · 158) & Ris. CdS 541 (TRNC)', detail: 'Saint Kitts e Nevis 158° Stato ONU; la Risoluzione CdS 541 dichiara giuridicamente nulla la proclamazione unilaterale della TRNC a Cipro Nord.' },
      { step: 61, dateLabel: '11 Mag, 17 Ago & 21 Set 1984', title: 'Ammissione +Brunei (`BRN` · 159) · Ris. CdS 550 (TRNC) & 554 (Sudafrica)', detail: 'Il Brunei entra come 159° Stato ONU il 21 settembre; il CdS ribadisce la nullità della TRNC (Ris. 550) e condanna la Costituzione tricamerale sudafricana (Ris. 554).' },
      { step: 62, dateLabel: 'Lug–Ott 1985', title: '159 Membri Stabili · Ris. CdS 569 (Sudafrica) & 573 (Tunisia) · 40° ONU', detail: 'Nessun nuovo ingresso nel 1985; il CdS condanna la repressione dell’apartheid e il raid a Tunisi (1° ott) mentre USA e URSS si incontrano a Ginevra.' },
      { step: 63, dateLabel: 'Ott–22 Dic 1986', title: 'Sentenza CIG Striscia di Agacher (22 Dic) & COFA Pacifico Pre-1990', detail: 'La CIG ripartisce definitivamente Agacher tra Mali e Burkina Faso; `MHL` e `FSM` restano fuori dall’ONU fino al 1991 (TTPI formale sciolto nel 1990).' },
      { step: 64, dateLabel: '20 Lug & Dic 1987', title: 'Ris. CdS 598 (Iran–Iraq) · 159 Membri Stabili · Prima Intifada', detail: 'Il CdS chiede il cessate il fuoco nel Golfo (Ris. 598); 159 membri ONU invariati; in dicembre esplode la Prima Intifada a Gaza e in Cisgiordania.' },
      { step: 65, dateLabel: '14 Apr – 22 Dic 1988', title: 'Ginevra (AFG), UNIIMOG (20 Ago), Discorso Gorbačëv (7 Dic) & Ris. 43/177 (`PSE`)', detail: '159 membri ONU invariati; dispiegata UNIIMOG nel Golfo; Gorbačëv annuncia il taglio di 500.000 soldati e l’AG riconosce la denominazione Palestina come osservatore (22 dic: Accordi NY su Namibia pre-1989).' },
      { step: 66, dateLabel: '15 Feb, 1° Apr & 7–11 Nov 1989', title: 'Ritiro AFG, Missione UNTAG in Namibia & Elezioni SWAPO (159 Membri)', detail: '159 membri ONU invariati; completato ritiro sovietico in Afghanistan (15 feb) e vietnamita in Cambogia (26 set); missione UNTAG supervisiona le elezioni in Namibia (indipendenza solo mar 1990).' },
      { step: 67, dateLabel: '23 Apr, 2 Ago & 22 Dic 1990', title: '159 Membri (+NAM +LIE, YEM/BRD Unificati), Ris. 661/662/678 Kuwait & Ris. 683 TTPI', detail: 'Ammesse Namibia (23 apr) e Liechtenstein (18 set), unificati Yemen (22 mag) e Germania (3 ott) mantenendo 159 membri ONU; embargo/ultimatum sul Kuwait e fine mandato fiduciario su FSM/MHL/CNMI (Palau resta TTPI).' },
      { step: 69, dateLabel: '2 Mar, 22 Mag, 31 Lug & 3 Dic 1992', title: '179 Membri (+13), Ris. 743 UNPROFOR, 757/777 RFJ, 745 UNTAC, 794 UNITAF & 797 ONUMOZ', detail: 'Ammessi 8 ex-URSS + SMR (2 mar), SVN_REP/HRV_REP/BIH (22 mag) e GEO (31 lug); esclusa RFJ (Ris. 777), MKD non ancora ammessa. Autorizzate UNPROFOR, UNTAC, UNITAF (Somalia) e ONUMOZ (Mozambico).' },
      { step: 70, dateLabel: '19 Gen, 8 Apr, 28 Mag & 28 Lug 1993', title: '184 Membri (+6 − ČSFR) · UNOSOM II, UNAMIR & Ris. 822/853/874/884', detail: 'Ammesse CZE e SVK_REP (19 gen), Macedonia/FYROM (8 apr), Eritrea e Monaco (28 mag) e Andorra (28 lug). Fine UNTAC in Cambogia; UNOSOM II in Somalia; UNAMIR in Ruanda.' },
      { step: 71, dateLabel: '30 Mag, 23 Giu, 31 Lug, 10 Nov & 15 Dic 1994', title: '185 Membri (+PLW) · Fine TTPI, UNASOG Aouzou, Ris. 919 SAF & Ris. 940 Haiti', detail: 'Ingresso di Palau (185° membro, 15 dic); UNASOG chiude il contenzioso di Aouzou (30 mag); Sudafrica riammesso in AG (23 giu, embargo revocato 25 mag); Iraq riconosce il Kuwait (10 nov); missione multinazionale Haiti (Ris. 940).' },
    ],
    members: [
      { code: 'USA', role: 'P5 · Veto', joinStep: 10 },
      { code: 'UK', role: 'P5 · Veto', joinStep: 10 },
      { code: 'SOV', label: 'Unione Sovietica (URSS · Estinta 25–26 Dic 1991)', role: 'P5 · Veto', joinStep: 10, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale dell’URSS (25–26 dicembre 1991); il seggio permanente P5 è ereditato dalla Federazione Russa (RUS_FED)' },
      { code: 'CHI', label: 'Rep. di Cina (ROC)', role: 'P5 · Veto', joinStep: 10, leaveStep: 48, exitType: 'Espulso', exitReason: 'Risoluzione AG ONU 2758 (25 ott 1971): la Repubblica Popolare Cinese (CCP_CHI) subentra come unico rappresentante della Cina e P5' },
      { code: 'FRA', role: 'P5 · Veto', joinStep: 14 },
      { code: 'CAN', role: 'Fondatore', joinStep: 10 },
      { code: 'AST', role: 'Fondatore', joinStep: 10 },
      { code: 'NZL', role: 'Fondatore', joinStep: 10 },
      { code: 'SAF', role: 'Fondatore', joinStep: 10 },
      { code: 'RAJ', role: 'Fondatore', joinStep: 10, leaveStep: 19 },
      { code: 'IND', role: 'Fondatore', joinStep: 19 },
      { code: 'POL', role: 'Fondatore', joinStep: 10 },
      { code: 'CZE', role: 'Fondatore', joinStep: 10 },
      { code: 'DFJ', label: 'Jugoslavia (RSFJ · Estinta 27 Apr 1992)', role: 'Fondatore', joinStep: 14, leaveStep: 69, exitType: 'Uscito', exitReason: 'Estinzione della RSFJ (27 Apr 1992); Ris. CdS 777 / AG 47/1 negano alla RFJ la successione automatica al seggio' },
      { code: 'GRE', role: 'Fondatore', joinStep: 10 },
      { code: 'BEL', role: 'Fondatore', joinStep: 10 },
      { code: 'HOL', role: 'Fondatore', joinStep: 10 },
      { code: 'LUX', role: 'Fondatore', joinStep: 10 },
      { code: 'NOR', role: 'Fondatore', joinStep: 10 },
      { code: 'DEN', role: 'Fondatore', joinStep: 18 },
      { code: 'TUR', role: 'Fondatore', joinStep: 17 },
      { code: 'BRA', role: 'Fondatore', joinStep: 11 },
      { code: 'MEX', role: 'Fondatore', joinStep: 10 },
      { code: 'ARG', role: 'Fondatore', joinStep: 17 },
      { code: 'CHL', role: 'Fondatore', joinStep: 17 },
      { code: 'COL', role: 'Fondatore', joinStep: 14 },
      { code: 'PRU', role: 'Fondatore', joinStep: 17 },
      { code: 'VEN', role: 'Fondatore', joinStep: 17 },
      { code: 'CUB', role: 'Fondatore', joinStep: 10 },
      { code: 'EGY', role: 'Fondatore', joinStep: 17, leaveStep: 35, rejoinStep: 48, exitReason: 'Unificazione nella Repubblica Araba Unita (RAU, 22 feb 1958) · Ripristino denominazione Repubblica Araba d\'Egitto (2 set 1971)' },
      { code: 'IRQ', role: 'Fondatore', joinStep: 12 },
      { code: 'IRN', role: 'Fondatore', joinStep: 13 },
      { code: 'SAU', role: 'Fondatore', joinStep: 17 },
      { code: 'SYR', role: 'Fondatore', joinStep: 18, leaveStep: 35, exitReason: 'Unificazione nella Repubblica Araba Unita (RAU, 22 feb 1958)' },
      { code: 'LEB', role: 'Fondatore', joinStep: 18 },
      { code: 'ETH', role: 'Fondatore', joinStep: 12 },
      { code: 'LBR', role: 'Fondatore', joinStep: 14 },
      { code: 'PHL', role: 'Fondatore', joinStep: 10 },
      { code: 'AFG', role: 'Membro', joinStep: 18.75 },
      { code: 'ICE', role: 'Membro', joinStep: 18.75 },
      { code: 'SWE', role: 'Membro', joinStep: 18.75 },
      { code: 'SIA', label: 'Siam / Thailandia', role: 'Membro', joinStep: 18.75 },
      { code: 'PAK', role: 'Membro', joinStep: 19 },
      { code: 'YEM', role: 'Membro', joinStep: 19, leaveStep: 39, exitReason: 'Sostituito dal seggio della Repubblica Araba dello Yemen (YAR, Risoluzione AG ONU 20 dic 1962)' },
      { code: 'BUR', role: 'Membro', joinStep: 21 },
      { code: 'ISR', role: 'Membro', joinStep: 23 },
      { code: 'IDN', role: 'Membro', joinStep: 26, leaveStep: 42, rejoinStep: 43, exitType: 'Uscito', exitReason: 'Ritiro unilaterale dell’Indonesia di Sukarno (20 Gennaio 1965) · Rientro formale il 28 Settembre 1966' },
      { code: 'ALB', label: 'Albania', role: 'Membro', joinStep: 32 },
      { code: 'AUS', label: 'Austria', role: 'Membro', joinStep: 32 },
      { code: 'BUL', label: 'Bulgaria', role: 'Membro', joinStep: 32 },
      { code: 'CAM', label: 'Cambogia', role: 'Membro', joinStep: 32 },
      { code: 'CEY', label: 'Ceylon', role: 'Membro', joinStep: 32 },
      { code: 'FIN', label: 'Finlandia', role: 'Membro', joinStep: 32 },
      { code: 'HUN', label: 'Ungheria', role: 'Membro', joinStep: 32 },
      { code: 'IRE', label: 'Irlanda', role: 'Membro', joinStep: 32 },
      { code: 'ITA', label: 'Italia', role: 'Membro', joinStep: 32 },
      { code: 'JOR', label: 'Giordania', role: 'Membro', joinStep: 32 },
      { code: 'LAO', label: 'Laos', role: 'Membro', joinStep: 32 },
      { code: 'LBY', label: 'Libia', role: 'Membro', joinStep: 32 },
      { code: 'NEP', label: 'Nepal', role: 'Membro', joinStep: 32 },
      { code: 'POR', label: 'Portogallo', role: 'Membro', joinStep: 32 },
      { code: 'ROM', label: 'Romania', role: 'Membro', joinStep: 32 },
      { code: 'SPA', label: 'Spagna', role: 'Membro', joinStep: 32 },
      { code: 'SUD', label: 'Sudan', role: 'Membro', joinStep: 33 },
      { code: 'MAR', label: 'Marocco', role: 'Membro', joinStep: 33 },
      { code: 'TUN', label: 'Tunisia', role: 'Membro', joinStep: 33 },
      { code: 'JAP', label: 'Giappone', role: 'Membro', joinStep: 33 },
      { code: 'GHA', label: 'Ghana', role: 'Membro', joinStep: 34 },
      { code: 'MAL', label: 'Federazione della Malesia', role: 'Membro', joinStep: 34 },
      { code: 'UAR', label: 'Repubblica Araba Unita (RAU)', role: 'Membro', joinStep: 35, leaveStep: 48 },
      { code: 'GUI', label: 'Guinea', role: 'Membro', joinStep: 35 },
      { code: 'CMR', label: 'Camerun', role: 'Membro', joinStep: 37 },
      { code: 'TOG', label: 'Togo', role: 'Membro', joinStep: 37 },
      { code: 'MDG', label: 'Madagascar', role: 'Membro', joinStep: 37 },
      { code: 'SOM', label: 'Repubblica Somala', role: 'Membro', joinStep: 37 },
      { code: 'COD', label: 'Congo-Léopoldville / RD del Congo (ex Zaire · 17 Mag 1997)', role: 'Membro', joinStep: 37, leaveStep: 48, rejoinStep: 74 },
      { code: 'BEN', label: 'Dahomey (Benin)', role: 'Membro', joinStep: 37 },
      { code: 'NER', label: 'Niger', role: 'Membro', joinStep: 37 },
      { code: 'HVO', label: 'Alto Volta', role: 'Membro', joinStep: 37 },
      { code: 'CIV', label: "Costa d'Avorio", role: 'Membro', joinStep: 37 },
      { code: 'TCD', label: 'Ciad', role: 'Membro', joinStep: 37 },
      { code: 'CAF', label: 'Repubblica Centrafricana', role: 'Membro', joinStep: 37 },
      { code: 'COG', label: 'Congo-Brazzaville', role: 'Membro', joinStep: 37 },
      { code: 'GAB', label: 'Gabon', role: 'Membro', joinStep: 37 },
      { code: 'SEN', label: 'Senegal', role: 'Membro', joinStep: 37 },
      { code: 'MLI', label: 'Mali', role: 'Membro', joinStep: 37 },
      { code: 'NGA', label: 'Nigeria', role: 'Membro', joinStep: 37 },
      { code: 'CYP', label: 'Cipro', role: 'Membro', joinStep: 37 },
      { code: 'SLE', label: 'Sierra Leone', role: 'Membro', joinStep: 38 },
      { code: 'MON', label: 'Mongolia', role: 'Membro', joinStep: 38 },
      { code: 'MRT', label: 'Mauritania', role: 'Membro', joinStep: 38 },
      { code: 'TGN', label: 'Tanganica', role: 'Membro', joinStep: 38, leaveStep: 41 },
      { code: 'SYR', label: 'Siria (Seggio Ripristinato Post-RAU)', role: 'Fondatore', joinStep: 38 },
      { code: 'RWA', label: 'Ruanda', role: 'Membro', joinStep: 39 },
      { code: 'BDI', label: 'Burundi', role: 'Membro', joinStep: 39 },
      { code: 'JAM', label: 'Giamaica', role: 'Membro', joinStep: 39 },
      { code: 'TTO', label: 'Trinidad e Tobago', role: 'Membro', joinStep: 39 },
      { code: 'DZA', label: 'Algeria', role: 'Membro', joinStep: 39 },
      { code: 'UGA', label: 'Uganda', role: 'Membro', joinStep: 39 },
      { code: 'YAR', label: 'Yemen del Nord (YAR)', role: 'Membro', joinStep: 39, leaveStep: 67, exitReason: 'Riunificazione con lo Yemen del Sud (YMD) nella Repubblica dello Yemen (YEM) il 22 maggio 1990' },
      { code: 'KWT', label: 'Kuwait', role: 'Membro', joinStep: 40 },
      { code: 'ZAN', label: 'Sultanato di Zanzibar', role: 'Membro', joinStep: 40, leaveStep: 41 },
      { code: 'KEN', label: 'Kenya', role: 'Membro', joinStep: 40 },
      { code: 'TZA', label: 'Tanzania (Unione Tanganica–Zanzibar)', role: 'Membro', joinStep: 41 },
      { code: 'MWI', label: 'Malawi', role: 'Membro', joinStep: 41 },
      { code: 'MLT', label: 'Malta', role: 'Membro', joinStep: 41 },
      { code: 'ZMB', label: 'Zambia', role: 'Membro', joinStep: 41 },
      { code: 'GMB', label: 'The Gambia', role: 'Membro', joinStep: 42 },
      { code: 'MDV', label: 'Maldive', role: 'Membro', joinStep: 42 },
      { code: 'SGP', label: 'Singapore', role: 'Membro', joinStep: 42 },
      { code: 'GUY', label: 'Guyana', role: 'Membro', joinStep: 43 },
      { code: 'BWA', label: 'Botswana', role: 'Membro', joinStep: 43 },
      { code: 'LSO', label: 'Lesotho', role: 'Membro', joinStep: 43 },
      { code: 'BRB', label: 'Barbados', role: 'Membro', joinStep: 43 },
      { code: 'YMD', label: 'Yemen del Sud (PDRY · 14 Dic 1967)', role: 'Membro', joinStep: 44, leaveStep: 67, exitReason: 'Riunificazione con lo Yemen del Nord (YAR) nella Repubblica dello Yemen (YEM) il 22 maggio 1990' },
      { code: 'MUS', label: 'Mauritius (24 Apr 1968)', role: 'Membro', joinStep: 45 },
      { code: 'SWZ', label: 'Swaziland (24 Set 1968)', role: 'Membro', joinStep: 45 },
      { code: 'GNQ', label: 'Guinea Equatoriale (12 Nov 1968)', role: 'Membro', joinStep: 45 },
      { code: 'FJI', label: 'Figi (13 Ott 1970)', role: 'Membro', joinStep: 47 },
      { code: 'CCP_CHI', label: 'Rep. Popolare Cinese (RPC · Ris. 2758)', role: 'P5 · Veto', joinStep: 48 },
      { code: 'ZAI', label: 'Repubblica dello Zaire', role: 'Membro', joinStep: 48, leaveStep: 74, exitReason: 'Fine dello Zaire e nascita della Repubblica Democratica del Congo (COD) il 17 maggio 1997' },
      { code: 'BHU', label: 'Bhutan (21 Set 1971)', role: 'Membro', joinStep: 48 },
      { code: 'BHR', label: 'Bahrein (21 Set 1971)', role: 'Membro', joinStep: 48 },
      { code: 'QAT', label: 'Qatar (21 Set 1971)', role: 'Membro', joinStep: 48 },
      { code: 'OMN', label: 'Oman (7 Ott 1971)', role: 'Membro', joinStep: 48 },
      { code: 'ARE', label: 'Emirati Arabi Uniti (9 Dic 1971)', role: 'Membro', joinStep: 48 },
      { code: 'BRD', label: 'Germania Ovest · RFT (18 Set 1973)', role: 'Membro', joinStep: 50 },
      { code: 'DDR', label: 'Germania Est · RDT (18 Set 1973)', role: 'Membro', joinStep: 50, leaveStep: 67, exitReason: 'Riunificazione tedesca del 3 ottobre 1990: la RDT cessa di esistere e confluisce nella BRD' },
      { code: 'BHS', label: 'Bahamas (18 Set 1973)', role: 'Membro', joinStep: 50 },
      { code: 'BGD', label: 'Bangladesh (17 Set 1974)', role: 'Membro', joinStep: 51 },
      { code: 'GRD', label: 'Grenada (17 Set 1974)', role: 'Membro', joinStep: 51 },
      { code: 'GNB', label: 'Guinea-Bissau (17 Set 1974)', role: 'Membro', joinStep: 51 },
      { code: 'CPV', label: 'Capo Verde (16 Set 1975)', role: 'Membro', joinStep: 52 },
      { code: 'STP', label: 'São Tomé e Príncipe (16 Set 1975)', role: 'Membro', joinStep: 52 },
      { code: 'MOZ', label: 'Mozambico (16 Set 1975)', role: 'Membro', joinStep: 52 },
      { code: 'PNG', label: 'Papua Nuova Guinea (10 Ott 1975)', role: 'Membro', joinStep: 52 },
      { code: 'COM', label: 'Comore (12 Nov 1975)', role: 'Membro', joinStep: 52 },
      { code: 'SUR', label: 'Suriname (4 Dic 1975)', role: 'Membro', joinStep: 52 },
      { code: 'SYC', label: 'Seychelles (21 Set 1976)', role: 'Membro', joinStep: 53 },
      { code: 'AGO', label: 'Angola (1° Dic 1976)', role: 'Membro', joinStep: 53 },
      { code: 'WSM', label: 'Samoa Occidentali (15 Dic 1976)', role: 'Membro', joinStep: 53 },
      { code: 'DJI', label: 'Gibuti (20 Set 1977)', role: 'Membro', joinStep: 54 },
      { code: 'VIE', label: 'Vietnam (20 Set 1977)', role: 'Membro', joinStep: 54 },
      { code: 'SLB', label: 'Isole Salomone (19 Set 1978)', role: 'Membro', joinStep: 55 },
      { code: 'DMA', label: 'Dominica (18 Dic 1978)', role: 'Membro', joinStep: 55 },
      { code: 'LCA', label: 'Saint Lucia (18 Set 1979)', role: 'Membro', joinStep: 56 },
      { code: 'ZWE', label: 'Zimbabwe (25 Ago 1980)', role: 'Membro', joinStep: 57 },
      { code: 'VCT', label: 'Saint Vincent e Grenadine (16 Set 1980)', role: 'Membro', joinStep: 57 },
      { code: 'VUT', label: 'Vanuatu (15 Set 1981)', role: 'Membro', joinStep: 58 },
      { code: 'BLZ', label: 'Belize (25 Set 1981)', role: 'Membro', joinStep: 58 },
      { code: 'ATG', label: 'Antigua e Barbuda (11 Nov 1981)', role: 'Membro', joinStep: 58 },
      { code: 'KNA', label: 'Saint Kitts e Nevis (23 Set 1983 · 158°)', role: 'Membro', joinStep: 60 },
      { code: 'BRN', label: 'Negara Brunei Darussalam (21 Set 1984 · 159°)', role: 'Membro', joinStep: 61 },
      { code: 'NAM', label: 'Repubblica di Namibia (23 Apr 1990)', role: 'Membro', joinStep: 67 },
      { code: 'YEM', label: 'Repubblica dello Yemen (Riunificata 22 Mag 1990)', role: 'Membro', joinStep: 67 },
      { code: 'LIE', label: 'Principato del Liechtenstein (18 Set 1990)', role: 'Membro', joinStep: 67 },
      { code: 'RUS_FED', label: 'Federazione Russa (Succede al Seggio P5 URSS · 25 Dic 1991)', role: 'P5 · Veto', joinStep: 68 },
      { code: 'EST', label: 'Repubblica di Estonia (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'LAT', label: 'Repubblica di Lettonia (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'LIT', label: 'Repubblica di Lituania (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'PRK', label: 'Repubblica Popolare Democratica di Corea (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'ROK', label: 'Repubblica di Corea (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'MHL', label: 'Repubblica delle Isole Marshall (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'FSM', label: 'Stati Federati di Micronesia (17 Set 1991)', role: 'Membro', joinStep: 68 },
      { code: 'ARM', label: 'Repubblica di Armenia (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'AZE', label: "Repubblica dell'Azerbaigian (2 Mar 1992)", role: 'Membro', joinStep: 69 },
      { code: 'KAZ', label: 'Repubblica del Kazakistan (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'KGZ', label: 'Repubblica del Kirghizistan (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'MDA', label: 'Repubblica di Moldavia (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'TJK', label: 'Repubblica del Tagikistan (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'TKM', label: 'Turkmenistan (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'UZB', label: "Repubblica dell'Uzbekistan (2 Mar 1992)", role: 'Membro', joinStep: 69 },
      { code: 'SMR', label: 'Repubblica di San Marino (2 Mar 1992)', role: 'Membro', joinStep: 69 },
      { code: 'SVN_REP', label: 'Repubblica di Slovenia (22 Mag 1992)', role: 'Membro', joinStep: 69 },
      { code: 'HRV_REP', label: 'Repubblica di Croazia (22 Mag 1992)', role: 'Membro', joinStep: 69 },
      { code: 'BIH', label: 'Repubblica di Bosnia ed Erzegovina (22 Mag 1992)', role: 'Membro', joinStep: 69 },
      { code: 'GEO', label: 'Repubblica di Georgia (31 Lug 1992)', role: 'Membro', joinStep: 69 },
      { code: 'SVK_REP', label: 'Repubblica Slovacca (19 Gen 1993)', role: 'Membro', joinStep: 70 },
      { code: 'MKD', label: 'Ex Repubblica Jugoslava di Macedonia / FYROM (8 Apr 1993)', role: 'Membro', joinStep: 70 },
      { code: 'ERI', label: 'Stato di Eritrea (28 Mag 1993)', role: 'Membro', joinStep: 70 },
      { code: 'MCO', label: 'Principato di Monaco (28 Mag 1993)', role: 'Membro', joinStep: 70 },
      { code: 'AND', label: 'Principato di Andorra (28 Lug 1993)', role: 'Membro', joinStep: 70 },
      { code: 'PLW', label: 'Repubblica di Palau (15 Dic 1994 · 185°)', role: 'Membro', joinStep: 71 },
      { code: 'KIR', label: 'Repubblica di Kiribati (14 Set 1999)', role: 'Membro', joinStep: 76 },
      { code: 'NRU', label: 'Repubblica di Nauru (14 Set 1999)', role: 'Membro', joinStep: 76 },
      { code: 'TON', label: 'Regno di Tonga (14 Set 1999 · 188°)', role: 'Membro', joinStep: 76 },
    ],
  },

  // 3. CECA — COMUNITÀ EUROPEA DEL CARBONE E DELL'ACCIAIO
  {
    id: 'ceca',
    acronym: 'CECA',
    name: 'Comunità Europea del Carbone e dell’Acciaio',
    officialName: 'Communauté Européenne du Charbon et de l’Acier (CECA / ECSC)',
    category: 'europe',
    categoryLabel: 'Integrazione Europea',
    accentColor: '#eab308',
    headquarters: 'Parigi (Conferenza 1950–51) → Lussemburgo (Alta Autorità dal 10 Ago 1952)',
    foundedDate: '9 Mag 1950 (Dichiarazione Schuman) · 18 Apr 1951 (Trattato) · 23 Lug 1952 (In vigore)',
    treaty: 'Dichiarazione Schuman (9 Maggio 1950) · Trattato di Parigi (firmato il 18 Aprile 1951; in vigore il 23 Luglio 1952)',
    keyFigures: 'Jean Monnet (1° Presidente Alta Autorità, Ago 1952) · Robert Schuman · Konrad Adenauer (BRD) · Alcide De Gasperi (ITA) · Paul-Henri Spaak',
    mission:
      'Mettere in comune la produzione franco-tedesca ed europea di carbone e acciaio sotto un’Alta Autorità sovranazionale indipendente, rendendo materialmente impossibile una nuova guerra in Europa.',
    keyArticles: [
      'Dichiarazione Schuman (9 Mag 1950): "L’Europa non potrà farsi in una sola volta [...] sorgerà da realizzazioni concrete che creino anzitutto una solidarietà di fatto."',
      'Alta Autorità Sovranazionale (insediata a Lussemburgo il 10 Ago 1952): primo organo esecutivo europeo indipendente dai singoli governi nazionali per quote, prezzi e investimenti siderurgici.',
      'Mercato Comune del Carbone e dell’Acciaio: abolizione progressiva di dazi e contingenti tra i Sei (inclusa la Ruhr e la Lorena).',
    ],
    organs: [
      { name: 'Alta Autorità (Lussemburgo, dal 10 Ago 1952)', role: 'Esecutivo collegiale sovranazionale a 9 membri presieduto da Jean Monnet con poteri vincolanti diretti sulle imprese.' },
      { name: 'Consiglio Speciale dei Ministri', role: 'Raccordo intergovernativo tra l’Alta Autorità e i governi nazionali dei Sei (FRA, BRD, ITA, BEL, HOL, LUX).' },
      { name: 'Assemblea Comune (Strasburgo) & Corte di Giustizia (Lussemburgo)', role: 'Controllo parlamentare (1ª sessione 10 set 1952 sotto Paul-Henri Spaak) e giurisdizionale (insediata il 4 dic 1952).' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 23,
        status: 'inactive',
        statusLabel: 'Non Istituita',
        phaseTitle: 'Pre-Storia — Piano Monnet & Autorità Internazionale della Ruhr',
        summary:
          'La CECA non esiste ancora. Dal 1949 gli Alleati occidentali gestiscono la siderurgia tedesca tramite l’Autorità Internazionale della Ruhr, fonte di forti attriti franco-tedeschi.',
      },
      {
        fromStep: 24,
        toStep: 24,
        status: 'inactive',
        statusLabel: 'Pre-Proposta (Dic 1949)',
        phaseTitle: 'Vigilia della Dichiarazione Schuman',
        summary:
          'Con la nascita della Repubblica Federale Tedesca (1949), Parigi prepara un nuovo quadro politico per integrare stabilmente la Germania Ovest nel campo democratico occidentale.',
      },
      {
        fromStep: 25,
        toStep: 26,
        status: 'forming',
        statusLabel: 'In Negoziato (Piano Schuman)',
        phaseTitle: 'Dichiarazione Schuman (9 Mag 1950) & Negoziati di Parigi dei Sei',
        summary:
          'Il 9 maggio 1950 Robert Schuman propone il pool carbosiderurgico su progetto di Jean Monnet. Il 20 giugno 1950 Francia, Germania Ovest, Italia e Benelux aprono i negoziati a Parigi; il Regno Unito declina per non cedere sovranità. Il Trattato di Parigi sarà firmato il 18 aprile 1951.',
      },
      {
        fromStep: 27,
        toStep: 28,
        status: 'forming',
        statusLabel: 'Trattato Firmato (18 Apr 1951) · Ratifiche',
        phaseTitle: 'Firma del Trattato di Parigi (18 Aprile 1951) — Iter di Ratifica Parlamentare (In Vigore Lug 1952)',
        summary:
          'Il 18 aprile 1951 Francia, Repubblica Federale Tedesca, Italia, Belgio, Paesi Bassi e Lussemburgo firmano a Parigi il Trattato istitutivo della CECA. Nel secondo semestre 1951 procedono le ratifiche parlamentari (Paesi Bassi ott 1951, Assemblée Nationale francese 13 dic 1951), ma il Trattato entrerà formalmente in vigore solo il 23 luglio 1952 (e nessuna bandiera CECA esiste nel 1951).',
      },
      {
        fromStep: 29,
        toStep: 29,
        status: 'active',
        statusLabel: 'Attiva (Alta Autorità a Lussemburgo)',
        phaseTitle: 'Entrata in Vigore del Trattato di Parigi (23 Luglio 1952) & Insediamento dell’Alta Autorità (10 Agosto 1952)',
        summary:
          'Il 23 luglio 1952 entra ufficialmente in vigore il Trattato di Parigi tra Francia, Repubblica Federale Tedesca, Italia, Belgio, Paesi Bassi e Lussemburgo (contestualmente viene sciolta l’Autorità Internazionale della Ruhr). Il 10 agosto 1952 s’insedia a Lussemburgo l’Alta Autorità sovranazionale presieduta da Jean Monnet, seguita il 10 settembre dalla prima sessione dell’Assemblea Comune a Strasburgo e il 4 dicembre dalla Corte di Giustizia.',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attiva · Mercato Comune Carbo-Siderurgico',
        phaseTitle: 'Apertura del Mercato Comune per Carbone & Ferro (10 Feb 1953) e per l’Acciaio (1° Mag 1953)',
        summary:
          'Nel 1953 la CECA diviene pienamente operativa sul piano economico: il 10 febbraio 1953 cade la barriera doganale tra i Sei (inclusa la Saar rappresentata dalla Francia) per carbone, minerale di ferro e rottami; il 1° maggio 1953 apre il mercato comune dell’acciaio sotto la vigilanza dell’Alta Autorità guidata da Jean Monnet a Lussemburgo, mentre resta bloccata nei parlamenti nazionali la ratifica della Comunità Europea di Difesa (CED).',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attiva · Post-Bocciatura CED (30 Ago 1954)',
        phaseTitle: 'Consolidamento del Mercato Carbo-Siderurgico tra i Sei dopo il Naufragio della CED (30 Agosto 1954)',
        summary:
          'Dopo che l’Assemblea Nazionale francese respinge la Comunità Europea di Difesa (CED) il 30 agosto 1954 affossando anche la Comunità Politica Europea (CPE), la CECA rimane l’unica istituzione sovranazionale operativa tra i Sei sotto Jean Monnet (che annuncia nel novembre 1954 l’intenzione di rilanciare l’integrazione economica verso il futuro Benelux–Messina).',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'active',
        statusLabel: 'Attiva · Rilancio di Messina (Giu 1955)',
        phaseTitle: 'Conferenza di Messina (1–3 Giu 1955), Presidenza René Mayer & Rilancio verso Mercato Comune ed Euratom',
        summary:
          'Dopo le dimissioni di Jean Monnet (succeduto da René Mayer alla guida dell’Alta Autorità CECA), i Ministri degli Esteri dei Sei riuniti alla Conferenza di Messina (1–3 giugno 1955) affidano al Comitato Spaak lo studio per il Mercato Comune Europeo e l’Euratom (Saar ancora rappresentata dalla Francia fino al 1957).',
      },
      {
        fromStep: 33,
        toStep: 33,
        status: 'active',
        statusLabel: 'Attiva · Rapporto Spaak & Val Duchesse (Pre-Trattati di Roma)',
        phaseTitle: 'Rapporto Spaak (21 Apr 1956), Negoziati di Val Duchesse & Trattato del Lussemburgo sulla Saar (27 Ott 1956)',
        summary:
          'Nel 1956 i Sei della CECA approvano il Rapporto Spaak (Conferenza di Venezia, maggio 1956) aprendo i negoziati intergovernativi a Val Duchesse; al 31 dicembre 1956 CEE ed Euratom NON sono tuttavia ancora stati firmati (firma dei Trattati di Roma solo il 25 marzo 1957). Con il Trattato del Lussemburgo (27 ott 1956), la Saar passa politicamente alla Germania Ovest allo scoccare del 1° gennaio 1957.',
      },
      {
        fromStep: 34,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attiva · Firma Trattati di Roma (CEE & Euratom, 25 Mar 1957)',
        phaseTitle: 'Saarland nella RFT (1° Gen 1957) & Firma dei Trattati di Roma in Campidoglio (25 Marzo 1957)',
        summary:
          'Dal 1° gennaio 1957 il Saarland rientra politicamente nella Repubblica Federale Tedesca (`BRD`) pur mantenendo il regime economico transitorio con la Francia fino al 1959. Il 25 marzo 1957 i Sei della CECA (`BEL`, `FRA`, `BRD`, `ITA`, `LUX`, `HOL`) firmano a Roma i Trattati di Roma istitutivi della Comunità Economica Europea (CEE — Mercato Comune) e dell’Euratom, ratificati entro fine 1957 (entrata in vigore 1° gennaio 1958).',
      },
      {
        fromStep: 35,
        toStep: 43,
        status: 'active',
        statusLabel: 'Attive le Tre Comunità · CEE, Euratom & CECA in Vigore',
        phaseTitle: 'Entrata in Vigore di CEE ed Euratom (1° Gennaio 1958) · Commissione Hallstein a Bruxelles & Prima Seduta Parlamento Europeo',
        summary:
          'Il 1° gennaio 1958 entrano ufficialmente in vigore i Trattati di Roma tra i Sei (`BEL`, `FRA`, `BRD`, `ITA`, `LUX`, `HOL`): accanto alla CECA (Alta Autorità Paul Finet dal gen 1958) divengono operative la Comunità Economica Europea (CEE, Commissione presieduta da Walter Hallstein a Bruxelles) e l’Euratom (Louis Armand), dotate dal marzo 1958 di un’unica Assemblea Parlamentare Europea guidata da Robert Schuman a Strasburgo.',
      },
      {
        fromStep: 44,
        toStep: 45,
        status: 'active',
        statusLabel: 'Attive · Trattato di Fusione (1° Lug 1967) · Commissione Unica Comunità Europee (Jean Rey)',
        phaseTitle: 'Trattato di Fusione degli Esecutivi (1° Luglio 1967) — Commissione Unificata delle Comunità Europee a Bruxelles',
        summary:
          'Il 1° luglio 1967 entra in vigore il Trattato di Bruxelles (Trattato di Fusione, firmato l’8 apr 1965): CECA, CEE ed Euratom unificano Alta Autorità, Commissioni e Consigli in una sola Commissione delle Comunità Europee presieduta dal belga Jean Rey a Bruxelles e in un unico Consiglio.',
      },
      {
        fromStep: 46,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attive · Vertice dell’Aia & Avvio Negoziati Allargamento (1969–1971)',
        phaseTitle: 'Vertice Europeo dell’Aia (1–2 Dicembre 1969) — Rilancio CEE & Apertura ai Negoziati d’Allargamento',
        summary:
          'Dopo le dimissioni di De Gaulle (28 apr) e l’elezione di Georges Pompidou (15 giu 1969), i Sei capi di Stato e di governo riuniti all’Aia il 1°–2 dicembre 1969 sbloccano i negoziati d’adesione per Regno Unito, Irlanda, Danimarca e Norvegia, completano il finanziamento agricolo PAC e avviano il Piano Werner per l’unione monetaria.',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attive · 6 Membri (Trattato di Adesione 22 Gen 1972 per UK/IRE/DEN dal 1° Gen 1973 · No Norvegia)',
        phaseTitle: 'Firma Trattato di Adesione di Bruxelles (22 Gen 1972) · No Referendario in Norvegia (25 Set) · Allargamento Effettivo 1973',
        summary:
          'Il 22 gennaio 1972 i Sei firmano a Bruxelles il Trattato di Adesione con Regno Unito, Irlanda, Danimarca e Norvegia; il 25 settembre gli elettori norvegesi respingono però l’ingresso al referendum (53,5% no). Al 31 dicembre 1972 la CEE conta ancora i 6 membri originari (BEL, FRA, BRD, ITA, LUX, HOL): l’Europa dei Nove diverrà operativa il 1° gennaio 1973.',
      },
      {
        fromStep: 50,
        toStep: 50,
        status: 'active',
        statusLabel: 'Attive · CEE a 9 Membri (1° Gen 1973: +UK, +IRE, +DEN incl. Groenlandia, escl. Fær Øer · Commissione Ortoli)',
        phaseTitle: 'Primo Allargamento delle Comunità Europee (1° Gennaio 1973) — L’Europa dei Nove (+UK, +IRE, +DEN)',
        summary:
          'Il 1° gennaio 1973 entrano ufficialmente nella CEE, CECA ed Euratom il Regno Unito (UK), l’Irlanda (IRE) e la Danimarca (DEN, inclusa la Groenlandia ma escluse le Isole Fær Øer), portando i Paesi membri da sei a nove sotto la nuova Commissione guidata da François-Xavier Ortoli (la Norvegia resta fuori dopo il referendum del 1972).',
      },
      {
        fromStep: 51,
        toStep: 56,
        status: 'active',
        statusLabel: 'Attive · CEE a 9 Membri · Vertice di Parigi & Consiglio Europeo (9–10 Dic 1974 · Rinegoziazione UK Wilson)',
        phaseTitle: 'Istituzione del Consiglio Europeo al Vertice di Parigi (Dic 1974 · Giscard & Schmidt) & Rinegoziazione UK',
        summary:
          'Nel 1974 la CEE a Nove affronta lo shock petrolifero e la richiesta laburista di rinegoziazione britannica avviata da Harold Wilson (apr–dic). Al Vertice di Parigi del 9–10 dicembre 1974, Valéry Giscard d’Estaing ed Helmut Schmidt istituiscono formalmente i vertici periodici del Consiglio Europeo e il Fondo Europeo di Sviluppo Regionale (FESR), mentre Grecia democratica e Portogallo post-Garofani guardano all’avvicinamento europeo.',
      },
      {
        fromStep: 57,
        toStep: 57,
        status: 'active',
        statusLabel: 'Attive · CEE ancora a 9 Membri al 31 Dic 1980 (Grecia GRE dal 1° Gen 1981 · Commissione Jenkins)',
        phaseTitle: 'Europa dei Nove al 31 Dic 1980 (Pre-Allargamento alla Grecia `GRE` 1° Gen 1981)',
        summary:
          'Al 31 dicembre 1980 le Comunità Europee (CEE/CECA/Euratom) contano ancora nove Stati membri (BEL, FRA, BRD, ITA, LUX, HOL, UK, IRE, DEN): l’adesione formale della Grecia (`GRE`, 10° membro dopo il Trattato firmato ad Atene il 28 maggio 1979) diverrà operativa solo il 1° gennaio 1981.',
      },
      {
        fromStep: 58,
        toStep: 58,
        status: 'active',
        statusLabel: 'Attive · CEE a 10 Stati Membri (Ingresso Grecia `GRE` 1° Gen 1981 · Commissione Thorn)',
        phaseTitle: 'Secondo Allargamento CEE (1° Gennaio 1981) — L’Europa dei Dieci (+Grecia `GRE`)',
        summary:
          'Il 1° gennaio 1981 la Repubblica Ellenica (`GRE`) aderisce ufficialmente a CEE, CECA ed Euratom diventando il 10° Stato membro della Comunità sotto la nuova Commissione guidata da Gaston Thorn (Portogallo e Spagna aderiranno solo nel gennaio 1986).',
      },
      {
        fromStep: 59,
        toStep: 60,
        status: 'active',
        statusLabel: 'Attiva · CEE a 10 Stati Membri (Referendum Groenlandia 23 Feb 1982 · Ancora Membro fino Feb 1985)',
        phaseTitle: 'L’Europa dei Dieci (10 Membri CEE) · Referendum Consultivo in Groenlandia (23 Feb 1982)',
        summary:
          'Al 31 dicembre 1982–1983 le Comunità Europee restano a 10 Stati membri sotto la Commissione Thorn. Il 23 febbraio 1982 l’elettorato della Groenlandia (`DEN`) vota al 53% per uscire dalla CEE, ma il recesso effettivo tramite Trattato sulla Groenlandia entrerà in vigore solo il 1° febbraio 1985.',
      },
      {
        fromStep: 61,
        toStep: 61,
        status: 'active',
        statusLabel: 'Attiva · CEE Ancora a 10 Stati Membri (Groenlandia Inclusa fino 1° Feb 1985 · Pre-Spagna/Portogallo 1986)',
        phaseTitle: 'L’Europa dei Dieci al 31 Dic 1984 (10 Membri CEE · Trattato Groenlandia Effettivo 1° Feb 1985)',
        summary:
          'Al 31 dicembre 1984 le Comunità Europee contano ancora esattamente 10 Stati membri (`BEL`, `FRA`, `BRD`, `ITA`, `LUX`, `HOL`, `UK`, `IRE`, `DEN`, `GRE`) sotto la Commissione Thorn uscente: il Trattato sulla Groenlandia firmato il 13 marzo 1984 entrerà in vigore solo il 1° febbraio 1985 (mantenendo la Groenlandia nella CEE a fine 1984), mentre Spagna e Portogallo aderiranno nel gennaio 1986.',
      },
      {
        fromStep: 62,
        toStep: 62,
        status: 'active',
        statusLabel: 'Attiva · CEE a 10 Membri (Groenlandia Uscita 1° Feb 1985 · Schengen 14 Giu · Iberia dal 1° Gen 1986)',
        phaseTitle: 'Uscita Groenlandia dalla CEE (1° Feb), Firma Adesione Spagna/Portogallo (12 Giu) & Accordo di Schengen (14 Giu 1985)',
        summary:
          'Il 1° febbraio 1985 entra in vigore il Trattato sulla Groenlandia: l’isola (`GL_GREENLAND`) esce ufficialmente dalla CEE restando PTOM del Regno di Danimarca (la Comunità mantiene ancora 10 Stati membri al 31 dic 1985: `BEL`, `FRA`, `BRD`, `ITA`, `LUX`, `HOL`, `UK`, `IRE`, `DEN`, `GRE`). Il 12 giugno Spagna e Portogallo firmano i trattati di adesione (effettivi solo dal 1° gennaio 1986) e il 14 giugno `BEL`, `FRA`, `LUX`, `HOL` e `BRD` firmano l’Accordo di Schengen (non ancora operativo).',
      },
      {
        fromStep: 63,
        toStep: 63,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri (+Spagna & +Portogallo 1° Gen 1986 · Firma Atto Unico Europeo 17–28 Feb)',
        phaseTitle: 'Terzo Allargamento CEE: Spagna & Portogallo (1° Gen 1986 · 12 Membri) & Firma Atto Unico Europeo',
        summary:
          'Il 1° gennaio 1986 `SPA` e `POR` aderiscono ufficialmente a CEE, CECA ed Euratom portando la Comunità da 10 a 12 Stati membri (`BEL`, `FRA`, `BRD`, `ITA`, `LUX`, `HOL`, `UK`, `IRE`, `DEN`, `GRE`, `SPA`, `POR`; nessuna nuova adesione altrove nel 1986). Il 17 e 28 febbraio 1986 i Dodici firmano l’Atto Unico Europeo (Mercato Unico al 1992 · in vigore dal 1° luglio 1987); la Groenlandia resta PTOM `DEN` e Aruba ottiene lo Status Aparte nel Regno `HOL`.',
      },
      {
        fromStep: 64,
        toStep: 64,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri · Atto Unico Europeo in Vigore (1° Lug 1987)',
        phaseTitle: 'Entrata in Vigore dell’Atto Unico Europeo (1° Luglio 1987 · 12 Membri · Mercato Unico 1992)',
        summary:
          'Il 1° luglio 1987 entra ufficialmente in vigore l’Atto Unico Europeo tra i 12 Stati membri della CEE (`BEL`, `FRA`, `BRD`, `ITA`, `LUX`, `HOL`, `UK`, `IRE`, `DEN`, `GRE`, `SPA`, `POR`), istituendo la prima riforma organica dei Trattati di Roma verso il Mercato Unico entro il 31 dicembre 1992 e rafforzando il voto a maggioranza qualificata e il Parlamento Europeo.',
      },
      {
        fromStep: 65,
        toStep: 65,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri · Comitato Delors & Mercato Unico (Discorso Bruges · Lockerbie 21 Dic 1988)',
        phaseTitle: 'Attuazione Mercato Unico 1992, Comitato Delors & Crisi Attentato di Lockerbie (21 Dic 1988)',
        summary:
          'I Dodici della CEE avviano il Comitato Delors per l’Unione Economica e Monetaria (Vertice di Hannover, giu 1988), sullo sfondo del dibattito sul discorso di Bruges di Margaret Thatcher (20 set) e dell’attentato al volo Pan Am 103 sopra Lockerbie in Scozia (21 dic 1988).',
      },
      {
        fromStep: 66,
        toStep: 66,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri · Rapporto Delors UEM & Vertice di Strasburgo (8–9 Dic 1989)',
        phaseTitle: 'Rapporto Delors per l’UEM, Carta Sociale Europea & Risposta alla Caduta del Muro di Berlino',
        summary:
          'I Dodici approvano ad aprile il Rapporto Delors in tre fasi per l’Unione Economica e Monetaria. Al Vertice di Strasburgo (8–9 dicembre 1989) undici membri adottano la Carta dei Diritti Sociali (astensione UK), sostengono la democratizzazione di Polonia e Ungheria (programma PHARE) e discutono la prospettiva dell’unificazione tedesca.',
      },
      {
        fromStep: 67,
        toStep: 67,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri (Germania Riunificata 3 Ott · UEM Fase 1 · Convenzione Schengen 19 Giu)',
        phaseTitle: 'Integrazione dei 5 Länder Orientali, Fase 1 dell’UEM & Convenzione di Schengen (1990)',
        summary:
          'Con la riunificazione tedesca (3 ott 1990) i 5 nuovi Länder orientali entrano automaticamente nella CEE senza aumentare il numero degli Stati membri (12). Il 1° luglio scatta la Fase 1 dell’UEM e il 19 giugno 1990 Belgio, Francia, Lussemburgo, Paesi Bassi e Germania firmano la Convenzione di applicazione di Schengen (adesione Italia il 27 nov 1990).',
      },
      {
        fromStep: 68,
        toStep: 68,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri (Accordo Politico Maastricht 9–11 Dic · Non Ancora Firmato né UE)',
        phaseTitle: 'Consiglio Europeo di Maastricht (9–11 Dic 1991) — Ancora CEE a 12 Membri',
        summary:
          'Al Consiglio Europeo di Maastricht (9–11 dicembre 1991) i Dodici raggiungono l’accordo politico sul futuro Trattato sull’Unione Europea e sulla moneta unica, ma il Trattato non è ancora firmato (firma 7 febbraio 1992) né in vigore (UE 1° novembre 1993). Restano 12 Stati membri della CEE.',
      },
      {
        fromStep: 69,
        toStep: 69,
        status: 'active',
        statusLabel: 'Attiva · CEE a 12 Membri (Maastricht Firmato 7 Feb 1992 · UE Non Ancora in Vigore)',
        phaseTitle: 'Firma del Trattato di Maastricht (7 Feb 1992) — Ancora CEE a 12 (UE dal 1° Nov 1993)',
        summary:
          'Il 7 febbraio 1992 i Dodici firmano il Trattato di Maastricht sull’Unione Europea. Dopo il NO del referendum danese (2 giugno) e il SÌ francese (20 settembre), il processo di ratifica prosegue: al 31 dicembre 1992 la CEE conta ancora 12 Stati membri e l’UE NON è ancora in vigore (entrerà in vigore il 1° novembre 1993; Mercato Unico dal 1° gennaio 1993).',
      },
      {
        fromStep: 70,
        toStep: 70,
        status: 'active',
        statusLabel: 'Attiva · Unione Europea (UE) a 12 Stati Membri (Maastricht in Vigore 1° Nov 1993)',
        phaseTitle: 'Mercato Unico (1° Gen) & Nascita dell’Unione Europea — UE a 12 (1° Nov 1993)',
        summary:
          'Dopo l’avvio del Mercato Unico Europeo (1° gen 1993), il secondo referendum danese (18 mag) e la sentenza tedesca di ottobre, il 1° novembre 1993 entra ufficialmente in vigore il Trattato di Maastricht, istituendo l’Unione Europea (UE) a 12 Stati membri con struttura a tre pilastri (Comunità Europee come primo pilastro).',
      },
      {
        fromStep: 71,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attiva · UE Ancora a 12 Stati Membri (SEE 1° Gen · Referendum AUT/FIN/SWE Sì, NOR No · Pre-1995)',
        phaseTitle: 'UE a 12 Membri (1994) · Spazio Economico Europeo (SEE, 1° Gen) & Vigilia Quarto Allargamento (1° Gen 1995)',
        summary:
          'Dal 1° gennaio 1994 è operativo lo Spazio Economico Europeo (SEE) tra l’UE a 12 e i Paesi EFTA (esclusa la Svizzera). Al Vertice di Corfù (24 giu) Austria, Finlandia, Svezia e Norvegia firmano l’adesione, ratificata dai referendum di AUT, FIN e SWE ma respinta dalla Norvegia (28 nov): al 31 dicembre 1994 l’UE conta ancora rigorosamente 12 Stati membri (ingresso di AUT/FIN/SWE solo il 1° gen 1995). Schengen non ancora in vigore (26 mar 1995).',
      },
      {
        fromStep: 72,
        toStep: 72,
        status: 'active',
        statusLabel: 'Attiva · Unione Europea (UE-15) · Quarto Allargamento (+AUS, +FIN, +SWE 1° Gen) · Schengen (7 Stati, 26 Mar) & Barcellona (Nov 1995)',
        phaseTitle: 'UE-15 (1995) · Ingresso Austria, Finlandia & Svezia · Spazio Schengen Operativo (7 Stati) & Processo di Barcellona',
        summary:
          'Il 1° gennaio 1995 Austria (AUS), Finlandia (FIN) e Svezia (SWE) aderiscono ufficialmente portando l’Unione Europea a 15 Stati membri. Il 26 marzo entra in funzione operativamente lo Spazio Schengen tra i primi 7 Stati (BEL, FRA, BRD, LUX, HOL, POR, SPA; Italia, Grecia e Austria non applicano ancora i controlli soppressi). Il 27–28 novembre la Conferenza di Barcellona avvia il partenariato euro-mediterraneo.',
      },
      {
        fromStep: 73,
        toStep: 73,
        status: 'active',
        statusLabel: 'Attiva · Unione Europea (UE-15) · CIG di Torino (Mar 1996 · Pre-Amsterdam 1997) · Schengen Ancora 7 Stati',
        phaseTitle: 'UE-15 (1996) · Conferenza Intergovernativa di Torino & Schengen a 7 Stati',
        summary:
          'Nel 1996 l’Unione Europea conta ancora 15 Stati membri. A marzo si apre a Torino la Conferenza Intergovernativa (CIG) che condurrà al Trattato di Amsterdam (ottobre 1997); Italia, Austria e Grecia non hanno ancora avviato l’applicazione operativa dello Spazio Schengen.',
      },
      {
        fromStep: 74,
        toStep: 74,
        status: 'active',
        statusLabel: 'Attiva · Unione Europea (UE-15) · Firma Trattato di Amsterdam (2 Ott) · Schengen Aeroporti ITA (26 Ott) & AUT (1° Dic)',
        phaseTitle: 'UE-15 (1997) · Firma Trattato di Amsterdam (2 Ott) & Avvio Schengen Aeroporti (ITA / AUT)',
        summary:
          'Il 2 ottobre 1997 i 15 Stati UE firmano il Trattato di Amsterdam (in vigore solo dal 1° maggio 1999). L’Italia (26 ottobre) e l’Austria (1° dicembre) avviano la prima fase operativa di Schengen negli aeroporti (rimozione confini terrestri nella primavera 1998). Nessun Euro attivo (solo dal 1° gennaio 1999).',
      },
      {
        fromStep: 75,
        toStep: 75,
        status: 'active',
        statusLabel: 'Attiva · UE-15 · Euro-11 (2 Mag) & Nascita BCE Francoforte (1° Giu) · Schengen Terrestre ITA/AUT (Euro NON ancora attivo)',
        phaseTitle: 'UE-15 (1998) · Designazione Euro-11, Istituzione BCE & Schengen Terrestre ITA/AUT',
        summary:
          'Il 2 maggio 1998 il Consiglio Europeo designa gli 11 Stati fondatori dell’Eurozona (AUT, BEL, FIN, FRA, BRD, IRE, ITA, LUX, HOL, POR, SPA; fuori GRE, UK, DEN, SWE). Il 1° giugno è istituita a Francoforte la Banca Centrale Europea (BCE, Wim Duisenberg). Italia e Austria completano la rimozione dei controlli terrestri Schengen (fine mar / 1° apr). L’Euro NON è ancora attivo (esordio scritturale 1° gen 1999) e Amsterdam non è ancora in vigore (1° mag 1999).',
      },
      {
        fromStep: 76,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · UE-15 · Euro Scritturale in 11 Stati (1° Gen · NO Banconote Fino 2002 · NO Grecia) · Trattato di Amsterdam (1° Mag 1999)',
        phaseTitle: 'UE-15 (1999) · Lancio Euro Scritturale (11 Stati) & Entrata in Vigore di Amsterdam',
        summary:
          'Il 1° gennaio 1999 esordisce l’Euro come moneta scritturale ed elettronica (cambi irrevocabili) in 11 Stati membri (AUT, BEL, FIN, FRA, BRD, IRE, ITA, LUX, HOL, POR, SPA; Grecia ancora fuori fino al 2001; monete e banconote fisiche solo dal 1° gen 2002). Il 1° maggio entra in vigore il Trattato di Amsterdam (Schengen Grecia ancora non operativo fino al 2000).',
      },
    ],
    milestones: [
      { step: 23, dateLabel: '28 Apr 1949', title: 'Autorità Internazionale della Ruhr', detail: 'Regime alleato di controllo sul carbone della Ruhr prima dell’iniziativa francese.' },
      { step: 25, dateLabel: '9 Mag 1950', title: 'Dichiarazione Schuman al Quai d’Orsay', detail: 'Proposta storica di porre carbone e acciaio franco-tedeschi sotto un’Alta Autorità comune.' },
      { step: 25, dateLabel: '20 Giu 1950', title: 'Apertura Conferenza dei Sei a Parigi', detail: 'Inizio dei negoziati tra FRA, BRD, ITA, BEL, HOL e LUX (bozza completata fine 1950; firma apr 1951).' },
      { step: 27, dateLabel: '18 Apr 1951', title: 'Firma del Trattato di Parigi (CECA)', detail: 'I Sei firmano il trattato istitutivo della CECA (entrata in vigore luglio 1952; nessuna bandiera sovranazionale fino al 1958).' },
      { step: 29, dateLabel: '23 Lug & 10 Ago 1952', title: 'Entrata in Vigore CECA & Alta Autorità a Lussemburgo', detail: 'Entra in vigore il Trattato di Parigi tra i Sei; il 10 agosto 1952 Jean Monnet inaugura a Lussemburgo l’Alta Autorità sovranazionale della CECA.' },
      { step: 30, dateLabel: '10 Feb & 1° Mag 1953', title: 'Mercato Comune Carbone-Acciaio Operativo', detail: 'Abolizione di dazi e contingenti tra i Sei per carbone e minerale di ferro (10 feb) e acciaio (1° mag).' },
      { step: 31, dateLabel: '30 Ago 1954', title: 'Bocciatura CED a Parigi — CECA Pilastro Unico', detail: 'Caduta la CED, l’Alta Autorità CECA a Lussemburgo resta il solo nucleo sovranazionale europeo dei Sei.' },
      { step: 32, dateLabel: '1–3 Giu 1955', title: 'Conferenza di Messina & Comitato Spaak', detail: 'I Sei rilanciano il processo d’integrazione europea ponendo le basi dei futuri Trattati di Roma (CEE ed Euratom).' },
      { step: 33, dateLabel: '21 Apr – 27 Ott 1956', title: 'Rapporto Spaak & Trattato del Lussemburgo (Saar)', detail: 'Avvio negoziati di Val Duchesse verso CEE/Euratom (non ancora firmati fino al mar 1957); accordi franco-tedeschi sul rientro della Saar dal 1° gen 1957.' },
      { step: 34, dateLabel: '25 Mar 1957', title: 'Firma dei Trattati di Roma (CEE ed Euratom)', detail: 'I Sei (BEL, FRA, BRD, ITA, LUX, HOL) firmano in Campidoglio i trattati istitutivi del Mercato Comune (CEE) e dell’Euratom (in vigore 1° gen 1958); la Saar è già Land della RFT dal 1° gen.' },
      { step: 35, dateLabel: '1° Gen – Mar 1958', title: 'CEE & Euratom in Vigore · Commissione Hallstein', detail: 'Entrano in vigore il Mercato Comune Europeo (CEE) e l’Euratom tra i Sei; Walter Hallstein guida la Commissione CEE e Robert Schuman l’Assemblea Parlamentare Europea.' },
      { step: 44, dateLabel: '1° Lug 1967', title: 'Entrata in Vigore del Trattato di Fusione (CEE/CECA/Euratom)', detail: 'Unificati gli esecutivi delle tre Comunità Europee sotto la Commissione Jean Rey a Bruxelles.' },
      { step: 57, dateLabel: '31 Dic 1980', title: 'CEE Ancora a 9 Membri (Vigilia Ingresso Grecia)', detail: 'Alla fine del 1980 i membri CEE restano 9 (nessuna adesione di `GRE`, che scatterà solo il 1° gennaio 1981).' },
      { step: 58, dateLabel: '1° Gen 1981', title: 'Secondo Allargamento: Ingresso della Grecia (`GRE`, 10° Membro)', detail: 'La Repubblica Ellenica aderisce ufficialmente a CEE, CECA ed Euratom portando le Comunità Europee da 9 a 10 Stati membri.' },
      { step: 59, dateLabel: '23 Feb 1982', title: 'Referendum in Groenlandia sull’Uscita dalla CEE (53% Leave)', detail: 'Voto positivo all’uscita dalla CEE in Groenlandia, ma il territorio resta nella Comunità fino al 1° febbraio 1985 (10 Stati membri al dic 1982).' },
      { step: 61, dateLabel: '13 Mar – 31 Dic 1984', title: 'Firma Trattato Groenlandia (Effettivo 1° Feb 1985) · CEE a 10', detail: 'Firmato a Bruxelles il recesso della Groenlandia per il 1° febbraio 1985; al 31 dicembre 1984 la CEE resta a 10 membri.' },
      { step: 62, dateLabel: '1° Feb, 12 & 14 Giu 1985', title: 'Uscita Groenlandia · Trattato Iberia (Eff. 1986) & Accordo di Schengen', detail: 'La Groenlandia lascia la CEE il 1° feb (resta PTOM `DEN`); Spagna e Portogallo firmano l’adesione il 12 giu (effettiva 1° gen 1986 · ancora 10 membri) e 5 Paesi siglano Schengen (14 giu).' },
      { step: 63, dateLabel: '1° Gen & 17–28 Feb 1986', title: 'Terzo Allargamento: Ingresso `SPA` e `POR` (12 Membri) & Atto Unico Europeo', detail: 'Spagna e Portogallo entrano ufficialmente nelle Comunità Europee (12 membri sotto Commissione Delors); firmato l’Atto Unico Europeo (in vigore 1° lug 1987).' },
      { step: 64, dateLabel: '1° Lug 1987', title: 'Entrata in Vigore dell’Atto Unico Europeo (12 Membri)', detail: 'Entra in vigore tra tutti i 12 Paesi della CEE l’Atto Unico Europeo per completare il Mercato Unico entro il 31 dicembre 1992.' },
      { step: 65, dateLabel: 'Giu & 21 Dic 1988', title: 'Comitato Delors per l’UEM (12 Membri) & Tragedia di Lockerbie', detail: 'Avviato ad Hannover il piano per la futura Unione Economica e Monetaria tra i Dodici; l’attentato a Pan Am 103 su Lockerbie apre una grave crisi con la Libia.' },
      { step: 66, dateLabel: 'Apr, Giu & 8–9 Dic 1989', title: 'Rapporto Delors, Madrid & Vertice di Strasburgo (12 Membri)', detail: 'Confermata la strada verso l’UEM (Fase 1 dal lug 1990) e varati gli aiuti PHARE a Polonia e Ungheria dopo il crollo della Cortina di Ferro.' },
      { step: 67, dateLabel: '19 Giu, 1° Lug & 3 Ott 1990', title: 'Convenzione di Schengen, UEM Fase 1 & Germania Unita nella CEE (12 Membri)', detail: 'Firmata Schengen (Italia 27 nov); libera circolazione capitali nell’UEM Fase 1; integrazione territoriale dell’ex RDT nella BRD dentro la CEE.' },
      { step: 71, dateLabel: '1° Gen, 24 Giu & 28 Nov 1994', title: 'SEE Operativo · Trattati Adesione Corfù · NO Norvegia (UE Ancora a 12)', detail: 'Nasce lo Spazio Economico Europeo (1° gen); firmato a Corfù l’allargamento (24 giu). Austria, Finlandia e Svezia votano SÌ, la Norvegia vota NO (28 nov, 52,2%). Al 31 dic 1994 restano 12 Stati membri UE.' },
      { step: 72, dateLabel: '1° Gen, 26 Mar & 27–28 Nov 1995', title: 'Quarto Allargamento UE-15 · Schengen (7 Stati) & Processo di Barcellona', detail: 'Entrano Austria, Finlandia e Svezia (15 membri); aboliti i controlli alle frontiere tra i primi 7 Paesi Schengen (26 mar: BEL, FRA, BRD, LUX, HOL, POR, SPA; ITA/GRE/AUS ancora fuori); lanciato il Processo di Barcellona con 12 partner mediterranei.' },
    ],
    members: [
      { code: 'FRA', role: 'Fondatore', joinStep: 25 },
      { code: 'BRD', role: 'Fondatore', joinStep: 25 },
      { code: 'ITA', role: 'Fondatore', joinStep: 25 },
      { code: 'BEL', role: 'Fondatore', joinStep: 25 },
      { code: 'HOL', role: 'Fondatore', joinStep: 25 },
      { code: 'LUX', role: 'Fondatore', joinStep: 25 },
      { code: 'UK', label: 'Regno Unito (1° Gen 1973)', role: 'Membro', joinStep: 50 },
      { code: 'IRE', label: 'Irlanda (1° Gen 1973)', role: 'Membro', joinStep: 50 },
      { code: 'DEN', label: 'Danimarca incl. Groenlandia, escl. Fær Øer (1° Gen 1973)', role: 'Membro', joinStep: 50 },
      { code: 'GRE', label: 'Grecia (1° Gen 1981)', role: 'Membro', joinStep: 58 },
      { code: 'SPA', label: 'Spagna (1° Gen 1986)', role: 'Membro', joinStep: 63 },
      { code: 'POR', label: 'Portogallo (1° Gen 1986)', role: 'Membro', joinStep: 63 },
      { code: 'AUS', label: 'Austria (1° Gen 1995 · UE-15)', role: 'Membro', joinStep: 72 },
      { code: 'FIN', label: 'Finlandia (1° Gen 1995 · UE-15)', role: 'Membro', joinStep: 72 },
      { code: 'SWE', label: 'Svezia (1° Gen 1995 · UE-15)', role: 'Membro', joinStep: 72 },
    ],
  },

  // 4. CONSIGLIO D'EUROPA
  {
    id: 'coe',
    acronym: 'CdE',
    name: 'Consiglio d’Europa',
    officialName: 'Council of Europe / Conseil de l’Europe',
    category: 'europe',
    categoryLabel: 'Integrazione Europea',
    accentColor: '#38bdf8',
    headquarters: 'Strasburgo (Palais de l’Europe / Casa d’Europa)',
    foundedDate: '5 Maggio 1949',
    treaty: 'Trattato di Londra (Statuto del Consiglio d’Europa, 5 Maggio 1949)',
    keyFigures: 'Paul-Henri Spaak (1° Presidente Assemblea) · Ernest Bevin · Alcide De Gasperi · Winston Churchill (Congresso dell’Aja 1948)',
    mission:
      'Prima istituzione politica paneuropea del dopoguerra dedicata alla tutela dei diritti umani, della democrazia pluralista e dello Stato di diritto, nata dal Congresso dell’Aja (maggio 1948).',
    keyArticles: [
      'Art. 3 Statuto di Londra: Obbligo per ogni membro di accettare il principio della preminenza del diritto e i diritti umani.',
      'CEDU (Roma, 4 Novembre 1950): Firma a Palazzo Barberini della Convenzione Europea per la salvaguardia dei Diritti dell’Uomo e delle Libertà Fondamentali.',
    ],
    organs: [
      { name: 'Comitato dei Ministri', role: 'Organo decisionale composto dai Ministri degli Esteri dei paesi membri.' },
      { name: 'Assemblea Consultiva', role: 'Prima assemblea parlamentare europea nella storia (sede a Strasburgo).' },
      { name: 'Corte EDU (prevista dalla CEDU 1950)', role: 'Sistema giurisdizionale sovranazionale di tutela dei diritti fondamentali.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 22,
        status: 'inactive',
        statusLabel: 'Non Istituito',
        phaseTitle: 'Dal Congresso dell’Aja (Maggio 1948) ai Negoziati di Londra',
        summary:
          'Dopo il Congresso dell’Aja promosso da Churchill e dai movimenti federalisti nel maggio 1948, i cinque del Patto di Bruxelles preparano lo Statuto del Consiglio d’Europa.',
      },
      {
        fromStep: 23,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attivo (Strasburgo · Bandiera 12 Stelle)',
        phaseTitle: '10 Fondatori → RFT (1951), Austria (16 Apr 1956) & Bandiera Europea (8 Dic 1955)',
        summary:
          'Fondato il 5 maggio 1949 a Londra da 10 democrazie europee; nel 1951 entra la RFT, nel 1953 entra in vigore la CEDU, l’8–9 dicembre 1955 adotta la bandiera europea a 12 stelle e il 16 aprile 1956 aderisce l’Austria neutrale (Saar associata fino al 31 dic 1956).',
      },
    ],
    milestones: [
      { step: 23, dateLabel: '5 Mag 1949', title: 'Firma del Trattato di Londra', detail: '10 Stati europei istituiscono il Consiglio d’Europa con sede a Strasburgo.' },
      { step: 24, dateLabel: 'Ago 1949', title: 'Allargamento a Grecia e Turchia', detail: 'Prima sessione dell’Assemblea Consultiva presieduta da Paul-Henri Spaak.' },
      { step: 26, dateLabel: '4 Nov 1950', title: 'Firma della CEDU a Roma', detail: 'Firmata a Palazzo Barberini la Convenzione Europea dei Diritti dell’Uomo; associati BRD e Saar.' },
      { step: 30, dateLabel: '3 Set 1953', title: 'Entrata in Vigore della CEDU', detail: 'Raggiunta la decima ratifica (Lussemburgo), la Convenzione Europea dei Diritti dell’Uomo entra ufficialmente in vigore.' },
      { step: 32, dateLabel: '8 Dic 1955', title: 'Adozione della Bandiera Europea a 12 Stelle', detail: 'Il Comitato dei Ministri approva a Parigi l’emblema azzurro con dodici stelle d’oro (disegno Arsène Heitz / Paul M.G. Lévy).' },
      { step: 33, dateLabel: '16 Apr 1956', title: 'Adesione della Repubblica d’Austria', detail: 'Dopo il Trattato di Stato e la neutralità del 1955, l’Austria entra a pieno titolo nel Consiglio d’Europa.' },
    ],
    members: [
      { code: 'UK', role: 'Fondatore', joinStep: 23 },
      { code: 'FRA', role: 'Fondatore', joinStep: 23 },
      { code: 'ITA', role: 'Fondatore', joinStep: 23 },
      { code: 'BEL', role: 'Fondatore', joinStep: 23 },
      { code: 'HOL', role: 'Fondatore', joinStep: 23 },
      { code: 'LUX', role: 'Fondatore', joinStep: 23 },
      { code: 'DEN', role: 'Fondatore', joinStep: 23 },
      { code: 'NOR', role: 'Fondatore', joinStep: 23 },
      { code: 'SWE', role: 'Fondatore', joinStep: 23 },
      { code: 'IRE', role: 'Fondatore', joinStep: 23 },
      { code: 'GRE', role: 'Membro', joinStep: 24 },
      { code: 'TUR', role: 'Membro', joinStep: 24 },
      { code: 'ICE', role: 'Membro', joinStep: 25 },
      { code: 'BRD', role: 'Associato', joinStep: 26 },
      { code: 'SAAR', role: 'Associato', joinStep: 26 },
      { code: 'AUS', label: 'Austria', role: 'Membro', joinStep: 33 },
    ],
  },

  // 5. OECE — PIANO MARSHALL
  {
    id: 'oece',
    acronym: 'OECE',
    name: 'OECE · Piano Marshall (ERP)',
    officialName: 'Organizzazione Europea per la Cooperazione Economica (OEEC)',
    category: 'europe',
    categoryLabel: 'Integrazione Europea',
    accentColor: '#10b981',
    headquarters: 'Parigi (Château de la Muette)',
    foundedDate: '16 Aprile 1948',
    treaty: 'Convenzione per la Cooperazione Economica Europea (Parigi, 16 Aprile 1948)',
    keyFigures: 'George C. Marshall · Paul G. Hoffman (ECA) · Robert Marjolin (Segretario Gen. OECE)',
    mission:
      'Coordinare la ripartizione dei 13 miliardi di dollari del Piano Marshall (ERP), liberalizzare gli scambi intraeuropei e istituire nel 1950 l’Unione Europea dei Pagamenti (EPU).',
    keyArticles: [
      'Distribuzione congiunta dei fondi ERP sulla base di piani produttivi concordati tra i paesi europei beneficiari.',
      'Unione Europea dei Pagamenti (EPU, settembre 1950): compensazione multilaterale delle valute europee verso la convertibilità.',
    ],
    organs: [
      { name: 'Consiglio dell’OECE', role: 'Organo intergovernativo all’unanimità con rappresentanti dei 16+ Paesi europei.' },
      { name: 'Comitato Esecutivo & Segretariato', role: 'Diretto da Robert Marjolin per il monitoraggio industriale e valutario.' },
      { name: 'Unione Europea dei Pagamenti (1950)', role: 'Camera di compensazione presso la BRI di Basilea per sbloccare il commercio intraeuropeo.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 19,
        status: 'inactive',
        statusLabel: 'Non Istituita',
        phaseTitle: 'Pre-Piano Marshall — Annuncio ad Harvard (5 Giu 1947)',
        summary:
          'Dopo il discorso del Segretario di Stato USA George Marshall (5 giu 1947) e il rifiuto imposto dall’URSS ai Paesi dell’Est, le nazioni occidentali avviano il Comitato per la Cooperazione Economica Europea.',
      },
      {
        fromStep: 20,
        toStep: 20,
        status: 'forming',
        statusLabel: 'Comitato Preparatorio',
        phaseTitle: 'CEEC di Parigi & Approvazione Finanziamenti Intermedi USA',
        summary:
          'I sedici paesi dell’Europa occidentale elaborano a Parigi il fabbisogno quadriennale per l’European Recovery Program in attesa della Convenzione formale.',
      },
      {
        fromStep: 21,
        toStep: 36,
        status: 'active',
        statusLabel: 'Attiva (EPU · EMA & Cooperazione Occidentale)',
        phaseTitle: 'Gestione Aiuti ERP, EPU, Emergenza Suez (1956) & Accordo Monetario Europeo in Vigore (27 Dic 1958)',
        summary:
          'Dal 16 aprile 1948 l’OECE coordina l’European Recovery Program (con Germania Ovest dal 1949), l’Unione Europea dei Pagamenti (EPU) e l’Accordo Monetario Europeo (entrato in vigore il 27 dicembre 1958 con la convertibilità esterna delle valute europee). Nel novembre–dicembre 1956 il Comitato Petrolio OECE attiva il piano di emergenza per compensare la chiusura del Canale di Suez.',
      },
      {
        fromStep: 37,
        toStep: 37,
        status: 'active',
        statusLabel: 'Attiva (Firma Convenzione OCSE 14 Dic 1960 · Transizione)',
        phaseTitle: 'Firma della Convenzione dell’OCSE a Parigi (14 Dicembre 1960) · OECE Ancora in Vigore fino al 1961',
        summary:
          'Il 14 dicembre 1960 venti Paesi (i 18 dell’OECE più Stati Uniti e Canada) firmano a Parigi la Convenzione per trasformare l’OECE in OCSE (Organizzazione per la Cooperazione e lo Sviluppo Economico). Al 31 dicembre 1960 l’OECE resta ancora giuridicamente attiva fino alla ratifica ed entrata in vigore nel settembre 1961.',
      },
      {
        fromStep: 38,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · Trasformazione in OCSE (30 Set 1961)',
        phaseTitle: 'Entrata in Vigore dell’OCSE / OECD (30 Settembre 1961 · 20 Membri incl. USA & Canada)',
        summary:
          'Il 30 settembre 1961 entra ufficialmente in vigore la Convenzione di Parigi che trasforma l’OECE europea nell’OCSE (Organizzazione per la Cooperazione e lo Sviluppo Economico) con l’adesione a pieno titolo di Stati Uniti (`USA`) e Canada (`CAN`) accanto ai 18 Paesi europei.',
      },
    ],
    milestones: [
      { step: 21, dateLabel: '16 Apr 1948', title: 'Convenzione OECE di Parigi', detail: '16 Stati europei più le Zone Occidentali Tedesche firmano lo statuto al Quai d’Orsay.' },
      { step: 24, dateLabel: 'Ott 1949', title: 'Ammissione Piena della BRD', detail: 'La neo-costituita Repubblica Federale Tedesca diventa membro a pieno titolo dell’OECE.' },
      { step: 26, dateLabel: '19 Set 1950', title: 'Accordo sull’Unione Europea dei Pagamenti', detail: 'Lancio della compensazione valutaria multilaterale tra i membri OECE.' },
      { step: 32, dateLabel: '5 Ago 1955', title: 'Firma dell’Accordo Monetario Europeo (EMA)', detail: 'Prepara il ritorno alla convertibilità valutaria dell’Europa occidentale.' },
    ],
    members: [
      { code: 'UK', role: 'Fondatore', joinStep: 21 },
      { code: 'FRA', role: 'Fondatore', joinStep: 21 },
      { code: 'ITA', role: 'Fondatore', joinStep: 21 },
      { code: 'BEL', role: 'Fondatore', joinStep: 21 },
      { code: 'HOL', role: 'Fondatore', joinStep: 21 },
      { code: 'LUX', role: 'Fondatore', joinStep: 21 },
      { code: 'SWI', role: 'Fondatore', joinStep: 21 },
      { code: 'AUS', label: 'Austria', role: 'Fondatore', joinStep: 21 },
      { code: 'DEN', role: 'Fondatore', joinStep: 21 },
      { code: 'NOR', role: 'Fondatore', joinStep: 21 },
      { code: 'SWE', role: 'Fondatore', joinStep: 21 },
      { code: 'ICE', role: 'Fondatore', joinStep: 21 },
      { code: 'IRE', role: 'Fondatore', joinStep: 21 },
      { code: 'POR', role: 'Fondatore', joinStep: 21 },
      { code: 'GRE', role: 'Fondatore', joinStep: 21 },
      { code: 'TUR', role: 'Fondatore', joinStep: 21 },
      { code: 'BRD', label: 'Germania Ovest', role: 'Membro', joinStep: 23 },
      { code: 'AMG', label: 'Trieste (Zona A TLT)', role: 'Membro', joinStep: 21 },
      { code: 'USA', role: 'Associato', joinStep: 21 },
      { code: 'CAN', role: 'Associato', joinStep: 23 },
    ],
  },

  // 6. PATTO DI BRUXELLES (UNIONE OCCIDENTALE)
  {
    id: 'bruxelles',
    acronym: 'UEO',
    name: 'Patto di Bruxelles (Unione Occidentale)',
    officialName: 'Trattato di Collaborazione Economica, Sociale e Legittima Difesa Collettiva',
    category: 'security',
    categoryLabel: 'Sicurezza & Difesa',
    accentColor: '#60a5fa',
    headquarters: 'Londra · Comando Militare di Fontainebleau',
    foundedDate: '17 Marzo 1948',
    treaty: 'Patto di Bruxelles (17 Marzo 1948)',
    keyFigures: 'Ernest Bevin (UK) · Georges Bidault (FRA) · Bernard Montgomery (Comandante C-in-C Uniforce)',
    mission:
      'Prima alleanza di mutua assistenza militare automatica dell’Europa occidentale postbellica (dopo il Colpo di Praga del feb 1948), nucleo preparatorio della NATO e della futura UEO.',
    keyArticles: [
      'Art. IV (Difesa Automatica): in caso di aggressione armata in Europa, i firmatari prestano "tutto l’aiuto e l’assistenza militare e di altra natura in loro potere".',
      'Art. I–III: Cooperazione economica, sociale e culturale tra Gran Bretagna, Francia e Benelux.',
    ],
    organs: [
      { name: 'Consiglio Consultivo dei Cinque', role: 'Composto dai Ministri degli Esteri di UK, FRA, BEL, HOL e LUX.' },
      { name: 'Comando di Fontainebleau (Uniforce)', role: 'Stato maggiore congiunto guidato dal Maresciallo Bernard Montgomery.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 20,
        status: 'inactive',
        statusLabel: 'Non Istituito',
        phaseTitle: 'Trattato di Dunkerque Anglo-Francese (4 Marzo 1947)',
        summary:
          'Prima del 1948 esiste solo l’alleanza bilaterale anglo-francese di Dunkerque, inizialmente concepita contro un eventuale riarmo tedesco.',
      },
      {
        fromStep: 21,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attivo (I Cinque)',
        phaseTitle: 'Difesa Collettiva Europea Occidentale & Convergenza in SHAPE/NATO (1948–53)',
        summary:
          'Firmato il 17 marzo 1948 in risposta al Colpo di Praga. Il comando di Fontainebleau converge in SHAPE/NATO; il trattato CED firmato il 27 maggio 1952 resta ancora in sospeso nei parlamenti nazionali nel 1953 (nessuna UEO né ingresso della RFT fino al 1954–55).',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attivo (Accordi Parigi Firmati · Pre-UEO)',
        phaseTitle: 'Caduta CED (30 Ago 1954) & Firma degli Accordi di Parigi per la Futura UEO (23 Ottobre 1954)',
        summary:
          'Dopo il voto francese contro la CED (30 agosto 1954), la Conferenza di Londra–Parigi porta il 23 ottobre 1954 alla firma dei Protocolli che modificano il Patto di Bruxelles per creare l’Unione Europea Occidentale (UEO) con BRD e Italia. Al 31 dicembre 1954 le ratifiche sono tuttavia ancora in corso (l’ingresso di BRD/ITA avverrà solo nel maggio 1955): restano attivi i Cinque firmatari originari.',
      },
      {
        fromStep: 32,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · UEO a Sette (BRD & ITA)',
        phaseTitle: 'Unione Europea Occidentale — UEO a Sette Membri (6 Mag 1955) & Trattato del Lussemburgo sulla Saar (27 Ott 1956)',
        summary:
          'Con gli Accordi di Parigi in vigore (5–6 maggio 1955), il Patto di Bruxelles opera come Unione Europea Occidentale (UEO) con BRD e Italia accanto a UK, Francia e Benelux. Con gli Accordi del Lussemburgo del 27 ottobre 1956 la Saar torna alla Germania Ovest dal 1° gennaio 1957 (fino al 31 dicembre 1956 resta ancora protettorato autonomo).',
      },
    ],
    milestones: [
      { step: 21, dateLabel: '17 Mar 1948', title: 'Firma del Patto di Bruxelles', detail: 'Regno Unito, Francia, Belgio, Paesi Bassi e Lussemburgo firmano la difesa comune cinquantennale.' },
      { step: 22, dateLabel: 'Set 1948', title: 'Quartier Generale di Fontainebleau', detail: 'Istituito il Comando dell’Unione Occidentale sotto Bernard Montgomery e Jean de Lattre de Tassigny.' },
      { step: 31, dateLabel: '23 Ott 1954', title: 'Firma degli Accordi di Parigi', detail: 'Accordo per modificare il Patto di Bruxelles nella futura UEO con BRD e Italia (entrata in vigore rimandata a maggio 1955).' },
      { step: 32, dateLabel: '6 Mag 1955', title: 'Nascita Operativa della UEO (7 Membri)', detail: 'Entrano ufficialmente Repubblica Federale Tedesca e Italia accanto ai Cinque di Bruxelles.' },
    ],
    members: [
      { code: 'UK', role: 'Fondatore', joinStep: 21 },
      { code: 'FRA', role: 'Fondatore', joinStep: 21 },
      { code: 'BEL', role: 'Fondatore', joinStep: 21 },
      { code: 'HOL', role: 'Fondatore', joinStep: 21 },
      { code: 'LUX', role: 'Fondatore', joinStep: 21 },
      { code: 'BRD', role: 'Membro', joinStep: 32 },
      { code: 'ITA', role: 'Membro', joinStep: 32 },
    ],
  },

  // 7. NATO (PATTO ATLANTICO)
  {
    id: 'nato',
    acronym: 'NATO',
    name: 'Patto Atlantico (NATO)',
    officialName: 'North Atlantic Treaty Organization (OTAN)',
    category: 'security',
    categoryLabel: 'Sicurezza & Difesa',
    accentColor: '#2563eb',
    headquarters: 'Londra (Consiglio 1949–52) → Parigi (Palais de Chaillot & SHAPE Rocquencourt, 1951–52)',
    foundedDate: '4 Aprile 1949 (In vigore: 24 Agosto 1949)',
    treaty: 'Trattato Nord Atlantico (Washington, D.C., 4 Aprile 1949)',
    keyFigures: 'Dean Acheson · Ernest Bevin · Robert Schuman · Carlo Sforza · Gen. Dwight D. Eisenhower & Gen. Matthew Ridgway (SACEUR) · Lord Ismay (1° Segretario Gen. Mar 1952)',
    mission:
      'Alleanza difensiva euro-atlantica per la deterrenza e la difesa collettiva dell’Europa occidentale, del Nord Atlantico e del Mediterraneo orientale durante la Guerra Fredda.',
    keyArticles: [
      'Art. 5: Un attacco armato contro una o più parti in Europa o Nord America sarà considerato un attacco diretto contro tutte le parti.',
      'Art. 6 (emendato dal Protocollo Grecia-Turchia 1951–52): Estende la copertura geografica alle forze alleate in Europa, al Mediterraneo, alla Turchia asiatica e ai Dipartimenti francesi d’Algeria.',
    ],
    organs: [
      { name: 'Consiglio Nord Atlantico (NAC) & Segretariato Generale', role: 'Massimo organo politico permanente trasferito a Parigi dopo la Conferenza di Lisbona (feb 1952) sotto il 1° Segretario Generale Lord Ismay.' },
      { name: 'Comitato Militare & Gruppo Permanente', role: 'Pianificazione strategica (USA, UK, FRA) attivata dal 1949.' },
      { name: 'SHAPE (Rocquencourt, Parigi)', role: 'Comando Supremo Alleato in Europa: guidato da Dwight D. Eisenhower (dic 1950 – mag 1952) e poi da Matthew Ridgway (dal mag 1952).' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 22,
        status: 'inactive',
        statusLabel: 'Non Istituita',
        phaseTitle: 'Risoluzione Vandenberg & Blocco di Berlino (1948)',
        summary:
          'Durante il Blocco di Berlino (1948) il Senato USA approva la Risoluzione Vandenberg che apre la strada ad alleanze difensive euro-americane in tempo di pace.',
      },
      {
        fromStep: 23,
        toStep: 24,
        status: 'active',
        statusLabel: 'Attiva (12 Fondatori)',
        phaseTitle: 'Trattato di Washington (4 Apr 1949) & Ratifiche d’Estate',
        summary:
          'Dodici Stati dell’Europa occidentale e del Nord America (inclusi Italia e Portogallo) firmano il Patto Atlantico a Washington; entra in vigore il 24 agosto 1949.',
      },
      {
        fromStep: 25,
        toStep: 26,
        status: 'active',
        statusLabel: 'Attiva · Riarmo COREA',
        phaseTitle: 'Svolta Strategica della Guerra di Corea & Nomina di Eisenhower',
        summary:
          'Dopo il 25 giugno 1950 la NATO si trasforma da garanzia politica in alleanza militare integrata: a dicembre 1950 il NAC vara il riarmo atlantico e nomina Dwight D. Eisenhower Comandante Supremo (SHAPE).',
      },
      {
        fromStep: 27,
        toStep: 28,
        status: 'active',
        statusLabel: 'Attiva · SHAPE Operativo',
        phaseTitle: 'Attivazione Operativa di SHAPE (2 Aprile 1951) & Protocollo d’Adesione per Grecia e Turchia (Ott 1951)',
        summary:
          'Il 2 aprile 1951 diventa ufficialmente operativo a Rocquencourt presso Parigi il Comando Supremo delle Forze Alleate in Europa (SHAPE) guidato dal Gen. Dwight D. Eisenhower. Il 17–22 ottobre 1951 viene firmato a Londra il protocollo per il futuro ingresso di Grecia e Turchia (che diverrà effettivo solo nel febbraio 1952).',
      },
      {
        fromStep: 29,
        toStep: 29,
        status: 'active',
        statusLabel: 'Attiva · 14 Membri (Grecia & Turchia)',
        phaseTitle: 'Primo Allargamento NATO a Regno di Grecia e Repubblica di Turchia (18 Febbraio 1952) & Conferenza di Lisbona',
        summary:
          'Il 18 febbraio 1952 il Regno di Grecia e la Repubblica di Turchia aderiscono ufficialmente al Patto Atlantico (primo allargamento dell’Alleanza a 14 membri, presidiando il fianco sud-orientale, l’Egeo e gli Stretti). Alla Conferenza di Lisbona (20–25 feb 1952) il NAC istituisce il Segretariato Generale permanente a Parigi (Lord Ismay, mar 1952); a maggio 1952 il Gen. Matthew Ridgway succede a Eisenhower come SACEUR.',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attiva · 14 Membri (Gruenther SACEUR)',
        phaseTitle: '14 Membri Attivi, Comando SHAPE al Gen. Alfred Gruenther (Lug 1953) & RFT Ancora Fuori',
        summary:
          'Al 31 dicembre 1953 la NATO resta salda a 14 membri (i 12 fondatori più Grecia e Turchia; la Repubblica Federale Tedesca NON fa ancora parte dell’Alleanza fino al maggio 1955). L’11 luglio 1953 il Gen. Alfred Gruenther succede a Ridgway quale SACEUR presso SHAPE a Rocquencourt; gli USA firmano accordi bilaterali per basi militari in Spagna (Patti di Madrid, 26 set 1953 — Spagna extra-NATO) e in Grecia (ott 1953).',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attiva · 14 Membri (RFT Non Ancora Ammessa)',
        phaseTitle: 'Accordi di Parigi Firmati (23 Ott 1954) · Ratifiche Pendenti & Alleanza Ancora a 14 Membri',
        summary:
          'Dopo il rigetto francese della CED (30 agosto 1954), il 23 ottobre 1954 vengono firmati gli Accordi di Londra–Parigi che aprono la via al futuro ingresso della Repubblica Federale Tedesca nella NATO. Al 31 dicembre 1954 la ratifica non è tuttavia conclusa: la NATO resta rigorosamente a 14 membri (i 12 fondatori + Grecia e Turchia) e la BRD NON entra nell’Alleanza prima del 6–9 maggio 1955 (mentre la Grecia ospita il fianco balcanico e prosegue la questione di Trieste risolta a Londra tra Italia e Jugoslavia).',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (RFT / BRD Ammessa)',
        phaseTitle: 'Secondo Allargamento: Piena Sovranità Tedesca (5 Mag) & Ingresso della RFT nella NATO (9 Maggio 1955)',
        summary:
          'Con l’entrata in vigore degli Accordi di Parigi (5 maggio 1955) cessa lo Statuto d’Occupazione alleato nella Germania Ovest e il 9 maggio 1955 la Repubblica Federale Tedesca (`BRD`) aderisce ufficialmente al Patto Atlantico quale 15° membro (provocando cinque giorni dopo la risposta sovietica con il Patto di Varsavia). Cessa intanto l’occupazione alleata dell’Austria (Staatsvertrag, neutralità 26 ottobre).',
      },
      {
        fromStep: 33,
        toStep: 33,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Tensioni Suez · Norstad SACEUR)',
        phaseTitle: 'Crisi Atlantica su Suez (Ott–Dic 1956), SACEUR Lauris Norstad & Rapporto dei Tre Saggi (Dic 1956)',
        summary:
          'Al 31 dicembre 1956 la NATO resta a 15 membri con il Gen. USA Lauris Norstad nuovo SACEUR (dal 20 novembre 1956). Nel novembre 1956 l’intervento anglo-francese a Suez provoca la più grave frattura politico-diplomatica tra Stati Uniti e Regno Unito/Francia dalla fondazione dell’Alleanza, cui risponde a dicembre il Rapporto dei "Tre Saggi" (Martino, Lange, Pearson) per rafforzare la consultazione politica.',
      },
      {
        fromStep: 34,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Saar in BRD · Vertice Parigi Dic 1957)',
        phaseTitle: 'Reintegrazione del Saarland nella RFT (1° Gen 1957) & Vertice dei Capi di Governo NATO a Parigi (16–19 Dic 1957)',
        summary:
          'Nel 1957 il Saarland entra politicamente nella Repubblica Federale Tedesca (coperto dal Patto Atlantico come decimo Land della RFT) mentre la distensione anglo-americana sotto Harold Macmillan e il Vertice NATO di Parigi del 16–19 dicembre rispondono allo shock strategico dello Sputnik sovietico.',
      },
      {
        fromStep: 35,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Crisi Muro di Berlino Ago 1961)',
        phaseTitle: 'Alleanza Atlantica (15 Membri) · Vertice di Vienna, Muro di Berlino (13 Ago 1961) & Checkpoint Charlie',
        summary:
          'Al 31 dicembre 1961 i 15 membri NATO fronteggiano la Crisi di Berlino culminata nella costruzione del Muro (12–13 agosto 1961) e nel faccia-a-faccia dei carri al Checkpoint Charlie (27–28 ottobre), tutelando i settori occidentali e le vie aeree verso Berlino Ovest.',
      },
      {
        fromStep: 39,
        toStep: 39,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Crisi Missili di Cuba & Allerta DEFCON)',
        phaseTitle: 'Alleanza Atlantica (15 Membri) · Crisi dei Missili di Cuba (Ott 1962), Nassau & Muro di Berlino',
        summary:
          'Durante la Crisi dei Missili di Cuba (16–28 ottobre 1962) i 15 membri NATO sostengono gli USA (allerta nucleare NATO e futuro smantellamento concordato dei missili Jupiter in Turchia e Italia); nel dicembre 1962 gli Accordi di Nassau ridefiniscono la deterrenza nucleare anglo-americana.',
      },
      {
        fromStep: 40,
        toStep: 42,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Trattato Bando Test Nucleari Ago 1963 · MLF)',
        phaseTitle: 'Trattato sul Bando Parziale ai Test Nucleari (5 Ago 1963) · Veto Francese alla CEE & Progetto MLF',
        summary:
          'Nel 1963 USA e Regno Unito firmano a Mosca con l’URSS il Trattato sul bando parziale agli esperimenti nucleari (5 ago), mentre la Francia di De Gaulle rifiuta il trattato, avvia la Force de Frappe autonoma e sigla il Trattato dell’Eliseo con la RFT (22 gen). Dopo l’assassinio di JFK (22 nov), Lyndon B. Johnson conferma l’ombrello nucleare sull’Europa.',
      },
      {
        fromStep: 43,
        toStep: 43,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri Politici (Ritiro Francia Comando Integrato 7 Mar 1966)',
        phaseTitle: 'Uscita della Francia dal Comando Militare Integrato NATO (7 Mar 1966) & Sgombero SHAPE',
        summary:
          'Il 7 marzo 1966 il Presidente francese Charles de Gaulle annuncia il ritiro della Francia dal comando militare integrato della NATO (pur mantenendo l’adesione politica all’Alleanza Atlantica), ordinando il trasferimento dei comandi SHAPE/NATO e delle basi USA dal suolo francese (Bruxelles/Mons dal 1967).',
      },
      {
        fromStep: 44,
        toStep: 44,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri Politici (SHAPE a Mons/Casteau Apr 1967 · Rapporto Harmel Dic)',
        phaseTitle: 'Inaugurazione SHAPE a Casteau/Mons (31 Mar/1° Apr 1967) · Golpe in Grecia & Rapporto Harmel (Dic 1967)',
        summary:
          'Completato lo sgombero delle basi USA/NATO dalla Francia il 1° aprile 1967, SHAPE apre ufficialmente a Casteau presso Mons (`BEL`) mentre il Consiglio Atlantico si trasferisce a Bruxelles (Evere). La Grecia (`GRE`, golpe dei Colonnelli 21 apr) resta membro; a dicembre 1967 la NATO approva il Rapporto Harmel su difesa e distensione.',
      },
      {
        fromStep: 45,
        toStep: 45,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri Politici (Allerta Post-Praga Ago 1968 · Comando MARAIRMED Nov)',
        phaseTitle: 'Reazione all’Invasione della Cecoslovacchia (Ago 1968) & Attivazione MARAIRMED nel Mediterraneo (Nov 1968)',
        summary:
          'In risposta all’invasione del Patto di Varsavia in Cecoslovacchia (20–21 ago 1968) e alla crescente presenza navale sovietica nel Mediterraneo (Eskadra), il 21 novembre 1968 la NATO attiva a Napoli il comando aeronavale MARAIRMED (Maritime Air Forces Mediterranean), mantenendo i 15 membri politici con la Francia esterna al comando militare integrato.',
      },
      {
        fromStep: 46,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Ventennale NATO Apr 1969 · Ostpolitik BRD & Negoziati SALT)',
        phaseTitle: 'Ventennale dell’Alleanza Atlantica (Apr 1969) · Nixon, Pompidou & Cancelliere Willy Brandt',
        summary:
          'Nel ventennale del Trattato Nord Atlantico (Washington, apr 1969), i 15 Alleati combinano la prontezza MARAIRMED nel Mediterraneo con la distensione bipolare: avvio dei colloqui USA–URSS `SALT I` a Helsinki (nov 1969) e svolta della `BRD` con il neo-Cancelliere Willy Brandt verso l’*Ostpolitik* (21 ott 1969).',
      },
      {
        fromStep: 47,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Ostpolitik Mosca & Varsavia · PM Edward Heath UK · Grecia GRE_1970)',
        phaseTitle: 'Ostpolitik (Trattati di Mosca 12 Ago & Varsavia 7 Dic 1970) · Elezione Edward Heath UK · Evacuazione Basi in Libia',
        summary:
          'Nel 1970 i 15 membri NATO sostengono la Ostpolitik di Willy Brandt (Trattato di Mosca del 12 ago e Trattato di Varsavia del 7 dic) pur mantenendo la vigilanza nel Mediterraneo orientale (crisi di Settembre Nero in Giordania), mentre nel Regno Unito sale Edward Heath (19 giu) e Regno Unito e USA completano l’evacuazione di El Adem/Tobruk e Wheelus Air Base in Libia (mar–giu 1970).',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (SALT I & ABM Mag 1972 · Direct Rule UK Irlanda del Nord · Grundlagenvertrag BRD–DDR)',
        phaseTitle: 'Distensione SALT I (26 Mag 1972) & Grundlagenvertrag (21 Dic) · Governo Diretto UK a Belfast & Operazione Motorman',
        summary:
          'Nel 1972 i 15 Alleati NATO accompagnano gli accordi USA–URSS SALT I e ABM (26 mag) e il Trattato Fondamentale intertedesco (21 dic) preparando i negoziati multilaterali di Helsinki (CSCE). Nel Regno Unito il Governo Heath assume il Governo Diretto sull’Irlanda del Nord (30 mar, sospeso Stormont) e lancia l’Operazione Motorman (31 lug).',
      },
      {
        fromStep: 50,
        toStep: 50,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Anno dell’Europa · Allarme Kippur Ott 1973 · Repubblica in Grecia · BRD all’ONU)',
        phaseTitle: 'Tensioni Transatlantiche sulla Guerra del Kippur (Ott 1973), Repubblica Militare in Grecia & Accordo di Sunningdale UK',
        summary:
          'Nel 1973 i 15 membri NATO attraversano forti attriti durante la Guerra del Kippur (ott), quando gli alleati europei — tranne il Portogallo con le Azzorre/Lajes — negano il transito al ponte aereo USA Nickel Grass e Washington dichiara l’allarme nucleare DEFCON 3 (24–25 ott). La Germania Ovest entra all’ONU (18 set), Regno Unito e Danimarca entrano nella CEE (1° gen), mentre in Grecia la giunta abolisce la monarchia (1° giu) passando poi al Brig. Gen. Ioannidis (25 nov).',
      },
      {
        fromStep: 51,
        toStep: 57,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Uscita GRE dal Comando Militare Integrato 14 Ago 1974 · Crisi Cipro TUR/GRE & Garofani POR)',
        phaseTitle: 'Crisi di Cipro (Turchia TUR vs Grecia GRE), Ritiro Greco dal Comando Militare NATO (14 Ago 1974) & Portogallo MFA',
        summary:
          'Nel 1974 l’Alleanza affronta una grave crisi sul fianco sud-orientale: dopo l’Operazione Attila turca a Cipro (lug–ago) e il ritorno della democrazia ad Atene (Karamanlis), il 14 agosto 1974 la Grecia ritira le proprie forze dal comando militare integrato NATO pur restando membro politico. Intanto la Rivoluzione dei Garofani del 25 aprile trasforma il Portogallo (membro fondatore) verso la democrazia e negli USA Gerald Ford succede a Nixon firmando la Dichiarazione di Ottawa (giu).',
      },
      {
        fromStep: 58,
        toStep: 58,
        status: 'active',
        statusLabel: 'Attiva · 15 Membri (Protocollo Adesione Spagna Dic 1981 · Ingresso Formale Solo 30 Mag 1982)',
        phaseTitle: '15 Membri NATO al 31 Dic 1981 (Spagna Non Ancora Membro fino al 30 Mag 1982) · Legge Marziale Polonia',
        summary:
          'Al 31 dicembre 1981 l’Alleanza Atlantica conta ancora 15 Stati membri: il 10 dicembre 1981 i ministri degli Esteri firmano il protocollo di adesione della Spagna, ma il Regno di Spagna (`SPA`) diverrà ufficialmente il 16° membro solo il 30 maggio 1982 al completamento delle ratifiche. L’Alleanza condanna la Legge Marziale in Polonia (13 dic) sotto la nuova amministrazione statunitense Reagan.',
      },
      {
        fromStep: 59,
        toStep: 59,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (+Spagna `SPA` 16° Membro NATO · 30 Maggio 1982)',
        phaseTitle: 'Terzo Allargamento NATO: Adesione Ufficiale della Spagna (`SPA`, 30 Maggio 1982 · 16 Alleati)',
        summary:
          'Il 30 maggio 1982, completato il deposito delle ratifiche, il Regno di Spagna (`SPA`) aderisce formalmente al Trattato Nord Atlantico diventando il 16° Stato membro della NATO (congelamento integrazione militare annunciato dal nuovo governo PSOE di Felipe González dal dic 1982). Sul fronte occidentale s’insedia Helmut Kohl in RFT (1° ott) e Londra difende le Falkland.',
      },
      {
        fromStep: 60,
        toStep: 61,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Esercitazione `Able Archer 83` Nov & Schieramento Euromissili INF Pershing II/Cruise)',
        phaseTitle: 'Crisi Nucleare Autunnale 1983 (`Able Archer 83` · Pershing II / Cruise INF · Rotto Tavolo Ginevra)',
        summary:
          'Con l’Alleanza a 16 membri, nel novembre 1983 l’esercitazione nucleare NATO `Able Archer 83` e l’inizio dello schieramento dei missili statunitensi Pershing II e Cruise (`GLCM`) in Germania Ovest (`BRD`), Regno Unito (`UK`) e Italia (`ITA`) portano la tensione Est–Ovest ai massimi storici dal 1962, spingendo l’URSS di Andropov a sospendere i negoziati INF e START a Ginevra.',
      },
      {
        fromStep: 62,
        toStep: 62,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Vertice Ginevra 19–21 Nov · Crisi Sigonella · Accordo Anglo-Irlandese · ANZUS Sospeso)',
        phaseTitle: 'Vertice di Ginevra USA–URSS (19–21 Nov 1985), Sigonella, Accordo Anglo-Irlandese & Congelamento ANZUS con NZL',
        summary:
          'Con l’Alleanza a 16 membri, Ronald Reagan (2° mandato) e Michail Gorbačëv riaprono il dialogo strategico al Vertice di Ginevra (19–21 nov 1985). In ambito euro-atlantico scoppia la crisi di Sigonella fra Italia e USA (10–11 ott) e Londra e Dublino siglano l’Accordo Anglo-Irlandese (15 nov), mentre nel Pacifico il divieto neozelandese alle navi nucleari USA (feb) congela l’ANZUS tra Washington e Wellington.',
      },
      {
        fromStep: 63,
        toStep: 63,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Referendum NATO Spagna 12 Mar · El Dorado Canyon 14–15 Apr · Vertice Reykjavík Ott)',
        phaseTitle: 'Referendum NATO in Spagna (12 Mar 1986 · Sì 52,5%), Raid USA in Libia & Vertice di Reykjavík (11–12 Ott)',
        summary:
          'Con l’Alleanza a 16 membri, il 12 marzo 1986 il referendum voluto da Felipe González conferma al 52,5% la permanenza della Spagna nella NATO al di fuori del comando militare integrato. Il 14–15 aprile gli USA eseguono l’Operazione El Dorado Canyon su Tripoli e Benghazi (basi UK e rotta atlantica per il rifiuto di sorvolo di Francia e Spagna), mentre l’11–12 ottobre Reagan e Gorbačëv si incontrano a Reykjavík senza raggiungere l’intesa a causa dell’SDI.',
      },
      {
        fromStep: 64,
        toStep: 64,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Firma Trattato INF 8 Dic · Scorta USA Earnest Will nel Golfo Persico)',
        phaseTitle: 'Firma del Trattato INF a Washington (8 Dic 1987) & Operazione Earnest Will nel Golfo Persico',
        summary:
          'Con l’Alleanza a 16 membri, l’8 dicembre 1987 Reagan e Gorbačëv firmano a Washington il Trattato INF per eliminare i missili terrestri USA (Pershing II / Cruise) e URSS (SS-20) con gittata 500–5.500 km (entrata in vigore solo il 1° giugno 1988). Nel Golfo Persico gli USA e alleati conducono dal luglio 1987 l’Operazione Earnest Will di scorta alle petroliere kuwaitiane e l’Operazione Nimble Archer (ott).',
      },
      {
        fromStep: 65,
        toStep: 65,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Trattato INF in Vigore 1° Giu · Riduzione URSS -500k Dic · Fine Earnest Will)',
        phaseTitle: 'Trattato INF in Vigore al Vertice di Mosca (1° Giu 1988) · Praying Mantis & Fine Guerra del Golfo',
        summary:
          'Al Vertice di Mosca (1° giugno 1988) entra ufficialmente in vigore il Trattato INF dando il via allo smantellamento degli euromissili Pershing II, Cruise e SS-20 sotto verifica reciproca. Nel Golfo Persico dopo Operation Praying Mantis (18 apr) e la tragedia di Iran Air 655 (3 lug) il cessate il fuoco del 20 agosto apre la smobilitazione di Earnest Will, mentre all’ONU (7 dic) Gorbačëv annuncia il ritiro di 500.000 truppe URSS.',
      },
      {
        fromStep: 66,
        toStep: 66,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Vertice di Malta 2–3 Dic · Caduta Muro di Berlino · Fine Guerra Fredda)',
        phaseTitle: 'Vertice di Bruxelles (Mag 1989), Caduta del Muro di Berlino & Vertice di Malta (2–3 Dic 1989)',
        summary:
          'Sotto la presidenza USA di George H. W. Bush, i 16 Alleati avviano a Vienna i negoziati CFE sulle forze convenzionali in Europa. Con la caduta del Muro di Berlino (9 nov) e lo storico Vertice di Malta tra Bush e Gorbačëv (2–3 dic 1989), USA e URSS dichiarano simbolicamente conclusa la Guerra Fredda mentre la Germania resta ancora divisa.',
      },
      {
        fromStep: 67,
        toStep: 67,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Germania Unita nella NATO 3 Ott · CFE 19 Nov · Carta di Parigi 21 Nov)',
        phaseTitle: 'Trattato CFE, Carta di Parigi per una Nuova Europa & Germania Riunificata (1990)',
        summary:
          'La Germania riunificata (3 ott 1990) resta interamente membro della NATO (16 Alleati), con statuto militare speciale per i territori orientali durante il ritiro delle truppe sovietiche WGF (fino al 1994). A Parigi NATO e Patto di Varsavia firmano il Trattato CFE (19 nov) e la Carta di Parigi (21 nov) chiudendo formalmente la Guerra Fredda in Europa.',
      },
      {
        fromStep: 68,
        toStep: 68,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Vertice di Roma 7–8 Nov · Nuovo Concetto Strategico · NACC 20 Dic)',
        phaseTitle: 'Post-Guerra Fredda: Vertice di Roma & Consiglio di Cooperazione Nord-Atlantico (1991)',
        summary:
          'Con la dissoluzione del Patto di Varsavia (1° lug) e dell’URSS (dic), la NATO (16 membri) adotta a Roma il Nuovo Concetto Strategico (7–8 nov 1991) e inaugura il 20 dicembre il NACC aprendo al dialogo con le ex repubbliche sovietiche e i Paesi ex-Varsavia.',
      },
      {
        fromStep: 69,
        toStep: 69,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (NACC Allargato · Supporto Embargo Adriatico Sharp Guard / Ris. 757)',
        phaseTitle: 'NATO Post-Guerra Fredda (1992) · Missioni di Supporto Adriatico & No-Fly Zone Bosnia (Deny Flight Prelim.)',
        summary:
          'La NATO (16 membri invariati) estende il NACC alle repubbliche ex-sovietiche e avvia nel 1992 le operazioni di monitoraggio marittimo nell’Adriatico a supporto dell’embargo ONU sulla RFJ (Ris. 757) e della sorveglianza aerea su Bosnia.',
      },
      {
        fromStep: 70,
        toStep: 70,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Op. Deny Flight Bosnia Apr & Sharp Guard Adriatico Giu 1993)',
        phaseTitle: 'NATO 1993 · Operazione Deny Flight (Bosnia) & Sharp Guard (Adriatico)',
        summary:
          'Nel 1993 la NATO (16 membri invariati) avvia le operazioni Deny Flight sulla No-Fly Zone in Bosnia (aprile) e Sharp Guard nell’Adriatico (giugno) a sostegno delle risoluzioni ONU sull’ex Jugoslavia.',
      },
      {
        fromStep: 71,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Partnership for Peace Gen · Azione Aerea Banja Luka Feb 1994)',
        phaseTitle: 'NATO 1994 · Partnership for Peace (10 Gen) & Prima Azione Bellica nei Balcani (28 Feb)',
        summary:
          'Al Vertice di Bruxelles del 10 gennaio 1994 la NATO (16 membri invariati) lancia la Partnership for Peace (PfP), a cui aderiscono nel corso dell’anno anche ex Paesi del Patto di Varsavia e la Russia (22 giu). Il 28 febbraio i caccia USA NATO abbattono quattro aerei serbo-bosniaci sopra Banja Luka (prima azione di combattimento nella storia dell’Alleanza), seguita dai raid di Goražde (apr) e Udbina (nov).',
      },
      {
        fromStep: 72,
        toStep: 72,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri · Op. Deliberate Force (Ago–Set) & Forza Multinazionale IFOR in Bosnia (20 Dic 1995)',
        phaseTitle: 'NATO 1995 · Operazione Deliberate Force & Subentro IFOR in Bosnia ed Erzegovina (20 Dic)',
        summary:
          'Dopo il secondo massacro di Markale (28 ago), la NATO lancia la campagna aerea Deliberate Force (30 ago – 20 set) contro le postazioni VRS. In attuazione degli Accordi di Dayton, il 20 dicembre la forza multinazionale IFOR (~60.000 uomini) subentra operativamente a UNPROFOR in Bosnia ed Erzegovina.',
      },
      {
        fromStep: 73,
        toStep: 73,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri · Transizione IFOR → SFOR in Bosnia (20 Dic 1996)',
        phaseTitle: 'NATO 1996 · Missione di Stabilizzazione SFOR in Bosnia ed Erzegovina (20 Dic)',
        summary:
          'Nel 1996 la NATO resta a 16 membri (primo allargamento orientale solo nel 1999). Il 20 dicembre 1996 la forza di stabilizzazione SFOR subentra a IFOR in Bosnia ed Erzegovina per vigilare sulla linea IEBL di Dayton.',
      },
      {
        fromStep: 74,
        toStep: 74,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri · Atto Fondatore NATO–Russia (27 Mag) & Invito Madrid POL/CZE/HUN (8–9 Lug 1997)',
        phaseTitle: 'NATO 1997 · Atto Fondatore NATO–Russia (Parigi) & Vertice di Madrid (Inviti Pre-1999)',
        summary:
          'Il 27 maggio 1997 viene firmato a Parigi l’Atto Fondatore NATO–Russia. Al Vertice di Madrid (8–9 luglio 1997) la NATO invita ufficialmente Polonia, Repubblica Ceca e Ungheria a negoziare l’adesione (ingresso effettivo solo nel marzo 1999; membri ancora 16 al 31 dicembre 1997).',
      },
      {
        fromStep: 75,
        toStep: 75,
        status: 'active',
        statusLabel: 'Attiva · 16 Membri (Pre-Mar 1999) · SFOR Bosnia & Operation Eagle Eye Kosovo (Ott 1998 · NO Allied Force)',
        phaseTitle: 'NATO 1998 · 16 Membri Stabili, SFOR & Sorveglianza Aerea Kosovo (Eagle Eye)',
        summary:
          'Al 31 dicembre 1998 la NATO conta ancora 16 membri effettivi (Polonia, Repubblica Ceca e Ungheria aderiranno solo il 12 marzo 1999). Prosegue SFOR in Bosnia e da ottobre è attiva la sorveglianza aerea NATO Operation Eagle Eye sul Kosovo a sostegno di OSCE KVM (nessun bombardamento Allied Force fino al 24 marzo 1999).',
      },
      {
        fromStep: 76,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 19 Membri (+POL, +CZE, +HUN 12 Mar 1999) · Allied Force & KFOR Kosovo',
        phaseTitle: 'NATO 1999 · Quarto Allargamento (19 Membri) · Allied Force & KFOR Kosovo',
        summary:
          'Il 12 marzo 1999 Polonia, Repubblica Ceca e Ungheria aderiscono alla NATO portando i membri da 16 a 19. Dal 24 marzo al 10 giugno la NATO conduce Operation Allied Force contro la RFJ (bombardamento Ambasciata RPC a Belgrado 7 mag); dopo l’Accordo di Kumanovo e la Ris. ONU 1244 guida la forza KFOR in Kosovo.',
      },
    ],
    milestones: [
      { step: 23, dateLabel: '4 Apr 1949', title: 'Firma del Trattato Nord Atlantico', detail: '12 Paesi firmano a Washington (USA, CAN, UK, FRA, ITA, BEL, HOL, LUX, NOR, DEN, ICE, POR).' },
      { step: 26, dateLabel: '19 Dic 1950', title: 'Eisenhower nominato SACEUR', detail: 'In risposta all’escalation in Corea, nasce il comando integrato SHAPE in Europa.' },
      { step: 27, dateLabel: '2 Apr 1951', title: 'Attivazione Operativa di SHAPE', detail: 'Diventa operativo in Francia il Comando Supremo delle Forze Alleate in Europa della NATO (Gen. Eisenhower).' },
      { step: 29, dateLabel: '18 Feb 1952', title: 'Primo Allargamento: Grecia e Turchia nella NATO', detail: 'Il Regno di Grecia e la Repubblica di Turchia entrano ufficialmente nel Patto Atlantico portando gli Alleati a 14 membri.' },
      { step: 30, dateLabel: '11 Lug 1953', title: 'Alfred Gruenther SACEUR · Alleanza a 14 Membri', detail: 'Gruenther succede a Ridgway al comando SHAPE; la RFT resta esclusa fino al 1955.' },
      { step: 31, dateLabel: '23 Ott 1954', title: 'Accordi di Parigi Firmati (Ratifiche 1955)', detail: 'Firmato il protocollo d’accesso della BRD alla NATO, ma l’ingresso effettivo avverrà solo nel maggio 1955 (14 membri al 31 dic 1954).' },
      { step: 32, dateLabel: '5–9 Mag 1955', title: 'Ingresso della Germania Ovest (15° Membro NATO)', detail: 'Con gli Accordi di Parigi in vigore (5 mag), il 9 maggio 1955 la RFT diviene il 15° Paese membro del Patto Atlantico.' },
      { step: 33, dateLabel: 'Nov–Dic 1956', title: 'Frattura su Suez & Rapporto dei Tre Saggi', detail: 'Lauris Norstad SACEUR (20 nov); il Consiglio Atlantico adotta il Rapporto Martino–Lange–Pearson sulla cooperazione non militare.' },
      { step: 43, dateLabel: '7 Mar 1966', title: 'Ritiro Francese dal Comando Militare Integrato', detail: 'De Gaulle ritira la Francia dalle strutture militari integrate NATO mantenendo il vincolo politico del Trattato.' },
      { step: 44, dateLabel: '31 Mar / 14 Dic 1967', title: 'SHAPE a Casteau/Mons & Rapporto Harmel', detail: 'Completato sgombero dalla Francia; il QG militare SHAPE apre in Belgio e il Consiglio adotta il Rapporto Harmel.' },
      { step: 59, dateLabel: '30 Mag 1982', title: 'Ingresso del Regno di Spagna (`SPA`, 16° Membro NATO)', detail: 'La Spagna aderisce ufficialmente al Trattato Nord Atlantico diventando il 16° Stato membro dell’Alleanza.' },
      { step: 60, dateLabel: 'Nov–Dic 1983', title: '`Able Archer 83` & Schieramento Pershing II / Cruise in Europa', detail: 'Inizio installazione Euromissili INF in RFT (`BRD`), Regno Unito (`UK`) e Italia (`ITA`); massima allerta nucleare autunnale.' },
      { step: 62, dateLabel: 'Feb, Ott & 19–21 Nov 1985', title: 'Vertice Ginevra USA–URSS, Sigonella, Accordo Anglo-Irlandese & Rottura ANZUS', detail: 'Primo vertice Reagan–Gorbačëv a Ginevra (nov); crisi di Sigonella in Sicilia (ott); Accordo di Hillsborough (15 nov) e congelamento ANZUS per il divieto nucleare di Wellington (feb).' },
      { step: 63, dateLabel: '12 Mar, 14–15 Apr & 11–12 Ott 1986', title: 'Referendum NATO Spagna · Op. El Dorado Canyon · Vertice di Reykjavík', detail: 'Spagna vota Sì (52,5%) al mantenimento nella NATO senza integrazione militare; raid aereo USA sulla Libia (14–15 apr); vertice nucleare USA–URSS a Reykjavík senza firma su SDI.' },
      { step: 64, dateLabel: 'Lug & 8 Dic 1987', title: 'Operazione Earnest Will (Golfo) & Firma Trattato INF a Washington', detail: 'Scorta navale USA nel Golfo Persico; l’8 dicembre Reagan e Gorbačëv firmano il Trattato INF (in vigore dal 1° giu 1988).' },
      { step: 65, dateLabel: '1° Giu & 7 Dic 1988', title: 'Trattato INF in Vigore (Mosca) & Risposta ai Tagli URSS -500k', detail: 'Entra in vigore l’eliminazione degli euromissili INF; a fine anno la NATO accoglie l’annuncio unilaterale di riduzione sovietica all’ONU (Ronald Reagan ancora Presidente USA).' },
      { step: 66, dateLabel: '29–30 Mag & 2–3 Dic 1989', title: 'Negoziati CFE & Vertice di Malta (Bush–Gorbačëv)', detail: 'La NATO risponde al crollo del blocco orientale con la linea del dialogo; a Malta Bush e Gorbačëv dichiarano chiusa la Guerra Fredda (nessuna riunificazione tedesca prima di ott 1990).' },
      { step: 67, dateLabel: '3 Ott & 19–21 Nov 1990', title: 'Germania Unita nella NATO, Trattato CFE & Carta di Parigi', detail: 'La BRD riunificata resta nella NATO (16 membri); il Trattato CFE e la Carta di Parigi siglano la fine della Guerra Fredda in Europa (schieramento difensivo Desert Shield fuori area nel Golfo).' },
      { step: 71, dateLabel: '10 Gen & 28 Feb 1994', title: 'Partnership for Peace (PfP) & Incidente Aereo di Banja Luka', detail: 'Lancio del programma Partnership for Peace al Vertice di Bruxelles (10 gen); il 28 febbraio la NATO compie la prima azione di combattimento della sua storia abbattendo 4 velivoli serbo-bosniaci in violazione della No-Fly Zone.' },
    ],
    members: [
      { code: 'USA', role: 'Fondatore', joinStep: 23 },
      { code: 'CAN', role: 'Fondatore', joinStep: 23 },
      { code: 'UK', role: 'Fondatore', joinStep: 23 },
      { code: 'FRA', label: 'Francia (Membro politico; fuori comando militare dal 7 mar 1966)', role: 'Fondatore', joinStep: 23 },
      { code: 'ITA', role: 'Fondatore', joinStep: 23 },
      { code: 'BEL', role: 'Fondatore', joinStep: 23 },
      { code: 'HOL', role: 'Fondatore', joinStep: 23 },
      { code: 'LUX', role: 'Fondatore', joinStep: 23 },
      { code: 'NOR', role: 'Fondatore', joinStep: 23 },
      { code: 'DEN', role: 'Fondatore', joinStep: 23 },
      { code: 'ICE', role: 'Fondatore', joinStep: 23 },
      { code: 'POR', role: 'Fondatore', joinStep: 23 },
      { code: 'GRE', role: 'Membro', joinStep: 29 },
      { code: 'TUR', role: 'Membro', joinStep: 29 },
      { code: 'BRD', label: 'Germania Ovest (RFT)', role: 'Membro', joinStep: 32 },
      { code: 'SPA', label: 'Spagna (30 Mag 1982 · 16° Membro)', role: 'Membro', joinStep: 59 },
      { code: 'POL', label: 'Polonia (12 Mar 1999 · 17° Membro)', role: 'Membro', joinStep: 76 },
      { code: 'CZE', label: 'Repubblica Ceca (12 Mar 1999 · 18° Membro)', role: 'Membro', joinStep: 76 },
      { code: 'HUN', label: 'Ungheria (12 Mar 1999 · 19° Membro)', role: 'Membro', joinStep: 76 },
    ],
  },

  // 8. COMECON (CMEA)
  {
    id: 'comecon',
    acronym: 'COMECON',
    name: 'Consiglio di Mutua Assistenza Economica (Comecon)',
    officialName: 'Sovet Ekonomičeskoj Vzaimopomošči (SEV / CMEA)',
    category: 'security',
    categoryLabel: 'Blocco Sovietico',
    accentColor: '#dc2626',
    headquarters: 'Mosca',
    foundedDate: '5–8 Gennaio 1949 (Annuncio ufficiale: 25 Gen 1949)',
    treaty: 'Comunicato della Conferenza Economica di Mosca (Gennaio 1949)',
    keyFigures: 'Vjačeslav Molotov · Anastas Mikojan · Bolesław Bierut · Klement Gottwald · Walter Ulbricht',
    mission:
      'Coordinare la pianificazione economica, gli scambi commerciali e il mutuo sostegno tecnico-industriale tra l’Unione Sovietica e le democrazie popolari in risposta al Piano Marshall (OECE).',
    keyArticles: [
      'Integrazione dei piani quinquennali nazionali su base bilaterale con l’URSS e compensazione commerciale nel blocco socialista.',
      'Esclusione della Jugoslavia titoista dopo lo strappo col Cominform del giugno 1948.',
    ],
    organs: [
      { name: 'Sessione del Consiglio', role: 'Massimo organo dei rappresentanti governativi dei Paesi membri.' },
      { name: 'Ufficio di Mosca (1949–50)', role: 'Organo permanente di coordinamento tecnico-commerciale con sede a Mosca.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 22,
        status: 'inactive',
        statusLabel: 'Non Istituito',
        phaseTitle: 'Pre-Comecon — Rifiuto del Piano Marshall & Cominform (1947)',
        summary:
          'Nel luglio 1947 Mosca vieta a Polonia e Cecoslovacchia di partecipare al Piano Marshall, sostituendo gli aiuti occidentali con il Piano Molotov bilaterale e il Cominform (settembre 1947).',
      },
      {
        fromStep: 23,
        toStep: 29,
        status: 'active',
        statusLabel: 'Attivo (Blocco Orientale)',
        phaseTitle: 'Nascita del Comecon (Gen 1949), Adesione Albania e RDT & Costituzioni Socialiste 1952',
        summary:
          'Istituito nel gennaio 1949 da URSS, Polonia, Cecoslovacchia, Ungheria, Romania e Bulgaria. Nel febbraio 1949 entra l’Albania e nel settembre 1950 aderisce la Repubblica Democratica Tedesca (DDR); nel 1952 Polonia (PRL, 22 lug) e Romania (RPR, 24 set) adottano le nuove Costituzioni socialiste.',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attivo · Post-Stalin & Nuovo Corso',
        phaseTitle: 'Morte di Stalin (5 Mar 1953), Insurrezione nella RDT (17 Giu 1953) & Rinuncia alle Riparazioni',
        summary:
          'Dopo la morte di Stalin (5 mar 1953) il "Nuovo Corso" di Malenkov e Imre Nagy in Ungheria (lug 1953) ricalibra gli investimenti verso i beni di consumo. A seguito dell’insurrezione operaia del 17 giugno 1953 a Berlino Est e nella RDT, il 22 agosto 1953 l’URSS rinuncia alle residue riparazioni belliche dalla Germania Est (dal 1° gen 1954). Non esiste ancora il Patto di Varsavia (1955).',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attivo · Piani Quinquennali 1954 (Pre-Varsavia)',
        phaseTitle: 'Coordinamento Economico Orientale, Dichiarazione Sovranità RDT (25 Mar 1954) & Pre-Patto di Varsavia',
        summary:
          'Nel corso del 1954 il Comecon coordina gli 8 Stati socialisti europei: dal 1° gennaio 1954 cessano le riparazioni di guerra della RDT verso Mosca e il 25 marzo l’URSS dichiara la sovranità della RDT, mentre a novembre–dicembre la Conferenza di Mosca reagisce agli Accordi di Parigi minacciando un’alleanza militare che verrà tuttavia istituita solo il 14 maggio 1955 (nessun Patto di Varsavia al 31 dicembre 1954).',
      },
      {
        fromStep: 32,
        toStep: 67,
        status: 'active',
        statusLabel: 'Attivo · Blocco Orientale Integrato',
        phaseTitle: 'Coordinamento Piani Quinquennali (1955–58), Commissioni Permanenti & Sviluppo Blocco Socialista',
        summary:
          'Istituite nel maggio 1956 le prime Commissioni Permanenti settoriali, il Comecon coordina l’integrazione economica degli otto Stati socialisti europei (inclusi oleodotto dell’Amicizia e interconnessioni industriali avviate al vertice di Praga del dic 1958) sostenendo i regimi di Gomułka in Polonia e Kádár in Ungheria.',
      },
      {
        fromStep: 68,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Disciolto · Budapest (28 Giugno 1991)',
        phaseTitle: 'Scioglimento Formale del COMECON (28 Giugno 1991)',
        summary:
          'Il 28 giugno 1991 a Budapest la 46ª sessione del Consiglio firma il protocollo di scioglimento definitivo del COMECON dopo il crollo dei regimi comunisti in Europa centro-orientale e la crisi dell’economia sovietica.',
      },
    ],
    milestones: [
      { step: 23, dateLabel: '8 Gen 1949', title: 'Fondazione del Comecon a Mosca', detail: 'Sei Stati del blocco sovietico formalizzano l’organizzazione economica alternativa all’OECE.' },
      { step: 26, dateLabel: '29 Set 1950', title: 'Ingresso della Germania Est (RDT)', detail: 'La Repubblica Democratica Tedesca viene ammessa come ottavo membro del Comecon.' },
      { step: 30, dateLabel: '17 Giu & 22 Ago 1953', title: 'Crisi RDT & Fine Riparazioni Sovietiche', detail: 'Dopo la rivolta operaia nella RDT, Mosca avvia il Nuovo Corso e cancella le riparazioni tedesche dal 1954.' },
      { step: 31, dateLabel: '25 Mar & Dic 1954', title: 'Fine Riparazioni RDT & Avvertimento Pre-Varsavia', detail: 'Sovranità dichiarata per la RDT e conferenza di Mosca del dic 1954 in attesa del Patto di Varsavia del maggio 1955.' },
      { step: 32, dateLabel: '14 Mag & 20 Set 1955', title: 'Piena Sovranità RDT & Blocco Orientale Integrato', detail: 'Tutti gli 8 membri Comecon aderiscono al Patto di Varsavia; Trattato di Sovranità URSS–DDR (20 set).' },
    ],
    members: [
      { code: 'SOV', role: 'Fondatore', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'POL', role: 'Fondatore', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'CZE', role: 'Fondatore', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'HUN', role: 'Fondatore', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'ROM', role: 'Fondatore', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'BUL', role: 'Fondatore', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'ALB', role: 'Membro', joinStep: 23, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento formale del COMECON (Budapest, 28 giugno 1991)' },
      { code: 'DDR', role: 'Membro', joinStep: 26, leaveStep: 67, exitType: 'Uscito', exitReason: 'Cessazione della Repubblica Democratica Tedesca con la riunificazione tedesca del 3 ottobre 1990' },
    ],
  },

  // 9. COMINTERN -> COMINFORM
  {
    id: 'cominform',
    acronym: 'COMINFORM',
    name: 'Comintern / Cominform (Internazionale Comunista)',
    officialName: 'Internazionale Comunista (1919–43) → Ufficio d’Informazione dei Partiti Comunisti (1947–56)',
    category: 'security',
    categoryLabel: 'Blocco Sovietico',
    accentColor: '#b91c1c',
    headquarters: 'Mosca (1936–43) → Belgrado (1947–48) → Bucarest (dal 1948)',
    foundedDate: '1919 (Comintern) · 27 Settembre 1947 (Cominform)',
    treaty: 'Statuto Comintern · Risoluzione di Szklarska Poręba (27 Settembre 1947)',
    keyFigures: 'Georgi Dimitrov · Andrej Ždanov · Palmiro Togliatti · Maurice Thorez · Josip Broz Tito (fino al giu 1948)',
    mission:
      'Coordinamento ideologico e politico dei partiti comunisti: dal Fronte Popolare antifascista (1935–43) alla dottrina dei "due campi" di Ždanov nella Guerra Fredda (1947–50).',
    keyArticles: [
      'Dottrina Ždanov (Set 1947): divisione del mondo in "campo imperialista" e "campo democratico antimperialista".',
      'Risoluzione di Bucarest (28 Giu 1948): condanna ed espulsione del Partito Comunista Jugoslavo di Tito (Rottura Tito-Stalin).',
    ],
    organs: [
      { name: 'Comitato Esecutivo Comintern (IKKI, fino al Mag 1943)', role: 'Sciolto da Stalin il 15 maggio 1943 per consolidare la Grande Alleanza con USA e UK.' },
      { name: 'Ufficio d’Informazione (Cominform, dal Set 1947)', role: 'Coordinamento tra URSS, 6 Paesi dell’Est, PCI italiano e PCF francese.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 11,
        status: 'active',
        statusLabel: 'Comintern Attivo',
        phaseTitle: 'Terza Internazionale — Dai Fronti Popolari alla Guerra Patriottica',
        summary:
          'Sotto la guida di Georgi Dimitrov a Mosca, il Comintern coordina i partiti comunisti mondiali, le Brigate Internazionali in Spagna e la svolta del 1941 dopo l’Operazione Barbarossa.',
      },
      {
        fromStep: 12,
        toStep: 19,
        status: 'dissolved',
        statusLabel: 'Comintern Sciolto (Mag 1943)',
        phaseTitle: 'Scioglimento della Terza Internazionale (1943–1947)',
        summary:
          'Il 15 maggio 1943 Stalin scioglie il Comintern per rassicurare gli Alleati occidentali; nel settembre 1947 l’ente rinasce in forma nuova come Cominform.',
      },
      {
        fromStep: 20,
        toStep: 20,
        status: 'active',
        statusLabel: 'Cominform (Sede Belgrado)',
        phaseTitle: 'Conferenza di Szklarska Poręba & Dottrina dei Due Campi',
        summary:
          'Fondato nel settembre 1947 in Polonia con sede iniziale a Belgrado; riunisce l’URSS, i partiti dell’Europa orientale (inclusa la Jugoslavia) oltre a PCI e PCF.',
      },
      {
        fromStep: 21,
        toStep: 29,
        status: 'crisis',
        statusLabel: 'Cominform · Rottura Tito',
        phaseTitle: 'Espulsione della Jugoslavia (28 Giu 1948) & Sede a Bucarest',
        summary:
          'Il 28 giugno 1948 il Cominform condanna ed espelle la Jugoslavia di Tito, spostando la sede a Bucarest e avviando le epurazioni contro il "titoismo" nell’Est europeo (fino al XIX Congresso PCUS dell’ottobre 1952 e al processo Slánský del novembre 1952).',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'crisis',
        statusLabel: 'Cominform · Post-Stalin & Epurazione Berija',
        phaseTitle: 'Transizione Post-Stalin (Mar 1953), Caduta di Berija & Scisma con Tito Ancora Aperto',
        summary:
          'Con la scomparsa di Stalin (5 mar 1953) il blocco sovietico entra nella direzione collegiale Malenkov–Chruščëv–Molotov: cade l’affare dei medici al Cremlino, ma dopo la rivolta del 17 giugno nella RDT Lavrentij Berija viene arrestato (26 giu) e fucilato (dic 1953). La rottura tra Cominform e Jugoslavia permane sino al 1955.',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'crisis',
        statusLabel: 'Cominform · Vigilia Distensione & Pre-Varsavia',
        phaseTitle: 'Diplomazia di Ginevra (1954), Attività PCI–PCF & Scisma con Tito Ancora Aperto',
        summary:
          'Nel 1954 il Cominform coordina le campagne dei partiti comunisti contro il riarmo tedesco e gli Accordi di Parigi, sostenendo la diplomazia sovietica e cinese a Ginevra. La riconciliazione con Belgrado e la nascita del Patto di Varsavia avverranno solo nel maggio 1955.',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'crisis',
        statusLabel: 'Cominform · Dichiarazione di Belgrado (2 Giu 1955)',
        phaseTitle: 'Visita di Chruščëv–Bulganin a Tito (Dichiarazione di Belgrado 2 Giu 1955) — Cominform ancora Formalmente Esistente',
        summary:
          'Il 2 giugno 1955 Chruščëv e Bulganin firmano a Belgrado con Tito la riconciliazione statale e ideologica ("vie nazionali al socialismo"), svuotando politicamente il Cominform (la Jugoslavia non vi rientra e il Cominform verrà formalmente sciolto solo nell’aprile 1956).',
      },
      {
        fromStep: 33,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Sciolto (17 Apr 1956)',
        phaseTitle: 'Scioglimento Ufficiale del Cominform (17 Aprile 1956 — Dopo il XX Congresso PCUS)',
        summary:
          'Sulla scia del XX Congresso del PCUS (25 febbraio 1956, rapporto segreto di Chruščëv contro i crimini di Stalin) e del riavvicinamento con la Jugoslavia di Tito, il 17 aprile 1956 i partiti membri annunciano ufficialmente lo scioglimento del Cominform (Ufficio d’Informazione dei Partiti Comunisti e Operai) e la chiusura del periodico di Bucarest.',
      },
    ],
    milestones: [
      { step: 12, dateLabel: '15 Mag 1943', title: 'Scioglimento del Comintern', detail: 'Mosca chiude la Terza Internazionale per facilitare l’alleanza con Roosevelt e Churchill.' },
      { step: 20, dateLabel: '27 Set 1947', title: 'Fondazione del Cominform', detail: 'Istituito in Slesia su iniziativa di Ždanov con sede a Belgrado.' },
      { step: 21, dateLabel: '28 Giu 1948', title: 'Rottura Tito-Stalin', detail: 'La Jugoslavia viene espulsa dal Cominform; la sede si trasferisce a Bucarest.' },
      { step: 33, dateLabel: '17 Apr 1956', title: 'Scioglimento del Cominform', detail: 'Dopo il XX Congresso del PCUS (febbraio 1956), l’organizzazione viene sciolta definitivamente.' },
    ],
    members: [
      { code: 'SOV', role: 'Fondatore', joinStep: 0 },
      { code: 'MON', role: 'Membro', joinStep: 0, leaveStep: 12 },
      { code: 'TUV', role: 'Membro', joinStep: 0, leaveStep: 12 },
      { code: 'CCP_CHI', label: 'PCC / RPC', role: 'Membro', joinStep: 0, leaveStep: 12 },
      { code: 'POL', role: 'Fondatore', joinStep: 20 },
      { code: 'CZE', role: 'Fondatore', joinStep: 20 },
      { code: 'HUN', role: 'Fondatore', joinStep: 20 },
      { code: 'ROM', role: 'Fondatore', joinStep: 20 },
      { code: 'BUL', role: 'Fondatore', joinStep: 20 },
      { code: 'DFJ', label: 'Jugoslavia (Tito)', role: 'Fondatore', joinStep: 20, leaveStep: 21, exitType: 'Espulso', exitReason: 'Espulsa il 28 giugno 1948 (Rottura Tito-Stalin)' },
      { code: 'FRA', label: 'PCF (Francia)', role: 'Osservatore', joinStep: 20 },
      { code: 'ITA', label: 'PCI (Italia)', role: 'Osservatore', joinStep: 20 },
    ],
  },

  // 10. BRETTON WOODS (FMI / BANCA MONDIALE) & GATT
  {
    id: 'bretton_woods',
    acronym: 'FMI · GATT',
    name: 'Sistema di Bretton Woods (FMI / BIRS) & GATT',
    officialName: 'Fondo Monetario Internazionale · Banca Mondiale · Accordo Generale sulle Tariffe e sul Commercio',
    category: 'regional',
    categoryLabel: 'Economia Globale',
    accentColor: '#14b8a6',
    headquarters: 'Washington, D.C. (FMI/BIRS) · Ginevra (GATT)',
    foundedDate: '22 Lug 1944 (Accordi) · 27 Dic 1945 (FMI) · 30 Ott 1947 (GATT)',
    treaty: 'Accordi di Bretton Woods (Lug 1944) · GATT di Ginevra (30 Ott 1947)',
    keyFigures: 'John Maynard Keynes · Harry Dexter White · Camille Gutt (1° Direttore FMI) · Ivar Rooth (FMI dal 1951)',
    mission:
      'Regime monetario e commerciale multilaterale postbellico basato sulla parità fissa dollaro-oro (35 $/oncia), credito per gli squilibri di bilancia dei pagamenti (FMI), prestiti per la ricostruzione (BIRS) e riduzione dei dazi (GATT).',
    keyArticles: [
      'Gold-Exchange Standard: convertibilità del dollaro USA in oro a 35 $ l’oncia e cambi fissi ma aggiustabili.',
      'Clausola della Nazione Più Favorita (Art. I GATT, 1947): riduzione multilaterale delle barriere tariffarie tra 23 Paesi fondatori.',
    ],
    organs: [
      { name: 'Fondo Monetario Internazionale (FMI)', role: 'Stabilità valutaria e prestiti a breve termine per i conti con l’estero.' },
      { name: 'Banca Internazionale per la Ricostruzione e lo Sviluppo (BIRS)', role: 'Finanziamenti a lungo termine per infrastrutture e ricostruzione.' },
      { name: 'GATT (dal 1° Gen 1948)', role: 'Cicli negoziali tariffari multilaterali di Ginevra (1947), Annecy (1949) e Torquay (1950–51).' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 13,
        status: 'inactive',
        statusLabel: 'Non Istituito',
        phaseTitle: 'Frammentazione Monetaria degli Anni ’30 & Autarchie Belliche',
        summary:
          'Dopo il crollo del Gold Standard negli anni ’30 e la fallita Conferenza di Londra, l’economia mondiale è divisa in blocchi valutari chiusi (sterlina, marco, yen).',
      },
      {
        fromStep: 14,
        toStep: 18,
        status: 'forming',
        statusLabel: 'Accordi Firmati (Lug 1944)',
        phaseTitle: 'Conferenza di Bretton Woods (44 Nazioni) & Ratifiche',
        summary:
          'Nel luglio 1944 nel New Hampshire i delegati di 44 Stati alleati approvano l’architettura FMI e BIRS disegnata da White e Keynes. L’URSS firma i verbali ma non ratifica nel dicembre 1945.',
      },
      {
        fromStep: 19,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attivo (FMI · BIRS · GATT)',
        phaseTitle: 'Operatività FMI/BIRS, GATT, Crisi di Suez (1956) & Convertibilità Esterna Valute Europee (Dic 1958)',
        summary:
          'FMI, Banca Mondiale e GATT coordinano i cambi fissi e il commercio internazionale. Dopo il maxi-pacchetto di sostegno britannico durante Suez (dic 1956), dal 27 dicembre 1958 le principali valute dell’Europa occidentale (tra cui sterlina, marco tedesco e nuovo franco francese) ripristinano la convertibilità esterna prevista dallo statuto di Bretton Woods.',
      },
      {
        fromStep: 72,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attivo · WTO / OMC Operativo (1° Gen 1995) · FMI & Banca Mondiale',
        phaseTitle: 'WTO / OMC Operativo (1° Gen 1995) · Subentro al GATT & Governance Globale Post-Uruguay Round',
        summary:
          'Il 1° gennaio 1995 entra ufficialmente in vigore l’Accordo di Marrakech del 1994: l’Organizzazione Mondiale del Commercio (WTO / OMC) con sede a Ginevra subentra operativamente al GATT con meccanismo vincolante di risoluzione delle controversie commerciali.',
      },
    ],
    milestones: [
      { step: 14, dateLabel: '22 Lug 1944', title: 'Conferenza di Bretton Woods', detail: '44 nazioni firmano gli articoli istitutivi del FMI e della Banca Mondiale.' },
      { step: 19, dateLabel: '30 Ott 1947', title: 'Firma del GATT a Ginevra', detail: '23 Paesi firmano l’Accordo Generale sulle Tariffe (in vigore dal 1° gen 1948).' },
      { step: 25, dateLabel: 'Mar–Lug 1950', title: 'Ritiro Polonia dal FMI · Ingresso Pakistan', detail: 'Consolidamento della separazione economica tra blocchi nella Guerra Fredda.' },
      { step: 29, dateLabel: '13–14 Ago 1952', title: 'Adesione di Giappone e Germania Ovest a FMI e BIRS', detail: 'Dopo il Trattato di San Francisco, Giappone e RFT entrano a pieno titolo nelle istituzioni di Bretton Woods.' },
      { step: 31, dateLabel: '31 Dic 1954', title: 'Uscita Cecoslovacchia da FMI e BIRS', detail: 'A decorrere dal 31 dicembre 1954 la Cecoslovacchia cessa di essere membro delle istituzioni di Bretton Woods.' },
      { step: 71, dateLabel: '15 Apr 1994', title: 'Firma Accordo di Marrakech (Pre-OMC · Operativo 1° Gen 1995)', detail: 'Si chiude l’Uruguay Round del GATT con la firma dell’Accordo di Marrakech istitutivo dell’Organizzazione Mondiale del Commercio (OMC/WTO); fino al 31 dic 1994 resta vigente il solo GATT (OMC operativa dal 1° gen 1995).' },
      { step: 72, dateLabel: '1° Gen 1995', title: 'Entrata in Vigore Operativa del WTO / OMC', detail: 'L’Organizzazione Mondiale del Commercio (WTO / OMC) sostituisce operativamente il GATT come istituzione permanente del commercio globale.' },
    ],
    members: [
      { code: 'USA', role: 'Fondatore', joinStep: 14 },
      { code: 'UK', role: 'Fondatore', joinStep: 14 },
      { code: 'FRA', role: 'Fondatore', joinStep: 14 },
      { code: 'CAN', role: 'Fondatore', joinStep: 14 },
      { code: 'CHI', role: 'Fondatore', joinStep: 14 },
      { code: 'BEL', role: 'Fondatore', joinStep: 14 },
      { code: 'HOL', role: 'Fondatore', joinStep: 14 },
      { code: 'LUX', role: 'Fondatore', joinStep: 14 },
      { code: 'NOR', role: 'Fondatore', joinStep: 14 },
      { code: 'IND', role: 'Fondatore', joinStep: 19 },
      { code: 'RAJ', role: 'Fondatore', joinStep: 14, leaveStep: 19 },
      { code: 'AST', role: 'Membro', joinStep: 19 },
      { code: 'NZL', label: 'GATT', role: 'Membro', joinStep: 20 },
      { code: 'SAF', role: 'Fondatore', joinStep: 14 },
      { code: 'BRA', role: 'Fondatore', joinStep: 14 },
      { code: 'MEX', role: 'Fondatore', joinStep: 14 },
      { code: 'ITA', role: 'Membro', joinStep: 19 },
      { code: 'TUR', role: 'Membro', joinStep: 19 },
      { code: 'POL', role: 'Fondatore', joinStep: 14, leaveStep: 25, exitType: 'Uscito', exitReason: 'Ritiro dal FMI nel marzo 1950' },
      { code: 'CZE', role: 'Fondatore', joinStep: 14, leaveStep: 31, exitType: 'Espulso', exitReason: 'Cessazione partecipazione Cecoslovacchia da FMI e BIRS (31 dicembre 1954)' },
      { code: 'DFJ', role: 'Fondatore', joinStep: 14 },
      { code: 'PAK', role: 'Membro', joinStep: 25 },
      { code: 'CEY', role: 'Membro', joinStep: 26 },
      { code: 'BRD', role: 'Membro', joinStep: 29 },
      { code: 'JAP', role: 'Membro', joinStep: 29 },
    ],
  },

  // 11. LEGA ARABA
  {
    id: 'lega_araba',
    acronym: 'LEGA ARABA',
    name: 'Lega degli Stati Arabi',
    officialName: 'Gāmiʿat ad-Duwal al-ʿArabiyya / League of Arab States',
    category: 'regional',
    categoryLabel: 'Organizzazione Regionale',
    accentColor: '#22c55e',
    headquarters: 'Il Cairo',
    foundedDate: '22 Marzo 1945',
    treaty: 'Patto del Cairo (22 Marzo 1945) · Protocollo di Alessandria (7 Ottobre 1944)',
    keyFigures: 'Abdul Rahman Azzam Pasha (1° Segretario Gen. 1945–52) · Abdel Khalek Hassouna (dal Set 1952) · Re Farouk I / Gen. Naguib',
    mission:
      'Coordinamento politico, indipendenza degli Stati arabi, opposizione alla spartizione della Palestina e difesa comune inter-araba (Trattato di Difesa Comune del giu 1950).',
    keyArticles: [
      'Patto del Cairo (1945): riconoscimento della sovranità paritaria dei sette Stati fondatori e allegato speciale sulla Palestina.',
      'Patto di Sicurezza Collettiva Araba (17 Giugno 1950): coordinamento militare e clausola di mutua assistenza.',
    ],
    organs: [
      { name: 'Consiglio della Lega', role: 'Riunione dei Capi di Stato o Ministri degli Esteri al Cairo.' },
      { name: 'Segretariato Generale', role: 'Guidato da Azzam Pasha (1945–52) e dal settembre 1952 da Abdel Khalek Hassouna con sede al Cairo.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 16,
        status: 'inactive',
        statusLabel: 'Pre-Fondazione',
        phaseTitle: 'Protocollo di Alessandria (Ott 1944)',
        summary:
          'Prima del marzo 1945 non è ancora istituita la Lega Araba; nell’ottobre 1944 i governi arabi firmano il Protocollo preparatorio di Alessandria.',
      },
      {
        fromStep: 17,
        toStep: 21,
        status: 'active',
        statusLabel: 'Attiva (7 Fondatori)',
        phaseTitle: 'Patto del Cairo (Mar 1945) → Rifiuto Risoluzione 181 & Guerra 1948',
        summary:
          'Fondata il 22 marzo 1945 da Egitto, Iraq, Siria, Libano, Transgiordania, Arabia Saudita e Yemen. Nel maggio 1948 gli eserciti della Lega intervengono contro la nascita di Israele.',
      },
      {
        fromStep: 22,
        toStep: 29,
        status: 'active',
        statusLabel: 'Attiva · Rivoluzione Egiziana & Re Hussein',
        phaseTitle: 'Armistizi di Rodi (1949), Crisi di Suez (1951), Rivoluzione degli Ufficiali Liberi al Cairo (Lug 1952) & Re Hussein in Giordania (Ago 1952)',
        summary:
          'Dopo gli armistizi del 1949 la Lega sostiene il Governo di Tutto-Palestina a Gaza (`APG`). Nel luglio 1952 il Movimento degli Ufficiali Liberi (Naguib e Nasser) rovescia Re Farouk in Egitto (sale al trono il piccolo Re Fuad II sotto Consiglio di Reggenza, restando formalmente Regno d’Egitto fino al giu 1953); l’11 agosto 1952 Re Hussein succede a Re Talal in Giordania e a settembre Abdel Khalek Hassouna diventa 2° Segretario Generale della Lega.',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attiva · Repubblica d’Egitto & Ingresso Libia',
        phaseTitle: 'Ammissione del Regno Unito di Libia (28 Mar 1953) & Proclamazione della Repubblica d’Egitto al Cairo (18 Giu 1953)',
        summary:
          'Il 28 marzo 1953 il Regno Unito di Libia (`LBY`) entra ufficialmente nella Lega Araba quale ottavo Stato membro. Il 18 giugno 1953 il Consiglio del Comando della Rivoluzione al Cairo depone Re Fuad II e proclama la Repubblica d’Egitto (Muhammad Naguib primo Presidente e Primo Ministro, Gamal Abdel Nasser Vice Primo Ministro). Sul confine giordano-israeliano cresce la tensione (incidente di Qibya, ott 1953).',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attiva · Accordo Suez 1954 & Guerra d’Algeria',
        phaseTitle: 'Accordo Anglo-Egiziano sul Canale di Suez (19 Ott 1954), Leadership Nasser & Sostegno alla Causa Algerina',
        summary:
          'Il 19 ottobre 1954 il Primo Ministro egiziano Gamal Abdel Nasser sigla con Londra lo storico Accordo per lo sgombero della base militare del Canale di Suez entro 20 mesi, consolidando la guida al Cairo dopo la rimozione di Naguib (14 nov 1954). Da novembre 1954 il Cairo e la Lega sostengono politicamente il neonato FLN algerino.',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'crisis',
        statusLabel: 'Frattura · Patto di Baghdad vs Asse Cairo–Damasco',
        phaseTitle: 'Rottura sul Patto di Baghdad (24 Feb 1955), Bandung, Armi Ceche al Cairo (Set) & Guerra d’Algeria (1955)',
        summary:
          'La Lega Araba è divisa tra l’Iraq hashemita (co-fondatore del filo-occidentale Patto di Baghdad il 24 feb 1955) e il blocco guidato dall’Egitto di Nasser (protagonista a Bandung in aprile e artefice dello storico accordo sugli armamenti con la Cecoslovacchia/URSS nel settembre 1955). Il Cairo sostiene intanto il Nord Costantinese algerino e l’indipendenza sudanese del 1° gen 1956.',
      },
      {
        fromStep: 33,
        toStep: 33,
        status: 'active',
        statusLabel: 'Attiva · 9 Membri (Sudan) & Crisi di Suez',
        phaseTitle: 'Ammissione del Sudan (19 Gen 1956), Nazionalizzazione & Crisi di Suez (Lug–Dic 1956)',
        summary:
          'Il 19 gennaio 1956 la neo-indipendente Repubblica del Sudan (`SUD`) entra come nono Stato membro della Lega Araba (Marocco e Tunisia vi aderiranno solo nel 1958). Dopo la nazionalizzazione del Canale di Suez (26 lug) e l’attacco israelo-anglo-francese (ott–nov), al vertice di Beirut di novembre gli Stati arabi esprimono solidarietà all’Egitto di Nasser, mentre la Striscia di Gaza (`APG`) e il Sinai restano occupati da Israele al 31 dic 1956.',
      },
      {
        fromStep: 34,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attiva · 9 Membri (Sinai & Gaza Liberati · NO RAU fino Feb 1958)',
        phaseTitle: 'Ritiro Israeliano da Gaza e Sinai (Mar 1957) & Riapertura del Canale di Suez (Apr 1957)',
        summary:
          'Tra il 6 e l’8 marzo 1957 Israele completa lo sgombero della Striscia di Gaza (`APG`) e del Sinai (`EGY`) sotto vigilanza UNEF, e in aprile l’Egitto di Nasser riapre il Canale di Suez; la Lega Araba rimane a 9 membri al 31 dic 1957 (Marocco e Tunisia aderiranno nell’ottobre 1958; nessuna Repubblica Araba Unita fino al feb 1958).',
      },
      {
        fromStep: 35,
        toStep: 37,
        status: 'active',
        statusLabel: 'Attiva · 10 Stati (RAU Unificata, Marocco & Tunisia 1° Ott 1958)',
        phaseTitle: 'Nascita della RAU (Feb 1958), Rivoluzione Irachena (14 Lug) & Ingresso di Marocco e Tunisia (1° Ott 1958)',
        summary:
          'Con la fusione di Egitto e Siria nella Repubblica Araba Unita (`UAR`, 22 feb 1958) e l’adesione di Marocco (`MAR`) e Tunisia (`TUN`) il 1° ottobre 1958, la Lega Araba abbraccia dal Maghreb al Mashreq (10 Stati membri attivi al 31 dic 1958, incluso il nuovo regime repubblicano iracheno di Qasim dal 14 luglio 1958).',
      },
      {
        fromStep: 38,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attiva · 12 Stati (Ingresso Kuwait 20 Lug & Riammissione Siria Ott 1961)',
        phaseTitle: 'Adesione del Kuwait (20 Lug 1961 · Forza Araba) & Secessione Siriana dalla RAU (28 Set / Ott 1961)',
        summary:
          'Il 20 luglio 1961 il neo-indipendente Stato del Kuwait (`KWT`) entra nella Lega Araba ottenendo il dispiegamento di una forza araba a protezione contro le rivendicazioni irachene di Qasim (che boicotta la seduta). Dopo il golpe di Damasco del 28 settembre 1961, la Repubblica Araba Siriana (`SYR`) rioccupa il proprio seggio separato accanto alla `UAR` (Egitto).',
      },
      {
        fromStep: 39,
        toStep: 39,
        status: 'active',
        statusLabel: 'Attiva · 13 Stati (Ingresso Algeria `DZA` · Seggio `YAR`)',
        phaseTitle: 'Adesione dell’Algeria Indipendente (16 Ago 1962) & Guerra Civile dello Yemen (YAR vs. Arabia Saudita)',
        summary:
          'Il 16 agosto 1962 la Repubblica di Algeria (`DZA`) diviene il tredicesimo Stato membro della Lega Araba. Dal 26–27 settembre 1962 la guerra civile nello Yemen del Nord spacca il mondo arabo tra l’intervento militare della RAU a fianco della Repubblica (`YAR`) e il sostegno dell’Arabia Saudita ai monarchici.',
      },
      {
        fromStep: 40,
        toStep: 43,
        status: 'active',
        statusLabel: 'Attiva · 13 Stati (Golpe Ba’ath Iraq & Siria · Guerra Yemen)',
        phaseTitle: 'Rivoluzioni Ba’ath in Iraq (8 Feb) e Siria (8 Mar 1963) · Colloqui Unione Tripartita & Guerra dello Yemen',
        summary:
          'Nel 1963 i colpi di Stato baathisti in Iraq (`IRQ`, 8 feb) e Siria (`SYR`, 8 mar) aprono i falliti negoziati per una federazione tripartita con la RAU (Egitto) mentre i tre Paesi adottano la bandiera rossa-bianca-nera a tre stelle verdi. Prosegue la guerra civile nello Yemen con oltre 30.000 soldati egiziani a sostegno della `YAR`.',
      },
      {
        fromStep: 44,
        toStep: 45,
        status: 'active',
        statusLabel: 'Attiva · 14 Stati (Vertice di Khartoum · Yemen del Sud `YMD`)',
        phaseTitle: 'Vertice di Khartoum (29 Ago – 1° Set 1967 · «Tre No») & Adesione dello Yemen del Sud (`YMD`, 12 Dic)',
        summary:
          'Dopo la disfatta della Guerra dei Sei Giorni (5–10 giu 1967), il Vertice della Lega Araba di Khartoum (29 ago – 1° set) approva la risoluzione dei «Tre No» (nessuna pace, nessun riconoscimento, nessun negoziato con Israele) e avvia aiuti finanziari arabi a RAU e Giordania. Il 12 dicembre 1967 la neo-indipendente Repubblica Popolare dello Yemen Meridionale (`YMD`) aderisce come 14° membro.',
      },
      {
        fromStep: 46,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attiva · 14 Stati (Guerra d’Attrito Suez · Repubbliche `SUD`/`LBY` & Accordo del Cairo `LEB`)',
        phaseTitle: 'Guerra d’Attrito (`UAR`), Rivoluzioni in Sudan (`SUD`) e Libia (`LBY`), Accordo del Cairo (3 Nov) & Vertice di Rabat (Dic 1969)',
        summary:
          'Nel 1969 i colpi di Stato rivoluzionari in Sudan (Nimeiry, 25 mag) e Libia (Gheddafi, 1° set) spostano gli equilibri panarabi verso Nasser durante la Guerra d’Attrito su Suez (8 mar+); il 3 novembre il Cairo media l’Accordo tra `LEB` e OLP sul «Fatahland», seguito dal Vertice Arabo di Rabat (21–23 dic 1969).',
      },
      {
        fromStep: 47,
        toStep: 47,
        status: 'active',
        statusLabel: 'Attiva · 14 Stati (Settembre Nero JOR · Morte di Nasser 28 Set · Sadat & Assad · PDRY)',
        phaseTitle: 'Vertice del Cairo su Settembre Nero & Scomparsa di Nasser (28 Set) · Ascesa di Sadat (UAR) e Hafez al-Assad (SYR)',
        summary:
          'Nel settembre 1970 la Lega Araba media al Vertice del Cairo la tregua fra Re Hussein di Giordania e Yasser Arafat (OLP) dopo Settembre Nero; il 28 settembre muore Gamal Abdel Nasser, sostituito alla guida della RAU da Anwar al-Sadat (15 ott), mentre in Siria Hafez al-Assad assume il potere (13 nov), nello Yemen del Nord finisce la guerra civile (YAR) e ad Aden nasce la PDRY (30 nov). L’Oman aderirà solo nel 1971.',
      },
      {
        fromStep: 48,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · 18 Stati (+BHR, +QAT, +OMN, +ARE · Egitto Ridenominato EGY)',
        phaseTitle: 'Allargamento del Golfo 1971 (+Bahrein, +Qatar, +Oman, +EAU) · Repubblica Araba d’Egitto (2 Set) & Crisi Giordano–OLP',
        summary:
          'Nel 1971 la Lega Araba si espande a 18 Stati membri ammettendo Bahrein (BHR, 11 set), Qatar (QAT, 11 set), Oman (OMN, 29 set) ed Emirati Arabi Uniti (ARE, 6 dic; Ras al-Khaimah resta ancora separato al 31 dic). Il 2 settembre l’Egitto riassume il nome di Repubblica Araba d’Egitto (EGY), mentre in luglio l’Esercito Giordano espelle definitivamente le milizie OLP da Ajloun–Jerash provocando tensioni diplomatiche interarabe.',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · 18 Stati (Ras al-Khaimah in EAU 10 Feb · Bandiere FAR EGY/SYR/LBY · Espulsione Tecnici URSS da EGY)',
        phaseTitle: 'Unificazione Completa EAU con Ras al-Khaimah (10 Feb 1972) · Emblema FAR & Ritiro Consiglieri URSS dall’Egitto (Lug)',
        summary:
          'Nel 1972 la Lega Araba mantiene i 18 Stati membri: Ras al-Khaimah aderisce agli Emirati Arabi Uniti (10 feb) completando i 7 emirati membri, mentre Egitto (EGY), Siria (SYR) e Libia (LBY) adottano dal 1° gennaio la bandiera federale della FAR con il Falco dei Quraish e in luglio il Presidente egiziano Sadat espelle i consiglieri militari sovietici.',
      },
      {
        fromStep: 50,
        toStep: 53,
        status: 'active',
        statusLabel: 'Attiva · 19 Stati (+Mauritania 26 Nov 1973 · Guerra del Kippur Ott 1973 & Vertice Algeri OLP)',
        phaseTitle: 'Guerra del Kippur (6–25 Ott 1973), Vertice di Algeri (OLP Unico Rappresentante) & Ingresso Mauritania (26 Nov)',
        summary:
          'Durante la Guerra del Kippur (6–25 ott 1973) la Lega Araba coordina il sostegno politico ed economico a Egitto e Siria e l’arma petrolifera OAPEC. Al VI Vertice di Algeri (26–28 nov 1973) i leader arabi riconoscono l’OLP come unico rappresentante legittimo del popolo palestinese e ammettono la Mauritania (MRT, 26 nov) come 19° Stato membro.',
      },
      {
        fromStep: 54,
        toStep: 54,
        status: 'active',
        statusLabel: 'Attiva · Ingresso Gibuti (4 Set 1977) · Frattura Vertice di Tripoli dopo Visita Sadat a Gerusalemme (Nov–Dic 1977)',
        phaseTitle: 'Adesione di Gibuti (4 Set 1977) & Crisi Interaraba dopo il Viaggio di Sadat a Gerusalemme',
        summary:
          "Il 4 settembre 1977 la neo-indipendente Repubblica di Gibuti (`DJI`) aderisce alla Lega Araba. In novembre–dicembre 1977 lo storico viaggio di Anwar al-Sadat a Gerusalemme (19–21 nov) spacca il mondo arabo: al Vertice di Tripoli (2–5 dic 1977) Libia, Siria, Iraq, Algeria, Yemen del Sud e OLP formano il Fronte della Fermezza, portando alla rottura diplomatica con Il Cairo.",
      },
      {
        fromStep: 55,
        toStep: 55,
        status: 'active',
        statusLabel: 'Attiva · Vertice di Baghdad contro Camp David (2–5 Nov 1978 · Egitto Ancora Membro Fino al Mar 1979)',
        phaseTitle: 'IX Vertice di Baghdad contro gli Accordi di Camp David (Novembre 1978 · Pre-Sospensione EGY Mar 1979)',
        summary:
          "Al IX Vertice della Lega Araba tenutosi a Baghdad (2–5 novembre 1978) dopo gli Accordi di Camp David del 17 settembre, gli Stati arabi condannano duramente l'accordo separato egiziano-israeliano e preparano le sanzioni e il trasferimento della sede da Il Cairo a Tunisi (la sospensione formale dell'Egitto scatterà però solo il 31 marzo 1979 dopo il Trattato di pace).",
      },
      {
        fromStep: 56,
        toStep: 64,
        status: 'active',
        statusLabel: 'Attiva · Egitto Sospeso (31 Mar 1979) · Sede Trasferita da Il Cairo a Tunisi',
        phaseTitle: 'Sospensione dell’Egitto (31 Mar 1979) & Trasferimento della Sede da Il Cairo a Tunisi',
        summary:
          "In risposta al Trattato di Pace Egiziano-Israeliano firmato a Washington il 26 marzo 1979, il 31 marzo 1979 il Consiglio dei Ministri della Lega Araba sospende l'adesione dell'Egitto (`EGY`), decreta il boicottaggio diplomatico del Cairo e trasferisce il quartier generale permanente a Tunisi.",
      },
      {
        fromStep: 65,
        toStep: 65,
        status: 'active',
        statusLabel: 'Attiva · Disimpegno Giordano (31 Lug) · Stato di Palestina (`PSE_1988` · 15 Nov) · Cessate il Fuoco Golfo · Crisi Libano',
        phaseTitle: 'Disimpegno Giordano dalla Cisgiordania, Proclamazione Stato di Palestina (15 Nov 1988) & Fine Guerra Iran–Iraq',
        summary:
          'Nel 1988 la Giordania recede formalmente dalle pretese sulla Cisgiordania (31 lug) a favore dell’OLP e il 15 novembre ad Algeri viene proclamato simbolicamente lo Stato di Palestina (`PSE_1988`), subito riconosciuto dal mondo arabo (l’Egitto resta formalmente sospeso fino al rientro del 1989). La Lega saluta il cessate il fuoco nel Golfo (20 ago) mentre il Libano si spacca nei governi rivali di Michel Aoun e Selim Hoss (set 1988).',
      },
      {
        fromStep: 66,
        toStep: 66,
        status: 'active',
        statusLabel: 'Attiva · Rientro Egitto (23 Mag 1989) · Accordo di Ta’if sul Libano (22 Ott) · Sede ancora a Tunisi',
        phaseTitle: 'Vertice di Casablanca (Riammissione Egitto), Accordo di Ta’if & Consenso Arabo sulla Palestina',
        summary:
          'Al Vertice straordinario di Casablanca (23–26 maggio 1989) l’Egitto (`EGY`) viene riammesso nella Lega Araba dopo dieci anni di sospensione (la sede torna al Cairo solo nel 1990). In ottobre il Comitato Tripartito Arabo media lo storico Accordo di Ta’if per riformare il Libano e porre fine alla guerra civile, mentre i leader arabi sostengono la Prima Intifada.',
      },
      {
        fromStep: 67,
        toStep: 67,
        status: 'active',
        statusLabel: 'Attiva · Sede Tornata al Cairo (Ott 1990) · Yemen Unificato (YEM) · Spaccatura sul Kuwait',
        phaseTitle: 'Ritorno al Cairo, Riunificazione dello Yemen & Frattura Araba sull’Invasione del Kuwait (Ago 1990)',
        summary:
          'Il 22 maggio 1990 YAR e YMD si fondono nel seggio unificato della Repubblica dello Yemen (YEM). A seguito dell’invasione irachena del Kuwait (2 ago), il Vertice d’emergenza del Cairo (10 ago) spacca il mondo arabo tra maggioranza anti-Baghdad (Egitto, Siria, Arabia Saudita, Golfo) e oppositori/astenuti (Iraq, Giordania, Yemen, OLP, Sudan, Libia); ad ottobre il quartier generale rientra ufficialmente al Cairo.',
      },
      {
        fromStep: 68,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · Post-Guerra del Golfo · Conferenza di Madrid (30 Ott 1991)',
        phaseTitle: 'Liberazione del Kuwait & Conferenza di Pace di Madrid (1991)',
        summary:
          'Dopo la liberazione del Kuwait (26–27 feb 1991), diversi Stati arabi partecipano il 30 ottobre 1991 alla Conferenza di Pace di Madrid sul Medio Oriente mentre il Libano firma il Trattato di Fratellanza con la Siria (22 mag).',
      },
    ],
    milestones: [
      { step: 17, dateLabel: '22 Mar 1945', title: 'Firma del Patto del Cairo', detail: 'Istituita formalmente la Lega Araba tra Egitto, Iraq, Siria, Libano, Transgiordania, Arabia Saudita e Yemen.' },
      { step: 21, dateLabel: '15 Mag 1948', title: 'Intervento in Palestina', detail: 'I paesi della Lega Araba avviano le operazioni militari alla scadenza del Mandato Britannico.' },
      { step: 25, dateLabel: 'Apr–Giu 1950', title: 'Crisi Cisgiordania & Patto di Difesa', detail: 'Tensione sull’annessione giordana della Cisgiordania e firma del Trattato di Difesa Comune.' },
      { step: 29, dateLabel: '23 Lug & 11 Ago 1952', title: 'Rivoluzione degli Ufficiali Liberi in Egitto & Re Hussein in Giordania', detail: 'Abdicazione di Re Farouk in favore di Fuad II sotto tutela militare al Cairo; ascesa di Re Hussein ad Amman.' },
      { step: 30, dateLabel: '28 Mar & 18 Giu 1953', title: 'Libia nella Lega Araba & Repubblica d’Egitto', detail: 'Ammissione del Regno Unito di Libia (LBY); proclamazione della Repubblica d’Egitto con Naguib Presidente e Nasser Vice PM.' },
      { step: 31, dateLabel: '19 Ott & 1° Nov 1954', title: 'Accordo di Suez & Toussaint Rouge', detail: 'Firmato l’accordo di evacuazione britannica da Suez; dal Cairo appoggio al neonato FLN algerino.' },
      { step: 32, dateLabel: '24 Feb & 27 Set 1955', title: 'Patto di Baghdad Iracheno & Accordo Armamenti Egitto', detail: 'Baghdad rompe l’isolamento filo-egiziano firmando con la Turchia; Nasser ottiene armamenti cecoslovacco-sovietici.' },
      { step: 33, dateLabel: '19 Gen & Nov 1956', title: 'Ingresso del Sudan & Vertice di Beirut su Suez', detail: 'La Repubblica del Sudan diviene il 9° membro della Lega; solidarietà panaraba con il Cairo durante la Guerra di Suez (Gaza ancora occupata da ISR).' },
      { step: 35, dateLabel: '22 Feb & 1° Ott 1958', title: 'Seggio RAU & Ingresso di Marocco e Tunisia', detail: 'Egitto e Siria fondono i seggi nella Repubblica Araba Unita (UAR); Marocco e Tunisia diventano nuovi Stati membri della Lega Araba.' },
      { step: 44, dateLabel: '29 Ago & 12 Dic 1967', title: 'Vertice di Khartoum & Ingresso Yemen del Sud (`YMD`)', detail: 'Risoluzione dei «Tre No» dopo la Guerra dei Sei Giorni e adesione dello Yemen Meridionale (`YMD`) come 14° membro della Lega.' },
      { step: 56, dateLabel: '31 Mar 1979', title: 'Sospensione dell’Egitto (`EGY`) & Sede Spostata a Tunisi', detail: 'Dopo il Trattato di Pace del 26 marzo con Israele, la Lega Araba sospende l’Egitto e sposta il quartier generale da Il Cairo a Tunisi (1979–1990).' },
      { step: 65, dateLabel: '31 Lug & 15 Nov 1988', title: 'Disimpegno Giordano, Stato di Palestina (`PSE_1988`) & Crisi Aoun/Hoss', detail: 'Amman rinuncia alla Cisgiordania; l’OLP proclama ad Algeri lo Stato di Palestina sostenuto dalla Lega Araba, mentre in Libano nasce il governo duale.' },
      { step: 66, dateLabel: '23 Mag & 22 Ott 1989', title: 'Rientro dell’Egitto (Casablanca) & Accordo di Ta’if (Libano)', detail: 'Riammissione formale dell’Egitto dopo 10 anni (sede resta a Tunisi fino al 1990) e firma della Carta di Riconciliazione Nazionale libanese a Ta’if.' },
      { step: 67, dateLabel: '22 Mag, 10 Ago & Ott 1990', title: 'Yemen Unificato, Crisi del Kuwait & Ritorno della Sede al Cairo', detail: 'Seggio unico per la Repubblica dello Yemen (`YEM`); spaccatura araba sull’annessione irachena del Kuwait; sede centrale riportata da Tunisi al Cairo.' },
    ],
    members: [
      { code: 'EGY', role: 'Fondatore', joinStep: 17, leaveStep: 35, exitReason: 'Fusione nella Repubblica Araba Unita (RAU, 22 feb 1958)' },
      { code: 'EGY', label: 'Egitto (Post-RAU · Sospeso 1979 · Riammesso 23 Mag 1989)', role: 'Fondatore', joinStep: 48, leaveStep: 56, rejoinStep: 66, exitType: 'Sospeso / Occupato', exitReason: 'Sospensione dell’Egitto dalla Lega Araba il 31 marzo 1979 dopo il Trattato di Pace Egiziano-Israeliano; riammesso al Vertice di Casablanca il 23 maggio 1989' },
      { code: 'IRQ', role: 'Fondatore', joinStep: 17 },
      { code: 'SYR', label: 'Siria', role: 'Fondatore', joinStep: 17, leaveStep: 35, exitReason: 'Fusione nella Repubblica Araba Unita (RAU, 22 feb 1958)' },
      { code: 'LEB', label: 'Libano', role: 'Fondatore', joinStep: 17 },
      { code: 'JOR', label: 'Giordania', role: 'Fondatore', joinStep: 17 },
      { code: 'SAU', role: 'Fondatore', joinStep: 17 },
      { code: 'YEM', role: 'Fondatore', joinStep: 17, leaveStep: 39, exitReason: 'Proclamazione della Repubblica Araba dello Yemen (YAR, 26–27 settembre 1962)' },
      { code: 'LBY', label: 'Libia', role: 'Membro', joinStep: 30 },
      { code: 'SUD', label: 'Sudan', role: 'Membro', joinStep: 33 },
      { code: 'UAR', label: 'Repubblica Araba Unita (RAU)', role: 'Fondatore', joinStep: 35, leaveStep: 48 },
      { code: 'MAR', label: 'Marocco', role: 'Membro', joinStep: 35 },
      { code: 'TUN', label: 'Tunisia', role: 'Membro', joinStep: 35 },
      { code: 'KWT', label: 'Kuwait', role: 'Membro', joinStep: 38 },
      { code: 'SYR', label: 'Siria (Riammissione Post-RAU)', role: 'Fondatore', joinStep: 38 },
      { code: 'DZA', label: 'Algeria', role: 'Membro', joinStep: 39 },
      { code: 'YAR', label: 'Yemen del Nord (YAR)', role: 'Membro', joinStep: 39, leaveStep: 67, exitReason: 'Riunificazione nella Repubblica dello Yemen (YEM) il 22 maggio 1990' },
      { code: 'YMD', label: 'Yemen del Sud (YMD)', role: 'Membro', joinStep: 44, leaveStep: 67, exitReason: 'Riunificazione nella Repubblica dello Yemen (YEM) il 22 maggio 1990' },
      { code: 'YEM', label: 'Repubblica dello Yemen (Riunificata 22 Mag 1990)', role: 'Membro', joinStep: 67 },
      { code: 'BHR', label: 'Bahrein (11 Set 1971)', role: 'Membro', joinStep: 48 },
      { code: 'QAT', label: 'Qatar (11 Set 1971)', role: 'Membro', joinStep: 48 },
      { code: 'OMN', label: 'Oman (29 Set 1971)', role: 'Membro', joinStep: 48 },
      { code: 'ARE', label: 'Emirati Arabi Uniti (6 Dic 1971)', role: 'Membro', joinStep: 48 },
      { code: 'MRT', label: 'Mauritania (26 Nov 1973)', role: 'Membro', joinStep: 50 },
      { code: 'DJI', label: 'Gibuti (4 Set 1977)', role: 'Membro', joinStep: 54 },
      { code: 'APG', label: 'Tutto-Palestina', role: 'Osservatore', joinStep: 22, leaveStep: 35, exitReason: 'Assorbita dall’amministrazione RAU a Gaza (1958)' },
    ],
  },

  // 12. OSA / UNIONE PANAMERICANA
  {
    id: 'osa',
    acronym: 'OSA / OAS',
    name: 'OSA · Unione Panamericana',
    officialName: 'Organizzazione degli Stati Americani (OAS / OEA) — Carta di Bogotà 1948',
    category: 'regional',
    categoryLabel: 'Organizzazione Regionale',
    accentColor: '#f59e0b',
    headquarters: 'Washington, D.C.',
    foundedDate: '1890 (Unione Panamericana) · 30 Aprile 1948 (Carta OSA)',
    treaty: 'Atto di Chapultepec (1945) · Trattato di Rio / TIAR (1947) · Carta di Bogotà (30 Apr 1948)',
    keyFigures: 'Alberto Lleras Camargo (1° Segretario Gen. OSA) · George Marshall · Oswaldo Aranha',
    mission:
      'Cooperazione emisferica e sicurezza collettiva delle 21 Repubbliche Americane: dalla neutralità continentale (Dichiarazione di Panama 1939) alla Carta dell’OSA e al Patto di Rio del 1947–48.',
    keyArticles: [
      'Trattato Interamericano di Assistenza Reciproca (TIAR / Rio, 2 Set 1947): difesa collettiva emisferica.',
      'Carta di Bogotà (30 Apr 1948): trasforma l’Unione Panamericana nella moderna Organizzazione degli Stati Americani.',
    ],
    organs: [
      { name: 'Conferenza Interamericana', role: 'Organo supremo delle 21 repubbliche sovrane delle Americhe.' },
      { name: 'Consiglio dell’OSA / Segretariato Panamericano', role: 'Sede permanente a Washington, D.C.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 16,
        status: 'active',
        statusLabel: 'Unione Panamericana',
        phaseTitle: 'Solidarietà Emisferica — Lima (1938), Panama (1939) & Rio (1942)',
        summary:
          'Durante il periodo prebellico e la WWII l’Unione Panamericana coordina la Zona di Sicurezza atlantica (1939) e l’allineamento dei paesi americani dopo Pearl Harbor.',
      },
      {
        fromStep: 17,
        toStep: 20,
        status: 'active',
        statusLabel: 'Patto di Rio (TIAR 1947)',
        phaseTitle: 'Atto di Chapultepec & Trattato di Rio de Janeiro (Set 1947)',
        summary:
          'Con la fine della WWII le repubbliche americane sanciscono il sistema di difesa emisferica reciproca a Petrópolis/Rio (settembre 1947).',
      },
      {
        fromStep: 21,
        toStep: 29,
        status: 'active',
        statusLabel: 'Attiva · Carta OSA (1948–52)',
        phaseTitle: 'Carta di Bogotà (1948), Entrata in Vigore (Dic 1951), Colpo di Stato a Cuba & Rivoluzione Boliviana (1952)',
        summary:
          'Entrata formalmente in vigore il 13 dicembre 1951 tra le 21 repubbliche americane, nel 1952 l’area interamericana è segnata dal colpo di Stato militare di Fulgencio Batista a Cuba (10 mar 1952) e dalla Rivoluzione Nazionale del MNR di Víctor Paz Estenssoro in Bolivia (9–11 apr 1952, nazionalizzazione dello stagno COMIBOL il 31 ott 1952).',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Attiva · Golpe in Colombia & Crisi Emisferica',
        phaseTitle: 'Colpo di Stato in Colombia (13 Giu 1953), Assalto alla Caserma Moncada a Cuba & Riforma Agraria in Bolivia',
        summary:
          'Il 13 giugno 1953 il Generale Gustavo Rojas Pinilla assume il potere in Colombia con il golpe militare sostenuto dai conservatori moderati contro Laureano Gómez durante La Violencia. A Cuba il 26 luglio 1953 Fidel Castro guida l’assalto alla caserma Moncada contro il regime Batista; in Bolivia prosegue la riforma agraria del governo MNR.',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attiva · Caracas 1954 & Golpe Guatemala',
        phaseTitle: 'Dichiarazione di Caracas (Mar 1954), Colpo di Stato in Guatemala (Giu 1954) & Suicidio di Vargas in Brasile (24 Ago 1954)',
        summary:
          'Alla X Conferenza Interamericana di Caracas (marzo 1954) gli USA fanno approvare la risoluzione anticomunista mirata contro il governo Árbenz in Guatemala, rovesciato poi dal golpe dell’Operazione PBSuccess (giu 1954, Col. Carlos Castillo Armas). In Brasile il 24 agosto 1954 il Presidente Getúlio Vargas si suicida al Catete lasciando la guida al Vicepresidente Café Filho.',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'active',
        statusLabel: 'Attiva · Revolución Libertadora (Argentina)',
        phaseTitle: 'Colpo di Stato Militare in Argentina (Revolución Libertadora, Set 1955) & Esilio di Perón',
        summary:
          'Tra il 16 e il 23 settembre 1955 una sollevazione delle Forze Armate argentine ("Revolución Libertadora") rovescia ed esilia il Presidente Juan Domingo Perón; dopo la breve presidenza del gen. Eduardo Lonardi, in novembre il gen. Pedro Eugenio Aramburu instaura il regime militare sciogliendo il Partito Peronista. Prosegue il coordinamento emisferico OSA.',
      },
      {
        fromStep: 33,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attiva · Vertice Panama & Guerriglia Sierra Maestra (Cuba)',
        phaseTitle: 'Dichiarazione di Panama (Lug 1956), Regime Batista & Sbarco del Granma a Cuba (2 Dic 1956)',
        summary:
          'Nel luglio 1956 i Presidenti americani si riuniscono a Città di Panama per il 130° anniversario del Congresso di Bolívar (Pres. Eisenhower USA). In America Latina permangono i regimi militari di Aramburu (Argentina), Rojas Pinilla (Colombia), Pérez Jiménez (Venezuela) e Batista (Cuba), ma il 2 dicembre 1956 lo sbarco del Granma sulla Sierra Maestra apre la rivoluzione cubana.',
      },
      {
        fromStep: 35,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attiva · Baia dei Porci (Apr 1961) & Post-Trujillo (DOM)',
        phaseTitle: 'Svolta Socialista a Cuba (Playa Girón Apr 1961), Alleanza per il Progresso & Caduta Clan Trujillo (DOM)',
        summary:
          'Nel 1961 gli Stati Uniti lanciano l’Alleanza per il Progresso (Punta del Este, ago 1961) mentre la fallita invasione della Baia dei Porci (17–19 apr) accelera la rottura tra Cuba (`CUB`) e Washington prima della sospensione cubana a Punta del Este del gennaio 1962; nella Repubblica Dominicana (`DOM`) l’assassinio di Trujillo (30 mag) apre la transizione verso il Consiglio di Stato.',
      },
      {
        fromStep: 39,
        toStep: 39,
        status: 'active',
        statusLabel: 'Attiva · 20 Membri (Cuba Sospesa 31 Gen · Crisi Missili Ott 1962)',
        phaseTitle: 'Sospensione di Cuba a Punta del Este (31 Gen 1962) & Risoluzione sul Blocco Navale nella Crisi d’Ottobre',
        summary:
          'Il 31 gennaio 1962 la VIII Riunione Consultiva di Punta del Este sospende il governo di Cuba (`CUB`) dall’OSA; il 23 ottobre 1962 il Consiglio dell’OSA approva all’unanimità il sostegno alla «quarantena» navale statunitense durante la Crisi dei Missili di Cuba.',
      },
      {
        fromStep: 40,
        toStep: 40,
        status: 'active',
        statusLabel: 'Attiva · 20 Membri (Cuba Sospesa · Ondata Golpe Militari 1963)',
        phaseTitle: 'Golpe Militari in Guatemala, Ecuador, Rep. Dominicana & Honduras (1963) · Transizione JFK → Lyndon B. Johnson',
        summary:
          'Nel 1963 quattro governi civili dell’emisfero sono rovesciati da giunte militari (Guatemala 30 mar, Ecuador 11 lug, Repubblica Dominicana 25 set, Honduras 3 ott), mettendo alla prova l’Alleanza per il Progresso dopo l’assassinio di John F. Kennedy (22 nov 1963). Cuba (`CUB`) rimane sospesa.',
      },
      {
        fromStep: 41,
        toStep: 41,
        status: 'active',
        statusLabel: 'Attiva · 20 Membri (Sanzioni Cuba Lug 1964 · Crisi Panama & Golpe Brasile/Bolivia)',
        phaseTitle: 'IX Riunione di Washington (26 Lug 1964: Sanzioni Obbligatorie vs Cuba) · Mediazione Panama · Golpe in Brasile & Bolivia',
        summary:
          'Nel 1964 l’OSA media la crisi tra USA e Panama dopo la «Giornata dei Martiri» (9 gen) e alla IX Riunione Consultiva di Washington (26 lug 1964) impone la rottura diplomatica e l’embargo commerciale di massa contro Cuba (`CUB`, unico contrario il Messico `MEX`); intanto Brasile (`BRA`, 31 mar) e Bolivia (`BOL`, 4 nov) passano sotto regimi militari.',
      },
      {
        fromStep: 42,
        toStep: 42,
        status: 'active',
        statusLabel: 'Attiva · 20 Membri (Forza Interamericana IAPF nella Rep. Dominicana · Cuba Sospesa)',
        phaseTitle: 'Creazione Forza Interamericana di Pace (IAPF, Mag 1965) nella Crisi della Repubblica Dominicana',
        summary:
          'Nel maggio 1965, dopo lo scoppio della guerra civile dominicana e l’intervento USA (*Operation Power Pack*, 28 apr), l’OSA istituisce la Forza Interamericana di Pace (`IAPF`, integrata con truppe USA, brasiliane e latinoamericane) dispiegata a Santo Domingo a sostegno della transizione presieduta da Héctor García-Godoy; Cuba (`CUB`) resta sospesa.',
      },
      {
        fromStep: 43,
        toStep: 45,
        status: 'active',
        statusLabel: 'Attiva · 20 Membri (Ritiro Completo USA/IAPF Rep. Dominicana 21 Set 1966)',
        phaseTitle: 'Insediamento Pres. Balaguer (1° Lug) & Evacuazione Completa Forza Interamericana IAPF dalla Rep. Dominicana (21 Set 1966)',
        summary:
          'Dopo le elezioni del 1° giugno 1966 e l’insediamento di Joaquín Balaguer (1° lug), la Forza Interamericana di Pace dell’OSA (`IAPF`) e le truppe statunitensi completano il ritiro totale dalla Repubblica Dominicana entro il 21 settembre 1966. Cuba (`CUB`) resta sospesa.',
      },
      {
        fromStep: 46,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attiva · 20+ Membri (Mediazione OSA nella Guerra del Calcio `SLV` vs `HND`, Lug 1969)',
        phaseTitle: 'Cessate il Fuoco OSA nella Guerra delle 100 Ore tra El Salvador (`SLV`) e Honduras (`HND`, 18 Lug 1969)',
        summary:
          'Scoppiata il 14 luglio 1969 la «Guerra del Calcio» tra El Salvador (`SLV`) e Honduras (`HND`), la XIII Riunione di Consultazione dell’OSA impone il cessate il fuoco del 18 luglio e dispiega osservatori militari per garantire il ritiro salvadoregno di agosto (Cuba resta sospesa).',
      },
      {
        fromStep: 47,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · Elezione Salvador Allende in Cile (3 Nov 1970) & Golpe Banzer in Bolivia (Ago 1971)',
        phaseTitle: 'Insediamento di Salvador Allende a Santiago (3 Nov 1970) · Guyana Repubblica Cooperativa & Sorveglianza Honduras–El Salvador',
        summary:
          'Nel 1970 il quadro interamericano è segnato dall’insediamento democratico di Salvador Allende (Unidad Popular) alla presidenza del Cile (3 nov) e dal passaggio della Guyana a Repubblica Cooperativa (23 feb), mentre proseguono gli osservatori OSA sulla frontiera Honduras–El Salvador e Cuba resta sospesa.',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · Golpe in Ecuador (15 Feb) & Honduras (4 Dic) · Terremoto di Managua (23 Dic 1972)',
        phaseTitle: 'Svolte Militari in Ecuador (Rodríguez Lara) & Honduras (López Arellano) · Sciopero dei Camionisti in Cile & Crisi Managua',
        summary:
          'Nel 1972 l’emisfero registra i colpi di Stato militari in Ecuador (15 feb, Gen. Guillermo Rodríguez Lara) e Honduras (4 dic, Gen. Oswaldo López Arellano), la mobilitazione sociale contro Allende in Cile (sciopero di ottobre) e la catastrofe del terremoto di Managua (23 dic) con soccorsi interamericani nel Nicaragua di Somoza.',
      },
      {
        fromStep: 50,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · Golpe Pinochet in Cile (11 Set 1973) & Bordaberry in Uruguay (27 Giu) · Ecuador OPEC (Nov)',
        phaseTitle: 'Dittature Militari in Uruguay (27 Giu 1973) & Cile (11 Set 1973 · Pinochet) · Cuba Ancora Sospesa',
        summary:
          'Nel 1973 le democrazie del Cono Sud crollano con l’auto-golpe civico-militare di Bordaberry in Uruguay (27 giu) e il colpo di Stato militare del Gen. Augusto Pinochet contro Salvador Allende in Cile (11 set), mentre l’Ecuador entra nell’OPEC (nov), le Bahamas raggiungono l’indipendenza (10 lug, ancora non nell’OSA al 31 dic 1973) e Cuba resta sospesa.',
      },
    ],
    milestones: [
      { step: 2, dateLabel: 'Dic 1938', title: 'Dichiarazione di Lima', detail: 'Conferenza panamericana contro penetrazioni extra-continentali nelle Americhe.' },
      { step: 19, dateLabel: '2 Set 1947', title: 'Trattato di Rio (TIAR)', detail: 'Primo patto regionale di sicurezza collettiva del dopoguerra ai sensi dell’Art. 51 ONU.' },
      { step: 21, dateLabel: '30 Apr 1948', title: 'Carta di Bogotà', detail: 'Nasce formalmente l’Organizzazione degli Stati Americani (OSA / OAS).' },
      { step: 31, dateLabel: 'Mar & Giu 1954', title: 'X Conferenza di Caracas & Golpe Guatemala', detail: 'Risoluzione anticomunista interamericana e successivo rovesciamento del governo Árbenz (PBSuccess).' },
      { step: 32, dateLabel: '16–23 Set 1955', title: 'Revolución Libertadora in Argentina', detail: 'Colpo di Stato militare contro Perón; governo de facto del gen. Aramburu da novembre.' },
      { step: 33, dateLabel: 'Lug & 2 Dic 1956', title: 'Vertice di Panama & Sbarco del Granma (Cuba)', detail: 'Conferenza presidenziale americana a Panama; a Cuba Fidel Castro sbarca con il Granma nella Sierra Maestra.' },
    ],
    members: [
      { code: 'USA', role: 'Fondatore', joinStep: 0 },
      { code: 'MEX', role: 'Fondatore', joinStep: 0 },
      { code: 'BRA', role: 'Fondatore', joinStep: 0 },
      { code: 'ARG', role: 'Fondatore', joinStep: 0 },
      { code: 'CHL', role: 'Fondatore', joinStep: 0 },
      { code: 'COL', role: 'Fondatore', joinStep: 0 },
      { code: 'PRU', role: 'Fondatore', joinStep: 0 },
      { code: 'VEN', role: 'Fondatore', joinStep: 0 },
      { code: 'ECU', role: 'Fondatore', joinStep: 0 },
      { code: 'BOL', role: 'Fondatore', joinStep: 0 },
      { code: 'PAR', role: 'Fondatore', joinStep: 0 },
      { code: 'URY', role: 'Fondatore', joinStep: 0 },
      { code: 'CUB', role: 'Fondatore', joinStep: 0, leaveStep: 39, exitType: 'Sospeso / Occupato', exitReason: 'Sospensione di Cuba alla VIII Conferenza di Punta del Este (31 Gennaio 1962)' },
      { code: 'DOM', role: 'Fondatore', joinStep: 0 },
      { code: 'HAI', role: 'Fondatore', joinStep: 0 },
      { code: 'GTM', role: 'Fondatore', joinStep: 0 },
      { code: 'HND', role: 'Fondatore', joinStep: 0 },
      { code: 'SLV', role: 'Fondatore', joinStep: 0 },
      { code: 'NIC', role: 'Fondatore', joinStep: 0 },
      { code: 'CRI', role: 'Fondatore', joinStep: 0 },
      { code: 'PAN', role: 'Fondatore', joinStep: 0 },
    ],
  },

  // 13. COMMONWEALTH DELLE NAZIONI
  {
    id: 'commonwealth',
    acronym: 'COMMONWEALTH',
    name: 'Commonwealth delle Nazioni',
    officialName: 'British Commonwealth of Nations (1931–49) → Commonwealth of Nations (Dichiarazione di Londra 1949)',
    category: 'regional',
    categoryLabel: 'Comunità Interstatale',
    accentColor: '#e11d48',
    headquarters: 'Londra',
    foundedDate: '11 Dic 1931 (Statuto di Westminster) · 26 Apr 1949 (Dichiarazione di Londra)',
    treaty: 'Statuto di Westminster (1931) · Dichiarazione di Londra (26 Aprile 1949)',
    keyFigures: 'Re Giorgio VI (fino al 6 Feb 1952) · Regina Elisabetta II (Capo del Commonwealth dal 6 Feb 1952) · Winston Churchill · Jawaharlal Nehru',
    mission:
      'Associazione libera di Stati sovrani nati dall’Impero Britannico; dal 1949 permette l’appartenenza anche alle repubbliche riconoscendo il Sovrano quale "simbolo della libera associazione".',
    keyArticles: [
      'Dichiarazione di Londra (26 Apr 1949): sopprime il prefisso "British" e permette all’India di restare nel Commonwealth diventando Repubblica (26 gen 1950).',
      'Uscita della Repubblica d’Irlanda (18 Apr 1949) e di Terranova (unita al Canada il 31 mar 1949).',
    ],
    organs: [
      { name: 'Conferenza dei Primi Ministri del Commonwealth', role: 'Consultazione al vertice tra i governi membri (Londra 1949, Colombo 1950, Londra nov–dic 1952).' },
      { name: 'Piano di Colombo (Gen 1950)', role: 'Programma di cooperazione economica e sviluppo tecnico nel Sud e Sud-Est Asiatico.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 18,
        status: 'active',
        statusLabel: 'British Commonwealth',
        phaseTitle: 'Dominions di Westminster — Sforzo Bellico Unitario (1939–45)',
        summary:
          'I Dominions sovrani (Canada, Australia, Nuova Zelanda, Sudafrica, Irlanda — neutrale in WWII) condividono la Corona britannica sotto lo Statuto di Westminster.',
      },
      {
        fromStep: 19,
        toStep: 22,
        status: 'active',
        statusLabel: 'Allargamento Asiatico (1947–48)',
        phaseTitle: 'Indipendenza di India, Pakistan & Ceylon (1947–48)',
        summary:
          'Con l’Indian Independence Act (1947) e l’indipendenza di Ceylon (feb 1948) entrano i nuovi Dominions asiatici, mentre la Birmania sceglie l’uscita totale al momento dell’indipendenza (gen 1948).',
      },
      {
        fromStep: 23,
        toStep: 29,
        status: 'active',
        statusLabel: 'Commonwealth · Regina Elisabetta II',
        phaseTitle: 'Dichiarazione di Londra (1949), Repubblica dell’India (1950) & Ascesa della Regina Elisabetta II (6 Febbraio 1952)',
        summary:
          'Con la scomparsa di Re Giorgio VI il 6 febbraio 1952, sale al trono del Regno Unito e dei Reami del Commonwealth (Canada, Australia, Nuova Zelanda, Sudafrica, Pakistan e Ceylon) la Regina Elisabetta II, riconosciuta anche dalla Repubblica dell’India quale Capo del Commonwealth. Il 20 ottobre 1952 viene proclamato lo stato d’emergenza nella colonia del Kenya contro l’insurrezione Mau Mau.',
      },
      {
        fromStep: 30,
        toStep: 30,
        status: 'active',
        statusLabel: 'Commonwealth · Incoronazione & Federazione FRN',
        phaseTitle: 'Incoronazione di Elisabetta II (2 Giu 1953), Federazione di Rhodesia e Nyasaland (Set 1953) & Emergenza Kenya',
        summary:
          'Il 2 giugno 1953 si celebra a Londra l’Incoronazione della Regina Elisabetta II quale Capo del Commonwealth. Dal 7 settembre / 23 ottobre 1953 la Corona unifica Rhodesia Meridionale, Rhodesia Settentrionale e Nyasaland nella Federazione coloniale di Rhodesia e Nyasaland (`FRN`, capitale Salisbury, autonoma sotto la Corona ma non ancora Dominion indipendente); prosegue intanto lo stato d’emergenza Mau Mau in Kenya.',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Commonwealth · Tour Reale & Colombo 1954',
        phaseTitle: 'Tour Reale di Elisabetta II, Flags Act in Australia (14 Apr 1954), Conferenza di Colombo & SEATO (Set 1954)',
        summary:
          'Nel 1954 la Regina Elisabetta II conclude lo storico Royal Tour attraverso Nuova Zelanda, Australia, Ceylon, Aden e Gibilterra; il 14 aprile 1954 entra in vigore il Flags Act australiano che consacra la Blue Ensign come bandiera nazionale. Sul piano asiatico le Potenze di Colombo (IND, PAK, CEY, BUR, IDN) si riuniscono in aprile–maggio preparando Bandung, mentre Australia, Nuova Zelanda e Pakistan firmano a Manila la SEATO (8 settembre) insieme a Regno Unito e USA.',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'active',
        statusLabel: 'Commonwealth · Patto Baghdad · Cipro & Bandung',
        phaseTitle: 'Governo Eden (Apr 1955), Patto di Baghdad (UK & PAK), Emergenza Cipro & Sudan alla Vigilia dell’Indipendenza',
        summary:
          'Sotto la Regina Elisabetta II e il nuovo Premier britannico Anthony Eden (dal 6 apr 1955), Regno Unito (5 apr) e Pakistan (23 set, "One Unit") entrano nel Patto di Baghdad, Ceylon entra all’ONU (14 dic), mentre India e Ceylon sono tra i promotori di Bandung. A Cipro scoppia l’insurrezione EOKA (1° apr; emergenza 26 nov), mentre nel Sudan Anglo-Egiziano infuria l’ammutinamento di Torit (18 ago) alla vigilia dell’indipendenza del 1° gen 1956.',
      },
      {
        fromStep: 33,
        toStep: 33,
        status: 'crisis',
        statusLabel: 'Commonwealth · Pakistan Repubblica & Crisi Suez',
        phaseTitle: 'Pakistan Repubblica Islamica (23 Mar 1956), Riordino India (1° Nov), Indipendenza Sudan (Fuori) & Spaccatura su Suez',
        summary:
          'Il 1° gennaio 1956 il Sudan diviene indipendente al di fuori del Commonwealth; il 23 marzo 1956 il Pakistan promulga la prima Costituzione diventando Repubblica Islamica nel Commonwealth (come già l’India dal 1950, che il 1° novembre attua lo States Reorganisation Act). A fine anno l’intervento militare britannico a Suez genera aspre tensioni tra Londra (Anthony Eden), India, Pakistan, Ceylon e Canada (mentre Gold Coast e Malesia restano colonie fino al 1957).',
      },
      {
        fromStep: 34,
        toStep: 34,
        status: 'active',
        statusLabel: 'Commonwealth · Indipendenza di Ghana (6 Mar) & Malesia (31 Ago 1957)',
        phaseTitle: 'Premier Harold Macmillan, Dominion del Ghana (6 Mar 1957) & Federazione della Malesia Sovrana (31 Ago 1957)',
        summary:
          'Nel 1957 entrano nel Commonwealth come Stati sovrani il Dominion del Ghana (`GHA`, 6 marzo 1957 — primo Stato dell’Africa subsahariana coloniale a conquistare l’indipendenza, PM Kwame Nkrumah) e la Federazione della Malesia (`MAL`, 31 agosto 1957 — Hari Merdeka, PM Tunku Abdul Rahman), mentre Singapore, Sarawak, Sabah/Labuan e Brunei restano ancora britannici e il Canada aggiorna la Red Ensign (8 ott 1957).',
      },
      {
        fromStep: 35,
        toStep: 36,
        status: 'active',
        statusLabel: 'Attiva · Commonwealth · Federazione Indie Occidentali (WIF) & Golpe Pakistan',
        phaseTitle: 'Federazione delle Indie Occidentali sotto la Corona (3 Gen 1958) · Golpe Militare in Pakistan (Ott 1958)',
        summary:
          'Il 3 gennaio 1958 entra in funzione la Federazione delle Indie Occidentali (`WIF`, dieci colonie caraibiche britanniche con autonomia interna e co-vessillo UK, escludendo Bahamas, Bermuda, Belize e Guyana). Singapore, Sarawak, Sabah e Brunei restano colonie britanniche; in Pakistan il Gen. Muhammad Ayub Khan instaura il regime militare il 27 ottobre 1958 restando nel Commonwealth.',
      },
      {
        fromStep: 37,
        toStep: 37,
        status: 'active',
        statusLabel: 'Attiva · Commonwealth · Ghana Repubblica, Nigeria (1° Ott) & Tensioni Apartheid SAF',
        phaseTitle: 'Ghana Repubblica (1° Lug), Indipendenza della Nigeria (1° Ott 1960) & Sudafrica Ancora Membro dopo il Massacro di Sharpeville',
        summary:
          'Nel 1960 il Ghana (`GHA`) diviene repubblica presidenziale all’interno del Commonwealth (1° luglio) e il 1° ottobre entra come membro sovrano la Federazione della Nigeria (`NGA`). Dopo Sharpeville (21 mar) e il referendum repubblicano del 5 ottobre, il Sudafrica (`SAF`) resta ancora Unione e membro del Commonwealth al 31 dicembre 1960 (ritiro e proclamazione della Repubblica avverranno nel marzo–maggio 1961; Cipro aderirà nel marzo 1961).',
      },
      {
        fromStep: 38,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attiva · +Cipro, Sierra Leone & Tanganica · Uscita Sudafrica (31 Mag 1961)',
        phaseTitle: 'Ritiro del Sudafrica (31 Mag 1961) & Ingresso di Cipro (13 Mar), Sierra Leone (27 Apr) e Tanganica (9 Dic 1961)',
        summary:
          'Nel corso del 1961 il Commonwealth muta profondamente: il 13 marzo entra Cipro (`CYP`), il 27 aprile entra la neo-indipendente Sierra Leone (`SLE`) e il 9 dicembre il Tanganica (`TGN`), mentre il 31 maggio 1961 il Sudafrica (`SAF`) proclama la Repubblica ritirandosi ufficialmente dal Commonwealth per le critiche internazionali contro l’Apartheid.',
      },
      {
        fromStep: 39,
        toStep: 39,
        status: 'active',
        statusLabel: 'Attiva · +Giamaica, Trinidad e Tobago & Uganda (Ago–Ott 1962)',
        phaseTitle: 'Ingresso di Giamaica (`JAM`, 6 Ago), Trinidad e Tobago (`TTO`, 31 Ago) e Uganda (`UGA`, 9 Ott 1962)',
        summary:
          'Dopo lo scioglimento della Federazione delle Indie Occidentali (31 mag 1962), aderiscono al Commonwealth come Reami sovrani la Giamaica (`JAM`, 6 ago) e Trinidad e Tobago (`TTO`, 31 ago), seguite il 9 ottobre 1962 dall’Uganda (`UGA`) mentre il Tanganica adotta la forma repubblicana (9 dic 1962) restando membro.',
      },
      {
        fromStep: 40,
        toStep: 40,
        status: 'active',
        statusLabel: 'Attiva · +Malaysia (`MAL`), Zanzibar (`ZAN`), Kenya (`KEN`) & Nigeria Repubblica',
        phaseTitle: 'Nascita Malaysia (16 Set), Nigeria Repubblica (1° Ott) & Ingresso di Zanzibar (10 Dic) e Kenya (12 Dic 1963)',
        summary:
          'Nel 1963 la Federazione della Malaysia (`MAL`, 16 set) subentra con Singapore, Sarawak e Sabah sostenuta da UK/Australia/Nuova Zelanda nella Konfrontasi; il 1° ottobre la Nigeria (`NGA`) diventa Repubblica Federale nel Commonwealth; il 10 e 12 dicembre entrano Zanzibar (`ZAN`) e Kenya (`KEN`), mentre il 31 dicembre si scioglie la Federazione Rhodesia-Nyasaland (`FRN`).',
      },
      {
        fromStep: 41,
        toStep: 41,
        status: 'active',
        statusLabel: 'Attiva · +Malawi (`MWI`), Malta (`MLT`), Zambia (`ZMB`) · Tanzania (`TZA`) & Kenya Repubblica',
        phaseTitle: 'Ingresso di Malawi (6 Lug), Malta (21 Set) & Zambia (24 Ott) · Unione Tanzania (`TZA`) & Kenya Repubblica (12 Dic 1964)',
        summary:
          'Nel 1964 aderiscono al Commonwealth i nuovi Stati sovrani di Malawi (`MWI`, 6 lug — Reame), Stato di Malta (`MLT`, 21 set — Reame) e Repubblica dello Zambia (`ZMB`, 24 ott), Tanganica e Zanzibar si fondono nella Tanzania (`TZA`, apr/ott) e il 12 dicembre 1964 il Kenya (`KEN`) diviene repubblica presidenziale restando nel Commonwealth (la Rhodesia resta colonia britannica sotto crisi con Londra).',
      },
      {
        fromStep: 42,
        toStep: 42,
        status: 'active',
        statusLabel: 'Attiva · +Gambia (`GMB`) & Singapore (`SGP`) · Crisi UDI Rhodesia (11 Nov 1965)',
        phaseTitle: 'Ingresso di Gambia (18 Feb) & Singapore (9 Ago 1965) · Rottura su UDI Rhodesia (Salisbury)',
        summary:
          'Nel 1965 entrano nel Commonwealth The Gambia (`GMB`, 18 feb) e la Repubblica di Singapore (`SGP`, 9 ago, uscita dalla Malaysia), mentre le Maldive (`MDV`) restano fuori dal Commonwealth pur concedendo RAF Gan al Regno Unito. La Dichiarazione Unilaterale d’Indipendenza della Rhodesia (`RHO`, 11 nov 1965) provoca sanzioni britanniche e una profonda frattura diplomatica con i membri africani (Tanzania e Ghana rompono le relazioni con Londra a dic 1965).',
      },
      {
        fromStep: 43,
        toStep: 44,
        status: 'active',
        statusLabel: 'Attiva · +Guyana, Botswana, Lesotho, Barbados · Malawi Repubblica (6 Lug 1966)',
        phaseTitle: 'Allargamento 1966 (`GUY`, `BWA`, `LSO`, `BRB`) · Malawi Repubblica (6 Lug) · Crisi Rhodesia NIBMAR',
        summary:
          'Nel 1966 entrano nel Commonwealth i quattro nuovi Stati sovrani di Guyana (`GUY`, 26 mag), Botswana (`BWA`, 30 set), Lesotho (`LSO`, 4 ott) e Barbados (`BRB`, 30 nov). Il 6 luglio il Malawi (`MWI`) diventa Repubblica restando nel Commonwealth, mentre al vertice di Londra di settembre la crisi sull’UDI rhodesiana porta alla dottrina NIBMAR («nessuna indipendenza prima del governo di maggioranza»).',
      },
      {
        fromStep: 45,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attiva · +Nauru (Speciale), +Mauritius (`MUS`), +Swaziland (`SWZ`) · Colloqui HMS Fearless',
        phaseTitle: 'Allargamento 1968 (`NRU` Membro Speciale · `MUS` 12 Mar · `SWZ` 6 Set) & Vertice HMS Fearless su Rhodesia',
        summary:
          'Nel 1968 aderiscono al Commonwealth la Repubblica di Nauru (`NRU`, primo Membro Speciale dal 31 gen), Mauritius (`MUS`, 12 mar) e il Regno dello Swaziland (`SWZ`, 6 set). Nell’ottobre 1968 falliscono i colloqui britannico-rhodesiani sull’HMS Fearless a Gibilterra.',
      },
      {
        fromStep: 47,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · Dichiarazione di Singapore (Gen 1971) · +Tonga & Figi · BGD Non Ancora nel Commonwealth',
        phaseTitle: 'Allargamento Pacifico 1970 (+Tonga TON & Figi FJI) · Repubbliche Guyana (23 Feb) e Gambia (24 Apr)',
        summary:
          'Nel 1970 entrano a pieno titolo nel Commonwealth i due nuovi Stati indipendenti del Pacifico: il Regno di Tonga (TON, 4 giu) e il Dominion delle Figi (FJI, 10 ott). Guyana (23 feb) e The Gambia (24 apr) adottano la forma repubblicana restando membri, mentre la proclamazione della Repubblica di Rhodesia (2 mar) resta non riconosciuta e fuori dall’organizzazione.',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · Ritiro del Pakistan (30 Gen 1972) · Ingresso Bangladesh (18 Apr) · Sri Lanka Repubblica (22 Mag)',
        phaseTitle: 'Uscita del Pakistan (30 Gen 1972) · Adesione del Bangladesh (18 Apr) & Repubblica dello Sri Lanka (22 Mag 1972)',
        summary:
          'Il 30 gennaio 1972 il Pakistan si ritira dal Commonwealth in protesta contro il riconoscimento del Bangladesh da parte dei paesi membri (vi rientrerà solo nel 1989). Il 18 aprile 1972 entra la Repubblica Popolare del Bangladesh (BGD), mentre il 22 maggio l’ex Dominion di Ceylon diventa la Repubblica dello Sri Lanka restando membro.',
      },
      {
        fromStep: 50,
        toStep: 50,
        status: 'active',
        statusLabel: 'Attiva · +Bahamas (10 Lug 1973) · Vertice CHOGM di Ottawa (Ago 1973) · Regno Unito nella CEE',
        phaseTitle: 'Indipendenza e Adesione delle Bahamas (10 Lug 1973) & Vertice CHOGM di Ottawa (2–10 Ago 1973)',
        summary:
          'Il 10 luglio 1973 entra nel Commonwealth come Reame sovrano il Commonwealth delle Bahamas (BHS, PM Lynden Pindling), accolto con gli altri membri al Vertice CHOGM di Ottawa (2–10 ago 1973) dominato dall’ingresso del Regno Unito nella CEE (1° gen) e dall’opposizione all’apartheid e alla Rhodesia; il Pakistan resta fuori dal blocco.',
      },
      {
        fromStep: 51,
        toStep: 51,
        status: 'active',
        statusLabel: 'Attiva · +Grenada (7 Feb 1974) · Malta Repubblica nel Commonwealth (13 Dic 1974) · Crisi Cipro',
        phaseTitle: 'Ingresso di Grenada (7 Feb 1974) · Malta Repubblica nel Commonwealth (13 Dic 1974) & Partizione di Cipro',
        summary:
          'Il 7 febbraio 1974 aderisce al Commonwealth la neosovrana Grenada (GRD, Reame del Commonwealth). Il 13 dicembre 1974 la Repubblica di Malta (MLT, Pres. Sir Anthony Mamo, PM Dom Mintoff) adotta l’ordinamento repubblicano restando membro a pieno titolo. Il membro Cipro (CYP) subisce l’Operazione Attila turca di luglio–agosto.',
      },
      {
        fromStep: 52,
        toStep: 52,
        status: 'active',
        statusLabel: 'Attiva · +Papua Nuova Guinea (PNG · 16 Set 1975) · 35 Membri Sovrani',
        phaseTitle: 'Ingresso di Papua Nuova Guinea (16 Set 1975) & Dichiarazione di Kingston',
        summary:
          'Il 16 settembre 1975 lo Stato indipendente di Papua Nuova Guinea (PNG, PM Michael Somare) entra nel Commonwealth come Reame sovrano.',
      },
      {
        fromStep: 53,
        toStep: 54,
        status: 'active',
        statusLabel: 'Attiva · +Seychelles (SYC · 29 Giu 1976) & Repubblica di Trinidad e Tobago (TTO · 1° Ago) · 36 Membri',
        phaseTitle: 'Ingresso della Repubblica delle Seychelles (29 Giu 1976) & Trinidad e Tobago Repubblica (1° Ago)',
        summary:
          'Il 29 giugno 1976 le Seychelles indipendenti (SYC, Pres. James Mancham) diventano il 36° membro sovrano del Commonwealth recuperando Aldabra, Farquhar e Desroches dal BIOT; il 1° agosto Trinidad e Tobago (TTO) adotta la forma repubblicana restando nel Commonwealth.',
      },
      {
        fromStep: 55,
        toStep: 55,
        status: 'active',
        statusLabel: 'Attiva · +Isole Salomone (SLB), +Tuvalu (TVL Membro Speciale) & +Dominica (DMA) · 39 Membri',
        phaseTitle: 'Espansione Pacifico-Caraibica 1978 (+SLB 7 Lug, +TVL 1° Ott Membro Speciale, +DMA 3 Nov)',
        summary:
          'Nel 1978 aderiscono al Commonwealth i tre nuovi Stati sovrani: le Isole Salomone (7 luglio, Reame), Tuvalu (1° ottobre, Reame · Membro Speciale nel Commonwealth) e la Repubblica del Commonwealth di Dominica (3 novembre).',
      },
      {
        fromStep: 56,
        toStep: 56,
        status: 'active',
        statusLabel: 'Attiva · +Saint Lucia (LCA), +Kiribati (KIR) & +Saint Vincent (VCT) · Vertice di Lusaka Ago 1979',
        phaseTitle: 'Espansione 1979 (+LCA, +KIR, +VCT · 42 Membri) & Dichiarazione di Lusaka su Rhodesia/Lancaster House',
        summary:
          'Nel 1979 aderiscono al Commonwealth Saint Lucia (22 feb), Kiribati (12 lug) e Saint Vincent e Grenadine (27 ott), salendo a 42 membri; al Vertice CHOGM di Lusaka (1–7 ago 1979, con la neo-eletta PM Margaret Thatcher) viene varato l’accordo politico che porta agli Accordi di Lancaster House sulla Rhodesia.',
      },
      {
        fromStep: 57,
        toStep: 57,
        status: 'active',
        statusLabel: 'Attiva · +Zimbabwe (ZWE 18 Apr) & +Vanuatu (VUT 30 Lug 1980) · 44 Membri',
        phaseTitle: 'Espansione 1980 (+Zimbabwe `ZWE` 18 Apr & +Vanuatu `VUT` 30 Lug · 44 Membri)',
        summary:
          'Nel 1980 aderiscono al Commonwealth la Repubblica dello Zimbabwe (`ZWE`, 18 aprile 1980, dopo la vittoria elettorale dello ZANU-PF prevista da Lancaster House) e la Repubblica di Vanuatu (`VUT`, 30 luglio 1980, ex Nuove Ebridi), portando i membri a 44 (Belize e Antigua e Barbuda entreranno nel 1981).',
      },
      {
        fromStep: 58,
        toStep: 59,
        status: 'active',
        statusLabel: 'Attiva · +Belize (`BLZ` 21 Set) & +Antigua e Barbuda (`ATG` 1° Nov 1981) · 46 Membri',
        phaseTitle: 'Espansione 1981 (+Belize `BLZ` 21 Set & +Antigua e Barbuda `ATG` 1° Nov · 46 Membri) · CHOGM Melbourne',
        summary:
          'Nel 1981 aderiscono al Commonwealth come Reami sovrani il Belize (`BLZ`, 21 set 1981) e Antigua e Barbuda (`ATG`, 1° nov 1981), portando l’organizzazione a 46 membri sovrani e associati dopo il Vertice CHOGM di Melbourne (30 set – 7 ott 1981).',
      },
      {
        fromStep: 60,
        toStep: 60,
        status: 'active',
        statusLabel: 'Attiva · +Saint Kitts e Nevis (`KNA` 19 Set 1983) · 47 Membri · CHOGM Nuova Delhi',
        phaseTitle: 'Espansione 1983 (+Saint Kitts e Nevis `KNA`, 19 Set · 47 Membri) · CHOGM Nuova Delhi (Nov 1983)',
        summary:
          'Il 19 settembre 1983 la Federazione di Saint Kitts e Nevis (`KNA`) entra nel Commonwealth come Reame indipendente portando i membri a 47; al Vertice CHOGM di Nuova Delhi (23–29 nov 1983) i Paesi membri discutono la crisi di Grenada e condannano la proclamazione della TRNC a Cipro Nord.',
      },
      {
        fromStep: 61,
        toStep: 63,
        status: 'active',
        statusLabel: 'Attiva · +Negara Brunei Darussalam (`BRN` 1° Gen 1984) · 48 Membri',
        phaseTitle: 'Espansione 1984–1986 (+Brunei `BRN`, 1° Gen 1984 · 48 Membri Sovrani)',
        summary:
          'Alla mezzanotte del 1° gennaio 1984 il Negara Brunei Darussalam (`BRN`) cessa lo status di protettorato britannico ed entra nel Commonwealth come 48° Stato membro sovrano guidato dal Sultano Hassanal Bolkiah.',
      },
      {
        fromStep: 64,
        toStep: 70,
        status: 'active',
        statusLabel: 'Attiva · 47 Membri (Uscita della Repubblica delle Figi `FJI` · 15 Ott 1987)',
        phaseTitle: 'Decadenza delle Figi dal Commonwealth (15 Ott 1987 · 47 Membri · Dichiarazione di Vancouver)',
        summary:
          'Dopo i due golpe militari di Sitiveni Rabuka e la proclamazione della Repubblica delle Figi (`FJI`, 6–7 ott 1987), i capi di governo riuniti al CHOGM di Vancouver constatano il 15 ottobre 1987 la decadenza automatica della membership delle Figi (scendendo a 47 membri; Le Figi manterranno comunque la bandiera azzurra `FJI_1970`).',
      },
      {
        fromStep: 71,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attiva · 48 Membri (Rientro del Sudafrica Post-Apartheid · 1° Giu 1994)',
        phaseTitle: 'Rientro del Sudafrica nel Commonwealth (1° Giu 1994 · 48 Membri)',
        summary:
          'Dopo l’abolizione dell’apartheid (27 apr) e l’insediamento del Presidente Nelson Mandela (10 mag), il 1° giugno 1994 la Repubblica del Sudafrica (SAF) rientra a pieno titolo nel Commonwealth dopo 33 anni di assenza (dal 31 maggio 1961), portando il totale dei membri modellati a 48.',
      },
      {
        fromStep: 72,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 47 Membri Attivi (Sospensione della Nigeria `NGA` · 11 Nov 1995)',
        phaseTitle: 'Sospensione della Nigeria dal Commonwealth (11 Nov 1995 · CHOGM Auckland · 47 Membri Attivi)',
        summary:
          'Dopo l’esecuzione di Ken Saro-Wiwa e altri otto attivisti ogoni (10 novembre 1995) da parte del regime del gen. Sani Abacha, l’11 novembre il vertice CHOGM di Auckland sospende immediatamente la Nigeria (NGA) dal Commonwealth (47 membri attivi modellati).',
      },
    ],
    milestones: [
      { step: 19, dateLabel: '15 Ago 1947', title: 'Nuovi Dominions di India e Pakistan', detail: 'Prima adesione di Stati asiatici sovrani al Commonwealth.' },
      { step: 23, dateLabel: '18 & 26 Apr 1949', title: 'Uscita Irlanda · Dichiarazione di Londra', detail: 'Nasce il moderno Commonwealth of Nations compatibile con la forma repubblicana.' },
      { step: 25, dateLabel: '26 Gen 1950', title: 'India Repubblica nel Commonwealth', detail: 'Entra in vigore la Costituzione indiana; varato nello stesso gennaio il Piano di Colombo.' },
      { step: 29, dateLabel: '6 Feb 1952', title: 'Ascesa al Trono della Regina Elisabetta II', detail: 'Alla morte di Re Giorgio VI, Elisabetta II diviene Regina dei Reami e Capo del Commonwealth.' },
      { step: 30, dateLabel: '2 Giu & Set 1953', title: 'Incoronazione di Elisabetta II & Federazione FRN', detail: 'Incoronazione a Westminster; istituzione della Federazione coloniale di Rhodesia e Nyasaland con capitale a Salisbury.' },
      { step: 31, dateLabel: '14 Apr & 8 Set 1954', title: 'Flags Act Australia · Colombo & SEATO', detail: 'Entra in vigore la Blue Ensign australiana; conferenza delle Potenze di Colombo e ingresso di AST, NZL, PAK e UK nella SEATO.' },
      { step: 32, dateLabel: 'Apr–Nov 1955', title: 'Patto di Baghdad (UK/PAK) · Emergenza Cipro · Ceylon all’ONU', detail: 'Londra e Karachi nel Patto di Baghdad; EOKA a Cipro; Ceylon ammessa all’ONU il 14 dic 1955.' },
      { step: 33, dateLabel: '23 Mar & Nov 1956', title: 'Pakistan Repubblica nel Commonwealth · Crisi di Suez', detail: 'Costituzione repubblicana del Pakistan (23 mar); frattura tra Regno Unito e reami/repubbliche su Suez (Ghana e Malesia ancora UK al 31 dic).' },
      { step: 34, dateLabel: '6 Mar & 31 Ago 1957', title: 'Indipendenza di Ghana e Federazione della Malesia', detail: 'Il Ghana (6 mar) e la Federazione della Malesia (31 ago) diventano nuovi membri sovrani del Commonwealth; Red Ensign canadese con foglie rosse (8 ott).' },
      { step: 35, dateLabel: '3 Gen & 27 Ott 1958', title: 'Federazione Indie Occidentali (WIF) & Regime Ayub Khan in Pakistan', detail: 'Avviata la Federazione autonoma delle Indie Occidentali sotto la Corona UK; colpo di Stato militare del Gen. Ayub Khan a Karachi.' },
      { step: 37, dateLabel: '1° Lug & 1° Ott 1960', title: 'Ghana Repubblica & Ingresso della Nigeria Sovrana', detail: 'Il Ghana adotta la Costituzione repubblicana restando nel Commonwealth; il 1° ottobre la Nigeria ottiene l’indipendenza aderendo al Commonwealth.' },
      { step: 53, dateLabel: '29 Giu & 1° Ago 1976', title: 'Adesione Seychelles (`SYC`) & Repubblica Trinidad e Tobago (`TTO`)', detail: 'Le Seychelles entrano nel Commonwealth recuperando Aldabra, Farquhar e Desroches; Trinidad e Tobago diviene repubblica nel Commonwealth.' },
      { step: 56, dateLabel: '1–7 Ago · Ott 1979', title: 'Vertice CHOGM di Lusaka & Adesioni +LCA, +KIR e +VCT', detail: 'Il Commonwealth lancia la conferenza di Lancaster House e accoglie Saint Lucia (22 feb), Kiribati (12 lug) e Saint Vincent (27 ott).' },
      { step: 57, dateLabel: '18 Apr & 30 Lug 1980', title: 'Adesioni +Zimbabwe (`ZWE`) & +Vanuatu (`VUT`) · 44 Membri', detail: 'Entrano nel Commonwealth i due nuovi Stati indipendenti del 1980: Zimbabwe e Vanuatu (Belize e Antigua aderiranno nel 1981).' },
      { step: 58, dateLabel: '21 Set & 1° Nov 1981', title: 'Adesioni +Belize (`BLZ`) & +Antigua e Barbuda (`ATG`) · 46 Membri', detail: 'Entrano nel Commonwealth i due nuovi Reami indipendenti del 1981 dopo il Vertice CHOGM di Melbourne.' },
      { step: 60, dateLabel: '19 Set & 23–29 Nov 1983', title: 'Adesione +Saint Kitts e Nevis (`KNA` · 47) & Vertice CHOGM Nuova Delhi', detail: 'Saint Kitts e Nevis entra nel Commonwealth il 19 settembre; il Vertice CHOGM di Nuova Delhi affronta Grenada e condanna la TRNC.' },
      { step: 61, dateLabel: '1° Gen 1984', title: 'Adesione +Negara Brunei Darussalam (`BRN` · 48 Membri)', detail: 'Il Brunei raggiunge la piena sovranità e aderisce come 48° membro del Commonwealth.' },
      { step: 64, dateLabel: '15 Ott 1987', title: 'Uscita della Repubblica delle Figi (`FJI` · 47 Membri)', detail: 'Dopo i golpe di Rabuka e la proclamazione repubblicana (6–7 ott), le Figi decadono dal Commonwealth al CHOGM di Vancouver.' },
      { step: 71, dateLabel: '1° Giu 1994', title: 'Rientro del Sudafrica (`SAF` · 48 Membri)', detail: 'Dopo la fine dell’apartheid e l’elezione di Nelson Mandela, il Sudafrica rientra nel Commonwealth dopo 33 anni (uscita 31 mag 1961).' },
      { step: 72, dateLabel: '11 Nov 1995', title: 'Sospensione della Nigeria (`NGA` · 47 Membri Attivi)', detail: 'All’indomani dell’esecuzione di Ken Saro-Wiwa e di otto attivisti ogoni (10 nov), il CHOGM di Auckland sospende la Nigeria dal Commonwealth.' },
    ],
    members: [
      { code: 'UK', role: 'Fondatore', joinStep: 0 },
      { code: 'CAN', role: 'Fondatore', joinStep: 0 },
      { code: 'AST', role: 'Fondatore', joinStep: 0 },
      { code: 'NZL', role: 'Fondatore', joinStep: 0 },
      { code: 'SAF', role: 'Fondatore', joinStep: 0, leaveStep: 38, rejoinStep: 71, exitType: 'Uscito', exitReason: 'Proclamazione Repubblica del Sudafrica & Uscita dal Commonwealth (31 maggio 1961) · Rientro post-apartheid il 1° giugno 1994' },
      { code: 'IRE', role: 'Fondatore', joinStep: 0, leaveStep: 23, exitType: 'Uscito', exitReason: 'Republic of Ireland Act (18 aprile 1949)' },
      { code: 'IND', role: 'Membro', joinStep: 19 },
      { code: 'PAK', role: 'Membro', joinStep: 19, leaveStep: 49, exitType: 'Uscito', exitReason: 'Ritiro del Pakistan dal Commonwealth (30 gennaio 1972) dopo il riconoscimento britannico/Commonwealth del Bangladesh' },
      { code: 'CEY', label: 'Sri Lanka (ex Ceylon)', role: 'Membro', joinStep: 21 },
      { code: 'GHA', label: 'Ghana', role: 'Membro', joinStep: 34 },
      { code: 'MAL', label: 'Federazione della Malesia', role: 'Membro', joinStep: 34 },
      { code: 'NGA', label: 'Federazione della Nigeria (Riammessa Mag 1999 · Quarta Repubblica)', role: 'Membro', joinStep: 37, leaveStep: 72, rejoinStep: 76, exitType: 'Sospeso / Occupato', exitReason: 'Sospensione dal Commonwealth (11 novembre 1995) dopo l’esecuzione di Ken Saro-Wiwa e degli attivisti ogoni; riammessa il 29 maggio 1999' },
      { code: 'CYP', label: 'Repubblica di Cipro', role: 'Membro', joinStep: 38 },
      { code: 'SLE', label: 'Sierra Leone', role: 'Membro', joinStep: 38 },
      { code: 'TGN', label: 'Tanganica', role: 'Membro', joinStep: 38, leaveStep: 41 },
      { code: 'JAM', label: 'Giamaica', role: 'Membro', joinStep: 39 },
      { code: 'TTO', label: 'Trinidad e Tobago', role: 'Membro', joinStep: 39 },
      { code: 'UGA', label: 'Uganda', role: 'Membro', joinStep: 39 },
      { code: 'ZAN', label: 'Sultanato di Zanzibar', role: 'Membro', joinStep: 40, leaveStep: 41 },
      { code: 'KEN', label: 'Kenya', role: 'Membro', joinStep: 40 },
      { code: 'TZA', label: 'Tanzania', role: 'Membro', joinStep: 41 },
      { code: 'MWI', label: 'Malawi', role: 'Membro', joinStep: 41 },
      { code: 'MLT', label: 'Malta', role: 'Membro', joinStep: 41 },
      { code: 'ZMB', label: 'Zambia', role: 'Membro', joinStep: 41 },
      { code: 'GMB', label: 'The Gambia', role: 'Membro', joinStep: 42 },
      { code: 'SGP', label: 'Singapore', role: 'Membro', joinStep: 42 },
      { code: 'GUY', label: 'Guyana', role: 'Membro', joinStep: 43 },
      { code: 'BWA', label: 'Botswana', role: 'Membro', joinStep: 43 },
      { code: 'LSO', label: 'Lesotho', role: 'Membro', joinStep: 43 },
      { code: 'BRB', label: 'Barbados', role: 'Membro', joinStep: 43 },
      { code: 'NRU', label: 'Nauru (Membro Speciale · 31 Gen 1968)', role: 'Associato', joinStep: 45 },
      { code: 'MUS', label: 'Mauritius (12 Mar 1968)', role: 'Membro', joinStep: 45 },
      { code: 'SWZ', label: 'Swaziland (6 Set 1968)', role: 'Membro', joinStep: 45 },
      { code: 'TON', label: 'Regno di Tonga (4 Giu 1970)', role: 'Membro', joinStep: 47 },
      { code: 'FJI', label: 'Figi (10 Ott 1970 – Uscita 15 Ott 1987)', role: 'Membro', joinStep: 47, leaveStep: 64, exitType: 'Uscito', exitReason: 'Proclamazione della Repubblica delle Figi dopo i golpe militari di Sitiveni Rabuka e decadenza riconosciuta al CHOGM di Vancouver (15 ottobre 1987)' },
      { code: 'BGD', label: 'Bangladesh (18 Apr 1972)', role: 'Membro', joinStep: 49 },
      { code: 'BHS', label: 'Commonwealth delle Bahamas (10 Lug 1973)', role: 'Membro', joinStep: 50 },
      { code: 'GRD', label: 'Grenada (7 Feb 1974)', role: 'Membro', joinStep: 51 },
      { code: 'PNG', label: 'Papua Nuova Guinea (16 Set 1975)', role: 'Membro', joinStep: 52 },
      { code: 'SYC', label: 'Repubblica delle Seychelles (29 Giu 1976)', role: 'Membro', joinStep: 53 },
      { code: 'SLB', label: 'Isole Salomone (7 Lug 1978)', role: 'Membro', joinStep: 55 },
      { code: 'TVL', label: 'Tuvalu (1° Ott 1978 · Membro Speciale)', role: 'Associato', joinStep: 55 },
      { code: 'DMA', label: 'Dominica (3 Nov 1978)', role: 'Membro', joinStep: 55 },
      { code: 'LCA', label: 'Saint Lucia (22 Feb 1979)', role: 'Membro', joinStep: 56 },
      { code: 'KIR', label: 'Kiribati (12 Lug 1979)', role: 'Membro', joinStep: 56 },
      { code: 'VCT', label: 'Saint Vincent e Grenadine (27 Ott 1979)', role: 'Membro', joinStep: 56 },
      { code: 'ZWE', label: 'Repubblica dello Zimbabwe (18 Apr 1980)', role: 'Membro', joinStep: 57 },
      { code: 'VUT', label: 'Repubblica di Vanuatu (30 Lug 1980)', role: 'Membro', joinStep: 57 },
      { code: 'BLZ', label: 'Belize (21 Set 1981)', role: 'Membro', joinStep: 58 },
      { code: 'ATG', label: 'Antigua e Barbuda (1° Nov 1981)', role: 'Membro', joinStep: 58 },
      { code: 'KNA', label: 'Saint Kitts e Nevis (19 Set 1983)', role: 'Membro', joinStep: 60 },
      { code: 'BRN', label: 'Negara Brunei Darussalam (1° Gen 1984)', role: 'Membro', joinStep: 61 },
    ],
  },

  // 14. PATTO TRIPARTITO & ASSE
  {
    id: 'tripartito',
    acronym: 'ASSE · TRIPARTITO',
    name: 'Patto Tripartito & Blocco dell’Asse',
    officialName: 'Patto Anticomintern (1936) → Patto d’Acciaio (1939) → Patto Tripartito (27 Set 1940)',
    category: 'security',
    categoryLabel: 'Alleanza Bellica',
    accentColor: '#78716c',
    headquarters: 'Berlino · Roma · Tokyo',
    foundedDate: '25 Nov 1936 (Anticomintern) · 27 Set 1940 (Tripartito)',
    dissolvedDate: '1945 (Resa Germania Mag 1945 & Giappone Set 1945)',
    treaty: 'Patto d’Acciaio (22 Mag 1939) · Patto Tripartito di Berlino (27 Set 1940)',
    keyFigures: 'Joachim von Ribbentrop · Galeazzo Ciano · Saburō Kurusu · Ion Antonescu · Miklós Horthy',
    mission:
      'Sistema di alleanze revisioniste e militari di Germania, Italia e Giappone con ripartizione delle sfere d’egemonia ("Ordine Nuovo" europeo e "Sfera di Co-Prosperità" asiatica).',
    keyArticles: [
      'Art. 1–3 Patto Tripartito: mutuo riconoscimento dell’egemonia italo-tedesca in Europa e giapponese nella Grande Asia Orientale, con assistenza militare contro terze potenze.',
    ],
    organs: [
      { name: 'Commissioni Miste di Berlino, Roma e Tokyo', role: 'Coordinamento politico, economico e di armistizio (1940–43).' },
      { name: 'Conferenza Grande Asia Orientale (Nov 1943)', role: 'Vertice di Tokyo tra Giappone, Cina di Wang Jingwei, Manciukuò, Thailandia, Birmania e Filippine.' },
    ],
    phases: [
      {
        fromStep: 0.5,
        toStep: 0.5,
        status: 'forming',
        statusLabel: 'Asse & Anticomintern',
        phaseTitle: 'Asse Roma–Berlino (1° Nov 1936) & Patto Anti-Comintern GER+JAP (25 Nov 1936)',
        summary:
          'Il 1° novembre Mussolini annuncia a Milano l’Asse Roma–Berlino. Il 25 novembre Germania e Giappone firmano a Berlino il Patto Anti-Comintern (l’Italia vi aderirà solo il 6 novembre 1937).',
      },
      {
        fromStep: 0,
        toStep: 0.5,
        status: 'forming',
        statusLabel: 'Asse & Anticomintern',
        phaseTitle: 'Asse Roma-Berlino (Nov 1936) & Patto Anticomintern GER+JAP',
        summary:
          'Germania e Giappone firmano il Patto Anticomintern nel novembre 1936 (senza l’Italia, che vi aderirà solo il 6 novembre 1937).',
      },
      {
        fromStep: 0.75,
        toStep: 0.75,
        status: 'forming',
        statusLabel: 'Anti-Comintern Tripartito',
        phaseTitle: 'Patto Anti-Comintern Tripartito (GER + JAP + ITA · 6 Nov 1937)',
        summary:
          'Il 6 novembre 1937 l’Italia aderisce formalmente al Patto Anti-Comintern con Germania e Giappone, formando il nucleo triangolare Roma–Berlino–Tokyo (pre-Patto d’Acciaio mag 1939 e Patto Tripartito set 1940).',
      },
      {
        fromStep: 1,
        toStep: 3,
        status: 'forming',
        statusLabel: 'Asse & Anticomintern',
        phaseTitle: 'Asse Roma-Berlino (Ott 1936) & Patto Anticomintern',
        summary:
          'Germania e Giappone firmano il Patto Anticomintern nel novembre 1936, cui aderiscono Italia (nov 1937), Ungheria, Manciukuò e Spagna (1939).',
      },
      {
        fromStep: 4,
        toStep: 6,
        status: 'active',
        statusLabel: 'Patto d’Acciaio',
        phaseTitle: 'Patto d’Acciaio (Mag 1939) → Entrata in Guerra dell’Italia (Giu 1940)',
        summary:
          'Italia e Germania stringono alleanza militare offensiva e difensiva il 22 maggio 1939; Roma entra nel conflitto il 10 giugno 1940.',
      },
      {
        fromStep: 7,
        toStep: 7,
        status: 'active',
        statusLabel: 'Patto Tripartito (27 Set 1940)',
        phaseTitle: 'Firma a Berlino — GER, ITA & JAP (≤ 31 Ott 1940)',
        summary:
          'Il 27 settembre 1940 Germania, Italia e Giappone firmano il Patto Tripartito a Berlino. Al 31 ottobre Romania, Slovacchia, Bulgaria e Jugoslavia non hanno ancora aderito.',
      },
      {
        fromStep: 7.5,
        toStep: 7.5,
        status: 'active',
        statusLabel: 'Primo Allargamento (Nov 1940)',
        phaseTitle: 'Adesioni di Ungheria, Romania e Slovacchia (20–24 Nov 1940)',
        summary:
          'Ungheria (20 nov), Romania (23 nov) e Slovacchia (24 nov 1940) aderiscono formalmente al Patto Tripartito; Bulgaria e Jugoslavia restano ancora neutrali.',
      },
      {
        fromStep: 8,
        toStep: 12,
        status: 'active',
        statusLabel: 'Patto Tripartito',
        phaseTitle: 'Allargamento Balcanico & Apogeo 1941–42',
        summary:
          'Nel 1941 aderiscono Bulgaria (1° mar 1941) e Croazia NDH (giu 1941), consolidando l’apogeo territoriale dell’Asse fino al 1942.',
      },
      {
        fromStep: 13,
        toStep: 17,
        status: 'crisis',
        statusLabel: 'In Defezione / Crollo',
        phaseTitle: 'Armistizio Italiano (Set 1943) → Rese Balcaniche 1944 & Crollo Finale',
        summary:
          'Con l’8 settembre 1943 l’Italia esce dall’Asse (resta la RSI satellite); nell’estate-autunno 1944 Romania e Bulgaria cambiano fronte; nella primavera 1945 il blocco crolla totalmente.',
      },
      {
        fromStep: 18,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Sciolto (1945)',
        phaseTitle: 'Capitolazione Totale dell’Asse (Mag–Set 1945)',
        summary:
          'Dissolto irrevocabilmente con la resa incondizionata di Germania e Giappone e i processi di Norimberga e Tokyo.',
      },
    ],
    milestones: [
      { step: 77, dateLabel: '25 Nov 1936', title: 'Patto Anti-Comintern (GER + JAP)', detail: 'Germania e Giappone firmano a Berlino il Patto Anti-Comintern (dopo l’annuncio dell’Asse Roma–Berlino del 1° nov; Italia aderirà solo il 6 nov 1937).' },
      { step: 78, dateLabel: '6 Nov 1937', title: 'Adesione Italiana al Patto Anti-Comintern', detail: 'Il Regno d’Italia aderisce formalmente al Patto Anti-Comintern con Germania e Giappone a Roma.' },
      { step: 4, dateLabel: '22 Mag 1939', title: 'Firma del Patto d’Acciaio', detail: 'Alleanza militare totale tra Terzo Reich e Regno d’Italia.' },
      { step: 7, dateLabel: '27 Set 1940', title: 'Patto Tripartito a Berlino', detail: 'Germania, Italia e Giappone formalizzano l’alleanza tripolare a Berlino.' },
      { step: 81, dateLabel: '20–24 Nov 1940', title: 'Adesioni di Ungheria, Romania e Slovacchia', detail: 'Ungheria (20 nov), Romania (23 nov) e Slovacchia (24 nov) aderiscono al Patto Tripartito; Bulgaria e Jugoslavia restano neutrali.' },
      { step: 13, dateLabel: '8 Set 1943', title: 'Defezione del Regno d’Italia', detail: 'L’Armistizio di Cassibile spezza il nucleo europeo dell’Asse (nasce la RSI al Nord).' },
    ],
    members: [
      { code: 'GER', role: 'Fondatore', joinStep: 0, leaveStep: 18 },
      { code: 'ITA', role: 'Fondatore', joinStep: 0.75, leaveStep: 13, exitType: 'Uscito', exitReason: 'Armistizio di Cassibile (8 settembre 1943)' },
      { code: 'JAP', role: 'Fondatore', joinStep: 0, leaveStep: 18 },
      { code: 'MAN', role: 'Membro', joinStep: 3, leaveStep: 18 },
      { code: 'HUN', role: 'Membro', joinStep: 3, leaveStep: 17, exitType: 'Uscito', exitReason: 'Occupazione sovietica / Governo provvisorio (1944–45)' },
      { code: 'ROM', role: 'Membro', joinStep: 7.5, leaveStep: 16, exitType: 'Uscito', exitReason: 'Colpo di Stato di Re Michele e passaggio agli Alleati (23 ago 1944)' },
      { code: 'SLO', role: 'Membro', joinStep: 7.5, leaveStep: 17 },
      { code: 'BUL', role: 'Membro', joinStep: 8, leaveStep: 16, exitType: 'Uscito', exitReason: 'Rivoluzione del 9 settembre 1944' },
      { code: 'CRO', role: 'Membro', joinStep: 8, leaveStep: 18 },
      { code: 'RSI', role: 'Membro', joinStep: 13, leaveStep: 17 },
      { code: 'SIA', label: 'Thailandia', role: 'Membro', joinStep: 9, leaveStep: 18 },
    ],
  },

  // 15. SEATO — PATTO DI MANILA (8 SETTEMBRE 1954)
  {
    id: 'seato',
    acronym: 'SEATO',
    name: 'SEATO · Patto di Manila',
    officialName: 'Southeast Asia Treaty Organization (Trattato di Difesa Collettiva del Sud-Est Asiatico)',
    category: 'security',
    categoryLabel: 'Sicurezza & Difesa',
    accentColor: '#0284c7',
    headquarters: 'Bangkok',
    foundedDate: '8 Settembre 1954',
    treaty: 'Trattato di Difesa Collettiva per l’Asia Sud-Orientale (Manila, 8 Settembre 1954)',
    keyFigures: 'John Foster Dulles · Anthony Eden · Richard Casey · Plaek Phibunsongkhram · Ramon Magsaysay',
    mission:
      'Contenimento collettivo dell’espansione comunista nel Sud-Est Asiatico dopo la caduta di Điện Biên Phủ e gli Accordi di Ginevra sul 17° parallelo in Vietnam, offrendo un ombrello protettivo (Protocollo) a Stato del Vietnam, Laos e Cambogia.',
    keyArticles: [
      'Art. IV (Patto di Manila): Impegno di consultazione e reazione contro attacchi armati e sovversione nell’area del trattato (limitato dagli USA all’aggressione comunista).',
      'Protocollo Aggiuntivo di Manila: Estende la designazione di area protetta a Stato del Vietnam (`SVN`), Regno del Laos (`LAO`) e Regno di Cambogia (`CAM`), impossibilitati ad aderire formalmente dagli Accordi di Ginevra.',
    ],
    organs: [
      { name: 'Consiglio dei Ministri SEATO', role: 'Organo politico annuale di consultazione strategica tra le otto potenze firmatarie.' },
      { name: 'Segretariato Permanente di Bangkok', role: 'Coordinamento politico, intelligence antinsurrezionale e scambi militari regionali in Thailandia.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 30,
        status: 'inactive',
        statusLabel: 'Non Istituita',
        phaseTitle: 'Pre-Manila (1936–1953)',
        summary:
          'Prima della caduta di Điện Biên Phủ e degli Accordi di Ginevra del luglio 1954 non esiste la SEATO (solo il trattato trilaterale ANZUS firmato nel settembre 1951).',
      },
      {
        fromStep: 31,
        toStep: 31,
        status: 'active',
        statusLabel: 'Attiva · 8 Membri Firmatari',
        phaseTitle: 'Firma del Patto di Manila (8 Settembre 1954) & Protocollo su Indocina Meridionale',
        summary:
          'L’8 settembre 1954 Stati Uniti, Regno Unito, Francia, Australia, Nuova Zelanda, Pakistan, Filippine e Thailandia firmano a Manila il Trattato istitutivo della SEATO (con sede designata a Bangkok) in risposta alla partizione del Vietnam, estendendo tramite protocollo separato una garanzia di sicurezza a Stato del Vietnam (`SVN`), Laos (`LAO`) e Cambogia (`CAM`). India, Indonesia e Birmania rifiutano di aderire privilegiando il non-allineamento.',
      },
      {
        fromStep: 32,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attiva · 8 Membri (Bangkok)',
        phaseTitle: 'Patto di Manila (SEATO) — Vertice di Karachi (Mar 1956) & Ombrello su Vietnam del Sud / Laos / Cambogia',
        summary:
          'Nel marzo 1956 il secondo Consiglio dei Ministri SEATO riunito a Karachi ribadisce il protocollo protettivo verso Repubblica del Vietnam (`SVN`), Regno del Laos (`LAO`) e Regno di Cambogia (`CAM`), mentre la Thailandia e il Pakistan (neo-proclamata Repubblica Islamica) restano pilastri regionali accanto a USA, UK, Francia, Australia, Nuova Zelanda e Filippine.',
      },
      {
        fromStep: 35,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · 8 Membri (Crisi Laos & Vietnam)',
        phaseTitle: 'Regimi Militari in Thailandia (Sarit Thanarat 20 Ott) e Pakistan (Ayub Khan 27 Ott) · Tensioni in Laos (1958)',
        summary:
          'Nel 1958 i due pilastri asiatici della SEATO passano sotto guida militare filo-occidentale (il Maresciallo Sarit Thanarat a Bangkok e il Gen. Ayub Khan in Pakistan), mentre il protocollo difensivo continua a coprire Vietnam del Sud (`SVN`), Cambogia (`CAM`) e Regno del Laos (`LAO`, passato nell’agosto 1958 al governo filo-occidentale Phoui Sananikone).',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva (In Crisi) · Notifica Uscita Pakistan (8 Nov 1972) · Legge Marziale nelle Filippine (Set 1972)',
        phaseTitle: 'Offensiva di Pasqua in Vietnam · Ritiro Pakistano dalla SEATO (8 Nov 1972) & Legge Marziale Marcos nelle Filippine',
        summary:
          'L’8 novembre 1972 il Pakistan notifica il ritiro formale dal Trattato di Manila (SEATO) dopo la secessione del Bangladesh e il riallineamento post-1971; il 21–23 settembre nelle Filippine il Presidente Ferdinand Marcos proclama la legge marziale mentre il protocollo SEATO copre ancora Saigon sotto assalto nell’Offensiva di Pasqua.',
      },
      {
        fromStep: 50,
        toStep: 53,
        status: 'crisis',
        statusLabel: 'In Crisi · Ritiro Effettivo Pakistan (8 Nov 1973) · Ritiro USA dal Vietnam & Caduta Giunta Bangkok (Ott)',
        phaseTitle: 'Ritiro Definitivo del Pakistan (8 Nov 1973) · Post-Accordi di Parigi in Indocina & Governo Civile in Thailandia',
        summary:
          'L’8 novembre 1973 diventa definitivo dopo un anno di preavviso il ritiro del Pakistan dalla SEATO (ridotta a 7 membri). Con il ritiro militare USA dal Vietnam del Sud (29 mar), lo stop ai bombardamenti in Cambogia (15 ago) e la caduta della giunta militare a Bangkok dopo la rivolta studentesca del 14–16 ottobre 1973, l’architettura militare SEATO entra in declino irreversibile.',
      },
      {
        fromStep: 54,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Sciolta (30 Giugno 1977)',
        phaseTitle: 'Scioglimento Formale della SEATO (30 Giugno 1977)',
        summary:
          "Dopo la caduta di Saigon, Phnom Penh e Vientiane nel 1975 e la decisione di smantellamento graduale, il 30 giugno 1977 l'Organizzazione del Trattato del Sud-Est Asiatico (SEATO) cessa formalmente di esistere a Bangkok dopo 22 anni di attività (il Trattato di Manila del 1954 rimane un impegno giuridico residuo tra singoli firmatari).",
      },
    ],
    milestones: [
      { step: 31, dateLabel: '8 Set 1954', title: 'Firma del Patto di Manila (SEATO)', detail: '8 nazioni firmano il Trattato di Difesa Collettiva del Sud-Est Asiatico a Manila con protocollo protettivo per SVN, LAO e CAM.' },
      { step: 32, dateLabel: '19–25 Feb 1955', title: 'Entrata in Vigore & Consiglio di Bangkok', detail: 'Ratificato il Patto di Manila; il 26 ott 1955 la neonata Repubblica del Vietnam (SVN) resta sotto il protocollo di sicurezza SEATO.' },
      { step: 54, dateLabel: '30 Giu 1977', title: 'Scioglimento Formale della SEATO', detail: 'Chiusura ufficiale del quartier generale e delle strutture permanenti della SEATO a Bangkok il 30 giugno 1977.' },
    ],
    members: [
      { code: 'USA', role: 'Fondatore', joinStep: 31 },
      { code: 'UK', role: 'Fondatore', joinStep: 31 },
      { code: 'FRA', role: 'Fondatore', joinStep: 31 },
      { code: 'AST', role: 'Fondatore', joinStep: 31 },
      { code: 'NZL', role: 'Fondatore', joinStep: 31 },
      { code: 'PAK', role: 'Fondatore', joinStep: 31, leaveStep: 49, exitType: 'Uscito', exitReason: 'Notifica di ritiro formale del Pakistan dalla SEATO l’8 novembre 1972' },
      { code: 'PHL', role: 'Fondatore', joinStep: 31 },
      { code: 'SIA', label: 'Thailandia', role: 'Fondatore', joinStep: 31 },
    ],
  },

  // 16. PATTO DI VARSAVIA (14 Maggio 1955)
  {
    id: 'patto_varsavia',
    acronym: 'PATTO DI VARSAVIA',
    name: 'Patto di Varsavia (OTV)',
    officialName: 'Trattato di Amicizia, Cooperazione e Mutua Assistenza — Organizzazione del Trattato di Varsavia',
    category: 'security',
    categoryLabel: 'Sicurezza & Blocchi',
    accentColor: '#dc2626',
    headquarters: 'Mosca (Comando Unificato) · Firma a Varsavia',
    foundedDate: '14 Maggio 1955',
    treaty: 'Trattato di Varsavia del 14 Maggio 1955',
    keyFigures: 'Nikolaj Bulganin · Nikita Chruščëv · Maresciallo Ivan Konev (1° Comandante in Capo) · Józef Cyrankiewicz',
    mission:
      'Alleanza militare integrata degli otto Stati socialisti dell’Europa orientale e centrale, istituita in risposta all’ingresso della Repubblica Federale Tedesca (Germania Ovest) nella NATO e nella UEO.',
    keyArticles: [
      'Art. 4 (Mutua Difesa): in caso di attacco armato in Europa contro uno o più firmatari, ciascuna parte presta immediata assistenza con ogni mezzo necessario, incluso l’uso della forza armata.',
      'Art. 5 (Comando Militare Unificato): istituzione del Comando Unificato delle Forze Armate a Mosca sotto il Maresciallo URSS Ivan Konev.',
    ],
    organs: [
      { name: 'Comitato Politico Consultivo', role: 'Organo politico supremo formato dai segretari generali e capi di governo degli 8 Stati membri.' },
      { name: 'Comando Unificato delle Forze Armate', role: 'Direzione strategica congiunta guidata dal Maresciallo sovietico Ivan Konev.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 31,
        status: 'inactive',
        statusLabel: 'Non Istituito',
        phaseTitle: 'Trattati Bilaterali Orientali & Conferenza di Mosca (Pre-Maggio 1955)',
        summary:
          'Prima del 14 maggio 1955 il blocco sovietico si regge su trattati bilaterali e sul Comecon; solo dopo l’ingresso della Germania Ovest nella NATO (9 maggio 1955) nasce il Patto di Varsavia.',
      },
      {
        fromStep: 32,
        toStep: 32,
        status: 'active',
        statusLabel: 'Attivo · 8 Membri (Comando Konev)',
        phaseTitle: 'Fondazione a Varsavia (14 Maggio 1955) & Trattato di Sovranità URSS–RDT (20 Settembre 1955)',
        summary:
          'Cinque giorni dopo l’ingresso della BRD nella NATO, il 14 maggio 1955 URSS, Albania, Bulgaria, Cecoslovacchia, Germania Est (`DDR`), Polonia, Romania e Ungheria firmano a Varsavia il trattato ventennale di difesa reciproca sotto il Comando Unificato del Mar. Ivan Konev. Il 20 settembre 1955 Mosca firma il trattato di piena sovranità con la RDT (contemporaneamente la neutralità austriaca del Trattato di Stato 15 mag sblocca il ritiro sovietico dall’Austria).',
      },
      {
        fromStep: 33,
        toStep: 33,
        status: 'crisis',
        statusLabel: 'Crisi 1956 · Ungheria & Polonia',
        phaseTitle: 'Ottobre Polacco (19–21 Ott) · Ritiro Annunciato di Nagy (1° Nov) & Operazione Turbine in Ungheria (4–11 Nov 1956)',
        summary:
          'Nel 1956 il Patto di Varsavia affronta la sua prima grande crisi interna: nell’Ottobre Polacco (19–21 ott), Władysław Gomułka ottiene il rimpatrio dei consiglieri sovietici (mar. Rokossovskij) mantenendo però la Polonia (`POL`) nell’Alleanza; in Ungheria il governo Imre Nagy proclama l’1° novembre l’uscita dal Patto di Varsavia e la neutralità, provocando l’intervento corazzato sovietico dell’Operazione Turbine (4–11 nov) che riporta l’Ungheria (`HUN`) sotto János Kádár nel Patto.',
      },
      {
        fromStep: 34,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attivo · 8 Membri (Normalizzazione & Era Sputnik 1957)',
        phaseTitle: 'Accordi Militari Sovietico–Ungheresi (27 Mag 1957), Consolidamento Chruščëv & Sputnik 1 (4 Ott 1957)',
        summary:
          'Dopo la crisi del 1956, gli 8 membri del Patto di Varsavia consolidano la propria coesione militare (accordo di stazionamento truppe URSS in Ungheria del 27 maggio 1957) mentre Mosca inaugura l’era missilistica intercontinentale con Sputnik 1 (4 ott) e Sputnik 2 (3 nov 1957).',
      },
      {
        fromStep: 35,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attivo · 8 Membri (Muro di Berlino Ago 1961)',
        phaseTitle: 'Vertice di Mosca, Costruzione del Muro di Berlino (12–13 Ago 1961) & XXII Congresso PCUS',
        summary:
          'Dopo il vertice di Vienna Krusciov–Kennedy (giugno 1961), i Paesi del Patto di Varsavia avallano la chiusura settoriale a Berlino da parte della RDT (12–13 agosto 1961, Muro di Berlino) mentre crescono le frizioni ideologiche tra Mosca e l’Albania di Enver Hoxha al XXII Congresso del PCUS.',
      },
      {
        fromStep: 39,
        toStep: 44,
        status: 'active',
        statusLabel: 'Attivo · 8 Membri (Crisi di Cuba Ott 1962 & Dissidio URSS–Albania)',
        phaseTitle: 'Allerta nella Crisi dei Missili di Cuba (Ott 1962) & Rafforzamento Frontiera di Berlino',
        summary:
          'Durante la Crisi d’Ottobre a Cuba (16–28 ottobre 1962) le forze del Patto di Varsavia vengono poste in massima prontezza operativa; l’Albania di Enver Hoxha rimane de jure firmataria pur avendo sospeso de facto la partecipazione alle attività congiunte.',
      },
      {
        fromStep: 45,
        toStep: 45,
        status: 'crisis',
        statusLabel: 'Crisi & 7 Membri Attivi (Operazione Danubio Ago · Ritiro Formale Albania 13 Set 1968)',
        phaseTitle: 'Invasione della Cecoslovacchia (20–21 Ago) · Dottrina Brežnev & Uscita Formale Albania (13 Set 1968)',
        summary:
          'Nella notte tra il 20 e il 21 agosto 1968 cinque Paesi del Patto (`SOV`, `POL`, `DDR`, `HUN`, `BUL`, con l’astensione della Romania `ROM`) invadono la Cecoslovacchia (`CZE`, Operazione Danubio) schiacciando la Primavera di Praga; il trattato del 16 ottobre istituisce in `CZE` il Gruppo Centrale delle Forze URSS. Il 13 settembre 1968 l’Albania (`ALB`) denuncia formalmente il Trattato ritirandosi dall’alleanza (7 membri attivi).',
      },
      {
        fromStep: 46,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (Appello di Budapest Mar 1969 · Normalizzazione ČSSR & Allerta Sino-Sovietica)',
        phaseTitle: 'Appello di Budapest (17 Mar 1969) · Federazione/Normalizzazione ČSSR (`CZE`) & Crisi Ussuri (`SOV` vs `CCP_CHI`)',
        summary:
          'Con l’Albania ormai ritirata (7 membri attivi), il Comitato Politico Consultivo del Patto di Varsavia lancia l’Appello di Budapest del 17 marzo 1969 per una conferenza paneuropea sulla sicurezza, mentre mantiene il Gruppo Centrale delle Forze nella federata ČSSR (`CZE`, Husák dal 17 apr) sullo sfondo degli scontri sino-sovietici sull’Ussuri e nello Xinjiang.',
      },
      {
        fromStep: 47,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (Trattati Ostpolitik Mosca & Varsavia · Proteste Baltico & Gierek in POL)',
        phaseTitle: 'Trattati Ostpolitik (Mosca 12 Ago · Varsavia 7 Dic 1970) · Crisi Operaia sul Baltico & Edward Gierek in Polonia',
        summary:
          'Nel 1970 i 7 Paesi attivi del Patto di Varsavia firmano gli storici accordi di distensione con Bonn: il Trattato di Mosca (12 ago, URSS–RFT) e il Trattato di Varsavia (7 dic, riconoscimento linea Oder–Neisse). A metà dicembre le proteste sul Baltico portano alle dimissioni di Władysław Gomułka e all’ascesa di Edward Gierek (20 dic) a capo del POUP in Polonia.',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (Vertice di Praga Gen 1972 · SALT I/ABM Mag & Grundlagenvertrag Dic 1972)',
        phaseTitle: 'Dichiarazione di Praga (26 Gen 1972) · Trattati SALT I/ABM (26 Mag) & Grundlagenvertrag BRD–DDR (21 Dic 1972)',
        summary:
          'Nel gennaio 1972 a Praga i 7 membri del Patto di Varsavia rilanciano l’iniziativa per la sicurezza europea; in maggio USA e URSS siglano SALT I e ABM a Mosca, e il 21 dicembre RFT e RDT firmano il Grundlagenvertrag a Berlino Est. Nel luglio 1972 Sadat espelle però i consiglieri militari sovietici dall’Egitto.',
      },
      {
        fromStep: 50,
        toStep: 61,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (DDR all’ONU 18 Set 1973 · Apertura CSCE Helsinki · Ponte Aereo Kippur Ott 1973)',
        phaseTitle: 'Ammissione DDR all’ONU (18 Set 1973), Conferenza CSCE di Helsinki & Ponte Aereo Sovietico nella Guerra del Kippur',
        summary:
          'Nel 1973 la Repubblica Democratica Tedesca entra all’ONU (18 set) coronando il riconoscimento internazionale del blocco orientale mentre a Helsinki si apre la prima fase della Conferenza CSCE (lug). Durante la Guerra del Kippur (6–25 ott), l’URSS attiva un massiccio ponte aereo e navale verso Egitto e Siria fino alle risoluzioni di tregua.',
      },
      {
        fromStep: 62,
        toStep: 62,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (Rinnovo Trattato di Varsavia 26 Apr 1985 · Ascesa Gorbačëv 11 Mar · Ginevra Nov)',
        phaseTitle: 'Rinnovo Ventennale del Trattato di Varsavia (26 Apr 1985) & Ascesa di Michail Gorbačëv',
        summary:
          'L’11 marzo 1985, dopo la morte di Konstantin Černenko, Michail Gorbačëv diviene Segretario Generale del PCUS avviando le prime riforme (Uskorenie); il 26 aprile a Varsavia i 7 membri attivi (`SOV`, `BUL`, `CZE`, `DDR`, `HUN`, `POL`, `ROM`) rinnovano il Patto di Varsavia per altri 20 anni prima del Vertice di Ginevra USA–URSS (19–21 nov).',
      },
      {
        fromStep: 63,
        toStep: 63,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (Černobyl’ 26 Apr · Glasnost’ & Perestrojka · Vertice Reykjavík Ott · Pre-INF 1987)',
        phaseTitle: 'Impatto di Černobyl’ (26 Apr 1986), Glasnost’ / Perestrojka & Vertice di Reykjavík (11–12 Ott)',
        summary:
          'Il disastro nucleare di Černobyl’ (26 apr 1986) imprime un’accelerazione decisiva alla Glasnost’ e alla Perestrojka nell’URSS di Gorbačëv mentre prosegue l’impegno militare sovietico in Afghanistan e la ricerca missilistica in Oriente. All’11–12 ottobre il Vertice di Reykjavík esplora l’opzione zero sugli euromissili ma si blocca sullo scudo spaziale SDI (il Trattato INF sarà firmato solo l’8 dicembre 1987).',
      },
      {
        fromStep: 64,
        toStep: 64,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (Firma Trattato INF 8 Dic · In Vigore Giu 1988 · Glasnost’ & Op. Magistral)',
        phaseTitle: 'Firma Trattato INF (8 Dic 1987 · Pre-Ratifica 1988) · Mathias Rust, El’cin & Operazione Magistral',
        summary:
          'L’8 dicembre 1987 Michail Gorbačëv firma con Ronald Reagan il Trattato INF per l’eliminazione dei missili a raggio intermedio SS-20 e Pershing II/Cruise (entrata in vigore solo il 1° giugno 1988). In URSS il volo di Mathias Rust sulla Piazza Rossa (28 mag) e l’estromissione di Boris El’cin a Mosca (nov) accompagnano la Perestrojka e l’Operazione Magistral in Afghanistan.',
      },
      {
        fromStep: 65,
        toStep: 65,
        status: 'active',
        statusLabel: 'Attivo · 7 Membri (INF in Vigore 1° Giu · Riduzione Unilaterale -500k Dic · Ungheria Károly Grósz · Pre-1989)',
        phaseTitle: 'Trattato INF in Vigore (1° Giu), Taglio Unilaterale -500.000 Truppe (7 Dic) & Successione Kádár–Grósz in Ungheria',
        summary:
          'I 7 membri attivi del Patto di Varsavia (`SOV`, `BUL`, `CZE`, `DDR`, `HUN`, `POL`, `ROM`) vedono l’entrata in vigore del Trattato INF (1° giu) e l’annuncio di Michail Gorbačëv all’ONU (7 dic 1988) di una riduzione unilaterale di 500.000 soldati e migliaia di carri dall’Europa orientale. In Ungheria Károly Grósz succede a János Kádár (22 mag), mentre in Polonia si prepara ma non è ancora aperta la Tavola Rotonda (feb 1989) e il Muro di Berlino resta intatto.',
      },
      {
        fromStep: 66,
        toStep: 66,
        status: 'active',
        statusLabel: 'Formalmente Attivo · 7 Membri (Svuotamento Politico · Fine Dottrina Brežnev · Crollo Regimi Est)',
        phaseTitle: 'Svuotamento Politico del Patto: Rivoluzioni del 1989, Dottrina Sinatra & Caduta del Muro di Berlino',
        summary:
          'I 7 membri (`SOV`, `BUL`, `CZE`, `DDR`, `HUN`, `POL`, `ROM`) restano formalmente nel Patto fino allo scioglimento del 1991, ma nell’autunno 1989 l’alleanza si svuota politicamente. Mosca adotta la "Dottrina Sinatra" rifiutando l’intervento militare: cadono i monopoli comunisti in Polonia (Mazowiecki), Ungheria (Repubblica), RDT (Muro 9 nov), Bulgaria (Živkov), Cecoslovacchia (Havel) e Romania (Ceaușescu).',
      },
      {
        fromStep: 67,
        toStep: 67,
        status: 'active',
        statusLabel: 'Formalmente Attivo · 6 Membri (Uscita DDR 3 Ott 1990 · Firma CFE 19 Nov · Scioglimento Solo 1991)',
        phaseTitle: 'Uscita della Germania Est (3 Ott 1990), Firma del Trattato CFE & Agonia del Patto (6 Membri)',
        summary:
          'Dopo l’uscita formale della RDT (24 set / riunificazione 3 ott 1990), il Patto di Varsavia scende a 6 membri (SOV, BUL, CZE, HUN, POL, ROM). Il 19 novembre firma a Parigi il Trattato CFE sulle forze convenzionali insieme alla NATO; le strutture militari e il trattato politico restano formalmente in vita fino al 31 marzo / 1° luglio 1991.',
      },
      {
        fromStep: 68,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Disciolto · Strutture Militari 31 Mar / Praga 1° Luglio 1991',
        phaseTitle: 'Scioglimento Definitivo del Patto di Varsavia (1° Luglio 1991)',
        summary:
          'Le strutture militari integrate cessano il 31 marzo 1991 e il 1° luglio 1991 a Praga i sei membri residui (URSS, Bulgaria, Cecoslovacchia, Ungheria, Polonia, Romania) firmano il protocollo di scioglimento definitivo del Patto di Varsavia.',
      },
    ],
    milestones: [
      { step: 32, dateLabel: '14 Mag 1955', title: 'Firma del Patto di Varsavia (8 Stati)', detail: 'Risposta immediata al riarmo e all’ingresso della Germania Ovest nella NATO (9 maggio 1955).' },
      { step: 32, dateLabel: '20 Set 1955', title: 'Trattato di Sovranità URSS–DDR', detail: 'Abolita l’Alta Commissione Sovietica; la Germania Est diviene pilastro sovrano avanzato del Patto.' },
      { step: 33, dateLabel: '19 Ott – 11 Nov 1956', title: 'Crisi di Polonia & Rivoluzione Ungherese', detail: 'Gomułka mantiene la Polonia nel Patto; l’Operazione Turbine annulla il ritiro ungherese di Nagy insediando Kádár.' },
      { step: 35, dateLabel: 'Mag–Nov 1958', title: 'Ritiro Sovietico da Romania & Ultimatum su Berlino', detail: 'Mosca evacua le truppe stanziate in Romania (giu–lug 1958) e apre la crisi diplomatica su Berlino Ovest (nov 1958).' },
      { step: 45, dateLabel: '20–21 Ago & 13 Set 1968', title: 'Operazione Danubio & Ritiro Formale dell’Albania (7 Membri)', detail: 'Invasione della Cecoslovacchia e Dottrina Brežnev; l’Albania esce formalmente dal Patto il 13 settembre 1968.' },
      { step: 62, dateLabel: '11 Mar, 26 Apr & 19–21 Nov 1985', title: 'Gorbačëv al Cremlino & Rinnovo Ventennale del Patto di Varsavia', detail: 'Ascesa di Michail Gorbačëv dopo la morte di Černenko (10–11 mar); proroga di 20 anni del Trattato a Varsavia (26 apr) e Vertice di Ginevra (nov).' },
      { step: 63, dateLabel: '26 Apr & 11–12 Ott 1986', title: 'Disastro di Černobyl’ (Glasnost’) & Vertice di Reykjavík (Pre-INF 1987)', detail: 'Ricadute politiche ed ambientali di Černobyl’ sul blocco sovietico; apertura sul disarmo a Reykjavík (senza firma per l’SDI).' },
      { step: 64, dateLabel: '28 Mag & 8 Dic 1987', title: 'Mathias Rust a Mosca & Firma del Trattato INF a Washington', detail: 'Volo di Mathias Rust fino alla Piazza Rossa (28 mag); firma del Trattato INF USA–URSS l’8 dicembre (entrata in vigore 1° giu 1988).' },
      { step: 65, dateLabel: '22 Mag, 1° Giu & 7 Dic 1988', title: 'Grósz in Ungheria, INF in Vigore & Taglio Sovietico -500k all’ONU', detail: 'Károly Grósz sostituisce János Kádár a Budapest; entra in vigore l’INF e Gorbačëv annuncia il ritiro di 500.000 uomini dall’Est (pre-Tavola Rotonda/Muro 1989).' },
      { step: 66, dateLabel: 'Ago – Dic 1989', title: 'Dottrina Sinatra, Crollo del Blocco Est & Condanna Invasione 1968', detail: 'Il Vertice di Mosca del 4 dicembre 1989 condanna formalmente l’invasione della Cecoslovacchia del 1968; tutti i regimi monopartitici satellite crollano senza intervento sovietico.' },
      { step: 67, dateLabel: '24 Set / 3 Ott & 19 Nov 1990', title: 'Uscita RDT (6 Membri) & Firma del Trattato CFE a Parigi', detail: 'Con la riunificazione tedesca restano 6 membri nel Patto; a Parigi viene firmato il Trattato CFE (scioglimento definitivo solo mar–lug 1991).' },
    ],
    members: [
      { code: 'SOV', role: 'Fondatore', joinStep: 32, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento definitivo del Patto di Varsavia (Praga, 1° luglio 1991)' },
      { code: 'ALB', label: 'Albania (Uscita Formale 13 Set 1968)', role: 'Fondatore', joinStep: 32, leaveStep: 45, exitType: 'Uscito', exitReason: 'Ritiro formale approvato dall’Assemblea Popolare di Tirana il 13 Settembre 1968 in condanna dell’invasione della Cecoslovacchia' },
      { code: 'BUL', role: 'Fondatore', joinStep: 32, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento definitivo del Patto di Varsavia (Praga, 1° luglio 1991)' },
      { code: 'CZE', role: 'Fondatore', joinStep: 32, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento definitivo del Patto di Varsavia (Praga, 1° luglio 1991)' },
      { code: 'DDR', label: 'Germania Est (RDT · Uscita 3 Ott 1990)', role: 'Fondatore', joinStep: 32, leaveStep: 67, exitType: 'Uscito', exitReason: 'Ritiro dalla struttura militare il 24 settembre 1990 e cessazione dello Stato con la riunificazione tedesca del 3 ottobre 1990' },
      { code: 'HUN', role: 'Fondatore', joinStep: 32, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento definitivo del Patto di Varsavia (Praga, 1° luglio 1991)' },
      { code: 'POL', role: 'Fondatore', joinStep: 32, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento definitivo del Patto di Varsavia (Praga, 1° luglio 1991)' },
      { code: 'ROM', role: 'Fondatore', joinStep: 32, leaveStep: 68, exitType: 'Uscito', exitReason: 'Scioglimento definitivo del Patto di Varsavia (Praga, 1° luglio 1991)' },
    ],
  },

  // 17. PATTO DI BAGHDAD (METO / FUTURA CENTO, 1955)
  {
    id: 'patto_baghdad',
    acronym: 'PATTO DI BAGHDAD',
    name: 'Patto di Baghdad (METO / CENTO)',
    officialName: 'Organizzazione del Trattato del Medio Oriente (Patto di Mutua Cooperazione di Baghdad)',
    category: 'security',
    categoryLabel: 'Sicurezza & Blocchi',
    accentColor: '#0ea5e9',
    headquarters: 'Baghdad',
    foundedDate: '24 Febbraio 1955',
    treaty: 'Patto di Mutua Cooperazione Iraq–Turchia (Baghdad, 24 Febbraio 1955)',
    keyFigures: 'Nuri al-Sa\'id (Iraq) · Adnan Menderes (Turchia) · Anthony Eden / Harold Macmillan (UK) · Hossein Ala\' (Iran)',
    mission:
      'Alleanza difensiva mediorientale lungo la "fascia settentrionale" (Northern Tier) promossa da Regno Unito e Stati Uniti per contenere la penetrazione sovietica in Medio Oriente.',
    keyArticles: [
      'Art. 1 (Cooperazione per la Sicurezza e la Difesa): impegno alla mutua assistenza difensiva tra gli Stati del Levante, dell’altopiano iranico e della frontiera meridionale sovietica.',
    ],
    organs: [
      { name: 'Consiglio Permanente dei Ministri di Baghdad', role: 'Coordinamento politico-militare (prima sessione inaugurale a Baghdad, nov 1955).' },
      { name: 'Comitato Militare & Segretariato', role: 'Pianificazione di difesa aerea e controllo strategico tra Golfo Persico, Turchia e Balucistan.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 31,
        status: 'inactive',
        statusLabel: 'Non Istituito',
        phaseTitle: 'Pre-1955 — Trattato Bilaterale Turco-Pakistano (Apr 1954)',
        summary:
          'Fino al dicembre 1954 esiste soltanto l’accordo bilaterale di amicizia tra Turchia e Pakistan (2 apr 1954): il Patto di Baghdad nascerà il 24 febbraio 1955.',
      },
      {
        fromStep: 32,
        toStep: 34,
        status: 'active',
        statusLabel: 'Attivo · 5 Membri (Baghdad · Pre-1958)',
        phaseTitle: 'Patto di Baghdad (IRQ, TUR, UK, PAK, IRN) — Impatto Politico della Crisi di Suez (Nov–Dic 1956)',
        summary:
          'Al 31 dicembre 1956 il Patto di Baghdad riunisce i cinque firmatari (Iraq, Turchia, Regno Unito, Pakistan e Iran), pur attraversando forti tensioni interne nel novembre 1956 quando i quattro membri musulmani condannano l’attacco anglo-francese-israeliano a Suez riunendosi temporaneamente senza Londra a Teheran.',
      },
      {
        fromStep: 35,
        toStep: 35,
        status: 'crisis',
        statusLabel: 'Crisi · Ritiro De Facto dell’Iraq (14 Lug 1958)',
        phaseTitle: 'Rivoluzione del 14 Luglio a Baghdad · Sospensione De Facto Irachena & Trasferimento Sede ad Ankara',
        summary:
          'Dopo la Rivoluzione del 14 luglio 1958 a Baghdad (rovesciamento della monarchia hascemita e ascesa del Gen. Abd al-Karim Qasim), la neonata Repubblica d’Iraq cessa immediatamente ogni partecipazione al Patto di Baghdad (il ritiro formale avverrà nel marzo 1959 con ridenominazione in CENTO e sede permanente trasferita ad Ankara).',
      },
      {
        fromStep: 36,
        toStep: 55,
        status: 'active',
        statusLabel: 'Attiva · CENTO (4 Membri + Supporto USA · Sede Ankara)',
        phaseTitle: 'Uscita Formale Iraq (24 Mar 1959) · CENTO (Central Treaty Organization — Ankara)',
        summary:
          'Il 24 marzo 1959 la Repubblica dell’Iraq (`IRQ`) notifica il ritiro formale dal Patto di Baghdad; dal 19 agosto 1959 i restanti quattro membri — Regno Unito (`UK`), Turchia (`TUR`), Iran (`IRN`) e Pakistan (`PAK`), affiancati dagli Stati Uniti — operano come CENTO (Central Treaty Organization) ad Ankara, mantenendo l’alleanza anche dopo il golpe turco del 27 maggio 1960.',
      },
      {
        fromStep: 56,
        toStep: 99,
        status: 'dissolved',
        statusLabel: 'Sciolta (16 Marzo 1979)',
        phaseTitle: 'Ritiro di Iran & Pakistan e Scioglimento Formale della CENTO (16 Marzo 1979)',
        summary:
          'Travolta dalla Rivoluzione Islamica in Iran, l’11–12 marzo 1979 sia la Repubblica Islamica dell’Iran (`IRN`) che il Pakistan (`PAK`) notificano il ritiro dalla CENTO; il 16 marzo 1979 la Turchia dichiara lo scioglimento formale dell’organizzazione difensiva dopo 24 anni.',
      },
    ],
    milestones: [
      { step: 32, dateLabel: '24 Feb 1955', title: 'Firma del Patto a Baghdad (Iraq & Turchia)', detail: 'Nuri al-Sa\'id e Adnan Menderes varano il perno mediorientale anti-sovietico.' },
      { step: 32, dateLabel: '5 Apr – 3 Nov 1955', title: 'Ingresso di Regno Unito, Pakistan e Iran', detail: 'Con l’adesione britannica (apr), pakistana (set) e iraniana (nov) si chiude la cintura del Northern Tier.' },
      { step: 35, dateLabel: '14 Lug – Ott 1958', title: 'Rivoluzione Irachena · Paralisi di Baghdad & Spostamento ad Ankara', detail: 'Il governo Qasim congela l’adesione irachena al Patto (uscita formale mar 1959) spostando il baricentro politico ad Ankara.' },
      { step: 36, dateLabel: '24 Mar & 19 Ago 1959', title: 'Ritiro Formale Iraq & Nascita della CENTO (Ankara)', detail: 'L’Iraq si ritira formalmente il 24 marzo; dal 19 agosto 1959 l’alleanza assume il nome ufficiale CENTO ad Ankara con UK, TUR, IRN, PAK e sostegno USA.' },
      { step: 56, dateLabel: '11–16 Mar 1979', title: 'Scioglimento Formale della CENTO', detail: 'Dopo l’uscita di Iran rivoluzionario e Pakistan (11–12 mar), la CENTO viene ufficialmente sciolta ad Ankara il 16 marzo 1979.' },
    ],
    members: [
      { code: 'IRQ', label: 'Iraq', role: 'Fondatore', joinStep: 32, leaveStep: 35, exitType: 'Uscito', exitReason: 'Rivoluzione repubblicana del 14 lug 1958 (ritiro de facto immediato · formale mar 1959)' },
      { code: 'TUR', label: 'Turchia', role: 'Fondatore', joinStep: 32 },
      { code: 'UK', label: 'Regno Unito', role: 'Membro', joinStep: 32 },
      { code: 'PAK', label: 'Pakistan', role: 'Membro', joinStep: 32 },
      { code: 'IRN', label: 'Iran', role: 'Membro', joinStep: 32 },
    ],
  },

  // 18. OPEC — ORGANIZZAZIONE DEI PAESI ESPORTATORI DI PETROLIO (14 SETTEMBRE 1960)
  {
    id: 'opec',
    acronym: 'OPEC',
    name: 'OPEC · Paesi Esportatori di Petrolio',
    officialName: 'Organization of the Petroleum Exporting Countries (Conferenza di Baghdad)',
    category: 'regional',
    categoryLabel: 'Cooperazione Economica & Energia',
    accentColor: '#15803d',
    headquarters: 'Conferenza di Baghdad · Segretariato Provvisorio a Ginevra (1960)',
    foundedDate: '14 Settembre 1960',
    treaty: 'Accordo della Conferenza Petrolifera di Baghdad (10–14 Settembre 1960)',
    keyFigures: 'Juan Pablo Pérez Alfonzo (Venezuela) · Abdullah Tariki (Arabia Saudita) · Fuad Rouhani (Iran) · Talaat al-Shaibani (Iraq)',
    mission:
      'Coordinare e unificare le politiche petrolifere dei Paesi membri produttori, difendendo i prezzi del greggio dalle riduzioni unilaterali imposte dal cartello occidentale delle "Sette Sorelle".',
    keyArticles: [
      'Risoluzione I.1 (Baghdad, 14 Settembre 1960): richiesta alle compagnie concessionarie di mantenere prezzi equi e stabili consultando preventivamente i governi produttori.',
      'Risoluzione I.2: istituzione formale dell’OPEC quale organismo intergovernativo permanente tra i cinque Stati produttori fondatori.',
    ],
    organs: [
      { name: 'Conferenza dell’OPEC', role: 'Organo supremo composto dai ministri del Petrolio di Iran, Iraq, Arabia Saudita, Venezuela e Kuwait.' },
      { name: 'Segretariato Provvisorio', role: 'Struttura tecnico-statistica istituita dopo il vertice di Baghdad per coordinare la difesa dei posted prices.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 36,
        status: 'inactive',
        statusLabel: 'Non Istituita',
        phaseTitle: 'Pre-OPEC — Egemonia delle "Sette Sorelle" & Tagli Unilaterali dei Prezzi (1959–Ago 1960)',
        summary:
          'Fino al settembre 1960 le sette maggiori compagnie petrolifere internazionali ("Sette Sorelle") fissano unilateralmente il prezzo di riferimento del greggio mediorientale; i tagli di prezzo imposti nell’agosto 1960 spingono i produttori a convocare la Conferenza di Baghdad.',
      },
      {
        fromStep: 37,
        toStep: 37,
        status: 'active',
        statusLabel: 'Attiva · 5 Paesi Fondatori (Conferenza di Baghdad)',
        phaseTitle: 'Fondazione dell’OPEC alla Conferenza di Baghdad (10–14 Settembre 1960)',
        summary:
          'Il 14 settembre 1960 a Baghdad, Iran (`IRN`), Iraq (`IRQ`), Arabia Saudita (`SAU`), Venezuela (`VEN`) e lo Sceiccato del Kuwait (`UK`, ancora protettorato britannico fino al giugno 1961) fondano ufficialmente l’OPEC su impulso di Juan Pablo Pérez Alfonzo e Abdullah Tariki per difendere la sovranità sulle risorse petrolifere e i prezzi del greggio.',
      },
      {
        fromStep: 38,
        toStep: 38,
        status: 'active',
        statusLabel: 'Attiva · 5 Membri Sovrani (Incluso Kuwait Indipendente)',
        phaseTitle: 'Conferenza OPEC di Caracas (Gen) & Teheran (Ott 1961) — Kuwait Membro Sovrano (19 Giu 1961)',
        summary:
          'Nel 1961 l’OPEC adotta lo statuto formale alla Conferenza di Caracas (gennaio) e fissa il segretariato permanente a Ginevra; dal 19 giugno 1961 il Kuwait (`KWT`) vi siede quale Stato pienamente sovrano accanto a Iran, Iraq, Arabia Saudita e Venezuela.',
      },
      {
        fromStep: 39,
        toStep: 47,
        status: 'active',
        statusLabel: 'Attiva · 7 Membri (+Libia `LBY` & Indonesia `IDN` · Giu 1962)',
        phaseTitle: 'Primo Allargamento OPEC (Giu 1962): Adesione del Regno di Libia (`LBY`) & dell’Indonesia (`IDN`)',
        summary:
          'Alla IV Conferenza di Ginevra (giugno 1962) il Regno Unito di Libia (`LBY`) e la Repubblica d’Indonesia (`IDN`) entrano ufficialmente nell’OPEC accanto ai 5 fondatori (`IRN`, `IRQ`, `SAU`, `VEN`, `KWT`), portando l’organizzazione a 7 Paesi esportatori.',
      },
      {
        fromStep: 48,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · 11 Membri (Accordi Teheran Feb & Tripoli Apr 1971 · +NGA · QAT & ARE Sovrani)',
        phaseTitle: 'Accordi di Teheran (14 Feb) e Tripoli (2 Apr 1971) · Ingresso Nigeria (Lug) · Qatar (QAT) & EAU/Abu Dhabi (ARE) Sovrani',
        summary:
          'Nel 1971 l’OPEC rafforza il potere contrattuale sui prezzi del greggio con gli accordi di Teheran (14 feb) e Tripoli (2 apr). La Nigeria (NGA) entra come 11° membro (luglio 1971); Qatar (QAT, già membro dal 1961) ed Emirati Arabi Uniti (ARE, continuità del seggio di Abu Dhabi membro dal 1967) vi partecipano ora come Stati sovrani.',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · 11 Membri (Nazionalizzazione IPC Iraq 1° Giu 1972 · Accordo di Ginevra Partecipazione)',
        phaseTitle: 'Nazionalizzazione Iraq Petroleum Company (1° Giu 1972) · Prima Spinta OPEC su Partecipazione Statale (25%)',
        summary:
          'Nel 1972 gli 11 membri OPEC avviano l’offensiva sulla sovranità petrolifera: il 1° giugno l’Iraq nazionalizza l’Iraq Petroleum Company (IPC) e il 20 gennaio/ottobre i paesi del Golfo siglano gli accordi di Ginevra e New York sulla partecipazione statale iniziale del 25% nelle concessioni petrolifere (Ecuador entrerà solo nel 1973).',
      },
      {
        fromStep: 50,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri (+Ecuador Nov 1973) · Embargo Petrolifero d’Ottobre & Shock Prezzi 4x',
        phaseTitle: 'Shock Petrolifero dell’Ottobre 1973 (Guerra del Kippur · Embargo OAPEC) & Ingresso dell’Ecuador (12° Membro)',
        summary:
          'Tra il 16–17 ottobre e il dicembre 1973, in risposta al ponte aereo USA a favore di Israele nella Guerra del Kippur, i produttori OPEC del Golfo e i membri OAPEC alzano unilateralmente i prezzi del greggio (quadruplicati da ~3 a ~11,65 dollari/barile tra Kuwait ott e Teheran dic) accompagnati da embargo e tagli produttivi verso Stati Uniti e Paesi Bassi; a novembre aderisce l’Ecuador (ECU, 12° membro).',
      },
    ],
    milestones: [
      { step: 37, dateLabel: '10–14 Set 1960', title: 'Conferenza di Baghdad & Fondazione OPEC', detail: 'Iran, Iraq, Arabia Saudita, Venezuela e Kuwait (protettorato UK) istituiscono ufficialmente l’OPEC contro i tagli unilaterali ai prezzi del greggio.' },
      { step: 38, dateLabel: '19 Giu & Ott 1961', title: 'Kuwait Sovrano nell’OPEC & Segretariato a Ginevra', detail: 'Con l’indipendenza del Kuwait (19 giugno 1961), tutti e cinque i fondatori OPEC siedono come Stati sovrani.' },
    ],
    members: [
      { code: 'IRN', label: 'Iran', role: 'Fondatore', joinStep: 37 },
      { code: 'IRQ', label: 'Iraq', role: 'Fondatore', joinStep: 37 },
      { code: 'SAU', label: 'Arabia Saudita', role: 'Fondatore', joinStep: 37 },
      { code: 'VEN', label: 'Venezuela', role: 'Fondatore', joinStep: 37 },
      { code: 'UK', label: 'Kuwait (Protettorato UK)', role: 'Fondatore', joinStep: 37, leaveStep: 38 },
      { code: 'KWT', label: 'Kuwait (Stato Sovrano)', role: 'Fondatore', joinStep: 38 },
      { code: 'LBY', label: 'Regno di Libia', role: 'Membro', joinStep: 39 },
      { code: 'IDN', label: 'Indonesia', role: 'Membro', joinStep: 39 },
      { code: 'QAT', label: 'Qatar (Stato Sovrano)', role: 'Membro', joinStep: 48 },
      { code: 'ARE', label: 'Emirati Arabi Uniti (Abu Dhabi)', role: 'Membro', joinStep: 48 },
      { code: 'DZA', label: 'Algeria (Lug 1969)', role: 'Membro', joinStep: 46 },
      { code: 'NGA', label: 'Nigeria (Lug 1971)', role: 'Membro', joinStep: 48 },
      { code: 'ECU', label: 'Ecuador (Nov 1973)', role: 'Membro', joinStep: 50 },
    ],
  },

  // 19. ORGANIZZAZIONE DELL'UNITÀ AFRICANA — OUA / OAU (25 Maggio 1963)
  {
    id: 'oua',
    acronym: 'OUA / OAU',
    name: "Organizzazione dell'Unità Africana",
    officialName: "Organizzazione dell'Unità Africana — OUA (Organization of African Unity)",
    category: 'regional',
    categoryLabel: 'Integrazione Regionale & Pan-Africana',
    accentColor: '#16a34a',
    headquarters: 'Addis Abeba (Impero d’Etiopia)',
    foundedDate: '25 Maggio 1963',
    treaty: 'Carta dell’Organizzazione dell’Unità Africana (Addis Abeba, 25 Maggio 1963)',
    keyFigures: 'Hailé Selassié I (Etiopia) · Kwame Nkrumah (Ghana) · Gamal Abdel Nasser (RAU) · Ahmed Ben Bella (Algeria) · Julius Nyerere (Tanganica) · Modibo Keïta (Mali)',
    mission:
      'Promuovere l’unità e la solidarietà tra gli Stati africani, difendere sovranità e integrità territoriale dei confini post-coloniali e sradicare ogni forma di colonialismo dal continente.',
    keyArticles: [
      'Art. II–III (Carta di Addis Abeba, 25 Maggio 1963): uguaglianza sovrana, non ingerenza, risoluzione pacifica delle controversie e sostegno ai movimenti di liberazione nazionale.',
      'Istituzione del Comitato di Liberazione Africana (sede Dar es Salaam) per assistere i movimenti anticoloniali in Guinea-Bissau, Angola, Mozambico e Africa australe.',
    ],
    organs: [
      { name: 'Assemblea dei Capi di Stato e di Governo', role: 'Organo supremo dell’OUA convocato annualmente per definire gli indirizzi politici continentali.' },
      { name: 'Consiglio dei Ministri & Segretariato Generale (Addis Abeba)', role: 'Organo esecutivo e amministrativo permanente con sede nella capitale etiopica.' },
      { name: 'Comitato di Liberazione (Dar es Salaam)', role: 'Organo incaricato di coordinare il supporto politico e materiale ai movimenti anticoloniali.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 39,
        status: 'inactive',
        statusLabel: 'Non Ancora Istituita (Fondata il 25 Maggio 1963)',
        phaseTitle: 'Pre-Istituzione — Gruppi di Casablanca & Monrovia (1961–1962)',
        summary:
          "Prima del 25 maggio 1963 gli Stati africani indipendenti sono divisi tra il Gruppo progressista di Casablanca e il Gruppo moderato di Monrovia; la Carta dell'OUA sarà firmata ad Addis Abeba il 25 maggio 1963.",
      },
      {
        fromStep: 40,
        toStep: 40,
        status: 'active',
        statusLabel: 'Attiva · 34 Stati (32 Fondatori Mag 1963 + Zanzibar & Kenya Dic 1963)',
        phaseTitle: "Carta di Addis Abeba (25 Maggio 1963) — 32 Stati Fondatori, Comitato di Liberazione & Ingresso Zanzibar/Kenya",
        summary:
          "Il 25 maggio 1963 ad Addis Abeba trentadue Stati africani indipendenti firmano la Carta dell'Organizzazione dell'Unità Africana (OUA) superando la frattura tra i gruppi di Casablanca e Monrovia e istituendo il Comitato di Liberazione di Dar es Salaam contro il colonialismo (Guinea-Bissau, Angola, Mozambico, Rhodesia). A dicembre 1963 aderiscono anche i nuovi Stati sovrani di Zanzibar (`ZAN`) e Kenya (`KEN`).",
      },
      {
        fromStep: 41,
        toStep: 41,
        status: 'active',
        statusLabel: 'Attiva · 35 Stati (Vertice del Cairo Lug 1964 · +Tanzania `TZA`, Malawi `MWI` & Zambia `ZMB`)',
        phaseTitle: 'I Vertice Ordinario del Cairo (17–21 Lug 1964 · Uti Possidetis) · Unione Tanzania & Ingresso Malawi/Zambia',
        summary:
          "Al primo Vertice ordinario del Cairo (luglio 1964) l'OUA approva la storica risoluzione sull'intangibilità delle frontiere coloniali ereditate (uti possidetis juris). L'organizzazione integra la Repubblica Unita di Tanzania (`TZA`) al posto di Tanganica (`TGN`) e Zanzibar (`ZAN`), accogliendo i nuovi Stati sovrani del Malawi (`MWI`) e dello Zambia (`ZMB`) e sostenendo il FRELIMO (Mozambico), il PAIGC (Guinea-Bissau) e il nazionalismo dello Zimbabwe.",
      },
      {
        fromStep: 42,
        toStep: 42,
        status: 'active',
        statusLabel: 'Attiva · 36 Stati (+Gambia `GMB` · II Vertice di Accra Ott 1965 · Crisi UDI Rhodesia)',
        phaseTitle: 'II Vertice Ordinario di Accra (21–25 Ott 1965) · Adesione Gambia (`GMB`) · Mobilitazione vs UDI Rhodesia',
        summary:
          "Nel 1965 l'OUA sale a 36 Stati membri con l'ingresso di The Gambia (`GMB`, indipendente il 18 feb) e tiene il II Vertice ordinario ad Accra (21–25 ottobre 1965, presieduto da Kwame Nkrumah), approvando una linea intransigente contro il regime della minoranza bianca in Rhodesia (dopo l'UDI dell'11 nov 1965, il Consiglio dei Ministri OUA del dic 1965 invita alla rottura diplomatica con Londra).",
      },
      {
        fromStep: 43,
        toStep: 43,
        status: 'active',
        statusLabel: 'Attiva · 38 Stati (+Botswana `BWA` & Lesotho `LSO` · Vertice di Addis Abeba Nov 1966)',
        phaseTitle: 'III Vertice di Addis Abeba (Nov 1966) · Ingresso Botswana (`BWA`) & Lesotho (`LSO`) · Sostegno SWAPO & ZANLA',
        summary:
          "Nel 1966 l'OUA sale a 38 Stati membri con l'adesione di Botswana (`BWA`) e Lesotho (`LSO`) e al Vertice di Addis Abeba di novembre condanna il rifiuto del Sudafrica di evacuare la Namibia (post-Ris. ONU 2145) e sostiene le guerre di liberazione nell'Africa australe e in Rhodesia.",
      },
      {
        fromStep: 44,
        toStep: 44,
        status: 'active',
        statusLabel: 'Attiva · 38 Stati (Vertice di Kinshasa Set 1967 · Integrità Nigeria vs Secessione Biafra)',
        phaseTitle: 'IV Vertice OUA di Kinshasa (11–14 Set 1967) · Condanna Mercenari Bukavu & Non-Riconoscimento Biafra (`BIA`)',
        summary:
          "Al IV Vertice OUA di Kinshasa (11–14 set 1967) i 38 Stati membri ribadiscono il principio dell'integrità territoriale africana: condannano l'ammutinamento dei mercenari a Bukavu (`COD`) e negano il riconoscimento diplomatico alla secessione del Biafra (`BIA`), inviando una missione consultiva presso Lagos.",
      },
      {
        fromStep: 45,
        toStep: 45,
        status: 'active',
        statusLabel: 'Attiva · 41 Stati (+`MUS`, +`SWZ`, +`GNQ` · Vertice di Algeri Set 1968)',
        phaseTitle: 'V Vertice OUA di Algeri (13–16 Set 1968) · Adesione `MUS`, `SWZ`, `GNQ` & Sostegno a Lagos contro il Biafra',
        summary:
          "Nel 1968 l'OUA sale a 41 Stati membri con l'ingresso di Mauritius (`MUS`), Swaziland (`SWZ`) e Guinea Equatoriale (`GNQ`). Al V Vertice di Algeri (13–16 set 1968) i capi di Stato africani approvano a schiacciante maggioranza il sostegno all'integrità territoriale della Nigeria contro la secessione del Biafra (pur con i riconoscimenti isolati di Tanzania, Gabon, Costa d'Avorio e Zambia).",
      },
      {
        fromStep: 46,
        toStep: 46,
        status: 'active',
        statusLabel: 'Attiva · 41 Stati (Vertice di Addis Abeba Set 1969 · Ifni `MAR` · Sostegno a `NGA`)',
        phaseTitle: 'VI Vertice OUA di Addis Abeba (6–10 Set 1969) · Retrocessione Ifni (`MAR`) & Stretta Finale sul Biafra (`BIA`)',
        summary:
          "Al VI Vertice OUA di Addis Abeba (6–10 settembre 1969) i 41 Stati membri accolgono la retrocessione spagnola di Ifni al Marocco (`MAR`, 30 giu) e rinnovano l'appello all'unità territoriale nigeriana mentre il Biafra (`BIA`, persa Umuahia il 22 apr) è stretto nella sacca Owerri–Uli.",
      },
      {
        fromStep: 47,
        toStep: 47,
        status: 'active',
        statusLabel: 'Attiva · 41 Stati (VII Vertice Addis Abeba Set 1970 · Nigeria Riunificata NGA · Congo COG_1970)',
        phaseTitle: 'VII Vertice OUA di Addis Abeba (1–4 Set 1970) · Riunificazione Nigeriana & Sgombero Basi Straniere in Libia',
        summary:
          "Al VII Vertice OUA di Addis Abeba (1–4 set 1970) i 41 Stati membri sanciscono la riconciliazione africana attorno alla Nigeria riunificata (NGA) dopo la resa del Biafra del 15 gennaio; Congo-Brazzaville (COG) adotta la bandiera rossa socialista (2 gen), il Gambia diventa repubblica (24 apr) e la Libia celebra l'evacuazione delle basi UK e USA.",
      },
      {
        fromStep: 48,
        toStep: 48,
        status: 'active',
        statusLabel: 'Attiva · 41 Stati (VIII Vertice Addis Abeba Giu 1971 · Zaire ZAI & Egitto EGY)',
        phaseTitle: 'VIII Vertice OUA di Addis Abeba (21–23 Giu 1971) · Golpe Idi Amin UGA · Repubblica dello Zaire (ZAI) & Egitto (EGY)',
        summary:
          'All\'VIII Vertice OUA di Addis Abeba (giugno 1971) i 41 Stati respingono il dialogo con il Sudafrica e affrontano le tensioni per il golpe militare di Idi Amin in Uganda (25 gen). Nella seconda metà dell\'anno la RAU riassume il nome di Repubblica Araba d\'Egitto (EGY, 2 set) e la RDC diviene Repubblica dello Zaire (ZAI, 27 ott).',
      },
      {
        fromStep: 49,
        toStep: 49,
        status: 'active',
        statusLabel: 'Attiva · 41 Stati (IX Vertice Rabat Giu 1972 · Camerun Unito · Golpi GHA, BEN, MDG · Accordo Sudan & Ikiza BDI)',
        phaseTitle: 'IX Vertice OUA di Rabat (12–15 Giu 1972) · Accordo di Addis Abeba sul Sudan (27 Feb) · Golpi in Ghana/Dahomey & Ikiza Burundi',
        summary:
          'Al IX Vertice OUA di Rabat (giugno 1972) i 41 Stati africani celebrano l’Accordo di Addis Abeba che chiude la prima guerra civile sudanese creando la Regione Autonoma del Sudan Meridionale. L’anno registra il passaggio del Camerun a repubblica unitaria (2 giu), i golpi in Ghana (Acheampong, 13 gen), Dahomey (Kérékou, 26 ott) e Madagascar (Ramanantsoa, mag), i massacri dell’Ikiza in Burundi (apr–ago) e l’espulsione degli asiatici dall’Uganda di Idi Amin (ago–nov).',
      },
      {
        fromStep: 50,
        toStep: 50,
        status: 'active',
        statusLabel: 'Attiva · 42 Stati (+Guinea-Bissau UDI 19 Nov 1973 · Rottura con Israele Ott · Golpe Habyarimana RWA)',
        phaseTitle: 'Ammissione della Guinea-Bissau (19 Nov 1973 · 42° Membro) & Compattezza OUA nella Guerra del Kippur',
        summary:
          'Dopo la dichiarazione unilaterale d’indipendenza della Repubblica di Guinea-Bissau (24 set), il 19 novembre 1973 il Consiglio dei Ministri straordinario OUA di Addis Abeba ammette la Guinea-Bissau (GNB) come 42° Stato membro. Durante la Guerra del Kippur d’ottobre quasi tutti gli Stati africani membri rompono le relazioni diplomatiche con Israele in solidarietà con l’Egitto; il 5 luglio il Gen. Juvénal Habyarimana prende il potere in Ruanda.',
      },
      {
        fromStep: 51,
        toStep: 51,
        status: 'active',
        statusLabel: 'Attiva · 42 Stati (Riconoscimento POR Guinea-Bissau 10 Set · Lusaka Mozambico · Derg Etiopia & Golpe Niger)',
        phaseTitle: 'Decolonizzazione Portoghese (Guinea-Bissau & Mozambico Lusaka), Derg ad Addis Abeba & Golpe in Niger',
        summary:
          'Nel 1974 l’OUA registra il riconoscimento portoghese e l’unificazione piena del membro Guinea-Bissau (GNB, 10 set / ott) e gli Accordi di Lusaka per la transizione FRELIMO in Mozambico (7–20 set). Ad Addis Abeba, sede dell’organizzazione, il Derg depone Hailé Selassié I (12 set), mentre il Ten. Col. Seyni Kountché rovescia Hamani Diori in Niger (15 apr).',
      },
      {
        fromStep: 52,
        toStep: 52,
        status: 'active',
        statusLabel: 'Attiva · 46 Stati (+MOZ, +CPV, +COM, +STP · Angola Divisa pre-Ammissione 1976)',
        phaseTitle: 'Ammissione di Mozambico, Capo Verde, Comore & São Tomé e Príncipe (1975 · 46 Membri) · Crisi Angola',
        summary:
          "Nel luglio 1975 (Vertice di Kampala) l'OUA ammette i neosovrani Mozambico (MOZ), Capo Verde (CPV), Comore (COM) e São Tomé e Príncipe (STP). L'OUA è profondamente spaccata sulla Guerra Civile Angolana (MPLA riconosciuto da Nigeria e blocco progressista vs richiesta di governo d'unità FNLA/UNITA; ammissione AGO rinviata al feb 1976).",
      },
      {
        fromStep: 53,
        toStep: 53,
        status: 'active',
        statusLabel: 'Attiva · 48 Stati (+Angola AGO Feb 1976 · +Seychelles SYC Giu 1976 · Crisi Sahara Occidentale)',
        phaseTitle: 'Ammissione di Angola (Feb 1976) & Seychelles (Giu 1976 · 48 Membri) · Dossier Sahara & Soweto',
        summary:
          "L'11 febbraio 1976 la Repubblica Popolare d'Angola (AGO) diviene il 47° Stato membro dell'OUA dopo la maggioranza raggiunta dal governo MPLA; nel giugno 1976 seguono le Seychelles indipendenti (SYC, 48° membro). Al Vertice di Port Louis (luglio 1976) l'OUA affronta la crisi del Sahara Occidentale dopo la proclamazione della RASD (27 feb) e condanna il massacro di Soweto e il fittizio Transkei.",
      },
      {
        fromStep: 54,
        toStep: 56,
        status: 'active',
        statusLabel: 'Attiva · 49 Stati (+Gibuti DJI 27 Giu 1977 · Vertice Libreville · Mediazione Ogaden & Shaba I)',
        phaseTitle: 'Adesione di Gibuti (DJI · 49° Membro OUA) · Vertice di Libreville & Crisi Ogaden / Shaba I',
        summary:
          "Dopo l'indipendenza del 27 giugno 1977 la Repubblica di Gibuti (DJI) diviene il 49° Stato membro dell'OUA al XIV Vertice di Libreville (2–5 luglio 1977). L'OUA ribadisce il principio dell'intangibilità delle frontiere coloniali condannando l'avanzata somala nell'Ogaden, media sulla crisi dello Shaba I nello Zaire e respinge il bantustan del Bophuthatswana (dic 1977).",
      },
      {
        fromStep: 57,
        toStep: 60,
        status: 'active',
        statusLabel: 'Attiva · 50 Stati (+Zimbabwe ZWE 18 Apr 1980 · Piano d’Azione di Lagos · Crisi Ciad)',
        phaseTitle: 'Adesione Zimbabwe (`ZWE` · 50° Membro OUA), Vertice di Lagos & Occupazione Libica in Ciad (1980)',
        summary:
          "Con l'indipendenza del 18 aprile 1980 la Repubblica dello Zimbabwe (`ZWE`) diviene il 50° Stato membro dell'OUA. Nel corso del 1980 l'OUA adotta il Piano d'Azione di Lagos per l'integrazione economica (apr), affronta la crisi sahrawi al Vertice di Freetown (lug) e condanna o media invano l'intervento militare della Libia a N'Djamena (`AEF_TD`, dic 1980).",
      },
      {
        fromStep: 61,
        toStep: 73,
        status: 'active',
        statusLabel: 'Attiva · 50 Stati (Ingresso RASD & Ritiro del Marocco MAR · 12 Nov 1984 · Alto Volta -> Burkina Faso)',
        phaseTitle: 'XX Vertice di Addis Abeba (12 Nov 1984): Seggio alla `RASD` & Ritiro del Marocco (`MAR`) · Burkina Faso',
        summary:
          "Al XX Vertice OUA di Addis Abeba (12 novembre 1984) la Repubblica Araba Sahrawi Democratica (`RASD`) viene insediata ufficialmente provocando il ritiro del Marocco (`MAR`) dall'Organizzazione. L'Alto Volta assume la nuova denominazione Burkina Faso (4 ago 1984 · Thomas Sankara).",
      },
      {
        fromStep: 74,
        toStep: 74,
        status: 'active',
        statusLabel: 'Attiva · 50 Stati (RDC ex Zaire 17 Mag · Crisi Comore & Sierra Leone · 1997)',
        phaseTitle: 'OUA 1997 · Subentro RD del Congo (COD), Crisi Comore & Embargo Sierra Leone',
        summary:
          'Il 17 maggio 1997 la Repubblica Democratica del Congo (COD) sostituisce lo Zaire nell’OUA dopo la vittoria dell’AFDL; l’organizzazione segue la crisi separatista di Anjouan/Mohéli nelle Comore e sostiene l’embargo contro la giunta AFRC/RUF in Sierra Leone.',
      },
      {
        fromStep: 75,
        toStep: 75,
        status: 'active',
        statusLabel: 'Attiva · 53 Stati · Crisi 2ª Guerra del Congo, Guerra Eritrea–Etiopia, Puntland & Guinea-Bissau (1998)',
        phaseTitle: 'OUA 1998 · Mediazioni RDC, Badme/Zalambessa, Puntland & Guerra Civile Guinea-Bissau',
        summary:
          'Nel 1998 l’OUA è impegnata nelle mediazioni per la Seconda Guerra del Congo (scoppiata il 2 agosto), il conflitto di confine Eritrea–Etiopia (Badme/Zalambessa), la crisi di Anjouan nelle Comore (con Mohéli in rientro negoziale) e la guerra civile in Guinea-Bissau (tregua di Abuja 1° nov). Il Puntland nasce come regione autonoma federale non secessionista.',
      },
      {
        fromStep: 76,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 53 Stati · Vertice di Sirte (9 Set 1999) · Lusaka RDC, Badme/Zalambessa, Golpe CIV/GNB/COM',
        phaseTitle: 'OUA 1999 · Dichiarazione di Sirte, Accordo di Lusaka RDC & Crisi Comore/Sierra Leone',
        summary:
          'Nel 1999 l’OUA sostiene l’Accordo di Cessate il Fuoco di Lusaka sulla RDC (10 lug), la mediazione Eritrea–Etiopia dopo Operation Sunset (feb), l’Accordo di Lomé in Sierra Leone (7 lug) e condanna i colpi di Stato in Comore (30 apr), Guinea-Bissau (7 mag) e Costa d’Avorio (24 dic). Vertice di Sirte (9 set 1999) avvia il percorso verso la futura Unione Africana.',
      },
    ],
    milestones: [
      { step: 40, dateLabel: '25 Mag 1963', title: 'Vertice di Addis Abeba & Firma Carta OUA', detail: "32 capi di Stato e di governo africani ospitati dall'Imperatore Hailé Selassié I fondano l'OUA (il Togo vi aderirà dopo la normalizzazione post-golpe)." },
      { step: 40, dateLabel: '10–16 Dic 1963', title: 'Adesione di Zanzibar & Kenya (34 Membri)', detail: 'Con l’indipendenza di dicembre 1963 Zanzibar e Kenya entrano subito tra gli Stati membri OUA.' },
      { step: 41, dateLabel: '17–21 Lug & Ott 1964', title: 'Vertice del Cairo (Confini Uti Possidetis) · +MWI, ZMB & TZA', detail: 'Sancita l’intangibilità delle frontiere coloniali post-indipendenza; entrano Malawi e Zambia e subentra la Tanzania.' },
      { step: 42, dateLabel: '21–25 Ott & Dic 1965', title: 'Vertice di Accra & Crisi Rhodesia UDI (+Gambia `GMB`)', detail: 'Ingresso del Gambia (36° membro) e ultimatum OUA sulle sanzioni contro l’UDI di Ian Smith a Salisbury.' },
      { step: 43, dateLabel: 'Nov 1966', title: 'Vertice di Addis Abeba & Adesione `BWA` e `LSO` (38 Membri)', detail: 'Entrano Botswana e Lesotho; mozione su revoca mandato Namibia e sanzioni vs Rhodesia.' },
      { step: 44, dateLabel: '11–14 Set 1967', title: 'IV Vertice OUA di Kinshasa · Risoluzione su Nigeria & Biafra', detail: 'L’OUA riconosce l’integrità della Repubblica Federale della Nigeria contro la secessione del Biafra e condanna i mercenari in Congo.' },
      { step: 45, dateLabel: '13–16 Set 1968', title: 'V Vertice OUA di Algeri · +`MUS`, `SWZ`, `GNQ` (41 Membri)', detail: 'Confermato il principio di integrità territoriale contro il Biafra; aderiscono Mauritius, Swaziland e Guinea Equatoriale.' },
      { step: 53, dateLabel: '11 Feb & 29 Giu 1976', title: 'Ingresso Angola (`AGO` · 47°) & Seychelles (`SYC` · 48° Membri OUA)', detail: 'L’OUA ammette la Repubblica Popolare d’Angola a febbraio e la Repubblica delle Seychelles a giugno; Vertice di Port Louis (lug 1976) su Soweto e Sahara Occidentale.' },
      { step: 54, dateLabel: '27 Giu – 5 Lug 1977', title: 'Ingresso Gibuti (`DJI` · 49° Membro OUA) & XIV Vertice di Libreville', detail: "Ammessa la neo-indipendente Repubblica di Gibuti (49° membro); l'OUA riafferma i confini del 1964 durante la crisi dell'Ogaden e dello Shaba I." },
      { step: 57, dateLabel: '18 Apr – Dic 1980', title: 'Ingresso Zimbabwe (`ZWE` · 50° Membro) · Piano di Lagos & Crisi Ciad', detail: 'Lo Zimbabwe diventa il 50° Stato membro OUA; vertice economico straordinario di Lagos e spaccatura sull\'intervento libico a N\'Djamena.' },
      { step: 61, dateLabel: '4 Ago & 12 Nov 1984', title: 'Burkina Faso (`HVO`) · Seggio `RASD` & Ritiro del Marocco (`MAR`)', detail: 'L\'Alto Volta diviene Burkina Faso (4 ago); al XX Vertice OUA di Addis Abeba la RASD prende seggio e il Marocco si ritira dall\'OUA (12 nov).' },
    ],
    members: [
      { code: 'DZA', role: 'Fondatore', joinStep: 40 },
      { code: 'BDI', role: 'Fondatore', joinStep: 40 },
      { code: 'CMR', role: 'Fondatore', joinStep: 40 },
      { code: 'CAF', role: 'Fondatore', joinStep: 40 },
      { code: 'TCD', role: 'Fondatore', joinStep: 40 },
      { code: 'COG', role: 'Fondatore', joinStep: 40 },
      { code: 'COD', label: 'RD del Congo (ex Zaire · 17 Mag 1997)', role: 'Fondatore', joinStep: 40, leaveStep: 48, rejoinStep: 74 },
      { code: 'BEN', role: 'Fondatore', joinStep: 40 },
      { code: 'UAR', label: 'RAU / Egitto', role: 'Fondatore', joinStep: 40, leaveStep: 48 },
      { code: 'ETH', role: 'Fondatore', joinStep: 40 },
      { code: 'GAB', role: 'Fondatore', joinStep: 40 },
      { code: 'GHA', role: 'Fondatore', joinStep: 40 },
      { code: 'GUI', role: 'Fondatore', joinStep: 40 },
      { code: 'CIV', role: 'Fondatore', joinStep: 40 },
      { code: 'LBR', role: 'Fondatore', joinStep: 40 },
      { code: 'LBY', role: 'Fondatore', joinStep: 40 },
      { code: 'MDG', role: 'Fondatore', joinStep: 40 },
      { code: 'MLI', role: 'Fondatore', joinStep: 40 },
      { code: 'MRT', role: 'Fondatore', joinStep: 40 },
      { code: 'MAR', role: 'Fondatore', joinStep: 40, leaveStep: 61, exitType: 'Uscito', exitReason: "Ritiro del Marocco dall'OUA (12 Novembre 1984) per protesta contro l'ammissione formale della RASD al XX Vertice di Addis Abeba" },
      { code: 'NER', role: 'Fondatore', joinStep: 40 },
      { code: 'NGA', role: 'Fondatore', joinStep: 40 },
      { code: 'RWA', role: 'Fondatore', joinStep: 40 },
      { code: 'SEN', role: 'Fondatore', joinStep: 40 },
      { code: 'SLE', role: 'Fondatore', joinStep: 40 },
      { code: 'SOM', role: 'Fondatore', joinStep: 40 },
      { code: 'SUD', role: 'Fondatore', joinStep: 40 },
      { code: 'TGN', role: 'Fondatore', joinStep: 40, leaveStep: 41 },
      { code: 'TOG', label: 'Togo (Firmatario Successivo 1963)', role: 'Membro', joinStep: 40 },
      { code: 'TUN', role: 'Fondatore', joinStep: 40 },
      { code: 'UGA', role: 'Fondatore', joinStep: 40 },
      { code: 'HVO', role: 'Fondatore', joinStep: 40 },
      { code: 'ZAN', label: 'Sultanato di Zanzibar', role: 'Membro', joinStep: 40, leaveStep: 41 },
      { code: 'KEN', label: 'Kenya', role: 'Membro', joinStep: 40 },
      { code: 'TZA', label: 'Tanzania', role: 'Membro', joinStep: 41 },
      { code: 'MWI', label: 'Malawi', role: 'Membro', joinStep: 41 },
      { code: 'ZMB', label: 'Zambia', role: 'Membro', joinStep: 41 },
      { code: 'GMB', label: 'The Gambia', role: 'Membro', joinStep: 42 },
      { code: 'BWA', label: 'Botswana', role: 'Membro', joinStep: 43 },
      { code: 'LSO', label: 'Lesotho', role: 'Membro', joinStep: 43 },
      { code: 'MUS', label: 'Mauritius', role: 'Membro', joinStep: 45 },
      { code: 'SWZ', label: 'Swaziland', role: 'Membro', joinStep: 45 },
      { code: 'GNQ', label: 'Guinea Equatoriale', role: 'Membro', joinStep: 45 },
      { code: 'ZAI', label: 'Repubblica dello Zaire', role: 'Fondatore', joinStep: 48, leaveStep: 74, exitReason: 'Fine dello Zaire e nascita della Repubblica Democratica del Congo (COD) il 17 maggio 1997' },
      { code: 'EGY', label: "Repubblica Araba d'Egitto", role: 'Fondatore', joinStep: 48 },
      { code: 'GNB', label: 'Repubblica di Guinea-Bissau (19 Nov 1973 · UDI PAIGC)', role: 'Membro', joinStep: 50 },
      { code: 'MOZ', label: 'Repubblica Popolare del Mozambico (25 Giu 1975)', role: 'Membro', joinStep: 52 },
      { code: 'CPV', label: 'Repubblica di Capo Verde (5 Lug 1975)', role: 'Membro', joinStep: 52 },
      { code: 'COM', label: 'Stato Comoriano (6 Lug 1975 · No Mayotte)', role: 'Membro', joinStep: 52 },
      { code: 'STP', label: 'São Tomé e Príncipe (12 Lug 1975)', role: 'Membro', joinStep: 52 },
      { code: 'AGO', label: "Repubblica Popolare d'Angola (11 Feb 1976)", role: 'Membro', joinStep: 53 },
      { code: 'SYC', label: 'Repubblica delle Seychelles (29 Giu 1976)', role: 'Membro', joinStep: 53 },
      { code: 'DJI', label: 'Repubblica di Gibuti (27 Giu 1977)', role: 'Membro', joinStep: 54 },
      { code: 'ZWE', label: 'Repubblica dello Zimbabwe (18 Apr 1980)', role: 'Membro', joinStep: 57 },
      { code: 'RASD', label: 'Repubblica Araba Sahrawi Democratica (12 Nov 1984)', role: 'Membro', joinStep: 61 },
    ],
  },

  // 20. ASEAN — ASSOCIAZIONE DELLE NAZIONI DEL SUD-EST ASIATICO (8 Agosto 1967)
  {
    id: 'asean',
    acronym: 'ASEAN',
    name: 'Associazione delle Nazioni del Sud-Est Asiatico',
    officialName: 'Association of Southeast Asian Nations — ASEAN (Dichiarazione di Bangkok)',
    category: 'regional',
    categoryLabel: 'Integrazione Regionale & Cooperazione Sud-Est Asiatico',
    accentColor: '#0284c7',
    headquarters: 'Bangkok / Giacarta (Dichiarazione di Bangkok)',
    foundedDate: '8 Agosto 1967',
    treaty: 'Dichiarazione ASEAN di Bangkok (8 Agosto 1967)',
    keyFigures: 'Adam Malik (Indonesia) · Tun Abdul Razak (Malaysia) · Narciso Ramos (Filippine) · S. Rajaratnam (Singapore) · Thanat Khoman (Thailandia)',
    mission:
      'Accelerare la crescita economica, il progresso sociale e la stabilità politica nel Sud-Est asiatico nel clima post-Konfrontasi e della Guerra del Vietnam, promuovendo cooperazione regionale tra gli Stati non comunisti.',
    keyArticles: [
      'Dichiarazione di Bangkok (8 Ago 1967): cooperazione economica, sociale, culturale e salvaguardia della stabilità e sicurezza regionale contro ingerenze esterne.',
    ],
    organs: [
      { name: 'Riunione Annuale dei Ministri degli Esteri (AMM)', role: 'Organo politico direttivo dei cinque Stati fondatori ASEAN.' },
      { name: 'Comitato Permanente (Standing Committee)', role: 'Organo di coordinamento diplomatico rotante fra le cinque capitali.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 43,
        status: 'inactive',
        statusLabel: 'Non Ancora Istituita (Fondata l’8 Agosto 1967)',
        phaseTitle: 'Pre-ASEAN (ASA 1961 & Maphilindo 1963 · Konfrontasi 1963–1966)',
        summary:
          "Prima dell'8 agosto 1967 i tentativi di cooperazione regionale nel Sud-Est asiatico erano paralizzati dalla Konfrontasi tra Indonesia e Malaysia (conclusa solo l'11 agosto 1966).",
      },
      {
        fromStep: 44,
        toStep: 52,
        status: 'active',
        statusLabel: 'Attiva · 5 Stati Fondatori (Dichiarazione di Bangkok 8 Ago 1967 · ZOPFAN 27 Nov 1971 · Vertice Singapore Apr 1972)',
        phaseTitle: 'Dichiarazione di Bangkok (8 Agosto 1967) — Nascita dell’ASEAN a Cinque (`IDN`, `MAL`, `PHL`, `SGP`, `SIA`)',
        summary:
          "L'8 agosto 1967 a Bangkok i ministri degli Esteri di Indonesia (`IDN`), Malaysia (`MAL`), Filippine (`PHL`), Singapore (`SGP`) e Thailandia (`SIA`) firmano la Dichiarazione istitutiva dell'ASEAN, suggellando la riconciliazione post-Konfrontasi tra Giacarta e Kuala Lumpur e creando un blocco regionale di cooperazione economica e stabilità nel Sud-Est asiatico.",
      },
      {
        fromStep: 53,
        toStep: 60,
        status: 'active',
        statusLabel: 'Attiva · 5 Stati · Primo Vertice di Bali (23–24 Feb 1976 · Trattato TAC & Segretariato a Giacarta)',
        phaseTitle: 'Primo Vertice di Bali (23–24 Feb 1976) — Trattato di Amicizia e Cooperazione (TAC) & Segretariato Permanente',
        summary:
          'Al primo Vertice dei Capi di Stato e di Governo ASEAN a Denpasar (Bali, 23–24 febbraio 1976), i cinque membri (`IDN`, `MAL`, `PHL`, `SGP`, `SIA`) firmano la Dichiarazione di Concordia ASEAN e il Trattato di Amicizia e Cooperazione nel Sud-Est Asiatico (TAC), istituendo il Segretariato Permanente a Giacarta nel nuovo contesto della riunificazione vietnamita e del golpe thailandese d’ottobre.',
      },
      {
        fromStep: 61,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attiva · 6 Membri (+Negara Brunei Darussalam `BRN` · 7 Gen 1984)',
        phaseTitle: 'Primo Allargamento ASEAN (7 Gen 1984): Ingresso del Brunei (`BRN` · 6 Membri)',
        summary:
          "Il 7 gennaio 1984, sei giorni dopo l'indipendenza dal Regno Unito, il Negara Brunei Darussalam (`BRN`) aderisce all'ASEAN divenendone il 6° Stato membro accanto ai cinque fondatori (`IDN`, `MAL`, `PHL`, `SGP`, `SIA`).",
      },
      {
        fromStep: 72,
        toStep: 73,
        status: 'active',
        statusLabel: 'Attiva · 7 Membri (+Vietnam `VIE` · 28 Lug 1995)',
        phaseTitle: 'Secondo Allargamento ASEAN (28 Lug 1995): Ingresso del Vietnam (`VIE` · 7 Membri)',
        summary:
          'Il 28 luglio 1995 il Vietnam aderisce ufficialmente all’ASEAN portando il blocco a 7 Stati membri (`IDN`, `MAL`, `PHL`, `SGP`, `SIA`, `BRN`, `VIE`).',
      },
      {
        fromStep: 74,
        toStep: 74,
        status: 'active',
        statusLabel: 'Attiva · 9 Membri (+Laos & Myanmar 23 Lug 1997 · Cambogia Congelata Pre-Apr 1999)',
        phaseTitle: 'Terzo Allargamento ASEAN (23 Lug 1997): Ingressi di Laos & Myanmar (9 Membri)',
        summary:
          'Il 23 luglio 1997 Laos (`LAO`) e Myanmar (`BUR`) aderiscono ufficialmente all’ASEAN portando gli Stati membri a 9. L’adesione della Cambogia (`CAM`) viene congelata e rinviata a causa della crisi politica di luglio (entrerà solo nell’aprile 1999).',
      },
      {
        fromStep: 75,
        toStep: 75,
        status: 'active',
        statusLabel: 'Attiva · 9 Membri Stabili (Crisi Asiatica & Post-Suharto · Cambogia Ancora Congelata Pre-Apr 1999)',
        phaseTitle: 'ASEAN 1998 · 9 Membri, Transizione Habibie in Indonesia & Crisi Finanziaria',
        summary:
          'Nel 1998 l’ASEAN resta a 9 membri effettivi (l’adesione della Cambogia è rinviata all’aprile 1999 dopo il Vertice di Hanoi del dicembre 1998) mentre fronteggia la crisi finanziaria asiatica e le dimissioni di Suharto in Indonesia (21 maggio).',
      },
      {
        fromStep: 76,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 10 Membri (+CAM 30 Apr 1999) · Crisi Timor Est & Transizione Wahid',
        phaseTitle: 'ASEAN 1999 · Decimo Membro Cambogia (30 Apr 1999) & Assetto Completo a Dieci',
        summary:
          'Il 30 aprile 1999 la Cambogia (`CAM`) aderisce ufficialmente all’ASEAN completando per la prima volta l’assetto a 10 Stati membri del Sud-Est asiatico.',
      },
    ],
    milestones: [
      { step: 44, dateLabel: '8 Ago 1967', title: 'Firma della Dichiarazione di Bangkok', detail: 'I cinque ministri degli Esteri fondano l’ASEAN a Bangkok come organizzazione di cooperazione del Sud-Est asiatico.' },
      { step: 53, dateLabel: '23–24 Feb 1976', title: 'Vertice di Bali · Trattato TAC & Segretariato Permanente', detail: 'Primo vertice dei leader ASEAN a Bali: firmato il Trattato di Amicizia e Cooperazione (TAC) e istituito il Segretariato Permanente a Giacarta.' },
      { step: 61, dateLabel: '7 Gen 1984', title: 'Ingresso del Brunei (`BRN` · 6° Membro ASEAN)', detail: "Primo allargamento dalla fondazione del 1967: il Brunei entra nell'ASEAN sei giorni dopo l'indipendenza." },
      { step: 72, dateLabel: '28 Lug 1995', title: 'Ingresso del Vietnam (`VIE` · 7° Membro ASEAN)', detail: 'Il Vietnam diventa il 7° membro dell’ASEAN.' },
      { step: 74, dateLabel: '23 Lug 1997', title: 'Ingressi di Laos & Myanmar (9 Membri · Cambogia Congelata)', detail: 'Laos e Myanmar aderiscono all’ASEAN; ingresso della Cambogia rinviato dopo gli scontri del 5–6 luglio a Phnom Penh.' },
    ],
    members: [
      { code: 'IDN', label: 'Indonesia (Nuovo Ordine Suharto)', role: 'Fondatore', joinStep: 44 },
      { code: 'MAL', label: 'Malaysia', role: 'Fondatore', joinStep: 44 },
      { code: 'PHL', label: 'Filippine', role: 'Fondatore', joinStep: 44 },
      { code: 'SGP', label: 'Singapore', role: 'Fondatore', joinStep: 44 },
      { code: 'SIA', label: 'Thailandia', role: 'Fondatore', joinStep: 44 },
      { code: 'BRN', label: 'Negara Brunei Darussalam (7 Gen 1984)', role: 'Membro', joinStep: 61 },
      { code: 'VIE', label: 'Vietnam (28 Lug 1995)', role: 'Membro', joinStep: 72 },
      { code: 'LAO', label: 'Laos (23 Lug 1997)', role: 'Membro', joinStep: 74 },
      { code: 'BUR', label: 'Myanmar (23 Lug 1997)', role: 'Membro', joinStep: 74 },
      { code: 'CAM', label: 'Cambogia (30 Apr 1999 · 10° Membro)', role: 'Membro', joinStep: 76 },
    ],
  },

  // 21. CSCE — CONFERENZA SULLA SICUREZZA E LA COOPERAZIONE IN EUROPA · ATTO FINALE DI HELSINKI (1° Agosto 1975)
  {
    id: 'csce',
    acronym: 'CSCE · HELSINKI',
    name: 'Conferenza sulla Sicurezza e la Cooperazione in Europa',
    officialName: 'Conference on Security and Co-operation in Europe — Atto Finale di Helsinki (1° Agosto 1975)',
    category: 'security',
    categoryLabel: 'Distensione Est-Ovest & Inviolabilità Frontiere Europee',
    accentColor: '#38bdf8',
    headquarters: 'Helsinki (Vertice 30 Lug – 1° Ago 1975)',
    foundedDate: '1° Agosto 1975',
    treaty: 'Atto Finale di Helsinki (1° Agosto 1975 · 35 Stati Firmatari)',
    keyFigures: 'Gerald Ford (USA) · Leonid Brežnev (URSS) · Helmut Schmidt (RFT) · Erich Honecker (RDT) · Valéry Giscard d’Estaing (FRA) · Aldo Moro (ITA · Pres. CEE)',
    mission:
      "Garantire la sicurezza collettiva, l'inviolabilità dei confini europei post-bellici, la cooperazione economica e il rispetto dei diritti umani tra Blocco Occidentale, Patto di Varsavia e Stati neutrali/non allineati (tutti gli Stati europei eccetto l'Albania).",
    keyArticles: [
      'Decalogo di Helsinki (Principi I–X): uguaglianza sovrana, astensione dall’uso della forza, inviolabilità delle frontiere e integrità territoriale degli Stati.',
      'Tre Cesti: I) Sicurezza in Europa e misure di fiducia; II) Cooperazione economica, scientifica e ambientale; III) Cooperazione umanitaria e diritti umani.',
    ],
    organs: [
      { name: 'Vertice dei Capi di Stato e di Governo (Helsinki 1975)', role: 'Sede della firma solenne dell’Atto Finale tra i 35 Stati partecipanti.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 51,
        status: 'inactive',
        statusLabel: 'Non Ancora Sottoscritta (Consultazioni Dipoli 1972–73 · Ginevra 1973–75)',
        phaseTitle: 'Negoziati Preparatori pre-Atto Finale di Helsinki',
        summary:
          'Prima del 1° agosto 1975 sono in corso i negoziati preparatori di Helsinki e Ginevra senza ancora la firma dell’Atto Finale dei 35 Paesi.',
      },
      {
        fromStep: 52,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 35 Stati Firmatari (USA, URSS, Canada & Tutta Europa eccetto Albania)',
        phaseTitle: 'Atto Finale di Helsinki (1° Agosto 1975) — 35 Firmatari (Esclusa l’Albania)',
        summary:
          "Il 1° agosto 1975 ad Helsinki 35 Stati (Stati Uniti, URSS, Canada, tutti i membri NATO, tutti i membri del Patto di Varsavia e gli Stati neutrali/non allineati d'Europa inclusi Santa Sede, San Marino, Liechtenstein, Monaco e Jugoslavia — unica assente l'Albania di Enver Hoxha) firmano l'Atto Finale della CSCE.",
      },
    ],
    milestones: [
      {
        step: 52,
        dateLabel: '1° Ago 1975',
        title: 'Firma dell’Atto Finale della CSCE ad Helsinki (35 Paesi)',
        detail: 'Ratificata la distensione Est-Ovest, il riconoscimento dei confini post-1945 e il Decalogo sui diritti umani e la sicurezza.',
      },
    ],
    members: [
      { code: 'USA', label: 'Stati Uniti', role: 'Firmatario', joinStep: 52 },
      { code: 'SOV', label: 'Unione Sovietica (URSS)', role: 'Firmatario', joinStep: 52 },
      { code: 'CAN', label: 'Canada', role: 'Firmatario', joinStep: 52 },
      { code: 'UK', label: 'Regno Unito', role: 'Firmatario', joinStep: 52 },
      { code: 'FRA', label: 'Francia', role: 'Firmatario', joinStep: 52 },
      { code: 'BRD', label: 'Germania Ovest (RFT)', role: 'Firmatario', joinStep: 52 },
      { code: 'DDR', label: 'Germania Est (RDT)', role: 'Firmatario', joinStep: 52 },
      { code: 'ITA', label: 'Italia', role: 'Firmatario', joinStep: 52 },
      { code: 'POL', label: 'Polonia', role: 'Firmatario', joinStep: 52 },
      { code: 'SPA', label: 'Spagna', role: 'Firmatario', joinStep: 52 },
      { code: 'POR', label: 'Portogallo', role: 'Firmatario', joinStep: 52 },
      { code: 'BEL', label: 'Belgio', role: 'Firmatario', joinStep: 52 },
      { code: 'HOL', label: 'Paesi Bassi', role: 'Firmatario', joinStep: 52 },
      { code: 'LUX', label: 'Lussemburgo', role: 'Firmatario', joinStep: 52 },
      { code: 'DEN', label: 'Danimarca', role: 'Firmatario', joinStep: 52 },
      { code: 'NOR', label: 'Norvegia', role: 'Firmatario', joinStep: 52 },
      { code: 'SWE', label: 'Svezia', role: 'Firmatario', joinStep: 52 },
      { code: 'FIN', label: 'Finlandia (Ospitante)', role: 'Firmatario', joinStep: 52 },
      { code: 'ICE', label: 'Islanda', role: 'Firmatario', joinStep: 52 },
      { code: 'IRE', label: 'Irlanda', role: 'Firmatario', joinStep: 52 },
      { code: 'SWI', label: 'Svizzera', role: 'Firmatario', joinStep: 52 },
      { code: 'AUS', label: 'Austria', role: 'Firmatario', joinStep: 52 },
      { code: 'CZE', label: 'Cecoslovacchia', role: 'Firmatario', joinStep: 52 },
      { code: 'HUN', label: 'Ungheria', role: 'Firmatario', joinStep: 52 },
      { code: 'ROM', label: 'Romania', role: 'Firmatario', joinStep: 52 },
      { code: 'BUL', label: 'Bulgaria', role: 'Firmatario', joinStep: 52 },
      { code: 'DFJ', label: 'Jugoslavia (RSFJ)', role: 'Firmatario', joinStep: 52 },
      { code: 'GRE', label: 'Grecia', role: 'Firmatario', joinStep: 52 },
      { code: 'TUR', label: 'Turchia', role: 'Firmatario', joinStep: 52 },
      { code: 'CYP', label: 'Cipro', role: 'Firmatario', joinStep: 52 },
      { code: 'MLT', label: 'Malta', role: 'Firmatario', joinStep: 52 },
      { code: 'MCO', label: 'Monaco', role: 'Firmatario', joinStep: 52 },
      { code: 'SMR', label: 'San Marino', role: 'Firmatario', joinStep: 52 },
      { code: 'LIE', label: 'Liechtenstein', role: 'Firmatario', joinStep: 52 },
      { code: 'VAT', label: 'Santa Sede (Città del Vaticano)', role: 'Firmatario', joinStep: 52 },
    ],
  },

  // 23. CONSIGLIO DI COOPERAZIONE DEL GOLFO — CCG / GCC (25 Maggio 1981)
  {
    id: 'gcc',
    acronym: 'CCG',
    name: 'Consiglio di Cooperazione del Golfo (GCC)',
    officialName: 'Majlis at-Taʿāwun li-Duwal al-Khalīj al-ʿArabiyya / Gulf Cooperation Council',
    category: 'regional',
    categoryLabel: 'Sicurezza & Economia del Golfo',
    accentColor: '#10b981',
    headquarters: 'Riyad (Arabia Saudita · Statuto firmato ad Abu Dhabi)',
    foundedDate: '25 Maggio 1981',
    treaty: 'Carta Istitutiva del Consiglio di Cooperazione del Golfo (Abu Dhabi, 25 Maggio 1981)',
    keyFigures: 'Re Khalid bin Abd al-Aziz Al Saʿud (SAU) · Sceicco Zayed bin Sultan Al Nahyan (ARE) · Sceicco Jaber Al-Ahmad Al-Sabah (KWT) · Sultano Qaboos (OMN)',
    mission:
      'Coordinare la sicurezza collettiva, la difesa strategica dello Stretto di Hormuz e l’integrazione economica e doganale delle sei monarchie arabe del Golfo Persico di fronte alla Rivoluzione Islamica iraniana e alla Guerra Iran–Iraq.',
    keyArticles: [
      'Art. 4 Statuto GCC: Cooperazione e integrazione economica, finanziaria, commerciale e industriale verso un mercato comune del Golfo.',
      'Integrazione Difensiva del Golfo: Coordinamento militare e condivisione dell’intelligence tra le sei monarchie arabe (escludendo Iraq e Yemen) a tutela dei giacimenti e delle rotte petrolifere.',
    ],
    organs: [
      { name: 'Consiglio Supremo', role: 'Vertice dei Capi di Stato delle sei monarchie fondatrici (presidenza annuale a rotazione).' },
      { name: 'Consiglio Ministeriale', role: 'Riunione dei Ministri degli Esteri responsabili di sicurezza, politica estera e attuazione strategica.' },
      { name: 'Segretariato Generale (Riyad)', role: 'Organo esecutivo e amministrativo permanente guidato dal primo Segretario Generale Abdullah Bishara.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 57,
        status: 'inactive',
        statusLabel: 'Non Ancora Istituito',
        phaseTitle: 'Pre-CCG (1936–1980) — Prima dello Statuto di Abu Dhabi del 25 Maggio 1981',
        summary:
          'Il Consiglio di Cooperazione del Golfo non esiste ancora fino al 25 maggio 1981, quando lo shock della Rivoluzione Islamica iraniana (1979) e lo scoppio della Guerra Iran–Iraq (settembre 1980) spingono le sei monarchie arabe del Golfo ad unirsi.',
      },
      {
        fromStep: 58,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 6 Monarchie Fondatrici del Golfo (Fondazione 25 Mag 1981)',
        phaseTitle: 'Statuto di Abu Dhabi (25 Maggio 1981) — Blocco a Sei (SAU, BHR, ARE, KWT, OMN, QAT)',
        summary:
          'Il 25 maggio 1981 ad Abu Dhabi Arabia Saudita (SAU), Bahrein (BHR), Emirati Arabi Uniti (ARE), Kuwait (KWT), Oman (OMN) e Qatar (QAT) firmano lo statuto del Consiglio di Cooperazione del Golfo (CCG/GCC), creando un blocco di cooperazione economica e difensiva nel cuore della Guerra Iran–Iraq.',
      },
    ],
    milestones: [
      { step: 58, dateLabel: '25 Mag 1981', title: 'Firma dello Statuto del CCG ad Abu Dhabi (6 Fondatori)', detail: 'Arabia Saudita, Bahrein, EAU, Kuwait, Oman e Qatar fondano il Consiglio di Cooperazione del Golfo con sede permanente a Riyad.' },
    ],
    members: [
      { code: 'SAU', label: 'Arabia Saudita', role: 'Fondatore', joinStep: 58 },
      { code: 'BHR', label: 'Bahrein', role: 'Fondatore', joinStep: 58 },
      { code: 'ARE', label: 'Emirati Arabi Uniti', role: 'Fondatore', joinStep: 58 },
      { code: 'KWT', label: 'Kuwait', role: 'Fondatore', joinStep: 58 },
      { code: 'OMN', label: 'Oman', role: 'Fondatore', joinStep: 58 },
      { code: 'QAT', label: 'Qatar', role: 'Fondatore', joinStep: 58 },
    ],
  },

  // 23. CSI — COMUNITÀ DEGLI STATI INDIPENDENTI (Beloveža 8 Dic / Alma-Ata 21 Dic 1991)
  {
    id: 'csi',
    acronym: 'CSI',
    name: 'Comunità degli Stati Indipendenti (CSI / CIS)',
    officialName: 'Comunità degli Stati Indipendenti — Accordi di Beloveža & Protocollo di Alma-Ata',
    category: 'security',
    categoryLabel: 'Spazio Post-Sovietico',
    accentColor: '#2563eb',
    headquarters: 'Minsk (Sede Esecutiva)',
    foundedDate: '8 / 21 Dicembre 1991',
    treaty: 'Accordi di Beloveža (8 Dicembre 1991) · Protocollo di Alma-Ata (21 Dicembre 1991)',
    keyFigures: 'Boris El’cin (Russia) · Leonid Kravčuk (Ucraina) · Stanislaŭ Šuškevič (Bielorussia) · Nursultan Nazarbaev (Kazakistan)',
    mission:
      'Coordinare la transizione post-sovietica, la sicurezza collettiva, la gestione dell’arsenale nucleare ex-URSS e lo spazio economico comune tra 11 delle 15 ex repubbliche sovietiche.',
    keyArticles: [
      'Accordi di Beloveža (8 Dic 1991): Russia, Ucraina e Bielorussia dichiarano estinta l’Unione Sovietica come soggetto di diritto internazionale.',
      'Protocollo di Alma-Ata (21 Dic 1991): Adesione di altri 8 Stati ex-sovietici (totale 11 membri); restano fuori Estonia, Lettonia, Lituania e Georgia.',
    ],
    organs: [
      { name: 'Consiglio dei Capi di Stato', role: 'Organo decisionale supremo degli 11 Stati membri fondatori.' },
      { name: 'Segretariato / Coordinamento di Minsk', role: 'Struttura amministrativa con sede esecutiva nella capitale bielorussa.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 67,
        status: 'inactive',
        statusLabel: 'Non Ancora Istituita',
        phaseTitle: 'Pre-CSI (1936–1990) — Esistenza dell’Unione Sovietica',
        summary:
          'Fino al dicembre 1991 le 15 repubbliche costituiscono ancora formalmente l’Unione Sovietica (SOV). La CSI nasce solo con gli Accordi di Beloveža (8 dic 1991) e il Protocollo di Alma-Ata (21 dic 1991).',
      },
      {
        fromStep: 68,
        toStep: 68,
        status: 'active',
        statusLabel: 'Attiva · 11 Stati Fondatori (Escluse EST, LAT, LIT e GEO)',
        phaseTitle: 'Accordi di Beloveža & Protocollo di Alma-Ata (11 Membri · Dic 1991)',
        summary:
          'Fondata l’8 dicembre 1991 da Russia, Ucraina e Bielorussia ed estesa il 21 dicembre ad Armenia, Azerbaigian, Kazakistan, Kirghizistan, Moldavia, Tagikistan, Turkmenistan e Uzbekistan (11 membri). Restano fuori Estonia, Lettonia, Lituania e Georgia.',
      },
      {
        fromStep: 69,
        toStep: 69,
        status: 'active',
        statusLabel: 'Attiva · 11 Membri (Protocollo di Lisbona START I 23 Mag 1992 · Crisi Tagikistan & Transnistria)',
        phaseTitle: 'CSI 1992 · Protocollo di Lisbona START I, Trattato di Tashkent & Gestione Crisi Post-Sovietiche',
        summary:
          'Nel 1992 la CSI mantiene 11 membri (Baltiche e Georgia fuori). Il 23 maggio Russia, Bielorussia, Kazakistan e Ucraina firmano con gli USA il Protocollo di Lisbona su START I; il 15 maggio parte a Tashkent il Trattato di Sicurezza Collettiva mentre divampano i conflitti in Tagikistan, Transnistria e Caucaso.',
      },
      {
        fromStep: 70,
        toStep: 70,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri (Ratifica Azerbaigian Set & Ingresso Georgia Dic 1993 · Baltiche Fuori)',
        phaseTitle: 'CSI a 12 Membri (1993) · Adesioni Azerbaigian (Set) & Georgia (Dic)',
        summary:
          'Nel 1993 l’Azerbaigian di Heydar Aliyev ratifica ufficialmente l’adesione alla CSI (settembre) e la Georgia di Eduard Ševardnadze entra nella Comunità (dicembre), portando il blocco a 12 membri; restano fuori Estonia, Lettonia e Lituania.',
      },
      {
        fromStep: 71,
        toStep: 71,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri (Peacekeeping Inguri Mag · Protocollo Biškek Mag · Memorandum Budapest Dic 1994)',
        phaseTitle: 'CSI 1994 · Peacekeeping in Abkhazia, Cessate il Fuoco nel Karabakh & Garanzie Nucleari di Budapest',
        summary:
          'Nel 1994 la CSI mantiene 12 membri (Estonia, Lettonia e Lituania fuori). Il 12 maggio il Protocollo di Biškek congela la guerra del Nagorno-Karabakh; il 14 maggio l’Accordo di Mosca avvia la missione di peacekeeping CSI sul fiume Inguri (Abkhazia); il 5 dicembre a Budapest Ucraina, Bielorussia e Kazakistan ricevono garanzie di sicurezza in cambio della rinuncia alle testate nucleari sovietiche (entrata in vigore START I).',
      },
      {
        fromStep: 72,
        toStep: 72,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri Stabili (Referendum Bielorussia Mag · Costituzioni KAZ & AZE 1995)',
        phaseTitle: 'CSI 1995 · Integrazione Economica Bielorussia–Russia, Costituzioni KAZ & AZE',
        summary:
          'Nel 1995 la CSI resta a 12 membri (Estonia, Lettonia e Lituania fuori). Il referendum bielorusso del 14 maggio approva la parità russo-bielorussa, una più stretta integrazione con Mosca e la nuova bandiera BLR_1995 (7 giu). Kazakistan (30 ago) e Azerbaigian (12/27 nov) adottano nuove costituzioni presidenziali; proseguono le missioni CSI sull’Inguri e nel Karabakh congelato.',
      },
      {
        fromStep: 73,
        toStep: 73,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri Stabili (Comunità RUS–BLR 2 Apr · Chasavjurt 31 Ago · Tregua TJK 23 Dic 1996)',
        phaseTitle: 'CSI 1996 · Comunità Russia–Bielorussia, Referendum BLR (24 Nov) & Tregua di Mosca in Tagikistan',
        summary:
          'Nel 1996 la CSI resta a 12 membri (Paesi baltici fuori). Il 2 aprile Mosca e Minsk firmano il trattato della Comunità Russia–Bielorussia (precursore dello Stato dell’Unione del 1999); il 24 novembre Lukašėnka amplia i poteri presidenziali tramite referendum. Il 31 agosto gli Accordi di Chasavjurt chiudono la Prima Guerra Cecena; il 23 dicembre governo tagiko e UTO firmano a Mosca una tregua quadro (pace definitiva giu 1997).',
      },
      {
        fromStep: 74,
        toStep: 74,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri (Trattato d’Unione RUS–BLR 2 Apr · Flotta Mar Nero 28–31 Mag · Pace TJK 27 Giu · Akmola 10 Dic)',
        phaseTitle: 'CSI 1997 · Unione RUS–BLR, Accordi Crimea/Sebastopoli, Pace Tagikistan & Capitale Akmola',
        summary:
          'Nel 1997 la CSI resta a 12 membri (Paesi baltici fuori). Il 2 aprile Mosca e Minsk firmano il Trattato d’Unione; il 12 maggio El’cin e Maschadov firmano la pace Russia–Cecenia; il 28–31 maggio Russia e Ucraina chiudono la spartizione della Flotta del Mar Nero (locazione 20 anni di Sebastopoli) e il Trattato di Amicizia; il 27 giugno l’Accordo Generale chiude la guerra civile in Tagikistan; il 10 dicembre il Kazakistan trasferisce la capitale ad Akmola (non ancora Astana).',
      },
      {
        fromStep: 75,
        toStep: 75,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri (Default Russo 17 Ago / PM Primakov · Kazakistan Capitale Astana 6 Mag 1998)',
        phaseTitle: 'CSI 1998 · Default Finanziario Russo, PM Primakov & Ridenominazione di Astana',
        summary:
          'Nel 1998 la CSI resta a 12 membri (Paesi baltici fuori). Il 6 maggio la capitale del Kazakistan viene ufficialmente rinominata Astana (ex Akmola). Il 17 agosto la Federazione Russa dichiara il default sul debito interno e svaluta il rublo; a settembre Evgenij Primakov diventa Primo Ministro (Boris El’cin resta Presidente).',
      },
      {
        fromStep: 76,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attiva · 12 Membri · Stato dell’Unione RUS–BLR (8 Dic) · Putin ad Interim (31 Dic 1999) · Batken KGZ',
        phaseTitle: 'CSI 1999 · Stato dell’Unione RUS–BLR, Ascesa di Putin, 2ª Guerra Cecena & Batken',
        summary:
          'L’8 dicembre 1999 Russia e Bielorussia firmano il trattato che istituisce formalmente lo Stato dell’Unione. Il 31 dicembre Boris El’cin si dimette e Vladimir Putin assume la presidenza ad interim della Federazione Russa nel pieno della Battaglia di Grozny. In Asia centrale il Kirghizistan crea la regione di Batken (13 ott) dopo le incursioni IMU; a Istanbul (nov) la Russia promette il ritiro da basi residue in Georgia e Moldavia; a Yerevan (27 ott) un attentato colpisce il Parlamento armeno.',
      },
    ],
    milestones: [
      { step: 68, dateLabel: '8 Dic 1991', title: 'Accordi di Beloveža (RUS_FED, UKR, BLR)', detail: 'El’cin, Kravčuk e Šuškevič dichiarano la fine dell’URSS e istituiscono la CSI.' },
      { step: 68, dateLabel: '21 Dic 1991', title: 'Protocollo di Alma-Ata (11 Membri CSI)', detail: 'Aderiscono altre 8 ex repubbliche sovietiche; fuori i tre Paesi baltici e la Georgia di Gamsakhurdia.' },
      { step: 70, dateLabel: 'Set & Dic 1993', title: 'Azerbaigian Ratifica & Georgia Entra nella CSI (12 Membri)', detail: 'Baku ratifica l’ingresso a settembre (Heydar Aliyev) e Tbilisi aderisce a dicembre (Eduard Ševardnadze); le tre repubbliche baltiche restano fuori.' },
      { step: 71, dateLabel: '12 Mag, 14 Mag & 5 Dic 1994', title: 'Biškek (Karabakh), Peacekeeping Inguri (Abkhazia) & Memorandum di Budapest', detail: 'Tregua nel Nagorno-Karabakh (12 mag), interposizione CSI sul fiume Inguri (14 mag) e Memorandum di Budapest / START I (5 dic): UKR, BLR e KAZ aderiscono al TNP come Stati non nucleari.' },
    ],
    members: [
      { code: 'RUS_FED', label: 'Federazione Russa', role: 'Fondatore', joinStep: 68 },
      { code: 'UKR', label: 'Ucraina', role: 'Fondatore', joinStep: 68 },
      { code: 'BLR', label: 'Bielorussia', role: 'Fondatore', joinStep: 68 },
      { code: 'MDA', label: 'Moldavia', role: 'Fondatore', joinStep: 68 },
      { code: 'ARM', label: 'Armenia', role: 'Fondatore', joinStep: 68 },
      { code: 'AZE', label: 'Azerbaigian', role: 'Fondatore', joinStep: 68 },
      { code: 'KAZ', label: 'Kazakistan', role: 'Fondatore', joinStep: 68 },
      { code: 'UZB', label: 'Uzbekistan', role: 'Fondatore', joinStep: 68 },
      { code: 'TKM', label: 'Turkmenistan', role: 'Fondatore', joinStep: 68 },
      { code: 'KGZ', label: 'Kirghizistan', role: 'Fondatore', joinStep: 68 },
      { code: 'TJK', label: 'Tagikistan', role: 'Fondatore', joinStep: 68 },
      { code: 'GEO', label: 'Georgia (Dic 1993)', role: 'Membro', joinStep: 70 },
    ],
  },
  {
    id: 'shanghai_five',
    name: 'Gruppo dei Cinque di Shanghai (Shanghai Five)',
    officialName: 'Trattato sul Rafforzamento della Fiducia Militare nelle Regioni di Confine (Shanghai Five)',
    acronym: 'SHANGHAI FIVE',
    category: 'security',
    categoryLabel: 'Sicurezza & Cooperazione Euro-Asiatica',
    accentColor: '#0e7490',
    headquarters: 'Shanghai (firma 1996) · Forum Regionale Itinerante',
    foundedDate: '26 Aprile 1996',
    treaty: 'Trattato di Shanghai sul Rafforzamento della Fiducia Militare nei Confini (26 Aprile 1996)',
    keyFigures: 'Jiang Zemin (Cina) · Boris El’cin (Russia) · Nursultan Nazarbaev (Kazakistan) · Askar Akaev (Kirghizistan) · Emomali Rahmonov (Tagikistan)',
    mission:
      'Rafforzare la fiducia militare, smilitarizzare progressivamente le frontiere ex-sovietiche con la Cina e coordinare la sicurezza in Asia Centrale (nucleo originario della futura SCO del 2001).',
    keyArticles: [
      'Trattato di Shanghai (26 Apr 1996): misure di trasparenza militare e riduzione reciproca delle tensioni lungo le regioni di confine tra Cina e quattro repubbliche ex-URSS.',
    ],
    organs: [
      { name: 'Vertice dei Capi di Stato', role: 'Riunione annuale dei cinque presidenti per delimitazione confini e sicurezza regionale.' },
    ],
    phases: [
      {
        fromStep: -2,
        toStep: -2,
        status: 'active',
        statusLabel: 'Ingresso Turchia & Iraq · Rapporto Lytton',
        phaseTitle: 'Ammissione Turchia (18 Lug) & Iraq (3 Ott) · Rapporto Lytton (2 Ott 1932) — JAP & GER Ancora Membri',
        summary:
          'Nel 1932 la Società delle Nazioni apre la Conferenza Mondiale sul Disarmo (2 feb), ammette la Turchia (18 lug) e il Regno dell’Iraq (3 ott, primo mandato SdN indipendente) e pubblica il Rapporto Lytton (2 ott) senza riconoscere il Manciukuò. Giappone e Germania siedono ancora nel Consiglio Permanente; URSS, Afghanistan ed Ecuador entreranno solo nel 1934.',
      },
      {
        fromStep: -1,
        toStep: -1,
        status: 'crisis',
        statusLabel: 'Uscite Giappone & Germania (1933)',
        phaseTitle: 'Crisi Manciuria (27 Mar) & Uscita della Germania (14 Ott 1933) — URSS Non Ancora Membro',
        summary:
          'Nel 1933 la Società delle Nazioni approva il Rapporto Lytton (24 feb), subisce il ritiro formale del Giappone (27 mar) e della Germania (14 ott) e assume dal 23 giugno l’amministrazione provvisoria del Trapezio di Leticia. L’URSS, l’Afghanistan e l’Ecuador entreranno solo nel settembre 1934.',
      },
      {
        fromStep: 0,
        toStep: 72,
        status: 'inactive',
        statusLabel: 'Non Ancora Istituito',
        phaseTitle: 'Pre-Shanghai Five (1936–1995)',
        summary:
          'Il Gruppo dei Cinque di Shanghai viene fondato ufficialmente solo il 26 aprile 1996 come forum multilaterale sui confini sino-ex-sovietici (precursore della SCO del 2001).',
      },
      {
        fromStep: 73,
        toStep: 99,
        status: 'active',
        statusLabel: 'Attivo · 5 Membri Fondatori (Trattato di Shanghai · 26 Apr 1996 · Pre-SCO 2001)',
        phaseTitle: 'Trattato di Shanghai sul Rafforzamento della Fiducia Militare nei Confini (26 Apr 1996)',
        summary:
          'Il 26 aprile 1996 Cina (PRC), Federazione Russa (RUS_FED), Kazakistan (KAZ), Kirghizistan (KGZ) e Tagikistan (TJK) firmano a Shanghai l’accordo sulla fiducia militare lungo le regioni di confine, creando il nucleo della futura Organizzazione per la Cooperazione di Shanghai (SCO, 2001).',
      },
    ],
    milestones: [
      { step: 73, dateLabel: '26 Apr 1996', title: 'Firma del Trattato di Shanghai (5 Membri)', detail: 'PRC, RUS_FED, KAZ, KGZ e TJK inaugurano lo Shanghai Five (Uzbekistan aderirà solo alla SCO nel 2001).' },
    ],
    members: [
      { code: 'PRC', label: 'Repubblica Popolare Cinese', role: 'Fondatore', joinStep: 73 },
      { code: 'RUS_FED', label: 'Federazione Russa', role: 'Fondatore', joinStep: 73 },
      { code: 'KAZ', label: 'Kazakistan', role: 'Fondatore', joinStep: 73 },
      { code: 'KGZ', label: 'Kirghizistan', role: 'Fondatore', joinStep: 73 },
      { code: 'TJK', label: 'Tagikistan', role: 'Fondatore', joinStep: 73 },
    ],
  },
];

const INTERCALATED_ORG_STEP: Record<number, number> = {
  89: -2,
  88: -1,
  87: 0,
  86: 0,
  77: 0.5,
  78: 0.75,
  79: 2.5,
  80: 5.5,
  81: 7.5,
  82: 11.5,
  83: 13.5,
  84: 18.5,
  85: 18.75,
};

export function getOrgStateAtStep(org: InternationalOrganization, step: number): ResolvedOrgState {
  // Scenario intercalato DIC 1935..DIC 1946 (step 86, 77..85) mappato su coordinate cronologiche intermedie
  const evalStep = INTERCALATED_ORG_STEP[step] ?? step;
  let activePhase = org.phases[0];
  for (const ph of org.phases) {
    if (evalStep >= ph.fromStep && evalStep <= ph.toStep) {
      activePhase = ph;
      break;
    }
  }

  const activeMembers: OrgMemberEntry[] = [];
  const formerMembers: OrgMemberEntry[] = [];

  for (const m of org.members) {
    if (evalStep >= m.joinStep) {
      if (
        m.leaveStep !== undefined &&
        evalStep >= m.leaveStep &&
        (m.rejoinStep === undefined || evalStep < m.rejoinStep)
      ) {
        if (m.exitType) {
          formerMembers.push(m);
        }
      } else {
        activeMembers.push(m);
      }
    }
  }

  return {
    status: activePhase.status,
    statusLabel: activePhase.statusLabel,
    phaseTitle: activePhase.phaseTitle,
    summary: activePhase.summary,
    activeMembers,
    formerMembers,
  };
}

export function getOwnerMembershipsAtStep(
  ownerCode: string,
  step: number
): { org: InternationalOrganization; state: ResolvedOrgState; role: MemberRole }[] {
  const norm = normalizeOwnerForOrg(ownerCode);
  const res: { org: InternationalOrganization; state: ResolvedOrgState; role: MemberRole }[] = [];

  for (const org of INTERNATIONAL_ORGANIZATIONS) {
    const st = getOrgStateAtStep(org, step);
    if (st.status === 'inactive' || st.status === 'dissolved') continue;
    const found = st.activeMembers.find((m) => normalizeOwnerForOrg(m.code) === norm);
    if (found) {
      res.push({ org, state: st, role: found.role });
    }
  }
  return res;
}

export function countActiveOrgsAtStep(step: number): number {
  let count = 0;
  for (const org of INTERNATIONAL_ORGANIZATIONS) {
    const st = getOrgStateAtStep(org, step);
    if (st.status === 'active' || st.status === 'forming' || st.status === 'crisis') {
      count++;
    }
  }
  return count;
}

export function computeOrgLiveMetrics(
  activeMembers: OrgMemberEntry[],
  ownPop?: Record<string, number>,
  ownArea?: Record<string, number>
): { popMillions: number; areaKm2: number; worldPopPct: number; worldAreaPct: number } {
  const totalPop = ownPop ? Object.values(ownPop).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  const totalArea = ownArea ? Object.values(ownArea).reduce((a, b) => a + (Number(b) || 0), 0) : 0;

  // Raccoglie sia il codice diretto che eventuali alias nella stats map
  const seenOwners = new Set<string>();
  let popMillions = 0;
  let areaKm2 = 0;

  const lookupKeys = (code: string): string[] => {
    const c = code.toUpperCase();
    const keys = [c];
    for (const [alias, target] of Object.entries(OWNER_ALIAS_MAP)) {
      if (target === c) keys.push(alias);
      if (alias === c) keys.push(target);
    }
    return keys;
  };

  for (const m of activeMembers) {
    for (const k of lookupKeys(m.code)) {
      if (seenOwners.has(k)) continue;
      if ((ownArea && ownArea[k] !== undefined) || (ownPop && ownPop[k] !== undefined)) {
        seenOwners.add(k);
        popMillions += Number(ownPop?.[k]) || 0;
        areaKm2 += Number(ownArea?.[k]) || 0;
      }
    }
  }

  return {
    popMillions,
    areaKm2,
    worldPopPct: totalPop > 0 ? Math.min(100, (popMillions / totalPop) * 100) : 0,
    worldAreaPct: totalArea > 0 ? Math.min(100, (areaKm2 / totalArea) * 100) : 0,
  };
}
