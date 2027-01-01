/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1937 (Step 78 intercalato).
 *
 * Architettura anti-leak:
 * - applyDec1937Overrides(feature, base77) riceve sempre lo stato consolidato di DIC 1936 (step = 77)
 *   ed applica esclusivamente le evoluzioni storiche dal 1° gennaio al 31 dicembre 1937.
 * - ZERO regole post-1937 (1938–1999) possono mai scattare su step === 78.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const CHINA_1937_OVERRIDES: Record<
  string,
  { o: string; fac: ResolvedTerritory['fac']; name: string; adminEntity: string; note: string }
> = {
  CHN_BEIJING: {
    o: 'CHI_PROV',
    fac: 'Asse',
    name: 'Beiping / Pechino — Governo Provvisorio della Repubblica di Cina (14 Dic 1937)',
    adminEntity: 'Governo Provvisorio della Repubblica di Cina (Wang Kemin · Fantoccio JAP · CHI_PROV_1937)',
    note: 'Dopo l’Incidente del Ponte Marco Polo (Lugouqiao, 7 luglio 1937), Beiping cade il 29 luglio. Il 14 dicembre 1937 vi si insedia il Governo Provvisorio della Repubblica di Cina presieduto da Wang Kemin sotto tutela militare giapponese, con la storica bandiera a Cinque Colori (CHI_PROV_1937).',
  },
  CHN_TIANJIN: {
    o: 'CHI_PROV',
    fac: 'Asse',
    name: 'Tianjin — Occupazione Giapponese & Governo Provvisorio (14 Dic 1937)',
    adminEntity: 'Governo Provvisorio della Repubblica di Cina (Wang Kemin · Fantoccio JAP · CHI_PROV_1937)',
    note: 'Tianjin cade in mano giapponese il 30 luglio 1937 dopo duri combattimenti urbani e bombardamenti. Dal 14 dicembre rientra nella giurisdizione nominale del Governo Provvisorio filo-nipponico di Pechino (bandiera a Cinque Colori).',
  },
  CHN_HEBEI: {
    o: 'CHI_PROV',
    fac: 'Asse',
    name: 'Hebei — Occupazione Giapponese & Governo Provvisorio (31 Dic 1937)',
    adminEntity: 'Governo Provvisorio della Repubblica di Cina (Pechino · Fantoccio JAP · CHI_PROV_1937)',
    note: 'L’offensiva lungo la ferrovia Pechino–Hankou porta alla caduta di Baoding (settembre) e Shijiazhuang (ottobre 1937). Al 31 dicembre lo Hebei è sotto l’orbita del Governo Provvisorio di Pechino (14 dic), mentre nelle aree rurali occidentali operano nuclei partigiani della base Jin-Cha-Ji.',
  },
  CHN_INNER_MONGOLIA: {
    o: 'MEJ',
    fac: 'Asse',
    name: 'Mongolia Interna (Chahar & Suiyuan) — Comitato Unito del Mengjiang (22 Nov 1937)',
    adminEntity: 'Comitato Unito del Mengjiang (Principe Demchugdongrub · Kalgan · MEJ_1936)',
    note: 'Dopo la conquista nipponica di Kalgan (agosto), Hohhot e Baotou (ottobre), il 22 novembre 1937 nasce a Kalgan il Comitato Unito del Mengjiang guidato dal principe Demchugdongrub (De Wang). Anti-anacronismo: usa ancora la bandiera transitoria MEJ_1936 (non la bandiera a 7 strisce adottata nel settembre 1939).',
  },
  CHN_SHANXI: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Shanxi (Taiyuan) — Occupazione Giapponese (8 Nov 1937)',
    adminEntity: 'Impero del Giappone — Zona d’Operazioni Cina del Nord (Shanxi)',
    note: 'Nonostante la difesa di Pingxingguan (settembre) e Xinkou, il capoluogo Taiyuan cade l’8 novembre 1937. Il controllo giapponese si concentra lungo le ferrovie e le città principali; sulle montagne e nelle campagne persiste un’intensa resistenza KMT, dell’8ª Armata della Strada (PCC) e della base Jin-Cha-Ji.',
  },
  CHN_SHANDONG: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Shandong (Jinan · 27 Dic 1937 — Qingdao Ancora Cinese)',
    adminEntity: 'Impero del Giappone — Avanzata dello Shandong (Jinan & Tai’an)',
    note: 'A fine dicembre 1937 l’armata giapponese supera il Fiume Giallo e conquista Jinan (27 dicembre) e Tai’an. Anti-anacronismo critico: la città portuale di Qingdao resta ancora sotto controllo cinese al 31 dicembre 1937 (cadrà solo il 10 gennaio 1938).',
  },
  CHN_SHANGHAI: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Shanghai — Occupazione Giapponese (Concessioni Estere Neutrali)',
    adminEntity: 'Impero del Giappone — Zona Occupata di Shanghai (“Isola Solitaria” neutrale)',
    note: 'Dopo la logorante Battaglia di Shanghai (13 agosto – 9/12 novembre 1937), i quartieri cinesi passano sotto occupazione imperiale nipponica. La Concessione Internazionale e la Concessione Francese restano enclavi neutrali (“Isola Solitaria”) fino al dicembre 1941.',
  },
  CHN_JIANGSU: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Jiangsu (Nanchino — 13 Dic 1937 · Massacro in Corso)',
    adminEntity: 'Impero del Giappone — Armata della Cina Centrale (Occupazione Diretta · Pre-Mar 1938)',
    note: 'Dopo la caduta di Suzhou e Wuxi, il 13 dicembre 1937 l’esercito imperiale giapponese espugna Nanchino, capitale nazionalista; al 31 dicembre il Massacro di Nanchino è ancora in corso. Anti-anacronismo: NON esistono ancora il Governo Riformato (marzo 1938) né il regime di Wang Jingwei (marzo 1940).',
  },
  CHN_ZHEJIANG: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Zhejiang Settentrionale (Hangzhou — 24 Dic 1937)',
    adminEntity: 'Impero del Giappone — Avanzata su Hangzhou (Zhejiang settentrionale)',
    note: 'Il 24 dicembre 1937 le truppe giapponesi occupano Hangzhou e la fascia settentrionale dello Zhejiang; il settore centro-meridionale della provincia resta ancora sotto controllo della Repubblica di Cina (CHI).',
  },
  CHN_SHAANXI: {
    o: 'CCP_CHI',
    fac: 'Comintern',
    name: "Shaanxi — Base di Yan'an (Regione di Frontiera Shaan-Gan-Ning · Gen 1937)",
    adminEntity: "Partito Comunista Cinese — QG Yan'an & 8ª Armata della Strada (Secondo Fronte Unito)",
    note: "Nel gennaio 1937 il quartier generale del PCC si trasferisce da Bao'an a Yan'an (Regione di Frontiera Shaan-Gan-Ning). Con gli accordi del 22–23 settembre 1937 si forma il Secondo Fronte Unito KMT–PCC contro il Giappone: le truppe comuniste sono riorganizzate come 8ª Armata della Strada e Nuova 4ª Armata.",
  },
  CHN_HUBEI: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Hubei (Wuhan) — Sede Operativa del Governo Nazionalista KMT',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (QG Operativo Wuhan · Pre-Ott 1938)',
    note: 'Dopo l’evacuazione di Nanchino (novembre–dicembre 1937), il Generalissimo Chiang Kai-shek e gli apparati militari-governativi del KMT si concentrano provvisoriamente a Wuhan (triplice città di Wuchang, Hankou e Hanyang). Anti-anacronismo: Wuhan cadrà solo nell’ottobre 1938.',
  },
  CHN_CHONGQING: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Chongqing — Capitale Provvisoria Designata (20 Nov 1937)',
    adminEntity: 'Repubblica di Cina — Capitale Provvisoria Designata (Chiang Kai-shek · 20 Nov 1937)',
    note: 'Il 20 novembre 1937, con la minaccia imminente su Nanchino, il Governo Nazionalista dichiara formalmente Chongqing capitale provvisoria di guerra mentre la direzione operativa delle operazioni resta ancora basata a Wuhan.',
  },
  CHN_SICHUAN: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Sichuan — Retrovia Strategica della Repubblica di Cina',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (Retrovia Chongqing / Sichuan)',
    note: 'Il bacino del Sichuan funge da retrovia industriale, demografica e logistica della resistenza nazionalista cinese dopo la designazione di Chongqing a capitale provvisoria (20 novembre 1937).',
  },
  CHN_GUANGDONG: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Guangdong (Canton) — Repubblica di Cina (Cade solo Ott 1938)',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (Porto di Canton ancora libero)',
    note: 'Al 31 dicembre 1937 Canton (Guangzhou) e la costa del Guangdong restano sotto pieno controllo cinese, assicurando un corridoio vitale di rifornimenti via Hong Kong (anti-anacronismo: cadranno solo nell’ottobre 1938).',
  },
};

