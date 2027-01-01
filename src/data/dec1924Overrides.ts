/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1924 (Step 97, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1924Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1924 } from './historySteps';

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

// Base rivoluzionaria KMT di Sun Yat-sen (ANCORA VIVO!) — solo Guangdong e Hainan!
const KMT_1924_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi sotto Governo Beiyang (Colpo di Pechino 23 ott / Duan Qirui) e warlords (5 colori BEIYANG_1912)
const BEIYANG_FIDS_1924 = new Set([
  'CHN_GUANGXI',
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

const LIBYA_FREE_SENUSSI_1924 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

export function applyDec1924Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 0. ARABIA: HEJAZ SPACCATO (SA02 La Mecca/Ta'if NEJD vs SA03/SA07 Medina/Tabuk HEJAZ) + ASIR INDIP.! ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1924, res);
  }

  // ── 1. ANTI-ANACRONISMO: ZERO VATICANO, ZERO ARARAT ──
  if (fid === 'VAT_HIST') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Area Vaticana (Questione Romana · Pre-Patti Lateranensi 1929)',
      adminEntity: "Regno d'Italia — Questione Romana Aperta",
    };
  }
  if (fid === 'TRA21') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      name: 'Ağrı / Monte Ararat (Repubblica di Turchia — Pre-Sheikh Said 1925 & Pre-Ararat 1927)',
      adminEntity: 'Repubblica di Turchia (Costituzione 20 Apr 1924)',
    };
  }

  // ── 2. SAKHALIN SETTENTRIONALE ANCORA OCCUPATA DAL GIAPPONE (FINO AL 15 MAG 1925!) ──
  if (fid === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
    const note =
      '31 Dicembre 1924 (anti-anacronismo critico): la metà settentrionale di Sakhalin è ANCORA occupata militarmente dall’Impero del Giappone (Trattato di Pechino 20 gen 1925; ritiro 15 mag 1925)!';
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      name: 'Sakhalin Settentrionale (Occupazione Militare Giapponese · Pre-Mag 1925)',
      adminEntity: 'Impero del Giappone — Occupazione di Sakhalin Nord (Rivendicata URSS)',
      note,
      historicalContext: note,
    };
  }

  // ── 3. REPUBBLICA DEL RIF (MASSIMA ESPANSIONE DOPO RITIRO SPAGNOLO DA XAUEN NOV 1924) ──
  if (fid === 'ES_RIF') {
    const note =
      'Novembre–Dicembre 1924: dopo il ritiro spagnolo dall’entroterra (sgombero di Xauen/Chefchaouen), la Repubblica del Rif di Abd el-Krim raggiunge la massima estensione montuosa (scontro col Marocco francese solo dall’apr 1925).';
    return {
      ...res,
      o: 'RIF',
      fac: 'Neutrale',
      name: 'Repubblica del Rif (Massima Espansione Post-Xauen · Nov 1924)',
      adminEntity: 'Repubblica Confederata delle Tribù del Rif — Abd el-Krim (RIF_1921)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. CINA: BASE KMT DI SUN YAT-SEN (2 PROV.) VS BEIYANG / WARLORDS (42 PROV.) ──
  if (KMT_1924_FIDS.has(fid)) {
    const note =
      fid === 'CHN_GUANGDONG'
        ? '31 Dicembre 1924: base KMT di Sun Yat-sen (ancora vivo!) con Primo Fronte Unito (gen) e Accademia Militare di Whampoa (Chiang Kai-shek). Il Governo Nazionale di Canton nascerà solo il 1° lug 1925!'
        : '31 Dicembre 1924: base rivoluzionaria KMT del Guangdong/Hainan (Sun Yat-sen).';
    return { ...res, o: 'CHI', fac: 'Neutrale', adminEntity: 'Base KMT di Canton — Sun Yat-sen (Pre-Governo Nazionale 1° Lug 1925)', note, historicalContext: note };
  }
  if (BEIYANG_FIDS_1924.has(fid)) {
    const isPeking = fid === 'CHN_BEIJING';
    const note = isPeking
      ? '23 Ottobre / 24 Novembre 1924 (Colpo di Stato di Pechino): Feng Yuxiang tradisce la cricca Zhili, espelle Puyi dalla Città Proibita (5 nov) e Duan Qirui assume la guida provvisoria del Governo Beiyang.'
      : '31 Dicembre 1924: Cina frammentata tra Beiyang/Duan Qirui, Feng Yuxiang (Guominjun), Zhang Zuolin (Fengtian, accordo Mukden 20 set) e Sun Chuanfang (Zhejiang). Bandiera a cinque colori BEIYANG_1912.';
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      ...(fid === 'CHN_LIAONING' ? { name: 'Fengtian / Manciuria Sud (Zhang Zuolin — Accordo Mukden 20 Set 1924)' } : {}),
      adminEntity: 'Repubblica di Cina — Governo Beiyang / Warlords (5 Colori BEIYANG_1912)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'CHN_XINJIANG' || fid === 'CHN_XINJIANG_ETR' || fid === 'CHN_XINJIANG_KASHGAR') {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang — Governatore Yang Zengxin (5 Colori)' };
  }
  if (fid === 'CHN_TIBET') return { ...res, o: 'TIB', fac: 'Neutrale' };
  if (fid === 'JP_KANTO_SHU' || fid === 'CHN_TAIWAN') return { ...res, o: 'JAP', fac: 'Asse' };

  // ── 5. EUROPA & URSS: FIUME/SUŠAK, RUHR + RENANIA OCCUPATE, KRISTIANIA, URSS 4 SSR + ASIA CENTRALE ──
  if (fid.startsWith('DEC0')) {
    return { ...res, o: 'SAAR', fac: 'Neutrale', name: 'Territorio del Bacino della Saar (Mandato SdN · 1920–1935)' };
  }
  if ((fid.startsWith('DEA1') || fid.startsWith('DEA5')) && res.o === 'GER') {
    return {
      ...res,
      o: 'GER',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Weimar — Ruhr / Düsseldorf / Duisburg ANCORA Occupate da FRA/BEL (Pre-Lug/Ago 1925)',
      note: '31 Dicembre 1924 (anti-anacronismo critico): nonostante il Piano Dawes, la Ruhr e Düsseldorf/Duisburg restano ancora occupate da Francia e Belgio fino a luglio–agosto 1925!',
    };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 1ª Zona Renana (Colonia) Occupata da UK/BEL' };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 3ª Zona Renana Occupata dalla Francia' };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata da Francia/Belgio' };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata dal Regno Unito (BAOR)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar (Pres. Ebert · Canc. Marx · Piano Dawes · FUORI SdN)' };
  }
  if (fid === 'HR_HIST_PRIMORJE' && res.o === 'YUG') {
    return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: "Regno SCS — Sušak, Delta & Porto Baross (Trattato di Roma 27 Gen 1924)" };
  }
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: "Regno dei Serbi, Croati e Sloveni (33 Oblast')" };
  if (fid === 'IT_FIUME' && res.o === 'ITA') {
    const note =
      "31 Dicembre 1924: con il Trattato di Roma (27 gen 1924) e il R.D.L. 22 feb 1924 n. 211 cessa lo Stato libero di Fiume (1920–1924). Fiume (Corpus Separatum a ovest della Rječina/Eneo) e il corridoio costiero occidentale (Cantrida–Preluca) entrano nella nuova Provincia del Carnaro (R.D.L. n. 213), mentre Sušak, il Delta dell'Eneo e Porto Baross passano al Regno SCS.";
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Fiume — Provincia del Carnaro (Annessione 22 Feb 1924)',
      adminEntity: "Regno d'Italia — Provincia del Carnaro (Trattato di Roma 27 Gen / R.D.L. 22 Feb 1924 n. 211–213)",
      note,
      historicalContext: note,
    };
  }
  if (fid === 'IT_CARNARO_LIBURNIA' && res.o === 'ITA') {
    const note =
      "31 Dicembre 1924: Abbazia (Opatija), Volosco, Laurana, Mattuglie, Clana e le isole di Cherso e Lussino (italiane già dal 1920 in Provincia dell'Istria) sono aggregate alla nuova Provincia del Carnaro col R.D.L. 22 feb 1924 n. 213.";
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Liburnia, Cherso e Lussino — Provincia del Carnaro (R.D.L. 22 Feb 1924)',
      adminEntity: "Regno d'Italia — Provincia del Carnaro (trasferiti dall'Istria col R.D.L. 22 Feb 1924 n. 213)",
      note,
      historicalContext: note,
    };
  }
  if (fid.startsWith('IT') && res.o === 'ITA') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: "Regno d'Italia (Annessione Fiume 27 Gen / 22 Feb · Crisi Matteotti — NO 3 Gennaio 1925!)",
    };
  }
  if (fid.startsWith('AL') && res.o === 'ALB') {
    return {
      ...res,
      o: 'ALB',
      fac: 'Neutrale',
      adminEntity: "Principato d'Albania (Ritorno Ahmet Zogu 24 Dic · ALB_1920 — Pre-Repubblica 21 Gen 1925!)",
    };
  }
  if (fid === 'NO0B2') {
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Svalbard / Spitsbergen (Trattato non ancora in vigore · 14 Ago 1925)' };
  }
  if (fid === 'NO0B1') {
    return { ...res, o: 'NOR', fac: 'Neutrale', name: 'Jan Mayen (Stazione Meteorologica Norvegese)' };
  }
  if (fid === 'GL_EIRIK_RAUDES_LAND' || fid === 'GL_SE_GREENLAND' || fid === 'GL_GREENLAND') {
    return { ...res, o: 'DEN', fac: 'Neutrale', name: 'Groenlandia (100% Sovranità Danese)' };
  }
  if (fid.startsWith('EL') && fid !== 'EL_AGIO_OROS' && fid !== 'EL421' && res.o === 'GRE') {
    return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Seconda Repubblica Ellenica (Proclamata 25 Mar / 13 Apr 1924 · GRE_1924)' };
  }
  if (fid.startsWith('EE') && res.o === 'EST') {
    return { ...res, o: 'EST', fac: 'Neutrale', adminEntity: "Repubblica d'Estonia (Fallito Golpe Comunista Tallinn 1° Dic 1924)" };
  }
  if (fid === 'SOV_ADM1_BLR_100_GOMEL') {
    return { ...res, o: 'SOV', adminEntity: "URSS — RSFS Russa (Gubernija di Gomel' · RUS_SFSR_1918 — Pre-BSSR Dic 1926)" };
  }
  if ((fid === 'SOV_ADM1_BLR_101_VITEBSK' || fid === 'SOV_ADM1_BLR_102_MOGILEV') && res.o === 'SOV') {
    return { ...res, o: 'SOV', adminEntity: 'URSS — RSS Bielorussa (1° Allargamento Mar 1924 · BLR_SSR_1919)' };
  }
  if (fid.startsWith('SOV_MASSR_') && res.o === 'SOV') {
    return { ...res, o: 'SOV', adminEntity: 'URSS — RSSA Moldava nella RSS Ucraina (Istituita 12 Ott 1924 · Capitale Balta)' };
  }
  if ((fid.startsWith('SOV_ADM1_UZB_') || fid.startsWith('SOV_ADM1_TJK_') || fid.startsWith('SOV_ADM1_TKM_')) && res.o === 'SOV') {
    return {
      ...res,
      o: 'SOV',
      adminEntity: 'URSS — Delimitazione Nazionale Asia Centrale (27 Ott 1924 · Ratifica Unionale 13 Mag 1925)',
    };
  }
  if ((fid.startsWith('SOV_ADM1_GEO_') || fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_')) && res.o === 'SOV') {
    return { ...res, o: 'SOV', adminEntity: "URSS — RSFS Transcaucasica (Rivolta d'Agosto in Georgia Repressa)" };
  }
  if ((fid.startsWith('ES') && res.o === 'SPR') || SPANISH_COLONIES.has(fid)) {
    return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna (Alfonso XIII · Primo de Rivera · Ritiro da Xauen Nov 1924)' };
  }
  if (fid.startsWith('CY') && res.o === 'UK') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Cipro — Amministrazione Britannica (Pre-Colonia della Corona Mag 1925)' };
  }

  // ── 6. MEDIO ORIENTE, AFRICA & AMERICHE ──
  if (fid === 'IQNI' && res.o === 'UK') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Mandato Britannico dell'Iraq — Mosul (Linea di Bruxelles 29 Ott 1924)" };
  }
  if (fid.startsWith('JO') && res.o === 'UK') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Emirato di Transgiordania (Pre-Annessione Ma'an e Aqaba Giu 1925 · JOR_1921)" };
  }
  if (fid.startsWith('SYR_') && res.o === 'F_SYR') {
    return { ...res, o: 'F_SYR', adminEntity: 'Mandato Francese della Siria (Pre-Grande Rivolta Siriana Lug 1925)' };
  }
  if (fid.startsWith('IRN_') && res.o === 'IRN') {
    return { ...res, o: 'IRN', adminEntity: 'Stato Imperiale di Persia (Ahmad Shah Qajar · Reza Khan Sottomette Khuzestan Nov–Dic 1924)' };
  }
  if (fid.startsWith('AF') && res.o === 'AFG') {
    return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (AFG_1921)" };
  }
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen (YEM_1923)' };
  if (fid === 'SO_OLTREGIUBA') {
    const note =
      "31 Dicembre 1924 (Jubaland / Oltre Giuba): territorio ad ovest del fiume Giuba (Chisimaio, Ras Chiambone, Bardera occ.) ANCORA amministrato dal Regno Unito come parte della Colonia del Kenya. Il Trattato anglo-italiano di cessione è stato firmato a Londra il 15 luglio 1924, ma la consegna fisica all'Italia avverrà solo il 29 giugno 1925.";
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Oltre Giuba / Jubaland (Colonia del Kenya — UK)',
      adminEntity: 'Regno Unito — Colonia e Protettorato del Kenya (Jubaland · Cessione Effettiva 29 Giu 1925)',
      note,
      historicalContext: note,
    };
  }
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    return {
      ...res,
      o: 'ITA',
      adminEntity: 'Somalia Italiana (ad est del fiume Giuba · Oltre Giuba ancora Kenya UK fino al 29 Giu 1925)',
    };
  }
  if (LIBYA_FREE_SENUSSI_1924.has(fid)) {
    return { ...res, o: 'SENUSSI', fac: 'Neutrale', name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Resistenza Senussita)' };
  }
  if (fid.startsWith('EG') && res.o === 'EGY') {
    return { ...res, o: 'EGY', adminEntity: "Regno d'Egitto (Assassinio Stack 19 Nov · Giarabub ancora Egitto)" };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale' };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (fid === 'CA_NL') return { ...res, o: 'NFLD', fac: 'Alleati', name: 'Dominion di Terranova (Labrador Conteso)' };
  if (fid === 'COL_LETICIA') return { ...res, o: 'PRU', fac: 'Neutrale', name: 'Trapezio di Leticia (Amm. Peruviana)' };
  if (fid === 'HIST_XX_DOMINICAN_REPUBLIC') {
    return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Fine Occupazione USA Set · Membro SdN 29 Set 1924)' };
  }
  if (fid === 'HIST_XX_NICARAGUA') {
    return { ...res, o: 'NIC', fac: 'Neutrale', adminEntity: 'Repubblica del Nicaragua (Guardia di Legazione USA ancora a Managua)' };
  }
  if (fid === 'HIST_XX_HAITI') return { ...res, o: 'HAI', fac: 'Neutrale', adminEntity: 'Repubblica di Haiti — Occupazione Militare USA' };
  if (fid === 'HIST_XX_CHILE') return { ...res, o: 'CHL', fac: 'Neutrale', adminEntity: 'Repubblica del Cile (Giunta Militare · Ruido de Sables Set 1924)' };
  if (fid === 'HIST_XX_BRAZIL') return { ...res, o: 'BRA', fac: 'Neutrale', adminEntity: 'Repubblica degli Stati Uniti del Brasile (Revolta Paulista Lug 1924)' };
  if (fid === 'HIST_XX_MEXICO') return { ...res, o: 'MEX', fac: 'Neutrale', adminEntity: 'Stati Uniti Messicani (Pres. Plutarco Elías Calles 1° Dic 1924)' };
  if (fid.startsWith('AU') && res.o === 'AST') return { ...res, o: 'AST', fac: 'Alleati', adminEntity: "Commonwealth d'Australia (Capitale ANCORA Melbourne)" };

  return res;
}
