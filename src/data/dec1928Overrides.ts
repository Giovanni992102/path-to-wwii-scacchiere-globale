/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1928 (Step 93, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1928Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1928.
 * - Ogni regola basata su prefisso NUTS/ISO verifica SEMPRE `&& res.o === '<OWNER_ATTESO>'`
 *   così da non sovrascrivere mai enclave storiche (es. 20 PL* tedesche, EL421 Dodecaneso ITA,
 *   YEAB/YEDA Aden UK, TR631 Hatay/Siria FRA).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1928 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const RHINELAND_ZONE2_FRENCH_PREFIXES = ['DEB1', 'DEB2'];

const SPANISH_COLONIES = new Set([
  'ES_RIF', 'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

// TUTTA la Manciuria al 31 dic 1928 è 100% Repubblica di Cina (adesione Zhang Xueliang 29 dic 1928; ZERO MAN, ZERO JAP mainland!)
const MANCHURIA_ALL_CHI_1928 = new Set([
  'CHN_LIAONING',
  'CHN_JILIN',
  'CHN_HEILONGJIANG',
  'CHN_MANCHUKUO_XINGAN_NORTH',
  'CHN_MANCHUKUO_XINGAN_SOUTH',
  'CHN_MAN_HEIHO',
  'CHN_MAN_LUNGKIANG',
  'CHN_MAN_SZANKIANG',
  'CHN_MAN_HSINGAN_EAST',
  'CHN_MAN_HSINGAN_WEST',
  'CHN_MAN_CHIENTAO',
  'CHN_MAN_ANTUNG',
  'CHN_MAN_CHINCHOW',
  'CHN_MAN_JEHOL',
]);

// 6 province libiche ANCORA fuori dal controllo italiano al 31 dic 1928 (avanzata al 29° parallelo completa; Fezzan 1930, Kufra 1931!)
const LIBYA_FREE_SENUSSI_1928 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD']);

// SOLO Yemen del Nord mutawakkilita (ESCLUSI rigorosamente YEAB Abyan e YEDA Ad Dali', che sono Aden UK!)
const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1928Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA SAUDITA -> REGNO DEL HEJAZ E DEL NEJD (13 province ADM1 SA01..SA14) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1928, res);
  }

  // ── 1. ANTI-ANACRONISMO CRITICO: NESSUNA CITTÀ DEL VATICANO NEL 1928 (PRE-PATTI LATERANENSI 1929!) ──
  if (fid === 'VAT_HIST') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): la Questione Romana è ANCORA aperta! I Patti Lateranensi saranno firmati l’11 febbraio 1929 ed entreranno in vigore il 7 giugno 1929. Nessuno Stato sovrano della Città del Vaticano esiste ancora nel 1928.';
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Area Vaticana (Questione Romana · Pre-Patti Lateranensi 1929)',
      adminEntity: "Regno d'Italia — Questione Romana Aperta (Nessuno Stato Vaticano nel 1928)",
      note,
      historicalContext: note,
    };
  }

  // ── 2. REPUBBLICA CURDA DI ARARAT ANCORA ATTIVA (TRA21 — REPRESSA SOLO NEL SETTEMBRE 1930!) ──
  if (fid === 'TRA21') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): la Repubblica curda di Ararat (Xoybûn · Ibrahim Heski e Gen. Ihsan Nuri Pasha) è ANCORA ATTIVA de facto sul massiccio dell’Ararat (Ağrı)! Sarà repressa dalla Turchia solo nel settembre 1930.';
    return {
      ...res,
      o: 'ARARAT',
      fac: 'Neutrale',
      name: 'Repubblica di Ararat (Monte Ağrı · Attiva fino a Set 1930)',
      adminEntity: 'Repubblica Curda di Ararat — Xoybûn (Ala Rengîn ARARAT_1927)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. EUROPA: SAAR, RENANIA (2ª E 3ª ZONA ENTRAMBE OCCUPATE!), WEIMAR MÜLLER, REGNO SCS (33 OBLAST'!), ALBANIA ZOG I, SPAGNA, ROMANIA, PORTOGALLO, JAN MAYEN PRE-1929 ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1928: il Territorio del Bacino della Saar è amministrato dalla Società delle Nazioni (Commissione di Governo · Sir Ernest Wilton) con tricolore blu–bianco–nero.';
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar (Sir Ernest Wilton)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): la Terza Zona d’Occupazione della Renania (Magonza e Palatinato / Pfalz) è ANCORA presidiata militarmente dalla Francia! Lo sgombero avverrà soltanto il 30 giugno 1930.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 3ª Zona Renana sotto Occupazione Francese (fino al 30 Giu 1930)',
      note,
      historicalContext: note,
    };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): la Seconda Zona d’Occupazione della Renania (Coblenza e Treviri) è ANCORA presidiata militarmente dalla Francia! Lo sgombero avverrà soltanto il 30 novembre 1929.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana sotto Occupazione Francese (fino al 30 Nov 1929)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): Wiesbaden (2ª Zona d’Occupazione della Renania) è ANCORA presidiata militarmente dal Regno Unito (BAOR)! Lo sgombero avverrà soltanto a metà dicembre 1929.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana sotto Occupazione Britannica (BAOR · fino a Dic 1929)',
      note,
      historicalContext: note,
    };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Canc. Hermann Müller SPD · Stresemann Vivo · NSDAP 12 Seggi)',
      note: '31 Dicembre 1928 (anti-anacronismo): dopo le elezioni del 20 maggio governa Hermann Müller (SPD), Gustav Stresemann è Ministro degli Esteri e la NSDAP ha solo 12 seggi (~2,6%). Solo tricolore nero–rosso–oro (NO svastica, NO Brüning).',
    };
  }
  if (res.o === 'YUG') {
    const note =
      "31 Dicembre 1928 (anti-anacronismo critico): è ancora il Regno dei Serbi, Croati e Sloveni (Regno SCS), suddiviso nelle 33 oblast' storiche! Re Alessandro I non ha ancora proclamato la dittatura reale (6 gen 1929) né istituito il Regno di Jugoslavia e le 9 Banovine (3 ott 1929). Grave crisi parlamentare dopo l'attentato alla Skupština (20 giu) e la morte di Stjepan Radić (8 ago).";
    return {
      ...res,
      o: 'YUG',
      fac: 'Neutrale',
      adminEntity: "Regno dei Serbi, Croati e Sloveni (Regno SCS — 33 Oblast' · Pre-6 Gen 1929)",
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('AL') && res.o === 'ALB') {
    const note =
      "1° Settembre 1928: l'Assemblea Costituente abolisce la Repubblica e proclama il presidente Ahmet Zogu Re Zog I degli Albanesi. Nasce il Regno d'Albania (bandiera verbatim ALB_1928 con elmo di Skanderbeg), legato all'Italia dal II Trattato di Tirana (1927).";
    return {
      ...res,
      o: 'ALB',
      fac: 'Neutrale',
      adminEntity: "Regno d'Albania (Re Zog I — Proclamato 1° Set 1928 · ALB_1928)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'NO0B1') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo): Jan Mayen ospita una stazione meteorologica norvegese ma NON è ancora formalmente annessa (decreto reale dell’8 maggio 1929; nessuna rivendicazione sull’Isola Pietro I fino al 2 feb 1929).';
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: 'Jan Mayen (Stazione Meteorologica Norvegese — Terra Nullius fino al Decreto 8 Mag 1929)',
      adminEntity: 'Stazione Meteorologica Norvegese (Pre-Decreto di Sovranità 8 Mag 1929)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      name: 'Groenlandia (100% Sovranità Danese)',
      adminEntity: 'Regno di Danimarca — Grønlands Styrelse (Pre-Occupazione Norvegese 1931)',
      note: '31 Dicembre 1928: la Groenlandia è al 100% sotto sovranità del Regno di Danimarca.',
    };
  }
  if (fid.startsWith('IT') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: "Regno d'Italia (Gran Consiglio Costituzionalizzato 9 Dic 1928 · NO Patti Lateranensi)",
      note: '31 Dicembre 1928: il Gran Consiglio del Fascismo diviene organo costituzionale (9 dic); la Questione Romana è ancora aperta (nessuna Città del Vaticano fino al 7 giu 1929).',
    };
  }
  if ((fid.startsWith('ES') && res.o === 'SPR') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Regno di Spagna (Re Alfonso XIII · Gen. Miguel Primo de Rivera · Attiva nella SdN Set 1928)',
      note: '31 Dicembre 1928: Re Alfonso XIII e Gen. Miguel Primo de Rivera; nel settembre 1928 la Spagna revoca il recesso e resta pienamente attiva nella SdN. Bandiera reale rosso–giallo–rosso SPR_1785.',
    };
  }
  if (fid.startsWith('RO') && res.o === 'ROM') {
    return {
      ...res,
      o: 'ROM',
      fac: 'Neutrale',
      adminEntity: 'Regno di Romania (Reggenza per Re Michele I · P.M. Iuliu Maniu Nov 1928)',
      note: 'Novembre 1928: Iuliu Maniu (Partito Nazionale Contadino) diventa Primo Ministro sotto la Reggenza per il piccolo Re Michele I (Carol II rientra solo nel giu 1930).',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && fid !== 'EL421' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Pres. Pavlos Kountouriotis · P.M. Venizelos 4 Lug 1928)',
      note: 'Luglio 1928: Eleftherios Venizelos torna Primo Ministro sotto il Presidente Pavlos Kountouriotis (pre-Zaimis dic 1929).',
    };
  }
  if (fid.startsWith('TR') && !fid.startsWith('TR63') && fid !== 'TRA21' && res.o === 'TUR') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia (Alfabeto Latino 1° Nov · Islam Rimosso 10 Apr · Fuori SdN)',
      note: '1928: riforme laiche di Mustafa Kemal (rimozione Islam dalla Costituzione 10 apr, Harf Devrimi / alfabeto latino 1° nov). Pre-ridenominazioni postali mar 1930; Repubblica di Ararat attiva su Ağrı.',
    };
  }
  if (fid.startsWith('PL') && res.o === 'POL') {
    return {
      ...res,
      o: 'POL',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica di Polonia (Regime Sanacja — Pre-Protocollo Litvinov Feb 1929)',
      note: '31 Dicembre 1928: Seconda Repubblica di Polonia guidata dal Maresciallo Piłsudski (Protocollo Litvinov firmato il 9 feb 1929).',
    };
  }
  if (fid.startsWith('AT') && res.o === 'AUS') {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Prima Repubblica d'Austria (Pres. Wilhelm Miklas Dic 1928 · Canc. Ignaz Seipel)",
      note: 'Dicembre 1928: Wilhelm Miklas è eletto Presidente federale; tensioni tra Heimwehr e Schutzbund.',
    };
  }
  if (fid.startsWith('PT') && res.o === 'POR') {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese — Ditadura Nacional (Salazar Ministro delle Finanze 27 Apr 1928)',
      note: '27 Aprile 1928: António de Oliveira Salazar entra al governo come Ministro delle Finanze con pieni poteri di bilancio (diventerà P.M. solo nel lug 1932).',
    };
  }
  if (fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Bandiera UKR_SSR_1919 · 6 SSR)',
      note: '31 Dicembre 1928: capitale RSSU ancora Charkov (Kiev giu 1934); bandiera costituzionale 1919–1929 (pre-emendamento 15 mag 1929).',
    };
  }
  if (fid.startsWith('SOV_ADM1_TJK_') && res.o === 'SOV') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): il Tagikistan è ANCORA una Repubblica Autonoma (RSSA Tagika, capitale Dushanbe) all’interno della RSS Uzbeka! L’URSS conta ancora SOLO 6 SSR (la 7ª RSS Tagika nascerà solo il 5 dic 1929).';
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Tagika nella RSS Uzbeka (URSS ancora a 6 SSR · Pre-5 Dic 1929)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('SOV_ADM1_UZB_') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Uzbeka (Include Chodžent & RSSA Tagika · Bandiera UZB_SSR_1927 · 6 SSR)',
      note: '31 Dicembre 1928: la RSS Uzbeka comprende ancora sia Chodžent sia la RSSA Tagika; bandiera costituzionale 1927–1929 (pre-9 mag 1929).',
    };
  }
  if ((fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (6 SSR · OGPU · Fuori SdN)',
      note: '31 Dicembre 1928: RSFS Transcaucasica unificata nell’assetto federale sovietico a 6 SSR.',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Distretto Nazionale di Birobidžan (RSFSR — Pre-Oblast' Autonoma Mag 1934)",
      adminEntity: 'URSS — RSFS Russa (6 SSR · 1° Piano Quinquennale 1° Ott 1928 · Trockij ad Alma-Ata)',
      note: '31 Dicembre 1928: avviato il 1° Piano Quinquennale (1° ott), Processo Šachty (mag–lug), Trockij ancora in esilio interno ad Alma-Ata (espulso solo nel feb 1929).',
    };
  }

  // ── 4. ASIA: RIUNIFICAZIONE CINESE (MANCIURIA 29 DIC 1928!), JINAN JAP, JINGGANGSHAN PCC, AFGHANISTAN AMANULLAH, INDIA NEHRU ──
  if (MANCHURIA_ALL_CHI_1928.has(fid)) {
    const isLiaoning = fid === 'CHN_LIAONING';
    const note = isLiaoning
      ? '29 Dicembre 1928 (Sostituzione della Bandiera nel Nord-Est): dopo l’assassinio di Zhang Zuolin (Huanggutun, 4 giu), Zhang Xueliang issa il vessillo nazionalista KMT su Fengtian (rinominata Liaoning nel 1929). Manciuria 100% Repubblica di Cina!'
      : '29 Dicembre 1928 (Sostituzione della Bandiera nel Nord-Est): Zhang Xueliang riconosce la sovranità del Governo Nazionale di Nanchino. Manciuria 100% Repubblica di Cina (ZERO Manciukuò, ZERO occupazione JAP sulla terraferma eccetto Kwantung!).';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      ...(isLiaoning ? { name: 'Fengtian / Manciuria Sud (Pre-Ridenominazione Liaoning 1929)' } : {}),
      adminEntity: 'Repubblica di Cina — Adesione del Nord-Est (Zhang Xueliang · 29 Dic 1928)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'JP_KANTO_SHU') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      adminEntity: 'Impero del Giappone — Territorio in Affitto del Kwantung (Port Arthur / Dairen)',
      note: '31 Dicembre 1928: unico territorio giapponese in Manciuria (più presidio temporaneo a Jinan nello Shandong).',
    };
  }
  if (fid === 'CHN_SHANDONG') {
    const note =
      'Maggio 1928 – Maggio 1929 (Incidente di Jinan): dopo gli scontri con le truppe della Spedizione del Nord, il Giappone occupa temporaneamente Jinan e il corridoio ferroviario Jiaoji (co-flag JAP). La concessione britannica di Weihaiwei resta UK fino al 1930.';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Shandong (Occupazione Temporanea Giapponese di Jinan · Mag 1928 – Mag 1929)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_JIANGXI') {
    const note =
      '31 Dicembre 1928 (Base di Jinggangshan): dopo la riunione di aprile tra Mao Zedong e Zhu De, l’Armata Rossa del PCC controlla la roccaforte montana di Jinggangshan sul confine Hunan–Jiangxi (evacuazione verso lo Jiangxi meridionale/Ruijin solo inizio 1929).';
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Jinggangshan (Jiangxi / Confine Hunan — Base PCC 1928)',
      adminEntity: 'PCC / Armata Rossa Cinese — Base Montana di Jinggangshan (Bandiera CCP_CHI_1927)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_JIANGSU' || fid === 'CHN_FUJIAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note:
        fid === 'CHN_JIANGSU'
          ? '31 Dicembre 1928 (anti-anacronismo): Nanchino è la capitale nazionale KMT (Legge Organica 10 ott); la concessione fluviale di Zhenjiang è ANCORA britannica fino al novembre 1929.'
          : '31 Dicembre 1928 (anti-anacronismo): la concessione britannica di Amoy resta ANCORA sotto controllo UK fino al settembre 1930.',
    };
  }
  if (fid === 'CHN_TAIWAN') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      adminEntity: 'Taiwan Giapponese (Pre-Incidente di Musha Ott 1930)',
      note: '31 Dicembre 1928: colonia giapponese di Taiwan.',
    };
  }
  if (
    fid === 'CHN_SHANGHAI' || fid === 'CHN_GUIZHOU' || fid === 'CHN_SHAANXI' ||
    fid === 'CHN_EAST_HEBEI' || fid === 'CHN_HEBEI' || fid === 'CHN_BEIJING' ||
    fid === 'CHN_TIANJIN' || fid === 'CHN_INNER_MONGOLIA' || fid === 'CHN_INNER_MONGOLIA_WEST' ||
    fid === 'CHN_MEJ_CHAHAR_SOUTH' || fid === 'CHN_MEJ_SHANXI_NORTH' || fid === 'CHN_SICHUAN' || fid === 'CHN_QINGHAI'
  ) {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note:
        fid === 'CHN_BEIJING'
          ? 'Giugno 1928: la Spedizione del Nord entra a Pechino (8 giu), rinominata Beiping («Pace del Nord») il 28 giu dopo lo spostamento della capitale a Nanchino.'
          : '31 Dicembre 1928: provincia regolare della Repubblica di Cina (autunno 1928: elevate Qinghai, Ningxia, Chahar, Suiyuan e Rehe; pre-Mengjiang 1936 e pre-Hebei Orientale 1935).',
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      note: '7 Luglio 1928: dopo l’assassinio del governatore Yang Zengxin, assume il controllo dello Xinjiang Jin Shuren.',
    };
  }
  if (fid === 'CHN_TIBET') {
    return { ...res, o: 'TIB', fac: 'Neutrale' };
  }
  if (fid.startsWith('IQ') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Mandato Britannico dell'Iraq (Red Line Agreement 31 Lug 1928 · Indip. 1932)",
      note: '31 Luglio 1928: firmato il Red Line Agreement sul petrolio iracheno (Turkish Petroleum Company / IPC). Iraq pienamente sotto Mandato britannico SdN.',
    };
  }
  if (fid.startsWith('JO') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Emirato di Transgiordania — Mandato Britannico (Accordo 20 Feb 1928)',
      note: '20 Febbraio 1928: l’Accordo Anglo-Transgiordano definisce l’autonomia interna dell’Emiro Abdullah sotto tutela britannica.',
    };
  }
  if (fid.startsWith('PAL_') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Mandato Britannico della Palestina (Incidente Muro Occidentale 24 Set 1928)',
      note: '24 Settembre 1928: tensioni allo Yom Kippur al Muro Occidentale di Gerusalemme (pre-disordini dell’agosto 1929).',
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Imam Yahya)',
      note: '31 Dicembre 1928: Regno dello Yemen del Nord (YEAB Abyan e YEDA Ad Dali’ restano Protettorato britannico di Aden).',
    };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi — Nome «Persia»)',
      note: '31 Dicembre 1928: denominazione internazionale «Persia» e bandiera con Leone e Sole dorati.',
    };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return {
      ...res,
      o: 'AFG',
      fac: 'Neutrale',
      adminEntity: "Regno dell'Afghanistan (Re Amanullah Khan ancora sul Trono · Rivolta Shinwari/Kalakani · AFG_1928)",
      note: '31 Dicembre 1928 (anti-anacronismo critico): Re Amanullah Khan è ANCORA sul trono a Kabul (abdicherà il 14 gennaio 1929!) mentre infuria la rivolta tribale Shinwari (Jalalabad nov–dic) e avanza Habibullah Kalakani. Tricolore AFG_1928.',
    };
  }
  if ((fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') && res.o === 'RAJ') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano (Commissione Simon & Rapporto Nehru 1928)',
      note: '31 Dicembre 1928: proteste contro la Commissione Simon e pubblicazione del Rapporto Nehru (status di Dominion; pre-Purna Swaraj Lahore dic 1929).',
    };
  }
  if (fid.startsWith('ID') && res.o === 'HOL') {
    return {
      ...res,
      o: 'HOL',
      adminEntity: 'Indie Orientali Olandesi (Sumpah Pemuda 28 Ott 1928)',
      note: '28 Ottobre 1928: il congresso giovanile Sumpah Pemuda proclama una sola patria, nazione e lingua indonesiana (arresto Sukarno dic 1929).',
    };
  }
  if (fid.startsWith('PH') && res.o === 'USA') {
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Isole Filippine — Governo Insulare USA' };
  }
  if (fid.startsWith('VN') && res.o === 'F_IND') {
    return {
      ...res,
      o: 'F_IND',
      adminEntity: 'Indocina Francese (Pre-Yên Bái & Pre-Nghệ-Tĩnh 1930)',
      note: '31 Dicembre 1928: Indocina Francese sotto amministrazione coloniale.',
    };
  }

  // ── 5. AFRICA: LIBIA 29° PARALLELO (6 PROVINCE SENUSSI!), TANGERI ITALIA, SUDAFRICA NUOVA BANDIERA, ETIOPIA ZEWDITU ──
  if (LIBYA_FREE_SENUSSI_1928.has(fid)) {
    const isKufra = fid === 'LYKF';
    const note = isKufra
      ? "31 Dicembre 1928 (anti-anacronismo critico): l'oasi di Kufra è ANCORA libera sotto l'Ordine Senussita (cadrà soltanto il 19–20 gennaio 1931!)."
      : '31 Dicembre 1928 (anti-anacronismo critico): il Fezzan (Murzuq, Sabha, Ghat, Wadi al-Shati, Wadi al-Hayaa) è ANCORA libero sotto la resistenza senussita (colonne Graziani solo tra gen e feb 1930!).';
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: isKufra ? 'Oasi di Kufra (Senussia — Pre-Gen 1931)' : 'Fezzan Libero (Resistenza Senussita — Pre-Gen/Feb 1930)',
      adminEntity: 'Ordine Senussita & Resistenza del Fezzan (Pre-Riconquista Italiana 1930/1931)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('LY') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania e Cirenaica Italiane (Avanzata al 29° Parallelo · Giofra/Zella/Sirtica)',
      note: '1928: completata l’avanzata italiana fino al 29° parallelo (congiungimento Sirtica, occupazione Giofra e Zella). Fezzan e Kufra restano liberi.',
    };
  }
  if (fid.includes('TANGIER') || fid.includes('TANGER')) {
    return {
      ...res,
      adminEntity: 'Zona Internazionale di Tangeri (Adesione Italiana allo Statuto · 25 Lug 1928)',
      note: '25 Luglio 1928: il Regno d’Italia è ammesso nell’amministrazione della Zona Internazionale di Tangeri.',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia (Imperatrice Zewditu · Ras Tafari Negus · Trattato Italo-Etiope 2 Ago 1928)",
      note: '1928: l’Imperatrice Zewditu siede sul trono; firma del Trattato ventennale di amicizia italo-etiope (2 ago) ed elevazione di Ras Tafari a Negus (ott).',
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return { ...res, o: 'AUSSA' };
  }

  // ── 6. AMERICHE: USA COOLIDGE, MESSICO CRISTERO, LETICIA PRU (CO-FLAG COL), TACNA+ARICA CHL, CHACO FORTÍN VANGUARDIA ──
  if (fid === 'COL_LETICIA') {
    const note =
      '19 Marzo 1928 (Ratifica Salomón–Lozano): Colombia e Perù si scambiano le ratifiche del trattato, ma il Trapezio di Leticia resta ANCORA sotto amministrazione fisica peruviana (consegna effettiva nell’agosto 1930; co-flag COL).';
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Amm. Peruviana — Consegna a COL Ago 1930)',
      adminEntity: 'Repubblica del Perù — Ratifica Salomón–Lozano (19 Mar 1928 · Consegna Ago 1930)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_PERU') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Perù (Pres. Augusto B. Leguía · Pre-Trattato di Lima 1929)',
      note: '31 Dicembre 1928: Tacna NON è ancora tornata al Perù (Trattato di Lima solo giu–ago 1929). Leticia ancora sotto amministrazione peruviana.',
    };
  }
  if (fid === 'HIST_XX_CHILE') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): sia Tacna sia Arica sono ENTRAMBE ancora sotto sovranità cilena! Il Trattato di Lima (che restituisce Tacna al Perù) sarà firmato solo il 3 giugno ed eseguito il 28 agosto 1929.';
    return {
      ...res,
      o: 'CHL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Cile (Pres. Ibáñez · Tacna & Arica ENTRAMBE ancora Cilene!)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_MEXICO') {
    const note =
      '31 Dicembre 1928 (anti-anacronismo critico): dopo l’assassinio del pres.-eletto Álvaro Obregón (17 lug), Emilio Portes Gil guida il governo ad interim (1° dic, inizio Maximato). La Guerra Cristera è ANCORA pienamente attiva (terminerà solo il 21 giu 1929)!';
    return {
      ...res,
      o: 'MEX',
      fac: 'Neutrale',
      adminEntity: 'Stati Uniti Messicani (Pres. ad interim Portes Gil · Guerra Cristera Attiva · Fuori SdN)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (1915–1934)',
      note: '31 Dicembre 1928: Haiti sotto occupazione dei Marines USA (Pres. Louis Borno).',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua — Occupazione Militare USA Attiva (Elez. Moncada 4 Nov 1928)',
      note: '4 Novembre 1928: elezione di José María Moncada sotto supervisione USA (insediamento 1° gen 1929); guerriglia di Augusto César Sandino attiva.',
    };
  }
  if (fid === 'CA_NL') {
    return { ...res, o: 'NFLD', fac: 'Alleati', name: 'Dominion di Terranova', adminEntity: 'Dominion di Terranova — Governo Responsabile' };
  }
  if (fid.startsWith('CA_') && res.o === 'CAN') {
    return {
      ...res,
      o: 'CAN',
      fac: 'Alleati',
      adminEntity: 'Dominion del Canada (P.M. W.L. Mackenzie King · Sverdrup ancora Contese)',
      note: '31 Dicembre 1928: le Isole Sverdrup restano ancora rivendicate dalla Norvegia fino al nov 1930.',
    };
  }
  if (fid === 'HIST_XX_BRAZIL') {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (República Velha · Ritirata dalla SdN Giu 1928)',
      note: 'Giugno 1928: diviene effettivo il ritiro del Brasile dalla Società delle Nazioni (notifica 1926). Pres. Washington Luís.',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia (Crisi Chaco: Fortín Vanguardia 5 Dic / Boquerón ~14 Dic 1928)',
      note: 'Dicembre 1928: l’attacco paraguayano a Fortín Vanguardia (5 dic) e la rappresaglia boliviana a Fortín Boquerón (~14 dic) provocano la rottura diplomatica nel Chaco Boreal.',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay (Crisi Chaco: Fortín Vanguardia 5 Dic 1928)',
      note: 'Dicembre 1928: crisi di confine del Chaco Boreal (Fortín Vanguardia / Fortín Boquerón), mediazione panamericana in corso (nessuna guerra aperta fino al 1932).',
    };
  }

  return res;
}
