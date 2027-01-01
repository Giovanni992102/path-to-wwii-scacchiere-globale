export interface FaroeResolution {
  owner: 'DEN' | 'UK';
  faction: 'Neutrale' | 'Alleati';
  name: string;
  note: string;
  adminTitle: string;
}

/**
 * Risolutore geostorico cronologico (Steps 0–37, GEN 1936 – DIC 1960)
 * per le Isole Fær Øer (Færøerne / Føroyar — FO_FAROE_HIST / FO001):
 * - Steps 0–5 (GEN 1936 – SET 1939): Færø Amt del Regno di Danimarca (Cristiano X, Amtmand Carl Aage Hilbert, Løgting), Neutrale.
 * - Steps 6–8 (GIU 1940 – APR 1941): Operazione Valentine (12–13 aprile 1940, HMS Suffolk & Royal Marines / Lovat Scouts),
 *   riconoscimento ufficiale del Merkið da parte dell'Ammiragliato britannico (25 aprile 1940). (UK, Alleati).
 * - Steps 9–17 (DIC 1941 – APR 1945): Presidio alleato nel varco GIUK (Lovat Scouts / 29ª Brigata, costruzione aeroporto di Vágar 1942–43,
 *   base idrovolanti Sørvágsvatn, flotta peschereccia faroese per la Gran Bretagna). (UK, Alleati).
 * - Step 18 (SET 1945): Ritiro delle forze britanniche (settembre 1945) e restituzione della piena sovranità civile e di Vágar al Regno di Danimarca. (DEN, Alleati).
 * - Steps 19–20 (SET – DIC 1947): Dopoguerra post-referendum del 14 settembre 1946 (50,7% sì alla secessione, scioglimento del Løgting 20 set)
 *   sotto Re Federico IX e negoziati per lo Statuto di Autonomia. (DEN, Alleati).
 * - Steps 21–22 (GIU – DIC 1948): Home Rule Act (Hjemmestyreloven / Heimastýrislógin del 23 marzo 1948, Andrass Samuelsen primo Løgmaður,
 *   lingua faroese e Merkið riconosciuti ufficialmente da Copenaghen). (DEN, Alleati).
 * - Steps 23–26 (GIU 1949 – DIC 1950): Ingresso danese nella NATO (4 aprile 1949, difesa GIUK) & governo Løgmaður Kristian Djurhuus (1950). (DEN, Alleati).
 * - Steps 27–30 (GIU 1951 – DIC 1953): Riforma costituzionale danese 1953 (2 seggi al Folketing) e primi scontri della crisi di Klaksvík (1953). (DEN, Alleati).
 * - Steps 31–34 (DIC 1954 – DIC 1957): Apice del Klaksvíksstríðið (1955, fregata HDMS Rolf Krake), Útvarp Føroya (1957) e modernizzazione peschereccia. (DEN, Alleati).
 * - Steps 35–37 (DIC 1958 – DIC 1960): Løgmaður Peter Mohr Dam (1959+), estensione zona di pesca a 12 miglia (1959), radar NATO di Sornfelli (varco GIUK) & EFTA (1960). (DEN, Alleati).
 */
