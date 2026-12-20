import { FactionType, ResolvedTerritory } from '../types';

export interface AngolaProvinceMeta {
  id: string;
  name: string;
  colonialName: string;
  modernName: string;
  faction1975: 'AGO' | 'AGO_FNLA' | 'AGO_UNITA';
  detail1975: string;
}

export const ANGOLA_PROVINCES_META: Record<string, AngolaProvinceMeta> = {
  AOLUA: {
    id: 'AOLUA',
    name: 'Luanda',
    colonialName: 'Distrito de Luanda (São Paulo de Luanda)',
    modernName: 'Provincia di Luanda (Capitale)',
    faction1975: 'AGO',
    detail1975:
      "Capitale proclamata della Repubblica Popolare d'Angola l'11 novembre 1975 da Agostinho Neto (MPLA), difesa alla vigilia (10 nov) nella Battaglia di Quifangondo contro le colonne FNLA/Zaire con l'appoggio dell'artiglieria cubana (Operazione Carlota).",
  },
  AOCAB: {
    id: 'AOCAB',
    name: 'Cabinda',
    colonialName: 'Distrito de Cabinda (Enclave)',
    modernName: 'Provincia di Cabinda (Enclave Petrolifera)',
    faction1975: 'AGO',
    detail1975:
      "Exclave petrolifera (giacimenti Gulf Oil) mantenuta sotto saldo controllo MPLA/Cuba dopo aver respinto l'offensiva del FLEC e delle truppe dello Zaire nel novembre 1975 (Battaglia del Morro do Chizo).",
  },
  AOBGO: {
    id: 'AOBGO',
    name: 'Bengo',
    colonialName: 'Distrito do Bengo (Caxito / Quifangondo)',
    modernName: 'Provincia del Bengo',
    faction1975: 'AGO',
    detail1975:
      "Fascia settentrionale a ridosso di Luanda dove il 10 novembre 1975 le FAPLA/MPLA e i reparti cubani spezzano l'avanzata FNLA/Zaire nella Battaglia di Quifangondo (mentre l'estremo nord resta conteso lungo il fiume Dande/Ambriz).",
  },
  AOCNO: {
    id: 'AOCNO',
    name: 'Cuanza Norte',
    colonialName: 'Distrito do Cuanza Norte (Vila Salazar / N’dalatando)',
    modernName: 'Provincia del Cuanza Norte',
    faction1975: 'AGO',
    detail1975:
      'Corridoio ferroviario di Malanje sotto controllo del governo MPLA di Luanda e dei consiglieri militari cubani/sovietici a dicembre 1975.',
  },
  AOMAL: {
    id: 'AOMAL',
    name: 'Malanje',
    colonialName: 'Distrito de Malanje',
    modernName: 'Provincia di Malanje',
    faction1975: 'AGO',
    detail1975:
      'Altopiano nord-centrale controllato dal governo MPLA (Repubblica Popolare d’Angola) a presidio dell’asse verso le Lunda.',
  },
  AOLNO: {
    id: 'AOLNO',
    name: 'Lunda Norte',
    colonialName: 'Distrito da Lunda Norte (Dundo / Diamang)',
    modernName: 'Provincia della Lunda Norte',
    faction1975: 'AGO',
    detail1975:
      'Distretto diamantifero nordorientale (Diamang/Dundo) passato sotto amministrazione MPLA nel novembre–dicembre 1975.',
  },
  AOLSU: {
    id: 'AOLSU',
    name: 'Lunda Sul',
    colonialName: 'Distrito da Lunda Sul (Vila Henrique de Carvalho / Saurimo)',
    modernName: 'Provincia della Lunda Sul',
    faction1975: 'AGO',
    detail1975:
      'Settore orientale (Saurimo) presidiato dalle forze MPLA al 31 dicembre 1975 lungo le direttrici verso l’alto Zambezi.',
  },
  AOCUS: {
    id: 'AOCUS',
    name: 'Cuanza Sul',
    colonialName: 'Distrito do Cuanza Sul (Novo Redondo / Sumbe)',
    modernName: 'Provincia del Cuanza Sul',
    faction1975: 'AGO',
    detail1975:
      'Linea del fronte meridionale lungo il fiume Queve (Battaglia di Ebo, nov 1975): i ponti distrutti sul Queve e le forze cubane/MPLA bloccano l’avanzata corazzata sudafricana (Operazione Savannah) diretta su Luanda.',
  },
  AOUIG: {
    id: 'AOUIG',
    name: 'Uíge',
    colonialName: 'Distrito do Uíge (Carmona)',
    modernName: 'Provincia di Uíge',
    faction1975: 'AGO_FNLA',
    detail1975:
      "Roccaforte settentrionale dell'FNLA di Holden Roberto sostenuta logisticamente dallo Zaire lungo la frontiera del Basso Congo dopo la ritirata da Quifangondo.",
  },
  AOZAI: {
    id: 'AOZAI',
    name: 'Zaire',
    colonialName: "Distrito do Zaire (São Salvador do Congo / M'banza-Kongo)",
    modernName: 'Provincia dello Zaire',
    faction1975: 'AGO_FNLA',
    detail1975:
      "Territorio atlantico settentrionale e base di retroguardia di Holden Roberto (Ambriz / M'banza-Kongo) controllato dall'FNLA e dalle unità dello Zaire al dicembre 1975.",
  },
  AOHUA: {
    id: 'AOHUA',
    name: 'Huambo',
    colonialName: 'Distrito do Huambo (Nova Lisboa)',
    modernName: 'Provincia di Huambo',
    faction1975: 'AGO_UNITA',
    detail1975:
      "Capitale rivale (Huambo / Nova Lisboa) del contro-governo proclamato da UNITA/FNLA l'11 novembre 1975 sotto la guida di Jonas Savimbi con copertura delle colonne corazzate sudafricane (Operazione Savannah).",
  },
  AOBGU: {
    id: 'AOBGU',
    name: 'Benguela',
    colonialName: 'Distrito de Benguela (Porto do Lobito)',
    modernName: 'Provincia di Benguela',
    faction1975: 'AGO_UNITA',
    detail1975:
      'Porto strategico di Lobito, città di Benguela e terminale della Ferrovia del Benguela conquistati dalla Task Force Zulu sudafricana e dall’UNITA nell’offensiva costiera del novembre 1975.',
  },
  AOBIE: {
    id: 'AOBIE',
    name: 'Bié',
    colonialName: 'Distrito do Bié (Silva Porto / Kuito)',
    modernName: 'Provincia di Bié',
    faction1975: 'AGO_UNITA',
    detail1975:
      "Altopiano centrale ovimbundu controllato dall'UNITA di Jonas Savimbi e dalle truppe del Sudafrica lungo l'asse ferroviario verso la frontiera zambiana.",
  },
  AOHUI: {
    id: 'AOHUI',
    name: 'Huíla',
    colonialName: 'Distrito da Huíla (Sá da Bandeira / Lubango)',
    modernName: 'Provincia della Huíla',
    faction1975: 'AGO_UNITA',
    detail1975:
      "Sá da Bandeira (Lubango) e gli altopiani meridionali caduti nell'ottobre 1975 sotto il controllo delle forze sudafricane (Operazione Savannah) e dell'UNITA.",
  },
  AONAM: {
    id: 'AONAM',
    name: 'Namibe',
    colonialName: 'Distrito de Moçâmedes (Porto Alexandre)',
    modernName: 'Provincia del Namibe',
    faction1975: 'AGO_UNITA',
    detail1975:
      'Porto meridionale di Moçâmedes (Namibe) e litorale desertico occupati dalla colonna sudafricana nell’avanzata costiera dell’ottobre–novembre 1975 assieme all’UNITA.',
  },
  AOCNN: {
    id: 'AOCNN',
    name: 'Cunene',
    colonialName: "Distrito do Cunene (Vila Pereira d'Eça / Ondjiva)",
    modernName: 'Provincia del Cunene',
    faction1975: 'AGO_UNITA',
    detail1975:
      "Fascia di confine con l'Africa del Sud-Ovest (Namibia) e area delle dighe idroelettriche del Ruacaná/Calueque, testa di ponte principale dell'Operazione Savannah del Sudafrica a sostegno dell'UNITA.",
  },
  AOCCU: {
    id: 'AOCCU',
    name: 'Cuando Cubango',
    colonialName: 'Distrito do Cuando-Cubango (Serpa Pinto / Menongue)',
    modernName: 'Provincia del Cuando Cubango',
    faction1975: 'AGO_UNITA',
    detail1975:
      "Vasta regione sudorientale boschiva e retrovia dell'UNITA tra Serpa Pinto (Menongue) e il bacino del Cubango, collegata alle basi sudafricane nella Striscia di Caprivi.",
  },
  AOMOX: {
    id: 'AOMOX',
    name: 'Moxico',
    colonialName: 'Distrito do Moxico (Vila Luso / Luena)',
    modernName: 'Provincia di Moxico',
    faction1975: 'AGO_UNITA',
    detail1975:
      'Settore sudorientale lungo la Ferrovia del Benguela verso Dilolo/Zambia sotto controllo UNITA/forze sudafricane nel dicembre 1975.',
  },
};

