/**
 * Modulo Geostorico Integrale ADM1 del Ciad (24 Entità Watertight `TD_*`, Steps 0–57: GEN 1936 – DIC 1980).
 *
 * Fonti ed impalcature costituzionali e belliche storiche applicate con rigore:
 * - 1936–1940 (Steps 0–5): Territoire du Tchad nell'AEF (`F_AEF`); Governatore Félix Éboué dal Nov 1938; difesa del confine contro la rivendicazione Mussolini–Laval (7 Gen 1935) su `TD_AOUZOU`; mobilitazione RTST.
 * - Ago 1940–Set 1945 (Steps 6–18): Ralliement del 26 Ago 1940 alla Francia Libera (`FFL_AEF`); colonne sahariane di Leclerc da Fort-Lamy / Largeau (`TD_BO`) e Tibesti (`TD_TI`) verso Kufra e il Fezzan.
 * - 1946–1959 (Steps 19–36): Territoire d'Outre-Mer (`FRA` · Union Française), Loi-Cadre Defferre (1956), poi Repubblica Autonoma nella Comunità Francese (Step 35 PM Gabriel Lisette, Step 36 co-bandiera `TCD_1959` dal 6 Nov 1959, PM François Tombalbaye).
 * - 1960–1964 (Steps 37–41): Indipendenza della Repubblica del Ciad (`TCD`, 11 Ago 1960 · Pres. François Tombalbaye · capitale Fort-Lamy).
 * - 1965 (Step 42): Ritiro militare francese dal BET (Gen 1965) e scoppio della Guerra Civile con la rivolta fiscale di Mangalmé nel Guéra (`TD_GR`, 1° Nov 1965).
 * - 1966–1967 (Steps 43–44): Fondazione del FROLINAT a Nyala (22 Giu 1966, Ibrahim Abatcha); guerriglia rurale in Guéra (`TD_GR`), Salamat (`TD_SA`), Ouaddaï (`TD_OD`), Sila (`TD_SI`), Wadi Fira (`TD_WF`) e Batha (`TD_BA`).
 * - 1968–1972 (Steps 45–49): Ammutinamento di Aouzou (Mar 1968) ed estensione della rivolta al Tibesti (`TD_TI` -> `TCD_FROLINAT`); spedizioni francesi Opération Tchad / Limousin / Bison (1969–71); ridenominazione di Fort-Archambault in Sarh (Lug 1972 · Step 49).
 * - 1973–1976 (Steps 50–53): Occupazione militare ed annessione de facto libica della Striscia di Aouzou (`TD_AOUZOU` -> `LBY`, 1973); ridenominazione di Fort-Lamy in N'Djamena (Set 1973 · Step 50); golpe del CSM di Félix Malloum (13 Apr 1975); rottura Habré–Goukouni (Ott 1976).
 * - 1977 (Step 54): Caduta di Bardaï (Giu–Lug 1977) e Zouar sotto FAP/FROLINAT (`TD_TI`, `TD_EO` -> `TCD_FROLINAT`); roccaforte FAN di Hissène Habré sul confine est (`TD_EE` -> `TCD_FAN`); `TD_AOUZOU` (`LBY`).
 * - 1978 (Step 55): Caduta di Faya-Largeau (`TD_BO`, 18 Feb 1978) -> tutto il BET sotto `TCD_FROLINAT`; arresto ribelle ad Ati/Salal/Djedda (`TD_BA`) grazie all'intervento francese Opération Tacaud (`FRA` co-flag su `TCD`, Apr 1978) & Carta Fondamentale Malloum–Habré (29 Ago 1978).
 * - 1979 (Step 56): Prima Battaglia di N'Djamena (Feb–Mar 1979), Accordi di Kano/Lagos -> Governo GUNT di Goukouni Oueddei (`TCD` + `FRA` Tacaud su Centro/Nord), bastione orientale `FAN` di Habré (`TCD_FAN` su `TD_WF`, `TD_OD`, `TD_SI`, `TD_EE`, `TD_GR`, `TD_SA`) e autonomia de facto del Sud cotoniero sotto Kamougué (`TCD_FAT`).
 * - 1980 (Step 57): Evacuazione francese di Maggio; Seconda Battaglia di N'Djamena (21 Mar – 15 Dic 1980): intervento corazzato massiccio della Libia (`LBY` co-flag su `TCD`) che riconquista Faya-Largeau e occupa N'Djamena il 15 Dic 1980, costringendo Habré (`TCD_FAN`) al ripiegamento ad est (`TD_WF`, `TD_OD`, `TD_SI`, `TD_EE`), mentre Kamougué (`TCD_FAT`) mantiene il Sud cotoniero e `TD_AOUZOU` resta a `LBY`.
 */

import { ResolvedTerritory } from '../types';
import { makeResult } from './georesolver';

export type ChadZone = 'AOUZOU' | 'BET' | 'EAST_BELT' | 'CENTER_CAPITAL' | 'SOUTH_COTTON';

export interface ChadProvinceSpec {
  id: string;
  iso: string;
  name: string;
  colonialName: string;
  hub: string;
  zone: ChadZone;
  detail: string;
}