const SPAIN_1937_OVERRIDES: Record<
  string,
  { o: string; fac: ResolvedTerritory['fac']; name: string; adminEntity: string; note: string }
> = {
  ES617: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Málaga — Bando Nacional (8 Feb 1937)',
    adminEntity: 'Bando Nacional — Franco (FET y de las JONS · Burgos · SPA_1936 senza Aquila)',
    note: 'Conquistata l’8 febbraio 1937 dalle forze nazionaliste e dal Corpo Truppe Volontarie (CTV) italiano dopo l’esodo civile sulla strada costiera verso Almería (“La Desbandá”). Bandiera bicolore transitoria SPA_1936 senza Aquila di San Giovanni.',
  },
  ES213: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Vizcaya / Bilbao — Bando Nacional (19 Giu 1937 · Fine Euzkadi)',
    adminEntity: 'Bando Nacional — Franco (Burgos · Fine Governo Autonomo di Euzkadi)',
    note: 'Dopo il bombardamento di Guernica (26 aprile 1937) e la rottura del Cinturón de Hierro, Bilbao cade il 19 giugno 1937: cessa sul terreno il Governo Autonomo di Euzkadi (rimossa la co-bandiera Ikurriña EUS_1936). Bandiera SPA_1936 senza Aquila.',
  },
  ES130: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Santander — Bando Nacional (26 Ago 1937)',
    adminEntity: 'Bando Nacional — Franco (Burgos · Crollo del Frente Norte)',
    note: 'Caduta il 26 agosto 1937 nell’offensiva nazionalista-italiana in Cantabria (resa dei reparti baschi a Santoña). Bandiera bicolore SPA_1936 senza Aquila di San Giovanni.',
  },
  ES120: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Asturias (Gijón & Avilés) — Bando Nacional (21 Ott 1937 · Fine Frente Norte)',
    adminEntity: 'Bando Nacional — Franco (Burgos · Liquidazione Integrale Frente Norte)',
    note: 'Con la caduta di Gijón e Avilés il 21 ottobre 1937 cessa interamente il Frente Norte repubblicano e viene sbloccata Oviedo. Il Bando Nacional controlla ~60–65% della Spagna, ma usa ancora la bandiera SPA_1936 (Aquila solo dal 2 feb 1938).',
  },
  ES242: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Teruel — Battaglia Urbana in Corso (Sacche SPA Assediate · 31 Dic 1937)',
    adminEntity: 'Bando Nacional / Settore Contestato — Offensiva Invernale Repubblicana (15–31 Dic 1937)',
    note: 'Il 15 dicembre 1937 l’Ejército Popular repubblicano accerchia Teruel e vi penetra il 21–22 dicembre. Anti-anacronismo critico: al 31 dicembre 1937 la battaglia urbana è ancora in corso e le ultime sacche nazionaliste nel centro cittadino resistono assediate (si arrenderanno solo il 7–8 gennaio 1938; riconquista SPA il 22 febbraio 1938).',
  },
  ES412: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Burgos — Sede Politica Bando Nacional (FET y de las JONS · 19 Apr 1937)',
    adminEntity: 'Bando Nacional — Francisco Franco (Decreto di Unificazione 19 Apr 1937 · SPA_1936)',
    note: 'Con il Decreto di Unificazione del 19 aprile 1937 Franco fonde Falange e carlisti nel partito unico FET y de las JONS. Anti-anacronismo: al 31 dicembre 1937 resta in vigore il bicolore SPA_1936 senza Aquila di San Giovanni (introdotta il 2 feb 1938).',
  },
  ES511: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Barcelona — Nuova Capitale della Repubblica (31 Ott 1937)',
    adminEntity: 'Seconda Repubblica Spagnola (Governo Juan Negrín · Capitale a Barcellona dal 31 Ott 1937)',
    note: 'Dopo gli Hechos de Mayo (3–8 maggio 1937) e la sostituzione di Largo Caballero con Juan Negrín (17 maggio), il governo repubblicano si trasferisce da Valencia a Barcellona il 31 ottobre 1937.',
  },
  ES523: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Valencia — Seconda Repubblica (Ex Capitale fino al 31 Ott 1937)',
    adminEntity: 'Seconda Repubblica Spagnola (Levante · Governo Negrín a Barcellona)',
    note: 'Capitale provvisoria della Repubblica dal 6 novembre 1936 al 31 ottobre 1937, quando la sede governativa è spostata a Barcellona.',
  },
  ES300: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Madrid — Repubblica Spagnola (Fronti di Jarama, Guadalajara & Brunete)',
    adminEntity: 'Seconda Repubblica Spagnola (Junta de Defensa · Fronte del Centro)',
    note: 'Nel 1937 la Repubblica difende gli accessi a Madrid respingendo le offensive su Jarama (febbraio) e Guadalajara (marzo) e lanciando la controffensiva di Brunete (luglio). Madrid resta saldamente repubblicana al 31 dicembre 1937.',
  },
  ES533: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Menorca (Baleari) — Repubblica Spagnola (31 Dic 1937)',
    adminEntity: 'Seconda Repubblica Spagnola (Base Navale di Mahón)',
    note: 'Unica isola delle Baleari rimasta sotto controllo della Repubblica Spagnola al 31 dicembre 1937.',
  },
};

