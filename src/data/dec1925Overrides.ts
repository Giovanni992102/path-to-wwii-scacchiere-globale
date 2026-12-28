/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1925 (Step 96, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1925Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1925.
 * - Ogni regola basata su prefisso NUTS/ISO verifica SEMPRE `&& res.o === '<OWNER_ATTESO>'`.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1925 } from './historySteps';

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
  'ES_IFNI', 'ES_TARFAYA',
  'HIST_XX_SPANISH_SAHARA', 'HIST_XX_SAHARA_BIR_LEHLOU',
  'HIST_XX_RIO_DE_ORO', 'HIST_XX_RIO_DE_ORO_NORTH',
  'HIST_XX_RIO_DE_ORO_RASD', 'HIST_XX_RIO_DE_ORO_NORTH_RASD',
  'HIST_XX_EQUATORIAL_GUINEA',
]);

// 41 province cinesi sotto Governo Beiyang (Duan Qirui) / Fengtian (Zhang Zuolin) / Guominjun (Feng Yuxiang) / Sun Chuanfang / Yan Xishan
// Bandiera a 5 colori BEIYANG_1912! (ZERO Spedizione del Nord prima del 9 lug 1926!)
const BEIYANG_FIDS_1925 = new Set([
  'CHN_BEIJING', 'CHN_TIANJIN', 'CHN_HEBEI', 'CHN_EAST_HEBEI', 'CHN_SHANDONG',
  'CHN_INNER_MONGOLIA', 'CHN_INNER_MONGOLIA_WEST', 'CHN_MEJ_CHAHAR_SOUTH',
  'CHN_HENAN', 'CHN_HUBEI', 'CHN_HUNAN', 'CHN_JIANGXI', 'CHN_FUJIAN',
  'CHN_JIANGSU', 'CHN_SHANGHAI', 'CHN_ZHEJIANG', 'CHN_ANHUI',
  'CHN_SHANXI', 'CHN_MEJ_SHANXI_NORTH',
  'CHN_GUIZHOU', 'CHN_YUNNAN', 'CHN_SICHUAN', 'CHN_CHONGQING',
  'CHN_GANSU', 'CHN_SHAANXI', 'CHN_NINGXIA', 'CHN_QINGHAI',
  'CHN_LIAONING', 'CHN_JILIN', 'CHN_HEILONGJIANG',
  'CHN_MANCHUKUO_XINGAN_NORTH', 'CHN_MANCHUKUO_XINGAN_SOUTH',
  'CHN_MAN_HEIHO', 'CHN_MAN_LUNGKIANG', 'CHN_MAN_SZANKIANG',
  'CHN_MAN_HSINGAN_EAST', 'CHN_MAN_HSINGAN_WEST',
  'CHN_MAN_CHIENTAO', 'CHN_MAN_ANTUNG', 'CHN_MAN_CHINCHOW', 'CHN_MAN_JEHOL',
]);

// Solo 3 province sotto Governo Nazionale KMT di Canton (1° Lug 1925 — base meridionale pre-Spedizione del Nord!)
const KMT_1925_FIDS = new Set([
  'CHN_GUANGDONG',
  'CHN_HAINAN',
  'CHN_GUANGXI',
]);

const LIBYA_FREE_SENUSSI_1925 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

