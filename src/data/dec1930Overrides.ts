/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1930 (Step 91, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak:
 * - applyDec1930Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1930.
 * - ZERO regole post-1930 (1931–1999) possono mai scattare su step === 91.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1930 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const RHINELAND_PREFIXES = ['DEA', 'DEB', 'DE71', 'DE72'];

const SPANISH_COLONIES = new Set([
  'ES_RIF', 'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

// TUTTA la Manciuria al 31 dic 1930 è 100% Repubblica di Cina (ZERO Manciukuò, ZERO JAP sulla terraferma — Incidente di Mukden solo 18 set 1931!)
const MANCHURIA_ALL_CHI_1930 = new Set([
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

const FEZZAN_ITA_1930 = new Set(['LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1930Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA SAUDITA -> REGNO DEL HEJAZ E DEL NEJD (13 province ADM1 SA01..SA14) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1930, res);
  }

  // ── 1. EUROPA, GROENLANDIA 100% DEN, CIPRO, WEIMAR (RENANIA EVACUATA 30 GIU), REGNO DI SPAGNA, TURCHIA & URSS ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1930: il Territorio del Bacino della Saar è amministrato dalla Società delle Nazioni (Commissione di Governo · Sir Ernest Wilton) con tricolore blu–bianco–nero.';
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
  if (fid.startsWith('DE') && !fid.startsWith('DEC0') && res.o === 'GER') {
    const isRhineland = RHINELAND_PREFIXES.some((p) => fid.startsWith(p));
    const note = isRhineland
      ? '30 Giugno 1930: completata l’evacuazione alleata (francese) della 3ª zona renana (Magonza). La Renania resta tuttavia Zona Smilitarizzata (Versailles/Locarno fino al 7 mar 1936). Solo tricolore nero–rosso–oro.'
      : '31 Dicembre 1930 (Repubblica di Weimar): Canc. Heinrich Brüning (30 mar), Pres. Hindenburg (Art. 48); elezioni del 14 set (NSDAP 12→107 seggi, ~18,3%). Solo tricolore nero–rosso–oro (NO svastica).';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Pres. Hindenburg · Canc. Heinrich Brüning · Piano Young)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    const note =
      '31 Dicembre 1930 (anti-anacronismo critico): la Groenlandia è al 100% sotto sovranità del Regno di Danimarca! L’occupazione norvegese di Eirik Raudes Land avverrà solo nel giugno–luglio 1931.';
    return {
      ...res,
      o: 'DEN',
      fac: 'Neutrale',
      name:
        fid === 'GL_EIRIK_RAUDES_LAND'
          ? 'Groenlandia Nord-Orientale (Sovranità Danese — Pre-Occupazione Norvegese 1931)'
          : fid === 'GL_SE_GREENLAND'
          ? 'Groenlandia Sud-Orientale (Sovranità Danese — Pre-1932)'
          : 'Groenlandia (100% Sovranità Danese)',
      adminEntity: 'Regno di Danimarca — Grønlands Styrelse',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('CY_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Colonia Britannica di Cipro (Pre-Rivolta d’Ottobre 1931)',
      note: '31 Dicembre 1930: colonia britannica con Consiglio Legislativo ancora attivo (la Rivolta d’Ottobre per l’enosis esploderà solo nell’ottobre 1931).',
    };
  }
  if (fid.startsWith('AT') && res.o === 'AUS') {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Repubblica d'Austria (Giuramento di Korneuburg Mag · Canc. Otto Ender Dic)",
      note: 'Maggio–Dicembre 1930: radicalizzazione dell’Heimwehr (Korneuburg, mag) e governo Otto Ender (dic); pre-crollo Creditanstalt (mag 1931).',
    };
  }
  if (fid.startsWith('PT') && res.o === 'POR') {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese — Ditadura Nacional (Acto Colonial 8 Lug · Pre-Salazar P.M. Lug 1932)',
      note: '8 Luglio 1930: promulgazione dell’Acto Colonial. Anti-anacronismo: Salazar non è ancora Primo Ministro (lo sarà dal 5 luglio 1932).',
    };
  }
  if (fid.startsWith('ES') || SPANISH_COLONIES.has(fid)) {
    const note =
      '31 Dicembre 1930 (anti-anacronismo critico): il REGNO DI SPAGNA (Re Alfonso XIII) esiste ancora! Caduto Primo de Rivera (28 gen), governa la dictablanda del Gen. Dámaso Berenguer; fallito il moto repubblicano di Jaca (12 dic). Bandiera reale rosso–giallo–rosso SPR_1785 (Seconda Repubblica solo il 14 apr 1931!).';
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Regno di Spagna (Re Alfonso XIII · Dictablanda Gen. Dámaso Berenguer)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (P.M. Venizelos · Trattato Greco-Turco 30 Ott 1930)',
      note: '30 Ottobre 1930: storico Trattato di amicizia e arbitrato greco-turco firmato ad Ankara da Venizelos e İnönü. Bandiera senza corona.',
    };
  }
  if (fid.startsWith('RO') && res.o === 'ROM') {
    return {
      ...res,
      o: 'ROM',
      fac: 'Neutrale',
      adminEntity: 'Regno di Romania (Ritorno di Re Carol II — 8 Giu 1930)',
      note: '8 Giugno 1930: Carlo II rientra dall’esilio e viene proclamato Re di Romania al posto del figlio Michele I.',
    };
  }
  if (fid.startsWith('PL') && res.o === 'POL') {
    return {
      ...res,
      o: 'POL',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica di Polonia (Sanacja · Arresti di Brest Set & Elezioni Nov 1930)',
      note: 'Settembre–Novembre 1930: il regime Sanacja di Józef Piłsudski reprime l’opposizione (arresti nella fortezza di Brest) e vince le elezioni parlamentari.',
    };
  }
  if (fid.startsWith('FI') && res.o === 'FIN') {
    return {
      ...res,
      o: 'FIN',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Finlandia (P.M. Svinhufvud Lug · Movimento di Lapua)',
      note: 'Luglio 1930: ascesa del movimento anticomunista di Lapua e governo di Pehr Evind Svinhufvud.',
    };
  }
  if (fid.startsWith('IE') && res.o === 'IRE') {
    return {
      ...res,
      o: 'IRE',
      fac: 'Alleati',
      adminEntity: "Stato Libero d'Irlanda (W.T. Cosgrave — Pre-Statuto di Westminster 11 Dic 1931)",
      note: '31 Dicembre 1930: Stato Libero d’Irlanda sotto W.T. Cosgrave (Statuto di Westminster solo l’11 dic 1931).',
    };
  }
  if (fid === 'TRA21') {
    const note =
      'Settembre 1930: la Repubblica curda di Ararat (Monte Ağrı) viene definitivamente repressa dall’esercito turco. L’area resta parte integrante della Repubblica di Turchia (lieve rettifica di confine del Piccolo Ararat con la Persia solo nel 1932).';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia — Provincia di Ağrı (Repressione Ararat Set 1930)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('TR') && !fid.startsWith('TR63') && res.o === 'TUR') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia (İstanbul/Ankara/İzmir 28 Mar · Trattato Greco-Turco 30 Ott · Fuori SdN)',
      note: '28 Marzo 1930: la Turchia ufficializza le denominazioni postali internazionali İstanbul, Ankara e İzmir. Ancora fuori dalla SdN (18 lug 1932).',
    };
  }
  if (fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Collettivizzazione Forzata)',
      note: '31 Dicembre 1930: capitale RSSU ancora Charkov (Kiev giu 1934); collettivizzazione forzata nelle campagne ucraine.',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Distretto Nazionale di Birobidžan (RSFSR — Pre-Oblast' Autonoma Mag 1934)",
      adminEntity: 'URSS — RSFS Russa (7 SSR · Fuori SdN · OGPU · Processo Prompartija)',
      note: '31 Dicembre 1930: URSS fuori dalla SdN, OGPU attiva, soppressione degli okrug e nascita dei circondari nazionali artici (dic 1930).',
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (7 SSR · Fuori SdN)',
      note: '31 Dicembre 1930: RSFS Transcaucasica unificata (assetto federale pre-1936 a 7 SSR incl. RSS Tagika elevata nell’ott 1929).',
    };
  }
  if (fid.startsWith('SOV_ADM1_TJK_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Tagika (7ª SSR elevata il 16 Ott 1929 · Bandiera TJK_SSR_1929)',
      note: '31 Dicembre 1930: settima repubblica federata dell’URSS (elevata il 16 ott 1929).',
    };
  }
  if (fid.startsWith('SOV_ADM1_UZB_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Uzbeka (Bandiera UZB_SSR_1929)',
      note: '31 Dicembre 1930: RSS Uzbeka con bandiera costituzionale 1929–1931.',
    };
  }

  // ── 2. ASIA: MANCIURIA 100% CHI (ZERO MAN, ZERO JAP!), JIANGXI CCP_CHI_1927, WEIHAIWEI/AMOY CHI, TAIWAN MUSHA, NGHỆ-TĨNH, SAYA SAN, IRAQ MANDATO UK ──
  if (MANCHURIA_ALL_CHI_1930.has(fid)) {
    const note =
      '31 Dicembre 1930 (anti-anacronismo critico): la Manciuria è al 100% sotto sovranità della Repubblica di Cina (Zhang Xueliang alleato di Chiang Kai-shek). ZERO Manciukuò (1° mar 1932) e ZERO occupazione giapponese sulla terraferma (Incidente di Mukden solo il 18 set 1931)!';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Province Nord-Orientali (Zhang Xueliang · Pre-Mukden)',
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
      note: '31 Dicembre 1930: unico territorio amministrato direttamente dal Giappone nell’area mancese (pre-Incidente di Mukden 18 set 1931).',
    };
  }
  if (fid === 'CHN_JIANGXI') {
    const note =
      'Dicembre 1930: base rurale dell’Armata Rossa Cinese (Mao Zedong e Zhu De) investita dalla Prima Campagna di Accerchiamento nazionalista (e dall’Incidente di Futian). Anti-anacronismo: la Repubblica Sovietica Cinese di Ruijin sarà proclamata solo il 7 nov 1931!';
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Jiangxi Rurale — Base dell’Armata Rossa (1ª Campagna Accerchiamento · Pre-Ruijin)',
      adminEntity: 'PCC / Armata Rossa Cinese — Base Rurale dello Jiangxi (Bandiera CCP_CHI_1927)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_SHANDONG') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: '1° Ottobre 1930: il Regno Unito restituisce formalmente il territorio in affitto di Weihaiwei alla Repubblica di Cina.',
    };
  }
  if (fid === 'CHN_FUJIAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: 'Settembre 1930: il Regno Unito restituisce la concessione di Amoy (Xiamen) alla Repubblica di Cina.',
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      name:
        fid === 'CHN_XINJIANG_KASHGAR'
          ? 'Kashgar / Tarim Occ. (Xinjiang — Gov. Jin Shuren · Pre-Kumul 1931)'
          : 'Xinjiang — Gov. Jin Shuren (Pre-Rivolta Kumul 1931)',
      adminEntity: 'Provincia dello Xinjiang (Gov. Jin Shuren — Pre-Kumul 1931)',
      note: '31 Dicembre 1930 (anti-anacronismo): la rivolta di Kumul/Hami esploderà solo nella primavera del 1931; la 1ª ETR nascerà nel nov 1933.',
    };
  }
  if (fid === 'CHN_TIBET') {
    return {
      ...res,
      o: 'TIB',
      note: '31 Dicembre 1930: scontri di frontiera sino-tibetani nello Kham; 13° Dalai Lama Thubten Gyatso.',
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
      note: '31 Dicembre 1930: Chiang Kai-shek consolida la vittoria nella Guerra delle Pianure Centrali (mag–nov 1930) grazie all’intervento di Zhang Xueliang.',
    };
  }
  if (fid === 'CHN_TAIWAN' || fid.startsWith('TW')) {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      adminEntity: 'Taiwan Giapponese — Incidente di Musha (Ott–Dic 1930)',
      note: 'Ottobre–Dicembre 1930: la rivolta aborigena Seediq di Musha (Wushe) viene duramente repressa dalle autorità coloniali giapponesi.',
    };
  }
  if (fid.startsWith('VN')) {
    return {
      ...res,
      o: 'F_IND',
      fac: 'Alleati',
      adminEntity: 'Indocina Francese — Soviet di Nghệ-Tĩnh Attivi (Annam, 1930)',
      note: '31 Dicembre 1930: dopo la repressione dell’ammutinamento di Yên Bái (feb), i Soviet contadini di Nghệ-Tĩnh (Nghệ An e Hà Tĩnh) restano attivi nell’Annam.',
    };
  }
  if (fid.startsWith('IQ')) {
    const note =
      '31 Dicembre 1930 (anti-anacronismo critico): il Trattato Anglo-Iracheno del 30 giugno 1930 prepara l’indipendenza, ma l’Iraq resta ANCORA sotto Mandato britannico SdN fino al 3 ottobre 1932! Scontri con Sheikh Mahmud Barzanji a Sulaymaniyah.';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Mandato Britannico dell'Iraq (Trattato 30 Giu 1930 · Re Faysal I)",
      note,
      historicalContext: note,
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Imam Yahya)',
      note: '31 Dicembre 1930: tensioni confinarie crescenti dopo l’assunzione diretta dell’Asir da parte del Regno del Hejaz e del Nejd (nov 1930).',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi — Nome «Persia» fino al 1935)',
      note: '31 Dicembre 1930: denominazione internazionale «Persia» e bandiera con Leone e Sole dorati.',
    };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return {
      ...res,
      o: 'AFG',
      fac: 'Neutrale',
      adminEntity: "Regno dell'Afghanistan (Re Mohammed Nadir Shah · Bandiera AFG_1929)",
      note: '31 Dicembre 1930: consolidamento del regno di Mohammed Nadir Shah con bandiera 1929–1931 (pre-sigillo 31 ott 1931).',
    };
  }
  if (fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') {
    const isBurma = fid.startsWith('MM_');
    return {
      ...res,
      o: 'RAJ',
      adminEntity: isBurma
        ? 'Impero Anglo-Indiano — Provincia di Birmania (Rivolta Saya San, 22 Dic 1930)'
        : 'Impero Anglo-Indiano (Viceré Lord Irwin · Marcia del Sale · Allahabad)',
      note: isBurma
        ? '22 Dicembre 1930: scoppia nel distretto di Tharrawaddy la vasta rivolta rurale anticoloniale guidata da Saya San.'
        : '1930: Marcia del Sale di Gandhi (12 mar–6 apr), Rapporto Simon, 1ª Tavola Rotonda (12 nov) e Discorso di Allahabad di Muhammad Iqbal (29–30 dic).',
    };
  }
  if (fid.startsWith('PH')) {
    return {
      ...res,
      o: 'USA',
      fac: 'Neutrale',
      adminEntity: 'Isole Filippine — Governo Insulare USA',
      note: '31 Dicembre 1930: territorio dipendente statunitense.',
    };
  }

  // ── 3. AFRICA: KUFRA SENUSSITA (ANTI-ANACRONISMO!), FEZZAN RICONQUISTATO ITA, ETIOPIA INCORONAZIONE HAILE SELASSIE ──
  if (fid === 'LYKF') {
    const note =
      "31 Dicembre 1930 (anti-anacronismo critico): l'oasi di Kufra è ANCORA saldamente controllata dall'Ordine Senussita! Le colonne italiane del Gen. Graziani la conquisteranno soltanto il 19–20 gennaio 1931 (tre settimane dopo).";
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: 'Oasi di Kufra (Roccaforte dell’Ordine Senussita — Cade il 19–20 Gen 1931)',
      adminEntity: 'Ordine Senussita — Resistenza di Kufra (Pre-Occupazione Italiana Gen 1931)',
      note,
      historicalContext: note,
    };
  }
  if (FEZZAN_ITA_1930.has(fid)) {
    const note =
      'Gennaio–Febbraio 1930: il Gen. Rodolfo Graziani riconquista il Fezzan (Murzuq, Sabha, Ghat) per il Regno d’Italia. Kufra (LYKF) resiste ancora ai Senussiti fino al 19–20 gen 1931.';
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania Italiana — Fezzan Riconquistato (Gen–Feb 1930 · Graziani)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('LY')) {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania e Cirenaica Italiane (Due Colonie Separate · Campi Deportazione 1930)',
      note: '1930: deportazione forzata della popolazione cirenaica nei campi di concentramento sul litorale; Omar al-Mukhtar continua la guerriglia sul Gebel Akhdar (catturato solo l’11 set 1931).',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia (Incoronazione Haile Selassie I — 2 Nov 1930 · Pre-Costituzione 1931)",
      note: '2 Novembre 1930: dopo la battaglia di Anchem (31 mar) e la morte dell’imperatrice Zewditu (2 apr), Ras Tafari è incoronato Imperatore Haile Selassie I. Ancora privo di Costituzione scritta (16 lug 1931).',
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return { ...res, o: 'AUSSA' };
  }
  if (fid.startsWith('EG')) {
    return {
      ...res,
      o: 'EGY',
      fac: 'Neutrale',
      adminEntity: "Regno d'Egitto (Re Fu'ad I · P.M. Ismail Sidqi · Costituzione 22 Ott 1930)",
      note: '22 Ottobre 1930: il P.M. Ismail Sidqi e Re Fu’ad I abrogano la Costituzione del 1923 sostituendola con una carta autoritaria.',
    };
  }

  // ── 4. AMERICHE & ARTICO: LETICIA COLOMBIA (AGO 1930), SVERDRUP CANADA, NIC/HAI USA, ONDATA GOLPISTA 1930 ──
  if (fid === 'COL_LETICIA') {
    const note =
      'Agosto 1930: il Perù consegna fisicamente il Trapezio di Leticia alla Repubblica di Colombia in esecuzione del Trattato Salomón–Lozano.';
    return {
      ...res,
      o: 'COL',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Consegnato alla Colombia — Ago 1930)',
      adminEntity: 'Repubblica di Colombia — Intendenza dell’Amazonas (Leticia)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CA_NL') {
    return {
      ...res,
      o: 'NFLD',
      fac: 'Alleati',
      name: 'Dominion di Terranova',
      adminEntity: 'Dominion di Terranova — Governo Responsabile (Sir Richard Squires)',
      note: '31 Dicembre 1930: Dominion autonomo britannico.',
    };
  }
  if (fid.startsWith('CA_') && res.o === 'CAN') {
    return {
      ...res,
      o: 'CAN',
      fac: 'Alleati',
      adminEntity: 'Dominion del Canada (P.M. R.B. Bennett · Isole Sverdrup Nov 1930 · Pre-Westminster)',
      note: 'Novembre 1930: la Norvegia rinuncia ufficialmente alle rivendicazioni sulle Isole Sverdrup nell’Artico canadese. Statuto di Westminster solo l’11 dic 1931.',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua — Occupazione Militare USA Attiva (1912–1933)',
      note: '31 Dicembre 1930: occupazione militare USA attiva contro la guerriglia di Augusto César Sandino.',
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (Pres. Sténio Vincent · Nov 1930)',
      note: 'Novembre 1930: elezione di Sténio Vincent sotto occupazione militare statunitense.',
    };
  }
  if (fid === 'HIST_XX_ARGENTINA' || fid.startsWith('AR_')) {
    return {
      ...res,
      o: 'ARG',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Argentina (Golpe Gen. José Félix Uriburu — 6 Set 1930)',
      note: '6 Settembre 1930: colpo di Stato militare del Gen. Uriburu contro Hipólito Yrigoyen; inizio della Década Infame.',
    };
  }
  if (fid === 'HIST_XX_BRAZIL' || fid.startsWith('BR_')) {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (Rivoluzione del 1930 · Getúlio Vargas 3 Nov)',
      note: '3 Novembre 1930: la Rivoluzione del 1930 pone fine alla República Velha e porta al potere il Governo Provvisorio di Getúlio Vargas.',
    };
  }
  if (fid === 'HIST_XX_PERU') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Perù (Golpe Col. Sánchez Cerro Ago 1930 · Leticia Consegnata a COL)',
      note: 'Agosto 1930: il Col. Luis Miguel Sánchez Cerro rovescia Augusto B. Leguía; Leticia viene consegnata alla Colombia.',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia (Giunta Gen. Carlos Blanco Galindo — Giu 1930)',
      note: 'Giugno 1930: colpo di Stato militare in Bolivia; Chaco Boreal ancora in tregua pre-1932.',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay (Chaco Boreal in Tregua Pre-1932)',
      note: '31 Dicembre 1930: nessuna guerra aperta nel Chaco Boreal (scoppierà nel giugno 1932).',
    };
  }
  if (fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    return {
      ...res,
      o: 'DOM',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Dominicana (Rafael Trujillo — 16 Ago 1930)',
      note: '16 Agosto 1930: insediamento dittatoriale di Rafael Leónidas Trujillo.',
    };
  }

  return res;
}
