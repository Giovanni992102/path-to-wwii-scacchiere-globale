import type { ResolvedTerritory } from '../types';

/**
 * Full-timeline (1936–1991, Steps 0..68) historical refinement for the Sahrawi
 * polygons realigned to the 6th Moroccan Berm (Wikipedia reference map):
 *   - HIST_XX_RIO_DE_ORO_NORTH_RASD: Mijek (East of 5th/6th Berm)
 *   - HIST_XX_RIO_DE_ORO_RASD: Agwanit, Dougaj & Zug (SE Tiris, East of 6th Berm)
 *   - HIST_XX_SAHARA_BIR_LEHLOU (0..51): Bir Lehlou, Tifariti & Mehaires (no stale Cabo Juby)
 *   - HIST_XX_RIO_DE_ORO_NORTH (0..51): Boujdour, Guelta Zemmur & Oum Dreyga (no stale Villa Cisneros)
 */

export function resolveWesternSaharaRasdSplit(idUpper: string, s: number): ResolvedTerritory | null {
  if (idUpper === 'HIST_XX_RIO_DE_ORO_NORTH_RASD') {
    if (s === 0) {
      return {
        o: 'SPR',
        fac: 'Comintern',
        name: 'Mijek / Entroterra di Río de Oro Nord (Seconda Repubblica Spagnola)',
        note: "Gennaio 1936 (Mijek — Colonia spagnola di Río de Oro): area desertica interna tra l'escarpment di Guelta Zemmur / Oum Dreyga e il confine mauritano (12° W / 23° N), amministrata dal Governo della Seconda Repubblica Spagnola.",
        adminEntity: 'Segunda República Española — Colonia de Río de Oro (Settore Interno / Mijek)',
      };
    }
    if (s <= 17) {
      return {
        o: 'SPA',
        fac: 'Asse',
        name: 'Mijek / Entroterra di Río de Oro Nord (Colonia de Río de Oro — Spagna)',
        note: "Luglio 1936 – Aprile 1945 (Mijek — Río de Oro Spagnolo): settore interno passato ai nazionalisti franchisti nell'estate 1936 e sorvegliato dalla Policía Territorial / gruppi nomadi meharisti lungo la frontiera mauritana dell'AOF.",
        adminEntity: 'Estado Español — Colonia de Río de Oro (Settore Interno / Mijek)',
      };
    }
    if (s === 18) {
      return {
        o: 'SPA',
        fac: 'Neutrale',
        name: 'Mijek / Entroterra di Río de Oro Nord (Colonia de Río de Oro — Spagna)',
        note: "Settembre 1945 (Mijek — Río de Oro Spagnolo): conclusa la Seconda Guerra Mondiale, la Spagna conserva il controllo coloniale sulla fascia interna desertica al confine con l'Africa Occidentale Francese (Mauritania).",
        adminEntity: 'Estado Español — Colonia de Río de Oro (Mijek · Set 1945)',
      };
    }
    if (s <= 34) {
      return {
        o: 'SPA',
        fac: 'Neutrale',
        name: 'Mijek / Entroterra di Río de Oro Nord (África Occidental Española — AOE)',
        note: "1947–1957 (Mijek — África Occidental Española): col decreto del 20 luglio 1946 il Río de Oro entra nell'AOE con sede a Sidi Ifni; l'interno desertico attorno a Mijek resta zona di transito pastorale sahrawi sorvegliata dai presidi spagnoli.",
        adminEntity: 'Estado Español — África Occidental Española (Río de Oro / Mijek)',
      };
    }
    if (s <= 51) {
      return {
        o: 'SPA',
        fac: 'Neutrale',
        name: 'Mijek (Provincia del Sahara Spagnolo — Río de Oro Interno)',
        note: "1958–1974 (Mijek — Provincia d'Oltremare del Sahara Spagnolo): dopo la trasformazione in provincia spagnola (10 gen 1958), l'interno orientale di Río de Oro rimane sotto sovranità spagnola fino al processo di decolonizzazione (1974–75).",
        adminEntity: 'Estado Español — Provincia del Sáhara (Río de Oro Interno / Mijek)',
      };
    }
    if (s === 52) {
      return {
        o: 'MAR',
        fac: 'Neutrale',
        name: 'Mijek — Settore Settentrionale (Accordi di Madrid 14 Nov 1975)',
        note: "Novembre – 31 Dicembre 1975 (Mijek): area interna situata a nord della linea di spartizione provvisoria (~24° N) prevista dagli Accordi tripartiti di Madrid (14 nov 1975) durante il ritiro spagnolo dal Sahara Occidentale.",
        adminEntity: 'Regno del Marocco — Accordi di Madrid (14 Nov 1975 · Pre-RASD)',
      };
    }
    if (s <= 55) {
      return {
        o: 'MAR',
        fac: 'Neutrale',
        name: 'Mijek — Area Contesa (Convenzione di Rabat 14 Apr 1976 · Guerriglia Polisario)',
        note: "1976–1978 (Mijek — Río de Oro Nord Orientale): formalmente assegnata al Marocco dalla Convenzione di Rabat (14 apr 1976), l'area desertica interna resta priva di fortificazioni permanenti e soggetta a intense incursioni del Fronte Polisario / RASD.",
        adminEntity: 'Regno del Marocco / Area Contesa dal Fronte Polisario (Mijek)',
      };
    }
    if (s <= 59) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name: 'Mijek — Zona Orientale Non Murata (Fronte Polisario / RASD · Pre-5° Berm)',
        note: "1979–1982 (Mijek — Fronte Polisario / RASD): dopo l'Accordo di Algeri (5 ago 1979) il 1° Muro Marocchino (ago 1980 – giu 1982) protegge soltanto il Triangolo Utile costiero (Laâyoune–Smara–Bou Craa–Boujdour), lasciando l'interno orientale di Mijek alla mobilità della RASD (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Zona Orientale (Mijek · RASD_1976)',
      };
    }
    if (s <= 61) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name:
          s === 61
            ? 'Mijek — Oltre il 3°/4° Berm (RASD · Seggio Ufficiale OUA 12 Nov 1984)'
            : 'Mijek — Oltre il Muro di Smara / Amgala (RASD · 1983)',
        note:
          s === 61
            ? "1984 (Mijek — RASD): anche dopo la costruzione del 2° e 3° Muro marocchino (gen–mag 1984), Mijek resta ben a est della linea difensiva nella fascia operata dalla RASD, che il 12 novembre 1984 assume ufficialmente il seggio all'OUA (bandiera RASD_1976)."
            : "1983 (Mijek — RASD): con il prolungamento del muro marocchino verso Smara e Amgala, Mijek rimane nella fascia desertica orientale sotto controllo operativo del Fronte Polisario / RASD (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Fronte Polisario (Mijek · RASD_1976)',
      };
    }
    if (s <= 63) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name:
          s === 63
            ? 'Mijek — Zona Libera a Est del 5° Berm (RASD · Pre-6° Berm 1987)'
            : 'Mijek — Zona Libera a Est del 5° Berm (RASD · Set 1985)',
        note: "Settembre 1985 – 1986 (Mijek — Zona Libera RASD): con il completamento del 5° Muro Marocchino (set 1985) lungo la linea Guelta Zemmur–Oum Dreyga–Baggari, il settore orientale di Mijek resta definitivamente separato a est nella Zona Libera della RASD fino al confine mauritano (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Zona Libera / Oltre 5° Berm (Mijek)',
      };
    }
    if (s === 64) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name: 'Mijek (Zona Libera a Est del 6° Berm — RASD · Apr–Dic 1987)',
        note: "Febbraio–Aprile / 31 Dicembre 1987 (Mijek — Zona Libera RASD): completato il 6° Muro Marocchino fino a Guerguerat (a ovest di Mijek lungo Guelta Zemmur–Oum Dreyga–Baggari), Mijek resta stabilmente nella Zona Libera controllata dalla RASD / Fronte Polisario (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Zona Libera a Est del 6° Berm (Mijek · Dic 1987)',
      };
    }
    if (s <= 67) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name: 'Mijek (Zona Libera a Est del 6° Berm — RASD · Piano ONU 1988–1990)',
        note: "1988–1990 (Mijek — Zona Libera RASD): oltre il 6° Muro Marocchino completato nell'aprile 1987, Mijek e il settore orientale di Río de Oro restano sotto controllo del Fronte Polisario / RASD durante i negoziati per il Piano di Regolamento ONU–OUA (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Zona Libera a Est del 6° Berm (Mijek · 1988–1990)',
      };
    }
    return {
      o: 'RASD',
      fac: 'Neutrale',
      name: 'Mijek (Zona Libera RASD — Cessate il Fuoco ONU MINURSO 6 Set 1991)',
      note: "6 Settembre – 31 Dicembre 1991 (Mijek — Zona Libera RASD): il cessate il fuoco ONU supervisionato dalla MINURSO (Ris. CdS 690) congela la linea del 6° Muro Marocchino; la fascia desertica di Mijek (a est di Guelta Zemmur, Oum Dreyga e Baggari fino alla Mauritania) resta controllata dalla Repubblica Araba Sahrawi Democratica (bandiera RASD_1976).",
      adminEntity: 'República Árabe Saharaui Democrática — Zona Libera / MINURSO (Mijek · Dic 1991)',
    };
  }

  if (idUpper === 'HIST_XX_RIO_DE_ORO_RASD') {
    if (s === 0) {
      return {
        o: 'SPR',
        fac: 'Comintern',
        name: 'Agwanit, Dougaj & Zug / Tiris Orientale (Seconda Repubblica Spagnola)',
        note: "Gennaio 1936 (Tiris Orientale — Colonia spagnola di Río de Oro): triangolo desertico sud-orientale lungo il confine mauritano (13° W e parallelo 21°20′ N), amministrato dalla Seconda Repubblica Spagnola.",
        adminEntity: 'Segunda República Española — Colonia de Río de Oro (Tiris Orientale)',
      };
    }
    if (s <= 17) {
      return {
        o: 'SPA',
        fac: 'Asse',
        name: 'Agwanit, Dougaj & Zug / Tiris Orientale (Colonia de Río de Oro — Spagna)',
        note: "Luglio 1936 – Aprile 1945 (Tiris Orientale — Río de Oro Spagnolo): passato al bando nazionalista nel luglio 1936; territorio pastorale e pista di pattuglia dei gruppi nomadi spagnoli lungo la frontiera mauritana dell'AOF.",
        adminEntity: 'Estado Español — Colonia de Río de Oro (Tiris Orientale)',
      };
    }
    if (s === 18) {
      return {
        o: 'SPA',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug / Tiris Orientale (Colonia de Río de Oro — Spagna)',
        note: "Settembre 1945 (Tiris Orientale — Río de Oro Spagnolo): l'estremo entroterra sud-orientale del Río de Oro rimane sotto sovranità coloniale spagnola al termine del secondo conflitto mondiale.",
        adminEntity: 'Estado Español — Colonia de Río de Oro (Tiris Orientale · Set 1945)',
      };
    }
    if (s <= 34) {
      return {
        o: 'SPA',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug (África Occidental Española — Tiris Orientale)',
        note: "1947–1957 (Tiris Orientale — África Occidental Española): inquadrato nell'AOE (decreto 20 lug 1946) come parte meridionale della Colonia di Río de Oro a confine con la Mauritania francese.",
        adminEntity: 'Estado Español — África Occidental Española (Tiris Orientale)',
      };
    }
    if (s <= 51) {
      return {
        o: 'SPA',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug (Provincia del Sahara Spagnolo — Tiris Orientale)',
        note: "1958–1974 (Tiris Orientale — Provincia del Sahara Spagnolo): entroterra sud-orientale della provincia spagnola fino all'avvio della decolonizzazione e agli Accordi di Madrid del novembre 1975.",
        adminEntity: 'Estado Español — Provincia del Sáhara (Río de Oro / Tiris Orientale)',
      };
    }
    if (s === 52) {
      return {
        o: 'MRT',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug — Tiris al-Gharbiyya (Accordi di Madrid 14 Nov 1975 · Mauritania)',
        note: "Novembre – 31 Dicembre 1975 (Tiris Orientale): settore assegnato alla Mauritania dagli Accordi tripartiti di Madrid (14 nov 1975) durante il ritiro spagnolo dal Sahara Occidentale.",
        adminEntity: 'Repubblica Islamica di Mauritania — Tiris al-Gharbiyya (Accordi di Madrid 1975)',
      };
    }
    if (s <= 55) {
      return {
        o: 'MRT',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug — Tiris al-Gharbiyya (Mauritania vs. Guerriglia Polisario)',
        note: "1976–1978 (Tiris al-Gharbiyya — Mauritania): formalmente annesso dalla Mauritania con la Convenzione di Rabat (14 apr 1976), il settore desertico di Agwanit, Dougaj e Zug subisce duri attacchi del Fronte Polisario che destabilizzano Nouakchott fino al colpo di Stato del luglio 1978.",
        adminEntity: 'Repubblica Islamica di Mauritania — Tiris al-Gharbiyya (Convenzione di Rabat 1976)',
      };
    }
    if (s <= 61) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name:
          s === 56
            ? 'Agwanit, Dougaj & Zug — Ritiro Mauritano (5 Ago 1979 · Zona Orientale RASD)'
            : s === 61
            ? 'Agwanit, Dougaj & Zug — Zona Orientale RASD (Seggio OUA 12 Nov 1984)'
            : 'Agwanit, Dougaj & Zug — Zona Orientale Non Murata (Fronte Polisario / RASD)',
        note: "5 Agosto 1979 – 1984 (Tiris Orientale — RASD): dopo l'Accordo di Algeri (5 ago 1979) con cui la Mauritania rinuncia al Tiris al-Gharbiyya, il Marocco occupa Dakhla e la costa ma non fortifica l'angolo sud-orientale interno; Agwanit, Dougaj e Zug restano nella sfera operativa della RASD / Fronte Polisario (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Tiris Orientale (RASD_1976)',
      };
    }
    if (s <= 63) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug — Oltre il 5° Berm (RASD · Pre-6° Muro Guerguerat)',
        note: "Settembre 1985 – 1986 (Tiris Orientale — RASD): il 5° Muro Marocchino si arresta più a nord (Guelta Zemmur–Oum Dreyga–Baggari–Imlily), lasciando il settore sud-orientale di Agwanit, Dougaj e Zug nella Zona Libera sahrawi prima della chiusura del 6° Berm (feb–apr 1987 · bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Tiris Orientale (Oltre 5° Berm)',
      };
    }
    if (s === 64) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug (Zona Libera a Est del 6° Berm — RASD · Apr–Dic 1987)',
        note: "Febbraio–Aprile / 31 Dicembre 1987 (Agwanit, Dougaj & Zug — Zona Libera RASD): col completamento del 6° Muro Marocchino (a est di Awsard e Techla fino a Guerguerat), l'angolo sud-orientale lungo il confine mauritano resta nella Zona Libera controllata dalla RASD / Fronte Polisario (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Zona Libera a Est del 6° Berm (Agwanit–Dougaj–Zug · Dic 1987)',
      };
    }
    if (s <= 67) {
      return {
        o: 'RASD',
        fac: 'Neutrale',
        name: 'Agwanit, Dougaj & Zug (Zona Libera a Est del 6° Berm — RASD · Piano ONU 1988–1990)',
        note: "1988–1990 (Agwanit, Dougaj & Zug — Zona Libera RASD): la fascia sud-orientale oltre il 6° Muro Marocchino (a est di Awsard e Techla) resta sotto controllo del Fronte Polisario / RASD in attesa del referendum previsto dal Piano di Regolamento ONU–OUA (bandiera RASD_1976).",
        adminEntity: 'República Árabe Saharaui Democrática — Zona Libera a Est del 6° Berm (Agwanit–Dougaj–Zug · 1988–1990)',
      };
    }
    return {
      o: 'RASD',
      fac: 'Neutrale',
      name: 'Agwanit, Dougaj & Zug (Zona Libera RASD — Cessate il Fuoco ONU MINURSO 6 Set 1991)',
      note: "6 Settembre – 31 Dicembre 1991 (Río de Oro Sud Orientale — Zona Libera RASD): il cessate il fuoco ONU supervisionato dalla MINURSO (Ris. CdS 690) congela la linea del 6° Berm tra Awsard/Techla/Guerguerat (MAR) e Agwanit, Dougaj e Zug (RASD) fino al confine mauritano (bandiera RASD_1976).",
      adminEntity: 'República Árabe Saharaui Democrática — Zona Libera / MINURSO (Agwanit–Dougaj–Zug · Dic 1991)',
    };
  }

  return null;
}

