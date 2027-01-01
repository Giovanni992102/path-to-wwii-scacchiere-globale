/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1938 (Step 79 intercalato).
 *
 * Architettura anti-leak:
 * - applyDec1938Overrides(feature, base2) riceve sempre lo stato consolidato di OTT 1938 (step = 2, <= 31 Ott 1938)
 *   ed applica esclusivamente le evoluzioni storiche dal 1° novembre al 31 dicembre 1938
 *   (Primo Arbitrato di Vienna, Kristallnacht, morte Atatürk / İnönü, Governatorato dello Scioa,
 *   fine Battaglia dell'Ebro, Offensiva di Catalogna in corso, Woodhead, Berija, Codreanu, Phibun, Lima).
 * - ZERO regole post-1938 (1939–1999) possono mai scattare su step === 79.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const FELVIDEK_VIENNA_1938: Record<string, { name: string; detail: string }> = {
  CZE_FEL_CSALLOKOZ: {
    name: 'Csallóköz (Dunajská Streda & Senec) — Felvidék',
    detail: 'Fascia occidentale della Slovacchia meridionale ceduta all’Ungheria dal Primo Arbitrato di Vienna (2 nov, occupata 5–10 nov 1938).',
  },
  CZE_FEL_NOVE_ZAMKY: {
    name: 'Érsekújvár, Komárom & Léva (Nové Zámky, Komárno, Levice) — Felvidék',
    detail: 'Settore centrale della Slovacchia meridionale (Komárno, Nové Zámky, Levice) assegnato al Regno d’Ungheria dal Primo Arbitrato di Vienna (2/5–10 nov 1938).',
  },
  CZE_FEL_LUCENEC: {
    name: 'Losonc & Rimaszombat (Lučenec, Rimavská Sobota) — Felvidék',
    detail: 'Fascia centro-orientale del Felvidék ceduta al Regno d’Ungheria (Primo Arbitrato di Vienna, 2/5–10 nov 1938).',
  },
  CZE_FEL_KOSICE: {
    name: 'Kassa & Rozsnyó (Košice, Rožňava) — Felvidék',
    detail: 'Piazza simbolica di Košice/Kassa (ingresso di Horthy a cavallo bianco) e Rožňava cedute al Regno d’Ungheria (Primo Arbitrato di Vienna, 2/5–10 nov 1938).',
  },
  CZE_RUTHENIA_SOUTH: {
    name: 'Kárpátalja Meridionale (Užhorod, Mukačevo & Berehovo)',
    detail: 'Rutenia sud-occidentale assegnata al Regno d’Ungheria dal Primo Arbitrato di Vienna (2/5–10 nov 1938); la capitale della Carpato-Ucraina autonoma si sposta a Chust.',
  },
  SK023: {
    name: 'Nitra Meridionale / Érsekújvár & Komárom — Felvidék',
    detail: 'Primo Arbitrato di Vienna (2/5–10 nov 1938): fascia meridionale ceduta al Regno d’Ungheria.',
  },
  SK042: {
    name: 'Košice / Kassa & Abaúj-Torna — Felvidék',
    detail: 'Primo Arbitrato di Vienna (2/5–10 nov 1938): Košice e distretti meridionali ceduti al Regno d’Ungheria.',
  },
};

const SPAIN_DEC_1938: Record<
  string,
  { o: string; fac: ResolvedTerritory['fac']; name: string; adminEntity: string; note: string }
> = {
  ES522: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Castellón / Vinaròs — Bando Nacional (Repubblica Spaccata · 15 Apr / 14 Giu 1938)',
    adminEntity: 'Bando Nacional — Francisco Franco (Aquila di San Giovanni dal 2 Feb 1938)',
    note: 'Il 15 aprile 1938 le colonne franchiste raggiungono il Mediterraneo a Vinaròs spaccando in due la Repubblica Spagnola; il 14 giugno cade Castellón de la Plana. Bandiera bicolore con Aquila di San Giovanni (Decreto 2 feb 1938).',
  },
  ES513: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Lérida — Bando Nacional (Offensiva di Catalogna in Corso · 23–31 Dic 1938)',
    adminEntity: 'Bando Nacional — Offensiva di Catalogna (23–31 Dic 1938 · Aquila SPA)',
    note: 'Conquistata il 3 aprile 1938 durante l’Offensiva d’Aragona. Dal 23 dicembre 1938 le colonne franchiste e del CTV sfondano lungo il Segre e il basso Ebro avanzando verso est, senza aver ancora raggiunto le città costiere catalane al 31 dicembre.',
  },
  ES242: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Teruel — Bando Nacional (Riconquistata il 22 Feb 1938)',
    adminEntity: 'Bando Nacional — Francisco Franco (Aquila di San Giovanni dal 2 Feb 1938)',
    note: 'Dopo la resa delle ultime sacche nazionaliste a inizio gennaio, la controffensiva franchista riconquista definitivamente Teruel il 22 febbraio 1938.',
  },
  ES431: {
    o: 'SPA',
    fac: 'Asse',
    name: 'Badajoz (La Serena) — Bando Nacional (Lug 1938)',
    adminEntity: 'Bando Nacional — Francisco Franco (Estremadura)',
    note: 'Nel luglio 1938 l’offensiva nazionalista riduce la sacca repubblicana di La Serena nell’estremadura orientale (Don Benito, Villanueva de la Serena, Castuera).',
  },
  ES514: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Tarragona — Repubblica Spagnola (Offensiva Catalogna in Avvicinamento · Cade 15 Gen 1939)',
    adminEntity: 'Seconda Repubblica Spagnola — Zona Catalana (Isolata da Vinaròs)',
    note: 'Dopo la sconfitta repubblicana nella Battaglia dell’Ebro (16 nov 1938) e l’avvio dell’Offensiva di Catalogna (23 dic), al 31 dicembre 1938 il nord-ovest della provincia è investito dall’avanzata franchista ma Tarragona resta ancora repubblicana (cadrà solo il 15 gennaio 1939).',
  },
  ES511: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Barcelona — Capitale della Repubblica Spagnola (Zona Catalana · Cade 26 Gen 1939)',
    adminEntity: 'Seconda Repubblica Spagnola — Governo Juan Negrín (Barcellona)',
    note: 'Al 31 dicembre 1938 Barcellona resta ancora la capitale della Seconda Repubblica nella sacca catalana isolata dal Centro-Levante (anti-anacronismo: cadrà solo il 26 gennaio 1939).',
  },
  ES512: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Girona — Repubblica Spagnola (Zona Catalana)',
    adminEntity: 'Seconda Repubblica Spagnola — Frontiera Pirenaica Catalana',
    note: 'Ancora sotto controllo repubblicano al 31 dicembre 1938.',
  },
  ES533: {
    o: 'SPR',
    fac: 'Comintern',
    name: 'Menorca — Repubblica Spagnola (Cade solo Feb 1939)',
    adminEntity: 'Seconda Repubblica Spagnola (Base Navale di Mahón)',
    note: 'Unica isola delle Baleari ancora repubblicana al 31 dicembre 1938 (anti-anacronismo: cadrà nel febbraio 1939).',
  },
};