export function resolveAngolaProvince(ft: any, s: number): ResolvedTerritory {
  const p = ft?.properties || {};
  const rawId = String(ft?.id || p.id || p.NUTS_ID || '').toUpperCase().trim();
  const meta = ANGOLA_PROVINCES_META[rawId];
  const label = meta ? meta.name : p.NAME || p.name || rawId || 'Angola';
  const histName = meta ? meta.colonialName : label;
  const modName = meta ? meta.modernName : label;

  const makeRes = (
    o: string,
    name: string,
    note: string,
    f: FactionType,
    adminTitle: string,
    _displayFlagCode?: string
  ): ResolvedTerritory => ({
    o,
    name,
    fac: f,
    note,
    adminEntity: adminTitle,
  });

  if (s >= 66) {
    const isCuitoSector = rawId === 'AOCCU';
    const isUnitaBush = rawId === 'AOCCU' || rawId === 'AOMOX' || rawId === 'AOBIE';
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (${
        isCuitoSector
          ? 'Fallimento Tregua Gbadolite · Ripresa Guerra Civile UNITA (1989)'
          : isUnitaBush
            ? 'Ripresa Offensiva Civile MPLA–UNITA (Post-Gbadolite 1989)'
            : 'MPLA · Ritiro Cubano Scaglionato (Dic 1989)'
      })`,
      isCuitoSector
        ? "Giugno–Dicembre 1989 (Cuando Cubango — Fallimento di Gbadolite & Ripresa della Guerra Civile): la stretta di mano tra José Eduardo dos Santos e Jonas Savimbi a Gbadolite (22 giu 1989) crolla rapidamente; mentre le truppe cubane avviano il rientro scaglionato previsto dagli Accordi di New York, riprendono pesanti combattimenti tra le FAPLA governative e l'UNITA attorno a Mavinga e Jamba."
        : `Giugno–Dicembre 1989 (Repubblica Popolare d'Angola — ${modName}): fallito il cessate il fuoco di Gbadolite (22 giu 1989), la guerra civile riprende mentre procede il ritiro graduale del contingente cubano verso nord.`,
      'Comintern',
      `República Popular de Angola (MPLA · Fallimento Gbadolite 1989 · AGO_1975)`,
      'AGO_1975'
    );
  }

  if (s >= 65) {
    const isCuitoSector = rawId === 'AOCCU';
    const isCunene = rawId === 'AOCNN';
    const isUnitaBush = rawId === 'AOCCU' || rawId === 'AOMOX' || rawId === 'AOBIE';
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (${
        isCuitoSector
          ? 'Post-Assedio Cuito Cuanavale · Ritiro SADF & Accordi NY 22 Dic 1988 (UNITA a Jamba)'
          : isCunene
            ? 'Frontiera Sud Cunene — Ritiro Totale SADF (Set 1988) & Accordi NY 22 Dic'
            : isUnitaBush
              ? 'Accordi di New York 22 Dic 1988 / Guerriglia UNITA'
              : 'MPLA & Accordi Tripartiti di New York (22 Dic 1988)'
      })`,
      isCuitoSector
        ? "Gennaio–Dicembre 1988 (Cuando Cubango — Post-Cuito Cuanavale & Accordi di New York): difesa eroicamente la base di Cuito Cuanavale dalle forze congiunte FAPLA e cubane (gen–mar), il cessate il fuoco dell'8 agosto e gli Accordi di New York del 22 dicembre sanciscono il ritiro totale del Sudafrica (SADF) dall'Angola meridionale entro settembre; prosegue però la guerra civile contro l'UNITA attestata a Jamba nel sud-est."
        : isCunene
          ? "Giugno / Settembre – 31 Dicembre 1988 (Cunene — Sgombero Totale SADF): dopo l'avanzata angolano-cubana fino al confine namibiano (giu) e la tregua dell'8 agosto, entro settembre 1988 le truppe regolari sudafricane SADF completano il ritiro totale dal Cunene. Il 22 dicembre Angola, Cuba e Sudafrica firmano gli Accordi di New York per il futuro ritiro cubano e l'indipendenza della Namibia nel 1989–1990."
          : `22 Dicembre 1988 (Repubblica Popolare d'Angola — ${modName}): gli Accordi Tripartiti di New York tra Angola, Cuba e Sudafrica legano il ritiro scaglionato cubano (entro il 1991) all'indipendenza namibiana (avvio 1° apr 1989), dopo la partenza totale della SADF sudafricana dall'Angola meridionale.`,
      'Comintern',
      `República Popular de Angola (MPLA + Cuba · Ritiro SADF Set & Accordi di New York 22 Dic 1988)`,
      'AGO_1975'
    );
  }

  if (s >= 64) {
    const isCuitoSector = rawId === 'AOCCU';
    const isCunene = rawId === 'AOCNN';
    const isUnitaBush = rawId === 'AOCCU' || rawId === 'AOMOX' || rawId === 'AOBIE';
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (${
        isCuitoSector
          ? 'Battaglia Lomba & Assedio di Cuito Cuanavale (Set–Dic 1987 · FAPLA + Cuba vs UNITA + SADF)'
          : isCunene
            ? 'Frontiera Sud Cunene — Operazioni SADF & Rinforzo Cubano (Dic 1987)'
            : isUnitaBush
              ? 'Capoluoghi MPLA / Guerriglia UNITA (Dic 1987)'
              : 'MPLA Pres. José Eduardo dos Santos (Dic 1987)'
      })`,
      isCuitoSector
        ? "Settembre–Dicembre 1987 (Cuando Cubango — Lomba & Assedio di Cuito Cuanavale): dopo il fallimento dell'offensiva FAPLA contro Mavinga sul fiume Lomba (set–ott), le forze congiunte di UNITA e SADF sudafricana contrattaccano stringendo d'assedio il nodo aeroportuale e logistico di Cuito Cuanavale, difeso da unità angolane e da un massiccio contingente militare di Cuba affluito da novembre (pre-Accordi di New York dic 1988)."
        : `31 Dicembre 1987 (Repubblica Popolare d'Angola — ${modName}): il governo MPLA di José Eduardo dos Santos con il rafforzamento militare cubano resiste nel Cuando Cubango all'assedio di Cuito Cuanavale mosso da UNITA e SADF (Accordi di New York ancora lontani fino al dic 1988).`,
      'Comintern',
      `República Popular de Angola (MPLA + Cuba · ${isCuitoSector ? 'Assedio di Cuito Cuanavale Dic 1987' : label})`,
      'AGO_1975'
    );
  }

  if (s >= 62) {
    const isLombaSector = rawId === 'AOCCU';
    const isCunene = rawId === 'AOCNN';
    const isUnitaBush = rawId === 'AOCCU' || rawId === 'AOMOX' || rawId === 'AOBIE';
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (${
        isLombaSector
          ? 'Battaglia del Fiume Lomba / Mavinga Set–Ott 1985 · UNITA & SADF Respingono FAPLA'
          : isCunene
            ? 'Frontiera Sud Cunene — Tensioni Post-Lusaka 1985'
            : isUnitaBush
              ? 'Capoluoghi MPLA / Guerriglia UNITA (1985)'
              : 'MPLA Pres. José Eduardo dos Santos (1985)'
      })`,
      isLombaSector
        ? "Settembre–Ottobre / 31 Dicembre 1985 (Cuando Cubango — Battaglia del Fiume Lomba / Mavinga): la grande offensiva governativa FAPLA ('Operação Congresso II') verso le basi UNITA di Mavinga e Jamba viene fermata e respinta sulle rive del fiume Lomba dalle forze congiunte dell'UNITA di Jonas Savimbi e dall'intervento aereo-meccanizzato del Sudafrica (SAAF/SADF, Operazione Wallpaper)."
        : `31 Dicembre 1985 (Repubblica Popolare d'Angola — ${modName}): sotto il Presidente José Eduardo dos Santos (MPLA), il governo centrale e le forze cubane presidiano i centri urbani mentre nel Cuando Cubango infuria lo scontro di Mavinga / fiume Lomba contro UNITA e Sudafrica.`,
      'Comintern',
      `República Popular de Angola (MPLA · ${isLombaSector ? 'Fronte Fiume Lomba / Mavinga Set–Ott 1985' : label})`,
      'AGO_1975'
    );
  }

  if (s >= 61) {
    const isCunene = rawId === 'AOCNN';
    const isUnitaBush = rawId === 'AOCCU' || rawId === 'AOMOX' || rawId === 'AOBIE';
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (${
        isCunene
          ? 'Accordo di Lusaka 16 Feb 1984 · Disimpegno Sudafrica dal Cunene'
          : isUnitaBush
            ? 'Capoluoghi MPLA / Guerriglia Rurale UNITA (1984)'
            : 'MPLA Pres. José Eduardo dos Santos (Post-Lusaka 1984)'
      })`,
      isCunene
        ? "16 Febbraio – 31 Dicembre 1984 (Cunene — Accordo di Lusaka): il 16 febbraio 1984 Angola e Sudafrica firmano l'Accordo di Lusaka per il disimpegno militare sudafricano dall'Angola meridionale (Cunene), pur restando aperta la guerra civile contro l'UNITA di Jonas Savimbi."
        : `31 Dicembre 1984 (Repubblica Popolare d'Angola — ${modName}): sotto il Presidente José Eduardo dos Santos e dopo gli Accordi di Lusaka con il Sudafrica (16 feb 1984), il governo MPLA e il contingente cubano mantengono i capoluoghi e le città${
            isUnitaBush
              ? ' fronteggiando la persistente guerriglia dell’UNITA nelle aree rurali meridionali e orientali'
              : ''
          }.`,
      'Comintern',
      `República Popular de Angola (MPLA — Accordo di Lusaka 16 Feb 1984 · ${label})`,
      'AGO_1975'
    );
  }

  if (s >= 53) {
    const isUnitaBush = rawId === 'AOCCU' || rawId === 'AOMOX' || rawId === 'AOBIE';
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (MPLA · ${
        isUnitaBush
          ? 'Capoluoghi & Vie MPLA / Guerriglia Rurale UNITA'
          : rawId === 'AOHUA' || rawId === 'AOBGU'
            ? 'Riconquistata dall’MPLA/Cuba (Feb–Mar 1976 · Ritiro SAF 27 Mar)'
            : rawId === 'AOUIG' || rawId === 'AOZAI'
              ? 'Riconquistata all’FNLA dall’MPLA/Cuba (Gen–Feb 1976)'
              : 'Consolidamento MPLA & Cuba'
      })`,
      `Gennaio – 31 Dicembre 1976 (Repubblica Popolare d'Angola — ${modName}): tra gennaio e marzo 1976 le forze MPLA e cubane (Operazione Carlota) sconfiggono l'FNLA a nord (Uíge e M'banza-Kongo), conquistano Huambo (8 feb) e Benguela e respingono interamente il Sudafrica oltre il confine della Namibia entro il 27 marzo 1976. Al 31 dicembre 1976 Luanda controlla il 100% delle città, dei porti e dei capoluoghi provinciali${
        isUnitaBush
          ? ', mentre nelle aree boschive e rurali remote persiste la guerriglia dell’UNITA (Jonas Savimbi)'
          : ''
      }.`,
      'Comintern',
      `República Popular de Angola (MPLA — Pres. Agostinho Neto · 100% Capoluoghi 1976 · ${label})`,
      'AGO_1975'
    );
  }

  if (s >= 52) {
    const f1975 = meta?.faction1975 || 'AGO';
    if (f1975 === 'AGO_FNLA') {
      return makeRes(
        'AGO_FNLA',
        `${label} — FNLA (Holden Roberto · Supporto Zaire · Guerra Civile 1975)`,
        `11 Novembre – 31 Dicembre 1975 (Guerra Civile Angolana — ${modName}): ${
          meta?.detail1975 || 'Area settentrionale controllata dall’FNLA e dalle truppe dello Zaire.'
        }`,
        'Alleati',
        `FNLA (Frente Nacional de Libertação de Angola) — ${label} (1975)`,
        'AGO_FNLA'
      );
    }
    if (f1975 === 'AGO_UNITA') {
      return makeRes(
        'AGO_UNITA',
        `${label} — UNITA & Sudafrica (Governo Rivale Huambo · Operazione Savannah 1975)`,
        `11 Novembre – 31 Dicembre 1975 (Guerra Civile Angolana — ${modName}): ${
          meta?.detail1975 || 'Settore centro-meridionale controllato da UNITA (Jonas Savimbi) e colonne del Sudafrica.'
        }`,
        'Neutrale',
        `UNITA & SADF (Operazione Savannah) — ${label} (1975)`,
        'AGO_UNITA'
      );
    }
    return makeRes(
      'AGO',
      `${label} — Repubblica Popolare d'Angola (MPLA · Operazione Carlota Cuba & URSS)`,
      `11 Novembre – 31 Dicembre 1975 (Repubblica Popolare d'Angola — ${modName}): ${
        meta?.detail1975 || 'Territorio sotto controllo del governo MPLA di Agostinho Neto con supporto militare di Cuba e URSS.'
      }`,
      'Comintern',
      `República Popular de Angola (MPLA — Pres. Agostinho Neto · ${label})`,
      'AGO_1975'
    );
  }

  if (s === 51) {
    return makeRes(
      'POR',
      `${histName} — Angola Portoghese (Cessate il Fuoco con UNITA/FNLA/MPLA · Ott 1974 · Pre-1975)`,
      `Ottobre – 31 Dicembre 1974 (Angola Portoghese — ${histName}): dopo la Rivoluzione dei Garofani del 25 aprile a Lisbona, il Portogallo sospende le operazioni militari stipulando cessate il fuoco con UNITA, MPLA e FNLA alla vigilia degli Accordi di Alvor (15 gen 1975); l'indipendenza e la guerra civile scoppieranno nel novembre 1975.`,
      'Alleati',
      `República Portuguesa — Estado de Angola (${label} · Cessate il Fuoco 1974 · Pre-Alvor)`
    );
  }

  if (s >= 38) {
    return makeRes(
      'POR',
      `${histName} — Guerra Coloniale in Angola (1961–1973 · FNLA / MPLA / UNITA)`,
      `1961 – 31 Dicembre 1973 (Província Ultramarina de Angola — ${histName}): teatro della guerra d'indipendenza contro il dominio portoghese guidata da MPLA, FNLA e UNITA sotto il regime dell'Estado Novo.`,
      'Alleati',
      `República Portuguesa — Província Ultramarina de Angola (${label} · NATO)`,
      'POR'
    );
  }

  if (s >= 27) {
    return makeRes(
      'POR',
      `${histName} — Província Ultramarina de Angola (Estado Novo)`,
      `1951 – 1960 (Província Ultramarina de Angola — ${histName}): nel 1951 l'Estado Novo ridenomina la colonia «Provincia d'Oltremare» integrante del Portogallo (Salazar).`,
      'Alleati',
      `República Portuguesa — Província Ultramarina de Angola (${label})`,
      'POR'
    );
  }

  return makeRes(
    'POR',
    `${histName} — África Ocidental Portuguesa (Colónia de Angola)`,
    `1936 – 1950 (África Ocidental Portuguesa — ${histName}): possesso coloniale portoghese nell'Africa australe atlantico retto dal Governatore Generale a Luanda (Estado Novo neutralmente allineato durante la Seconda Guerra Mondiale).`,
    'Neutrale',
    `Império Colonial Português — Colónia de Angola (${label})`,
    'POR'
  );
}
