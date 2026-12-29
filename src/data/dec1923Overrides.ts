/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1923 (Step 98, nuova prima tappa cronologica assoluta).
 *
 * Architettura anti-leak e ZERO unguarded startsWith():
 * - applyDec1923Overrides(feature, base0) riceve sempre lo stato base GEN 1936 (step = 0).
 */

import { ResolvedTerritory } from '../types';
import { isSaudiProvinceId, resolveSaudiProvince } from './saudiProvinces';
import { STEP_DIC_1923 } from './historySteps';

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

// Base rivoluzionaria KMT di Sun Yat-sen (rientrato a Canton nel feb 1923; NO I Congresso KMT fino a gen 1924!)
const KMT_1923_FIDS = new Set(['CHN_GUANGDONG', 'CHN_HAINAN']);

// 42 province cinesi sotto Governo Beiyang (Cao Kun / Zhili) e warlords autonomi (5 colori BEIYANG_1912)
const BEIYANG_FIDS_1923 = new Set([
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

// Repubblica Sovietica Popolare di Bukhara (BPSR — 8 province fino alla delimitazione dell'ott 1924)
const BUKHARA_1923_FIDS = new Set([
  'SOV_ADM1_UZB_157_BUKHARA_REGION',
  'SOV_ADM1_UZB_158_QASHQADARYO_REGION',
  'SOV_ADM1_UZB_152_SURXONDARYO_REGION',
  'SOV_ADM1_UZB_151_NAVOIY_REGION',
  'SOV_ADM1_TKM_163_LEBAP',
  'SOV_ADM1_TJK_167_DISTRICTS_OF_REPUBLICAN_SUBORDINATION',
  'SOV_ADM1_TJK_168_KHATLON_REGION',
  'SOV_ADM1_TJK_169_DUSHANBE',
]);

// Repubblica Socialista Sovietica di Khorezm (KhSSR — 2 province fino alla delimitazione dell'ott 1924)
const KHOREZM_1923_FIDS = new Set([
  'SOV_ADM1_UZB_150_XORAZM_REGION',
  'SOV_ADM1_TKM_162_DASOGUZ',
]);

const LIBYA_FREE_SENUSSI_1923 = new Set(['LYKF', 'LYSB', 'LYMQ', 'LYGT', 'LYWS', 'LYWD', 'LYJU']);

const NORTH_YEMEN_FIDS = new Set([
  'YEIB', 'YESA', 'YEBA', 'YETA', 'YEJA', 'YEHJ', 'YEHU',
  'YEDH', 'YESD', 'YESN', 'YEMA', 'YEMW', 'YEAM', 'YERA',
]);

// Stati messicani investiti dalla rivolta militare di Adolfo de la Huerta (dic 1923)
const MEXICO_DE_LA_HUERTA_1923 = new Set(['MX_VER', 'MX_JAL', 'MX_OAX', 'MX_TAB', 'MX_YUC']);

export function applyDec1923Overrides(feature: any, base0: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res = { ...base0 };

  // ── 1. STATO LIBERO DI FIUME (solo Corpus Separatum + corridoio Preluca–Cantrida, ~28 km²!) ──
  if (fid === 'IT_FIUME') {
    const note =
      "31 Dicembre 1923: lo Stato libero di Fiume (Fiumei Szabadállam / Freistaat Fiume / Slobodna Država Rijeka, creato dall'art. 4 del Trattato di Rapallo del 12 nov 1920 su ~28 km²: Corpus Separatum a ovest del fiume Eneo/Rječina incl. Drenova e Cosala + corridoio costiero Cantrida–Zamet–Srdoči–Preluca verso l'Istria italiana) esiste ancora formalmente de iure con il tricolore cremisi-giallo-blu (FIUME_1920; stemma aquila bicipite nera su scudo cremisi) e valuta lira italiana. Dopo il colpo di Stato fascista del 3 marzo 1922 che depose il presidente eletto Riccardo Zanella (in esilio a Kraljevica), dal 17 settembre 1923 è retto dal governatore militare italiano Gen. Gaetano Giardino. Cessazione definitiva con il Trattato di Roma (27 gen / R.D.L. 22 feb 1924 n. 211): Fiume e il corridoio all'Italia, Sušak/Delta/Porto Baross al Regno SCS.";
    return {
      ...res,
      o: 'FIUME',
      fac: 'Neutrale',
      name: 'Stato Libero di Fiume (Gov. Mil. Gen. Gaetano Giardino)',
      adminEntity: "Stato libero di Fiume / Slobodna Država Rijeka — Gov. Mil. Gen. Gaetano Giardino (17 Set 1923 – 16 Mar 1924 · Rapallo 1920)",
      note,
      historicalContext: note,
    };
  }
  // ── 1b. LIBURNIA, CLANA, CHERSO E LUSSINO (GIÀ ITALIA / PROV. DELL'ISTRIA NEL 1923 — MAI FIUME!) ──
  if (fid === 'IT_CARNARO_LIBURNIA') {
    const note =
      "31 Dicembre 1923 (anti-anacronismo critico): Abbazia (Opatija), Volosco, Laurana, Mattuglie, Clana, Rupa e le isole di Cherso (Cres), Lussino (Lošinj), Unie e Sansego NON fecero mai parte dello Stato libero di Fiume! Furono assegnate direttamente al Regno d'Italia col Trattato di Rapallo (12 nov 1920) nella Provincia dell'Istria (Pola) e passeranno alla nuova Provincia del Carnaro solo col R.D.L. 22 febbraio 1924 n. 213.";
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: "Liburnia, Clana, Cherso e Lussino (Provincia dell'Istria — ITA)",
      adminEntity: "Regno d'Italia — Provincia dell'Istria / Pola (Trattato di Rapallo 1920 · Pre-Carnaro Feb 1924)",
      note,
      historicalContext: note,
    };
  }

  // ── 2. CITTÀ DEL VATICANO (NON esiste ancora -> Questione Romana aperta!) ──
  if (fid === 'VAT_HIST') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: 'Roma — Borgo / Palazzi Vaticani (Questione Romana)',
      adminEntity: "Regno d'Italia (Pre-Patti Lateranensi 1929 — Stato del Vaticano inesistente)",
    };
  }

  // ── 3. ASIA CENTRALE: BUKHARA (BPSR) & KHOREZM (KhSSR) ANCORA SEPARATE DALL'URSS! ──
  if (BUKHARA_1923_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1923: Repubblica Sovietica Popolare di Bukhara (BPSR, presidente Fayzulla Khodzhayev), entità alleata esterna all'URSS fino alla delimitazione nazionale dell'Asia Centrale (ottobre 1924).";
    return {
      ...res,
      o: 'BUKHARA',
      fac: 'Comintern',
      adminEntity: 'Repubblica Sovietica Popolare di Bukhara (BPSR · BUKHARA_1921)',
      note,
      historicalContext: note,
    };
  }
  if (KHOREZM_1923_FIDS.has(fid)) {
    const note =
      "31 Dicembre 1923: Repubblica Socialista Sovietica di Khorezm (KhSSR, elevata a RSS nell'ottobre 1923), ancora separata dall'URSS fino alla delimitazione nazionale dell'ottobre 1924.";
    return {
      ...res,
      o: 'KHOREZM',
      fac: 'Comintern',
      adminEntity: 'Repubblica Socialista Sovietica di Khorezm (KhSSR · KHOREZM_1923)',
      note,
      historicalContext: note,
    };
  }

  // ── 4. PENISOLA ARABICA: HEJAZ INTATTO (SA02, SA03, SA07), ASIR (SA09, SA14), NEJD (SAU) ──
  if (isSaudiProvinceId(fid)) {
    return resolveSaudiProvince(feature, STEP_DIC_1923, res);
  }

  // ── 5. OLTRE GIUBA / JUBALAND (ANCORA KENYA BRITANNICO — pre-trattato 15 lug 1924!) ──
  if (fid === 'SO_OLTREGIUBA') {
    const note =
      "31 Dicembre 1923 (Jubaland / Oltre Giuba): territorio ad ovest del fiume Giuba (Chisimaio, Ras Chiambone, Bardera occ.) pienamente parte della Colonia e Protettorato del Kenya (Regno Unito). Il trattato anglo-italiano sarà firmato solo il 15 luglio 1924 (consegna fisica 29 giu 1925).";
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Oltre Giuba / Jubaland (Colonia del Kenya — UK)',
      adminEntity: 'Regno Unito — Colonia e Protettorato del Kenya (Jubaland · Pre-Trattato Lug 1924)',
      note,
      historicalContext: note,
    };
  }

  // ── 6. CINA 1923: CANTON KMT (2 prov.) vs BEIYANG / CAO KUN (42 prov.) ──
  if (KMT_1923_FIDS.has(fid)) {
    return {
      ...res,
      o: 'CHI',
      fac: 'Neutrale',
      adminEntity: 'Base Rivoluzionaria KMT di Canton (Sun Yat-sen rientrato Feb 1923 · Manifesto Sun–Joffe — NO I Congresso KMT!)',
    };
  }
  if (BEIYANG_FIDS_1923.has(fid)) {
    return {
      ...res,
      o: 'BEIYANG',
      fac: 'Neutrale',
      adminEntity: 'Repubblica di Cina — Governo Beiyang / Cricca Zhili (Pres. Cao Kun Ott 1923 · Zhang Zuolin in Manciuria · BEIYANG_1912)',
    };
  }
  if (fid === 'CHN_XINJIANG' || fid.startsWith('CHN_XINJIANG')) {
    return { ...res, o: 'XIN', fac: 'Neutrale', adminEntity: 'Xinjiang (Gov. Yang Zengxin — Bandiera a Cinque Colori)' };
  }

  // ── 7. SAKHALIN SETTENTRIONALE (ANCORA OCCUPATA DAL GIAPPONE fino a mag 1925!) ──
  if (fid === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
    const note =
      "31 Dicembre 1923: metà settentrionale dell'isola di Sakhalin ancora occupata militarmente dall'Impero del Giappone (evacuata solo il 15 maggio 1925).";
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      name: 'Sakhalin Settentrionale (Occupazione Giapponese)',
      adminEntity: 'Impero del Giappone — Occupazione Militare di Sakhalin Nord (Pre-Mag 1925)',
      note,
      historicalContext: note,
    };
  }

  // ── 8. TERRITORIO DI MEMEL / KLAIPĖDA (Lituania, rivolta gen / riconoscimento feb 1923!) ──
  if (fid === 'MEMEL_HIST_TERRITORY') {
    const note =
      "31 Dicembre 1923: dopo la rivolta del 10–15 gennaio 1923 e il riconoscimento della Conferenza degli Ambasciatori (febbraio 1923), il Territorio di Memel (Klaipėda) appartiene alla Repubblica di Lituania (Convenzione di Memel firmata solo l'8 mag 1924).";
    return {
      ...res,
      o: 'LIT',
      fac: 'Neutrale',
      name: 'Territorio di Memel / Klaipėda (Lituania)',
      adminEntity: 'Repubblica di Lituania — Territorio di Memel / Klaipėda (Feb 1923)',
      note,
      historicalContext: note,
    };
  }

  // ── 9. SAAR (Mandato SdN), LETICIA (PRU), TERRANOVA (Dominion UK), RIF ──
  if (fid.startsWith('DEC0')) {
    return { ...res, o: 'SAAR', fac: 'Neutrale', adminEntity: 'Territorio del Bacino della Saar (Mandato SdN · SAAR_1920)' };
  }
  if (fid === 'COL_LETICIA') {
    return { ...res, o: 'PRU', fac: 'Neutrale', adminEntity: 'Trapezio di Leticia — Amministrazione Peruviana (Pre-Salomón–Lozano)' };
  }
  if (fid === 'CA_NL') {
    return { ...res, o: 'NFLD', fac: 'Alleati', adminEntity: 'Dominion di Terranova (Labrador Interno ancora Conteso)' };
  }
  if (fid === 'ES_RIF') {
    return {
      ...res,
      o: 'RIF',
      fac: 'Neutrale',
      name: 'Repubblica del Rif (Abd el-Krim)',
      adminEntity: 'Repubblica Confederata del Rif (Montagne Centrali · Spagna tiene Xauen fino a Nov 1924!)',
    };
  }

  // ── 10. GERMANIA (WEIMAR): RUHR (11 Gen 1923), DÜSSELDORF & 3 ZONE RENANE OCCUPATE ──
  if ((fid.startsWith('DEA1') || fid.startsWith('DEA5')) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — Bacino della Ruhr / Düsseldorf Occupato da Francia e Belgio (11 Gen 1923)' };
  }
  if (fid.startsWith('DEA2') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 1ª Zona Renana Occupata da Regno Unito/Belgio (Colonia)' };
  }
  if (RHINELAND_ZONE2_FRENCH_PREFIXES.some((p) => fid.startsWith(p)) && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata da Francia/Belgio' };
  }
  if (fid === 'DE714' && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 2ª Zona Renana Occupata dal Regno Unito (BAOR)' };
  }
  if (fid.startsWith('DEB3') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar — 3ª Zona Renana Occupata da Francia (Magonza/Palatinato)' };
  }
  if ((fid.startsWith('DE') || fid.startsWith('PL')) && !fid.startsWith('DEC0') && res.o === 'GER') {
    return { ...res, o: 'GER', fac: 'Neutrale', adminEntity: 'Repubblica di Weimar (Pres. Ebert · Canc. Marx · Rentenmark · FUORI SdN · NO Piano Dawes!)' };
  }

  // ── 11. URSS PRE-COSTITUZIONE (Lenin vivo, Pietrogrado, RSSB ridotta, NO MASSR, Asia Ctr RSFSR!) ──
  if (res.o === 'SOV') {
    if (fid === 'SOV_ADM1_BLR_100_GOMEL' || fid === 'SOV_ADM1_BLR_101_VITEBSK' || fid === 'SOV_ADM1_BLR_102_MOGILEV') {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: "URSS — RSFS Russa (Pre-1° Allargamento RSS Bielorussa Mar 1924 · RUS_SFSR_1918)" };
    }
    if (fid === 'SOV_ADM1_BLR_103_MINSK' || fid === 'SOV_BYAHOML_BSSR') {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSS Bielorussa (Perimetro Ridotto Pre-1924 · Minsk)' };
    }
    if (fid === 'SOV_MASSR_310_TRANSNISTRIA') {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSS Ucraina / Podolia-Odessa (Pre-RSSA Moldava Ott 1924 · Charkov)' };
    }
    if (fid.startsWith('SOV_ADM1_UZB_') || fid.startsWith('SOV_ADM1_TKM_') || fid.startsWith('SOV_ADM1_TJK_') || fid.startsWith('SOV_ADM1_KGZ_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSFS Russa / RSSA del Turkestan (Pre-Delimitazione Ott 1924 · RUS_SFSR_1918)' };
    }
    if (fid.startsWith('SOV_ADM1_KAZ_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSFS Russa / RSSA Kirghisa (Kazakistan · RUS_SFSR_1918)' };
    }
    if (fid.startsWith('SOV_ADM1_UKR_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSS Ucraina (Capitale Charkov · UKR_SSR_1919)' };
    }
    if (fid.startsWith('SOV_ADM1_ARM_') || fid.startsWith('SOV_ADM1_AZE_') || fid.startsWith('SOV_ADM1_GEO_')) {
      return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSFS Transcaucasica (1922–1936)' };
    }
    return { ...res, o: 'SOV', fac: 'Comintern', adminEntity: 'URSS — RSFS Russa (Lenin Vivo · Pietrogrado · Pre-Costituzione 31 Gen 1924 · SOV_1923)' };
  }

  // ── 12. DODECANESO (Occ. Militare ITA), MOSUL (Contesa TUR), RHODESIA MERIDIONALE, NEPAL ──
  if (fid === 'EL421') {
    return { ...res, o: 'ITA', fac: 'Asse', adminEntity: 'Isole Italiane dell’Egeo (Occupazione Militare — Cessione de jure Ago 1924)' };
  }
  if (fid === 'IQNI') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: "Regno d'Iraq — Vilayet di Mosul (Mandato UK · Conteso dalla Turchia · Pre-Linea di Bruxelles Ott 1924)" };
  }
  if (fid === 'HIST_XX_SOUTHERN_RHODESIA') {
    return { ...res, o: 'UK', fac: 'Alleati', adminEntity: 'Colonia Autogovernata della Rhodesia Meridionale (dal 1° Ott 1923 · Pre-Bandiera SRHOD_1924)' };
  }
  if (fid === 'HIST_XX_NEPAL') {
    return { ...res, o: 'NEP', fac: 'Neutrale', adminEntity: 'Regno del Nepal (Indipendenza Riconosciuta da UK — Trattato 21 Dic 1923)' };
  }

  // ── 13. MESSICO: RIVOLTA MILITARE DI ADOLFO DE LA HUERTA (DIC 1923) ──
  if (MEXICO_DE_LA_HUERTA_1923.has(fid) && res.o === 'MEX') {
    return {
      ...res,
      o: 'MEX',
      fac: 'Neutrale',
      adminEntity: 'Stati Uniti Messicani — Settore della Rivolta di Adolfo de la Huerta (Dic 1923 vs Obregón)',
    };
  }

  // ── 14. AFRICA / MEDIO ORIENTE: SOMALIA, LIBIA, ETIOPIA, EGITTO, YEMEN, PERSIA, AFG, SPAGNA ──
  if (fid === 'HIST_XX_ITALIAN_SOMALILAND' || fid === 'SO_PUNTLAND') {
    return { ...res, o: 'ITA', adminEntity: 'Somalia Italiana (ad est del fiume Giuba · Oltre Giuba ancora Kenya UK)' };
  }
  if (LIBYA_FREE_SENUSSI_1923.has(fid)) {
    return {
      ...res,
      o: 'SENUSSI',
      fac: 'Neutrale',
      name: fid === 'LYKF' ? 'Oasi di Kufra (Senussia)' : fid === 'LYJU' ? 'Giofra / Zella (Libera)' : 'Fezzan Libero (Resistenza Senussita)',
    };
  }
  if (ETH_SOVEREIGN_FIDS.has(fid)) return { ...res, o: 'ETH', fac: 'Neutrale', adminEntity: "Impero d'Etiopia (Ammesso nella SdN il 28 Set 1923)" };
  if (fid === 'ETAF_AUSSA') return { ...res, o: 'AUSSA' };
  if (NORTH_YEMEN_FIDS.has(fid)) return { ...res, o: 'YEM', adminEntity: 'Regno Mutawakkilita dello Yemen (YEM_1923)' };
  if (fid.startsWith('EG') && res.o === 'EGY') return { ...res, o: 'EGY', adminEntity: "Regno d'Egitto (Giarabub ancora Egitto)" };
  if (fid.startsWith('IRN_') && res.o === 'IRN') return { ...res, o: 'IRN', adminEntity: "Persia Qajar (Reza Khan PM Ott 1923 · Sheikh Khaz'al autonomo in Khuzestan)" };
  if (fid.startsWith('AF') && res.o === 'AFG') return { ...res, o: 'AFG', fac: 'Neutrale', adminEntity: "Emirato dell'Afghanistan (AFG_1921)" };
  if (fid === 'HR_HIST_PRIMORJE' && res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: "Regno SCS (Sušak — Confine pre-Trattato di Roma 1924)" };
  if (res.o === 'YUG') return { ...res, o: 'YUG', fac: 'Neutrale', adminEntity: "Regno dei Serbi, Croati e Sloveni (33 Oblast')" };
  if (SPANISH_COLONIES.has(fid)) return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Possedimenti Coloniali (Primo de Rivera 13 Set 1923)' };
  if (res.o === 'SPR') return { ...res, o: 'SPR', fac: 'Neutrale', adminEntity: 'Regno di Spagna — Directorio Militar (Gen. Miguel Primo de Rivera · 13 Set 1923 · SPR_1785)' };
  if (fid.startsWith('AL') && res.o === 'ALB') return { ...res, o: 'ALB', fac: 'Neutrale', adminEntity: "Principato d'Albania (ALB_1920 — Pre-Fan Noli Giu 1924)" };
  if (fid.startsWith('IT') && res.o === 'ITA') return { ...res, o: 'ITA', adminEntity: "Regno d'Italia (MVSN & Legge Acerbo · Corfù Evacuata 27 Set — NO Matteotti!)" };
  if (fid.startsWith('TR') && res.o === 'TUR') return { ...res, o: 'TUR', fac: 'Neutrale', adminEntity: 'Repubblica di Turchia (29 Ott 1923 · Ankara · Califfato ancora Esistente!)' };
  if (fid.startsWith('EL') && res.o === 'GRE') return { ...res, o: 'GRE', fac: 'Neutrale', adminEntity: 'Regno di Grecia (Reggenza Kountouriotis Dic 1923 · GRE_1863)' };
  if (fid.startsWith('NO') && res.o === 'NOR') return { ...res, o: 'NOR', fac: 'Neutrale', adminEntity: 'Regno di Norvegia (Capitale ancora Kristiania · Pre-Svalbard 1925)' };
  if (res.o === 'DOM') return { ...res, o: 'DOM', fac: 'Neutrale', adminEntity: 'Repubblica Dominicana (Occupazione Militare USA Attiva · FUORI SdN fino a Set 1924!)' };

  return res;
}
