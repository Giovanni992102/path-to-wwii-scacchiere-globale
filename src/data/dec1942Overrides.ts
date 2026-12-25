/**
 * Override Geopolitici e ADM1 — Scenario 31 Dicembre 1942 (Step 82 intercalato tra NOV 1942 e LUG 1943).
 *
 * Architettura anti-leak:
 * - applyDec1942Overrides(feature, base11) riceve sempre lo stato consolidato di NOV 1942 (step = 11, <= 30 Nov 1942)
 *   ed applica esclusivamente i delta storici del 1°–31 dicembre 1942 + consolidamenti e note anti-1943:
 *   · Fronte Orientale: Elista/Calmucchia (SOV 31 dic), Stalingrado Kessel ancora GER, Piccolo Saturno sul medio Don,
 *     Kotel'nikovo (29 dic)/Tormošin (31 dic), Millerovo assediata (Rostov ancora GER), Caucaso settentrionale ancora GER.
 *   · Nord Africa: El Agheila/Sirte LYSR -> UK (linea di Buerat/ovest di Sirte), Misurata/Tripoli ancora ITA,
 *     Tunisia divisa (Jendouba/Le Kef -> UK, Kassérine/Gafsa -> USA, Tozeur -> FRA; costa/Tunisi/Biserta/Sfax/Gabès -> GER),
 *     Algeri (assassinio Darlan 24 dic, Giraud Alto Commissario 26 dic; NO CFLN fino giu 1943).
 *   · Corno d'Africa & Colonie Francesi: Gibuti (HIST_XX_FRENCH_SOMALILAND) -> FFL (28 dic),
 *     Ogaden & Haud (ETSO, ETSO_SOUTH_IT) -> UK (BMA temporanea con co-bandiera ETH),
 *     Madagascar transizione UK -> France Libre, Martinica/Guadalupa/Guyana residue Vichy.
 *   · Balcani: Repubblica di Bihać / AVNOJ (BA_HIST_APZB, BA_HIST_DAYTON_WEST) -> DFJ (stella rossa partigiana).
 *   · Pacifico/Asia/Americhe: Buna-Gona ancora JAP (Gona caduta 9 dic), Birmania Ba Maw (NO indep. ago 1943),
 *     Arakan settentrionale avvio controffensiva UK, Filippine (NO indep. ott 1943), Attu/Kiska JAP,
 *     Yunnan sul Salween, WJ_CHI conserva pennone giallo (WJ_CHI_1940), Protocollo di Rio (PRU Maynas).
 * - ZERO regole post-1942 (1943–1999) possono mai scattare su step === 82.
 */

import { ResolvedTerritory } from '../types';