const RAW_TCD_REGIONS: Array<[string, string, string, string, string, ChadZone, string]> = [
  ['TD_AOUZOU', 'TD-AOZ', 'Striscia di Aouzou', 'Zone Frontalière Aozou (Revendication 1935)', 'Aozou', 'AOUZOU', 'Corridoio sahariano di circa 105.000 km² lungo il massiccio del Tibesti settentrionale tra il 21° e il 23° N, delimitato dal trattato franco-italiano non ratificato Mussolini–Laval del 7 gennaio 1935.'],
  ['TD_TI', 'TD-TI', 'Tibesti', 'Territoire Militaire du BET — Tibesti', 'Bardaï & Zouar', 'BET', 'Massiccio vulcanico sahariano dell’Emi Koussi e di Bardaï–Zouar, roccaforte dei nomadi Toubou Teda guidati dal Derdeï lungo le piste carovaniere verso il Fezzan.'],
  ['TD_BO', 'TD-BO', 'Borkou', 'Territoire Militaire du BET — Borkou', 'Faya-Largeau', 'BET', 'Oasi e palmeto di {LARGEAU} ai margini della depressione del Bodélé, perno logistico e militare del Sahara centrale tra il bacino del Ciad e le oasi libiche.'],
  ['TD_EO', 'TD-EO', 'Ennedi Ouest', 'Territoire Militaire du BET — Ennedi Occidentale', 'Fada & Ounianga Kebir', 'BET', 'Altopiani desertici e gole rocciose fra i laghi di Ounianga Kebir e la guarnigione di Fada lungo le piste carovaniere provenienti da Cufra.'],
  ['TD_EE', 'TD-EE', 'Ennedi Est', 'Territoire Militaire du BET — Ennedi Orientale', 'Amdjarass & Bahaï', 'BET', 'Altopiano desertico orientale al confine con il Darfur ({SUDAN}), corridoio carovaniero storico tra l’oued Hawar e il massiccio dell’Ennedi.'],
  ['TD_WF', 'TD-WF', 'Wadi Fira (Biltine)', 'Circonscription du Biltine', 'Biltine & Guéréda', 'EAST_BELT', 'Altopiano saheliano di Biltine fra il massiccio dell’Ennedi e l’Ouaddaï al confine con il Darfur ({SUDAN}).'],
  ['TD_OD', 'TD-OD', 'Ouaddaï', 'Département du Ouaddaï', 'Abéché & Adré', 'EAST_BELT', 'Storico Sultanato del Wadai centrato su Abéché, nodo militare e carovaniero orientale verso il Darfur ({SUDAN}).'],
  ['TD_SI', 'TD-SI', 'Sila', 'Subdivision de Goz Beïda (Dar Sila)', 'Goz Beïda', 'EAST_BELT', 'Settore meridionale del Dar Sila attorno a Goz Beïda lungo i confini orientali con il Darfur ({SUDAN}) e l’alto Bahr Azoum.'],
  ['TD_GR', 'TD-GR', 'Guéra', 'Département du Guéra', 'Mongo & Mangalmé', 'EAST_BELT', 'Massiccio granitico centrale del Guéra attorno a Mongo e Mangalmé, area cerniera fra le province saharo-saheliane e l’arco meridionale.'],
  ['TD_BA', 'TD-BA', 'Batha', 'Département du Batha', 'Ati & Oum Hadjer', 'EAST_BELT', 'Fascia saheliana centrale del lago Fitri e di Ati–Oum Hadjer lungo l’asse stradale strategico {CAPITAL}–Abéché.'],
  ['TD_SA', 'TD-SA', 'Salamat', 'Département du Salamat', 'Am Timan', 'EAST_BELT', 'Bacino alluvionale sudorientale del Bahr Salamat attorno ad Am Timan tra {OUBANGUI} e il Darfur ({SUDAN}).'],
  ['TD_ND', 'TD-ND', 'N’Djamena', 'Fort-Lamy (Chef-lieu AEF)', 'N’Djamena', 'CENTER_CAPITAL', 'Piazza amministrativa e strategica alla confluenza tra i fiumi Chari e Logone di fronte al Camerun; capoluogo di {CAPITAL} fin dalla fondazione coloniale del 1900.'],
  ['TD_CB', 'TD-CB', 'Chari-Baguirmi', 'Département du Chari-Baguirmi', 'Massenya & Bousso', 'CENTER_CAPITAL', 'Storico Sultanato del Baguirmi a sud-est di {CAPITAL} lungo il corso medio-inferiore del fiume Chari.'],
  ['TD_HL', 'TD-HL', 'Hadjer-Lamis', 'Circonscription de Massakory / Bokoro', 'Massakory & Bokoro', 'CENTER_CAPITAL', 'Retroterra nord-orientale immediato di {CAPITAL} e cerniera viaria verso Ati, il Chari e le sponde sud-orientali del Lago Ciad.'],
  ['TD_KA', 'TD-KA', 'Kanem', 'Département du Kanem', 'Mao & Rig-Rig', 'CENTER_CAPITAL', 'Storico cuore saheliano dell’Impero di Kanem-Bornu a nord-est del Lago Ciad attorno a Mao, lungo la direttrice settentrionale verso il BET.'],
  ['TD_BG', 'TD-BG', 'Bahr el Gazel', 'Subdivision de Moussoro (Bahr el Gazel)', 'Moussoro & Salal', 'CENTER_CAPITAL', 'Asse desertico e uadi fossile di Salal–Moussoro fra {LARGEAU} e {CAPITAL}, cerniera tra la piana del Djourab e il sahel centrale.'],
  ['TD_LC', 'TD-LC', 'Lac', 'Département du Lac', 'Bol', 'CENTER_CAPITAL', 'Arcipelago e polder fertili della sponda nord-orientale del Lago Ciad attorno a Bol al crocevia con Nigeria, Niger e Camerun.'],
  ['TD_ME', 'TD-ME', 'Mayo-Kebbi Est', 'Département du Mayo-Kebbi Orientale', 'Bongor', 'SOUTH_COTTON', 'Fascia agricola e pescosa lungo il fiume Logone attorno a Bongor al confine settentrionale del Camerun.'],
  ['TD_MO', 'TD-MO', 'Mayo-Kebbi Ouest', 'Département du Mayo-Kebbi Occidentale', 'Pala & Léré', 'SOUTH_COTTON', 'Polo agricolo e minerario sudoccidentale di Pala e Léré lungo le valli tra il basso Logone e il Camerun settentrionale.'],
  ['TD_TA', 'TD-TA', 'Tandjilé', 'Département de la Tandjilé', 'Laï & Kélo', 'SOUTH_COTTON', 'Pianura alluvionale tra Logone Occidentale e Logone Orientale attorno a Laï e Kélo, parte fertile del «Tchad utile» cotoniero.'],
  ['TD_LO', 'TD-LO', 'Logone Occidental', 'Département du Logone Occidentale', 'Moundou', 'SOUTH_COTTON', 'Cuore economico cotoniero di Moundou nel sud-ovest ciadiano, popolato principalmente dalle comunità Sara del bacino del Logone.'],
  ['TD_LR', 'TD-LR', 'Logone Oriental', 'Département du Logone Orientale', 'Doba & Goré', 'SOUTH_COTTON', 'Fascia meridionale cotoniera e fluviale di Doba e Goré lungo il confine con {OUBANGUI}.'],
  ['TD_MA', 'TD-MA', 'Mandoul', 'Subdivision de Koumra (Mandoul)', 'Koumra & Moïssala', 'SOUTH_COTTON', 'Distretto agricolo e cotoniero meridionale di Koumra e Moïssala lungo l’asse tra Doba e {FORT_ARCHAMBAULT}.'],
  ['TD_MC', 'TD-MC', 'Moyen-Chari', 'Département du Moyen-Chari', 'Sarh', 'SOUTH_COTTON', 'Polo fluviale meridionale di {FORT_ARCHAMBAULT} sullo Chari verso {OUBANGUI}, storica base economica cotoniera del sud ciadiano.'],
];

export const CHAD_PROVINCES_META: Record<string, ChadProvinceSpec> = Object.fromEntries(
  RAW_TCD_REGIONS.map(([id, iso, name, colonialName, hub, zone, detail]) => [
    id,
    { id, iso, name, colonialName, hub, zone, detail },
  ])
);

export const CHAD_ADM1_IDS: ReadonlySet<string> = new Set(Object.keys(CHAD_PROVINCES_META));

const CAPITAL_OR_HUB_LABEL = (meta: ChadProvinceSpec, s: number): string =>
  meta.id === 'TD_ND' && s < 50
    ? 'Fort-Lamy'
    : meta.id === 'TD_MC' && s < 49
    ? 'Fort-Archambault'
    : meta.id === 'TD_BO' && s < 37
    ? 'Largeau'
    : meta.hub;

const getRegionDisplayName = (meta: ChadProvinceSpec, s: number): string => {
  if (meta.id === 'TD_ND') return s < 50 ? 'Fort-Lamy' : 'N’Djamena';
  if (meta.id === 'TD_MC') return s < 49 ? 'Moyen-Chari (Fort-Archambault)' : 'Moyen-Chari (Sarh)';
  if (meta.id === 'TD_BO' && s < 37) return 'Borkou (Largeau)';
  return meta.name;
};

const getRegionGeoDetail = (meta: ChadProvinceSpec, s: number): string =>
  meta.detail
    .replace(/\{CAPITAL\}/g, s < 50 ? 'Fort-Lamy' : 'N’Djamena')
    .replace(/\{FORT_ARCHAMBAULT\}/g, s < 49 ? 'Fort-Archambault' : 'Sarh')
    .replace(/\{LARGEAU\}/g, s < 37 ? 'Largeau' : 'Faya-Largeau')
    .replace(/\{OUBANGUI\}/g, s < 35 ? 'l’Oubangui-Chari' : 'la Repubblica Centrafricana')
    .replace(/\{SUDAN\}/g, s < 33 ? 'Sudan Anglo-Egiziano' : 'Sudan');

