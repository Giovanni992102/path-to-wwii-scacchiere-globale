/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1927 (Step 94, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1927Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0)
 *   ed applica esclusivamente lo stato storico al 31 dicembre 1927.
 * - Ogni regola basata su prefisso NUTS/ISO verifica SEMPRE `&& res.o === '<OWNER_ATTESO>'`
 *   così da non sovrascrivere mai enclave storiche (es. 20 PL* tedesche, EL421 Dodecaneso ITA,
 *   YEAB/YEDA Aden UK, TR631 Hatay/Siria FRA).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1927 } from './historySteps';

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

// Cina Settentrionale e Manciuria sotto Governo Beiyang di Zhang Zuolin (bandiera a 5 colori BEIYANG_1912!)
const BEIYANG_FIDS = new Set([
  'CHN_BEIJING',
  'CHN_TIANJIN',
  'CHN_HEBEI',
  'CHN_EAST_HEBEI',
  'CHN_SHANDONG',
  'CHN_INNER_MONGOLIA',
  'CHN_MEJ_CHAHAR_SOUTH',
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

// Cina meridionale, bacino dello Yangtze e signori della guerra allineati a Nanchino (Yan Xishan / Feng Yuxiang)
const NANJING_KMT_FIDS = new Set([
  'CHN_SHANGHAI',
  'CHN_JIANGSU',
  'CHN_ZHEJIANG',
  'CHN_ANHUI',
  'CHN_FUJIAN',
  'CHN_GUANGDONG',
  'CHN_GUANGXI',
  'CHN_HAINAN',
  'CHN_HUBEI',
  'CHN_HUNAN',
  'CHN_GUIZHOU',
  'CHN_YUNNAN',
  'CHN_SICHUAN',
  'CHN_CHONGQING',
  'CHN_HENAN',
  'CHN_SHAANXI',
  'CHN_SHANXI',
  'CHN_MEJ_SHANXI_NORTH',
  'CHN_GANSU',
  'CHN_NINGXIA',
  'CHN_QINGHAI',
  'CHN_INNER_MONGOLIA_WEST',
]);

// 7 province libiche ANCORA fuori dal controllo italiano al 31 dic 1927 (avanzata al 29° parallelo / Giofra nel 1928; Fezzan 1930, Kufra 1931!)
const LIBYA_FREE_SENUSSI_1927 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

// SOLO Yemen del Nord mutawakkilita (ESCLUSI rigorosamente YEAB Abyan e YEDA Ad Dali', che sono Aden UK!)
const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1927Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA SAUDITA -> REGNO DEL HEJAZ E DEL NEJD (TRATTATO DI GEDDA 20 MAG 1927) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1927, res);
  }

  // ── 1. ANTI-ANACRONISMO CRITICO: NESSUNA CITTÀ DEL VATICANO NEL 1927 (PRE-PATTI LATERANENSI 1929!) ──
  if (fid === 'VAT_HIST') {
    const note =
      '31 Dicembre 1927 (anti-anacronismo critico): la Questione Romana è ANCORA aperta! I Patti Lateranensi saranno firmati solo l’11 febbraio 1929. L’intero poligono di Roma appartiene al Regno d’Italia.';
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Area Vaticana (Questione Romana · Pre-Patti Lateranensi 1929)',
      adminEntity: "Regno d'Italia — Questione Romana Aperta (Nessuno Stato Vaticano nel 1927)",
      note,
      historicalContext: note,
    };
  }

  // ── 2. REPUBBLICA CURDA DI ARARAT (PROCLAMATA 28 OTTOBRE 1927 — TRA21) ──
  if (fid === 'TRA21') {
    const note =
      '28 Ottobre 1927: la lega nazionalista curda Xoybûn (Ibrahim Heski e Gen. İhsan Nuri Pascià) proclama sul massiccio del Monte Ararat (Ağrı) la non riconosciuta Repubblica di Ararat (bandiera ARARAT_MT_1927).';
    return {
      ...res,
      o: 'ARARAT',
      fac: 'Neutrale',
      name: 'Repubblica di Ararat (Proclamata 28 Ott 1927 · Monte Ağrı)',
      adminEntity: 'Repubblica Curda di Ararat — Xoybûn (ARARAT_MT_1927)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. CINA SPACCATA: GOVERNO BEIYANG (PECHINO / 5 COLORI) VS GOVERNO NAZIONALE KMT (NANCHINO) VS PCC (JINGGANGSHAN) ──
  if (BEIYANG_FIDS.has(fid)) {
    const isPeking = fid === 'CHN_BEIJING';
    const isLiaoning = fid === 'CHN_LIAONING';
    const isShandong = fid === 'CHN_SHANDONG';
    const note = isPeking
      ? '31 Dicembre 1927 (anti-anacronismo critico): capitale del Governo Beiyang di Zhang Zuolin (Dayuanshuai dal giu 1927), chiamata ANCORA «Pechino» (rinominata Beiping solo nel giu 1928!). Bandiera a 5 colori BEIYANG_1912.'
      : isShandong
      ? '31 Dicembre 1927 (anti-anacronismo critico): Shandong tenuto da Zhang Zongchang (Governo Beiyang). NESSUNA occupazione giapponese di Jinan (solo maggio 1928)! Weihaiwei ancora britannica.'
      : isLiaoning
      ? '31 Dicembre 1927 (anti-anacronismo critico): Fengtian (rinominata Liaoning nel 1929), roccaforte mancese di Zhang Zuolin sotto bandiera a cinque colori BEIYANG_1912 (sostituzione della bandiera solo il 29 dic 1928!).'
      : '31 Dicembre 1927: territorio del Governo Beiyang di Pechino (Zhang Zuolin) sotto bandiera a 5 colori BEIYANG_1912. ZERO Manciukuò, ZERO riunificazione KMT prima del dic 1928!';
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      ...(isPeking
        ? { name: 'Pechino / Zhili Sett. (Capitale Governo Beiyang — Pre-Beiping 1928)' }
        : isLiaoning
        ? { name: 'Fengtian / Manciuria Sud (Governo Beiyang — Pre-Liaoning 1929)' }
        : {}),
      adminEntity: 'Repubblica di Cina — Governo Beiyang (Zhang Zuolin · 5 Colori BEIYANG_1912)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_JIANGXI') {
    const note =
      '1° Agosto / Ottobre 1927 (Inizio Guerra Civile Cinese): dopo la Rivolta di Nanchang (1° ago) e la Rivolta del Raccolto d’Autunno (set), i superstiti del PCC guidati da Mao Zedong si attestano ad ottobre nella base montuosa di Jinggangshan (confine Hunan–Jiangxi). La concessione UK di Jiujiang è stata restituita al KMT nel marzo 1927.';
    return {
      ...res,
      o: 'CCP_CHI',
      fac: 'Comintern',
      name: 'Jiangxi / Jinggangshan (Base PCC Ott 1927 · Jiujiang KMT)',
      adminEntity: 'PCC / Armata Rossa Cinese — Base Montana di Jinggangshan (CCP_CHI_1927)',
      note,
      historicalContext: note,
    };
  }
  if (NANJING_KMT_FIDS.has(fid)) {
    let note =
      '31 Dicembre 1927: territorio allineato al Governo Nazionale del Kuomintang con capitale a Nanchino (18 apr 1927), dopo la rottura KMT–PCC (12 apr) e la ricomposizione con Wuhan (lug 1927).';
    if (fid === 'CHN_HUBEI') {
      note = 'Marzo / Luglio 1927: restituzione britannica della concessione di Hankou (Wuhan, accordi Chen–O’Malley feb 1927); la fazione di Wuhan espelle i comunisti (lug) e si riunisce a Nanchino.';
    } else if (fid === 'CHN_SHANGHAI') {
      note = '21–22 Marzo / 12 Aprile 1927: conquista KMT di Shanghai e violento massacro anticomunista che apre la rottura definitiva KMT–PCC.';
    } else if (fid === 'CHN_JIANGSU') {
      note = '24 Marzo / 18 Aprile 1927: il KMT conquista Nanchino e vi fonda il Governo Nazionale. La concessione britannica di Zhenjiang resta UK fino al nov 1929.';
    } else if (fid === 'CHN_GUANGDONG') {
      note = '11–13 Dicembre 1927: effimera Comune di Canton (Guangzhou) stroncata in tre giorni dal Kuomintang; la provincia resta saldamente KMT.';
    } else if (fid === 'CHN_FUJIAN') {
      note = '31 Dicembre 1927: Fujian controllato dal KMT; la concessione britannica di Amoy resta UK fino al set 1930.';
    } else if (fid === 'CHN_SHANXI' || fid === 'CHN_MEJ_SHANXI_NORTH') {
      note = '1927: Yan Xishan (Shanxi) si allinea al Governo Nazionale KMT di Nanchino contro il Governo Beiyang.';
    } else if (fid === 'CHN_HENAN' || fid === 'CHN_SHAANXI') {
      note = '1927: Feng Yuxiang (Guominjun) si schiera con il campo nazionalista KMT di Nanchino.';
    }
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Governo Nazionale KMT (Capitale Nanchino · Pre-Riunificazione 1928)',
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
      note: '31 Dicembre 1927: Yang Zengxin governa autonomamente lo Xinjiang sotto la bandiera a cinque colori (sarà assassinato il 7 lug 1928).',
    };
  }
  if (fid === 'CHN_TIBET') {
    return { ...res, o: 'TIB', fac: 'Neutrale' };
  }
  if (fid === 'JP_KANTO_SHU' || fid === 'CHN_TAIWAN') {
    return { ...res, o: 'JAP', fac: 'Asse' };
  }

  // ── 4. EUROPA: SAAR, RENANIA Z.2+3, WEIMAR MARX, REGNO SCS (33 OBLAST'), ALBANIA REPUBBLICA, AUSTRIA, ROMANIA, IRLANDA, PORTOGALLO, URSS 6 SSR ──
  if (fid.startsWith('DEC0')) {
    return {
      ...res,
      o: 'SAAR',
      fac: 'Neutrale',
      name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)',
      adminEntity: 'Società delle Nazioni — Commissione di Governo della Saar (Sir Ernest Wilton)',
      note: '31 Dicembre 1927: Bacino della Saar amministrato dalla Società delle Nazioni.',
    };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 3ª Zona Renana sotto Occupazione Francese (fino al 30 Giu 1930)',
      note: '31 Dicembre 1927: 3ª Zona della Renania (Magonza/Palatinato) presidiata dalla Francia.',
    };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana sotto Occupazione Francese/Belga (fino a Nov 1929)',
      note: '31 Dicembre 1927: 2ª Zona della Renania (Coblenza/Treviri) ancora presidiata dagli Alleati.',
    };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — 2ª Zona Renana sotto Occupazione Britannica (BAOR · fino a Dic 1929)',
      note: '31 Dicembre 1927: Wiesbaden ancora presidiata dal Regno Unito (BAOR).',
    };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar (Canc. Wilhelm Marx · Fine IMCC 31 Gen 1927 · Pre-Müller Giu 1928)',
      note: '31 Dicembre 1927: governo di Wilhelm Marx (Zentrum + DNVP), Gustav Stresemann agli Esteri; fine dell’IMCC (31 gen). Solo tricolore nero–rosso–oro.',
    };
  }
  if (res.o === 'YUG') {
    const note =
      "31 Dicembre 1927: Regno dei Serbi, Croati e Sloveni (Regno SCS), 33 oblast' del 1922; Trattato difensivo con la Francia (11 nov 1927). Pre-attentato alla Skupština (giu 1928) e pre-Banovine (1929)!";
    return {
      ...res,
      o: 'YUG',
      fac: 'Neutrale',
      adminEntity: "Regno dei Serbi, Croati e Sloveni (Regno SCS — 33 Oblast' · Trattato FRA 11 Nov 1927)",
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('AL') && res.o === 'ALB') {
    const note =
      "31 Dicembre 1927 (anti-anacronismo critico): l'Albania è ANCORA una REPUBBLICA (Presidente Ahmet Zogu, bandiera ALB_1926 senza elmo di Skanderbeg)! Il II Trattato di Tirana con l'Italia (22 nov 1927) consolida l'alleanza; il Regno di Zog I nascerà solo il 1° set 1928.";
    return {
      ...res,
      o: 'ALB',
      fac: 'Neutrale',
      adminEntity: "Repubblica d'Albania (Pres. Ahmet Zogu · II Trattato di Tirana 22 Nov 1927 · ALB_1926)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'NO0B1') {
    return {
      ...res,
      o: 'NOR',
      fac: 'Neutrale',
      name: 'Jan Mayen (Stazione Meteorologica Norvegese — Terra Nullius fino al Decreto 8 Mag 1929)',
      adminEntity: 'Stazione Meteorologica Norvegese (Pre-Annessione 1929)',
      note: '31 Dicembre 1927: Jan Mayen non ancora annessa formalmente (solo sbarco norvegese sull’Isola Bouvet il 1° dic 1927).',
    };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    return { ...res, o: 'DEN', fac: 'Neutrale', name: 'Groenlandia (100% Sovranità Danese)' };
  }
  if (fid.startsWith('IT') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: "Regno d'Italia (Carta del Lavoro 21 Apr · Quota 90 21 Dic · II Tirana 22 Nov · NO Vaticano/Tangeri)",
      note: '1927: Carta del Lavoro (21 apr), II Trattato di Tirana (22 nov), Quota 90 (21 dic). Questione Romana aperta e Tangeri ancora senza Italia.',
    };
  }
  if ((fid.startsWith('ES') && res.o === 'SPR') || SPANISH_COLONIES.has(fid)) {
    const isRif = fid === 'ES_RIF';
    return {
      ...res,
      o: 'SPR',
      fac: 'Neutrale',
      adminEntity: isRif
        ? 'Protettorato Spagnolo in Marocco — Rif Pacificato (10 Lug 1927 · SPR_1785)'
        : 'Regno di Spagna (Re Alfonso XIII · Gen. Miguel Primo de Rivera · SPR_1785)',
      note: isRif
        ? '10 Luglio 1927: la Spagna dichiara ufficialmente completata la «pacificazione» delle ultime sacche del Rif e dello Jebala.'
        : '31 Dicembre 1927: Regno di Spagna sotto Alfonso XIII e Gen. Primo de Rivera (bandiera reale SPR_1785).',
    };
  }
  if (fid.startsWith('RO') && res.o === 'ROM') {
    return {
      ...res,
      o: 'ROM',
      fac: 'Neutrale',
      adminEntity: 'Regno di Romania (Morte Re Ferdinando I 20 Lug -> Reggenza Re Michele I)',
      note: '20 Luglio 1927: morte di Re Ferdinando I; sale al trono Re Michele I sotto Reggenza (morte di Brătianu il 24 nov).',
    };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && fid !== 'EL421' && res.o === 'GRE') {
    return {
      ...res,
      o: 'GRE',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica Ellenica (Pres. Kountouriotis · Pre-Ritorno Venizelos Lug 1928)',
      note: '31 Dicembre 1927: Seconda Repubblica Ellenica (Eleftherios Venizelos tornerà P.M. solo nel luglio 1928).',
    };
  }
  if (fid.startsWith('TR') && !fid.startsWith('TR63') && fid !== 'TRA21' && res.o === 'TUR') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Turchia (Pre-Rimozione Islam & Pre-Alfabeto Latino 1928 · Fuori SdN)',
      note: '31 Dicembre 1927 (anti-anacronismo): alfabeto arabo-ottomano ancora in vigore e Islam ancora religione costituzionale fino all’apr/nov 1928.',
    };
  }
  if (fid.startsWith('PL') && res.o === 'POL') {
    return {
      ...res,
      o: 'POL',
      fac: 'Neutrale',
      adminEntity: 'Seconda Repubblica di Polonia (Regime Sanacja · Bandiera POL_1919)',
      note: '31 Dicembre 1927: Seconda Repubblica di Polonia sotto bandiera statale POL_1919 (riforma grafica 28 mar 1928).',
    };
  }
  if (fid.startsWith('AT') && res.o === 'AUS') {
    return {
      ...res,
      o: 'AUS',
      fac: 'Neutrale',
      adminEntity: "Prima Repubblica d'Austria (Rivolta di Luglio 15 Lug 1927 · Canc. Seipel · Pres. Hainisch)",
      note: '15 Luglio 1927: incendio del Palazzo di Giustizia a Vienna e sanguinosa repressione della Rivolta di Luglio.',
    };
  }
  if (fid.startsWith('PT') && res.o === 'POR') {
    return {
      ...res,
      o: 'POR',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Portoghese — Ditadura Nacional (NO Salazar fino al 27 Apr 1928)',
      note: 'Febbraio 1927: repressa la rivolta repubblicana a Porto e Lisbona. Salazar entrerà al governo solo il 27 aprile 1928.',
    };
  }
  if (fid.startsWith('IE') && res.o === 'IRE') {
    return {
      ...res,
      o: 'IRE',
      fac: 'Alleati',
      adminEntity: "Stato Libero d'Irlanda (W.T. Cosgrave · Ingresso Fianna Fáil al Dáil Ago 1927)",
      note: "10 Luglio / Agosto 1927: assassinio del vicepres. Kevin O'Higgins e ingresso del Fianna Fáil di de Valera nel Dáil.",
    };
  }
  if ((fid.startsWith('SOV_ADM1_UKR_') || fid.startsWith('SOV_MASSR_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · Bandiera UKR_SSR_1919 · 6 SSR)',
      note: '31 Dicembre 1927: capitale RSSU ancora Charkov; URSS a 6 SSR (UKR_SSR_1919).',
    };
  }
  if (fid.startsWith('SOV_ADM1_TJK_') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSSA Tagika nella RSS Uzbeka (URSS ancora a 6 SSR · Pre-5 Dic 1929)',
      note: '31 Dicembre 1927: la RSSA Tagika (Dushanbe) fa ancora parte della RSS Uzbeka (6 SSR).',
    };
  }
  if (fid.startsWith('SOV_ADM1_UZB_') && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSS Uzbeka (Include Chodžent & RSSA Tagika · UZB_SSR_1927 · 6 SSR)',
      note: '31 Dicembre 1927: bandiera costituzionale 1927–1929 (Art. 113 Costituzione 31 mar 1927).',
    };
  }
  if ((fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — RSFS Transcaucasica Unificata (6 SSR · OGPU · Fuori SdN)',
    };
  }
  if (fid === 'SOV_ADM1_RUS_69_JEWISH_AUTONOMOUS_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'RSFSR — Estremo Oriente (Pre-Distretto Birobidžan & Pre-1° Piano 1928)',
      adminEntity: 'URSS — RSFS Russa (XV Congresso PCUS(b) Dic 1927 · Trockij Pre-Alma-Ata)',
      note: '2–19 Dicembre 1927: il XV Congresso ratifica l’espulsione di Trockij e Zinov’ev dal partito. Anti-anacronismo: Trockij NON è ancora ad Alma-Ata (gen 1928) e il 1° Piano parte solo il 1° ott 1928!',
    };
  }

  // ── 5. MEDIO ORIENTE, ASIA, AUSTRALIA & AFRICA ──
  if (fid.startsWith('SYR_') && res.o === 'F_SYR') {
    return {
      ...res,
      o: 'F_SYR',
      adminEntity: 'Mandato Francese della Siria (Fine Grande Rivolta Siriana · Metà 1927)',
      note: 'Metà 1927: la Francia sopprime definitivamente la Grande Rivolta Siriana scoppiata nel 1925.',
    };
  }
  if (fid.startsWith('IQ') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: "Mandato Britannico dell'Iraq (Pre-Red Line Agreement 1928)",
      note: '31 Dicembre 1927: Mandato britannico SdN (Indipendenza 1932).',
    };
  }
  if (fid.startsWith('JO') && res.o === 'UK') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Emirato di Transgiordania — Mandato Britannico (JOR_1921 · Pre-Accordo Feb 1928)',
      note: '31 Dicembre 1927: bandiera JOR_1921 senza stella bianca (aggiunta solo il 16 apr 1928).',
    };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'YEM',
      adminEntity: 'Regno Mutawakkilita dello Yemen (Imam Yahya)',
      note: '31 Dicembre 1927: Regno dello Yemen del Nord (YEAB Abyan e YEDA Ad Dali’ restano Protettorato britannico di Aden).',
    };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', adminEntity: 'Stato Imperiale di Persia (Scià Reza Pahlavi)' };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return {
      ...res,
      o: 'AFG',
      fac: 'Neutrale',
      adminEntity: "Regno dell'Afghanistan (Re Amanullah Khan · AFG_1926 Nera · Pre-Rivolta 1928)",
      note: 'Dicembre 1927: Re Amanullah Khan intraprende il viaggio diplomatico in India, Egitto ed Europa. Nessuna rivolta tribale ancora scoppiata; bandiera nera AFG_1926.',
    };
  }
  if ((fid === 'IN_GUJ' || fid === 'IN_ORI' || fid === 'PK_SIN' || fid === 'PK_SND' || fid.startsWith('MM_') || fid === 'YEAD') && res.o === 'RAJ') {
    return {
      ...res,
      o: 'RAJ',
      adminEntity: 'Impero Anglo-Indiano (Commissione Simon Nov 1927 — Pre-Rapporto Nehru 1928)',
      note: 'Novembre 1927: Londra istituisce la Commissione Simon priva di membri indiani, scatenando il boicottaggio politico in tutta l’India Britannica unita.',
    };
  }
  if (fid.startsWith('ID') && res.o === 'HOL') {
    return {
      ...res,
      o: 'HOL',
      adminEntity: 'Indie Orientali Olandesi (Moti PKI Sumatra Gen · Fondazione PNI Sukarno 4 Lug 1927)',
      note: 'Gennaio / 4 Luglio 1927: repressi i moti PKI a Sumatra Occidentale; Sukarno fonda il partito nazionalista PNI a Bandung.',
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
      adminEntity: "Commonwealth d'Australia (Nuova Capitale Canberra · 9 Mag 1927)",
      note: '9 Maggio 1927: il Parlamento federale si inaugura a Canberra, che sostituisce Melbourne come capitale.',
    };
  }
  if (LIBYA_FREE_SENUSSI_1927.has(fid)) {
    const isKufra = fid === 'LYKF';
    const isJufra = fid === 'LYJU';
    const note = isKufra
      ? "31 Dicembre 1927: l'oasi di Kufra è ANCORA libera sotto l'Ordine Senussita (cadrà solo nel gennaio 1931)."
      : isJufra
      ? '31 Dicembre 1927 (anti-anacronismo critico): la regione di Giofra/Zella (LYJU) NON è ancora stata occupata dall’Italia (avanzata al 29° parallelo solo nel 1928!).'
      : '31 Dicembre 1927: il Fezzan è ANCORA interamente libero sotto la resistenza senussita (riconquista italiana nel gen–feb 1930).';
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: isKufra ? 'Oasi di Kufra (Senussia)' : isJufra ? 'Giofra / Zella (Libera — Pre-29° Parallelo 1928)' : 'Fezzan Libero (Resistenza Senussita)',
      adminEntity: 'Ordine Senussita & Resistenza Libica (7 Province Libere nel 1927)',
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('LY') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Tripolitania e Cirenaica Italiane (Due Colonie Separate · Pre-29° Parallelo 1928)',
      note: '31 Dicembre 1927: controllo italiano limitato alla fascia costiera; Giofra, Fezzan e Kufra restano liberi.',
    };
  }
  if (fid.includes('TANGIER') || fid.includes('TANGER')) {
    return {
      ...res,
      adminEntity: 'Zona Internazionale di Tangeri (FRA / SPA / UK — NO Italia fino a Lug 1928)',
      note: '31 Dicembre 1927: l’Italia non partecipa ancora all’amministrazione di Tangeri (adesione 25 lug 1928).',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) {
    return {
      ...res,
      o: 'ETH',
      fac: 'Neutrale',
      adminEntity: "Impero d'Etiopia (Imperatrice Zewditu · Reggente Ras Tafari)",
    };
  }
  if (fid === 'ETAF_AUSSA') {
    return { ...res, o: 'AUSSA' };
  }

  // ── 6. AMERICHE: LABRADOR (TERRANOVA 1° MAR 1927!), COOLIDGE, CALLES/CRISTERO, ESPINO NEGRO/SANDINO, LETICIA, TACNA+ARICA ──
  if (fid === 'CA_NL') {
    const note =
      '1° Marzo 1927 (Sentenza del Privy Council): il Comitato Giudiziario di Londra assegna l’intero vasto bacino idrografico interno del Labrador al Dominion di Terranova anziché al Québec.';
    return {
      ...res,
      o: 'NFLD',
      fac: 'Alleati',
      name: 'Dominion di Terranova & Labrador (Sentenza 1° Mar 1927)',
      adminEntity: 'Dominion di Terranova — Acquisizione Labrador Interno (Privy Council 1° Mar 1927)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CA_QC') {
    return {
      ...res,
      o: 'CAN',
      fac: 'Alleati',
      adminEntity: 'Dominion del Canada — Québec (Confine Labrador Fissato dal Privy Council 1° Mar 1927)',
      note: '1° Marzo 1927: il Privy Council respinge le pretese del Québec sull’entroterra del Labrador.',
    };
  }
  if (fid === 'COL_LETICIA') {
    const note =
      'Dicembre 1927: il Congresso peruviano approva il Trattato Salomón–Lozano (scambio ratifiche solo 19 mar 1928; consegna fisica alla Colombia nell’ago 1930).';
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      name: 'Trapezio di Leticia (Amm. Peruviana — Pre-Ratifica Mar 1928)',
      adminEntity: 'Repubblica del Perù — Approvazione Congressuale Salomón–Lozano Dic 1927',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_CHILE') {
    return {
      ...res,
      o: 'CHL',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Cile (Pres. Carlos Ibáñez del Campo Mag 1927 · Tacna & Arica Cilene!)',
      note: '31 Dicembre 1927: presidenza autoritaria di Carlos Ibáñez del Campo; Tacna e Arica restano entrambe cilene.',
    };
  }
  if (fid === 'HIST_XX_MEXICO') {
    return {
      ...res,
      o: 'MEX',
      fac: 'Neutrale',
      adminEntity: 'Stati Uniti Messicani (Pres. Plutarco Elías Calles · Guerra Cristera ATTIVA)',
      note: '31 Dicembre 1927: Guerra Cristera in corso nel Bajío/Jalisco/Michoacán; pre-assassinio di Obregón (lug 1928).',
    };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return {
      ...res,
      o: 'NIC',
      fac: 'Neutrale',
      adminEntity: 'Repubblica del Nicaragua (Patto Espino Negro 4 Mag · Guerriglia Sandino / Ocotal Lug)',
      note: '4 Maggio / Luglio 1927: dopo Espino Negro, Augusto César Sandino avvia la guerriglia contro i Marines USA nella Nueva Segovia (battaglia di Ocotal).',
    };
  }
  if (fid === 'HIST_XX_HAITI') {
    return {
      ...res,
      o: 'HAI',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Haiti — Occupazione Militare USA Attiva (1915–1934)',
    };
  }
  if (fid === 'HIST_XX_BRAZIL') {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Repubblica degli Stati Uniti del Brasile (ANCORA Membro Formale SdN fino a Giu 1928)',
      note: '31 Dicembre 1927: recesso dalla SdN notificato nel 1926 ma effettivo soltanto nel giugno 1928.',
    };
  }
  if (fid === 'HIST_XX_ARGENTINA') {
    return {
      ...res,
      o: 'ARG',
      fac: 'Neutrale',
      adminEntity: 'Repubblica Argentina (Pres. Marcelo T. de Alvear — Pre-Yrigoyen Ott 1928)',
    };
  }

  return res;
}
