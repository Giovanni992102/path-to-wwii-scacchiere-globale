/**
 * Modulo dedicato per l'approfondimento storico delle 9 province ADM1 dello Sri Lanka (ex Ceylon)
 * lungo l'intera timeline 1936-1988 (Step 0..65).
 *
 * Fonti di riferimento storico-amministrative:
 * - Geometrie: geoBoundaries LKA ADM1 (ISO 3166-2:LK-1..LK-9), watertight su public/data/sri_lanka_provinces.geojson
 * - Periodizzazione:
 *   - Step 0-20 (1936-1947): Crown Colony of Ceylon (UK + co-bandiera CEY_1875), raid giapponesi Pasqua 1942, SEAC Kandy 1944-45, Soulbury 1947
 *   - Step 21-33 (1948-1956): Dominion di Ceylon (4 feb 1948, CEY_1948 -> CEY_1951 dal 2 mar 1951), basi UK Trincomalee/Katunayake (fino al 1957), Sinhala Only 1956 & Gal Oya
 *   - Step 34-47 (1957-1970): Evacuazione basi UK (ott-nov 1957), rivolte 1958, assassinio Bandaranaike 1959, Sirimavo 1960, Patto Sirima-Shastri 1964
 *   - Step 48 (1971): Prima insurrezione JVP nei distretti rurali singalesi (apr-giu 1971)
 *   - Step 49-59 (1972-1982): Repubblica dello Sri Lanka (22 mag 1972, LKA_1972), Vaddukoddai & LTTE 1976, Costituzione presidenziale 1978, Biblioteca Jaffna 1981, Kotte 1982
 *   - Step 60-63 (1983-1986): Eelam War I (Luglio Nero 1983, Kent/Dollar Farm 1984, Anuradhapura 1985, controllo de facto LTTE su Jaffna 1985-1986)
 *   - Step 64-65 (1987-1988): Accordo Indo-Srilankese & IPKF (IND SOLO su LK_NP/LK_EP), Op. Pawan 1987, North-Eastern Province (8 set 1988), 2a Insurrezione JVP nel sud, elezione Premadasa (19 dic 1988, Jayewardene ancora in carica al 31 dic)
 */

export interface SriLankaProvinceSpec {
  id: string;
  iso: string;
  engName: string;
  itName: string;
  capital: string;
  baseSummary: string;
  wwiiRole: string;
  post1948Role: string;
}