const CHINA_DEC_1938: Record<
  string,
  { o: string; fac: ResolvedTerritory['fac']; name: string; adminEntity: string; note: string }
> = {
  CHN_SHANDONG: {
    o: 'WJ_CHI',
    fac: 'Fantoccio',
    name: 'Shandong (Qingdao & Yantai Occupate · 1938)',
    adminEntity: 'Governo Provvisorio della Repubblica di Cina (Bandiera a 5 Colori · Fantoccio JAP)',
    note: 'Il Giappone occupa Qingdao (10 gennaio 1938) e Yantai (febbraio). Al 31 dicembre lo Shandong rientra nell’area collaborazionista a 5 colori (vasta guerriglia rurale dell’8ª Armata).',
  },
  CHN_JIANGSU: {
    o: 'WJ_CHI',
    fac: 'Fantoccio',
    name: 'Jiangsu / Nanchino — Governo Riformato (Liang Hongzhi · 28 Mar 1938)',
    adminEntity: 'Governo Riformato della Repubblica di Cina (Nanchino · Bandiera a 5 Colori · Pre-Mar 1940)',
    note: 'Il 28 marzo 1938 il Giappone istituisce a Nanchino il Governo Riformato guidato da Liang Hongzhi (bandiera a 5 colori). Anti-anacronismo: il regime unificato di Wang Jingwei nascerà solo il 30 marzo 1940.',
  },
  CHN_ANHUI: {
    o: 'WJ_CHI',
    fac: 'Fantoccio',
    name: 'Anhui (Xuzhou 19 Mag & Anqing Giu 1938)',
    adminEntity: 'Governo Riformato della Repubblica di Cina (Bandiera a 5 Colori · Fantoccio JAP)',
    note: 'Dopo la caduta di Xuzhou (19 maggio) e di Anqing (giugno) e l’allagamento del Fiume Giallo (9 giugno), le arterie dell’Anhui sono nell’orbita nipponica; entroterra rurale conteso dalla Nuova 4ª Armata.',
  },
  CHN_HENAN: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Henan Orientale — Deviazione del Fiume Giallo (Huayuankou · 9 Giu 1938)',
    adminEntity: 'Impero del Giappone — Zona di Fronte Henan / Inondazione Huayuankou',
    note: 'Il 9 giugno 1938 il KMT rompe gli argini del Fiume Giallo a Huayuankou per fermare l’avanzata su Zhengzhou, deviandone il corso verso sud fino al 1947 e rallentando temporaneamente la spinta nipponica.',
  },
  CHN_HUBEI: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Hubei (Wuhan) — Caduta 25–27 Ottobre 1938',
    adminEntity: 'Impero del Giappone — Armata della Cina Centrale (Occupazione Wuhan)',
    note: 'Dopo quattro mesi di logorante campagna, Wuhan (Hankou, Wuchang, Hanyang) cade tra il 25 e il 27 ottobre 1938. Il governo nazionalista cinese opera ormai interamente da Chongqing.',
  },
  CHN_GUANGDONG: {
    o: 'JAP',
    fac: 'Asse',
    name: 'Guangdong (Canton) — Caduta 21 Ottobre 1938',
    adminEntity: 'Impero del Giappone — Occupazione di Canton / Delta Fiume delle Perle',
    note: 'Caduta il 21 ottobre 1938, recidendo il collegamento ferroviario con Hong Kong e costringendo la Cina a dipendere dalla Strada della Birmania.',
  },
  CHN_HAINAN: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Hainan — Repubblica di Cina (Anti-1939: Occupata solo Feb 1939)',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (Chongqing)',
    note: 'Anti-anacronismo critico: al 31 dicembre 1938 l’isola di Hainan resta ancora sotto controllo cinese (lo sbarco giapponese avverrà solo nel febbraio 1939).',
  },
  CHN_HUNAN: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Hunan (Changsha) — Incendio di Novembre 1938 · Ancora CHI',
    adminEntity: 'Repubblica di Cina — 9ª Zona di Guerra (Xue Yue)',
    note: 'Nonostante il devastante incendio preventivo del novembre 1938 (Wénxī dàhuǒ), Changsha e lo Hunan restano saldamente in mano cinese al 31 dicembre 1938.',
  },
  CHN_FUJIAN: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Fujian — Repubblica di Cina (Xiamen occupata 10–13 Mag 1938)',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (Costa meridionale contesa)',
    note: 'Il porto di Xiamen (Amoy) è occupato dai giapponesi nel maggio 1938, ma l’interno del Fujian resta saldamente sotto controllo della Repubblica di Cina.',
  },
  CHN_JIANGXI: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Jiangxi — Repubblica di Cina (Jiujiang occupata 26 Lug 1938)',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (Nanchang ancora CHI)',
    note: 'Dopo la caduta di Jiujiang sullo Yangtze (26 lug 1938), Nanchang e gran parte del Jiangxi restano cinesi al 31 dicembre (Battaglia di Nanchang solo nella primavera 1939).',
  },
  CHN_CHONGQING: {
    o: 'CHI',
    fac: 'Alleati',
    name: 'Chongqing — Capitale di Guerra della Repubblica di Cina',
    adminEntity: 'Repubblica di Cina — Governo Nazionalista (Chiang Kai-shek · Defezione Wang Jingwei Dic 1938)',
    note: 'Dopo la caduta di Wuhan (ott 1938) Chongqing è sede integrale del governo nazionalista. Nel dicembre 1938 Wang Jingwei lascia Chongqing per Hanoi lanciando un appello di pace col Giappone (regime collaborazionista solo mar 1940).',
  },
  CHN_INNER_MONGOLIA: {
    o: 'MEJ',
    fac: 'Fantoccio',
    name: 'Mongolia Interna — Comitato Unito del Mengjiang (MEJ_1936)',
    adminEntity: 'Comitato Unito del Mengjiang (Principe Demchugdongrub · Kalgan)',
    note: 'Anti-anacronismo: al 31 dicembre 1938 vigono ancora le insegne locali transitorie (MEJ_1936); la bandiera unificata a 7 strisce sarà adottata solo il 1° settembre 1939.',
  },
};