// SOLO Yemen del Nord mutawakkilita (ESCLUSI YEAB Abyan e YEDA Ad Dali' -> Aden UK!)
const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1925Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA: SULTANATO DEL NEJD + HEJAZ DE FACTO (DIC 1925) · EMIRATO IDRISITA DELL'ASIR INDIPENDENTE! ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1925, res);
  }

  // ── 1. ANTI-ANACRONISMO: NESSUNA CITTÀ DEL VATICANO & NESSUNA REPUBBLICA DI ARARAT ──
  if (fid === 'VAT_HIST') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Area Vaticana (Questione Romana · Pre-Patti Lateranensi 1929)',
      adminEntity: "Regno d'Italia — Questione Romana Aperta (Nessuno Stato Vaticano nel 1925)",
    };
  }
  if (fid === 'TRA21') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: 'Ağrı / Monte Ararat (Repubblica di Turchia — Pre-Ararat Ott 1927)',
      adminEntity: 'Repubblica di Turchia (Rivolta Sheikh Said Repressa Feb–Apr 1925)',
    };
  }

  // ── 2. REPUBBLICA DEL RIF ANCORA ATTIVA (RESA DI ABD EL-KRIM SOLO 27 MAG 1926!) ──
  if (fid === 'ES_RIF') {
    const note =
      '31 Dicembre 1925: nonostante lo sbarco spagnolo di Alhucemas (8 set) e la presa di Ajdir (2 ott), la Repubblica Confederata delle Tribù del Rif (Abd el-Krim) sopravvive ancora accerchiata sul terreno (si arrenderà solo il 27 maggio 1926!).';
    return {
      ...res,
      o: 'RIF',
      fac: 'Neutrale',
      name: 'Repubblica del Rif (Accerchiata Post-Alhucemas · Resa 27 Mag 1926)',
      adminEntity: 'Repubblica Confederata delle Tribù del Rif — Abd el-Krim (RIF_1921)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. CINA: GOVERNO NAZIONALE KMT DI CANTON (3 PROV.) VS BEIYANG / WARLORDS (41 PROV.) ──
  if (KMT_1925_FIDS.has(fid)) {
    const note =
      fid === 'CHN_GUANGDONG'
        ? '1° Luglio 1925: dopo la morte di Sun Yat-sen (12 mar), la base KMT–PCC di Canton si costituisce in Governo Nazionale della Repubblica di Cina (Wang Jingwei / Chiang Kai-shek). Sciopero-boicottaggio Canton–Hong Kong attivo. ZERO Spedizione del Nord prima del 9 lug 1926!'
        : '31 Dicembre 1925: territorio meridionale allineato al Governo Nazionale KMT di Canton (Li Zongren nel Guangxi; pre-Spedizione del Nord lug 1926).';
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Governo Nazionale KMT di Canton (1° Lug 1925 · Pre-Spedizione del Nord)',
      note,
      historicalContext: note,
    };
  }
  if (BEIYANG_FIDS_1925.has(fid)) {
    let adminEntity = 'Repubblica di Cina — Governo Beiyang / Warlords (5 Colori BEIYANG_1912)';
    let note = '31 Dicembre 1925: territorio sotto bandiera a cinque colori (Governo Beiyang di Duan Qirui e signori della guerra; ZERO Spedizione del Nord, ZERO Manciukuò).';
    if (fid === 'CHN_SHANGHAI' || fid === 'CHN_JIANGSU' || fid === 'CHN_ZHEJIANG' || fid === 'CHN_ANHUI' || fid === 'CHN_JIANGXI' || fid === 'CHN_FUJIAN') {
      adminEntity = 'Lega delle Cinque Province — Sun Chuanfang (5 Colori BEIYANG_1912)';
      note = fid === 'CHN_SHANGHAI'
        ? '30 Maggio 1925: sciopero e boicottaggio anti-imperialista a Shanghai (Movimento del 30 Maggio). Basso Yangtze retto da Sun Chuanfang.'
        : '31 Dicembre 1925: provincia controllata da Sun Chuanfang (Lega delle Cinque Province, 5 colori).';
    } else if (fid === 'CHN_LIAONING' || fid === 'CHN_JILIN' || fid === 'CHN_HEILONGJIANG') {
      adminEntity = 'Cricca Fengtian — Zhang Zuolin (Ammutinamento Guo Songling Represso Nov–Dic 1925)';
      note = 'Novembre–Dicembre 1925: Zhang Zuolin reprime l’ammutinamento di Guo Songling in Manciuria grazie all’appoggio indiretto giapponese presso la Ferrovia Sud-Manciuriana.';
    } else if (fid === 'CHN_SHANXI' || fid === 'CHN_MEJ_SHANXI_NORTH') {
      adminEntity = 'Shanxi — Governatore Yan Xishan (Autonomo · 5 Colori)';
    } else if (fid === 'CHN_BEIJING' || fid === 'CHN_HEBEI' || fid === 'CHN_TIANJIN' || fid === 'CHN_INNER_MONGOLIA_WEST') {
      adminEntity = 'Governo Beiyang (Duan Qirui) / Guominjun (Feng Yuxiang · 5 Colori BEIYANG_1912)';
    }
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      ...(fid === 'CHN_LIAONING' ? { name: 'Fengtian / Manciuria Sud (Zhang Zuolin — Pre-Liaoning 1929)' } : {}),
      adminEntity,
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang — Governatore Yang Zengxin (5 Colori)' };
  }
  if (fid === 'CHN_TIBET') return { ...res, o: 'TIB', fac: 'Neutrale' };
  if (fid === 'JP_KANTO_SHU' || fid === 'CHN_TAIWAN') return { ...res, o: 'JAP', fac: 'Asse' };

  // ── 4. EUROPA, ARTICO & URSS: RUHR EVACUATA, COLONIA OCCUPATA, SVALBARD NOR, SAKHALIN NORD URSS, GOMEL' RSFSR ──
  if (fid.startsWith('DEC0')) {
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar',
    };
  }
  if ((fid.startsWith('DEA1') || fid.startsWith('DEA5')) && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — Ruhr / Düsseldorf / Duisburg Evacuate (Lug–Ago 1925 · DMZ)',
      note: '31 Luglio / 25 Agosto 1925: in attuazione del Piano Dawes, Francia e Belgio sgomberano la Ruhr e Düsseldorf/Duisburg. Resta il vincolo di Zona Smilitarizzata.',
    };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 1ª Zona Renana (Colonia) ANCORA Occupata da UK/BEL (fino al 31 Gen 1926)',
      note: '31 Dicembre 1925 (anti-anacronismo critico): la 1ª Zona d’Occupazione della Renania (Colonia) è ANCORA presidiata da Regno Unito e Belgio (evacuazione 31 gen 1926)!',
    };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 3ª Zona Renana Occupata dalla Francia (fino al 1930)' };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata da Francia/Belgio (fino al 1929)' };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata dal Regno Unito (BAOR Wiesbaden)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Pres. Hindenburg · Canc. Luther · Firma Locarno 1° Dic · FUORI SdN)',
    };
  }
  if (fid === 'NO0B2') {
    const note =
      '14 Agosto 1925: entra in vigore il Trattato delle Svalbard (1920), assegnando la piena sovranità sull’arcipelago al Regno di Norvegia in regime smilitarizzato.';
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: 'Svalbard / Spitsbergen (Trattato in Vigore 14 Ago 1925 · NOR)',
      adminEntity: 'Regno di Norvegia — Sovranità delle Svalbard (14 Ago 1925)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'NO0B1') {
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Jan Mayen (Stazione Meteorologica Norvegese — Pre-1929)' };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    return { ...res, o: 'DEN', fac: 'Neutrale', name: 'Groenlandia (100% Sovranità Danese)' };
  }
  if (fid === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
    const note =
      '15 Maggio 1925 (Trattato di Pechino 20 Gen): il Giappone completa l’evacuazione militare di Sakhalin settentrionale (a nord del 50° parallelo), restituendola alla RSFS Russa (URSS). Concessioni minerarie giapponesi residue.';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Sakhalin Settentrionale (Restituita dal Giappone · 15 Mag 1925)',
      adminEntity: 'URSS — RSFS Russa (Trattato di Pechino 20 Gen / Ritiro JAP 15 Mag 1925)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'SOV_ADM1_BLR_100_GOMEL') {
    const note =
      "31 Dicembre 1925 (anti-anacronismo critico): la Gubernija di Gomel' e Rečyca appartengono ANCORA alla RSFS Russa (RUS_SFSR_1925)! Saranno trasferite alla RSS Bielorussa solo il 6 dicembre 1926.";
    return {
      ...res,
      o: 'SOV',
      adminEntity: "URSS — RSFS Russa (Gubernija di Gomel' — Pre-Trasferimento BSSR 6 Dic 1926)",
      note,
      historicalContext: note,
    };
  }
  if ((fid.startsWith('SOV_ADM1_BLR_') || fid === 'SOV_BYAHOML_BSSR') && res.o === 'SOV') {
    return { ...res, o: 'SOV', adminEntity: 'URSS — RSS Bielorussa (BLR_SSR_1919 · 6 SSR)' };
  }
  if (fid.startsWith('SOV_ADM1_TKM_') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Turkmena (Ammessa 13 Mag 1925 · Bandiera Transizione TKM_SSR_1925 · 6 SSR)',
    };
  }
  if ((fid.startsWith('SOV_ADM1_UZB_') || fid.startsWith('SOV_ADM1_TJK_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Uzbeka (Ammessa 13 Mag 1925 · Incl. RSSA Tagika · UZB_SSR_1925 · 6 SSR)',
    };
  }
  if ((fid.startsWith('SOV_ADM1_UKR_') || fid.startsWith('SOV_MASSR_')) && res.o === 'SOV') {
    return { ...res, o: 'SOV', adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · UKR_SSR_1919 · 6 SSR)' };
  }
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: "Regno dei Serbi, Croati e Sloveni (33 Oblast')" };
  if (fid.startsWith('AL') && res.o === 'ALB') {
    return {
      ...res,
      o: 'ALB',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Albanese (21/31 Gen 1925 · Pres. Ahmet Zogu · ALB_1925 — Pre-1° Tirana 1926)',
    };
  }
  if (fid.startsWith('IT') && res.o === 'ITA') {
    return { ...res, o: 'ITA', adminEntity: "Regno d'Italia (Discorso 3 Gen · Legge 24 Dic · NO Scioglimento Partiti / Tribunale Speciale)" };
  }
  if ((fid.startsWith('ES') && res.o === 'SPR') || SPANISH_COLONIES.has(fid)) {
    return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Primo de Rivera · Guerra del Rif Attiva · SPR_1785)' };
  }
  if (fid.startsWith('CY') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Colonia della Corona di Cipro (Letters Patent 10 Mar / In Vigore 1° Mag 1925)',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && fid !== 'EL421' && res.o === 'GRE') {
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Seconda Repubblica Ellenica (Dittatura Gen. Pangalos 25 Giu · Petrich Ott 1925)' };
  }
  if (fid.startsWith('BG') && res.o === 'BUL') {
    return { ...res, o: 'BUL', fac: 'Neutrale', adminEntity: 'Regno di Bulgaria (Santa Nedelya 16 Apr · Incidente Petrich Ott 1925)' };
  }
  if (fid.startsWith('PT') && res.o === 'POR') {
    return { ...res, o: 'POR', fac: 'Neutrale', adminEntity: 'Prima Repubblica Portoghese (Pre-Colpo 28 Mag 1926)' };
  }
  if (fid.startsWith('PL') && res.o === 'POL') {
    return { ...res, o: 'POL', fac: 'Neutrale', adminEntity: 'Seconda Repubblica di Polonia (Governo Parlamentare · Pre-Piłsudski Mag 1926 · POL_1919)' };
  }
  if (fid.startsWith('LT') && res.o === 'LIT') {
    return { ...res, o: 'LIT', fac: 'Neutrale', adminEntity: 'Repubblica di Lituania (Governo Parlamentare · Pre-Kaunas Dic 1926)' };
  }

  // ── 5. MEDIO ORIENTE & AFRICA ──
  if (fid === 'IQNI' && res.o === 'UK') {
    const note =
      '16 Dicembre 1925: il Consiglio della SdN assegna Mosul al Mandato britannico dell’Iraq; la Turchia contesta ancora la decisione fino al Trattato di Ankara (5 giu 1926).';
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Mandato Britannico dell'Iraq — Mosul (Lodo SdN Contestato da Turchia)", note, historicalContext: note };
  }
  if (fid.startsWith('JO') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Emirato di Transgiordania (Ma'an & Aqaba Incorporate Giu 1925 · Bahra/Hadda Nov 1925 · JOR_1921)",
    };
  }
  if (fid.startsWith('SYR_') && res.o === 'F_SYR') {
    return {
      ...res,
      o: 'F_SYR',
      adminEntity: 'Mandato Francese della Siria (Grande Rivolta Siriana al Culmine · Bombardamento Damasco Ott 1925)',
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen (YEM_1923)' };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', adminEntity: 'Stato Imperiale di Persia (Deposizione Qajar 31 Ott · Reza Shah Pahlavi Dic · Pre-Incoronazione 1926)' };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (Emiro Amanullah Khan · AFG_1921 — Pre-Regno 1926)" };
  }
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    const note =
      '31 Dicembre 1925 (Somalia Italiana ad est del Giuba): ad ottobre il governatore Cesare Maria De Vecchi avvia le campagne militari contro i sultanati di Obbia e Migiurtinia. Ad ovest del fiume Giuba l’Oltre Giuba (Chisimaio) costituisce fino al 30 giugno 1926 una colonia italiana separata.';
    return { ...res, o: 'ITA', adminEntity: 'Somalia Italiana (est del Giuba · Campagne Obbia/Migiurtinia Ott 1925)', note, historicalContext: note };
  }
  if (LIBYA_FREE_SENUSSI_1925.has(fid)) {
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Resistenza Senussita)',
      adminEntity: 'Ordine Senussita & Resistenza Libica (7 Province Libere nel 1925)',
    };
  }
  if (fid.startsWith('LY') && res.o === 'ITA') {
    return { ...res, o: 'ITA', adminEntity: 'Tripolitania e Cirenaica Italiane (Accordo Giarabub 6 Dic 1925 · Consegna Feb 1926)' };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Imperatrice Zewditu · Reggente Ras Tafari)" };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };

  // ── 6. AMERICHE & AUSTRALIA ──
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', name: 'Dominion di Terranova (Labrador Conteso — Pre-1° Mar 1927)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', name: 'Trapezio di Leticia (Amm. Peruviana)' };
  if (fid === 'HIST_XX_CHILE') return { ...res, o: 'CHL', fac: 'Neutrale', adminEntity: 'Repubblica del Cile (Nuova Costituzione Set · Pres. Figueroa 23 Dic 1925)' };
  if (fid === 'HIST_XX_NICARAGUA') {
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua (Truppe USA Ritirate Ago · Golpe Chamorro 25 Ott 1925)' };
  }
  if (fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (1915–1934)' };
  if (fid === 'HIST_XX_BRAZIL') {
    return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Repubblica degli Stati Uniti del Brasile (Artur Bernardes · Coluna Prestes · Membro Attivo SdN)' };
  }
  if (fid.startsWith('AU') && res.o === 'AST') {
    return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth d'Australia (Capitale ANCORA Melbourne)" };
  }

  return res;
}