function getFidUpper(feature: any): string {
  const p = feature?.properties || {};
  return String(feature?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
}

const TUNISIA_UK_FIDS = new Set(['TN32', 'TN33']); // Jendouba / Souk El Arba, Le Kef
const TUNISIA_USA_FIDS = new Set(['TN42', 'TN71']); // Kassérine, Gafsa
const TUNISIA_COAST_GER_FIDS = new Set([
  'TN11', 'TN12', 'TN13', 'TN14', 'TN21', 'TN22', 'TN23',
  'TN31', 'TN34', 'TN41', 'TN43', 'TN51', 'TN52', 'TN53',
  'TN61', 'TN73', 'TN81', 'TN82', 'TN83',
]);
const CAUCASUS_GER_FIDS = new Set([
  'SOV_ADM1_RUS_39_KRASNODAR_KRAI',
  'SOV_ADM1_RUS_19_ADYGEA',
  'SOV_ADM1_RUS_54_STAVROPOL_KRAI',
  'SOV_ADM1_RUS_38_KABARDINO_BALKARIA',
]);

export function applyDec1942Overrides(feature: any, res: ResolvedTerritory): ResolvedTerritory {
  const fid = getFidUpper(feature);
  if (!fid) return res;

  // ── 1. FRONTE ORIENTALE (Stalingrado, Piccolo Saturno, Elista & Caucaso) ──────────
  if (fid === 'SOV_ADM1_RUS_70_KALMYKIA') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      name: 'Elista & Steppa Calmucca — Liberazione Sovietica (31 Dic 1942)',
      adminEntity: 'URSS — RSFS Russa (Fronte di Stalingrado · 28ª Armata Sovietica)',
      note: '31 Dicembre 1942: in seguito al fallimento del tentativo tedesco di sblocco (Wintergewitter) e alla controffensiva del Fronte di Stalingrado, la 28ª Armata sovietica riconquista Elista tra il 31 dicembre 1942 e il 1° gennaio 1943.',
    };
  }
  if (fid === 'SOV_STALINGRAD_KESSEL') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      name: 'Sacca di Stalingrado — Kessel della 6ª Armata (Resiste al 31 Dic 1942)',
      adminEntity: 'Deutsche Wehrmacht — 6. Armee (Gen. Friedrich Paulus · Accerchiata)',
      note: '31 Dicembre 1942: la 6ª Armata tedesca (Paulus) è completamente accerchiata tra Volga e Don dall\'Operazione Uranus (19–23 nov) e soffre il fallito rifornimento aereo e il fallimento di Wintergewitter. Anti-anacronismo: la sacca combatte ancora (capitolazione tra 31 gennaio e 2 febbraio 1943).',
    };
  }
  if (fid === 'SOV_ADM1_RUS_13_VOLGOGRAD_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: respinto il tentativo tedesco di sblocco Wintergewitter (12–23 dic), l'Armata Rossa riconquista Kotel'nikovo (29 dic) e Tormošin (31 dic), allargando il cordone esterno attorno alla sacca di Stalingrado.`,
    };
  }
  if (fid === 'SOV_ADM1_RUS_65_VORONEZH_OBLAST') {
    return {
      ...res,
      o: 'SOV',
      fac: 'Comintern',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: Operazione Piccolo Saturno (16–30 dic) sul medio Don — travolte l'8ª Armata italiana (ARMIR) e la 3ª Armata romena; liberate Bogučar e Kantemirovka. Anti-anacronismo: la riva occidentale di Voronež resta tedesca fino al 25 gennaio 1943.`,
    };
  }
  if (fid === 'SOV_ADM1_RUS_17_ROSTOV_OBLAST') {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: Millerovo è stretta d'assedio e ancora contesa dopo Piccolo Saturno (cadrà il 17 gen 1943). Anti-anacronismo: Rostov sul Don resta ancora sotto controllo tedesco (liberazione solo 14 febbraio 1943).`,
    };
  }
  if (CAUCASUS_GER_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: tra il 27 e il 30 dicembre Hitler autorizza il ritiro del Gruppo d'Armate A dal Caucaso verso Rostov, ma al 31 dicembre Krasnodar, Majkop, Stavropol', Armavir, Pjatigorsk, Nal'čik e Mozdok restano ancora in mano tedesca (ritirata effettiva gen–feb 1943; testa di ponte del Kuban' evacuata solo nell'ottobre 1943).`,
    };
  }

  // ── 2. NORD AFRICA (Libia Buerat/Sirte, Tunisia & Algeri) ─────────────────────────
  if (fid === 'LYSR') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'El Agheila & Sirte — Avanzata 8ª Armata verso Buerat (Dic 1942)',
      adminEntity: 'British Military Administration — 8th Army (Gen. Bernard Montgomery)',
      note: '31 Dicembre 1942: dopo il cedimento della linea di El Agheila a metà dicembre, l\'8ª Armata britannica occupa Sirte e incalza la Panzerarmee Afrika verso la linea di Buerat in Tripolitania orientale.',
    };
  }
  if (fid === 'LYMI' || fid === 'LYTB') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: le forze italo-tedesche sono attestate sulla linea difensiva di Buerat / ovest di Sirte in Tripolitania orientale. Anti-anacronismo: Tripoli resta ancora in mano italiana (cadrà il 23 gennaio 1943).`,
    };
  }
  if (fid === 'LYMQ' || fid === 'LYSB') {
    return {
      ...res,
      o: 'ITA',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: la colonna della France Libre del Gen. Philippe Leclerc ha avviato a fine dicembre l'avanzata dal Ciad verso le oasi meridionali del Fezzan (Sebha e Murzuch cadranno nel gennaio 1943).`,
    };
  }
  if (TUNISIA_UK_FIDS.has(fid)) {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: `${fid === 'TN32' ? 'Jendouba / Souk El Arba' : 'Le Kef'} — Fronte Occidentale Alleato (1ª Armata UK · Dic 1942)`,
      adminEntity: 'British First Army (Gen. Kenneth Anderson) — Protettorato di Tunisia (Settore Alleato)',
      note: '31 Dicembre 1942: dopo la corsa su Tunisi arrestata dall\'Asse a Longstop Hill (22–25 dic), la 1ª Armata britannica presidia la fascia occidentale tunisina lungo il confine algerino.',
    };
  }
  if (TUNISIA_USA_FIDS.has(fid)) {
    return {
      ...res,
      o: 'USA',
      fac: 'Alleati',
      name: `${fid === 'TN42' ? 'Kassérine & Dorsale Occidentale' : 'Gafsa'} — Presidio Alleato (Dic 1942)`,
      adminEntity: 'U.S. Army (II Corps / Combat Command) & XIX Corps Français — Tunisia Occidentale',
      note: '31 Dicembre 1942: avanguardie americane e francesi d\'Algeri presidiano la dorsale occidentale e i passi verso l\'Algeria. Anti-anacronismo: la battaglia del Passo di Kasserine avverrà solo nel febbraio 1943.',
    };
  }
  if (fid === 'TN72') {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: 'Tozeur — Fianco Sahariano Francese (Alto Commissariato d\'Algeri · Dic 1942)',
      adminEntity: 'Alto Commissariato Francese d\'Algeri (Gen. Henri Giraud) — XIX Corps',
      note: '31 Dicembre 1942: il settore sahariano sud-occidentale di Tozeur resta tenuto dalle forze francesi d\'Algeri allineate agli Alleati, proteggendo il fianco meridionale verso gli Chott.',
    };
  }
  if (TUNISIA_COAST_GER_FIDS.has(fid)) {
    return {
      ...res,
      o: 'GER',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: l'Asse consolida il controllo di Tunisi, Biserta e dell'intera fascia costiera orientale (Sousse, Sfax, Gabès), bloccando l'avanzata alleata a Longstop Hill (22–25 dic). Anti-anacronismo: la sacca di Tunisia resisterà fino al 13 maggio 1943.`,
    };
  }
  if (fid === 'DZ16') {
    return {
      ...res,
      o: 'FRA',
      fac: 'Alleati',
      name: 'Algeri — Alto Commissariato Francese (Assassinio Darlan & Nomina Giraud · Dic 1942)',
      adminEntity: 'Haut-Commissariat de France en Afrique (Gen. Henri Giraud dal 26 Dic 1942)',
      note: '31 Dicembre 1942: dopo il cessate il fuoco di novembre (Torch), l\'ammiraglio François Darlan viene assassinato il 24 dicembre 1942 da Fernand Bonnier de La Chapelle; il gen. Henri Giraud subentra come Alto Commissario il 26 dicembre. Anti-anacronismo: il CFLN di de Gaulle e Giraud nascerà solo il 3 giugno 1943.',
    };
  }

  // ── 3. CORNO D'AFRICA & COLONIE FRANCESI ──────────────────────────────────────────
  if (fid === 'HIST_XX_FRENCH_SOMALILAND') {
    return {
      ...res,
      o: 'FFL',
      fac: 'Alleati',
      name: 'Côte Française des Somalis — Gibuti Ralliée alla France Libre (28 Dic 1942)',
      adminEntity: 'France Libre — Côte Française des Somalis (Croix de Lorraine · 28 Dic 1942)',
      note: '28 Dicembre 1942: dopo il lungo blocco navale alleato e il crollo di Vichy post-Fall Anton, la Costa Francese dei Somali (Gibuti) aderisce ufficialmente alla France Libre del gen. de Gaulle (bandiera tricolore con Croce di Lorena rossa).',
    };
  }
  if (fid === 'HIST_XX_MADAGASCAR_FRANCE') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: 'Madagascar — Transizione UK alla France Libre (Accordo Dic 1942)',
      adminEntity: 'British Military Administration / Transizione alla France Libre (Gen. Paul Legentilhomme)',
      note: '31 Dicembre 1942: dopo la resa di Vichy ad Ambalavao (6 nov 1942), Londra e la France Libre siglano a dicembre l\'accordo per il trasferimento amministrativo dell\'isola al gen. Paul Legentilhomme (effettivo nel gennaio 1943).',
    };
  }
  if (fid === 'ETSO' || fid === 'ETSO_SOUTH_IT') {
    return {
      ...res,
      o: 'UK',
      fac: 'Alleati',
      name: fid === 'ETSO'
        ? 'Ogaden & Haud (Reserved Areas) — Amministrazione Militare Britannica (BMA · 1942)'
        : 'Basso Ogaden — Amministrazione Militare Britannica (BMA · 1942)',
      adminEntity: 'British Military Administration (BMA) — Ogaden & Haud Reserved Areas (Accordo Anglo-Etiope 31 Gen 1942)',
      note: '31 Dicembre 1942: con l\'Accordo Anglo-Etiope del 31 gennaio 1942 il Regno Unito riconosce la piena sovranità dell\'imperatore Haile Selassie sull\'Impero d\'Etiopia, mantenendo però sotto temporanea amministrazione militare britannica (BMA) l\'Ogaden, le Reserved Areas dell\'Haud e il corridoio ferroviario per Gibuti.',
    };
  }
  if (fid.startsWith('ET') && res.o === 'ETH') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: sovranità pienamente restaurata dell'Imperatore Haile Selassie I (Accordo Anglo-Etiope, 31 gennaio 1942 · bandiera verde-giallo-rossa con Leone di Giuda).`,
    };
  }
  if (fid === 'FRY10' || fid === 'FRY20' || fid === 'FRY30') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: residuo possedimento d'oltremare ancora fedele al governo di Vichy (insieme alla Francia metropolitana occupata e all'Indocina sotto controllo di fatto giapponese).`,
    };
  }

  // ── 4. BALCANI — REPUBBLICA PARTIGIANA DI BIHAĆ (AVNOJ, NOV–DIC 1942) ─────────────
  if (fid === 'BA_HIST_APZB' || fid === 'BA_HIST_DAYTON_WEST') {
    return {
      ...res,
      o: 'DFJ',
      fac: 'Alleati',
      name: 'Repubblica di Bihać — Territorio Libero Partigiano (AVNOJ · Nov–Dic 1942)',
      adminEntity: 'NOVJ / AVNOJ — Consiglio Antifascista di Liberazione Popolare della Jugoslavia (Bihać, 26–27 Nov 1942)',
      note: '31 Dicembre 1942: dopo la conquista partigiana di Bihać (4 novembre 1942), i partigiani di Josip Broz Tito consolidano un vasto territorio libero in Bosnia nord-occidentale ("Repubblica di Bihać"), sede della 1ª sessione dell\'AVNOJ (26–27 novembre 1942, bandiera tricolore con stella rossa a cinque punte).',
    };
  }

  // ── 5. PACIFICO, SUD-EST ASIATICO & CINA ──────────────────────────────────────────
  if (fid === 'PGNPP') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      name: 'Buna–Gona (Papua) — Gona Caduta (9 Dic), Buna e Sanananda Resistono',
      adminEntity: 'Impero del Giappone — Distaccamento dei Mari del Sud (Assediato · 31 Dic 1942)',
      note: '31 Dicembre 1942: dopo la riconquista australiana di Kokoda (2 nov) e la caduta di Gona (9 dic), le forze USA e australiane combattono ancora per le ultime difese giapponesi a Buna (cadrà il 2 gennaio 1943) e Sanananda (22 gennaio 1943).',
    };
  }
  if (fid === 'MM_RAN') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: Amministrazione Esecutiva Birmana collaborazionista guidata da Ba Maw (1° agosto 1942) sotto occupazione militare giapponese. Anti-anacronismo: lo Stato indipendente di Birmania nascerà solo il 1° agosto 1943.`,
    };
  }
  if (fid === 'MM_RAK') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: a fine dicembre parte una limitata controffensiva britannica nell'Arakan settentrionale lungo la penisola di Mayu, mentre quasi tutta la Birmania resta sotto controllo giapponese.`,
    };
  }
  if (fid === 'PH00') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: Filippine interamente sotto occupazione militare giapponese (caduta di Manila 2 gen, Bataan 9 apr, Corregidor 6 mag). Anti-anacronismo: nessuna Seconda Repubblica Filippina fino al 14 ottobre 1943.`,
    };
  }
  if (fid === 'US_AK_ALEUTIANS_WEST') {
    return {
      ...res,
      o: 'JAP',
      fac: 'Asse',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: le isole statunitensi di Attu e Kiska restano saldamente presidiate dal Giappone (giugno 1942). Anti-anacronismo: riconquista USA solo tra maggio e agosto 1943.`,
    };
  }
  if (fid === 'CHN_YUNNAN') {
    return {
      ...res,
      o: 'CHI',
      fac: 'Alleati',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: dopo la conquista della Birmania (maggio), le truppe giapponesi sono attestate sul fiume Salween nello Yunnan occidentale (Tengchong, Longling); Kunming e Chongqing restano salde sotto il KMT.`,
    };
  }
  if (res.o === 'WJ_CHI') {
    return {
      ...res,
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: il regime di Wang Jingwei a Nanchino conserva ancora la bandiera con pennone triangolare giallo (WJ_CHI_1940, rimosso solo nel febbraio 1943).`,
    };
  }

  // ── 6. AMERICA LATINA (Protocollo di Rio de Janeiro, 29 Gen 1942) ──────────────────
  if (fid === 'HIST_EC_ORI_ECUADOR_ORIENTE') {
    return {
      ...res,
      o: 'PRU',
      fac: 'Neutrale',
      note: `${res.note ? res.note + ' ' : ''}31 Dicembre 1942: il Protocollo di Rio de Janeiro (29 gennaio 1942) assegna al Perù i vasti bacini amazzonici contesi (Maynas / Alto Marañón e Napo), lasciando ~78 km sulla Cordillera del Cóndor non demarcati (future guerre del 1981 e 1995).`,
    };
  }

  return res;
}