export const SRI_LANKA_PROVINCES_META: Record<string, SriLankaProvinceSpec> = {
  LK_WP: {
    id: 'LK_WP',
    iso: 'LK-1',
    engName: 'Western Province',
    itName: 'Provincia Occidentale (Colombo)',
    capital: 'Colombo (Kotte dal 1982)',
    baseSummary: 'Cuore politico, commerciale e portuale di Ceylon (porto imperiale di Colombo, aeroporto e base RAF di Katunayake).',
    wwiiRole: "Il 5 aprile 1942 (Domenica di Pasqua) la Kidō Butai giapponese dell'Amm. Nagumo bombarda il porto e le strutture aeronavali di Colombo causando gravi perdite navali (HMS Cornwall e Dorsetshire al largo) e aeree.",
    post1948Role: 'Sede del Parlamento e del governo a Colombo (nuova capitale legislativa a Sri Jayawardenepura Kotte inaugurata il 29 aprile 1982); base RAF di Katunayake ceduta dal Regno Unito il 1° novembre 1957.',
  },
  LK_CP: {
    id: 'LK_CP',
    iso: 'LK-2',
    engName: 'Central Province',
    itName: 'Provincia Centrale (Kandy)',
    capital: 'Kandy',
    baseSummary: 'Altipiani centrali del tè (Nuwara Eliya, Matale, Kandy), storicamente sede dell’antico Regno di Kandy e del Tempio del Dente (Sri Dalada Maligawa), con vasta popolazione tamil delle piantagioni.',
    wwiiRole: "Nell'aprile 1944 i Giardini Botanici di Peradeniya (Kandy) diventano il Quartier Generale del South East Asia Command (SEAC) alleato sotto l'Amm. Lord Louis Mountbatten, coordinando la riconquista della Birmania e di Singapore.",
    post1948Role: 'Fortemente colpita dal Ceylon Citizenship Act (1948) e dal Patto Sirima–Shastri (1964) riguardanti la cittadinanza e il rimpatrio dei Tamil delle piantagioni (Nuwara Eliya/Hatton).',
  },
  LK_SP: {
    id: 'LK_SP',
    iso: 'LK-3',
    engName: 'Southern Province',
    itName: 'Provincia Meridionale (Galle)',
    capital: 'Galle',
    baseSummary: 'Fascia costiera e rurale meridionale a netta maggioranza singalese (Galle, Matara, Hambantota), con porto storico e basi marittime.',
    wwiiRole: "Ospita l'importante base di idrovolanti RAF Koggala (da cui decollano i Catalina che avvistano la flotta giapponese dell'Amm. Nagumo nell'aprile 1942) e guarnigioni costiere alleate sull'Oceano Indiano.",
    post1948Role: 'Roccaforte politica e rurale singalese ed epicentro sia della Prima Insurrezione del JVP (1971) sia della Seconda Insurrezione del JVP (1987-1988).',
  },
  LK_NP: {
    id: 'LK_NP',
    iso: 'LK-4',
    engName: 'Northern Province',
    itName: 'Provincia Settentrionale (Jaffna)',
    capital: 'Jaffna',
    baseSummary: 'Penisola di Jaffna, isole settentrionali (Kayts, Delft, Mannar) e foreste del Vanni (Mullaitivu, Vavuniya, Kilinochchi), cuore demografico e culturale dei Tamil di Sri Lanka.',
    wwiiRole: 'Retrovia strategica e avamposto settentrionale britannico lungo lo Stretto di Palk (collegamento marittimo e ferroviario di Talaimannar verso l’India meridionale).',
    post1948Role: 'Epicentro del movimento federalista tamil (ITAK/TULF), della Risoluzione di Vaddukoddai (1976), dell’incendio della Biblioteca Pubblica di Jaffna (1981), di Eelam War I (1983-1987) e dell’Operazione Pawan dell’IPKF (1987).',
  },
  LK_EP: {
    id: 'LK_EP',
    iso: 'LK-5',
    engName: 'Eastern Province',
    itName: 'Provincia Orientale (Trincomalee / Batticaloa)',
    capital: 'Trincomalee',
    baseSummary: 'Provincia multietnica (Tamil, Musulmani/Mori e Singalesi) imperniata su una delle migliori rade naturali dell’Asia meridionale (Trincomalee), su Batticaloa e sul bacino agricolo di Ampara/Gal Oya.',
    wwiiRole: 'Principale base navale della Eastern Fleet britannica nel Golfo del Bengala: il 9 aprile 1942 subisce il devastante raid aereo giapponese su Trincomalee e China Bay (affondamento della portaerei HMS Hermes al largo di Batticaloa).',
    post1948Role: 'Base navale Royal Navy mantenuta fino al 15 ottobre 1957; sede dello schema di irrigazione Gal Oya (1949) e dei primi scontri etnici (1956); fronte strategico orientale di Eelam War I (1983-1987) e del presidio IPKF (1987-1988).',
  },
  LK_NW: {
    id: 'LK_NW',
    iso: 'LK-6',
    engName: 'North Western Province',
    itName: 'Provincia Nord-Occidentale (Kurunegala)',
    capital: 'Kurunegala',
    baseSummary: 'Regione agricola di Wayamba (Kurunegala e Puttalam), cuore del triangolo del cocco e corridoio costiero verso il nord tamil.',
    wwiiRole: 'Area di retrovia agricola, basi aeree ausiliarie e collegamenti stradali/ferroviari interni tra Colombo, Puttalam e Trincomalee.',
    post1948Role: 'Interessata dalle tensioni del 1958, dall’insurrezione rurale del JVP (1971 e 1987-1988) e dalle ricadute delle violenze del 1983 verso i profughi del nord.',
  },
  LK_NC: {
    id: 'LK_NC',
    iso: 'LK-7',
    engName: 'North Central Province',
    itName: 'Provincia Centro-Settentrionale (Anuradhapura)',
    capital: 'Anuradhapura',
    baseSummary: 'Culla storica della civiltà singalese (Anuradhapura, Polonnaruwa), cuore agricolo irrigato dai grandi serbatoi antichi e dal successivo progetto Mahaweli.',
    wwiiRole: 'Snodo ferroviario e logistico vitale lungo la linea nord-est che collega Colombo a Jaffna e alla base navale di Trincomalee.',
    post1948Role: 'Teatro delle violenze anti-tamil di Polonnaruwa/Hingurakgoda (1958), dell’insurrezione JVP (1971), del progetto Mahaweli e del massacro dell’LTTE ad Anuradhapura (14 mag 1985).',
  },
  LK_UP: {
    id: 'LK_UP',
    iso: 'LK-8',
    engName: 'Uva Province',
    itName: 'Provincia di Uva (Badulla)',
    capital: 'Badulla',
    baseSummary: 'Altipiani orientali del tè e zone forestali di Badulla e Monaragala, con significativa presenza di Tamil delle piantagioni nelle zone montane.',
    wwiiRole: 'Area interna di approvvigionamento agricolo e piantagioni strategiche di tè per l’Impero britannico.',
    post1948Role: 'Toccata dalle leggi sulla cittadinanza dei Tamil delle piantagioni (1948-1964) e focolaio rurale del JVP nelle valli di Monaragala e Wellawaya (1971 e 1987-1988).',
  },
  LK_SG: {
    id: 'LK_SG',
    iso: 'LK-9',
    engName: 'Sabaragamuwa Province',
    itName: 'Provincia di Sabaragamuwa (Ratnapura)',
    capital: 'Ratnapura',
    baseSummary: 'Regione pedemontana di Ratnapura e Kegalle celebre per le miniere di gemme e le grandi piantagioni di gomma naturale.',
    wwiiRole: 'Dopo la caduta della Malesia (1942), le piantagioni di gomma naturale di Sabaragamuwa e della costa occidentale diventano una risorsa vitale per lo sforzo bellico alleato.',
    post1948Role: 'Roccaforte rurale e studentesca del movimento JVP nei distretti di Kegalle e Ratnapura sia nel 1971 sia nella crisi del 1987-1988.',
  },
};

export const SRI_LANKA_ADM1_IDS: ReadonlySet<string> = new Set(Object.keys(SRI_LANKA_PROVINCES_META));
export const SRI_LANKA_IPKF_PROVINCES: ReadonlySet<string> = new Set(['LK_NP', 'LK_EP']);

export interface SriLankaResolvedEntry {
  o: string;
  name: string;
  note: string;
  fac: 'Alleati' | 'Asse' | 'Comintern' | 'Neutrale' | 'Fantoccio';
  adminTitle: string;
}