export function refineWesternSaharaParentLabels(
  idUpper: string,
  s: number,
  res: ResolvedTerritory
): ResolvedTerritory {
  // Clean stale colonial labels during Spanish rule (1936–1974, Steps 0..51)
  if (s <= 51 && idUpper === 'HIST_XX_SAHARA_BIR_LEHLOU') {
    const eraTag =
      s === 0
        ? 'Seconda Repubblica Spagnola'
        : s <= 18
        ? 'Sahara Spagnolo'
        : s <= 34
        ? 'África Occidental Española'
        : 'Provincia del Sahara Spagnolo';
    return {
      ...res,
      name: `Bir Lehlou, Tifariti & Mehaires — Saguia el-Hamra Orientale (${eraTag})`,
      note: `${eraTag}: settore orientale interno della Saguia el-Hamra (Bir Lehlou, Tifariti e Mehaires) lungo il confine con Algeria e Mauritania, distinto dalla fascia costiera di Tarfaya/Cabo Juby e di El Aaiún.`,
    };
  }
  if (s <= 51 && idUpper === 'HIST_XX_RIO_DE_ORO_NORTH') {
    const eraTag =
      s === 0
        ? 'Seconda Repubblica Spagnola'
        : s <= 18
        ? 'Colonia de Río de Oro'
        : s <= 34
        ? 'África Occidental Española'
        : 'Provincia del Sahara Spagnolo';
    return {
      ...res,
      name: `Boujdour, Guelta Zemmur & Oum Dreyga — Río de Oro Nord (${eraTag})`,
      note: `${eraTag}: settore settentrionale del Río de Oro compreso tra Cabo Bojador (Boujdour) sulla costa atlantica e gli avamposti interni di Guelta Zemmur e Oum Dreyga (distinto da Villa Cisneros / Dakhla più a sud).`,
    };
  }
  return res;
}