/**
 * Evoluzione completa 1° Novembre – 31 Dicembre 1938 (Step 79 intercalato).
 * Parte sempre dallo stato consolidato di OTT 1938 (base2, <= 31 Ott 1938).
 */
export function applyDec1938Overrides(feature: any, base2: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  const res: ResolvedTerritory = { ...base2 };

  // 1. PRIMO ARBITRATO DI VIENNA (2 Nov / occupazione 5–10 Nov 1938): Felvidék & Rutenia Sud -> HUN
  if (FELVIDEK_VIENNA_1938[fid]) {
    const info = FELVIDEK_VIENNA_1938[fid];
    return {
      ...res,
      o: 'HUN',
      fac: 'Neutrale',
      name: info.name,
      adminEntity: 'Magyar Királyság — Felvidék / Kárpátalja Meridionale (Primo Arbitrato di Vienna · 2/5–10 Nov 1938)',
      note: `31 Dicembre 1938 (Primo Arbitrato di Vienna): ${info.detail}`,
    };
  }

  // 2. SECONDA REPUBBLICA CECOSLOVACCA (Česko-Slovenská republika · 22/30 Nov 1938 — Anti-1939!)
  if (fid === 'CZE_RUTHENIA_NORTH' || fid === 'CARPATHIAN_RUTHENIA_FEATURE') {
    return {
      ...res,
      o: 'CZE',
      name: 'Carpato-Ucraina Autonoma (Capitale Chust · Avgustyn Voloshyn)',
      adminEntity: 'Česko-Slovenská republika — Carpato-Ucraina Autonoma (Chust · pre-Mar 1939)',
      note: 'Dopo la cessione di Užhorod e Mukačevo all’Ungheria (2 nov 1938), la capitale della Rutenia Subcarpatica autonoma si sposta a Chust (Avgustyn Voloshyn). Anti-anacronismo: l’annessione ungherese avverrà solo nel marzo 1939.',
    };
  }
  if (fid.startsWith('CZE_SLO_') || fid === 'CZE_FEL_STAKCIN_SOBRANCE') {
    return {
      ...res,
      o: 'CZE',
      adminEntity: 'Česko-Slovenská republika — Slovacchia Autonoma (Jozef Tiso · Bratislava · Legge 22 Nov 1938)',
      note: 'Con la Legge Costituzionale del 22 novembre 1938 la Slovacchia gode di ampia autonomia (Jozef Tiso) all’interno della Seconda Repubblica Cecoslovacca. Anti-anacronismo: la Repubblica Slovacca nascerà solo il 14 marzo 1939.',
    };
  }
  if (fid === 'CZE_PRAHA' || fid === 'CZE_BRNO' || fid === 'CZE_PLZEN' || fid === 'CZE_OSTRAVA' || fid === 'CZE_OLOMOUC') {
    return {
      ...res,
      o: 'CZE',
      adminEntity: 'Česko-Slovenská republika — Seconda Repubblica (Pres. Emil Hácha · 30 Nov 1938)',
      note: 'Dopo le dimissioni di Beneš (5 ott) e l’approvazione della Legge Federale (22 nov), il 30 novembre 1938 Emil Hácha è eletto Presidente della Seconda Repubblica Cecoslovacca. Anti-anacronismo: il Protettorato di Boemia e Moravia nascerà solo il 15 marzo 1939.',
    };
  }

  // 3. REICH TEDESCO — Kristallnacht (9–10 Nov) & Soppressione Burgenland (Ott 1938)
  if (fid === 'AT111' || fid === 'AT112' || fid === 'AT113') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      adminEntity:
        fid === 'AT113'
          ? 'Deutsches Reich — Reichsgau Steiermark (ex Burgenland sud · Ott 1938)'
          : 'Deutsches Reich — Reichsgau Niederdonau (ex Burgenland nord · Ott 1938)',
      note: 'Nell’ottobre 1938 il Burgenland è soppresso e ripartito tra Niederdonau e Steiermark. Nella notte del 9–10 novembre 1938 la Kristallnacht colpisce tutto il Reich (incluse ex Austria e Sudeti).',
    };
  }
  if (fid === 'AT130' || fid === 'DE300') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note:
        fid === 'AT130'
          ? 'Land Österreich annesso il 12–13 marzo 1938 (Seyss-Inquart / Bürckel; plebiscito 10 apr). Nella notte del 9–10 novembre 1938 violentissimo pogrom della Kristallnacht a Vienna.'
          : 'Capitale del Reich Tedesco: crisi Blomberg–Fritsch (4 feb, Hitler OKW / Ribbentrop Esteri), Monaco (set–ott), Kristallnacht (9–10 nov) e Dichiarazione Franco-Tedesca (6 dic 1938).',
    };
  }

  // 4. SPAGNA (31 Dic 1938)
  if (SPAIN_DEC_1938[fid]) {
    const info = SPAIN_DEC_1938[fid];
    return {
      ...res,
      o: info.o,
      fac: info.fac,
      name: info.name,
      adminEntity: info.adminEntity,
      note: info.note,
    };
  }

  // 5. CINA (31 Dic 1938)
  if (CHINA_DEC_1938[fid]) {
    const info = CHINA_DEC_1938[fid];
    return {
      ...res,
      o: info.o,
      fac: info.fac,
      name: info.name,
      adminEntity: info.adminEntity,
      note: info.note,
    };
  }

  // 6. AOI — Governatorato dello Scioa (R.D.L. n. 1857, 11 Novembre 1938!) & Accordi di Pasqua (16 Nov)
  if (fid === 'ETAA' || fid === 'ETOR') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      name:
        fid === 'ETAA'
          ? 'Governatorato dello Scioa — Addis Abeba (R.D.L. 1857 · 11 Nov 1938)'
          : 'Governatorato dello Scioa / Altopiani Centrali (R.D.L. 1857 · 11 Nov 1938)',
      adminEntity: "Impero d'Italia — Governatorato dello Scioa (AOI · Viceré Amedeo d'Aosta)",
      note: "Con R.D.L. n. 1857 dell'11 novembre 1938 il ristretto Governatorato di Addis Abeba viene soppresso e ampliato nel Governatorato dello Scioa (inglobando territori da Amara, Harar e Galla e Sidama). Il 16 novembre entrano in vigore gli Accordi di Pasqua anglo-italiani (riconoscimento britannico dell'AOI). Persistono focolai Arbegnoch.",
    };
  }

  // 7. STATO DI HATAY (2 Set 1938 — Anti-1939: NON ancora Turchia!)
  if (fid === 'TR631') {
    return {
      ...res,
      o: 'HAT',
      fac: 'Neutrale',
      name: 'Stato di Hatay (Repubblica di Hatay · Antakya · 2 Set 1938)',
      adminEntity: 'Hatay Devleti — Pres. Tayfur Sökmen · P.M. Abdurrahman Melek (Pre-Annessione TUR Giu/Lug 1939)',
      note: 'Proclamato il 2 settembre 1938 sotto tutela franco-turca con bandiera HAT_1938 (stella bianca cava). Anti-anacronismo: l’annessione alla Repubblica di Turchia avverrà solo tra giugno e luglio 1939.',
    };
  }

  // 8. PALESTINA — Commissione Woodhead (9 Novembre 1938)
  if (fid.startsWith('PAL_')) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      note: 'Dopo il culmine della Grande Rivolta Araba nell’autunno 1938 (inclusa la breve occupazione ribelle della Città Vecchia di Gerusalemme in ottobre), il 9 novembre 1938 la Commissione Woodhead dichiara impraticabile il piano di spartizione Peel. Anti-anacronismo: il Libro Bianco britannico uscirà solo il 17 maggio 1939.',
    };
  }

  // 9. LIBIA ITALIANA — Anti-1939 (ancora colonia separata prima del R.D.L. 9 gennaio 1939!)
  if (fid.startsWith('LY')) {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: '31 Dicembre 1938: la Libia Italiana è ancora una colonia separata; l’integrazione formale delle quattro province costiere nel territorio metropolitano italiano avverrà solo con R.D.L. del 9 gennaio 1939.',
    };
  }

  // 10. IRLANDA — Éire (Douglas Hyde 25 Giu 1938 & Treaty Ports restituiti Lug–Ott 1938)
  if (fid.startsWith('IE')) {
    return {
      ...res,
      o: 'IRE',
      fac: 'Neutrale',
      adminEntity: 'Éire / Irlanda — Pres. Douglas Hyde (25 Giu 1938) · Treaty Ports Restituiti',
      note: 'In forza dell’Accordo Anglo-Irlandese del 25 aprile 1938, tra luglio e ottobre il Regno Unito restituisce ad Éire i tre Treaty Ports (Cobh, Berehaven, Lough Swilly). Il 25 giugno 1938 Douglas Hyde giura come primo Presidente dell’Irlanda.',
    };
  }

  // 11. TURCHIA — Morte di Atatürk (10 Nov) & Elezione İsmet İnönü (11 Nov 1938)
  if (fid === 'TR510' || fid === 'TR100') {
    return {
      ...res,
      o: 'TUR',
      fac: 'Neutrale',
      note: 'Il 10 novembre 1938 muore Mustafa Kemal Atatürk (Dolmabahçe, Istanbul); l’11 novembre la Grande Assemblea Nazionale elegge İsmet İnönü secondo Presidente della Repubblica di Turchia.',
    };
  }

  // 12. CHACO BOREAL — Pace definitiva & Lodo arbitrale (21 Lug / 10 Ott 1938)
  if (fid === 'HIST_XX_PARAGUAY' || fid === 'HIST_XX_BOLIVIA') {
    return {
      ...res,
      note:
        fid === 'HIST_XX_PARAGUAY'
          ? '31 Dicembre 1938: con il trattato di Buenos Aires (21 luglio) e il lodo arbitrale del 10 ottobre 1938 si chiude definitivamente la Guerra del Chaco. Il Paraguay ottiene circa tre quarti del Chaco Boreal.'
          : '31 Dicembre 1938: con il trattato di Buenos Aires (21 luglio) e il lodo arbitrale del 10 ottobre 1938 si chiude definitivamente la Guerra del Chaco. La Bolivia conserva la fascia nord-occidentale con accesso fluviale di Puerto Suárez e porto franco a Puerto Casado.',
    };
  }

  // 13. SIAM — PM Phibun (16 Dic 1938 — Anti-1939: ancora Siam fino al 24 Giu 1939!)
  if (fid.startsWith('TH_') || fid === 'HIST_XX_THAILAND') {
    return {
      ...res,
      o: 'SIA',
      note: 'Il 16 dicembre 1938 il feldmaresciallo Plaek Phibunsongkhram (Phibun) diventa Primo Ministro. Anti-anacronismo: lo Stato conserva ancora il nome ufficiale di Siam (ridenominato Thailandia solo il 24 giugno 1939).',
    };
  }

  return res;
}
