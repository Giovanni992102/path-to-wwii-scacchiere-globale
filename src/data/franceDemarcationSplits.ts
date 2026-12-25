/**
 * Split topologici watertight della Ligne de Démarcation (Armistizio di Compiègne, 22 Giugno 1940)
 * nei 13 dipartimenti francesi tagliati in due tra Zone Occupée (GER) e Zone Libre (VIC / État Français).
 *
 * Tracciato calibrato su 92 comuni ufficiali (API IGN/BAN api-adresse.data.gouv.fr)
 * lungo l'elenco verificato dipartimento per dipartimento (fr.wikipedia.org/wiki/Ligne_de_démarcation_(France)).
 *
 * Finestra di validità della partizione: step 6 (GIU 1940), 7 (OTT 1940), 81 (DIC 1940),
 * 8 (APR 1941), 9 (DIC 1941), 10 (AGO 1942) — pre-Operazione Anton (11 Novembre 1942, step 11).
 * Al di fuori di questa finestra entrambe le metà ereditano identicamente lo stato del dipartimento padre.
 */

import { ResolvedTerritory } from '../types';

export const FR_DEMARC_SPLIT_PARENTS: Record<string, string> = {
  FRB01_VIC: 'FRB01',
  FRB04_VIC: 'FRB04',
  FRB05_VIC: 'FRB05',
  FRC13_VIC: 'FRC13',
  FRC22_VIC: 'FRC22',
  FRI11_OCC: 'FRI11',
  FRI12_VIC: 'FRI12',
  FRI13_VIC: 'FRI13',
  FRI15_VIC: 'FRI15',
  FRI31_VIC: 'FRI31',
  FRI34_VIC: 'FRI34',
  FRK11_OCC: 'FRK11',
  FRK21_OCC: 'FRK21',
};

interface DemarcMeta {
  side: 'OCC' | 'VIC';
  name: string;
  adminEntity: string;
  note: string;
}