const AOI_1937_NOTES: Record<string, { gov: string; cap: string; note: string }> = {
  ETAA: {
    gov: 'Governatorato di Addis Abeba (AOI)',
    cap: 'Addis Abeba',
    note: 'Dopo l’attentato al Viceré Graziani (19 febbraio 1937) e la sanguinosa repressione di Yekatit 12, nel novembre 1937 Amedeo di Savoia-Aosta subentra come Viceré d’Etiopia. Anti-anacronismo critico: resta Governatorato di Addis Abeba (diventa Governatorato dello Scioa solo nel novembre 1938).',
  },
  ETOR: {
    gov: 'Governatorato di Addis Abeba / Galla e Sidama (AOI)',
    cap: 'Addis Abeba',
    note: 'Altopiani centrali sotto sovranità italiana (ancora Addis Abeba, non Scioa fino al novembre 1938). Persistente attività partigiana Arbegnoch nelle zone montuose interne.',
  },
  ETSI: {
    gov: 'Governatorato dei Galla e Sidama (AOI · Sidamo)',
    cap: 'Gimma',
    note: 'Dopo l’ultima resistenza nel Sidamo, il leader patriota Ras Desta Damtew viene catturato e fucilato dagli italiani il 24 febbraio 1937.',
  },
};

/**
 * Evoluzione completa 1° Gennaio – 31 Dicembre 1937 (Step 78 intercalato).
 * Parte sempre dallo stato consolidato di DIC 1936 (base77).
 */