export function resolveSriLankaProvince(fidRaw: string, p: any, s: number): SriLankaResolvedEntry {
  const fid = String(fidRaw || p?.id || p?.NUTS_ID || '').toUpperCase().trim();
  const meta = SRI_LANKA_PROVINCES_META[fid];
  const label = meta ? meta.itName : (p?.NUTS_NAME || p?.NAME_ENGL || p?.name || 'Ceylon');
  const isNorth = fid === 'LK_NP';
  const isEast = fid === 'LK_EP';
  const isWest = fid === 'LK_WP';
  const isCentral = fid === 'LK_CP';
  const isSouth = fid === 'LK_SP';
  const isNorthCentral = fid === 'LK_NC';
  const isSabaragamuwa = fid === 'LK_SG';
  const isUva = fid === 'LK_UP';
  const isNorthWest = fid === 'LK_NW';
  const isEstateTamil = isCentral || isUva || isSabaragamuwa;
  const isJvpHeartland = isSouth || isSabaragamuwa || isNorthCentral || isNorthWest || isUva || isCentral;

  // ── 1936–1947 (Step 0–20): Crown Colony of Ceylon (UK + co-bandiera CEY_1875) ──
  if (s < 21) {
    const fac: 'Alleati' | 'Neutrale' = s >= 5 ? 'Alleati' : 'Neutrale';

    // Transizione Costituzione Soulbury & Ceylon Independence Act (Set–Dic 1947)
    if (s >= 19) {
      return {
        o: 'UK',
        name: `Colonia della Corona di Ceylon — ${label} (Costituzione Soulbury · Transizione al Dominion)`,
        note: `1947 (${label} — Ceylon Britannica): sotto la nuova Costituzione Soulbury e il governo di D.S. Senanayake, l'approvazione del Ceylon Independence Act (dicembre 1947) prepara l'indipendenza sovrana del Dominion di Ceylon per il 4 febbraio 1948 (co-bandiera coloniale CEY_1875 fino al 3 feb 1948).`,
        fac: 'Alleati',
        adminTitle: `Crown Colony of Ceylon (Gov. Sir Henry Monck-Mason Moore · PM D.S. Senanayake) — ${label}`,
      };
    }

    // SEAC HQ a Kandy (Giu 1944 – Set 1945)
    if (s >= 14 && s <= 18 && isCentral) {
      return {
        o: 'UK',
        name: `Ceylon Britannica — ${label} (Quartier Generale Alleato SEAC · Lord Mountbatten)`,
        note: `Aprile 1944 – Settembre 1945 (${label}): i Giardini Botanici di Peradeniya presso Kandy ospitano il comando supremo del South East Asia Command (SEAC) guidato dall'Amm. Lord Louis Mountbatten, dirigendo le campagne alleate in Birmania e nel Sud-Est asiatico contro il Giappone (co-bandiera CEY_1875).`,
        fac: 'Alleati',
        adminTitle: `Crown Colony of Ceylon — SEAC HQ Kandy (Lord Mountbatten, 1944-1945)`,
      };
    }

    // Raid giapponese di Pasqua 1942 su Colombo e Trincomalee (Step 10–13)
    if (s >= 10 && s <= 13) {
      if (isWest) {
        return {
          o: 'UK',
          name: `Ceylon Britannica — ${label} (Raid Giapponese di Pasqua su Colombo · 5 Apr 1942)`,
          note: `5 Aprile 1942 (${label}): le portaerei giapponesi della Kidō Butai (Amm. Nagumo) bombardano il porto e le basi aeree di Colombo durante l'incursione nell'Oceano Indiano; al largo vengono affondati gli incrociatori pesanti britannici HMS Cornwall e Dorsetshire. La colonia resta saldamente sotto controllo britannico (co-bandiera CEY_1875).`,
          fac: 'Alleati',
          adminTitle: `Crown Colony of Ceylon — Porto Imperiale di Colombo (1942)`,
        };
      }
      if (isEast) {
        return {
          o: 'UK',
          name: `Ceylon Britannica — ${label} (Raid su Trincomalee & Affondamento HMS Hermes · 9 Apr 1942)`,
          note: `9 Aprile 1942 (${label}): l'aviazione imbarcata giapponese attacca la base navale della Eastern Fleet a Trincomalee e l'aerodromo di China Bay, affondando al largo di Batticaloa la portaerei britannica HMS Hermes (co-bandiera CEY_1875).`,
          fac: 'Alleati',
          adminTitle: `Crown Colony of Ceylon — Royal Navy Base Trincomalee (1942)`,
        };
      }
    }

    // WWII generale (Set 1939 – Set 1945)
    if (s >= 5) {
      return {
        o: 'UK',
        name: `Colonia della Corona di Ceylon — ${label} (Sforzo Bellico Alleato)`,
        note: `${meta ? meta.wwiiRole : ''} Base strategica britannica nell'Oceano Indiano sotto la Costituzione Donoughmore e il Consiglio di Stato (co-bandiera coloniale CEY_1875).`,
        fac,
        adminTitle: `Crown Colony of Ceylon — War Administration (${label})`,
      };
    }

    // Prebellico 1936–1939 (Step 0–4)
    return {
      o: 'UK',
      name: `Colonia della Corona di Ceylon — ${label}`,
      note: `${meta ? meta.baseSummary : "Colonia della Corona britannica di Ceylon (separata dall'Impero Anglo-Indiano dal 1802)."} Governata con la Costituzione Donoughmore (1931, suffragio universale interno e Consiglio di Stato · co-bandiera coloniale CEY_1875).`,
      fac,
      adminTitle: `Crown Colony of Ceylon (Donoughmore Constitution 1931) — ${label}`,
    };
  }

  // ── 1990 (Step 67): Ritiro Totale IPKF (24 Mar 1990 · Fine Co-Bandiera IND) & Scoppio Eelam War II (Giu 1990) ──
  if (s >= 67) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (IPKF Ritirato 24 Mar 1990 · Eelam War II vs LTTE)`,
        note: "24 Marzo / Giugno – 31 Dicembre 1990 (Provincia Settentrionale — Jaffna / Vanni): il 24 marzo 1990 l'ultimo contingente indiano dell'IPKF lascia lo Sri Lanka (cessazione della co-bandiera IND). A giugno crolla la tregua con le Tigri Tamil e scoppia la Seconda Guerra di Eelam (Eelam War II), con l'LTTE saldamente radicato nella penisola di Jaffna.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — North-Eastern Province (Eelam War II · No IPKF · Dic 1990)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (IPKF Ritirato 24 Mar 1990 · Eelam War II · Trincomalee / Batticaloa)`,
        note: "24 Marzo / Giugno – 31 Dicembre 1990 (Provincia Orientale): completata l'evacuazione dell'IPKF indiano (24 mar · nessuna co-bandiera IND); dall'estate i combattimenti di Eelam War II riprendono violentemente tra forze governative e guerriglia LTTE.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — North-Eastern Province (Eelam War II · Dic 1990)',
      };
    }
    return {
      o: 'CEY',
      name: `Sri Lanka — ${label} (Pres. Premadasa · IPKF Ritirato · Eelam War II 1990)`,
      note: `31 Dicembre 1990 (${label}): con la conclusione del ritiro indiano (24 marzo 1990) e la repressione del JVP (nov 1989), il governo di Ranasinghe Premadasa concentra gli sforzi militari su Eelam War II nel nord e nell'est.`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. Ranasinghe Premadasa (${label} · Dic 1990)`,
    };
  }

  // ── 1989 (Step 66): Pres. Premadasa (2 gen 1989), Accordo Ritiro IPKF (18 set 1989, ancora su LK_NP/LK_EP), JVP sconfitto (13 nov 1989) ──
  if (s >= 66) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Accordo Ritiro IPKF 18 Set 1989 · Presidio Indiano in Smobilitazione vs LTTE)`,
        note: "18 Settembre – 31 Dicembre 1989 (Provincia Settentrionale — Jaffna / Vanni): in seguito all'accordo bilaterale firmato da Colombo e Nuova Delhi il 18 settembre 1989 per il ritiro completo dell'IPKF entro marzo 1990, la forza indiana (co-bandiera IND ancora attiva su LK_NP/LK_EP) avvia il disimpegno graduale dalla provincia mentre l'LTTE negozia provvisoriamente col governo del Pres. Ranasinghe Premadasa.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — North-Eastern Province (IPKF Ritiro Graduale · Dic 1989)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Accordo Ritiro IPKF 18 Set 1989 · Trincomalee / Batticaloa)`,
        note: "18 Settembre – 31 Dicembre 1989 (Provincia Orientale): prosegue la riduzione scaglionata del contingente IPKF indiano (co-bandiera IND) in base all'intesa del 18 settembre 1989; permangono forti tensioni tra governo srilankese, EPRLF e guerriglia LTTE.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — North-Eastern Province (Trincomalee · IPKF · Dic 1989)',
      };
    }
    if (isWest) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Pres. Premadasa dal 2 Gen 1989 · Sconfitta Definitiva del JVP 13 Nov)`,
        note: "2 Gennaio / 13 Novembre – 31 Dicembre 1989 (Colombo / Sri Jayawardenepura Kotte): insediato il 2 gennaio 1989 il nuovo Presidente Ranasinghe Premadasa. Il 13 novembre le forze governative catturano ed eliminano Rohana Wijeweera ponendo fine alla sanguinosa Seconda Insurrezione del JVP (nessuna presenza IPKF a sud).",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Pres. Ranasinghe Premadasa (Dic 1989)',
      };
    }
    return {
      o: 'CEY',
      name: `Sri Lanka — ${label} (Pres. Premadasa · Fine Insurrezione JVP Nov 1989)`,
      note: `13 Novembre – 31 Dicembre 1989 (${label}): con la cattura e morte del leader Rohana Wijeweera (13 nov 1989) viene repressa definitivamente la Seconda Insurrezione marxista-nazionalista del JVP nelle province singalesi (nessuna presenza IPKF).`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. Ranasinghe Premadasa (${label} · Dic 1989)`,
    };
  }

  // ── 1988 (Step 65): North-Eastern Province (8 set 1988) + IPKF (SOLO LK_NP/LK_EP) + Apice 2ª Insurrezione JVP + Elezione Premadasa (19 dic) ──
  if (s >= 65) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (North-Eastern Province 8 Set 1988 · Presidio IPKF India vs LTTE)`,
        note: "8 Settembre – 31 Dicembre 1988 (Provincia Settentrionale — Jaffna / Vanni): in attuazione dell'Accordo Indo-Srilankese viene fusa temporaneamente con l'Eastern nella North-Eastern Province (elezioni provinciali del novembre 1988 vinte dall'EPRLF pro-indiano di Varatharaja Perumal, boicottate dall'LTTE). L'IPKF indiana (co-bandiera IND) presidia Jaffna e le città principali fronteggiando la guerriglia LTTE nel Vanni. J.R. Jayewardene resta ancora Presidente al 31 dicembre (Ranasinghe Premadasa eletto il 19 dic, giura il 2 gen 1989).",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — North-Eastern Province (IPKF India · Dic 1988)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (North-Eastern Province 8 Set 1988 · Presidio IPKF India & Tensioni Intercomunitarie)`,
        note: "8 Settembre – 31 Dicembre 1988 (Provincia Orientale — Trincomalee / Batticaloa / Ampara): unita provvisoriamente alla Northern nella North-Eastern Province sotto controllo militare congiunto srilankese e IPKF indiana (co-bandiera IND); proseguono imboscate LTTE e forti tensioni tra comunità tamil, musulmana e singalese.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — North-Eastern Province (Trincomalee · IPKF India · Dic 1988)',
      };
    }
    if (isWest) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Elezione Premadasa 19 Dic · Jayewardene Ancora in Carica · Agitazioni JVP)`,
        note: "31 Dicembre 1988 (Colombo / Sri Jayawardenepura Kotte): la capitale è paralizzata dagli scioperi generali (hartal) e dagli attentati della Seconda Insurrezione del JVP contro l'Accordo Indo-Srilankese; il 19 dicembre il PM Ranasinghe Premadasa vince le elezioni presidenziali ma al 31 dicembre il Presidente in carica resta ancora J.R. Jayewardene (nessuna presenza IPKF nelle province singalesi).",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (Colombo / Kotte · Dic 1988)',
      };
    }
    return {
      o: 'CEY',
      name: `Sri Lanka — ${label} (Apice Seconda Insurrezione JVP · Nessun Presidio IPKF)`,
      note: `31 Dicembre 1988 (${label}): mentre l'IPKF indiana opera esclusivamente nelle province Settentrionale e Orientale (LK_NP/LK_EP), nelle aree interne e meridionali singalesi infuria la Seconda Insurrezione nazionalista-marxista del JVP (scioperi forzati, coprifuoco, dura repressione statale). Presidente in carica: J.R. Jayewardene (Ranasinghe Premadasa eletto il 19 dic, insediamento gen 1989).`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (${label} · Crisi JVP Dic 1988)`,
    };
  }

  // ── 1987 (Step 64): Op. Liberation, Op. Poomalai, Accordo 29 Lug, IPKF (SOLO LK_NP/LK_EP), Op. Pawan & 2ª Insurrezione JVP ──
  if (s >= 64) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Op. Poomalai Giu · Accordo 29 Lug & Operazione Pawan IPKF a Jaffna)`,
        note: "Maggio–Novembre / 31 Dicembre 1987 (Provincia Settentrionale — Jaffna): dopo l'offensiva governativa Operation Liberation (maggio, Vadamarachchi) e il lancio aereo indiano Operation Poomalai (4 giugno), l'Accordo Indo-Srilankese del 29 luglio porta lo schieramento dell'IPKF indiana (co-bandiera IND). Rotta la tregua in ottobre, l'IPKF espugna la città di Jaffna nell'Operazione Pawan mentre l'LTTE ripiega nel Vanni.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — IPKF India / Operazione Pawan (Jaffna · Dic 1987)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Accordo 29 Lug & Dispiegamento IPKF India · Trincomalee / Batticaloa)`,
        note: "29 Luglio – 31 Dicembre 1987 (Provincia Orientale): in attuazione dell'Accordo Indo-Srilankese del 29 luglio, la forza indiana IPKF (co-bandiera IND) si schiera tra Trincomalee, Batticaloa e Ampara per disarmare i militanti tamil; da ottobre scoppiano scontri diretti tra IPKF e guerriglieri LTTE.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — IPKF India (Trincomalee / Batticaloa · Dic 1987)',
      };
    }
    if (isWest) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Accordo Indo-Srilankese 29 Lug · Attentato Parlamento & Proteste JVP)`,
        note: "29 Luglio / Agosto – 31 Dicembre 1987 (Colombo / Kotte): il Presidente J.R. Jayewardene firma l'Accordo Indo-Srilankese con il PM indiano Rajiv Gandhi (29 lug); ad agosto un attentato del JVP colpisce il Parlamento di Kotte ferendo ministri del governo mentre divampano proteste anti-indiane.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (Colombo / Kotte · Dic 1987)',
      };
    }
    return {
      o: 'CEY',
      name: `Sri Lanka — ${label} (Scoppio Seconda Insurrezione JVP Anti-Accordo · Nessun Presidio IPKF)`,
      note: `Luglio – 31 Dicembre 1987 (${label}): la firma dell'Accordo Indo-Srilankese del 29 luglio e l'arrivo dell'IPKF nel solo Nord-Est scatenano nel sud e nel centro singalese la Seconda Insurrezione armata del JVP contro il governo UNP di Colombo (nessuna presenza militare indiana in ${label}).`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (${label} · Insurrezione JVP 1987)`,
    };
  }

  // ── 1986 (Step 63): Controllo de facto LTTE su Jaffna (LK_NP), Est contestato (LK_EP) ──
  if (s >= 63) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Controllo Civile & Militare de facto LTTE su Jaffna / Vanni · Assedio Forti Colombo)`,
        note: "1986 (Provincia Settentrionale — Jaffna / Vanni): eliminate militarmente le fazioni rivali tamil (TELO in aprile, EPRLF in dicembre), le Tigri Tamil dell'LTTE (Velupillai Prabhakaran) assumono il monopolio armato e l'amministrazione civile de facto della penisola di Jaffna, mentre le truppe di Colombo restano asserragliate nel Forte di Jaffna e nelle basi aeree di Palaly/Elephant Pass.",
        fac: 'Neutrale',
        adminTitle: 'Sri Lanka (Sovranità de jure CEY) — Controllo de facto LTTE su Jaffna / Vanni (1986)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Eelam War I — Fronte Contestato Trincomalee / Batticaloa)`,
        note: "1986 (Provincia Orientale): il governo dello Sri Lanka conserva il controllo dei porti e dei centri urbani principali (Trincomalee, Batticaloa, Ampara), mentre l'LTTE intensifica incursioni e sabotaggi nelle campagne orientali.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Eastern Front (1986)',
      };
    }
    return {
      o: 'CEY',
      name: `Sri Lanka — ${label} (Pres. J.R. Jayewardene · Crisi Economica & Escalation Bellica al Nord)`,
      note: `31 Dicembre 1986 (${label}): mentre l'LTTE consolida il controllo de facto della penisola di Jaffna, nel resto dello Sri Lanka crescono le tensioni politiche e sociali interne legate alla guerra civile del Nord-Est (bandiera LKA_1972).`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (${label} · 1986)`,
    };
  }

  // ── 1985 (Step 62): Massacro di Anuradhapura (LK_NC), Colloqui Thimphu, Ascesa LTTE a Jaffna ──
  if (s >= 62) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Eelam War I — Assedio Caserme di Jaffna & Guerriglia Tamil)`,
        note: "1985 (Provincia Settentrionale): nonostante il breve cessate il fuoco e i falliti colloqui di pace di Thimphu (luglio-agosto 1985), i gruppi armati tamil (LTTE, TELO, EPRLF, EROS) spingono l'esercito srilankese sulla difensiva nei complessi fortificati della penisola di Jaffna.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Northern War Zone (Jaffna · 1985)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Eelam War I — Scontri a Trincomalee & Batticaloa)`,
        note: "1985 (Provincia Orientale): gravi scontri intercomunitari e incursioni di guerriglia tra forze governative srilankesi e milizie separatiste tamil attorno a Trincomalee, Muthur e Batticaloa dopo il fallimento di Thimphu.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Eastern War Zone (1985)',
      };
    }
    if (isNorthCentral) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Massacro LTTE di Anuradhapura · 14 Mag 1985)`,
        note: "14 Maggio 1985 (Anuradhapura — Sri Maha Bodhi): un commando dell'LTTE attacca la città sacra di Anuradhapura uccidendo circa 146 pellegrini e civili presso lo Sri Maha Bodhi, segnando l'estensione del terrore bellico fuori dalle province Tamil.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Anuradhapura (1985)',
      };
    }
  }

  // ── 1984 (Step 61): Kent Farm & Dollar Farm (LK_NP, 30 nov 1984), Escalation Eelam War I ──
  if (s >= 61) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Eelam War I — Vanni, Kent Farm & Dollar Farm · 30 Nov 1984)`,
        note: "1984 (Provincia Settentrionale — Jaffna e Mullaitivu): netta escalation di Eelam War I con il primo attacco diretto contro insediamenti agricoli singalesi nel Vanni (massacri di Kent Farm e Dollar Farm, 30 novembre 1984) e dura repressione militare lungo la penisola di Jaffna.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Northern Province (1984)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Eelam War I — Presidio Trincomalee & Guerriglia Costiera)`,
        note: "1984 (Provincia Orientale): si estendono gli attacchi LTTE contro convogli, stazioni di polizia e villaggi costieri tra Trincomalee e Batticaloa; il governo istituisce zone di sorveglianza militare e navale.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Eastern Province (1984)',
      };
    }
  }

  // ── 1983–1985 (Step 60–62): Luglio Nero & Scoppio Guerra Civile (Eelam War I) ──
  if (s >= 60) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Imboscata Four Four Bravo 23 Lug · Scoppio Guerra Civile LTTE)`,
        note: "23 Luglio – 31 Dicembre 1983 (Provincia Settentrionale — Jaffna): l'imboscata delle Tigri Tamil dell'LTTE a una pattuglia dell'esercito a Thirunelveli (13 soldati uccisi) scatena il Luglio Nero al sud e l'apertura ufficiale della guerra civile nello Sri Lanka (Eelam War I).",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Northern Province (Eelam War I · 1983)',
      };
    }
    if (isEast) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Luglio Nero & Guerriglia Separazionista · Trincomalee / Batticaloa)`,
        note: "Luglio – 31 Dicembre 1983 (Provincia Orientale): dopo il Luglio Nero del 1983, la violenza si propaga a Trincomalee e Batticaloa dove operano LTTE, TELO ed EPRLF contro le forze governative di Colombo.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Eastern Province (Eelam War I · 1983)',
      };
    }
    if (isWest && s === 60) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Pogrom del Luglio Nero a Colombo · 23–30 Lug 1983)`,
        note: "23–30 Luglio 1983 (Colombo): violenti pogrom anti-tamil (Black July) devastano quartieri e attività tamil a Colombo causando centinaia/migliaia di vittime e un esodo di massa verso il nord e l'estero; il Sesto Emendamento bandisce il separatismo (TULF espulso dal Parlamento).",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (Colombo · Black July 1983)',
      };
    }
    return {
      o: 'CEY',
      name: `Repubblica Socialista Democratica dello Sri Lanka — ${label} (Post-Luglio Nero · Eelam War I)`,
      note: `${s === 60 ? "Luglio – 31 Dicembre 1983: i disordini del Luglio Nero colpiscono anche le comunità tamil delle aree centrali e meridionali mentre scoppia la guerra civile al Nord-Est." : `31 Dicembre ${1923 + s}: ${label} resta sotto controllo governativo di Colombo (Pres. J.R. Jayewardene) mentre prosegue Eelam War I nelle province Settentrionale e Orientale.`} (Bandiera LKA_1972).`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (${label})`,
    };
  }

  // ── 1981–1982 (Step 58–59): Incendio Biblioteca Jaffna (1981) & Nuova Capitale Kotte (1982) ──
  if (s >= 58) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Incendio Biblioteca Pubblica di Jaffna · 31 Mag – 1° Giu 1981)`,
        note: "31 Maggio – 1° Giugno 1981 (Jaffna): la distruzione dolosa della Biblioteca Pubblica di Jaffna (circa 97.000 volumi e manoscritti tamil) durante le elezioni del District Development Council segna una frattura simbolica irreparabile verso la radicalizzazione armata.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Jaffna (1981-1982)',
      };
    }
    if (isWest && s >= 59) {
      return {
        o: 'CEY',
        name: `Sri Lanka — ${label} (Nuovo Parlamento a Sri Jayawardenepura Kotte · 29 Apr 1982)`,
        note: "29 Aprile / Ottobre 1982 (Colombo / Kotte): il 29 aprile 1982 viene inaugurato il nuovo edificio del Parlamento nella capitale legislativa ufficiale di Sri Jayawardenepura Kotte (area metropolitana di Colombo); in ottobre J.R. Jayewardene è rieletto Presidente e a dicembre un referendum proroga la legislatura.",
        fac: 'Neutrale',
        adminTitle: 'Democratic Socialist Republic of Sri Lanka — Sri Jayawardenepura Kotte / Colombo (1982)',
      };
    }
  }

  // ── 1978–1982 (Step 55–59): Repubblica Socialista Democratica presidenziale (7 set 1978) ──
  if (s >= 55) {
    return {
      o: 'CEY',
      name: `Repubblica Socialista Democratica dello Sri Lanka — ${label} (Costituzione Presidenziale 7 Set 1978)`,
      note: `7 Settembre 1978 (${label}): entra in vigore la nuova Costituzione presidenziale esecutiva promossa da J.R. Jayewardene (UNP), che istituisce la Repubblica Socialista Democratica dello Sri Lanka (bandiera LKA_1972) e avvia la liberalizzazione economica e l'accelerazione del progetto Mahaweli.`,
      fac: 'Neutrale',
      adminTitle: `Democratic Socialist Republic of Sri Lanka — Pres. J.R. Jayewardene (${label})`,
    };
  }

  // ── 1976–1977 (Step 53–54): Risoluzione di Vaddukoddai, Fondazione LTTE & Vittoria UNP 1977 ──
  if (s >= 53) {
    if (isNorth) {
      return {
        o: 'CEY',
        name: `Repubblica dello Sri Lanka — ${label} (Risoluzione di Vaddukoddai & Fondazione LTTE · Mag 1976)`,
        note: "Maggio 1976 (Jaffna / Vaddukoddai): il partito Tamil United Liberation Front (TULF) approva il 14 maggio la Risoluzione di Vaddukoddai chiedendo lo Stato indipendente di Tamil Eelam; nello stesso mese Velupillai Prabhakaran fonda ufficialmente le Liberation Tigers of Tamil Eelam (LTTE).",
        fac: 'Neutrale',
        adminTitle: `Republic of Sri Lanka — Northern Province / Vaddukoddai (${s >= 54 ? 'UNP Jayewardene 1977' : '1976'})`,
      };
    }
    if (s >= 54) {
      return {
        o: 'CEY',
        name: `Repubblica dello Sri Lanka — ${label} (Vittoria UNP di J.R. Jayewardene · Violenze 1977)`,
        note: `Luglio–Agosto 1977 (${label}): alle elezioni generali del 21 luglio 1977 l'UNP di J.R. Jayewardene ottiene una vittoria schiacciante mentre il TULF diventa il principale partito d'opposizione; in agosto gravi violenze anti-tamil colpiscono diverse città dell'isola.`,
        fac: 'Neutrale',
        adminTitle: `Republic of Sri Lanka — PM J.R. Jayewardene (${label} · 1977)`,
      };
    }
  }

  // ── 1972–1976 (Step 49–53): Repubblica dello Sri Lanka (22 mag 1972 · LKA_1972) ──
  if (s >= 49) {
    return {
      o: 'CEY',
      name: `Repubblica dello Sri Lanka — ${label} (Costituzione Repubblicana 22 Mag 1972 · LKA_1972)`,
      note: `22 Maggio 1972 (${label}): entra in vigore la nuova Costituzione repubblicana che abolisce lo status di Dominion britannico dell'ex Ceylon, istituisce la Repubblica dello Sri Lanka nel Commonwealth (Presidente William Gopallawa, Primo Ministro Sirimavo Bandaranaike, capitale Colombo) e adotta la bandiera con le quattro foglie dell'albero Bo agli angoli del campo cremisi (LKA_1972).`,
      fac: 'Neutrale',
      adminTitle: 'Repubblica dello Sri Lanka — Pres. William Gopallawa · PM Sirimavo Bandaranaike (Colombo · 22 Mag 1972)',
    };
  }

  // ── 1971 (Step 48): Prima Insurrezione del JVP (Apr–Giu 1971) ──
  if (s === 48 && isJvpHeartland) {
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (Prima Insurrezione JVP · Apr–Giu 1971)`,
      note: `Aprile–Giugno 1971 (${label}): il movimento marxista-giovanile singalese JVP (Janatha Vimukthi Peramuna, Rohana Wijeweera) lancia la sua prima insurrezione armata contro il governo di Fronte Unito di Sirimavo Bandaranaike colpendo stazioni di polizia e centri rurali; sedata in estate grazie allo stato d'emergenza e a forniture militari di India, Pakistan, USA, UK e URSS.`,
      fac: 'Neutrale',
      adminTitle: `Dominion of Ceylon — PM Sirimavo Bandaranaike (Crisi JVP 1971 · ${label})`,
    };
  }

  // ── 1964–1970 (Step 41–47): Patto Sirima–Shastri & Governo Dudley Senanayake ──
  if (s >= 41) {
    if (isEstateTamil && s <= 43) {
      return {
        o: 'CEY',
        name: `Dominion di Ceylon — ${label} (Patto Sirima–Shastri sui Tamil delle Piantagioni · 30 Ott 1964)`,
        note: `30 Ottobre 1964 (${label}): il Patto Sirima–Shastri tra Ceylon e India definisce le quote di rimpatrio verso l'India e di concessione della cittadinanza singalese per circa 975.000 Tamil delle piantagioni di tè e gomma residenti negli altipiani centrali e meridionali.`,
        fac: 'Neutrale',
        adminTitle: `Dominion of Ceylon (${s >= 42 ? 'PM Dudley Senanayake' : 'PM Sirimavo Bandaranaike'}) — ${label}`,
      };
    }
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (${s >= 47 ? 'Fronte Unito Sirimavo Bandaranaike' : s >= 42 ? 'Governo UNP Dudley Senanayake' : 'Governo SLFP Sirimavo Bandaranaike'})`,
      note: `${meta ? meta.baseSummary : ''} Stato sovrano del Commonwealth sotto la bandiera del Leone con le bande verde e arancio (CEY_1951).`,
      fac: 'Neutrale',
      adminTitle: `Dominion of Ceylon — ${s >= 47 ? 'PM Sirimavo Bandaranaike (1970)' : s >= 42 ? 'PM Dudley Senanayake (1965-1970)' : 'PM Sirimavo Bandaranaike'}`,
    };
  }

  // ── 1958–1963 (Step 35–40): Rivolte 1958, Assassinio Bandaranaike 1959 & Sirimavo 1960 ──
  if (s >= 35) {
    if (s === 35 && (isNorthCentral || isEast || isNorth || isWest)) {
      return {
        o: 'CEY',
        name: `Dominion di Ceylon — ${label} (Rivolte Intercomunitarie del 1958 & Stato d'Emergenza)`,
        note: `Maggio–Giugno 1958 (${label}): dopo il fallimento del Patto Bandaranaike–Chelvanayakam, esplodono gravi violenze anti-tamil (Polonnaruwa/Hingurakgoda, Colombo, Est e Nord) seguite da sfollamenti di massa e dalla proclamazione dello stato d'emergenza nazionale.`,
        fac: 'Neutrale',
        adminTitle: `Dominion of Ceylon — PM S.W.R.D. Bandaranaike (Emergenza 1958 · ${label})`,
      };
    }
    if (s >= 37) {
      return {
        o: 'CEY',
        name: `Dominion di Ceylon — ${label} (PM Sirimavo Bandaranaike · 1ª Donna Primo Ministro)`,
        note: `21 Luglio 1960 (${label}): dopo l'assassinio del marito S.W.R.D. Bandaranaike (26 settembre 1959), Sirimavo Bandaranaike diventa la prima donna Primo Ministro al mondo guidando il governo SLFP (nazionalizzazioni, crisi delle scuole confessionali e tensioni federaliste tamil).`,
        fac: 'Neutrale',
        adminTitle: `Dominion of Ceylon — PM Sirimavo Bandaranaike (1960-1963 · ${label})`,
      };
    }
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (Post-Assassinio S.W.R.D. Bandaranaike · 26 Set 1959)`,
      note: `Settembre–Dicembre 1959 (${label}): l'assassinio del Primo Ministro S.W.R.D. Bandaranaike il 26 settembre 1959 apre una fase di instabilità politica prima delle elezioni del 1960 (bandiera CEY_1951).`,
      fac: 'Neutrale',
      adminTitle: `Dominion of Ceylon — Gov. Wijeyananda Dahanayake (${label} · 1959)`,
    };
  }

  // ── 1956–1957 (Step 33–34): Sinhala Only Act, Gal Oya & Evacuazione Basi UK (1957) ──
  if (s >= 33) {
    if (s === 34 && isEast) {
      return {
        o: 'CEY',
        name: `Dominion di Ceylon — ${label} (Evacuazione Base Navale Britannica di Trincomalee · 15 Ott 1957)`,
        note: "15 Ottobre 1957 (Trincomalee): il Regno Unito restituisce formalmente a Ceylon la storica base navale della Royal Navy a Trincomalee in attuazione della politica di non allineamento del PM S.W.R.D. Bandaranaike (cessa la presenza militare britannica in LK_EP).",
        fac: 'Neutrale',
        adminTitle: 'Dominion of Ceylon — Porto di Trincomalee (Post-Evacuazione UK Ott 1957)',
      };
    }
    if (s === 34 && isWest) {
      return {
        o: 'CEY',
        name: `Dominion di Ceylon — ${label} (Evacuazione Base RAF Katunayake · 1° Nov 1957)`,
        note: "1° Novembre 1957 (Katunayake / Colombo): il Regno Unito cede formalmente al governo di Ceylon la base aerea RAF Katunayake (futuro aeroporto internazionale Bandaranaike), completando lo sgombero delle basi britanniche dall'isola.",
        fac: 'Neutrale',
        adminTitle: 'Dominion of Ceylon — PM S.W.R.D. Bandaranaike (Katunayake Ceduta Nov 1957)',
      };
    }
    if (s === 33 && isEast) {
      return {
        o: 'CEY',
        name: `Dominion di Ceylon — ${label} (Sinhala Only Act & Rivolte di Gal Oya · Giu 1956 · Base UK Trincomalee)`,
        note: "Giugno 1956 (Gal Oya / Trincomalee): l'approvazione del Sinhala Only Act da parte del governo Bandaranaike scatena i primi gravi disordini intercomunitari nella colonia agricola di Gal Oya; la Royal Navy conserva ancora la base di Trincomalee fino all'ottobre 1957 (co-bandiera UK).",
        fac: 'Neutrale',
        adminTitle: 'Dominion of Ceylon — PM S.W.R.D. Bandaranaike (Base Navale UK Trincomalee)',
      };
    }
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (Governo Bandaranaike · Sinhala Only Act 1956)`,
      note: `${s === 33 && isWest ? "Base aerea RAF Katunayake ancora attiva fino al 1° novembre 1957 (co-bandiera UK). " : ""}La vittoria della coalizione MEP di S.W.R.D. Bandaranaike (aprile 1956) e il Sinhala Only Act (lingua ufficiale unica singalese) avviano il non allineamento di Ceylon ma acuiscono la frattura con la minoranza tamil.`,
      fac: 'Neutrale',
      adminTitle: `Dominion of Ceylon — PM S.W.R.D. Bandaranaike (${label})`,
    };
  }

  // ── 1948–1955 (Step 21–32): Dominion di Ceylon (CEY_1948 -> CEY_1951 dal 2 mar 1951) ──
  const flagNote = s >= 27 ? 'Bandiera del Leone con bande verde e zafferano delle minoranze (CEY_1951 dal 2 mar 1951).' : 'Prima bandiera del Leone d’oro del Dominion indipendente (CEY_1948 dal 4 feb 1948).';
  if (isEast) {
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (Base Navale UK Trincomalee · Defence Agreement 1947)`,
      note: `4 Febbraio 1948 – 1955 (${label}): pur sovrano nel Commonwealth, il Dominion di Ceylon concede alla Royal Navy l'uso della base navale di Trincomalee (co-bandiera UK fino al 15 ott 1957). ${s >= 23 ? 'Avviato nel 1949 il grande progetto agricolo e idroelettrico Gal Oya.' : ''} ${flagNote}`,
      fac: 'Alleati',
      adminTitle: `Dominion of Ceylon — Defence Agreement UK (Trincomalee) · ${label}`,
    };
  }
  if (isWest) {
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (Capitale Colombo · Base RAF Katunayake UK)`,
      note: `4 Febbraio 1948 – 1955 (Colombo): sede del nuovo Parlamento indipendente di Ceylon (PM D.S. Senanayake, poi Dudley Senanayake 1952 e Sir John Kotelawala 1953; Conferenza di Colombo 1954). La RAF britannica mantiene la base di Katunayake fino al 1° novembre 1957 (co-bandiera UK). ${flagNote}`,
      fac: 'Alleati',
      adminTitle: `Dominion of Ceylon — Capitale Colombo (Defence Agreement UK Katunayake)`,
    };
  }
  if (isEstateTamil) {
    return {
      o: 'CEY',
      name: `Dominion di Ceylon — ${label} (Indipendenza 4 Feb 1948 · Ceylon Citizenship Act)`,
      note: `4 Febbraio 1948 – 1955 (${label}): le leggi sulla cittadinanza del 1948-1949 privano della cittadinanza e del diritto di voto gran parte dei Tamil indiani impiegati nelle piantagioni di tè e gomma degli altipiani. ${flagNote}`,
      fac: 'Alleati',
      adminTitle: `Dominion of Ceylon — ${label}`,
    };
  }
  return {
    o: 'CEY',
    name: `Dominion di Ceylon — ${label} (Reame Indipendente del Commonwealth — 4 Feb 1948)`,
    note: `4 Febbraio 1948 (${label}): termina lo status di Colonia della Corona britannica e nasce il Dominion di Ceylon (PM D.S. Senanayake, Gov.-Gen. Sir Henry Monck-Mason Moore / Lord Soulbury). ${meta ? meta.baseSummary : ''} ${flagNote}`,
    fac: 'Alleati',
    adminTitle: `Dominion of Ceylon — ${label}`,
  };
}