const FR_DEMARC_ACTIVE_META: Record<string, DemarcMeta> = {
  // 1. Ain (FRK21) — Pays de Gex in Zone Occupée / Zone Interdite
  FRK21_OCC: {
    side: 'OCC',
    name: 'Ain Nord-Est — Pays de Gex (Zone Occupée / Interdite)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Pays de Gex · Valserine)',
    note: "Settore nord-orientale dell'Ain (Pays de Gex, a est del Rodano e della Valserine da Bellegarde a Mijoux): isolato tra la Ligne de Démarcation e la frontiera svizzera nella Zone Occupée/Interdite (1940–1942).",
  },
  FRK21: {
    side: 'VIC',
    name: 'Ain (Bourg-en-Bresse / Belley — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Ain Ovest/Sud)',
    note: "Parte occidentale e meridionale dell'Ain (Bourg-en-Bresse, Ambérieu, Oyonnax, Belley) in Zone Libre sotto l'amministrazione di Vichy (a ovest della Valserine e di Bellegarde-sur-Valserine).",
  },
  // 2. Jura (FRC22)
  FRC22: {
    side: 'OCC',
    name: 'Jura Nord-Ovest (Dole / Arbois / Champagnole — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Jura Nord)',
    note: 'Porzione nord-occidentale del Jura (Dole, Arbois, Champagnole, Morez, Les Rousses) nella Zone Occupée/Interdite a nord della Ligne de Démarcation.',
  },
  FRC22_VIC: {
    side: 'VIC',
    name: 'Jura Sud (Lons-le-Saunier / Saint-Claude — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Jura Sud)',
    note: 'Porzione meridionale del Jura (Lons-le-Saunier, Poligny sud, Saint-Claude) rimasta in Zone Libre sotto Vichy fino al novembre 1942.',
  },
  // 3. Saône-et-Loire (FRC13)
  FRC13: {
    side: 'OCC',
    name: 'Saône-et-Loire Nord (Chalon-sur-Saône / Autun / Le Creusot — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Saône-et-Loire Nord)',
    note: 'Settore settentrionale della Saône-et-Loire (Chalon-sur-Saône, Autun, Verdun-sur-le-Doubs, Montceau-les-Mines) nella Zone Occupée lungo il Doubs, la Saône e il Canal du Centre.',
  },
  FRC13_VIC: {
    side: 'VIC',
    name: 'Saône-et-Loire Sud (Mâcon / Cluny / Charolles / Paray-le-Monial — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Saône-et-Loire Sud)',
    note: 'Settore meridionale della Saône-et-Loire (Mâcon, Cluny, Tournus sud, Charolles, Paray-le-Monial, Digoin) rimasto in Zone Libre (Centro di interpretazione della Ligne de Démarcation a Génelard).',
  },
  // 4. Allier (FRK11) — Vichy!
  FRK11_OCC: {
    side: 'OCC',
    name: 'Allier Nord-Est (Moulins Est / Dompierre-sur-Besbre — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Moulins — Pont Régemortes)',
    note: "Lembo nord-orientale dell'Allier (Moulins riva destra, Dompierre-sur-Besbre, Molinet, Chassenard) nella Zone Occupée. Il ponte Régemortes a Moulins era il varco chiave sulla strada Parigi–Vichy.",
  },
  FRK11: {
    side: 'VIC',
    name: 'Allier (Vichy / Montluçon — Capitale della Zone Libre)',
    adminEntity: 'État français — Capitale de facto di Vichy (Maresciallo Philippe Pétain)',
    note: "Porzione centro-meridionale dell'Allier comprendente Vichy (sede del governo di Pétain), Montluçon e il quartiere della Madeleine a Moulins (riva sinistra dell'Allier).",
  },
  // 5. Cher (FRB01)
  FRB01: {
    side: 'OCC',
    name: 'Cher Nord (Bourges / Vierzon Ville — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Cher Nord)',
    note: 'Metà settentrionale del Cher (Bourges, Vierzon-Ville, Sancerre) in Zone Occupée a nord della RN 76 e del fiume Cher.',
  },
  FRB01_VIC: {
    side: 'VIC',
    name: 'Cher Sud (Saint-Amand-Montrond / Châteaumeillant — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Cher Sud)',
    note: 'Metà meridionale del Cher (Saint-Amand-Montrond, Sancoins, Dun-sur-Auron, Châteaumeillant) in Zone Libre a sud di Bourges e del fiume Cher.',
  },
  // 6. Loir-et-Cher (FRB05)
  FRB05: {
    side: 'OCC',
    name: 'Loir-et-Cher Nord (Blois / Vendôme / Romorantin — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Loir-et-Cher Nord)',
    note: 'Quasi totalità del Loir-et-Cher a nord del fiume Cher (Blois, Vendôme, Romorantin, Selles-sur-Cher riva destra) in Zone Occupée.',
  },
  FRB05_VIC: {
    side: 'VIC',
    name: 'Loir-et-Cher Sud (Saint-Aignan / Selles-sur-Cher Sud — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Riva sinistra dello Cher)',
    note: 'Stretta fascia meridionale del Loir-et-Cher a sud del fiume Cher (Saint-Aignan, riva sinistra di Selles-sur-Cher e Chissay-en-Touraine) rimasta in Zone Libre.',
  },
  // 7. Indre-et-Loire (FRB04)
  FRB04: {
    side: 'OCC',
    name: 'Indre-et-Loire Nord-Ovest (Tours / Chinon / Amboise — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Touraine Nord)',
    note: "Parte nord-occidentale dell'Indre-et-Loire (Tours, Chinon, Amboise, ingresso nord dello Château de Chenonceau) in Zone Occupée.",
  },
  FRB04_VIC: {
    side: 'VIC',
    name: 'Indre-et-Loire Sud-Est (Loches / Grand-Pressigny — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Lochois)',
    note: "Parte sud-orientale dell'Indre-et-Loire (Loches, galleria sud dello Château de Chenonceau, Bléré sud, Le Grand-Pressigny, Chambon) in Zone Libre.",
  },
  // 8. Vienne (FRI34)
  FRI34: {
    side: 'OCC',
    name: 'Vienne Ovest (Poitiers / Châtellerault / Loudun — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Vienne Ovest)',
    note: 'Porzione occidentale e settentrionale della Vienne (Poitiers, Châtellerault, Loudun, Fleuré) nella Zone Occupée.',
  },
  FRI34_VIC: {
    side: 'VIC',
    name: 'Vienne Sud-Est (Chauvigny / Montmorillon / Lussac — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Vienne Sud-Est)',
    note: 'Porzione sud-orientale della Vienne (Chauvigny, Montmorillon, Lussac-les-Châteaux, Usson-du-Poitou est) in Zone Libre fino al novembre 1942.',
  },
  // 9. Charente (FRI31)
  FRI31: {
    side: 'OCC',
    name: 'Charente Ovest (Angoulême / Cognac / La Rochefoucauld — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Charente Ovest)',
    note: 'Circa due terzi occidentali della Charente (Angoulême, Cognac, Jarnac, La Rochefoucauld, Champagne-Mouton) nella Zone Occupée.',
  },
  FRI31_VIC: {
    side: 'VIC',
    name: 'Charente Est (Confolens / Saint-Claud / Chasseneuil — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Charente Limousine)',
    note: 'Terzo orientale della Charente (Confolens, Saint-Claud, Chasseneuil-sur-Bonnieure, Montbron) in Zone Libre fino al novembre 1942.',
  },
  // 10. Dordogne (FRI11)
  FRI11_OCC: {
    side: 'OCC',
    name: 'Dordogne Ovest (Montpon / Échourgnac / La Rochebeaucourt — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Dordogne Ovest)',
    note: 'Stretta fascia occidentale della Dordogne lungo la RN 708 (La Rochebeaucourt, Échourgnac, Montpon-Ménestérol, Lamothe-Montravel) nella Zone Occupée.',
  },
  FRI11: {
    side: 'VIC',
    name: 'Dordogne (Périgueux / Bergerac / Sarlat — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Périgord)',
    note: 'Quasi totalità della Dordogne (Périgueux, Bergerac, Sarlat, Ribérac bourg) rimasta in Zone Libre sotto Vichy.',
  },
  // 11. Gironde (FRI12)
  FRI12: {
    side: 'OCC',
    name: 'Gironde Ovest (Bordeaux / Médoc / Arcachon — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Bordeaux)',
    note: 'Ampia porzione occidentale della Gironde (Bordeaux, Médoc, Arcachon, Libourne, Castillon) in Zone Occupée lungo la RN 670/672 e la RN 10.',
  },
  FRI12_VIC: {
    side: 'VIC',
    name: 'Gironde Est (Bazas / Langon Est / La Réole — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Bazadais / Entre-Deux-Mers Est)',
    note: 'Fascia orientale della Gironde (La Réole, Sauveterre-de-Guyenne est, Langon est, Bazas est, Captieux est) in Zone Libre fino al novembre 1942.',
  },
  // 12. Landes (FRI13)
  FRI13: {
    side: 'OCC',
    name: 'Landes Ovest (Dax / Mont-de-Marsan / Biscarrosse — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Landes Ovest)',
    note: 'Settore occidentale e costiero delle Landes (Dax, Mont-de-Marsan, Saint-Sever, Hagetmau, costa atlantica) nella Zone Occupée a ovest della RN 10/RN 133.',
  },
  FRI13_VIC: {
    side: 'VIC',
    name: 'Landes Est (Roquefort Est / Aire-sur-l’Adour — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Armagnac Landais)',
    note: "Settore orientale delle Landes (Aire-sur-l'Adour, Gabarret, Grenade-sur-l'Adour) in Zone Libre a est della RN 133.",
  },
  // 13. Basses-Pyrénées / Pyrénées-Atlantiques (FRI15)
  FRI15: {
    side: 'OCC',
    name: 'Basses-Pyrénées Ovest (Bayonne / Biarritz / Saint-Jean-Pied-de-Port — Zone Occupée)',
    adminEntity: 'Zone occupée — Militärbefehlshaber in Frankreich (Côte Basque / RN 133)',
    note: 'Fascia basca occidentale delle Basses-Pyrénées (Bayonne, Biarritz, Hendaye, Orthez, Salies, Saint-Palais, Saint-Jean-Pied-de-Port, Arnéguy) lungo la RN 133 fino al confine spagnolo.',
  },
  FRI15_VIC: {
    side: 'VIC',
    name: 'Basses-Pyrénées Est (Pau / Oloron-Sainte-Marie / Béarn — Zone Libre)',
    adminEntity: 'État français (Vichy) — Zone libre (Béarn)',
    note: 'Porzione orientale delle Basses-Pyrénées (Pau, Oloron-Sainte-Marie, Navarrenx, Soule orientale, Béarn) rimasta in Zone Libre fino al novembre 1942.',
  },
};

export function isArmisticeDemarcationStep(step: number): boolean {
  return step === 6 || step === 7 || step === 81 || step === 8 || step === 9 || step === 10;
}

export function refineFranceDemarcationSplit(
  fidUpper: string,
  step: number,
  resolved: ResolvedTerritory
): ResolvedTerritory {
  const meta = FR_DEMARC_ACTIVE_META[fidUpper];
  if (!meta) return resolved;
  if (!isArmisticeDemarcationStep(step)) {
    return resolved;
  }
  return {
    ...resolved,
    o: meta.side === 'OCC' ? 'GER' : 'VIC',
    fac: meta.side === 'OCC' ? 'Asse' : 'Fantoccio',
    name: meta.name,
    adminEntity: meta.adminEntity,
    note: meta.note,
    historicalContext: meta.note,
  };
}