export function resolveFaroeIslands(step: number): FaroeResolution {
  // --- STEPS 35–37: DIC 1958 – DIC 1960 ---
  if (step === 37) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Regno di Danimarca — Home Rule, Zona Pesca 12 Miglia & Radar NATO GIUK, 1960)',
      adminTitle: 'Kongeriget Danmark — Føroya Landsstýri (Løgmaður Peter Mohr Dam) · Radar NATO Sornfelli (1960)',
      note: "1960 (Isole Fær Øer — Regno di Danimarca): sotto il Løgmaður socialdemocratico Peter Mohr Dam (in carica dal 1959), l'arcipelago autonomo affronta l'ingresso danese nell'EFTA (negoziando tutele per l'export ittico), difende la fascia esclusiva di pesca di 12 miglia nautiche e ospita la nuova stazione radar NATO di Sornfelli (Streymoy) e il radiofaro LORAN di Eiði a sorveglianza del varco GIUK.",
    };
  }
  if (step === 36) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Regno di Danimarca — Estensione Pesca 12 Miglia & Governo Peter Mohr Dam, 1959)',
      adminTitle: 'Kongeriget Danmark — Føroya Landsstýri (Løgmaður Peter Mohr Dam · 1959)',
      note: "1959 (Isole Fær Øer — Regno di Danimarca): dopo le elezioni del Løgting del novembre 1958, Peter Mohr Dam diviene Løgmaður; l'accordo anglo-danese del 1959 estende la zona esclusiva di pesca attorno alle isole fino a 12 miglia nautiche mentre procedono i lavori per il radar NATO di Sornfelli.",
    };
  }
  if (step === 35) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Regno di Danimarca — Elezioni Løgting 1958 & Progetto Radar GIUK Sornfelli)',
      adminTitle: 'Kongeriget Danmark — Føroya Landsstýri (Tórshavn · Autonomia Home Rule, 1958)',
      note: "1958 (Isole Fær Øer — Regno di Danimarca): elezioni parlamentari del novembre 1958 con avanzata dei socialdemocratici di Peter Mohr Dam e del movimento repubblicano Tjóðveldisflokkurin, mentre la NATO approva la stazione di preallarme aereo di Sornfelli per il controllo strategico del varco GIUK.",
    };
  }

  // --- STEPS 31–34: DIC 1954 – DIC 1957 (Crisi di Klaksvík 1954-55 & Útvarp Føroya 1957) ---
  if (step >= 31) {
    if (step >= 33) {
      return {
        owner: 'DEN',
        faction: 'Alleati',
        name: `Isole Fær Øer (Regno di Danimarca — ${step === 34 ? 'Nascita Útvarp Føroya 1957' : 'Modernizzazione Peschereccia 1956'})`,
        adminTitle: `Kongeriget Danmark — Føroya Landsstýri (Løgmaður Kristian Djurhuus · ${step === 34 ? '1957' : '1956'})`,
        note:
          step === 34
            ? "1957 (Isole Fær Øer — Regno di Danimarca): superata la crisi di Klaksvík, nel febbraio 1957 iniziano le trasmissioni di Útvarp Føroya, la prima emittente radiofonica nazionale in lingua faroese, mentre il Løgting amplia la flotta da pesca oceanica."
            : "1956 (Isole Fær Øer — Regno di Danimarca): pacificazione politica dopo la crisi di Klaksvík sotto il governo di Kristian Djurhuus e investimenti statali nei porti pescherecci e nelle infrastrutture tra Streymoy, Eysturoy e Borðoy.",
      };
    }
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: `Isole Fær Øer (Regno di Danimarca — Conflitto di Klaksvík / Klaksvíksstríðið, ${step === 32 ? '1955' : '1954'})`,
      adminTitle: `Kongeriget Danmark — Føroya Landsstýri (Løgmaður Kristian Djurhuus · ${step === 32 ? '1955' : '1954'})`,
      note:
        step === 32
          ? "Aprile – Maggio 1955 (Isole Fær Øer — Crisi di Klaksvík): kulmine del Klaksvíksstríðið attorno al medico Olaf Halvorsen; gli abitanti di Klaksvík bloccano il porto minacciando scontri e costringendo Copenaghen a inviare 120 agenti di polizia sulla fregata HDMS Rolf Krake prima di un compromesso politico in autunno."
          : "1954 (Isole Fær Øer — Regno di Danimarca): dopo le elezioni del Løgting di novembre è confermato Løgmaður Kristian Djurhuus, mentre a Klaksvík si inasprisce la vertenza locale che sfocerà nella crisi del 1955.",
    };
  }

  // --- STEPS 27–30: GIU 1951 – DIC 1953 (Riforma Costituzionale Danese 1953 & Løgmaður Kristian Djurhuus) ---
  if (step >= 27) {
    const yr = step <= 28 ? '1951' : step === 29 ? '1952' : '1953';
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: `Isole Fær Øer (Regno di Danimarca — Autonomia Home Rule${step === 30 ? ' & Costituzione 1953' : ''}, ${yr})`,
      adminTitle: `Kongeriget Danmark — Føroya Landsstýri (Løgmaður Kristian Djurhuus · ${yr})`,
      note:
        step === 30
          ? "1953 (Isole Fær Øer — Regno di Danimarca): la nuova Costituzione del Regno di Danimarca (5 giugno 1953) assegna permanentemente alle Fær Øer 2 seggi al Folketing di Copenaghen; a Klaksvík emergono le prime tensioni locali per la sostituzione del medico Olaf Halvorsen."
          : `1951–${yr} (Isole Fær Øer — Regno di Danimarca): consolidamento del governo autonomo (Landsstýri) guidato da Kristian Djurhuus nell'ambito dello Statuto del 1948, con piena responsabilità su pesca d'altura, dogane locali e infrastrutture civili.`,
    };
  }

  // --- STEPS 23–26: GIU 1949 – DIC 1950 (Ingresso Danimarca nella NATO 4 Apr 1949 & Difesa GIUK) ---
  if (step >= 23) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: `Isole Fær Øer (Regno di Danimarca — Autonomia & Perimetro NATO GIUK, ${step <= 24 ? '1949' : '1950'})`,
      adminTitle: `Kongeriget Danmark — Føroya Landsstýri (${step >= 25 ? 'Løgmaður Kristian Djurhuus · 1950' : 'Løgmaður Andrass Samuelsen · NATO 1949'})`,
      note:
        step >= 25
          ? "1950 (Isole Fær Øer — Regno di Danimarca): dopo le elezioni del novembre 1950 Kristian Djurhuus succede ad Andrass Samuelsen come Løgmaður; prosegue la cooperazione marittima nel quadro dell'Alleanza Atlantica (NATO)."
          : "4 Aprile 1949 (Isole Fær Øer — Regno di Danimarca): con l'adesione del Regno di Danimarca al Patto Atlantico (NATO), le Fær Øer rientrano nel dispositivo difensivo occidentale del varco GIUK mentre procede l'attuazione del regime di Home Rule del 1948.",
    };
  }

  // --- STEPS 21–22: GIU – DIC 1948 (Home Rule Act del 23 Marzo 1948 & Riconoscimento Danese Merkið) ---
  if (step >= 21) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Regno di Danimarca — Home Rule Act del 23 Marzo 1948)',
      adminTitle: 'Kongeriget Danmark — Føroya Landsstýri (1° Løgmaður Andrass Samuelsen · Home Rule 1948)',
      note: "23 Marzo / 1° Aprile 1948 (Isole Fær Øer — Regno di Danimarca): entra in vigore lo Statuto di Autonomia (Hjemmestyreloven / Heimastýrislógin), che trasforma l'arcipelago da contea (amt) in nazione autonoma entro il Regno di Danimarca con un proprio governo locale (Landsstýri, primo Løgmaður Andrass Samuelsen), riconoscimento ufficiale della lingua faroese e adozione legale della bandiera Merkið da parte di Copenaghen.",
    };
  }

  // --- STEPS 19–20: SET – DIC 1947 (Post-Referendum 14 Set 1946, Re Federico IX & Negoziati Statuto) ---
  if (step >= 19) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Regno di Danimarca — Post-Referendum 1946 & Negoziati Autonomia, 1947)',
      adminTitle: 'Kongeriget Danmark — Færø Amt / Løgting (Re Federico IX · Tórshavn, 1947)',
      note: "1947 (Isole Fær Øer — Regno di Danimarca): dopo lo storico referendum del 14 settembre 1946 (50,7% favorevole alla secessione, seguito dallo scioglimento del Løgting da parte di Re Cristiano X il 20 settembre e dalle nuove elezioni vinte dai partiti unionisti l'8 novembre), sotto Re Federico IX (asceso nell'aprile 1947) Copenaghen e il Løgting negoziano la legge di ampia autonomia locale.",
    };
  }

  // --- STEP 18: SET 1945 (Ritiro Britannico Settembre 1945 & Restaurazione Piena Sovranità Danese) ---
  if (step === 18) {
    return {
      owner: 'DEN',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Fine Occupazione Britannica & Ritorno al Regno di Danimarca · Set 1945)',
      adminTitle: 'Kongeriget Danmark — Færø Amt (Amtmand Carl Aage Hilbert · Aeroporto Vágar restituito, Set 1945)',
      note: "Settembre 1945 (Isole Fær Øer — Restaurazione Danese): a quattro mesi dalla liberazione della Danimarca metropolitana, gli ultimi reparti britannici evacuano le isole entro il 16 settembre 1945 restituendo alle autorità danesi-faroesi l'aeroporto militare costruito a Vágar; si apre subito il dibattito costituzionale fra indipendentisti e unionisti dopo cinque anni di autogoverno bellico.",
    };
  }

  // --- STEPS 9–17: DIC 1941 – APR 1945 (Presidio Alleato Varco GIUK, Aeroporto Vágar 1942-43 & Flotta Pescareccia) ---
  if (step >= 9) {
    const contextNote =
      step >= 14
        ? "1944–1945 (Isole Fær Øer — Presidio Britannico GIUK): con il dominio alleato dell'Atlantico ormai consolidato, il personale RAF di Vágar e la guarnigione britannica scortano gli ultimi convogli nordatlantici, mentre i pescherecci faroesi con il Merkið riforniscono di pesce fresco i porti britannici (oltre 130 marinai faroesi caduti per attacchi U-Boot e aerei)."
        : step >= 10
          ? "1942–1943 (Isole Fær Øer — Aeroporto di Vágar & Varco GIUK): il Genio britannico (Royal Engineers) costruisce nel 1942–1943 l'aeroporto di Vágar e la base idrovolanti sul lago Sørvágsvatn per i pattugliamenti antisommergibile RAF Coastal Command nel varco GIUK; Tórshavn ospita migliaia di soldati britannici mentre il Løgting e l'amtmand Hilbert reggono l'amministrazione civile."
          : "Dicembre 1941 (Isole Fær Øer — Presidio Alleato Nord Atlantico): mentre gli Stati Uniti rilevano la difesa dell'Islanda, la guarnigione britannica (29ª Brigata / Lovat Scouts) fortifica Streymoy e Vágar per proteggere la rotta dei convogli artici verso Murmansk contro gli U-Boot e la Luftwaffe.";
    return {
      owner: 'UK',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Occupazione Britannica — Base Vágar & Varco GIUK)',
      adminTitle: 'British Garrison Faroe Islands (RAF Vágar / Royal Navy, Tórshavn) & Løgting',
      note: contextNote,
    };
  }

  // --- STEPS 6–8: GIU 1940 – APR 1941 (Operazione Valentine 12-13 Apr 1940 & Riconoscimento Merkið 25 Apr 1940) ---
  if (step >= 6) {
    return {
      owner: 'UK',
      faction: 'Alleati',
      name: 'Isole Fær Øer (Occupazione Britannica — Operazione Valentine)',
      adminTitle: 'Military Administration of the Faroe Islands (British Garrison / Royal Navy Command, Tórshavn) & Løgting',
      note: "12–13 Aprile 1940 (Occupazione Britannica — Operazione Valentine): tre giorni dopo l'invasione tedesca della Danimarca, l'incrociatore HMS Suffolk e i Royal Marines (seguiti dai Lovat Scouts scozzesi) sbarcano pacificamente a Tórshavn per sbarrare il varco GIUK alla Kriegsmarine. Conservati l'amtmand Carl Aage Hilbert e il Løgting; il 25 aprile 1940 l'Ammiragliato britannico riconosce ufficialmente la bandiera faroese Merkið per le navi locali.",
    };
  }

  // --- STEPS 0–5: GEN 1936 – SET 1939 (Contea Danese Færø Amt · Neutralità Costituzionale) ---
  const preNote =
    step >= 3
      ? "1939 (Isole Fær Øer — Færø Amt / Danimarca Neutrale): contea insulare del Regno di Danimarca sotto Re Cristiano X, l'amtmand Carl Aage Hilbert (a Tórshavn) e il Løgting. Allo scoppio della guerra in Europa nel settembre 1939 l'arcipelago mantiene rigorosa neutralità pur esposto alle rotte marittime del Nord Atlantico."
      : "1936–1938 (Isole Fær Øer — Færø Amt / Danimarca): contea insulare del Regno di Danimarca nel Nord Atlantico retta dall'amtmand Carl Aage Hilbert (dal 1936) con sede a Tórshavn (Streymoy) e dal millenario parlamento del Løgting sotto Re Cristiano X; economia incentrata sulla pesca d'altura del merluzzo.";
  return {
    owner: 'DEN',
    faction: 'Neutrale',
    name: 'Isole Fær Øer (Færøerne / Føroyar)',
    adminTitle: 'Færø Amt (Amtmand Carl Aage Hilbert — Tórshavn) / Løgting',
    note: preNote,
  };
}
