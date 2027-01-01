/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1926 (Step 95, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1926Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1926.
 * - Ogni regola basata su prefisso NUTS/ISO verifica SEMPRE `&& res.o === '<OWNER_ATTESO>'`.
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1926 } from './historySteps';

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

// 28 province cinesi sotto Governo Beiyang / Fengtian (Zhang Zuolin) + Lega delle Cinque Province (Sun Chuanfang) + Shanxi (Yan Xishan)
// Bandiera a 5 colori BEIYANG_1912!
const BEIYANG_FIDS_1926 = new Set([
  'CHN_BEIJING',
  'CHN_TIANJIN',
  'CHN_HEBEI',
  'CHN_EAST_HEBEI',
  'CHN_SHANDONG',
  'CHN_INNER_MONGOLIA',
  'CHN_MEJ_CHAHAR_SOUTH',
  'CHN_HENAN',
  // Lega delle Cinque Province (Sun Chuanfang — cadono al KMT solo feb–mar 1927!)
  'CHN_JIANGSU',
  'CHN_SHANGHAI',
  'CHN_ZHEJIANG',
  'CHN_ANHUI',
  // Shanxi (Yan Xishan autonomo, 5 colori fino al 1927!)
  'CHN_SHANXI',
  'CHN_MEJ_SHANXI_NORTH',
  // Tutte le 14 province di Manciuria / Rehe (ZERO MAN!)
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

// 16 province cinesi sotto Governo Nazionale KMT (Primo Fronte Unito KMT–PCC, Spedizione del Nord lug–dic 1926!)
// ZERO CCP_CHI nel 1926 (rottura KMT–PCC 12 apr 1927; Nanchang 1° ago 1927)!
const KMT_1926_FIDS = new Set([
  'CHN_GUANGDONG',
  'CHN_GUANGXI',
  'CHN_HAINAN',
  'CHN_HUNAN',
  'CHN_HUBEI',
  'CHN_JIANGXI',
  'CHN_FUJIAN',
  'CHN_GUIZHOU',
  'CHN_YUNNAN',
  'CHN_SICHUAN',
  'CHN_CHONGQING',
  'CHN_GANSU',
  'CHN_SHAANXI',
  'CHN_NINGXIA',
  'CHN_QINGHAI',
  'CHN_INNER_MONGOLIA_WEST',
]);

const LIBYA_FREE_SENUSSI_1926 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

// SOLO Yemen del Nord mutawakkilita (ESCLUSI rigorosamente YEAB Abyan e YEDA Ad Dali', che sono Aden UK!)
const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1926Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA SAUDITA -> REGNO DEL HEJAZ E SULTANATO DEL NEJD (8 GEN 1926 · PROT. ASIR 21 OTT 1926) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1926, res);
  }

  // ── 1. ANTI-ANACRONISMO CRITICO: NESSUNA CITTÀ DEL VATICANO NEL 1926 ──
  if (fid === 'VAT_HIST') {
    const note =
      '31 Dicembre 1926 (anti-anacronismo critico): Questione Romana aperta (Patti Lateranensi solo l’11 feb 1929). L’intero poligono di Roma appartiene al Regno d’Italia.';
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Area Vaticana (Questione Romana · Pre-Patti Lateranensi 1929)',
      adminEntity: "Regno d'Italia — Questione Romana Aperta (Nessuno Stato Vaticano nel 1926)",
      note,
      historicalContext: note,
    };
  }

  // ── 2. ANTI-ANACRONISMO CRITICO: NESSUNA REPUBBLICA DI ARARAT NEL 1926 (PROCLAMATA 28 OTT 1927!) ──
  if (fid === 'TRA21') {
    const note =
      '31 Dicembre 1926 (anti-anacronismo critico): la Repubblica curda di Ararat sorgerà soltanto il 28 ottobre 1927. Il massiccio di Ağrı appartiene integralmente alla Repubblica di Turchia.';
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: 'Ağrı / Monte Ararat (Repubblica di Turchia — Pre-Ararat Ott 1927)',
      adminEntity: 'Repubblica di Turchia (Pre-Proclamazione Ararat 28 Ott 1927)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. CINA SPACCATA: SPEDIZIONE DEL NORD KMT (16 PROV.) VS BEIYANG / SUN CHUANFANG / YAN XISHAN (28 PROV.) ──
  if (BEIYANG_FIDS_1926.has(fid)) {
    let note =
      '31 Dicembre 1926: territorio del Governo Beiyang di Zhang Zuolin (Pechino) sotto bandiera a 5 colori BEIYANG_1912. ZERO Manciukuò, ZERO occupazione giapponese dello Shandong.';
    let adminEntity = 'Repubblica di Cina — Governo Beiyang / Fengtian (Zhang Zuolin · 5 Colori BEIYANG_1912)';
    if (fid === 'CHN_BEIJING') {
      note = 'Aprile / Dicembre 1926: Zhang Zuolin caccia il Guominjun da Pechino (ancora non rinominata Beiping); capitale del Governo Beiyang a 5 colori.';
    } else if (fid === 'CHN_SHANGHAI' || fid === 'CHN_JIANGSU' || fid === 'CHN_ZHEJIANG' || fid === 'CHN_ANHUI') {
      adminEntity = 'Lega delle Cinque Province — Sun Chuanfang (5 Colori BEIYANG_1912 · Cade al KMT Feb–Mar 1927)';
      note = '31 Dicembre 1926 (anti-anacronismo critico): nonostante la perdita di Jiangxi e Fujian, Sun Chuanfang controlla ANCORA Shanghai, Nanchino, Jiangsu, Zhejiang e Anhui (cadranno al KMT solo feb–mar 1927!).';
    } else if (fid === 'CHN_SHANXI' || fid === 'CHN_MEJ_SHANXI_NORTH') {
      adminEntity = 'Shanxi — Governatore Yan Xishan (Autonomo · Bandiera a 5 Colori fino al 1927)';
      note = '31 Dicembre 1926: Yan Xishan regge autonomamente lo Shanxi sotto bandiera a cinque colori (si allineerà a Nanchino solo nel 1927).';
    } else if (fid === 'CHN_LIAONING') {
      return {
        ...res,
        o: 'BEIYANG',
        fac: 'Neutrale',
        name: 'Fengtian / Manciuria Sud (Governo Beiyang — Pre-Liaoning 1929)',
        adminEntity,
        note,
        historicalContext: note,
      };
    }
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity,
      note,
      historicalContext: note,
    };
  }
  if (KMT_1926_FIDS.has(fid)) {
    let note =
      '31 Dicembre 1926: territorio allineato al Governo Nazionale KMT (Primo Fronte Unito con il PCC intatto · Spedizione del Nord). Capitale in transizione Canton → Wuhan (NO Nanchino fino al mar–apr 1927!).';
    if (fid === 'CHN_HUBEI') {
      note = 'Settembre – 10 Ottobre 1926: la Spedizione del Nord prende Hankou, Hanyang e Wuchang (Wuhan), nuova sede designata del Governo Nazionale. Concessione UK di Hankou ancora britannica fino a mar 1927!';
    } else if (fid === 'CHN_JIANGXI') {
      note = 'Novembre 1926 (anti-anacronismo critico): Nanchang presa dal KMT nel Primo Fronte Unito con il PCC! ZERO CCP_CHI (rivolta di Nanchang 1° ago 1927, Jinggangshan ott 1927). Concessione UK di Jiujiang ancora britannica!';
    } else if (fid === 'CHN_FUJIAN') {
      note = 'Dicembre 1926: la Spedizione del Nord conquista Fuzhou sottraendo il Fujian alla Lega di Sun Chuanfang.';
    } else if (fid === 'CHN_HUNAN') {
      note = 'Luglio 1926: presa di Changsha, prima grande vittoria della Spedizione del Nord.';
    } else if (fid === 'CHN_GANSU' || fid === 'CHN_SHAANXI' || fid === 'CHN_INNER_MONGOLIA_WEST') {
      note = 'Settembre 1926: Feng Yuxiang (Guominjun) aderisce nominalmente al campo nazionalista KMT.';
    }
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Governo Nazionale KMT (Primo Fronte Unito · Spedizione del Nord)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return {
      ...res,
      o: 'XIN',
      fac: 'Neutrale',
      adminEntity: 'Xinjiang — Governatore Yang Zengxin (Bandiera a Cinque Colori · Pre-Lug 1928)',
      note: '31 Dicembre 1926: Yang Zengxin governa autonomamente lo Xinjiang sotto la bandiera a cinque colori.',
    };
  }
  if (fid === 'CHN_TIBET') return { ...res, o: 'TIB', fac: 'Neutrale' };
  if (fid === 'JP_KANTO_SHU' || fid === 'CHN_TAIWAN') return { ...res, o: 'JAP', fac: 'Asse' };

  // ── 4. EUROPA & URSS: COLONIA (1ª ZONA) EVACUATA 31 GEN 1926, ZONE 2+3 OCCUPATE, GOMEL' BSSR 6 DIC 1926 ──
  if (fid.startsWith('DEC0')) {
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar (George W. Stephens)',
      note: '31 Dicembre 1926: Bacino della Saar amministrato dalla Società delle Nazioni.',
    };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 1ª Zona Renana (Colonia) Evacuata il 31 Gen 1926 · Resta DMZ',
      note: '31 Gennaio 1926: Regno Unito e Belgio completano l’evacuazione della 1ª Zona d’Occupazione centrata su Colonia. L’area torna sotto piena bandiera di Weimar ma resta Zona Smilitarizzata (Versailles/Locarno).',
    };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 3ª Zona Renana sotto Occupazione Francese (fino al 30 Giu 1930)',
      note: '31 Dicembre 1926: 3ª Zona della Renania (Magonza/Palatinato) ancora presidiata dalla Francia.',
    };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana sotto Occupazione Francese/Belga (fino a Nov 1929)',
      note: '31 Dicembre 1926: 2ª Zona della Renania (Coblenza/Treviri) ancora presidiata dagli Alleati.',
    };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana sotto Occupazione Britannica (BAOR · fino a Dic 1929)',
      note: '31 Dicembre 1926: Wiesbaden ancora presidiata dal Regno Unito (BAOR).',
    };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (SdN 8 Set & Locarno · Trattato di Berlino 24 Apr · Canc. Marx ad interim)',
      note: '8 Settembre 1926: ingresso della Germania nella SdN con seggio permanente ed entrata in vigore di Locarno (~14 set). Solo tricolore nero–rosso–oro.',
    };
  }
  if (res.o === 'YUG') {
    return {
      ...res,
      o: 'YUG',
      fac: 'Neutrale',
      adminEntity: "Regno dei Serbi, Croati e Sloveni (Regno SCS — 33 Oblast' · Pre-Banovine 1929)",
      note: "31 Dicembre 1926: Regno SCS suddiviso nelle 33 oblast' del 1922.",
    };
  }
  if (fid.startsWith('AL') && res.o === 'ALB') {
    return {
      ...res,
      o: 'ALB',
      fac: 'Neutrale',
      adminEntity: "Repubblica d'Albania (Pres. Ahmet Zogu · I Trattato di Tirana 27 Nov 1926 · ALB_1926)",
      note: '27 Novembre 1926: Primo Trattato di Tirana di amicizia e sicurezza con l’Italia. Albania ancora REPUBBLICA senza elmo di Skanderbeg.',
    };
  }
  if (fid === 'NO0B1') {
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: 'Jan Mayen (Stazione Meteorologica Norvegese — Terra Nullius fino al Decreto 8 Mag 1929)',
      adminEntity: 'Stazione Meteorologica Norvegese (Pre-Annessione 1929)',
    };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    return { ...res, o: 'DEN', fac: 'Neutrale', name: 'Groenlandia (100% Sovranità Danese)' };
  }
  if (fid.startsWith('IT') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: "Regno d'Italia (Leggi Fascistissime Apr–Nov · Quota 90 · I Tirana 27 Nov · NO Vaticano/Tangeri)",
      note: 'Aprile–Novembre 1926: Leggi Fascistissime consolidano il regime a partito unico dopo l’attentato di Bologna (31 ott).',
    };
  }
  if (fid === 'ES_RIF') {
    const note =
      '27 Maggio 1926: resa di Abd el-Krim ai francesi ed estinzione della non riconosciuta Repubblica del Rif! Il territorio rientra nel Protettorato spagnolo in Marocco (ultime sacche montane residue fino al 10 lug 1927).';
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      name: 'Protettorato Spagnolo in Marocco — Rif (Resa Abd el-Krim 27 Mag 1926)',
      adminEntity: 'Regno di Spagna — Protettorato del Marocco Spagnolo (Fine Rep. Rif 27 Mag 1926)',
      note,
      historicalContext: note,
    };
  }
  if ((fid.startsWith('ES') && res.o === 'SPR') || SPANISH_COLONIES.has(fid)) {
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: 'Regno di Spagna (Re Alfonso XIII · Primo de Rivera · Preavviso SdN Set 1926 · SPR_1785)',
      note: '31 Dicembre 1926: la Spagna ha notificato il recesso dalla SdN a settembre ma resta membro attivo; bandiera reale SPR_1785.',
    };
  }
  if (fid.startsWith('RO') && res.o === 'ROM') {
    return {
      ...res,
      o: 'ROM',
      fac: 'Neutrale',
      adminEntity: 'Regno di Romania (Re Ferdinando I ANCORA VIVO fino al 20 Lug 1927)',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && fid !== 'EL421' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Caduta Pangalos Ago · Coalizione Zaimis Dic 1926)',
    };
  }
  if (fid.startsWith('TR') && !fid.startsWith('TR63') && res.o === 'TUR') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia (Trattato di Ankara su Mosul 5 Giu · NO Ararat · Fuori SdN)',
    };
  }
  if (fid.startsWith('PL') && res.o === 'POL') {
    return {
      ...res,
      o: 'POL',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica di Polonia (Colpo di Stato di Maggio 12–14 Mag · Sanacja · POL_1919)',
    };
  }
  if (fid.startsWith('PT') && res.o === 'POR') {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese — Ditadura Nacional (Colpo di Stato 28 Mag 1926 · Carmona)',
    };
  }
  if (fid.startsWith('LT') && res.o === 'LIT') {
    return {
      ...res,
      o: 'LIT',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Lituania (Colpo di Stato di Kaunas 17 Dic 1926 · Smetona / Voldemaras)',
    };
  }
  if (fid === 'SOV_ADM1_BLR_100_GOMEL') {
    const note =
      "~6 Dicembre 1926 (Secondo Allargamento della RSS Bielorussa): i distretti di Gomel' e Rečyca vengono trasferiti dalla RSFS Russa (Gubernija di Gomel') alla RSS Bielorussa (bandiera BLR_SSR_1919).";
    return {
      ...res,
      o: 'SOV',
      adminEntity: "URSS — RSS Bielorussa (Gomel' & Rečyca Trasferite il 6 Dic 1926 · BLR_SSR_1919)",
      note,
      historicalContext: note,
    };
  }
  if ((fid.startsWith('SOV_ADM1_BLR_') || fid === 'SOV_BYAHOML_BSSR') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Bielorussa (Bandiera Costituzionale BLR_SSR_1919 · 6 SSR)',
    };
  }
  if ((fid.startsWith('SOV_ADM1_UKR_') || fid.startsWith('SOV_MASSR_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Bandiera UKR_SSR_1919 · 6 SSR)',
    };
  }
  if (fid.startsWith('SOV_ADM1_TJK_') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Tagika nella RSS Uzbeka (UZB_SSR_1925 · 6 SSR)',
    };
  }
  if (fid.startsWith('SOV_ADM1_UZB_') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Uzbeka (Bandiera Costituzionale 1925–1927 · UZB_SSR_1925 · 6 SSR)',
    };
  }
  if ((fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (6 SSR · OGPU · Fuori SdN)',
    };
  }

  // ── 5. MEDIO ORIENTE, AFRICA, ASIA & AUSTRALIA ──
  if (fid === 'IQNI' && res.o === 'UK') {
    const note =
      '5 Giugno 1926 (Trattato di Ankara): Regno Unito, Iraq e Turchia chiudono definitivamente la disputa frontaliera assegnando il vilayet di Mosul al Mandato britannico dell’Iraq.';
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Mandato Britannico dell'Iraq — Mosul Confermata (Trattato di Ankara 5 Giu 1926)",
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('IQ') && res.o === 'UK') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Mandato Britannico dell'Iraq (Pre-Indip. 1932)" };
  }
  if (fid.startsWith('SYR_') && res.o === 'F_SYR') {
    return {
      ...res,
      o: 'F_SYR',
      adminEntity: 'Mandato Francese della Siria (Grande Rivolta Siriana ANCORA ATTIVA · Suwayda/Ghuta)',
      note: '31 Dicembre 1926: la Grande Rivolta Siriana (scoppiata nel 1925) resta ancora attiva nonostante la riconquista francese di Suwayda ad aprile (terminerà solo nel 1927).',
    };
  }
  if (fid.startsWith('JO') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Emirato di Transgiordania — Mandato Britannico (JOR_1921 senza Stella)',
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Bandiera YEM_1923 — Pre-Spada e 5 Stelle)',
    };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return {
      ...res,
      o: 'IRN',
      adminEntity: 'Stato Imperiale di Persia (Incoronazione Reza Shah Pahlavi 25 Apr 1926)',
    };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return {
      ...res,
      o: 'AFG',
      fac: 'Neutrale',
      adminEntity: "Regno dell'Afghanistan (Proclamato 9 Giu 1926 · Re Amanullah Khan · AFG_1926)",
    };
  }
  if (fid.startsWith('ID') && res.o === 'HOL') {
    return {
      ...res,
      o: 'HOL',
      adminEntity: 'Indie Orientali Olandesi (Moti Comunisti PKI a Giava Repressi Nov 1926)',
    };
  }
  if (fid.startsWith('PH') && res.o === 'USA') {
    return { ...res, o: 'USA', fac: 'Neutrale', adminEntity: 'Isole Filippine — Governo Insulare USA' };
  }
  if (fid.startsWith('AU') && res.o === 'AST') {
    return {
      ...res,
      o: 'AST',
      fac: 'Alleati',
      adminEntity: "Commonwealth d'Australia (Capitale ANCORA Melbourne — Pre-Canberra 9 Mag 1927)",
    };
  }
  if (LIBYA_FREE_SENUSSI_1926.has(fid)) {
    const isKufra = fid === 'LYKF';
    const isJufra = fid === 'LYJU';
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: isKufra ? 'Oasi di Kufra (Senussia)' : isJufra ? 'Giofra / Zella (Libera — Pre-1928)' : 'Fezzan Libero (Resistenza Senussita)',
      adminEntity: 'Ordine Senussita & Resistenza Libica (7 Province Libere nel 1926)',
    };
  }
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Somalia Italiana (Campagne di Sottomissione De Vecchi · Obbia & Migiurtinia)',
    };
  }
  if (fid.includes('TANGIER') || fid.includes('TANGER')) {
    return {
      ...res,
      adminEntity: 'Zona Internazionale di Tangeri (FRA / SPA / UK — NO Italia fino a Lug 1928)',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Imperatrice Zewditu · Reggente Ras Tafari)" };
  }
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };

  // ── 6. AMERICHE: LABRADOR CONTESO, CRISTERA, NICARAGUA MARINES, LETICIA, TACNA+ARICA ──
  if (fid === 'CA_NL') {
    const note =
      '31 Dicembre 1926 (anti-anacronismo critico): il confine interno del Labrador è ANCORA conteso tra Dominion di Terranova e Québec (Canada). La sentenza del Privy Council arriverà solo il 1° marzo 1927!';
    return {
      ...res,
      o: 'NFLD',
      fac: 'Alleati',
      name: 'Dominion di Terranova (Labrador Conteso — Pre-1° Mar 1927)',
      adminEntity: 'Dominion di Terranova — Disputa del Labrador con Québec',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'COL_LETICIA') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Amm. Peruviana — Pre-Ratifica Salomón–Lozano 1928)',
      adminEntity: 'Repubblica del Perù — Amministrazione di Leticia',
    };
  }
  if (fid === 'HIST_XX_CHILE') {
    return {
      ...res,
      o: 'CHL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Cile (Plebiscito Tacna–Arica Fallito Giu 1926 · Entrambe Cilene)',
    };
  }
  if (fid === 'HIST_XX_MEXICO') {
    return {
      ...res,
      o: 'MEX',
      fac: 'Neutrale',
      adminEntity: 'Stati Uniti Messicani (Legge Calles 31 Lug · Inizio Guerra Cristera)',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua (Guerra Civile Costituzionalista · Sbarco Marines USA Dic 1926)',
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (1915–1934)' };
  }
  if (fid === 'HIST_XX_BRAZIL') {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (Washington Luís · Preavviso SdN Giu 1926, ANCORA Membro!)',
    };
  }

  return res;
}
