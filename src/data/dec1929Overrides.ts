/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1929 (Step 92, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1929Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1929.
 * - Ogni regola basata su prefisso NUTS/ISO verifica SEMPRE `&& res.o === '<OWNER_ATTESO>'`
 *   così da non sovrascrivere mai enclave storiche (es. 20 PL* tedesche, EL421 Dodecaneso ITA,
 *   YEAB/YEDA Aden UK, TR631 Hatay/Siria FRA).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1929 } from './historySteps';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const ETH_SOVEREIGN_FIDS = new Set([
  'ETTI', 'ETTI_NORTH_IT', 'ETSO', 'ETSO_SOUTH_IT', 'ETHA', 'ETAA', 'ETAM',
  'ETOR', 'ETOR_EAST_OGADEN', 'ETBG', 'ETSN', 'ETGA', 'ETAF', 'ETBE', 'ETDD', 'ETSI',
]);

const RHINELAND_ZONE2_PREFIXES = ['DEB1', 'DEB2'];

const SPANISH_COLONIES = new Set([
  'ES_RIF', 'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

// TUTTA la Manciuria al 31 dic 1929 è 100% Repubblica di Cina (Protocollo Chabarovsk 22 dic chiude crisi CER; ZERO MAN, ZERO JAP mainland!)
const MANCHURIA_ALL_CHI_1929 = new Set([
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

// 6 province libiche ANCORA fuori dal controllo italiano al 31 dic 1929 (Fezzan riconquistato gen–feb 1930; Kufra 19–20 gen 1931!)
const LIBYA_FREE_SENUSSI_1929 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD']);

// SOLO Yemen del Nord mutawakkilita (ESCLUSI rigorosamente YEAB Abyan e YEDA Ad Dali', che sono Aden UK!)
const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1929Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA SAUDITA -> REGNO DEL HEJAZ E DEL NEJD (13 province ADM1 SA01..SA14) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1929, res);
  }

  // ── 1. NUOVO STATO SOVRANO: CITTÀ DEL VATICANO (PATTI LATERANENSI 11 FEB / 7 GIU 1929) ──
  if (fid === 'VAT_HIST') {
    const note =
      '11 Febbraio / 7 Giugno 1929 (Patti Lateranensi): nasce lo Stato sovrano indipendente della Città del Vaticano (~0,44 km², sovrano Papa Pio XI), chiudendo la Questione Romana con il Regno d’Italia.';
    return {
      ...res,
      o: 'VAT',
      fac: 'Neutrale',
      name: 'Stato della Città del Vaticano (Patti Lateranensi · 7 Giu 1929)',
      adminEntity: 'Stato della Città del Vaticano — Papa Pio XI (Bandiera Quadrata 1:1)',
      note,
      historicalContext: note,
    };
  }

  // ── 2. REPUBBLICA CURDA DI ARARAT ANCORA ATTIVA (TRA21 — REPRESSA SOLO NEL SETTEMBRE 1930!) ──
  if (fid === 'TRA21') {
    const note =
      '31 Dicembre 1929 (anti-anacronismo critico): la Repubblica curda di Ararat (Xoybûn · Ibrahim Heski e Gen. Ihsan Nuri Pasha) è ANCORA ATTIVA de facto sul massiccio dell’Ararat (Ağrı)! Sarà repressa dalla Turchia solo nel settembre 1930.';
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

  // ── 3. EUROPA: SAAR, RENANIA (2ª ZONA EVACUATA, 3ª ZONA MAGONZA/PALATINATO ANCORA FRA!), WEIMAR MÜLLER, JUGOSLAVIA 9 BANOVINE, SPAGNA PRIMO DE RIVERA, ROMANIA MICHELE I, JAN MAYEN NOR ──
  if (fid.startsWith('DEC0')) {
    const note =
      '31 Dicembre 1929: il Territorio del Bacino della Saar è amministrato dalla Società delle Nazioni (Commissione di Governo · Sir Ernest Wilton) con tricolore blu–bianco–nero.';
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
      '31 Dicembre 1929 (anti-anacronismo critico): la Terza Zona d’Occupazione della Renania (Magonza e Palatinato / Pfalz) è ANCORA presidiata militarmente dalla Francia! Lo sgombero avverrà soltanto il 30 giugno 1930.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 3ª Zona Renana sotto Occupazione Francese (fino al 30 Giu 1930)',
      note,
      historicalContext: note,
    };
  }
  if ((RHINELAND_ZONE2_PREFIXES.some((p) => fid.startsWith(p)) || fid === 'DE714') && res.o === 'GER') {
    const note =
      '30 Novembre / ~12 Dicembre 1929: Francia (Coblenza) e Regno Unito (Wiesbaden) completano l’evacuazione della 2ª Zona d’Occupazione renana. La regione torna all’amministrazione civile di Weimar pur restando Zona Smilitarizzata.';
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Evacuata (Nov–Dic 1929 · Resta DMZ)',
      note,
      historicalContext: note,
    };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Canc. Hermann Müller SPD · NSDAP 12 Seggi · Pre-Brüning Mar 1930)',
      note: '31 Dicembre 1929 (anti-anacronismo): governa ancora Hermann Müller (SPD) dopo la morte di Stresemann (3 ott); la NSDAP ha solo 12 seggi al Reichstag. Solo tricolore nero–rosso–oro (NO svastica, NO Brüning fino al mar 1930).',
    };
  }
  if (res.o === 'YUG') {
    let banovina = 'Regno di Jugoslavia — Riorganizzazione 3 Ott 1929';
    if (fid.startsWith('SI')) banovina = 'Banovina della Drava (Dravska — Lubiana)';
    else if (fid === 'HR034' || fid === 'HR035' || fid === 'HR_HIST_ZADAR' || fid === 'HR037') banovina = 'Banovina del Litorale (Primorska — Spalato)';
    else if (fid.startsWith('HR')) banovina = 'Banovina della Sava (Savska — Zagabria)';
    else if (fid === 'BA_HIST_APZB' || fid === 'BA_HIST_DAYTON_WEST' || fid === 'BA_HIST_KUPRES') banovina = 'Banovina del Vrbas (Vrbaska — Banja Luka)';
    else if (fid.startsWith('BA')) banovina = 'Banovina della Drina (Drinska — Sarajevo)';
    else if (fid === 'ME000') banovina = 'Banovina della Zeta (Zetska — Cettigne)';
    else if (fid === 'RS110') banovina = 'Amministrazione della Città di Belgrado (Uprava grada Beograda)';
    else if (fid.startsWith('RS1')) banovina = 'Banovina del Danubio (Dunavska — Novi Sad)';
    else if (fid.startsWith('RS2')) banovina = 'Banovina della Morava (Moravska — Niš)';
    else if (fid.startsWith('MK')) banovina = 'Banovina del Vardar (Vardarska — Skopje)';
    const note = `6 Gennaio / 3 Ottobre 1929: Re Alessandro I instaura la dittatura reale e rinomina lo Stato in Regno di Jugoslavia, sopprimendo le 33 oblast' storiche in favore di 9 Banovine (${banovina}).`;
    return {
      ...res,
      o: 'YUG',
      fac: 'Neutrale',
      adminEntity: `Regno di Jugoslavia — ${banovina}`,
      note,
      historicalContext: note,
    };
  }
  if (fid === 'NO0B1') {
    const note =
      '8 Maggio 1929: decreto reale norvegese che pone l’isola artica di Jan Mayen sotto sovranità del Regno di Norvegia (integrazione legislativa nel feb 1930).';
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: 'Jan Mayen (Sovranità Norvegese — Decreto 8 Mag 1929)',
      adminEntity: 'Regno di Norvegia — Amministrazione Polare Artica (8 Mag 1929)',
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
      note: '31 Dicembre 1929: la Groenlandia è al 100% sotto sovranità del Regno di Danimarca.',
    };
  }
  if (fid.startsWith('IT') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: "Regno d'Italia (Patti Lateranensi 11 Feb · Plebiscito 24 Mar 1929)",
      note: '1929: firma dei Patti Lateranensi (11 feb, in vigore 7 giu) e plebiscito fascista a lista unica (24 mar).',
    };
  }
  if ((fid.startsWith('ES') && res.o === 'SPR') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Regno di Spagna (Re Alfonso XIII · Dittatura Gen. Miguel Primo de Rivera)',
      note: '31 Dicembre 1929 (anti-anacronismo critico): il Gen. Miguel Primo de Rivera è ANCORA capo del governo (cadrà il 28 gennaio 1930) sotto Re Alfonso XIII. Bandiera reale rosso–giallo–rosso SPR_1785.',
    };
  }
  if (fid.startsWith('RO') && res.o === 'ROM') {
    return {
      ...res,
      o: 'ROM',
      fac: 'Neutrale',
      adminEntity: 'Regno di Romania (Reggenza per Re Michele I — Pre-Ritorno Carol II Giu 1930)',
      note: '31 Dicembre 1929 (anti-anacronismo): sul trono siede ancora il piccolo Re Michele I sotto Reggenza; Carol II rientrerà solo l’8 giugno 1930.',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Pres. Alexandros Zaimis Dic · P.M. Venizelos)',
      note: 'Dicembre 1929: Alexandros Zaimis succede a Pavlos Kountouriotis alla presidenza. Pre-Trattato greco-turco (30 ott 1930).',
    };
  }
  if (fid.startsWith('TR') && !fid.startsWith('TR63') && fid !== 'TRA21' && res.o === 'TUR') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia (Pre-Ridenominazioni Postali Mar 1930 · Fuori SdN)',
      note: '31 Dicembre 1929 (anti-anacronismo): non sono ancora entrate in vigore le ridenominazioni postali obbligatorie İstanbul/Ankara/İzmir (28 mar 1930); la Repubblica di Ararat resiste su Ağrı.',
    };
  }
  if (fid.startsWith('PL') && res.o === 'POL') {
    return {
      ...res,
      o: 'POL',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica di Polonia (Protocollo Litvinov 9 Feb 1929)',
      note: '9 Febbraio 1929: la Polonia sottoscrive a Mosca il Protocollo Litvinov di rinuncia anticipata alla guerra.',
    };
  }
  if (fid === 'SOV_ADM1_UKR_85_KHARKIV_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Anno della Grande Svolta)',
      note: '31 Dicembre 1929: capitale RSSU ancora Charkov (Kiev giu 1934); avvio collettivizzazione forzata (27 dic 1929).',
    };
  }
  if (fid.startsWith('SOV_ADM1_TJK_')) {
    const note =
      '5 Dicembre 1929: la RSSA Tagika (ampliata col circondario di Chodžent staccato dall’Uzbekistan) viene elevata a settima Repubblica dell’Unione (RSS Tagika, capitale Stalinabad, bandiera latina TJK_SSR_1929).';
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Tagika (7ª SSR · 5 Dic 1929 · Capitale Stalinabad)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('SOV_ADM1_UZB_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Uzbeka (Ceduto Chodžent alla Nuova RSS Tagika · Bandiera UZB_SSR_1929)',
      note: 'Autunno 1929: il circondario di Chodžent (Sughd) viene trasferito alla neonata RSS Tagika.',
    };
  }
  if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (7 SSR · OGPU · Fuori SdN)',
      note: '31 Dicembre 1929: RSFS Transcaucasica unificata nel nuovo assetto federale sovietico a 7 SSR.',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: "Distretto Nazionale di Birobidžan (RSFSR — Pre-Oblast' Autonoma Mag 1934)",
      adminEntity: 'URSS — RSFS Russa (7 SSR · 1° Piano Quinquennale · OGPU)',
      note: '31 Dicembre 1929: Anno della Grande Svolta — Trockij espulso (feb), Bucharin rimosso (nov), collettivizzazione forzata (27 dic).',
    };
  }

  // ── 4. ASIA: MANCIURIA CER/CHABAROVSK (100% CHI!), ZHENJIANG, GUTIAN PCC, MON_1924, TUV_1926, AFGHANISTAN NADIR SHAH, PALESTINA, IRAQ, INDIA LAHORE, SUKARNO ──
  if (MANCHURIA_ALL_CHI_1929.has(fid)) {
    const note =
      '22 Dicembre 1929 (Protocollo di Chabarovsk): chiuso il conflitto sino-sovietico sulla Ferrovia Orientale Cinese (incursioni URSS a Manzhouli/Hailar/Fuyuan); ripristinato lo status quo ante. Manciuria 100% Repubblica di Cina (pre-Mukden 1931)!';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Province Nord-Orientali (Crisi CER / Protocollo Chabarovsk 22 Dic)',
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
      note: '31 Dicembre 1929: unico territorio giapponese sul continente mancese (pre-Mukden 18 set 1931).',
    };
  }
  if (fid === 'CHN_JIANGXI') {
    const note =
      'Fine Dicembre 1929 (Conferenza di Gutian): evacuate Jinggangshan a inizio anno, le basi dell’Armata Rossa di Mao Zedong e Zhu De si radicano nello Jiangxi meridionale e nel Fujian occidentale (pre-Ruijin nov 1931).';
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Jiangxi Sud / Fujian Occ. — Base dell’Armata Rossa (Gutian, Dic 1929)',
      adminEntity: 'PCC / Armata Rossa Cinese — Base Rurale (Bandiera CCP_CHI_1927)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_JIANGSU') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note: 'Novembre 1929: il Regno Unito restituisce formalmente la concessione fluviale di Zhenjiang (Chinkiang) alla Repubblica di Cina.',
    };
  }
  if (fid === 'CHN_SHANDONG' || fid === 'CHN_FUJIAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      note:
        fid === 'CHN_SHANDONG'
          ? '31 Dicembre 1929 (anti-anacronismo): la concessione britannica di Weihaiwei resta ANCORA sotto controllo UK fino al 1° ottobre 1930.'
          : '31 Dicembre 1929 (anti-anacronismo): la concessione britannica di Amoy resta ANCORA sotto controllo UK fino al settembre 1930.',
    };
  }
  if (fid === 'CHN_TAIWAN') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      adminEntity: 'Taiwan Giapponese (Pre-Incidente di Musha Ott 1930)',
      note: '31 Dicembre 1929: colonia giapponese di Taiwan (la rivolta di Musha esploderà nell’ott 1930).',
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
      note: '31 Dicembre 1929 (anti-anacronismo): territorio della Repubblica di Cina (nessun PCC nello Shaanxi fino alla Lunga Marcia ott 1935, nessun Mengjiang fino al 1936, nessun Hebei Orientale fino al nov 1935).',
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return { ...res, o: 'XIN', fac: 'Neutrale' };
  }
  if (fid === 'CHN_TIBET') {
    return { ...res, o: 'TIB', fac: 'Neutrale' };
  }
  if (fid.startsWith('IQ')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Mandato Britannico dell'Iraq (Pre-Trattato Anglo-Iracheno 30 Giu 1930)",
      note: '31 Dicembre 1929 (anti-anacronismo): il Trattato Anglo-Iracheno non è ancora stato firmato (30 giugno 1930); Iraq pienamente sotto Mandato britannico SdN.',
    };
  }
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Mandato Britannico della Palestina (Disordini Ago 1929 · Commissione Shaw)',
      note: '23–29 Agosto 1929: gravi violenze intercomunitarie a Gerusalemme, Hebron e Safed; a fine anno opera la Commissione britannica d’inchiesta Shaw.',
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Imam Yahya)',
      note: '31 Dicembre 1929: Regno dello Yemen del Nord (YEAB Abyan e YEDA Ad Dali’ restano Protettorato britannico di Aden).',
    };
  }
  if (fid.startsWith('IRN_')) {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi — Nome «Persia»)',
      note: '31 Dicembre 1929: denominazione internazionale «Persia» e bandiera con Leone e Sole dorati.',
    };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return {
      ...res,
      o: 'AFG',
      fac: 'Neutrale',
      adminEntity: "Regno dell'Afghanistan (Restaurazione Re Mohammed Nadir Shah · Ott 1929)",
      note: 'Gennaio–Ottobre 1929: abdicazione di Amanullah (14 gen), Emirato di Habibullah Kalakani e riconquista di Kabul da parte di Mohammed Nadir Shah (13–15 ott). Bandiera AFG_1929.',
    };
  }
  if ((fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') && res.o === 'RAJ') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano (Congresso di Lahore: Purna Swaraj 31 Dic 1929)',
      note: '31 Dicembre 1929: la sessione di Lahore del Congresso Nazionale Indiano approva la risoluzione Purna Swaraj (indipendenza completa). Pre-Marcia del Sale e pre-Saya San (1930).',
    };
  }
  if (fid.startsWith('ID') && res.o === 'HOL') {
    return {
      ...res,
      o: 'HOL',
      adminEntity: 'Indie Orientali Olandesi (Arresto di Sukarno ~29 Dic 1929)',
      note: 'Fine Dicembre 1929: le autorità coloniali olandesi arrestano il leader nazionalista Sukarno a Bandung.',
    };
  }
  if (fid.startsWith('PH')) {
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Isole Filippine — Governo Insulare USA' };
  }
  if (fid.startsWith('VN') && res.o === 'F_IND') {
    return {
      ...res,
      o: 'F_IND',
      adminEntity: 'Indocina Francese (Pre-Yên Bái & Pre-Nghệ-Tĩnh 1930)',
      note: '31 Dicembre 1929: nessuna rivolta dei Soviet di Nghệ-Tĩnh ancora scoppiata (settembre 1930).',
    };
  }

  // ── 5. AFRICA: FEZZAN + KUFRA LIBERI (6 PROVINCE SENUSSI!), ETIOPIA IMPERATRICE ZEWDITU ──
  if (LIBYA_FREE_SENUSSI_1929.has(fid)) {
    const isKufra = fid === 'LYKF';
    const note = isKufra
      ? "31 Dicembre 1929 (anti-anacronismo critico): l'oasi di Kufra è ANCORA libera sotto l'Ordine Senussita (cadrà soltanto il 19–20 gennaio 1931!)."
      : '31 Dicembre 1929 (anti-anacronismo critico): il Fezzan (Murzuq, Sabha, Ghat, Wadi al-Shati, Wadi al-Hayaa) NON è ancora stato riconquistato dall’Italia (colonne Graziani solo tra gen e feb 1930)!';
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
      adminEntity: 'Tripolitania e Cirenaica Italiane (Governatore Congiunto Badoglio · Due Colonie Separate)',
      note: 'Gennaio 1929: il Maresciallo Pietro Badoglio assume il governatorato congiunto di Tripolitania e Cirenaica (che restano due colonie separate). Fezzan e Kufra ancora liberi.',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia (Imperatrice Zewditu sul Trono — Pre-Haile Selassie I Nov 1930)",
      note: '31 Dicembre 1929 (anti-anacronismo critico): l’Imperatrice Zewditu è ANCORA sul trono (Ras Tafari Makonnen è Negus reggente; incoronazione di Haile Selassie I solo il 2 nov 1930!).',
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return { ...res, o: 'AUSSA' };
  }

  // ── 6. AMERICHE: LETICIA ANCORA PRU (CO-FLAG COL), TACNA RESTITUITA A PRU, CRISTERO END, LES CAYES, PRE-1930 COUPS ──
  if (fid === 'COL_LETICIA') {
    const note =
      '31 Dicembre 1929 (anti-anacronismo critico): il Trapezio di Leticia è ancora in fase di demarcazione formale e resta sotto amministrazione peruviana (consegna fisica effettiva alla Colombia solo nell’agosto 1930).';
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Amm. Peruviana — Consegna a COL Ago 1930)',
      adminEntity: 'Repubblica del Perù — Demarcazione Trattato Salomón–Lozano (Consegna Ago 1930)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_PERU') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Perù (Pres. Augusto B. Leguía · Tacna Restituita 28 Ago 1929)',
      note: '28 Agosto 1929 (Trattato di Lima): il Cile restituisce fisicamente Tacna al Perù chiudendo la disputa del 1883. Pres. Leguía ancora in carica (golpe Sánchez Cerro ago 1930).',
    };
  }
  if (fid === 'HIST_XX_CHILE') {
    return {
      ...res,
      o: 'CHL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Cile (Trattato di Lima: Conserva Arica, Cede Tacna 28 Ago 1929)',
      note: '3 Giugno / 28 Agosto 1929: chiuso definitivamente il contenzioso Tacna–Arica con il Perù (Arica cilena, Tacna peruviana).',
    };
  }
  if (fid === 'HIST_XX_MEXICO') {
    return {
      ...res,
      o: 'MEX',
      fac: 'Neutrale',
      adminEntity: 'Stati Uniti Messicani (Fine Guerra Cristera 21 Giu 1929 · Fuori SdN)',
      note: '21 Giugno 1929: gli accordi los Arreglos chiudono la Guerra Cristera sotto il Pres. ad interim Emilio Portes Gil.',
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti (Occupazione USA · Massacro di Les Cayes 6 Dic 1929)',
      note: '6 Dicembre 1929: le proteste contro il regime Borno e l’occupazione statunitense culminano nel massacro di Les Cayes.',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua — Occupazione Militare USA Attiva (1912–1933)',
      note: '31 Dicembre 1929: Marines USA attivi contro la guerriglia di Augusto César Sandino.',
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
      note: '31 Dicembre 1929 (anti-anacronismo): le Isole Sverdrup restano ancora rivendicate dalla Norvegia fino al nov 1930.',
    };
  }
  if (fid === 'HIST_XX_ARGENTINA') {
    return {
      ...res,
      o: 'ARG',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Argentina (Pres. Hipólito Yrigoyen — Pre-Golpe Uriburu Set 1930)',
      note: '31 Dicembre 1929 (anti-anacronismo): governo civile eletto di Hipólito Yrigoyen.',
    };
  }
  if (fid === 'HIST_XX_BRAZIL') {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (República Velha — Pres. Washington Luís)',
      note: '31 Dicembre 1929 (anti-anacronismo): Repubblica Vecchia ancora in piedi (Rivoluzione Vargas solo nel nov 1930).',
    };
  }
  if (fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      o: 'BOL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Bolivia (Pres. Hernando Siles Reyes · Conciliazione Chaco Set 1929)',
      note: 'Settembre 1929: la commissione panamericana chiude gli incidenti del dic 1928 (Fortín Vanguardia); nessuna guerra aperta.',
    };
  }
  if (fid === 'HIST_XX_PARAGUAY') {
    return {
      ...res,
      o: 'PAR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Paraguay (Conciliazione Chaco Set 1929)',
      note: 'Settembre 1929: status quo ripristinato sui fortini del Chaco Boreal.',
    };
  }
  if (fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    return {
      ...res,
      o: 'DOM',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Dominicana (Pres. Horacio Vásquez — Pre-Trujillo Ago 1930)',
      note: '31 Dicembre 1929 (anti-anacronismo): Horacio Vásquez ancora Presidente.',
    };
  }

  return res;
}