export function resolveChadProvince(feature: any, step: number): ResolvedTerritory {
  const props = feature?.properties || {};
  const rawId = String(feature?.id || props.id || props.NUTS_ID || '').toUpperCase().trim().replace('-', '_');
  const meta = CHAD_PROVINCES_META[rawId] || CHAD_PROVINCES_META['TD_ND'];
  const s = Math.max(0, step);
  const isNorth = meta.zone === 'AOUZOU' || meta.zone === 'BET';
  const isSouth = meta.zone === 'SOUTH_COTTON';
  const isEast = meta.zone === 'EAST_BELT';
  const hub = CAPITAL_OR_HUB_LABEL(meta, s);
  const regionName = getRegionDisplayName(meta, s);
  const regionDetail = getRegionGeoDetail(meta, s);

  // 1936 – Maggio 1940 (AEF)
  if (s <= 5) {
    if (s >= 5) {
      return makeResult(
        'F_AEF',
        `${regionName} — Territoire du Tchad (AEF · Mobilitazione RTST, 1939–40)`,
        `${regionDetail} Mobilitazione del Régiment de Tirailleurs Sénégalais du Tchad (RTST · Col. Jean-Baptiste Marchand) sotto il Governatore Félix Éboué per sorvegliare il confine sahariano verso la Libia italiana.`,
        undefined,
        `Gouvernement Général de l'AEF — ${meta.colonialName} (Gov. Félix Éboué · Fort-Lamy)`
      );
    }
    if (s >= 2) {
      return makeResult(
        'F_AEF',
        `${regionName} — Territoire du Tchad (AEF · Gov. Félix Éboué, Riarmo Tibesti/Aouzou)`,
        `${regionDetail} Dal novembre 1938 il Governatore Félix Éboué rafforza i presidi sahariani del Tibesti e dell'Ennedi per respingere le rivendicazioni fasciste sulla Striscia di Aouzou (trattato Mussolini–Laval 1935 mai ratificato dalla Francia).`,
        undefined,
        `Gouvernement Général de l'AEF — ${meta.colonialName} (Gov. Félix Éboué · Nov 1938)`
      );
    }
    return makeResult(
      'F_AEF',
      `${regionName} — Territoire du Tchad (AEF · ${hub})`,
      `${regionDetail} ${isNorth ? 'Territorio militare sahariano del BET presidiato da compagnie mehariste.' : isSouth ? 'Distretto cotoniero sottoposto al monopolio della Cotonfran.' : 'Suddivisione amministrativa saheliana dell’AEF coordinata da Fort-Lamy.'}`,
      undefined,
      `Gouvernement Général de l'AEF — ${meta.colonialName} (Fort-Lamy)`
    );
  }

  // Agosto 1940 – Settembre 1945 (Francia Libera · Ralliement di Félix Éboué & Colonna Leclerc)
  if (s <= 18) {
    const isKufraMoment = s === 8;
    const isEndWar = s >= 15;
    return makeResult(
      'FFL_AEF',
      isKufraMoment
        ? `${regionName} — Ciad Francia Libera (Giuramento di Kufra · Colonna Leclerc, 1941)`
        : `${regionName} — Tchad (Afrique Française Libre · Ralliement 26 Ago 1940)`,
      isKufraMoment
        ? `${regionDetail} Il 1° marzo 1941 le forze della Colonna Leclerc partite da Fort-Lamy e Largeau (TD_BO) espugnano l'oasi libica di Kufra pronunciando il celebre Giuramento di Kufra («Strasbourg»).`
        : isEndWar
        ? `${regionDetail} Base strategica dell'aerovia alleata di Takoradi e trampolino della 2e DB / Colonna Leclerc fino alla vittoria alleata del 1945.`
        : `${regionDetail} Il 26 agosto 1940 il Governatore Félix Éboué e il Col. Marchand schierano per primi il Ciad con la Francia Libera di De Gaulle (Colonna Leclerc & RTST).`,
      'Alleati',
      s === 6
        ? `Afrique Française Libre — ${meta.colonialName} (Gov. Félix Éboué & Col. Marchand)`
        : `Afrique Française Libre — ${meta.colonialName} (Gén. Philippe Leclerc / Francia Combattente)`
    );
  }

  // 1946 – 1959 (Quarta/Quinta Repubblica · Union Française, Loi-Cadre 1956, Repubblica Autonoma 1958 & Comunità Francese)
  if (s <= 36) {
    if (s === 36) {
      return makeResult(
        'FRA',
        `${regionName} — Repubblica Autonoma del Ciad (Comunità Francese · TCD_1959)`,
        `${regionDetail} Dal 6 novembre 1959 la Repubblica autonoma del Ciad (PM François Tombalbaye) adotta il tricolore blu-giallo-rosso (TCD_1959) restando membro della Comunità Francese verso la piena indipendenza.`,
        'Alleati',
        `Communauté Française — République du Tchad (${regionName} · PM François Tombalbaye · Bandiera TCD_1959)`
      );
    }
    if (s === 35) {
      return makeResult(
        'FRA',
        `${regionName} — Repubblica Autonoma del Ciad (Proclamata 28 Nov 1958 · PM Gabriel Lisette)`,
        `${regionDetail} Il 28 novembre 1958 il Ciad è proclamato Repubblica Autonoma all'interno della Comunità Francese (Quinta Repubblica), guidata dal governo di Gabriel Lisette.`,
        'Alleati',
        `Communauté Française — République Autonoma du Tchad (${regionName} · PM Gabriel Lisette)`
      );
    }
    const isLoiCadre = s >= 33;
    return makeResult(
      'FRA',
      `${regionName} — Territoire du Tchad (${isLoiCadre ? 'Loi-Cadre Defferre · Autonomia Interna' : 'Union Française · TOM'})`,
      isNorth
        ? `${regionDetail} Il BET (Borkou-Ennedi-Tibesti) rimane sotto diretta amministrazione militare dell’Esercito Francese nel quadro della ${isLoiCadre ? 'Loi-Cadre del 1956' : 'Quarta Repubblica (TOM dal 1946)'}.`
        : `${regionDetail} ${isLoiCadre ? 'Dopo la Loi-Cadre Defferre (giu 1956) l’Assemblea territoriale guidata dal PPT di Gabriel Lisette esercita crescenti poteri interni.' : 'Territorio d’Oltremare dell’AEF nell’Union Française (dal 1946 abolizione del lavoro forzato nel cotone · Legge Houphouët-Boigny).'}`,
      'Alleati',
      `${isLoiCadre ? 'AEF / Loi-Cadre Defferre' : 'Union Française'} — ${meta.colonialName}`
    );
  }

  // 1960 – 1964 (Steps 37–41): Indipendenza, Stato monopartitico PPT, Presidio militare francese ancora nel BET
  if (s <= 41) {
    return makeResult(
      'TCD',
      `${regionName} — Repubblica del Ciad (Pres. François Tombalbaye · ${hub})`,
      `${regionDetail} Repubblica del Ciad indipendente dall'11 agosto 1960 sotto il Presidente François Tombalbaye (regime monopartitico PPT dal 1962). ${isNorth ? 'Le truppe francesi mantengono tuttora l’amministrazione militare diretta del BET secondo gli accordi di difesa del 1960.' : ''}`,
      'Neutrale',
      `République du Tchad — ${regionName} (Pres. François Tombalbaye · Fort-Lamy)`
    );
  }

  // 1965 (Step 42): Evacuazione BET & Rivolta Fiscale di Mangalmé (1° Nov 1965 — Inizio Guerra Civile)
  if (s === 42) {
    if (meta.id === 'TD_GR') {
      return makeResult(
        'TCD',
        'Guéra — Rivolta di Mangalmé (1° Nov 1965 · Inizio della Guerra Civile del Ciad)',
        "1° Novembre 1965 (Mangalmé / Mongo — Regione del Guéra): le esazioni fiscali del governo meridionale di François Tombalbaye scatenano un'insurrezione armata contadina a Mangalmé (~500 vittime), segnando l'inizio storico della Prima Guerra Civile Ciadiana.",
        'Neutrale',
        'République du Tchad — Insurrezione di Mangalmé nel Guéra (1° Nov 1965 · Pre-FROLINAT)'
      );
    }
    return makeResult(
      'TCD',
      `${regionName} — Repubblica del Ciad (${isNorth ? 'Evacuazione Francese del BET Gen 1965' : 'Pres. Tombalbaye'})`,
      isNorth
        ? `${regionDetail} Nel gennaio 1965 l'Esercito Francese cede al governo Tombalbaye l'amministrazione diretta del BET, generando gravi tensioni con le popolazioni Toubou del Tibesti.`
        : `${regionDetail} Stato d'allerta interno dopo la rivolta scoppiata il 1° novembre 1965 a Mangalmé nel vicino Guéra.`,
      'Neutrale',
      `République du Tchad — ${regionName} (Pres. François Tombalbaye · 1965)`
    );
  }

  // 1966 – 1967 (Steps 43–44): Nascita del FROLINAT a Nyala (22 Giu 1966) & Guerriglia nel Centro-Est
  if (s <= 44) {
    return makeResult(
      'TCD',
      `${regionName} — Repubblica del Ciad (${isEast ? 'Guerriglia Rurale FROLINAT · Abatcha' : 'Pres. François Tombalbaye'})`,
      isEast
        ? `${regionDetail} Dopo la fondazione del FROLINAT a Nyala (Sudan) il 22 giugno 1966 da parte di Ibrahim Abatcha, colonne ribelli conducono intensa guerriglia rurale nell'arco centro-orientale (Guéra, Salamat, Ouaddaï, Batha, Wadi Fira) mentre Fort-Lamy tiene i capoluoghi.`
        : `${regionDetail} Repubblica del Ciad sotto François Tombalbaye mentre nel Centro-Est infuria la guerriglia FROLINAT di Ibrahim Abatcha (fondato il 22 giu 1966).`,
      'Neutrale',
      `République du Tchad — ${regionName} (${isEast ? 'Guerriglia FROLINAT Attiva dal 1966' : 'Pres. Tombalbaye'})`
    );
  }

  // 1968 – 1972 (Steps 45–49): Rivolta di Aouzou (1968), FROLINAT / CCFAN nel Tibesti, Opération Limousin / Bison (1969–71), Sarh (Lug 1972)
  if (s <= 49) {
    if (meta.id === 'TD_TI') {
      return makeResult(
        'TCD_FROLINAT',
        s >= 48
          ? 'Tibesti — Roccaforte FROLINAT / CCFAN (Goukouni Oueddei & Hissène Habré · Bardaï)'
          : 'Tibesti — Seconda Armata del FROLINAT (Rivolta Toubou del BET · dal 1968)',
        s >= 48
          ? 'Massiccio montuoso del Tibesti controllato dalle bande armate della Seconda Armata del FROLINAT / CCFAN guidate da Goukouni Oueddei e Hissène Habré fuori dai ristretti presidi urbani di Bardaï e Zouar.'
          : "Dopo l'ammutinamento di Aouzou del marzo 1968 e l'adesione del Derdeï Toubou, le valli impervie del Tibesti passano sotto controllo della Seconda Armata del FROLINAT (Goukouni Oueddei).",
        'Neutrale',
        `FROLINAT / Seconda Armata — Bastione Montuoso del Tibesti (${hub})`
      );
    }
    return makeResult(
      'TCD',
      `${regionName} — Repubblica del Ciad (${s >= 46 && s <= 48 && isEast ? 'Controffensiva Franco-Ciadiana Op. Limousin' : `Pres. Tombalbaye · ${hub}`})`,
      s >= 46 && s <= 48 && isEast
        ? `${regionDetail} Con le operazioni militari francesi Limousin e Bison (apr 1969 – giu 1971, Gen. Cortadellas) le forze governative riprendono il controllo amministrativo delle pianure centro-orientali contro il FROLINAT.`
        : meta.id === 'TD_AOUZOU'
        ? `${regionDetail} Ammutinamento del presidio ad Aouzou (marzo 1968) represso con intervento aerotrasportato francese; l'oasi di Aozou resta sotto sovranità e presidio della Repubblica del Ciad.`
        : `${regionDetail} Repubblica del Ciad sotto François Tombalbaye (capitale ancora Fort-Lamy${s === 49 ? '; dal luglio 1972 Fort-Archambault è ridenominata Sarh nella campagna d’authenticité' : ''}).`,
      'Neutrale',
      `République du Tchad — ${regionName} (Pres. Tombalbaye · ${hub})`
    );
  }

  // 1973 – 1976 (Steps 50–53): Libia annette Aouzou (1973), N'Djamena (Set 1973), Golpe Félix Malloum (1975), Affare Claustre nel Tibesti
  if (s <= 53) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Occupazione Militare & Annessione de facto della Libia (dal 1973)',
        "1973–1976 (Striscia di Aouzou / Oasi di Aozou): la Repubblica Araba Libica di Muammar Gheddafi occupa militarmente e amministra de facto la fascia settentrionale ciadiana (~105.000 km²) invocando l'accordo non ratificato Mussolini–Laval del 1935.",
        'Neutrale',
        'Repubblica Araba Libica — Occupazione della Striscia di Aouzou (dal 1973 · Pre-Jamahiriya)'
      );
    }
    if (meta.id === 'TD_TI') {
      return makeResult(
        'TCD_FROLINAT',
        s >= 53
          ? 'Tibesti — Scissione FROLINAT: FAP di Goukouni Oueddei vs. FAN di Hissène Habré (Ott 1976)'
          : 'Tibesti — Bastione CCFAN / FROLINAT (Bardaï · Affare Claustre 1974–76)',
        s >= 53
          ? 'Nell’ottobre 1976 Goukouni Oueddei rompe con Hissène Habré sull’alleanza con Tripoli e assume la guida delle FAP (Forces Armées Populaires) nel Tibesti mentre Habré ripiega con le FAN verso Biltine ed Ennedi.'
          : 'Roccaforte montuosa del Tibesti controllata dal CCFAN (Hissène Habré & Goukouni Oueddei), al centro della crisi internazionale per il rapimento dell’archeologa Françoise Claustre a Bardaï (apr 1974).',
        'Neutrale',
        'FROLINAT / CCFAN–FAP — Massiccio del Tibesti (Bardaï & Zouar)'
      );
    }
    const isMalloum = s >= 52;
    return makeResult(
      'TCD',
      isMalloum
        ? `${regionName} — Repubblica del Ciad (Giunta Militare CSM · Gen. Félix Malloum, dal 13 Apr 1975)`
        : `${regionName} — Repubblica del Ciad (Authenticité · N’Djamena 1973)`,
      isMalloum
        ? `${regionDetail} Il 13 aprile 1975 un colpo di Stato militare uccide François Tombalbaye e insedia il Consiglio Militare Supremo (CSM) guidato dal Gen. Félix Malloum a N'Djamena.`
        : `${regionDetail} Nel settembre 1973, nel quadro della campagna di «authenticité» di Tombalbaye, Fort-Lamy viene ridenominata N'Djamena (dopo Sarh nel luglio 1972).`,
      'Neutrale',
      isMalloum
        ? `République du Tchad — CSM Gen. Félix Malloum (${hub})`
        : `République du Tchad — Pres. François Tombalbaye (${hub})`
    );
  }

  // 1977 (Step 54): Presa FROLINAT di Bardaï (Giu–Lug 1977) & Tibesti/Ennedi Ovest · Habré sul confine Est · Aouzou LBY
  if (s === 54) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Base Avanzata vs. Ciad · LBY_1977)',
        "La Libia (proclamata Gran Jamahiriya il 2 mar 1977, bandiera verde LBY_1977) trasforma Aozou in base militare e aerea per sostenere l'offensiva del FROLINAT/FAP nel nord del Ciad.",
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (LBY_1977)'
      );
    }
    if (meta.id === 'TD_TI' || meta.id === 'TD_EO') {
      return makeResult(
        'TCD_FROLINAT',
        `${regionName} — FROLINAT / FAP di Goukouni Oueddei (${meta.id === 'TD_TI' ? 'Conquista di Bardaï & Zouar, Lug 1977' : 'Ounianga & Piste del Nord'})`,
        'Tra giugno e luglio 1977 le FAP/FROLINAT di Goukouni Oueddei, armate da Tripoli, espugnano Bardaï e Zouar assumendo il controllo integrale del Tibesti e dell’Ennedi settentrionale alla vigilia dell’offensiva verso il Borkou.',
        'Neutrale',
        `FROLINAT / FAP (Goukouni Oueddei) — ${regionName} (${hub})`
      );
    }
    if (meta.id === 'TD_EE') {
      return makeResult(
        'TCD_FAN',
        'Ennedi Est — Santuario Orientale delle FAN (Hissène Habré · Confine del Sudan)',
        "Dopo la rottura con Goukouni e la Libia sull'occupazione di Aouzou, le Forces Armées du Nord (FAN) di Hissène Habré presidiano le piste orientali dell'Ennedi al confine con il Darfur conducendo negoziati riservati con N'Djamena (Accordo di Khartoum, set 1977).",
        'Neutrale',
        'FAN (Forces Armées du Nord — Hissène Habré) · Ennedi Est / Bahaï'
      );
    }
    return makeResult(
      'TCD',
      `${regionName} — Repubblica del Ciad (CSM Gen. Félix Malloum · N’Djamena & Sud)`,
      `${regionDetail} Il governo militare del Gen. Félix Malloum conserva Faya-Largeau (Borkou), Abéché, N'Djamena e il Sud prima della grande offensiva FROLINAT dell'inizio del 1978.`,
      'Neutrale',
      `République du Tchad — CSM Gen. Félix Malloum (${hub})`
    );
  }

  // 1978 (Step 55): Caduta di Faya-Largeau (18 Feb) -> Tutto il BET al FROLINAT · Battaglia di Ati & Opération Tacaud (FRA co-flag su TCD) · Carta Malloum–Habré
  if (s === 55) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Retrovia Offensiva BET 1978)',
        'Settore nord-ciadiano annesso de facto dalla Libia (LBY), retrovia logistica dell’avanzata FROLINAT su Faya-Largeau del febbraio 1978.',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore di Aouzou (LBY_1977)'
      );
    }
    if (isNorth) {
      return makeResult(
        'TCD_FROLINAT',
        meta.id === 'TD_BO'
          ? 'Borkou (Faya-Largeau) — Conquista FROLINAT / FAP (18 Febbraio 1978)'
          : `${regionName} — Controllo Integrale FROLINAT / FAP sul BET (1978)`,
        'Il 18 febbraio 1978 le colonne FROLINAT di Goukouni Oueddei conquistano Faya-Largeau portando tutto il BET (Borkou-Ennedi-Tibesti, metà nord del Ciad) sotto controllo ribelle prima dell’arresto ad Ati e Djedda.',
        'Neutrale',
        `FROLINAT / FAP (Goukouni Oueddei) — Settore BET (${hub})`
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_BA'
        ? 'Batha (Ati & Djedda) — Arresto Offensiva FROLINAT · Opération Tacaud (Mag–Giu 1978)'
        : `${regionName} — Repubblica del Ciad (Governo Malloum–Habré · Opération Tacaud FRA)`,
      meta.id === 'TD_BA' || meta.id === 'TD_BG'
        ? `${regionDetail} Tra aprile e giugno 1978 i paracadutisti e i Jaguar francesi di Opération Tacaud insieme alle truppe FAT fermano l'avanzata FROLINAT a Salal, Ati e Djedda lungo la Linea Rossa del 15° parallelo.`
        : `${regionDetail} Protetto dall'intervento francese Opération Tacaud (co-bandiera FRA), il 29 agosto 1978 Félix Malloum nomina Hissène Habré Primo Ministro con la Carta Fondamentale.`,
      'Neutrale',
      `République du Tchad — Malloum & PM Habré · Opération Tacaud (FRA · ${hub})`
    );
  }

  // 1979 (Step 56): Frammentazione Post-Lagos: GUNT Goukouni (Nord/Capitale + FRA Tacaud), FAN Habré (Est), FAT Kamougué (Sud Autonomo)
  if (s === 56) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Occupazione Permanente)',
        'La Libia mantiene l’occupazione militare della Striscia di Aouzou lungo tutto il crollo dello Stato centrale ciadiano del 1979.',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore di Aouzou (LBY_1977)'
      );
    }
    if (isSouth) {
      return makeResult(
        'TCD_FAT',
        `${regionName} — Comitato Permanente del Sud / FAT (Col. Kamougué · Autonomia de facto 1979)`,
        `${regionDetail} Dopo le stragi interetniche del febbraio–marzo 1979 a N'Djamena e nel Sud, il Col. Wadel Abdelkader Kamougué organizza le cinque prefetture meridionali sotto il Comitato Permanente del Sud e le Forces Armées Tchadiennes (FAT) come entità amministrativa autonoma.`,
        'Neutrale',
        `Comité Permanent du Sud (FAT — Col. Wadel Abdelkader Kamougué) · ${hub}`
      );
    }
    if (isEast || meta.id === 'TD_EE') {
      return makeResult(
        'TCD_FAN',
        `${regionName} — Settore FAN di Hissène Habré (${hub} · Equilibrio Armato Post-Lagos)`,
        `${regionDetail} Pur nominato Ministro della Difesa nel GUNT di novembre 1979, Hissène Habré mantiene un esercito autonomo (FAN) saldamente radicato nell'arco orientale (Wadi Fira, Ouaddaï, Ennedi Est, Guéra, Salamat) in rotta verso il confronto aperto.`,
        'Neutrale',
        `FAN (Forces Armées du Nord — Hissène Habré) · ${regionName} (${hub})`
      );
    }
    return makeResult(
      'TCD',
      `${regionName} — Ciad GUNT (Pres. Goukouni Oueddei · Accordi di Lagos Nov 1979 · Presidio FRA Tacaud)`,
      `${regionDetail} Dopo la Prima Battaglia di N'Djamena e gli Accordi di Lagos II (agosto–novembre 1979), Goukouni Oueddei guida il Governo di Unione Nazionale di Transizione (GUNT) mentre il contingente francese Opération Tacaud presidia ancora N'Djamena.`,
      'Neutrale',
      `GUNT — Pres. Goukouni Oueddei & Opération Tacaud (FRA · ${hub})`
    );
  }

  // 1990 (Step 67): Idriss Déby (MPS) rovescia Hissène Habré (1–2 Dic 1990); TD_AOUZOU resta occupata da LBY
  if (s >= 67) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Disputa CIG · Ancora Occupata da LBY · Dic 1990)',
        "31 Dicembre 1990 (Striscia di Aouzou): nonostante il rovesciamento di Hissène Habré da parte di Idriss Déby (1–2 dic 1990) sostenuto da Tripoli, la Striscia di Aouzou resta sotto occupazione militare effettiva della Libia (LBY_1977) in attesa della sentenza CIG del 1994.",
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Conteso di Aouzou (Disputa CIG · Dic 1990)'
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (MPS · Idriss Déby Presa del Potere 1–2 Dic 1990)'
        : `${regionName} — Repubblica del Ciad (MPS Idriss Déby · Dic 1990)`,
      meta.id === 'TD_ND'
        ? "1–2 Dicembre – 31 Dicembre 1990 (Ciad — N’Djamena): partito dal Darfur, il Movimento Patriottico di Salvezza (MPS) guidato da Idriss Déby rovescia Hissène Habré ed entra nella capitale il 2 dicembre 1990 (Habré fugge in Camerun)."
        : `${regionDetail} Dopo la vittoria del Movimento Patriottico di Salvezza (MPS) di Idriss Déby (1–2 dic 1990), la regione passa sotto il nuovo governo di N’Djamena.`,
      'Neutrale',
      `République du Tchad — MPS Idriss Déby (2 Dic 1990 · ${hub})`
    );
  }

  // 1989 (Step 66): Accordo di Algeri (31 Ago 1989) su Aouzou — TD_AOUZOU resta occupata da LBY fino alla sentenza CIG del 1994
  if (s >= 66) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Accordo di Algeri 31 Ago 1989 · Deferimento CIG · Ancora LBY)',
        "31 Agosto – 31 Dicembre 1989 (Striscia di Aouzou — Accordo Quadro di Algeri): Ciad e Libia firmano ad Algeri l'accordo per sottoporre la disputa territoriale sulla Striscia di Aouzou alla Corte Internazionale di Giustizia dell'Aja (sentenza nel 1994). Al 31 dicembre 1989 la Libia (LBY_1977) mantiene ancora l'occupazione militare effettiva della striscia.",
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Conteso di Aouzou (Accordo di Algeri 31 Ago 1989 · CIG)'
      );
    }
    if (isNorth) {
      return makeResult(
        'TCD',
        `${regionName} — Repubblica del Ciad (Accordo di Algeri 31 Ago 1989 · Sovranità TCD Post-Libia)`,
        `${regionDetail} Nel 1989 il Ciad consolida il controllo sul Borkou-Ennedi-Tibesti mentre ad Algeri (31 agosto) concorda con la Libia il deferimento della disputa di Aouzou alla Corte Internazionale di Giustizia.`,
        'Alleati',
        `République du Tchad — ${regionName} (Accordo di Algeri 31 Ago 1989 · ${hub})`
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (Hissène Habré · Accordo di Algeri con la Libia 31 Ago 1989)'
        : `${regionName} — Repubblica del Ciad (Hissène Habré · 1989)`,
      meta.id === 'TD_ND'
        ? "31 Agosto – 31 Dicembre 1989 (Ciad — N’Djamena): dopo il tentato golpe di Idriss Déby/Hassan Djamous (aprile 1989), Hissène Habré firma l'Accordo di Algeri con la Libia (31 agosto) per deferire la questione di Aouzou alla CIG."
        : `${regionDetail} Il governo di Hissène Habré mantiene il controllo del Ciad meridionale e centrale dopo l'Accordo di Algeri del 31 agosto 1989.`,
      'Alleati',
      `République du Tchad — Pres. Hissène Habré (Accordo di Algeri 1989 · ${hub})`
    );
  }

  // 1987 (Step 64): Vittoria Guerra delle Toyota (Fada 2 Gen, Ouadi Doum 22 Mar, Faya-Largeau 27 Mar, Maaten al-Sarra 5 Set, Cessate il Fuoco 11 Set) -> TCD su tutto il nord a sud di Aouzou (ZERO LBY/TCD_FROLINAT nel BET); Libia conserva solo TD_AOUZOU
  if (s >= 64) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Unica Area Rimasta Occupata Post-Guerra delle Toyota · Set–Dic 1987)',
        "8 Agosto – 11 Settembre / 31 Dicembre 1987 (Striscia di Aouzou — Libia): dopo aver perso l'intero Borkou-Ennedi-Tibesti, le forze libiche perdono brevemente Aouzou l'8 agosto ma la riconquistano il 28 agosto; il 5 settembre un raid ciadiano colpisce la base aerea libica di Maaten al-Sarra (Kufra) prima del cessate il fuoco dell'11 settembre. Al 31 dicembre 1987 la Libia (LBY_1977) conserva l'occupazione militare esclusivamente della Striscia di Aouzou (restituita al Ciad solo nel 1994 dopo sentenza CIG).",
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (Unico Presidio LBY in Ciad · Dic 1987)'
      );
    }
    if (isNorth) {
      return makeResult(
        'TCD',
        `${regionName} — Liberata dal Ciad (Guerra delle Toyota Gen–Mar 1987 · Sovranità TCD Post-Libia)`,
        `${regionDetail} Nella folgorante controffensiva della Guerra delle Toyota (supportata da logistica e copertura aerea francese Épervier), le FANT di Hissène Habré riconquistano Fada (2 gen 1987), espugnano la base aerea libica di Ouadi Doum (22 mar) e liberano Faya-Largeau (27 mar): rimossa ogni occupazione libica da Borkou, Ennedi e Tibesti fino al cessate il fuoco dell'11 settembre (bandiera Ciad TCD senza co-bandiera LBY).`,
        'Alleati',
        `République du Tchad — ${regionName} Liberata nella Guerra delle Toyota (${hub} · Dic 1987)`
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (Hissène Habré · Vittoria Guerra delle Toyota & Cessate il Fuoco 11 Set 1987)'
        : `${regionName} — Repubblica del Ciad Unificato a Sud di Aouzou (Hissène Habré · 1987)`,
      meta.id === 'TD_ND'
        ? "Gennaio – 11 Settembre / 31 Dicembre 1987 (Ciad — N’Djamena): guidato da Hissène Habré con supporto dell'Opération Épervier francese, il Ciad espelle la Libia da Fada, Ouadi Doum e Faya-Largeau, colpisce Maaten al-Sarra (5 set) e conclude il cessate il fuoco dell'11 settembre 1987 consolidando l'unità nazionale su tutto il Paese a sud di Aouzou."
        : `${regionDetail} Dopo la vittoria nella Guerra delle Toyota (gen–set 1987) e il cessate il fuoco dell'11 settembre, l'autorità sovrana del Ciad (Hissène Habré) è ripristinata senza interruzioni su tutte le regioni a sud della Striscia di Aouzou.`,
      'Alleati',
      `République du Tchad — Pres. Hissène Habré (Ciad Sovrano Post-Guerra delle Toyota · 1987 · ${hub})`
    );
  }

  // 1986 (Step 63): Opération Épervier (14 Feb · Raid Ouadi Doum 16 Feb), Rottura GUNT–Libia nel Tibesti (Ott–Dic · TD_TI TCD) · Borkou/Ennedi ancora Libia pre-1987 Toyota War
  if (s >= 63) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Occupazione Permanente Dic 1986)',
        'Anche dopo la rottura con Goukouni Oueddei nel Tibesti (ott–dic 1986), la Gran Jamahiriya Libica (LBY) mantiene il presidio diretto della Striscia di Aouzou e delle basi nel Borkou-Ennedi (LBY_1977).',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (Dic 1986 · LBY_1977)'
      );
    }
    if (meta.id === 'TD_TI') {
      return makeResult(
        'TCD',
        'Tibesti (Bardaï / Zouar / Wour) — Rivolta Anti-Libica GUNT & Riscossa FANT Ciad (Ott–Dic 1986)',
        "Ottobre – 31 Dicembre 1986 (Tibesti — Rovesciamento di Alleanze): dopo l'arresto di Goukouni Oueddei a Tripoli, le sue forze FAP/GUNT nel Tibesti rompono con la Libia e combattono fianco a fianco con le FANT di Hissène Habré contro i presidi libici attorno a Bardaï, Zouar e Wour, rifornite da lanci aerei dell'Opération Épervier francese (mentre Faya-Largeau e Fada cadranno solo nel 1987).",
        'Alleati',
        'République du Tchad — Alleanza FANT (Habré) & Tibesti Anti-Libica (Op. Épervier FRA · Ott–Dic 1986)'
      );
    }
    if (isNorth) {
      return makeResult(
        'TCD_FROLINAT',
        `${regionName} — Presidio Militare Libico (Pre-Guerra delle Toyota · Dic 1986 · LBY)`,
        `${regionDetail} Nonostante la rivolta del Tibesti (ott–dic 1986) e il bombardamento francese di Ouadi Doum (16 feb 1986, Opération Épervier), al 31 dicembre 1986 le forze armate della Libia (LBY) occupano ancora Faya-Largeau (TD_BO), Fada e Ouadi Doum (TD_EO/TD_EE): le riconquiste ciadiane della Guerra delle Toyota avverranno solo tra gennaio e marzo 1987.`,
        'Neutrale',
        `Occupazione Militare Libica — Settore ${regionName} (${hub} · Dic 1986 Pre-Toyota War)`
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (Hissène Habré · Opération Épervier 14 Feb 1986)'
        : `${regionName} — Repubblica del Ciad (Sud 16° Parallelo · Hissène Habré & Opération Épervier FRA)`,
      meta.id === 'TD_ND'
        ? '14 Febbraio – 31 Dicembre 1986 (Ciad — N’Djamena & Opération Épervier): in risposta alla ripresa offensiva libica oltre il 16° parallelo, il 14 febbraio 1986 la Francia lancia l’Opération Épervier (bombardando la pista libica di Ouadi Doum il 16 feb); da ottobre–dicembre Hissène Habré sostiene i combattenti ex-GUNT del Tibesti contro Gheddafi.'
        : `${regionDetail} Protetto dall’ombrello militare francese dell’Opération Épervier (14 feb 1986) lungo il 16° parallelo, l’intero Ciad centro-meridionale sotto Hissène Habré sostiene il fronte riaperto nel Tibesti alla vigilia della Guerra delle Toyota (gen 1987).`,
      'Alleati',
      `République du Tchad — Pres. Hissène Habré & Opération Épervier (FRA · 1986 · ${hub})`
    );
  }

  // 1984 (Step 61): Accordo di Disimpegno Franco-Libico (17 Set) · Evacuazione Francese Manta (10 Nov) & Permanenza Occulta Libica a Nord del 16° Parallelo
  if (s >= 61) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Occupazione Permanente & Retrovia BET 1984)',
        'Anche dopo l’accordo franco-libico di ritiro reciproco del 17 settembre 1984, la Libia (LBY) mantiene saldamente la Striscia di Aouzou e conserva segretamente forze nel Ciad settentrionale (LBY_1977).',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (LBY_1977)'
      );
    }
    if (isNorth) {
      return makeResult(
        'TCD_FROLINAT',
        `${regionName} — GUNT & Presenza Occulta Libica a Nord del 16° Parallelo (Post-Accordo 17 Set / Nov 1984)`,
        `${regionDetail} Nonostante l’accordo franco-libico di ritiro reciproco del 17 settembre 1984 (con evacuazione francese Manta completata entro il 10 novembre), la Libia (LBY) mantiene clandestinamente migliaia di uomini e mezzi corazzati nel BET a sostegno del GUNT di Goukouni Oueddei: il Ciad resta diviso de facto lungo il 16° parallelo.`,
        'Neutrale',
        `GUNT / Libia Occulta — Nord del 16° Parallelo (${hub} · BET Dic 1984)`
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (Hissène Habré · Ritiro Asimmetrico al 16° Parallelo Nov 1984)'
        : `${regionName} — Repubblica del Ciad (Sud 16° Parallelo · Governo Hissène Habré Post-Manta Nov 1984)`,
      meta.id === 'TD_ND'
        ? '17 Settembre / 10 Novembre – 31 Dicembre 1984 (Ciad — N’Djamena & Partizione 16° Parallelo): in base all’accordo franco-libico del 17 settembre 1984, la Francia completa l’evacuazione delle forze dell’Operazione Manta entro il 10 novembre 1984, mentre la Libia mantiene segretamente truppe nel nord lasciando il Ciad diviso de facto lungo il 16° parallelo (N’Djamena e Sud a Hissène Habré).'
        : `${regionDetail} Dopo la conclusione dell’evacuazione francese Manta (10 novembre 1984), la metà meridionale del Ciad a sud del 16° parallelo resta governata da Hissène Habré mentre le truppe libiche permangono nel nord.`,
      'Alleati',
      `République du Tchad — Pres. Hissène Habré (Sud 16° N Post-Manta Nov 1984 · ${hub})`
    );
  }

  // 1983 (Step 60): Offensiva Libica/GUNT a Faya-Largeau & Operazione Manta Francese -> Partizione al 15° Parallelo (BET TCD_FROLINAT + LBY, Aouzou LBY, Sud/N'Djamena TCD Habré)
  if (s >= 60) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Occupazione Permanente & Base Offensiva BET 1983)',
        'Retrovia militare diretta della Libia (LBY) a sostegno dell’offensiva estiva GUNT/Libia su Faya-Largeau (giu–ago 1983) prima dell’arresto lungo la linea rossa del 15° parallelo (Operazione Manta).',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (LBY_1977)'
      );
    }
    if (isNorth) {
      return makeResult(
        'TCD_FROLINAT',
        `${regionName} — GUNT (Goukouni Oueddei) & Occupazione Libica a Nord del 15° Parallelo (Ago 1983)`,
        `${regionDetail} Tra giugno e agosto 1983 le forze del GUNT (Goukouni Oueddei) appoggiate da corazzati e aviazione della Libia (LBY) espugnano l’oasi strategica di Faya-Largeau (TD_BO) e l’intero BET a nord del 15° parallelo (Tibesti, Borkou, Ennedi), arrestandosi solo davanti alla linea rossa francese dell’Operazione Manta.`,
        'Neutrale',
        `GUNT / Libia — Occupazione Nord del 15° Parallelo (${hub} · Faya-Largeau / BET 1983)`
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (Hissène Habré · Operazione Manta al 15° Parallelo Ago 1983)'
        : `${regionName} — Repubblica del Ciad (Sud 15° Parallelo · Hissène Habré & Operazione Manta FRA)`,
      meta.id === 'TD_ND'
        ? 'Agosto – 31 Dicembre 1983 (Ciad — N’Djamena & Linea Mao–Moussoro–Abéché): dopo la caduta di Faya-Largeau nel Borkou, la Francia schiera oltre 3.000 uomini con l’Operazione Manta fissando una linea rossa lungo il 15° parallelo che consolida N’Djamena e il Ciad centro-meridionale sotto Hissène Habré.'
        : `${regionDetail} Protetta dallo schieramento francese dell’Operazione Manta (agosto 1983) lungo il 15° parallelo (Mao–Moussoro–Abéché), l’intera metà meridionale del Ciad resta saldamente governata da Hissène Habré contro il blocco GUNT-Libia nel BET settentrionale.`,
      'Alleati',
      `République du Tchad — Pres. Hissène Habré & Opération Manta (FRA · Sud 15° N · ${hub})`
    );
  }

  // 1982 (Step 59): Presa di N'Djamena da parte di Hissène Habré (7 Giu 1982) & Crollo FAT Sud (Set 1982) -> TCD unificato eccetto Tibesti GUNT (TCD_FROLINAT + LBY) & Aouzou (LBY)
  if (s >= 59) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Occupazione Permanente 1982)',
        'Anche dopo la vittoria di Hissène Habré a N’Djamena (7 giugno 1982), la Gran Jamahiriya Libica (LBY) mantiene l’occupazione militare della Striscia di Aouzou e sostiene il GUNT nel Tibesti.',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (LBY_1977)'
      );
    }
    if (meta.id === 'TD_TI') {
      return makeResult(
        'TCD_FROLINAT',
        'Tibesti (Bardaï) — Contro-Governo GUNT di Goukouni Oueddei con Sostegno Libico (Giu–Dic 1982)',
        '7 Giugno – 31 Dicembre 1982 (Tibesti — Bardaï): scacciato da N’Djamena dalle forze FAN di Hissène Habré, l’ex presidente Goukouni Oueddei ricostituisce nel massiccio del Tibesti (attorno a Bardaï) un contro-governo GUNT armato e sostenuto militarmente dalla Libia.',
        'Neutrale',
        'GUNT (Goukouni Oueddei) — Massiccio del Tibesti / Bardaï (Sostegno Militare Libico LBY · 1982)'
      );
    }
    return makeResult(
      'TCD',
      meta.id === 'TD_ND'
        ? 'N’Djamena — Repubblica del Ciad (Conquista di Hissène Habré · 7 Giugno 1982)'
        : `${regionName} — Repubblica del Ciad (Governo Hissène Habré · Presa di N’Djamena 7 Giu & Unificazione Sud Set 1982)`,
      meta.id === 'TD_ND'
        ? '7 Giugno – 31 Dicembre 1982 (Ciad — N’Djamena): il 7 giugno 1982 le Forces Armées du Nord (FAN) di Hissène Habré espugnano N’Djamena rovesciando Goukouni Oueddei (ritiratosi nel Tibesti con sostegno libico); in autunno Habré sottomette anche il Sud di Kamougué.'
        : isSouth
        ? `${regionDetail} Tra agosto e settembre 1982 le forze di Hissène Habré rovesciano il Comitato Permanente di Kamougué (Moundou/Sarh), riunificando il Sud sotto il governo centrale di N’Djamena.`
        : `${regionDetail} Dopo la conquista di N’Djamena (7 giugno 1982) da parte delle FAN, Hissène Habré consolida il controllo statale sull’intero Ciad centrale, orientale e saheliano (mentre il GUNT di Goukouni resiste nel Tibesti con la Libia ad Aouzou).`,
      'Neutrale',
      `République du Tchad — Pres. Hissène Habré (FAN · Presa N’Djamena 7 Giu 1982 · ${hub})`
    );
  }

  // 1981 (Step 58): Ritiro Militare Libico (Nov 1981) -> Forza Interafricana OUA a supporto GUNT; FAN avanzano a Est; FAT a Sud; Aouzou LBY
  if (s >= 58) {
    if (meta.id === 'TD_AOUZOU') {
      return makeResult(
        'LBY',
        'Striscia di Aouzou — Gran Jamahiriya Libica (Occupazione Permanente 1981)',
        'Anche dopo il ritiro militare dal Ciad centrale e da N’Djamena nel novembre 1981, la Gran Jamahiriya Libica (LBY) mantiene l’occupazione militare permanente della Striscia di Aouzou.',
        'Neutrale',
        'Gran Jamahiriya Araba Libica — Settore Occupato di Aouzou (LBY_1977)'
      );
    }
    if (isSouth) {
      return makeResult(
        'TCD_FAT',
        `${regionName} — Comitato Permanente del Sud / FAT (Col. Kamougué · Autonomia 1981)`,
        `${regionDetail} Al 31 dicembre 1981 le prefetture meridionali restano sotto amministrazione autonoma del Comitato Permanente del Sud e delle Forces Armées Tchadiennes (FAT) del Col. Wadel Abdelkader Kamougué.`,
        'Neutrale',
        `Comité Permanent du Sud (FAT — Col. Kamougué) · ${hub}`
      );
    }
    if (meta.id === 'TD_WF' || meta.id === 'TD_OD' || meta.id === 'TD_SI' || meta.id === 'TD_EE') {
      return makeResult(
        'TCD_FAN',
        `${regionName} — Offensiva Orientale FAN di Hissène Habré (Post-Ritiro Libico Nov 1981)`,
        `${regionDetail} A seguito del ritiro improvviso delle truppe libiche nel novembre 1981, le Forces Armées du Nord (FAN) di Hissène Habré riconquistano Abéché, Biltine, Adré e le piste orientali dal Darfur preparando la marcia su N'Djamena del 1982.`,
        'Neutrale',
        `FAN (Hissène Habré) — Avanzata Orientale Nov–Dic 1981 (${hub})`
      );
    }
    return makeResult(
      'TCD',
      `${regionName} — Ciad GUNT & Forza Interafricana OUA (Ritiro Libico Nov 1981 · Nessuna Co-Bandiera LBY)`,
      meta.id === 'TD_ND'
        ? "Novembre – 31 Dicembre 1981 (Ciad — N'Djamena): su pressione diplomatica africana e francese, nel novembre 1981 Muammar Gheddafi ritira tutte le truppe libiche da N'Djamena e dal Ciad centrale, sostituite da una Forza Interafricana di mantenimento della pace dell'OUA (Nigeria, Senegal, Zaire) a sostegno del GUNT di Goukouni Oueddei."
        : `${regionDetail} Dopo l'evacuazione delle forze libiche dal Ciad settentrionale e centrale (novembre 1981), i presidi di Goukouni Oueddei (GUNT) e la Forza Interafricana dell'OUA cercano di contenere la ripresa delle FAN di Habré da est (Aouzou resta LBY).`,
      'Neutrale',
      `République du Tchad — GUNT Goukouni Oueddei & Forza Interafricana OUA (Post-Ritiro LBY Nov 1981 · ${hub})`
    );
  }

  // 1980 (Step 57): Seconda Battaglia di N'Djamena & Intervento Militare Libico (LBY 15 Dic 1980) · FAN ripiegati ad Est · FAT autonomo a Sud · Aouzou LBY
  if (meta.id === 'TD_AOUZOU') {
    return makeResult(
      'LBY',
      'Striscia di Aouzou — Gran Jamahiriya Libica (Base d’Invasione 1980)',
      'Base militare di partenza delle divisioni corazzate della Libia (LBY) nell’offensiva dell’ottobre–dicembre 1980 verso Faya-Largeau e N’Djamena.',
      'Neutrale',
      'Gran Jamahiriya Araba Libica — Settore di Aouzou (LBY_1977)'
    );
  }
  if (isSouth) {
    return makeResult(
      'TCD_FAT',
      `${regionName} — Comitato Permanente del Sud / FAT (Col. Kamougué · Riparo Meridionale 1980)`,
      `${regionDetail} Al 31 dicembre 1980 il Sud cotoniero sotto il Col. Wadel Abdelkader Kamougué (FAT, vicepresidente del GUNT) rimane militarmente autonomo ed estraneo all'occupazione diretta delle truppe corazzate libiche a N'Djamena.`,
      'Neutrale',
      `Comité Permanent du Sud (FAT — Col. Kamougué) · ${hub}`
    );
  }
  if (meta.id === 'TD_WF' || meta.id === 'TD_OD' || meta.id === 'TD_SI' || meta.id === 'TD_EE') {
    return makeResult(
      'TCD_FAN',
      `${regionName} — Ritirata Orientale FAN di Hissène Habré (Post-15 Dic 1980 · Confine Sudan)`,
      `${regionDetail} Sconfitto il 15 dicembre 1980 nella Seconda Battaglia di N'Djamena dall'intervento corazzato libico, Hissène Habré ripiega con le Forces Armées du Nord (FAN) verso le piazzeforti orientali di Abéché, Biltine, Sila ed Ennedi Est al confine con il Darfur sudanese.`,
      'Neutrale',
      `FAN (Hissène Habré) — Sacca Orientale di Resistenza (${hub})`
    );
  }
  return makeResult(
    'TCD',
    `${regionName} — Ciad GUNT & Occupazione Militare Libica (15 Dic 1980 · Goukouni Oueddei & LBY)`,
    meta.id === 'TD_ND'
      ? "21 Marzo – 15 Dicembre 1980 (Seconda Battaglia di N'Djamena): evacuato il contingente francese a maggio, colonne corazzate della Libia (LBY) espugnano N'Djamena il 15 dicembre a sostegno del GUNT di Goukouni Oueddei costringendo le FAN di Habré alla fuga verso il Sudan (co-bandiera LBY)."
      : `${regionDetail} Tra ottobre e dicembre 1980 forze corazzate della Jamahiriya Libica (co-bandiera LBY) scendono da Aouzou su Faya-Largeau (nov), Ati e N'Djamena (15 dic) consolidando il controllo militare nord-occidentale per il GUNT di Goukouni Oueddei.`,
    'Neutrale',
    `République du Tchad — GUNT Goukouni Oueddei & Presidio Militare Libico (15 Dic 1980 · LBY · ${hub})`
  );
}