export function applyDec1937Overrides(feature: any, base77: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res: ResolvedTerritory = { ...base77 };

  // 1. CINA & MONGOLIA INTERNA — Seconda Guerra Sino-Giapponese (7 Lug – 31 Dic 1937)
  if (CHINA_1937_OVERRIDES[fid]) {
    const info = CHINA_1937_OVERRIDES[fid];
    return {
      ...res,
      o: info.o,
      fac: info.fac,
      name: info.name,
      adminEntity: info.adminEntity,
      note: info.note,
    };
  }

  // 2. SPAGNA — Guerra Civile Spagnola (1 Gen – 31 Dic 1937)
  if (SPAIN_1937_OVERRIDES[fid]) {
    const info = SPAIN_1937_OVERRIDES[fid];
    return {
      ...res,
      o: info.o,
      fac: info.fac,
      name: info.name,
      adminEntity: info.adminEntity,
      note: info.note,
    };
  }

  // 3. BIRMANIA BRITANNICA — Separata dall'India Britannica (1° Aprile 1937)
  if (fid.startsWith('MM_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Impero Britannico — Birmania Britannica (Colonia della Corona · 1° Apr 1937 · Rangoon)',
      note: 'In attuazione del Government of India Act 1935, il 1° aprile 1937 la Birmania viene separata definitivamente dall’India Britannica (RAJ) e costituita in Colonia della Corona del Regno Unito con capitale Rangoon (Blue Ensign col pavone BUR_1939).',
    };
  }

  // 4. COLONIA & PROTETTORATO DI ADEN — Separata dall'India Britannica (1° Aprile 1937)
  if (fid === 'YEAD' || fid === 'HB_ADEN') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      adminEntity: 'Impero Britannico — Colonia della Corona & Protettorato di Aden (Separata dal Raj · 1° Apr 1937)',
      note: 'In attuazione del Government of India Act 1935, il 1° aprile 1937 Aden viene separata definitivamente dall’India Britannica (RAJ) e costituita in Colonia della Corona distinta con l’adiacente Protettorato di Aden (co-bandiera ADEN_1937).',
    };
  }

  // 5. INDIA BRITANNICA — Autonomia Provinciale (1° Aprile 1937)
  if (fid === 'IN_DEL') {
    return {
      ...res,
      o: 'RAJ',
      fac: 'Alleati',
      note: '1° Aprile 1937: entra in vigore l’autonomia provinciale del Government of India Act 1935. Nella stessa data Birmania Britannica e Aden vengono definitivamente separate dal Raj come distinte Colonie della Corona britanniche.',
    };
  }

  // 6. IRLANDA — Éire / Costituzione Bunreacht na hÉireann (29 Dicembre 1937)
  if (fid.startsWith('IE')) {
    return {
      ...res,
      o: 'IRE',
      fac: 'Neutrale',
      adminEntity: 'Éire / Irlanda (Bunreacht na hÉireann · 29 Dic 1937 · Presidenza Vacante)',
      note: 'Dopo il referendum del 1° luglio 1937, il 29 dicembre entra in vigore la nuova Costituzione Bunreacht na hÉireann (Éamon de Valera), sostituendo lo Stato Libero con lo Stato sovrano denominato Éire. Anti-anacronismo: la carica di Presidente resta vacante fino all’insediamento di Douglas Hyde (25 giugno 1938); associazione esterna al Commonwealth fino alla Repubblica del 1949.',
    };
  }

  // 7. SANGIACCATO DI ALESSANDRETTA / FUTURO HATAY (Statuto Autonomo SdN · 29 Nov 1937)
  if (fid === 'TR631') {
    return {
      ...res,
      o: 'F_SYR',
      fac: 'Alleati',
      name: 'Sangiaccato Autonomo di Alessandretta (Statuto SdN · 29 Nov 1937)',
      adminEntity: 'Mandato Francese di Siria — Sangiaccato Autonomo di Alessandretta (Pre-Stato di Hatay Set 1938)',
      note: 'Il 29 maggio / 29 novembre 1937 entra in vigore lo Statuto della Società delle Nazioni che trasforma il Sangiaccato di Alessandretta in entità autonoma distinta con garanzia franco-turca, ancora sotto formale sovranità esterna del Mandato Francese di Siria (F_SYR). Anti-anacronismo: lo Stato di Hatay nascerà solo nel settembre 1938 (annessione turca nel giugno 1939).',
    };
  }

  // 8. PALESTINA — Piano Peel (7 Luglio 1937) & Recrudescenza Rivolta Araba
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      note: '7 Luglio 1937: la Commissione Peel pubblica il piano di spartizione della Palestina mandataria in Stati arabo ed ebraico con corridoio britannico Gerusalemme–Giaffa (mai attuato). In autunno la Grande Rivolta Araba si riaccende dopo l’assassinio del commissario Lewis Andrews a Nazaret (26 set) e la messa al bando dell’Alto Comitato Arabo.',
    };
  }

  // 9. AOI — Yekatit 12, Ras Desta Damtew, Amedeo d'Aosta (Addis Abeba non Scioa!)
  if (AOI_1937_NOTES[fid]) {
    const info = AOI_1937_NOTES[fid];
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name: `${info.gov} — Capoluogo ${info.cap}`,
      adminEntity: `Impero d'Italia — ${info.gov} (AOI · Viceré Amedeo d'Aosta dal Nov 1937)`,
      note: `31 Dicembre 1937 (AOI): ${info.note}`,
    };
  }

  // 10. EGITTO — Montreux Capitolazioni (8 Mag), SdN (26 Mag) & Pieni Poteri Re Faruq I (29 Lug)
  if (fid.startsWith('EG')) {
    const isSuez = fid === 'EGPTS' || fid === 'EGIS' || fid === 'EGSUZ';
    return {
      ...res,
      o: 'EGY',
      note: isSuez
        ? '31 Dicembre 1937: Zona Militare Britannica del Canale di Suez (Trattato Anglo-Egiziano 1936). Nel 1937 l’Egitto abolisce le Capitolazioni (Montreux, 8 mag), entra nella Società delle Nazioni (26 mag) e Re Faruq I assume pieni poteri (29 lug).'
        : '31 Dicembre 1937: Regno d’Egitto pienamente sovrano. Convenzione di Montreux sull’abolizione delle Capitolazioni (8 maggio 1937), ammissione alla Società delle Nazioni (26 maggio 1937) e maggiore età con pieni poteri di Re Faruq I (29 luglio 1937).',
    };
  }

  // 11. URSS — Costituzioni 1937 delle 5 RSS (ARM, AZE, GEO, KAZ, KGZ) & Grande Terrore
  if (
    fid.startsWith('SOV_ADM1_ARM_') ||
    fid.startsWith('SOV_ADM1_AZE_') ||
    fid.startsWith('SOV_ADM1_GEO_') ||
    fid.startsWith('SOV_ADM1_KAZ_') ||
    fid.startsWith('SOV_ADM1_KGZ_')
  ) {
    const ssrName = fid.startsWith('SOV_ADM1_ARM_')
      ? 'RSS Armena (Costituzione 23 Mar 1937 · ARM_SSR_1937)'
      : fid.startsWith('SOV_ADM1_AZE_')
        ? 'RSS Azera (Costituzione 14 Mar 1937 · AZE_SSR_1937)'
        : fid.startsWith('SOV_ADM1_GEO_')
          ? 'RSS Georgiana (Costituzione 13 Feb 1937 · GEO_SSR_1937)'
          : fid.startsWith('SOV_ADM1_KAZ_')
            ? 'RSS Kazaka (Costituzione 26 Mar 1937 · KAZ_SSR_1937)'
            : 'RSS Kirghisa (Costituzione 23 Mar 1937 · KGZ_SSR_1937)';
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      adminEntity: `URSS — ${ssrName}`,
      note: `31 Dicembre 1937: una delle 11 repubbliche costituenti dell’URSS con Costituzione repubblicana e nuova bandiera 1937 (${ssrName}). Apice del Grande Terrore staliniano (processo Tuchačevskij giu, Ordine NKVD 00447 lug).`,
    };
  }

  // 12. BRASILE — Estado Novo di Getúlio Vargas (10 Nov 1937)
  if (fid === 'HIST_XX_BRAZIL') {
    return {
      ...res,
      o: 'BRA',
      fac: 'Neutrale',
      adminEntity: 'Stati Uniti del Brasile — Estado Novo (Getúlio Vargas · 10 Nov 1937)',
      note: 'Il 10 novembre 1937 il presidente Getúlio Vargas attua un autogolpe, scioglie il Congresso, sospende le elezioni presidenziali e promulga una Costituzione autoritaria corporativa inaugurando l’Estado Novo.',
    };
  }

  return res;
}
